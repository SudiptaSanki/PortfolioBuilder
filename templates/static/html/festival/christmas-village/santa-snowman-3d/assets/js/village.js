/* Hollyhollow — the village square.
   A hand-built snow scene: snowman, cabin, sleigh and reindeer,
   a lit fir, presents you can unwrap, a market stall and falling snow. */

import * as THREE from '../vendor/three.module.min.js';
import { Sound } from './sound.js';
import {
  makeRenderer, fitRenderer, glowTexture, glowSprite, Snowfall, addStars, addSky, addAurora,
  makeGround, CameraRig, rng, rand, clamp, lerp, easeOutCubic, reducedMotion
} from './scene-kit.js';

const stage = document.getElementById('villageStage');
const canvas = document.getElementById('villageCanvas');
if (stage && canvas) boot();

function boot() {
  let renderer;
  try {
    renderer = makeRenderer(canvas, { shadows: true, maxDpr: 1.7 });
  } catch (err) {
    stage.setAttribute('data-gl', 'off');
    return;
  }
  if (!renderer.getContext()) {
    stage.setAttribute('data-gl', 'off');
    return;
  }

  const reduce = reducedMotion();
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a1e16, 0.0115);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 200);
  camera.position.set(13, 8.8, 21);

  renderer.toneMappingExposure = 1.18;

  const rig = new CameraRig(camera, canvas, {
    position: [13, 8.8, 21],
    target: [-3.6, 2.8, -1.2],
    minRadius: 5,
    maxRadius: 38,
    minPitch: 0.08,
    maxPitch: 1.05,
    autoDrift: reduce ? 0 : 0.012
  });

  /* ---------------- sky ---------------- */

  addSky(scene, { top: 0x0a1f2e, mid: 0x0b2118, bottom: 0x06150e, radius: 130 });
  const stars = addStars(scene, { radius: 105, count: 620 });
  const aurora = addAurora(scene, { width: 86, height: 30, z: -52, y: 27 });

  const moonGlow = glowSprite(0xcfe9f2, 13, 0.4);
  moonGlow.position.set(-40, 25, -34);
  scene.add(moonGlow);
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(1.7, 24, 18),
    new THREE.MeshBasicMaterial({ color: 0xf1f8f4 })
  );
  moon.position.set(-40, 25, -34);
  scene.add(moon);
  const moonShadow = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 20, 16),
    new THREE.MeshBasicMaterial({ color: 0xd7e6e2, transparent: true, opacity: 0.5 })
  );
  moonShadow.position.set(-40.5, 25.3, -33.5);
  scene.add(moonShadow);

  /* ---------------- lights ---------------- */

  scene.add(new THREE.HemisphereLight(0xb8d9e6, 0x16382a, 0.95));

  const moonLight = new THREE.DirectionalLight(0xd3e9f4, 2.05);
  moonLight.position.set(-16, 22, 10);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.left = -17;
  moonLight.shadow.camera.right = 17;
  moonLight.shadow.camera.top = 17;
  moonLight.shadow.camera.bottom = -17;
  moonLight.shadow.camera.near = 1;
  moonLight.shadow.camera.far = 70;
  moonLight.shadow.bias = -0.0006;
  moonLight.shadow.normalBias = 0.03;
  scene.add(moonLight);

  const rim = new THREE.DirectionalLight(0x7dd3fc, 0.75);
  rim.position.set(12, 9, -16);
  scene.add(rim);

  const warmAmbient = new THREE.PointLight(0xffb46a, 8, 30, 2);
  warmAmbient.position.set(2, 4.5, 8);
  scene.add(warmAmbient);

  /* ---------------- ground ---------------- */

  const ground = makeGround({ size: 96, seg: 60, color: 0xe9f3f0, bump: 0.2, rise: 0.02 });
  scene.add(ground);

  // a trodden path from the front of the square to the cabin door
  const pathShape = new THREE.Shape();
  pathShape.moveTo(-0.9, 12);
  pathShape.quadraticCurveTo(-1.6, 6, -1.5, 3.2);
  pathShape.quadraticCurveTo(-1.4, 0.4, -1.8, -4.2);
  pathShape.lineTo(0.9, -4.2);
  pathShape.quadraticCurveTo(0.4, 0.4, 0.6, 3.2);
  pathShape.quadraticCurveTo(0.9, 6, 2.0, 12);
  pathShape.closePath();
  const pathMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(pathShape, 12),
    new THREE.MeshStandardMaterial({ color: 0xc9dad6, roughness: 0.96 })
  );
  pathMesh.rotation.x = -Math.PI / 2;
  pathMesh.position.y = 0.025;
  pathMesh.receiveShadow = true;
  scene.add(pathMesh);

  // snow banks
  const bankMat = new THREE.MeshStandardMaterial({ color: 0xeaf2ef, roughness: 0.92 });
  const bankGeo = new THREE.SphereGeometry(1, 20, 12);
  [[-14, 1.2, 10, 4.2], [14, 1.4, 9, 5.0], [-13, 1.1, -6, 3.6], [15, 1.3, -4, 4.4], [-2, 1.0, 14, 5.4]].forEach(([x, y, z, s]) => {
    const b = new THREE.Mesh(bankGeo, bankMat);
    b.position.set(x, y * 0.08, z);
    b.scale.set(s, y * 0.32, s * 0.7);
    b.receiveShadow = true;
    scene.add(b);
  });

  /* ---------------- snowman ---------------- */

  const snowman = buildSnowman();
  snowman.group.position.set(-1.3, 0, 4.8);
  snowman.group.rotation.y = 0.22; snowman.group.scale.setScalar(1.06);
  scene.add(snowman.group);
  const snowmanPick = snowman.group;

  /* ---------------- cabin ---------------- */

  const cabin = buildCabin();
  cabin.position.set(-1.5, 0, -8.2);
  cabin.rotation.y = 0.16;
  scene.add(cabin);
  const cabinLight = new THREE.PointLight(0xffb066, 11, 15, 2);
  cabinLight.position.set(-1, 2.2, -4.6);
  scene.add(cabinLight);

  /* ---------------- big fir ---------------- */

  const fir = buildFir({ height: 9.8, radius: 3.0, tiers: 5, seed: 11, lights: 170, ornaments: 34 });
  fir.group.position.set(1.7, 0, -9.0);
  scene.add(fir.group);
  const firLight = new THREE.PointLight(0xffc273, 9, 14, 2);
  firLight.position.set(1.7, 4.2, -5.6);
  scene.add(firLight);
  const treeBounce = glowSprite(0xffb45e, 6.5, 0.2);
  treeBounce.position.set(1.7, 0.5, -5.6);
  scene.add(treeBounce);

  /* ---------------- smaller firs ---------------- */

  const smallTrees = [];
  const treeSpots = [
    [-10.4, 1.4, 1.6, 6.8], [-9.4, 1.7, 8.2, 5.2],
    [12.4, 1.2, -8.4, 7.6], [-5.2, 1.6, -13.5, 7.0],
    [-13.5, 1.0, -2.8, 5.8]
  ];
  treeSpots.forEach(([x, r, z, h], i) => {
    const t = buildFir({ height: h, radius: r, tiers: 4, seed: 40 + i, lights: i < 4 ? 46 : 0, ornaments: i < 4 ? 10 : 0, star: false });
    t.group.position.set(x, 0, z);
    t.group.rotation.y = i * 0.7;
    scene.add(t.group);
    smallTrees.push(t.group);
  });

  /* ---------------- gifts ---------------- */

  const giftSpecs = [
    { x: 2.5, z: 2.0, w: 0.92, h: 0.78, d: 0.92, body: 0xd92b3a, ribbon: 0xf5b731, yaw: 0.2 },
    { x: 3.4, z: 2.9, w: 0.7, h: 0.62, d: 0.7, body: 0x7dd3fc, ribbon: 0xf4f7f5, yaw: -0.35 },
    { x: 1.6, z: 3.0, w: 0.62, h: 0.95, d: 0.62, body: 0xf4f7f5, ribbon: 0xd92b3a, yaw: 0.6 },
    { x: 2.6, z: 3.2, w: 0.5, h: 0.5, d: 0.5, body: 0xf5b731, ribbon: 0x0b2118, yaw: 0.1 },
    { x: 4.1, z: 1.8, w: 0.8, h: 0.68, d: 0.6, body: 0x14513c, ribbon: 0xd92b3a, yaw: -0.8 },
    { x: 1.15, z: 1.9, w: 0.55, h: 0.55, d: 0.9, body: 0xd92b3a, ribbon: 0x7dd3fc, yaw: 1.1 },
    { x: 3.9, z: 3.55, w: 0.6, h: 0.45, d: 0.6, body: 0xf0606c, ribbon: 0xf5b731, yaw: 0.35 },
    { x: 1.1, z: 3.55, w: 0.45, h: 0.7, d: 0.45, body: 0x7dd3fc, ribbon: 0xd92b3a, yaw: -0.2 },
    { x: 4.5, z: 2.7, w: 0.52, h: 0.52, d: 1.0, body: 0xf5b731, ribbon: 0xf4f7f5, yaw: 0.9 }
  ];
  const gifts = [];
  const pickables = [];
  giftSpecs.forEach((spec, i) => {
    const g = buildGift(spec, i);
    g.group.position.x += 0.55;
    scene.add(g.group);
    gifts.push(g);
    pickables.push(g.group);
  });

  const burstMat = new THREE.PointsMaterial({
    size: 0.11,
    map: glowTexture(),
    vertexColors: true,
    transparent: true,
    opacity: 1,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const bursts = [];

  /* ---------------- sleigh & reindeer ---------------- */

  const sleigh = buildSleigh();
  sleigh.position.set(-13.0, 0, -2.4);
  sleigh.rotation.y = 1.15;
  scene.add(sleigh);

  /* ---------------- market stall ---------------- */

  const stall = buildStall();
  stall.position.set(-9.6, 0, -12.2);
  stall.rotation.y = 0.9;
  scene.add(stall);
  const stallLight = new THREE.PointLight(0xffbf78, 6, 11, 2);
  stallLight.position.set(-9.2, 2.6, -11.4);
  scene.add(stallLight);

  /* ---------------- lamp posts & fence ---------------- */

  const lampMat = new THREE.MeshStandardMaterial({ color: 0x1d2a24, roughness: 0.7, metalness: 0.3 });
  const lampGlass = new THREE.MeshStandardMaterial({
    color: 0xffe0a3, emissive: 0xffb85c, emissiveIntensity: 2.4, roughness: 0.3
  });
  [[-7.6, 7.6], [10.8, -13.0]].forEach(([x, z], i) => {
    const post = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 3.1, 8), lampMat);
    pole.position.y = 1.55;
    pole.castShadow = true;
    post.add(pole);
    const cage = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.52, 0.34), lampGlass);
    cage.position.y = 3.22;
    post.add(cage);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.24, 4), lampMat);
    cap.position.y = 3.6;
    cap.rotation.y = Math.PI / 4;
    post.add(cap);
    const glow = glowSprite(0xffb35c, 1.5, 0.8);
    glow.position.y = 3.22;
    post.add(glow);
    post.position.set(x, 0, z);
    scene.add(post);
  });

  const fence = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1d, roughness: 0.9 });
  for (let i = 0; i < 16; i++) {
    const x = -14 + i * 1.9;
    if (x > -4 && x < 5) continue;
    const postM = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.85, 0.1), woodMat);
    postM.position.set(x, 0.42, 9.4);
    fence.add(postM);
  }
  [-1, 1].forEach((s) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(10, 0.07, 0.06), woodMat);
    rail.position.set(s * 10.5, 0.62, 9.42);
    fence.add(rail);
  });
  scene.add(fence);

  /* ---------------- distant hills ---------------- */

  const hillMat = new THREE.MeshStandardMaterial({ color: 0x123326, roughness: 0.95 });
  const hillSnow = new THREE.MeshStandardMaterial({ color: 0xbcd4cf, roughness: 0.9 });
  [[-30, -46, 17], [6, -54, 22], [38, -44, 18], [52, -18, 15], [-48, -20, 14]].forEach(([x, z, s], i) => {
    const h = new THREE.Mesh(new THREE.SphereGeometry(s, 18, 12), hillMat);
    h.position.set(x, -s * 0.52, z);
    h.scale.y = 0.5;
    scene.add(h);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(s * 0.92, 16, 10), hillSnow);
    cap.position.set(x, -s * 0.52 + s * 0.2, z);
    cap.scale.set(1, 0.16, 1);
    scene.add(cap);
  });

  /* ---------------- falling snow ---------------- */

  const snow = new Snowfall({ count: reduce ? 700 : 2400, area: 46, height: 28, size: 0.14, opacity: 0.92 });
  scene.add(snow.points);

  /* ---------------- resize & loop ---------------- */

  const resize = () => fitRenderer(renderer, camera, stage);
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);

  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0 }).observe(stage);
  }

  const clock = new THREE.Clock();
  let t = 0;
  let wave = 0;
  let lookX = 0, lookY = 0, lookTX = 0, lookTY = 0;
  let starMesh = fir.star;
  let lastHover = 0;

  function frame() {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!inView) return;
    t += dt;

    rig.update(dt);
    snow.update(dt);
    stars.material.uniforms.uTime.value = t;
    aurora.material.uniforms.uTime.value = t;

    // fir lights breathe, star turns
    if (fir.lights) fir.lights.material.uniforms.uTime.value = t;
    if (starMesh) {
      starMesh.rotation.y += dt * 0.28;
      starMesh.material.emissiveIntensity = 1.7 + Math.sin(t * 1.6) * 0.35;
    }
    if (fir.ornaments) fir.ornaments.rotation.y = Math.sin(t * 0.12) * 0.01;

    // snowman: gentle bob, look toward pointer, wave
    const bob = Math.sin(t * 0.9) * 0.012;
    snowman.body.position.y = bob;
    lookX += (lookTX - lookX) * (1 - Math.exp(-3 * dt));
    lookY += (lookTY - lookY) * (1 - Math.exp(-3 * dt));
    snowman.head.rotation.y = lookX;
    snowman.head.rotation.x = lookY;
    if (wave > 0) {
      wave = Math.max(0, wave - dt * 0.85);
      snowman.armR.rotation.z = snowman.armRBase + Math.sin(t * 11) * 0.55 * wave;
      snowman.armR.rotation.x = Math.sin(t * 5.5) * 0.16 * wave;
      snowman.hat.rotation.z = snowman.hatBase - Math.sin(t * 8) * 0.08 * wave;
    } else {
      snowman.armR.rotation.z = lerp(snowman.armR.rotation.z, snowman.armRBase + Math.sin(t * 0.8) * 0.03, 1 - Math.exp(-4 * dt));
      snowman.hat.rotation.z = lerp(snowman.hat.rotation.z, snowman.hatBase, 1 - Math.exp(-4 * dt));
    }
    snowman.armL.rotation.z = snowman.armLBase - Math.sin(t * 0.7 + 1) * 0.03;
    snowman.scarfTail.rotation.x = 0.12 + Math.sin(t * 1.4) * 0.07;

    // gifts
    gifts.forEach((g) => {
      if (g.anim) {
        g.anim.t = Math.min(1, g.anim.t + dt * 0.9);
        const k = easeOutCubic(g.anim.t);
        g.lid.position.y = k * 1.15;
        g.lid.position.x = k * 0.16;
        g.lid.rotation.z = k * 0.5;
        g.lid.rotation.y = k * 0.12;
        g.glow.material.opacity = Math.sin(k * Math.PI) * 0.9;
        g.glow.scale.setScalar(1.6 + k * 2.4);
        if (g.anim.t >= 1) g.anim = null;
      }
    });

    // bursts
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.life -= dt;
      const p = b.geo.attributes.position.array;
      for (let j = 0; j < b.count; j++) {
        const j3 = j * 3;
        p[j3] += b.vel[j3] * dt;
        p[j3 + 1] += b.vel[j3 + 1] * dt;
        p[j3 + 2] += b.vel[j3 + 2] * dt;
        b.vel[j3 + 1] -= 2.2 * dt;
        b.vel[j3] *= 0.995;
        b.vel[j3 + 2] *= 0.995;
      }
      b.geo.attributes.position.needsUpdate = true;
      b.mat.opacity = Math.max(0, b.life / b.maxLife);
      if (b.life <= 0) {
        scene.remove(b.points);
        b.geo.dispose();
        b.mat.dispose();
        bursts.splice(i, 1);
      }
    }

    // chimney smoke
    updateSmoke(dt);

    // sparkle the snow a little
    renderer.render(scene, camera);
  }

  /* ---------------- smoke ---------------- */
  const smokeGeo = new THREE.BufferGeometry();
  const smokeCount = 46;
  const smokePos = new Float32Array(smokeCount * 3);
  const smokeSeed = [];
  for (let i = 0; i < smokeCount; i++) {
    const s = Math.random();
    smokeSeed.push({ t: s, drift: rand(-0.3, 0.3), spin: rand(0, 6) });
    smokePos[i * 3] = 0;
    smokePos[i * 3 + 1] = -10;
    smokePos[i * 3 + 2] = 0;
  }
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({
    size: 0.9, map: glowTexture(), color: 0xc9d8d4, transparent: true,
    opacity: 0.22, depthWrite: false, sizeAttenuation: true
  });
  const smoke = new THREE.Points(smokeGeo, smokeMat);
  smoke.frustumCulled = false;
  scene.add(smoke);
  const chimneyWorld = new THREE.Vector3(-0.3, 6.05, -8.0);
  smoke.position.copy(chimneyWorld);

  function updateSmoke(dt) {
    const p = smokeGeo.attributes.position.array;
    for (let i = 0; i < smokeCount; i++) {
      const s = smokeSeed[i];
      s.t += dt * 0.075;
      if (s.t > 1) { s.t = 0; s.drift = rand(-0.3, 0.3); }
      p[i * 3] = s.drift * s.t * 3 + Math.sin(s.t * 6 + s.spin) * 0.35;
      p[i * 3 + 1] = s.t * 4.6;
      p[i * 3 + 2] = Math.cos(s.t * 5 + s.spin) * 0.3;
    }
    smokeGeo.attributes.position.needsUpdate = true;
  }

  /* ---------------- gifts: open & reset ---------------- */

  const countEl = document.getElementById('giftCount');
  const barEl = document.getElementById('giftBar');
  const resetBtn = document.getElementById('giftReset');
  const totalEl = document.getElementById('giftTotal');
  let opened = 0;
  if (totalEl) totalEl.textContent = String(gifts.length).padStart(2, '0');

  function paintCount() {
    if (countEl) countEl.textContent = String(opened).padStart(2, '0');
    if (barEl) {
      barEl.setAttribute('data-pulse', 'true');
      window.setTimeout(() => barEl.setAttribute('data-pulse', 'false'), 720);
    }
    if (resetBtn) {
      resetBtn.disabled = opened === 0;
      resetBtn.setAttribute('aria-label', opened === 0 ? 'No gifts opened yet' : `Wrap the ${opened} opened gifts again`);
    }
    if (totalEl) totalEl.textContent = String(gifts.length).padStart(2, '0');
  }
  paintCount();

  function openGift(g) {
    if (g.opened) return;
    g.opened = true;
    g.anim = { t: 0 };
    opened += 1;
    Sound.bell(660 * Math.pow(2, (Math.random() * 7 | 0) / 12), 0, 2.2, 0.5);
    Sound.chime([0, 7], 880, 0.08, 0.25);
    burst(g.group.position);
    paintCount();
    if (opened === gifts.length) {
      window.setTimeout(() => Sound.peal(), 500);
      const hint = document.getElementById('giftHint');
      if (hint) hint.textContent = 'Every box is open. The mess is part of the fun.';
    }
  }

  function resetGifts() {
    gifts.forEach((g) => {
      g.opened = false;
      g.anim = null;
      g.lid.position.set(0, 0, 0);
      g.lid.rotation.set(0, 0, 0);
      g.glow.material.opacity = 0;
      g.glow.scale.setScalar(0.6);
    });
    opened = 0;
    paintCount();
    Sound.chime([0, 4, 7], 523, 0.12, 0.35);
  }

  function burst(pos) {
    const count = 60;
    const geo = new THREE.BufferGeometry();
    const p = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [0xf5b731, 0xd92b3a, 0x7dd3fc, 0xf4f7f5, 0xff8a3d];
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      p[i * 3] = pos.x + rand(-0.2, 0.2);
      p[i * 3 + 1] = pos.y + rand(0.4, 1.0);
      p[i * 3 + 2] = pos.z + rand(-0.2, 0.2);
      const a = rand(0, Math.PI * 2);
      const s = rand(1.2, 4.2);
      vel[i * 3] = Math.cos(a) * s;
      vel[i * 3 + 1] = rand(2.4, 5.4);
      vel[i * 3 + 2] = Math.sin(a) * s;
      c.setHex(palette[i % palette.length]);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = burstMat.clone();
    mat.opacity = 1;
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);
    bursts.push({ geo, mat, vel, points, life: 1.7, maxLife: 1.7, count });
  }

  if (resetBtn) resetBtn.addEventListener('click', resetGifts);

  /* ---------------- pointer picking ---------------- */

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let down = null;

  function pick(ev) {
    const r = canvas.getBoundingClientRect();
    ndc.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects([...pickables, snowmanPick], true);
    if (!hits.length) return null;
    let o = hits[0].object;
    while (o && !o.userData.pick) o = o.parent;
    return o || null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    const quick = performance.now() - down.t < 650;
    down = null;
    if (dist > 10 || !quick) return;
    const obj = pick(e);
    if (!obj) return;
    if (window.__village) window.__village.lastPick = obj.userData.pick;
    if (obj.userData.pick === 'snowman') {
      wave = 1;
      Sound.bell(Sound.notes.G5, 0, 1.8, 0.55);
      Sound.bell(Sound.notes.C6, 0.06, 1.6, 0.3);
      snowman.head.rotation.z = 0.06;
      window.setTimeout(() => { snowman.head.rotation.z = 0; }, 900);
    } else if (obj.userData.pick === 'gift') {
      openGift(obj.userData.gift);
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (rig.dragging) return;
    const now = performance.now();
    if (now - lastHover < 110) return;
    lastHover = now;
    const r = canvas.getBoundingClientRect();
    lookTX = clamp(((e.clientX - r.left) / r.width - 0.5) * 0.5, -0.22, 0.22);
    lookTY = clamp(((e.clientY - r.top) / r.height - 0.5) * 0.35, -0.14, 0.14);
    const obj = pick(e);
    canvas.style.cursor = obj ? 'pointer' : '';
  });

  /* ---------------- camera presets ---------------- */

  const VIEWS = {
    full: { position: [13, 8.8, 21], target: [-3.6, 2.8, -1.2] },
    snowman: { position: [2.0, 3.4, 13.8], target: [-3.2, 1.9, 3.6] },
    gifts: { position: [7.6, 3.0, 10.2], target: [1.6, 0.8, 2.4] },
    tree: { position: [17, 6.8, 9], target: [-2, 4.6, -9] }
  };

  const presetBtns = [...document.querySelectorAll('.preset[data-view]')];
  function setView(key, announce = true) {
    const v = VIEWS[key] || VIEWS.full;
    rig.setPreset(v, reduce ? 0.01 : 1.6);
    presetBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === key ? 'true' : 'false'));
    if (announce) Sound.whoosh();
  }
  presetBtns.forEach((b) => b.addEventListener('click', () => {
    Sound.unlock();
    setView(b.dataset.view);
  }));

  const giftPrompt = document.getElementById('giftPrompt');
  if (giftPrompt) {
    giftPrompt.addEventListener('click', () => {
      setView('gifts');
      const closed = gifts.filter((g) => !g.opened);
      if (closed.length) {
        const g = closed[Math.floor(Math.random() * closed.length)];
        window.setTimeout(() => openGift(g), reduce ? 80 : 900);
      } else {
        resetGifts();
      }
    });
  }

  // keyboard: arrows orbit, 1–4 presets
  window.addEventListener('keydown', (e) => {
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    if (document.querySelector('.drawer[data-open="true"]')) return;
    if (['1', '2', '3', '4'].includes(e.key)) {
      setView(['full', 'snowman', 'gifts', 'tree'][Number(e.key) - 1]);
    }
  });

  /* ---------------- go ---------------- */

  setView('full', false);
  frame();
  console.log(
    '%cHollyhollow%c  village ready · %d gifts · drag to orbit · click the snowman',
    'color:#F5B731;font-weight:600',
    'color:#9DB3A7'
  );

  window.addEventListener('pagehide', () => {
    rig.dispose();
    renderer.dispose();
  });

  /* expose a tiny hook for the verification pass */
  window.__village = {
    scene, camera, renderer, rig, gifts, snowman: snowman.group,
    openFirstGift: () => { const g = gifts.find((x) => !x.opened); if (g) openGift(g); },
    wave: () => { wave = 1; },
    get opened() { return opened; },
    countGifts: () => gifts.length,
    snap: (key) => {
      const v = VIEWS[key] || VIEWS.full;
      rig.target.set(v.target[0], v.target[1], v.target[2]);
      const off = new THREE.Vector3(v.position[0], v.position[1], v.position[2]).sub(rig.target);
      rig.radius = off.length();
      rig.yaw = Math.atan2(off.x, off.z);
      rig.pitch = Math.asin(off.y / off.length());
      rig.tween = null;
      rig.update(0);
      presetBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === key ? 'true' : 'false'));
      renderer.render(scene, camera);
    }
  };
}

/* ==========================================================================
   Builders
   ========================================================================== */

function shadowize(obj) {
  obj.traverse((o) => {
    if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
  });
  return obj;
}

function buildSnowman() {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const snow = new THREE.MeshStandardMaterial({ color: 0xfbfdfc, roughness: 0.78, metalness: 0.02 });
  const coal = new THREE.MeshStandardMaterial({ color: 0x101613, roughness: 0.55, metalness: 0.1 });
  const carrot = new THREE.MeshStandardMaterial({ color: 0xe2662d, roughness: 0.62 });
  const knit = new THREE.MeshStandardMaterial({ color: 0xd92b3a, roughness: 0.92 });
  const knitDark = new THREE.MeshStandardMaterial({ color: 0xa81f2c, roughness: 0.95 });
  const leaf = new THREE.MeshStandardMaterial({ color: 0x1f6b45, roughness: 0.7 });
  const berry = new THREE.MeshStandardMaterial({ color: 0xd92b3a, roughness: 0.5, emissive: 0x6b0d14, emissiveIntensity: 0.3 });
  const felt = new THREE.MeshStandardMaterial({ color: 0x151d1a, roughness: 0.88 });

  const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.82, 24, 18), snow);
  bottom.position.y = 0.76;
  bottom.scale.y = 0.92;
  body.add(bottom);
  const middle = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 18), snow);
  middle.position.y = 1.78;
  body.add(middle);

  // head group — face and hat tilt together
  const head = new THREE.Group();
  head.position.set(0, 2.58, 0);
  body.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 18), snow);
  head.add(skull);

  const eyeGeo = new THREE.SphereGeometry(0.042, 10, 8);
  [-1, 1].forEach((s) => {
    const e = new THREE.Mesh(eyeGeo, coal);
    e.position.set(s * 0.15, 0.11, 0.38);
    head.add(e);
  });
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.52, 10), carrot);
  nose.position.set(0, -0.01, 0.66);
  nose.rotation.x = Math.PI / 2 + 0.08;
  head.add(nose);
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Mesh(eyeGeo, coal);
    const a = (i / 4 - 0.5) * 1.05;
    m.position.set(Math.sin(a) * 0.25, -0.13 - (1 - Math.abs(a) / 0.525) * 0.11, 0.395 - a * a * 0.12);
    m.scale.setScalar(0.72);
    head.add(m);
  }

  // hat, sitting on the crown, tilted just enough to be jaunty
  const hat = new THREE.Group();
  hat.position.set(0.02, 0.4, 0);
  hat.rotation.z = -0.14;
  hat.rotation.x = 0.04;
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.54, 0.07, 24), felt);
  hat.add(brim);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.36, 0.62, 24), felt);
  crown.position.y = 0.33;
  hat.add(crown);
  const bandM = new THREE.Mesh(new THREE.CylinderGeometry(0.365, 0.372, 0.13, 24), knit);
  bandM.position.y = 0.11;
  hat.add(bandM);
  for (let i = 0; i < 3; i++) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), leaf);
    l.scale.set(1.6, 0.4, 0.7);
    l.position.set(0.28 + i * 0.055, 0.13 + i * 0.035, 0.19);
    l.rotation.z = -0.5 + i * 0.35;
    hat.add(l);
  }
  [-0.03, 0.06].forEach((dx, i) => {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 6), berry);
    b.position.set(0.32 + dx, 0.11 + i * 0.07, 0.22);
    hat.add(b);
  });
  head.add(hat);

  // buttons down the middle
  [1.62, 1.82, 2.0].forEach((y) => {
    const m = new THREE.Mesh(eyeGeo, coal);
    m.position.set(0, y, 0.578 - Math.abs(y - 1.8) * 0.1);
    m.scale.setScalar(0.85);
    body.add(m);
  });

  // scarf
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.12, 10, 28), knit);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 2.16;
  scarf.scale.set(1, 1, 0.9);
  body.add(scarf);
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), knitDark);
  knot.position.set(0.34, 2.06, 0.38);
  body.add(knot);
  const scarfTail = new THREE.Group();
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.72, 0.08), knit);
  tail.position.y = -0.34;
  scarfTail.add(tail);
  for (let i = 0; i < 4; i++) {
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.1, 0.03), knitDark);
    fr.position.set(-0.075 + i * 0.05, -0.74, 0);
    scarfTail.add(fr);
  }
  scarfTail.position.set(0.34, 2.0, 0.42);
  scarfTail.rotation.x = 0.16;
  scarfTail.rotation.z = 0.1;
  body.add(scarfTail);

  // twig arms, pivoting at the shoulders
  const twig = new THREE.MeshStandardMaterial({ color: 0x4a3524, roughness: 0.95 });
  function makeArm(sign) {
    const g = new THREE.Group();
    const main = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.045, 1.25, 6), twig);
    main.position.y = 0.62;
    g.add(main);
    const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.026, 0.42, 5), twig);
    t1.position.set(sign * 0.1, 0.98, 0.03);
    t1.rotation.z = sign * -0.8;
    g.add(t1);
    const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.02, 0.3, 5), twig);
    t2.position.set(sign * 0.06, 1.22, -0.05);
    t2.rotation.z = sign * -0.4;
    g.add(t2);
    g.position.set(sign * 0.58, 1.93, 0.02);
    g.rotation.z = sign * -1.05;
    return g;
  }
  const armL = makeArm(-1);
  const armR = makeArm(1);
  body.add(armL, armR);

  shadowize(group);
  group.userData.pick = 'snowman';
  return {
    group,
    body,
    head,
    hat,
    armL,
    armR,
    armLBase: 1.05,
    armRBase: -1.05,
    hatBase: -0.14,
    scarfTail
  };
}

function buildCabin() {
  const g = new THREE.Group();
  const wall = new THREE.MeshStandardMaterial({ color: 0x4b3123, roughness: 0.9 });
  const wallDark = new THREE.MeshStandardMaterial({ color: 0x3a2519, roughness: 0.92 });
  const snow = new THREE.MeshStandardMaterial({ color: 0xe9f2ef, roughness: 0.86 });
  const trim = new THREE.MeshStandardMaterial({ color: 0xd9c9a8, roughness: 0.8 });
  const warm = new THREE.MeshStandardMaterial({
    color: 0xffcf9a, emissive: 0xff9d47, emissiveIntensity: 0.95, roughness: 0.45
  });
  const brick = new THREE.MeshStandardMaterial({ color: 0x6b4033, roughness: 0.95 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(5.4, 3.2, 4.4), wall);
  base.position.y = 1.6;
  g.add(base);

  // timber beams
  for (let i = 0; i < 5; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.2, 0.06), wallDark);
    beam.position.set(-2.2 + i * 1.1, 1.6, 2.21);
    g.add(beam);
  }
  const sill = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.14, 4.5), trim);
  sill.position.y = 0.14;
  g.add(sill);

  // gable triangles
  const triShape = new THREE.Shape();
  triShape.moveTo(-2.7, 0);
  triShape.lineTo(2.7, 0);
  triShape.lineTo(0, 1.95);
  triShape.closePath();
  const triGeo = new THREE.ShapeGeometry(triShape);
  const frontGable = new THREE.Mesh(triGeo, wall);
  frontGable.position.set(0, 3.2, 2.21);
  g.add(frontGable);
  const backGable = frontGable.clone();
  backGable.position.z = -2.21;
  backGable.rotation.y = Math.PI;
  g.add(backGable);

  // roof slabs
  const slope = Math.atan2(1.95, 2.7);
  const slabLen = Math.hypot(2.7, 1.95) + 0.5;
  [-1, 1].forEach((s) => {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(slabLen, 0.18, 5.0), snow);
    slab.position.set(s * 1.3, 3.42, 0);
    slab.rotation.z = -s * slope;
    g.add(slab);
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(slabLen, 0.1, 0.08), wallDark);
    fascia.position.set(s * 1.44, 3.28, 2.48);
    fascia.rotation.z = -s * slope;
    g.add(fascia);
  });
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.2, 5.05), snow);
  ridge.position.set(0, 5.22, 0);
  g.add(ridge);

  // chimney
  const chim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 2.0, 0.72), brick);
  chim.position.set(1.55, 5.0, -1.3);
  g.add(chim);
  const chimCap = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 0.92), snow);
  chimCap.position.set(1.55, 6.02, -1.3);
  g.add(chimCap);

  // windows + door
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.15), warm);
  win.position.set(-1.55, 1.95, 2.22);
  g.add(win);
  const win2 = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.95), warm);
  win2.position.set(2.19, 1.9, 1.2);
  win2.rotation.y = Math.PI / 2;
  g.add(win2);
  const frameMat = trim;
  [[-1.55, 1.95, 2.24, 1.2, 1.3, 0], [2.21, 1.9, 1.2, 0.95, 1.1, Math.PI / 2]].forEach(([x, y, z, w, h, ry]) => {
    for (let i = 0; i < 4; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(i % 2 ? 0.06 : w, i % 2 ? h : 0.06, 0.05), frameMat);
      bar.position.set(x + (i % 2 ? (i < 2 ? -w / 2 : w / 2) : 0), y + (i % 2 ? 0 : (i < 2 ? -h / 2 : h / 2)), z);
      bar.rotation.y = ry;
      g.add(bar);
    }
  });

  const door = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.95, 0.12), wallDark);
  door.position.set(0.7, 0.98, 2.24);
  g.add(door);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), trim);
  knob.position.set(1.12, 1.0, 2.33);
  g.add(knob);
  // wreath
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.075, 8, 20), new THREE.MeshStandardMaterial({ color: 0x1e5c3d, roughness: 0.8 }));
  wreath.position.set(0.7, 1.55, 2.32);
  g.add(wreath);
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), new THREE.MeshStandardMaterial({ color: 0xd92b3a }));
    const a = (i / 4) * Math.PI * 2;
    b.position.set(0.7 + Math.cos(a) * 0.25, 1.55 + Math.sin(a) * 0.25, 2.35);
    g.add(b);
  }

  // icicles under the front eave
  for (let i = 0; i < 11; i++) {
    const len = rand(0.14, 0.42);
    const ic = new THREE.Mesh(new THREE.ConeGeometry(0.045, len, 5), snow);
    ic.position.set(-2.45 + i * 0.49, 3.44 - len / 2, 2.5);
    ic.rotation.x = Math.PI;
    g.add(ic);
  }

  // a string of warm bulbs under the eave
  for (let i = 0; i < 9; i++) {
    const bx = -2.3 + i * 0.58;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshStandardMaterial({
      color: 0xffd18a, emissive: 0xffb050, emissiveIntensity: 2.4
    }));
    bulb.position.set(bx, 3.3 - Math.sin((i / 8) * Math.PI) * 0.08, 2.5);
    g.add(bulb);
    const bg = glowSprite(0xffb050, 0.55, 0.62);
    bg.position.copy(bulb.position);
    g.add(bg);
  }

  // porch lantern
  const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.16), new THREE.MeshStandardMaterial({
    color: 0xffd9a0, emissive: 0xffb056, emissiveIntensity: 2.6, roughness: 0.4
  }));
  lantern.position.set(1.42, 2.2, 2.34);
  g.add(lantern);
  const lg = glowSprite(0xffb35c, 0.9, 0.7);
  lg.position.copy(lantern.position);
  g.add(lg);

  // window glow sprites
  const wg = glowSprite(0xffb35c, 2.1, 0.55);
  wg.position.set(-1.55, 1.95, 2.4);
  g.add(wg);
  const wg2 = glowSprite(0xffb35c, 1.6, 0.45);
  wg2.position.set(2.5, 1.9, 1.2);
  g.add(wg2);

  shadowize(g);
  return g;
}

function buildFir({ height = 9, radius = 2.8, tiers = 5, seed = 1, lights = 90, ornaments = 26, star: withStar = true }) {
  const group = new THREE.Group();
  const R = rng(seed);
  const foliage = new THREE.MeshStandardMaterial({ color: 0x1a4c3a, roughness: 0.85 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xe8f1ee, roughness: 0.88 });
  const trunkH = height * 0.14;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.1, radius * 0.16, trunkH, 8),
    new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.95 })
  );
  trunk.position.y = trunkH / 2;
  group.add(trunk);

  const tierStep = (height - trunkH) / (tiers * 0.82);
  const tierData = [];
  for (let i = 0; i < tiers; i++) {
    const k = i / tiers;
    const r = radius * (1 - k * 0.74);
    const h = tierStep * (1.22 - k * 0.16);
    const y = trunkH + i * (height - trunkH) * (0.82 / tiers) + h * 0.45;
    tierData.push({ r, h, y });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 11), foliage);
    cone.position.y = y;
    cone.rotation.y = R() * Math.PI;
    group.add(cone);
    const cap = new THREE.Mesh(new THREE.TorusGeometry(r * 0.84, Math.max(0.04, r * 0.07), 6, 18), snowMat);
    cap.rotation.x = Math.PI / 2;
    cap.position.y = y - h * 0.4;
    group.add(cap);
    // a few snow clumps on the branch edges
    for (let j = 0; j < 3; j++) {
      const a = R() * Math.PI * 2;
      const cl = new THREE.Mesh(new THREE.SphereGeometry(r * 0.08, 7, 5), snowMat);
      cl.position.set(Math.cos(a) * r * 0.72, y - h * 0.34 + R() * 0.1, Math.sin(a) * r * 0.72);
      cl.scale.y = 0.45;
      group.add(cl);
    }
  }

  const crownY = height * 0.94;
  let star = null;
  if (withStar) {
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xffcf63, emissive: 0xf5b731, emissiveIntensity: 1.9, metalness: 0.55, roughness: 0.25
    });
    star = new THREE.Mesh(new THREE.ExtrudeGeometry(starShape(0.42, 0.18), {
      depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2
    }), starMat);
    star.geometry.center();
    star.position.y = crownY + 0.45;
    group.add(star);
    const starGlow = glowSprite(0xffc964, 1.4, 0.42);
    starGlow.position.copy(star.position);
    group.add(starGlow);
  }

  /* fairy lights */
  let lightPoints = null;
  if (lights > 0) {
    const count = lights;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const phase = new Float32Array(count);
    const size = new Float32Array(count);
    const palette = [0xf5b731, 0xf5b731, 0xff6b5e, 0x7dd3fc, 0xffd479];
    const c = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const ti = Math.min(tiers - 1, Math.floor(t * tiers));
      const lt = t * tiers - ti;
      const td = tierData[ti];
      const nxt = tierData[ti + 1];
      const topY = nxt ? nxt.y - nxt.h / 2 : td.y + td.h * 0.44;
      const uMax = Math.min(0.92, Math.max(0.3, (topY - (td.y - td.h / 2)) / td.h));
      const u = 0.06 + lt * (uMax - 0.06);
      const y = td.y - td.h / 2 + u * td.h;
      const r = Math.max(0.05, td.r * (1 - u)) * 1.03;
      const a = t * Math.PI * 17 + R() * 0.35;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(a) * r;
      c.setHex(palette[Math.floor(R() * palette.length)]);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      phase[i] = R() * Math.PI * 2;
      size[i] = 0.09 + R() * 0.06;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uTwinkle: { value: 0.6 }, uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) } },
      vertexShader: `
        attribute float aPhase; attribute float aSize; attribute vec3 aColor;
        varying vec3 vColor; varying float vTw;
        uniform float uTime; uniform float uTwinkle; uniform float uPixelRatio;
        void main(){
          vColor = aColor;
          vTw = 1.0 + sin(uTime * 2.4 + aPhase) * 0.55 * uTwinkle;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float tw = max(0.15, vTw);
          gl_PointSize = aSize * tw * uPixelRatio * (980.0 / max(0.001, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vColor; varying float vTw;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float core = smoothstep(0.5, 0.05, d);
          float halo = smoothstep(0.5, 0.0, d) * 0.35;
          gl_FragColor = vec4(vColor, (core + halo) * clamp(vTw, 0.2, 1.6));
        }`
    });
    lightPoints = new THREE.Points(geo, mat);
    lightPoints.frustumCulled = false;
    group.add(lightPoints);
  }

  /* ornaments */
  let ornMesh = null;
  if (ornaments > 0) {
    const geo = new THREE.SphereGeometry(0.135, 12, 10);
    const mat = new THREE.MeshStandardMaterial({ metalness: 0.85, roughness: 0.22 });
    ornMesh = new THREE.InstancedMesh(geo, mat, ornaments);
    const dummy = new THREE.Object3D();
    const palette = [0xd92b3a, 0xf5b731, 0x7dd3fc, 0xf4f7f5, 0xf0606c];
    const col = new THREE.Color();
    for (let i = 0; i < ornaments; i++) {
      const t = (i + 0.5) / ornaments;
      const ti = Math.min(tiers - 1, Math.floor(t * tiers));
      const lt = t * tiers - ti;
      const td = tierData[ti];
      const nxt = tierData[ti + 1];
      const topY = nxt ? nxt.y - nxt.h / 2 : td.y + td.h * 0.44;
      const uMax = Math.min(0.9, Math.max(0.3, (topY - (td.y - td.h / 2)) / td.h));
      const u = 0.1 + lt * (uMax - 0.1);
      const y = td.y - td.h / 2 + u * td.h;
      const r = Math.max(0.07, td.r * (1 - u)) * 0.97;
      const a = t * Math.PI * 13 + R() * 0.8;
      dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      dummy.scale.setScalar(0.8 + R() * 0.7);
      dummy.rotation.set(R() * 0.4, R() * Math.PI, R() * 0.4);
      dummy.updateMatrix();
      ornMesh.setMatrixAt(i, dummy.matrix);
      col.setHex(palette[Math.floor(R() * palette.length)]);
      ornMesh.setColorAt(i, col);
    }
    ornMesh.instanceMatrix.needsUpdate = true;
    if (ornMesh.instanceColor) ornMesh.instanceColor.needsUpdate = true;
    group.add(ornMesh);
  }

  shadowize(group);
  return { group, star, lights: lightPoints, ornaments: ornMesh };
}

function starShape(outer, inner) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

function buildGift(spec, index) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: spec.body, roughness: 0.52, metalness: 0.06 });
  const ribbonMat = new THREE.MeshStandardMaterial({ color: spec.ribbon, roughness: 0.32, metalness: 0.12 });
  const lidGroup = new THREE.Group();

  const body = new THREE.Mesh(new THREE.BoxGeometry(spec.w, spec.h, spec.d), bodyMat);
  body.position.y = spec.h / 2;
  group.add(body);

  // ribbon cross on the body
  const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, spec.h + 0.012, spec.d + 0.012), ribbonMat);
  r1.position.y = spec.h / 2;
  group.add(r1);
  const r2 = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.012, spec.h + 0.012, 0.16), ribbonMat);
  r2.position.y = spec.h / 2;
  group.add(r2);

  // lid
  const lid = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.07, spec.h * 0.2, spec.d + 0.07), bodyMat);
  lid.position.y = spec.h * 0.92;
  lidGroup.add(lid);
  const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, spec.h * 0.21, spec.d + 0.08), ribbonMat);
  l1.position.y = spec.h * 0.92;
  lidGroup.add(l1);
  const l2 = new THREE.Mesh(new THREE.BoxGeometry(spec.w + 0.08, spec.h * 0.21, 0.18), ribbonMat);
  l2.position.y = spec.h * 0.92;
  lidGroup.add(l2);
  // bow
  const bowR = Math.min(spec.w, spec.d) * 0.26;
  [-1, 1].forEach((s) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(bowR * 0.72, bowR * 0.3, 8, 14), ribbonMat);
    loop.position.set(s * bowR * 0.66, spec.h * 1.06, 0);
    loop.rotation.z = s * 0.55;
    loop.rotation.y = s * 0.35;
    loop.scale.set(1, 0.82, 0.7);
    lidGroup.add(loop);
  });
  const knotBall = new THREE.Mesh(new THREE.SphereGeometry(bowR * 0.42, 8, 6), ribbonMat);
  knotBall.position.y = spec.h * 1.06;
  lidGroup.add(knotBall);
  group.add(lidGroup);

  const glow = glowSprite(0xffd47a, 0.6, 0);
  glow.position.y = spec.h * 0.7;
  group.add(glow);

  group.position.set(spec.x, 0, spec.z);
  group.rotation.y = spec.yaw;
  const gift = { group, lid: lidGroup, glow, opened: false, anim: null, index };
  group.userData.pick = 'gift';
  group.userData.gift = gift;
  shadowize(group);
  return gift;
}

function buildSleigh() {
  const g = new THREE.Group();
  const red = new THREE.MeshStandardMaterial({ color: 0xb32433, roughness: 0.42, metalness: 0.15 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf5b731, roughness: 0.3, metalness: 0.75 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x2a1a14, roughness: 0.8 });
  const fur = new THREE.MeshStandardMaterial({ color: 0xf4f7f5, roughness: 0.95 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xf0c8a8, roughness: 0.75 });
  const deer = new THREE.MeshStandardMaterial({ color: 0x4a3527, roughness: 0.9 });
  const antler = new THREE.MeshStandardMaterial({ color: 0xd8cbb0, roughness: 0.7 });

  // runners
  [-0.55, 0.55].forEach((x) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, 0.34, 1.5),
      new THREE.Vector3(x, 0.08, 0.7),
      new THREE.Vector3(x, 0.04, -1.0),
      new THREE.Vector3(x, 0.42, -1.45)
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.045, 6, false), gold);
    g.add(tube);
  });
  [-0.55, 0.55].forEach((x) => {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 6), dark);
    strut.position.set(x, 0.42, 0.45);
    strut.rotation.x = 0.1;
    g.add(strut);
  });

  // body
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 2.0), red);
  body.position.set(0, 0.72, 0);
  g.add(body);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.12, 1.4), gold);
  seat.position.set(0, 1.04, 0.06);
  g.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.75, 0.14), red);
  back.position.set(0, 1.35, 0.92);
  back.rotation.x = -0.16;
  g.add(back);
  const rail = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.05, 6, 20, Math.PI), gold);
  rail.position.set(0, 1.08, -0.86);
  rail.rotation.y = Math.PI / 2;
  rail.rotation.z = Math.PI;
  g.add(rail);
  // gold trim along the body
  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.07, 0.06), gold);
  trim.position.set(0, 0.95, -1.0);
  g.add(trim);

  // Santa, seated and stylised
  const santa = new THREE.Group();
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.34, 6, 10), red);
  torso.position.y = 0.4;
  santa.add(torso);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.265, 0.1, 10), dark);
  belt.position.y = 0.31;
  santa.add(belt);
  const headM = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), skin);
  headM.position.y = 0.79;
  santa.add(headM);
  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), fur);
  beard.scale.set(0.95, 1.15, 0.8);
  beard.position.set(0, 0.71, 0.09);
  santa.add(beard);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 10), red);
  hat.position.set(0, 1.02, -0.02);
  hat.rotation.x = -0.28;
  santa.add(hat);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), fur);
  pom.position.set(0, 1.21, -0.14);
  santa.add(pom);
  const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.3, 4, 8), red);
  arm.position.set(0.24, 0.52, 0.1);
  arm.rotation.z = 0.85;
  santa.add(arm);
  santa.position.set(0, 0.82, 0.28);
  g.add(santa);
  // gifts in the back
  const g1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 0.34), new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.5 }));
  g1.position.set(-0.28, 1.28, 0.62);
  g.add(g1);
  const g2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.28), new THREE.MeshStandardMaterial({ color: 0xf5b731, roughness: 0.5 }));
  g2.position.set(0.24, 1.26, 0.6);
  g.add(g2);

  // two reindeer in front
  [-0.5, 0.5].forEach((x, i) => {
    const r = new THREE.Group();
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.62, 6, 10), deer);
    b.rotation.x = Math.PI / 2;
    b.position.y = 1.0;
    r.add(b);
    const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.3, 4, 8), deer);
    neck.position.set(0, 1.28, -0.46);
    neck.rotation.x = -0.55;
    r.add(neck);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, 0.34), deer);
    hd.position.set(0, 1.46, -0.64);
    r.add(hd);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.18), new THREE.MeshStandardMaterial({ color: 0x33241a, roughness: 0.9 }));
    snout.position.set(0, 1.42, -0.82);
    r.add(snout);
    [-1, 1].forEach((s) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 5), deer);
      ear.position.set(s * 0.09, 1.56, -0.58);
      ear.rotation.z = s * 0.5;
      r.add(ear);
      // antlers
      const a1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.38, 5), antler);
      a1.position.set(s * 0.1, 1.72, -0.6);
      a1.rotation.z = s * 0.35;
      r.add(a1);
      const a2 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.22, 5), antler);
      a2.position.set(s * 0.19, 1.83, -0.55);
      a2.rotation.z = s * 0.9;
      r.add(a2);
    });
    // legs
    [[-0.14, -0.3], [0.14, -0.3], [-0.14, 0.32], [0.14, 0.32]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.82, 5), deer);
      leg.position.set(lx, 0.42, lz);
      r.add(leg);
    });
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), fur);
    tail.position.set(0, 1.1, 0.48);
    r.add(tail);
    r.position.set(x, 0, -2.35 - i * 1.55);
    r.scale.setScalar(0.94);
    g.add(r);
  });

  shadowize(g);
  return g;
}

function buildStall() {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x4e3626, roughness: 0.9 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xefe4cb, roughness: 0.85 });
  const cran = new THREE.MeshStandardMaterial({ color: 0xd92b3a, roughness: 0.8 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf5b731, emissive: 0xb47a10, emissiveIntensity: 0.35, roughness: 0.4 });

  [-1.35, 1.35].forEach((x) => {
    [-0.75, 0.75].forEach((z) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.5, 0.1), wood);
      post.position.set(x, 1.25, z);
      g.add(post);
    });
  });
  const counter = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.16, 1.7), wood);
  counter.position.y = 0.95;
  g.add(counter);
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.85, 1.6), cream);
  skirt.position.y = 0.47;
  g.add(skirt);

  // striped awning
  const stripeCanvas = document.createElement('canvas');
  stripeCanvas.width = 256; stripeCanvas.height = 64;
  const cx = stripeCanvas.getContext('2d');
  for (let i = 0; i < 8; i++) {
    cx.fillStyle = i % 2 ? '#d92b3a' : '#f4efe2';
    cx.fillRect((i * 256) / 8, 0, 256 / 8, 64);
  }
  const stripeTex = new THREE.CanvasTexture(stripeCanvas);
  stripeTex.colorSpace = THREE.SRGBColorSpace;
  const awnMat = new THREE.MeshStandardMaterial({ map: stripeTex, roughness: 0.85, side: THREE.DoubleSide });
  const awn = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 1.7), awnMat);
  awn.position.set(0, 2.62, 0.15);
  awn.rotation.x = -Math.PI / 2 + 0.22;
  g.add(awn);
  const valance = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.24, 0.04), cran);
  valance.position.set(0, 2.34, 1.02);
  g.add(valance);

  // little goods
  const ballGeo = new THREE.SphereGeometry(0.13, 10, 8);
  const colors = [0xd92b3a, 0xf5b731, 0x7dd3fc, 0xf4f7f5];
  for (let i = 0; i < 8; i++) {
    const b = new THREE.Mesh(ballGeo, new THREE.MeshStandardMaterial({
      color: colors[i % 4], metalness: 0.7, roughness: 0.3
    }));
    b.position.set(-1.15 + (i % 4) * 0.5, 1.14, i < 4 ? -0.25 : 0.25);
    g.add(b);
  }
  // string of bulbs
  for (let i = 0; i < 7; i++) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), new THREE.MeshStandardMaterial({
      color: 0xffd18a, emissive: 0xffb050, emissiveIntensity: 2.2
    }));
    bulb.position.set(-1.5 + i * 0.5, 2.1 - Math.sin((i / 6) * Math.PI) * 0.12, 1.0);
    g.add(bulb);
    const gl = glowSprite(0xffb050, 0.55, 0.7);
    gl.position.copy(bulb.position);
    g.add(gl);
  }

  shadowize(g);
  return g;
}

/* Hollyhollow — the tree & snowfall decorator lab.
   Four dials wired to one live three.js scene. */

import * as THREE from '../vendor/three.module.min.js';
import { Sound } from './sound.js';
import {
  makeRenderer, fitRenderer, glowSprite, glowTexture, Snowfall, addStars, addSky, addAurora,
  makeGround, CameraRig, rng, rand, lerp, clamp, reducedMotion
} from './scene-kit.js';

const stage = document.getElementById('labStage');
const canvas = document.getElementById('labCanvas');

const DEFAULTS = { snow: 55, twinkle: 62, density: 55, warmth: 70 };
const PRESETS = {
  quiet: { snow: 26, twinkle: 20, density: 34, warmth: 46 },
  fair: { snow: 55, twinkle: 78, density: 84, warmth: 90 },
  midnight: { snow: 9, twinkle: 10, density: 44, warmth: 8 },
  first: { snow: 92, twinkle: 34, density: 18, warmth: 62 }
};

function start() {
  let renderer;
  try {
    renderer = makeRenderer(canvas, { shadows: true, maxDpr: 1.7, preserveDrawingBuffer: true });
  } catch (err) {
    stage.setAttribute('data-gl', 'off');
    return;
  }
  const reduce = reducedMotion();
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a1e16, 0.013);

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
  const rig = new CameraRig(camera, canvas, {
    position: [16, 9, 24],
    target: [-1.5, 6.0, 0],
    minRadius: 7,
    maxRadius: 34,
    minPitch: 0.06,
    maxPitch: 1.1,
    autoDrift: reduce ? 0 : 0.01
  });

  addSky(scene, { top: 0x0a2030, mid: 0x0b2118, bottom: 0x06150e, radius: 130 });
  const stars = addStars(scene, { radius: 105, count: 560 });
  const aurora = addAurora(scene, { width: 80, height: 28, z: -54, y: 26 });

  scene.add(new THREE.HemisphereLight(0x9dc6d8, 0x0b2118, 0.58));
  const moonLight = new THREE.DirectionalLight(0xc9e2ef, 1.25);
  moonLight.position.set(-16, 22, 10);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.left = -18;
  moonLight.shadow.camera.right = 18;
  moonLight.shadow.camera.top = 20;
  moonLight.shadow.camera.bottom = -18;
  moonLight.shadow.camera.near = 1;
  moonLight.shadow.camera.far = 70;
  moonLight.shadow.bias = -0.0006;
  moonLight.shadow.normalBias = 0.03;
  scene.add(moonLight);
  const rim = new THREE.DirectionalLight(0x7dd3fc, 0.5);
  rim.position.set(10, 8, -16);
  scene.add(rim);

  const ground = makeGround({ size: 96, seg: 58, color: 0xdfeae7, bump: 0.24, rise: 0.02 });
  scene.add(ground);

  /* ---------------- the fir ---------------- */

  const fir = buildLabFir({ height: 12.6, radius: 3.55, tiers: 6, lights: 300, ornaments: 200 });
  fir.group.position.set(0.4, 0, -0.4);
  scene.add(fir.group);
  const firLight = new THREE.PointLight(0xffc273, 5, 12, 2);
  firLight.position.set(0.4, 5.2, 2.2);
  scene.add(firLight);

  /* ---------------- cabin ---------------- */

  const cabin = buildLabCabin();
  cabin.group.position.set(-7.6, 0, -6.2);
  cabin.group.rotation.y = 0.38;
  scene.add(cabin.group);

  /* ---------------- extras ---------------- */

  [[9.6, 0.7, -6.0, 5.8], [-10.5, 0.8, -5.0, 6.0], [7.2, 0.6, 4.4, 4.8], [-4.5, 0.8, -12, 6.2]].forEach(([x, r, z, h], i) => {
    const t = buildLabFir({ height: h, radius: r, tiers: 4, lights: i < 3 ? 34 : 0, ornaments: 0, seed: 90 + i, star: false });
    t.group.position.set(x, 0, z);
    t.group.rotation.y = i * 0.8;
    scene.add(t.group);
  });

  // presents under the tree
  const giftSpecs = [
    [2.7, 1.7, 0.9, 0.72, 0.9, 0xd92b3a, 0xf5b731, 0.3],
    [3.4, 0.7, 0.66, 0.6, 0.66, 0x7dd3fc, 0xf4f7f5, -0.3],
    [1.7, 2.4, 0.6, 0.9, 0.6, 0xf4f7f5, 0xd92b3a, 0.6],
    [-1.6, 2.2, 0.8, 0.66, 0.62, 0xf5b731, 0x0b2118, -0.4]
  ];
  giftSpecs.forEach(([x, z, w, h, d, body, ribbon, yaw]) => {
    const g = new THREE.Group();
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: body, roughness: 0.5 }));
    b.position.y = h / 2;
    g.add(b);
    const rm = new THREE.MeshStandardMaterial({ color: ribbon, roughness: 0.35, metalness: 0.2 });
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.15, h + 0.01, d + 0.01), rm);
    r1.position.y = h / 2;
    g.add(r1);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.01, h + 0.01, 0.15), rm);
    r2.position.y = h / 2;
    g.add(r2);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.05, 6, 12), rm);
    bow.position.y = h + 0.02;
    bow.rotation.x = Math.PI / 2;
    g.add(bow);
    g.position.set(x, 0, z);
    g.rotation.y = yaw;
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    scene.add(g);
  });

  // two lamp posts
  [[7.8, -4.6], [-9.4, 2.2]].forEach(([x, z]) => {
    const post = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 3.0, 8), new THREE.MeshStandardMaterial({ color: 0x1d2a24, roughness: 0.7, metalness: 0.3 }));
    pole.position.y = 1.5;
    post.add(pole);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.46, 0.3), new THREE.MeshStandardMaterial({
      color: 0xffe0a3, emissive: 0xffb85c, emissiveIntensity: 2.2, roughness: 0.3
    }));
    glass.position.y = 3.12;
    post.add(glass);
    const glow = glowSprite(0xffb35c, 1.3, 0.75);
    glow.position.y = 3.12;
    post.add(glow);
    post.position.set(x, 0, z);
    scene.add(post);
  });

  /* ---------------- snow ---------------- */

  const snow = new Snowfall({ count: 2600, area: 44, height: 27, size: 0.13, opacity: 0.9 });
  scene.add(snow.points);

  /* ---------------- smoke ---------------- */

  const smokeCount = 70;
  const smokeGeo = new THREE.BufferGeometry();
  const smokePos = new Float32Array(smokeCount * 3);
  const smokeSeeds = [];
  for (let i = 0; i < smokeCount; i++) {
    smokeSeeds.push({ t: Math.random(), drift: rand(-0.4, 0.4), spin: rand(0, 6) });
    smokePos[i * 3 + 1] = -5;
  }
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({
    size: 1.0, map: glowTexture(), color: 0xc9d8d4, transparent: true, opacity: 0.25,
    depthWrite: false, sizeAttenuation: true
  });
  const smoke = new THREE.Points(smokeGeo, smokeMat);
  smoke.frustumCulled = false;
  smoke.position.set(-6.3, 5.7, -7.6);
  scene.add(smoke);

  /* ---------------- state & sliders ---------------- */

  const state = { ...DEFAULTS };
  const sliders = {
    snow: document.getElementById('snowRange'),
    twinkle: document.getElementById('twinkleRange'),
    density: document.getElementById('densityRange'),
    warmth: document.getElementById('warmthRange')
  };
  const outs = {
    snow: document.getElementById('snowOut'),
    twinkle: document.getElementById('twinkleOut'),
    density: document.getElementById('densityOut'),
    warmth: document.getElementById('warmthOut')
  };
  const statOrn = document.getElementById('statOrn');
  const statBulbs = document.getElementById('statBulbs');
  const statSnow = document.getElementById('statSnow');
  const consoleEl = document.querySelector('.lab-caption p');

  if (statBulbs) statBulbs.textContent = String(fir.lightCount);

  function paintSliders() {
    Object.entries(sliders).forEach(([key, el]) => {
      if (!el) return;
      el.value = String(state[key]);
      el.style.setProperty('--fill', `${state[key]}%`);
      if (outs[key]) outs[key].textContent = String(state[key]);
    });
    if (statSnow) statSnow.textContent = `${state.snow}%`;
  }

  function apply() {
    // snowfall
    snow.setIntensity(state.snow / 100);
    // fairy lights
    if (fir.lights) {
      fir.lights.material.uniforms.uTwinkle.value = (state.twinkle / 100) * 1.15;
      fir.lights.material.uniforms.uGlow.value = 0.65 + (state.twinkle / 100) * 0.5;
    }
    // ornaments
    const n = Math.round((state.density / 100) * fir.maxOrnaments);
    if (fir.ornaments) {
      fir.ornaments.count = n;
      fir.ornaments.visible = n > 0;
    }
    if (statOrn) statOrn.textContent = String(n);
    // warmth
    const w = state.warmth / 100;
    cabin.windows.forEach((m) => { m.emissiveIntensity = lerp(0.18, 2.1, w); m.color.setHex(w > 0.5 ? 0xffd9a0 : 0xffc46a); });
    cabin.light.intensity = lerp(0.3, 9.5, w);
    cabin.glows.forEach((g) => { g.material.opacity = lerp(0.06, 0.66, w); });
    smokeMat.opacity = lerp(0.02, 0.32, w);
    smokeGeo.setDrawRange(0, Math.round(lerp(4, smokeCount, w)));
    firLight.intensity = lerp(1.6, 6.4, w);
    if (consoleEl) {
      consoleEl.textContent = w > 0.75 ? 'The stove is roaring.' : w > 0.4 ? 'A fire worth standing near.' : 'Nobody has lit the stove.';
    }
  }

  function setPreset(key) {
    Object.assign(state, PRESETS[key]);
    paintSliders();
    apply();
    document.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.preset === key ? 'true' : 'false'));
    Sound.bell(key === 'midnight' ? 392 : 660, 0, 1.8, 0.35);
  }

  Object.entries(sliders).forEach(([key, el]) => {
    if (!el) return;
    el.addEventListener('input', () => {
      state[key] = Number(el.value);
      paintSliders();
      apply();
      document.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    });
    el.addEventListener('change', () => Sound.click());
  });

  document.querySelectorAll('[data-preset]').forEach((b) => {
    b.addEventListener('click', () => setPreset(b.dataset.preset));
  });

  document.getElementById('labReset')?.addEventListener('click', () => {
    Object.assign(state, DEFAULTS);
    paintSliders();
    apply();
    document.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    Sound.chime([0, 4, 7], 523, 0.1, 0.35);
  });

  const postcardBtn = document.getElementById('postcardBtn');
  postcardBtn?.addEventListener('click', () => {
    renderer.render(scene, camera);
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hollyhollow-decorator-lab.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    Sound.chime([0, 7, 12], 660, 0.08, 0.4);
    const prev = postcardBtn.innerHTML;
    postcardBtn.textContent = 'Postcard saved';
    window.setTimeout(() => { postcardBtn.innerHTML = prev; }, 2400);
  });

  /* ---------------- mobile panel ---------------- */

  const panel = document.getElementById('labPanel');
  const toggle = document.getElementById('labToggle');
  const closeBtn = document.getElementById('labClose');
  function setPanel(open) {
    if (!panel) return;
    panel.setAttribute('data-open', open ? 'true' : 'false');
    stage.setAttribute('data-panel', open ? 'true' : 'false');
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) Sound.click();
  }
  toggle?.addEventListener('click', () => setPanel(panel?.getAttribute('data-open') !== 'true'));
  closeBtn?.addEventListener('click', () => setPanel(false));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel?.getAttribute('data-open') === 'true') setPanel(false);
  });

  /* ---------------- render ---------------- */

  const resize = () => {
    fitRenderer(renderer, camera, stage);
    camera.fov = camera.aspect > 1.9 ? 44 : 34;
    camera.updateProjectionMatrix();
  };
  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize', resize);

  let inView = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; }, { threshold: 0 }).observe(stage);
  }

  paintSliders();
  apply();

  const clock = new THREE.Clock();
  let t = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (document.hidden || !inView) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    t += dt;
    rig.update(dt);
    snow.update(dt);
    stars.material.uniforms.uTime.value = t;
    aurora.material.uniforms.uTime.value = t;
    if (fir.lights) fir.lights.material.uniforms.uTime.value = t;
    if (fir.ornaments) fir.ornaments.rotation.y = Math.sin(t * 0.1) * 0.012;
    if (fir.star) {
      fir.star.rotation.y += dt * 0.25;
      fir.star.material.emissiveIntensity = 1.6 + Math.sin(t * 1.4) * 0.3;
    }
    // smoke
    const p = smokeGeo.attributes.position.array;
    const drawn = smokeGeo.drawRange.count === Infinity ? smokeCount : smokeGeo.drawRange.count;
    for (let i = 0; i < drawn; i++) {
      const s = smokeSeeds[i];
      s.t += dt * 0.06;
      if (s.t > 1) { s.t = 0; s.drift = rand(-0.4, 0.4); }
      p[i * 3] = s.drift * s.t * 3.2 + Math.sin(s.t * 6 + s.spin) * 0.4;
      p[i * 3 + 1] = s.t * 5.4;
      p[i * 3 + 2] = Math.cos(s.t * 5 + s.spin) * 0.35;
    }
    smokeGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }
  frame();

  window.__lab = {
    state,
    setPreset,
    get ornaments() { return fir.ornaments ? fir.ornaments.count : 0; },
    get bulbs() { return fir.lightCount; },
    save: () => postcardBtn && postcardBtn.click()
  };
  console.log('%cHollyhollow lab%c  · %d bulbs · %d ornaments available', 'color:#F5B731;font-weight:600', 'color:#9DB3A7', fir.lightCount, fir.maxOrnaments);
}

/* ==========================================================================
   Builders
   ========================================================================== */

function buildLabFir({ height = 12, radius = 3.4, tiers = 6, lights = 280, ornaments = 200, seed = 5, star: withStar = true }) {
  const group = new THREE.Group();
  const R = rng(seed);
  const foliage = new THREE.MeshStandardMaterial({ color: 0x1a4c3a, roughness: 0.85 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xe8f1ee, roughness: 0.88 });
  const trunkH = height * 0.13;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.1, radius * 0.17, trunkH, 9),
    new THREE.MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.95 })
  );
  trunk.position.y = trunkH / 2;
  trunk.castShadow = true;
  group.add(trunk);

  const tierStep = (height - trunkH) / (tiers * 0.82);
  const tierData = [];
  for (let i = 0; i < tiers; i++) {
    const k = i / tiers;
    const r = radius * (1 - k * 0.75);
    const h = tierStep * (1.24 - k * 0.16);
    const y = trunkH + i * (height - trunkH) * (0.82 / tiers) + h * 0.45;
    tierData.push({ r, h, y });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 12), foliage);
    cone.position.y = y;
    cone.rotation.y = R() * Math.PI;
    cone.castShadow = true;
    group.add(cone);
    const cap = new THREE.Mesh(new THREE.TorusGeometry(r * 0.84, Math.max(0.05, r * 0.075), 6, 18), snowMat);
    cap.rotation.x = Math.PI / 2;
    cap.position.y = y - h * 0.4;
    group.add(cap);
    for (let j = 0; j < 3; j++) {
      const a = R() * Math.PI * 2;
      const cl = new THREE.Mesh(new THREE.SphereGeometry(r * 0.075, 7, 5), snowMat);
      cl.position.set(Math.cos(a) * r * 0.76, y - h * 0.3 + R() * 0.14, Math.sin(a) * r * 0.76);
      cl.scale.y = 0.45;
      group.add(cl);
    }
  }

  // star
  let star = null;
  if (withStar) {
    star = new THREE.Mesh(
      new THREE.ExtrudeGeometry(starShape(0.5, 0.21), {
        depth: 0.14, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 2
      }),
      new THREE.MeshStandardMaterial({ color: 0xffcf63, emissive: 0xf5b731, emissiveIntensity: 1.7, metalness: 0.55, roughness: 0.25 })
    );
    star.geometry.center();
    star.position.y = height * 0.96 + 0.5;
    group.add(star);
    const sg = glowSprite(0xffc964, 1.5, 0.38);
    sg.position.copy(star.position);
    group.add(sg);
  }

  // fairy lights
  let lightPoints = null;
  if (lights > 0) {
    const pos = new Float32Array(lights * 3);
    const col = new Float32Array(lights * 3);
    const phase = new Float32Array(lights);
    const size = new Float32Array(lights);
    const palette = [0xf5b731, 0xf5b731, 0xf5b731, 0xff6b5e, 0x7dd3fc, 0xffd479];
    const c = new THREE.Color();
    for (let i = 0; i < lights; i++) {
      const t = i / lights;
      const ti = Math.min(tiers - 1, Math.floor(t * tiers));
      const lt = t * tiers - ti;
      const td = tierData[ti];
      const nxt = tierData[ti + 1];
      const topY = nxt ? nxt.y - nxt.h / 2 : td.y + td.h * 0.44;
      const uMax = Math.min(0.92, Math.max(0.3, (topY - (td.y - td.h / 2)) / td.h));
      const u = 0.06 + lt * (uMax - 0.06);
      const y = td.y - td.h / 2 + u * td.h;
      const r = Math.max(0.06, td.r * (1 - u)) * 1.03;
      const a = t * Math.PI * 21 + R() * 0.4;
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
      uniforms: {
        uTime: { value: 0 }, uTwinkle: { value: 0.7 }, uGlow: { value: 0.85 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
      },
      vertexShader: `
        attribute float aPhase; attribute float aSize; attribute vec3 aColor;
        varying vec3 vColor; varying float vTw;
        uniform float uTime; uniform float uTwinkle; uniform float uGlow; uniform float uPixelRatio;
        void main(){
          vColor = aColor;
          vTw = 1.0 + sin(uTime * 2.6 + aPhase) * 0.6 * uTwinkle;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * max(0.2, vTw) * uPixelRatio * (980.0 / max(0.001, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        varying vec3 vColor; varying float vTw;
        uniform float uGlow;
        void main(){
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float core = smoothstep(0.5, 0.04, d);
          float halo = smoothstep(0.5, 0.0, d) * 0.4;
          gl_FragColor = vec4(vColor, (core + halo) * uGlow * clamp(vTw, 0.18, 1.7));
        }`
    });
    lightPoints = new THREE.Points(geo, mat);
    lightPoints.frustumCulled = false;
    group.add(lightPoints);
  }

  // ornaments
  let ornMesh = null;
  if (ornaments > 0) {
    const geo = new THREE.SphereGeometry(0.15, 12, 10);
    const mat = new THREE.MeshStandardMaterial({ metalness: 0.85, roughness: 0.2 });
    ornMesh = new THREE.InstancedMesh(geo, mat, ornaments);
    const dummy = new THREE.Object3D();
    const palette = [0xd92b3a, 0xf5b731, 0x7dd3fc, 0xf4f7f5, 0xf0606c, 0xb32433];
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
      const a = t * Math.PI * 15 + R() * 0.9;
      dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      dummy.scale.setScalar(0.8 + R() * 0.8);
      dummy.rotation.set(R() * 0.5, R() * Math.PI, R() * 0.5);
      dummy.updateMatrix();
      ornMesh.setMatrixAt(i, dummy.matrix);
      col.setHex(palette[Math.floor(R() * palette.length)]);
      ornMesh.setColorAt(i, col);
    }
    ornMesh.instanceMatrix.needsUpdate = true;
    if (ornMesh.instanceColor) ornMesh.instanceColor.needsUpdate = true;
    group.add(ornMesh);
  }

  group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group, star, lights: lightPoints, ornaments: ornMesh, maxOrnaments: ornaments, lightCount: lights };
}

function buildLabCabin() {
  const group = new THREE.Group();
  const wall = new THREE.MeshStandardMaterial({ color: 0x4b3123, roughness: 0.9 });
  const wallDark = new THREE.MeshStandardMaterial({ color: 0x3a2519, roughness: 0.92 });
  const snow = new THREE.MeshStandardMaterial({ color: 0xe9f2ef, roughness: 0.86 });
  const trim = new THREE.MeshStandardMaterial({ color: 0xd9c9a8, roughness: 0.8 });
  const brick = new THREE.MeshStandardMaterial({ color: 0x6b4033, roughness: 0.95 });
  const windows = [];
  const glows = [];

  const base = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.6, 5.0), wall);
  base.position.y = 1.8;
  group.add(base);

  const triShape = new THREE.Shape();
  triShape.moveTo(-3.2, 0); triShape.lineTo(3.2, 0); triShape.lineTo(0, 2.2); triShape.closePath();
  const triGeo = new THREE.ShapeGeometry(triShape);
  const g1 = new THREE.Mesh(triGeo, wall);
  g1.position.set(0, 3.6, 2.51);
  group.add(g1);
  const g2 = g1.clone();
  g2.position.z = -2.51; g2.rotation.y = Math.PI;
  group.add(g2);

  const slope = Math.atan2(2.2, 3.2);
  const slabLen = Math.hypot(3.2, 2.2) + 0.6;
  [-1, 1].forEach((s) => {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(slabLen, 0.2, 5.7), snow);
    slab.position.set(s * 1.5, 3.9, 0);
    slab.rotation.z = -s * slope;
    group.add(slab);
  });
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.22, 5.72), snow);
  ridge.position.y = 5.72;
  group.add(ridge);

  const chim = new THREE.Mesh(new THREE.BoxGeometry(0.82, 2.2, 0.82), brick);
  chim.position.set(1.9, 5.5, -1.5);
  group.add(chim);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.14, 1.04), snow);
  cap.position.set(1.9, 6.66, -1.5);
  group.add(cap);

  // windows
  [[-1.7, 2.05, 2.52], [1.75, 2.05, 2.52]].forEach(([x, y, z]) => {
    const m = new THREE.MeshStandardMaterial({ color: 0xffd2a0, emissive: 0xff9d47, emissiveIntensity: 1.2, roughness: 0.4 });
    windows.push(m);
    const w = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.25), m);
    w.position.set(x, y, z);
    group.add(w);
    for (let i = 0; i < 4; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(i % 2 ? 0.06 : 1.28, i % 2 ? 1.38 : 0.06, 0.05), trim);
      bar.position.set(x + (i % 2 ? (i < 2 ? -0.61 : 0.61) : 0), y + (i % 2 ? 0 : (i < 2 ? -0.66 : 0.66)), z + 0.02);
      group.add(bar);
    }
    const gl = glowSprite(0xffb35c, 2.4, 0.5);
    gl.position.set(x, y, z + 0.25);
    group.add(gl);
    glows.push(gl);
  });

  const door = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.1, 0.12), wallDark);
  door.position.set(0, 1.05, 2.52);
  group.add(door);
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.08, 8, 20), new THREE.MeshStandardMaterial({ color: 0x1e5c3d, roughness: 0.8 }));
  wreath.position.set(0, 1.6, 2.6);
  group.add(wreath);

  const light = new THREE.PointLight(0xffb066, 9, 16, 2);
  light.position.set(0, 2.3, 3.2);
  group.add(light);

  group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group, windows, light, glows };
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

if (stage && canvas) start();

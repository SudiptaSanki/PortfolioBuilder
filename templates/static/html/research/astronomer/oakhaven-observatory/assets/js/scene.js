/* Oakhaven Observatory — the winter solstice planetarium.
   A geared brass orrery under a glass dome, a two-band star field, and the
   ecliptic tipped 23.44° against the equator. Three.js r160, vendored.
   The camera answers to the pointer, to drag, to the arrow keys and to scroll.
   If WebGL is unavailable the section keeps its CSS sky and says so once. */

import * as THREE from '../vendor/three.module.min.js';

const stage = document.querySelector('[data-stage]');
const canvas = document.getElementById('orrery-canvas');
if (stage && canvas) init(stage, canvas);

function init(stage, canvas) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    stage.classList.add('no-webgl');
    return;
  }
  if (!renderer.getContext()) {
    stage.classList.add('no-webgl');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x041b15, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x041b15, 0.011);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 220);
  const camBase = new THREE.Vector3(-0.9, 4.0, 16.6);
  camera.position.copy(camBase);

  /* ----------------------------------------------------------- star field */
  const sprite = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.22, 'rgba(226,255,244,0.85)');
    grad.addColorStop(0.55, 'rgba(52,211,153,0.22)');
    grad.addColorStop(1, 'rgba(52,211,153,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();

  function starLayer(count, radius, spread, size, opacity) {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const ice = new THREE.Color(0xeaf6ff);
    const mint = new THREE.Color(0x6ee7b7);
    const rose = new THREE.Color(0xfda4af);
    for (let i = 0; i < count; i++) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      const r = radius + (Math.random() - 0.5) * spread;
      pos[i * 3] = Math.sin(v) * Math.cos(u) * r;
      pos[i * 3 + 1] = Math.cos(v) * r * 0.62;
      pos[i * 3 + 2] = Math.sin(v) * Math.sin(u) * r;
      const pick = Math.random();
      const c = pick > 0.94 ? rose : pick > 0.72 ? mint : ice;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size, map: sprite, vertexColors: true, transparent: true, opacity,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
    });
    const points = new THREE.Points(geo, mat);
    return points;
  }

  const sky = new THREE.Group();
  const starsFar = starLayer(2100, 62, 26, 1.5, 0.9);
  const starsNear = starLayer(520, 26, 12, 0.72, 0.75);
  sky.add(starsFar, starsNear);

  /* a soft milky band: a second sprinkle flattened into a plane */
  const bandGeo = new THREE.BufferGeometry();
  const bandCount = 900;
  const bandPos = new Float32Array(bandCount * 3);
  for (let i = 0; i < bandCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 48 + Math.random() * 16;
    const yy = (Math.random() - 0.5) * 9 * Math.random();
    bandPos[i * 3] = Math.cos(a) * r;
    bandPos[i * 3 + 1] = yy + Math.sin(a) * 5;
    bandPos[i * 3 + 2] = Math.sin(a) * r;
  }
  bandGeo.setAttribute('position', new THREE.BufferAttribute(bandPos, 3));
  const band = new THREE.Points(bandGeo, new THREE.PointsMaterial({
    size: 1.05, map: sprite, color: 0xdff3ee, transparent: true, opacity: 0.35,
    depthWrite: false, blending: THREE.AdditiveBlending
  }));
  band.rotation.set(0.42, 0, -0.5);
  sky.add(band);
  scene.add(sky);

  /* -------------------------------------------------------------- lights */
  scene.add(new THREE.AmbientLight(0x9ad9c4, 0.5));
  const keyMint = new THREE.DirectionalLight(0x34d399, 2.4);
  keyMint.position.set(4.5, 7, 5);
  scene.add(keyMint);
  const fillIce = new THREE.DirectionalLight(0xd5f2ff, 0.9);
  fillIce.position.set(-6, 3.4, -4);
  scene.add(fillIce);
  const roseRim = new THREE.PointLight(0xf43f5e, 22, 22, 2);
  roseRim.position.set(-4.6, 1.4, 3.6);
  scene.add(roseRim);
  const mintLow = new THREE.PointLight(0x10b981, 12, 18, 2);
  mintLow.position.set(3.4, -1.6, 2.2);
  scene.add(mintLow);

  /* ----------------------------------------------------------- materials */
  const brass = new THREE.MeshStandardMaterial({
    color: 0xb7a16a, metalness: 0.62, roughness: 0.34,
    emissive: 0x1d1708, emissiveIntensity: 0.7
  });
  const brassDark = new THREE.MeshStandardMaterial({
    color: 0x7d6c42, metalness: 0.55, roughness: 0.48,
    emissive: 0x120e05, emissiveIntensity: 0.6
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x9fe8d4, metalness: 0, roughness: 0.08,
    transparent: true, opacity: 0.11, side: THREE.DoubleSide,
    depthWrite: false
  });

  /* ------------------------------------------------------------ orrery */
  const instrument = new THREE.Group();
  instrument.position.y = 0.05;
  scene.add(instrument);

  const TILT = THREE.MathUtils.degToRad(23.44);

  /* the glass dome: a cap of six meridians and two parallels over the works */
  const DOME_R = 7.0;
  const DOME_Y = -2.05;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(DOME_R, 44, 26, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  dome.position.y = DOME_Y;
  instrument.add(dome);
  const domeRim = new THREE.Mesh(new THREE.TorusGeometry(DOME_R, 0.026, 6, 140), brass);
  domeRim.rotation.x = Math.PI / 2;
  domeRim.position.y = DOME_Y;
  instrument.add(domeRim);

  const glassLine = new THREE.MeshBasicMaterial({ color: 0x6ea896, transparent: true, opacity: 0.3 });
  for (let i = 0; i < 6; i++) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(DOME_R - 0.02, 0.007, 4, 90, Math.PI), glassLine);
    arc.rotation.set(0, (i * Math.PI) / 6, 0);
    arc.position.y = DOME_Y;
    instrument.add(arc);
  }
  [-1.15, -0.35, 0.55].forEach((y) => {
    const dy = y - DOME_Y;
    const r = Math.sqrt(Math.max(0.1, DOME_R * DOME_R - dy * dy));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 4, 90), glassLine);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    instrument.add(ring);
  });
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), brass);
  finial.position.y = DOME_Y + DOME_R;
  instrument.add(finial);

  /* central column and sun */
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 2.4, 20), brassDark);
  column.position.y = -1.0;
  instrument.add(column);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.75, 0.18, 48), brassDark);
  base.position.y = -2.18;
  instrument.add(base);
  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.03, 6, 96), brass);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = -2.08;
  instrument.add(baseRing);

  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24),
    new THREE.MeshStandardMaterial({ color: 0xffe3b0, emissive: 0x0b6b4f, emissiveIntensity: 0.55, metalness: 0.2, roughness: 0.25 }));
  sun.position.y = 0;
  instrument.add(sun);

  const sunHalo = new THREE.Mesh(new THREE.SphereGeometry(0.78, 24, 18),
    new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false }));
  instrument.add(sunHalo);

  /* rings: radius, tube, tilt, speed, teeth */
  const ringSpec = [
    { r: 2.05, tube: 0.022, tilt: 0.06, speed: 0.13, teeth: 56, shadow: false },
    { r: 2.78, tube: 0.026, tilt: -TILT * 0.5, speed: -0.086, teeth: 72, shadow: true },
    { r: 3.62, tube: 0.03, tilt: TILT, speed: 0.058, teeth: 88, shadow: true },
    { r: 4.55, tube: 0.024, tilt: -0.1, speed: -0.04, teeth: 0 },
    { r: 5.5, tube: 0.018, tilt: TILT * 0.35, speed: 0.026, teeth: 0 }
  ];

  const rings = [];
  ringSpec.forEach((spec, idx) => {
    const g = new THREE.Group();
    g.rotation.x = spec.tilt;
    g.rotation.z = (idx % 2 ? -1 : 1) * 0.045;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(spec.r, spec.tube, 8, 240), idx === 4 ? brassDark : brass);
    g.add(ring);

    if (spec.teeth) {
      const toothGeo = new THREE.BoxGeometry(0.05, 0.085, 0.035);
      const teeth = new THREE.InstancedMesh(toothGeo, brassDark, spec.teeth);
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const s = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < spec.teeth; i++) {
        const a = (i / spec.teeth) * Math.PI * 2;
        const p = new THREE.Vector3(Math.cos(a) * (spec.r + 0.045), Math.sin(a) * (spec.r + 0.045), 0);
        q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a);
        m.compose(p, q, s);
        teeth.setMatrixAt(i, m);
      }
      teeth.instanceMatrix.needsUpdate = true;
      g.add(teeth);
    }

    if (spec.shadow) {
      /* a second concentric ring a hair smaller, so the gearing reads */
      const inner = new THREE.Mesh(new THREE.TorusGeometry(spec.r - 0.12, spec.tube * 0.7, 6, 200), brassDark);
      g.add(inner);
    }

    g.userData = { speed: spec.speed, base: g.rotation.y };
    instrument.add(g);
    rings.push(g);
  });

  /* planets ride on the rings */
  const planetSpec = [
    { r: 2.05, size: 0.11, color: 0xf0f6fa, offset: 1.1, y: 0.0, ring: false },
    { r: 2.78, size: 0.13, color: 0xa7f3d0, offset: 3.4, y: 0.18, ring: false },
    { r: 3.62, size: 0.16, color: 0x34d399, offset: 5.2, y: -0.12, ring: false },
    { r: 4.55, size: 0.1, color: 0xf43f5e, offset: 0.4, y: 0.24, ring: false },
    { r: 5.5, size: 0.2, color: 0xb7a16a, offset: 2.2, y: -0.2, ring: true },
    { r: 5.5, size: 0.08, color: 0xf0f6fa, offset: 4.3, y: 0.3, ring: false },
    { r: 3.62, size: 0.07, color: 0xeaf6ff, offset: 2.0, y: 0.4, ring: false }
  ];

  const planetMat = (c) => new THREE.MeshStandardMaterial({
    color: c, metalness: 0.3, roughness: 0.35, emissive: c, emissiveIntensity: 0.16
  });

  const planets = [];
  planetSpec.forEach((p, idx) => {
    const node = new THREE.Group();
    node.rotation.x = ringSpec[Math.min(idx, ringSpec.length - 1)].tilt;
    node.rotation.z = (idx % 2 ? -1 : 1) * 0.06;
    const a = p.offset;
    const body = new THREE.Mesh(new THREE.SphereGeometry(p.size, 20, 16), planetMat(p.color));
    body.position.set(Math.cos(a) * p.r, Math.sin(a) * p.r, p.y);
    node.add(body);

    const armPts = [
      new THREE.Vector3(Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0),
      new THREE.Vector3(Math.cos(a) * (p.r - 0.1), Math.sin(a) * (p.r - 0.1), 0)
    ];
    const arm = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(armPts),
      new THREE.LineBasicMaterial({ color: idx % 3 === 0 ? 0xf43f5e : 0x6ea896, transparent: true, opacity: 0.38 })
    );
    node.add(arm);

    if (p.ring) {
      const saturnRing = new THREE.Mesh(new THREE.TorusGeometry(p.size * 1.9, 0.012, 4, 48),
        new THREE.MeshBasicMaterial({ color: 0xd9c99a, transparent: true, opacity: 0.75 }));
      saturnRing.rotation.x = Math.PI / 2.4;
      saturnRing.position.copy(body.position);
      node.add(saturnRing);
    }

    instrument.add(node);
    planets.push({ node, speed: 0.02 + idx * 0.0035, base: 0, body, arm });
  });

  /* the solstice line: the ecliptic tipped against the equator, in rose */
  const solstice = new THREE.Group();
  solstice.rotation.x = TILT;
  const ecliptic = new THREE.Mesh(new THREE.TorusGeometry(6.4, 0.007, 4, 200),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.5 }));
  solstice.add(ecliptic);
  const equator = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.005, 4, 200),
    new THREE.MeshBasicMaterial({ color: 0x9db4aa, transparent: true, opacity: 0.22 }));
  equator.rotation.x = Math.PI / 2;
  solstice.add(equator);
  instrument.add(solstice);

  /* graded arc, standing as a tall brass slice behind the rings */
  const arc = new THREE.Mesh(
    new THREE.TorusGeometry(6.05, 0.012, 5, 80, Math.PI * 0.52),
    new THREE.MeshBasicMaterial({ color: 0xb7a16a, transparent: true, opacity: 0.35 })
  );
  arc.rotation.z = Math.PI * 0.24;
  arc.position.y = 0.2;
  instrument.add(arc);
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * 0.24 + (i / 12) * Math.PI * 0.52;
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.016, i % 3 === 0 ? 0.24 : 0.12, 0.016), brassDark);
    tick.position.set(Math.cos(a) * 6.05, Math.sin(a) * 6.05 + 0.2, 0);
    tick.rotation.z = a - Math.PI / 2;
    instrument.add(tick);
  }

  /* the floor of the room, implied by a faint circle of light */
  const floorGlow = new THREE.Mesh(new THREE.CircleGeometry(9.5, 64),
    new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.035, depthWrite: false }));
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.y = -2.28;
  instrument.add(floorGlow);

  /* ---------------------------------------------------------- interaction */
  const state = {
    yaw: 0, pitch: 0,
    yawTarget: 0, pitchTarget: 0,
    dragYaw: 0, dragPitch: 0,
    dragging: false, lastX: 0, lastY: 0,
    scroll: 0,
    held: false,
    zoom: 1,
    zoomTarget: 1,
    t: 0
  };

  const readout = {
    ra: stage.querySelector('[data-ra]'),
    dec: stage.querySelector('[data-dec]'),
    alt: stage.querySelector('[data-alt]'),
    hint: stage.querySelector('[data-stage-hint]')
  };

  function onPointerMove(e) {
    const r = stage.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (state.dragging) {
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.dragYaw += dx * 0.006;
      state.dragPitch = THREE.MathUtils.clamp(state.dragPitch + dy * 0.004, -0.5, 0.5);
      state.lastX = e.clientX;
      state.lastY = e.clientY;
    } else {
      state.yawTarget = -nx * 0.42;
      state.pitchTarget = ny * 0.16;
    }
  }

  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerleave', () => {
    state.yawTarget = 0;
    state.pitchTarget = 0;
  });
  canvas.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    canvas.classList.add('is-dragging');
    canvas.setPointerCapture?.(e.pointerId);
    if (readout.hint && !readout.hint.dataset.seen) {
      readout.hint.dataset.seen = '1';
    }
  });
  const endDrag = (e) => {
    if (!state.dragging) return;
    state.dragging = false;
    canvas.classList.remove('is-dragging');
    try { canvas.releasePointerCapture?.(e.pointerId); } catch (err) { /* ignore */ }
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener('keydown', (e) => {
    const step = 0.09;
    if (e.key === 'ArrowLeft') { state.dragYaw -= step; e.preventDefault(); }
    else if (e.key === 'ArrowRight') { state.dragYaw += step; e.preventDefault(); }
    else if (e.key === 'ArrowUp') { state.dragPitch = Math.max(-0.5, state.dragPitch - step * 0.6); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { state.dragPitch = Math.min(0.5, state.dragPitch + step * 0.6); e.preventDefault(); }
    else if (e.key === 'Home') { reset(); e.preventDefault(); }
  });

  function reset() {
    state.yawTarget = 0; state.pitchTarget = 0;
    state.dragYaw = 0; state.dragPitch = 0;
    state.zoomTarget = 1;
    if (readout.hint) readout.hint.textContent = 'Drag to turn · scroll to lower the camera';
  }
  stage.querySelector('[data-stage-reset]')?.addEventListener('click', reset);

  const pauseBtn = stage.querySelector('[data-stage-pause]');
  const pauseLabel = stage.querySelector('[data-pause-label]');
  pauseBtn?.addEventListener('click', () => {
    state.held = !state.held;
    pauseBtn.setAttribute('aria-pressed', String(state.held));
    if (pauseLabel) pauseLabel.textContent = state.held ? 'Resume motion' : 'Hold motion';
  });

  /* scroll: lower and close the camera across the stage */
  function readScroll() {
    const r = stage.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const p = THREE.MathUtils.clamp((vh * 0.72 - r.top) / (r.height + vh * 0.5), 0, 1);
    state.scroll = p;
    state.zoomTarget = 1 - p * 0.2;
  }
  window.addEventListener('scroll', readScroll, { passive: true });

  /* ---------------------------------------------------------------- sizing */
  function resize() {
    const w = stage.clientWidth;
    const h = stage.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 760 ? 46 : w < 1100 ? 40 : 37;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  ro?.observe(stage);
  window.addEventListener('resize', resize);

  /* ---------------------------------------------------------------- render */
  let visible = true;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((en) => { visible = en.isIntersecting; });
    }, { threshold: 0.02 }).observe(stage);
  }

  readScroll();
  const clock = new THREE.Clock();
  let raMinutes = 0;
  let readoutTick = 0;

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    state.t += dt;
    const moving = !state.held && !reduce.matches;
    const speed = moving ? 1 : 0;

    /* eased camera */
    state.yaw += (state.yawTarget - state.yaw) * Math.min(1, dt * 2.4);
    state.pitch += (state.pitchTarget - state.pitch) * Math.min(1, dt * 2.4);
    state.zoom += (state.zoomTarget - state.zoom) * Math.min(1, dt * 1.6);
    const dist = 16.6 * state.zoom;
    camera.position.set(
      -0.9 + Math.sin(state.yaw) * dist,
      4.0 - state.scroll * 1.8 + Math.sin(state.pitch) * 3.2,
      Math.cos(state.yaw) * dist
    );
    camera.lookAt(-0.9, -0.45 - state.scroll * 0.4, 0);

    /* the instrument turns slowly; dragging adds an offset */
    instrument.rotation.y = state.t * 0.028 * speed + state.dragYaw;
    instrument.rotation.x = state.dragPitch * 0.6;

    rings.forEach((g) => { g.rotation.y = g.userData.base + state.t * g.userData.speed * speed; });
    planets.forEach((p) => { p.node.rotation.y = p.base + state.t * p.speed * speed; });
    solstice.rotation.y = state.t * 0.012 * speed;
    sky.rotation.y = state.t * 0.004 * speed;
    band.rotation.z = -0.5 + state.t * 0.002 * speed;
    sunHalo.scale.setScalar(1 + Math.sin(state.t * 1.1) * 0.03);
    roseRim.intensity = 20 + Math.sin(state.t * 0.8) * 3;

    if (visible) renderer.render(scene, camera);

    /* readout, four times a second */
    readoutTick += dt;
    if (readoutTick > 0.28) {
      readoutTick = 0;
      raMinutes = (raMinutes + 3.4) % 1440;
      const h = String(Math.floor(raMinutes / 60)).padStart(2, '0');
      const m = String(Math.floor(raMinutes % 60)).padStart(2, '0');
      const alt = 18.4 + Math.sin(state.t * 0.22) * 2.6 - state.scroll * 6.2;
      if (readout.ra) readout.ra.innerHTML = `${h}<sup>h</sup> ${m}<sup>m</sup>`;
      if (readout.alt) readout.alt.textContent = `${alt.toFixed(1)}°`;
      if (readout.dec) readout.dec.textContent = '−23° 26′';
    }
  }

  renderer.setAnimationLoop(frame);
  readout.hint?.addEventListener('click', () => reset());

  window.OakhavenStage = {
    reset, stage, state,
    stats: () => ({ triangles: renderer.info.render.triangles, calls: renderer.info.render.calls })
  };
}

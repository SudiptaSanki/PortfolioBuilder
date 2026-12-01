/* Kairo & Vale — the monolith.
   A dark-glass architectural stack with glowing edges, pointer parallax and
   hold-to-blast interaction. Loads Three.js from a CDN and falls back to a
   hand-drawn 2D wireframe if WebGL or the CDN is unavailable. */

const canvas = document.getElementById('core');
const hero = document.querySelector('.hero');
const holdBtn = document.getElementById('holdHint');

const api = {
  mode: 'boot',
  ready: false,
  frames: 0,
  charge: 0,
  blasts: 0,
  holdMs: 0,
  shards: 0,
  lines: 0,
  error: null,
  blast: () => {},
  chargeTo: () => {},
  release: () => {},
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- shared interaction ---------- */

const pointerTarget = { x: 0, y: 0 };
const pointerSmooth = { x: 0, y: 0 };
let charging = false;
let charge = 0;
let chargeStart = 0;
let lastRelease = 0;

function setChargeUI(v) {
  charge = Math.max(0, Math.min(1, v));
  api.charge = charge;
  if (hero) {
    hero.classList.toggle('is-charging', charging);
    hero.style.setProperty('--charge', charge.toFixed(3));
  }
}

function beginCharge() {
  if (charging) return;
  charging = true;
  chargeStart = performance.now();
  if (hero) hero.classList.add('is-charging');
  setChargeUI(0.001);
}

function endCharge(force = false) {
  if (!charging) return;
  charging = false;
  if (hero) hero.classList.remove('is-charging');
  const power = Math.max(charge, force ? 0.55 : 0);
  if (power > 0.14) {
    triggerBlast(power);
  }
  setChargeUI(0);
}

api.chargeTo = (v) => {
  charging = true;
  setChargeUI(v);
  if (hero) hero.classList.add('is-charging');
};
api.release = () => endCharge();
api.blast = (power = 0.85) => triggerBlast(power);

if (canvas) {
  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    beginCharge();
  });
  window.addEventListener('pointerup', () => endCharge());
  window.addEventListener('pointercancel', () => endCharge());
  window.addEventListener('blur', () => endCharge());
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}

if (holdBtn) {
  holdBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    beginCharge();
  });
  holdBtn.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!charging) beginCharge();
    }
  });
  holdBtn.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      endCharge();
    }
  });
}

window.addEventListener(
  'pointermove',
  (e) => {
    pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointerTarget.y = (e.clientY / window.innerHeight) * 2 - 1;
  },
  { passive: true }
);

let blastResolve = null;

function triggerBlast(power) {
  api.blasts += 1;
  lastRelease = performance.now();
  if (hero) {
    hero.classList.add('is-flashing');
    setTimeout(() => hero.classList.remove('is-flashing'), 520);
  }
  if (blastResolve) blastResolve(power);
}

/* ---------- three.js scene ---------- */

async function bootThree() {
  const mod = await import('https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js');
  const THREE = mod;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  // software rasterisers (headless verification, old GPUs) get a lighter frame
  let rendererName = '';
  try {
    const gl = renderer.getContext();
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    rendererName = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
  } catch (e) {
    rendererName = '';
  }
  const software = /swiftshader|software|llvmpipe/i.test(rendererName);
  const maxDpr = coarse ? 1.5 : 1.75;
  let dpr = software ? 0.85 : Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(dpr);
  api.rendererName = rendererName || 'unknown';
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0a0c, 0.055);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);

  const world = new THREE.Group();
  scene.add(world);

  const stack = new THREE.Group();
  world.add(stack);

  /* --- lights --- */
  scene.add(new THREE.AmbientLight(0x2a3550, 1.1));

  const key = new THREE.DirectionalLight(0xcfe0ff, 2.8);
  key.position.set(5, 7, 6);
  scene.add(key);

  const emberLight = new THREE.PointLight(0xff5a2a, 42, 14, 2);
  emberLight.position.set(-3.4, -1.4, 2.4);
  scene.add(emberLight);

  const iceLight = new THREE.PointLight(0x8fb6ff, 34, 16, 2);
  iceLight.position.set(3.6, 3.2, -1.8);
  scene.add(iceLight);

  const rim = new THREE.DirectionalLight(0x6f8fd6, 1.6);
  rim.position.set(-2, 4, -6);
  scene.add(rim);

  // a soft headlight keeps the glass faces readable against the dark page
  const fill = new THREE.DirectionalLight(0xdfe9ff, 1.5);
  fill.position.set(-1.2, 2.4, 9);
  scene.add(fill);

  /* --- shards --- */
  const DARK = new THREE.MeshStandardMaterial({
    color: 0x171a21,
    metalness: 0.5,
    roughness: 0.28,
    envMapIntensity: 0.6,
  });
  const DARK_2 = new THREE.MeshStandardMaterial({
    color: 0x20242c,
    metalness: 0.42,
    roughness: 0.38,
  });

  const layout = [
    { p: [0, -1.62, 0], s: [2.05, 0.3, 1.15], r: [0, 0.16, 0], m: DARK_2 },
    { p: [0.06, -1.2, 0.02], s: [1.3, 0.46, 0.96], r: [0, -0.1, 0.02], m: DARK },
    { p: [-0.04, -0.52, 0], s: [0.78, 1.16, 0.74], r: [0.02, 0.2, 0.012], m: DARK },
    { p: [0.02, 0.28, 0.02], s: [1.1, 0.2, 0.86], r: [0, -0.14, 0], m: DARK_2 },
    { p: [0.16, 0.98, -0.02], s: [0.54, 1.2, 0.52], r: [0.04, 0.28, -0.03], m: DARK },
    { p: [0.1, 1.86, 0.04], s: [0.66, 0.3, 0.52], r: [0, 0.12, 0.02], m: DARK_2 },
    { p: [0.34, 2.2, -0.08], s: [0.3, 0.36, 0.3], r: [0.2, 0.5, 0.1], m: DARK },
    { p: [-1.02, 0.72, 0.16], s: [0.42, 1.05, 0.2], r: [0.06, 0.4, 0.24], m: DARK },
    { p: [1.06, 0.1, -0.06], s: [0.34, 1.42, 0.26], r: [-0.04, -0.3, -0.2], m: DARK },
    { p: [-0.42, 1.62, 0.06], s: [1.35, 0.11, 0.62], r: [0, 0.3, 0.42], m: DARK_2 },
    { p: [0.72, -1.02, 0.42], s: [0.9, 0.14, 0.5], r: [0.1, -0.4, -0.3], m: DARK_2 },
    { p: [-0.66, -0.9, -0.4], s: [0.16, 1.9, 0.58], r: [0, 0.1, -0.08], m: DARK },
  ];

  const shards = [];
  const edgeMatBase = { color: 0xb2ccff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false };
  const groupBox = new THREE.Box3();

  layout.forEach((cfg, i) => {
    const geo = new THREE.BoxGeometry(cfg.s[0], cfg.s[1], cfg.s[2]);
    const mesh = new THREE.Mesh(geo, cfg.m);
    mesh.position.set(cfg.p[0], cfg.p[1], cfg.p[2]);
    mesh.rotation.set(cfg.r[0], cfg.r[1], cfg.r[2]);
    stack.add(mesh);

    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo, 18),
      new THREE.LineBasicMaterial({ ...edgeMatBase })
    );
    edges.position.copy(mesh.position);
    edges.rotation.copy(mesh.rotation);
    edges.scale.set(1.004, 1.004, 1.004);
    stack.add(edges);

    shards.push({
      mesh,
      edges,
      base: mesh.position.clone(),
      baseRot: mesh.rotation.clone(),
      offset: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      spin: new THREE.Vector3(),
      spinNow: new THREE.Vector3(),
      phase: i * 0.73,
      scale: 1 + (i % 3) * 0.02,
    });
    groupBox.expandByPoint(mesh.position);
  });

  /* --- core glow --- */
  const coreGeo = new THREE.SphereGeometry(0.11, 16, 16);
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xff7a45, transparent: true, opacity: 0.85 });
  const coreGlow = new THREE.Mesh(coreGeo, coreMat);
  coreGlow.position.set(0.1, 0.72, 0.02);
  stack.add(coreGlow);

  const coreLight = new THREE.PointLight(0xff6a3d, 6, 4, 2);
  coreLight.position.copy(coreGlow.position);
  stack.add(coreLight);

  /* --- radiating light lines --- */
  const lineGroup = new THREE.Group();
  world.add(lineGroup);
  const lightLines = [];
  const lineCount = 34;
  for (let i = 0; i < lineCount; i++) {
    const a = (i / lineCount) * Math.PI * 2 + Math.random() * 0.4;
    const tilt = (Math.random() - 0.5) * 0.9;
    const r1 = 0.4 + Math.random() * 0.6;
    const r2 = 2.6 + Math.random() * 3.4;
    const y1 = -1.4 + Math.random() * 3.4;
    const y2 = y1 + tilt * r2 * 0.5 + (Math.random() - 0.5) * 1.2;
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(Math.cos(a) * r1, y1, Math.sin(a) * r1),
      new THREE.Vector3(Math.cos(a) * r2, y2, Math.sin(a) * r2),
    ]);
    const mat = new THREE.LineBasicMaterial({
      color: i % 7 === 0 ? 0xffb59a : 0xa9c6ff,
      transparent: true,
      opacity: 0.1 + Math.random() * 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE.Line(geo, mat);
    lineGroup.add(line);
    lightLines.push({ line, mat, baseOpacity: mat.opacity, phase: Math.random() * Math.PI * 2, grow: 1 });
  }

  /* --- orbit rings --- */
  const rings = [];
  [
    { r: 3.1, tilt: 0.34, op: 0.1, speed: 0.05 },
    { r: 4.2, tilt: -0.55, op: 0.07, speed: -0.035 },
    { r: 2.45, tilt: 1.1, op: 0.08, speed: 0.08 },
  ].forEach((cfg) => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * cfg.r, 0, Math.sin(a) * cfg.r));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: 0x8fb0e8,
      transparent: true,
      opacity: cfg.op,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.LineLoop(geo, mat);
    ring.rotation.x = cfg.tilt;
    ring.rotation.z = Math.random() * 0.4;
    ring.position.y = 0.1;
    world.add(ring);
    rings.push({ ring, mat, base: cfg.op, speed: cfg.speed });
  });

  /* --- dust --- */
  const dustCount = coarse ? 260 : 520;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 12;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0x9db6dd,
    size: 0.014,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  world.add(dust);

  /* --- sizing --- */
  function layoutScene() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const portrait = w / h < 0.95;
    camera.fov = portrait ? 46 : 38;
    camera.updateProjectionMatrix();
    if (portrait) {
      camera.position.set(0, 0.1, 9.9);
      world.position.set(0, -0.95, 0);
      world.scale.setScalar(Math.min(0.8, Math.max(0.62, w / 480)));
      stack.rotation.y = 0.12;
    } else {
      camera.position.set(0, 0.25, 8.6);
      world.position.set(2.55, -0.42, 0);
      world.scale.setScalar(Math.min(0.9, Math.max(0.72, w / 1950)));
    }
    camera.lookAt(0, 0.15, 0);
  }
  layoutScene();
  window.addEventListener('resize', layoutScene);
  // the hero is sized in svh; re-measure once the bar collapses on mobile
  setTimeout(layoutScene, 400);

  /* --- interaction wiring --- */
  let blast = null;
  blastResolve = (power) => {
    blast = { power, t: 0 };
    shards.forEach((s) => {
      const dir = s.base.clone();
      dir.y += 0.4;
      if (dir.lengthSq() < 0.001) dir.set(Math.random() - 0.5, 1, Math.random() - 0.5);
      dir.normalize();
      const speed = (2.6 + Math.random() * 2.4) * power;
      s.vel.addScaledVector(dir, speed);
      s.vel.x += (Math.random() - 0.5) * power * 1.6;
      s.vel.z += (Math.random() - 0.5) * power * 1.6;
      s.spin.set((Math.random() - 0.5) * 2.4, (Math.random() - 0.5) * 2.4, (Math.random() - 0.5) * 2.4);
    });
    lightLines.forEach((l) => {
      l.grow = 1;
    });
  };

  /* --- loop --- */
  let visible = true;
  const clock = new THREE.Clock();
  let t = 0;
  let shake = 0;
  let flash = 0;
  let frameMs = 16;
  let slowFrames = 0;
  let skipFrame = false;

  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden;
  });

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const raw = clock.getDelta();
    const dt = Math.min(0.05, raw);
    t += dt;

    // keep the scene interactive on software renderers
    frameMs = frameMs * 0.9 + raw * 1000 * 0.1;
    if (frameMs > 90) {
      slowFrames += 1;
      if (slowFrames === 30 && dpr > 0.7) {
        dpr = 0.7;
        renderer.setPixelRatio(0.7);
        layoutScene();
        api.quality = 'reduced';
      }
      if (slowFrames > 60) skipFrame = !skipFrame;
    }

    // charge curve
    if (charging) {
      const held = (performance.now() - chargeStart) / 950;
      setChargeUI(Math.min(1, held));
    }
    const c = charge;
    api.holdMs = charging ? performance.now() - chargeStart : 0;

    // pointer
    pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * Math.min(1, dt * 3.2);
    pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * Math.min(1, dt * 3.2);

    const idle = reduceMotion ? 0 : Math.sin(t * 0.28) * 0.09;
    const targetRotY = pointerSmooth.x * 0.42 + idle;
    const targetRotX = -pointerSmooth.y * 0.16 + Math.sin(t * 0.19) * 0.02;
    stack.rotation.y += (targetRotY - stack.rotation.y) * Math.min(1, dt * 3.4);
    stack.rotation.x += (targetRotX - stack.rotation.x) * Math.min(1, dt * 3.4);

    const s = 1 + c * 0.035 + (blast ? Math.sin(blast.t * 18) * 0.004 * blast.power : 0);
    stack.scale.setScalar(s);

    // shard motion
    shards.forEach((sh, i) => {
      const floatAmp = reduceMotion ? 0.006 : 0.03;
      const fx = Math.sin(t * 0.6 + sh.phase) * floatAmp;
      const fy = Math.cos(t * 0.52 + sh.phase * 1.3) * floatAmp * 0.9;
      const fz = Math.sin(t * 0.44 + sh.phase * 0.7) * floatAmp;
      const jitter = c * 0.016;
      const jx = jitter ? (Math.random() - 0.5) * jitter : 0;
      const jy = jitter ? (Math.random() - 0.5) * jitter : 0;

      sh.offset.addScaledVector(sh.vel, dt);
      sh.vel.addScaledVector(sh.offset, -14 * dt);
      sh.vel.multiplyScalar(1 - Math.min(0.9, 2.4 * dt));
      if (sh.offset.lengthSq() < 1e-6) sh.offset.set(0, 0, 0);

      sh.mesh.position.set(
        sh.base.x + fx + jx + sh.offset.x,
        sh.base.y + fy + jy + sh.offset.y,
        sh.base.z + fz + sh.offset.z
      );
      sh.edges.position.copy(sh.mesh.position);

      sh.spinNow.addScaledVector(sh.spin, dt);
      sh.spin.multiplyScalar(1 - Math.min(0.92, 3.2 * dt));
      sh.mesh.rotation.set(
        sh.baseRot.x + sh.spinNow.x + Math.sin(t * 0.3 + i) * 0.012,
        sh.baseRot.y + sh.spinNow.y,
        sh.baseRot.z + sh.spinNow.z
      );
      sh.edges.rotation.copy(sh.mesh.rotation);

      sh.edges.material.opacity = Math.min(0.95, sh.edges.material.baseOp || 0.42) + c * 0.45;
      sh.mesh.material.emissive = sh.mesh.material.emissive || new THREE.Color(0x000000);
      sh.mesh.material.emissiveIntensity = c * 0.35;
    });

    // lights answer the pointer and the charge
    emberLight.intensity = 42 + c * 55 + flash * 40;
    iceLight.intensity = 34 + c * 30;
    coreMat.opacity = 0.55 + c * 0.45 + Math.sin(t * 2) * 0.06;
    coreLight.intensity = 4 + c * 14;

    // radiating lines
    lightLines.forEach((l) => {
      const shimmer = 0.6 + Math.sin(t * 0.7 + l.phase) * 0.4;
      l.grow = blast ? Math.min(2.2, l.grow + dt * 2.4 * blast.power) : l.grow + (1 - l.grow) * dt * 1.6;
      l.line.scale.setScalar(1 + (l.grow - 1) * 0.5);
      l.mat.opacity = Math.min(0.85, l.baseOpacity * (0.7 + shimmer * 0.5) + c * 0.35);
    });

    rings.forEach((r) => {
      r.ring.rotation.z += r.speed * dt;
      r.mat.opacity = r.base + c * 0.12;
    });

    dust.rotation.y = t * 0.014;
    dust.position.y = Math.sin(t * 0.12) * 0.1;

    // camera drift + shake
    const shakeAmp = blast ? blast.power * 0.05 * Math.max(0, 1 - blast.t * 2.4) : 0;
    camera.position.x = Math.sin(t * 0.23) * 0.05 + (Math.random() - 0.5) * shakeAmp;
    camera.position.y = 0.25 + Math.cos(t * 0.19) * 0.04 + (Math.random() - 0.5) * shakeAmp;
    camera.lookAt(world.position.x * 0.1, 0.12, 0);

    if (blast) {
      blast.t += dt;
      if (blast.t > 1.6) blast = null;
    }
    flash *= 1 - Math.min(1, dt * 5);

    if (!skipFrame) renderer.render(scene, camera);
    api.frames += 1;
  }

  api.mode = 'webgl';
  api.renderer = renderer;
  api.shards = shards.length;
  api.lines = lightLines.length;
  api.ready = true;
  // initial state: report a blast helper that also flashes
  api.triggerBlast = (p) => {
    flash = Math.min(1.2, flash + p);
    blastResolve(p);
  };
  requestAnimationFrame(frame);
}

/* ---------- 2D fallback ---------- */

function boot2D() {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    api.mode = 'none';
    return;
  }
  api.mode = 'canvas2d';
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const shards = [
    [-0.0, -1.62, 2.05, 0.3, 0.16],
    [0.06, -1.2, 1.3, 0.46, -0.1],
    [-0.04, -0.52, 0.78, 1.16, 0.2],
    [0.02, 0.28, 1.1, 0.2, -0.14],
    [0.16, 0.98, 0.54, 1.2, 0.28],
    [0.1, 1.86, 0.66, 0.3, 0.12],
    [0.34, 2.2, 0.3, 0.36, 0.5],
    [-1.02, 0.72, 0.42, 1.05, 0.4],
    [1.06, 0.1, 0.34, 1.42, -0.3],
    [-0.42, 1.62, 1.35, 0.11, 0.3],
    [0.72, -1.02, 0.9, 0.14, -0.4],
    [-0.66, -0.9, 0.16, 1.9, 0.1],
  ].map((a, i) => ({
    x: a[0],
    y: a[1],
    w: a[2],
    h: a[3],
    rot: a[4],
    phase: i * 0.7,
    ox: 0,
    oy: 0,
    vx: 0,
    vy: 0,
  }));

  let w = 0;
  let h = 0;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth || window.innerWidth;
    h = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  let t = 0;
  let last = performance.now();
  let blast = null;
  blastResolve = (power) => {
    blast = { power, t: 0 };
    const cx = w * (w > 800 ? 0.66 : 0.5);
    const cy = h * 0.52;
    shards.forEach((s) => {
      const scale = Math.min(w, h) / 12;
      const px = cx + s.x * scale;
      const py = cy - s.y * scale;
      const dx = px - cx;
      const dy = py - cy;
      const len = Math.hypot(dx, dy) || 1;
      s.vx += (dx / len) * (3 + Math.random() * 3) * power;
      s.vy += (dy / len) * (3 + Math.random() * 3) * power;
    });
  };

  function draw(now) {
    requestAnimationFrame(draw);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    ctx.clearRect(0, 0, w, h);

    const scale = Math.min(w, h) / 12;
    const cx = w * (w > 800 ? 0.66 : 0.5) + pointerSmooth.x * 18;
    const cy = h * (w > 800 ? 0.53 : 0.54) + pointerSmooth.y * 8;
    const c = charge;

    // radiating lines
    ctx.lineWidth = 0.6;
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2 + 0.3;
      const r1 = (0.5 + (i % 3) * 0.2) * scale * 0.5;
      const r2 = (3 + (i % 5)) * scale * 0.55;
      ctx.strokeStyle = i % 7 === 0 ? `rgba(255,140,100,${0.1 + c * 0.3})` : `rgba(150,180,240,${0.09 + c * 0.28})`;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r1, cy - Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy - (Math.sin(a) * r2 + (i % 4) * 12));
      ctx.stroke();
    }

    // rings
    ctx.strokeStyle = `rgba(140,170,230,${0.08 + c * 0.12})`;
    [3.1, 4.1].forEach((r, i) => {
      ctx.beginPath();
      ctx.ellipse(cx, cy + 10, r * scale * 0.5, r * scale * 0.16, i * 0.5, 0, Math.PI * 2);
      ctx.stroke();
    });

    // shards as wire prisms
    shards.forEach((s, i) => {
      s.ox += s.vx * dt * 30;
      s.oy += s.vy * dt * 30;
      s.vx += -s.ox * 0.35 * dt * 10;
      s.vy += -s.oy * 0.35 * dt * 10;
      s.vx *= 0.94;
      s.vy *= 0.94;

      const float = Math.sin(t * 0.6 + s.phase) * 0.02 * (reduceMotion ? 0.2 : 1);
      const px = cx + (s.x + s.ox * 0.2) * scale;
      const py = cy - (s.y + float + s.oy * 0.2) * scale;
      const bw = s.w * scale * 0.5;
      const bh = s.h * scale * 0.5;
      const depth = 0.16 * scale;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(s.rot + Math.sin(t * 0.3 + i) * 0.01);
      ctx.fillStyle = `rgba(11,12,16,${0.85})`;
      ctx.strokeStyle = `rgba(160,192,255,${0.28 + c * 0.5})`;
      ctx.lineWidth = 0.7;

      // front face
      ctx.beginPath();
      ctx.rect(-bw, -bh, bw * 2, bh * 2);
      ctx.fill();
      ctx.stroke();

      // top face
      ctx.beginPath();
      ctx.moveTo(-bw, -bh);
      ctx.lineTo(-bw + depth, -bh - depth * 0.6);
      ctx.lineTo(bw + depth, -bh - depth * 0.6);
      ctx.lineTo(bw, -bh);
      ctx.closePath();
      ctx.stroke();

      // side face
      ctx.beginPath();
      ctx.moveTo(bw, -bh);
      ctx.lineTo(bw + depth, -bh - depth * 0.6);
      ctx.lineTo(bw + depth, bh - depth * 0.6);
      ctx.lineTo(bw, bh);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    });

    // core spark
    const pulse = 1 + Math.sin(t * 2) * 0.2 + c * 1.2;
    const grad = ctx.createRadialGradient(cx, cy - 0.7 * scale, 0, cx, cy - 0.7 * scale, 8 * pulse);
    grad.addColorStop(0, `rgba(255,140,90,${0.55 + c * 0.4})`);
    grad.addColorStop(1, 'rgba(255,106,61,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy - 0.7 * scale, 8 * pulse, 0, Math.PI * 2);
    ctx.fill();

    if (blast) {
      blast.t += dt;
      if (blast.t > 1.4) blast = null;
    }
    api.frames += 1;
  }

  api.shards = shards.length;
  api.lines = 30;
  api.ready = true;
  api.triggerBlast = (p) => blastResolve(p);
  requestAnimationFrame(draw);
}

/* ---------- start ---------- */

if (canvas) {
  try {
    await bootThree();
  } catch (err) {
    api.error = String(err && err.message ? err.message : err);
    try {
      boot2D();
    } catch (e) {
      api.mode = 'none';
    }
  }
}

if (window.KAIRO) window.KAIRO.monolith = api;
else window.addEventListener('load', () => (window.KAIRO.monolith = api), { once: true });
window.__MONOLITH = api;

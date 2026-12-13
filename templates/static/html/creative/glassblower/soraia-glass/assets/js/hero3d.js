/* Soraia Glass — the projected sculpture.
   Three.js r160, vendored. Four glass families, one at a time, floating over a
   drawing-sheet backdrop that is also the environment the glass refracts.
   No post-processing, no textures beyond two procedurally drawn canvases. */

import * as THREE from '../vendor/three.module.min.js';

const VARIANTS = {
  array:    { ior: 1.52, thickness: 1.05, tint: '#7FE3F2', irid: 1.0, camX: 0.55, camY: 0.15, spin: 0.16 },
  fin:      { ior: 1.48, thickness: 1.55, tint: '#9BD8EF', irid: 0.85, camX: 0.45, camY: 0.22, spin: 0.1 },
  laminate: { ior: 1.56, thickness: 0.45, tint: '#BFA8F5', irid: 1.0, camX: 0.6, camY: 0.1, spin: 0.22 },
  cast:     { ior: 1.61, thickness: 2.1, tint: '#FFC98C', irid: 0.95, camX: 0.5, camY: 0.2, spin: 0.08 }
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- procedural background + environment ---------- */

function drawSheet(w, h, env) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');

  if (env) {
    g.fillStyle = '#04101f';
    g.fillRect(0, 0, w, h);
    // soft boxes: cool top, cyan left, amber right, small rose
    const boxes = [
      { x: 0.34, y: 0.02, w: 0.62, h: 0.2, c: 'rgba(255,255,255,1)' },
      { x: 0.08, y: 0.28, w: 0.16, h: 0.62, c: 'rgba(120,235,255,0.98)' },
      { x: 0.74, y: 0.3, w: 0.18, h: 0.6, c: 'rgba(255,190,90,0.95)' },
      { x: 0.56, y: 0.1, w: 0.12, h: 0.26, c: 'rgba(200,140,255,0.7)' },
      { x: 0.02, y: 0.66, w: 0.1, h: 0.22, c: 'rgba(34,211,238,0.55)' },
      { x: 0.44, y: 0.84, w: 0.3, h: 0.1, c: 'rgba(255,255,255,0.4)' }
    ];
    g.filter = 'blur(26px)';
    boxes.forEach((b) => {
      g.fillStyle = b.c;
      g.fillRect(b.x * w, b.y * h, b.w * w, b.h * h);
    });
    g.filter = 'none';
  } else {
    const base = g.createLinearGradient(0, 0, w, h);
    base.addColorStop(0, '#061326');
    base.addColorStop(0.48, '#081B33');
    base.addColorStop(1, '#0A2137');
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);

    // colour light pools — the same two accents the glass picks up
    let rad = g.createRadialGradient(w * 0.7, h * 0.44, 0, w * 0.7, h * 0.44, w * 0.42);
    rad.addColorStop(0, 'rgba(6,182,212,0.22)');
    rad.addColorStop(0.55, 'rgba(6,182,212,0.05)');
    rad.addColorStop(1, 'rgba(6,182,212,0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);

    rad = g.createRadialGradient(w * 0.83, h * 0.68, 0, w * 0.83, h * 0.68, w * 0.3);
    rad.addColorStop(0, 'rgba(245,158,11,0.16)');
    rad.addColorStop(1, 'rgba(245,158,11,0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);

    // blueprint hairlines are drawn in CSS over the canvas; keep the texture soft
    // left-hand fall-off so type never fights the grains
    const veil = g.createLinearGradient(0, 0, w * 0.62, 0);
    veil.addColorStop(0, 'rgba(6,19,38,0.55)');
    veil.addColorStop(1, 'rgba(6,19,38,0)');
    g.fillStyle = veil;
    g.fillRect(0, 0, w, h);

    const floor = g.createLinearGradient(0, h * 0.72, 0, h);
    floor.addColorStop(0, 'rgba(6,19,38,0)');
    floor.addColorStop(1, 'rgba(4,13,26,0.85)');
    g.fillStyle = floor;
    g.fillRect(0, h * 0.6, w, h * 0.4);
  }
  return c;
}

/* a rounded rectangular section, extruded — reads as cast glass, not as a box */
function castSlab(w, h, d, radius) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  const r = Math.min(radius, w / 2.2, h / 2.2);
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: Math.min(0.035, d / 3),
    bevelSize: Math.min(0.035, d / 3),
    bevelSegments: 2,
    curveSegments: 4
  });
  geo.center();
  return geo;
}

function slumpedPanel(w, h, amp) {
  const geo = new THREE.PlaneGeometry(w, h, 40, 22);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = Math.sin(x * 1.5) * amp * 0.6 + Math.cos(y * 1.9 + 0.6) * amp * 0.4
      + Math.sin((x + y) * 3.1) * amp * 0.12;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/* the lit facade behind the glass — structure, not a gradient, so refraction reads */
function drawBackdrop(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');

  const base = g.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, '#04101f');
  base.addColorStop(0.42, '#0a2440');
  base.addColorStop(0.72, '#0c2d4a');
  base.addColorStop(1, '#040e1c');
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);

  // broad cool wash behind the mullions
  let rad = g.createRadialGradient(w * 0.66, h * 0.4, 0, w * 0.66, h * 0.4, w * 0.5);
  rad.addColorStop(0, 'rgba(180, 246, 255, 0.86)');
  rad.addColorStop(0.3, 'rgba(60, 190, 215, 0.38)');
  rad.addColorStop(0.62, 'rgba(16, 90, 130, 0.12)');
  rad.addColorStop(1, 'rgba(6, 19, 38, 0)');
  g.fillStyle = rad;
  g.fillRect(0, 0, w, h);

  // window mullions: vertical light bars the prisms will bend
  g.filter = 'blur(3px)';
  const bars = [
    [0.395, 0.028, 0.30, 0.92, 'rgba(214, 250, 255, 0.62)'],
    [0.452, 0.018, 0.34, 0.86, 'rgba(255, 255, 255, 0.82)'],
    [0.512, 0.036, 0.28, 0.90, 'rgba(150, 240, 255, 0.72)'],
    [0.584, 0.020, 0.32, 0.94, 'rgba(255, 255, 255, 0.90)'],
    [0.646, 0.014, 0.36, 0.88, 'rgba(120, 226, 250, 0.66)'],
    [0.712, 0.030, 0.30, 0.92, 'rgba(255, 255, 255, 0.72)'],
    [0.786, 0.022, 0.34, 0.86, 'rgba(180, 244, 255, 0.52)'],
    [0.862, 0.034, 0.28, 0.90, 'rgba(255, 190, 92, 0.62)'],
    [0.928, 0.020, 0.32, 0.84, 'rgba(255, 214, 140, 0.44)']
  ];
  bars.forEach(([x, bw, top, bottom, col]) => {
    const bx = x * w;
    const bwid = Math.max(2, bw * w);
    const by = top * h;
    const bh = (bottom - top) * h;
    const grad = g.createLinearGradient(0, by, 0, by + bh);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.18, col);
    grad.addColorStop(0.82, col);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(bx, by, bwid, bh);
  });
  g.filter = 'none';

  // horizon: the floor line of the facade
  const floor = g.createLinearGradient(0, h * 0.78, 0, h);
  floor.addColorStop(0, 'rgba(3, 12, 24, 0)');
  floor.addColorStop(0.22, 'rgba(3, 12, 24, 0.72)');
  floor.addColorStop(1, 'rgba(2, 8, 16, 1)');
  g.fillStyle = floor;
  g.fillRect(0, h * 0.7, w, h * 0.3);

  // amber pool low right, and a cool edge light low left
  rad = g.createRadialGradient(w * 0.9, h * 0.72, 0, w * 0.9, h * 0.72, w * 0.2);
  rad.addColorStop(0, 'rgba(255, 176, 64, 0.34)');
  rad.addColorStop(1, 'rgba(255, 176, 64, 0)');
  g.fillStyle = rad;
  g.fillRect(0, 0, w, h);

  const left = g.createLinearGradient(0, 0, w * 0.34, 0);
  left.addColorStop(0, 'rgba(4, 13, 26, 0.8)');
  left.addColorStop(1, 'rgba(4, 13, 26, 0)');
  g.fillStyle = left;
  g.fillRect(0, 0, w, h);

  return c;
}

function makeMaterial(cfg) {
  return new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.035,
    transmission: 1,
    thickness: cfg.thickness,
    ior: cfg.ior,
    attenuationColor: new THREE.Color(cfg.tint),
    attenuationDistance: 1.5,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    iridescence: cfg.irid,
    iridescenceIOR: 1.55,
    iridescenceThicknessRange: [110, 480],
    envMapIntensity: 2.2,
    specularIntensity: 0.85,
    side: THREE.DoubleSide
  });
}

export function initHero(canvas, opts = {}) {
  if (!canvas) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    return null;
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 4, 0.1, 80);
  camera.position.set(0, 0.25, 9.2);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;

  /* the lit cyclorama behind the glass — background is what transmission samples */
  const backdropTex = new THREE.CanvasTexture(drawBackdrop(1400, 520));
  backdropTex.colorSpace = THREE.SRGBColorSpace;
  scene.background = backdropTex;

  /* environment for transmission / iridescence */
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envTex = new THREE.CanvasTexture(drawSheet(1024, 512, true));
  envTex.mapping = THREE.EquirectangularReflectionMapping;
  envTex.colorSpace = THREE.SRGBColorSpace;
  const envRT = pmrem.fromEquirectangular(envTex);
  scene.environment = envRT.texture;
  envTex.dispose();
  pmrem.dispose();

  /* lights */
  scene.add(new THREE.AmbientLight(0xa8c8e4, 0.8));
  const key = new THREE.DirectionalLight(0xf4faff, 3.4);
  key.position.set(4, 6, 5);
  scene.add(key);
  const rimCyan = new THREE.PointLight(0x2ad4ec, 34, 20, 2);
  rimCyan.position.set(-6, 1.5, 4);
  scene.add(rimCyan);
  const rimAmber = new THREE.PointLight(0xf59e0b, 26, 18, 2);
  rimAmber.position.set(6, -2.2, 3);
  scene.add(rimAmber);
  const violet = new THREE.PointLight(0x8b5cf6, 14, 22, 2);
  violet.position.set(0.5, 4, -5);
  scene.add(violet);

  /* ---------- the four sculptures ---------- */
  const root = new THREE.Group();
  scene.add(root);

  const groups = {};
  const mats = [];

  const edgeMat = new THREE.LineBasicMaterial({ color: 0xd6fbff, transparent: true, opacity: 0.45 });
  function add(group, geo, cfg, pos, rot) {
    const m = makeMaterial(cfg);
    mats.push(m);
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rot[0], rot[1], rot[2]);
    group.add(mesh);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 26), edgeMat);
    edges.position.copy(mesh.position);
    edges.rotation.copy(mesh.rotation);
    edges.scale.copy(mesh.scale);
    group.add(edges);
    return mesh;
  }

  /* 01 — prism array: five triangular sections on a pitch */
  const gArray = new THREE.Group();
  const cfgArray = VARIANTS.array;
  const prismGeo = new THREE.CylinderGeometry(0.4, 0.4, 2.2, 3, 1, false);
  for (let i = 0; i < 6; i++) {
    const t = i - 2.5;
    add(gArray, prismGeo, cfgArray,
      [t * 1.02, Math.abs(t) * -0.1 + 0.02, Math.cos(t) * 0.34],
      [-0.16, 0.42 * t, 0.1 * t]);
  }
  groups.array = gArray;
  root.add(gArray);

  /* 02 — cast fins: tall bevelled slabs, raked */
  const gFin = new THREE.Group();
  const cfgFin = VARIANTS.fin;
  const finGeo = castSlab(0.26, 2.6, 0.9, 0.09);
  for (let i = 0; i < 5; i++) {
    const t = i - 2;
    add(gFin, finGeo, cfgFin,
      [t * 0.78, 0.04, -Math.abs(t) * 0.28],
      [0, -0.44, 0.015 * i]);
  }
  groups.fin = gFin;
  root.add(gFin);

  /* 03 — laminated dichroic: three sheets of 6 + 6 mm */
  const gLam = new THREE.Group();
  const cfgLam = VARIANTS.laminate;
  const sheetGeo = castSlab(3.1, 1.5, 0.08, 0.05);
  for (let i = 0; i < 3; i++) {
    add(gLam, sheetGeo, cfgLam,
      [0, (i - 1) * 0.05, (i - 1) * 0.42],
      [0.02 * i, 0.08 * i, 0]);
  }
  groups.laminate = gLam;
  root.add(gLam);

  /* 04 — kiln-formed: a slumped panel with a second sheet behind it */
  const gCast = new THREE.Group();
  const cfgCast = VARIANTS.cast;
  add(gCast, slumpedPanel(3.3, 1.8, 0.52), cfgCast, [0, 0.04, 0.2], [0, 0.05, 0]);
  add(gCast, slumpedPanel(3.3, 1.8, 0.52), cfgCast, [0, -0.04, -0.34], [0, -0.1, 0.03]);
  groups.cast = gCast;
  root.add(gCast);

  /* ---------- state ---------- */
  let active = 'array';
  const vis = { array: 1, fin: 0, laminate: 0, cast: 0 };
  const spin = { array: 0.075, fin: -0.06, laminate: 0.05, cast: 0.03 };
  let targetIor = cfgArray.ior;
  let currentIor = cfgArray.ior;

  Object.keys(groups).forEach((k) => {
    if (k !== 'array') groups[k].visible = false;
    groups[k].scale.setScalar(k === 'array' ? 1 : 0.7);
  });

  function setVariant(key) {
    if (!groups[key] || key === active) return;
    active = key;
    groups[key].visible = true;
    targetIor = VARIANTS[key].ior;
  }

  /* ---------- sizing ---------- */
  let vw = 1;
  let vh = 1;
  let dpr = 1;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    vw = Math.max(1, rect.width);
    vh = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, vw < 760 ? 1.6 : 1.8);
    renderer.setPixelRatio(dpr);
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh;
    camera.updateProjectionMatrix();
    const narrow = vw < 760;
    root.position.x = narrow ? 0.1 : 3.4;
    root.position.y = narrow ? 0.12 : -0.16;
    const scale = narrow ? clamp(vw / 470, 0.62, 0.95) : clamp(vw / 1250, 0.95, 1.3);
    root.scale.setScalar(scale);
    camera.position.z = narrow ? 10.6 : 9.2;
    root.position.x = narrow ? 0.15 : 3.5;

  }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  requestAnimationFrame(resize);
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => resize()).observe(canvas.parentElement);
  }

  /* ---------- pointer ---------- */
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ptr.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  }, { passive: true });

  /* ---------- loop ---------- */
  let running = true;
  let raf = 0;
  let last = performance.now();
  const clock = { t: 0 };

  function frame(now) {
    raf = 0;
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock.t += dt;

    Object.keys(groups).forEach((k) => {
      const g = groups[k];
      const target = k === active ? 1 : 0;
      vis[k] += (target - vis[k]) * Math.min(1, dt * 4.2);
      if (vis[k] < 0.012 && target === 0) {
        g.visible = false;
        return;
      }
      g.visible = true;
      const v = vis[k];
      g.scale.setScalar(0.72 + 0.28 * v);
      g.position.y = (1 - v) * -0.5;
      if (!reduce) {
        g.rotation.y = clock.t * spin[k] + (1 - v) * 0.5;
        g.rotation.x = Math.sin(clock.t * 0.24 + k.length) * 0.03;
        g.position.y += Math.sin(clock.t * 0.5 + k.length * 1.7) * 0.025;
      }
    });

    // the active glass slowly drifts toward its family's index
    currentIor += (targetIor - currentIor) * Math.min(1, dt * 2.4);
    mats.forEach((m) => { if (m.ior !== undefined) m.ior = currentIor; });

    ptr.x += (ptr.tx - ptr.x) * Math.min(1, dt * 2.6);
    ptr.y += (ptr.ty - ptr.y) * Math.min(1, dt * 2.6);
    const cfg = VARIANTS[active];
    camera.position.x = ptr.x * 0.5 + (cfg.camX - 0.5) * 0.2;
    camera.position.y = -ptr.y * 0.22 + cfg.camY;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || reduce) {
      if (reduce) renderer.render(scene, camera);
      return;
    }
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  // first paint even under reduced motion
  renderer.render(scene, camera);
  canvas.classList.add('is-ready');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        running = e.isIntersecting;
        if (running) start();
        else stop();
      });
    }, { threshold: 0.02 });
    io.observe(canvas);
  } else {
    start();
  }
  if (reduce) {
    start();
  }

  return { setVariant, start, stop, resize };
}

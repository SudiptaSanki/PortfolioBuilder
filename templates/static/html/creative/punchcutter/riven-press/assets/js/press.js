/* Riven Press — the press floor, in 3D.
   Three.js r160. A machined cylinder press with inked rollers, floating cast type,
   and a slow drift of paper dust. Full-bleed behind the monolith; nothing is a
   left/right split. */

import * as THREE from '../vendor/three.module.js';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

// deterministic composition: the same foundry floor on every load
let seed = 20261211;
function rnd() {
  seed |= 0;
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

let renderer, scene, camera, host, clock;
let pressGroup, cylinder, rollers = [], blocks = [], dust;
let raf = 0;
let running = true;
let inView = true;
let pointer = { x: 0, y: 0 }, pointerSmooth = { x: 0, y: 0 };
let state = { impression: 0.5, target: 0.5, kick: 0 };
let built = false;

function makeEnvTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 1024, 512);
  grd.addColorStop(0, '#243244');
  grd.addColorStop(0.22, '#3E4E64');
  grd.addColorStop(0.48, '#55657C');
  grd.addColorStop(0.72, '#2C3A4C');
  grd.addColorStop(1, '#151C26');
  g.fillStyle = grd;
  g.fillRect(0, 0, 1024, 512);

  // cold overhead strip lights — the shop's fluorescents
  g.globalCompositeOperation = 'lighter';
  const strips = [
    { x: 120, y: 70, w: 330, h: 34, c: 'rgba(236,244,255,1)' },
    { x: 520, y: 54, w: 260, h: 26, c: 'rgba(214,230,250,.95)' },
    { x: 810, y: 120, w: 190, h: 20, c: 'rgba(178,202,238,.8)' },
    { x: 420, y: 250, w: 320, h: 22, c: 'rgba(120,146,184,.5)' }
  ];
  strips.forEach(s => {
    const rg = g.createRadialGradient(s.x + s.w / 2, s.y + s.h / 2, 2, s.x + s.w / 2, s.y + s.h / 2, s.w);
    rg.addColorStop(0, s.c);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(s.x - 60, s.y - 60, s.w + 120, s.h + 120);
  });

  // ink spill reflections: crimson and cobalt
  const spill = (x, y, r, col) => {
    const rg = g.createRadialGradient(x, y, 1, x, y, r);
    rg.addColorStop(0, col);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  spill(140, 430, 240, 'rgba(225,29,72,.5)');
  spill(930, 400, 210, 'rgba(37,99,235,.55)');
  g.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const LETTERS = ['R', 'A', 'V', 'E', 'N', 'S', 'I', 'P', 'T', 'O', '§', '&', 'M', 'K', '2', '4', '6', '1', '€', '%'];
const texCache = new Map();

function letterTexture(ch, crimson) {
  const key = ch + (crimson ? 'r' : 'm');
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128);
  // recessed shadow inside the counter, then the raised face
  g.fillStyle = 'rgba(3,5,9,.65)';
  g.font = '700 92px "Commit Mono", monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(ch, 66, 68);
  g.fillStyle = crimson ? '#E11D48' : '#D7E1EF';
  g.fillText(ch, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 4;
  texCache.set(key, tex);
  return tex;
}

function buildBlocks() {
  const metal = new THREE.MeshStandardMaterial({ color: 0x4B5C72, metalness: 0.92, roughness: 0.3 });
  const metalDark = new THREE.MeshStandardMaterial({ color: 0x3A4657, metalness: 0.88, roughness: 0.4 });

  let i = 0;
  const COUNT = 30;
  for (let k = 0; k < COUNT; k++) {
    const ch = LETTERS[k % LETTERS.length];
    const crimson = k === 4 || k === 13 || k === 21;
    const w = 0.52 + rnd() * 0.42;
    const d = 0.34 + rnd() * 0.24;
    const h = 0.16 + rnd() * 0.12;
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, (k % 5 === 0) ? metalDark : metal);
    mesh.castShadow = false;

    const faceGeo = new THREE.PlaneGeometry(w * 0.86, d * 0.86);
    const faceMat = new THREE.MeshStandardMaterial({
      map: letterTexture(ch, crimson),
      transparent: true,
      roughness: 0.62,
      metalness: 0.1,
      alphaTest: 0.06,
      depthWrite: false
    });
    const face = new THREE.Mesh(faceGeo, faceMat);
    face.rotation.x = -Math.PI / 2;
    face.position.y = h / 2 + 0.0015;
    mesh.add(face);
    face.renderOrder = 2;

    // the block's own little cushion of ink shadow
    const shadowGeo = new THREE.PlaneGeometry(w * 1.05, d * 1.05);
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x05070B, transparent: true, opacity: 0.28, depthWrite: false });
    const sh = new THREE.Mesh(shadowGeo, shadowMat);
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = -h / 2 - 0.002;
    mesh.add(sh);

    // three visible zones: the side margins, the strip below the monolith,
    // and a thin band above it. Everything else would sit behind the slab.
    let x, y, z;
    const group = k % 5;
    if (group < 3) {
      const side = rnd() < 0.5 ? -1 : 1;
      x = side * (3.5 + rnd() * 1.9);
      y = -1.3 + rnd() * 3.4;
      z = -2.8 + rnd() * 3.2;
    } else if (group === 3) {
      x = (rnd() * 2 - 1) * 3.0;
      y = -0.9 - rnd() * 1.25;
      z = -1.0 + rnd() * 1.6;
    } else {
      x = (rnd() * 2 - 1) * 2.9;
      y = 2.9 + rnd() * 0.38;
      z = -2.4 + rnd() * 2.4;
    }

    mesh.position.set(x, y, z);
    mesh.rotation.set((rnd() - 0.5) * 0.9, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.9);
    mesh.userData = {
      baseY: y,
      baseRotX: mesh.rotation.x,
      baseRotZ: mesh.rotation.z,
      spin: (rnd() * 0.06 + 0.012) * (rnd() < 0.5 ? -1 : 1),
      bob: 0.1 + rnd() * 0.18,
      phase: rnd() * Math.PI * 2,
      speed: 0.32 + rnd() * 0.4
    };
    blocks.push(mesh);
    pressGroup.add(mesh);
    i++;
  }
}

function buildPress() {
  pressGroup = new THREE.Group();
  pressGroup.position.y = -0.15;
  scene.add(pressGroup);

  const steel = new THREE.MeshStandardMaterial({ color: 0x3B4A5E, metalness: 0.97, roughness: 0.21 });
  const steelEdge = new THREE.MeshStandardMaterial({ color: 0x9CAEC6, metalness: 1, roughness: 0.14 });
  const inkCobalt = new THREE.MeshStandardMaterial({ color: 0x1D3E86, metalness: 0.55, roughness: 0.28 });
  const inkCrimson = new THREE.MeshStandardMaterial({ color: 0x8C1130, metalness: 0.5, roughness: 0.3 });

  // main cylinder
  const cylGeo = new THREE.CylinderGeometry(1.3, 1.3, 7.4, 110, 1, false);
  cylinder = new THREE.Mesh(cylGeo, steel);
  cylinder.rotation.z = Math.PI / 2;
  cylinder.position.set(0, -1.62, -0.5);
  pressGroup.add(cylinder);

  // machined bands on the cylinder
  for (let b = -3; b <= 3; b++) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(1.315, 0.038, 12, 130), steelEdge);
    t.position.set(b * 1.02, -1.62, -0.5);
    pressGroup.add(t);
  }
  // journals at both ends
  [-3.95, 3.95].forEach(x => {
    const j = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.5, 40), steelEdge);
    j.rotation.z = Math.PI / 2;
    j.position.set(x, -1.62, -0.5);
    pressGroup.add(j);
  });

  // flywheel at the right end
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.075, 14, 90), steelEdge);
  wheel.position.set(4.6, -1.62, -0.5);
  pressGroup.add(wheel);
  for (let sp = 0; sp < 6; sp++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.75, 0.06), steel);
    spoke.position.set(4.6, -1.62, -0.5);
    spoke.rotation.z = (sp / 6) * Math.PI;
    pressGroup.add(spoke);
  }

  // ink rollers suspended above the cylinder
  const rollerDefs = [
    { x: -4.35, y: 0.55, z: 0.3, len: 2.2, r: 0.2, mat: inkCobalt },
    { x: 4.15, y: 1.15, z: -0.4, len: 2.0, r: 0.22, mat: inkCrimson },
    { x: 3.55, y: -0.85, z: 1.2, len: 1.7, r: 0.15, mat: inkCobalt }
  ];
  rollerDefs.forEach((d, idx) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(d.r, d.r, d.len, 48), d.mat);
    body.rotation.z = Math.PI / 2;
    g.add(body);
    [-1, 1].forEach(s => {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(d.r * 0.55, d.r * 0.55, 0.1, 32), steelEdge);
      cap.rotation.z = Math.PI / 2;
      cap.position.x = s * (d.len / 2 + 0.05);
      g.add(cap);
    });
    g.position.set(d.x, d.y, d.z);
    g.rotation.y = 0.16 * idx;
    g.userData = { baseY: d.y, phase: idx * 2.1 };
    pressGroup.add(g);
    rollers.push(g);
  });

  // the bed / platen slab under the cylinder
  const bed = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.24, 2.8), steel);
  bed.position.set(0, -3.05, -0.4);
  pressGroup.add(bed);

  // paper sheet on the bed
  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(2.9, 1.8),
    new THREE.MeshStandardMaterial({ color: 0xB3C1D4, roughness: 0.96, metalness: 0 })
  );
  sheet.rotation.x = -Math.PI / 2;
  sheet.rotation.z = -0.05;
  sheet.position.set(0.4, -2.92, 0.15);
  pressGroup.add(sheet);
}

function buildDust() {
  const N = 420;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (rnd() * 2 - 1) * 9;
    pos[i * 3 + 1] = (rnd() * 2 - 1) * 4.4;
    pos[i * 3 + 2] = (rnd() * 2 - 1) * 5 - 1;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  dust = new THREE.Points(geo, new THREE.PointsMaterial({
    color: 0xC9D6E8,
    size: 0.018,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    sizeAttenuation: true
  }));
  scene.add(dust);
}

function frame(now) {
  raf = requestAnimationFrame(frame);
  if (!running || !inView) return;
  const t = now * 0.001;

  pointerSmooth.x += (pointer.x - pointerSmooth.x) * 0.045;
  pointerSmooth.y += (pointer.y - pointerSmooth.y) * 0.045;

  state.impression += (state.target - state.impression) * 0.08;

  camera.position.x = pointerSmooth.x * 0.5;
  camera.position.y = 0.55 + pointerSmooth.y * 0.28;
  camera.lookAt(0, 0.35, 0);

  pressGroup.rotation.y = pointerSmooth.x * 0.045;
  pressGroup.rotation.x = -pointerSmooth.y * 0.02;

  // cylinder turns with the page and settles with pressure
  const scrollTurn = window.scrollY * 0.00042;
  cylinder.rotation.x = scrollTurn + t * 0.02;
  const squash = 1 - (state.impression - 0.5) * 0.035;
  cylinder.scale.y = squash;
  cylinder.position.y = -1.62 - (state.impression - 0.5) * 0.07 - state.kick * 0.06;

  rollers.forEach((r, i) => {
    r.position.y = r.userData.baseY + Math.sin(t * 0.9 + r.userData.phase) * 0.05;
    r.rotation.z = Math.sin(t * 0.6 + i) * 0.02;
  });

  blocks.forEach((b, i) => {
    const u = b.userData;
    b.position.y = u.baseY + Math.sin(t * u.speed + u.phase) * u.bob;
    b.rotation.y += u.spin * 0.01;
    b.rotation.x = u.baseRotX + Math.sin(t * 0.4 + u.phase) * 0.05;
    b.rotation.z = u.baseRotZ + Math.cos(t * 0.33 + u.phase) * 0.04;
  });

  if (dust) {
    dust.rotation.y = t * 0.012;
    dust.position.y = Math.sin(t * 0.16) * 0.08;
  }

  state.kick *= 0.9;
  renderer.render(scene, camera);
}

function resize() {
  if (!renderer || !host) return;
  const w = host.clientWidth || window.innerWidth;
  const h = host.clientHeight || window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(h, 1);
  camera.fov = w < 700 ? 52 : 40;
  camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}

function boot() {
  host = document.getElementById('pressScene');
  if (!host || built) return;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    host.setAttribute('data-fallback', 'true');
    return;
  }
  if (!renderer.getContext()) {
    host.setAttribute('data-fallback', 'true');
    return;
  }
  built = true;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  host.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0E1117, 0.052);
  scene.environment = makeEnvTexture();
  scene.environmentIntensity = 1.05;

  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  camera.position.set(0, 0.55, 9.2);

  const hemi = new THREE.HemisphereLight(0xBBD0EC, 0x0B1017, 1.05);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xF4F8FF, 3.4);
  key.position.set(4.5, 7.5, 6);
  scene.add(key);

  const back = new THREE.DirectionalLight(0x9FC0FF, 2.0);
  back.position.set(-5, 3.5, -6.5);
  scene.add(back);

  const rimCobalt = new THREE.PointLight(0x3B78FF, 42, 30, 2);
  rimCobalt.position.set(7.5, 1.2, -2.5);
  scene.add(rimCobalt);

  const rimCrimson = new THREE.PointLight(0xFF2D5E, 30, 26, 2);
  rimCrimson.position.set(-7.2, -1.6, 1.5);
  scene.add(rimCrimson);

  const fill = new THREE.PointLight(0xAFC6E8, 34, 26, 2);
  fill.position.set(0, 4.5, 4.5);
  scene.add(fill);

  buildPress();
  buildBlocks();
  buildDust();

  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener('pointermove', e => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { inView = en.isIntersecting; });
    }, { threshold: 0.01 });
    io.observe(document.querySelector('.hero') || host);
  }
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });
  window.addEventListener('scroll', () => {
    if (reduce.matches) renderer.render(scene, camera);
  }, { passive: true });

  clock = new THREE.Clock();

  if (reduce.matches) {
    // one composed frame, no motion
    camera.position.set(0, 0.5, 9);
    pressGroup.rotation.set(0, 0.04, 0);
    cylinder.rotation.x = 0.1;
    renderer.render(scene, camera);
  } else {
    raf = requestAnimationFrame(frame);
  }

  window.RivenPress = {
    setImpression(v) {
      state.target = Math.min(1, Math.max(0, v));
      state.kick = 0.35;
      if (reduce.matches) {
        cylinder.position.y = -1.62 - (state.target - 0.5) * 0.07;
        renderer.render(scene, camera);
      }
    },
    kick() { state.kick = 1; }
  };
  window.addEventListener('beforeunload', () => cancelAnimationFrame(raf));
}

function start() {
  // wait for the mono face so the cast letters are drawn in Commit Mono
  if (document.fonts && document.fonts.load) {
    let done = false;
    const go = () => { if (!done) { done = true; boot(); } };
    document.fonts.load('700 92px "Commit Mono"').then(go).catch(go);
    setTimeout(go, 900);
  } else {
    boot();
  }
}

export function initPress() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}

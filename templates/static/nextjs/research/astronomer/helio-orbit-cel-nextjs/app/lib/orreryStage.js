/* Helio & Orbit — the cel-shaded Moebius-style orrery, built entirely in code.
   One Three.js scene drives the whole page:
     • MeshToonMaterial with a stepped ramp + inverted-hull ink outlines
     • hand-inked orbit ellipses with parchment dash arcs, an asteroid belt, a comet
     • a ringed gas giant (Halcyon), 8 clickable bodies, 5 scroll-driven camera chapters
     • "Ignite the Spark": the planets pop out from the sun in a staggered scale-in
     • prefers-reduced-motion → static framing, instant camera cuts, no orbit drift
   No external assets: geometry, canvas textures and colour are procedural. */

import * as THREE from 'three';

const TAU = Math.PI * 2;
const INK = 0x090d14;
const BG = [14, 26, 43];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => {
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/* Per-chapter camera: which body to frame, offset from it, and which side of the
   screen the copy panel takes (+1 = shift the subject left, −1 = shift right). */
export const CHAPTER_CAMS = [
  { focus: 'sol', offset: [0, 10.2, 29.5], shift: -0.075 },
  { focus: 'kestrel', offset: [1.0, 3.2, 9.0], shift: 1 },
  { focus: 'halcyon', offset: [-2.2, 5.2, 16.8], shift: -1 },
  { focus: 'vespera', offset: [1.2, 2.4, 7.8], shift: 1 },
  { focus: 'sol', offset: [0, 19.0, 23.0], shift: -1 },
];

/* Orbit order is also the keyboard ↑/↓ and ←/→ cycle order. */
const ORDER = ['sol', 'meridian', 'potamo', 'kestrel', 'vespera', 'halcyon', 'bruma', 'nyx'];

const ART = {
  sol: { radius: 1.95, orbitR: 0, speed: 0, angle: 0, kind: 'sun', base: '#E6B450', band: '#D96B43', accent: '#F2E9D8' },
  meridian: { radius: 0.36, orbitR: 3.5, speed: 0.012, angle: 2.15, kind: 'rock', base: '#D96B43', band: '#B44E2C', accent: '#E6B450' },
  potamo: { radius: 0.58, orbitR: 4.9, speed: 0.009, angle: 0.45, kind: 'gas', base: '#35B1AC', band: '#8ED9C8', accent: '#F2E9D8' },
  kestrel: { radius: 1.08, orbitR: 6.6, speed: 0.007, angle: 5.05, kind: 'gas', base: '#D95BA0', band: '#F2A6C8', accent: '#8E4BC9' },
  vespera: { radius: 0.85, orbitR: 9.8, speed: 0.0055, angle: 0.82, kind: 'band', base: '#D96B43', band: '#F2B07A', accent: '#7A3B2A' },
  halcyon: { radius: 1.6, orbitR: 12.4, speed: 0.0045, angle: 3.87, kind: 'gas', base: '#C9528E', band: '#F2B07A', accent: '#7A2E56', ring: true },
  bruma: { radius: 1.08, orbitR: 15.4, speed: 0.0035, angle: 4.62, kind: 'band', base: '#DCE6DC', band: '#9FC2B6', accent: '#7A9E8F' },
  nyx: { radius: 0.46, orbitR: 18.0, speed: 0.003, angle: 5.55, kind: 'moon', base: '#8B7BD8', band: '#C4B8F2', accent: '#4A3E8E' },
};

/* ------------------------------------------------------------------ helpers */

function mulberry32(a) {
  return function rnd() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeRamp(steps) {
  const data = new Uint8Array(steps.length);
  steps.forEach((v, i) => {
    data[i] = v;
  });
  const tex = new THREE.DataTexture(data, steps.length, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function canvasTexture(canvas, { repeat = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.needsUpdate = true;
  return tex;
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

function mixHex(a, b, k) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const c = A.map((v, i) => Math.round(lerp(v, B[i], k)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

/* ------------------------------------------------------------------ textures */

function planetTexture(art, seed) {
  const W = 512;
  const H = 256;
  const c = makeCanvas(W, H);
  const g = c.getContext('2d');
  const rnd = mulberry32(seed);
  g.fillStyle = art.base;
  g.fillRect(0, 0, W, H);

  const wavyBand = (yc, h, color, alpha, amp, freq, phase) => {
    g.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = yc + Math.sin((x / W) * TAU * freq + phase) * amp;
      if (x === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    for (let x = W; x >= 0; x -= 8) {
      const y = yc + h + Math.sin((x / W) * TAU * freq + phase + 0.6) * amp;
      g.lineTo(x, y);
    }
    g.closePath();
    g.fillStyle = rgba(color, alpha);
    g.fill();
    g.lineWidth = 1.4;
    g.strokeStyle = rgba('#090D14', 0.28);
    g.stroke();
  };

  const swirl = (cx, cy, rx, ry, color) => {
    g.save();
    g.beginPath();
    g.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    g.fillStyle = rgba(color, 0.92);
    g.fill();
    g.lineWidth = 1.6;
    g.strokeStyle = rgba('#090D14', 0.42);
    g.stroke();
    g.beginPath();
    g.ellipse(cx, cy, rx * 0.56, ry * 0.5, 0, 0.4, TAU - 0.2);
    g.lineWidth = 1.3;
    g.strokeStyle = rgba('#090D14', 0.32);
    g.stroke();
    g.restore();
  };

  const crater = (cx, cy, r, color, line) => {
    g.beginPath();
    g.ellipse(cx, cy, r, r * 0.82, 0, 0, TAU);
    g.fillStyle = rgba(color, 0.85);
    g.fill();
    g.lineWidth = 1.3;
    g.strokeStyle = rgba(line, 0.45);
    g.stroke();
  };

  if (art.kind === 'sun') {
    for (let i = 0; i < 4; i += 1) swirl(60 + i * 124 + rnd() * 30, 68 + rnd() * 120, 46 + rnd() * 26, 15 + rnd() * 9, i % 2 ? art.band : art.accent);
    for (let i = 0; i < 9; i += 1) crater(30 + rnd() * 450, 30 + rnd() * 196, 6 + rnd() * 12, art.band, '#7A2E12');
    for (let i = 0; i < 5; i += 1) crater(40 + rnd() * 430, 30 + rnd() * 196, 3 + rnd() * 5, art.accent, '#B98A2E');
  } else if (art.kind === 'gas') {
    const rows = 9;
    for (let i = 0; i < rows; i += 1) {
      const yc = (i / rows) * H + (rnd() - 0.5) * 10;
      const h = 12 + rnd() * 16;
      const col = i % 3 === 1 ? art.accent : art.band;
      wavyBand(yc, h, col, i % 2 ? 0.72 : 0.9, 4 + rnd() * 5, 2 + Math.floor(rnd() * 3), rnd() * TAU);
    }
    for (let i = 0; i < 3; i += 1) swirl(80 + rnd() * 350, 50 + rnd() * 150, 34 + rnd() * 24, 11 + rnd() * 7, i === 0 ? art.band : art.accent);
  } else if (art.kind === 'band') {
    for (let i = 0; i < 5; i += 1) {
      const yc = (i / 5) * H + (rnd() - 0.5) * 12;
      wavyBand(yc, 22 + rnd() * 20, i % 2 ? art.band : art.accent, i % 2 ? 0.72 : 0.42, 5 + rnd() * 6, 2 + Math.floor(rnd() * 2), rnd() * TAU);
    }
    for (let i = 0; i < 5; i += 1) crater(40 + rnd() * 430, 24 + rnd() * 208, 7 + rnd() * 14, art.band, '#090D14');
    for (let i = 0; i < 2; i += 1) swirl(90 + rnd() * 330, 60 + rnd() * 130, 28 + rnd() * 18, 9 + rnd() * 5, art.accent);
  } else if (art.kind === 'rock') {
    for (let i = 0; i < 7; i += 1) crater(30 + rnd() * 450, 24 + rnd() * 208, 10 + rnd() * 20, i % 2 ? art.band : art.accent, '#3A1A0C');
    for (let i = 0; i < 3; i += 1) wavyBand(40 + rnd() * 170, 10 + rnd() * 10, art.band, 0.5, 3, 3, rnd() * TAU);
  } else {
    for (let i = 0; i < 7; i += 1) crater(30 + rnd() * 450, 22 + rnd() * 210, 14 + rnd() * 26, i % 2 ? art.band : art.accent, '#2A2158');
    for (let i = 0; i < 5; i += 1) crater(30 + rnd() * 450, 20 + rnd() * 212, 4 + rnd() * 6, art.accent, '#1B1440');
  }

  // soft polar caps + a faint terminator seam in ink — reads like a printed comic panel
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, 'rgba(242,233,216,0.16)');
  grad.addColorStop(0.16, 'rgba(242,233,216,0)');
  grad.addColorStop(0.84, 'rgba(9,13,20,0)');
  grad.addColorStop(1, 'rgba(9,13,20,0.22)');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  return canvasTexture(c, { repeat: true });
}

function ringTexture() {
  const S = 1024;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;
  const rnd = mulberry32(77);
  g.clearRect(0, 0, S, S);
  // fractions of the outer radius of the ring mesh (uv planar mapping)
  const bands = [
    [0.475, 0.505, '#7A9E8F', 0.55],
    [0.51, 0.565, '#F2E9D8', 0.9],
    [0.575, 0.66, '#F2B07A', 0.92],
    [0.67, 0.71, '#E6B450', 0.9],
    [0.724, 0.75, '#D96B43', 0.82],
    [0.76, 0.77, null, 0], // gap
    [0.782, 0.87, '#F2E9D8', 0.88],
    [0.882, 0.93, '#F2B07A', 0.9],
    [0.942, 0.975, '#7A9E8F', 0.72],
    [0.982, 1.0, '#F2E9D8', 0.95],
  ];
  bands.forEach(([a, b, col, alpha]) => {
    if (!col) return;
    const grad = g.createRadialGradient(cx, cy, a * S * 0.5, cx, cy, b * S * 0.5);
    grad.addColorStop(0, rgba(col, alpha));
    grad.addColorStop(1, rgba(col, alpha));
    g.beginPath();
    g.arc(cx, cy, b * S * 0.5, 0, TAU);
    g.arc(cx, cy, a * S * 0.5, 0, TAU, true);
    g.fillStyle = grad;
    g.fill();
  });
  // ink hairlines between bands
  g.lineWidth = 2.2;
  for (let i = 0; i < 38; i += 1) {
    const r = (0.5 + rnd() * 0.5) * S * 0.5;
    g.beginPath();
    g.arc(cx, cy, r, 0, TAU);
    g.strokeStyle = rgba('#090D14', 0.22 + rnd() * 0.2);
    g.stroke();
  }
  // brighter rim
  g.beginPath();
  g.arc(cx, cy, S * 0.497, 0, TAU);
  g.strokeStyle = rgba('#F2E9D8', 0.95);
  g.lineWidth = 3;
  g.stroke();
  const tex = canvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function glowTexture() {
  const S = 256;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(255,240,205,1)');
  grad.addColorStop(0.16, 'rgba(242,201,120,0.92)');
  grad.addColorStop(0.4, 'rgba(217,107,67,0.42)');
  grad.addColorStop(0.7, 'rgba(217,107,67,0.12)');
  grad.addColorStop(1, 'rgba(217,107,67,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function dotTexture() {
  const S = 32;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.95)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function starTexture() {
  const S = 64;
  const c = makeCanvas(S, S);
  const g = c.getContext('2d');
  g.translate(S / 2, S / 2);
  const grad = g.createRadialGradient(0, 0, 0, 0, 0, S / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.25, 'rgba(255,255,255,0.5)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(-S / 2, -S / 2, S, S);
  g.fillStyle = '#fff';
  g.beginPath();
  g.moveTo(0, -25);
  g.quadraticCurveTo(3, -3, 25, 0);
  g.quadraticCurveTo(3, 3, 0, 25);
  g.quadraticCurveTo(-3, 3, -25, 0);
  g.quadraticCurveTo(-3, -3, 0, -25);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function circleLine(radius, segments, material, y = 0) {
  const pts = [];
  for (let i = 0; i < segments; i += 1) {
    const a = (i / segments) * TAU;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius));
  }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const loop = new THREE.LineLoop(geo, material);
  return loop;
}

/* ------------------------------------------------------------------ stage */

export function createOrreryStage(opts) {
  const {
    canvas,
    telemetryEl = null,
    onSelectPlanet = null,
    onHoverPlanet = null,
    onReady = null,
  } = opts;
  let reduced = !!opts.reducedMotion;
  let isSparked = !!opts.sparked;
  let chapter = opts.initialChapter ?? 0;
  let focusId = opts.initialFocus ?? null;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setClearColor(new THREE.Color(0x0e1a2b), 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0e1a2b);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 500);

  // ---- lights: bright key + cool fill, tuned for flat comic bands
  const ambient = new THREE.AmbientLight(0xcfdcec, 0.78);
  scene.add(ambient);
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.35);
  keyLight.position.set(-7, 10, 12);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0x7a9e8f, 0.55);
  fillLight.position.set(8, -5, -9);
  scene.add(fillLight);

  const ramps = {
    planet: makeRamp([82, 142, 198, 240, 255]),
    sun: makeRamp([150, 205, 255]),
  };

  const disposables = [];
  const track = (x) => {
    disposables.push(x);
    return x;
  };

  // ---- shared geometry
  const unitSphere = track(new THREE.SphereGeometry(1, 36, 24));
  const inkMat = track(new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }));
  const outlineMatFor = (scale) => inkMat; // shared material; scale lives on the mesh

  // ---- starfield
  {
    const rnd = mulberry32(2026);
    const N = 860;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    const palette = ['#F2E9D8', '#F2E9D8', '#7A9E8F', '#E6B450', '#BFD3E6'];
    for (let i = 0; i < N; i += 1) {
      const u = rnd() * 2 - 1;
      const th = rnd() * TAU;
      const r = 58 + rnd() * 70;
      const s = Math.sqrt(1 - u * u);
      pos[i * 3] = Math.cos(th) * s * r;
      pos[i * 3 + 1] = u * r;
      pos[i * 3 + 2] = Math.sin(th) * s * r;
      const c = new THREE.Color(palette[Math.floor(rnd() * palette.length)]);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = track(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const dot = track(dotTexture());
    const mat = track(new THREE.PointsMaterial({
      size: 2.4, sizeAttenuation: false, map: dot, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, alphaTest: 0.2,
    }));
    const stars = new THREE.Points(geo, mat);
    scene.add(stars);

    // a handful of four-point comic sparkles
    const starTex = track(starTexture());
    const sMat = track(new THREE.SpriteMaterial({ map: starTex, color: 0xf2e9d8, transparent: true, opacity: 0.9, depthWrite: false }));
    const sPos = [[-36, 18, -40], [28, 22, -46], [44, -8, -38], [-44, -14, -34], [8, 32, -50], [-18, -26, -42], [52, 14, -30], [-52, 4, -44], [20, -22, -48], [-8, 12, -30]];
    sPos.forEach(([x, y, z], i) => {
      const sp = new THREE.Sprite(sMat.clone());
      track(sp.material);
      sp.position.set(x, y, z);
      const sc = 1.6 + ((i * 37) % 10) * 0.16;
      sp.scale.set(sc, sc, 1);
      scene.add(sp);
    });
  }

  // ---- orbital plane
  const plane = new THREE.Group();
  plane.rotation.set(0.30, 0, -0.10);
  scene.add(plane);

  const orbitLineMat = track(new THREE.LineBasicMaterial({ color: 0x7a9e8f, transparent: true, opacity: 0.42 }));
  const dashMat = track(new THREE.LineBasicMaterial({ color: 0xf2e9d8, transparent: true, opacity: 0.72 }));

  const bodies = {}; // id → { pivot, tilt, mesh, outline, art, angle, appear, ring? }
  const clickTargets = [];

  Object.keys(ART).forEach((id, idx) => {
    const art = ART[id];
    const pivot = new THREE.Group();
    plane.add(pivot);

    const tilt = new THREE.Group();
    tilt.rotation.z = id === 'sol' ? 0.12 : (idx % 2 ? 0.22 : -0.28);
    pivot.add(tilt);

    const tex = track(planetTexture(art, 1000 + idx * 97));
    const mat = track(new THREE.MeshToonMaterial({
      map: tex,
      gradientMap: art.kind === 'sun' ? ramps.sun : ramps.planet,
      emissive: art.kind === 'sun' ? new THREE.Color(0xe6b450) : new THREE.Color(0x000000),
      emissiveIntensity: art.kind === 'sun' ? 0.42 : 0,
    }));
    const mesh = new THREE.Mesh(unitSphere, mat);
    mesh.scale.setScalar(art.radius);
    mesh.userData.planetId = id;
    tilt.add(mesh);

    const outline = new THREE.Mesh(unitSphere, outlineMatFor(1));
    outline.scale.setScalar(art.kind === 'sun' ? 1.045 : 1.06);
    mesh.add(outline);

    clickTargets.push(mesh);

    // orbit ring + parchment dash arcs
    if (art.orbitR > 0) {
      plane.add(circleLine(art.orbitR, 128, orbitLineMat));
      const segPts = [];
      const arcs = 9;
      for (let k = 0; k < arcs; k += 1) {
        const a0 = (k / arcs) * TAU + idx * 0.31;
        const a1 = a0 + 0.17;
        const rr = art.orbitR + 0.07;
        const steps = 3;
        for (let s = 0; s < steps; s += 1) {
          const aa = lerp(a0, a1, s / steps);
          const ab = lerp(a0, a1, (s + 1) / steps);
          segPts.push(
            new THREE.Vector3(Math.cos(aa) * rr, 0.02, Math.sin(aa) * rr),
            new THREE.Vector3(Math.cos(ab) * rr, 0.02, Math.sin(ab) * rr),
          );
        }
      }
      const dashGeo = track(new THREE.BufferGeometry().setFromPoints(segPts));
      const dashes = new THREE.LineSegments(dashGeo, dashMat);
      plane.add(dashes);
    }

    // Halcyon's rings
    let ringGroup = null;
    if (art.ring) {
      ringGroup = new THREE.Group();
      ringGroup.rotation.set(-Math.PI / 2 + 0.34, 0.14, 0.08);
      const rInner = art.radius * 1.45;
      const rOuter = art.radius * 2.95;
      const ringGeo = track(new THREE.RingGeometry(rInner, rOuter, 144, 1));
      const ringMat = track(new THREE.MeshBasicMaterial({
        map: track(ringTexture()), transparent: true, side: THREE.DoubleSide, depthWrite: false, opacity: 0.98,
      }));
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.renderOrder = 3;
      ringGroup.add(ring);
      const rimMat = track(new THREE.LineBasicMaterial({ color: 0xf2e9d8, transparent: true, opacity: 0.85 }));
      ringGroup.add(circleLine(rInner * 1.005, 96, rimMat));
      ringGroup.add(circleLine(rOuter * 0.992, 96, rimMat));
      const inkRim = track(new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.55 }));
      ringGroup.add(circleLine(rInner * 1.04, 96, inkRim));
      tilt.add(ringGroup);
    }

    bodies[id] = {
      id, pivot, tilt, mesh, outline, art, ringGroup,
      angle: art.angle,
      appear: reduced || isSparked || art.kind === 'sun' ? 1 : 0,
      spin: Math.abs(art.orbitR) * 0.06 + 0.08,
    };
    pivot.position.set(Math.cos(art.angle) * art.orbitR, 0, Math.sin(art.angle) * art.orbitR);
  });

  // ---- sun glow + corona loops (live at the origin, outside the tilted plane)
  const sunArt = ART.sol;
  const glowMat = track(new THREE.SpriteMaterial({
    map: track(glowTexture()), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  const glow = new THREE.Sprite(glowMat);
  glow.scale.set(15, 15, 1);
  scene.add(glow);

  const coronaMat = track(new THREE.LineBasicMaterial({ color: 0xd96b43, transparent: true, opacity: 0.8 }));
  const coronaMat2 = track(new THREE.LineBasicMaterial({ color: 0xe6b450, transparent: true, opacity: 0.55 }));
  const corona = new THREE.Group();
  {
    const mkLoop = (rx, rz, matx, rxRot, rzRot) => {
      const pts = [];
      for (let i = 0; i < 96; i += 1) {
        const a = (i / 96) * TAU;
        pts.push(new THREE.Vector3(Math.cos(a) * rx, 0, Math.sin(a) * rz));
      }
      const l = new THREE.LineLoop(track(new THREE.BufferGeometry().setFromPoints(pts)), matx);
      l.rotation.set(rxRot, 0, rzRot);
      corona.add(l);
    };
    mkLoop(3.4, 2.5, coronaMat, 1.15, 0.35);
    mkLoop(3.0, 2.1, coronaMat2, 0.75, -0.7);
    mkLoop(2.7, 2.7, coronaMat, 0.2, 0.15);
    scene.add(corona);
  }

  // ---- asteroid belt
  {
    const rnd = mulberry32(4411);
    const N = 260;
    const geo = track(new THREE.TetrahedronGeometry(1, 0));
    const mat = track(new THREE.MeshBasicMaterial({ color: 0xffffff }));
    const belt = new THREE.InstancedMesh(geo, mat, N);
    const dummy = new THREE.Object3D();
    const colors = ['#E6B450', '#D96B43', '#F2E9D8', '#7A9E8F', '#E6B450'];
    const col = new THREE.Color();
    for (let i = 0; i < N; i += 1) {
      const a = rnd() * TAU;
      const r = 7.55 + rnd() * 1.15;
      dummy.position.set(Math.cos(a) * r, (rnd() - 0.5) * 0.3, Math.sin(a) * r);
      dummy.rotation.set(rnd() * TAU, rnd() * TAU, rnd() * TAU);
      const s = 0.035 + rnd() * 0.07;
      dummy.scale.set(s, s * (0.7 + rnd() * 0.8), s);
      dummy.updateMatrix();
      belt.setMatrixAt(i, dummy.matrix);
      belt.setColorAt(i, col.set(colors[Math.floor(rnd() * colors.length)]));
    }
    belt.instanceMatrix.needsUpdate = true;
    if (belt.instanceColor) belt.instanceColor.needsUpdate = true;
    plane.add(belt);
    bodies.__belt = belt;
  }

  // ---- comet on a long eccentric orbit
  const comet = { group: new THREE.Group(), angle: 0.6, trail: null, trailPts: [] };
  {
    const rnd = mulberry32(9);
    const orbitPts = [];
    for (let i = 0; i < 128; i += 1) {
      const a = (i / 128) * TAU;
      orbitPts.push(new THREE.Vector3(Math.cos(a) * 21.5, 0, Math.sin(a) * 8.6));
    }
    const orbitGeo = track(new THREE.BufferGeometry().setFromPoints(orbitPts));
    const cometOrbitMat = track(new THREE.LineBasicMaterial({ color: 0xd96b43, transparent: true, opacity: 0.34 }));
    const orbitLine = new THREE.LineLoop(orbitGeo, cometOrbitMat);
    orbitLine.rotation.y = 0.62;
    plane.add(orbitLine);

    const headMat = track(new THREE.MeshBasicMaterial({ color: 0xf2e9d8 }));
    const head = new THREE.Mesh(unitSphere, headMat);
    head.scale.setScalar(0.15);
    comet.group.add(head);
    const tailGeo = track(new THREE.BufferGeometry());
    tailGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(24 * 3), 3));
    const tailMat = track(new THREE.LineBasicMaterial({ color: 0xe6b450, transparent: true, opacity: 0.65 }));
    comet.trail = new THREE.Line(tailGeo, tailMat);
    comet.trail.frustumCulled = false;
    comet.group.add(comet.trail);
    comet.group.rotation.y = 0.62;
    comet.holder = new THREE.Group();
    comet.holder.add(comet.group);
    plane.add(comet.holder);
    void rnd;
  }
  const cometPos = (a) => new THREE.Vector3(Math.cos(a) * 21.5, 0.15, Math.sin(a) * 8.6).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.62);
  for (let i = 0; i < 24; i += 1) comet.trailPts.push(cometPos(comet.angle - i * 0.035 - 0.02));
  comet.group.position.copy(cometPos(comet.angle));

  // ---- selection / hover reticle (billboarded)
  const reticle = new THREE.Group();
  {
    const mat = track(new THREE.LineBasicMaterial({ color: 0xf2e9d8, transparent: true, opacity: 0.95 }));
    const ringPts = [];
    for (let i = 0; i < 64; i += 1) {
      const a = (i / 64) * TAU;
      ringPts.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0));
    }
    reticle.add(new THREE.LineLoop(track(new THREE.BufferGeometry().setFromPoints(ringPts)), mat));
    const tickPts = [];
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * TAU + Math.PI / 4;
      const c = Math.cos(a);
      const s = Math.sin(a);
      tickPts.push(new THREE.Vector3(c * 1.14, s * 1.14, 0), new THREE.Vector3(c * 1.42, s * 1.42, 0));
    }
    reticle.add(new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(tickPts)), mat));
    reticle.visible = false;
    reticle.renderOrder = 5;
    scene.add(reticle);
  }

  // ------------------------------------------------------------------ state
  let hoverId = null;
  let kbId = null;
  let sparkStart = -1;
  let sparkCount = 0;
  let speedFactor = 1;
  let frames = 0;
  let ready = false;
  let disposed = false;
  let dirty = true;
  let rafId = 0;
  let lastT = performance.now();
  let clockT = 0;
  let snapCam = true;
  let lastTipAt = 0;
  let lastTipId = null;

  const camPos = new THREE.Vector3(0, 8, 24);
  const camTarget = new THREE.Vector3(0, 0, 0);
  const desiredPos = new THREE.Vector3();
  const desiredTarget = new THREE.Vector3();
  const tmpV = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();

  const pointer = { nx: 0, ny: 0, px: 0, py: 0, inside: false, downX: 0, downY: 0, downT: 0, moved: 0, clientX: 0, clientY: 0, pick: false };

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  // ------------------------------------------------------------------ helpers
  const worldPos = (id, out = tmpV) => {
    const b = bodies[id];
    if (!b) return out.set(0, 0, 0);
    b.pivot.getWorldPosition(out);
    return out;
  };

  const planetFocusDistance = (id) => {
    const art = ART[id];
    if (id === 'sol') return 9.8;
    if (id === 'halcyon') return 11.6;
    return Math.max(4.7, art.radius * 5.2 + 2.4);
  };

  function computeDesired() {
    const aspect = camera.aspect || 1.6;
    const portrait = aspect < 0.92;
    const sealed = !isSparked && !reduced;

    if (sealed) {
      worldPos('sol', tmpV2);
      desiredTarget.copy(tmpV2);
      desiredTarget.y -= 0.75;
      desiredPos.copy(desiredTarget).add(tmpV.set(0, 1.6, 18.5));
    } else if (focusId && bodies[focusId]) {
      worldPos(focusId, tmpV2);
      const art = ART[focusId];
      let d = planetFocusDistance(focusId);
      if (portrait) d *= 1.46;
      desiredTarget.copy(tmpV2);
      if (!portrait) desiredTarget.x += d * 0.19;
      else desiredTarget.y -= d * 0.21;
      desiredPos.copy(desiredTarget).add(tmpV.set(d * 0.36, art.radius * 1.25 + d * 0.17, d));
      if (focusId === 'sol') desiredPos.y += 1.2;
    } else {
      const preset = CHAPTER_CAMS[chapter] || CHAPTER_CAMS[0];
      worldPos(preset.focus, tmpV2);
      const off = tmpV.set(preset.offset[0], preset.offset[1], preset.offset[2]);
      if (portrait) off.multiplyScalar(aspect < 0.62 ? 1.62 : 1.45);
      desiredTarget.copy(tmpV2);
      const dist = off.length();
      if (!portrait) desiredTarget.x += preset.shift * dist * 0.135;
      else if (chapter > 0 && chapter < 4) desiredTarget.y -= dist * 0.16;
      desiredPos.copy(desiredTarget).add(off);
      if (chapter === 0 && !portrait) desiredTarget.x -= dist * 0.045;
    }

    // subtle pointer parallax (disabled in reduced motion)
    if (!reduced && pointer.inside) {
      const dist = desiredPos.distanceTo(desiredTarget);
      const k = dist * 0.022;
      desiredPos.x += pointer.nx * k;
      desiredPos.y -= pointer.ny * k * 0.7;
    }
  }

  function writeTelemetry(force = false) {
    if (!telemetryEl) return;
    if (!force && !reduced && frames % 6 !== 0) return;
    const d = telemetryEl.dataset;
    d.ready = ready ? '1' : '0';
    d.webgl = '1';
    d.reduced = reduced ? '1' : '0';
    d.sparked = isSparked ? '1' : '0';
    d.sparkcount = String(sparkCount);
    d.chapter = String(chapter);
    d.focus = focusId || '';
    d.cam = focusId ? `planet:${focusId}` : `chapter:${chapter}`;
    d.frames = String(frames);
    d.hover = hoverId || kbId || '';
    d.pos = `${camPos.x.toFixed(1)},${camPos.y.toFixed(1)},${camPos.z.toFixed(1)}`;
    d.arrived = camPos.distanceTo(desiredPos) + camTarget.distanceTo(desiredTarget) < 0.45 ? '1' : '0';
  }

  function samplePixels() {
    try {
      const gl = renderer.getContext();
      const W = gl.drawingBufferWidth;
      const H = gl.drawingBufferHeight;
      if (!W || !H) return;
      const px = new Uint8Array(4);
      let non = 0;
      let n = 0;
      for (let gy = 1; gy <= 6; gy += 1) {
        for (let gx = 1; gx <= 8; gx += 1) {
          const x = Math.floor((W * gx) / 9);
          const y = Math.floor((H * gy) / 7);
          gl.readPixels(x, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          n += 1;
          if (Math.abs(px[0] - BG[0]) + Math.abs(px[1] - BG[1]) + Math.abs(px[2] - BG[2]) > 24) non += 1;
        }
      }
      if (telemetryEl) {
        telemetryEl.dataset.nonbg = String(non);
        telemetryEl.dataset.nonbgTotal = String(n);
      }
    } catch { /* readPixels can fail on lost contexts */ }
  }

  function pickAt(clientX, clientY) {
    if (!isSparked && !reduced) return null;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    ndc.x = ((clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(clickTargets, false);
    if (hits.length) {
      // nearest hit that has an appear animation > 0.5
      for (const h of hits) {
        const id = h.object.userData.planetId;
        if (id && bodies[id]?.appear > 0.4) return id;
      }
    }
    return null;
  }

  function setHover(id, x, y) {
    if (id !== hoverId) {
      hoverId = id;
      canvas.style.cursor = id ? 'pointer' : '';
      if (telemetryEl) telemetryEl.dataset.hover = id || kbId || '';
    }
    const now = performance.now();
    if (onHoverPlanet && (id !== lastTipId || (id && now - lastTipAt > 90))) {
      lastTipId = id;
      lastTipAt = now;
      onHoverPlanet(id, x, y);
    }
    if (!id && lastTipId !== null) {
      lastTipId = null;
      onHoverPlanet?.(null, 0, 0);
    }
    dirty = true;
  }

  function triggerSelect(id) {
    if (!id || (!isSparked && !reduced)) return;
    if (!isSparked && reduced) {
      isSparked = true;
      sparkCount += 1;
      writeTelemetry(true);
    }
    kbId = null;
    onSelectPlanet?.(id);
  }

  // ------------------------------------------------------------------ API
  function setChapter(i, { instant = false } = {}) {
    chapter = clamp(Number(i) || 0, 0, CHAPTER_CAMS.length - 1);
    focusId = null;
    kbId = null;
    if (chapter > 0 && !isSparked) {
      isSparked = true;
      sparkCount += 1;
      Object.values(bodies).forEach((b) => {
        if (b && b.art) b.appear = 1;
      });
      sparkStart = -1;
    }
    if (reduced || instant) snapCam = true;
    dirty = true;
    computeDesired();
    writeTelemetry(true);
  }

  function focusPlanet(id) {
    if (!bodies[id]) return;
    if (!isSparked) {
      isSparked = true;
      sparkCount += 1;
      Object.values(bodies).forEach((b) => {
        if (b && b.art) b.appear = 1;
      });
      sparkStart = -1;
    }
    focusId = id;
    kbId = null;
    dirty = true;
    computeDesired();
    writeTelemetry(true);
  }

  function releasePlanet() {
    focusId = null;
    dirty = true;
    computeDesired();
    writeTelemetry(true);
  }

  function resetOrbit() {
    chapter = 0;
    focusId = null;
    kbId = null;
    hoverId = null;
    Object.keys(bodies).forEach((id) => {
      if (bodies[id]?.art) bodies[id].angle = bodies[id].art.angle;
    });
    snapCam = true;
    dirty = true;
    computeDesired();
    writeTelemetry(true);
  }

  function spark({ instant = false } = {}) {
    isSparked = true;
    sparkCount += 1;
    if (reduced || instant) {
      Object.values(bodies).forEach((b) => {
        if (b && b.art) b.appear = 1;
      });
      sparkStart = -1;
    } else {
      sparkStart = clockT;
      Object.values(bodies).forEach((b) => {
        if (b && b.art && b.id !== 'sol') b.appear = 0;
      });
    }
    snapCam = false;
    dirty = true;
    computeDesired();
    writeTelemetry(true);
  }

  function setReducedMotion(v) {
    const next = !!v;
    if (next === reduced) return;
    reduced = next;
    if (reduced) {
      Object.values(bodies).forEach((b) => {
        if (b && b.art) b.appear = 1;
      });
      sparkStart = -1;
      snapCam = true;
    }
    dirty = true;
    computeDesired();
    writeTelemetry(true);
  }

  function getState() {
    return {
      chapter, focusId, sparked: isSparked, reduced, hoverId, kbId, frames, sparkCount, ready,
      pos: camPos.toArray(),
      target: camTarget.toArray(),
    };
  }

  /* Screen position of a body — used by the verification harness and the keyboard reticle. */
  function project(id) {
    const b = bodies[id];
    if (!b) return null;
    const p = new THREE.Vector3();
    b.pivot.getWorldPosition(p);
    p.project(camera);
    const r = canvas.getBoundingClientRect();
    return {
      x: r.left + (p.x * 0.5 + 0.5) * r.width,
      y: r.top + (-p.y * 0.5 + 0.5) * r.height,
      inView: p.z < 1 && Math.abs(p.x) <= 0.96 && Math.abs(p.y) <= 0.96,
    };
  }

  // ------------------------------------------------------------------ events
  const onPointerMove = (e) => {
    pointer.clientX = e.clientX;
    pointer.clientY = e.clientY;
    pointer.inside = true;
    const r = canvas.getBoundingClientRect();
    pointer.nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    if (kbId) kbId = null;
    pointer.pick = true;
    if (!reduced) dirty = true;
  };
  const onPointerLeave = () => {
    pointer.inside = false;
    pointer.pick = false;
    setHover(null, 0, 0);
    if (!reduced) dirty = true;
  };
  const onPointerDown = (e) => {
    pointer.downX = e.clientX;
    pointer.downY = e.clientY;
    pointer.downT = performance.now();
    pointer.moved = 0;
  };
  const onPointerUp = (e) => {
    const dist = Math.hypot(e.clientX - pointer.downX, e.clientY - pointer.downY);
    const dt = performance.now() - pointer.downT;
    if (dist < 9 && dt < 650) {
      const id = pickAt(e.clientX, e.clientY);
      if (id) triggerSelect(id);
    }
    pointer.pick = true;
  };
  const onKeyDown = (e) => {
    if (!isSparked && !reduced) return;
    if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault();
      const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
      const cur = kbId || hoverId || focusId || ORDER[0];
      const idx = ORDER.indexOf(cur);
      kbId = ORDER[(idx + dir + ORDER.length) % ORDER.length];
      hoverId = null;
      canvas.style.cursor = 'pointer';
      dirty = true;
      writeTelemetry(true);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (kbId || focusId) triggerSelect(kbId || focusId);
      else {
        kbId = ORDER[1];
        writeTelemetry(true);
      }
    }
  };
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('keydown', onKeyDown);

  // ------------------------------------------------------------------ resize
  function resize() {
    const parent = canvas.parentElement;
    const w = Math.max(1, parent ? parent.clientWidth : window.innerWidth);
    const h = Math.max(1, parent ? parent.clientHeight : window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    dirty = true;
  }
  let ro = null;
  if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
    ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement);
  }
  window.addEventListener('resize', resize);
  resize();
  computeDesired();
  camPos.copy(desiredPos);
  camTarget.copy(desiredTarget);
  camera.position.copy(camPos);
  camera.lookAt(camTarget);

  // ------------------------------------------------------------------ loop
  function renderFrame(dt) {
    // spark pop-in
    if (sparkStart >= 0) {
      const el = clockT - sparkStart;
      let done = true;
      ORDER.forEach((id, i) => {
        if (id === 'sol') return;
        const b = bodies[id];
        const a = clamp((el - i * 0.075) / 0.5, 0, 1);
        b.appear = Math.max(0.001, easeOutBack(a));
        if (a < 1) done = false;
      });
      bodies.sol.appear = Math.max(0.001, easeOutCubic(clamp(el / 0.35, 0, 1)));
      if (done && el > 0.95) {
        sparkStart = -1;
        ORDER.forEach((id) => {
          bodies[id].appear = 1;
        });
      }
    }

    // orbital motion + self spin
    const targetSpeed = focusId ? 0.05 : chapter >= 1 && chapter <= 3 ? 0.16 : 1;
    speedFactor = reduced ? 0 : lerp(speedFactor, targetSpeed, 1 - Math.exp(-dt * 2.0));
    ORDER.forEach((id) => {
      const b = bodies[id];
      if (!b) return;
      if (b.art.orbitR > 0 && speedFactor > 0.0001) {
        b.angle += b.art.speed * speedFactor * dt * 0.9;
      }
      b.pivot.position.set(Math.cos(b.angle) * b.art.orbitR, 0, Math.sin(b.angle) * b.art.orbitR);
      const ap = reduced || isSparked ? Math.max(0.001, b.appear) : b.appear;
      b.pivot.scale.setScalar(ap);
      if (!reduced) b.mesh.rotation.y += b.spin * dt * (0.4 + speedFactor * 0.6);
    });

    // belt + comet drift
    if (bodies.__belt && !reduced) bodies.__belt.rotation.y += dt * 0.012;
    if (!reduced) {
      comet.angle += dt * 0.013 * (0.4 + speedFactor * 0.6);
      const cp = cometPos(comet.angle);
      comet.group.position.copy(cp);
      comet.trailPts.unshift(cp);
      if (comet.trailPts.length > 24) comet.trailPts.length = 24;
      const arr = comet.trail.geometry.attributes.position.array;
      for (let i = 0; i < 24; i += 1) {
        const p = comet.trailPts[i] || cp;
        arr[i * 3] = p.x;
        arr[i * 3 + 1] = p.y;
        arr[i * 3 + 2] = p.z;
      }
      comet.trail.geometry.attributes.position.needsUpdate = true;
    } else if (!comet.trailPts.length) {
      for (let i = 0; i < 24; i += 1) comet.trailPts.push(cometPos(comet.angle - i * 0.035 - 0.02));
    }
    if (reduced) {
      const arr = comet.trail.geometry.attributes.position.array;
      for (let i = 0; i < 24; i += 1) {
        const p = comet.trailPts[i] || cometPos(comet.angle);
        arr[i * 3] = p.x;
        arr[i * 3 + 1] = p.y;
        arr[i * 3 + 2] = p.z;
      }
      comet.trail.geometry.attributes.position.needsUpdate = true;
    }

    // corona + glow pulse
    if (!reduced) {
      corona.rotation.y += dt * 0.06;
      corona.rotation.x = Math.sin(clockT * 0.25) * 0.08 + 0.2;
      glow.material.opacity = 0.78 + Math.sin(clockT * 1.3) * 0.07;
    }

    // camera
    computeDesired();
    if (reduced || snapCam) {
      camPos.copy(desiredPos);
      camTarget.copy(desiredTarget);
      snapCam = false;
    } else {
      const k = 1 - Math.exp(-dt * 2.35);
      camPos.lerp(desiredPos, k);
      camTarget.lerp(desiredTarget, k);
    }
    camera.position.copy(camPos);
    camera.lookAt(camTarget);

    // reticle
    const hot = hoverId || kbId || null;
    const showOn = hot || focusId;
    if (showOn && bodies[showOn]) {
      const b = bodies[showOn];
      worldPos(showOn, tmpV2);
      reticle.position.copy(tmpV2);
      reticle.quaternion.copy(camera.quaternion);
      const s = b.art.radius * (hot ? 2.35 : 2.05) + 0.35;
      reticle.scale.setScalar(s);
      reticle.visible = true;
      reticle.children[0].material.color.set(hot ? 0xf2e9d8 : 0xe6b450);
    } else {
      reticle.visible = false;
    }

    renderer.render(scene, camera);
    frames += 1;
    if (frames < 4 || frames % 20 === 0) samplePixels();
    if (!ready) {
      ready = true;
      writeTelemetry(true);
      onReady?.();
    } else {
      writeTelemetry(false);
    }
  }

  function loop(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(loop);
    const dtRaw = (now - lastT) / 1000;
    lastT = now;
    const dt = clamp(dtRaw, 0, 0.12);
    if (document.hidden) return;
    if (!reduced) clockT += dt;

    // deferred hover pick (cheap, once per frame)
    if (pointer.pick && pointer.inside) {
      pointer.pick = false;
      const id = pickAt(pointer.clientX, pointer.clientY);
      if (id !== hoverId) setHover(id, pointer.clientX, pointer.clientY);
      else if (id) setHover(id, pointer.clientX, pointer.clientY);
    }

    if (reduced) {
      // one static frame per state change (chapter, focus, spark, hover, resize)
      if (!dirty) return;
      dirty = false;
      renderFrame(0);
      return;
    }
    renderFrame(dt);
  }

  // reduced motion: render the first frame synchronously so the stage is never blank
  if (reduced) {
    renderFrame(0);
    dirty = false;
  }
  rafId = requestAnimationFrame(loop);

  const stage = {
    setChapter, focusPlanet, releasePlanet, resetOrbit, spark, setReducedMotion, resize, getState, project, renderer, scene, camera,
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('keydown', onKeyDown);
      disposables.forEach((d) => {
        try { d.dispose?.(); } catch { /* noop */ }
      });
      try { reticle.children.forEach((c) => c.geometry?.dispose()); } catch { /* noop */ }
      try { renderer.dispose(); } catch { /* noop */ }
    },
  };

  writeTelemetry(true);
  return stage;
}

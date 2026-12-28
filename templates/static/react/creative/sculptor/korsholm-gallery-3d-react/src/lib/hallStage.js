// Korsholm Sculpture Hall — procedural 3D museum room (Three.js 0.170).
//
// One sunlit limestone hall built entirely from code: lime-washed walls with a
// plaster canvas texture, a poured concrete floor, a single long skylight slot
// crossed by eight concrete fins that break the sun into bands, and four
// travertine plinths carrying four procedural sculptures:
//
//   Tide Fold          twisted, tapering oak monolith     (custom loft)
//   Ring for a Quiet Room  pierced / dimpled bronze arch  (deformed torus)
//   Seven Stones       stacked travertine pebbles        (lathe profiles)
//   Undertow           alabaster wave ribbon             (custom loft)
//
// Pointer drift moves the camera gently. Raycasting the plinths switches a
// soft highlight on (emissive lift, plinth ring, 18 mm plinth-free rise) and
// the HTML spatial placard is positioned each frame from the sculpture's
// projected top anchor. Reduced motion renders one static frame; hover still
// works (a pointer move re-renders that frame). If WebGL is unavailable the
// caller falls back to the DOM hall.

import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const PALETTE = {
  limestone: 0xeae6df,
  wallBack: 0xe8e4dc,
  ceiling: 0xdfdad1,
  concreteFloor: 0xb9b3a8,
  plinth: 0xcfc7ba,
  plaster: 0xe9e4db,
  wood: 0xcfbfa4,
  alabaster: 0xe2d7c4,
  bronze: 0x5f7b6e,
  bronzeDark: 0x3c5047,
  verdigris: 0x2e5e53,
  gap: 0x6e6961,
  benchWood: 0x8b6f53
};

const SCULPTURE_HEIGHT = { monolith: 2.06, ring: 1.26, totem: 1.8, wave: 1.92 };

// Deterministic RNG so the plaster and concrete read the same every load.
function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Canvas textures (near-white multiplier maps so material.color stays the
// single source of truth for every surface tone).
// ---------------------------------------------------------------------------
function canvasTexture(size, paint, { repeatX = 1, repeatY = 1, aniso = 8 } = {}) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  paint(g, size);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  return tex;
}

function paintPlaster(g, s) {
  const rnd = mulberry(11);
  g.fillStyle = '#f7f5f1';
  g.fillRect(0, 0, s, s);
  // broad trowel clouds
  for (let i = 0; i < 170; i += 1) {
    const x = rnd() * s;
    const y = rnd() * s;
    const r = 26 + rnd() * 92;
    const tone = 238 + Math.floor(rnd() * 17);
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${tone},${tone - 2},${tone - 6},0.10)`);
    grad.addColorStop(1, `rgba(${tone},${tone - 2},${tone - 6},0)`);
    g.fillStyle = grad;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }
  // faint vertical trowel drags
  g.strokeStyle = 'rgba(214,210,202,0.055)';
  g.lineWidth = 1;
  for (let i = 0; i < 90; i += 1) {
    const x = rnd() * s;
    const y = rnd() * s;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rnd() - 0.5) * 10, y + 26 + rnd() * 78);
    g.stroke();
  }
  // fine grain
  const img = g.getImageData(0, 0, s, s);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 7;
    img.data[i] = clamp(img.data[i] + n, 0, 255);
    img.data[i + 1] = clamp(img.data[i + 1] + n, 0, 255);
    img.data[i + 2] = clamp(img.data[i + 2] + n, 0, 255);
  }
  g.putImageData(img, 0, 0);
}

function paintConcrete(g, s) {
  const rnd = mulberry(37);
  g.fillStyle = '#f4f2ee';
  g.fillRect(0, 0, s, s);
  for (let i = 0; i < 120; i += 1) {
    const x = rnd() * s;
    const y = rnd() * s;
    const r = 30 + rnd() * 110;
    const tone = 226 + Math.floor(rnd() * 24);
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `rgba(${tone},${tone - 1},${tone - 4},0.12)`);
    grad.addColorStop(1, `rgba(${tone},${tone - 1},${tone - 4},0)`);
    g.fillStyle = grad;
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
  }
  // aggregate flecks
  for (let i = 0; i < 2600; i += 1) {
    const x = rnd() * s;
    const y = rnd() * s;
    const dark = rnd() > 0.45;
    g.fillStyle = dark ? 'rgba(150,144,134,0.16)' : 'rgba(255,255,255,0.22)';
    g.fillRect(x, y, 1 + rnd() * 1.6, 1 + rnd() * 1.6);
  }
  // two control joints
  g.strokeStyle = 'rgba(150,144,134,0.30)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(0, s * 0.5);
  g.lineTo(s, s * 0.5);
  g.moveTo(s * 0.5, 0);
  g.lineTo(s * 0.5, s);
  g.stroke();
}

function paintTravertine(g, s) {
  const rnd = mulberry(53);
  g.fillStyle = '#f6f2ea';
  g.fillRect(0, 0, s, s);
  // horizontal sediment bands
  for (let i = 0; i < 70; i += 1) {
    const y = rnd() * s;
    const h = 1 + rnd() * 5;
    const tone = 224 + Math.floor(rnd() * 28);
    g.fillStyle = `rgba(${tone},${tone - 6},${tone - 16},${0.16 + rnd() * 0.2})`;
    g.fillRect(0, y, s, h);
  }
  // pores and pits
  for (let i = 0; i < 520; i += 1) {
    const x = rnd() * s;
    const y = rnd() * s;
    const w = 1 + rnd() * 7;
    g.fillStyle = `rgba(150,138,118,${0.10 + rnd() * 0.20})`;
    g.beginPath();
    g.ellipse(x, y, w, 0.8 + rnd() * 1.6, 0, 0, TAU);
    g.fill();
  }
  const img = g.getImageData(0, 0, s, s);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 6;
    img.data[i] = clamp(img.data[i] + n, 0, 255);
    img.data[i + 1] = clamp(img.data[i + 1] + n, 0, 255);
    img.data[i + 2] = clamp(img.data[i + 2] + n, 0, 255);
  }
  g.putImageData(img, 0, 0);
}

function paintWood(g, s) {
  const rnd = mulberry(71);
  g.fillStyle = '#f7f3ec';
  g.fillRect(0, 0, s, s);
  for (let i = 0; i < 150; i += 1) {
    const x = rnd() * s;
    g.strokeStyle = `rgba(${190 + Math.floor(rnd() * 40)},${176 + Math.floor(rnd() * 36)},${150 + Math.floor(rnd() * 34)},${0.07 + rnd() * 0.10})`;
    g.lineWidth = 0.6 + rnd() * 1.8;
    g.beginPath();
    g.moveTo(x, 0);
    g.bezierCurveTo(x + (rnd() - 0.5) * 12, s * 0.33, x + (rnd() - 0.5) * 12, s * 0.66, x, s);
    g.stroke();
  }
}

function paintPlaque(work) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#e9e3d7';
  g.fillRect(0, 0, 512, 256);
  g.strokeStyle = 'rgba(70,66,60,0.28)';
  g.lineWidth = 3;
  g.strokeRect(5, 5, 502, 246);
  g.fillStyle = '#232427';
  g.font = '500 46px Georgia, "Times New Roman", serif';
  g.textBaseline = 'alphabetic';
  const title = work.title.length > 24 ? `${work.title.slice(0, 23)}…` : work.title;
  g.fillText(title, 34, 104);
  g.fillStyle = 'rgba(35,36,39,0.78)';
  g.font = '500 30px "Courier New", monospace';
  g.fillText(`${work.artist}, ${work.year}`, 34, 160);
  g.fillStyle = 'rgba(46,94,83,0.95)';
  g.font = '500 26px "Courier New", monospace';
  g.fillText(work.accession, 34, 214);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function paintEquirect() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#f4ebdb');
  grad.addColorStop(0.4, '#c4bdb0');
  grad.addColorStop(0.56, '#8a8479');
  grad.addColorStop(1, '#55514b');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------------------------------------------------------------------------
// Sculpture geometry
// ---------------------------------------------------------------------------

// Tide Fold — a twisted, tapering superellipse column. 110 lofted layers gently
// rotate a rounded-square section (145° in total) around a slightly bowing axis.
function buildMonolith(material) {
  const H = SCULPTURE_HEIGHT.monolith;
  const LAYERS = 112;
  const RADIAL = 64;
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= LAYERS; i += 1) {
    const t = i / LAYERS;
    const y = t * H;
    const twist = -0.5 + t * 3.6;
    const endClose = Math.sqrt(clamp(1 - Math.pow(Math.abs(2 * t - 1), 26), 0, 1));
    let halfW = 0.5 * (0.68 + 0.34 * Math.sin(Math.PI * Math.pow(t, 0.9) * 0.94 + 0.32));
    halfW *= 1 - 0.36 * smoothstep(0.56, 1, t);
    halfW *= Math.max(0.02, endClose);
    const halfD = halfW * 0.62;
    const cx = 0.075 * Math.sin(t * Math.PI * 1.1) + 0.03;
    const cz = 0.05 * Math.sin(t * Math.PI * 1.6 + 0.5);
    const ct = Math.cos(twist);
    const st = Math.sin(twist);
    for (let j = 0; j < RADIAL; j += 1) {
      const a = (j / RADIAL) * TAU;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const ripple = 1 + 0.028 * Math.sin(t * 24 + a * 3);
      const lx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.42) * halfW * ripple;
      const lz = Math.sign(sa) * Math.pow(Math.abs(sa), 0.42) * halfD * ripple;
      pos.push(cx + lx * ct - lz * st, y, cz + lx * st + lz * ct);
      uv.push(j / RADIAL * 2, t * 3.4);
    }
  }
  for (let i = 0; i < LAYERS; i += 1) {
    for (let j = 0; j < RADIAL; j += 1) {
      const a = i * RADIAL + j;
      const b = i * RADIAL + ((j + 1) % RADIAL);
      const c = (i + 1) * RADIAL + j;
      const d = (i + 1) * RADIAL + ((j + 1) % RADIAL);
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  return mesh;
}

// Ring for a Quiet Room — a 238° standing arch lofted from a torus whose tube
// breathes in thickness, dimpled on both faces with a run of carved hollows.
function buildRing(material) {
  const R = 0.63;
  const TUBE = 0.155;
  const ARC = 4.15;
  const TSEG = 280;
  const RSEG = 64;
  const rotZ = Math.PI / 2 - ARC / 2;

  const holes = [];
  const N = 15;
  for (let k = 0; k < N; k += 1) {
    const u = k / (N - 1);
    holes.push({ phi: 0.34 + u * (ARC - 0.68), theta: 0, r: 0.098 + 0.022 * Math.sin(k * 1.7) });
    if (k % 2 === 0) holes.push({ phi: 0.55 + u * (ARC - 1.1), theta: Math.PI, r: 0.082 });
    if (k % 3 === 1) holes.push({ phi: 0.5 + u * (ARC - 1.0), theta: Math.PI * 0.5, r: 0.07 });
    if (k % 3 === 2) holes.push({ phi: 0.5 + u * (ARC - 1.0), theta: -Math.PI * 0.5, r: 0.07 });
  }

  function tubeAt(phiLocal, theta) {
    const rt = TUBE * (1 + 0.20 * Math.sin(phiLocal * 2.8 + 0.9) + 0.075 * Math.sin(phiLocal * 6.3 + 0.3));
    let depth = 0;
    for (let h = 0; h < holes.length; h += 1) {
      const hole = holes[h];
      const dPhi = (phiLocal - hole.phi) * R;
      let dTheta = theta - hole.theta;
      dTheta = Math.atan2(Math.sin(dTheta), Math.cos(dTheta));
      const dThetaArc = dTheta * rt;
      const d = Math.sqrt(dPhi * dPhi + dThetaArc * dThetaArc);
      if (d < hole.r) {
        const q = 1 - d / hole.r;
        depth = Math.max(depth, 0.062 * q * q);
      }
    }
    return { rt, depth };
  }

  const pos = [];
  const col = [];
  const idx = [];
  const rnd = mulberry(7);
  for (let i = 0; i <= TSEG; i += 1) {
    const u = i / TSEG;
    const phiLocal = u * ARC;
    const phi = rotZ + phiLocal;
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    for (let j = 0; j < RSEG; j += 1) {
      const theta = (j / RSEG) * TAU;
      const { rt, depth } = tubeAt(phiLocal, theta);
      const rr = rt - depth;
      const ct = Math.cos(theta);
      const st = Math.sin(theta);
      pos.push(cp * (R + ct * rr), sp * (R + ct * rr), st * rr * 0.94);
      // vertex colour: mottled patina, darker inside the hollows, cooler on top
      const mott = 0.86 + 0.14 * Math.sin(phiLocal * 3.1 + theta * 2.0) + (rnd() - 0.5) * 0.06;
      const dim = 1 - 0.58 * clamp(depth / 0.062, 0, 1);
      const m = clamp(mott * dim, 0.3, 1.05);
      col.push(m * 0.96, m, m * 0.9);
    }
  }
  for (let i = 0; i < TSEG; i += 1) {
    for (let j = 0; j < RSEG; j += 1) {
      const a = i * RSEG + j;
      const b = i * RSEG + ((j + 1) % RSEG);
      const c = (i + 1) * RSEG + j;
      const d = (i + 1) * RSEG + ((j + 1) % RSEG);
      idx.push(a, c, b, b, c, d);
    }
  }
  // end caps (fans) so the arch ends read as solid cast metal
  const addCap = (ringStart, phiLocal, flip) => {
    const phi = rotZ + phiLocal;
    const center = pos.length / 3;
    pos.push(Math.cos(phi) * R, Math.sin(phi) * R, 0);
    col.push(0.52, 0.56, 0.52);
    for (let j = 0; j < RSEG; j += 1) {
      const a = ringStart + j;
      const b = ringStart + ((j + 1) % RSEG);
      if (flip) idx.push(center, a, b);
      else idx.push(center, b, a);
    }
  };
  addCap(0, 0, true);
  addCap(TSEG * RSEG, ARC, false);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  // ends sit at y = -sin(ARC/2 - π/2) * R below the centre; lift so the feet rest on y = 0
  mesh.position.y = Math.abs(Math.sin((ARC - Math.PI) / 2) * R) + TUBE * 0.9;
  return mesh;
}

// Seven Stones for the Harbour — seven lathe-turned pebbles stacked by weight,
// each one smaller and offset a little further from the one below.
function buildTotem(material) {
  const group = new THREE.Group();
  const radii = [0.385, 0.345, 0.315, 0.272, 0.228, 0.172, 0.115];
  const thick = [0.42, 0.37, 0.34, 0.30, 0.265, 0.215, 0.155];
  const ox = [0, 0.022, -0.015, 0.03, 0.042, 0.022, 0.055];
  const oz = [0, 0.012, 0.02, -0.015, 0.01, -0.02, 0.005];
  let y = 0;
  let px = 0;
  let pz = 0;
  for (let i = 0; i < radii.length; i += 1) {
    const pts = [];
    const STEPS = 30;
    for (let k = 0; k <= STEPS; k += 1) {
      const a = (k / STEPS) * Math.PI;
      const r = radii[i] * Math.pow(Math.max(0, Math.sin(a)), 0.82);
      pts.push(new THREE.Vector2(Math.max(0.001, r), -(thick[i] / 2) * Math.cos(a)));
    }
    const geo = new THREE.LatheGeometry(pts, 52);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, material);
    px += ox[i];
    pz += oz[i];
    mesh.position.set(px, y + thick[i] / 2, pz);
    mesh.rotation.y = i * 0.93 + 0.2;
    mesh.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.02 * i;
    group.add(mesh);
    y += thick[i] * 0.92;
  }
  group.userData.height = y + thick[thick.length - 1] * 0.14;
  return group;
}

// Undertow — an alabaster wave ribbon lofted from a superellipse section that
// swings in an S, pinches at the waist and closes smoothly at both ends.
function buildWave(material) {
  const H = SCULPTURE_HEIGHT.wave;
  const TSEG = 136;
  const SSEG = 36;
  const pos = [];
  const uv = [];
  const idx = [];
  for (let i = 0; i <= TSEG; i += 1) {
    const t = i / TSEG;
    const y = t * H;
    const endClose = Math.sqrt(clamp(1 - Math.pow(Math.abs(2 * t - 1), 26), 0, 1));
    const cx = 0.25 * Math.sin(t * Math.PI * 1.55 + 0.05) + 0.10 * t;
    const cz = 0.20 * Math.sin(t * Math.PI * 2.1 + 0.4);
    const halfW = (0.30 + 0.14 * Math.cos(t * Math.PI * 2.35 + 0.25)) * endClose;
    const halfD = (0.056 + 0.026 * Math.sin(t * Math.PI)) * (0.55 + 0.45 * endClose);
    const twist = 0.78 * Math.sin(t * Math.PI * 1.3 - 0.3);
    const ct = Math.cos(twist);
    const st = Math.sin(twist);
    for (let j = 0; j < SSEG; j += 1) {
      const s = (j / SSEG) * TAU;
      const cs = Math.cos(s);
      const ss = Math.sin(s);
      const ripple = 1 + 0.05 * Math.sin(t * 17 + s * 2);
      const lx = Math.sign(cs) * Math.pow(Math.abs(cs), 0.74) * halfW * ripple;
      const lz = Math.sign(ss) * Math.pow(Math.abs(ss), 0.9) * halfD * ripple;
      pos.push(cx + lx * ct - lz * st, y, cz + lx * st + lz * ct);
      uv.push(j / SSEG * 2, t * 3);
    }
  }
  for (let i = 0; i < TSEG; i += 1) {
    for (let j = 0; j < SSEG; j += 1) {
      const a = i * SSEG + j;
      const b = i * SSEG + ((j + 1) % SSEG);
      const c = (i + 1) * SSEG + j;
      const d = (i + 1) * SSEG + ((j + 1) % SSEG);
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, material);
}

// ---------------------------------------------------------------------------
// Stage
// ---------------------------------------------------------------------------
export function createHallStage(canvas, section, options) {
  const { works, reduced, onHoverChange, onSelect, onReady, placardEl } = options;

  // ---------- renderer ----------
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance'
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(PALETTE.limestone, 1);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const host = canvas.parentElement || section;
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  // ---------- scene ----------
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 16 / 10, 0.1, 70);

  // environment (soft equirect gradient for reflections on bronze and alabaster)
  const equirect = paintEquirect();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromEquirectangular(equirect);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.22;
  equirect.dispose();
  pmrem.dispose();

  // ---------- textures ----------
  const plasterBack = canvasTexture(512, paintPlaster, { repeatX: 3, repeatY: 1.4, aniso: maxAniso });
  const plasterSide = canvasTexture(512, paintPlaster, { repeatX: 5, repeatY: 1.4, aniso: maxAniso });
  const concreteFloor = canvasTexture(512, paintConcrete, { repeatX: 4, repeatY: 8, aniso: maxAniso });
  const travertine = canvasTexture(256, paintTravertine, { repeatX: 1, repeatY: 1, aniso: maxAniso });
  const woodTex = canvasTexture(256, paintWood, { repeatX: 1, repeatY: 2, aniso: maxAniso });
  const travertineTall = travertine.clone();
  travertineTall.needsUpdate = true;
  travertineTall.repeat.set(1, 2.4);

  // ---------- materials ----------
  const matWallBack = new THREE.MeshStandardMaterial({ color: PALETTE.limestone, map: plasterBack, roughness: 0.95, metalness: 0 });
  const matWallSide = new THREE.MeshStandardMaterial({ color: 0xe4e0d8, map: plasterSide, roughness: 0.95, metalness: 0 });
  const matCeiling = new THREE.MeshStandardMaterial({ color: PALETTE.ceiling, roughness: 0.97, metalness: 0 });
  const matFloor = new THREE.MeshStandardMaterial({ color: PALETTE.concreteFloor, map: concreteFloor, roughness: 0.5, metalness: 0.02, envMapIntensity: 0.55 });
  const matFin = new THREE.MeshStandardMaterial({ color: 0xd2cdc4, roughness: 0.92, metalness: 0 });
  const matPlinth = new THREE.MeshStandardMaterial({ color: PALETTE.plinth, map: travertine, roughness: 0.86, metalness: 0, envMapIntensity: 0.35 });
  const matTotem = new THREE.MeshStandardMaterial({ color: 0xd2c5b0, map: travertineTall, roughness: 0.88, metalness: 0 });
  const matGap = new THREE.MeshStandardMaterial({ color: PALETTE.gap, roughness: 1, metalness: 0 });
  const matWood = new THREE.MeshStandardMaterial({ color: PALETTE.wood, map: woodTex, roughness: 0.78, metalness: 0, envMapIntensity: 0.4 });
  const matAlabaster = new THREE.MeshPhysicalMaterial({
    color: PALETTE.alabaster,
    roughness: 0.36,
    metalness: 0,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
    sheen: 0.4,
    sheenColor: new THREE.Color(0xfff0dc),
    envMapIntensity: 0.8
  });
  const matBronze = new THREE.MeshStandardMaterial({
    color: PALETTE.bronze,
    vertexColors: true,
    roughness: 0.4,
    metalness: 0.78,
    envMapIntensity: 1.0,
    side: THREE.DoubleSide
  });
  const matFrame = new THREE.MeshStandardMaterial({ color: 0xd8d2c7, roughness: 0.9, metalness: 0 });
  const matBench = new THREE.MeshStandardMaterial({ color: PALETTE.benchWood, roughness: 0.68, metalness: 0 });

  // ---------- room shell ----------
  const ROOM = { halfW: 5.7, back: -7.2, ceil: 5.2, front: 15 };
  const depth = ROOM.front - ROOM.back;
  const midZ = (ROOM.front + ROOM.back) / 2;

  const addBox = (w, h, d, mat, x, y, z, { cast = false, receive = true } = {}) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    scene.add(mesh);
    return mesh;
  };

  // floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.halfW * 2, depth), matFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, midZ);
  floor.receiveShadow = true;
  scene.add(floor);

  // back wall
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.halfW * 2, ROOM.ceil + 0.1), matWallBack);
  backWall.position.set(0, (ROOM.ceil + 0.1) / 2, ROOM.back);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // side walls
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(depth, ROOM.ceil + 0.1), matWallSide);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-ROOM.halfW, (ROOM.ceil + 0.1) / 2, midZ);
  leftWall.receiveShadow = true;
  scene.add(leftWall);
  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(depth, ROOM.ceil + 0.1), matWallSide);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(ROOM.halfW, (ROOM.ceil + 0.1) / 2, midZ);
  rightWall.receiveShadow = true;
  scene.add(rightWall);

  // ceiling: four slabs around the skylight slot (x -2.3..2.1, z -5.4..-0.9)
  const SLOT = { x0: -2.3, x1: 2.1, z0: -5.4, z1: -0.9 };
  const slotCx = (SLOT.x0 + SLOT.x1) / 2;
  const slotCz = (SLOT.z0 + SLOT.z1) / 2;
  const C_T = 0.18;
  const cy = ROOM.ceil + C_T / 2;
  addBox(SLOT.x0 + ROOM.halfW, C_T, SLOT.z1 - SLOT.z0, matCeiling, (-ROOM.halfW + SLOT.x0) / 2, cy, slotCz);
  addBox(ROOM.halfW - SLOT.x1, C_T, SLOT.z1 - SLOT.z0, matCeiling, (ROOM.halfW + SLOT.x1) / 2, cy, slotCz);
  addBox(SLOT.x1 - SLOT.x0, C_T, SLOT.z0 - ROOM.back, matCeiling, slotCx, cy, (ROOM.back + SLOT.z0) / 2);
  addBox(SLOT.x1 - SLOT.x0, C_T, 6.6 - SLOT.z1, matCeiling, slotCx, cy, (SLOT.z1 + 6.6) / 2);

  // light well above the slot
  const matWell = new THREE.MeshBasicMaterial({ color: 0xe9e1d2, toneMapped: false });
  const wl = new THREE.Mesh(new THREE.PlaneGeometry(SLOT.z1 - SLOT.z0, 0.9), matWell);
  wl.rotation.y = Math.PI / 2;
  wl.position.set(SLOT.x0, ROOM.ceil + 0.45, slotCz);
  scene.add(wl);
  const wr = wl.clone();
  wr.rotation.y = -Math.PI / 2;
  wr.position.x = SLOT.x1;
  scene.add(wr);
  const wb = new THREE.Mesh(new THREE.PlaneGeometry(SLOT.x1 - SLOT.x0, 0.9), matWell);
  wb.position.set(slotCx, ROOM.ceil + 0.45, SLOT.z0);
  scene.add(wb);
  const wf = wb.clone();
  wf.rotation.y = Math.PI;
  wf.position.z = SLOT.z1;
  scene.add(wf);
  // the bright sky plane at the top of the well
  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(SLOT.x1 - SLOT.x0, SLOT.z1 - SLOT.z0),
    new THREE.MeshBasicMaterial({ color: 0xf8efdf, toneMapped: false })
  );
  sky.rotation.x = Math.PI / 2;
  sky.position.set(slotCx, ROOM.ceil + 0.9, slotCz);
  scene.add(sky);

  // eight concrete fins crossing the slot
  for (let i = 0; i < 8; i += 1) {
    const z = -5.15 + i * 0.6;
    addBox(5.0, 0.36, 0.13, matFin, slotCx, ROOM.ceil - 0.18, z, { cast: true, receive: true });
  }

  // shadow-line skirting along the back wall
  addBox(ROOM.halfW * 2, 0.055, 0.03, matGap, 0, 0.0275, ROOM.back + 0.016, { receive: false });

  // doorway to Hall II on the back wall (bright opening + stone frame)
  const doorX = -3.55;
  const doorW = 1.9;
  const doorH = 2.9;
  const doorway = new THREE.Mesh(
    new THREE.PlaneGeometry(doorW, doorH),
    new THREE.MeshBasicMaterial({ color: 0xe8decc, toneMapped: false })
  );
  doorway.position.set(doorX, doorH / 2, ROOM.back + 0.012);
  scene.add(doorway);
  addBox(doorW + 0.24, 0.14, 0.2, matFrame, doorX, doorH + 0.07, ROOM.back + 0.1, { cast: true });
  addBox(0.12, doorH, 0.2, matFrame, doorX - doorW / 2 - 0.06, doorH / 2, ROOM.back + 0.1, { cast: true });
  addBox(0.12, doorH, 0.2, matFrame, doorX + doorW / 2 + 0.06, doorH / 2, ROOM.back + 0.1, { cast: true });

  // bench along the back wall, right of centre
  addBox(2.4, 0.07, 0.44, matBench, 2.55, 0.44, -6.62, { cast: true });
  addBox(0.07, 0.41, 0.4, matBench, 1.55, 0.205, -6.62, { cast: true });
  addBox(0.07, 0.41, 0.4, matBench, 3.55, 0.205, -6.62, { cast: true });

  // ---------- lights ----------
  const hemi = new THREE.HemisphereLight(0xfff6e9, 0x8a8274, 0.3);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xffecd0, 4.1);
  sun.position.set(-2.4, 12.5, -3.2);
  sun.target.position.set(0.4, 0.8, -3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -7.5;
  sun.shadow.camera.right = 7.5;
  sun.shadow.camera.top = 8;
  sun.shadow.camera.bottom = -8;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 32;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.028;
  sun.shadow.radius = 3.5;
  scene.add(sun);
  scene.add(sun.target);

  // soft bounce from the street side so the back wall reads bright
  const fill = new THREE.DirectionalLight(0xf3f2ee, 0.2);
  fill.position.set(-3, 4.5, 10);
  fill.target.position.set(0, 2.2, -7.2);
  scene.add(fill);
  scene.add(fill.target);

  // skylight bounce right under the slot
  const bounce = new THREE.PointLight(0xfff2dd, 3.6, 15, 2);
  bounce.position.set(0.5, 4.55, -3.05);
  scene.add(bounce);

  scene.add(new THREE.AmbientLight(0xfff4e8, 0.03));

  // subtle light shafts dropping from the fins
  const shaftMat = new THREE.MeshBasicMaterial({
    color: 0xfff3df,
    transparent: true,
    opacity: 0.03,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    toneMapped: false
  });
  [-4.85, -4.25, -3.65, -3.05, -2.45, -1.85, -1.3].forEach((z, i) => {
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(3.0 - (i % 2) * 0.5, 4.8), shaftMat);
    shaft.position.set(0.5, 2.9, z);
    shaft.rotation.z = -0.23;
    scene.add(shaft);
  });

  // ---------- pedestals, sculptures, hit volumes ----------
  const pedestalRoot = new THREE.Group();
  scene.add(pedestalRoot);

  const hitMeshes = [];
  const entries = works.map((work, i) => {
    const cfg = work.hero;
    const group = new THREE.Group();
    group.position.set(cfg.x, 0, cfg.z);
    pedestalRoot.add(group);

    const w = cfg.plinthW;
    const h = cfg.plinthH;

    // shadow-gap foot + travertine plinth
    const foot = new THREE.Mesh(new THREE.BoxGeometry(w - 0.14, 0.05, w - 0.14), matGap);
    foot.position.y = 0.025;
    foot.castShadow = true;
    foot.receiveShadow = true;
    group.add(foot);

    const plinth = new THREE.Mesh(new RoundedBoxGeometry(w, h, w, 4, 0.022), matPlinth);
    plinth.position.y = 0.05 + h / 2;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    group.add(plinth);

    const topY = 0.05 + h;

    // sculpture material + geometry
    let sculpture;
    let mat;
    if (work.form === 'monolith') {
      mat = matWood.clone();
      sculpture = buildMonolith(mat);
    } else if (work.form === 'ring') {
      mat = matBronze.clone();
      sculpture = buildRing(mat);
      mat = sculpture.material;
    } else if (work.form === 'totem') {
      mat = matTotem.clone();
      sculpture = buildTotem(mat);
    } else {
      mat = matAlabaster.clone();
      sculpture = buildWave(mat);
    }
    mat.emissive = new THREE.Color(0xffe6bd);
    mat.emissiveIntensity = 0;
    const baseEnv = mat.envMapIntensity ?? 0.5;
    // dark cast bronze lifts much less than the pale stone and wood forms
    const emissiveGain = work.form === 'ring' ? 0.012 : 0.05;

    const sculptHolder = new THREE.Group();
    sculptHolder.position.y = topY;
    sculptHolder.rotation.y = cfg.rot;
    sculptHolder.add(sculpture);
    sculpture.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    group.add(sculptHolder);

    // catalogue label on the front face of the plinth
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34, 0.17),
      new THREE.MeshStandardMaterial({ map: paintPlaque(work), roughness: 0.85, metalness: 0 })
    );
    plaque.position.set(0, topY - 0.21, w / 2 + 0.004);
    group.add(plaque);

    // thin verdigris ring on the floor that appears with the highlight
    const ringR = w * 0.72;
    const ringMat = new THREE.MeshBasicMaterial({ color: PALETTE.verdigris, transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(ringR, ringR + 0.035, 72), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.016;
    group.add(ring);

    // forgiving invisible hit volume (pedestal + sculpture)
    const sculptH = SCULPTURE_HEIGHT[work.form] || 2;
    const hitH = topY + sculptH + 0.35;
    const hitW = Math.max(w + 0.36, 1.3);
    const hitDepth = Math.max(w + 0.36, 1.2);
    const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
    const hit = new THREE.Mesh(new THREE.BoxGeometry(hitW, hitH, hitDepth), hitMat);
    hit.position.y = hitH / 2;
    hit.userData.workIndex = i;
    group.add(hit);
    hitMeshes.push(hit);

    // world-space anchor above the sculpture — the spatial placard hangs here
    const anchor = new THREE.Object3D();
    anchor.position.set(cfg.x, topY + sculptH + 0.16, cfg.z);
    scene.add(anchor);

    return {
      work,
      index: i,
      group,
      holder: sculptHolder,
      mat,
      ring,
      ringMat,
      anchor,
      baseY: topY,
      baseRot: cfg.rot,
      baseEnv,
      emissiveGain,
      hover: 0
    };
  });

  // ---------- layout ----------
  let viewW = 1;
  let viewH = 1;
  let aspect = 16 / 10;
  let narrow = false;
  const camBase = new THREE.Vector3(0.3, 1.62, 8.8);
  const lookBase = new THREE.Vector3(0.15, 1.98, -3.5);

  function applyLayout() {
    viewW = Math.max(1, host.clientWidth || window.innerWidth);
    viewH = Math.max(1, host.clientHeight || window.innerHeight);
    aspect = viewW / viewH;
    narrow = aspect < 0.82;
    const pr = Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 1.75);
    renderer.setPixelRatio(pr);
    renderer.setSize(viewW, viewH, false);

    camera.fov = narrow ? 42 : aspect > 2 ? 36 : 34;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();

    if (narrow) {
      camBase.set(0.1, 1.58, 12.4);
      lookBase.set(0.06, 1.86, -3.5);
    } else {
      camBase.set(0.3, 1.62, 8.8);
      lookBase.set(0.15, 1.98, -3.5);
    }

    // portrait screens: restage the four plinths across the narrow frame so
    // none hides behind another; wide screens keep the authored positions
    const NARROW_X = [-0.98, 0.56, -0.1, 1.36];
    const xs = aspect > 2 ? 0.94 : 1;
    const pivotX = 0.25;
    entries.forEach((entry) => {
      const hx = entry.work.hero.x;
      entry.group.position.x = narrow ? NARROW_X[entry.index] : pivotX + (hx - pivotX) * xs;
      entry.anchor.position.x = entry.group.position.x;
    });
  }

  // ---------- state ----------
  let hoverIdx = -1;
  let pinIdx = -1;
  let keyIdx = -1;
  let activeIdx = -1;
  let pointerTX = 0;
  let pointerTY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let time = 0;
  let frames = 0;
  let inView = true;
  let disposed = false;
  let rafId = 0;
  let readyCalled = false;
  let firstFrameDrawn = false;
  let staticQueued = 0;
  let scrollProgress = 0;

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const tmpV = new THREE.Vector3();

  function hitTest(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return -1;
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    if (!hits.length) return -1;
    return hits[0].object.userData.workIndex;
  }

  function projectPoint(x, y, z) {
    tmpV.set(x, y, z).project(camera);
    return { x: (tmpV.x * 0.5 + 0.5) * viewW, y: (-tmpV.y * 0.5 + 0.5) * viewH };
  }

  function refreshActive() {
    const next = hoverIdx >= 0 ? hoverIdx : pinIdx >= 0 ? pinIdx : keyIdx >= 0 ? keyIdx : -1;
    if (next === activeIdx) return;
    activeIdx = next;
    canvas.dataset.hover = next >= 0 ? works[next].id : '';
    canvas.style.cursor = next >= 0 ? 'pointer' : '';
    if (onHoverChange) onHoverChange(next >= 0 ? works[next].id : null, next);
    if (reduced) scheduleStatic();
  }

  function scheduleStatic() {
    if (staticQueued || disposed) return;
    staticQueued = requestAnimationFrame(() => {
      staticQueued = 0;
      if (!disposed) renderStatic();
    });
  }

  // ---------- pointer ----------
  let downX = 0;
  let downY = 0;
  let downT = 0;
  let downHit = -1;

  function onWindowPointerMove(e) {
    if (e.pointerType === 'touch') return;
    pointerTX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerTY = -((e.clientY / window.innerHeight) * 2 - 1);
  }

  // The placard hangs above the sculpture; the pointer is allowed to travel onto
  // it (or just above the plinth) without dropping the highlight.
  function keepAlive(x, y) {
    if (hoverIdx < 0) return -1;
    if (placardEl) {
      const pr = placardEl.getBoundingClientRect();
      if (pr.width > 0 && x >= pr.left - 8 && x <= pr.right + 8 && y >= pr.top - 8 && y <= pr.bottom + 8) return hoverIdx;
    }
    const entry = entries[hoverIdx];
    const a = projectPoint(entry.anchor.position.x, entry.anchor.position.y - 0.75, entry.anchor.position.z);
    const r = canvas.getBoundingClientRect();
    if (Math.hypot(x - r.left - a.x, y - r.top - a.y) < 96) return hoverIdx;
    return -1;
  }

  function onHostMove(e) {
    if (e.pointerType === 'touch') return;
    let idx = hitTest(e.clientX, e.clientY);
    if (idx < 0) idx = keepAlive(e.clientX, e.clientY);
    if (idx !== hoverIdx) {
      hoverIdx = idx;
      refreshActive();
    }
  }

  function onHostLeave(e) {
    if (e.pointerType === 'touch') return;
    if (hoverIdx !== -1) {
      hoverIdx = -1;
      refreshActive();
    }
  }

  function onCanvasDown(e) {
    downX = e.clientX;
    downY = e.clientY;
    downT = performance.now();
    downHit = hitTest(e.clientX, e.clientY);
  }

  function onCanvasUp(e) {
    const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
    const elapsed = performance.now() - downT;
    if (moved > 12 || elapsed > 800) return;
    const idx = hitTest(e.clientX, e.clientY);
    const hit = idx >= 0 ? idx : downHit;
    const touch = e.pointerType === 'touch' || e.pointerType === 'pen';
    if (hit >= 0) {
      if (touch) {
        if (pinIdx === hit) {
          if (onSelect) onSelect(works[hit].id);
        } else {
          pinIdx = hit;
          refreshActive();
        }
      } else if (onSelect) {
        onSelect(works[hit].id);
      }
    } else if (touch && pinIdx !== -1) {
      pinIdx = -1;
      refreshActive();
    }
  }

  // ---------- frame ----------
  function updateEntries(dt) {
    const k = reduced ? 1 : 1 - Math.exp(-dt * 11);
    entries.forEach((entry) => {
      const target = entry.index === activeIdx ? 1 : 0;
      entry.hover = lerp(entry.hover, target, k);
      if (Math.abs(entry.hover - target) < 0.002) entry.hover = target;
      const h = entry.hover;
      entry.mat.emissiveIntensity = entry.emissiveGain * h;
      entry.mat.envMapIntensity = entry.baseEnv + 0.14 * h;
      entry.ringMat.opacity = 0.9 * h;
      entry.ring.scale.setScalar(1 + 0.035 * h);
      entry.holder.position.y = entry.baseY + 0.018 * h;
      entry.holder.rotation.y = entry.baseRot + 0.045 * h;
    });
  }

  function placePlacard() {
    if (!placardEl) return;
    if (activeIdx < 0) {
      placardEl.style.transform = 'translate3d(-9999px, 0, 0)';
      return;
    }
    const entry = entries[activeIdx];
    const p = projectPoint(entry.anchor.position.x, entry.anchor.position.y, entry.anchor.position.z);
    const pw = placardEl.offsetWidth || 220;
    const ph = placardEl.offsetHeight || 120;
    let left = clamp(p.x - pw / 2, 12, Math.max(12, viewW - pw - 12));
    let top = p.y - ph - 16;
    let below = false;
    if (top < 66) {
      top = clamp(p.y + 22, 66, Math.max(66, viewH - ph - 12));
      below = true;
    }
    placardEl.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
    placardEl.style.setProperty('--stem-x', `${clamp(p.x - left, 18, pw - 18).toFixed(1)}px`);
    placardEl.dataset.below = below ? '1' : '0';
  }

  function drawFrame(dt) {
    if (!reduced) {
      pointerX = lerp(pointerX, pointerTX, 1 - Math.exp(-dt * 4.5));
      pointerY = lerp(pointerY, pointerTY, 1 - Math.exp(-dt * 4.5));
      const idleX = Math.sin(time * 0.21) * 0.10;
      const idleY = Math.sin(time * 0.16 + 1.1) * 0.025;
      camera.position.set(
        camBase.x + pointerX * 0.52 + idleX,
        camBase.y + pointerY * 0.13 + idleY + scrollProgress * 0.22,
        camBase.z - scrollProgress * 0.55
      );
      camera.lookAt(lookBase.x + pointerX * 0.28, lookBase.y - pointerY * 0.1 - scrollProgress * 0.15, lookBase.z);
    } else {
      camera.position.copy(camBase);
      camera.lookAt(lookBase);
    }
    updateEntries(dt);
    renderer.render(scene, camera);
    placePlacard();
    frames += 1;
    canvas.dataset.frames = String(frames);
    firstFrameDrawn = true;
    maybeReady();
  }

  function maybeReady() {
    if (readyCalled || !firstFrameDrawn) return;
    readyCalled = true;
    canvas.dataset.ready = '1';
    canvas.dataset.mode = reduced ? 'static' : 'webgl';
    if (onReady) onReady();
  }

  function renderStatic() {
    if (disposed) return;
    scrollProgress = 0;
    time = 0;
    drawFrame(0);
  }

  function readScroll() {
    const rect = section.getBoundingClientRect();
    scrollProgress = clamp(-rect.top / Math.max(1, rect.height), 0, 1);
  }

  let lastT = performance.now();
  function loop(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(loop);
    const dt = Math.min(0.2, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    if (!inView) return;
    time += dt;
    readScroll();
    drawFrame(dt);
  }

  // ---------- observers & listeners ----------
  const resizeObserver = new ResizeObserver(() => {
    applyLayout();
    if (reduced) scheduleStatic();
  });
  if (host) resizeObserver.observe(host);
  window.addEventListener('resize', applyLayout, { passive: true });
  window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
  host.addEventListener('pointermove', onHostMove, { passive: true });
  host.addEventListener('pointerleave', onHostLeave, { passive: true });
  canvas.addEventListener('pointerdown', onCanvasDown, { passive: true });
  canvas.addEventListener('pointerup', onCanvasUp, { passive: true });

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (list) => {
        inView = list[0] ? list[0].isIntersecting : true;
        canvas.dataset.inview = inView ? '1' : '0';
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(section);
  }

  const onContextLost = (e) => {
    e.preventDefault();
    if (options.onFail) options.onFail('context-lost');
  };
  canvas.addEventListener('webglcontextlost', onContextLost, false);

  // ---------- boot ----------
  applyLayout();
  if (reduced) {
    renderStatic();
  } else {
    rafId = requestAnimationFrame(loop);
  }

  // ---------- public API ----------
  return {
    focusWork(i) {
      keyIdx = i;
      refreshActive();
    },
    clearWorkFocus() {
      keyIdx = -1;
      refreshActive();
    },
    clearPin() {
      pinIdx = -1;
      refreshActive();
    },
    projectWork(i) {
      const entry = entries[i];
      if (!entry) return null;
      const p = projectPoint(entry.anchor.position.x, entry.anchor.position.y - 0.9, entry.anchor.position.z);
      return { x: p.x, y: p.y };
    },
    probe() {
      const gl = renderer.getContext();
      const w = canvas.width;
      const h = canvas.height;
      const sw = Math.max(16, Math.floor(w * 0.6));
      const sh = Math.max(16, Math.floor(h * 0.6));
      const x0 = Math.floor((w - sw) / 2);
      const y0 = Math.floor((h - sh) / 2);
      const buf = new Uint8Array(sw * sh * 4);
      gl.readPixels(x0, y0, sw, sh, gl.RGBA, gl.UNSIGNED_BYTE, buf);
      let r = 0;
      let g = 0;
      let b = 0;
      let green = 0;
      let dark = 0;
      let n = 0;
      let lumSum = 0;
      let lumSq = 0;
      let sig = 0;
      for (let i = 0; i < buf.length; i += 64) {
        const rr = buf[i];
        const gg = buf[i + 1];
        const bb = buf[i + 2];
        r += rr;
        g += gg;
        b += bb;
        n += 1;
        const lum = 0.2126 * rr + 0.7152 * gg + 0.0722 * bb;
        lumSum += lum;
        lumSq += lum * lum;
        if (gg > rr + 8) green += 1;
        if (lum < 60) dark += 1;
        sig = (sig * 31 + rr + gg * 3 + bb * 7) % 1000003;
      }
      const meanLum = lumSum / n;
      return {
        size: [w, h],
        mean: [Math.round(r / n), Math.round(g / n), Math.round(b / n)],
        lum: Math.round(meanLum),
        lumStd: Math.round(Math.sqrt(Math.max(0, lumSq / n - meanLum * meanLum))),
        greenRatio: +(green / n).toFixed(4),
        darkRatio: +(dark / n).toFixed(4),
        sig
      };
    },
    getState() {
      return {
        ready: readyCalled,
        mode: reduced ? 'static' : 'webgl',
        reduced,
        inView,
        playing: !reduced && inView,
        frames,
        time,
        hovered: activeIdx,
        hoveredId: activeIdx >= 0 ? works[activeIdx].id : null,
        pinned: pinIdx,
        camera: camera.position.toArray(),
        shadow: {
          enabled: renderer.shadowMap.enabled,
          cast: sun.castShadow,
          hasMap: Boolean(sun.shadow.map),
          auto: renderer.shadowMap.autoUpdate,
          needs: renderer.shadowMap.needsUpdate,
          cam: sun.shadow.camera.position.toArray().map((v) => +v.toFixed(2)),
          size: sun.shadow.map ? [sun.shadow.map.width, sun.shadow.map.height] : null
        },
        works: entries.map((e, i) => ({ id: e.work.id, hover: +e.hover.toFixed(3), screen: this.projectWork(i) }))
      };
    },
    dispose() {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (staticQueued) cancelAnimationFrame(staticQueued);
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('resize', applyLayout);
      host.removeEventListener('pointermove', onHostMove);
      host.removeEventListener('pointerleave', onHostLeave);
      canvas.removeEventListener('pointerdown', onCanvasDown);
      canvas.removeEventListener('pointerup', onCanvasUp);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      resizeObserver.disconnect();
      if (io) io.disconnect();
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry?.dispose();
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose());
          else o.material?.dispose();
        }
      });
      envRT.dispose();
      renderer.dispose();
    }
  };
}

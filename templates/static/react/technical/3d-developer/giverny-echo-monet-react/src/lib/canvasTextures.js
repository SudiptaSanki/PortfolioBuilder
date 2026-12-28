// Runtime Canvas 2D textures for the Three.js pond: lily pads, petals,
// distant foliage, hanging willow and drifting pollen. Nothing is fetched.

import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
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

function finishTexture(canvas, { srgb = true, anisotropy = 4 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = anisotropy;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

function paintDab(ctx, x, y, len, wid, angle, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, len * 0.5, wid * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ lily pad
const PAD_DARK = '#697B73';
const PAD_MID = '#AFC0A9';
const PAD_LIGHT = '#E4EED8';
const PAD_WARM = '#C8C2A0';

export function makePadTexture(seed = 1) {
  const R = mulberry32(seed);
  const S = 512;
  const canvas = makeCanvas(S, S);
  const ctx = canvas.getContext('2d');
  const cx = S / 2;
  const cy = S / 2;
  const radius = 224;
  const notch = (R() - 0.5) * 1.1;
  const notchHalf = 0.14 + R() * 0.08;
  const squash = 0.9 + R() * 0.08;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((R() - 0.5) * Math.PI);
  ctx.scale(1, squash);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, radius, notch + notchHalf, notch + Math.PI * 2 - notchHalf);
  ctx.closePath();
  ctx.clip();

  // cool, slightly mottled base — tinted later by the time-of-day material
  const base = ctx.createRadialGradient(-40, -60, 20, 0, 0, radius * 1.08);
  base.addColorStop(0, '#B9C9B8');
  base.addColorStop(0.55, '#9BAEA0');
  base.addColorStop(1, '#74897F');
  ctx.fillStyle = base;
  ctx.fillRect(-radius - 8, -radius - 8, radius * 2 + 16, radius * 2 + 16);

  // radial brush marks
  for (let i = 0; i < 128; i++) {
    const a = R() * Math.PI * 2;
    const r0 = 16 + R() * radius * 0.82;
    const len = 26 + R() * 78;
    const wid = 5 + R() * 13;
    const roll = R();
    const col = roll < 0.3 ? PAD_DARK : roll < 0.78 ? PAD_MID : roll < 0.95 ? PAD_LIGHT : PAD_WARM;
    const x = Math.cos(a) * r0;
    const y = Math.sin(a) * r0;
    paintDab(ctx, x, y, len, wid, a + (R() - 0.5) * 0.35, col, 0.22 + R() * 0.36);
  }

  // soft veins
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + R() * 0.24;
    ctx.strokeStyle = 'rgba(62, 82, 74, 0.28)';
    ctx.lineWidth = 2 + R() * 1.4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
    ctx.quadraticCurveTo(
      Math.cos(a + 0.08) * radius * 0.52,
      Math.sin(a + 0.08) * radius * 0.52,
      Math.cos(a) * radius * 0.86,
      Math.sin(a) * radius * 0.86
    );
    ctx.stroke();
  }

  // wet rim light, broken into dabs
  for (let i = 0; i < 52; i++) {
    const a = notch + notchHalf + 0.04 + R() * (Math.PI * 2 - notchHalf * 2 - 0.08);
    const rr = radius * (0.84 + R() * 0.11);
    const len = 24 + R() * 34;
    paintDab(
      ctx,
      Math.cos(a) * rr,
      Math.sin(a) * rr,
      len,
      4 + R() * 5,
      a + Math.PI / 2 + (R() - 0.5) * 0.35,
      R() < 0.68 ? PAD_LIGHT : PAD_MID,
      0.35 + R() * 0.4
    );
  }

  // a few darker shadows under the rim
  for (let i = 0; i < 18; i++) {
    const a = R() * Math.PI * 2;
    const rr = radius * (0.58 + R() * 0.24);
    paintDab(ctx, Math.cos(a) * rr, Math.sin(a) * rr, 34 + R() * 32, 7 + R() * 6, a + 0.25, PAD_DARK, 0.2 + R() * 0.16);
  }

  ctx.restore();
  return finishTexture(canvas, { anisotropy: 4 });
}

// ------------------------------------------------------------------- petal
export function makePetalTexture() {
  const W = 256;
  const H = 512;
  const canvas = makeCanvas(W, H);
  const ctx = canvas.getContext('2d');
  const R = mulberry32(911);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#FFF9F3');
  g.addColorStop(0.38, '#FBE5E4');
  g.addColorStop(0.72, '#F0BEC8');
  g.addColorStop(1, '#D9A0B1');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // lengthwise pigment strokes
  for (let i = 0; i < 58; i++) {
    const x = R() * W;
    const y = R() * H;
    const len = 60 + R() * 150;
    const col = R() < 0.5 ? '#FFF6F1' : R() < 0.8 ? '#E9B7C4' : '#F4D2D2';
    paintDab(ctx, x, y, 16 + R() * 26, len, Math.PI / 2 + (R() - 0.5) * 0.22, col, 0.2 + R() * 0.35);
  }

  // warm flush at the base
  const base = ctx.createRadialGradient(W / 2, H, 10, W / 2, H, 190);
  base.addColorStop(0, 'rgba(214, 140, 158, 0.62)');
  base.addColorStop(0.5, 'rgba(225, 158, 172, 0.22)');
  base.addColorStop(1, 'rgba(225, 158, 172, 0)');
  ctx.fillStyle = base;
  ctx.fillRect(0, H - 230, W, 230);

  // papery edge flecks
  for (let i = 0; i < 20; i++) {
    paintDab(ctx, R() * W, R() * H, 12 + R() * 20, 4 + R() * 5, R() * Math.PI, '#FFF8F4', 0.3 + R() * 0.3);
  }
  return finishTexture(canvas, { anisotropy: 4 });
}

// --------------------------------------------------------- distant foliage
export function makeFoliageTexture(seed = 7) {
  const R = mulberry32(seed);
  const S = 512;
  const canvas = makeCanvas(S, S);
  const ctx = canvas.getContext('2d');

  // an irregular cloud built from hundreds of overlapping vertical dabs,
  // kept well inside the 512 canvas so sprite edges never look clipped
  for (let i = 0; i < 330; i++) {
    const a = R() * Math.PI * 2;
    const rr = Math.pow(R(), 0.58) * 0.335;
    const x = S / 2 + Math.cos(a) * rr * S * (0.86 + R() * 0.18);
    const y = S * 0.52 + Math.sin(a) * rr * S * 0.56;
    const shade = Math.round(130 + R() * 125);
    const col = `rgb(${shade}, ${shade}, ${shade})`;
    paintDab(ctx, x, y, 16 + R() * 30, 38 + R() * 62, Math.PI / 2 + (R() - 0.5) * 1.1, col, 0.16 + R() * 0.34);
  }
  // hanging fringe
  for (let i = 0; i < 70; i++) {
    const x = S * (0.21 + R() * 0.58);
    const y = S * (0.58 + R() * 0.22);
    const shade = Math.round(110 + R() * 100);
    paintDab(ctx, x, y, 11 + R() * 17, 34 + R() * 60, Math.PI / 2 + (R() - 0.5) * 0.5, `rgb(${shade},${shade},${shade})`, 0.15 + R() * 0.26);
  }
  return finishTexture(canvas, { anisotropy: 2 });
}

// ---------------------------------------------------------- hanging willow
export function makeWillowTexture(seed = 21, variant = 0) {
  const R = mulberry32(seed);
  const W = 512;
  const H = 1024;
  const canvas = makeCanvas(W, H);
  const ctx = canvas.getContext('2d');

  const branches = 24;
  for (let b = 0; b < branches; b++) {
    const startX = 14 + R() * (W - 28);
    const startY = -30 + R() * 35;
    const drift = (R() - 0.5) * 190 + (variant ? 32 : -22);
    const reach = 480 + R() * 485;
    const bend = (R() - 0.5) * 75;
    const pts = (t) => ({
      x: startX + drift * t + Math.sin(t * Math.PI) * bend,
      y: startY + reach * t,
    });

    // stem
    ctx.strokeStyle = 'rgba(178, 178, 178, 0.5)';
    ctx.lineWidth = 1.5 + R() * 1.8;
    ctx.beginPath();
    let p = pts(0);
    ctx.moveTo(p.x, p.y);
    for (let k = 1; k <= 10; k++) {
      p = pts(k / 10);
      ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    // narrow leaves along the strand
    const leaves = 42 + Math.floor(R() * 26);
    for (let i = 0; i < leaves; i++) {
      const t = Math.pow(R(), 0.82);
      const q = pts(t);
      const x = q.x + (R() - 0.5) * 26;
      const y = q.y + (R() - 0.5) * 18;
      const shade = Math.round(150 + R() * 95);
      const col = `rgb(${shade}, ${shade}, ${shade})`;
      const ang = Math.PI / 2 + (R() - 0.5) * 1.5 + drift * 0.0017;
      const len = 12 + R() * 27;
      const wid = 3 + R() * 6;
      paintDab(ctx, x, y, len, wid, ang, col, 0.32 + R() * 0.52);
      if (R() < 0.28) {
        paintDab(ctx, x + 2, y + 5, len * 0.7, wid * 0.8, ang + 0.25, `rgb(${Math.max(90, shade - 55)}, ${Math.max(90, shade - 55)}, ${Math.max(90, shade - 55)})`, 0.26);
      }
    }
  }

  // a few long thin runners to break the silhouette
  for (let i = 0; i < 9; i++) {
    const x = 20 + R() * (W - 40);
    const len = 640 + R() * 320;
    ctx.strokeStyle = `rgba(215, 215, 215, ${0.2 + R() * 0.24})`;
    ctx.lineWidth = 1 + R() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + (R() - 0.5) * 95, len * 0.45, x + (R() - 0.5) * 145, len);
    ctx.stroke();
  }

  return finishTexture(canvas, { anisotropy: 4 });
}

// ---------------------------------------------------------------- pollen dot
export function makeDotTexture() {
  const S = 64;
  const canvas = makeCanvas(S, S);
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.85)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return finishTexture(canvas, { srgb: false, anisotropy: 1 });
}

// ------------------------------------------------------ petal card geometry
export function makePetalGeometry() {
  const shape = new THREE.Shape();
  const w = 0.36;
  const l = 0.94;
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-w * 1.05, l * 0.14, -w * 1.12, l * 0.58, -w * 0.36, l * 0.88);
  shape.bezierCurveTo(-w * 0.16, l * 0.97, -w * 0.04, l, 0, l);
  shape.bezierCurveTo(w * 0.04, l, w * 0.16, l * 0.97, w * 0.36, l * 0.88);
  shape.bezierCurveTo(w * 1.12, l * 0.58, w * 1.05, l * 0.14, 0, 0);
  const geo = new THREE.ShapeGeometry(shape, 14);
  // ShapeGeometry uses raw xy as uv; normalise to 0..1 for the painted map.
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / (w * 2.24) + 0.5, pos.getY(i) / l);
  }
  uv.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export { paintDab };

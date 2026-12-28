// Procedural Canvas 2D textures for Oskar Lindqvist's watchmaker bench.
// Every surface — the green rubber mat, the brass holder ring, the six calibre plates,
// the oxblood ledger, the stamped envelope, the parts dish — is drawn here once at load.
// No external images, no network requests.
import * as THREE from 'three';
import { cv, tex, rng, rrect, speckle, brushed, spaced, TAU } from './util.js';

export const C = {
  mat: '#1E352B',
  matHi: '#2c4f3f',
  matLo: '#13241d',
  steel: '#A8B2BA',
  steelHi: '#D2D9DF',
  steelLo: '#6C767E',
  brass: '#C8A14B',
  brassHi: '#E9CD80',
  brassLo: '#7d5f1d',
  ruby: '#B52343',
  rubyHi: '#E0506D',
  rubyLo: '#70142a',
  blued: '#2D588A',
  bluedHi: '#5d92c8',
  bluedLo: '#1b3758',
  enamel: '#EEF1F2',
  enamelDim: '#CBD3D8',
  ink: '#1b2a23',
  inkSoft: '#3a4a42',
  leather: '#5e182a',
  leatherHi: '#7d2439',
  leatherLo: '#380d19',
};

const SERIF = '"Newsreader", "Iowan Old Style", Georgia, serif';
const SANS = '"Schibsted Grotesk", system-ui, sans-serif';
const MONO = '"Geist Mono", ui-monospace, monospace';

/* --------------------------------------------------------------- primitives */

function arcTop(g, text, cx, cy, r, center, { size = 26, weight = 500, family = MONO, color = C.ink, spacing = 2, dir = 1 } = {}) {
  g.save();
  g.font = `${weight} ${size}px ${family}`;
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const chars = [...text];
  const widths = chars.map((ch) => g.measureText(ch).width + spacing);
  const total = widths.reduce((a, b) => a + b, 0);
  let acc = -total / 2;
  for (let i = 0; i < chars.length; i += 1) {
    const mid = acc + widths[i] / 2;
    const th = center + (dir * mid) / r;
    g.save();
    g.translate(cx + r * Math.sin(th), cy - Math.cos(th) * r);
    g.rotate(th * dir);
    g.fillText(chars[i], 0, 0);
    g.restore();
    acc += widths[i];
  }
  g.restore();
}

function arcBottom(g, text, cx, cy, r, { size = 26, weight = 500, family = MONO, color = C.ink, spacing = 2, dir = 1 } = {}) {
  g.save();
  g.font = `${weight} ${size}px ${family}`;
  g.fillStyle = color;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const chars = [...text];
  const widths = chars.map((ch) => g.measureText(ch).width + spacing);
  const total = widths.reduce((a, b) => a + b, 0);
  let acc = -total / 2;
  for (let i = 0; i < chars.length; i += 1) {
    const mid = acc + widths[i] / 2;
    const th = (dir * mid) / r;
    g.save();
    g.translate(cx + Math.sin(th) * r, cy + Math.cos(th) * r);
    g.rotate(-th * dir);
    g.fillText(chars[i], 0, 0);
    g.restore();
    acc += widths[i];
  }
  g.restore();
}

// Heat-blued screw head with a slot.
function screw(g, x, y, r = 18, rot = 0.5, base = '#2D588A', hi = '#7aa7d6') {
  const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  gr.addColorStop(0, hi);
  gr.addColorStop(0.55, base);
  gr.addColorStop(1, '#142a44');
  g.fillStyle = gr;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
  g.strokeStyle = 'rgba(8,16,26,0.55)';
  g.lineWidth = Math.max(1.4, r * 0.1);
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.stroke();
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.fillStyle = 'rgba(8,16,26,0.82)';
  g.fillRect(-r * 0.82, -r * 0.16, r * 1.64, r * 0.32);
  g.fillStyle = 'rgba(255,255,255,0.18)';
  g.fillRect(-r * 0.82, r * 0.16, r * 1.64, r * 0.07);
  g.restore();
}

// Ruby jewel in a brass chaton.
function jewel(g, x, y, r = 20, chaton = true) {
  if (chaton) {
    const cg = g.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.2, x, y, r * 1.5);
    cg.addColorStop(0, '#f0d68a');
    cg.addColorStop(0.55, C.brass);
    cg.addColorStop(1, '#6d5218');
    g.fillStyle = cg;
    g.beginPath();
    g.arc(x, y, r * 1.48, 0, TAU);
    g.fill();
    g.strokeStyle = 'rgba(40,28,6,0.6)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.arc(x, y, r * 1.48, 0, TAU);
    g.stroke();
  }
  const rg = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  rg.addColorStop(0, '#ff8ea4');
  rg.addColorStop(0.4, C.ruby);
  rg.addColorStop(1, '#5e0f22');
  g.fillStyle = rg;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
  g.fillStyle = 'rgba(20,4,8,0.75)';
  g.beginPath();
  g.arc(x, y, r * 0.22, 0, TAU);
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.55)';
  g.beginPath();
  g.arc(x - r * 0.36, y - r * 0.36, r * 0.16, 0, TAU);
  g.fill();
}

/* ------------------------------------------------------------- 1. bench mat */

export function drawDesk() {
  const W = 2048;
  const H = 1536;
  const { c, g } = cv(W, H);
  const rnd = rng(1721);
  // world mapping: x in [-14.95, 15.05], z in [-12.25, 13.75]
  const PX = (wx) => ((wx + 14.95) / 30) * W;
  const PZ = (wz) => ((wz + 12.25) / 26) * H;
  const SX = W / 30;
  const SZ = H / 26;

  g.fillStyle = C.mat;
  g.fillRect(0, 0, W, H);

  // soft studio mottling: lighter pool around the movement, darker corners
  const pool = g.createRadialGradient(PX(0.1), PZ(0.4), 40, PX(0.1), PZ(0.4), W * 0.62);
  pool.addColorStop(0, 'rgba(58,104,84,0.42)');
  pool.addColorStop(0.45, 'rgba(40,74,60,0.16)');
  pool.addColorStop(1, 'rgba(8,18,14,0.5)');
  g.fillStyle = pool;
  g.fillRect(0, 0, W, H);

  // large rubber cloud patches
  for (let i = 0; i < 46; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    const r = 140 + rnd() * 320;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const light = rnd() > 0.5;
    gr.addColorStop(0, light ? 'rgba(64,112,92,0.08)' : 'rgba(6,14,11,0.14)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // fine rubber pebble grain
  speckle(g, 0, 0, W, H, 120000, rnd, { light: 'rgba(150,196,172,', dark: 'rgba(2,8,6,', aMin: 0.02, aMax: 0.085, size: 2 });

  // moulded 5 mm grid (subtle, calibrated to the mat)
  g.lineWidth = 1;
  const step = 1.25; // world units
  for (let wx = -15 + 0.25; wx < 15.1; wx += step) {
    g.strokeStyle = 'rgba(4,12,9,0.20)';
    g.beginPath(); g.moveTo(PX(wx), 0); g.lineTo(PX(wx), H); g.stroke();
    g.strokeStyle = 'rgba(170,214,190,0.045)';
    g.beginPath(); g.moveTo(PX(wx) + 1.4, 0); g.lineTo(PX(wx) + 1.4, H); g.stroke();
  }
  for (let wz = -12 + 0.4; wz < 13.8; wz += step) {
    g.strokeStyle = 'rgba(4,12,9,0.20)';
    g.beginPath(); g.moveTo(0, PZ(wz)); g.lineTo(W, PZ(wz)); g.stroke();
    g.strokeStyle = 'rgba(170,214,190,0.045)';
    g.beginPath(); g.moveTo(0, PZ(wz) + 1.4); g.lineTo(W, PZ(wz) + 1.4); g.stroke();
  }

  // engraved movement seating rings + tick ring around the brass holder
  const mx = PX(0.1);
  const my = PZ(0.15);
  const ringSpecs = [[3.28, 'rgba(200,161,75,0.34)', 2.4], [3.62, 'rgba(200,161,75,0.2)', 1.6], [3.9, 'rgba(10,22,17,0.35)', 3]];
  ringSpecs.forEach(([wr, col, lw]) => {
    g.strokeStyle = col;
    g.lineWidth = lw;
    g.beginPath();
    g.ellipse(mx, my, wr * SX, wr * SZ, 0, 0, TAU);
    g.stroke();
  });
  // 60 calibration ticks on the outer seating ring
  for (let i = 0; i < 60; i += 1) {
    const a = (i / 60) * TAU;
    const major = i % 5 === 0;
    const r1 = 3.9;
    const r2 = 3.9 + (major ? 0.26 : 0.13);
    g.strokeStyle = major ? 'rgba(200,161,75,0.5)' : 'rgba(200,161,75,0.28)';
    g.lineWidth = major ? 2.4 : 1.4;
    g.beginPath();
    g.moveTo(PX(0.1 + Math.cos(a) * r1), PZ(0.15 + Math.sin(a) * r1));
    g.lineTo(PX(0.1 + Math.cos(a) * r2), PZ(0.15 + Math.sin(a) * r2));
    g.stroke();
  }

  // stitched rubber edge lines inset from the mat border (top and bottom long edges)
  [0.55, -11.55].forEach((wz) => {
    g.strokeStyle = 'rgba(8,18,14,0.55)';
    g.lineWidth = 5;
    g.beginPath(); g.moveTo(0, PZ(wz)); g.lineTo(W, PZ(wz)); g.stroke();
    g.setLineDash([16, 12]);
    g.strokeStyle = 'rgba(200,161,75,0.26)';
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, PZ(wz + 0.12)); g.lineTo(W, PZ(wz + 0.12)); g.stroke();
    g.setLineDash([]);
  });

  // printed bench label, top-left of the mat
  g.save();
  g.fillStyle = 'rgba(238,241,242,0.36)';
  g.font = `600 26px ${MONO}`;
  spaced(g, 'WERKSTATT LINDQVIST · BERN', PX(-9.25), PZ(-5.66), 3.4, 'left');
  g.font = `400 19px ${MONO}`;
  g.fillStyle = 'rgba(200,161,75,0.52)';
  spaced(g, 'UHRMACHERWERKSTATT · BENCH MAT 90 × 60', PX(-9.25), PZ(-5.4), 2.2, 'left');
  g.restore();

  // printed 10 cm scale along the top edge, right of centre
  g.save();
  g.translate(PX(3.4), PZ(-5.62));
  g.strokeStyle = 'rgba(238,241,242,0.34)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(10 * 0.42 * SX, 0); g.stroke();
  for (let mm = 0; mm <= 100; mm += 2) {
    const px = mm * 0.0042 * SX;
    const h = mm % 10 === 0 ? 22 : mm % 5 === 0 ? 13 : 7;
    g.beginPath(); g.moveTo(px, 0); g.lineTo(px, -h); g.stroke();
    if (mm % 10 === 0) {
      g.fillStyle = 'rgba(238,241,242,0.36)';
      g.font = `500 15px ${MONO}`;
      g.textAlign = 'center';
      g.fillText(String(mm / 10), px, 22);
    }
  }
  g.restore();

  // faint scratches and nicks
  for (let i = 0; i < 70; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    const a = rnd() * TAU;
    const len = 20 + rnd() * 90;
    g.strokeStyle = `rgba(210,238,222,${(0.02 + rnd() * 0.05).toFixed(3)})`;
    g.lineWidth = 0.8 + rnd();
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }

  const t = tex(c, { aniso: 8 });
  return t;
}

/* ------------------------------------------------------ 2. brass holder ring */

export function drawRing() {
  const S = 1024;
  const { c, g } = cv(S, S);
  const rnd = rng(442);
  const cx = S / 2;
  const cy = S / 2;
  // canvas spans 2 * holderR (2.98) world units → 171.8 px/unit
  const R = 2.98;
  const u = S / (2 * R);
  const rOut = R * u;
  const rIn = 2.4 * u;

  g.clearRect(0, 0, S, S);

  // brass annulus base
  const gr = g.createRadialGradient(cx - 90, cy - 110, 60, cx, cy, rOut);
  gr.addColorStop(0, '#e2c377');
  gr.addColorStop(0.42, C.brass);
  gr.addColorStop(0.8, '#a07d30');
  gr.addColorStop(1, '#6f541a');
  g.fillStyle = gr;
  g.beginPath();
  g.arc(cx, cy, rOut, 0, TAU);
  g.arc(cx, cy, rIn, 0, TAU, true);
  g.fill('evenodd');

  // concentric lathe-turned brushing on the brass
  g.save();
  g.beginPath();
  g.arc(cx, cy, rOut, 0, TAU);
  g.arc(cx, cy, rIn, 0, TAU, true);
  g.clip('evenodd');
  for (let i = 0; i < 520; i += 1) {
    const r = rIn + rnd() * (rOut - rIn);
    g.strokeStyle = rnd() > 0.5 ? `rgba(255,238,190,${(0.03 + rnd() * 0.08).toFixed(3)})` : `rgba(60,40,8,${(0.03 + rnd() * 0.08).toFixed(3)})`;
    g.lineWidth = 0.8 + rnd() * 1.4;
    g.beginPath();
    g.arc(cx, cy, r, 0, TAU);
    g.stroke();
  }
  // soft sheen band across the lower-right of the ring
  const sheen = g.createLinearGradient(cx - rOut, cy - rOut, cx + rOut, cy + rOut);
  sheen.addColorStop(0.2, 'rgba(255,246,214,0)');
  sheen.addColorStop(0.52, 'rgba(255,246,214,0.24)');
  sheen.addColorStop(0.7, 'rgba(255,246,214,0)');
  g.fillStyle = sheen;
  g.fillRect(0, 0, S, S);
  g.restore();

  // machined inner + outer bevels
  g.strokeStyle = 'rgba(50,34,6,0.72)';
  g.lineWidth = 7;
  g.beginPath(); g.arc(cx, cy, rOut - 6, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(255,241,200,0.42)';
  g.lineWidth = 3;
  g.beginPath(); g.arc(cx, cy, rOut - 14, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(50,34,6,0.75)';
  g.lineWidth = 8;
  g.beginPath(); g.arc(cx, cy, rIn + 6, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(255,241,200,0.35)';
  g.lineWidth = 2.5;
  g.beginPath(); g.arc(cx, cy, rIn + 15, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(60,42,10,0.5)';
  g.lineWidth = 2;
  g.beginPath(); g.arc(cx, cy, rIn + 62, 0, TAU); g.stroke();

  // knurled outer rim ticks
  for (let i = 0; i < 120; i += 1) {
    const a = (i / 120) * TAU;
    g.strokeStyle = i % 2 ? 'rgba(50,34,6,0.42)' : 'rgba(255,240,196,0.2)';
    g.lineWidth = 2.6;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * (rOut - 22), cy + Math.sin(a) * (rOut - 22));
    g.lineTo(cx + Math.cos(a) * (rOut - 4), cy + Math.sin(a) * (rOut - 4));
    g.stroke();
  }

  // engraved lettering around the ring
  arcTop(g, 'OSKAR LINDQVIST · BERN', cx, cy, rIn + 92, 0, { size: 31, weight: 500, family: MONO, color: '#33260a', spacing: 4.2 });
  arcBottom(g, "ATELIER D'HORLOGERIE · EST. 2016", cx, cy, rIn + 92, { size: 25, weight: 500, family: MONO, color: '#33260a', spacing: 3.4 });
  // two machined clamp-screw heads on the ring at 3 and 9 o'clock (clear of the lettering arcs)
  [0, Math.PI].forEach((a) => {
    const x = cx + Math.cos(a) * (rIn + 82);
    const y = cy + Math.sin(a) * (rIn + 82);
    screw(g, x, y, 19, a * 1.7 + 0.4, '#2D588A', '#7aa7d6');
  });

  return tex(c, { aniso: 8 });
}

/* ---------------------------------------------------- 3. six calibre plates */

const PLATE_JEWELS = [
  [-1.12, -0.32, 32, true],
  [0.92, 0.5, 26, true],
  [0.3, 0.82, 18, false],
  [1.38, -0.24, 20, true],
  [0.98, -1.24, 22, false],
  [-0.22, -1.34, 18, true],
  [-0.8, 1.02, 20, true],
  [1.7, 0.36, 16, false],
];

function plateFinishPerlage(g, S, rnd) {
  g.fillStyle = '#b7bfc6';
  g.fillRect(0, 0, S, S);
  const step = 27;
  for (let gy = -step; gy < S + step; gy += step * 0.86) {
    for (let gx = -step; gx < S + step; gx += step) {
      const ox = (Math.round(gy / (step * 0.86)) % 2) * (step / 2);
      const x = gx + ox;
      const rg = g.createRadialGradient(x - 6, gy - 7, 1, x, gy, 19);
      rg.addColorStop(0, 'rgba(240,246,250,0.9)');
      rg.addColorStop(0.5, 'rgba(178,188,196,0.35)');
      rg.addColorStop(1, 'rgba(96,106,114,0.5)');
      g.fillStyle = rg;
      g.beginPath();
      g.arc(x, gy, 18.5, 0, TAU);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.24)';
      g.lineWidth = 1.2;
      g.beginPath();
      g.arc(x, gy, 13.5, 0.4, 3.6);
      g.stroke();
      g.strokeStyle = 'rgba(60,70,78,0.22)';
      g.beginPath();
      g.arc(x, gy, 17.5, 2.4, 5.2);
      g.stroke();
    }
  }
  speckle(g, 0, 0, S, S, 14000, rnd, { aMin: 0.01, aMax: 0.04, size: 1.2 });
}

function plateFinishCotes(g, S, rnd) {
  g.fillStyle = '#aeb6be';
  g.fillRect(0, 0, S, S);
  g.save();
  g.translate(S / 2, S / 2);
  g.rotate(-0.62);
  const sw = 46;
  for (let x = -S; x < S; x += sw) {
    const gr = g.createLinearGradient(x, 0, x + sw, 0);
    gr.addColorStop(0, '#7f8a93');
    gr.addColorStop(0.35, '#c8d0d7');
    gr.addColorStop(0.62, '#aab4bc');
    gr.addColorStop(1, '#7c8790');
    g.fillStyle = gr;
    g.fillRect(x, -S, sw, S * 2);
    for (let i = 0; i < 26; i += 1) {
      const px = x + rnd() * sw;
      g.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(20,30,40,0.10)';
      g.lineWidth = 0.9;
      g.beginPath(); g.moveTo(px, -S); g.lineTo(px, S); g.stroke();
    }
    g.strokeStyle = 'rgba(30,40,50,0.35)';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(x, -S); g.lineTo(x, S); g.stroke();
  }
  g.restore();
  speckle(g, 0, 0, S, S, 12000, rnd, { aMin: 0.01, aMax: 0.035, size: 1.2 });
}

function plateFinishGilt(g, S, rnd) {
  const gr = g.createRadialGradient(S * 0.42, S * 0.4, 30, S / 2, S / 2, S * 0.56);
  gr.addColorStop(0, '#e4c36f');
  gr.addColorStop(0.5, C.brass);
  gr.addColorStop(1, '#8c6b24');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  // radial snailing: concentric arcs with alternating light
  for (let r = 8; r < S * 0.56; r += 5) {
    g.strokeStyle = (Math.floor(r / 5) % 2) ? 'rgba(255,240,196,0.16)' : 'rgba(70,48,10,0.22)';
    g.lineWidth = 2.2;
    const a0 = rnd() * TAU;
    g.beginPath();
    g.arc(S / 2, S / 2, r, a0, a0 + 1.2 + rnd() * 1.6);
    g.stroke();
    g.beginPath();
    g.arc(S / 2, S / 2, r, a0 + Math.PI, a0 + Math.PI + 1.0 + rnd() * 1.4);
    g.stroke();
  }
  speckle(g, 0, 0, S, S, 24000, rnd, { light: 'rgba(255,240,200,', dark: 'rgba(70,46,8,', aMin: 0.02, aMax: 0.07, size: 1.4 });
}

function plateFinishFrosted(g, S, rnd) {
  const gr = g.createRadialGradient(S * 0.45, S * 0.42, 30, S / 2, S / 2, S * 0.56);
  gr.addColorStop(0, '#bcc5cc');
  gr.addColorStop(0.6, '#a8b2ba');
  gr.addColorStop(1, '#77828b');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  speckle(g, 0, 0, S, S, 70000, rnd, { light: 'rgba(238,244,248,', dark: 'rgba(40,50,58,', aMin: 0.03, aMax: 0.12, size: 1.6 });
  for (let i = 0; i < 60; i += 1) {
    const r = 20 + rnd() * 490;
    const a0 = rnd() * TAU;
    g.strokeStyle = `rgba(255,255,255,${(0.03 + rnd() * 0.05).toFixed(3)})`;
    g.lineWidth = 1.2;
    g.beginPath(); g.arc(S / 2, S / 2, r, a0, a0 + 0.5 + rnd()); g.stroke();
  }
}

function plateFinishPatina(g, S, rnd) {
  const gr = g.createRadialGradient(S * 0.46, S * 0.42, 30, S / 2, S / 2, S * 0.56);
  gr.addColorStop(0, '#aab2a8');
  gr.addColorStop(0.55, '#9aa39a');
  gr.addColorStop(1, '#717a72');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  // blotchy age stains
  for (let i = 0; i < 34; i += 1) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 30 + rnd() * 150;
    const bg = g.createRadialGradient(x, y, 0, x, y, r);
    bg.addColorStop(0, `rgba(70,84,72,${(0.08 + rnd() * 0.16).toFixed(3)})`);
    bg.addColorStop(1, 'rgba(70,84,72,0)');
    g.fillStyle = bg;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // hairline scratches
  for (let i = 0; i < 90; i += 1) {
    const x = rnd() * S;
    const y = rnd() * S;
    const a = rnd() * TAU;
    const len = 20 + rnd() * 140;
    g.strokeStyle = rnd() > 0.4 ? 'rgba(230,238,230,0.16)' : 'rgba(40,48,40,0.2)';
    g.lineWidth = 0.8 + rnd();
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
  }
  speckle(g, 0, 0, S, S, 40000, rnd, { light: 'rgba(236,242,234,', dark: 'rgba(30,40,32,', aMin: 0.02, aMax: 0.09, size: 1.5 });
}

function plateFinishBlued(g, S, rnd) {
  const gr = g.createRadialGradient(S * 0.44, S * 0.4, 30, S / 2, S / 2, S * 0.58);
  gr.addColorStop(0, '#3d6ea6');
  gr.addColorStop(0.45, '#2d588a');
  gr.addColorStop(0.82, '#1f3f66');
  gr.addColorStop(1, '#142b47');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  // heat-colour banding rings
  for (let r = 60; r < 520; r += 34) {
    g.strokeStyle = (Math.floor(r / 34) % 2) ? 'rgba(110,160,214,0.10)' : 'rgba(8,18,34,0.14)';
    g.lineWidth = 16;
    g.beginPath(); g.arc(S / 2, S / 2, r, 0, TAU); g.stroke();
  }
  brushed(g, 0, 0, S, S, 900, rnd, { light: 'rgba(160,200,238,', dark: 'rgba(6,16,32,', aMin: 0.02, aMax: 0.08, maxLen: 0.5 });
  speckle(g, 0, 0, S, S, 12000, rnd, { light: 'rgba(190,220,246,', dark: 'rgba(4,12,24,', aMin: 0.02, aMax: 0.06, size: 1.2 });
}

export function drawPlate(cal, idx) {
  const S = 1024;
  const { c, g } = cv(S, S);
  const rnd = rng(900 + idx * 31);
  const cx = S / 2;
  const cy = S / 2;
  // canvas spans the plate diameter (2 * 2.34 world) → 218.8 px per world unit
  const U = S / (2 * 2.34);

  // finish
  if (cal.plate === 'perlage') plateFinishPerlage(g, S, rnd);
  else if (cal.plate === 'cotes') plateFinishCotes(g, S, rnd);
  else if (cal.plate === 'gilt') plateFinishGilt(g, S, rnd);
  else if (cal.plate === 'frosted') plateFinishFrosted(g, S, rnd);
  else if (cal.plate === 'patina') plateFinishPatina(g, S, rnd);
  else plateFinishBlued(g, S, rnd);

  // snailed outer chapter ring (between r 1.78 and 2.12 world) for all calibres
  const rIn = 1.8 * U;
  const rOut = 2.12 * U;
  g.save();
  g.beginPath();
  g.arc(cx, cy, rOut, 0, TAU);
  g.arc(cx, cy, rIn, 0, TAU, true);
  g.clip('evenodd');
  g.fillStyle = cal.plate === 'blued' ? 'rgba(14,34,58,0.55)' : cal.plate === 'gilt' ? 'rgba(120,88,26,0.35)' : 'rgba(92,104,114,0.3)';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 240; i += 1) {
    const r = rIn + rnd() * (rOut - rIn);
    g.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(30,38,46,0.16)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(cx, cy, r, rnd() * TAU, rnd() * TAU + 1.0);
    g.stroke();
  }
  g.restore();

  // engraved lines
  const lineCol = cal.plate === 'blued' ? 'rgba(232,223,200,0.5)' : 'rgba(28,36,32,0.55)';
  [[rOut, 5], [rIn, 3], [1.62 * U, 2], [2.18 * U, 2]].forEach(([r, lw]) => {
    g.strokeStyle = lineCol;
    g.lineWidth = lw;
    g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke();
  });

  // centre medallion ring
  g.strokeStyle = lineCol;
  g.lineWidth = 2;
  g.beginPath(); g.arc(cx, cy, 0.56 * U, 0, TAU); g.stroke();

  // lettering
  const txtCol = cal.tone.ink;
  arcTop(g, 'OSKAR LINDQVIST · BERN', cx, cy, 1.955 * U, 0, { size: 27, weight: 500, family: MONO, color: txtCol, spacing: 4 });
  arcBottom(g, `${cal.calibre.toUpperCase()} · ${cal.jewels} JEWELS`, cx, cy, 1.955 * U, { size: 24, weight: 500, family: MONO, color: txtCol, spacing: 3.4 });

  // jewels
  PLATE_JEWELS.forEach(([wx, wz, r, chaton], i) => {
    if (i >= 8) return;
    jewel(g, cx + wx * U, cy + wz * U, r, chaton);
  });

  // blued screws around the rim
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * TAU + 0.5;
    const r = 2.22 * U;
    screw(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 17, a * 2.1 + 0.4, cal.plate === 'blued' ? '#c8a14b' : '#2D588A', cal.plate === 'blued' ? '#f2d790' : '#7aa7d6');
  }

  // edition mark under the centre
  g.save();
  g.fillStyle = txtCol;
  g.globalAlpha = 0.85;
  g.font = `500 20px ${MONO}`;
  g.textAlign = 'center';
  spaced(g, `N° ${cal.n} / 06 · ${cal.year.slice(0, 4)}`, cx, cy + 0.74 * U, 2.6, 'center');
  g.restore();

  // soft plate edge shading
  const edge = g.createRadialGradient(cx, cy, S * 0.3, cx, cy, S * 0.5);
  edge.addColorStop(0, 'rgba(0,0,0,0)');
  edge.addColorStop(0.82, 'rgba(0,0,0,0)');
  edge.addColorStop(1, 'rgba(0,0,0,0.34)');
  g.fillStyle = edge;
  g.fillRect(0, 0, S, S);

  return tex(c, { aniso: 8 });
}

/* ------------------------------------------------------- 4. inspect plaque */

export function drawInspectPlaque() {
  const W = 640;
  const H = 208;
  const { c, g } = cv(W, H);
  const rnd = rng(515);
  const gr = g.createLinearGradient(0, 0, W, H);
  gr.addColorStop(0, '#e6ca7c');
  gr.addColorStop(0.4, C.brass);
  gr.addColorStop(1, '#96742c');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  brushed(g, 0, 0, W, H, 260, rnd, { light: 'rgba(255,240,200,', dark: 'rgba(60,40,8,', aMin: 0.03, aMax: 0.09 });
  // double engraved border
  g.strokeStyle = 'rgba(46,32,6,0.75)';
  g.lineWidth = 4;
  rrect(g, 12, 12, W - 24, H - 24, 12);
  g.stroke();
  g.strokeStyle = 'rgba(255,240,200,0.4)';
  g.lineWidth = 2;
  rrect(g, 20, 20, W - 40, H - 40, 9);
  g.stroke();
  // text
  g.fillStyle = '#2b2006';
  g.font = `600 66px ${SERIF}`;
  g.textBaseline = 'middle';
  spaced(g, 'INSPECT', 44, H / 2 - 4, 5, 'left');
  g.font = `500 20px ${MONO}`;
  g.fillStyle = 'rgba(43,32,6,0.82)';
  spaced(g, 'CALIBRE DOSSIER', 388, H / 2 - 18, 2, 'left');
  g.font = `400 17px ${MONO}`;
  spaced(g, 'JEWELS · BEAT · CASE', 388, H / 2 + 14, 1.6, 'left');
  // chevron
  g.strokeStyle = 'rgba(43,32,6,0.8)';
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(586, H / 2 - 18); g.lineTo(606, H / 2); g.lineTo(586, H / 2 + 18);
  g.stroke();
  // two corner screws
  screw(g, 46, 44, 12, 0.5, '#2D588A', '#7aa7d6');
  screw(g, W - 46, H - 44, 12, 1.2, '#2D588A', '#7aa7d6');
  return tex(c, { aniso: 8 });
}

/* ---------------------------------------------------------- 5. service ledger */

export function drawLedgerCover() {
  const W = 768;
  const H = 984;
  const { c, g } = cv(W, H);
  const rnd = rng(2025);
  const gr = g.createLinearGradient(0, 0, W, H);
  gr.addColorStop(0, '#6a1b2f');
  gr.addColorStop(0.45, C.leather);
  gr.addColorStop(1, '#44101f');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  // leather grain: pores + creases
  speckle(g, 0, 0, W, H, 26000, rnd, { light: 'rgba(255,150,170,', dark: 'rgba(18,2,6,', aMin: 0.03, aMax: 0.12, size: 2.2 });
  for (let i = 0; i < 110; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    const len = 20 + rnd() * 90;
    const a = rnd() * TAU;
    g.strokeStyle = `rgba(20,3,8,${(0.04 + rnd() * 0.08).toFixed(3)})`;
    g.lineWidth = 1 + rnd() * 1.6;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + (rnd() - 0.5) * 20, y + Math.sin(a) * len * 0.5 + (rnd() - 0.5) * 20, x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }
  // wear on the corners and edges
  [[0, 0], [W, 0], [0, H], [W, H]].forEach(([x, y]) => {
    const wg = g.createRadialGradient(x, y, 0, x, y, 220);
    wg.addColorStop(0, 'rgba(210,140,120,0.20)');
    wg.addColorStop(1, 'rgba(210,140,120,0)');
    g.fillStyle = wg;
    g.fillRect(0, 0, W, H);
  });
  // embossed double border
  g.strokeStyle = 'rgba(16,2,6,0.7)';
  g.lineWidth = 7;
  rrect(g, 30, 30, W - 60, H - 60, 20);
  g.stroke();
  g.strokeStyle = 'rgba(255,170,180,0.22)';
  g.lineWidth = 2;
  rrect(g, 36, 36, W - 72, H - 72, 17);
  g.stroke();
  g.strokeStyle = 'rgba(16,2,6,0.5)';
  g.lineWidth = 2.5;
  rrect(g, 54, 54, W - 108, H - 108, 12);
  g.stroke();

  // brass corner protectors
  [[0, 0, 1, 1], [W, 0, -1, 1], [0, H, 1, -1], [W, H, -1, -1]].forEach(([x, y, sx, sy]) => {
    g.save();
    g.translate(x, y);
    g.scale(sx, sy);
    const cg = g.createLinearGradient(0, 0, 150, 150);
    cg.addColorStop(0, '#ecd086');
    cg.addColorStop(0.5, C.brass);
    cg.addColorStop(1, '#7c5d1d');
    g.fillStyle = cg;
    g.beginPath();
    g.moveTo(0, 0); g.lineTo(150, 0); g.lineTo(150, 26); g.lineTo(26, 26); g.lineTo(26, 150); g.lineTo(0, 150); g.closePath();
    g.fill();
    g.strokeStyle = 'rgba(40,28,6,0.6)';
    g.lineWidth = 3;
    g.stroke();
    screw(g, 42, 42, 11, 0.7, '#2D588A', '#7aa7d6');
    g.restore();
  });

  // brass title plate
  const px = 124;
  const py = 236;
  const pw = W - 248;
  const ph = 392;
  g.save();
  g.shadowColor = 'rgba(8,2,4,0.55)';
  g.shadowBlur = 22;
  g.shadowOffsetY = 8;
  const bgr = g.createLinearGradient(px, py, px + pw, py + ph);
  bgr.addColorStop(0, '#ecd28c');
  bgr.addColorStop(0.35, C.brass);
  bgr.addColorStop(0.75, '#a9853a');
  bgr.addColorStop(1, '#d8ba6c');
  g.fillStyle = bgr;
  rrect(g, px, py, pw, ph, 14);
  g.fill();
  g.restore();
  g.strokeStyle = 'rgba(46,32,6,0.72)';
  g.lineWidth = 5;
  rrect(g, px, py, pw, ph, 14);
  g.stroke();
  g.strokeStyle = 'rgba(255,242,206,0.42)';
  g.lineWidth = 2;
  rrect(g, px + 9, py + 9, pw - 18, ph - 18, 9);
  g.stroke();
  // plate text
  g.fillStyle = '#2c2107';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `600 86px ${SERIF}`;
  spaced(g, 'SERVICE', W / 2, py + 104, 9, 'center');
  g.font = `italic 500 86px ${SERIF}`;
  spaced(g, 'Ledger', W / 2, py + 190, 3, 'center');
  g.strokeStyle = 'rgba(46,32,6,0.6)';
  g.lineWidth = 2.5;
  g.beginPath(); g.moveTo(px + 60, py + 252); g.lineTo(px + pw - 60, py + 252); g.stroke();
  g.font = `500 30px ${SERIF}`;
  spaced(g, 'Werkstatt Lindqvist · Bern', W / 2, py + 292, 1.4, 'center');
  g.font = `500 22px ${MONO}`;
  g.fillStyle = 'rgba(44,33,7,0.85)';
  spaced(g, 'VOL. VII · MMXXVI', W / 2, py + 340, 4, 'center');
  screw(g, px + 34, py + 34, 12, 0.4, '#2D588A', '#7aa7d6');
  screw(g, px + pw - 34, py + 34, 12, 1.1, '#2D588A', '#7aa7d6');
  screw(g, px + 34, py + ph - 34, 12, 0.9, '#2D588A', '#7aa7d6');
  screw(g, px + pw - 34, py + ph - 34, 12, 0.2, '#2D588A', '#7aa7d6');

  // blind-embossed note beneath the plate
  g.fillStyle = 'rgba(255,180,190,0.35)';
  g.font = `italic 400 30px ${SERIF}`;
  spaced(g, 'Every piece that leaves the bench is written here.', W / 2, 720, 0.5, 'center');
  g.font = `500 18px ${MONO}`;
  g.fillStyle = 'rgba(255,180,190,0.28)';
  spaced(g, 'RESTORATION LOG · ARCHIVE · AWARDS', W / 2, 760, 3, 'center');

  return tex(c, { aniso: 8 });
}

export function drawLedgerPages() {
  const W = 768;
  const H = 984;
  const { c, g } = cv(W, H);
  const rnd = rng(777);
  g.fillStyle = C.enamel;
  g.fillRect(0, 0, W, H);
  // paper fibres + soft edge shading
  speckle(g, 0, 0, W, H, 20000, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(70,84,90,', aMin: 0.02, aMax: 0.05, size: 1.4 });
  const eg = g.createLinearGradient(0, 0, W, 0);
  eg.addColorStop(0, 'rgba(40,52,60,0.22)');
  eg.addColorStop(0.08, 'rgba(40,52,60,0)');
  eg.addColorStop(0.94, 'rgba(40,52,60,0)');
  eg.addColorStop(1, 'rgba(40,52,60,0.14)');
  g.fillStyle = eg;
  g.fillRect(0, 0, W, H);

  // header
  g.fillStyle = C.ink;
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  g.font = `italic 600 70px ${SERIF}`;
  g.fillText('Restoration Log', 64, 132);
  g.font = `500 20px ${MONO}`;
  g.fillStyle = 'rgba(45,88,138,0.9)';
  spaced(g, 'WERKSTATT LINDQVIST · BERN · VOL. VII', 66, 168, 2.4, 'left');
  g.strokeStyle = 'rgba(181,35,67,0.85)';
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(64, 188); g.lineTo(W - 64, 188); g.stroke();
  g.strokeStyle = 'rgba(45,88,138,0.35)';
  g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(64, 195); g.lineTo(W - 64, 195); g.stroke();

  // ruled rows with ink-scribble entries
  const rows = 9;
  const y0 = 246;
  const rh = 76;
  for (let i = 0; i < rows; i += 1) {
    const y = y0 + i * rh;
    g.strokeStyle = 'rgba(45,88,138,0.22)';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(64, y + 22); g.lineTo(W - 64, y + 22); g.stroke();
    // year column
    g.fillStyle = 'rgba(27,42,35,0.86)';
    g.font = `500 22px ${MONO}`;
    g.fillText(String(2025 - Math.floor(i * 0.6)), 66, y + 12);
    // left margin rule
    g.strokeStyle = 'rgba(181,35,67,0.35)';
    g.beginPath(); g.moveTo(132, y - 47); g.lineTo(132, y + 24); g.stroke();
    // handwriting suggestion: wavy ink stroke
    let x = 152;
    const len = 320 + rnd() * 150;
    g.strokeStyle = 'rgba(24,38,52,0.62)';
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x, y + 2);
    while (x < len) {
      const step = 5 + rnd() * 8;
      g.quadraticCurveTo(x + step * 0.5, y + 2 + (rnd() - 0.5) * 18, x + step, y + 2 + (rnd() - 0.5) * 8);
      x += step;
    }
    g.stroke();
    // second shorter line
    g.beginPath();
    x = 152;
    g.moveTo(x, y + 16);
    const len2 = 180 + rnd() * 180;
    while (x < len2) {
      const step = 5 + rnd() * 7;
      g.quadraticCurveTo(x + step * 0.5, y + 16 + (rnd() - 0.5) * 10, x + step, y + 16 + (rnd() - 0.5) * 5);
      x += step;
    }
    g.stroke();
    // tick in the result column
    if (i % 3 !== 2) {
      g.strokeStyle = i % 3 === 0 ? 'rgba(181,35,67,0.8)' : 'rgba(200,161,75,0.95)';
      g.lineWidth = 4;
      g.beginPath(); g.moveTo(W - 116, y - 2); g.lineTo(W - 100, y + 12); g.lineTo(W - 72, y - 18); g.stroke();
    }
  }
  // page number
  g.fillStyle = 'rgba(27,42,35,0.6)';
  g.font = `500 22px ${MONO}`;
  g.textAlign = 'center';
  g.fillText('— 114 —', W / 2, H - 60);

  return tex(c, { aniso: 8 });
}

export function drawLedgerInside() {
  // the inside of the front cover (seen when the ledger hinges open 180°): oxblood endpaper,
  // a brass ex-libris plate and a stitched corner pocket
  const W = 768;
  const H = 984;
  const { c, g } = cv(W, H);
  const rnd = rng(1408);
  const gr = g.createLinearGradient(0, 0, W, H);
  gr.addColorStop(0, '#521424');
  gr.addColorStop(0.5, '#43101e');
  gr.addColorStop(1, '#320b16');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 22000, rnd, { light: 'rgba(255,150,170,', dark: 'rgba(14,2,5,', aMin: 0.03, aMax: 0.1, size: 2 });
  // marbled endpaper swirls
  for (let i = 0; i < 26; i += 1) {
    const y = 40 + rnd() * (H - 80);
    g.strokeStyle = `rgba(200,161,75,${(0.03 + rnd() * 0.05).toFixed(3)})`;
    g.lineWidth = 2 + rnd() * 6;
    g.beginPath();
    g.moveTo(-20, y);
    g.bezierCurveTo(W * 0.3, y + (rnd() - 0.5) * 120, W * 0.7, y + (rnd() - 0.5) * 120, W + 20, y + (rnd() - 0.5) * 60);
    g.stroke();
  }
  // embossed frame
  g.strokeStyle = 'rgba(12,2,5,0.65)';
  g.lineWidth = 6;
  rrect(g, 34, 34, W - 68, H - 68, 16);
  g.stroke();
  g.strokeStyle = 'rgba(255,170,180,0.2)';
  g.lineWidth = 2;
  rrect(g, 41, 41, W - 82, H - 82, 13);
  g.stroke();
  // brass ex-libris plate
  const px = 122;
  const py = 150;
  const pw = W - 244;
  const ph = 250;
  const bgr = g.createLinearGradient(px, py, px + pw, py + ph);
  bgr.addColorStop(0, '#ecd28c');
  bgr.addColorStop(0.4, C.brass);
  bgr.addColorStop(0.8, '#a9853a');
  bgr.addColorStop(1, '#d8ba6c');
  g.save();
  g.shadowColor = 'rgba(6,1,3,0.6)';
  g.shadowBlur = 18;
  g.shadowOffsetY = 6;
  g.fillStyle = bgr;
  rrect(g, px, py, pw, ph, 10);
  g.fill();
  g.restore();
  g.strokeStyle = 'rgba(46,32,6,0.72)';
  g.lineWidth = 4;
  rrect(g, px, py, pw, ph, 10);
  g.stroke();
  g.strokeStyle = 'rgba(255,242,206,0.4)';
  g.lineWidth = 2;
  rrect(g, px + 8, py + 8, pw - 16, ph - 16, 7);
  g.stroke();
  g.fillStyle = '#2c2107';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `500 26px ${MONO}`;
  spaced(g, 'EX LIBRIS', W / 2, py + 58, 8, 'center');
  g.font = `italic 600 46px ${SERIF}`;
  spaced(g, 'Werkstatt Lindqvist', W / 2, py + 126, 0.4, 'center');
  g.strokeStyle = 'rgba(46,32,6,0.55)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(px + 46, py + 168); g.lineTo(px + pw - 46, py + 168); g.stroke();
  g.font = `500 22px ${SERIF}`;
  spaced(g, 'Bern · Vol. VII · Service Ledger', W / 2, py + 200, 1.6, 'center');
  screw(g, px + 26, py + 26, 10, 0.4, '#2D588A', '#7aa7d6');
  screw(g, px + pw - 26, py + 26, 10, 1.1, '#2D588A', '#7aa7d6');
  screw(g, px + 26, py + ph - 26, 10, 0.8, '#2D588A', '#7aa7d6');
  screw(g, px + pw - 26, py + ph - 26, 10, 0.2, '#2D588A', '#7aa7d6');
  // blind-embossed line under the plate
  g.fillStyle = 'rgba(255,180,190,0.32)';
  g.font = `italic 400 28px ${SERIF}`;
  spaced(g, 'Every piece that leaves the bench is written here.', W / 2, py + ph + 60, 0.4, 'center');
  // stitched pocket at the bottom-right corner
  g.save();
  g.beginPath();
  g.moveTo(W - 330, H - 30);
  g.lineTo(W - 30, H - 330);
  g.lineTo(W - 30, H - 30);
  g.closePath();
  const pg = g.createLinearGradient(W - 330, H - 330, W - 30, H - 30);
  pg.addColorStop(0, '#5e1a2c');
  pg.addColorStop(1, '#3d0e19');
  g.fillStyle = pg;
  g.fill();
  g.strokeStyle = 'rgba(12,2,5,0.7)';
  g.lineWidth = 4;
  g.stroke();
  g.setLineDash([12, 9]);
  g.strokeStyle = 'rgba(238,241,242,0.5)';
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(W - 306, H - 42);
  g.lineTo(W - 42, H - 306);
  g.stroke();
  g.setLineDash([]);
  g.restore();
  return tex(c, { aniso: 8 });
}

export function drawLeather() {
  const S = 256;
  const { c, g } = cv(S, S);
  const rnd = rng(88);
  g.fillStyle = C.leather;
  g.fillRect(0, 0, S, S);
  speckle(g, 0, 0, S, S, 3200, rnd, { light: 'rgba(255,150,170,', dark: 'rgba(18,2,6,', aMin: 0.04, aMax: 0.14, size: 2 });
  return tex(c, { aniso: 4, repeat: [3, 3] });
}

/* ------------------------------------------------------- 6. service envelope */

export function drawEnvelopeTop() {
  const W = 1024;
  const H = 726;
  const { c, g } = cv(W, H);
  const rnd = rng(3011);
  g.fillStyle = C.enamel;
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 16000, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(64,84,96,', aMin: 0.02, aMax: 0.05, size: 1.3 });

  // paper edge shading
  const eg = g.createLinearGradient(0, 0, 0, H);
  eg.addColorStop(0, 'rgba(30,46,40,0.10)');
  eg.addColorStop(0.12, 'rgba(30,46,40,0)');
  eg.addColorStop(0.9, 'rgba(30,46,40,0)');
  eg.addColorStop(1, 'rgba(30,46,40,0.16)');
  g.fillStyle = eg;
  g.fillRect(0, 0, W, H);

  // blued airmail edge stripes (top and bottom) — twin diagonal chevrons
  [0, H - 26].forEach((y) => {
    g.save();
    g.beginPath(); g.rect(0, y, W, 26); g.clip();
    g.fillStyle = C.blued;
    for (let x = -40; x < W + 40; x += 56) {
      g.beginPath();
      g.moveTo(x, y + 26); g.lineTo(x + 20, y); g.lineTo(x + 40, y); g.lineTo(x + 20, y + 26); g.closePath();
      g.fill();
    }
    g.restore();
  });

  // flap seam: V from top corners to the centre, with soft fold shading
  const vx = W / 2;
  const vy = H * 0.45;
  const fold = g.createLinearGradient(0, 0, 0, vy);
  fold.addColorStop(0, 'rgba(40,60,74,0.10)');
  fold.addColorStop(1, 'rgba(40,60,74,0.02)');
  g.fillStyle = fold;
  g.beginPath(); g.moveTo(30, 30); g.lineTo(W - 30, 30); g.lineTo(vx, vy); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(45,60,70,0.34)';
  g.lineWidth = 3;
  g.beginPath(); g.moveTo(30, 34); g.lineTo(vx, vy); g.lineTo(W - 30, 34); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.7)';
  g.lineWidth = 1.6;
  g.beginPath(); g.moveTo(34, 44); g.lineTo(vx, vy + 10); g.lineTo(W - 34, 44); g.stroke();

  // return address, top-left
  g.fillStyle = 'rgba(27,42,35,0.8)';
  g.font = `500 19px ${MONO}`;
  spaced(g, 'O. LINDQVIST · WERKSTATT', 58, 108, 2.2, 'left');
  g.font = `italic 400 25px ${SERIF}`;
  g.fillText('Aarbergergasse 24, 3011 Bern', 58, 142);

  // stamp top-right: blued frame, brass balance-wheel emblem, ruby dot
  const sx = 800;
  const sy = 64;
  const sw = 152;
  g.save();
  g.shadowColor = 'rgba(20,30,40,0.3)';
  g.shadowBlur = 10;
  g.shadowOffsetY = 3;
  g.fillStyle = C.blued;
  rrect(g, sx, sy, sw, sw, 6);
  g.fill();
  g.restore();
  g.strokeStyle = C.enamel;
  g.lineWidth = 4;
  rrect(g, sx + 10, sy + 10, sw - 20, sw - 20, 3);
  g.stroke();
  // emblem: balance wheel
  g.strokeStyle = '#eedcae';
  g.lineWidth = 6;
  g.beginPath(); g.arc(sx + sw / 2, sy + sw / 2 - 6, 40, 0, TAU); g.stroke();
  g.lineWidth = 4;
  g.beginPath(); g.moveTo(sx + sw / 2 - 40, sy + sw / 2 - 6); g.lineTo(sx + sw / 2 + 40, sy + sw / 2 - 6); g.stroke();
  g.beginPath(); g.moveTo(sx + sw / 2, sy + sw / 2 - 46); g.lineTo(sx + sw / 2, sy + sw / 2 + 34); g.stroke();
  jewel(g, sx + sw / 2, sy + sw / 2 - 6, 11, false);
  g.fillStyle = '#eedcae';
  g.font = `500 21px ${MONO}`;
  g.textAlign = 'center';
  spaced(g, 'BERN 26', sx + sw / 2, sy + sw - 26, 2.2, 'center');

  // postmark: double ring + wavy cancel lines, in ink with a slightly worn look
  g.save();
  g.globalAlpha = 0.66;
  g.strokeStyle = '#22323c';
  const px = 748;
  const py = 262;
  g.lineWidth = 4;
  g.beginPath(); g.arc(px, py, 88, 0, TAU); g.stroke();
  g.lineWidth = 2.5;
  g.beginPath(); g.arc(px, py, 70, 0, TAU); g.stroke();
  arcTop(g, 'BERN · WERKSTATT', px, py, 78, 0, { size: 19, weight: 500, family: MONO, color: '#22323c', spacing: 2.6 });
  arcBottom(g, '26 · XII · 2026', px, py, 78, { size: 19, weight: 500, family: MONO, color: '#22323c', spacing: 2.6 });
  g.fillStyle = '#22323c';
  g.font = `500 22px ${MONO}`;
  g.textAlign = 'center';
  g.fillText('12', px, py + 8);
  // wavy lines
  g.lineWidth = 4;
  for (let i = 0; i < 5; i += 1) {
    const yy = py - 44 + i * 22;
    g.beginPath();
    for (let x = 846; x <= 990; x += 6) {
      const yv = yy + Math.sin((x - 846) / 12) * 6;
      if (x === 846) g.moveTo(x, yv); else g.lineTo(x, yv);
    }
    g.stroke();
  }
  g.restore();

  // address block, centre-right below the postmark
  g.fillStyle = C.ink;
  g.textAlign = 'left';
  g.font = `italic 500 49px ${SERIF}`;
  g.fillText('Werkstatt Lindqvist', 500, 452);
  g.font = `italic 400 39px ${SERIF}`;
  g.fillStyle = 'rgba(27,42,35,0.9)';
  g.fillText('Aarbergergasse 24', 500, 506);
  g.fillText('3011 Bern, Schweiz', 500, 556);
  // underline rule with a small brass diamond
  g.strokeStyle = 'rgba(45,88,138,0.5)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(500, 588); g.lineTo(934, 588); g.stroke();

  // ruby rubber stamp bottom-left: COMMISSION / SERVICE
  g.save();
  g.translate(226, 588);
  g.rotate(-0.07);
  g.globalAlpha = 0.88;
  g.strokeStyle = C.ruby;
  g.lineWidth = 5;
  rrect(g, -178, -62, 356, 124, 12);
  g.stroke();
  g.lineWidth = 2;
  rrect(g, -168, -52, 336, 104, 8);
  g.stroke();
  g.fillStyle = C.ruby;
  g.textAlign = 'center';
  g.font = `700 41px ${SERIF}`;
  spaced(g, 'COMMISSION', 0, -12, 3, 'center');
  g.font = `500 26px ${SERIF}`;
  spaced(g, '& SERVICE REQUEST', 0, 28, 2.4, 'center');
  g.restore();

  // faint paper crease across the middle
  g.strokeStyle = 'rgba(40,56,66,0.10)';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, H * 0.62); g.lineTo(W, H * 0.62 + 6); g.stroke();

  return tex(c, { aniso: 8 });
}

export function drawServiceCard() {
  const W = 640;
  const H = 200;
  const { c, g } = cv(W, H);
  const rnd = rng(1201);
  g.fillStyle = C.enamel;
  g.fillRect(0, 0, W, H);
  speckle(g, 0, 0, W, H, 3000, rnd, { aMin: 0.02, aMax: 0.05, size: 1.2 });
  g.strokeStyle = C.blued;
  g.lineWidth = 8;
  g.strokeRect(12, 12, W - 24, H - 24);
  g.fillStyle = C.ink;
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.font = `600 48px ${SERIF}`;
  spaced(g, 'Commission', 42, 74, 1.5, 'left');
  g.font = `italic 400 48px ${SERIF}`;
  spaced(g, '& service', 392, 74, 0.5, 'left');
  g.font = `500 20px ${MONO}`;
  g.fillStyle = C.blued;
  spaced(g, 'O. LINDQVIST · BERN · OL-26-####', 44, 142, 2.4, 'left');
  return tex(c, { aniso: 8 });
}

/* ----------------------------------------------------- 7. small bench dressing */

export function drawDishTop() {
  const S = 512;
  const { c, g } = cv(S, S);
  const rnd = rng(313);
  const cx = S / 2;
  const cy = S / 2;
  g.clearRect(0, 0, S, S);
  // dish interior
  const gr = g.createRadialGradient(cx - 40, cy - 50, 20, cx, cy, 250);
  gr.addColorStop(0, '#31473c');
  gr.addColorStop(0.7, '#22332b');
  gr.addColorStop(1, '#16241e');
  g.fillStyle = gr;
  g.beginPath(); g.arc(cx, cy, 246, 0, TAU); g.fill();

  // tiny gear: brass
  function miniGear(x, y, r, teeth, col, hi) {
    g.save();
    g.translate(x, y);
    g.fillStyle = col;
    g.beginPath();
    for (let i = 0; i < teeth * 2; i += 1) {
      const a = (i / (teeth * 2)) * TAU;
      const rr = i % 2 === 0 ? r * 1.16 : r * 0.94;
      if (i === 0) g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    g.closePath();
    g.fill();
    const hg = g.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r);
    hg.addColorStop(0, hi);
    hg.addColorStop(1, col);
    g.fillStyle = hg;
    g.beginPath(); g.arc(0, 0, r * 0.86, 0, TAU); g.fill();
    g.fillStyle = 'rgba(17,26,22,0.85)';
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * TAU;
      g.beginPath(); g.arc(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, r * 0.17, 0, TAU); g.fill();
    }
    g.beginPath(); g.arc(0, 0, r * 0.16, 0, TAU); g.fill();
    g.restore();
  }
  miniGear(176, 214, 62, 22, '#a9853a', '#ecd28c');
  miniGear(300, 296, 44, 18, '#2d588a', '#7aa7d6');
  miniGear(338, 168, 30, 14, '#a9853a', '#ecd28c');
  miniGear(232, 372, 24, 12, '#7d8992', '#d2d9df');
  // loose screws & rubies
  screw(g, 130, 330, 13, 0.4, '#2D588A', '#7aa7d6');
  screw(g, 372, 250, 11, 1.0, '#2D588A', '#7aa7d6');
  screw(g, 246, 142, 10, 0.2, '#A8B2BA', '#eef1f2');
  jewel(g, 356, 370, 12, false);
  jewel(g, 148, 160, 10, false);
  jewel(g, 282, 222, 8, false);
  // hairspring coil
  g.strokeStyle = 'rgba(160,196,232,0.85)';
  g.lineWidth = 3;
  g.beginPath();
  for (let a = 0; a < 9.4; a += 0.12) {
    const rr = 8 + a * 3.4;
    const x = 160 + Math.cos(a) * rr;
    const y = 396 + Math.sin(a) * rr;
    if (a === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.stroke();
  // dish inner shadow ring
  g.strokeStyle = 'rgba(0,0,0,0.35)';
  g.lineWidth = 10;
  g.beginPath(); g.arc(cx, cy, 240, 0, TAU); g.stroke();
  return tex(c, { aniso: 8 });
}

export function drawRule() {
  const W = 1024;
  const H = 96;
  const { c, g } = cv(W, H);
  const rnd = rng(64);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#cbd2d8');
  gr.addColorStop(0.45, C.steel);
  gr.addColorStop(1, '#76828b');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  brushed(g, 0, 0, W, H, 240, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(30,40,50,', aMin: 0.03, aMax: 0.1, maxLen: 0.8 });
  g.fillStyle = 'rgba(27,42,35,0.85)';
  g.font = `500 26px ${MONO}`;
  g.textBaseline = 'middle';
  spaced(g, 'MM', 22, 34, 2, 'left');
  // ticks: 100 mm across 860 px
  const x0 = 110;
  const span = 870;
  g.strokeStyle = 'rgba(18,30,36,0.88)';
  for (let mm = 0; mm <= 100; mm += 1) {
    const x = x0 + (mm / 100) * span;
    let h = 12;
    if (mm % 10 === 0) h = 44;
    else if (mm % 5 === 0) h = 28;
    g.lineWidth = mm % 10 === 0 ? 2.6 : 1.6;
    g.beginPath(); g.moveTo(x, H - 8); g.lineTo(x, H - 8 - h); g.stroke();
    if (mm % 10 === 0) {
      g.font = `500 22px ${MONO}`;
      g.textAlign = 'center';
      g.fillText(String(mm / 10), x, 30);
    }
  }
  // brass inlay strip
  g.fillStyle = C.brass;
  g.fillRect(0, H - 8, W, 8);
  g.fillStyle = 'rgba(200,161,75,0.9)';
  g.font = `500 18px ${MONO}`;
  g.textAlign = 'right';
  spaced(g, 'WERKSTATT LINDQVIST · STAHL', W - 26, 26, 1.8, 'right');
  return tex(c, { aniso: 8 });
}

export function drawStrapCoil() {
  const S = 512;
  const { c, g } = cv(S, S);
  const cx = S / 2;
  const cy = S / 2;
  g.clearRect(0, 0, S, S);
  // coiled blued-leather strap drawn as a spiral band with stitching
  g.lineCap = 'butt';
  for (let pass = 0; pass < 2; pass += 1) {
    g.beginPath();
    for (let a = 0; a < Math.PI * 5.2; a += 0.05) {
      const rr = 40 + a * 19.5;
      const x = cx + Math.cos(a + 0.6) * rr;
      const y = cy + Math.sin(a + 0.6) * rr;
      if (a === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    if (pass === 0) {
      g.strokeStyle = '#22415f';
      g.lineWidth = 52;
      g.stroke();
      g.strokeStyle = '#2d588a';
      g.lineWidth = 44;
      g.stroke();
      g.strokeStyle = 'rgba(160,200,238,0.16)';
      g.lineWidth = 10;
      g.stroke();
    } else {
      g.setLineDash([10, 9]);
      g.strokeStyle = 'rgba(238,241,242,0.6)';
      g.lineWidth = 3;
      g.stroke();
      g.setLineDash([]);
    }
  }
  // brass buckle hook at the outer end
  g.strokeStyle = '#c8a14b';
  g.lineWidth = 13;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(cx + 36, cy - 196, 38, -0.4, 2.6);
  g.stroke();
  g.strokeStyle = 'rgba(60,42,10,0.5)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(cx + 36, cy - 196, 44, -0.4, 2.6);
  g.stroke();
  return tex(c, { aniso: 8 });
}

export function drawGlow() {
  const S = 256;
  const { c, g } = cv(S, S);
  const gr = g.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(255,255,255,0.95)');
  gr.addColorStop(0.35, 'rgba(255,255,255,0.42)');
  gr.addColorStop(0.7, 'rgba(255,255,255,0.1)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, S, S);
  return tex(c, { aniso: 1 });
}

export function drawBeam() {
  // vertical gradient for the worklamp's light cone: bright near the lamp, fading to the mat
  const W = 64;
  const H = 256;
  const { c, g } = cv(W, H);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, 'rgba(255,214,150,0.95)');
  gr.addColorStop(0.3, 'rgba(255,200,128,0.42)');
  gr.addColorStop(0.7, 'rgba(255,190,112,0.16)');
  gr.addColorStop(1, 'rgba(255,180,96,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  // soft side falloff
  const side = g.createLinearGradient(0, 0, W, 0);
  side.addColorStop(0, 'rgba(0,0,0,1)');
  side.addColorStop(0.25, 'rgba(0,0,0,0)');
  side.addColorStop(0.75, 'rgba(0,0,0,0)');
  side.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = side;
  g.fillRect(0, 0, W, H);
  return tex(c, { aniso: 2 });
}

export function drawBrushed() {
  // fine brushed-steel grain for bridge arms (repeat-wrapped so extrusion UVs tile cleanly)
  const S = 256;
  const { c, g } = cv(S, S);
  const rnd = rng(919);
  g.fillStyle = '#a9b4bd';
  g.fillRect(0, 0, S, S);
  brushed(g, 0, 0, S, S, 900, rnd, { light: 'rgba(240,246,250,', dark: 'rgba(52,64,74,', aMin: 0.03, aMax: 0.12, maxLen: 0.9 });
  speckle(g, 0, 0, S, S, 2600, rnd, { aMin: 0.02, aMax: 0.06, size: 1.2 });
  const t = tex(c, { aniso: 8 });
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(0.55, 0.55);
  return t;
}

export function drawKnurl() {
  const W = 128;
  const H = 64;
  const { c, g } = cv(W, H);
  g.fillStyle = '#b8802f';
  g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 8) {
    g.fillStyle = 'rgba(40,24,6,0.32)';
    g.fillRect(x, 0, 3, H);
    g.fillStyle = 'rgba(255,232,180,0.24)';
    g.fillRect(x + 3, 0, 2, H);
  }
  return tex(c, { aniso: 2, repeat: [4, 1] });
}

/* ----------------------------------------------------------------- build all */

export function buildTextures(calibres) {
  const t0 = performance.now();
  const T = {};
  T.desk = drawDesk();
  T.ring = drawRing();
  T.plates = calibres.map((cal, i) => drawPlate(cal, i));
  T.inspect = drawInspectPlaque();
  T.ledgerCover = drawLedgerCover();
  T.ledgerInside = drawLedgerInside();
  T.ledgerPages = drawLedgerPages();
  T.leather = drawLeather();
  T.envelope = drawEnvelopeTop();
  T.serviceCard = drawServiceCard();
  T.dish = drawDishTop();
  T.rule = drawRule();
  T.strap = drawStrapCoil();
  T.glow = drawGlow();
  T.beam = drawBeam();
  T.knurl = drawKnurl();
  T.brushed = drawBrushed();
  T.buildMs = Math.round(performance.now() - t0);
  return T;
}

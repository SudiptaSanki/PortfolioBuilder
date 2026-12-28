// Six mounted herbarium sheets, drawn entirely on canvas in ink line + gouache wash:
// pressed botanical illustrations, mounting strips, a herbarium stamp and an ink label.
// Each sheet is authored at 1024 × 1408 and downscaled by the scene before upload.
import { makeCanvas, rng, addGrain, addFibres, roundRect, wrapText } from './canvas.js';
import { SPECIMENS } from '../data/profile.js';

export const SHEET_W = 1024;
export const SHEET_H = 1408;

/* ------------------------------------------------------------------ helpers */

const INK = 'rgba(43, 48, 44, 0.82)';
const INK_SOFT = 'rgba(43, 48, 44, 0.45)';

function strokeInk(g, path, w = 2.4, color = INK) {
  g.strokeStyle = color;
  g.lineWidth = w;
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.stroke(path);
}

// A leaf along +x from (x, y), length `len`, half-width `wid`.
function drawLeaf(g, x, y, len, wid, ang, opt = {}) {
  const {
    fillA = '#6b8a63', fillB = '#8fa981', vein = 'rgba(233, 239, 233, 0.55)',
    ink = INK, lw = 2.2, veins = 5, curve = 0.18,
  } = opt;
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  const path = new Path2D();
  path.moveTo(0, 0);
  path.bezierCurveTo(len * 0.22, -wid * (1 + curve), len * 0.72, -wid * 0.9, len, 0);
  path.bezierCurveTo(len * 0.72, wid * 0.9, len * 0.22, wid * (1 + curve), 0, 0);
  const grad = g.createLinearGradient(0, -wid, 0, wid);
  grad.addColorStop(0, fillB);
  grad.addColorStop(0.55, fillA);
  grad.addColorStop(1, fillB);
  g.fillStyle = grad;
  g.fill(path);
  // gouache bloom
  g.save();
  g.clip(path);
  g.globalAlpha = 0.22;
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.ellipse(len * 0.42, -wid * 0.34, len * 0.36, wid * 0.42, 0, 0, Math.PI * 2);
  g.fill();
  g.globalAlpha = 0.2;
  g.fillStyle = '#243026';
  g.beginPath();
  g.ellipse(len * 0.6, wid * 0.55, len * 0.36, wid * 0.3, 0, 0, Math.PI * 2);
  g.fill();
  g.restore();
  // veins
  g.strokeStyle = vein;
  g.lineCap = 'round';
  g.lineWidth = Math.max(1.1, lw * 0.75);
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(len * 0.5, -wid * 0.06, len * 0.985, 0);
  g.stroke();
  g.lineWidth = Math.max(0.8, lw * 0.42);
  for (let i = 1; i <= veins; i += 1) {
    const t = i / (veins + 1);
    const px = len * t;
    const vw = wid * Math.sin(Math.PI * Math.min(1, t * 1.04)) * 0.78;
    g.beginPath();
    g.moveTo(px, 0);
    g.quadraticCurveTo(px + len * 0.07, -vw * 0.5, px + len * 0.13, -vw);
    g.moveTo(px, 0);
    g.quadraticCurveTo(px + len * 0.07, vw * 0.5, px + len * 0.13, vw);
    g.stroke();
  }
  strokeInk(g, path, lw, ink);
  g.restore();
}

// A tapered stem through a list of points [x, y, width?].
function drawStem(g, pts, w0, w1, color = '#5f7a56', ink = INK) {
  g.save();
  g.lineCap = 'round';
  const n = pts.length - 1;
  for (let i = 0; i < n; i += 1) {
    const a = pts[i];
    const b = pts[i + 1];
    const t0 = i / n;
    const t1 = (i + 1) / n;
    for (let s = 0; s < 6; s += 1) {
      const u0 = s / 6;
      const u1 = (s + 1) / 6;
      const ax = a[0] + (b[0] - a[0]) * u0;
      const ay = a[1] + (b[1] - a[1]) * u0;
      const bx = a[0] + (b[0] - a[0]) * u1;
      const by = a[1] + (b[1] - a[1]) * u1;
      const w = w0 + (w1 - w0) * (t0 + (t1 - t0) * (u0 + u1) * 0.5);
      g.strokeStyle = color;
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(ax, ay);
      g.lineTo(bx, by);
      g.stroke();
      g.strokeStyle = ink;
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(ax - w * 0.42, ay);
      g.lineTo(bx - w * 0.42, by);
      g.moveTo(ax + w * 0.42, ay);
      g.lineTo(bx + w * 0.42, by);
      g.stroke();
    }
  }
  g.restore();
}

// A hanging bell flower: attach point (x, y), opening towards +y rotated by ang.
function drawBell(g, x, y, w, h, ang, opt = {}) {
  const { cTop = '#e0b4be', cMid = '#edd3d8', cLow = '#c58a9b', ink = INK, lw = 2.4, hair = false } = opt;
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  const path = new Path2D();
  path.moveTo(0, 0);
  path.bezierCurveTo(w * 1.05, h * 0.06, w * 1.18, h * 0.66, w * 0.8, h * 0.96);
  path.quadraticCurveTo(w * 0.52, h * 1.12, 0, h * 1.02);
  path.quadraticCurveTo(-w * 0.52, h * 1.12, -w * 0.8, h * 0.96);
  path.bezierCurveTo(-w * 1.18, h * 0.66, -w * 1.05, h * 0.06, 0, 0);
  path.closePath();
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, cTop);
  grad.addColorStop(0.55, cMid);
  grad.addColorStop(1, cLow);
  g.fillStyle = grad;
  g.fill(path);
  g.save();
  g.clip(path);
  // longitudinal veins
  g.strokeStyle = 'rgba(110, 62, 82, 0.42)';
  g.lineWidth = 1.6;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(w * k * 1.5, h * 0.55, w * k * 1.12, h * 1.02);
    g.stroke();
  }
  if (hair) {
    g.strokeStyle = 'rgba(150, 70, 92, 0.5)';
    g.lineWidth = 1.2;
    for (let i = 0; i < 12; i += 1) {
      const px = -w * 0.62 + (i / 11) * w * 1.24;
      g.beginPath();
      g.moveTo(px, h * 0.86);
      g.lineTo(px * 0.9, h * 1.0);
      g.stroke();
    }
  }
  g.restore();
  strokeInk(g, path, lw, ink);
  // lobed rim
  g.strokeStyle = ink;
  g.lineWidth = lw * 0.8;
  g.beginPath();
  g.moveTo(-w * 0.8, h * 0.94);
  g.quadraticCurveTo(-w * 0.4, h * 0.86, -w * 0.22, h * 0.98);
  g.quadraticCurveTo(0, h * 0.88, w * 0.22, h * 0.98);
  g.quadraticCurveTo(w * 0.4, h * 0.86, w * 0.8, h * 0.94);
  g.stroke();
  g.restore();
}

// A single petal / tepal from base (x, y) along +x rotated by ang.
function drawPetal(g, x, y, len, wid, ang, opt = {}) {
  const { cBase = '#9a86bc', cTip = '#7a65a0', edge = '#5b4a7c', ink = INK, lw = 2.2, vein = true } = opt;
  g.save();
  g.translate(x, y);
  g.rotate(ang);
  const path = new Path2D();
  path.moveTo(0, 0);
  path.bezierCurveTo(len * 0.25, -wid, len * 0.75, -wid * 0.95, len, 0);
  path.bezierCurveTo(len * 0.75, wid * 0.95, len * 0.25, wid, 0, 0);
  const grad = g.createLinearGradient(0, 0, len, 0);
  grad.addColorStop(0, cBase);
  grad.addColorStop(0.6, cTip);
  grad.addColorStop(1, edge);
  g.fillStyle = grad;
  g.fill(path);
  g.save();
  g.clip(path);
  g.globalAlpha = 0.3;
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.ellipse(len * 0.52, -wid * 0.28, len * 0.36, wid * 0.36, 0, 0, Math.PI * 2);
  g.fill();
  g.globalAlpha = 0.9;
  g.restore();
  if (vein) {
    g.strokeStyle = 'rgba(60, 46, 86, 0.4)';
    g.lineWidth = 1.4;
    for (const k of [-0.5, -0.2, 0.15, 0.5]) {
      g.beginPath();
      g.moveTo(len * 0.04, 0);
      g.quadraticCurveTo(len * 0.5, wid * k * 0.8, len * 0.94, wid * k * 0.36);
      g.stroke();
    }
  }
  strokeInk(g, path, lw);
  g.restore();
}

function hairStrokes(g, pts, len = 16, step = 9, alpha = 0.55) {
  g.save();
  g.strokeStyle = `rgba(233, 239, 233, ${alpha})`;
  g.lineWidth = 1.3;
  g.lineCap = 'round';
  for (let i = 0; i < pts.length - 1; i += 1) {
    const a = pts[i];
    const b = pts[i + 1];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.floor(d / step));
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (let s = 0; s <= n; s += 1) {
      const t = s / n;
      const x = a[0] + (b[0] - a[0]) * t;
      const y = a[1] + (b[1] - a[1]) * t;
      for (const side of [-1, 1]) {
        const ha = ang + side * (0.9 + ((s * 37 + i * 13) % 7) * 0.05);
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(ha) * len, y + Math.sin(ha) * len);
        g.stroke();
      }
    }
  }
  g.restore();
}

/* ---------------------------------------------------------- common sheet base */

function paintParchment(g, seed) {
  const r = rng(seed);
  g.fillStyle = '#e6ece7';
  g.fillRect(0, 0, SHEET_W, SHEET_H);
  // cool paper gradients
  const lg = g.createLinearGradient(0, 0, SHEET_W, SHEET_H);
  lg.addColorStop(0, 'rgba(244, 247, 244, 0.9)');
  lg.addColorStop(0.5, 'rgba(230, 236, 231, 0)');
  lg.addColorStop(1, 'rgba(200, 212, 202, 0.55)');
  g.fillStyle = lg;
  g.fillRect(0, 0, SHEET_W, SHEET_H);
  // soft foxing
  for (let i = 0; i < 14; i += 1) {
    const x = r() < 0.5 ? r() * 160 : SHEET_W - r() * 160;
    const y = r() < 0.5 ? r() * 160 : SHEET_H - r() * 180;
    const rr = 8 + r() * 30;
    const fx = g.createRadialGradient(x, y, 0, x, y, rr);
    fx.addColorStop(0, `rgba(150, 122, 78, ${0.05 + r() * 0.05})`);
    fx.addColorStop(1, 'rgba(150, 122, 78, 0)');
    g.fillStyle = fx;
    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  // edge shade
  const eg = g.createLinearGradient(0, 0, 0, SHEET_H);
  eg.addColorStop(0, 'rgba(43, 48, 44, 0.10)');
  eg.addColorStop(0.05, 'rgba(43, 48, 44, 0)');
  eg.addColorStop(0.95, 'rgba(43, 48, 44, 0)');
  eg.addColorStop(1, 'rgba(43, 48, 44, 0.14)');
  g.fillStyle = eg;
  g.fillRect(0, 0, SHEET_W, SHEET_H);
  addFibres(g, SHEET_W, SHEET_H, { count: 260, seed: seed + 3, light: '#ffffff', dark: '#4c5a4e', alpha: 0.05, len: 26 });
  addGrain(g, SHEET_W, SHEET_H, 5, seed + 1);
}

function paintStamp(g, cx, cy, rad, rot, inner, alpha = 0.55) {
  g.save();
  g.translate(cx, cy);
  g.rotate(rot);
  g.globalAlpha = alpha;
  g.strokeStyle = '#5d7a61';
  g.fillStyle = '#5d7a61';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(0, 0, rad, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 1.5;
  g.beginPath();
  g.arc(0, 0, rad - 9, 0, Math.PI * 2);
  g.stroke();
  const txt = 'HERBARIUM · LINDSTRÖM · GOTHENBURG · SL · ';
  g.font = '700 13px "Space Mono", monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  Array.from(txt).forEach((ch, i) => {
    const a = (i / txt.length) * Math.PI * 2 - Math.PI / 2;
    g.save();
    g.rotate(a + Math.PI / 2);
    g.fillText(ch, 0, -(rad - 22));
    g.restore();
  });
  g.font = '700 26px "Space Mono", monospace';
  g.fillText(inner, 0, 4);
  g.restore();
}

function paintCornerMarks(g, spec, index) {
  g.save();
  // plate rule
  g.strokeStyle = 'rgba(43, 48, 44, 0.18)';
  g.lineWidth = 2;
  g.strokeRect(38, 38, SHEET_W - 76, SHEET_H - 76);
  g.strokeStyle = 'rgba(43, 48, 44, 0.08)';
  g.lineWidth = 1.2;
  g.strokeRect(48, 48, SHEET_W - 96, SHEET_H - 96);
  // sheet number
  g.fillStyle = 'rgba(43, 48, 44, 0.72)';
  g.font = '700 22px "Space Mono", monospace';
  g.textBaseline = 'top';
  g.textAlign = 'left';
  g.fillText(spec.no, 70, 62);
  g.font = '400 13px "Space Mono", monospace';
  g.fillStyle = 'rgba(43, 48, 44, 0.5)';
  g.fillText(`SHEET ${index + 1} / ${SPECIMENS.length}`, 70, 92);
  g.restore();
}

function paintMountingStrips(g, list) {
  for (const [x, y, w, ang] of list) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    g.shadowColor = 'rgba(30, 38, 32, 0.28)';
    g.shadowBlur = 5;
    g.shadowOffsetY = 2;
    g.fillStyle = 'rgba(236, 241, 234, 0.96)';
    roundRect(g, -w / 2, -9, w, 18, 3);
    g.fill();
    g.shadowColor = 'transparent';
    g.strokeStyle = 'rgba(111, 143, 114, 0.5)';
    g.lineWidth = 1.2;
    g.stroke();
    g.strokeStyle = 'rgba(43, 48, 44, 0.16)';
    g.setLineDash([5, 4]);
    g.beginPath();
    g.moveTo(-w / 2 + 8, -4);
    g.lineTo(w / 2 - 8, -4);
    g.stroke();
    g.setLineDash([]);
    g.restore();
  }
}

function paintLabel(g, spec) {
  const x = 600;
  const y = 1084;
  const w = 356;
  const h = 270;
  g.save();
  g.shadowColor = 'rgba(30, 38, 32, 0.28)';
  g.shadowBlur = 10;
  g.shadowOffsetY = 3;
  g.fillStyle = '#f1f4f0';
  roundRect(g, x, y, w, h, 5);
  g.fill();
  g.shadowColor = 'transparent';
  g.strokeStyle = 'rgba(43, 48, 44, 0.32)';
  g.lineWidth = 1.6;
  g.stroke();
  g.fillStyle = '#5d7a61';
  g.fillRect(x, y, w, 26);
  g.fillStyle = '#eef2ee';
  g.font = '700 12px "Space Mono", monospace';
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  g.fillText('HERBARIUM · LINDSTRÖM FIELD HERBARIUM', x + 10, y + 14);
  g.fillStyle = '#2b302c';
  g.textBaseline = 'top';
  // Latin binomial (italic) wrapped
  g.font = 'italic 600 31px "Cormorant Garamond", Georgia, serif';
  g.fillText(spec.latin, x + 12, y + 34);
  g.font = 'italic 400 18px "Cormorant Garamond", Georgia, serif';
  g.fillStyle = 'rgba(43, 48, 44, 0.72)';
  g.fillText(spec.authority, x + 12, y + 72);
  g.font = '500 13px "Space Mono", monospace';
  g.fillStyle = '#2b302c';
  g.fillText(spec.family, x + 12, y + 98);
  g.fillStyle = 'rgba(43, 48, 44, 0.24)';
  g.fillRect(x + 12, y + 120, w - 24, 1.4);
  g.textBaseline = 'top';
  const rows = [
    ['Loc.', spec.locality],
    ['Alt.', spec.elevation],
    ['Dat.', spec.date],
    ['Leg.', 'S. Lindström'],
  ];
  let yy = y + 128;
  for (const [k, v] of rows) {
    g.font = '700 11px "Space Mono", monospace';
    g.fillStyle = '#8a6d31';
    g.fillText(k, x + 12, yy + 3);
    g.font = '400 18px "Kalam", cursive';
    g.fillStyle = '#2b302c';
    g.fillText(v, x + 48, yy);
    yy += 25;
  }
  g.font = '400 10.5px "Space Mono", monospace';
  g.fillStyle = 'rgba(43, 48, 44, 0.55)';
  g.fillText('det. S. Lindström 2024', x + 12, y + h - 26);
  g.textAlign = 'right';
  g.fillText(spec.no, x + w - 12, y + h - 26);
  g.restore();
}

/* --------------------------------------------------------------- species art */

function artPulsatilla(g, r) {
  const base = [470, 1010];
  // basal rosette — 9 pinnate leaves
  for (let i = 0; i < 9; i += 1) {
    const ang = -Math.PI + 0.34 + (i / 8) * (Math.PI - 0.68) + (r() - 0.5) * 0.08;
    const len = 250 + r() * 70;
    g.save();
    g.translate(base[0], base[1]);
    g.rotate(ang);
    // leaf stalk
    g.strokeStyle = '#5b6f52';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(len * 0.3, -12, len * 0.42, 0);
    g.stroke();
    // leaflets along the upper part
    for (let k = 0; k < 4; k += 1) {
      const px = len * (0.42 + k * 0.12);
      const ll = (78 - k * 12) * (0.8 + r() * 0.3);
      for (const side of [-1, 1]) {
        drawLeaf(g, px + (side < 0 ? -ll * 0.1 : ll * 0.08), 0, ll, ll * 0.26, side * (0.72 + r() * 0.15) + (side < 0 ? 0.25 : -0.25), {
          fillA: '#6d8362', fillB: '#8ba07c', ink: 'rgba(43,48,44,0.66)', lw: 1.8, veins: 2,
        });
      }
    }
    drawLeaf(g, len * 0.42, 0, 96, 26, 0, { fillA: '#6d8362', fillB: '#8ba07c', ink: 'rgba(43,48,44,0.7)', lw: 2, veins: 2 });
    g.restore();
  }
  // main stem & a second flowering stem
  const stem = [[470, 1010], [462, 880], [500, 720], [470, 560], [478, 420]];
  drawStem(g, stem, 10, 6, '#6a7f5e');
  hairStrokes(g, stem, 15, 8, 0.6);
  // involucre bracts under the flower
  for (const side of [-1, 1]) {
    for (let k = 0; k < 3; k += 1) {
      drawLeaf(g, 476, 566, 120 + k * 14, 16, side * (0.7 + k * 0.22), { fillA: '#71865f', fillB: '#8ea07e', lw: 1.8, veins: 1 });
    }
  }
  // nodding violet bell
  drawBell(g, 478, 408, 112, 168, Math.PI + 0.06, {
    cTop: '#8f7bb2', cMid: '#b3a1d0', cLow: '#7a66a2', lw: 2.8,
  });
  // a second, smaller flower on the right
  const stem2 = [[530, 900], [620, 740], [682, 600], [700, 470]];
  drawStem(g, stem2, 8, 5, '#6a7f5e');
  hairStrokes(g, stem2, 13, 8, 0.55);
  drawBell(g, 700, 470, 74, 112, Math.PI - 0.34, { cTop: '#9a86bc', cMid: '#c0b0d8', cLow: '#8370a8', lw: 2.4 });
  // feathery seed head on the left
  const seedC = [300, 470];
  const seedStem = [[452, 800], [380, 640], [322, 520], seedC];
  drawStem(g, seedStem, 6, 4, '#7b8368');
  g.save();
  g.translate(seedC[0], seedC[1]);
  for (let i = 0; i < 46; i += 1) {
    const a = (i / 46) * Math.PI * 2 + r() * 0.2;
    const l = 80 + r() * 80;
    g.strokeStyle = `rgba(95, 106, 92, ${0.35 + r() * 0.4})`;
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(Math.cos(a) * l * 0.5 + (r() - 0.5) * 12, Math.sin(a) * l * 0.5 + (r() - 0.5) * 12, Math.cos(a) * l, Math.sin(a) * l);
    g.stroke();
  }
  g.fillStyle = '#7a8460';
  g.beginPath();
  g.arc(0, 0, 12, 0, Math.PI * 2);
  g.fill();
  g.restore();
  // wash shadow at the base
  g.save();
  g.globalAlpha = 0.16;
  g.fillStyle = '#2b3a2e';
  g.beginPath();
  g.ellipse(470, 1020, 260, 26, 0, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function artLinnaea(g, r) {
  // creeping woody runner from lower-left to centre-right with opposite round leaves
  const runner = [[130, 1080], [260, 1000], [400, 960], [520, 870], [610, 760]];
  drawStem(g, runner, 7, 5, '#6f7c5c');
  for (let i = 0; i < 8; i += 1) {
    const t = i / 7;
    const x = 150 + t * 430;
    const y = 1070 - t * 285 + Math.sin(t * 6) * 14;
    const ll = 72 + (1 - t) * 24;
    for (const side of [-1, 1]) {
      drawLeaf(g, x, y, ll, ll * 0.42, side > 0 ? -0.5 - t * 0.5 : Math.PI + 0.55 + t * 0.5, {
        fillA: '#5f7c60', fillB: '#84a07c', lw: 2, veins: 3, curve: 0.1,
      });
    }
  }
  // fibrous roots under the runner
  g.save();
  g.strokeStyle = 'rgba(112, 96, 70, 0.6)';
  g.lineWidth = 1.7;
  for (let i = 0; i < 16; i += 1) {
    const x = 170 + r() * 380;
    const y = 1040 - r() * 100;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + (r() - 0.5) * 30, y + 30, x + (r() - 0.5) * 50, y + 50 + r() * 40);
    g.stroke();
  }
  g.restore();

  // upright flowering shoots with Y-forks and twin bells
  const shoots = [
    { base: [430, 960], top: [470, 420], spread: 118, scale: 1 },
    { base: [560, 840], top: [640, 520], spread: 84, scale: 0.78 },
    { base: [300, 1000], top: [268, 640], spread: 70, scale: 0.66 },
  ];
  for (const sh of shoots) {
    const [bx, by] = sh.base;
    const [tx, ty] = sh.top;
    drawStem(g, [[bx, by], [(bx + tx) / 2 + 12, (by + ty) / 2 + 30], [tx, ty + 84], [tx, ty]], 5.5 * sh.scale, 4 * sh.scale, '#7a8766');
    // small stem leaves below the fork
    for (let k = 0; k < 2; k += 1) {
      const yy = ty + 150 + k * 70;
      for (const side of [-1, 1]) {
        drawLeaf(g, tx - 6, yy, 50 * sh.scale, 21 * sh.scale, side > 0 ? -0.5 : Math.PI + 0.5, { fillA: '#5f7c60', fillB: '#84a07c', lw: 1.8, veins: 2, curve: 0.1 });
      }
    }
    // the Y fork
    const s = sh.scale;
    g.save();
    g.strokeStyle = '#7a8766';
    g.lineWidth = 4.4 * s;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(tx, ty + 96);
    g.quadraticCurveTo(tx, ty + 44, tx - sh.spread * 0.5, ty);
    g.moveTo(tx, ty + 96);
    g.quadraticCurveTo(tx, ty + 44, tx + sh.spread * 0.5, ty);
    g.stroke();
    g.strokeStyle = INK;
    g.lineWidth = 1.2;
    g.stroke();
    g.restore();
    // two nodding bells
    for (const side of [-1, 1]) {
      g.save();
      g.translate(tx + side * sh.spread * 0.5, ty);
      // tiny pedicel and ovary swelling
      g.fillStyle = '#8e9a6f';
      g.beginPath();
      g.ellipse(0, 10 * s, 11 * s, 15 * s, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = 1.6;
      g.stroke();
      g.restore();
      drawBell(g, tx + side * sh.spread * 0.5, ty + 22 * s, 46 * s, 118 * s, side * 0.16, {
        cTop: '#e4bcc4', cMid: '#f0d8dc', cLow: '#d19aa9', lw: 2.4, hair: true,
      });
      // little calyx lobes at the top of the bell
      g.save();
      g.translate(tx + side * sh.spread * 0.5, ty + 20 * s);
      g.fillStyle = '#7f9166';
      for (const k of [-1, 0, 1]) {
        g.beginPath();
        g.ellipse(k * 12 * s, 2, 7 * s, 12 * s, k * 0.5, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }
  }
  // tiny scale note in pencil
  g.save();
  g.fillStyle = 'rgba(43, 48, 44, 0.55)';
  g.font = '400 22px "Kalam", cursive';
  g.fillText('bells 9 mm — drawn ×4', 120, 745);
  g.strokeStyle = 'rgba(43, 48, 44, 0.4)';
  g.lineWidth = 1.6;
  g.beginPath();
  g.moveTo(118, 786);
  g.lineTo(268, 786);
  g.moveTo(118, 778);
  g.lineTo(118, 794);
  g.moveTo(268, 778);
  g.lineTo(268, 794);
  g.stroke();
  g.restore();
}

function artNymphaea(g, r) {
  // water ripples
  g.save();
  g.strokeStyle = 'rgba(120, 148, 158, 0.35)';
  g.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    g.beginPath();
    g.ellipse(470, 720, 360 + i * 26, 190 + i * 14, -0.06, 0.2 + i * 0.1, Math.PI - 0.3 - i * 0.08);
    g.stroke();
  }
  g.restore();

  // floating pad — big round leaf with a V notch to the left
  g.save();
  g.translate(430, 800);
  g.rotate(-0.1);
  const R = 268;
  const pad = new Path2D();
  pad.moveTo(0, 0);
  pad.arc(0, 0, R, -0.34, Math.PI * 2 - 0.34, false);
  pad.closePath();
  const pg = g.createRadialGradient(-40, -50, 20, 0, 0, R);
  pg.addColorStop(0, '#8aa77c');
  pg.addColorStop(0.6, '#6c8d62');
  pg.addColorStop(1, '#57734f');
  g.fillStyle = pg;
  g.fill(pad);
  g.save();
  g.clip(pad);
  // radial veins
  g.strokeStyle = 'rgba(226, 236, 222, 0.5)';
  g.lineWidth = 2.2;
  for (let i = 0; i < 18; i += 1) {
    const a = -0.34 + 0.16 + (i / 18) * (Math.PI * 2 - 0.32);
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(Math.cos(a + 0.1) * R * 0.5, Math.sin(a + 0.1) * R * 0.5, Math.cos(a) * R, Math.sin(a) * R);
    g.stroke();
    if (i % 3 === 1) {
      g.beginPath();
      g.moveTo(Math.cos(a) * R * 0.55, Math.sin(a) * R * 0.55);
      g.lineTo(Math.cos(a + 0.12) * R * 0.82, Math.sin(a + 0.12) * R * 0.82);
      g.stroke();
    }
  }
  // watercolor blooms
  g.globalAlpha = 0.22;
  g.fillStyle = '#d6e2cf';
  g.beginPath();
  g.ellipse(-60, -80, 110, 70, -0.4, 0, Math.PI * 2);
  g.fill();
  g.globalAlpha = 0.2;
  g.fillStyle = '#2c3d30';
  g.beginPath();
  g.ellipse(90, 110, 130, 80, 0.3, 0, Math.PI * 2);
  g.fill();
  g.restore();
  strokeInk(g, pad, 3.2);
  g.restore();

  // closed bud on a coiled stem, left
  g.save();
  g.strokeStyle = '#6f8a60';
  g.lineWidth = 7;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(300, 960);
  g.quadraticCurveTo(190, 900, 160, 760);
  g.quadraticCurveTo(150, 700, 190, 690);
  g.stroke();
  g.strokeStyle = INK;
  g.lineWidth = 1.4;
  g.stroke();
  // bud petals
  for (let i = 0; i < 5; i += 1) {
    drawPetal(g, 190, 700, 118 - i * 8, 26, -Math.PI / 2 - 0.12 + (i - 2) * 0.13, {
      cBase: '#c4d0cb', cTip: '#eef2ee', edge: '#aab9b4', lw: 2.2, vein: true,
    });
  }
  g.restore();

  // the open flower, top right
  g.save();
  g.translate(640, 470);
  // back ring of petals
  for (let ring = 0; ring < 4; ring += 1) {
    const count = 8 + ring * 2;
    const len = 208 - ring * 36;
    const wid = 54 - ring * 8;
    for (let i = 0; i < count; i += 1) {
      const a = -Math.PI * 0.5 + (i / count) * Math.PI * 2 + (ring % 2) * 0.22 + (r() - 0.5) * 0.06;
      const lift = ring * 0.2;
      drawPetal(g, Math.cos(a) * 14 * ring, Math.sin(a) * 14 * ring, len * (0.94 + r() * 0.1), wid, a, {
        cBase: '#d3ddd9', cTip: '#f6f8f6', edge: '#dbe4e0', ink: 'rgba(43, 48, 44, 0.72)', lw: ring === 0 ? 2.6 : 2.2, vein: true,
      });
      void lift;
    }
  }
  // golden stamen ring
  for (let i = 0; i < 46; i += 1) {
    const a = (i / 46) * Math.PI * 2;
    const rr0 = 18;
    const rr1 = 64 + r() * 16;
    g.strokeStyle = i % 2 ? '#c79a35' : '#e0b64c';
    g.lineWidth = 3.4;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(Math.cos(a) * rr0, Math.sin(a) * rr0);
    g.lineTo(Math.cos(a) * rr1, Math.sin(a) * rr1);
    g.stroke();
    g.fillStyle = '#f0cf66';
    g.beginPath();
    g.arc(Math.cos(a) * rr1, Math.sin(a) * rr1, 4.4, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#b78a2f';
  g.beginPath();
  g.arc(0, 0, 20, 0, Math.PI * 2);
  g.fill();
  g.restore();

  // pencil label of the dissection
  g.save();
  g.fillStyle = 'rgba(43, 48, 44, 0.6)';
  g.font = '400 22px "Kalam", cursive';
  g.fillText('petals in four rows', 742, 770);
  g.strokeStyle = 'rgba(43, 48, 44, 0.4)';
  g.lineWidth = 1.6;
  g.beginPath();
  g.moveTo(760, 780);
  g.quadraticCurveTo(730, 760, 700, 640);
  g.stroke();
  g.restore();
}

function artAconitum(g, r) {
  // tall curving stem
  const stem = [[280, 1050], [330, 900], [400, 720], [470, 520], [540, 320], [600, 170]];
  drawStem(g, stem, 13, 6, '#6e865e');
  // palmate leaves along the lower stem
  const leafAt = [
    [300, 980, 1.05, 250, -2.55], [370, 830, 1.0, 240, -0.5], [450, 650, 0.85, 205, -2.9], [500, 500, 0.7, 170, 0.5],
  ];
  for (const [x, y, s, R, ang] of leafAt) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    // petiole
    g.strokeStyle = '#6e865e';
    g.lineWidth = 7 * s;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(R * 0.36, 0);
    g.stroke();
    g.translate(R * 0.36, 0);
    // five lobes, each a pointed leaflet
    for (let i = 0; i < 5; i += 1) {
      const a = -1.05 + (i / 4) * 2.1;
      const ll = R * 0.72 * (i === 2 ? 1.06 : 0.9);
      drawLeaf(g, 0, 0, ll, ll * 0.3, a, {
        fillA: '#6c8459', fillB: '#8aa275', lw: 2.2, veins: 3, curve: 0.2, ink: 'rgba(43,48,44,0.72)',
      });
    }
    drawLeaf(g, 0, 0, R * 0.4, R * 0.14, Math.PI, { fillA: '#6c8459', fillB: '#8aa275', lw: 2, veins: 2 });
    g.restore();
  }
  // raceme of hooded yellow flowers
  const flowers = [
    [556, 300, 0.9, -0.5], [600, 246, 0.86, 0.35], [520, 356, 0.98, -0.75],
    [628, 200, 0.78, 0.55], [586, 392, 0.94, 0.6], [648, 306, 0.72, 0.3],
    [470, 430, 0.9, -0.95], [676, 250, 0.62, 0.45], [690, 176, 0.5, 0.4], [706, 126, 0.42, 0.3],
  ];
  for (const [x, y, s, lean] of flowers) {
    g.save();
    // pedicel from the stem axis to the flower
    g.strokeStyle = '#7c8f62';
    g.lineWidth = 4.5 * s;
    g.lineCap = 'round';
    const ax = 430 + (y - 200) * 0.28;
    g.beginPath();
    g.moveTo(ax, y + 12);
    g.quadraticCurveTo(ax + 40 * s, y + 4, x, y);
    g.stroke();
    g.restore();

    g.save();
    g.translate(x, y);
    g.rotate(lean);
    // hood: an arching helmet, base at bottom, tip curling forward
    const W = 48 * s;
    const H = 104 * s;
    const path = new Path2D();
    path.moveTo(-W * 0.42, H * 0.1);
    path.bezierCurveTo(-W * 0.9, -H * 0.2, -W * 0.55, -H * 0.82, W * 0.08, -H * 0.96);
    path.bezierCurveTo(W * 0.95, -H * 0.86, W * 1.05, -H * 0.3, W * 0.62, H * 0.12);
    path.quadraticCurveTo(W * 0.2, H * 0.34, -W * 0.42, H * 0.1);
    path.closePath();
    const grad = g.createLinearGradient(-W, -H, W, H * 0.3);
    grad.addColorStop(0, '#e7d27f');
    grad.addColorStop(0.55, '#d4b85c');
    grad.addColorStop(1, '#b99a45');
    g.fillStyle = grad;
    g.fill(path);
    g.save();
    g.clip(path);
    g.strokeStyle = 'rgba(122, 98, 38, 0.4)';
    g.lineWidth = 1.8;
    for (let i = 0; i < 5; i += 1) {
      g.beginPath();
      g.moveTo(-W * 0.2 + i * W * 0.2, H * 0.14);
      g.quadraticCurveTo(-W * 0.1 + i * W * 0.14, -H * 0.4, W * 0.1 + i * W * 0.12, -H * 0.86);
      g.stroke();
    }
    g.globalAlpha = 0.3;
    g.fillStyle = '#fff6cf';
    g.beginPath();
    g.ellipse(W * 0.15, -H * 0.55, W * 0.4, H * 0.26, -0.5, 0, Math.PI * 2);
    g.fill();
    g.restore();
    strokeInk(g, path, 2.6 * s + 0.6);
    // lower lip peeking out
    g.fillStyle = '#e9d98f';
    g.strokeStyle = INK;
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(-W * 0.28, H * 0.06);
    g.quadraticCurveTo(-W * 0.1, H * 0.42, W * 0.3, H * 0.28);
    g.quadraticCurveTo(W * 0.34, H * 0.12, W * 0.2, H * 0.04);
    g.closePath();
    g.fill();
    g.stroke();
    // fine stamens whiskers from the lip
    g.strokeStyle = 'rgba(90, 78, 40, 0.6)';
    g.lineWidth = 1.2;
    for (let i = 0; i < 5; i += 1) {
      g.beginPath();
      g.moveTo(W * 0.06 + i * 4, H * 0.22);
      g.lineTo(W * 0.24 + i * 6, H * 0.46 + (i % 2) * 8);
      g.stroke();
    }
    g.restore();
  }
  // small pencil note
  g.save();
  g.fillStyle = 'rgba(43, 48, 44, 0.58)';
  g.font = '400 22px "Kalam", cursive';
  g.fillText('hood = one sepal', 706, 520);
  g.restore();
}

function artPinguicula(g, r) {
  // rosette of fleshy leaves
  const cx = 440;
  const cy = 870;
  const N = 10;
  for (let i = 0; i < N; i += 1) {
    const a = -Math.PI * 0.5 + 0.38 + (i / (N - 1)) * (Math.PI * 2 - 0.76) + (r() - 0.5) * 0.08;
    const len = (i === 3 || i === 6 ? 230 : 190) + r() * 30;
    g.save();
    g.translate(cx, cy);
    g.rotate(a);
    // upward-curled obovate leaf
    const path = new Path2D();
    const wid = len * 0.3;
    path.moveTo(0, 0);
    path.bezierCurveTo(len * 0.3, -wid * 0.55, len * 0.62, -wid, len * 0.94, -wid * 0.7);
    path.quadraticCurveTo(len * 1.04, 0, len * 0.94, wid * 0.7);
    path.bezierCurveTo(len * 0.62, wid, len * 0.3, wid * 0.55, 0, 0);
    const grad = g.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, '#93ad7c');
    grad.addColorStop(0.6, '#b3c795');
    grad.addColorStop(1, '#d2dfae');
    g.fillStyle = grad;
    g.fill(path);
    g.save();
    g.clip(path);
    g.globalAlpha = 0.35;
    g.fillStyle = '#f3f6e6';
    g.beginPath();
    g.ellipse(len * 0.6, -wid * 0.35, len * 0.3, wid * 0.3, 0, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = 0.25;
    g.fillStyle = '#4c6546';
    g.beginPath();
    g.ellipse(len * 0.55, wid * 0.55, len * 0.34, wid * 0.26, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
    g.strokeStyle = 'rgba(230, 240, 220, 0.75)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(len * 0.05, 0);
    g.quadraticCurveTo(len * 0.5, -wid * 0.12, len * 0.9, 0);
    g.stroke();
    // curled midrib
    g.strokeStyle = 'rgba(101, 124, 82, 0.8)';
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(len * 0.1, 0);
    g.quadraticCurveTo(len * 0.5, wid * 0.1, len * 0.88, -wid * 0.12);
    g.stroke();
    strokeInk(g, path, 2.4);
    // sticky glands along the margin
    g.fillStyle = 'rgba(240, 244, 220, 0.9)';
    for (let k = 0; k < 10; k += 1) {
      const t = 0.25 + k * 0.07;
      for (const side of [-1, 1]) {
        const px = len * t;
        const py = side * wid * 0.62 * Math.sin(Math.PI * t * 0.9);
        g.beginPath();
        g.arc(px, py, 2.2, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.restore();
  }
  // tiny trapped midge on one leaf
  g.save();
  g.translate(cx + 128, cy - 168);
  g.rotate(-0.5);
  g.fillStyle = 'rgba(43, 48, 44, 0.8)';
  g.beginPath();
  g.ellipse(0, 0, 9, 3.6, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgba(43, 48, 44, 0.65)';
  g.lineWidth = 1.2;
  for (const dx of [-4, 3]) {
    g.beginPath();
    g.moveTo(dx, 0);
    g.lineTo(dx - 4, -18);
    g.lineTo(dx - 12, -28);
    g.stroke();
  }
  g.restore();

  // slender scape with nodding violet flower
  const scape = [[440, 870], [446, 740], [472, 600], [520, 470], [560, 400]];
  drawStem(g, scape, 6, 4.5, '#7c8f62');
  // single flower at top, facing viewer, rotated slightly
  g.save();
  g.translate(575, 392);
  g.rotate(0.22);
  // spur behind
  const spur = new Path2D();
  spur.moveTo(-14, -16);
  spur.quadraticCurveTo(-58, -8, -74, 42);
  spur.quadraticCurveTo(-50, 36, -30, 10);
  g.fillStyle = '#6e5aa4';
  g.fill(spur);
  strokeInk(g, spur, 2.4);
  // upper lip: two lobes
  drawPetal(g, 0, 0, 86, 34, -Math.PI / 2 - 0.42, { cBase: '#6f59a8', cTip: '#8b74c4', edge: '#5a488a', lw: 2.4 });
  drawPetal(g, 0, 0, 86, 34, -Math.PI / 2 + 0.42, { cBase: '#6f59a8', cTip: '#8b74c4', edge: '#5a488a', lw: 2.4 });
  // lower lip: three lobes with a pale throat
  drawPetal(g, 0, 4, 92, 40, Math.PI / 2 - 0.72, { cBase: '#7b65b2', cTip: '#9580cc', edge: '#64508f', lw: 2.4 });
  drawPetal(g, 0, 6, 100, 44, Math.PI / 2, { cBase: '#7f68b6', cTip: '#9a85d0', edge: '#64508f', lw: 2.4 });
  drawPetal(g, 0, 4, 92, 40, Math.PI / 2 + 0.72, { cBase: '#7b65b2', cTip: '#9580cc', edge: '#64508f', lw: 2.4 });
  // white palate with yellow-green spots
  g.fillStyle = '#eef0ea';
  g.beginPath();
  g.ellipse(0, 22, 22, 16, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = INK;
  g.lineWidth = 1.8;
  g.stroke();
  g.fillStyle = '#c9c35e';
  for (const [dx, dy] of [[-8, 18], [0, 24], [8, 18], [0, 14]]) {
    g.beginPath();
    g.arc(dx, dy, 3.4, 0, Math.PI * 2);
    g.fill();
  }
  // throat hairs
  g.strokeStyle = 'rgba(240, 240, 230, 0.8)';
  g.lineWidth = 1.4;
  for (const dx of [-26, -18, 18, 26]) {
    g.beginPath();
    g.moveTo(dx, 6);
    g.lineTo(dx * 1.15, 24);
    g.stroke();
  }
  g.restore();
  // calyx under the flower
  g.save();
  g.translate(560, 398);
  g.fillStyle = '#7f9166';
  for (const k of [-1, 0, 1]) {
    g.beginPath();
    g.ellipse(k * 11, 0, 7, 15, k * 0.4, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();

  // root sketch below the rosette
  g.save();
  g.strokeStyle = 'rgba(112, 96, 70, 0.65)';
  g.lineWidth = 1.8;
  for (let i = 0; i < 9; i += 1) {
    const x = 440 + (i - 4) * 9;
    g.beginPath();
    g.moveTo(x, 875);
    g.quadraticCurveTo(x + (r() - 0.5) * 40, 940, x + (r() - 0.5) * 70, 1000 + r() * 30);
    g.stroke();
  }
  g.restore();
}

function artCypripedium(g, r) {
  // main stem
  const stem = [[360, 1080], [380, 900], [420, 700], [470, 500], [500, 360]];
  drawStem(g, stem, 11, 7, '#6d875c');
  // broad pleated leaves in two ranks
  const leaves = [
    [372, 960, 0.86, -2.95], [388, 880, 0.9, -0.2], [404, 780, 0.84, -2.85], [430, 680, 0.78, -0.28], [452, 580, 0.7, -2.7],
  ];
  for (const [x, y, s, ang] of leaves) {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    const len = 300 * s;
    const wid = 88 * s;
    const path = new Path2D();
    path.moveTo(0, 0);
    path.bezierCurveTo(len * 0.25, -wid * 1.05, len * 0.8, -wid * 0.95, len, 0);
    path.bezierCurveTo(len * 0.8, wid * 0.95, len * 0.25, wid * 1.05, 0, 0);
    const grad = g.createLinearGradient(0, -wid, len, wid);
    grad.addColorStop(0, '#69855a');
    grad.addColorStop(0.55, '#86a271');
    grad.addColorStop(1, '#9cb684');
    g.fillStyle = grad;
    g.fill(path);
    // pleats
    g.save();
    g.clip(path);
    g.strokeStyle = 'rgba(230, 240, 216, 0.55)';
    g.lineWidth = 2;
    for (let i = -5; i <= 5; i += 1) {
      g.beginPath();
      g.moveTo(len * 0.03, 0);
      g.quadraticCurveTo(len * 0.5, i * wid * 0.16, len * 0.97, i * wid * 0.05);
      g.stroke();
    }
    g.globalAlpha = 0.25;
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.ellipse(len * 0.5, -wid * 0.4, len * 0.34, wid * 0.3, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
    strokeInk(g, path, 2.8);
    g.restore();
  }

  // the flower: maroon twisting sepals & petals behind a yellow slipper
  const fx = 520;
  const fy = 360;
  g.save();
  g.translate(fx, fy);
  // dorsal sepal — upright, pointed, maroon
  {
    const path = new Path2D();
    path.moveTo(0, 10);
    path.bezierCurveTo(-54, -30, -86, -150, 4, -238);
    path.bezierCurveTo(92, -150, 58, -30, 10, 10);
    const grad = g.createLinearGradient(0, -238, 0, 10);
    grad.addColorStop(0, '#7f3a34');
    grad.addColorStop(0.5, '#6c2c2c');
    grad.addColorStop(1, '#4d1f22');
    g.fillStyle = grad;
    g.fill(path);
    g.save();
    g.clip(path);
    g.strokeStyle = 'rgba(226, 168, 90, 0.5)';
    g.lineWidth = 2.2;
    for (let i = -4; i <= 4; i += 1) {
      g.beginPath();
      g.moveTo(i * 5, 6);
      g.quadraticCurveTo(i * 16, -110, i * 6, -226);
      g.stroke();
    }
    g.restore();
    strokeInk(g, path, 3);
  }
  // two twisting lateral petals
  for (const side of [-1, 1]) {
    const path = new Path2D();
    path.moveTo(side * 12, -6);
    path.bezierCurveTo(side * 96, -84, side * 200, -70, side * 262, -8);
    path.bezierCurveTo(side * 292, 26, side * 250, 58, side * 238, 44);
    path.bezierCurveTo(side * 214, 66, side * 200, 26, side * 176, 8);
    path.bezierCurveTo(side * 120, -22, side * 62, 4, side * 14, 16);
    path.closePath();
    const grad = g.createLinearGradient(side * 20, -60, side * 280, 30);
    grad.addColorStop(0, '#7a332f');
    grad.addColorStop(0.6, '#6b2a2b');
    grad.addColorStop(1, '#40191d');
    g.fillStyle = grad;
    g.fill(path);
    g.save();
    g.clip(path);
    g.strokeStyle = 'rgba(230, 176, 96, 0.45)';
    g.lineWidth = 2;
    for (let i = 0; i < 4; i += 1) {
      g.beginPath();
      g.moveTo(side * 24, 2);
      g.quadraticCurveTo(side * (120 + i * 10), -44 + i * 16, side * (250 - i * 6), -4 + i * 10);
      g.stroke();
    }
    g.restore();
    strokeInk(g, path, 2.8);
  }
  // staminode — small pale shield above the opening
  {
    g.fillStyle = '#e7dc9c';
    g.strokeStyle = INK;
    g.lineWidth = 2.2;
    g.beginPath();
    g.ellipse(0, 20, 26, 20, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = '#b99a45';
    g.beginPath();
    g.arc(0, 20, 6, 0, Math.PI * 2);
    g.fill();
  }
  // the slipper labellum — a deep butter-yellow pouch
  {
    const path = new Path2D();
    path.moveTo(-40, 24);
    path.bezierCurveTo(-98, 44, -114, 130, -62, 178);
    path.bezierCurveTo(-16, 216, 62, 216, 102, 174);
    path.bezierCurveTo(150, 126, 132, 42, 74, 24);
    path.quadraticCurveTo(28, 44, -2, 42);
    path.quadraticCurveTo(-24, 40, -40, 24);
    path.closePath();
    const grad = g.createRadialGradient(-10, 70, 10, 20, 110, 150);
    grad.addColorStop(0, '#f2d777');
    grad.addColorStop(0.5, '#ddb955');
    grad.addColorStop(1, '#a9832f');
    g.fillStyle = grad;
    g.fill(path);
    g.save();
    g.clip(path);
    // pouch shading & faint maroon speckle inside
    g.globalAlpha = 0.5;
    g.fillStyle = '#7a5320';
    g.beginPath();
    g.ellipse(24, 60, 54, 22, 0.06, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = 0.4;
    g.strokeStyle = '#8a6226';
    g.lineWidth = 2.4;
    for (const k of [-0.5, -0.1, 0.3]) {
      g.beginPath();
      g.moveTo(k * 60, 46);
      g.quadraticCurveTo(k * 90 + 12, 120, k * 70 + 6, 190);
      g.stroke();
    }
    g.globalAlpha = 0.35;
    g.fillStyle = '#fff3c2';
    g.beginPath();
    g.ellipse(-26, 100, 34, 52, -0.2, 0, Math.PI * 2);
    g.fill();
    g.restore();
    strokeInk(g, path, 3.2);
    // opening rim
    g.strokeStyle = 'rgba(92, 54, 26, 0.7)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(-40, 26);
    g.quadraticCurveTo(-2, 48, 28, 44);
    g.quadraticCurveTo(56, 42, 74, 26);
    g.stroke();
  }
  g.restore();

  // second bud stem behind, with a closed bud
  const stem2 = [[470, 640], [610, 520], [690, 430]];
  drawStem(g, stem2, 7, 5, '#6d875c');
  for (const side of [-1, 1]) {
    drawLeaf(g, 596, 540, 110, 30, side > 0 ? 0.5 : Math.PI - 0.5, { fillA: '#69855a', fillB: '#86a271', lw: 2, veins: 3 });
  }
  g.save();
  g.translate(700, 424);
  g.rotate(0.5);
  g.fillStyle = '#6c2c2c';
  g.beginPath();
  g.ellipse(0, -36, 20, 46, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = INK;
  g.lineWidth = 2.4;
  g.stroke();
  g.fillStyle = '#d3b454';
  g.beginPath();
  g.ellipse(0, 12, 24, 34, 0, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  g.restore();

  // survey note in pencil
  g.save();
  g.fillStyle = 'rgba(43, 48, 44, 0.6)';
  g.font = '400 22px "Kalam", cursive';
  g.fillText('drawn on site — not picked', 130, 250);
  g.restore();
}

/* -------------------------------------------------------------- sheet build */

export function makeSheet(index) {
  const spec = SPECIMENS[index];
  const seed = 1690 + index * 17;
  const r = rng(seed);
  const c = makeCanvas(SHEET_W, SHEET_H);
  const g = c.getContext('2d');

  paintParchment(g, seed);
  g.save();
  // specimen is clipped softly inside the plate rule
  roundRect(g, 58, 58, SHEET_W - 116, SHEET_H - 116, 4);
  g.clip();
  switch (spec.id) {
    case 'pulsatilla-vernalis': artPulsatilla(g, r); break;
    case 'linnaea-borealis': artLinnaea(g, r); break;
    case 'nymphaea-candida': artNymphaea(g, r); break;
    case 'aconitum-lycoctonum': artAconitum(g, r); break;
    case 'pinguicula-vulgaris': artPinguicula(g, r); break;
    case 'cypripedium-calceolus': artCypripedium(g, r); break;
    default: artPulsatilla(g, r);
  }
  g.restore();

  paintStamp(g, 888, 168, 74, -0.14, `SL·26`, 0.5);
  paintCornerMarks(g, spec, index);
  paintLabel(g, spec);

  // linen mounting strips across the stem (drawn last, on top of the art)
  paintMountingStrips(g, [
    [452, 950, 150, -0.06],
    [468, 690, 124, 0.04],
    [470, 470, 112, -0.02],
    [430, 820 + 90, 132, 0.04],
  ]);

  return c;
}

// Small paper swatch for panels: returns a data URL (used by the specimens list rows).
export function sheetSwatch(index) {
  const c = makeSheet(index);
  const small = makeCanvas(96, 132);
  small.getContext('2d').drawImage(c, 0, 0, 96, 132);
  return small.toDataURL('image/jpeg', 0.82);
}

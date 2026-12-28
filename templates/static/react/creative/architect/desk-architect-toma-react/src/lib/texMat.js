// The desk itself: a Blueprint-Slate self-healing cutting mat lying on a darker desk,
// printed with a cyan-blue grid, ruler borders, angle guides and stencil annotations
// next to each prop. One canvas texture, regenerated only when the orientation changes.
import { makeCanvas, rng, roundRect, addGrain } from './canvas.js';
import { PALETTE, DESK_MAT, LAYOUT } from './layout.js';

export const DESK_PLANE = { w: 22.4, d: 14.9 };

export function makeMatTexture(portrait) {
  const CW = 2048;
  const k = CW / DESK_PLANE.w; // px per world unit
  const CH = Math.round(DESK_PLANE.d * k);
  const c = makeCanvas(CW, CH);
  const g = c.getContext('2d');
  const r = rng(1650);

  const toX = (wx) => (wx + DESK_PLANE.w / 2) * k;
  const toY = (wz) => (wz + DESK_PLANE.d / 2) * k;

  /* ---- outer desk: deep slate with long grain and a soft pool of light ---- */
  g.fillStyle = PALETTE.outerDesk;
  g.fillRect(0, 0, CW, CH);
  for (let i = 0; i < 150; i += 1) {
    const y = r() * CH;
    g.strokeStyle = r() > 0.5 ? 'rgba(120,160,200,0.028)' : 'rgba(0,0,0,0.10)';
    g.lineWidth = 1 + r() * 2.4;
    g.beginPath();
    g.moveTo(0, y);
    for (let x = 0; x <= CW; x += 160) g.lineTo(x, y + (r() - 0.5) * 5);
    g.stroke();
  }
  const lg = g.createRadialGradient(CW * 0.46, CH * 0.42, 80, CW * 0.5, CH * 0.5, CW * 0.62);
  lg.addColorStop(0, 'rgba(70,110,150,0.16)');
  lg.addColorStop(1, 'rgba(4,10,18,0.42)');
  g.fillStyle = lg;
  g.fillRect(0, 0, CW, CH);

  /* ---- the cutting mat (rounded, clipped) ---- */
  const mx = toX(-DESK_MAT.w / 2);
  const my = toY(-DESK_MAT.d / 2);
  const mw = DESK_MAT.w * k;
  const mh = DESK_MAT.d * k;
  const rad = DESK_MAT.r * k;

  // mat drop shadow onto the desk
  g.save();
  g.shadowColor = 'rgba(0,0,0,0.55)';
  g.shadowBlur = 26;
  g.shadowOffsetY = 9;
  roundRect(g, mx, my, mw, mh, rad);
  g.fillStyle = PALETTE.desk;
  g.fill();
  g.restore();

  g.save();
  roundRect(g, mx, my, mw, mh, rad);
  g.clip();

  // base with gentle mottling so the slate never reads as a flat fill
  g.fillStyle = PALETTE.desk;
  g.fillRect(mx, my, mw, mh);
  for (let i = 0; i < 46; i += 1) {
    const x = mx + r() * mw;
    const y = my + r() * mh;
    const rr = (0.08 + r() * 0.24) * mw;
    const rg = g.createRadialGradient(x, y, 0, x, y, rr);
    rg.addColorStop(0, r() > 0.45 ? 'rgba(58,98,138,0.10)' : 'rgba(6,14,24,0.16)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }

  // self-healing scuffs & old knife cuts
  g.save();
  for (let i = 0; i < 46; i += 1) {
    const x = mx + r() * mw;
    const y = my + r() * mh;
    const a = r() * Math.PI;
    const l = (0.12 + r() * 0.5) * k;
    g.strokeStyle = r() > 0.4 ? 'rgba(150,195,225,0.075)' : 'rgba(4,10,18,0.24)';
    g.lineWidth = 1 + r() * 1.4;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  // eraser smudges
  for (let i = 0; i < 7; i += 1) {
    const x = mx + r() * mw;
    const y = my + r() * mh;
    const rr = (0.35 + r() * 0.55) * k;
    const sg = g.createRadialGradient(x, y, 0, x, y, rr);
    sg.addColorStop(0, 'rgba(180,205,225,0.045)');
    sg.addColorStop(1, 'rgba(180,205,225,0)');
    g.fillStyle = sg;
    g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
  }
  g.restore();

  /* ---- cutting grid ---- */
  const border = 0.44; // world units reserved for the ruler band
  const gx0 = toX(-DESK_MAT.w / 2 + border);
  const gx1 = toX(DESK_MAT.w / 2 - border);
  const gy0 = toY(-DESK_MAT.d / 2 + border);
  const gy1 = toY(DESK_MAT.d / 2 - border);

  g.save();
  g.beginPath();
  g.rect(gx0, gy0, gx1 - gx0, gy1 - gy0);
  g.clip();

  // fine 0.5-unit lines
  g.lineWidth = 1.25;
  g.strokeStyle = 'rgba(40,84,124,0.62)';
  g.beginPath();
  for (let x = -DESK_MAT.w / 2 + border; x <= DESK_MAT.w / 2 - border + 0.001; x += 0.5) {
    if (Math.abs(x / 2 - Math.round(x / 2)) < 0.01) continue;
    g.moveTo(toX(x), gy0);
    g.lineTo(toX(x), gy1);
  }
  for (let z = -DESK_MAT.d / 2 + border; z <= DESK_MAT.d / 2 - border + 0.001; z += 0.5) {
    if (Math.abs(z / 2 - Math.round(z / 2)) < 0.01) continue;
    g.moveTo(gx0, toY(z));
    g.lineTo(gx1, toY(z));
  }
  g.stroke();

  // bold 2-unit lines
  g.lineWidth = 2.2;
  g.strokeStyle = 'rgba(58,112,158,0.88)';
  g.beginPath();
  for (let x = -8; x <= 8; x += 2) {
    g.moveTo(toX(x), gy0);
    g.lineTo(toX(x), gy1);
  }
  for (let z = -4; z <= 4; z += 2) {
    g.moveTo(gx0, toY(z));
    g.lineTo(gx1, toY(z));
  }
  g.stroke();

  // tiny cross ticks at major intersections
  g.strokeStyle = 'rgba(130,182,220,0.55)';
  g.lineWidth = 1.6;
  g.beginPath();
  for (let x = -8; x <= 8; x += 2) {
    for (let z = -4; z <= 4; z += 2) {
      const px = toX(x);
      const py = toY(z);
      g.moveTo(px - 6, py);
      g.lineTo(px + 6, py);
      g.moveTo(px, py - 6);
      g.lineTo(px, py + 6);
    }
  }
  g.stroke();

  // angle guides fanning from the bottom-left grid corner
  const ax = gx0;
  const ay = gy1;
  g.lineWidth = 1.5;
  for (const deg of [15, 30, 45, 60, 75]) {
    const a = (deg * Math.PI) / 180;
    g.strokeStyle = deg === 45 ? 'rgba(112,170,212,0.55)' : 'rgba(88,144,186,0.34)';
    g.setLineDash(deg === 45 ? [] : [10, 7]);
    g.beginPath();
    g.moveTo(ax, ay);
    g.lineTo(ax + Math.cos(a) * (gx1 - gx0), ay - Math.sin(a) * (gy1 - gy0));
    g.stroke();
  }
  g.setLineDash([]);
  // protractor arc around that corner
  g.strokeStyle = 'rgba(104,160,200,0.4)';
  g.lineWidth = 1.5;
  for (const rr of [1.9 * k, 3.8 * k]) {
    g.beginPath();
    g.arc(ax, ay, rr, -Math.PI / 2, 0);
    g.stroke();
  }
  g.restore();

  /* ---- ruler borders ---- */
  g.strokeStyle = 'rgba(95,150,192,0.7)';
  g.lineWidth = 2;
  g.strokeRect(gx0, gy0, gx1 - gx0, gy1 - gy0);

  g.fillStyle = 'rgba(158,200,228,0.86)';
  g.textBaseline = 'middle';
  g.font = '500 15px "JetBrains Mono", monospace';
  const tickTop = toY(-DESK_MAT.d / 2) + 6;
  const tickBot = toY(DESK_MAT.d / 2) - 6;
  const tickLeft = toX(-DESK_MAT.w / 2) + 6;
  const tickRight = toX(DESK_MAT.w / 2) - 6;
  g.strokeStyle = 'rgba(140,186,218,0.7)';
  g.lineWidth = 1.5;
  g.beginPath();
  for (let i = -8; i <= 8.001; i += 0.5) {
    const px = toX(i);
    if (px < gx0 - 1 || px > gx1 + 1) continue;
    const major = Math.abs(i % 2) < 0.01;
    const half = Math.abs(i % 1) < 0.01;
    const len = major ? 0.18 * k : half ? 0.12 * k : 0.07 * k;
    g.moveTo(px, gy0); g.lineTo(px, gy0 - len);
    g.moveTo(px, gy1); g.lineTo(px, gy1 + len);
  }
  for (let i = -4; i <= 4.001; i += 0.5) {
    const py = toY(i);
    if (py < gy0 - 1 || py > gy1 + 1) continue;
    const major = Math.abs(i % 2) < 0.01;
    const half = Math.abs(i % 1) < 0.01;
    const len = major ? 0.18 * k : half ? 0.12 * k : 0.07 * k;
    g.moveTo(gx0, py); g.lineTo(gx0 - len, py);
    g.moveTo(gx1, py); g.lineTo(gx1 + len, py);
  }
  g.stroke();
  g.textAlign = 'center';
  for (let i = -8; i <= 8; i += 2) {
    g.fillText(String(Math.abs(i) * 10).padStart(2, '0'), toX(i), tickTop + 7);
    g.fillText(String(Math.abs(i) * 10).padStart(2, '0'), toX(i), tickBot - 7);
  }
  for (let i = -4; i <= 4; i += 2) {
    g.fillText(String(Math.abs(i) * 10).padStart(2, '0'), tickLeft + 16, toY(i));
    g.fillText(String(Math.abs(i) * 10).padStart(2, '0'), tickRight - 16, toY(i));
  }

  // printed mat legend along the bottom border
  g.font = '500 14px "JetBrains Mono", monospace';
  g.fillStyle = 'rgba(130,176,208,0.8)';
  g.textAlign = 'left';
  g.fillText('KAGAWA ATELIER  ·  CUTTING MAT 600 × 900  ·  TK-26-165', gx0 + 4, toY(DESK_MAT.d / 2 - border / 2) + 1);
  g.textAlign = 'right';
  g.fillText('SELF-HEALING  ·  BLUEPRINT SLATE', gx1 - 4, toY(-DESK_MAT.d / 2 + border / 2) + 1);

  /* ---- stencil annotations next to every prop (follow the active layout) ---- */
  const L = LAYOUT;
  const P = {
    bundle: portrait ? L.bundlePortrait : L.bundle,
    model: portrait ? L.modelPortrait : L.model,
    vellum: portrait ? L.vellumPortrait : L.vellum,
    tools: portrait ? L.toolsPortrait : L.tools,
    card: portrait ? L.cardPortrait : L.card,
    lamp: portrait ? L.lampPortrait : L.lamp,
  };
  const label = (text, wx, wz, align = 'center') => {
    g.save();
    g.font = '600 20px "JetBrains Mono", monospace';
    g.fillStyle = 'rgba(150,196,224,0.62)';
    g.textAlign = align;
    g.textBaseline = 'middle';
    g.fillText(text, toX(wx), toY(wz));
    g.restore();
  };
  const tick = (wx, wz) => {
    g.save();
    g.strokeStyle = 'rgba(150,196,224,0.62)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(toX(wx), toY(wz));
    g.lineTo(toX(wx), toY(wz) + 0.14 * k);
    g.stroke();
    g.restore();
  };
  const vlabel = (text, wx, wz) => {
    g.save();
    g.translate(toX(wx), toY(wz));
    g.rotate(-Math.PI / 2);
    g.font = '600 20px "JetBrains Mono", monospace';
    g.fillStyle = 'rgba(150,196,224,0.62)';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, 0, 0);
    g.restore();
  };
  if (!portrait) {
    vlabel('BLUEPRINTS', P.bundle.x - 1.66, P.bundle.z);
    tick(P.model.x, 1.78); label('SCALE MODEL', P.model.x, 1.99);
    tick(P.vellum.x, -0.56); label('PRACTICE + AWARDS', P.vellum.x, -0.33);
    tick(P.tools.x, 3.86); label('SPECS + TOOLS', P.tools.x, 4.07);
    tick(P.card.x, 3.94); label('REDLINE CONTACT', P.card.x, 4.15);
    label('LAMP', P.lamp.x, -4.24);
  } else {
    tick(P.model.x + 0.5, 0.86); label('SCALE MODEL', P.model.x + 0.5, 1.05);
    vlabel('PRACTICE + AWARDS', P.vellum.x - P.vellum.w / 2 - 0.25, P.vellum.z);
    label('SPECS + TOOLS', P.tools.x, 3.8);
    vlabel('REDLINE CONTACT', P.card.x + P.card.w / 2 + 0.26, P.card.z);
    label('LAMP', P.lamp.x - 0.55, P.lamp.z + 0.76);
  }

  g.restore(); // end mat clip

  // mat edge highlight
  g.save();
  roundRect(g, mx + 1, my + 1, mw - 2, mh - 2, rad);
  g.strokeStyle = 'rgba(150,195,230,0.22)';
  g.lineWidth = 2.5;
  g.stroke();
  g.restore();

  addGrain(g, CW, CH, 5, 165);
  return c;
}

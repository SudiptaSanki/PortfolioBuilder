// Procedural Canvas 2D textures for Leo Vance's risograph studio desk. Everything is drawn
// here — no photographs, no external images. Seeded with mulberry32 so every load is identical.
import { cv, tex, rng, rrect, speckle, brushed, spacedText, TAU, clamp } from './util.js';
import { PLATES, DRUMS, PERSON } from '../data/riso.js';
import { paintPlate, INK } from './plates.js';

const DISPLAY = '"Bricolage Grotesque", "Arial Black", sans-serif';
const SANS = '"Instrument Sans", system-ui, sans-serif';
const MONO = '"Commit Mono", ui-monospace, monospace';

const SLATE = '#21252C';
const SLATE_2 = '#2a3038';
const PAPER = '#F1F3F2';
const PINK = '#FF48B0';
const BLUE = '#0078BF';
const YELLOW = '#FFE800';
const GREEN = '#00A95C';
const WHITE = '#F1F3F2';

function mk(w, h, draw) {
  const { c, g } = cv(w, h);
  draw(g, w, h);
  return c;
}

function lin(g, x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  return gr;
}
function rad(g, x0, y0, r0, x1, y1, r1, stops) {
  const gr = g.createRadialGradient(x0, y0, r0, x1, y1, r1);
  stops.forEach(([o, col]) => gr.addColorStop(o, col));
  return gr;
}

/* ------------------------------------------------------------------ desk (studio cutting slate) */

function makeDesk() {
  return mk(2048, 1280, (g, W, H) => {
    g.fillStyle = SLATE;
    g.fillRect(0, 0, W, H);
    const rnd = rng(8101);
    // broad vinyl mottling
    for (let i = 0; i < 42; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      const r = 160 + rnd() * 340;
      const dark = rnd() > 0.5;
      g.fillStyle = rad(g, x, y, 0, x, y, r, [
        [0, dark ? 'rgba(12,15,20,0.34)' : 'rgba(52,62,76,0.24)'],
        [1, 'rgba(0,0,0,0)'],
      ]);
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    // faint printed grid (every 64px) — reads as a slate cutting surface
    g.strokeStyle = 'rgba(160,180,200,0.045)';
    g.lineWidth = 1.5;
    for (let x = 0; x <= W; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // mineral speckle
    for (let i = 0; i < 9000; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      const s = 0.7 + rnd() * rnd() * 2.4;
      const k = rnd();
      const col = k < 0.6 ? '205,215,225' : k < 0.85 ? '140,152,168' : k < 0.94 ? '255,72,176' : '0,120,191';
      g.fillStyle = `rgba(${col},${(0.02 + rnd() * 0.07).toFixed(3)})`;
      g.beginPath();
      g.arc(x, y, s, 0, TAU);
      g.fill();
    }
    // blade scars — long, slightly lighter cuts
    for (let i = 0; i < 90; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      const a = rnd() * TAU;
      const len = 20 + rnd() * 130;
      g.strokeStyle = rnd() > 0.4 ? `rgba(210,222,232,${(0.04 + rnd() * 0.09).toFixed(3)})` : `rgba(8,10,14,${(0.25 + rnd() * 0.3).toFixed(3)})`;
      g.lineWidth = 0.8 + rnd() * 1.4;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
      g.stroke();
    }
    // inky smudges away from the centre
    const smudges = [
      [300, 240, 120, '255,72,176'], [1700, 210, 140, '0,120,191'], [1620, 1080, 150, '255,232,0'],
      [330, 1060, 130, '255,72,176'], [980, 120, 100, '0,120,191'], [1060, 1160, 120, '255,232,0'],
      [520, 640, 90, '0,120,191'], [1880, 640, 100, '255,72,176'],
    ];
    smudges.forEach(([x, y, r, rgb]) => {
      g.fillStyle = rad(g, x, y, 0, x, y, r, [[0, `rgba(${rgb},0.16)`], [0.55, `rgba(${rgb},0.06)`], [1, `rgba(${rgb},0)`]]);
      g.fillRect(x - r, y - r, r * 2, r * 2);
      for (let k = 0; k < 26; k += 1) {
        const a = rnd() * TAU;
        const d = rnd() * r * 0.75;
        g.fillStyle = `rgba(${rgb},${(0.08 + rnd() * 0.16).toFixed(3)})`;
        g.beginPath();
        g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 1.5 + rnd() * 5, 0, TAU);
        g.fill();
      }
    });
    brushed(g, 0, 0, W, H, 360, rnd, { light: 'rgba(200,214,226,', dark: 'rgba(4,6,9,', aMin: 0.008, aMax: 0.03, maxLen: 0.2 });
    // edge vignette
    g.fillStyle = rad(g, W / 2, H / 2, H * 0.34, W / 2, H / 2, H * 0.86, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(5,7,11,0.6)']]);
    g.fillRect(0, 0, W, H);
  });
}

/* ------------------------------------------------------------------ cutting mat under the lightbox */

function makeMat() {
  // 9.3 × 5.75 world → 1536 × 950 (165 px / world unit)
  return mk(1536, 950, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#2c323b'], [0.5, '#282e36'], [1, '#232830']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(8102);
    speckle(g, 0, 0, W, H, 4200, rnd, { light: 'rgba(215,228,238,', dark: 'rgba(8,10,14,', aMin: 0.015, aMax: 0.05, size: 1.3 });
    // printed border
    const M = 24;
    g.strokeStyle = 'rgba(190,205,218,0.34)';
    g.lineWidth = 3;
    rrect(g, M, M, W - M * 2, H - M * 2, 18);
    g.stroke();
    // 0.5-unit grid
    const cell = 82.5;
    g.strokeStyle = 'rgba(190,205,218,0.13)';
    g.lineWidth = 1.5;
    for (let i = 1; i < 18; i += 1) {
      const x = i * cell;
      g.beginPath(); g.moveTo(x, M + 6); g.lineTo(x, H - M - 6); g.stroke();
    }
    for (let j = 1; j < 11; j += 1) {
      const y = j * cell;
      g.beginPath(); g.moveTo(M + 6, y); g.lineTo(W - M - 6, y); g.stroke();
    }
    // accent grid every 2 units
    g.strokeStyle = 'rgba(190,205,218,0.26)';
    g.lineWidth = 2.2;
    for (let i = 0; i < 18; i += 4) {
      const x = i * cell;
      g.beginPath(); g.moveTo(x, M + 6); g.lineTo(x, H - M - 6); g.stroke();
    }
    for (let j = 0; j < 11; j += 4) {
      const y = j * cell;
      g.beginPath(); g.moveTo(M + 6, y); g.lineTo(W - M - 6, y); g.stroke();
    }
    // ruler ticks along the top edge
    g.fillStyle = 'rgba(200,214,226,0.5)';
    g.font = `400 17px ${MONO}`;
    g.textAlign = 'center';
    for (let i = 0; i <= 36; i += 1) {
      const x = M + 16 + i * ((W - M * 2 - 32) / 36);
      const h = i % 4 === 0 ? 16 : 8;
      g.fillRect(x, M + 4, 1.6, h);
      if (i % 4 === 0 && i > 0 && i < 36) g.fillText(String(i / 4), x, M + 40);
    }
    // angle guides from the bottom-left corner
    g.strokeStyle = 'rgba(255,72,176,0.24)';
    g.lineWidth = 2;
    [30, 45, 60].forEach((deg) => {
      const a = (deg * Math.PI) / 180;
      g.beginPath();
      g.moveTo(M + 30, H - M - 30);
      g.lineTo(M + 30 + Math.cos(a) * 760, H - M - 30 - Math.sin(a) * 760);
      g.stroke();
    });
    // printed captions
    g.fillStyle = 'rgba(214,226,236,0.52)';
    g.font = `700 20px ${MONO}`;
    g.textAlign = 'left';
    spacedText(g, 'VANCE PRESS · CUTTING MAT A2 · STUDIO 214', M + 28, H - M - 20, 2.4);
    g.textAlign = 'right';
    g.font = `400 18px ${MONO}`;
    g.fillStyle = 'rgba(214,226,236,0.42)';
    spacedText(g, 'SELF-HEALING 3 mm · KEEP BLADES SHARP', W - M - 28, M + 40, 1.8, 'right');
    // corner registration crosses in the three inks
    const cross = (x, y, col, s = 22, lw = 4) => {
      g.strokeStyle = col;
      g.lineWidth = lw;
      g.beginPath();
      g.moveTo(x - s, y); g.lineTo(x + s, y);
      g.moveTo(x, y - s); g.lineTo(x, y + s);
      g.stroke();
    };
    cross(M + 76, M + 92, 'rgba(255,232,0,0.8)');
    cross(M + 82, M + 98, 'rgba(255,72,176,0.8)');
    cross(M + 79, M + 95, 'rgba(0,120,191,0.85)');
    cross(W - M - 76, M + 92, 'rgba(255,232,0,0.8)');
    cross(W - M - 82, M + 98, 'rgba(255,72,176,0.8)');
    cross(W - M - 79, M + 95, 'rgba(0,120,191,0.85)');
    // cut scars
    for (let i = 0; i < 46; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      const a = rnd() * TAU;
      const len = 18 + rnd() * 90;
      g.strokeStyle = `rgba(220,232,242,${(0.05 + rnd() * 0.1).toFixed(3)})`;
      g.lineWidth = 1 + rnd();
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
      g.stroke();
    }
    // ink test dabs on the right margin
    [PINK, BLUE, YELLOW, GREEN].forEach((col, i) => {
      g.fillStyle = col;
      g.globalAlpha = 0.72;
      g.beginPath();
      g.ellipse(W - M - 44, 250 + i * 54, 20, 15, 0.3, 0, TAU);
      g.fill();
      g.globalAlpha = 1;
    });
    // edge vignette
    g.fillStyle = rad(g, W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.86, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(6,8,12,0.34)']]);
    g.fillRect(0, 0, W, H);
  });
}

/* ------------------------------------------------------------------ lightbox glass top */

function makeLightboxTop() {
  // 5.8 × 4.3 world → 1536 × 1140 (265 px / unit)
  return mk(1536, 1140, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#f4f6f6'], [0.5, '#e9edee'], [1, '#dfe5e7']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(8103);
    // frosted diffuser mottling
    for (let i = 0; i < 26; i += 1) {
      const x = rnd() * W;
      const y = rnd() * H;
      const r = 120 + rnd() * 260;
      g.fillStyle = rad(g, x, y, 0, x, y, r, [[0, `rgba(${rnd() > 0.5 ? '255,255,255' : '150,170,180'},0.18)`], [1, 'rgba(0,0,0,0)']]);
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    speckle(g, 0, 0, W, H, 3200, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(90,110,125,', aMin: 0.015, aMax: 0.045, size: 1.2 });
    // LED-lit inner border
    const M = 20;
    g.strokeStyle = 'rgba(0,120,191,0.5)';
    g.lineWidth = 5;
    rrect(g, M, M, W - M * 2, H - M * 2, 22);
    g.stroke();
    g.strokeStyle = 'rgba(0,120,191,0.22)';
    g.lineWidth = 2;
    rrect(g, M + 12, M + 12, W - M * 2 - 24, H - M * 2 - 24, 16);
    g.stroke();

    // grid: 0.25 world
    const cell = 265 / 4;
    g.strokeStyle = 'rgba(0,120,191,0.13)';
    g.lineWidth = 1.4;
    for (let x = cell; x < W; x += cell) { g.beginPath(); g.moveTo(x, M + 8); g.lineTo(x, H - M - 8); g.stroke(); }
    for (let y = cell; y < H; y += cell) { g.beginPath(); g.moveTo(M + 8, y); g.lineTo(W - M - 8, y); g.stroke(); }
    // centre crosshair
    const cx = W / 2;
    const cy = H / 2 + (0.16 * 265) - (0.38 * 265); // print centre (local z 0.16 → offset from lightbox centre)
    const cty = H / 2 + 0.16 * 265;
    void cy;
    g.strokeStyle = 'rgba(0,120,191,0.6)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(cx - 70, cty); g.lineTo(cx + 70, cty);
    g.moveTo(cx, cty - 70); g.lineTo(cx, cty + 70);
    g.stroke();
    g.beginPath(); g.arc(cx, cty, 34, 0, TAU); g.stroke();
    // centre cross ticks around the print corners (local print is 4.56 × 3.3)
    const pw = (4.56 / 5.8) * W;
    const ph = (3.3 / 4.3) * H;
    const px0 = cx - pw / 2;
    const py0 = cty - ph / 2;
    const mark = (x, y, col, s = 26, lw = 4) => {
      g.strokeStyle = col;
      g.lineWidth = lw;
      g.beginPath();
      g.moveTo(x - s, y); g.lineTo(x + s, y);
      g.moveTo(x, y - s); g.lineTo(x, y + s);
      g.stroke();
    };
    // misregistered three-colour registration crosses in each corner
    [[px0 - 26, py0 - 26], [px0 + pw + 26, py0 - 26], [px0 - 26, py0 + ph + 26], [px0 + pw + 26, py0 + ph + 26]].forEach(([x, y]) => {
      mark(x - 3, y + 2, 'rgba(255,232,0,0.9)');
      mark(x + 3, y + 3, 'rgba(255,72,176,0.9)');
      mark(x + 1, y, 'rgba(0,120,191,0.95)');
      g.strokeStyle = 'rgba(0,120,191,0.55)';
      g.lineWidth = 2;
      g.beginPath(); g.arc(x, y, 16, 0, TAU); g.stroke();
    });

    // tab slots along the north strip (tabs sit at local z = -1.86 → 0.29 from top edge)
    const tabY = H / 2 - 1.86 * 265;
    for (let i = 0; i < 6; i += 1) {
      const tx = cx + (i - 2.5) * 0.72 * 265;
      g.strokeStyle = 'rgba(0,120,191,0.55)';
      g.lineWidth = 3;
      g.setLineDash([10, 8]);
      rrect(g, tx - 0.79 * 82, tabY - 0.62 * 82, 1.58 * 82, 1.24 * 82, 12);
      g.stroke();
      g.setLineDash([]);
      g.fillStyle = 'rgba(0,120,191,0.62)';
      g.font = `700 22px ${MONO}`;
      g.textAlign = 'center';
      g.fillText(`0${i + 1}`, tx, tabY - 0.78 * 82 + 6);
    }

    // printed ruler along the south margin
    g.fillStyle = 'rgba(0,120,191,0.66)';
    for (let i = 0; i <= 58; i += 1) {
      const x = M + 24 + i * ((W - M * 2 - 48) / 58);
      const h = i % 5 === 0 ? 18 : 9;
      g.fillRect(x, H - M - 12 - h, 1.6, h);
      if (i % 5 === 0 && i > 0 && i < 58) {
        g.font = `400 15px ${MONO}`;
        g.textAlign = 'center';
        g.fillText(String(i), x, H - M - 34);
      }
    }
    // captions
    g.fillStyle = 'rgba(0,120,191,0.86)';
    g.font = `700 25px ${MONO}`;
    g.textAlign = 'left';
    spacedText(g, 'VANCE PRESS · REGISTRATION LIGHTBOX LB-2', M + 30, M + 52, 2.6);
    g.textAlign = 'right';
    g.font = `400 20px ${MONO}`;
    g.fillStyle = 'rgba(0,120,191,0.68)';
    spacedText(g, 'SHEET 210 × 148 mm · CENTRE CROSS · 5000 K', W - M - 30, M + 50, 1.6, 'right');
    // three small ink chips bottom-left
    [PINK, BLUE, YELLOW].forEach((c, i) => {
      g.fillStyle = c;
      g.globalAlpha = 0.9;
      g.beginPath();
      g.arc(M + 46 + i * 30, H - M - 96, 10, 0, TAU);
      g.fill();
      g.globalAlpha = 1;
    });
    // corner vignette
    g.fillStyle = rad(g, W / 2, H / 2, H * 0.36, W / 2, H / 2, H * 0.9, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(40,60,80,0.22)']]);
    g.fillRect(0, 0, W, H);
  });
}

function makeLightboxSide() {
  return mk(1024, 96, (g, W, H) => {
    g.fillStyle = '#262b33';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,72,176,0.92)';
    g.fillRect(0, 0, 14, H);
    g.fillStyle = 'rgba(241,243,242,0.82)';
    g.font = `700 22px ${MONO}`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    spacedText(g, 'VANCE PRESS · REGISTRATION LIGHTBOX LB-2 · LED 5000 K · STUDIO 214', 44, H / 2 + 2, 2.2);
    g.fillStyle = 'rgba(255,232,0,0.9)';
    g.fillRect(W - 92, 30, 34, 34);
  });
}

/* ------------------------------------------------------------------ plate tabs (mini prints) */

function makeTab(i) {
  // 512 × 400 → maps onto a 0.62 × 0.46 tab
  const p = PLATES[i];
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 400;
  const g = c.getContext('2d');
  g.fillStyle = '#eef0ef';
  g.fillRect(0, 0, 512, 400);
  // mini print
  const tmp = document.createElement('canvas');
  tmp.width = 480;
  tmp.height = 347;
  paintPlate(tmp, p.kind, { misreg: 1.2, mode: 'day' });
  g.drawImage(tmp, 16, 14);
  g.strokeStyle = 'rgba(0,120,191,0.6)';
  g.lineWidth = 3;
  g.strokeRect(16, 14, 480, 347);
  // footer band
  g.fillStyle = '#FF48B0';
  g.fillRect(0, 361, 512, 39);
  g.fillStyle = '#f1f3f2';
  g.font = `700 24px ${MONO}`;
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  g.fillText(p.n, 18, 382);
  g.font = `400 21px ${MONO}`;
  g.fillText(p.title.toUpperCase(), 72, 382);
  g.fillStyle = '#FFE800';
  g.fillRect(496, 361, 16, 39);
  return c;
}

/* ------------------------------------------------------------------ ink drum labels */

function makeDrumLabel(d) {
  return mk(512, 256, (g, W, H) => {
    g.fillStyle = d.hex;
    g.fillRect(0, 0, W, H);
    const rnd = rng(8200 + d.code.charCodeAt(0));
    speckle(g, 0, 0, W, H, 500, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(0,0,0,', aMin: 0.03, aMax: 0.1, size: 1.5 });
    g.fillStyle = 'rgba(241,243,242,0.95)';
    g.font = `800 150px ${DISPLAY}`;
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    g.fillText(d.key[0].toUpperCase(), 26, 158);
    g.font = `700 30px ${MONO}`;
    g.fillText(d.code, 140, 76);
    g.font = `700 25px ${MONO}`;
    g.fillText(d.short.toUpperCase(), 140, 116);
    g.fillStyle = 'rgba(20,22,26,0.82)';
    g.fillRect(0, 190, W, 66);
    g.fillStyle = 'rgba(241,243,242,0.92)';
    g.font = `400 21px ${MONO}`;
    g.textBaseline = 'middle';
    spacedText(g, `RISO SOY INK · ${d.label.toUpperCase()}`, 22, 224, 1.8);
  });
}

/* ------------------------------------------------------------------ ink drum switch */

function makeSwitchTop() {
  return mk(640, 640, (g, W, H) => {
    g.fillStyle = lib_grad(g, W, H);
    function lib_grad(gg) {
      const gr = gg.createLinearGradient(0, 0, W, H);
      gr.addColorStop(0, '#333a43');
      gr.addColorStop(1, '#1f242b');
      return gr;
    }
    g.fillRect(0, 0, W, H);
    const rnd = rng(8301);
    speckle(g, 0, 0, W, H, 1800, rnd, { light: 'rgba(220,232,242,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.06, size: 1.4 });
    g.strokeStyle = 'rgba(200,214,226,0.35)';
    g.lineWidth = 5;
    rrect(g, 14, 14, W - 28, H - 28, 24);
    g.stroke();
    const cx = W / 2;
    const cy = H / 2 + 6;
    // dial ticks
    for (let k = 0; k < 28; k += 1) {
      const a = (k / 28) * TAU - Math.PI / 2;
      const r0 = 196;
      const r1 = k % 7 === 0 ? 232 : 216;
      g.strokeStyle = k % 7 === 0 ? 'rgba(241,243,242,0.85)' : 'rgba(200,214,226,0.4)';
      g.lineWidth = k % 7 === 0 ? 4 : 2.5;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      g.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      g.stroke();
    }
    // arc arrow (pink)
    g.strokeStyle = 'rgba(255,72,176,0.92)';
    g.lineWidth = 7;
    g.beginPath();
    g.arc(cx, cy, 168, -Math.PI * 0.78, -Math.PI * 0.22);
    g.stroke();
    // labels
    g.fillStyle = 'rgba(241,243,242,0.9)';
    g.font = `700 25px ${MONO}`;
    g.textAlign = 'left';
    spacedText(g, 'DAYLIGHT', 42, 78, 2.6);
    g.textAlign = 'right';
    g.fillStyle = 'rgba(255,232,0,0.92)';
    spacedText(g, 'BLACKLIGHT', W - 42, H - 56, 2.6, 'right');
    g.textAlign = 'center';
    g.fillStyle = 'rgba(200,214,226,0.72)';
    g.font = `400 19px ${MONO}`;
    spacedText(g, 'INK DRUM SWITCH · LV-10', W / 2, 54, 1.6, 'center');
  });
}

function makeKnobTop() {
  return mk(256, 256, (g, W, H) => {
    g.fillStyle = '#ff48b0';
    g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, TAU); g.fill();
    const rnd = rng(8302);
    speckle(g, 0, 0, W, H, 300, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(90,10,50,', aMin: 0.04, aMax: 0.1, size: 1.5 });
    g.strokeStyle = 'rgba(33,37,44,0.22)';
    g.lineWidth = 12;
    g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 10, 0, TAU); g.stroke();
    // indicator groove
    g.strokeStyle = '#f1f3f2';
    g.lineWidth = 14;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(W / 2, H / 2 - 18);
    g.lineTo(W / 2, H / 2 - 94);
    g.stroke();
    g.fillStyle = '#21252c';
    g.beginPath(); g.arc(W / 2, H / 2, 16, 0, TAU); g.fill();
  });
}

function makeKnurl() {
  return mk(128, 128, (g, W, H) => {
    g.fillStyle = '#8d9aa6';
    g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 8) {
      g.fillStyle = x % 16 === 0 ? 'rgba(255,255,255,0.35)' : 'rgba(20,24,30,0.45)';
      g.fillRect(x, 0, 3, H);
    }
  });
}

/* ------------------------------------------------------------------ handles, labels, small props */

function makeHandleTex() {
  return mk(512, 128, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, 0, H, [[0, '#3a414b'], [0.5, '#2a3038'], [1, '#1d2228']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(8401);
    brushed(g, 0, 0, W, H, 160, rnd, { light: 'rgba(210,224,236,', dark: 'rgba(0,0,0,', aMin: 0.02, aMax: 0.07, maxLen: 0.5 });
    // kelly-green grip band + yellow pin stripe
    g.fillStyle = GREEN;
    g.fillRect(56, 0, 62, H);
    g.fillStyle = YELLOW;
    g.fillRect(118, 0, 10, H);
    g.fillStyle = PINK;
    g.fillRect(438, 0, 12, H);
    g.fillStyle = 'rgba(241,243,242,0.8)';
    g.font = `700 22px ${MONO}`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText('VANCE', 150, H / 2 + 2);
  });
}

function makeInkBottle() {
  return mk(256, 256, (g, W, H) => {
    g.fillStyle = '#eef0ef';
    g.fillRect(0, 0, W, H);
    g.fillStyle = PINK;
    g.fillRect(0, 0, W, 74);
    g.fillStyle = '#f1f3f2';
    g.font = `800 44px ${DISPLAY}`;
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    g.fillText('F-13', 16, 52);
    g.fillStyle = '#0078bf';
    g.font = `700 24px ${MONO}`;
    g.fillText('RISO SOY INK', 16, 118);
    g.font = `400 21px ${MONO}`;
    g.fillStyle = '#21252c';
    g.fillText('FLUORESCENT PINK', 16, 152);
    g.fillText('300 ml · SHAKE WELL', 16, 182);
    g.strokeStyle = '#0078bf';
    g.lineWidth = 3;
    g.strokeRect(12, 12, W - 24, H - 24);
    // halftone chip
    g.fillStyle = PINK;
    for (let i = 0; i < 6; i += 1) for (let j = 0; j < 2; j += 1) { g.beginPath(); g.arc(160 + i * 14, 208 + j * 14, 4, 0, TAU); g.fill(); }
  });
}

function makeInkPad() {
  return mk(256, 256, (g, W, H) => {
    g.fillStyle = '#2a3038';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,72,176,0.96)';
    rrect(g, 18, 18, W - 36, H - 36, 10);
    g.fill();
    const rnd = rng(8501);
    for (let i = 0; i < 260; i += 1) {
      g.fillStyle = rnd() > 0.5 ? 'rgba(255,140,205,0.22)' : 'rgba(150,20,90,0.16)';
      g.beginPath(); g.arc(24 + rnd() * (W - 48), 24 + rnd() * (H - 48), 2 + rnd() * 7, 0, TAU); g.fill();
    }
    g.fillStyle = 'rgba(241,243,242,0.7)';
    g.font = `700 18px ${MONO}`;
    g.textAlign = 'right';
    g.fillText('F-13', W - 30, H - 30);
  });
}

function makeStampTop() {
  return mk(256, 256, (g, W, H) => {
    g.fillStyle = lin(g, 0, 0, W, H, [[0, '#3b424c'], [1, '#232830']]);
    g.fillRect(0, 0, W, H);
    const rnd = rng(8502);
    speckle(g, 0, 0, W, H, 400, rnd, { light: 'rgba(220,232,242,', dark: 'rgba(0,0,0,', aMin: 0.03, aMax: 0.08, size: 1.6 });
    g.fillStyle = 'rgba(241,243,242,0.86)';
    g.textAlign = 'center';
    g.font = `800 52px ${DISPLAY}`;
    g.fillText('VANCE', W / 2, 108);
    g.font = `700 26px ${MONO}`;
    g.fillText('PRESS', W / 2, 146);
    g.fillStyle = 'rgba(255,72,176,0.9)';
    g.fillRect(W / 2 - 42, 162, 84, 6);
    g.fillStyle = 'rgba(200,214,226,0.6)';
    g.font = `400 18px ${MONO}`;
    g.fillText('STUDIO 214', W / 2, 200);
  });
}

/* ------------------------------------------------------------------ order slip pad */

function makeOrderSlip() {
  // 2.46 × 3.3 world → 1024 × 1374 (416 px / unit)
  return mk(1024, 1374, (g, W, H) => {
    g.fillStyle = '#f0f2f1';
    g.fillRect(0, 0, W, H);
    const rnd = rng(8601);
    speckle(g, 0, 0, W, H, 2200, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(96,110,118,', aMin: 0.015, aMax: 0.05, size: 1.4 });
    const M = 44;
    // header band
    g.fillStyle = PINK;
    g.fillRect(0, 0, W, 174);
    g.fillStyle = '#f1f3f2';
    g.font = `800 62px ${DISPLAY}`;
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    g.fillText('VANCE PRESS', M, 92);
    g.font = `700 27px ${MONO}`;
    spacedText(g, 'PRINT-SHOP ORDER SLIP', M, 138, 3);
    g.fillStyle = YELLOW;
    g.fillRect(0, 174, W, 10);
    // reference box
    const by = 222;
    g.strokeStyle = BLUE;
    g.lineWidth = 4;
    rrect(g, M, by, W - M * 2, 112, 10);
    g.stroke();
    g.fillStyle = BLUE;
    g.font = `700 23px ${MONO}`;
    spacedText(g, 'ORDER REFERENCE', M + 20, by + 36, 2);
    g.font = `800 58px ${DISPLAY}`;
    g.fillStyle = BLUE;
    g.fillText('LV-26-', M + 20, by + 96);
    g.fillStyle = 'rgba(0,120,191,0.28)';
    for (let i = 0; i < 4; i += 1) g.fillRect(M + 266 + i * 52, by + 98, 40, 5);
    // field lines
    const field = (label, y) => {
      g.fillStyle = BLUE;
      g.font = `700 21px ${MONO}`;
      g.fillText(label, M, y);
      g.strokeStyle = 'rgba(0,120,191,0.55)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(M, y + 44);
      g.lineTo(W - M, y + 44);
      g.stroke();
    };
    field('NAME', 406);
    field('EMAIL', 500);
    field('FOR (COMMISSION / WHOLESALE / PRINT ORDER / WORKSHOP)', 594);
    field('BUDGET OR QUANTITY', 688);
    // message box
    g.fillStyle = BLUE;
    g.font = `700 21px ${MONO}`;
    g.fillText('MESSAGE', M, 792);
    g.strokeStyle = 'rgba(0,120,191,0.55)';
    g.lineWidth = 3;
    rrect(g, M, 808, W - M * 2, 220, 8);
    g.stroke();
    for (let i = 1; i < 4; i += 1) {
      g.strokeStyle = 'rgba(0,120,191,0.22)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(M + 16, 808 + i * 55); g.lineTo(W - M - 16, 808 + i * 55); g.stroke();
    }
    // stamp box
    g.strokeStyle = PINK;
    g.lineWidth = 5;
    g.setLineDash([14, 10]);
    rrect(g, M, 1072, 330, 200, 10);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = PINK;
    g.font = `800 40px ${DISPLAY}`;
    g.fillText('STAMP', M + 26, 1184);
    g.font = `700 20px ${MONO}`;
    g.fillText('LV-26 REFERENCE', M + 26, 1226);
    // right column: checkboxes
    g.fillStyle = BLUE;
    g.font = `700 21px ${MONO}`;
    g.fillText('WHAT IS IT FOR?', 420, 1104);
    ['COMMISSION', 'WHOLESALE', 'PRINT ORDER', 'WORKSHOP'].forEach((t, i) => {
      const y = 1140 + i * 36;
      g.strokeStyle = BLUE;
      g.lineWidth = 3;
      g.strokeRect(420, y - 18, 22, 22);
      g.fillStyle = BLUE;
      g.font = `400 21px ${MONO}`;
      g.fillText(t, 456, y);
    });
    // footer
    g.fillStyle = 'rgba(0,120,191,0.8)';
    g.font = `400 19px ${MONO}`;
    g.textAlign = 'left';
    spacedText(g, 'PRESS@LEOVANCE.EXAMPLE · STUDIO 214 · SE DIVISION ST · PORTLAND', M, H - 30, 1.4);
    // perf-cream? no: punch holes along the left edge
    g.fillStyle = 'rgba(33,37,44,0.16)';
    [200, 480, 760, 1040].forEach((y) => { g.beginPath(); g.arc(16, y, 9, 0, TAU); g.fill(); });
    // border
    g.strokeStyle = 'rgba(0,120,191,0.35)';
    g.lineWidth = 3;
    g.strokeRect(10, 10, W - 20, H - 20);
  });
}

function makePageEdge() {
  return mk(128, 128, (g, W, H) => {
    g.fillStyle = '#e4e7e6';
    g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 3) {
      g.fillStyle = y % 2 ? 'rgba(110,124,132,0.28)' : 'rgba(255,255,255,0.5)';
      g.fillRect(0, y, W, 1.4);
    }
  });
}

/* ------------------------------------------------------------------ zine cover + inside + pages */

function makeZineCover() {
  // 2.62 × 3.38 world → 1024 × 1320
  return mk(1024, 1320, (g, W, H) => {
    g.fillStyle = '#eef0ef';
    g.fillRect(0, 0, W, H);
    const rnd = rng(8701);
    speckle(g, 0, 0, W, H, 1800, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(96,110,118,', aMin: 0.015, aMax: 0.045, size: 1.3 });
    // top masthead
    g.fillStyle = '#21252c';
    g.fillRect(0, 0, W, 96);
    g.fillStyle = '#f1f3f2';
    g.font = `700 28px ${MONO}`;
    g.textBaseline = 'middle';
    g.textAlign = 'left';
    spacedText(g, 'VANCE PRESS · HOUSE ZINE READER · 2026', 44, 50, 2.6);
    g.fillStyle = YELLOW;
    g.fillRect(W - 62, 0, 62, 96);
    // plate art
    const tmp = document.createElement('canvas');
    tmp.width = 900;
    tmp.height = 651;
    paintPlate(tmp, 'nightbus', { misreg: 2.4, mode: 'day' });
    g.drawImage(tmp, 62, 132, 900, 651);
    g.strokeStyle = '#0078bf';
    g.lineWidth = 6;
    g.strokeRect(62, 132, 900, 651);
    // title — measured so the two words never collide
    g.font = `800 116px ${DISPLAY}`;
    g.textBaseline = 'alphabetic';
    g.textAlign = 'left';
    const w1 = g.measureText('Lines & ').width;
    g.fillStyle = '#0078bf';
    g.fillText('Lines &', 58, 906);
    g.fillStyle = '#ff48b0';
    g.fillText('Lights', 58 + w1, 906);
    g.fillStyle = 'rgba(0,120,191,0.9)';
    g.font = `700 32px ${MONO}`;
    spacedText(g, 'SIX SMALL COMICS ABOUT BUSES, LIGHTHOUSES,', 62, 982, 1.6);
    g.fillText('CATS, COFFEE, CROWS & ONE FERRY', 62, 1024);
    // footer strip
    g.fillStyle = '#ffe800';
    g.fillRect(62, 1084, 900, 118);
    g.fillStyle = '#0078bf';
    g.font = `800 46px ${DISPLAY}`;
    g.fillText('Zines · Exhibitions · Stockists', 86, 1140);
    g.font = `700 25px ${MONO}`;
    g.fillText('OPEN THE COVER TO READ THE LIST', 86, 1178);
    // barcode block
    g.fillStyle = '#21252c';
    let bx = 800;
    for (let i = 0; i < 22; i += 1) {
      const w = 2 + ((i * 7) % 5);
      g.fillRect(bx, 1098, w, 68);
      bx += w + 2.5;
    }
    g.fillStyle = '#21252c';
    g.font = `400 22px ${MONO}`;
    g.fillText('LV-2026-06 · $0 BORROW', 742, 1190);
    // staples on the spine (left)
    g.fillStyle = 'rgba(33,37,44,0.6)';
    g.fillRect(18, 300, 8, 70);
    g.fillRect(18, 960, 8, 70);
    // edge vignette
    g.fillStyle = rad(g, W / 2, H / 2, H * 0.34, W / 2, H / 2, H * 0.92, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(30,40,50,0.2)']]);
    g.fillRect(0, 0, W, H);
  });
}

function makeZineInside() {
  // inside front cover: deliberately abstract (it is seen mirrored when the cover flips open)
  return mk(1024, 1320, (g, W, H) => {
    g.fillStyle = '#eceeed';
    g.fillRect(0, 0, W, H);
    const rnd = rng(8702);
    speckle(g, 0, 0, W, H, 1600, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(96,110,118,', aMin: 0.02, aMax: 0.05, size: 1.3 });
    // two halftone dot fields
    for (let i = 0; i < 22; i += 1) {
      for (let j = 0; j < 30; j += 1) {
        const t = i / 22;
        g.fillStyle = i < 10 ? 'rgba(255,72,176,0.5)' : 'rgba(0,120,191,0.5)';
        g.beginPath();
        g.arc(70 + i * 42, 80 + j * 42, 3 + t * 7, 0, TAU);
        g.fill();
      }
    }
    // big paper panel with a three-colour registration target (symmetric, so it reads the same mirrored)
    g.fillStyle = '#eef0ef';
    rrect(g, 110, 400, 804, 520, 18);
    g.fill();
    g.strokeStyle = '#0078bf';
    g.lineWidth = 5;
    rrect(g, 110, 400, 804, 520, 18);
    g.stroke();
    const cx = W / 2;
    const cy = 660;
    [PINK, BLUE, YELLOW].forEach((col, k) => {
      g.fillStyle = col;
      g.globalAlpha = 0.9;
      g.beginPath();
      g.arc(cx + (k - 1) * 6, cy + (k - 1) * 4, 150 - k * 34, 0, TAU);
      g.fill();
      g.globalAlpha = 1;
    });
    g.fillStyle = '#f1f3f2';
    g.beginPath(); g.arc(cx, cy, 56, 0, TAU); g.fill();
    g.strokeStyle = '#0078bf';
    g.lineWidth = 12;
    g.beginPath();
    g.moveTo(cx - 240, cy); g.lineTo(cx + 240, cy);
    g.moveTo(cx, cy - 240); g.lineTo(cx, cy + 240);
    g.stroke();
    g.beginPath(); g.arc(cx, cy, 176, 0, TAU); g.stroke();
    // corner ink chips
    [PINK, BLUE, YELLOW, GREEN].forEach((c, i) => {
      g.fillStyle = c;
      g.beginPath(); g.arc(180 + i * 52, 470, 15, 0, TAU); g.fill();
      g.beginPath(); g.arc(844 - i * 52, 850, 15, 0, TAU); g.fill();
    });
    g.fillStyle = '#ff48b0';
    g.fillRect(cx - 150, 868, 300, 10);
  });
}

function makeZinePages() {
  return mk(1024, 1320, (g, W, H) => {
    g.fillStyle = '#eef0ef';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(0,120,191,0.5)';
    g.lineWidth = 4;
    rrect(g, 40, 40, W - 80, H - 80, 10);
    g.stroke();
    g.fillStyle = 'rgba(0,120,191,0.75)';
    g.font = `700 28px ${MONO}`;
    g.textAlign = 'left';
    spacedText(g, 'ZINES · EXHIBITIONS · STOCKISTS', 76, 108, 2.2);
    g.strokeStyle = 'rgba(0,120,191,0.25)';
    g.lineWidth = 2;
    for (let i = 0; i < 14; i += 1) {
      g.beginPath(); g.moveTo(76, 170 + i * 76); g.lineTo(W - 76, 170 + i * 76); g.stroke();
    }
    g.fillStyle = '#ff48b0';
    g.fillRect(76, H - 132, 180, 10);
  });
}

/* ------------------------------------------------------------------ small dressing */

function makeSwatchStrip() {
  return mk(768, 192, (g, W, H) => {
    g.fillStyle = '#eef0ef';
    g.fillRect(0, 0, W, H);
    const cols = [YELLOW, PINK, BLUE, GREEN, '#ff48b0', '#0078bf'];
    const bw = 112;
    cols.forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect(16 + i * (bw + 10), 30, bw, 92);
    });
    // overlap patches
    ['rgba(255,72,176,0.75)', 'rgba(0,120,191,0.75)', 'rgba(255,232,0,0.8)'].forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect(40 + i * 120, 130, 100, 40);
    });
    g.fillStyle = '#21252c';
    g.font = `700 18px ${MONO}`;
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    g.fillText('INK TEST 2026 · F-13 · B-07 · Y-02 · K-04', 16, 24);
    g.fillText('PASS', 600, 156);
    g.fillStyle = PINK;
    g.fillRect(660, 132, 84, 36);
  });
}

function makeSwatchCard() {
  return mk(384, 512, (g, W, H) => {
    g.fillStyle = '#eef0ef';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#21252c';
    g.fillRect(0, 0, W, 72);
    g.fillStyle = '#f1f3f2';
    g.font = `700 22px ${MONO}`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    spacedText(g, 'VANCE PRESS · INK SWATCHES', 20, 38, 1.8);
    const sw = [[PINK, 'F-13', 'FLUORESCENT PINK'], [BLUE, 'B-07', 'FEDERAL BLUE'], [YELLOW, 'Y-02', 'SUNFLOWER'], [GREEN, 'K-04', 'KELLY GREEN']];
    sw.forEach(([c, code, name], i) => {
      const y = 110 + i * 98;
      g.fillStyle = c;
      g.beginPath(); g.arc(70, y + 30, 36, 0, TAU); g.fill();
      g.fillStyle = '#21252c';
      g.font = `800 34px ${DISPLAY}`;
      g.textBaseline = 'alphabetic';
      g.fillText(code, 128, y + 26);
      g.font = `400 18px ${MONO}`;
      g.fillStyle = 'rgba(33,37,44,0.72)';
      g.fillText(name, 128, y + 54);
    });
    g.fillStyle = BLUE;
    g.fillRect(20, 470, 344, 6);
  });
}

function makeSticky() {
  return mk(384, 384, (g, W, H) => {
    g.fillStyle = '#ffe800';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(33,37,44,0.12)';
    g.fillRect(0, 0, W, 34);
    const rnd = rng(8801);
    speckle(g, 0, 0, W, H, 300, rnd, { light: 'rgba(255,255,255,', dark: 'rgba(80,70,0,', aMin: 0.02, aMax: 0.06, size: 1.4 });
    g.fillStyle = 'rgba(33,37,44,0.88)';
    g.textAlign = 'left';
    g.textBaseline = 'alphabetic';
    g.font = `800 34px ${DISPLAY}`;
    g.fillText('to do:', 26, 86);
    g.font = `400 25px ${MONO}`;
    g.fillText('· pull plate 06', 26, 140);
    g.fillText('· restock kelly drum', 26, 182);
    g.fillText('· stamp + post slips', 26, 224);
    g.fillText('· order paper 160 gsm', 26, 266);
    g.fillStyle = PINK;
    g.fillRect(26, 296, 180, 6);
    g.font = `700 22px ${MONO}`;
    g.fillStyle = 'rgba(33,37,44,0.6)';
    g.fillText('— LV', 280, 342);
  });
}

function makeSweep() {
  // soft vertical sheen band that glides across the print (the lightbox proofing scanner)
  return mk(256, 64, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, 0);
    gr.addColorStop(0, 'rgba(255,255,255,0)');
    gr.addColorStop(0.42, 'rgba(255,255,255,0.35)');
    gr.addColorStop(0.5, 'rgba(255,255,255,0.95)');
    gr.addColorStop(0.58, 'rgba(255,255,255,0.35)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, W, H);
  });
}

function makeGlowSpill() {
  return mk(512, 512, (g, W, H) => {
    const r = W / 2;
    g.fillStyle = rad(g, r, r, 0, r, r, r, [[0, 'rgba(255,255,255,1)'], [0.34, 'rgba(255,255,255,0.5)'], [0.68, 'rgba(255,255,255,0.12)'], [1, 'rgba(255,255,255,0)']]);
    g.fillRect(0, 0, W, H);
  });
}

function makeHalo() {
  return mk(512, 512, (g, W, H) => {
    const r = W / 2;
    g.fillStyle = rad(g, r, r, r * 0.2, r, r, r, [[0, 'rgba(255,255,255,0)'], [0.45, 'rgba(255,255,255,0.22)'], [0.72, 'rgba(255,255,255,0.6)'], [0.86, 'rgba(255,255,255,0.2)'], [1, 'rgba(255,255,255,0)']]);
    g.fillRect(0, 0, W, H);
  });
}

function makeStampRubber() {
  return mk(256, 256, (g, W, H) => {
    g.fillStyle = '#ff48b0';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(241,243,242,0.92)';
    g.font = `800 54px ${DISPLAY}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('VANCE', W / 2, 92);
    g.fillText('PRESS', W / 2, 164);
    g.font = `700 24px ${MONO}`;
    g.fillText('RECEIVED', W / 2, 222);
  });
}

/* ------------------------------------------------------------------ build */

export function buildTextures() {
  const t0 = performance.now();
  const T = {};
  T.desk = tex(makeDesk(), { aniso: 8 });
  T.mat = tex(makeMat(), { aniso: 8 });
  T.lightboxTop = tex(makeLightboxTop(), { aniso: 8 });
  T.lightboxSide = tex(makeLightboxSide(), { aniso: 4 });
  T.tabTops = PLATES.map((_, i) => tex(makeTab(i), { aniso: 8 }));
  T.drumLabels = DRUMS.map((d) => tex(makeDrumLabel(d), { aniso: 8 }));
  T.switchTop = tex(makeSwitchTop(), { aniso: 8 });
  T.knobTop = tex(makeKnobTop(), { aniso: 4 });
  T.knurl = tex(makeKnurl(), { aniso: 4, repeat: [5, 1] });
  T.handle = tex(makeHandleTex(), { aniso: 4 });
  T.inkBottle = tex(makeInkBottle(), { aniso: 4 });
  T.inkPad = tex(makeInkPad(), { aniso: 4 });
  T.stampTop = tex(makeStampTop(), { aniso: 4 });
  T.orderSlip = tex(makeOrderSlip(), { aniso: 8 });
  T.pageEdge = tex(makePageEdge(), { aniso: 4 });
  T.zineCover = tex(makeZineCover(), { aniso: 8 });
  T.zineInside = tex(makeZineInside(), { aniso: 8 });
  T.zinePages = tex(makeZinePages(), { aniso: 8 });
  T.swatchStrip = tex(makeSwatchStrip(), { aniso: 4 });
  T.swatchCard = tex(makeSwatchCard(), { aniso: 4 });
  T.sticky = tex(makeSticky(), { aniso: 4 });
  T.glowSpill = tex(makeGlowSpill(), { aniso: 2, mip: false });
  T.halo = tex(makeHalo(), { aniso: 2, mip: false });
  T.stampRubber = tex(makeStampRubber(), { aniso: 4 });
  T.sweep = tex(makeSweep(), { aniso: 2, mip: false });
  T.buildMs = Math.round(performance.now() - t0);
  void PERSON;
  return T;
}

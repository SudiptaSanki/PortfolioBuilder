// The acrylic lanyard badge: printed front, printed back (with the copy-handle chip)
// and the clear sleeve rim. World card: 3.05 × 2.0 → canvas 1280 × 840.
import {
  makeCanvas, rng, roundRect, clipRoundCorners, addGrain, addBlotches, edgeShade, spacedText,
} from './canvas.js';
import { PERSON } from '../data/portfolio.js';

const NAVY = '#1B294F';
const CREAM = '#F4EFE2';
const PERI = '#A9BCEB';
const LEMON = '#E7D47A';
const CORAL = '#E6775F';
const MINT = '#9ECAB8';

function cardBase(ctx, W, H) {
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#1E2E58');
  g.addColorStop(1, '#172446');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  addBlotches(ctx, W, H, { count: 10, seed: 71, colors: ['rgba(169,188,235,0.09)', 'rgba(0,0,0,0.18)'], rMin: 0.1, rMax: 0.4 });
  addGrain(ctx, W, H, 5, 11);
}

function drawBarcode(ctx, x, y, w, h, color, seed = 5) {
  const r = rng(seed);
  ctx.save();
  ctx.fillStyle = color;
  let cx = x;
  while (cx < x + w - 3) {
    const bw = 2 + Math.floor(r() * 6);
    const gap = 2 + Math.floor(r() * 4);
    if (r() > 0.32) ctx.fillRect(cx, y, bw, h);
    cx += bw + gap;
  }
  ctx.restore();
}

function drawPortrait(ctx, x, y, s) {
  // flat vector avatar of Mina: bob haircut, periwinkle hoodie, tiny star earrings
  ctx.save();
  roundRect(ctx, x, y, s, s, 26);
  ctx.fillStyle = '#24345F';
  ctx.fill();
  ctx.save();
  roundRect(ctx, x, y, s, s, 26);
  ctx.clip();
  const cx = x + s / 2;
  // shoulders
  ctx.fillStyle = PERI;
  ctx.beginPath();
  ctx.ellipse(cx, y + s * 1.02, s * 0.44, s * 0.34, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8AA1DC';
  ctx.beginPath();
  ctx.moveTo(cx - 22, y + s * 0.76);
  ctx.lineTo(cx, y + s * 0.88);
  ctx.lineTo(cx + 22, y + s * 0.76);
  ctx.lineTo(cx, y + s * 0.7);
  ctx.closePath();
  ctx.fill();
  // neck
  ctx.fillStyle = '#EFD9C4';
  ctx.fillRect(cx - 30, y + s * 0.64, 60, s * 0.16);
  // hair back
  ctx.fillStyle = '#101830';
  ctx.beginPath();
  ctx.ellipse(cx, y + s * 0.42, s * 0.33, s * 0.37, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  roundRect(ctx, cx - s * 0.33, y + s * 0.3, s * 0.66, s * 0.46, s * 0.24);
  ctx.fill();
  // face
  ctx.fillStyle = '#F2DEC9';
  ctx.beginPath();
  ctx.ellipse(cx, y + s * 0.45, s * 0.235, s * 0.275, 0, 0, Math.PI * 2);
  ctx.fill();
  // bangs
  ctx.fillStyle = '#101830';
  ctx.beginPath();
  ctx.ellipse(cx, y + s * 0.3, s * 0.25, s * 0.135, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.25, y + s * 0.3);
  ctx.quadraticCurveTo(cx - s * 0.1, y + s * 0.42, cx - s * 0.02, y + s * 0.31);
  ctx.quadraticCurveTo(cx + s * 0.1, y + s * 0.42, cx + s * 0.25, y + s * 0.3);
  ctx.closePath();
  ctx.fill();
  // eyes
  ctx.fillStyle = '#1B2136';
  ctx.beginPath(); ctx.ellipse(cx - s * 0.095, y + s * 0.47, s * 0.026, s * 0.034, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + s * 0.095, y + s * 0.47, s * 0.026, s * 0.034, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.arc(cx - s * 0.088, y + s * 0.462, s * 0.009, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + s * 0.102, y + s * 0.462, s * 0.009, 0, Math.PI * 2); ctx.fill();
  // brows
  ctx.strokeStyle = '#101830';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - s * 0.135, y + s * 0.415); ctx.quadraticCurveTo(cx - s * 0.095, y + s * 0.398, cx - s * 0.055, y + s * 0.412); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + s * 0.055, y + s * 0.412); ctx.quadraticCurveTo(cx + s * 0.095, y + s * 0.398, cx + s * 0.135, y + s * 0.415); ctx.stroke();
  // blush
  ctx.fillStyle = 'rgba(230,119,95,0.36)';
  ctx.beginPath(); ctx.arc(cx - s * 0.14, y + s * 0.545, s * 0.036, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + s * 0.14, y + s * 0.545, s * 0.036, 0, Math.PI * 2); ctx.fill();
  // smile
  ctx.strokeStyle = '#7A3B2E';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(cx, y + s * 0.545, s * 0.05, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // earrings
  ctx.fillStyle = LEMON;
  ctx.font = `${Math.round(s * 0.09)}px "Plus Jakarta Sans", sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('✦', cx - s * 0.26, y + s * 0.56);
  ctx.fillText('✦', cx + s * 0.26, y + s * 0.56);
  // frame gloss
  const gl = ctx.createLinearGradient(x, y, x + s, y + s);
  gl.addColorStop(0, 'rgba(255,255,255,0.12)');
  gl.addColorStop(0.4, 'rgba(255,255,255,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(x, y, s, s);
  ctx.restore();
  roundRect(ctx, x, y, s, s, 26);
  ctx.strokeStyle = PERI;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();
}

export function buildIdFront() {
  const W = 1280, H = 840;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  cardBase(ctx, W, H);

  // inner border
  roundRect(ctx, 26, 26, W - 52, H - 52, 46);
  ctx.strokeStyle = 'rgba(244,239,226,0.32)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // portrait
  drawPortrait(ctx, 66, 112, 372);
  ctx.fillStyle = CREAM;
  ctx.font = '700 50px "JetBrains Mono", monospace';
  ctx.fillText('MP-26 · 161', 68, 556);
  ctx.fillStyle = PERI;
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.fillText('CS · INTERACTIVE SYSTEMS', 68, 600);
  ctx.fillStyle = 'rgba(244,239,226,0.75)';
  ctx.font = '400 24px "JetBrains Mono", monospace';
  ctx.fillText('3RD YEAR · 2026 — 27', 68, 642);

  // name
  ctx.fillStyle = CREAM;
  ctx.font = '800 122px "Plus Jakarta Sans", sans-serif';
  spacedText(ctx, 'MINA PARK', 488, 232, 3, 'left');

  // handle box + barcode
  roundRect(ctx, 488, 278, 512, 78, 16);
  ctx.strokeStyle = PERI;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = PERI;
  ctx.font = '600 44px "JetBrains Mono", monospace';
  ctx.fillText('@minapark.dev', 510, 332);
  drawBarcode(ctx, 1030, 276, 192, 82, CREAM, 19);
  ctx.fillStyle = 'rgba(244,239,226,0.7)';
  ctx.font = '400 21px "JetBrains Mono", monospace';
  ctx.fillText('161 · 26 · MP', 1030, 384);

  // role box
  roundRect(ctx, 488, 392, 734, 86, 16);
  ctx.strokeStyle = 'rgba(244,239,226,0.38)';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.fillStyle = CREAM;
  ctx.font = '600 37px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Computer Science & Interactive Systems', 512, 447);

  // pixel matrix block
  const r = rng(161);
  const mx = 488, my = 512, cell = 21, gap = 5, cols = 12, rows = 6;
  for (let yy = 0; yy < rows; yy += 1) {
    for (let xx = 0; xx < cols; xx += 1) {
      const v = r();
      if (v > 0.42) {
        ctx.fillStyle = v > 0.86 ? LEMON : v > 0.72 ? CORAL : PERI;
        roundRect(ctx, mx + xx * (cell + gap), my + yy * (cell + gap), cell, cell, 5);
        ctx.fill();
      }
    }
  }
  ctx.fillStyle = 'rgba(244,239,226,0.55)';
  ctx.font = '400 21px "JetBrains Mono", monospace';
  ctx.fillText('01001101 01010000 · 26', mx, my + rows * (cell + gap) + 26);

  // right column micro copy
  ctx.fillStyle = CREAM;
  ctx.font = '600 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('6 shipped projects', 842, 538);
  ctx.fillStyle = 'rgba(244,239,226,0.78)';
  ctx.font = '500 27px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ML · dev tools · WebGL', 842, 582);
  ctx.fillText('open to Summer 2027', 842, 624);
  ctx.fillStyle = MINT;
  ctx.font = '500 26px "JetBrains Mono", monospace';
  ctx.fillText('hello@minapark.example', 842, 672);

  // bottom band
  ctx.fillStyle = PERI;
  ctx.fillRect(0, 716, W, 82);
  ctx.fillStyle = NAVY;
  ctx.font = '700 40px "Plus Jakarta Sans", sans-serif';
  const bandItems = ['✦', '♥', '○', '✧', '≋', '♡', '✦', '✕', '◇', '♥', '≋', '✦', '○', '✧'];
  bandItems.forEach((ch, i) => ctx.fillText(ch, 58 + i * 90, 770));
  // footer micro line
  ctx.fillStyle = 'rgba(244,239,226,0.72)';
  ctx.font = '500 21px "JetBrains Mono", monospace';
  ctx.fillText('MINA PARK · PERSONAL ID · 2026', 48, 824);
  ctx.textAlign = 'right';
  ctx.fillText('PLEASE FLIP ME OVER', W - 48, 824);
  ctx.textAlign = 'left';

  edgeShade(ctx, W, H, 0.16, 0.05);
  clipRoundCorners(ctx, W, H, 58);
  return { canvas: c, W, H };
}

export function buildIdBack() {
  const W = 1280, H = 840;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  cardBase(ctx, W, H);

  roundRect(ctx, 26, 26, W - 52, H - 52, 46);
  ctx.strokeStyle = 'rgba(244,239,226,0.32)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // title
  ctx.fillStyle = LEMON;
  ctx.font = '700 104px "Caveat", cursive';
  ctx.fillText('quick facts', 62, 148);
  // fact rows
  let fy = 246;
  PERSON.facts.forEach(([label, value]) => {
    ctx.fillStyle = PERI;
    ctx.font = '500 23px "JetBrains Mono", monospace';
    ctx.fillText(label.toUpperCase(), 66, fy);
    ctx.fillStyle = CREAM;
    ctx.font = '600 35px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(value, 66, fy + 44);
    ctx.strokeStyle = 'rgba(244,239,226,0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(66, fy + 66); ctx.lineTo(720, fy + 66); ctx.stroke();
    fy += 104;
  });

  // right column: availability + hours
  roundRect(ctx, 770, 100, 452, 150, 22);
  ctx.fillStyle = 'rgba(158,202,184,0.12)';
  ctx.fill();
  ctx.strokeStyle = MINT;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = MINT;
  ctx.font = '600 27px "JetBrains Mono", monospace';
  ctx.fillText('AVAILABLE · SUMMER 2027', 798, 158);
  ctx.fillStyle = CREAM;
  ctx.font = '600 34px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SWE / ML internship', 798, 210);

  roundRect(ctx, 770, 274, 452, 196, 22);
  ctx.strokeStyle = 'rgba(244,239,226,0.34)';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.fillStyle = PERI;
  ctx.font = '500 23px "JetBrains Mono", monospace';
  ctx.fillText('WHEN I AM AROUND', 798, 326);
  ctx.fillStyle = CREAM;
  ctx.font = '600 33px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Replies within 48 hours', 798, 376);
  ctx.font = '500 29px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(244,239,226,0.85)';
  ctx.fillText('Usually online 10:00–19:00', 798, 420);
  ctx.fillText('(UTC+9) · async friendly', 798, 458);

  // copy-handle chip (hit region)
  const chip = { id: 'copyHandle', x: 742, y: 640, w: 500, h: 150, W, H };
  ctx.save();
  roundRect(ctx, 770, 664, 452, 100, 24);
  ctx.fillStyle = PERI;
  ctx.fill();
  // copy icon
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 5;
  roundRect(ctx, 792, 692, 27, 33, 6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(801, 684); ctx.lineTo(829, 684); ctx.lineTo(829, 714); ctx.stroke();
  ctx.fillStyle = NAVY;
  ctx.font = '600 31px "JetBrains Mono", monospace';
  ctx.fillText('copy @minapark.dev', 858, 726);
  ctx.restore();

  // barcode + serial
  drawBarcode(ctx, 66, 668, 600, 110, CREAM, 77);
  ctx.fillStyle = CREAM;
  ctx.font = '600 32px "JetBrains Mono", monospace';
  ctx.fillText('MP · 26 · 0161', 66, 818);
  ctx.fillStyle = 'rgba(244,239,226,0.55)';
  ctx.font = '600 46px "Caveat", cursive';
  ctx.textAlign = 'right';
  ctx.fillText('flip back anytime', 1222, 628);
  ctx.textAlign = 'left';

  edgeShade(ctx, W, H, 0.16, 0.05);
  clipRoundCorners(ctx, W, H, 58);
  return { canvas: c, W, H, hits: [chip] };
}

// Clear acrylic sleeve rim — world 3.3 × 2.26 → 1372 × 940.
export function buildAcrylic() {
  const W = 1372, H = 940;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  // body: very light cool tint
  roundRect(ctx, 0, 0, W, H, 70);
  ctx.fillStyle = 'rgba(214,230,255,0.10)';
  ctx.fill();
  // inner window (slightly darker so the card sits behind glass)
  roundRect(ctx, 26, 26, W - 52, H - 52, 52);
  ctx.strokeStyle = 'rgba(255,255,255,0.30)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // rim: bright outer edge + soft inner edge
  roundRect(ctx, 7, 7, W - 14, H - 14, 64);
  ctx.strokeStyle = 'rgba(255,255,255,0.78)';
  ctx.lineWidth = 11;
  ctx.stroke();
  roundRect(ctx, 20, 20, W - 40, H - 40, 56);
  ctx.strokeStyle = 'rgba(190,214,255,0.45)';
  ctx.lineWidth = 4;
  ctx.stroke();
  // glossy diagonal streaks
  ctx.save();
  roundRect(ctx, 7, 7, W - 14, H - 14, 64);
  ctx.clip();
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0.0, 'rgba(255,255,255,0)');
  g.addColorStop(0.16, 'rgba(255,255,255,0.16)');
  g.addColorStop(0.22, 'rgba(255,255,255,0.02)');
  g.addColorStop(0.62, 'rgba(255,255,255,0)');
  g.addColorStop(0.70, 'rgba(255,255,255,0.12)');
  g.addColorStop(0.76, 'rgba(255,255,255,0)');
  g.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // hanging slots (top margin)
  [W / 2 - 190, W / 2 + 190].forEach((sx) => {
    roundRect(ctx, sx - 62, 46, 124, 34, 17);
    ctx.fillStyle = 'rgba(8,12,22,0.62)';
    ctx.fill();
    roundRect(ctx, sx - 62, 40, 124, 34, 17);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 4;
    ctx.stroke();
  });
  // top edge micro highlight
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  roundRect(ctx, 120, 12, W - 240, 10, 6);
  ctx.fill();
  ctx.restore();
  return c;
}

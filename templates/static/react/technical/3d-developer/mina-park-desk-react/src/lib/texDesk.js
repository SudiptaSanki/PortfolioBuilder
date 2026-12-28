// Desk & device textures: charcoal desk mat, brushed gunmetal laptop lid with original
// stickers, keyboard deck, walnut coaster, iced matcha surface, the lined periwinkle
// "tools" sheet, the sticker backing sheet and the woven lanyard ribbon.
import {
  makeCanvas, rng, roundRect, clipRoundCorners, addGrain, addFibres, addBlotches,
  edgeShade, spacedText, squiggle,
} from './canvas.js';
import { TOOLS } from '../data/portfolio.js';

/* --------------------------------------------------------------- desk mat */

export function buildDeskMat() {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#16181C';
  ctx.fillRect(0, 0, S, S);
  // tileable mottling: draw each blotch 9 times, wrapped
  const r = rng(77);
  for (let i = 0; i < 26; i += 1) {
    const x = r() * S, y = r() * S;
    const rad = 40 + r() * 150;
    const light = r() > 0.45;
    for (let ox = -S; ox <= S; ox += S) {
      for (let oy = -S; oy <= S; oy += S) {
        const g = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad);
        g.addColorStop(0, light ? 'rgba(70,76,90,0.085)' : 'rgba(0,0,0,0.14)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
      }
    }
  }
  // fine leather-like pore speckle + short fibres
  addFibres(ctx, S, S, { count: 520, seed: 5, light: '#8C93A3', dark: '#000000', alpha: 0.05, len: 14 });
  addGrain(ctx, S, S, 5.5, 31);
  return c;
}

export function buildDeskMatBump() {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, S, S);
  addGrain(ctx, S, S, 26, 97);
  return c;
}

/* ------------------------------------------------------------ laptop lid */

const PIXEL_FONT = {
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

function drawPixelWord(ctx, word, cx, cy, pitch, on = 9, color = '#7CE3B0', seed = 3) {
  const r = rng(43 + seed);
  const cols = word.length * 6 - 1;
  const startX = cx - (cols * pitch) / 2;
  const startY = cy - (7 * pitch) / 2;
  for (let li = 0; li < word.length; li += 1) {
    const grid = PIXEL_FONT[word[li]] || PIXEL_FONT[' '];
    for (let ry = 0; ry < 7; ry += 1) {
      for (let cxx = 0; cxx < 5; cxx += 1) {
        const px = startX + (li * 6 + cxx) * pitch;
        const py = startY + ry * pitch;
        const lit = grid[ry][cxx] === '1';
        if (lit) {
          const dim = r() < 0.08;
          ctx.fillStyle = dim ? 'rgba(124,227,176,0.35)' : color;
          ctx.shadowColor = 'rgba(124,227,176,0.65)';
          ctx.shadowBlur = dim ? 0 : 9;
        } else {
          ctx.fillStyle = 'rgba(124,227,176,0.07)';
          ctx.shadowBlur = 0;
        }
        roundRect(ctx, px - on / 2, py - on / 2, on, on, on * 0.28);
        ctx.fill();
      }
    }
  }
  ctx.shadowBlur = 0;
}

function boltPath(ctx, cx, cy, s) {
  ctx.beginPath();
  ctx.moveTo(cx + s * 0.12, cy - s * 0.62);
  ctx.lineTo(cx - s * 0.34, cy + s * 0.08);
  ctx.lineTo(cx - s * 0.02, cy + s * 0.08);
  ctx.lineTo(cx - s * 0.16, cy + s * 0.62);
  ctx.lineTo(cx + s * 0.36, cy - s * 0.12);
  ctx.lineTo(cx + s * 0.04, cy - s * 0.12);
  ctx.closePath();
}

export function buildLidExterior() {
  // canvas maps to lid local x 0..10.2 (world -5.9..4.3) and local z 0..7.2 (world -4.1..3.1)
  const W = 1700, H = 1200;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5A6068';
  ctx.fillRect(0, 0, W, H);
  // horizontal brushing
  const r = rng(101);
  for (let i = 0; i < 2600; i += 1) {
    const y = r() * H;
    const x = r() * W;
    const l = 60 + r() * 520;
    ctx.strokeStyle = r() > 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.06)';
    ctx.lineWidth = 1 + r() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + l, y + (r() - 0.5) * 2);
    ctx.stroke();
  }
  addBlotches(ctx, W, H, { count: 12, seed: 5, colors: ['rgba(255,255,255,0.05)', 'rgba(0,0,0,0.09)'], rMin: 0.12, rMax: 0.4 });
  addGrain(ctx, W, H, 5, 71);

  // rim highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.20)';
  ctx.lineWidth = 5;
  roundRect(ctx, 4, 4, W - 8, H - 8, 38);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 3;
  roundRect(ctx, 12, 12, W - 24, H - 24, 32);
  ctx.stroke();

  /* --- top strip (visible above the folder in the desk view) --- */
  // LED dot-matrix panel, top right
  ctx.save();
  roundRect(ctx, 904, 8, 652, 112, 20);
  ctx.fillStyle = '#0B0D10';
  ctx.fill();
  ctx.strokeStyle = '#2D323B';
  ctx.lineWidth = 4;
  ctx.stroke();
  drawPixelWord(ctx, 'SHIPPED', 1232, 64, 15.4, 10.5, '#7CE3B0', 3);
  ctx.restore();
  // lemon speech-bubble sticker, top left
  ctx.save();
  ctx.translate(70, 62);
  ctx.rotate(-0.06);
  roundRect(ctx, -58, -40, 116, 74, 26);
  ctx.fillStyle = '#E7D47A';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-22, 30); ctx.lineTo(-36, 52); ctx.lineTo(2, 32); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1B2A55';
  ctx.font = '700 54px "Caveat", cursive';
  ctx.textAlign = 'center';
  ctx.fillText('hi!', 0, 13);
  ctx.restore();

  /* --- left strip --- */
  // cobalt M monogram sticker
  ctx.save();
  ctx.translate(70, 430);
  ctx.rotate(-0.07);
  roundRect(ctx, -58, -128, 116, 256, 24);
  ctx.fillStyle = '#2F44D8';
  ctx.fill();
  ctx.fillStyle = '#F3F0E5';
  ctx.font = '800 128px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('M', 0, 46);
  ctx.fillStyle = '#E7D47A';
  ctx.beginPath();
  ctx.arc(34, -96, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // coral star
  ctx.save();
  ctx.translate(72, 690);
  ctx.rotate(0.12);
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const rr = i % 2 === 0 ? 72 : 30;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = '#E2453A';
  ctx.fill();
  ctx.restore();
  // butter smiley
  ctx.save();
  ctx.translate(72, 900);
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.fillStyle = '#E7D47A';
  ctx.fill();
  ctx.fillStyle = '#2A2410';
  ctx.beginPath(); ctx.arc(-17, -10, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(17, -10, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2A2410';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 4, 22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.restore();

  /* --- right strip --- */
  ctx.save();
  ctx.translate(1634, 760);
  ctx.rotate(0.1);
  ctx.beginPath();
  ctx.arc(0, 0, 102, 0, Math.PI * 2);
  ctx.fillStyle = '#E2453A';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 84, 0, Math.PI * 2);
  ctx.strokeStyle = '#FFF1E3';
  ctx.lineWidth = 5;
  ctx.stroke();
  boltPath(ctx, 2, 0, 104);
  ctx.fillStyle = '#FFF1E3';
  ctx.fill();
  ctx.restore();
  // mint pill sticker lower right
  ctx.save();
  ctx.translate(1636, 1010);
  ctx.rotate(-0.14);
  roundRect(ctx, -88, -32, 176, 64, 32);
  ctx.fillStyle = '#9ECAB8';
  ctx.fill();
  ctx.fillStyle = '#0E3027';
  ctx.font = '700 42px "Caveat", cursive';
  ctx.textAlign = 'center';
  ctx.fillText('ship it', 0, 14);
  ctx.restore();

  /* --- bottom strip: sticker-bomb row --- */
  const bombY = 1162;
  const chips = [
    ['#A9BCEB', 190, 150, 'cloud'], ['#E7D47A', 360, 130, 'star'], ['#D95C4A', 510, 140, 'heart'],
    ['#9ECAB8', 670, 150, 'checker'], ['#6994A6', 840, 140, 'bolt'], ['#F3F0E5', 1000, 170, 'hello'],
  ];
  chips.forEach(([col, x, w, kind], i) => {
    ctx.save();
    ctx.translate(x, bombY);
    ctx.rotate((i % 2 ? -1 : 1) * 0.035);
    roundRect(ctx, -w / 2, -36, w, 72, 18);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.fillStyle = col === '#F3F0E5' ? '#1B2A55' : 'rgba(16,22,34,0.82)';
    if (kind === 'cloud') {
      ctx.beginPath(); ctx.arc(-26, 4, 20, 0, Math.PI * 2); ctx.arc(0, -6, 26, 0, Math.PI * 2); ctx.arc(28, 6, 19, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'star' || kind === 'heart' || kind === 'bolt') {
      ctx.translate(0, 0);
      if (kind === 'star') {
        ctx.beginPath();
        for (let k = 0; k < 10; k += 1) { const rr = k % 2 ? 14 : 32; const a = (k * Math.PI) / 5 - Math.PI / 2; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
        ctx.closePath(); ctx.fill();
      } else if (kind === 'heart') {
        ctx.beginPath(); ctx.moveTo(0, 24); ctx.bezierCurveTo(-42, -6, -24, -36, 0, -10); ctx.bezierCurveTo(24, -36, 42, -6, 0, 24); ctx.fill();
      } else { boltPath(ctx, 0, 0, 58); ctx.fill(); }
    } else if (kind === 'checker') {
      for (let a = 0; a < 5; a += 1) for (let b = 0; b < 2; b += 1) { if ((a + b) % 2 === 0) ctx.fillRect(-52 + a * 21, -24 + b * 22, 20, 21); }
    } else {
      ctx.font = '700 44px "Caveat", cursive';
      ctx.textAlign = 'center';
      ctx.fillText('hello!', 0, 15);
    }
    ctx.restore();
  });

  edgeShade(ctx, W, H, 0.14, 0.04);
  clipRoundCorners(ctx, W, H, 30);
  return c;
}

export function buildKeyboardDeck() {
  // canvas maps to base top: x -5.9..4.3, z -4.1..3.1 (canvas top = far / hinge edge)
  const W = 1700, H = 1200;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#575D65';
  ctx.fillRect(0, 0, W, H);
  const r = rng(303);
  for (let i = 0; i < 1800; i += 1) {
    ctx.strokeStyle = r() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.055)';
    ctx.lineWidth = 1;
    const y = r() * H;
    ctx.beginPath(); ctx.moveTo(r() * W, y); ctx.lineTo(r() * W, y + (r() - 0.5) * 2); ctx.stroke();
  }
  addGrain(ctx, W, H, 4.5, 37);

  // keyboard well
  ctx.save();
  roundRect(ctx, 128, 44, 1444, 660, 26);
  ctx.fillStyle = '#2C3037';
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.45)';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();

  // keys
  const rows = [
    ['esc', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'del'],
    ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'enter'],
    ['shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'shift'],
    ['fn', 'ctrl', 'alt', 'cmd', ' ', 'cmd', 'alt', '←', '↑', '↓', '→'],
  ];
  const kw = 100, kh = 88, gap = 12;
  const x0 = 160, y0 = 68;
  rows.forEach((row, ri) => {
    let x = x0;
    const y = y0 + ri * (kh + gap);
    row.forEach((k) => {
      let w = kw;
      if (k === ' ') w = 500;
      else if (['shift'].includes(k)) w = kw + 62;
      else if (['tab', 'caps', 'enter', 'del'].includes(k)) w = kw + 26;
      else if (['cmd', 'alt', 'ctrl', 'fn'].includes(k)) w = kw + 4;
      else if (['←', '↑', '↓', '→'].includes(k)) w = kw - 16;
      ctx.save();
      roundRect(ctx, x, y, w, kh, 14);
      const g = ctx.createLinearGradient(0, y, 0, y + kh);
      g.addColorStop(0, '#262A31');
      g.addColorStop(1, '#181B20');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = 'rgba(236,239,246,0.62)';
      ctx.font = `${k.length > 1 ? 500 : 600} 24px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = k === ' ' ? 'center' : 'left';
      ctx.textBaseline = 'middle';
      if (k !== ' ') ctx.fillText(k, x + 14, y + 26);
      ctx.restore();
      x += w + gap;
    });
  });

  // trackpad
  ctx.save();
  roundRect(ctx, 592, 780, 516, 360, 26);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // front lip shadow
  const lip = ctx.createLinearGradient(0, H - 70, 0, H);
  lip.addColorStop(0, 'rgba(0,0,0,0)');
  lip.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = lip;
  ctx.fillRect(0, H - 70, W, 70);

  edgeShade(ctx, W, H, 0.1, 0.04);
  clipRoundCorners(ctx, W, H, 34);
  return c;
}

/* ---------------------------------------------------------- matcha & coaster */

export function buildCoaster() {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#6F4B34';
  ctx.fillRect(0, 0, S, S);
  const r = rng(55);
  // walnut rings
  for (let i = 0; i < 22; i += 1) {
    const rad = 20 + i * 12 + r() * 6;
    ctx.strokeStyle = i % 2 ? 'rgba(40,22,10,0.30)' : 'rgba(160,110,70,0.22)';
    ctx.lineWidth = 2 + r() * 4;
    ctx.beginPath();
    ctx.ellipse(S / 2 + (r() - 0.5) * 16, S / 2 + (r() - 0.5) * 16, rad, rad * (1.2 + r() * 0.1), 0.3, 0, Math.PI * 2);
    ctx.stroke();
  }
  addGrain(ctx, S, S, 8, 21);
  addFibres(ctx, S, S, { count: 260, seed: 8, light: '#C79A6D', dark: '#2A170B', alpha: 0.1, len: 34 });
  return c;
}

export function buildMatchaLiquid() {
  const S = 768;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const cx = S / 2, cy = S / 2, R = S / 2;
  const base = ctx.createRadialGradient(cx - 40, cy - 50, 20, cx, cy, R);
  base.addColorStop(0, '#B4CB8E');
  base.addColorStop(0.55, '#94B36D');
  base.addColorStop(0.9, '#74964F');
  base.addColorStop(1, '#5A7A3E');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, S, S);

  // cream & matcha marbling
  const r = rng(613);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i += 1) {
    const a0 = r() * Math.PI * 2;
    const rr = 40 + r() * (R * 0.72);
    const cream = i % 3 !== 0;
    ctx.strokeStyle = cream ? 'rgba(246,240,224,0.78)' : 'rgba(96,128,64,0.55)';
    ctx.lineWidth = 18 + r() * 46;
    ctx.shadowColor = cream ? 'rgba(246,240,224,0.5)' : 'rgba(96,128,64,0.4)';
    ctx.shadowBlur = 24;
    ctx.beginPath();
    const sx = cx + Math.cos(a0) * rr * 0.35, sy = cy + Math.sin(a0) * rr * 0.35;
    const ex = cx + Math.cos(a0 + 1.4 + r()) * rr, ey = cy + Math.sin(a0 + 1.4 + r()) * rr;
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(cx + Math.cos(a0 + 0.8) * rr * 1.05, cy + Math.sin(a0 + 0.8) * rr * 1.05, ex, ey);
    ctx.stroke();
  }
  ctx.restore();

  // matcha powder speckles
  for (let i = 0; i < 520; i += 1) {
    const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * R * 0.94;
    ctx.fillStyle = r() > 0.5 ? 'rgba(40,66,24,0.35)' : 'rgba(226,240,200,0.3)';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 1 + r() * 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  // glass-edge shade
  const rim = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R);
  rim.addColorStop(0, 'rgba(0,0,0,0)');
  rim.addColorStop(0.82, 'rgba(20,34,12,0.20)');
  rim.addColorStop(1, 'rgba(12,20,8,0.62)');
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, S, S);
  return c;
}

/* ---------------------------------------------------------- tools sheet */

export function buildToolsSheet() {
  const W = 1080, H = 1700;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const ink = '#1B2A55';
  ctx.fillStyle = '#C7D3F2';
  ctx.fillRect(0, 0, W, H);

  // ruled lines
  ctx.strokeStyle = 'rgba(110,136,204,0.36)';
  ctx.lineWidth = 3;
  for (let y = 250; y < H - 20; y += 74) {
    ctx.beginPath();
    ctx.moveTo(22, y);
    ctx.lineTo(W - 22, y);
    ctx.stroke();
  }
  addBlotches(ctx, W, H, { count: 16, seed: 14, colors: ['rgba(255,255,255,0.14)', 'rgba(29,44,86,0.06)'], rMin: 0.1, rMax: 0.4 });
  addFibres(ctx, W, H, { count: 520, seed: 19, light: '#ffffff', dark: '#1B2A55', alpha: 0.055, len: 30 });
  addGrain(ctx, W, H, 7, 43);

  // washi tape at top
  ctx.save();
  ctx.translate(W / 2, 30);
  ctx.rotate(0.015);
  ctx.fillStyle = 'rgba(255,255,255,0.42)';
  ctx.fillRect(-120, -26, 240, 54);
  ctx.fillStyle = 'rgba(217,92,74,0.35)';
  for (let i = -100; i < 100; i += 34) { ctx.beginPath(); ctx.arc(i, 0, 8, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();

  // heading
  ctx.fillStyle = ink;
  ctx.font = '700 206px "Caveat", cursive';
  ctx.fillText('tools', 46, 236);
  squiggle(ctx, 56, 268, 380, { color: ink, width: 9, seed: 6, amp: 5 });

  // pencil doodle (top right of the heading row)
  ctx.save();
  ctx.translate(840, 156);
  ctx.rotate(-0.42);
  roundRect(ctx, -160, -30, 250, 60, 8);
  ctx.fillStyle = '#E9CD58';
  ctx.fill();
  ctx.fillStyle = '#D8B48A';
  ctx.beginPath(); ctx.moveTo(90, -30); ctx.lineTo(150, 0); ctx.lineTo(90, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2B2F35';
  ctx.beginPath(); ctx.moveTo(128, -13); ctx.lineTo(150, 0); ctx.lineTo(128, 13); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E08B7A';
  roundRect(ctx, -196, -30, 40, 60, 8); ctx.fill();
  ctx.fillStyle = '#B9C0CC';
  ctx.fillRect(-162, -30, 16, 60);
  ctx.strokeStyle = 'rgba(27,42,85,0.5)';
  ctx.lineWidth = 4;
  roundRect(ctx, -196, -30, 340, 60, 8); ctx.stroke();
  ctx.restore();

  // small note above the phone
  ctx.font = '400 42px "Kalam", cursive';
  ctx.fillStyle = 'rgba(27,42,85,0.85)';
  ctx.fillText('open to Summer 2027', 600, 316);

  // sections
  const hits = [];
  const rowH = 222;
  const startY = 356;
  TOOLS.forEach((t, i) => {
    const y0 = startY + i * rowH;
    ctx.fillStyle = ink;
    ctx.font = '700 78px "Caveat", cursive';
    ctx.fillText(t.label, 46, y0 + 66);
    const lw = ctx.measureText(t.label).width;
    squiggle(ctx, 50, y0 + 86, Math.min(lw, 360), { color: '#D95C4A', width: 6, seed: 20 + i, amp: 4 });
    ctx.fillStyle = 'rgba(27,42,85,0.94)';
    ctx.font = '400 48px "Kalam", cursive';
    ctx.fillText(t.items[0], 50, y0 + 136);
    ctx.fillText(t.items[1], 50, y0 + 190);
    hits.push({ id: `tool:${i}`, x: 14, y: y0 - 4, w: 470, h: rowH - 10, W, H });
  });

  // faint doodles down the right edge (mostly under the phone in the desk view)
  ctx.save();
  ctx.translate(980, 420);
  ctx.strokeStyle = 'rgba(27,42,85,0.4)';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  edgeShade(ctx, W, H, 0.12, 0.04);
  clipRoundCorners(ctx, W, H, 18);
  return { canvas: c, hits, W, H };
}

/* ------------------------------------------------------- sticker sheet prop */

export function buildStickerSheet() {
  const W = 512, H = 700;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  roundRect(ctx, 0, 0, W, H, 16);
  ctx.fillStyle = '#F1EFE8';
  ctx.fill();
  ctx.save();
  roundRect(ctx, 0, 0, W, H, 16);
  ctx.clip();
  const r = rng(31);
  // backing grid of die-cut stickers
  const items = [
    ['#A9BCEB', 140, 130, 'cloud'],
    ['#D95C4A', 360, 130, 'heart'],
    ['#E7D47A', 140, 320, 'star'],
    ['#9ECAB8', 360, 320, 'smile'],
    ['#6994A6', 140, 510, 'bolt'],
    ['#C29B70', 360, 510, 'checker'],
  ];
  items.forEach(([col, x, y, kind]) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((r() - 0.5) * 0.2);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    roundRect(ctx, -84, -76, 168, 152, 26);
    ctx.fill();
    ctx.fillStyle = col;
    if (kind === 'cloud') {
      ctx.beginPath(); ctx.arc(-30, 8, 26, 0, Math.PI * 2); ctx.arc(0, -10, 34, 0, Math.PI * 2); ctx.arc(34, 10, 24, 0, Math.PI * 2); ctx.fill();
    } else if (kind === 'heart') {
      ctx.beginPath(); ctx.moveTo(0, 44); ctx.bezierCurveTo(-76, -12, -42, -66, 0, -18); ctx.bezierCurveTo(42, -66, 76, -12, 0, 44); ctx.fill();
    } else if (kind === 'star') {
      ctx.beginPath();
      for (let k = 0; k < 10; k += 1) { const rr = k % 2 ? 24 : 52; const a = (k * Math.PI) / 5 - Math.PI / 2; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.fill();
    } else if (kind === 'smile') {
      ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0E3027';
      ctx.beginPath(); ctx.arc(-16, -10, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(16, -10, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0E3027'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 4, 22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    } else if (kind === 'bolt') {
      boltPath(ctx, 0, 0, 92);
      ctx.fill();
    } else {
      for (let a = 0; a < 4; a += 1) for (let b = 0; b < 3; b += 1) { if ((a + b) % 2 === 0) ctx.fillRect(-64 + a * 33, -48 + b * 33, 31, 31); }
    }
    ctx.restore();
  });
  addGrain(ctx, W, H, 5, 41);
  edgeShade(ctx, W, H, 0.1, 0.05);
  ctx.restore();
  return c;
}

/* ------------------------------------------------------ lanyard ribbon */

export function buildLanyard() {
  // tileable along u (length). v across the ribbon width.
  const W = 512, H = 128;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#F2E7D5';
  ctx.fillRect(0, 0, W, H);
  // woven texture
  for (let y = 0; y < H; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(0,0,0,0.045)' : 'rgba(255,255,255,0.10)';
    ctx.fillRect(0, y, W, 1.5);
  }
  // coral hearts + text in the middle band
  ctx.fillStyle = '#D95C4A';
  for (let x = 30; x < W; x += 128) {
    ctx.save();
    ctx.translate(x, H / 2);
    ctx.beginPath(); ctx.moveTo(0, 16); ctx.bezierCurveTo(-28, -4, -15, -24, 0, -8); ctx.bezierCurveTo(15, -24, 28, -4, 0, 16); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#1B2A55';
  ctx.font = '700 30px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  for (let x = 62; x < W; x += 128) {
    ctx.fillText('MINAPARK', x, H / 2 + 1);
  }
  // edge stitching
  ctx.fillStyle = 'rgba(29,44,86,0.25)';
  ctx.fillRect(0, 6, W, 3);
  ctx.fillRect(0, H - 9, W, 3);
  addGrain(ctx, W, H, 6, 67);
  return c;
}

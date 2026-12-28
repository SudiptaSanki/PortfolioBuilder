// SPIN ARCHIVE — procedural cover art and spine labels.
// Every sleeve is drawn in code with Canvas 2D from a per-album palette and
// pattern family. No image files, no external art, no generated bitmaps.
// drawCover() renders in a 512 × 512 logical space and scales to any pixel size.

const TAU = Math.PI * 2;

const SERIF = '"Instrument Serif", Georgia, "Times New Roman", serif';
const SANS = 'Switzer, system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO = '"Commit Mono", ui-monospace, "SFMono-Regular", Menlo, monospace';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
}

function ring(ctx, x, y, r, color, lw, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.stroke();
  ctx.restore();
}

function scrim(ctx, fromY, color, strength = 0.95) {
  const g = ctx.createLinearGradient(0, fromY, 0, 512);
  g.addColorStop(0, hexA(color, 0));
  g.addColorStop(0.55, hexA(color, strength * 0.72));
  g.addColorStop(1, hexA(color, strength));
  ctx.fillStyle = g;
  ctx.fillRect(0, fromY, 512, 512 - fromY);
}

function hexA(hex, alpha) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, '$1$1') : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function fitFont(ctx, text, maxW, startPx, family, weight = 400, italic = false) {
  let px = startPx;
  for (let i = 0; i < 40; i += 1) {
    ctx.font = `${italic ? 'italic ' : ''}${weight} ${px}px ${family}`;
    if (ctx.measureText(text).width <= maxW) break;
    px -= 1.5;
  }
  return px;
}

function serifTitle(ctx, text, x, y, px, maxW, color, italic = false) {
  const size = fitFont(ctx, text, maxW, px, SERIF, 400, italic);
  ctx.save();
  ctx.font = `${italic ? 'italic ' : ''}400 ${size}px ${SERIF}`;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, y);
  ctx.restore();
  return size;
}

function sansLine(ctx, text, x, y, px, color, weight = 600, maxW = 440, align = 'left') {
  let size = px;
  for (let i = 0; i < 20; i += 1) {
    ctx.font = `${weight} ${size}px ${SANS}`;
    if (ctx.measureText(text).width <= maxW) break;
    size -= 0.75;
  }
  ctx.save();
  ctx.font = `${weight} ${size}px ${SANS}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.restore();
  return size;
}

function monoLine(ctx, text, x, y, px, color, opts = {}) {
  ctx.save();
  ctx.font = `${opts.weight || 400} ${px}px ${MONO}`;
  ctx.fillStyle = color;
  ctx.textAlign = opts.align || 'left';
  if ('letterSpacing' in ctx) ctx.letterSpacing = opts.tracking || '0.6px';
  ctx.fillText(text, x, y);
  ctx.restore();
}

function credit(ctx, album, x, y, color, align = 'left') {
  monoLine(ctx, `${album.catalog}  ${album.year}`, x, y, 11.5, color, { align, tracking: '1.1px' });
}

function labelMark(ctx, x, y, color, align = 'left') {
  monoLine(ctx, 'SPIN ARCHIVE', x, y, 10.5, color, { align, weight: 700, tracking: '1.8px' });
}

// ---------------------------------------------------------------- 01 tide
function drawTide(ctx, al) {
  const c = al.cover;
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#154640');
  g.addColorStop(0.55, c.bg);
  g.addColorStop(1, '#071A18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // buoy sun
  circle(ctx, 384, 118, 42, c.a);
  ring(ctx, 384, 118, 54, c.ink, 1.2, 0.35);
  ring(ctx, 384, 118, 66, c.ink, 1, 0.18);
  circle(ctx, 384, 118, 4, c.bg);

  // tidal lines
  for (let i = 0; i < 30; i += 1) {
    const y0 = 196 + i * 10.2;
    const amp = 3 + i * 0.72;
    ctx.beginPath();
    for (let x = -8; x <= 520; x += 8) {
      const y = y0 + Math.sin(x * 0.017 + i * 0.52) * amp + Math.sin(x * 0.004 + i * 0.1) * 4;
      if (x === -8) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = i % 3 === 0 ? hexA(c.ink, 0.62) : hexA(c.b, 0.42 + (i % 4) * 0.07);
    ctx.lineWidth = i % 5 === 0 ? 1.7 : 1.05;
    ctx.stroke();
  }
  scrim(ctx, 0, c.bg, 0.55);

  labelMark(ctx, 36, 44, hexA(c.ink, 0.8));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.78), 'right');
  serifTitle(ctx, al.title, 36, 92, 62, 440, c.ink);
  sansLine(ctx, al.artist, 38, 122, 15, c.b, 500);
  monoLine(ctx, al.genre, 38, 144, 10.5, hexA(c.b, 0.75));
}

// ---------------------------------------------------------------- 02 rooms
function drawRooms(ctx, al) {
  const c = al.cover;
  rect(ctx, 0, 0, 512, 512, c.bg);
  const vx = 256;
  const vy = 256;
  // converging floor and ceiling lines
  ctx.save();
  for (let j = -9; j <= 9; j += 1) {
    ctx.beginPath();
    ctx.moveTo(vx + j * 42, 512);
    ctx.lineTo(vx + j * 6.3, vy);
    ctx.strokeStyle = hexA(c.a, 0.34);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(vx + j * 42, 0);
    ctx.lineTo(vx + j * 6.3, vy);
    ctx.strokeStyle = hexA(c.a, 0.2);
    ctx.stroke();
  }
  for (let j = 1; j <= 6; j += 1) {
    const yB = 512 - Math.pow(j / 7, 1.4) * 240;
    ctx.beginPath();
    ctx.moveTo(0, yB);
    ctx.lineTo(512, yB);
    ctx.strokeStyle = hexA(c.a, 0.2);
    ctx.stroke();
  }
  // nested room frames
  for (let k = 0; k < 12; k += 1) {
    const t = k / 12;
    const w = Math.pow(1 - t, 1.55) * 430 + 22;
    const h = Math.pow(1 - t, 1.55) * 300 + 14;
    const cy = vy + (1 - t) * 18 - 10;
    const col = k % 3 === 0 ? c.b : c.a;
    ctx.strokeStyle = hexA(col, 0.95 - t * 0.55);
    ctx.lineWidth = k === 0 ? 2.2 : 1.4;
    ctx.strokeRect(vx - w / 2, cy - h / 2, w, h);
  }
  // glowing far room
  ctx.save();
  ctx.shadowColor = c.b;
  ctx.shadowBlur = 34;
  rect(ctx, vx - 13, vy - 11, 26, 22, '#F6E1C6');
  ctx.restore();
  ctx.restore();

  scrim(ctx, 318, c.bg, 0.97);
  labelMark(ctx, 36, 44, hexA(c.ink, 0.78));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.8), 'right');
  sansLine(ctx, al.artist, 38, 408, 14, c.b, 600);
  serifTitle(ctx, al.title, 36, 462, 66, 440, c.ink);
  monoLine(ctx, al.genre, 38, 488, 10.5, hexA(c.ink, 0.62));
}

// ---------------------------------------------------------------- 03 radar
function drawRadar(ctx, al) {
  const c = al.cover;
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#0C2545');
  g.addColorStop(1, '#061428');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const cx = 404;
  const cy = 300;
  // radar rings and spokes
  [46, 96, 146, 196, 246, 296].forEach((r, i) => ring(ctx, cx, cy, r, c.a, i === 0 ? 1.6 : 1.1, 0.5 - i * 0.045));
  for (let k = 0; k < 12; k += 1) {
    const a = (k / 12) * TAU + 0.26;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 300, cy + Math.sin(a) * 300);
    ctx.strokeStyle = hexA(c.a, 0.18);
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  // sweep
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, 300, -1.32, -0.62);
  ctx.closePath();
  const sweep = ctx.createRadialGradient(cx, cy, 10, cx, cy, 300);
  sweep.addColorStop(0, hexA(c.a, 0.3));
  sweep.addColorStop(1, hexA(c.a, 0.02));
  ctx.fillStyle = sweep;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + Math.cos(-1.32) * 300, cy + Math.sin(-1.32) * 300);
  ctx.strokeStyle = hexA(c.a, 0.85);
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  // moon
  circle(ctx, 86, 104, 27, c.ink);
  circle(ctx, 96, 96, 24, '#0C2545');
  // container stacks
  const blocks = [
    [28, 446, 54, 44, c.a], [86, 430, 64, 60, c.b], [154, 452, 46, 38, c.c], [204, 418, 70, 72, c.ink],
    [278, 440, 58, 50, c.a], [340, 426, 62, 64, c.b], [406, 450, 42, 40, c.c], [452, 436, 42, 54, c.a],
  ];
  blocks.forEach(([x, y, w, h, col]) => {
    rect(ctx, x, y, w, h, col);
    ctx.save();
    ctx.globalAlpha = 0.22;
    for (let ry = y + 8; ry < y + h - 4; ry += 9) rect(ctx, x + 3, ry, w - 6, 1.5, '#061428');
    ctx.restore();
  });
  labelMark(ctx, 36, 44, hexA(c.ink, 0.8));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.78), 'right');
  serifTitle(ctx, al.title, 36, 96, 62, 380, c.ink);
  sansLine(ctx, al.artist, 38, 126, 15, c.a, 500);
  monoLine(ctx, al.genre, 38, 148, 10.5, hexA(c.ink, 0.6));
}

// ---------------------------------------------------------------- 04 paper
function drawPaper(ctx, al) {
  const c = al.cover;
  rect(ctx, 0, 0, 512, 512, c.bg);
  const edges = [0, 42, 78, 126, 168, 224, 262, 314, 352, 404, 448, 512];
  const fills = [c.ink, c.c, c.a, c.c, c.ink, c.b, c.c, c.ink, c.c, c.a, c.ink];
  edges.forEach((x0, i) => {
    if (i === edges.length - 1) return;
    const x1 = edges[i + 1];
    const top0 = 54 + Math.abs(x0 - 256) * 0.12;
    const top1 = 54 + Math.abs(x1 - 256) * 0.12;
    const bot0 = 286 + Math.abs(x0 - 256) * 0.2;
    const bot1 = 286 + Math.abs(x1 - 256) * 0.2;
    ctx.beginPath();
    ctx.moveTo(x0, top0);
    ctx.lineTo(x1, top1);
    ctx.lineTo(x1, bot1);
    ctx.lineTo(x0, bot0);
    ctx.closePath();
    ctx.fillStyle = fills[i % fills.length];
    ctx.fill();
    const grad = ctx.createLinearGradient(x0, 0, x1, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0.18)');
    grad.addColorStop(0.45, 'rgba(255,255,255,0.08)');
    grad.addColorStop(1, 'rgba(0,0,0,0.1)');
    ctx.fillStyle = grad;
    ctx.fill();
  });
  // pleat shadow line
  ctx.beginPath();
  ctx.moveTo(0, 60);
  ctx.quadraticCurveTo(256, 96, 512, 60);
  ctx.strokeStyle = hexA(c.ink, 0.12);
  ctx.lineWidth = 10;
  ctx.stroke();
  // red corner fold
  ctx.beginPath();
  ctx.moveTo(512, 0);
  ctx.lineTo(512, 66);
  ctx.lineTo(446, 0);
  ctx.closePath();
  ctx.fillStyle = c.a;
  ctx.fill();
  // thin rule + notes
  rect(ctx, 36, 352, 440, 1.2, hexA(c.ink, 0.55));
  // three small paper "voices" dots
  [0, 1, 2, 3, 4, 5, 6].forEach((i) => {
    const x = 40 + i * 18;
    circle(ctx, x, 376, i % 2 ? 3.2 : 4.6, i % 3 === 0 ? c.a : hexA(c.ink, 0.7));
  });
  labelMark(ctx, 36, 44, hexA(c.ink, 0.72));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.72), 'right');
  sansLine(ctx, al.artist, 38, 414, 14, c.a, 600);
  serifTitle(ctx, al.title, 36, 470, 68, 440, c.ink);
  monoLine(ctx, al.genre, 38, 490, 10.5, hexA(c.ink, 0.58));
}

// ---------------------------------------------------------------- 05 glitch
function drawGlitch(ctx, al) {
  const c = al.cover;
  rect(ctx, 0, 0, 512, 512, c.bg);
  const rnd = mulberry32(hashString(al.id + 'glitch'));
  const cols = [c.a, c.b, c.c, c.ink];
  // pixel field behind the flower
  for (let y = 172; y < 512; y += 8) {
    if (rnd() < 0.55) {
      const x = Math.floor(rnd() * 420);
      const w = 28 + Math.floor(rnd() * 190);
      ctx.globalAlpha = 0.28 + rnd() * 0.4;
      rect(ctx, x, y, w, 6, cols[Math.floor(rnd() * 3)]);
    }
    if (rnd() < 0.22) {
      ctx.globalAlpha = 0.75;
      rect(ctx, Math.floor(rnd() * 470), y + 2, 14 + rnd() * 40, 2, rnd() < 0.5 ? c.a : c.b);
    }
  }
  ctx.globalAlpha = 1;
  // pixel flower: dithered disc with a wobbling radius
  const fx = 256;
  const fy = 344;
  const cell = 9;
  for (let gy = 0; gy < 512; gy += cell) {
    for (let gx = 0; gx < 512; gx += cell) {
      const dx = gx + cell / 2 - fx;
      const dy = gy + cell / 2 - fy;
      const r = Math.sqrt(dx * dx + dy * dy);
      const th = Math.atan2(dy, dx);
      const rad = 88 + Math.cos(th * 5 + 0.4) * 24;
      if (r < rad) {
        const edge = r > rad - 16;
        if ((gx / cell + gy / cell) % 2 === 0 || !edge) {
          ctx.globalAlpha = edge && (gx / cell + gy / cell) % 2 ? 0.36 : 0.95;
          rect(ctx, gx + 1, gy + 1, cell - 2, cell - 2, r < 26 ? c.b : c.a);
        }
      }
    }
  }
  ctx.globalAlpha = 1;
  // scan tear across the title
  ctx.globalAlpha = 0.5;
  rect(ctx, 0, 76, 512, 3, c.b);
  rect(ctx, 120, 112, 260, 2, c.a);
  ctx.globalAlpha = 1;
  labelMark(ctx, 36, 44, hexA(c.ink, 0.85));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.85), 'right');
  ctx.save();
  ctx.font = `700 44px ${SANS}`;
  ctx.fillStyle = c.ink;
  ctx.fillText(al.title, 36, 106);
  ctx.restore();
  sansLine(ctx, al.artist, 38, 134, 15, c.a, 600);
  monoLine(ctx, al.genre, 38, 156, 10.5, hexA(c.b, 0.9));
  monoLine(ctx, al.catalog, 476, 490, 11.5, hexA(c.ink, 0.9), { align: 'right' });
  rect(ctx, 0, 0, 512, 512, 'rgba(0,0,0,0)');
}

// ---------------------------------------------------------------- 06 concrete
function drawConcrete(ctx, al) {
  const c = al.cover;
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#24272B');
  g.addColorStop(1, '#141618');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  // rust arc
  ctx.save();
  ctx.beginPath();
  ctx.arc(214, 330, 188, -2.55, -0.85);
  ctx.strokeStyle = c.a;
  ctx.lineWidth = 30;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();
  ring(ctx, 214, 330, 248, c.ink, 1, 0.22);
  // halftone
  for (let y = 14; y < 512; y += 12) {
    for (let x = 14; x < 512; x += 12) {
      const dx = x - 214;
      const dy = y - 336;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const t = Math.max(0, 1 - dist / 330);
      const r = Math.pow(t, 1.55) * 6.6;
      if (r > 0.35) {
        circle(ctx, x, y, r, hexA(c.ink, 0.86));
      }
    }
  }
  scrim(ctx, 330, '#141618', 0.98);
  labelMark(ctx, 36, 44, hexA(c.ink, 0.78));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.78), 'right');
  sansLine(ctx, al.artist, 38, 410, 14, c.a, 600);
  serifTitle(ctx, al.title, 36, 464, 64, 440, '#EDEAE2');
  monoLine(ctx, al.genre, 38, 488, 10.5, hexA(c.ink, 0.58));
}

// ---------------------------------------------------------------- 07 horizon
function drawHorizon(ctx, al) {
  const c = al.cover;
  const sky = ctx.createLinearGradient(0, 0, 0, 282);
  sky.addColorStop(0, '#DCEDF2');
  sky.addColorStop(1, '#C3DEE8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 282);
  const sea = ctx.createLinearGradient(0, 282, 0, 512);
  sea.addColorStop(0, '#1C4A66');
  sea.addColorStop(1, '#0D2A3E');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 282, 512, 230);
  // sun and glitter path
  circle(ctx, 376, 152, 52, c.a);
  ring(ctx, 376, 152, 66, c.a, 1.2, 0.5);
  for (let i = 0; i < 8; i += 1) {
    ctx.globalAlpha = 0.62 - i * 0.06;
    rect(ctx, 376 - 44 + i * 5, 296 + i * 15, 88 - i * 10, 4, c.a);
  }
  ctx.globalAlpha = 1;
  // ferry
  rect(ctx, 252, 286, 244, 52, '#102C40');
  rect(ctx, 310, 250, 138, 36, '#F7FAFA');
  rect(ctx, 326, 240, 34, 12, '#102C40');
  for (let i = 0; i < 7; i += 1) rect(ctx, 320 + i * 18, 260, 10, 12, '#7FAFC4');
  // reflection
  ctx.globalAlpha = 0.22;
  rect(ctx, 252, 338, 244, 46, '#F7FAFA');
  ctx.globalAlpha = 1;
  // water lines
  [430, 458, 486].forEach((y, i) => {
    ctx.beginPath();
    ctx.moveTo(36 + i * 30, y);
    ctx.lineTo(476 - i * 40, y);
    ctx.strokeStyle = hexA('#D3E7EE', 0.34);
    ctx.lineWidth = 1.3;
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.moveTo(0, 282);
  ctx.lineTo(512, 282);
  ctx.strokeStyle = hexA('#F7FAFA', 0.75);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  labelMark(ctx, 36, 44, hexA(c.b, 0.75));
  credit(ctx, al, 476, 44, hexA(c.b, 0.75), 'right');
  serifTitle(ctx, al.title, 36, 104, 68, 400, c.ink);
  sansLine(ctx, al.artist, 38, 134, 15, c.ink, 600);
  monoLine(ctx, al.genre, 38, 156, 10.5, hexA(c.ink, 0.72));
}

// ---------------------------------------------------------------- 08 bloom
function drawBloom(ctx, al) {
  const c = al.cover;
  rect(ctx, 0, 0, 512, 512, c.bg);
  ctx.save();
  ctx.filter = 'blur(34px)';
  circle(ctx, 132, 340, 138, hexA(c.a, 0.92));
  circle(ctx, 372, 196, 128, hexA(c.b, 0.84));
  circle(ctx, 388, 420, 150, hexA(c.c, 0.72));
  circle(ctx, 108, 122, 92, hexA(c.ink, 0.32));
  ctx.restore();
  // hiss waveform
  ctx.beginPath();
  for (let x = 36; x <= 476; x += 3) {
    const env = Math.sin(((x - 36) / 440) * Math.PI);
    const y = 236 + Math.sin(x * 0.42) * 7 * env + Math.sin(x * 0.07) * 16 * env;
    if (x === 36) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = hexA(c.ink, 0.72);
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // grain
  const rnd = mulberry32(hashString(al.id + 'bloom'));
  for (let i = 0; i < 2600; i += 1) {
    ctx.globalAlpha = 0.05 + rnd() * 0.07;
    ctx.fillStyle = rnd() < 0.5 ? '#FFFFFF' : '#000000';
    ctx.fillRect(Math.floor(rnd() * 512), Math.floor(rnd() * 512), 1.4, 1.4);
  }
  ctx.globalAlpha = 1;
  scrim(ctx, 330, '#161A33', 0.86);
  labelMark(ctx, 36, 44, hexA(c.ink, 0.85));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.85), 'right');
  sansLine(ctx, al.artist, 38, 408, 14, c.a, 600);
  serifTitle(ctx, al.title, 36, 466, 70, 440, c.ink, true);
  monoLine(ctx, al.genre, 38, 489, 10.5, hexA(c.ink, 0.66));
}

// ---------------------------------------------------------------- 09 contour
function drawContour(ctx, al) {
  const c = al.cover;
  const g = ctx.createRadialGradient(318, 236, 20, 318, 236, 380);
  g.addColorStop(0, '#1A3833');
  g.addColorStop(1, c.bg);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const cx = 318;
  const cy = 236;
  for (let k = 0; k < 14; k += 1) {
    const base = 22 + k * 17.8;
    ctx.beginPath();
    for (let i = 0; i <= 140; i += 1) {
      const th = (i / 140) * TAU;
      const r = base * (1 + 0.1 * Math.sin(3 * th + k * 0.16) + 0.06 * Math.sin(5 * th - k * 0.11) + 0.05 * Math.cos(2 * th + 0.4));
      const x = cx + Math.cos(th) * r;
      const y = cy + Math.sin(th) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = hexA(k % 5 === 4 ? c.b : c.a, Math.max(0.25, 0.9 - k * 0.045));
    ctx.lineWidth = k === 0 ? 2.2 : 1.35;
    ctx.stroke();
  }
  circle(ctx, cx, cy, 5, c.b);
  scrim(ctx, 330, c.bg, 0.97);
  labelMark(ctx, 36, 44, hexA(c.ink, 0.8));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.8), 'right');
  sansLine(ctx, al.artist, 38, 412, 14, c.a, 600);
  serifTitle(ctx, al.title, 36, 466, 68, 440, c.ink);
  monoLine(ctx, al.genre, 38, 490, 10.5, hexA(c.ink, 0.6));
}

// ---------------------------------------------------------------- 10 patch
function drawPatch(ctx, al) {
  const c = al.cover;
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#4A2A5A');
  g.addColorStop(1, '#2A1736');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  // cloud
  ctx.save();
  ctx.globalAlpha = 0.95;
  circle(ctx, 392, 92, 30, c.ink);
  circle(ctx, 428, 104, 21, c.ink);
  circle(ctx, 358, 106, 19, c.ink);
  rect(ctx, 356, 94, 86, 30, c.ink);
  ctx.restore();
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(366 + i * 20, 132);
    ctx.lineTo(360 + i * 20, 150);
    ctx.strokeStyle = hexA(c.b, 0.9);
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  // jacks and cables
  const jacks = [
    [68, 268], [178, 236], [286, 282], [404, 250], [100, 372], [218, 348], [346, 404], [462, 356],
    [156, 474], [284, 486], [410, 470],
  ];
  const cables = [
    [0, 2, c.c], [2, 5, c.a], [1, 3, c.b], [1, 6, c.c], [5, 7, c.a], [4, 6, c.b], [8, 9, c.c], [9, 10, c.a],
    [6, 7, c.b], [0, 4, c.b], [3, 7, c.c],
  ];
  cables.forEach(([a, b, col]) => {
    const [x1, y1] = jacks[a];
    const [x2, y2] = jacks[b];
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const bend = (b % 2 ? 1 : -1) * 46;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(mx, my + bend, mx, my + bend, x2, y2);
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.82;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.globalAlpha = 1;
  });
  jacks.forEach(([x, y]) => {
    circle(ctx, x, y, 15, '#22122D');
    ring(ctx, x, y, 15, c.b, 3, 0.95);
    ring(ctx, x, y, 7, c.a, 2, 0.95);
    circle(ctx, x, y, 2.4, c.a);
  });
  labelMark(ctx, 36, 44, hexA(c.ink, 0.85));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.85), 'right');
  serifTitle(ctx, 'Micro', 36, 94, 68, 250, c.ink);
  serifTitle(ctx, 'climate', 36, 154, 68, 300, c.ink);
  sansLine(ctx, al.artist, 38, 186, 14, c.a, 600);
  monoLine(ctx, al.genre, 38, 206, 10.5, hexA(c.ink, 0.62));
}

// ---------------------------------------------------------------- 11 staff
function drawStaff(ctx, al) {
  const c = al.cover;
  rect(ctx, 0, 0, 512, 512, c.bg);
  // paper flecks
  const rnd = mulberry32(hashString(al.id + 'staff'));
  for (let i = 0; i < 900; i += 1) {
    ctx.globalAlpha = 0.05 + rnd() * 0.05;
    ctx.fillStyle = '#3A5A78';
    ctx.fillRect(Math.floor(rnd() * 512), Math.floor(rnd() * 512), 1.2, 1.2);
  }
  ctx.globalAlpha = 1;
  // staff
  for (let i = 0; i < 5; i += 1) {
    rect(ctx, 36, 132 + i * 10, 440, 1.5, hexA(c.ink, 0.85));
  }
  // notes
  [104, 196, 258, 398].forEach((x, i) => {
    const y = [152, 142, 162, 147][i];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.3);
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.5, 5.2, 0, 0, TAU);
    ctx.fillStyle = c.ink;
    ctx.fill();
    ctx.restore();
    rect(ctx, x + 6.4, y - 34, 1.8, 34, c.ink);
  });
  // pencil scribble
  ctx.beginPath();
  for (let x = 36; x <= 476; x += 4) {
    const y = 158 + Math.sin(x * 0.029) * 30 + Math.sin(x * 0.011 + 1) * 18;
    if (x === 36) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = c.a;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.translate(3, 5);
  ctx.stroke();
  ctx.restore();
  // pencil circle around a peak
  ctx.save();
  ctx.translate(336, 128);
  ctx.rotate(-0.18);
  ctx.beginPath();
  ctx.ellipse(0, 0, 28, 18, 0, 0, TAU);
  ctx.strokeStyle = c.a;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  // tape strip
  ctx.save();
  ctx.translate(438, 64);
  ctx.rotate(0.5);
  ctx.globalAlpha = 0.86;
  rect(ctx, -76, -17, 152, 34, c.b);
  ctx.globalAlpha = 0.5;
  rect(ctx, -76, -8, 152, 1.4, '#fff');
  ctx.restore();
  ctx.globalAlpha = 1;
  // title block
  serifTitle(ctx, al.title, 36, 332, 76, 440, c.c);
  sansLine(ctx, al.artist, 38, 368, 15.5, c.a, 600);
  rect(ctx, 36, 392, 440, 1.2, hexA(c.ink, 0.3));
  monoLine(ctx, al.genre, 38, 414, 10.5, hexA(c.ink, 0.7));
  labelMark(ctx, 36, 486, hexA(c.c, 0.8));
  credit(ctx, al, 476, 486, hexA(c.c, 0.8), 'right');
}

// ---------------------------------------------------------------- 12 prism
function drawPrism(ctx, al) {
  const c = al.cover;
  rect(ctx, 0, 0, 512, 512, c.bg);
  const cx = 322;
  const cy = 238;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(1.6px)';
  const hues = [0.9, 0.96, 0.03, 0.12, 0.2, 0.33, 0.45, 0.52, 0.6, 0.7, 0.8];
  hues.forEach((h, k) => {
    const r = 34 + k * 31;
    const start = k * 0.34 - 0.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, start + 1.55 * Math.PI);
    ctx.strokeStyle = `hsla(${h * 360}, 92%, 62%, 0.82)`;
    ctx.lineWidth = 9.5;
    ctx.lineCap = 'round';
    ctx.stroke();
  });
  ctx.restore();
  // inner ghost
  ring(ctx, cx, cy - 3, 22, c.ink, 2, 0.7);
  circle(ctx, cx, cy, 6, c.ink);
  // faint vertical beam
  const beam = ctx.createLinearGradient(0, 0, 0, 512);
  beam.addColorStop(0, 'rgba(255,255,255,0.0)');
  beam.addColorStop(0.45, 'rgba(255,255,255,0.09)');
  beam.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = beam;
  ctx.fillRect(150, 0, 46, 512);
  scrim(ctx, 330, c.bg, 0.94);
  labelMark(ctx, 36, 44, hexA(c.ink, 0.85));
  credit(ctx, al, 476, 44, hexA(c.ink, 0.85), 'right');
  sansLine(ctx, al.artist, 38, 412, 14, c.b, 600);
  serifTitle(ctx, al.title, 36, 468, 72, 440, c.ink);
  monoLine(ctx, al.genre, 38, 490, 10.5, hexA(c.ink, 0.66));
}

const DRAWERS = {
  tide: drawTide,
  rooms: drawRooms,
  radar: drawRadar,
  paper: drawPaper,
  glitch: drawGlitch,
  concrete: drawConcrete,
  horizon: drawHorizon,
  bloom: drawBloom,
  contour: drawContour,
  patch: drawPatch,
  staff: drawStaff,
  prism: drawPrism,
};

// Render a cover into an existing canvas element at `px` × `px` pixels.
export function renderCover(canvas, album, px = 512) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const target = Math.max(px, Math.round(px * dpr));
  canvas.width = target;
  canvas.height = target;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.save();
  ctx.scale(target / 512, target / 512);
  const fn = DRAWERS[album.cover.kind] || drawTide;
  fn(ctx, album);
  ctx.restore();
}

// Used for 3D textures: returns an offscreen canvas at exact pixel size.
export function makeCoverCanvas(album, px = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = px;
  canvas.height = px;
  const ctx = canvas.getContext('2d');
  ctx.scale(px / 512, px / 512);
  const fn = DRAWERS[album.cover.kind] || drawTide;
  fn(ctx, album);
  return canvas;
}

// Spine label for the Shelf layout: 128 × 1024 logical pixels, read top to bottom.
export function makeSpineCanvas(album, w = 128, h = 1024) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.scale(w / 128, h / 1024);
  const { spine } = album;
  rect(ctx, 0, 0, 128, 1024, spine.bg);
  // clear plastic sheen
  const sheen = ctx.createLinearGradient(0, 0, 128, 0);
  sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
  sheen.addColorStop(0.14, 'rgba(255,255,255,0.03)');
  sheen.addColorStop(0.82, 'rgba(0,0,0,0.06)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 128, 1024);
  rect(ctx, 26, 62, 76, 3, album.cover.a);
  monoLine(ctx, album.catalog, 64, 96, 17, spine.fg, { align: 'center', weight: 700, tracking: '1px' });
  // vertical title + artist
  ctx.save();
  ctx.translate(64, 136);
  ctx.rotate(Math.PI / 2);
  let size = 42;
  for (let i = 0; i < 20; i += 1) {
    ctx.font = `400 ${size}px ${SERIF}`;
    if (ctx.measureText(album.title).width <= 760) break;
    size -= 1.5;
  }
  ctx.fillStyle = spine.fg;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(album.title, 0, 6);
  const tw = ctx.measureText(album.title).width;
  ctx.font = `500 22px ${SANS}`;
  ctx.globalAlpha = 0.82;
  ctx.fillText(album.artist, tw + 26, 0);
  ctx.restore();
  monoLine(ctx, String(album.year), 64, 986, 17, spine.fg, { align: 'center', weight: 700, tracking: '1px' });
  rect(ctx, 26, 956, 76, 2, hexA(spine.fg, 0.35));
  return canvas;
}

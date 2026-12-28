// DITHER GATE — six procedural cover plates, painted live on a Canvas 2D.
// No external images: every cover is a deterministic composition of ordered
// dither cells, glyph cells and one acid seam, drawn at the case's native ratio.

const SLATE = '#13161B';
const CHALK = '#ECEFF3';
const ACID = '#3CFF8F';
const VIOLET = '#9B7BFF';

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

// Five-step print ramp from the slate ground, through violet, to chalk.
const TONES = ['#13161B', '#2A2647', '#7B62D8', '#B9A9FF', '#ECEFF3'];

const GLYPHS = ' .:-=+*#%@';
const MONO = '"IBM Plex Mono", ui-monospace, monospace';
const SANS = 'Archivo, "Archivo Fallback", system-ui, sans-serif';

const SIZES = {
  atlas: [960, 720],
  quadrant: [720, 960],
  ramp: [900, 720],
  gatefold: [960, 720],
  nocturne: [960, 660],
  signal: [960, 720],
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;

function tone(q) {
  return TONES[clamp(Math.round(q * 4), 0, 4)];
}

function bayerAt(ix, iy) {
  return BAYER[((iy % 4) + 4) % 4][((ix % 4) + 4) % 4] / 16;
}

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Fill a rect with ordered-dithered output of `lum(x, y) -> 0..1`,
 * evaluated in normalised cover coordinates (0..1).
 */
function paintDither(ctx, W, H, cell, rect, lum) {
  const x0 = rect ? Math.floor(rect.x * W) : 0;
  const y0 = rect ? Math.floor(rect.y * H) : 0;
  const x1 = rect ? Math.floor((rect.x + rect.w) * W) : W;
  const y1 = rect ? Math.floor((rect.y + rect.h) * H) : H;
  const c0 = Math.floor(x0 / cell) * cell;
  const r0 = Math.floor(y0 / cell) * cell;
  for (let py = r0; py < y1; py += cell) {
    const iy = Math.round(py / cell);
    for (let px = c0; px < x1; px += cell) {
      const ix = Math.round(px / cell);
      const u = (px + cell / 2) / W;
      const v = (py + cell / 2) / H;
      const l = clamp(lum(u, v), 0, 0.999);
      const q = Math.floor(l * 4 + bayerAt(ix, iy)) / 4;
      ctx.fillStyle = tone(q);
      ctx.fillRect(px - (px < x0 ? cell : 0), py - (py < y0 ? cell : 0), cell + 1, cell + 1);
    }
  }
}

/**
 * Fill a rect with an ASCII rendering of `lum(x, y) -> 0..1`.
 * Cells are glyph rectangles; bright cells turn acid green.
 */
function paintAscii(ctx, W, H, cw, ch, rect, lum) {
  const x0 = rect.x * W;
  const y0 = rect.y * H;
  const x1 = (rect.x + rect.w) * W;
  const y1 = (rect.y + rect.h) * H;
  const font = Math.round(ch * 0.92);
  ctx.font = `500 ${font}px ${MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  for (let py = y0; py < y1; py += ch) {
    for (let px = x0; px < x1; px += cw) {
      if (px + cw > x1 + 0.5 || py + ch > y1 + 0.5) continue;
      const u = (px + cw / 2) / W;
      const v = (py + ch / 2) / H;
      const l = clamp(lum(u, v), 0, 0.999);
      const gi = Math.floor(l * GLYPHS.length);
      const g = GLYPHS[Math.min(GLYPHS.length - 1, gi)];
      if (g === ' ') continue;
      ctx.fillStyle = l > 0.8 ? ACID : CHALK;
      ctx.fillText(g, px + cw / 2, py + ch * 0.8);
    }
  }
}

function seam(ctx, x, y, w, h, lw = 3) {
  ctx.strokeStyle = ACID;
  ctx.lineWidth = lw;
  ctx.strokeRect(x + lw / 2, y + lw / 2, w - lw, h - lw);
}

function microLabel(ctx, text, x, y, color = 'rgba(236,239,243,0.72)', size = 13) {
  ctx.font = `500 ${size}px ${MONO}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function cornerTicks(ctx, W, H, inset = 26, len = 14) {
  ctx.strokeStyle = 'rgba(236,239,243,0.55)';
  ctx.lineWidth = 1.5;
  const pts = [
    [inset, inset, 1, 1],
    [W - inset, inset, -1, 1],
    [inset, H - inset, 1, -1],
    [W - inset, H - inset, -1, -1],
  ];
  for (const [x, y, sx, sy] of pts) {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * len);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * len, y);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------------------
// 1. HALFTONE ATLAS — dithered ridges, a ringed specimen disc, one ASCII gate
// ---------------------------------------------------------------------------
function atlas(ctx, W, H) {
  ctx.fillStyle = SLATE;
  ctx.fillRect(0, 0, W, H);

  const ridge = (u, base, amp, f, ph) =>
    base + amp * Math.sin(u * f + ph) + amp * 0.45 * Math.sin(u * f * 2.3 + ph * 1.7);

  const lum = (u, v) => {
    // sky
    let l = 0.07 + 0.1 * (1 - v);
    // specimen disc upper right
    const dx = (u - 0.46) * (W / H);
    const dy = v - 0.4;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < 0.255) {
      const rings = 0.5 + 0.5 * Math.cos(d * 105 - 1.2);
      const lift = 1 - d / 0.255;
      l = 0.32 + 0.44 * lift + 0.2 * rings * lift;
      l += 0.22 * Math.exp(-((dx + 0.07) ** 2 + (dy + 0.07) ** 2) / 0.004);
    } else if (d < 0.275) {
      l = 0.9;
    }
    // three ridges rising from the bottom
    const r1 = ridge(u, 0.55, 0.06, 7.2, 0.4);
    const r2 = ridge(u, 0.67, 0.055, 5.4, 2.1);
    const r3 = ridge(u, 0.82, 0.045, 6.1, 4.2);
    if (v > r3) l = 0.86;
    else if (v > r2) l = 0.58;
    else if (v > r1) l = 0.3;
    return l;
  };

  paintDither(ctx, W, H, 8, null, lum);

  // ASCII gate on the left, slicing through the specimen disc and the ridge
  const g = { x: 0.07, y: 0.12, w: 0.41, h: 0.5 };
  ctx.fillStyle = SLATE;
  ctx.fillRect(g.x * W, g.y * H, g.w * W, g.h * H);
  paintAscii(ctx, W, H, 11, 18, g, lum);
  seam(ctx, g.x * W, g.y * H, g.w * W, g.h * H, 3);

  cornerTicks(ctx, W, H);
  microLabel(ctx, 'PLATE 12  BAYER 4x4', 44, H - 26);
  ctx.fillStyle = ACID;
  ctx.fillRect(44, H - 46, 26, 3);
}

// ---------------------------------------------------------------------------
// 2. QUADRANT COURIER — broadsheet: four inked quadrants, heavy rules, type
// ---------------------------------------------------------------------------
function quadrant(ctx, W, H) {
  ctx.fillStyle = SLATE;
  ctx.fillRect(0, 0, W, H);

  const lum = (u, v) => {
    const qx = u < 0.5 ? 0 : 1;
    const qy = v < 0.48 ? 0 : 1;
    const base = [
      [0.22, 0.05],
      [0.64, 0.36],
    ][qy][qx];
    const cxp = qx === 0 ? 0.25 : 0.75;
    const cyp = qy === 0 ? 0.24 : 0.74;
    const d = Math.hypot((u - cxp) * (W / H), v - cyp);
    let l = base + 0.32 * Math.max(0, 1 - d / 0.34);
    l += 0.09 * Math.sin((u * 9 + v * 6) * 2.2);
    return l;
  };

  paintDither(ctx, W, H, 8, { x: 0, y: 0, w: 1, h: 0.84 }, lum);

  // imposing rules and the masthead
  ctx.fillStyle = SLATE;
  ctx.fillRect(0, 0.48 * H - 8, W, 16);
  ctx.fillStyle = CHALK;
  ctx.fillRect(0, 0.48 * H - 1.5, W, 3);
  ctx.fillStyle = SLATE;
  ctx.fillRect(0.5 * W - 8, 0, 16, 0.84 * H);
  ctx.fillStyle = CHALK;
  ctx.fillRect(0.5 * W - 1.5, 0, 3, 0.84 * H);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = CHALK;
  ctx.font = `800 74px ${SANS}`;
  ctx.fillText('QUADRANT', 40, 0.445 * H);
  ctx.font = `500 22px ${MONO}`;
  ctx.fillStyle = ACID;
  ctx.fillText('COURIER 04', 44, 0.33 * H);
  ctx.fillStyle = CHALK;
  ctx.font = `500 15px ${MONO}`;

  // footer band: three rule rows of glyph bars
  const fy = 0.86;
  const rows = 3;
  for (let r = 0; r < rows; r++) {
    const y = (fy + r * 0.042) * H;
    const n = 44;
    for (let i = 0; i < n; i++) {
      const w = 6;
      const x = 44 + i * ((W - 88) / n);
      const l = 0.25 + 0.7 * Math.abs(Math.sin(i * 0.42 + r * 1.7));
      ctx.fillStyle = r === 1 && i % 9 === 4 ? ACID : CHALK;
      ctx.globalAlpha = l;
      ctx.fillRect(x, y, w, 9);
      ctx.globalAlpha = 1;
    }
  }
  microLabel(ctx, 'A BROADSHEET IN TWO INKS', 44, H - 24);
  microLabel(ctx, '12 COL', W - 110, H - 24);
}

// ---------------------------------------------------------------------------
// 3. RAMP INDEX — a specimen sheet of glyph ramps sweeping across density
// ---------------------------------------------------------------------------
function ramp(ctx, W, H) {
  ctx.fillStyle = SLATE;
  ctx.fillRect(0, 0, W, H);

  // ruler across the top
  ctx.strokeStyle = 'rgba(236,239,243,0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 32; i++) {
    const x = 40 + (i * (W - 80)) / 32;
    ctx.beginPath();
    ctx.moveTo(x, 34);
    ctx.lineTo(x, i % 4 === 0 ? 50 : 42);
    ctx.stroke();
  }

  const cols = 8;
  const rows = 9;
  const x0 = 40;
  const y0 = 78;
  const cw = (W - 80) / cols;
  const ch = (H - 78 - 64) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const u = c / (cols - 1);
      const v = r / (rows - 1);
      const l = clamp(0.14 + 0.86 * Math.pow(Math.abs(Math.sin(u * 3.1 + v * 1.9 + 0.5)), 1.25), 0, 1);
      const gi = Math.floor(l * GLYPHS.length);
      const g = GLYPHS[Math.min(GLYPHS.length - 1, gi)] || ' ';
      ctx.font = `500 17px ${MONO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      const bx = x0 + c * cw;
      const by = y0 + r * ch;
      // rule cell
      ctx.fillStyle = 'rgba(236,239,243,0.1)';
      ctx.fillRect(bx + 0.5, by + 0.5, cw - 1, ch - 1);
      // ramp strip
      ctx.fillStyle = l > 0.78 ? ACID : CHALK;
      ctx.globalAlpha = 0.34 + 0.66 * l;
      ctx.fillText((g + ' ').repeat(9).slice(0, 15), bx + 8, by + ch * 0.63);
      ctx.globalAlpha = 1;
      // density dot
      ctx.fillStyle = l > 0.78 ? ACID : VIOLET;
      ctx.fillRect(bx + 8, by + ch - 13, Math.max(2, Math.round(26 * l)), 3);
    }
  }

  // the reference ramp along the bottom
  ctx.font = `600 30px ${MONO}`;
  ctx.fillStyle = CHALK;
  ctx.textAlign = 'left';
  const base = GLYPHS.split('').join(' ');
  ctx.fillText(base, 40, H - 26);
  ctx.fillStyle = ACID;
  ctx.fillRect(40, H - 58, W - 80, 2);
}

// ---------------------------------------------------------------------------
// 4. GATEFOLD 04 — a dithered portrait split by a gatefold seam, ASCII right
// ---------------------------------------------------------------------------
function gatefold(ctx, W, H) {
  ctx.fillStyle = SLATE;
  ctx.fillRect(0, 0, W, H);

  const lum = (u, v) => {
    // soft portrait: head, neck, shoulders, lit from upper left, straddling the fold
    let l = 0.07 + 0.08 * (1 - v);
    const hx = (u - 0.48) * (W / H);
    const hy = v - 0.4;
    const hd = Math.sqrt((hx / 0.195) ** 2 + (hy / 0.25) ** 2);
    if (hd < 1) {
      const shade = clamp(0.78 - 0.32 * (hx / 0.195) - 0.24 * (hy / 0.25), 0.08, 1);
      l = 0.3 + 0.62 * shade;
    }
    // neck
    if (Math.abs((u - 0.48) * (W / H)) < 0.075 && v > 0.58 && v < 0.8) {
      l = 0.34 + 0.3 * clamp(0.6 - (u - 0.48) * 2.2, 0.05, 1);
    }
    // shoulders
    const sd = Math.sqrt((((u - 0.48) * (W / H)) / 0.36) ** 2 + ((v - 1.04) / 0.4) ** 2);
    if (sd < 1 && v > 0.64) {
      const shade = clamp(0.7 - 0.35 * (u - 0.48) / 0.36, 0.1, 1);
      l = 0.22 + 0.6 * shade;
    }
    // rim light
    l += 0.16 * Math.exp(-(((u - 0.34) * W / H) ** 2 + (v - 0.3) ** 2) / 0.012);
    return l;
  };

  paintDither(ctx, W, H, 8, null, lum);

  // right page: ASCII gate, its left border doubles as the gatefold seam
  const g = { x: 0.5, y: 0.07, w: 0.43, h: 0.86 };
  ctx.fillStyle = SLATE;
  ctx.fillRect(g.x * W, g.y * H, g.w * W, g.h * H);
  paintAscii(ctx, W, H, 11, 18, g, lum);
  seam(ctx, g.x * W, g.y * H, g.w * W, g.h * H, 3);

  cornerTicks(ctx, W, H);
  microLabel(ctx, 'GATEFOLD 04', 40, H - 24);
  microLabel(ctx, '68 PLATES', W - 118, H - 24);
}

// ---------------------------------------------------------------------------
// 5. NOCTURNE TERMINAL — dithered moon over ASCII waveform ridges
// ---------------------------------------------------------------------------
function nocturne(ctx, W, H) {
  ctx.fillStyle = SLATE;
  ctx.fillRect(0, 0, W, H);

  const horizon = 0.52;
  const skyLum = (u, v) => {
    let l = 0.05 + 0.22 * Math.max(0, 1 - v / horizon);
    const dx = (u - 0.74) * (W / H);
    const dy = v - 0.22;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < 0.16) {
      const crater = 0.12 * Math.sin(dx * 95) * Math.sin(dy * 95);
      l = 0.62 + 0.28 * (1 - d / 0.16) + crater;
    }
    return l;
  };
  paintDither(ctx, W, H, 8, { x: 0, y: 0, w: 1, h: horizon }, skyLum);

  // ground: ASCII waveform ridges
  const waveLum = (u, v) => {
    let l = 0.055;
    for (let k = 0; k < 4; k++) {
      const base = horizon + 0.1 + k * 0.11;
      const y = base + 0.05 * Math.sin(u * 9 + k * 1.4) + 0.02 * Math.sin(u * 23 + k * 2.1);
      const w = 0.016 + 0.008 * Math.sin(u * 5 + k);
      const a = Math.exp(-((v - y) ** 2) / (2 * w * w));
      l = Math.max(l, a * (0.62 + 0.36 * (k / 3)) + (v > y ? 0.07 : 0));
    }
    return l;
  };
  ctx.fillStyle = SLATE;
  ctx.fillRect(0, horizon * H, W, H - horizon * H);
  paintAscii(ctx, W, H, 11, 18, { x: 0, y: horizon, w: 1, h: 1 - horizon }, waveLum);

  // horizon rule
  ctx.fillStyle = CHALK;
  ctx.fillRect(0, horizon * H - 1, W, 2);
  ctx.fillStyle = ACID;
  ctx.fillRect(40, horizon * H + 14, 64, 3);
  microLabel(ctx, 'NOCTURNE TERMINAL', 40, H - 22);
}

// ---------------------------------------------------------------------------
// 6. SIGNAL FIELD — concentric portal rings, dither base, two ASCII gates
// ---------------------------------------------------------------------------
function signal(ctx, W, H) {
  ctx.fillStyle = SLATE;
  ctx.fillRect(0, 0, W, H);

  const lum = (u, v) => {
    const dx = (u - 0.5) * (W / H);
    const dy = v - 0.5;
    const d = Math.max(Math.abs(dx), Math.abs(dy)); // chebyshev rings
    const rings = 0.5 + 0.5 * Math.sin(d * 46 - 1.1);
    const fall = Math.max(0, 1 - d / 0.62);
    return clamp(0.08 + 0.8 * fall * (0.55 + 0.45 * rings), 0, 0.98);
  };

  paintDither(ctx, W, H, 8, null, lum);

  // main gate
  const a = { x: 0.32, y: 0.2, w: 0.36, h: 0.6 };
  ctx.fillStyle = SLATE;
  ctx.fillRect(a.x * W, a.y * H, a.w * W, a.h * H);
  paintAscii(ctx, W, H, 11, 18, a, lum);
  seam(ctx, a.x * W, a.y * H, a.w * W, a.h * H, 3);

  // small roaming gate, top left
  const b = { x: 0.055, y: 0.08, w: 0.2, h: 0.2 };
  ctx.fillStyle = SLATE;
  ctx.fillRect(b.x * W, b.y * H, b.w * W, b.h * H);
  paintAscii(ctx, W, H, 11, 18, b, lum);
  seam(ctx, b.x * W, b.y * H, b.w * W, b.h * H, 3);

  cornerTicks(ctx, W, H, 20, 12);
  microLabel(ctx, 'SIGNAL FIELD', 40, H - 22);
  ctx.fillStyle = ACID;
  ctx.fillRect(40, H - 42, 26, 3);
}

const PAINTERS = { atlas, quadrant, ramp, gatefold, nocturne, signal };

/**
 * Paint one cover plate. Safe to call again after fonts load.
 */
export function paintCover(canvas, key) {
  if (!canvas) return;
  const size = SIZES[key] || SIZES.atlas;
  if (canvas.width !== size[0] || canvas.height !== size[1]) {
    canvas.width = size[0];
    canvas.height = size[1];
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.save();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  (PAINTERS[key] || atlas)(ctx, canvas.width, canvas.height);
  ctx.restore();
}

export const COVER_SIZES = SIZES;

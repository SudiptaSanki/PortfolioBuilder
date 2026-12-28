// Procedural textures for the cutting table itself: charcoal wool baize with a faint
// herringbone weave, tailor's chalk pattern marks, the maple yardstick, brushed brass,
// and a reusable wool twill for the folded cloth remnant.
import { makeCanvas, addGrain, hexA } from './canvas.js';

export const F_SERIF = "'Bodoni Moda', Georgia, 'Times New Roman', serif";
export const F_UI = "'Archivo', system-ui, -apple-system, 'Segoe UI', sans-serif";
export const F_MONO = "'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace";
export const F_HAND = "'La Belle Aurore', 'Segoe Script', cursive";

export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Per-pixel paint: fn(x, y) → [r, g, b] (0–255).
export function weaveCanvas(W, H, fn) {
  const cv = makeCanvas(W, H);
  const g = cv.getContext('2d');
  const img = g.createImageData(W, H);
  const d = img.data;
  let i = 0;
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      const c = fn(x, y);
      d[i] = c[0];
      d[i + 1] = c[1];
      d[i + 2] = c[2];
      d[i + 3] = 255;
      i += 4;
    }
  }
  g.putImageData(img, 0, 0);
  return cv;
}

// Deterministic tiny noise (thread-level irregularity).
export function tn(x, y) {
  let s = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) >>> 0;
  s = Math.imul(s ^ (s >>> 13), 1274126177) >>> 0;
  return ((s ^ (s >>> 16)) >>> 0) / 4294967296; // 0..1
}

/* ------------------------------------------------- the table: charcoal wool baize */

export function buildTable() {
  const W = 1024;
  const a = hexToRgb('#1F2126');
  const b = hexToRgb('#3A3F47');
  const cv = weaveCanvas(W, W, (x, y) => {
    // faint herringbone: zig-zag bands of slate thread over charcoal
    const period = 64;
    const zig = 32 * (1 - Math.abs(((x / period) % 2) - 1));
    const band = Math.floor((y + zig) / 5.333333);
    const on = (band & 1) === 0;
    const t = on ? 0.2 : 0.03;
    const thread = ((x >> 1) + (y >> 1)) & 1 ? 1.035 : 0.97;
    const n = (tn(x, y) - 0.5) * 8;
    return [
      Math.max(0, Math.min(255, (a[0] + (b[0] - a[0]) * t) * thread + n)),
      Math.max(0, Math.min(255, (a[1] + (b[1] - a[1]) * t) * thread + n)),
      Math.max(0, Math.min(255, (a[2] + (b[2] - a[2]) * t) * thread + n)),
    ];
  });
  const g = cv.getContext('2d');
  // soft blotches so the baize does not read as a flat tile
  let s = 90210;
  const r = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 26; i += 1) {
    const x = r() * W;
    const y = r() * W;
    const rad = 60 + r() * 200;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const dark = r() > 0.5;
    gr.addColorStop(0, dark ? 'rgba(8,9,12,0.14)' : 'rgba(120,130,145,0.05)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  addGrain(g, W, W, 5, 77);
  return cv;
}

/* ----------------------------------------------------- tailor's chalk decals (RGBA) */

function chalkStroke(g, pts, width, color, alpha, seed = 1) {
  let s = seed >>> 0;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  g.save();
  g.lineCap = 'round';
  g.lineJoin = 'round';
  for (let k = 0; k < 4; k += 1) {
    g.beginPath();
    pts.forEach(([px, py], i) => {
      const jx = (rnd() - 0.5) * width * 1.1;
      const jy = (rnd() - 0.5) * width * 1.1;
      if (i === 0) g.moveTo(px + jx, py + jy);
      else g.lineTo(px + jx, py + jy);
    });
    g.strokeStyle = color;
    g.globalAlpha = alpha * (0.32 + rnd() * 0.3);
    g.lineWidth = width * (0.5 + rnd() * 0.6);
    g.stroke();
  }
  g.restore();
}

export function buildChalkMarks() {
  const W = 1024;
  const H = 1280;
  const cv = makeCanvas(W, H);
  const g = cv.getContext('2d');
  const col = '#DDE3EA';

  // a sleeve pattern, chalked on the baize
  const outline = [];
  const push = (x, y) => outline.push([x, y]);
  for (let i = 0; i <= 24; i += 1) { const t = i / 24; push(200 + t * 624, 720 - Math.sin(t * Math.PI) * 40); } // hem
  for (let i = 0; i <= 18; i += 1) { const t = i / 18; push(824 + t * 26, 720 - t * 420); } // under-arm, right
  // sleeve head (bell curve)
  for (let i = 0; i <= 30; i += 1) { const t = i / 30; push(850 - t * 650, 300 - Math.sin(t * Math.PI) * 190); }
  for (let i = 0; i <= 18; i += 1) { const t = i / 18; push(200 - t * 16, 300 + t * 420); }
  chalkStroke(g, outline, 7, col, 0.62, 11);

  // inner sleeve-cap ease line
  const inner = [];
  for (let i = 0; i <= 30; i += 1) { const t = i / 30; inner.push([850 - t * 650, 356 - Math.sin(t * Math.PI) * 120]); }
  chalkStroke(g, inner, 4, col, 0.42, 23);

  // notches on the cap
  [[330, 222, 0.9], [522, 128, 0], [712, 218, -0.9]].forEach(([x, y, a], i) => {
    const dx = Math.sin(a) * 44;
    const dy = -Math.cos(a) * 44;
    chalkStroke(g, [[x, y], [x + dx, y + dy]], 7, col, 0.66, 31 + i);
  });

  // grainline arrow
  chalkStroke(g, [[520, 940], [520, 450]], 6, col, 0.6, 41);
  chalkStroke(g, [[520, 450], [488, 512]], 6, col, 0.6, 42);
  chalkStroke(g, [[520, 450], [552, 512]], 6, col, 0.6, 43);

  // a long cutting line and a cross mark
  chalkStroke(g, [[70, 1040], [420, 1004], [700, 986], [950, 950]], 5, col, 0.46, 51);
  chalkStroke(g, [[120, 1180], [196, 1252]], 6, col, 0.5, 52);
  chalkStroke(g, [[196, 1180], [120, 1252]], 6, col, 0.5, 53);

  // chalk handwriting
  g.save();
  g.fillStyle = col;
  g.globalAlpha = 0.62;
  g.font = `400 74px ${F_HAND}`;
  g.translate(640, 1086);
  g.rotate(-0.08);
  g.fillText('manche', 0, 0);
  g.font = `400 54px ${F_HAND}`;
  g.fillText('droit fil', -330, 96);
  g.restore();

  // chalk dust: fine specks along the strokes
  let s = 777;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 900; i += 1) {
    const x = rnd() * W;
    const y = rnd() * H;
    g.fillStyle = col;
    g.globalAlpha = 0.05 + rnd() * 0.16;
    const rr = 0.6 + rnd() * 1.6;
    g.beginPath();
    g.arc(x, y, rr, 0, Math.PI * 2);
    g.fill();
  }
  return cv;
}

/* ---------------------------------------------------------------- maple yardstick */

export function buildYardstick() {
  const W = 2048;
  const H = 112;
  const cv = makeCanvas(W, H);
  const g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#B08A55');
  gr.addColorStop(0.5, '#C49E66');
  gr.addColorStop(1, '#A47F4B');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  // wood grain
  let s = 4242;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = 0; i < 70; i += 1) {
    const y0 = rnd() * H;
    g.strokeStyle = rnd() > 0.5 ? 'rgba(90,62,32,0.22)' : 'rgba(232,206,160,0.14)';
    g.lineWidth = 1 + rnd() * 1.6;
    g.beginPath();
    g.moveTo(0, y0);
    for (let x = 0; x <= W; x += 64) g.lineTo(x, y0 + Math.sin(x * 0.004 + i) * 5 + (rnd() - 0.5) * 3);
    g.stroke();
  }
  // brass inlay along the top edge
  g.fillStyle = 'rgba(212,175,55,0.85)';
  g.fillRect(0, 0, W, 5);
  g.fillStyle = 'rgba(50,36,16,0.5)';
  g.fillRect(0, 5, W, 2);

  // centimetre marks: 100 cm over the length, ticks rise from the bottom edge
  const ppm = W / 100;
  g.fillStyle = '#241C12';
  g.strokeStyle = '#241C12';
  for (let i = 0; i <= 1000; i += 1) {
    const x = Math.round((i / 10) * ppm) + 0.5;
    const mm = i % 10;
    let len = 13;
    let lw = 2;
    if (mm === 0) { len = 46; lw = 4; } else if (mm === 5) { len = 30; lw = 3; }
    g.lineWidth = lw;
    g.beginPath();
    g.moveTo(x, H - 4);
    g.lineTo(x, H - 4 - len);
    g.stroke();
  }
  // numbers every 10 cm, set twice (top and bottom reading)
  g.font = `600 26px ${F_MONO}`;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  for (let cm = 10; cm <= 100; cm += 10) {
    const x = cm * ppm;
    const label = String(cm);
    if (cm < 100) g.fillText(label, x, H - 52);
  }
  addGrain(g, W, H, 6, 5);
  return cv;
}

/* ----------------------------------------------- brushed metal bump (grayscale data) */

export function buildBrushed() {
  const S = 256;
  const cv = makeCanvas(S, S);
  const g = cv.getContext('2d');
  const img = g.createImageData(S, S);
  const d = img.data;
  let s = 1337;
  const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  const rows = new Float32Array(S);
  for (let y = 0; y < S; y += 1) rows[y] = rnd();
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const v = Math.max(0, Math.min(255, 128 + (rows[y] - 0.5) * 90 + (rnd() - 0.5) * 44));
      const i = (y * S + x) * 4;
      d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return cv;
}

/* ------------------------------------------- herringbone cloth tile (remnant, cover) */

export function buildHerringboneCloth(colA = '#3A3F47', colB = '#31353C', size = 512) {
  const a = hexToRgb(colA);
  const b = hexToRgb(colB);
  const W = size;
  const tstep = size / 64;
  const amp = size * 0.0625;
  const period = size / 8;
  const cv = weaveCanvas(W, W, (x, y) => {
    const zig = amp * (1 - Math.abs(((x / period) % 2) - 1));
    const band = Math.floor((y + zig) / tstep);
    const on = (band & 1) === 0;
    const c = on ? a : b;
    const thread = ((x >> 1) + (y >> 1)) & 1 ? 1.04 : 0.965;
    const n = (tn(x, y) - 0.5) * 6;
    return [c[0] * thread + n, c[1] * thread + n, c[2] * thread + n];
  });
  const g = cv.getContext('2d');
  addGrain(g, W, W, 5, 19);
  return cv;
}

/* ------------------------------------------------- houndstooth tile (folded remnant) */

export function buildHoundstoothCloth(colA = '#22252B', colB = '#C7A43A', size = 512) {
  const a = hexToRgb(colA);
  const b = hexToRgb(colB);
  const TILE = [
    [1, 0, 0, 0],
    [1, 1, 0, 0],
    [0, 1, 1, 0],
    [0, 0, 1, 1],
  ];
  // classic 4×4 houndstooth unit
  const UNIT = [
    [1, 1, 0, 0],
    [1, 1, 1, 0],
    [0, 1, 1, 1],
    [0, 0, 1, 1],
  ];
  void TILE;
  const s = size / 16; // 16 cells → cell 32 px at 512
  const cv = weaveCanvas(size, size, (x, y) => {
    const cx = Math.floor(x / s) & 3;
    const cy = Math.floor(y / s) & 3;
    const on = UNIT[cy][cx] === 1;
    const c = on ? b : a;
    const thread = ((x + y) & 3) < 2 ? 1.05 : 0.94;
    const n = (tn(x, y) - 0.5) * 7;
    return [c[0] * thread + n, c[1] * thread + n, c[2] * thread + n];
  });
  const g = cv.getContext('2d');
  addGrain(g, size, size, 5, 29);
  return cv;
}

export { hexA };

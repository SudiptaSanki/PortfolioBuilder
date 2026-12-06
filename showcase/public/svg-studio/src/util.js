/* Shape Forge — shared maths, seeded randomness, and the SVG canvas helpers. */

export const SIZE = 1000;
export const MARGIN = 90;
export const AREA = SIZE - MARGIN * 2;
export const CX = SIZE / 2;
export const CY = SIZE / 2;
export const TAU = Math.PI * 2;

export const CATEGORIES = [
  { id: 'grid', name: 'Grid' },
  { id: 'radial', name: 'Radial' },
  { id: 'flow', name: 'Flow' },
  { id: 'noise', name: 'Noise' },
  { id: 'isometric', name: 'Isometric' },
  { id: 'distortion', name: 'Distortion' },
  { id: 'organic', name: 'Organic' },
  { id: 'physics', name: 'Physics' }
];

export const CAT_NAME = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));

/* ------------------------------------------------------------------ numbers */
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const round2 = (v) => Math.round(v * 100) / 100;

export function fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/* Seeded PRNG (mulberry32) — every pattern is reproducible from its seed. */
export function rng(seed) {
  let a = (Math.floor(seed) || 1) >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), 1 | t);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Hash noise — cheap, deterministic, good enough for vector fields. */
function hash1(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}
function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}
const smooth = (t) => t * t * (3 - 2 * t);

export function noise1(x, seed = 0) {
  const i = Math.floor(x);
  const f = x - i;
  const a = hash1(i + seed * 57.13);
  const b = hash1(i + 1 + seed * 57.13);
  return lerp(a, b, smooth(f));
}

export function noise2(x, y, seed = 0) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const s = seed * 37.71;
  const n00 = hash2(xi + s, yi);
  const n10 = hash2(xi + 1 + s, yi);
  const n01 = hash2(xi + s, yi + 1);
  const n11 = hash2(xi + 1 + s, yi + 1);
  return lerp(lerp(n00, n10, smooth(xf)), lerp(n01, n11, smooth(xf)), smooth(yf));
}

export function fbm1(x, seed = 0, octaves = 3) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let freq = 1;
  for (let o = 0; o < octaves; o++) {
    sum += noise1(x * freq, seed + o * 11) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.03;
  }
  return sum / norm;
}

export function fbm2(x, y, seed = 0, octaves = 3) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let freq = 1;
  for (let o = 0; o < octaves; o++) {
    sum += noise2(x * freq, y * freq, seed + o * 13) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.01;
  }
  return sum / norm;
}

/* --------------------------------------------------------------- SVG context */
function attrs(a) {
  let s = '';
  for (const k in a) {
    const v = a[k];
    if (v === undefined || v === null || v === '') continue;
    s += ' ' + k + '="' + (typeof v === 'number' ? round2(v) : v) + '"';
  }
  return s;
}

export function makeCtx(p) {
  const stats = { nodes: 0, paths: 0, points: 0 };
  const chunks = [];
  const base = () => ({
    fill: 'none',
    stroke: p.ink,
    'stroke-width': p.lineWidth ?? 1.2,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });

  function el(tag, a) {
    stats.nodes++;
    if (tag === 'path') stats.paths++;
    chunks.push('<' + tag + attrs(a) + '/>');
  }

  const ctx = {
    stats,
    p,
    body: () => chunks.join(''),
    raw: (markup) => {
      chunks.push(markup);
    },
    el,
    line(x1, y1, x2, y2, o = {}) {
      stats.points += 2;
      el('path', { d: `M${round2(x1)} ${round2(y1)}L${round2(x2)} ${round2(y2)}`, ...base(), ...o });
    },
    path(d, o = {}) {
      stats.points += (d.match(/[MLCQ]/g) || []).length;
      el('path', { d, ...base(), ...o });
    },
    poly(pts, o = {}) {
      if (pts.length < 2) return;
      let d = 'M' + round2(pts[0][0]) + ' ' + round2(pts[0][1]);
      for (let i = 1; i < pts.length; i++) d += 'L' + round2(pts[i][0]) + ' ' + round2(pts[i][1]);
      stats.points += pts.length;
      el('path', { d, ...base(), ...o });
    },
    circle(cx, cy, r, o = {}) {
      el('circle', { cx, cy, r: Math.max(0.1, r), ...base(), ...o });
    },
    ellipse(cx, cy, rx, ry, o = {}) {
      el('ellipse', { cx, cy, rx: Math.max(0.1, rx), ry: Math.max(0.1, ry), ...base(), ...o });
    },
    rect(x, y, w, h, o = {}) {
      el('rect', { x, y, width: Math.max(0.1, w), height: Math.max(0.1, h), ...base(), ...o });
    },
    closed(pts, o = {}) {
      if (pts.length < 3) return;
      let d = 'M' + round2(pts[0][0]) + ' ' + round2(pts[0][1]);
      for (let i = 1; i < pts.length; i++) d += 'L' + round2(pts[i][0]) + ' ' + round2(pts[i][1]);
      d += 'Z';
      stats.points += pts.length;
      el('path', { d, ...base(), ...o });
    }
  };
  return ctx;
}

/** Circle/ellipse arc as a path. Angles in degrees, clockwise on screen. */
export function arcPath(cx, cy, rx, ry, a0, a1, rotDeg = 0) {
  const r0 = (a0 * Math.PI) / 180;
  const r1 = (a1 * Math.PI) / 180;
  const rot = (rotDeg * Math.PI) / 180;
  const pt = (a) => {
    const x = Math.cos(a) * rx;
    const y = Math.sin(a) * ry;
    return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
  };
  const [x0, y0] = pt(r0);
  const [x1, y1] = pt(r1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  return `M${round2(x0)} ${round2(y0)}A${round2(rx)} ${round2(ry)} ${round2(rotDeg)} ${large} 1 ${round2(x1)} ${round2(y1)}`;
}

/** Build the full standalone SVG markup for a pattern + parameter set. */
export function buildSVG(pattern, params, { background = null, size = SIZE } = {}) {
  const ctx = makeCtx(params);
  pattern.build(params, ctx);
  const bg = background
    ? `<rect x="0" y="0" width="${SIZE}" height="${SIZE}" fill="${background}"/>`
    : '';
  const markup =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" ` +
    `viewBox="0 0 ${SIZE} ${SIZE}" fill="none">${bg}${ctx.body()}</svg>`;
  return { markup, stats: ctx.stats };
}

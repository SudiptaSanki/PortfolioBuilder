/**
 * Curve math: damped-spring response and cubic-bezier solving.
 * Pure functions, no DOM. Distances are normalised so 0 is the start
 * pose and 1 is the target pose.
 */

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export const SPRING_PRESETS = [
  { id: 'snappy', name: 'Snappy UI', stiffness: 400, damping: 26, mass: 0.9, velocity: 0, blurb: 'toolbar · toggle' },
  { id: 'drawer', name: 'Gentle drawer', stiffness: 180, damping: 24, mass: 1, velocity: 0, blurb: 'sheet · panel' },
  { id: 'bouncy', name: 'Bouncy pop', stiffness: 480, damping: 18, mass: 1, velocity: 0, blurb: 'badge · toast' },
  { id: 'heavy', name: 'Heavy modal', stiffness: 160, damping: 30, mass: 2.4, velocity: 0, blurb: 'dialog · dropzone' },
  { id: 'whip', name: 'Whip', stiffness: 600, damping: 14, mass: 0.7, velocity: 4, blurb: 'gesture release' },
  { id: 'zero', name: 'Zero overshoot', stiffness: 300, damping: 38, mass: 1, velocity: 0, blurb: 'data · layout' },
];

export const BEZIER_PRESETS = [
  { id: 'ease', name: 'Ease', x1: 0.25, y1: 0.1, x2: 0.25, y2: 1 },
  { id: 'ease-in', name: 'Ease in', x1: 0.42, y1: 0, x2: 1, y2: 1 },
  { id: 'ease-out', name: 'Ease out', x1: 0, y1: 0, x2: 0.58, y2: 1 },
  { id: 'ease-in-out', name: 'Ease in-out', x1: 0.42, y1: 0, x2: 0.58, y2: 1 },
  { id: 'standard', name: 'Material standard', x1: 0.4, y1: 0, x2: 0.2, y2: 1 },
  { id: 'back-out', name: 'Back out', x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 },
];

export const DEFAULT_SPRING = { stiffness: 220, damping: 18, mass: 1, velocity: 0 };
export const DEFAULT_BEZIER = { x1: 0.34, y1: 1.2, x2: 0.64, y2: 1 };
export const DEFAULT_DURATION = 600;

export const SPRING_RANGES = {
  stiffness: [50, 800, 1],
  damping: [4, 60, 0.5],
  mass: [0.5, 4, 0.1],
  velocity: [-6, 10, 0.1],
};

/**
 * Analytic solution of m·x'' + c·x' + k·(x - 1) = 0 with x(0)=0, x'(0)=v0.
 * Returns the displacement x(t) in seconds, plus damping descriptors.
 */
export function makeSpring({ stiffness, damping, mass, velocity }) {
  const k = clamp(Number(stiffness) || 0, 50, 800);
  const c = clamp(Number(damping) || 0, 4, 60);
  const m = clamp(Number(mass) || 1, 0.5, 4);
  const v0 = clamp(Number(velocity) || 0, -6, 10);

  const w0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));

  let raw;
  if (zeta < 1 - 1e-6) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const B = (zeta * w0 - v0) / wd;
    raw = (t) => 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + B * Math.sin(wd * t));
  } else if (zeta <= 1 + 1e-6) {
    raw = (t) => 1 - Math.exp(-w0 * t) * (1 + (w0 - v0) * t);
  } else {
    const root = w0 * Math.sqrt(zeta * zeta - 1);
    const r1 = -zeta * w0 + root;
    const r2 = -zeta * w0 - root;
    const A = (-v0 - r2) / (r1 - r2);
    const B = 1 - A;
    raw = (t) => 1 - (A * Math.exp(r1 * t) + B * Math.exp(r2 * t));
  }

  // Settle time: the last moment the curve is more than 0.15% away from target.
  let last = 0;
  for (let t = 0.002; t <= 9; t += 0.002) {
    if (Math.abs(raw(t) - 1) > 0.0015) last = t;
  }
  const duration = clamp(Math.round((last + 0.045) * 100) * 10, 140, 4000);

  const valueAtSeconds = (t) => {
    const v = raw(clamp(t, 0, 20));
    return Math.abs(v - 1) < 1e-9 ? 1 : v;
  };

  return {
    kind: 'spring',
    params: { stiffness: k, damping: c, mass: m, velocity: v0 },
    w0,
    zeta,
    duration,
    valueAtSeconds,
    valueAt(progress) {
      const p = clamp(progress, 0, 1);
      if (p >= 1) return 1;
      return valueAtSeconds((p * duration) / 1000);
    },
  };
}

/* ---------- cubic bezier ---------- */

const bezierCoord = (a1, a2) => {
  const c = 3 * a1;
  const b = 3 * (a2 - a1) - c;
  const a = 1 - c - b;
  return { a, b, c };
};

const solveT = (x, x1, x2) => {
  const { a, b, c } = bezierCoord(x1, x2);
  // Newton–Raphson first, bisection fallback.
  let t = x;
  for (let i = 0; i < 8; i += 1) {
    const f = ((a * t + b) * t + c) * t - x;
    const d = (3 * a * t + 2 * b) * t + c;
    if (Math.abs(f) < 1e-7) return t;
    if (Math.abs(d) < 1e-7) break;
    t -= f / d;
  }
  let lo = 0;
  let hi = 1;
  t = x;
  for (let i = 0; i < 30; i += 1) {
    const v = ((a * t + b) * t + c) * t;
    if (Math.abs(v - x) < 1e-7) break;
    if (v < x) lo = t;
    else hi = t;
    t = (lo + hi) / 2;
  }
  return t;
};

export function makeBezier({ x1, y1, x2, y2 }, duration = DEFAULT_DURATION) {
  const pts = {
    x1: clamp(Number(x1) || 0, 0, 1),
    y1: clamp(Number(y1) || 0, -0.6, 1.6),
    x2: clamp(Number(x2) || 0, 0, 1),
    y2: clamp(Number(y2) || 0, -0.6, 1.6),
  };
  const curve = (x) => {
    const t = solveT(clamp(x, 0, 1), pts.x1, pts.x2);
    const mt = 1 - t;
    return 3 * mt * mt * t * pts.y1 + 3 * mt * t * t * pts.y2 + t * t * t;
  };
  return {
    kind: 'bezier',
    params: pts,
    duration: clamp(Number(duration) || DEFAULT_DURATION, 100, 3000),
    valueAt: (progress) => curve(clamp(progress, 0, 1)),
    curve,
  };
}

export function sampleModel(model, count = 200) {
  const values = new Array(count + 1);
  for (let i = 0; i <= count; i += 1) values[i] = model.valueAt(i / count);
  values[0] = 0;
  values[count] = 1;
  return values;
}

export function summarize(model) {
  const values = sampleModel(model, 480);
  let max = 1;
  let min = 0;
  for (const v of values) {
    if (v > max) max = v;
    if (v < min) min = v;
  }
  return {
    max,
    min,
    overshoot: Math.max(0, max - 1),
    dip: Math.max(0, 0 - min),
    values,
  };
}

/* ---------- formatting ---------- */

export function compact(value, digits = 3) {
  let s = Number(value).toFixed(digits);
  s = s.replace(/0+$/, '').replace(/\.$/, '');
  if (s === '-0' || s === '') s = '0';
  return s;
}

export function linearStops(model) {
  const n = clamp(Math.round(model.duration / 12), 24, 64);
  const stops = [];
  for (let i = 0; i <= n; i += 1) {
    let v = model.valueAt(i / n);
    if (i === 0) v = 0;
    if (i === n) v = 1;
    stops.push(compact(v, 4));
  }
  return stops;
}

// KORN STUDIO — pure math for the live ASCII hero field.
//
// Zero DOM, zero dependencies: the same module drives the <canvas> engine in
// components/AsciiHero.jsx and the Node preview script (korn-work/preview.mjs).
//
// Coordinates: (px, py) are pixels relative to the centre of the field
// (x to the right, y down).  Light ink is sparse, heavy ink is dense:
//   ' ' < '.' < ':' < '+' < '6' < '8' < 'A' < 'O' < 'N'

export const RAMP = [' ', '.', ':', '+', '6', '8', 'A', 'O', 'N'];
export const PRESETS = ['Diamond', 'Torus', 'Wave'];
export const MORPH_MS = 1700;
export const HOLD_MS = 5600;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// 0 — DIAMOND: an L1 rhombus with a bright rim, a dense core that thins
// outward, and slow contour ridges that breathe across the facets.
export function diamondField(px, py, w, h, t) {
  const hw = Math.min(w * 0.47, h * 1.12);
  const hh = h * 0.45;
  const d = Math.abs(px) / hw + Math.abs(py) / hh; // 0 centre → 1 edge
  if (d > 1.035) return 0;
  const edge = Math.exp(-(((d - 0.952) / 0.026) ** 2));
  const core = Math.pow(Math.max(0, 1 - d), 1.35) * 0.7;
  const ridge = Math.pow(Math.abs(Math.sin(d * 12.5 - t * 0.85)), 7) * 0.26 * (1 - d * 0.35);
  const inner = 0.1 * Math.max(0, 1 - d * 3.2);
  return clamp(edge * 0.98 + core + ridge + inner, 0, 1);
}

// 1 — TORUS: a real shaded solid. The front half of the tube is lit by a
// slowly orbiting light (top-left by default), with a soft specular crown.
export function torusField(px, py, w, h, t) {
  const R = Math.min(h * 0.46, w * 0.43);
  const Rc = R * 0.63;
  const r = R * 0.37;
  const rr = Math.hypot(px, py);
  const u = (rr - Rc) / r;
  if (u > 1.02 || u < -1.02) return 0;
  const uu = clamp(u, -1, 1);
  const z = Math.sqrt(Math.max(0, 1 - uu * uu));
  const inv = rr > 1e-6 ? 1 / rr : 0;
  const cx = px * inv;
  const cy = py * inv;
  const ang = Math.sin(t * 0.33) * 0.42;
  const ca = Math.cos(ang);
  const sa = Math.sin(ang);
  const lx0 = -0.5;
  const ly0 = -0.62;
  const lx = lx0 * ca - ly0 * sa;
  const ly = lx0 * sa + ly0 * ca;
  const lz = 0.6;
  const ll = Math.hypot(lx, ly, lz);
  let shade = (uu * cx * lx + uu * cy * ly + z * lz) / ll; // −1 … 1
  shade = 0.5 + 0.5 * shade;
  const spec = Math.pow(Math.max(0, shade), 8) * 0.3;
  const mask = smoothstep(1.0, 0.9, Math.abs(u));
  const bands = 0.06 * Math.sin(u * Math.PI * 6 + t * 1.1);
  return clamp((0.05 + 0.68 * Math.pow(shade, 1.45) + spec * 0.55 + bands) * mask, 0, 1);
}

// 2 — WAVE: seven stacked sine ridges crossing the field, each with its own
// phase, amplitude and breathing width so the lines braid and separate.
export function waveField(px, py, w, h, t) {
  const x = px + w / 2;
  const N = 6;
  const spacing = h * 0.145;
  const amp = h * 0.075;
  let best = 0;
  for (let k = 0; k < N; k++) {
    const ph = k * 0.86;
    const yk =
      (k - (N - 1) / 2) * spacing +
      amp * Math.sin(x * 0.0074 + t * 1.05 + ph) +
      amp * 0.32 * Math.sin(x * 0.0185 - t * 0.66 + ph * 1.7);
    const wd = h * 0.0225 * (0.7 + 0.3 * Math.sin(x * 0.0046 + k * 1.3 + t * 0.42));
    const dd = py - yk;
    const f = Math.exp(-(dd * dd) / (2 * wd * wd));
    if (f > best) best = f;
  }
  // soften the extreme left/right so the ridges dissolve into the margin
  const edgeFade = smoothstep(0, w * 0.055, x) * smoothstep(0, w * 0.055, w - x);
  return clamp(best * (0.25 + 0.75 * edgeFade), 0, 1);
}

export const FIELDS = [diamondField, torusField, waveField];

// Eased ink at one point, with optional crossfade between presets and a
// pointer that parts + ripples the field around itself.
export function inkAt(px, py, w, h, t, from, to, ease, pointer) {
  let x = px;
  let y = py;
  let q = 0;
  let d = 0;
  if (pointer && pointer.strength > 0.001) {
    const dx = px - pointer.x;
    const dy = py - pointer.y;
    const r = pointer.r;
    d = Math.hypot(dx, dy);
    if (d < r) {
      q = (1 - d / r) * pointer.strength;
      const push = q * q * r * 0.62;
      const inv = 1 / (d || 0.0001);
      x += dx * inv * push;
      y += dy * inv * push;
    }
  }
  const fa = FIELDS[from](x, y, w, h, t);
  let f = ease >= 1 ? FIELDS[to](x, y, w, h, t) : fa + (FIELDS[to](x, y, w, h, t) - fa) * ease;
  if (q > 0 && f > 0.02) {
    f += Math.sin(d * 0.09 - t * 5.2) * q * 0.34;
  }
  return clamp(f, 0, 1);
}

export function glyphFor(f) {
  if (f <= 0.02) return ' ';
  return RAMP[Math.min(RAMP.length - 1, Math.floor(f * RAMP.length))];
}

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

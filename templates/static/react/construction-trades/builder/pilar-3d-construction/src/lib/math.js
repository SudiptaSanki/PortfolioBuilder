import { PHASES } from '../data/site.js';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;

// 0 below edge0, 1 above edge1, smooth in between.
export function smoothstep(edge0, edge1, x) {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Normalised segment progress.
export const segment = (v, start, end) => clamp((v - start) / (end - start), 0, 1);

export const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

export function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export const pad3 = (n) => String(Math.max(0, Math.round(n))).padStart(3, '0');
export const pad2 = (n) => String(Math.max(0, Math.round(n))).padStart(2, '0');

export function phaseIndexForDay(day) {
  for (let i = PHASES.length - 1; i >= 0; i -= 1) {
    if (day >= PHASES[i].startDay) return i;
  }
  return 0;
}

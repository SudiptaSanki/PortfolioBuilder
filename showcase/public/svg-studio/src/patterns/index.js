/* The catalogue: 32 engines, eight families, one order. */

import { grid } from './grid.js';
import { radial } from './radial.js';
import { flow } from './flow.js';
import { noise } from './noise.js';
import { isometric } from './isometric.js';
import { distortion } from './distortion.js';
import { organic } from './organic.js';
import { physics } from './physics.js';

export const PATTERNS = [...grid, ...radial, ...flow, ...noise, ...isometric, ...distortion, ...organic, ...physics];

export const BY_SLUG = new Map(PATTERNS.map((p) => [p.slug, p]));

export function defaults(pattern) {
  const out = {};
  for (const param of pattern.params) out[param.key] = param.def;
  return out;
}

export function countByCategory() {
  const counts = { all: PATTERNS.length };
  for (const pattern of PATTERNS) counts[pattern.category] = (counts[pattern.category] || 0) + 1;
  return counts;
}

/* Radial — everything is built in polar coordinates around one centre. */

import { R, SEED, LINE, COLORS } from './params.js';
import { rng, CX, CY, TAU, arcPath } from '../util.js';

export const radial = [
  {
    slug: 'funnel-well',
    title: 'Funnel Well',
    category: 'radial',
    blurb: 'Rings, spokes and a twisted throat, read as a funnel seen at an angle.',
    tags: ['funnel', 'vortex', 'rings', 'spokes', 'depth'],
    how:
      'Concentric ellipses form the rings, each one smaller and higher than the last so the stack reads as depth. ' +
      'The spokes are sampled along that same curve while their angle drifts, which is what turns a flat target into a throat. ' +
      'Tilt squashes every ring; depth sets how far the throat recedes.',
    params: [
      R('rings', 'Rings', 3, 30, 1, 16),
      R('spokes', 'Spokes', 4, 72, 1, 24),
      R('depth', 'Depth', 0, 1, 0.01, 0.7),
      R('tilt', 'Tilt', 0.12, 1, 0.01, 0.4),
      R('twist', 'Twist', 0, 220, 1, 54),
      R('throat', 'Throat size', 0.04, 0.6, 0.01, 0.16),
      LINE(1.1),
      SEED(4),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.rings));
      const spokes = Math.max(3, Math.round(p.spokes));
      const rand = rng(p.seed);
      const R0 = 400;
      const depth = p.depth * 130;
      const ringAt = (t) => {
        const r = R0 * (p.throat + (1 - p.throat) * Math.pow(t, 0.88)) * (1 + (rand() - 0.5) * 0.012);
        return { r, cy: CY + (1 - t) * depth - depth * 0.5, ry: r * p.tilt };
      };
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const { r, cy, ry } = ringAt(t);
        h.ellipse(CX, cy, r, ry, { opacity: 0.32 + 0.68 * t });
      }
      for (let k = 0; k < spokes; k++) {
        const a0 = (k / spokes) * TAU + p.seed * 0.07;
        const pts = [];
        for (let j = 0; j <= 16; j++) {
          const t = j / 16;
          const { r, cy, ry } = ringAt(t);
          const ang = a0 + (p.twist * Math.PI / 180) * (1 - t);
          pts.push([CX + r * Math.cos(ang), cy + ry * Math.sin(ang)]);
        }
        h.poly(pts, { opacity: 0.28 + 0.55 * (k % 2 ? 0.6 : 1) });
      }
      h.circle(CX, CY, 2.2, { fill: p.ink, stroke: 'none', opacity: 0.9 });
    }
  },
  {
    slug: 'spoke-burst',
    title: 'Spoke Burst',
    category: 'radial',
    blurb: 'Tapered needles fired from a small hub, lengths seeded.',
    tags: ['burst', 'needles', 'radial', 'star'],
    how:
      'Every spoke is a tapered quad: wide at the hub, almost a point at the tip. The hub gap, length and taper are shared, ' +
      'but each needle takes its own seeded length, so the burst keeps a rough edge that a perfect star never has.',
    params: [
      R('spokes', 'Spokes', 6, 96, 1, 36),
      R('inner', 'Hub gap', 0, 0.4, 0.005, 0.08),
      R('length', 'Length', 0.25, 1, 0.01, 0.84),
      R('taper', 'Taper', 0.2, 3, 0.05, 1.5),
      R('jitter', 'Length jitter', 0, 0.5, 0.01, 0.14),
      R('rotation', 'Rotation', 0, 180, 1, 0),
      LINE(0.8),
      SEED(9),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(3, Math.round(p.spokes));
      const rand = rng(p.seed);
      const R0 = 400;
      const hub = R0 * p.inner;
      const baseW = Math.max(0.8, (300 / n) * p.taper);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + (p.rotation * Math.PI) / 180 + p.seed * 0.03;
        const len = R0 * p.length * (1 + (rand() - 0.5) * p.jitter);
        const tipW = baseW * 0.1;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const nx = -sin;
        const ny = cos;
        const pts = [
          [CX + cos * hub + nx * baseW, CY + sin * hub + ny * baseW],
          [CX + cos * len + nx * tipW, CY + sin * len + ny * tipW],
          [CX + cos * len - nx * tipW, CY + sin * len - ny * tipW],
          [CX + cos * hub - nx * baseW, CY + sin * hub - ny * baseW]
        ];
        h.closed(pts, { fill: p.ink, 'fill-opacity': 0.12 * (0.6 + rand() * 0.8), stroke: p.ink });
      }
      h.circle(CX, CY, Math.max(2, hub * 0.34), { fill: p.ink, stroke: 'none' });
    }
  },
  {
    slug: 'crescendo-arcs',
    title: 'Crescendo Arcs',
    category: 'radial',
    blurb: 'Concentric arcs whose sweep grows ring by ring.',
    tags: ['arcs', 'crescendo', 'sweep', 'rings'],
    how:
      'Each ring is an arc starting at the same angle, but its sweep grows with the ring index, from a short dash to nearly a half circle. ' +
      'Radius spacing stays even, so the crescendo comes entirely from how much of each circle is drawn.',
    params: [
      R('rings', 'Rings', 3, 44, 1, 24),
      R('from', 'Start angle', 0, 360, 1, 196),
      R('sweep', 'Sweep', 20, 340, 1, 168),
      R('gap', 'Ring spacing', 4, 40, 1, 14),
      R('rotation', 'Rotation', 0, 360, 1, 0),
      R('taper', 'Sweep curve', 0.3, 2, 0.05, 1.1),
      LINE(1.3),
      SEED(6),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.rings));
      const rand = rng(p.seed);
      const inner = 40;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const r = inner + i * p.gap;
        if (r > 430) break;
        const span = p.sweep * Math.pow(t, p.taper);
        const a0 = p.from + p.rotation + (rand() - 0.5) * 1.5;
        h.path(arcPath(CX, CY, r, r, a0, a0 + span), { opacity: 0.35 + 0.65 * t });
      }
    }
  },
  {
    slug: 'polar-mesh',
    title: 'Polar Mesh',
    category: 'radial',
    blurb: 'A polar grid with rings that ripple and straight radial spokes.',
    tags: ['mesh', 'polar', 'grid', 'ripple'],
    how:
      'Radial spokes are plain straight lines from the centre out. The rings are sampled ellipses whose radius is modulated by a sine of the angle, ' +
      'so the mesh tightens and opens in bands. Where a rippling ring meets a straight spoke, the intersection reads as a woven net.',
    params: [
      R('rings', 'Rings', 3, 30, 1, 13),
      R('spokes', 'Spokes', 6, 72, 1, 36),
      R('wave', 'Ring ripple', 0, 70, 0.5, 18),
      R('frequency', 'Ripple frequency', 1, 14, 0.1, 5),
      R('rotation', 'Rotation', 0, 360, 1, 0),
      R('phase', 'Ring phase', 0, 1, 0.01, 0.35),
      LINE(1),
      SEED(5),
      ...COLORS()
    ],
    build(p, h) {
      const rings = Math.max(2, Math.round(p.rings));
      const spokes = Math.max(3, Math.round(p.spokes));
      const R0 = 400;
      const rot = (p.rotation * Math.PI) / 180;
      for (let k = 0; k < spokes; k++) {
        const a = rot + (k / spokes) * TAU;
        h.line(CX, CY, CX + R0 * Math.cos(a), CY + R0 * Math.sin(a), { opacity: 0.4 });
      }
      for (let i = 0; i < rings; i++) {
        const t = i / rings;
        const base = 34 + t * (R0 - 34);
        const pts = [];
        const steps = 200;
        for (let j = 0; j < steps; j++) {
          const a = rot + (j / steps) * TAU;
          const mod = 1 + (p.wave / Math.max(40, base)) * Math.sin(a * p.frequency + i * p.phase * 6 + p.seed);
          pts.push([CX + base * mod * Math.cos(a), CY + base * mod * Math.sin(a)]);
        }
        h.closed(pts, { opacity: 0.4 + 0.6 * t });
      }
    }
  }
];

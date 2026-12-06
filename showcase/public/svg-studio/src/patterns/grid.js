/* Grid — four engines that start from a lattice and then bend it. */

import { R, SEED, LINE, COLORS } from './params.js';
import { rng, CX, CY, MARGIN, AREA, TAU } from '../util.js';

export const grid = [
  {
    slug: 'corner-lattice',
    title: 'Corner Lattice',
    category: 'grid',
    blurb: 'Four corner brackets per cell, rotated on a seeded grid.',
    tags: ['brackets', 'cells', 'lattice', 'square'],
    how:
      'Each cell draws four corner brackets around its own centre, then rotates the whole set. ' +
      'Bracket length is a fraction of the cell, and a small seeded jitter offsets both the cell and its angle, ' +
      'so a strict grid reads as set by hand rather than printed.',
    params: [
      R('cells', 'Cells per side', 3, 16, 1, 9),
      R('length', 'Bracket length', 0.1, 0.9, 0.01, 0.42),
      R('rotation', 'Rotation', 0, 90, 1, 0),
      R('stagger', 'Stagger', 0, 1, 0.01, 1),
      R('jitter', 'Jitter', 0, 0.5, 0.01, 0.06),
      LINE(1.2),
      SEED(8),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.cells));
      const s = AREA / n;
      const rand = rng(p.seed);
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const cx = MARGIN + (c + 0.5) * s + (rand() - 0.5) * p.jitter * s;
          const cy = MARGIN + (r + 0.5) * s + (rand() - 0.5) * p.jitter * s;
          const stagger = (r + c) % 2 ? 45 : 0;
          const ang = ((p.rotation + p.stagger * stagger + (rand() - 0.5) * p.jitter * 70) * Math.PI) / 180;
          const inset = s * 0.42;
          const len = Math.min(s * 0.92, s * p.length);
          const cos = Math.cos(ang);
          const sin = Math.sin(ang);
          const rot = (x, y) => [cx + x * cos - y * sin, cy + x * sin + y * cos];
          for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
              h.poly([
                rot(sx * inset, sy * inset - sy * len),
                rot(sx * inset, sy * inset),
                rot(sx * inset - sx * len, sy * inset)
              ]);
            }
          }
        }
      }
    }
  },
  {
    slug: 'pivot-tiles',
    title: 'Pivot Tiles',
    category: 'grid',
    blurb: 'Squares pinned at their centres, each turned a little further than the last.',
    tags: ['tiles', 'rotation', 'pivot', 'squares'],
    how:
      'One square per cell, pinned at its centre and turned by a base rotation plus a twist that grows across the row. ' +
      'A pivot dot marks each pin. The eye picks up the turning as a soft wave moving across an otherwise rigid grid.',
    params: [
      R('cols', 'Columns', 3, 16, 1, 8),
      R('size', 'Tile size', 0.2, 1, 0.01, 0.68),
      R('rotation', 'Rotation', 0, 90, 1, 14),
      R('twist', 'Twist per column', -45, 45, 1, 9),
      R('pivot', 'Pivot dot', 0, 6, 0.1, 1.6),
      R('jitter', 'Jitter', 0, 0.4, 0.01, 0.04),
      LINE(1.1),
      SEED(3),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.cols));
      const s = AREA / n;
      const rand = rng(p.seed);
      const half = (s * p.size * 0.92) / 2;
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const cx = MARGIN + (c + 0.5) * s + (rand() - 0.5) * p.jitter * s;
          const cy = MARGIN + (r + 0.5) * s + (rand() - 0.5) * p.jitter * s;
          const ang = ((p.rotation + p.twist * (c - (n - 1) / 2) + (rand() - 0.5) * p.jitter * 120) * Math.PI) / 180;
          const cos = Math.cos(ang);
          const sin = Math.sin(ang);
          const corner = (x, y) => [cx + x * cos - y * sin, cy + x * sin + y * cos];
          h.closed([
            corner(-half, -half),
            corner(half, -half),
            corner(half, half),
            corner(-half, half)
          ]);
          if (p.pivot > 0) h.circle(cx, cy, p.pivot, { fill: p.ink, stroke: 'none' });
        }
      }
    }
  },
  {
    slug: 'crosshatch-field',
    title: 'Crosshatch Field',
    category: 'grid',
    blurb: 'Two families of long lines crossing at different angles, each riding a wave.',
    tags: ['crosshatch', 'lines', 'wave', 'hatch'],
    how:
      'Two rotated line families are laid across the canvas. Every line is sampled as a wave instead of a straight stroke, ' +
      'and the two families use different angles and wavelengths, so the crossing points drift and never repeat.',
    params: [
      R('spacing', 'Line spacing', 8, 70, 1, 38),
      R('angle', 'Family one angle', -85, 85, 1, 24),
      R('cross', 'Family two angle', -85, 85, 1, -58),
      R('amplitude', 'Wave amplitude', 0, 40, 0.5, 8),
      R('wavelength', 'Wavelength', 80, 900, 10, 420),
      LINE(1),
      SEED(12),
      ...COLORS()
    ],
    build(p, h) {
      const spacing = Math.max(4, p.spacing);
      const families = [
        { a: p.angle, op: 0.85 },
        { a: p.cross, op: 0.42 }
      ];
      for (let f = 0; f < families.length; f++) {
        const fam = families[f];
        const a = (fam.a * Math.PI) / 180;
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        const nx = -dy;
        const ny = dx;
        const phase = f * 1.7 + p.seed * 0.11;
        for (let o = -760; o <= 760; o += spacing) {
          const pts = [];
          for (let t = -1250; t <= 1250; t += 25) {
            const wob =
              Math.sin((t / p.wavelength) * TAU + phase + o * 0.013) * p.amplitude +
              Math.sin((t / p.wavelength) * TAU * 2.31 + phase) * p.amplitude * 0.32;
            pts.push([CX + nx * o + dx * t + nx * wob, CY + ny * o + dy * t + ny * wob]);
          }
          h.poly(pts, { opacity: fam.op });
        }
      }
    }
  },
  {
    slug: 'receding-matrix',
    title: 'Receding Matrix',
    category: 'grid',
    blurb: 'Nested squares that shrink and turn toward the vanishing point.',
    tags: ['perspective', 'depth', 'nested', 'squares'],
    how:
      'Each cell holds a stack of nested squares. Every layer shrinks by a fixed ratio and turns a few degrees further, ' +
      'and the whole cell scales down with its distance from the centre — a perspective tunnel built out of plain rectangles.',
    params: [
      R('cols', 'Columns', 3, 16, 1, 9),
      R('layers', 'Layers', 1, 5, 1, 3),
      R('depth', 'Layer shrink', 0.1, 0.7, 0.01, 0.32),
      R('recede', 'Recession', 0, 0.9, 0.01, 0.5),
      R('twist', 'Twist per layer', 0, 40, 1, 9),
      R('size', 'Cell fill', 0.3, 1, 0.01, 0.84),
      LINE(1),
      SEED(21),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.cols));
      const s = AREA / n;
      const rand = rng(p.seed);
      const layers = Math.round(p.layers);
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const cx = MARGIN + (c + 0.5) * s;
          const cy = MARGIN + (r + 0.5) * s;
          const d = Math.hypot(cx - CX, cy - CY) / (AREA * 0.71);
          const scale = 1 - p.recede * d;
          const base = s * p.size * scale;
          const dir = (c - r) % 2 === 0 ? 1 : -1;
          for (let L = 0; L < layers; L++) {
            const side = base * Math.pow(1 - p.depth, L);
            if (side < 2) break;
            const ang = ((L * p.twist * dir + (rand() - 0.5) * 4) * Math.PI) / 180;
            const cos = Math.cos(ang);
            const sin = Math.sin(ang);
            const half = side / 2;
            const pt = (x, y) => [cx + x * cos - y * sin, cy + x * sin + y * cos];
            h.closed([pt(-half, -half), pt(half, -half), pt(half, half), pt(-half, half)], {
              opacity: 1 - L * (0.5 / Math.max(1, layers))
            });
          }
        }
      }
    }
  }
];

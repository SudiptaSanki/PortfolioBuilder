/* Organic — growth rules: spirals, cells, branches and ripples. */

import { R, SEED, LINE, COLORS } from './params.js';
import { rng, MARGIN, AREA, CX, CY, TAU } from '../util.js';

export const organic = [
  {
    slug: 'phyllotaxis-bloom',
    title: 'Phyllotaxis Bloom',
    category: 'organic',
    blurb: 'Sunflower packing on the golden angle, dots growing outward.',
    tags: ['phyllotaxis', 'sunflower', 'spiral', 'golden', 'dots'],
    how:
      'Points are placed one at a time on the golden angle, at a radius that grows with the square root of the index. ' +
      'That pair of rules is exactly how a sunflower packs its seeds. Dot radius grows outward, and the optional spiral joins ' +
      'every nth point so the underlying family of arms becomes visible.',
    params: [
      R('count', 'Points', 60, 620, 10, 340),
      R('angle', 'Divergence', 90, 180, 0.1, 137.5),
      R('size', 'Dot size', 0.5, 10, 0.1, 3.4),
      R('growth', 'Dot growth', 0.3, 2, 0.01, 1.1),
      R('spiral', 'Spiral step', 0, 16, 1, 0),
      LINE(0.8),
      SEED(91),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(10, Math.round(p.count));
      const R0 = 400;
      const pts = [];
      for (let i = 0; i < n; i++) {
        const r = R0 * Math.sqrt(i / n);
        const a = (i * p.angle * Math.PI) / 180 + p.seed * 0.04;
        pts.push([CX + Math.cos(a) * r, CY + Math.sin(a) * r, i / n]);
      }
      const step = Math.round(p.spiral);
      if (step > 0) {
        for (let i = 0; i + step < n; i += step) {
          h.line(pts[i][0], pts[i][1], pts[i + step][0], pts[i + step][1], { opacity: 0.18 });
        }
      }
      for (const [x, y, t] of pts) {
        h.circle(x, y, Math.max(0.3, p.size * Math.pow(0.25 + t * 0.75, p.growth)), {
          fill: p.ink,
          stroke: 'none',
          opacity: 0.45 + 0.55 * t
        });
      }
    }
  },
  {
    slug: 'cellular-voronoi',
    title: 'Cellular Voronoi',
    category: 'organic',
    blurb: 'Wobbly cells sized by the distance to their nearest neighbour.',
    tags: ['cells', 'voronoi', 'organic', 'blobs'],
    how:
      'Points are scattered on a jittered lattice. Each point measures the distance to its nearest neighbour and grows a wobbly closed curve to just under half of it, ' +
      'so cells sit close without colliding. Wobble and size variance break the last of the roundness.',
    params: [
      R('cells', 'Cells per side', 4, 16, 1, 9),
      R('jitter', 'Jitter', 0, 0.6, 0.01, 0.34),
      R('wobble', 'Wobble', 0, 0.6, 0.01, 0.2),
      R('sizeVar', 'Size variance', 0, 1, 0.01, 0.3),
      R('fill', 'Cell fill', 0, 0.3, 0.01, 0.05),
      LINE(1),
      SEED(97),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(3, Math.round(p.cells));
      const s = AREA / n;
      const rand = rng(p.seed);
      const pts = [];
      for (let r = 0; r <= n; r++) {
        for (let c = 0; c <= n; c++) {
          pts.push([
            MARGIN + c * s + (rand() - 0.5) * s * p.jitter,
            MARGIN + r * s + (rand() - 0.5) * s * p.jitter
          ]);
        }
      }
      pts.forEach(([x, y], i) => {
        let best = Infinity;
        for (let j = 0; j < pts.length; j++) {
          if (j === i) continue;
          const d = Math.hypot(x - pts[j][0], y - pts[j][1]);
          if (d < best) best = d;
        }
        const rad = (best / 2) * (1 - p.sizeVar * 0.5 + p.sizeVar * rand());
        const phase = rand() * TAU;
        const path = [];
        const steps = 30;
        for (let k = 0; k < steps; k++) {
          const th = (k / steps) * TAU;
          const rr = rad * (1 + p.wobble * Math.sin(th * 3 + phase) + p.wobble * 0.5 * Math.sin(th * 7 - phase));
          path.push([x + Math.cos(th) * rr, y + Math.sin(th) * rr]);
        }
        h.closed(path, { fill: p.ink, 'fill-opacity': p.fill, opacity: 0.9 });
      });
    }
  },
  {
    slug: 'coral-branching',
    title: 'Coral Branching',
    category: 'organic',
    blurb: 'Recursive forks that thin and wobble as they climb.',
    tags: ['coral', 'branch', 'recursive', 'tree'],
    how:
      'Each branch ends in two children, turned either side of the parent angle. Length and stroke width both decay by the same ratio, ' +
      'so the growth thins as it climbs. A seeded wobble on the fork angle keeps the symmetry from looking mechanical.',
    params: [
      R('trunks', 'Trunks', 1, 8, 1, 5),
      R('depth', 'Depth', 2, 6, 1, 5),
      R('angle', 'Fork angle', 8, 55, 1, 26),
      R('decay', 'Decay', 0.45, 0.85, 0.01, 0.72),
      R('length', 'Start length', 40, 240, 1, 175),
      R('wobble', 'Wobble', 0, 1, 0.01, 0.4),
      LINE(2.2),
      SEED(101),
      ...COLORS()
    ],
    build(p, h) {
      const rand = rng(p.seed);
      const trunks = Math.max(1, Math.round(p.trunks));
      const maxDepth = Math.max(1, Math.round(p.depth));
      const spread = Math.PI * 0.5;
      const branch = (x, y, ang, len, width, depth) => {
        const x2 = x + Math.cos(ang) * len;
        const y2 = y + Math.sin(ang) * len;
        const mx = x + Math.cos(ang - 0.08) * len * 0.5;
        const my = y + Math.sin(ang - 0.08) * len * 0.5;
        h.path(`M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, {
          'stroke-width': Math.max(0.35, width),
          opacity: 0.55 + 0.45 * (depth / maxDepth)
        });
        if (depth <= 1) {
          h.circle(x2, y2, Math.max(0.6, width * 0.55), { fill: p.ink, stroke: 'none' });
          return;
        }
        const fork = (p.angle * Math.PI) / 180 * (0.7 + rand() * 0.6) * (1 + p.wobble * (rand() - 0.5));
        const drift = (rand() - 0.5) * 0.25 * p.wobble;
        branch(x2, y2, ang - fork + drift, len * p.decay, width * p.decay, depth - 1);
        branch(x2, y2, ang + fork + drift, len * p.decay, width * p.decay, depth - 1);
      };
      for (let t = 0; t < trunks; t++) {
        const baseX = CX + (trunks === 1 ? 0 : (t / (trunks - 1) - 0.5) * 460);
        const lean = (rand() - 0.5) * spread * 0.5;
        branch(baseX + (rand() - 0.5) * 30, 890, -Math.PI / 2 + lean, p.length * (0.8 + rand() * 0.45), p.lineWidth * 2.2, maxDepth);
      }
    }
  },
  {
    slug: 'ripple-rings',
    title: 'Ripple Rings',
    category: 'organic',
    blurb: 'Concentric closed curves with a travelling wobble.',
    tags: ['ripple', 'rings', 'wobble', 'water'],
    how:
      'Rings grow geometrically from the centre. Each one is a closed curve whose radius is modulated by a sine of the angle, ' +
      'with the phase advancing ring by ring. The result is a set of contours that read as one wave moving outward through many lines.',
    params: [
      R('rings', 'Rings', 5, 54, 1, 20),
      R('wobble', 'Wobble', 0, 90, 0.5, 28),
      R('frequency', 'Frequency', 1, 14, 0.1, 5),
      R('growth', 'Growth', 0.95, 1.35, 0.001, 1.12),
      R('phase', 'Ring phase', 0, 1, 0.01, 0.22),
      LINE(1.1),
      SEED(103),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(3, Math.round(p.rings));
      const rand = rng(p.seed);
      let r = 26;
      for (let i = 0; i < n; i++) {
        const pts = [];
        const steps = 170;
        const phase = p.seed * 0.31 + i * p.phase * TAU;
        for (let j = 0; j < steps; j++) {
          const th = (j / steps) * TAU;
          const rr = r * (1 + (p.wobble / Math.max(60, r)) * Math.sin(th * p.frequency + phase));
          pts.push([CX + Math.cos(th) * rr, CY + Math.sin(th) * rr]);
        }
        h.closed(pts, { opacity: 0.3 + 0.7 * (i / n) });
        r *= p.growth * (1 + (rand() - 0.5) * 0.008);
        if (r > 520) break;
      }
    }
  }
];

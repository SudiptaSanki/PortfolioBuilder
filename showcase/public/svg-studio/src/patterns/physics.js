/* Physics — orbits, damping, springs and attraction fields. */

import { R, SEED, LINE, COLORS } from './params.js';
import { rng, MARGIN, AREA, CX, CY, TAU } from '../util.js';

export const physics = [
  {
    slug: 'orbit-attractors',
    title: 'Orbit Attractors',
    category: 'physics',
    blurb: 'Elliptical orbits with bodies caught at seeded angles.',
    tags: ['orbit', 'ellipse', 'bodies', 'space'],
    how:
      'Orbits are ellipses sharing one focus at the centre, with eccentricity and tilt setting their shape. ' +
      'Each orbit carries a number of bodies at seeded angles, drawn as dots on the ellipse itself. ' +
      'Rotation turns every orbit slightly against the last, which is what makes the system feel three-dimensional.',
    params: [
      R('orbits', 'Orbits', 3, 20, 1, 9),
      R('eccentricity', 'Eccentricity', 0, 0.8, 0.01, 0.34),
      R('tilt', 'Tilt', 0, 80, 1, 18),
      R('rotation', 'Rotation step', 0, 40, 0.5, 7),
      R('bodies', 'Bodies per orbit', 1, 6, 1, 2),
      R('bodySize', 'Body size', 1, 9, 0.1, 3.2),
      LINE(0.9),
      SEED(107),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.orbits));
      const rand = rng(p.seed);
      const bodies = Math.max(1, Math.round(p.bodies));
      for (let i = 0; i < n; i++) {
        const t = (i + 1) / n;
        const rx = 70 + t * 380;
        const ry = rx * (1 - p.eccentricity);
        const phi = ((p.tilt + i * p.rotation) * Math.PI) / 180;
        const cosP = Math.cos(phi);
        const sinP = Math.sin(phi);
        const pts = [];
        for (let j = 0; j < 96; j++) {
          const th = (j / 96) * TAU;
          const ex = Math.cos(th) * rx;
          const ey = Math.sin(th) * ry;
          pts.push([CX + ex * cosP - ey * sinP, CY + ex * sinP + ey * cosP]);
        }
        h.closed(pts, { opacity: 0.28 + 0.45 * t });
        for (let b = 0; b < bodies; b++) {
          const th = (b / bodies) * TAU + i * 0.55 + p.seed * 0.05 + rand() * 0.2;
          const ex = Math.cos(th) * rx;
          const ey = Math.sin(th) * ry;
          const x = CX + ex * cosP - ey * sinP;
          const y = CY + ex * sinP + ey * cosP;
          h.circle(x, y, p.bodySize * (0.75 + 0.35 * t), {
            fill: p.ink,
            stroke: 'none',
            opacity: 0.55 + 0.45 * t
          });
        }
      }
      h.circle(CX, CY, 3.4, { fill: p.ink, stroke: 'none' });
    }
  },
  {
    slug: 'pendulum-harmonics',
    title: 'Pendulum Harmonics',
    category: 'physics',
    blurb: 'Damped Lissajous traces from pendulums at slightly different rates.',
    tags: ['pendulum', 'lissajous', 'damped', 'harmonic'],
    how:
      'Each trace is a Lissajous figure: one sine on the horizontal axis and another on the vertical, running at a ratio. ' +
      'Damping shrinks both as the trace advances, so the curve spirals inward instead of closing. Successive pendulums start at a different phase.',
    params: [
      R('pendulums', 'Pendulums', 1, 16, 1, 7),
      R('ratio', 'Frequency ratio', 1, 6, 0.01, 2.4),
      R('decay', 'Damping', 0, 1, 0.01, 0.38),
      R('amplitude', 'Amplitude', 80, 420, 1, 330),
      R('phase', 'Phase spread', 0, 1, 0.01, 0.26),
      R('cycles', 'Cycles', 1, 6, 0.1, 3),
      LINE(1),
      SEED(109),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(1, Math.round(p.pendulums));
      const maxT = p.cycles * TAU;
      for (let i = 0; i < n; i++) {
        const b = p.ratio + i * 0.035;
        const ph = i * p.phase * TAU + p.seed * 0.02;
        const pts = [];
        const steps = 520;
        for (let j = 0; j <= steps; j++) {
          const t = (j / steps) * maxT;
          const damp = Math.exp((-p.decay * 3.2 * t) / maxT);
          const x = Math.cos(t + ph) * p.amplitude * damp;
          const y = Math.sin(b * t + ph * 0.7) * p.amplitude * 0.92 * damp;
          pts.push([CX + x, CY + y]);
        }
        h.poly(pts, { opacity: 0.35 + 0.65 * (1 - i / Math.max(1, n)) });
      }
    }
  },
  {
    slug: 'spring-lattice',
    title: 'Spring Lattice',
    category: 'physics',
    blurb: 'Zigzag coils linking every node of a jittered grid.',
    tags: ['spring', 'coil', 'lattice', 'zigzag'],
    how:
      'Nodes sit on a lattice. Every horizontal and vertical neighbour pair is joined by a zigzag coil whose peak count is the coil setting, ' +
      'and whose span is shortened by tension to leave a gap at each node. The same amplitude on every edge gives the made-and-assembled look of a spring grid.',
    params: [
      R('cols', 'Columns', 3, 14, 1, 7),
      R('rows', 'Rows', 3, 14, 1, 7),
      R('coils', 'Coils', 2, 12, 1, 6),
      R('amplitude', 'Amplitude', 2, 30, 0.5, 12),
      R('tension', 'Tension', 0.3, 1, 0.01, 0.78),
      LINE(1.2),
      SEED(113),
      ...COLORS()
    ],
    build(p, h) {
      const cols = Math.max(2, Math.round(p.cols));
      const rows = Math.max(2, Math.round(p.rows));
      const rand = rng(p.seed);
      const sx = AREA / cols;
      const sy = AREA / rows;
      const nodeX = (c) => MARGIN + c * sx;
      const nodeY = (r) => MARGIN + r * sy;
      const coil = (x1, y1, x2, y2) => {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        const ux = dx / len;
        const uy = dy / len;
        const nx = -uy;
        const ny = ux;
        const inset = (len * (1 - p.tension)) / 2;
        const ax = x1 + ux * inset;
        const ay = y1 + uy * inset;
        const bx = x2 - ux * inset;
        const by = y2 - uy * inset;
        const segs = Math.max(2, Math.round(p.coils)) * 2;
        const pts = [[ax, ay]];
        for (let i = 1; i < segs; i++) {
          const t = i / segs;
          const side = i % 2 ? 1 : -1;
          pts.push([ax + (bx - ax) * t + nx * p.amplitude * side, ay + (by - ay) * t + ny * p.amplitude * side]);
        }
        pts.push([bx, by]);
        h.poly(pts, { opacity: 0.8 });
      };
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (c < cols - 1) coil(nodeX(c), nodeY(r), nodeX(c + 1), nodeY(r));
          if (r < rows - 1) coil(nodeX(c), nodeY(r), nodeX(c), nodeY(r + 1));
        }
      }
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const jx = (rand() - 0.5) * 0.4;
          h.circle(nodeX(c) + jx, nodeY(r) + (rand() - 0.5) * 0.4, 2.4, { fill: p.ink, stroke: 'none' });
        }
      }
    }
  },
  {
    slug: 'gravity-wells',
    title: 'Gravity Wells',
    category: 'physics',
    blurb: 'Field lines bending into point masses.',
    tags: ['gravity', 'field', 'attractor', 'curves'],
    how:
      'Lines enter from the left and integrate forward under the pull of several point masses. ' +
      'Each step adds acceleration that falls off with the square of the distance, so lines far away stay straight while nearby ones swing hard into the well. ' +
      'Lines that reach a mass stop there and mark it.',
    params: [
      R('wells', 'Wells', 1, 6, 1, 3),
      R('lines', 'Field lines', 8, 80, 1, 34),
      R('strength', 'Strength', 0.1, 2, 0.01, 0.85),
      R('bend', 'Bend', 0.2, 3, 0.01, 1.2),
      R('spread', 'Entry spread', 0.1, 1, 0.01, 0.72),
      LINE(1),
      SEED(127),
      ...COLORS()
    ],
    build(p, h) {
      const rand = rng(p.seed);
      const wells = [];
      const nw = Math.max(1, Math.round(p.wells));
      for (let i = 0; i < nw; i++) {
        wells.push([CX + (rand() - 0.5) * 460, CY + (rand() - 0.5) * 460]);
      }
      const n = Math.max(4, Math.round(p.lines));
      for (let i = 0; i < n; i++) {
        const y0 = CY + (i / (n - 1) - 0.5) * 820 * p.spread;
        let x = MARGIN - 30;
        let y = y0;
        let vx = 7;
        let vy = 0;
        const pts = [[x, y]];
        for (let step = 0; step < 150; step++) {
          let ax = 0;
          let ay = 0;
          for (const [wx, wy] of wells) {
            const dx = wx - x;
            const dy = wy - y;
            const d2 = dx * dx + dy * dy + 900;
            const d = Math.sqrt(d2);
            const f = (p.strength * 90000) / d2 * p.bend;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
          vx += ax * 0.02;
          vy += ay * 0.02;
          x += vx;
          y += vy;
          pts.push([x, y]);
          if (wells.some(([wx, wy]) => Math.hypot(wx - x, wy - y) < 9)) break;
          if (x > MARGIN + AREA + 40 || y < MARGIN - 60 || y > MARGIN + AREA + 60) break;
        }
        h.poly(pts, { opacity: 0.35 + 0.5 * ((i + 1) / n) });
      }
      for (const [wx, wy] of wells) {
        h.circle(wx, wy, 4.2, { fill: p.ink, stroke: 'none' });
        h.circle(wx, wy, 10, { opacity: 0.35 });
      }
    }
  }
];

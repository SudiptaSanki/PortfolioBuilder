/* Isometric — an axonometric projection drops everything onto a diamond grid. */

import { R, SEED, LINE, COLORS } from './params.js';
import { rng, noise2, MARGIN, AREA, CX, CY, TAU } from '../util.js';

const K = Math.cos(Math.PI / 6);
const PK = 0.5;

/* Project a point on the axonometric grid to the screen. */
function iso(x, y, z, s = 1, cx = CX, cy = CY) {
  return [cx + (x - y) * K * s, cy + (x + y) * PK * s - z * s];
}

export const isometric = [
  {
    slug: 'stepped-plinths',
    title: 'Stepped Plinths',
    category: 'isometric',
    blurb: 'A stack of shrinking slabs, each one a level higher.',
    tags: ['plinth', 'steps', 'isometric', 'blocks'],
    how:
      'A square slab is drawn in three faces: top, right and left. Each step above is inset a little, raised one level and shifted across. ' +
      'The top face of every slab stays visible as a rim around the one above it, which is what makes the stack read as solid.',
    params: [
      R('steps', 'Steps', 2, 9, 1, 5),
      R('size', 'Base size', 0.3, 1, 0.01, 0.82),
      R('height', 'Step height', 0.06, 0.5, 0.01, 0.2),
      R('inset', 'Inset', 0, 0.34, 0.01, 0.13),
      R('shift', 'Drift', -0.4, 0.4, 0.01, 0),
      LINE(1),
      SEED(51),
      ...COLORS()
    ],
    build(p, h) {
      const steps = Math.max(2, Math.round(p.steps));
      const s = 190 * p.size;
      const hh = p.height;
      const rand = rng(p.seed);
      for (let i = 0; i < steps; i++) {
        const half = (1 - i * p.inset) * (1 + (rand() - 0.5) * 0.025);
        if (half <= 0.08) break;
        const z0 = i * hh;
        const z1 = z0 + hh;
        const ox = p.shift * i * 0.8 + (rand() - 0.5) * 0.012;
        const oy = -p.shift * i * 0.8 + (rand() - 0.5) * 0.012;
        const c = (x, y, z) => iso(x + ox, y + oy, z, s, CX, CY + 70);
        const A0 = c(-half, -half, z0);
        const B0 = c(half, -half, z0);
        const C0 = c(half, half, z0);
        const D0 = c(-half, half, z0);
        const A1 = c(-half, -half, z1);
        const B1 = c(half, -half, z1);
        const C1 = c(half, half, z1);
        const D1 = c(-half, half, z1);
        h.closed([C0, B0, B1, C1], { fill: p.ink, 'fill-opacity': 0.065 });
        h.closed([C0, D0, D1, C1], { fill: p.ink, 'fill-opacity': 0.035 });
        h.closed([A1, B1, C1, D1], { fill: p.ink, 'fill-opacity': 0.14 });
      }
    }
  },
  {
    slug: 'sine-cube',
    title: 'Sine Cube',
    category: 'isometric',
    blurb: 'A wireframe cube with a sine grid rippling across its three faces.',
    tags: ['cube', 'wireframe', 'sine', 'isometric', 'wave'],
    how:
      'The cube is projected axonometrically. On each visible face a grid is laid between the face corners, then every grid line is displaced along the face ' +
      'normal by a sine that dies at the edges — so the lines ripple in the middle and meet the cube\u2019s own edges exactly.',
    params: [
      R('lines', 'Grid lines', 2, 14, 1, 7),
      R('amplitude', 'Amplitude', 0, 30, 0.5, 7),
      R('frequency', 'Frequency', 0.5, 3, 0.05, 1.2),
      R('phase', 'Phase', 0, 360, 1, 0),
      R('size', 'Cube size', 0.3, 1, 0.01, 0.74),
      LINE(1),
      SEED(57),
      ...COLORS()
    ],
    build(p, h) {
      const sc = 200 * p.size;
      const proj = (v) => iso(v[0], v[1], v[2], sc);
      const faces = [
        { pts: [[1, 1, 1], [-1, 1, 1], [-1, -1, 1], [1, -1, 1]], fill: 0.055 },
        { pts: [[1, 1, 1], [1, -1, 1], [1, -1, -1], [1, 1, -1]], fill: 0.035 },
        { pts: [[1, 1, 1], [-1, 1, 1], [-1, 1, -1], [1, 1, -1]], fill: 0.02 }
      ];
      const nLines = Math.max(2, Math.round(p.lines));
      const amp = p.amplitude;
      faces.forEach((face, fi) => {
        const P = face.pts.map(proj);
        h.closed(P, { fill: p.ink, 'fill-opacity': face.fill });
        const pairs = [
          { A: P[0], U: [P[1][0] - P[0][0], P[1][1] - P[0][1]], V: [P[3][0] - P[0][0], P[3][1] - P[0][1]] },
          { A: P[0], U: [P[3][0] - P[0][0], P[3][1] - P[0][1]], V: [P[1][0] - P[0][0], P[1][1] - P[0][1]] }
        ];
        pairs.forEach((pair, dir) => {
          const ul = Math.hypot(pair.U[0], pair.U[1]) || 1;
          const nx = -pair.U[1] / ul;
          const ny = pair.U[0] / ul;
          for (let i = 1; i < nLines; i++) {
            const v = i / nLines;
            const pts = [];
            const steps = 34;
            for (let j = 0; j <= steps; j++) {
              const t = j / steps;
              const push =
                Math.sin(t * p.frequency * TAU + (p.phase * Math.PI) / 180 + fi * 1.3 + dir * 0.7 + p.seed * 0.11 + v * p.seed * 0.03) *
                Math.sin(Math.PI * t) *
                Math.sin(Math.PI * v) *
                amp;
              const bx = pair.A[0] + pair.U[0] * t + pair.V[0] * v;
              const by = pair.A[1] + pair.U[1] * t + pair.V[1] * v;
              pts.push([bx + nx * push, by + ny * push]);
            }
            h.poly(pts, { opacity: 0.32 + 0.3 * v });
          }
        });
      });
      const edges = [
        [[-1, -1, -1], [1, -1, -1]], [[1, -1, -1], [1, 1, -1]], [[1, 1, -1], [-1, 1, -1]], [[-1, 1, -1], [-1, -1, -1]],
        [[-1, -1, 1], [1, -1, 1]], [[1, -1, 1], [1, 1, 1]], [[1, 1, 1], [-1, 1, 1]], [[-1, 1, 1], [-1, -1, 1]],
        [[-1, -1, -1], [-1, -1, 1]], [[1, -1, -1], [1, -1, 1]], [[1, 1, -1], [1, 1, 1]], [[-1, 1, -1], [-1, 1, 1]]
      ];
      for (const [a, b] of edges) {
        const A = proj(a);
        const B = proj(b);
        h.line(A[0], A[1], B[0], B[1], { opacity: 0.55 });
      }
    }
  },
  {
    slug: 'axonometric-louvers',
    title: 'Axonometric Louvers',
    category: 'isometric',
    blurb: 'Diagonal slat bands with staggered ends, drawn on the 30° axis.',
    tags: ['louvers', 'slats', 'bands', 'isometric'],
    how:
      'Bands are laid along the axonometric direction at minus thirty degrees, then stepped along the perpendicular normal at a fixed pitch. ' +
      'Each band keeps a constant thickness, fills with a trace of ink and shows two crisp edges. Staggering alternate bands slides the louvre ends, ' +
      'so the panel never reads as a striped sheet.',
    params: [
      R('rows', 'Rows', 3, 18, 1, 9),
      R('cols', 'Columns', 1, 6, 1, 3),
      R('length', 'Slat length', 0.5, 1, 0.01, 0.94),
      R('thickness', 'Slat depth', 2, 30, 1, 20),
      R('gap', 'Slat gap', 0, 40, 1, 12),
      R('alternate', 'Alternate', 0, 1, 0.01, 1),
      LINE(1),
      SEED(59),
      ...COLORS()
    ],
    build(p, h) {
      const rows = Math.max(2, Math.round(p.rows));
      const cols = Math.max(1, Math.round(p.cols));
      const gap = p.gap;
      const cellW = (AREA - gap * (cols - 1)) / cols;
      const cellH = (AREA - gap * (rows - 1)) / rows;
      const t = Math.min(p.thickness, cellH * 0.55);
      const rand = rng(p.seed);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = MARGIN + c * (cellW + gap);
          const y0 = MARGIN + r * (cellH + gap);
          const yc = y0 + cellH / 2 + (rand() - 0.5) * cellH * 0.06;
          const len = cellW * p.length;
          const rise = Math.min(len * 0.55, cellH * 0.72) * (0.92 + rand() * 0.16);
          const sgn = p.alternate > 0.5 && c % 2 ? -1 : 1;
          const pts = [
            [x0, yc + (sgn * rise) / 2 - t / 2],
            [x0 + len, yc - (sgn * rise) / 2 - t / 2],
            [x0 + len, yc - (sgn * rise) / 2 + t / 2],
            [x0, yc + (sgn * rise) / 2 + t / 2]
          ];
          h.closed(pts, { fill: p.ink, 'fill-opacity': 0.1 });
          h.line(pts[1][0], pts[1][1] + t / 2, pts[0][0], pts[0][1] + t / 2, { opacity: 0.3, 'stroke-width': 0.8 });
        }
      }
    }
  },
  {
    slug: 'faceted-blocks',
    title: 'Faceted Blocks',
    category: 'isometric',
    blurb: 'An axonometric field of boxes at noise heights, three faces each.',
    tags: ['blocks', 'terrain', 'isometric', 'facets', 'grid'],
    how:
      'Every cell of an axonometric grid becomes a box. Height comes from two-dimensional noise, and the three visible faces are filled at different opacities ' +
      'rather than different colours, so one ink is enough to give the field volume. Blocks are painted back to front.',
    params: [
      R('grid', 'Grid', 3, 16, 1, 9),
      R('height', 'Height', 0, 1, 0.01, 0.55),
      R('variance', 'Height variance', 0, 1, 0.01, 0.62),
      R('scale', 'Cell scale', 0.5, 1, 0.01, 0.92),
      R('fill', 'Face fill', 0, 0.4, 0.01, 0.12),
      LINE(0.9),
      SEED(61),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.grid));
      const u = ((AREA * 0.9) / (2 * K * n)) * p.scale;
      const cells = [];
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const nz = noise2(c * 0.42, r * 0.42, p.seed);
          const z = p.height * (0.15 + p.variance * nz) * 2.4;
          cells.push({ r, c, z });
        }
      }
      cells.sort((a, b) => a.r + a.c - (b.r + b.c));
      for (const { r, c, z } of cells) {
        const x = c - n / 2 + 0.5;
        const y = r - n / 2 + 0.5;
        const A = iso(x - 0.5, y - 0.5, 0, u);
        const B = iso(x + 0.5, y - 0.5, 0, u);
        const C = iso(x + 0.5, y + 0.5, 0, u);
        const D = iso(x - 0.5, y + 0.5, 0, u);
        const up = (pt) => [pt[0], pt[1] - z * u];
        const At = up(A);
        const Bt = up(B);
        const Ct = up(C);
        const Dt = up(D);
        h.closed([C, D, Dt, Ct], { fill: p.ink, 'fill-opacity': p.fill * 0.36 });
        h.closed([C, B, Bt, Ct], { fill: p.ink, 'fill-opacity': p.fill * 0.8 });
        h.closed([At, Bt, Ct, Dt], { fill: p.ink, 'fill-opacity': p.fill * 1.35 });
      }
    }
  }
];

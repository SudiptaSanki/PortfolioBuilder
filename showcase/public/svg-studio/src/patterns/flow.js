/* Flow — lines that move across the canvas instead of sitting on a grid. */

import { R, SEED, LINE, COLORS } from './params.js';
import { rng, noise2, fbm2, MARGIN, AREA, CX, CY, TAU } from '../util.js';

export const flow = [
  {
    slug: 'ribbon-stream',
    title: 'Ribbon Stream',
    category: 'flow',
    blurb: 'Stacked lines riding one sine, each offset a little further in phase.',
    tags: ['ribbon', 'sine', 'stream', 'lines'],
    how:
      'A stack of horizontal lines runs across the canvas. Every line samples the same wave, but each one starts further along the phase, ' +
      'so the stack looks like a sheet of ribbons lifted by the same current. Lean tilts the whole stream without bending it.',
    params: [
      R('lines', 'Ribbons', 3, 44, 1, 18),
      R('amplitude', 'Amplitude', 0, 130, 1, 44),
      R('wavelength', 'Wavelength', 120, 1200, 10, 460),
      R('phase', 'Phase spread', 0, 1, 0.01, 0.34),
      R('lean', 'Lean', -200, 200, 1, 0),
      LINE(1.4, 0.4, 8),
      SEED(14),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.lines));
      const step = AREA / n;
      for (let i = 0; i < n; i++) {
        const y0 = MARGIN + (i + 0.5) * step;
        const pts = [];
        for (let x = MARGIN - 40; x <= MARGIN + AREA + 40; x += 8) {
          const y =
            y0 +
            Math.sin((x / p.wavelength) * TAU + i * p.phase * TAU + p.seed * 0.1) * p.amplitude +
            Math.sin((x / p.wavelength) * TAU * 1.7 + i * 0.4) * p.amplitude * 0.22 +
            ((x - CX) / AREA) * p.lean;
          pts.push([x, y]);
        }
        h.poly(pts, { opacity: 0.42 + 0.58 * (i / Math.max(1, n - 1)) });
      }
    }
  },
  {
    slug: 'contour-drift',
    title: 'Contour Drift',
    category: 'flow',
    blurb: 'Topographic contour lines displaced by a slow two-part wave.',
    tags: ['contour', 'topography', 'waves', 'lines'],
    how:
      'Horizontal contour lines are pushed up and down by two sine waves of different length. The long wave carries the landform; ' +
      'the short one adds the fine drift. Compression bunches the contours toward the top or the bottom like a steep slope.',
    params: [
      R('lines', 'Contours', 6, 64, 1, 26),
      R('amplitude', 'Amplitude', 0, 90, 0.5, 26),
      R('frequency', 'Frequency', 0.3, 6, 0.05, 2.1),
      R('drift', 'Drift', 0, 1, 0.01, 0.55),
      R('compress', 'Compression', 0.6, 1.6, 0.01, 1.05),
      LINE(1),
      SEED(17),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(3, Math.round(p.lines));
      const span = AREA * 0.96;
      for (let i = 0; i < n; i++) {
        const t = Math.pow(i / (n - 1), p.compress);
        const y0 = MARGIN + t * span;
        const pts = [];
        for (let x = MARGIN - 30; x <= MARGIN + AREA + 30; x += 7) {
          const u = (x / 200) * p.frequency;
          const y =
            y0 +
            (Math.sin(u + i * 0.32 + p.seed * 0.13) * 0.7 +
              Math.sin(u * 2.7 + i * 0.11) * 0.3 * p.drift) *
              p.amplitude *
              (0.5 + 0.5 * Math.sin((i / n) * Math.PI));
          pts.push([x, y]);
        }
        h.poly(pts, { opacity: 0.5 + 0.5 * t });
      }
    }
  },
  {
    slug: 'curl-vectors',
    title: 'Curl Vectors',
    category: 'flow',
    blurb: 'Short strokes laid along a curl noise field.',
    tags: ['field', 'vectors', 'curl', 'noise', 'strokes'],
    how:
      'A grid of points, each holding a short stroke. The stroke angle comes from sampled curl noise with an added swirl around the centre, ' +
      'so neighbouring vectors stay roughly parallel but the whole field curls. Longer strokes and coarser frequency make the flow easier to read.',
    params: [
      R('density', 'Grid density', 6, 40, 1, 22),
      R('length', 'Stroke length', 4, 44, 0.5, 26),
      R('curl', 'Curl', 0, 3, 0.05, 1.1),
      R('frequency', 'Frequency', 0.2, 4, 0.05, 1.3),
      R('jitter', 'Position jitter', 0, 0.5, 0.01, 0.18),
      R('rotation', 'Field rotation', 0, 180, 1, 0),
      LINE(1.3, 0.4, 4),
      SEED(23),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(4, Math.round(p.density));
      const s = AREA / n;
      const rand = rng(p.seed);
      const rot = (p.rotation * Math.PI) / 180;
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const x = MARGIN + (c + 0.5) * s + (rand() - 0.5) * s * p.jitter;
          const y = MARGIN + (r + 0.5) * s + (rand() - 0.5) * s * p.jitter;
          const dist = Math.hypot(x - CX, y - CY) / 420;
          const field =
            noise2((x / 1000) * p.frequency * 3, (y / 1000) * p.frequency * 3, p.seed) * TAU * 1.6 +
            Math.atan2(y - CY, x - CX) * p.curl * 0.6 +
            Math.sin(dist * 3 - p.seed * 0.2) * p.curl * 0.5 +
            rot;
          const dx = Math.cos(field) * p.length * 0.5;
          const dy = Math.sin(field) * p.length * 0.5;
          h.line(x - dx, y - dy, x + dx, y + dy, {
            opacity: 0.42 + 0.58 * (0.5 + 0.5 * Math.cos(field))
          });
        }
      }
    }
  },
  {
    slug: 'woven-currents',
    title: 'Woven Currents',
    category: 'flow',
    blurb: 'A basket weave where each crossing passes over and under in turn.',
    tags: ['weave', 'basket', 'grid', 'strands'],
    how:
      'Each cell holds one horizontal and one vertical strand, drawn as a rounded capsule that overlaps its neighbours so the strands run on. ' +
      'The order the two capsules are painted flips cell by cell, which is what a real weave does at every crossing. ' +
      'A small sine lift on each row and column turns the flat mat into current.',
    params: [
      R('cols', 'Cells per side', 3, 16, 1, 9),
      R('weight', 'Strand width', 0.12, 0.72, 0.01, 0.36),
      R('wave', 'Current lift', 0, 50, 0.5, 24),
      R('frequency', 'Current frequency', 0.5, 6, 0.1, 1.5),
      R('phase', 'Current phase', 0, 1, 0.01, 0.3),
      SEED(19),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(3, Math.round(p.cols));
      const s = AREA / n;
      const w = s * p.weight;
      const overlap = w * 0.4;
      const cells = [];
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const phase = (c * p.frequency + p.phase * TAU + p.seed * 0.08);
          const phase2 = (r * p.frequency + p.phase * TAU + p.seed * 0.08);
          cells.push({
            x: MARGIN + (c + 0.5) * s + Math.cos(phase) * p.wave * 0.18,
            y: MARGIN + (r + 0.5) * s + Math.sin(phase2) * p.wave * 0.18,
            over: (r + c) % 2 === 0
          });
        }
      }
      const horizontal = (cell, opacity) =>
        h.rect(cell.x - s / 2 - overlap, cell.y - w / 2, s + overlap * 2, w, {
          rx: w / 2,
          fill: p.ink,
          stroke: 'none',
          opacity
        });
      const vertical = (cell, opacity) =>
        h.rect(cell.x - w / 2, cell.y - s / 2 - overlap, w, s + overlap * 2, {
          rx: w / 2,
          fill: p.ink,
          stroke: 'none',
          opacity
        });
      for (const cell of cells) {
        if (cell.over) vertical(cell, 0.42);
        else horizontal(cell, 0.42);
      }
      for (const cell of cells) {
        if (cell.over) horizontal(cell, 0.94);
        else vertical(cell, 0.7);
      }
    }
  }
];

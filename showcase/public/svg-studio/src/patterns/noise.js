/* Noise — seeded value noise turned into ridges, horizons, grain and signal. */

import { R, SEED, LINE, COLORS } from './params.js';
import { rng, noise1, fbm1, noise2, MARGIN, AREA, CX, CY } from '../util.js';

export const noise = [
  {
    slug: 'terrain-ridges',
    title: 'Terrain Ridges',
    category: 'noise',
    blurb: 'Layered ridgelines fading back into the distance.',
    tags: ['terrain', 'ridges', 'landscape', 'noise'],
    how:
      'Eight ridges are stacked from back to front. Each ridgeline is one-dimensional value noise, ' +
      'and each ridge takes a different seed slice so the peaks never line up. Filled to the bottom edge, ' +
      'the nearer ridge covers the one behind it, which is all the depth a landscape needs.',
    params: [
      R('ridges', 'Ridges', 3, 16, 1, 8),
      R('amplitude', 'Amplitude', 20, 300, 1, 155),
      R('roughness', 'Roughness', 0.1, 1, 0.01, 0.62),
      R('frequency', 'Frequency', 0.3, 4, 0.05, 1.15),
      R('fill', 'Fill', 0, 0.4, 0.01, 0),
      LINE(1.1),
      SEED(31),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.ridges));
      for (let i = 0; i < n; i++) {
        const t = i / Math.max(1, n - 1);
        const base = 340 + t * 540;
        const amp = p.amplitude * (0.7 + 0.7 * t);
        const pts = [];
        for (let x = MARGIN - 20; x <= MARGIN + AREA + 20; x += 6) {
          const u = (x / 1000) * p.frequency * 3 + i * 4.7;
          const raw = fbm1(u, p.seed + i * 7, 2 + Math.round(p.roughness * 3));
          const ridged = Math.pow(1 - Math.abs(raw * 2 - 1), 1.25);
          pts.push([x, base - ridged * amp]);
        }
        let d = 'M' + pts[0][0] + ' ' + Math.round(pts[0][1] * 100) / 100;
        for (let k = 1; k < pts.length; k++) {
          d += 'L' + Math.round(pts[k][0] * 100) / 100 + ' ' + Math.round(pts[k][1] * 100) / 100;
        }
        d += `L${MARGIN + AREA + 20} ${base + 90}L${MARGIN - 20} ${base + 90}Z`;
        if (p.fill > 0.001) {
          h.path(d, {
            fill: p.ink,
            'fill-opacity': p.fill * (0.5 + 0.9 * t),
            stroke: 'none'
          });
        }
        h.poly(pts, { opacity: 0.38 + 0.62 * t });
      }
    }
  },
  {
    slug: 'perlin-horizon',
    title: 'Perlin Horizon',
    category: 'noise',
    blurb: 'A skyline of noise columns standing on a drawn horizon.',
    tags: ['horizon', 'skyline', 'columns', 'noise'],
    how:
      'Columns rise from a single horizon line, each one sampling one-dimensional noise at its own position. ' +
      'Ridged noise — the absolute value of the sample, folded back — gives sharp peaks instead of soft hills. ' +
      'Bar weight is a fraction of the column pitch, so the skyline stays evenly spaced.',
    params: [
      R('columns', 'Columns', 20, 180, 1, 84),
      R('amplitude', 'Amplitude', 20, 320, 1, 190),
      R('frequency', 'Frequency', 0.3, 4, 0.05, 1.15),
      R('octaves', 'Octaves', 1, 5, 1, 3),
      R('baseline', 'Horizon', 300, 820, 1, 720),
      R('weight', 'Bar weight', 0.1, 1, 0.01, 0.46),
      SEED(37),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(8, Math.round(p.columns));
      const pitch = AREA / n;
      const w = Math.max(0.6, pitch * p.weight);
      for (let i = 0; i < n; i++) {
        const x = MARGIN + (i + 0.5) * pitch;
        const nv = fbm1((i / n) * p.frequency * 6, p.seed, Math.round(p.octaves));
        const ridged = 1 - Math.abs(nv * 2 - 1);
        const height = p.amplitude * (0.12 + 0.88 * ridged * (0.7 + 0.3 * noise2(i * 0.4, 3, p.seed)));
        h.line(x, p.baseline, x, p.baseline - height, {
          'stroke-width': w,
          opacity: 0.4 + 0.6 * (height / p.amplitude)
        });
      }
      h.line(MARGIN - 30, p.baseline, MARGIN + AREA + 30, p.baseline, { opacity: 0.5, 'stroke-width': 1 });
    }
  },
  {
    slug: 'static-grain-grid',
    title: 'Static Grain Grid',
    category: 'noise',
    blurb: 'A field of grain, some dots drawn out into short dashes.',
    tags: ['grain', 'dots', 'static', 'texture'],
    how:
      'Every dot starts on a lattice, then takes a seeded offset, a seeded radius and a chance to be skipped. ' +
      'Streak stretches some of them into short dashes along a noise angle, so the field reads as static on a screen rather than confetti.',
    params: [
      R('cols', 'Columns', 8, 42, 1, 26),
      R('jitter', 'Jitter', 0, 0.5, 0.01, 0.32),
      R('size', 'Dot size', 0.4, 8, 0.1, 2),
      R('variance', 'Size variance', 0, 1, 0.01, 0.55),
      R('density', 'Density', 0.05, 1, 0.01, 0.74),
      R('streak', 'Streak', 0, 1, 0.01, 0.3),
      SEED(41),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(4, Math.round(p.cols));
      const s = AREA / n;
      const rand = rng(p.seed);
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (rand() > p.density) continue;
          const x = MARGIN + (c + 0.5) * s + (rand() - 0.5) * s * p.jitter;
          const y = MARGIN + (r + 0.5) * s + (rand() - 0.5) * s * p.jitter;
          const nv = noise2(c * 0.3, r * 0.3, p.seed);
          const rad = Math.max(0.3, p.size * (1 - p.variance + p.variance * nv * 1.8));
          if (p.streak > 0 && rand() < p.streak) {
            const a = nv * Math.PI;
            const len = rad * (2 + rand() * 3);
            h.line(x - Math.cos(a) * len, y - Math.sin(a) * len, x + Math.cos(a) * len, y + Math.sin(a) * len, {
              'stroke-width': Math.max(0.6, rad * 0.9)
            });
          } else {
            h.circle(x, y, rad, { fill: p.ink, stroke: 'none', opacity: 0.45 + 0.55 * nv });
          }
        }
      }
    }
  },
  {
    slug: 'signal-decay',
    title: 'Signal Decay',
    category: 'noise',
    blurb: 'A spectrum of vertical bars losing energy as it runs.',
    tags: ['signal', 'spectrum', 'bars', 'decay'],
    how:
      'Bars are laid left to right with an amplitude envelope that decays across the run. Seeded noise rides on top of the envelope, ' +
      'so the decay is never a clean ramp. Mirroring the lower half folds the signal around a centre line and doubles its weight.',
    params: [
      R('bars', 'Bars', 16, 140, 1, 64),
      R('decay', 'Decay', 0, 1, 0.01, 0.55),
      R('noise', 'Noise', 0, 1, 0.01, 0.5),
      R('frequency', 'Noise frequency', 0.5, 8, 0.05, 3),
      R('mirror', 'Mirror', 0, 1, 0.01, 0.72),
      LINE(1.6),
      SEED(43),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(8, Math.round(p.bars));
      const span = AREA * 0.94;
      const pitch = span / n;
      const w = Math.max(0.6, pitch * 0.42);
      const top = 380;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = MARGIN + 20 + (i + 0.5) * pitch;
        const nv = noise1(i * p.frequency * 0.35, p.seed) * 0.6 + noise2(i * 0.2, 1.5, p.seed) * 0.4;
        const env = Math.pow(1 - t, 1.2) * (1 - p.decay) + 0.16;
        const amp = top * env * (0.35 + p.noise * nv * 1.3);
        h.line(x, CY - amp, x, CY + amp * p.mirror, {
          'stroke-width': w,
          opacity: 0.42 + 0.58 * (1 - t)
        });
        h.circle(x, CY - amp, w * 0.55, { fill: p.ink, stroke: 'none', opacity: 0.9 });
        if (p.mirror > 0.05) h.circle(x, CY + amp * p.mirror, w * 0.4, { fill: p.ink, stroke: 'none', opacity: 0.45 });
      }
    }
  }
];

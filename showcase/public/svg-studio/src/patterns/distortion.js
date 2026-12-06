/* Distortion — straight geometry put through a lens, a shear or a wave. */

import { R, SEED, LINE, COLORS } from './params.js';
import { rng, MARGIN, AREA, CX, CY, TAU } from '../util.js';

export const distortion = [
  {
    slug: 'lens-warp-grid',
    title: 'Lens Warp Grid',
    category: 'distortion',
    blurb: 'A plain grid pulled through a round lens.',
    tags: ['lens', 'warp', 'grid', 'bulge'],
    how:
      'Every grid line is sampled point by point. Each sample is pushed away from the lens centre by a factor that falls off with distance, ' +
      'so the middle of the lens opens and the edges stay put. Negative warp pinches the same grid inward instead.',
    params: [
      R('lines', 'Grid lines', 4, 44, 1, 22),
      R('warp', 'Warp', -1, 1, 0.01, 0.55),
      R('radius', 'Lens radius', 0.1, 1, 0.01, 0.62),
      R('falloff', 'Falloff', 0.5, 4, 0.05, 2),
      R('centreY', 'Lens centre', 0, 1, 0.01, 0.5),
      LINE(1.1),
      SEED(71),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.lines));
      const step = AREA / (n - 1);
      const rand = rng(p.seed);
      const lensY = 300 + p.centreY * 400 + (rand() - 0.5) * 90;
      const lensX = CX + (rand() - 0.5) * 90;
      const Rl = 520 * p.radius;
      const warp = (x, y) => {
        const rx = x - lensX;
        const ry = y - lensY;
        const d = Math.hypot(rx, ry);
        if (d > Rl) return [x, y];
        const k = 1 + p.warp * Math.pow(1 - d / Rl, p.falloff) * 1.15;
        return [lensX + rx * k, lensY + ry * k];
      };
      const samples = 56;
      for (let i = 0; i < n; i++) {
        const pos = MARGIN + i * step;
        for (const horizontal of [true, false]) {
          const pts = [];
          for (let j = 0; j <= samples; j++) {
            const t = j / samples;
            const along = MARGIN + t * AREA;
            pts.push(horizontal ? warp(along, pos) : warp(pos, along));
          }
          h.poly(pts, { opacity: 0.72 });
        }
      }
    }
  },
  {
    slug: 'ripple-interference',
    title: 'Ripple Interference',
    category: 'distortion',
    blurb: 'Concentric rings from several sources, bent where their waves meet.',
    tags: ['ripple', 'interference', 'rings', 'waves'],
    how:
      'Each source emits a set of evenly spaced rings. Every ring is sampled as a closed curve, and its radius is offset by the sum of the waves ' +
      'arriving from the other sources. Where two sets of ripples meet, the curves kink, which is the interference made visible.',
    params: [
      R('sources', 'Sources', 2, 4, 1, 2),
      R('rings', 'Rings per source', 8, 60, 1, 18),
      R('wavelength', 'Wavelength', 16, 90, 1, 54),
      R('amplitude', 'Amplitude', 0, 60, 0.5, 11),
      R('separation', 'Separation', 0.05, 0.8, 0.01, 0.34),
      LINE(0.9),
      SEED(73),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(2, Math.round(p.sources));
      const rings = Math.max(3, Math.round(p.rings));
      const pts = [];
      for (let s = 0; s < n; s++) {
        const a = (s / n) * TAU + p.seed * 0.02;
        pts.push([CX + Math.cos(a) * p.separation * 420, CY + Math.sin(a) * p.separation * 420]);
      }
      for (let s = 0; s < n; s++) {
        const [sx, sy] = pts[s];
        for (let k = 1; k <= rings; k++) {
          const r = k * p.wavelength;
          if (r > 700) break;
          const samples = 110;
          const path = [];
          for (let j = 0; j < samples; j++) {
            const th = (j / samples) * TAU;
            let px = sx + Math.cos(th) * r;
            let py = sy + Math.sin(th) * r;
            let field = 0;
            for (let o = 0; o < n; o++) {
              if (o === s) continue;
              const d = Math.hypot(px - pts[o][0], py - pts[o][1]);
              field += Math.sin((d / p.wavelength) * TAU - k * 0.5);
            }
            const rr = r + field * p.amplitude;
            path.push([sx + Math.cos(th) * rr, sy + Math.sin(th) * rr]);
          }
          h.closed(path, { opacity: Math.max(0.12, 0.85 - k / rings) });
        }
        h.circle(sx, sy, 2.4, { fill: p.ink, stroke: 'none' });
      }
    }
  },
  {
    slug: 'moire-pinch',
    title: 'Moiré Pinch',
    category: 'distortion',
    blurb: 'Two line screens at a slight angle, pinched to the centre.',
    tags: ['moire', 'screens', 'angle', 'lines'],
    how:
      'Two identical line screens are overlaid, one turned a couple of degrees against the other. Both are sampled and pulled toward the centre ' +
      'by a shared pinch, so the interference bands curve instead of staying straight. The pattern lives in the difference, not in either screen.',
    params: [
      R('lines', 'Lines', 10, 90, 1, 44),
      R('angle', 'Screen angle', 0.2, 12, 0.1, 2.4),
      R('pinch', 'Pinch', 0, 0.6, 0.01, 0.2),
      R('shift', 'Screen offset', 0, 1, 0.01, 0.5),
      R('falloff', 'Pinch falloff', 0.6, 4, 0.05, 1.8),
      LINE(0.8),
      SEED(79),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(4, Math.round(p.lines));
      const pitch = AREA / n;
      const sample = 50;
      const rand = rng(p.seed);
      const angleB = p.angle * (0.82 + rand() * 0.36);
      const offsetB = p.shift + (rand() - 0.5) * 0.16;
      const make = (rotDeg, offset, op) => {
        const a = (rotDeg * Math.PI) / 180;
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        const nx = -dy;
        const ny = dx;
        for (let i = 0; i < n; i++) {
          const off = (i - n / 2 + offset) * pitch;
          const pts = [];
          for (let j = 0; j <= sample; j++) {
            const t = (j / sample - 0.5) * 1200;
            let x = CX + nx * off + dx * t;
            let y = CY + ny * off + dy * t;
            const rx = x - CX;
            const ry = y - CY;
            const d = Math.hypot(rx, ry);
            const k = 1 - p.pinch * Math.pow(1 - Math.min(1, d / 620), p.falloff);
            x = CX + rx * k;
            y = CY + ry * k;
            pts.push([x, y]);
          }
          h.poly(pts, { opacity: op });
        }
      };
      make(0, 0, 0.55);
      make(angleB, offsetB, 0.45);
    }
  },
  {
    slug: 'wave-shear',
    title: 'Wave Shear',
    category: 'distortion',
    blurb: 'Vertical lines pushed sideways by a travelling wave.',
    tags: ['shear', 'wave', 'vertical', 'lines'],
    how:
      'Vertical lines are sampled from top to bottom. Each sample is shifted sideways by a linear shear plus a sine, ' +
      'so the column leans while it ripples. The phase steps slightly between lines, which makes the shear travel across the set.',
    params: [
      R('lines', 'Lines', 8, 90, 1, 36),
      R('shear', 'Shear', -320, 320, 1, 110),
      R('amplitude', 'Amplitude', 0, 90, 0.5, 28),
      R('frequency', 'Frequency', 0.3, 6, 0.05, 1.7),
      R('phase', 'Phase step', 0, 1, 0.01, 0.18),
      LINE(1.1),
      SEED(83),
      ...COLORS()
    ],
    build(p, h) {
      const n = Math.max(4, Math.round(p.lines));
      const pitch = AREA / n;
      for (let i = 0; i < n; i++) {
        const x0 = MARGIN + (i + 0.5) * pitch;
        const pts = [];
        for (let y = MARGIN - 20; y <= MARGIN + AREA + 20; y += 9) {
          const u = (y / 1000) * p.frequency * 3;
          const x =
            x0 +
            p.shear * ((y - CY) / 500) +
            Math.sin(u + i * p.phase * TAU + p.seed * 0.1) * p.amplitude +
            Math.sin(u * 2.3 + i * 0.4) * p.amplitude * 0.2;
          pts.push([x, y]);
        }
        h.poly(pts, { opacity: 0.55 + 0.45 * Math.cos((i / n) * Math.PI * 2) * 0.5 });
      }
    }
  }
];

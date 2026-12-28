// Lumen Atelier — procedural Canvas 2D texture atelier.
// Every map on every card (albedo artwork, metal/rough ORM, micro-engraving
// normal, engraved brushed-metal backplate) is painted at runtime. Nothing is
// fetched from a CDN, so the static deploy is fully self-contained.

import * as THREE from 'three';

export const CARD_W = 1.6;
export const CARD_H = 2.25;
export const CARD_T = 0.072;

const FW = 768;
const FH = 1080;
const MW = 512;
const MH = 720;
const NW = 384;
const NH = 540;

// ---------- tiny utilities ----------

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mk(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function rgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

function shade(hex, f) {
  const [r, g, b] = hexToRgb(hex);
  const t = f < 0 ? 0 : 255;
  const p = Math.abs(f);
  const mix = (c) => Math.round((t - c) * p + c);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}

function rr(c, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

function vGrad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach(([at, col]) => g.addColorStop(at, col));
  return g;
}

function rGrad(c, x0, y0, r0, x1, y1, r1, stops) {
  const g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
  stops.forEach(([at, col]) => g.addColorStop(at, col));
  return g;
}

function star4(c, x, y, s, alpha = 1) {
  c.save();
  c.translate(x, y);
  c.fillStyle = `rgba(255,250,240,${alpha})`;
  c.beginPath();
  c.moveTo(0, -s);
  c.quadraticCurveTo(s * 0.14, -s * 0.14, s, 0);
  c.quadraticCurveTo(s * 0.14, s * 0.14, 0, s);
  c.quadraticCurveTo(-s * 0.14, s * 0.14, -s, 0);
  c.quadraticCurveTo(-s * 0.14, -s * 0.14, 0, -s);
  c.fill();
  c.restore();
}

function polyline(c, pts, stroke, lw) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.stroke();
  }
}

// ---------- artwork: five original editions ----------

const ART = {
  // LA-01 — moon over a surveyed harbour, arcs sweeping from the bottom-left
  meridian: {
    base(c, w, h, rnd) {
      c.fillStyle = vGrad(c, 0, h, [
        [0, '#172232'],
        [0.55, '#0F1826'],
        [1, '#0A101A'],
      ]);
      c.fillRect(0, 0, w, h);

      c.fillStyle = rGrad(c, w * 0.5, h * 0.41, 0, w * 0.5, h * 0.41, w * 0.62, [
        [0, 'rgba(80,116,158,0.58)'],
        [0.45, 'rgba(38,60,90,0.3)'],
        [1, 'rgba(10,16,25,0)'],
      ]);
      c.fillRect(0, 0, w, h * 0.86);

      // stars
      for (let i = 0; i < 110; i++) {
        const x = rnd() * w;
        const y = rnd() * h * 0.58 + h * 0.06;
        const r = 0.5 + rnd() * 1.4;
        c.fillStyle = `rgba(225,235,250,${0.12 + rnd() * 0.5})`;
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
      }

      // meridian arcs clipped to the art window
      c.save();
      c.beginPath();
      c.rect(w * 0.07, h * 0.1, w * 0.86, h * 0.745);
      c.clip();
      const radii = [0.62, 0.86, 1.1, 1.34, 1.58, 1.82, 2.06];
      radii.forEach((rr0, i) => {
        c.beginPath();
        c.arc(w * 0.02, h * 1.02, rr0 * w, Math.PI * 1.08, Math.PI * 1.86);
        c.strokeStyle = rgba('#D6B47B', i % 2 ? 0.2 : 0.4);
        c.lineWidth = i % 2 ? 1.2 : 2.1;
        c.stroke();
      });
      // radial survey ticks
      for (let i = 0; i < 26; i++) {
        const a = Math.PI * (1.1 + (i / 25) * 0.76);
        const r0 = 0.62 * w;
        const r1 = r0 + (i % 3 === 0 ? 20 : 9);
        c.beginPath();
        c.moveTo(w * 0.02 + Math.cos(a) * r0, h * 1.02 + Math.sin(a) * r0);
        c.lineTo(w * 0.02 + Math.cos(a) * r1, h * 1.02 + Math.sin(a) * r1);
        c.strokeStyle = rgba('#D6B47B', 0.34);
        c.lineWidth = 1.2;
        c.stroke();
      }
      c.restore();

      // water lines
      for (let k = 0; k < 15; k++) {
        const y = h * 0.628 + k * h * 0.0146 + k * k * h * 0.00016;
        c.strokeStyle = rgba('#D9E4F2', 0.34 - k * 0.017);
        c.lineWidth = 1.1;
        c.beginPath();
        c.moveTo(w * 0.095, y);
        c.lineTo(w * 0.905 - k * 6, y);
        c.stroke();
        // moon path on the water
        const cx = w * 0.5;
        const half = w * (0.1 - k * 0.0042);
        c.strokeStyle = rgba('#F1DDB6', 0.5 - k * 0.026);
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(cx - half, y);
        c.lineTo(cx + half, y);
        c.stroke();
      }

      // moon disc
      const cx = w * 0.5;
      const cy = h * 0.412;
      const R = w * 0.245;
      c.fillStyle = rGrad(c, cx, cy, R * 0.85, cx, cy, R * 1.72, [
        [0, 'rgba(214,180,123,0.34)'],
        [0.5, 'rgba(214,180,123,0.1)'],
        [1, 'rgba(214,180,123,0)'],
      ]);
      c.beginPath();
      c.arc(cx, cy, R * 1.72, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = rGrad(c, cx - R * 0.36, cy - R * 0.42, R * 0.08, cx, cy, R * 1.08, [
        [0, '#FCF4E3'],
        [0.35, '#F0DEBC'],
        [0.72, '#CFAD77'],
        [1, '#8B7048'],
      ]);
      c.beginPath();
      c.arc(cx, cy, R, 0, Math.PI * 2);
      c.fill();

      c.save();
      c.beginPath();
      c.arc(cx, cy, R, 0, Math.PI * 2);
      c.clip();
      // engraved latitude bands
      [-0.46, 0.02, 0.5].forEach((f, i) => {
        c.strokeStyle = 'rgba(74,56,30,0.26)';
        c.lineWidth = 1.4;
        const yy = cy + R * f + R * f * f * 0.34;
        c.beginPath();
        c.moveTo(cx - R, yy);
        c.quadraticCurveTo(cx, yy + R * f * 0.42, cx + R, yy);
        c.stroke();
        c.strokeStyle = 'rgba(255,250,238,0.3)';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(cx - R, yy + 2.4);
        c.quadraticCurveTo(cx, yy + 2.4 + R * f * 0.42, cx + R, yy + 2.4);
        c.stroke();
      });
      // terminator shade
      c.fillStyle = vGrad(c, cy - R, cy + R, [
        [0, 'rgba(10,16,28,0)'],
        [0.62, 'rgba(10,16,28,0.05)'],
        [1, 'rgba(10,16,28,0.5)'],
      ]);
      c.fillRect(cx - R, cy - R, R * 2, R * 2);
      c.restore();

      c.beginPath();
      c.arc(cx, cy, R - 2, Math.PI * 1.06, Math.PI * 1.55);
      c.strokeStyle = 'rgba(255,255,255,0.34)';
      c.lineWidth = 2;
      c.stroke();

      // horizon
      const hg = c.createLinearGradient(w * 0.085, 0, w * 0.915, 0);
      hg.addColorStop(0, 'rgba(214,180,123,0)');
      hg.addColorStop(0.3, 'rgba(232,203,150,0.75)');
      hg.addColorStop(0.7, 'rgba(232,203,150,0.75)');
      hg.addColorStop(1, 'rgba(214,180,123,0)');
      c.fillStyle = hg;
      c.fillRect(w * 0.085, h * 0.612, w * 0.83, 2.4);

      // corner ticks
      c.strokeStyle = 'rgba(214,180,123,0.5)';
      c.lineWidth = 1.4;
      [
        [0.12, 0.125, 1, 1],
        [0.88, 0.125, -1, 1],
      ].forEach(([ux, uy, sx, sy]) => {
        c.beginPath();
        c.moveTo(w * ux, h * uy + sy * 22);
        c.lineTo(w * ux, h * uy);
        c.lineTo(w * ux + sx * 22, h * uy);
        c.stroke();
      });
    },
    foil(c, w, h) {
      const cx = w * 0.5;
      const cy = h * 0.412;
      const R = w * 0.245;
      c.strokeStyle = '#fff';
      c.lineWidth = 7;
      c.beginPath();
      c.arc(cx, cy, R + 1, 0, Math.PI * 2);
      c.stroke();
      c.lineWidth = 3.4;
      c.beginPath();
      c.arc(cx, cy, R * 0.71, 0, Math.PI * 2);
      c.stroke();
      c.save();
      c.beginPath();
      c.rect(w * 0.07, h * 0.1, w * 0.86, h * 0.745);
      c.clip();
      [0.86, 1.34, 1.82].forEach((rr0) => {
        c.beginPath();
        c.arc(w * 0.02, h * 1.02, rr0 * w, Math.PI * 1.08, Math.PI * 1.86);
        c.lineWidth = 5;
        c.stroke();
      });
      c.restore();
      const hg = c.createLinearGradient(w * 0.085, 0, w * 0.915, 0);
      hg.addColorStop(0, 'rgba(255,255,255,0)');
      hg.addColorStop(0.25, '#fff');
      hg.addColorStop(0.75, '#fff');
      hg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = hg;
      c.fillRect(w * 0.085, h * 0.612 - 2, w * 0.83, 5);
      star4(c, w * 0.23, h * 0.2, 13);
      star4(c, w * 0.76, h * 0.165, 10);
      star4(c, w * 0.805, h * 0.3, 7);
    },
  },

  // LA-02 — stepped concrete monoliths against a circular sky opening
  halo: {
    base(c, w, h, rnd) {
      c.fillStyle = vGrad(c, 0, h, [
        [0, '#1A2431'],
        [0.55, '#111923'],
        [1, '#0C1118'],
      ]);
      c.fillRect(0, 0, w, h);
      c.fillStyle = rGrad(c, w * 0.52, h * 0.32, 0, w * 0.52, h * 0.32, w * 0.6, [
        [0, 'rgba(96,128,162,0.34)'],
        [1, 'rgba(12,18,26,0)'],
      ]);
      c.fillRect(0, 0, w, h * 0.8);

      // concrete grain
      for (let i = 0; i < 2600; i++) {
        c.fillStyle = `rgba(${rnd() > 0.5 ? 220 : 10},${rnd() > 0.5 ? 230 : 14},${rnd() > 0.5 ? 240 : 20},${0.02 + rnd() * 0.05})`;
        c.fillRect(rnd() * w, rnd() * h * 0.86, 1.6, 1.6);
      }

      // circular sky opening
      const hx = w * 0.52;
      const hy = h * 0.338;
      const HR = w * 0.148;
      c.fillStyle = rGrad(c, hx - HR * 0.2, hy - HR * 0.4, HR * 0.05, hx, hy, HR * 1.05, [
        [0, '#E6EEF6'],
        [0.42, '#9DB6CF'],
        [0.78, '#48607A'],
        [1, '#22303F'],
      ]);
      c.beginPath();
      c.arc(hx, hy, HR, 0, Math.PI * 2);
      c.fill();

      // concentric echo rings inside the opening
      c.strokeStyle = 'rgba(240,246,252,0.2)';
      c.lineWidth = 1.2;
      [0.72, 0.44].forEach((f) => {
        c.beginPath();
        c.arc(hx, hy, HR * f, 0, Math.PI * 2);
        c.stroke();
      });
      // thin satellite dot
      c.fillStyle = 'rgba(240,246,252,0.85)';
      c.beginPath();
      c.arc(hx + HR * 0.46, hy - HR * 0.38, 3.2, 0, Math.PI * 2);
      c.fill();

      // halo ring (titanium)
      c.lineWidth = 8;
      c.strokeStyle = '#D7DEE6';
      c.beginPath();
      c.arc(hx, hy, HR + 2, 0, Math.PI * 2);
      c.stroke();
      c.lineWidth = 2;
      c.strokeStyle = 'rgba(215,222,230,0.4)';
      c.beginPath();
      c.arc(hx, hy, HR + 20, 0, Math.PI * 2);
      c.stroke();

      // monoliths
      const blocks = [
        { x: 0.14, y: 0.672, w: 0.72, h: 0.168 },
        { x: 0.21, y: 0.573, w: 0.49, h: 0.1 },
        { x: 0.305, y: 0.498, w: 0.43, h: 0.076 },
        { x: 0.245, y: 0.439, w: 0.235, h: 0.06 },
        { x: 0.625, y: 0.41, w: 0.135, h: 0.09 },
      ];
      blocks.forEach((b, bi) => {
        const X = b.x * w;
        const Y = b.y * h;
        const BW = b.w * w;
        const BH = b.h * h;
        c.fillStyle = vGrad(c, Y, Y + BH, [
          [0, bi === 3 || bi === 4 ? '#66727E' : '#5A6672'],
          [0.14, '#4B5763'],
          [1, '#242C35'],
        ]);
        c.fillRect(X, Y, BW, BH);
        // top highlight
        c.fillStyle = 'rgba(206,220,233,0.75)';
        c.fillRect(X, Y, BW, 2.4);
        // left edge light
        c.fillStyle = 'rgba(190,205,220,0.2)';
        c.fillRect(X, Y, 3, BH);
        // right shadow
        c.fillStyle = 'rgba(6,10,15,0.45)';
        c.fillRect(X + BW - 10, Y, 10, BH);
        // formwork seams
        c.strokeStyle = 'rgba(8,12,17,0.25)';
        c.lineWidth = 1;
        for (let sy = Y + 22; sy < Y + BH - 6; sy += 24) {
          c.beginPath();
          c.moveTo(X + 3, sy);
          c.lineTo(X + BW - 10, sy);
          c.stroke();
        }
        for (let sx = X + 46; sx < X + BW - 12; sx += 58) {
          c.strokeStyle = 'rgba(8,12,17,0.16)';
          c.beginPath();
          c.moveTo(sx, Y + 2);
          c.lineTo(sx, Y + BH);
          c.stroke();
        }
        // ground shadow under the base block
        if (bi === 0) {
          c.fillStyle = vGrad(c, Y + BH, Y + BH + 26, [
            [0, 'rgba(4,7,11,0.65)'],
            [1, 'rgba(4,7,11,0)'],
          ]);
          c.fillRect(X - 12, Y + BH, BW + 24, 26);
        }
      });

      // diagonal light wash
      c.save();
      c.beginPath();
      c.rect(w * 0.07, h * 0.1, w * 0.86, h * 0.745);
      c.clip();
      const lg = c.createLinearGradient(w * 0.2, h * 0.1, w * 0.55, h * 0.8);
      lg.addColorStop(0, 'rgba(190,215,240,0.16)');
      lg.addColorStop(0.45, 'rgba(190,215,240,0.04)');
      lg.addColorStop(1, 'rgba(190,215,240,0)');
      c.fillStyle = lg;
      c.beginPath();
      c.moveTo(w * 0.18, h * 0.1);
      c.lineTo(w * 0.5, h * 0.1);
      c.lineTo(w * 0.86, h * 0.845);
      c.lineTo(w * 0.66, h * 0.845);
      c.closePath();
      c.fill();
      c.restore();
    },
    foil(c, w, h) {
      const hx = w * 0.52;
      const hy = h * 0.338;
      const HR = w * 0.148 + 20;
      // dotted titanium halo
      const N = 56;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(hx + Math.cos(a) * HR, hy + Math.sin(a) * HR, 3.3, 0, Math.PI * 2);
        c.fill();
      }
      c.strokeStyle = '#fff';
      c.lineWidth = 3.2;
      c.beginPath();
      c.arc(hx, hy, HR + 17, Math.PI * 1.1, Math.PI * 1.9);
      c.stroke();
      // block top edges
      const blocks = [
        [0.14, 0.672, 0.72],
        [0.21, 0.573, 0.49],
        [0.305, 0.498, 0.43],
        [0.245, 0.439, 0.235],
        [0.625, 0.41, 0.135],
      ];
      blocks.forEach(([x, y, ww]) => {
        c.fillStyle = '#fff';
        c.fillRect(x * w, y * h - 1.5, ww * w, 4.2);
      });
    },
  },

  // LA-03 — estuary water levels drawn as layered contours beneath an ivory sun
  tidal: {
    base(c, w, h, rnd) {
      c.fillStyle = vGrad(c, 0, h, [
        [0, '#0E2B31'],
        [0.5, '#0B1F24'],
        [1, '#071316'],
      ]);
      c.fillRect(0, 0, w, h);
      c.fillStyle = rGrad(c, w * 0.5, h * 0.3, 0, w * 0.5, h * 0.3, w * 0.58, [
        [0, 'rgba(58,128,128,0.5)'],
        [0.5, 'rgba(24,66,72,0.25)'],
        [1, 'rgba(8,20,24,0)'],
      ]);
      c.fillRect(0, 0, w, h * 0.8);

      // sun
      const sx = w * 0.5;
      const sy = h * 0.318;
      const SR = w * 0.108;
      c.fillStyle = rGrad(c, sx, sy, SR * 0.7, sx, sy, SR * 3.0, [
        [0, 'rgba(240,230,208,0.34)'],
        [1, 'rgba(240,230,208,0)'],
      ]);
      c.beginPath();
      c.arc(sx, sy, SR * 3, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = rGrad(c, sx - SR * 0.3, sy - SR * 0.35, SR * 0.08, sx, sy, SR * 1.05, [
        [0, '#FDF8EC'],
        [0.6, '#EFE4CC'],
        [1, '#D6C7A8'],
      ]);
      c.beginPath();
      c.arc(sx, sy, SR, 0, Math.PI * 2);
      c.fill();

      // 32 contour lines
      for (let k = 0; k < 32; k++) {
        const baseY = h * (0.404 + k * 0.0136);
        const amp = h * (0.0065 + k * 0.0021) * (0.75 + rnd() * 0.5);
        const f = 2.1 + (k % 5) * 0.23;
        const ph = k * 0.46 + rnd() * 0.4;
        const pts = [];
        for (let x = w * 0.075; x <= w * 0.925; x += 6) {
          const t = x / w;
          const y =
            baseY +
            Math.sin(t * Math.PI * 2 * f * 0.42 + ph) * amp +
            Math.sin(t * Math.PI * 2 * f * 0.93 + ph * 1.7) * amp * 0.34;
          pts.push([x, y]);
        }
        const a = 0.14 + k * 0.011;
        polyline(c, pts, rgba(k > 22 ? '#BFE3DD' : '#D9E6E2', Math.min(0.56, a)), 1.0 + k * 0.046);
      }

      // fine survey ticks at the left of the contours
      for (let k = 0; k < 8; k++) {
        const y = h * (0.404 + k * 0.054);
        c.fillStyle = 'rgba(220,235,230,0.4)';
        c.fillRect(w * 0.06, y, 10, 1.4);
      }
    },
    foil(c, w, h) {
      const rnd = mulberry32(303);
      for (let k = 0; k < 32; k++) {
        const baseY = h * (0.404 + k * 0.0136);
        const amp = h * (0.0065 + k * 0.0021) * (0.75 + rnd() * 0.5);
        const f = 2.1 + (k % 5) * 0.23;
        const ph = k * 0.46 + rnd() * 0.4;
        const isFoil = k === 4 || k === 9 || k === 14 || k === 19 || k === 24 || k === 29;
        if (!isFoil) continue;
        const pts = [];
        for (let x = w * 0.075; x <= w * 0.925; x += 6) {
          const t = x / w;
          const y =
            baseY +
            Math.sin(t * Math.PI * 2 * f * 0.42 + ph) * amp +
            Math.sin(t * Math.PI * 2 * f * 0.93 + ph * 1.7) * amp * 0.34;
          pts.push([x, y]);
        }
        polyline(c, pts, '#fff', 4.4);
      }
      // sun ring + horizon chord
      const sx = w * 0.5;
      const sy = h * 0.318;
      const SR = w * 0.108;
      c.strokeStyle = '#fff';
      c.lineWidth = 5;
      c.beginPath();
      c.arc(sx, sy, SR + 1.5, 0, Math.PI * 2);
      c.stroke();
      c.fillStyle = '#fff';
      c.fillRect(w * 0.27, h * 0.486, w * 0.46, 3.4);
    },
  },

  // LA-04 — a 24-spoke rose window built for noon
  solar: {
    base(c, w, h, rnd) {
      c.fillStyle = rGrad(c, w * 0.5, h * 0.435, 0, w * 0.5, h * 0.435, w * 0.72, [
        [0, '#4A251E'],
        [0.42, '#28161B'],
        [0.8, '#150F15'],
        [1, '#0F0B11'],
      ]);
      c.fillRect(0, 0, w, h);
      c.fillStyle = rGrad(c, w * 0.5, h * 0.435, 0, w * 0.5, h * 0.435, w * 0.38, [
        [0, 'rgba(255,178,104,0.42)'],
        [0.45, 'rgba(216,122,86,0.18)'],
        [1, 'rgba(180,90,70,0)'],
      ]);
      c.fillRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.435;
      const R = w * 0.3;
      const copper = '#D8A585';

      c.save();
      c.beginPath();
      c.rect(w * 0.07, h * 0.1, w * 0.86, h * 0.745);
      c.clip();

      // radial light wedges (8)
      for (let i = 0; i < 8; i++) {
        const a0 = (i / 8) * Math.PI * 2 + 0.12;
        const a1 = a0 + 0.2;
        c.beginPath();
        c.moveTo(cx, cy);
        c.arc(cx, cy, R * 1.35, a0, a1);
        c.closePath();
        c.fillStyle = 'rgba(255,190,120,0.05)';
        c.fill();
      }

      // spokes
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
        const r0 = w * 0.075;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        c.strokeStyle = rgba(copper, i % 2 ? 0.34 : 0.62);
        c.lineWidth = i % 2 ? 1.3 : 2.2;
        c.stroke();
      }
      // rings
      [0.075, 0.14, 0.215, 0.3].forEach((rr0, i) => {
        c.beginPath();
        c.arc(cx, cy, rr0 * w, 0, Math.PI * 2);
        c.strokeStyle = rgba(copper, i === 3 ? 0.85 : 0.6);
        c.lineWidth = i === 3 ? 3.2 : 2.2;
        c.stroke();
      });
      [0.108, 0.178, 0.258].forEach((rr0) => {
        c.beginPath();
        c.arc(cx, cy, rr0 * w, 0, Math.PI * 2);
        c.strokeStyle = 'rgba(216,165,133,0.3)';
        c.lineWidth = 1;
        c.stroke();
      });
      // outer echo
      c.beginPath();
      c.arc(cx, cy, R + 12, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(216,165,133,0.38)';
      c.lineWidth = 1.4;
      c.stroke();

      // nodes at intersections
      const ringR = [0.14, 0.215, 0.3];
      ringR.forEach((rr0, ri) => {
        for (let i = 0; i < 24; i++) {
          if (ri === 2 && i % 2) continue;
          const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
          const x = cx + Math.cos(a) * rr0 * w;
          const y = cy + Math.sin(a) * rr0 * w;
          c.fillStyle = ri === 2 ? '#FFC98F' : '#C8927A';
          c.beginPath();
          c.arc(x, y, ri === 2 ? 5.4 : 4.1, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = 'rgba(255,236,210,0.7)';
          c.beginPath();
          c.arc(x - 1.4, y - 1.4, 1.5, 0, Math.PI * 2);
          c.fill();
        }
      });

      // hub
      c.fillStyle = rGrad(c, cx - 10, cy - 10, 2, cx, cy, w * 0.046, [
        [0, '#FFE0B4'],
        [0.5, '#F0A56C'],
        [1, '#A3654E'],
      ]);
      c.beginPath();
      c.arc(cx, cy, w * 0.042, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(30,14,12,0.55)';
      c.lineWidth = 2;
      c.beginPath();
      c.arc(cx, cy, w * 0.042, 0, Math.PI * 2);
      c.stroke();

      // diagonal rays
      c.strokeStyle = 'rgba(255,212,160,0.16)';
      c.lineWidth = 1.2;
      [[-1, -1], [1, -1]].forEach(([sx, sy]) => {
        c.beginPath();
        c.moveTo(cx + sx * w * 0.06, cy + sy * w * 0.06);
        c.lineTo(cx + sx * w * 0.42, cy + sy * w * 0.42);
        c.stroke();
      });
      c.restore();

      // dust motes of warm light
      for (let i = 0; i < 60; i++) {
        c.fillStyle = `rgba(255,206,150,${0.1 + rnd() * 0.35})`;
        c.beginPath();
        c.arc(w * (0.1 + rnd() * 0.8), h * (0.12 + rnd() * 0.7), 0.7 + rnd() * 1.5, 0, Math.PI * 2);
        c.fill();
      }
    },
    foil(c, w, h) {
      const cx = w * 0.5;
      const cy = h * 0.435;
      const R = w * 0.3;
      c.save();
      c.beginPath();
      c.rect(w * 0.07, h * 0.1, w * 0.86, h * 0.745);
      c.clip();
      // 12 alternating spokes
      for (let i = 0; i < 24; i += 2) {
        const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
        c.beginPath();
        c.moveTo(cx + Math.cos(a) * w * 0.075, cy + Math.sin(a) * w * 0.075);
        c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        c.strokeStyle = '#fff';
        c.lineWidth = 4.2;
        c.stroke();
      }
      [0.14, 0.3].forEach((rr0) => {
        c.beginPath();
        c.arc(cx, cy, rr0 * w, 0, Math.PI * 2);
        c.strokeStyle = '#fff';
        c.lineWidth = 4.6;
        c.stroke();
      });
      c.restore();
      // nodes
      [0.14, 0.3].forEach((rr0, ri) => {
        for (let i = 0; i < 24; i += 2) {
          const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
          c.fillStyle = '#fff';
          c.beginPath();
          c.arc(cx + Math.cos(a) * rr0 * w, cy + Math.sin(a) * rr0 * w, ri ? 6.4 : 5.2, 0, Math.PI * 2);
          c.fill();
        }
      });
      c.strokeStyle = '#fff';
      c.lineWidth = 4;
      c.beginPath();
      c.arc(cx, cy, w * 0.042, 0, Math.PI * 2);
      c.stroke();
    },
  },

  // LA-05 — vertical aurora ribbons over indigo, indexed by measuring ticks
  aurora: {
    ribbons: [
      { x: 0.26, amp: 0.045, freq: 2.7, ph: 0.4, w: 0.048, top: '#2FD6A0', mid: '#37C9C8', bot: '#1B6E8A', a: 0.82, y0: 0.13, y1: 0.815 },
      { x: 0.41, amp: 0.06, freq: 2.2, ph: 2.1, w: 0.066, top: '#3FC7E8', mid: '#4B8DF2', bot: '#243C8A', a: 0.86, y0: 0.12, y1: 0.83 },
      { x: 0.585, amp: 0.05, freq: 2.9, ph: 4.0, w: 0.04, top: '#7F6CF0', mid: '#A25CF0', bot: '#3A2A7A', a: 0.72, y0: 0.15, y1: 0.8 },
      { x: 0.73, amp: 0.04, freq: 2.4, ph: 5.4, w: 0.056, top: '#E06CB0', mid: '#8B6CF5', bot: '#2A2B7A', a: 0.8, y0: 0.12, y1: 0.84 },
    ],
    ribbonPath(c, r, w, h, gap) {
      const L = [];
      const Rr = [];
      for (let v = r.y0; v <= r.y1 + 0.001; v += 0.02) {
        const cx = r.x * w + Math.sin(v * r.freq * 2.1 + r.ph) * r.amp * w + Math.sin(v * 6.4 + r.ph * 2) * r.amp * w * 0.32;
        const half = (r.w * w * (gap || 0.5)) * (0.62 + 0.38 * Math.sin(v * 3.4 + r.ph * 1.3));
        L.push([cx - half, v * h]);
        Rr.push([cx + half, v * h]);
      }
      c.beginPath();
      L.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      Rr.reverse().forEach(([x, y]) => c.lineTo(x, y));
      c.closePath();
      return L;
    },
    base(c, w, h, rnd) {
      c.fillStyle = vGrad(c, 0, h, [
        [0, '#0A1024'],
        [0.5, '#0C1630'],
        [1, '#070C1A'],
      ]);
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 80; i++) {
        c.fillStyle = `rgba(210,225,255,${0.1 + rnd() * 0.45})`;
        c.beginPath();
        c.arc(rnd() * w, rnd() * h * 0.8, 0.5 + rnd() * 1.3, 0, Math.PI * 2);
        c.fill();
      }
      c.save();
      c.beginPath();
      c.rect(w * 0.07, h * 0.1, w * 0.86, h * 0.72);
      c.clip();
      // wide soft glow behind ribbons
      this.ribbons.forEach((r, i) => {
        c.save();
        c.globalAlpha = 0.16;
        c.fillStyle = r.mid;
        c.filter = 'blur(26px)';
        this.ribbonPath(c, { ...r, w: r.w * 1.5 }, w, h, 0.8);
        c.fill();
        c.restore();
      });
      // ribbons back to front
      this.ribbons.forEach((r) => {
        const g = vGrad(c, r.y0 * h, r.y1 * h, [
          [0, rgba(r.top, 0)],
          [0.14, rgba(r.top, r.a * 0.85)],
          [0.48, rgba(r.mid, r.a)],
          [0.82, rgba(r.bot, r.a * 0.6)],
          [1, rgba(r.bot, 0)],
        ]);
        c.save();
        c.shadowColor = rgba(r.mid, 0.85);
        c.shadowBlur = 22;
        c.fillStyle = g;
        this.ribbonPath(c, r, w, h, 0.5);
        c.fill();
        c.restore();
        // bright core filament
        const core = [];
        for (let v = r.y0; v <= r.y1 + 0.001; v += 0.02) {
          const cx = r.x * w + Math.sin(v * r.freq * 2.1 + r.ph) * r.amp * w + Math.sin(v * 6.4 + r.ph * 2) * r.amp * w * 0.32;
          core.push([cx, v * h]);
        }
        const cg = vGrad(c, r.y0 * h, r.y1 * h, [
          [0, 'rgba(255,255,255,0)'],
          [0.2, 'rgba(240,250,255,0.55)'],
          [0.6, 'rgba(240,250,255,0.35)'],
          [1, 'rgba(240,250,255,0)'],
        ]);
        polyline(c, core, cg, 1.8);
        // fine horizontal scan striations
        c.strokeStyle = 'rgba(8,12,26,0.22)';
        c.lineWidth = 0.8;
        for (let sy = r.y0 * h; sy < r.y1 * h; sy += 7) {
          c.beginPath();
          c.moveTo(r.x * w - r.amp * w - r.w * w, sy);
          c.lineTo(r.x * w + r.amp * w + r.w * w, sy);
          c.stroke();
        }
      });
      c.restore();

      // measuring ticks
      for (let i = 0; i < 48; i++) {
        const x = w * 0.1 + i * w * 0.0167;
        const hl = i % 4 === 0 ? 20 : 11;
        c.fillStyle = rgba('#D6E0F5', i % 4 === 0 ? 0.62 : 0.34);
        c.fillRect(x, h * 0.848, 1.4, hl);
      }
    },
    foil(c, w, h) {
      c.save();
      c.beginPath();
      c.rect(w * 0.07, h * 0.1, w * 0.86, h * 0.72);
      c.clip();
      [0, 1, 2, 3].forEach((idx) => {
        const r = this.ribbons[idx];
        const core = [];
        for (let v = r.y0 + 0.02; v <= r.y1 - 0.02; v += 0.02) {
          const cx = r.x * w + Math.sin(v * r.freq * 2.1 + r.ph) * r.amp * w + Math.sin(v * 6.4 + r.ph * 2) * r.amp * w * 0.32;
          core.push([cx, v * h]);
        }
        polyline(c, core, '#fff', idx % 2 === 0 ? 4.6 : 2.8);
        // flanking rails on the wider ribbons
        if (idx === 1 || idx === 3) {
          [-1, 1].forEach((s) => {
            const rail = core.map(([x, y]) => [x + s * r.w * w * 0.42, y]);
            polyline(c, rail, '#fff', 1.8);
          });
        }
      });
      c.restore();
      for (let i = 0; i < 48; i += 4) {
        const x = w * 0.1 + i * w * 0.0167;
        c.fillStyle = '#fff';
        c.fillRect(x, h * 0.848, 2.4, 20);
      }
      star4(c, w * 0.2, h * 0.2, 11);
      star4(c, w * 0.83, h * 0.23, 9);
      star4(c, w * 0.68, h * 0.71, 8);
    },
  },
};

// ---------- shared front frame (micro-type, edition furniture) ----------

function drawFrontFrame(c, w, h, ed) {
  const m = w * 0.045;
  c.save();
  c.strokeStyle = 'rgba(255,255,255,0.2)';
  c.lineWidth = 1.5;
  c.strokeRect(m, m, w - m * 2, h - m * 2);
  c.strokeStyle = 'rgba(255,255,255,0.07)';
  c.lineWidth = 1;
  c.strokeRect(m + 8, m + 8, w - m * 2 - 16, h - m * 2 - 16);

  // top micro-type
  c.textBaseline = 'alphabetic';
  c.font = '500 12px "IBM Plex Mono", ui-monospace, monospace';
  if ('letterSpacing' in c) c.letterSpacing = '2.6px';
  c.fillStyle = 'rgba(236,240,246,0.62)';
  c.textAlign = 'left';
  c.fillText('LUMEN ATELIER', m + 18, m + 34);
  c.textAlign = 'right';
  c.fillText(ed.serial, w - m - 18, m + 34);

  // title block
  const ty = h * 0.897;
  const lg = c.createLinearGradient(w * 0.28, 0, w * 0.72, 0);
  lg.addColorStop(0, 'rgba(240,240,240,0)');
  lg.addColorStop(0.5, 'rgba(240,240,240,0.4)');
  lg.addColorStop(1, 'rgba(240,240,240,0)');
  c.fillStyle = lg;
  c.fillRect(w * 0.28, h * 0.858, w * 0.44, 1.4);

  if ('letterSpacing' in c) c.letterSpacing = '0px';
  c.textAlign = 'center';
  c.font = '600 46px "Bodoni Moda", Didot, "Times New Roman", serif';
  c.fillStyle = 'rgba(0,0,0,0.35)';
  c.fillText(ed.name, w / 2, ty + 2.5);
  c.fillStyle = '#F5F2EB';
  c.fillText(ed.name, w / 2, ty);

  c.font = '500 14.5px Manrope, system-ui, sans-serif';
  if ('letterSpacing' in c) c.letterSpacing = '1.4px';
  c.fillStyle = 'rgba(222,228,238,0.62)';
  c.fillText(ed.tagline, w / 2, h * 0.9235);

  if ('letterSpacing' in c) c.letterSpacing = '1.8px';
  c.font = '500 12px "IBM Plex Mono", ui-monospace, monospace';
  c.textAlign = 'left';
  c.fillStyle = 'rgba(226,232,240,0.68)';
  c.fillText(ed.serial, m + 18, h - m - 24);
  c.textAlign = 'right';
  c.fillStyle = 'rgba(226,232,240,0.5)';
  c.fillText(ed.edition, w - m - 18, h - m - 24);
  if ('letterSpacing' in c) c.letterSpacing = '0px';
  c.restore();
}

// ---------- engraved brushed-metal backplate ----------

function wrapLines(c, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const wd of words) {
    const test = line ? line + ' ' + wd : wd;
    if (c.measureText(test).width > maxW && line) {
      lines.push(line);
      line = wd;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawBack(c, w, h, ed, rnd) {
  // brushed metal base tinted by the edition trim
  const light = shade(ed.trim, -0.08);
  const mid = shade(ed.trim, -0.26);
  const dark = shade(ed.trim, -0.46);
  c.fillStyle = vGrad(c, 0, h, [
    [0, mid],
    [0.42, light],
    [0.62, mid],
    [1, dark],
  ]);
  c.fillRect(0, 0, w, h);

  // horizontal brushing
  for (let i = 0; i < 860; i++) {
    const y = rnd() * h;
    const lightStreak = rnd() > 0.5;
    c.strokeStyle = lightStreak ? `rgba(255,255,255,${0.01 + rnd() * 0.026})` : `rgba(20,18,14,${0.01 + rnd() * 0.026})`;
    c.lineWidth = 0.4 + rnd() * 0.55;
    const x0 = rnd() * w * 0.4;
    c.beginPath();
    c.moveTo(x0, y);
    c.lineTo(w, y + (rnd() - 0.5) * 2);
    c.stroke();
  }
  // edge darkening
  c.fillStyle = rGrad(c, w * 0.5, h * 0.5, w * 0.2, w * 0.5, h * 0.5, w * 0.85, [
    [0, 'rgba(10,8,6,0)'],
    [0.7, 'rgba(10,8,6,0.12)'],
    [1, 'rgba(10,8,6,0.42)'],
  ]);
  c.fillRect(0, 0, w, h);

  const ENG = 'rgba(15,13,10,0.94)';
  const ENG2 = 'rgba(16,14,11,0.86)';
  const m = w * 0.045;
  const eng = (text, x, y, alpha = 1) => {
    c.save();
    c.fillStyle = `rgba(255,255,255,${0.42 * alpha})`;
    c.fillText(text, x + 1.5, y + 2);
    c.fillStyle = alpha === 1 ? ENG : ENG2;
    c.fillText(text, x, y);
    c.restore();
  };

  // border
  c.strokeStyle = 'rgba(22,19,15,0.6)';
  c.lineWidth = 2.2;
  c.strokeRect(m, m, w - m * 2, h - m * 2);
  c.strokeStyle = 'rgba(255,255,255,0.34)';
  c.lineWidth = 1;
  c.strokeRect(m + 5, m + 5, w - m * 2 - 10, h - m * 2 - 10);

  // emblem
  const ex = w * 0.5;
  const ey = h * 0.138;
  const er = w * 0.05;
  c.strokeStyle = 'rgba(22,19,15,0.72)';
  c.lineWidth = 2.6;
  c.beginPath();
  c.arc(ex, ey, er, 0, Math.PI * 2);
  c.stroke();
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(ex, ey - er * 0.56);
  c.lineTo(ex + er * 0.56, ey);
  c.lineTo(ex, ey + er * 0.56);
  c.lineTo(ex - er * 0.56, ey);
  c.closePath();
  c.stroke();
  c.fillStyle = 'rgba(22,19,15,0.8)';
  c.beginPath();
  c.arc(ex, ey, 3.4, 0, Math.PI * 2);
  c.fill();

  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  c.font = '500 15px "IBM Plex Mono", ui-monospace, monospace';
  if ('letterSpacing' in c) c.letterSpacing = '6px';
  eng('LUMEN ATELIER', ex, h * 0.222);

  // big serial
  if ('letterSpacing' in c) c.letterSpacing = '2px';
  c.font = '700 182px "Bodoni Moda", Didot, "Times New Roman", serif';
  eng(ed.serial, ex, h * 0.423);

  // rule + name
  if ('letterSpacing' in c) c.letterSpacing = '0px';
  c.fillStyle = 'rgba(22,19,15,0.5)';
  c.fillRect(w * 0.3, h * 0.452, w * 0.4, 1.6);
  c.font = '600 25px Manrope, system-ui, sans-serif';
  if ('letterSpacing' in c) c.letterSpacing = '4px';
  eng(ed.name, ex, h * 0.49, 0.95);
  c.font = 'italic 400 23px "Bodoni Moda", Georgia, serif';
  if ('letterSpacing' in c) c.letterSpacing = '0.4px';
  eng(ed.tagline, ex, h * 0.528, 0.85);
  if ('letterSpacing' in c) c.letterSpacing = '0px';

  // story paragraph
  c.textAlign = 'left';
  c.font = '500 21px Manrope, system-ui, sans-serif';
  const lines = wrapLines(c, ed.story, w * 0.72);
  lines.forEach((ln, i) => {
    eng(ln, w * 0.14, h * 0.598 + i * 31, 0.9);
  });

  // specs
  const specTop = h * 0.765;
  c.font = '500 14.5px "IBM Plex Mono", ui-monospace, monospace';
  if ('letterSpacing' in c) c.letterSpacing = '1.6px';
  ed.specs.forEach((sp, i) => {
    const y = specTop + i * 28;
    c.fillStyle = 'rgba(22,19,15,0.7)';
    c.fillRect(w * 0.14, y - 11, 7, 7);
    eng(sp.toUpperCase(), w * 0.14 + 20, y, 0.92);
  });

  // bottom row
  if ('letterSpacing' in c) c.letterSpacing = '2px';
  c.font = '500 12px "IBM Plex Mono", ui-monospace, monospace';
  eng(`EDITION OF ${ed.editionOf} · MMXXVI`, w * 0.105, h - m - 26, 0.85);
  c.textAlign = 'right';
  eng(ed.edition.toUpperCase(), w - m - 20, h - m - 26, 0.9);
  if ('letterSpacing' in c) c.letterSpacing = '0px';
}

// ---------- height -> normal (Sobel) ----------

function heightToNormal(srcCanvas, strength = 2.4) {
  const w = srcCanvas.width;
  const h = srcCanvas.height;
  const src = srcCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const out = mk(w, h);
  const octx = out.getContext('2d');
  const img = octx.createImageData(w, h);
  const d = img.data;
  const L = (x, y) => {
    x = x < 0 ? 0 : x >= w ? w - 1 : x;
    y = y < 0 ? 0 : y >= h ? h - 1 : y;
    return src[(y * w + x) * 4] / 255;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (L(x + 1, y) - L(x - 1, y)) * strength;
      const dy = (L(x, y + 1) - L(x, y - 1)) * strength;
      let nx = -dx;
      let ny = dy;
      const nz = 1;
      const inv = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      const i = (y * w + x) * 4;
      d[i] = (nx * inv * 0.5 + 0.5) * 255;
      d[i + 1] = (ny * inv * 0.5 + 0.5) * 255;
      d[i + 2] = (nz * inv * 0.5 + 0.5) * 255;
      d[i + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  return out;
}

function canvasTex(canvas, srgb, aniso) {
  const t = new THREE.CanvasTexture(canvas);
  t.anisotropy = aniso;
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.needsUpdate = true;
  return t;
}

// ---------- per-edition texture set ----------

export function createCardTextures(ed) {
  const rnd = mulberry32(Math.floor(ed.seed * 100000) + 7);
  const art = ART[ed.id];

  // 1) front albedo
  const frontC = mk(FW, FH);
  const fc = frontC.getContext('2d');
  art.base(fc, FW, FH, mulberry32(Math.floor(ed.seed * 90000) + 11));
  drawFrontFrame(fc, FW, FH, ed);

  // 2) foil mask (white on black)
  const maskC = mk(MW, MH);
  const mc = maskC.getContext('2d');
  mc.fillStyle = '#000';
  mc.fillRect(0, 0, MW, MH);
  mc.save();
  mc.scale(MW / FW, MH / FH);
  art.foil(mc, FW, FH);
  mc.restore();

  // 3) backplate albedo
  const backC = mk(FW, FH);
  drawBack(backC.getContext('2d'), FW, FH, ed, mulberry32(Math.floor(ed.seed * 70000) + 23));

  // 4) ORM (G = roughness, B = metalness, R = 1)
  const ormC = mk(MW, MH);
  const oc = ormC.getContext('2d');
  const mData = mc.getImageData(0, 0, MW, MH).data;
  const oImg = oc.createImageData(MW, MH);
  const od = oImg.data;
  const ornd = mulberry32(Math.floor(ed.seed * 50000) + 31);
  for (let i = 0; i < od.length; i += 4) {
    const m = mData[i] / 255;
    const grain = (ornd() - 0.5) * 0.05;
    // R = foil mask (scales iridescence so thin-film only blooms on foil),
    // G = roughness (matte ink 0.62, cold foil 0.17), B = metalness (foil 1).
    const rough = Math.max(0.05, Math.min(1, 0.62 * (1 - m) + 0.17 * m + grain));
    od[i] = Math.round(m * 255);
    od[i + 1] = Math.round(rough * 255);
    od[i + 2] = Math.round(m * 255);
    od[i + 3] = 255;
  }
  oc.putImageData(oImg, 0, 0);

  // 5) height -> normal for the front (micro-engraving + brushed grain + raised foil)
  const hC = mk(NW, NH);
  const hc = hC.getContext('2d');
  hc.fillStyle = '#808080';
  hc.fillRect(0, 0, NW, NH);
  // raised foil shapes
  hc.globalAlpha = 0.42;
  hc.drawImage(maskC, 0, 0, NW, NH);
  hc.globalAlpha = 1;
  const hrnd = mulberry32(Math.floor(ed.seed * 30000) + 41);
  for (let i = 0; i < 900; i++) {
    const y = hrnd() * NH;
    hc.strokeStyle = hrnd() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
    hc.lineWidth = 0.8;
    hc.beginPath();
    hc.moveTo(0, y);
    hc.lineTo(NW, y + (hrnd() - 0.5) * 2);
    hc.stroke();
  }
  for (let i = 0; i < 2600; i++) {
    hc.fillStyle = hrnd() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
    hc.fillRect(hrnd() * NW, hrnd() * NH, 1.5, 1.5);
  }
  // micro-engraved frame line
  hc.strokeStyle = 'rgba(0,0,0,0.4)';
  hc.lineWidth = 1.4;
  hc.strokeRect(NW * 0.045, NH * 0.045, NW * 0.91, NH * 0.91);
  //
  const normalC = heightToNormal(hC, 2.6);

  return {
    frontMap: canvasTex(frontC, true, 8),
    backMap: canvasTex(backC, true, 8),
    orm: canvasTex(ormC, false, 8),
    normalMap: canvasTex(normalC, false, 8),
    raw: { frontC, backC },
  };
}

// ---------- shared textures: floor, contact shadow, brushed metal, flare ----------

export function createSharedTextures() {
  const rnd = mulberry32(90210);
  const tex = (canvas, srgb, aniso = 4) => canvasTex(canvas, srgb, aniso);

  // -- floor albedo: cloudy slate with fine veins
  const fa = mk(1024, 1024);
  const fctx = fa.getContext('2d');
  fctx.fillStyle = '#B4BBC6';
  fctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 46; i++) {
    const x = rnd() * 1024;
    const y = rnd() * 1024;
    const r = 80 + rnd() * 240;
    const g = fctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = rnd() > 0.5;
    g.addColorStop(0, dark ? 'rgba(40,48,62,0.10)' : 'rgba(255,255,255,0.09)');
    g.addColorStop(1, 'rgba(128,128,128,0)');
    fctx.fillStyle = g;
    fctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 22; i++) {
    fctx.strokeStyle = `rgba(30,36,50,${0.05 + rnd() * 0.08})`;
    fctx.lineWidth = 0.8 + rnd() * 1.8;
    fctx.beginPath();
    let x = rnd() * 1024;
    let y = rnd() * 1024;
    fctx.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      x += (rnd() - 0.5) * 320;
      y += (rnd() - 0.5) * 180;
      fctx.quadraticCurveTo(x + (rnd() - 0.5) * 120, y + (rnd() - 0.5) * 120, x, y);
    }
    fctx.stroke();
  }
  for (let i = 0; i < 5200; i++) {
    fctx.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${0.03 + rnd() * 0.07})` : `rgba(20,26,36,${0.03 + rnd() * 0.07})`;
    fctx.fillRect(rnd() * 1024, rnd() * 1024, 1.6, 1.6);
  }

  // -- floor roughness: polished slate with smudges & micro scratches
  const fr = mk(512, 512);
  const frc = fr.getContext('2d');
  frc.fillStyle = '#7C7C7C';
  frc.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 34; i++) {
    const x = rnd() * 512;
    const y = rnd() * 512;
    const r = 40 + rnd() * 120;
    const g = frc.createRadialGradient(x, y, 0, x, y, r);
    const polish = rnd() > 0.5;
    g.addColorStop(0, polish ? 'rgba(60,60,60,0.35)' : 'rgba(200,200,200,0.32)');
    g.addColorStop(1, 'rgba(128,128,128,0)');
    frc.fillStyle = g;
    frc.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 480; i++) {
    frc.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
    frc.lineWidth = 0.7;
    const x = rnd() * 512;
    const y = rnd() * 512;
    const a = rnd() * Math.PI;
    const l = 20 + rnd() * 90;
    frc.beginPath();
    frc.moveTo(x, y);
    frc.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    frc.stroke();
  }

  // -- floor normal from height
  const fh = mk(256, 256);
  const fhc = fh.getContext('2d');
  fhc.fillStyle = '#808080';
  fhc.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) {
    fhc.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
    fhc.beginPath();
    fhc.ellipse(rnd() * 256, rnd() * 256, 6 + rnd() * 26, 3 + rnd() * 10, rnd() * 3, 0, Math.PI * 2);
    fhc.fill();
  }
  const fnC = heightToNormal(fh, 1.4);

  // -- radial alpha fade mask for the floor
  const fm = mk(512, 512);
  const fmc = fm.getContext('2d');
  const eg = fmc.createRadialGradient(256, 256, 0, 256, 256, 256);
  eg.addColorStop(0, 'rgba(255,255,255,1)');
  eg.addColorStop(0.58, 'rgba(255,255,255,1)');
  eg.addColorStop(0.8, 'rgba(255,255,255,0.55)');
  eg.addColorStop(1, 'rgba(255,255,255,0)');
  fmc.fillStyle = eg;
  fmc.fillRect(0, 0, 512, 512);

  // -- contact shadow blob
  const cs = mk(256, 256);
  const csc = cs.getContext('2d');
  csc.save();
  csc.translate(128, 128);
  csc.scale(1, 0.82);
  const cg = csc.createRadialGradient(0, 0, 0, 0, 0, 126);
  cg.addColorStop(0, 'rgba(0,0,0,0.92)');
  cg.addColorStop(0.34, 'rgba(0,0,0,0.6)');
  cg.addColorStop(0.68, 'rgba(0,0,0,0.2)');
  cg.addColorStop(1, 'rgba(0,0,0,0)');
  csc.fillStyle = cg;
  csc.beginPath();
  csc.arc(0, 0, 126, 0, Math.PI * 2);
  csc.fill();
  csc.restore();

  // -- brushed metal micro-normal for backplates
  const bh = mk(256, 256);
  const bhc = bh.getContext('2d');
  bhc.fillStyle = '#808080';
  bhc.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 620; i++) {
    const y = rnd() * 256;
    bhc.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)';
    bhc.lineWidth = 0.8;
    bhc.beginPath();
    bhc.moveTo(0, y);
    bhc.lineTo(256, y + (rnd() - 0.5) * 1.2);
    bhc.stroke();
  }
  const bnC = heightToNormal(bh, 2.0);

  return {
    floorMap: tex(fa, true),
    floorRough: tex(fr, false),
    floorNormal: tex(fnC, false),
    floorAlpha: tex(fm, false),
    contactShadow: tex(cs, false),
    brushedNormal: tex(bnC, false),
  };
}

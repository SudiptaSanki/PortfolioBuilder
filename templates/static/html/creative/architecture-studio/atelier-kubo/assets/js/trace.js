/* Atelier Kubo — the glyph field.
   Caches solid and outlined glyphs offscreen, then draws them through a
   horizontal-slice sine/cosine warp. Same code drives the opening trail and
   the glyph lab. No libraries. */

const CHALK = '#E9ECEF';
const SLATE = '#161B22';
const COBALT = '#1E40AF';

function mixHex(a, b, t) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const out = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return '#' + out.map((v) => v.toString(16).padStart(2, '0')).join('');
}

export class GlyphField {
  constructor(canvas, opts = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.cache = new Map();
    this.dpr = 1;
    this.w = 1;
    this.h = 1;
    this.maxDpr = opts.maxDpr || 1.75;
    this.resize();
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, Math.round(rect.width));
    this.h = Math.max(1, Math.round(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.cache.clear();
  }

  glyph(char, solid, size, weight = '500', color) {
    const ink = color || (solid ? SLATE : COBALT);
    const key = `${char}|${solid ? 1 : 0}|${Math.round(size)}|${weight}|${ink}`;
    const hit = this.cache.get(key);
    if (hit) return hit;

    const ctx = this.ctx;
    ctx.save();
    ctx.font = `${weight} ${Math.round(size)}px Switzer, "Helvetica Neue", Arial, sans-serif`;
    const textW = ctx.measureText(char).width;
    ctx.restore();

    const pad = Math.ceil(size * 0.24);
    const w = Math.max(2, Math.ceil(textW + pad * 2));
    const h = Math.ceil(size * 1.34 + pad * 2);
    const off = document.createElement('canvas');
    off.width = Math.ceil(w * this.dpr);
    off.height = Math.ceil(h * this.dpr);
    const g = off.getContext('2d');
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.font = `${weight} ${Math.round(size)}px Switzer, "Helvetica Neue", Arial, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (solid) {
      g.fillStyle = ink;
      g.fillText(char, w / 2, h / 2);
    } else {
      g.strokeStyle = ink;
      g.lineWidth = Math.max(1, size * 0.0065);
      g.strokeText(char, w / 2, h / 2);
    }
    const entry = { canvas: off, w, h };
    this.cache.set(key, entry);
    return entry;
  }

  /* Translucent glyphs are pre-blended against the paper in six steps so the
     overlapping warp slices never double-composite into seams. */
  colorFor(solid, alpha) {
    const a = Math.min(1, Math.max(0, alpha));
    const q = Math.round(a * 5) / 5;
    return mixHex(solid ? SLATE : COBALT, CHALK, 1 - q);
  }

  /* Draw one glyph, warped in horizontal slices. */
  stamp(char, solid, size, weight, x, y, scale, alpha, warp, phase, freq = 2.2, slices = 0) {
    if (alpha <= 0.02) return;
    const gl = this.glyph(char, solid, size, weight, this.colorFor(solid, alpha));
    const ctx = this.ctx;
    const dw = gl.w * scale;
    const dh = gl.h * scale;
    const left = x - dw / 2;
    const top = y - dh / 2;

    if (warp < 0.8) {
      ctx.drawImage(gl.canvas, left, top, dw, dh);
      return;
    }

    const bands = slices || (solid ? 34 : 16);
    const step = Math.max(3, Math.round(gl.h / bands));
    for (let sy = 0; sy < gl.h; sy += step) {
      const sh = Math.min(step, gl.h - sy);
      const t = (sy + sh / 2) / gl.h;
      const bend =
        (Math.sin(t * Math.PI * 2 * freq + phase) * 0.72 +
          Math.cos(t * Math.PI * 2 * freq * 0.65 - phase * 0.7) * 0.28) * warp;
      ctx.drawImage(
        gl.canvas,
        0,
        sy * this.dpr,
        gl.canvas.width,
        sh * this.dpr,
        left + bend,
        top + sy * scale,
        dw,
        sh * scale + 1.4
      );
    }
  }

  clear(color = CHALK) {
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, this.w, this.h);
    ctx.restore();
  }
}

/* Cubic bezier point at t, with the perpendicular pull alternating so the
   trail never reads as a straight line. */
export function trailSegment(a, b, bend = 0.16) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const amp = len * bend;
  const p1 = { x: a.x + dx * 0.28 + nx * amp, y: a.y + dy * 0.28 + ny * amp };
  const p2 = { x: a.x + dx * 0.72 - nx * amp, y: a.y + dy * 0.72 - ny * amp };
  return {
    a,
    b,
    point(t) {
      const mt = 1 - t;
      const x =
        mt * mt * mt * a.x + 3 * mt * mt * t * p1.x + 3 * mt * t * t * p2.x + t * t * t * b.x;
      const y =
        mt * mt * mt * a.y + 3 * mt * mt * t * p1.y + 3 * mt * t * t * p2.y + t * t * t * b.y;
      return { x, y };
    }
  };
}

export { CHALK, SLATE, COBALT };

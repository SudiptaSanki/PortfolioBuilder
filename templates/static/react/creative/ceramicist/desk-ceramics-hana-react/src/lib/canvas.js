// Canvas 2D helpers shared by every procedural texture in the herbarium desk scene.
import * as THREE from 'three';

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

// Deterministic RNG so every build of the desk draws identical stickers, grain and barcodes.
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.arcTo(x + w, y, x + w, y + rr, rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.arcTo(x + w, y + h, x + w - rr, y + h, rr);
  ctx.lineTo(x + rr, y + h);
  ctx.arcTo(x, y + h, x, y + h - rr, rr);
  ctx.lineTo(x, y + rr);
  ctx.arcTo(x, y, x + rr, y, rr);
  ctx.closePath();
}

// Punch rounded corners out of a filled canvas (alpha = 0 outside the radius).
export function clipRoundCorners(ctx, w, h, r) {
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  roundRect(ctx, 0, 0, w, h, r);
  ctx.fillStyle = '#000';
  ctx.fill();
  ctx.restore();
}

// Fine monochrome grain over the whole canvas — the cheapest way to make flat fills feel like paper, leather or metal.
export function addGrain(ctx, w, h, amount = 9, seed = 7) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  let s = (seed * 2654435761) >>> 0;
  for (let i = 0; i < d.length; i += 4) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const n = (((s >>> 24) / 255) - 0.5) * 2 * amount;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

// Short low-alpha strokes that read as paper fibres when zoomed in.
export function addFibres(ctx, w, h, { count = 420, seed = 3, light = '#ffffff', dark = '#000000', alpha = 0.05, len = 26 } = {}) {
  const r = rng(seed);
  ctx.save();
  ctx.lineWidth = 1;
  for (let i = 0; i < count; i += 1) {
    const x = r() * w;
    const y = r() * h;
    const a = r() * Math.PI;
    const l = 6 + r() * len;
    ctx.strokeStyle = r() > 0.5 ? light : dark;
    ctx.globalAlpha = alpha * (0.4 + r() * 0.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + (r() - 0.5) * 8, y + Math.sin(a) * l * 0.5 + (r() - 0.5) * 8, x + Math.cos(a) * l, y + Math.sin(a) * l);
    ctx.stroke();
  }
  ctx.restore();
}

// Soft radial blotches — leather mottling, ink pooling, stainless sheen.
export function addBlotches(ctx, w, h, { count = 18, seed = 11, colors = ['rgba(255,255,255,0.035)', 'rgba(0,0,0,0.05)'], rMin = 0.12, rMax = 0.42 } = {}) {
  const r = rng(seed);
  ctx.save();
  for (let i = 0; i < count; i += 1) {
    const x = r() * w;
    const y = r() * h;
    const rad = (rMin + r() * (rMax - rMin)) * Math.min(w, h);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const c = colors[Math.floor(r() * colors.length)];
    g.addColorStop(0, c);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  ctx.restore();
}

// Vignette inside a rounded paper edge.
export function edgeShade(ctx, w, h, strength = 0.1, inset = 0.06) {
  ctx.save();
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, `rgba(0,0,0,${strength})`);
  g.addColorStop(inset, 'rgba(0,0,0,0)');
  g.addColorStop(1 - inset, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${strength * 0.9})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const g2 = ctx.createLinearGradient(0, 0, w, 0);
  g2.addColorStop(0, `rgba(0,0,0,${strength * 0.7})`);
  g2.addColorStop(inset, 'rgba(0,0,0,0)');
  g2.addColorStop(1 - inset, 'rgba(0,0,0,0)');
  g2.addColorStop(1, `rgba(0,0,0,${strength * 0.7})`);
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

// Letter-spaced single line of text. Returns the total width drawn.
export function spacedText(ctx, text, x, y, spacing = 0, align = 'left') {
  const widths = [];
  let total = 0;
  for (const ch of text) {
    const w = ctx.measureText(ch).width;
    widths.push(w);
    total += w + spacing;
  }
  total -= spacing;
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  const prev = ctx.textAlign;
  ctx.textAlign = 'left';
  let i = 0;
  for (const ch of text) {
    ctx.fillText(ch, cx, y);
    cx += widths[i] + spacing;
    i += 1;
  }
  ctx.textAlign = prev;
  return total;
}

// Wrapped text drawing; returns the y after the last line.
export function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 99) {
  const words = String(text).split(/\s+/);
  let line = '';
  let yy = y;
  let lines = 0;
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      yy += lineHeight;
      lines += 1;
      line = words[i];
      if (lines >= maxLines) return yy;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, yy);
    yy += lineHeight;
  }
  return yy;
}

// A hand-drawn wobbly underline (marker squiggle).
export function squiggle(ctx, x, y, w, { amp = 4, step = 18, seed = 5, color = '#1B2A55', width = 6 } = {}) {
  const r = rng(seed);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  for (let px = x; px <= x + w; px += step) {
    ctx.lineTo(px, y + (r() - 0.5) * amp * 2);
  }
  ctx.stroke();
  ctx.restore();
}

// Draw a finished logical-size canvas into a smaller one (smooth) and release the big one.
// Keeps GPU texture memory low while every drawing routine stays authored at full size.
export function downscale(cv, f) {
  const w = Math.max(1, Math.round(cv.width * f));
  const h = Math.max(1, Math.round(cv.height * f));
  const out = makeCanvas(w, h);
  const g = out.getContext('2d');
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  g.drawImage(cv, 0, 0, w, h);
  cv.width = 1;
  cv.height = 1;
  return out;
}

export function toTexture(canvas, { repeat = false, anisotropy = 8, data = false } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (data) {
    t.colorSpace = THREE.NoColorSpace;
  } else {
    t.colorSpace = THREE.SRGBColorSpace;
  }
  t.anisotropy = anisotropy;
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.needsUpdate = true;
  return t;
}

// Test whether a canvas-pixel rect (x, y, w, h with y measured from the top) contains a UV hit.
export function hitRect(rects, uv) {
  for (const r of rects) {
    const px = uv.x * r.W;
    const py = (1 - uv.y) * r.H;
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return r.id;
  }
  return null;
}

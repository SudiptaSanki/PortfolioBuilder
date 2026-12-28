// Small shared helpers for the 3D console desk: canvas 2D primitives, seeded randomness,
// clipboard and font readiness.
import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ss = (x) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

// Deterministic PRNG (mulberry32) so every procedural texture is identical on every load.
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function cv(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  return { c, g };
}

export function tex(canvas, { flipY = true, aniso = 8, repeat = null } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.flipY = flipY;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  t.needsUpdate = true;
  return t;
}

export function rrect(g, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  g.moveTo(x + rr, y);
  g.lineTo(x + w - rr, y);
  g.quadraticCurveTo(x + w, y, x + w, y + rr);
  g.lineTo(x + w, y + h - rr);
  g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  g.lineTo(x + rr, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - rr);
  g.lineTo(x, y + rr);
  g.quadraticCurveTo(x, y, x + rr, y);
  g.closePath();
}

// Fine speckle / grain inside a rectangle.
export function speckle(g, x, y, w, h, n, rnd, { light = 'rgba(255,255,255,', dark = 'rgba(0,0,0,', aMin = 0.02, aMax = 0.08, size = 1.2 } = {}) {
  for (let i = 0; i < n; i += 1) {
    const px = x + rnd() * w;
    const py = y + rnd() * h;
    const s = size * (0.5 + rnd());
    const lightDot = rnd() > 0.45;
    g.fillStyle = (lightDot ? light : dark) + (aMin + rnd() * (aMax - aMin)).toFixed(3) + ')';
    g.fillRect(px, py, s, s);
  }
}

// Brushed-metal streaks: long thin horizontal or vertical lines.
export function brushed(g, x, y, w, h, n, rnd, { light = 'rgba(255,255,255,', dark = 'rgba(0,0,0,', aMin = 0.015, aMax = 0.06, vertical = false, maxLen = 0.7 } = {}) {
  for (let i = 0; i < n; i += 1) {
    const len = (0.15 + rnd() * maxLen) * (vertical ? h : w);
    const a = aMin + rnd() * (aMax - aMin);
    g.fillStyle = (rnd() > 0.42 ? light : dark) + a.toFixed(3) + ')';
    if (vertical) {
      const px = x + rnd() * w;
      const py = y + rnd() * (h - len);
      g.fillRect(px, py, 1, len);
    } else {
      const px = x + rnd() * (w - len);
      const py = y + rnd() * h;
      g.fillRect(px, py, len, 1);
    }
  }
}

// Letter-spaced text helper for canvas labels.
export function spaced(g, text, x, y, spacing = 0, align = 'left') {
  if (!spacing) {
    g.textAlign = align;
    g.fillText(text, x, y);
    return;
  }
  const chars = [...text];
  let total = 0;
  for (const ch of chars) total += g.measureText(ch).width + spacing;
  total -= spacing;
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  g.textAlign = 'left';
  for (const ch of chars) {
    g.fillText(ch, cx, y);
    cx += g.measureText(ch).width + spacing;
  }
}

// Fit a single line of text inside maxW by shrinking the font.
export function fitFont(g, text, maxW, weight, px, family, min = 8) {
  let size = px;
  while (size > min) {
    g.font = `${weight} ${size}px ${family}`;
    if (g.measureText(text).width <= maxW) break;
    size -= 1;
  }
  return size;
}

export async function fontsReady() {
  if (typeof document === 'undefined' || !document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load('600 24px "Newsreader"'),
      document.fonts.load('italic 600 24px "Newsreader"'),
      document.fonts.load('400 16px "Schibsted Grotesk"'),
      document.fonts.load('600 16px "Schibsted Grotesk"'),
      document.fonts.load('400 12px "Geist Mono"'),
      document.fonts.load('500 12px "Geist Mono"'),
    ]);
    await document.fonts.ready;
  } catch (e) {
    /* fonts will fall back to system stacks */
  }
}

export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

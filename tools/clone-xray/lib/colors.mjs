// Clone X-Ray — color math helpers (hex <-> rgb <-> oklch, WCAG contrast).
// Pure Node, zero dependencies. Handles the computed-style color syntaxes Chromium emits:
// rgb()/rgba() (comma or space syntax), hex, hsl(), oklch(), color(srgb ...), and `transparent`.

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function parseColor(input) {
  if (!input || typeof input !== 'string') return null;
  let s = input.trim().toLowerCase();
  if (!s || s === 'none' || s === 'transparent') return null;
  if (s.startsWith('color(') && s.includes('srgb')) {
    const m = s.match(/color\(\s*srgb\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)(?:\s*\/\s*([-\d.]+%?))?\s*\)/);
    if (m) {
      const ch = (v) => clamp(Math.round(parseFloat(v) * 255), 0, 255);
      return { r: ch(m[1]), g: ch(m[2]), b: ch(m[3]), a: m[4] ? parseAlpha(m[4]) : 1 };
    }
  }
  if (s.startsWith('#')) {
    let h = s.slice(1);
    if (h.length === 3 || h.length === 4) h = h.split('').map((c) => c + c).join('');
    if (h.length === 6 || h.length === 8) {
      const n = parseInt(h.slice(0, 6), 16);
      return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
    }
    return null;
  }
  const mk = (r, g, b, a = 1) => ({ r: clamp(Math.round(r), 0, 255), g: clamp(Math.round(g), 0, 255), b: clamp(Math.round(b), 0, 255), a: clamp(a, 0, 1) });
  const num = (v) => (v.endsWith('%') ? (parseFloat(v) / 100) * 255 : parseFloat(v));
  const parseAlpha = (v) => (v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v));
  if (s.startsWith('rgb')) {
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split('/');
    const body = parts[0].trim().split(/[\s,]+/).filter(Boolean);
    if (body.length < 3) return null;
    const a = parts[1] ? parseAlpha(parts[1].trim()) : body.length > 3 ? parseAlpha(body[3]) : 1;
    return mk(num(body[0]), num(body[1]), num(body[2]), a);
  }
  if (s.startsWith('hsl')) {
    const m = s.match(/hsla?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split('/');
    const body = parts[0].trim().split(/[\s,]+/).filter(Boolean);
    if (body.length < 3) return null;
    const h = (((parseFloat(body[0]) % 360) + 360) % 360) / 360;
    const sat = parseFloat(body[1]) / 100;
    const l = parseFloat(body[2]) / 100;
    const a = parts[1] ? parseAlpha(parts[1].trim()) : body.length > 3 ? parseAlpha(body[3]) : 1;
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    let r, g, b;
    if (sat === 0) r = g = b = l;
    else {
      const q = l < 0.5 ? l * (1 + sat) : l + sat - l * sat;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    return mk(r * 255, g * 255, b * 255, a);
  }
  if (s.startsWith('oklch')) {
    const m = s.match(/oklch\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split('/');
    const body = parts[0].trim().split(/\s+/).filter(Boolean);
    if (body.length < 3) return null;
    const L = body[0].endsWith('%') ? parseFloat(body[0]) / 100 : parseFloat(body[0]);
    const C = parseFloat(body[1]);
    const H = body[2] === 'none' ? 0 : parseFloat(body[2]);
    const a = parts[1] ? parseAlpha(parts[1].trim()) : 1;
    const rad = (H * Math.PI) / 180;
    const oa = C * Math.cos(rad);
    const ob = C * Math.sin(rad);
    // OKLab -> LMS
    const l_ = L + 0.3963377774 * oa + 0.2158037573 * ob;
    const m_ = L - 0.1055613458 * oa - 0.0638541728 * ob;
    const s_ = L - 0.0894841775 * oa - 1.291485548 * ob;
    const l = l_ ** 3, mm = m_ ** 3, s2 = s_ ** 3;
    const lr = +4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s2;
    const lg = -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s2;
    const lb = -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s2;
    const enc = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
    return mk(clamp(enc(lr), 0, 1) * 255, clamp(enc(lg), 0, 1) * 255, clamp(enc(lb), 0, 1) * 255, a);
  }
  return null;
}

export function hexOf({ r, g, b }) {
  const h = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

const lin = (c) => {
  c /= 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};

export function oklchOf({ r, g, b }) {
  const R = lin(r), G = lin(g), B = lin(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.sqrt(A * A + Bb * Bb);
  let h = (Math.atan2(Bb, A) * 180) / Math.PI;
  if (h < 0) h += 360;
  return `oklch(${(L * 100).toFixed(1)}% ${C.toFixed(3)} ${h.toFixed(0)})`;
}

export function oklchParts({ r, g, b }) {
  const str = oklchOf({ r, g, b });
  const m = str.match(/oklch\(([\d.]+)% ([\d.]+) ([\d.-]+)\)/);
  return { l: parseFloat(m[1]), c: parseFloat(m[2]), h: parseFloat(m[3]) };
}

export function luminance({ r, g, b }) {
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(a, b) {
  const la = luminance(a), lb = luminance(b);
  const hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

export function chromaOf({ r, g, b }) {
  return oklchParts({ r, g, b }).c;
}

export function rgbaString({ r, g, b, a }) {
  const ai = a == null ? 1 : a;
  return ai >= 0.999 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${(+ai.toFixed(3))})`;
}

// Rich token record from any CSS color string; null for transparent / unparseable.
export function colorRecord(str) {
  const c = parseColor(str);
  if (!c) return null;
  if (c.a <= 0.001) return null;
  return {
    hex: hexOf(c),
    alpha: +(c.a.toFixed(3)),
    rgb: `rgb(${c.r}, ${c.g}, ${c.b})`,
    oklch: oklchOf(c),
    chroma: +chromaOf(c).toFixed(3),
    luminance: +luminance(c).toFixed(3),
    _c: c,
  };
}

export function publicColor(rec) {
  if (!rec) return null;
  const { _c, ...rest } = rec;
  return rest;
}

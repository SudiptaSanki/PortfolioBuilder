/**
 * Color math: parsing, conversion, WCAG contrast, and the "is this the AI
 * default?" predicates used by the color indicators.
 */

const NAMED = {
  black: '#000000',
  white: '#ffffff',
  transparent: null,
  red: '#ff0000',
  green: '#008000',
  blue: '#0000ff',
  gray: '#808080',
  grey: '#808080',
  silver: '#c0c0c0',
  ivory: '#fffff0',
  beige: '#f5f5dc',
  linen: '#faf0e6',
  seashell: '#fff5ee',
  floralwhite: '#fffaf0',
  oldlace: '#fdf5e6',
  whitesmoke: '#f5f5f5',
  ghostwhite: '#f8f8ff',
  lavender: '#e6e6fa',
  indigo: '#4b0082',
  purple: '#800080',
  violet: '#ee82ee',
  magenta: '#ff00ff',
  fuchsia: '#ff00ff',
  teal: '#008080',
  navy: '#000080',
  maroon: '#800000',
  olive: '#808000',
  orange: '#ffa500',
  gold: '#ffd700',
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function round(value, places = 0) {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
}

/** Parse a CSS color literal into `{ hex, r, g, b, a, kind }` or null. */
export function parseColor(input) {
  if (!input || typeof input !== 'string') return null;
  const value = input.trim().toLowerCase();
  if (!value || value === 'transparent' || value === 'none' || value === 'currentcolor' || value === 'inherit') {
    return null;
  }
  if (/^#[0-9a-f]{3,8}$/.test(value)) return fromHex(value);
  const fn = value.match(/^(rgba?|hsla?)\((.*)\)$/);
  if (fn) {
    const parts = fn[2].split(/[,/\s]+/).filter(Boolean);
    if (fn[1].startsWith('rgb')) {
      const r = toByte(parts[0]);
      const g = toByte(parts[1]);
      const b = toByte(parts[2]);
      if (r == null || g == null || b == null) return null;
      const a = parts[3] === undefined ? 1 : alpha(parts[3]);
      return { hex: rgbToHex(r, g, b), r, g, b, a, kind: 'rgb' };
    }
    const h = Number.parseFloat(parts[0]);
    const s = Number.parseFloat(parts[1]);
    const l = Number.parseFloat(parts[2]);
    if (![h, s, l].every(Number.isFinite)) return null;
    const a = parts[3] === undefined ? 1 : alpha(parts[3]);
    const rgb = hslToRgb(((h % 360) + 360) % 360, clamp(s, 0, 100) / 100, clamp(l, 0, 100) / 100);
    return { hex: rgbToHex(rgb.r, rgb.g, rgb.b), ...rgb, a, kind: 'hsl' };
  }
  if (NAMED[value]) return fromHex(NAMED[value]);
  const tailwind = value.match(/^(?:bg|text|from|via|to|border|fill|stroke)-([a-z]+)-(\d{2,3})$/);
  if (tailwind) {
    const hex = TAILWIND_PALETTE[tailwind[1]]?.[tailwind[2]];
    if (hex) return fromHex(hex);
  }
  return null;
}

function toByte(value) {
  const text = String(value || '').trim();
  if (text.endsWith('%')) {
    const percent = Number.parseFloat(text);
    return Number.isFinite(percent) ? Math.round(clamp(percent, 0, 100) * 2.55) : null;
  }
  const number = Number.parseFloat(text);
  if (!Number.isFinite(number)) return null;
  return Math.round(clamp(number, 0, 255));
}

function alpha(value) {
  const text = String(value || '').trim();
  const number = Number.parseFloat(text);
  if (!Number.isFinite(number)) return 1;
  return text.endsWith('%') ? clamp(number / 100, 0, 1) : clamp(number, 0, 1);
}

export function fromHex(hex) {
  const raw = String(hex).replace('#', '').trim().toLowerCase();
  let value = raw;
  if (value.length === 3 || value.length === 4) {
    value = value
      .split('')
      .map((char) => `${char}${char}`)
      .join('');
  }
  if (![6, 8].includes(value.length) || !/^[0-9a-f]+$/.test(value)) return null;
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  const a = value.length === 8 ? Number.parseInt(value.slice(6, 8), 16) / 255 : 1;
  return { hex: rgbToHex(r, g, b), r, g, b, a, kind: 'hex' };
}

export function rgbToHex(r, g, b) {
  return `#${[r, g, b].map((channel) => Math.round(clamp(channel, 0, 255)).toString(16).padStart(2, '0')).join('')}`;
}

export function rgbToHsl(r, g, b) {
  const red = clamp(r, 0, 255) / 255;
  const green = clamp(g, 0, 255) / 255;
  const blue = clamp(b, 0, 255) / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2;
  const delta = max - min;
  let hue = 0;
  let saturation = 0;
  if (delta !== 0) {
    saturation = delta / (1 - Math.abs(2 * lightness - 1));
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return {
    h: round(hue, 1),
    s: round(saturation * 100, 1),
    l: round(lightness * 100, 1),
  };
}

export function hslToRgb(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const saturation = clamp(s, 0, 1);
  const lightness = clamp(l, 0, 1);
  const c = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lightness - c / 2;
  let rgb;
  if (hue < 60) rgb = [c, x, 0];
  else if (hue < 120) rgb = [x, c, 0];
  else if (hue < 180) rgb = [0, c, x];
  else if (hue < 240) rgb = [0, x, c];
  else if (hue < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  return {
    r: Math.round((rgb[0] + m) * 255),
    g: Math.round((rgb[1] + m) * 255),
    b: Math.round((rgb[2] + m) * 255),
  };
}

/** HSL object (h 0-360, s/l 0-100) to hex. */
export function hslToHex(h, s, l) {
  const rgb = hslToRgb(h, s / 100, l / 100);
  return rgbToHex(rgb.r, rgb.g, rgb.b);
}

/** Hex string to `{h,s,l}`. */
export function hexToHsl(hex) {
  const color = fromHex(hex);
  if (!color) return null;
  return rgbToHsl(color.r, color.g, color.b);
}

/** WCAG relative luminance. */
export function luminance(input) {
  const color = typeof input === 'string' ? parseColor(input) : input;
  if (!color) return 0;
  const channel = (value) => {
    const scaled = clamp(value, 0, 255) / 255;
    return scaled <= 0.03928 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}

/** WCAG contrast ratio between two colors (1..21). */
export function contrastRatio(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  const light = Math.max(a, b);
  const dark = Math.min(a, b);
  return round((light + 0.05) / (dark + 0.05), 2);
}

/**
 * Contrast report for a pair. `large` follows WCAG large-text thresholds
 * (3:1 for AA, 4.5:1 for AAA).
 */
export function checkContrast(foreground, background, options = {}) {
  const { level = 'AA', large = false } = options;
  const ratio = contrastRatio(foreground, background);
  const aa = large ? 3 : 4.5;
  const aaa = large ? 4.5 : 7;
  const target = level === 'AAA' ? aaa : aa;
  return {
    foreground: typeof foreground === 'string' ? foreground : foreground?.hex,
    background: typeof background === 'string' ? background : background?.hex,
    ratio,
    level: level === 'AAA' ? 'AAA' : 'AA',
    large: Boolean(large),
    required: target,
    pass: ratio >= target,
    aa: ratio >= aa,
    aaa: ratio >= aaa,
  };
}

/** Pick the more readable of two text colors on a background. */
export function readableOn(background, options = {}) {
  const { light = '#FFFFFF', dark = '#0B0D11' } = options;
  const chosen = contrastRatio(light, background) >= contrastRatio(dark, background) ? light : dark;
  return fromHex(chosen)?.hex || chosen;
}

/** Shortest hue distance in degrees between two hues. */
export function hueDistance(a, b) {
  const diff = Math.abs(((a - b) % 360) + 360) % 360;
  return Math.min(diff, 360 - diff);
}

export function withAlpha(hex, alphaValue) {
  const color = fromHex(hex);
  if (!color) return hex;
  const a = clamp(alphaValue, 0, 1);
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${round(a, 2)})`;
}

export function mix(a, b, weight = 0.5) {
  const first = fromHex(a);
  const second = fromHex(b);
  if (!first || !second) return a;
  const mixChannel = (one, two) => one + (two - one) * clamp(weight, 0, 1);
  return rgbToHex(mixChannel(first.r, second.r), mixChannel(first.g, second.g), mixChannel(first.b, second.b));
}

export function lighten(hex, amount = 0.08) {
  return mix(hex, '#ffffff', amount);
}

export function darken(hex, amount = 0.08) {
  return mix(hex, '#000000', amount);
}

/**
 * Nudge a color's lightness until it clears a contrast target against a
 * background. Returns `{ hex, ratio, adjusted }`.
 */
export function ensureContrast(hex, background, minRatio = 4.5) {
  const bgLum = luminance(background);
  let hsl = hexToHsl(hex);
  if (!hsl) return { hex, ratio: contrastRatio(hex, background), adjusted: false };
  const preferDark = bgLum > 0.45;
  let best = hex;
  let bestRatio = contrastRatio(hex, background);
  for (let step = 0; step <= 32; step += 1) {
    const l = preferDark ? hsl.l - step * 2 : hsl.l + step * 2;
    if (l < 0 || l > 100) break;
    const candidate = hslToHex(hsl.h, hsl.s, l);
    const ratio = contrastRatio(candidate, background);
    if (ratio > bestRatio) {
      best = candidate;
      bestRatio = ratio;
    }
    if (ratio >= minRatio) {
      return { hex: candidate, ratio, adjusted: candidate !== hex };
    }
  }
  // Fall back to near-white / near-black at the same hue.
  const fallback = preferDark ? hslToHex(hsl.h, Math.min(hsl.s, 40), 10) : hslToHex(hsl.h, Math.min(hsl.s, 30), 97);
  const ratio = contrastRatio(fallback, background);
  if (ratio > bestRatio) return { hex: fallback, ratio, adjusted: true };
  return { hex: best, ratio: bestRatio, adjusted: best !== hex };
}

/* ------------------------------------------------------------------ */
/* Predicates used by the slop detectors                               */
/* ------------------------------------------------------------------ */

/** Purple, indigo, violet, or the fuchsia end of the wheel. */
export function isPurpleIndigo(input, options = {}) {
  const { minSaturation = 35, minLightness = 12, maxLightness = 88 } = options;
  const color = typeof input === 'string' ? fromHex(input) : input;
  if (!color) return false;
  const { h, s, l } = rgbToHsl(color.r, color.g, color.b);
  if (s < minSaturation || l < minLightness || l > maxLightness) return false;
  return h >= 238 && h <= 305;
}

/** Anywhere near pure black (#000, #050505, `black`). */
export function isNearBlack(input, threshold = 10) {
  const color = typeof input === 'string' ? fromHex(input) : input;
  if (!color) return false;
  return color.r <= threshold && color.g <= threshold && color.b <= threshold;
}

/** A saturated blue family that is easy to confuse with "slop blue". */
export function isBlue(input) {
  const color = typeof input === 'string' ? fromHex(input) : input;
  if (!color) return false;
  const { h, s, l } = rgbToHsl(color.r, color.g, color.b);
  return h >= 200 && h <= 238 && s > 30 && l > 12 && l < 88;
}

/**
 * Warm cream / oatmeal / bone canvases. These are the second AI default
 * behind purple gradients: `#FAF6EE`, `#F7F3EC`, `#FBF7F0` and friends.
 */
export function isWarmCream(input) {
  const color = typeof input === 'string' ? fromHex(input) : input;
  if (!color) return false;
  const { h, s, l } = rgbToHsl(color.r, color.g, color.b);
  if (l < 84 || l > 99.5) return false;
  if (h < 18 || h > 62) return false;
  return s >= 8 && s <= 62;
}

/** True when the color is dark enough to act as a canvas. */
export function isDark(input) {
  const color = typeof input === 'string' ? fromHex(input) : input;
  if (!color) return false;
  return luminance(color) < 0.18;
}

/** Count distinct hue clusters among a set of colors. */
export function hueClusters(inputs, tolerance = 24) {
  const hues = [];
  for (const input of inputs) {
    const color = typeof input === 'string' ? fromHex(input) : input;
    if (!color) continue;
    const { h, s } = rgbToHsl(color.r, color.g, color.b);
    if (s < 12) continue;
    if (!hues.some((existing) => hueDistance(existing, h) <= tolerance)) hues.push(h);
  }
  return hues;
}

/** A compact, copy-pasteable hex list. */
export function paletteToString(colors) {
  return colors.filter(Boolean).join(', ');
}

/** Tailwind default palette values used to recognise utility-class slop. */
export const TAILWIND_PALETTE = {
  slate: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617' },
  gray: { 50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db', 400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151', 800: '#1f2937', 900: '#111827', 950: '#030712' },
  zinc: { 50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8', 400: '#a1a1aa', 500: '#71717a', 600: '#52525b', 700: '#3f3f46', 800: '#27272a', 900: '#18181b', 950: '#09090b' },
  neutral: { 50: '#fafafa', 100: '#f5f5f5', 200: '#e5e5e5', 300: '#d4d4d4', 400: '#a3a3a3', 500: '#737373', 600: '#525252', 700: '#404040', 800: '#262626', 900: '#171717', 950: '#0a0a0a' },
  stone: { 50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1', 400: '#a8a29e', 500: '#78716c', 600: '#57534e', 700: '#44403c', 800: '#292524', 900: '#1c1917', 950: '#0c0a09' },
  red: { 500: '#ef4444', 600: '#dc2626' },
  orange: { 500: '#f97316', 600: '#ea580c' },
  amber: { 400: '#fbbf24', 500: '#f59e0b' },
  yellow: { 400: '#facc15' },
  lime: { 400: '#a3e635', 500: '#84cc16' },
  green: { 500: '#22c55e', 600: '#16a34a' },
  emerald: { 400: '#34d399', 500: '#10b981', 600: '#059669' },
  teal: { 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e' },
  cyan: { 400: '#22d3ee', 500: '#06b6d4', 700: '#0e7490' },
  sky: { 500: '#0ea5e9' },
  blue: { 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
  indigo: { 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5' },
  violet: { 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed' },
  purple: { 400: '#c084fc', 500: '#a855f7', 600: '#9333ea' },
  fuchsia: { 400: '#e879f9', 500: '#d946ef', 600: '#c026d3' },
  pink: { 500: '#ec4899', 600: '#db2777' },
  rose: { 500: '#f43f5e', 600: '#e11d48' },
};

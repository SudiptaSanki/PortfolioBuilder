/**
 * UnslopMe colour engine — dependency-free colour maths, an anti-cliché
 * palette generator, seven colour-wheel harmonies and WCAG contrast checks.
 *
 * Everything is pure and synchronous: the same seed always produces the same
 * palette, which keeps generated design systems reviewable in a pull request.
 *
 * Design constraints baked in:
 *   - never pure #000000 / #ffffff as a canvas
 *   - never warm cream (#faf6ee and relatives) as a default canvas
 *   - never the indigo/violet "AI gradient" hue band as the accent
 *   - every text pair is measured, and the accent is nudged until it passes AA
 */

export const HARMONIES = [
  'monochromatic',
  'analogous',
  'complementary',
  'split-complementary',
  'triadic',
  'tetradic',
  'brutalist'
];

const NAMED = {
  black: '#000000',
  white: '#ffffff',
  red: '#ff0000',
  green: '#008000',
  blue: '#0000ff',
  gray: '#808080',
  grey: '#808080',
  silver: '#c0c0c0',
  ivory: '#fffff0',
  beige: '#f5f5dc',
  navy: '#000080',
  teal: '#008080',
  olive: '#808000',
  maroon: '#800000',
  purple: '#800080',
  orange: '#ffa500',
  gold: '#ffd700',
  coral: '#ff7f50',
  salmon: '#fa8072',
  crimson: '#dc143c',
  slateblue: '#6a5acd',
  transparent: null
};

const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const round = (n, digits = 0) => {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
};
const wrapHue = (h) => ((h % 360) + 360) % 360;

/* ------------------------------------------------------------------ parsing */

function channel(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return null;
  return clamp(value > 1 ? value / 255 : value) * 255;
}

/** Parse `#rgb`, `#rrggbb`, `#rrggbbaa`, `rgb()`, `rgba()`, `hsl()`, `hsla()` or a few CSS names. */
export function parseColor(input) {
  if (input && typeof input === 'object' && 'r' in input) return { ...input, a: input.a ?? 1 };
  if (typeof input !== 'string') return null;
  const raw = input.trim().toLowerCase();
  if (!raw) return null;
  if (Object.prototype.hasOwnProperty.call(NAMED, raw)) {
    return NAMED[raw] ? parseColor(NAMED[raw]) : null;
  }
  if (raw === 'transparent') return null;
  let m = /^#([0-9a-f]{3,8})$/i.exec(raw);
  if (m) {
    let hex = m[1];
    if (hex.length === 3 || hex.length === 4) {
      hex = hex
        .split('')
        .map((c) => c + c)
        .join('');
    }
    if (hex.length !== 6 && hex.length !== 8) return null;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
    return { r, g, b, a };
  }
  m = /^rgba?\(([^)]+)\)$/.exec(raw);
  if (m) {
    const parts = m[1].split(/[,/\s]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const r = channel(parseFloat(parts[0]));
    const g = channel(parseFloat(parts[1]));
    const b = channel(parseFloat(parts[2]));
    if (r === null || g === null || b === null) return null;
    const a = parts[3] === undefined ? 1 : clamp(parseFloat(parts[3]));
    return { r, g, b, a };
  }
  m = /^hsla?\(([^)]+)\)$/.exec(raw);
  if (m) {
    const parts = m[1].split(/[,/\s]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const h = parseFloat(parts[0]);
    const s = parseFloat(parts[1]) / (parts[1].includes('%') ? 100 : 1);
    const l = parseFloat(parts[2]) / (parts[2].includes('%') ? 100 : 1);
    const a = parts[3] === undefined ? 1 : clamp(parseFloat(parts[3]));
    const rgb = hslToRgb({ h, s, l });
    return { ...rgb, a };
  }
  return null;
}

export function rgbToHex({ r, g, b }) {
  const to = (v) =>
    Math.round(clamp(v / 255) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`;
}

export function rgbToHsl({ r, g, b }) {
  const rn = clamp(r / 255);
  const gn = clamp(g / 255);
  const bn = clamp(b / 255);
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === rn) h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
  else if (max === gn) h = ((bn - rn) / d + 2) * 60;
  else h = ((rn - gn) / d + 4) * 60;
  return { h: wrapHue(h), s, l };
}

export function hslToRgb({ h, s, l }) {
  const hue = wrapHue(h) / 360;
  const sat = clamp(s);
  const lig = clamp(l);
  if (sat === 0) {
    const v = Math.round(lig * 255);
    return { r: v, g: v, b: v };
  }
  const q = lig < 0.5 ? lig * (1 + sat) : lig + sat - lig * sat;
  const p = 2 * lig - q;
  const channelOf = (t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return {
    r: Math.round(channelOf(hue + 1 / 3) * 255),
    g: Math.round(channelOf(hue) * 255),
    b: Math.round(channelOf(hue - 1 / 3) * 255)
  };
}

export const hexToHsl = (hex) => {
  const rgb = parseColor(hex);
  return rgb ? rgbToHsl(rgb) : null;
};

export const hslToHex = ({ h, s, l }) => rgbToHex(hslToRgb({ h, s, l }));

export const hexToRgb = (hex) => parseColor(hex);

/* ------------------------------------------------------------------- oklch */

export function hexToOklch(hex) {
  const c = parseColor(hex);
  if (!c) return null;
  const lin = (v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const r = lin(c.r);
  const g = lin(c.g);
  const b = lin(c.b);
  const l_ = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m_ = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s_ = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;
  const C = Math.sqrt(A * A + B * B);
  const H = wrapHue((Math.atan2(B, A) * 180) / Math.PI);
  return { l: round(clamp(L), 4), c: round(C, 4), h: round(H, 1) };
}

export const formatOklch = (hex) => {
  const o = hexToOklch(hex);
  if (!o) return null;
  return `oklch(${Math.round(o.l * 1000) / 1000} ${Math.round(o.c * 1000) / 1000} ${o.h})`;
};

/* ----------------------------------------------------------------- contrast */

export function relativeLuminance(color) {
  const c = parseColor(color);
  if (!c) return null;
  const lin = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
}

export function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  if (la === null || lb === null) return null;
  const light = Math.max(la, lb);
  const dark = Math.min(la, lb);
  return round((light + 0.05) / (dark + 0.05), 2);
}

export const passesAA = (ratio, largeText = false) => ratio >= (largeText ? 3 : 4.5);
export const passesAAA = (ratio, largeText = false) => ratio >= (largeText ? 4.5 : 7);

/** Pick the readable ink for a background: cool near-white or deep slate, never pure black. */
export function pickInk(background) {
  const light = '#F2F6FA';
  const dark = '#0C1520';
  const withLight = contrastRatio(background, light) ?? 0;
  const withDark = contrastRatio(background, dark) ?? 0;
  return withLight >= withDark ? light : dark;
}

/* ------------------------------------------------- anti-cliché predicates */

/** True for canvases that read as "the default black" (L* <= 4%, almost no hue). */
export function isNearBlack(color) {
  const hsl = hexToHsl(color);
  if (!hsl) return false;
  return hsl.l <= 0.04 && hsl.s <= 0.25;
}

/** True for the warm cream / bone / paper default (hue 20-60, L 88-99, S 8-45). */
export function isWarmCream(color) {
  const hsl = hexToHsl(color);
  if (!hsl) return false;
  return hsl.h >= 18 && hsl.h <= 62 && hsl.l >= 0.86 && hsl.l <= 0.99 && hsl.s >= 0.05 && hsl.s <= 0.65;
}

/** True for the indigo/violet band that every generated landing page defaults to. */
export function isAiIndigo(color) {
  const hsl = hexToHsl(color);
  if (!hsl) return false;
  return hsl.h >= 230 && hsl.h <= 290 && hsl.s >= 0.35 && hsl.l >= 0.25 && hsl.l <= 0.8;
}

export function describeHue(hue) {
  const h = wrapHue(hue);
  if (h < 12 || h >= 345) return 'crimson';
  if (h < 30) return 'vermilion';
  if (h < 45) return 'amber';
  if (h < 65) return 'citron';
  if (h < 95) return 'lime';
  if (h < 150) return 'emerald';
  if (h < 175) return 'teal';
  if (h < 200) return 'cyan';
  if (h < 230) return 'sky';
  if (h < 260) return 'cobalt';
  if (h < 290) return 'violet';
  if (h < 320) return 'plum';
  return 'magenta';
}

/* ------------------------------------------------------------------- moods */

/**
 * Curated atmospheres. Each is a deliberate 60-30-10 system, not a theme
 * generator default: a tinted canvas, a surface that separates from it, and one
 * high-chroma action colour that is not in the indigo band.
 */
export const MOODS = [
  {
    id: 'midnight-cobalt',
    name: 'Midnight Cobalt',
    note: 'Maritime depth with a persimmon action colour. Reads technical without going purple.',
    mode: 'dark',
    canvas: '#0B1524',
    surface: '#13253A',
    ink: '#E7EFF8',
    muted: '#93A8C0',
    accent: '#FF5A26',
    accentInk: '#200A03'
  },
  {
    id: 'emerald-archive',
    name: 'Emerald Archive',
    note: 'Forest archive with a brass accent. Calm, expensive, nothing like a SaaS template.',
    mode: 'dark',
    canvas: '#08160F',
    surface: '#10261B',
    ink: '#DFF0E4',
    muted: '#8AAE97',
    accent: '#D8A02B',
    accentInk: '#1B1203'
  },
  {
    id: 'cyan-depth',
    name: 'Cyan Depth',
    note: 'Cold water column with a coral counterpoint; high trust, zero cream.',
    mode: 'dark',
    canvas: '#061A20',
    surface: '#0C2A33',
    ink: '#DCF2F6',
    muted: '#84AFB8',
    accent: '#FF7A5C',
    accentInk: '#2A0B04'
  },
  {
    id: 'graphite-lime',
    name: 'Graphite Lime',
    note: 'Neutral graphite with an acid lime action colour. Studio-tool energy.',
    mode: 'dark',
    canvas: '#101413',
    surface: '#1B2320',
    ink: '#ECF2EC',
    muted: '#9BA9A1',
    accent: '#C6F24E',
    accentInk: '#161A06'
  },
  {
    id: 'oxblood-press',
    name: 'Oxblood Press',
    note: 'Editorial oxblood with a bone-white ink and a hard vermilion accent.',
    mode: 'dark',
    canvas: '#1A0A0E',
    surface: '#2A1116',
    ink: '#F6E7E9',
    muted: '#C0969C',
    accent: '#FFB020',
    accentInk: '#241603'
  },
  {
    id: 'slate-ice',
    name: 'Slate Ice',
    note: 'Light system: cool ice canvas, deep slate ink, teal action. No warm paper.',
    mode: 'light',
    canvas: '#EDF2F7',
    surface: '#FFFFFF',
    ink: '#101A26',
    muted: '#4B5C70',
    accent: '#0E7C72',
    accentInk: '#F2FBF9'
  },
  {
    id: 'tundra-rose',
    name: 'Tundra Rose',
    note: 'Light system with a dusty rose surface and a blackcurrant accent.',
    mode: 'light',
    canvas: '#F6EEF1',
    surface: '#FFFBFD',
    ink: '#241018',
    muted: '#6B4C58',
    accent: '#8C1D40',
    accentInk: '#FFF5F8'
  },
  {
    id: 'violet-noir',
    name: 'Violet Noir',
    note: 'Deep aubergine noir (not an indigo gradient) with a citron action colour.',
    mode: 'dark',
    canvas: '#120E20',
    surface: '#1E1832',
    ink: '#EDE8FA',
    muted: '#A79FC2',
    accent: '#D9FF3F',
    accentInk: '#161A04'
  }
];

export const MOOD_IDS = MOODS.map((m) => m.id);
export const getMood = (id) => MOODS.find((m) => m.id === id) || null;

/* -------------------------------------------------------------- harmonies */

/**
 * Hue offsets for one colour-wheel harmony. `weights` says how the wheel turns
 * into the 60-30-10 split: canvas takes the first hue, surfaces the second, the
 * action colour the last.
 */
export function harmonyHues(harmony = 'split-complementary', baseHue = 205) {
  const h = wrapHue(baseHue);
  const table = {
    monochromatic: [0, 8, 16, 28],
    analogous: [0, 32, 62, 88],
    complementary: [0, 14, 180],
    'split-complementary': [0, 18, 152, 208],
    triadic: [0, 120, 240],
    tetradic: [0, 62, 180, 238],
    brutalist: [0, 120, 240]
  };
  const offsets = table[harmony] || table['split-complementary'];
  return offsets.map((o) => wrapHue(h + o));
}

/* --------------------------------------------------------------- generation */

function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < String(text).length; i += 1) {
    h ^= String(text).charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Nudge lightness until `fg` reaches `target` contrast against `bg`. */
function ensureContrast(fg, bg, target = 4.5, direction) {
  const hsl = hexToHsl(fg);
  if (!hsl) return { hex: fg, ratio: 0, adjusted: false };
  const start = contrastRatio(fg, bg) ?? 0;
  let best = { hex: fg, ratio: start };
  if (start >= target) return { ...best, adjusted: false };
  let dir = direction || (hexToHsl(bg)?.l < 0.5 ? 1 : -1);
  let l = hsl.l;
  let flips = 0;
  for (let i = 0; i < 90 && best.ratio < target; i += 1) {
    l = clamp(l + dir * 0.012);
    const candidate = hslToHex({ ...hsl, l });
    const ratio = contrastRatio(candidate, bg) ?? 0;
    if (ratio > best.ratio + 0.001) best = { hex: candidate, ratio };
    if ((dir === 1 && l >= 0.999) || (dir === -1 && l <= 0.001)) {
      if (flips >= 1) break;
      flips += 1;
      dir *= -1;
      l = hsl.l;
    }
  }
  return { hex: best.hex, ratio: round(best.ratio, 2), adjusted: best.hex !== fg };
}

/** The AI-cliché indigo/violet band, avoided for action colours. */
const inIndigoBand = (hue) => hue >= 228 && hue <= 292;

/**
 * Which harmony hue becomes the 10% action colour. It must be the hue furthest
 * from the indigo band, never the one every generated page defaults to.
 */
function pickAccentHue(harmony, hues, baseHue) {
  const distanceFromCliché = (h) => {
    const d = Math.abs(wrapHue(h) - 260);
    return Math.min(d, 360 - d);
  };
  let hue;
  if (harmony === 'monochromatic') {
    hue = baseHue;
  } else if (harmony === 'analogous') {
    hue = hues[1];
  } else {
    const candidates = hues.filter((h) => Math.abs(wrapHue(h) - baseHue) > 1);
    const pool = candidates.length ? candidates : hues;
    // Acid citron/lime makes a poor action colour on either canvas; only use it
    // when the wheel leaves no other choice.
    const preferred = pool.filter((h) => !(wrapHue(h) >= 58 && wrapHue(h) <= 100));
    const shortlist = preferred.length ? preferred : pool;
    hue = shortlist.slice().sort((a, b) => distanceFromCliché(b) - distanceFromCliché(a))[0];
  }
  let h = wrapHue(hue);
  for (let i = 0; i < 6 && inIndigoBand(h); i += 1) h = wrapHue(h + 25);
  return h;
}

const swatch = (hex, role, share, extra = {}) => ({
  hex,
  role,
  share,
  oklch: formatOklch(hex),
  hsl: (() => {
    const hsl = hexToHsl(hex);
    return hsl
      ? `hsl(${Math.round(hsl.h)} ${Math.round(hsl.s * 100)}% ${Math.round(hsl.l * 100)}%)`
      : null;
  })(),
  ...extra
});

/**
 * Build a full 60-30-10 palette.
 *
 * @param {object} [options]
 * @param {string} [options.mood]      one of MOOD_IDS
 * @param {string} [options.harmony]   one of HARMONIES
 * @param {string} [options.seed]      any string; keeps output deterministic
 * @param {'dark'|'light'} [options.mode]
 * @param {number} [options.hue]       force a base hue (0-359)
 * @param {'AA'|'AAA'} [options.contrast]
 */
export function generatePalette(options = {}) {
  const { mood: moodId, harmony = 'split-complementary', seed = 'unslopme', mode, hue, contrast = 'AA' } = options;
  const harmonyProvided = options.harmony !== undefined;
  const target = contrast === 'AAA' ? 7 : 4.5;
  const rand = mulberry32(hashString(seed));
  const baseMood = getMood(moodId) || MOODS[Math.floor(rand() * MOODS.length)];
  const resolvedMode = mode || baseMood.mode;
  const baseHue = Number.isFinite(hue) ? wrapHue(hue) : (hexToHsl(baseMood.canvas)?.h ?? 205);
  const hues = harmonyHues(harmony, baseHue);

  let working = { ...baseMood };
  const accentHue = pickAccentHue(harmony, hues, baseHue);
  if (hue !== undefined || moodId === undefined) {
    // Derive a fresh neutral ramp from the requested base hue.
    const isDark = resolvedMode === 'dark';
    working = {
      ...baseMood,
      mode: resolvedMode,
      canvas: hslToHex({ h: hues[0], s: isDark ? 0.34 : 0.24, l: isDark ? 0.075 : 0.955 }),
      surface: hslToHex({ h: hues[1], s: isDark ? 0.3 : 0.16, l: isDark ? 0.135 : 0.995 }),
      ink: hslToHex({ h: hues[0], s: isDark ? 0.12 : 0.32, l: isDark ? 0.95 : 0.14 }),
      muted: hslToHex({ h: hues[0], s: isDark ? 0.14 : 0.22, l: isDark ? 0.66 : 0.42 }),
      accent: hslToHex({ h: accentHue, s: 0.78, l: isDark ? 0.62 : 0.45 })
    };
  } else if (moodId && harmonyProvided) {
    // Hand-tuned mood, but the requested harmony still rotates the action colour.
    working.accent = hslToHex({ h: accentHue, s: 0.8, l: working.mode === 'dark' ? 0.62 : 0.45 });
  }

  if (harmony === 'brutalist') {
    const isDark = working.mode === 'dark';
    working = {
      ...working,
      canvas: hslToHex({ h: hues[0], s: isDark ? 0.05 : 0.1, l: isDark ? 0.06 : 0.97 }),
      surface: hslToHex({ h: hues[0], s: isDark ? 0.04 : 0.08, l: isDark ? 0.02 : 0.99 }),
      accent: hslToHex({ h: hues[2], s: 0.95, l: 0.54 }),
      border: hslToHex({ h: hues[2], s: 0.95, l: 0.54 })
    };
  }

  // Never ship the clichés even if a mood was hand-picked into one.
  const warnings = [];
  if (isNearBlack(working.canvas)) {
    working.canvas = hslToHex({ ...hexToHsl(working.canvas), l: 0.055 });
    warnings.push('Canvas was pure/near black; lifted to a tinted 5.5% so the page has depth.');
  }
  if (isWarmCream(working.canvas)) {
    working.canvas = hslToHex({ h: (hexToHsl(working.canvas)?.h ?? 30) + 150, s: 0.22, l: 0.95 });
    warnings.push('Canvas was warm cream; shifted to a cool tint at the same lightness.');
  }
  if (isAiIndigo(working.accent)) {
    const hsl = hexToHsl(working.accent);
    working.accent = hslToHex({ h: wrapHue(hsl.h + 175), s: Math.max(0.6, hsl.s), l: hsl.l });
    warnings.push('Accent sat in the indigo/violet "AI gradient" band; turned to its complement.');
  }

  const canvas = working.canvas;
  const surface = working.surface;
  const dir = (hexToHsl(canvas)?.l ?? 0.1) < 0.5 ? 1 : -1;
  const ink = ensureContrast(working.ink, canvas, target, dir).hex;
  const muted = ensureContrast(working.muted, canvas, Math.max(3, target - 1.5), dir).hex;
  const accent = ensureContrast(working.accent, canvas, target, dir);
  const accentInk = pickInk(accent.hex);
  const border = hslToHex({
    ...hexToHsl(working.border || surface),
    l: clamp((hexToHsl(canvas)?.l ?? 0.1) + (working.mode === 'dark' ? 0.14 : -0.12))
  });

  const measured = {
    inkOnCanvas: contrastRatio(ink, canvas),
    inkOnSurface: contrastRatio(ink, surface),
    mutedOnCanvas: contrastRatio(muted, canvas),
    accentOnCanvas: accent.ratio,
    accentInkOnAccent: contrastRatio(accentInk, accent.hex),
    borderOnCanvas: contrastRatio(border, canvas)
  };

  for (const [pair, ratio] of Object.entries(measured)) {
    if (pair.startsWith('border')) continue; // hairlines are decoration, not text
    const needs = pair.startsWith('muted') ? 3 : target;
    if (ratio !== null && ratio < needs) warnings.push(`${pair} is ${ratio}:1, below the ${needs}:1 target.`);
  }

  const swatches = [
    swatch(canvas, 'dominant', 0.6, { usage: 'Page canvas, full-bleed bands' }),
    swatch(surface, 'secondary', 0.3, { usage: 'Cards, panels, elevated bands' }),
    swatch(accent.hex, 'accent', 0.1, { usage: 'Primary buttons, active states, focus rings' }),
    swatch(ink, 'ink', 0, { usage: 'Headlines and body copy' }),
    swatch(muted, 'muted', 0, { usage: 'Secondary copy, captions, metadata' }),
    swatch(border, 'border', 0, { usage: 'Hairlines and input borders only where needed' })
  ];

  return {
    id: `${working.id || 'custom'}-${harmony}`,
    mood: working.id || 'custom',
    moodName: working.name || 'Custom',
    mode: working.mode,
    harmony,
    baseHue: round(baseHue, 1),
    harmonyHues: hues.map((h) => round(h, 1)),
    hueName: describeHue(baseHue),
    swatches,
    roles: {
      dominant: canvas,
      secondary: surface,
      accent: accent.hex,
      accentInk,
      ink,
      muted,
      border
    },
    contrast: measured,
    contrastTarget: `${contrast} (${target}:1 for body text)`,
    cssVariables: toCssVariables({ canvas, surface, accent: accent.hex, accentInk, ink, muted, border }),
    tailwind: toTailwind({ canvas, surface, accent: accent.hex, accentInk, ink, muted, border }),
    warnings: [...new Set(warnings)],
    note: working.note || 'A 60-30-10 system built from the colour wheel, not a theme default.'
  };
}

export function toCssVariables({ canvas, surface, accent, accentInk, ink, muted, border }) {
  return [
    ':root {',
    `  --canvas: ${canvas};`,
    `  --surface: ${surface};`,
    `  --accent: ${accent};`,
    `  --accent-ink: ${accentInk};`,
    `  --ink: ${ink};`,
    `  --muted: ${muted};`,
    `  --border: ${border};`,
    '}',
    '',
    /* 60 */ 'body { background: var(--canvas); color: var(--ink); }',
    /* 30 */ '.surface { background: var(--surface); }',
    /* 10 */ '.btn-primary { background: var(--accent); color: var(--accent-ink); }'
  ].join('\n');
}

export function toTailwind({ canvas, surface, accent, accentInk, ink, muted, border }) {
  return [
    '// tailwind.config.js',
    'export default {',
    '  theme: {',
    '    extend: {',
    '      colors: {',
    `        canvas: '${canvas}',`,
    `        surface: '${surface}',`,
    `        accent: { DEFAULT: '${accent}', ink: '${accentInk}' },`,
    `        ink: '${ink}',`,
    `        muted: '${muted}',`,
    `        hairline: '${border}'`,
    '      }',
    '    }',
    '  }',
    '};'
  ].join('\n');
}

/** All seven harmonies from one base hue, for comparison UIs and docs. */
export function allHarmonies(baseHue = 205) {
  return HARMONIES.map((harmony) => generatePalette({ harmony, hue: baseHue, seed: `harmony-${harmony}` }));
}

/** Extract every colour-looking token from a chunk of source, with counts. */
export function extractColors(source) {
  const found = new Map();
  const re = /#(?:[0-9a-f]{3,8})\b|rgba?\([^)]*\)|hsla?\([^)]*\)/gi;
  let m;
  while ((m = re.exec(String(source)))) {
    const token = m[0].toLowerCase();
    if (!parseColor(token)) continue;
    found.set(token, (found.get(token) || 0) + 1);
  }
  return [...found.entries()].map(([hex, count]) => ({ hex, count })).sort((a, b) => b.count - a.count);
}

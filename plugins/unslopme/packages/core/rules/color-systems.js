/**
 * Colour systems: 60-30-10 role mapping, seven colour-wheel harmonies,
 * curated non-slop palettes, and WCAG checking.
 *
 * The generator is deterministic: the same seed, harmony, and mode always
 * produce the same palette, so a team can regenerate it in review.
 */

import {
  parseColor,
  fromHex,
  hexToHsl,
  hslToHex,
  contrastRatio,
  checkContrast,
  readableOn,
  ensureContrast,
  isPurpleIndigo,
  isNearBlack,
  isWarmCream,
  hueDistance,
  rgbToHsl,
  mix,
  lighten,
  darken,
} from '../lib/colors.js';
import { stableHash, slugify } from '../lib/text.js';

/** The 60-30-10 split every palette is built around. */
export const ROLE_SPLIT = Object.freeze({ dominant: 60, secondary: 30, accent: 10 });

/**
 * Seven harmonies. `angles` are hue offsets from the seed for the
 * secondary and accent roles.
 */
export const HARMONIES = [
  {
    id: 'monochromatic',
    name: 'Monochromatic',
    angles: [0, 0, 0],
    description: 'One hue carried by lightness and saturation steps. Calm, but needs a strong accent for actions.',
    bestFor: 'Dense products, documentation, editorial systems with photography.',
  },
  {
    id: 'analogous',
    name: 'Analogous',
    angles: [0, 28, -32],
    description: 'Neighbouring hues on the wheel. Cohesive and quiet, with a small temperature shift for the accent.',
    bestFor: 'Product surfaces, dashboards, long reading sessions.',
  },
  {
    id: 'complementary',
    name: 'Complementary',
    angles: [0, 0, 180],
    description: 'The seed hue with its opposite. Maximum action contrast from the smallest area.',
    bestFor: 'One clear call to action against a restrained field.',
  },
  {
    id: 'split-complementary',
    name: 'Split complementary',
    angles: [0, 32, 152],
    description: 'The opposite hue split into two neighbours. Contrast without the full vibration of a complement.',
    bestFor: 'Marketing pages that need energy but still read calmly.',
  },
  {
    id: 'triadic',
    name: 'Triadic',
    angles: [0, 120, 240],
    description: 'Three evenly spaced hues. Playful and distinctive when two of the three stay quiet.',
    bestFor: 'Consumer products, culture, education, anything that should feel alive.',
  },
  {
    id: 'tetradic',
    name: 'Tetradic (square)',
    angles: [0, 90, 180, 270],
    description: 'Two complementary pairs. Rich and graphic, but requires a strict 60-30-10 discipline.',
    bestFor: 'Editorial systems and brand-led pages with room for four voices.',
  },
  {
    id: 'brutalist',
    name: 'Brutalist',
    angles: [0, 0, 180],
    description: 'Flat saturated colour on off-black and paper, hard edges, no gradients, no shadows.',
    bestFor: 'Independent studios, events, product launches that want to be noticed.',
  },
];

/** Curated palettes that avoid both purple-gradient and warm-cream defaults. */
export const CURATED_PALETTES = [
  {
    id: 'obsidian-teal',
    name: 'Obsidian Teal',
    seed: '#14B8A6',
    harmony: 'split-complementary',
    mode: 'dark',
    note: 'Cool dark product shell with a teal action and an amber signal. Reads technical without turning purple.',
  },
  {
    id: 'cobalt-frost',
    name: 'Cobalt Frost',
    seed: '#2563EB',
    harmony: 'monochromatic',
    mode: 'dark',
    note: 'A blue-led dark system with cool neutrals and one bright blue action.',
  },
  {
    id: 'emerald-graphite',
    name: 'Emerald Graphite',
    seed: '#10B981',
    harmony: 'split-complementary',
    mode: 'dark',
    note: 'Green as the brand hue, graphite surfaces, and a magenta action that behaves like a highlight.',
  },
  {
    id: 'cyan-carbon',
    name: 'Cyan Carbon',
    seed: '#06B6D4',
    harmony: 'complementary',
    mode: 'dark',
    note: 'Cyan on carbon with a coral complement reserved for the primary button.',
  },
  {
    id: 'crimson-slate',
    name: 'Crimson Slate',
    seed: '#E11D48',
    harmony: 'split-complementary',
    mode: 'dark',
    note: 'A confident red brand on slate. Good for products that need urgency with restraint.',
  },
  {
    id: 'acid-charcoal',
    name: 'Acid Charcoal',
    seed: '#A3E635',
    harmony: 'tetradic',
    mode: 'dark',
    note: 'Acid lime as the single loud voice, charcoal field, cyan as a secondary data colour.',
  },
  {
    id: 'arctic-paper',
    name: 'Arctic Paper',
    seed: '#0F766E',
    harmony: 'analogous',
    mode: 'light',
    note: 'A cool mist canvas instead of cream, deep teal ink, and a red action that stays readable.',
  },
  {
    id: 'signal-clay',
    name: 'Signal Clay',
    seed: '#EA580C',
    harmony: 'complementary',
    mode: 'light',
    note: 'Cool grey paper with a clay-orange action and a deep teal support hue.',
  },
];

/** Look up a harmony by id. */
export function getHarmony(id) {
  return HARMONIES.find((harmony) => harmony.id === id) || null;
}

export function harmonyIds() {
  return HARMONIES.map((harmony) => harmony.id);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalizedSeed(seed) {
  const parsed = parseColor(seed || '#2563EB');
  if (parsed) return parsed.hex;
  // Allow a phrase as a seed: hash it into a hue.
  const hue = stableHash(String(seed)) % 360;
  return hslToHex(hue, 62, 45);
}

function isWarmHue(hue) {
  return hue >= 15 && hue <= 65;
}

function coolCanvas(hue) {
  return isWarmHue(hue) ? 210 : hue;
}

/**
 * Generate a palette.
 *
 * @param {{harmony?: string, seed?: string, mode?: 'dark'|'light', name?: string}} [options]
 */
export function generatePalette(options = {}) {
  const harmonyId = getHarmony(options.harmony)?.id || 'triadic';
  const harmony = getHarmony(harmonyId);
  const mode = options.mode === 'light' ? 'light' : 'dark';
  const seed = normalizedSeed(options.seed);
  const seedHsl = hexToHsl(seed);
  const baseHue = seedHsl.h;
  const name = options.name || `${harmony.name} ${mode === 'dark' ? 'dark' : 'light'}`;
  const id = options.id || slugify(`${harmonyId}-${seed.replace('#', '')}-${mode}`);

  let roles;
  if (harmonyId === 'brutalist') {
    const accent = hslToHex(baseHue, clamp(seedHsl.s, 70, 95), 52);
    roles = {
      dominant: { hex: '#111214' },
      secondary: { hex: '#26282c' },
      accent: { hex: accent },
      ink: { hex: '#F4F5F7' },
      muted: { hex: '#B2B8C2' },
      surface: { hex: '#1a1c1f' },
      raised: { hex: '#22252a' },
      onAccent: { hex: readableOn(accent) },
      border: { hex: accent },
    };
  } else if (mode === 'dark') {
    const canvasHex = hslToHex(baseHue, clamp(seedHsl.s * 0.22, 10, 22), 9);
    const surfaceHex = hslToHex(baseHue, clamp(seedHsl.s * 0.24, 12, 26), 14);
    const raisedHex = hslToHex(baseHue, clamp(seedHsl.s * 0.26, 12, 28), 19);
    const secondaryHex = hslToHex((baseHue + harmony.angles[1] + 360) % 360, clamp(seedHsl.s * 0.5, 24, 46), 26);
    let accentHex = hslToHex((baseHue + harmony.angles[accentAngle(harmony)]) % 360, clamp(seedHsl.s, 52, 88), 58);
    accentHex = ensureContrast(accentHex, canvasHex, 4.5).hex;
    accentHex = ensureContrast(accentHex, surfaceHex, 4.5).hex;
    roles = {
      dominant: { hex: canvasHex },
      secondary: { hex: secondaryHex },
      accent: { hex: accentHex },
      ink: { hex: hslToHex(baseHue, 16, 96) },
      muted: { hex: hslToHex(baseHue, 12, 66) },
      surface: { hex: surfaceHex },
      raised: { hex: raisedHex },
      onAccent: { hex: readableOn(accentHex) },
      border: { hex: hslToHex(baseHue, 14, 24) },
    };
  } else {
    const canvasHex = hslToHex(coolCanvas(baseHue), 7, 97);
    const surfaceHex = '#FFFFFF';
    const raisedHex = hslToHex(coolCanvas(baseHue), 9, 93);
    const secondaryHex = hslToHex((baseHue + harmony.angles[1] + 360) % 360, clamp(seedHsl.s * 0.34, 12, 30), 88);
    let accentHex = hslToHex((baseHue + harmony.angles[accentAngle(harmony)]) % 360, clamp(seedHsl.s, 60, 88), 40);
    accentHex = ensureContrast(accentHex, canvasHex, 4.5).hex;
    accentHex = ensureContrast(accentHex, surfaceHex, 4.5).hex;
    roles = {
      dominant: { hex: canvasHex },
      secondary: { hex: secondaryHex },
      accent: { hex: accentHex },
      ink: { hex: hslToHex(coolCanvas(baseHue), 22, 13) },
      muted: { hex: hslToHex(coolCanvas(baseHue), 10, 40) },
      surface: { hex: surfaceHex },
      raised: { hex: raisedHex },
      onAccent: { hex: readableOn(accentHex) },
      border: { hex: hslToHex(coolCanvas(baseHue), 10, 86) },
    };
  }

  const usage = {
    dominant: `60% — ${mode === 'dark' ? 'page canvas and hero fields' : 'page canvas and reading fields'}`,
    secondary: '30% — bands, cards, supporting surfaces, quiet sections',
    accent: '10% — primary action, active state, one highlight',
    ink: 'Body and heading text on the dominant field',
    muted: 'Secondary text, metadata, captions',
    surface: 'Cards and panels that need to lift off the canvas',
    raised: 'Hover states and nested surfaces',
    onAccent: 'Text and icons on the accent fill',
    border: 'Hairlines that carry meaning, not decoration',
  };

  const named = {};
  for (const [role, value] of Object.entries(roles)) {
    named[role] = { ...value, role, share: ROLE_SPLIT[role] ?? null, usage: usage[role] || null };
  }

  const stops = buildStops(baseHue, seedHsl.s);

  const palette = {
    id,
    name,
    harmony: harmonyId,
    harmonyName: harmony.name,
    mode,
    seed,
    seedHsl,
    split: { ...ROLE_SPLIT },
    roles: named,
    order: ['dominant', 'secondary', 'accent', 'ink', 'muted', 'surface', 'raised', 'onAccent', 'border'],
    stops,
    contrast: contrastMatrix([
      ['ink', 'dominant'],
      ['muted', 'dominant'],
      ['accent', 'dominant'],
      ['onAccent', 'accent'],
      ['ink', 'secondary'],
      ['ink', 'surface'],
      ['accent', 'surface'],
    ], named),
  };
  palette.css = paletteToCss(palette);
  palette.summary = `${name}: ${named.dominant.hex} 60, ${named.secondary.hex} 30, ${named.accent.hex} 10 (${harmony.name}, ${mode})`;
  return palette;
}

// Pick the loudest non-zero angle for the accent.
function accentAngle(harmony) {
  if (!harmony.angles.length) return 0;
  for (let index = harmony.angles.length - 1; index >= 0; index -= 1) {
    if (harmony.angles[index] !== 0) return index;
  }
  return harmony.angles.length - 1;
}

function buildStops(hue, saturation) {
  const stops = [];
  for (const lightness of [8, 18, 32, 48, 64, 80, 94]) {
    stops.push({ hex: hslToHex(hue, clamp(saturation * 0.5, 10, 60), lightness), lightness });
  }
  return stops;
}

/** Contrast report for a list of role pairs. */
export function contrastMatrix(pairs, roles) {
  return pairs.map(([foreground, background]) => {
    const fg = roles[foreground]?.hex;
    const bg = roles[background]?.hex;
    const report = checkContrast(fg, bg, { level: 'AA' });
    return {
      pair: `${foreground} on ${background}`,
      foreground: fg,
      background: bg,
      ratio: report.ratio,
      aa: report.aa,
      aaa: report.aaa,
    };
  });
}

/** CSS custom properties for a palette. */
export function paletteToCss(palette) {
  const aliases = { dominant: 'canvas', onAccent: 'on-accent' };
  const lines = [':root {'];
  for (const role of palette.order) {
    const value = palette.roles[role];
    if (!value) continue;
    const label = aliases[role] || role.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
    lines.push(`  --u-${label}: ${value.hex};`);
  }
  lines.push('  /* 60-30-10: dominant canvas 60%, secondary 30%, accent 10% */');
  lines.push('}');
  return lines.join('\n');
}

/** All curated palettes, generated. */
export function curatedPalettes() {
  return CURATED_PALETTES.map((preset) => generatePalette(preset));
}

/** Find a curated preset by id. */
export function getCuratedPalette(id) {
  const preset = CURATED_PALETTES.find((entry) => entry.id === id);
  return preset ? generatePalette(preset) : null;
}

/**
 * Pick a curated palette that stays away from a given hue family and mode.
 * Deterministic for a given seed string.
 */
export function pickCuratedPalette(options = {}) {
  const { avoidHues = [], mode = 'dark', seed = 'unslopme', avoidCream = true } = options;
  const avoidPurple = options.avoidPurple !== false;
  const candidates = CURATED_PALETTES.filter((preset) => !mode || preset.mode === mode)
    .map((preset) => generatePalette(preset))
    .filter((palette) => {
      const hue = palette.seedHsl.h;
      const near = avoidHues.some((avoid) => hueDistance(avoid, hue) < 40);
      if (near) return false;
      if (avoidCream && palette.mode === 'light' && isWarmCream(palette.roles.dominant.hex)) return false;
      if (avoidPurple && ['secondary', 'accent'].some((role) => isPurpleIndigo(palette.roles[role].hex))) return false;
      return true;
    });
  const pool = candidates.length ? candidates : CURATED_PALETTES.map((preset) => generatePalette(preset));
  return pool[stableHash(seed) % pool.length];
}

/**
 * Audit a set of colours for the common palette failures.
 * @param {Array<string|object>} colors
 */
export function auditPalette(colors) {
  const entries = (colors || [])
    .map((entry) => {
      if (typeof entry === 'string') return { color: fromHex(entry), roles: [] };
      if (!entry) return null;
      const color = entry.hex ? fromHex(entry.hex) : entry;
      return color ? { color, roles: entry.roles || [] } : null;
    })
    .filter((entry) => entry && entry.color);
  const hues = [];
  const issues = [];
  let pureBlack = 0;
  let cream = 0;
  let purple = 0;
  for (const entry of entries) {
    const { color, roles } = entry;
    const hsl = rgbToHsl(color.r, color.g, color.b);
    const canBeCanvas = !roles.length || roles.includes('canvas');
    if (canBeCanvas && isNearBlack(color, 8)) pureBlack += 1;
    if (canBeCanvas && isWarmCream(color)) cream += 1;
    if (isPurpleIndigo(color)) purple += 1;
    if (hsl.s >= 14 && !hues.some((hue) => hueDistance(hue, hsl.h) <= 22)) hues.push(hsl.h);
  }
  const parsed = entries.map((entry) => entry.color);
  if (pureBlack) {
    issues.push({
      id: 'pure-black',
      severity: 'medium',
      message: `${pureBlack} colour(s) are at or near #000000.`,
      fix: 'Move the canvas to an off-black with a cast, such as #0B0F14 or #0D1117.',
    });
  }
  if (cream) {
    issues.push({
      id: 'warm-cream',
      severity: 'medium',
      message: `${cream} colour(s) sit in the warm-cream family.`,
      fix: 'Shift the canvas to a cool mist or a tinted paper instead of cream.',
    });
  }
  if (purple && parsed.length && purple / parsed.length >= 0.34) {
    issues.push({
      id: 'purple-dominance',
      severity: 'high',
      message: `Purple/indigo is ${Math.round((purple / parsed.length) * 100)}% of the sampled palette.`,
      fix: 'Keep one deliberate accent and move the brand hue to a family no default uses.',
    });
  }
  if (hues.length > 4) {
    issues.push({
      id: 'too-many-hues',
      severity: 'medium',
      message: `${hues.length} distinct hue families are in play.`,
      fix: 'Reduce to three: one dominant family, one support family, one accent.',
    });
  }
  return {
    stats: { sampled: parsed.length, hues: hues.length, pureBlack, cream, purple },
    issues,
  };
}

/** A small helper for CLI display: readable label for a role. */
export function roleLabel(role) {
  const labels = {
    dominant: 'Dominant · 60%',
    secondary: 'Secondary · 30%',
    accent: 'Accent · 10%',
    ink: 'Ink',
    muted: 'Muted ink',
    surface: 'Surface',
    raised: 'Raised surface',
    onAccent: 'On accent',
    border: 'Border',
  };
  return labels[role] || role;
}

export {
  contrastRatio,
  checkContrast,
  readableOn,
  ensureContrast,
  hexToHsl,
  hslToHex,
  mix,
  lighten,
  darken,
  isPurpleIndigo,
  isWarmCream,
};

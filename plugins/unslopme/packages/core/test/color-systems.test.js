import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  HARMONIES,
  ROLE_SPLIT,
  CURATED_PALETTES,
  getHarmony,
  harmonyIds,
  generatePalette,
  curatedPalettes,
  getCuratedPalette,
  pickCuratedPalette,
  auditPalette,
  paletteToCss,
  contrastMatrix,
  roleLabel,
  contrastRatio,
  checkContrast,
  ensureContrast,
  readableOn,
  hexToHsl,
  hslToHex,
  mix,
  lighten,
  darken,
  isPurpleIndigo,
  isWarmCream,
} from '../rules/color-systems.js';
import { hueDistance } from '../lib/colors.js';

const seed = '#14B8A6';

describe('harmonies', () => {
  it('defines the seven documented harmonies', () => {
    assert.deepEqual(harmonyIds(), [
      'monochromatic',
      'analogous',
      'complementary',
      'split-complementary',
      'triadic',
      'tetradic',
      'brutalist',
    ]);
    assert.equal(HARMONIES.length, 7);
  });

  it('each harmony explains itself', () => {
    for (const harmony of HARMONIES) {
      assert.ok(harmony.name);
      assert.ok(harmony.description.length > 30);
      assert.ok(harmony.bestFor.length > 10);
      assert.ok(Array.isArray(harmony.angles));
    }
  });

  it('looks up a harmony by id', () => {
    assert.equal(getHarmony('triadic').id, 'triadic');
    assert.equal(getHarmony('nope'), null);
  });

  it('uses a 60-30-10 split', () => {
    assert.deepEqual(ROLE_SPLIT, { dominant: 60, secondary: 30, accent: 10 });
  });
});

describe('generatePalette', () => {
  it('is deterministic for the same inputs', () => {
    const a = generatePalette({ harmony: 'triadic', seed, mode: 'dark' });
    const b = generatePalette({ harmony: 'triadic', seed, mode: 'dark' });
    assert.equal(a.css, b.css);
    assert.equal(a.summary, b.summary);
  });

  it('accepts a phrase as a seed', () => {
    const palette = generatePalette({ seed: 'harbor ledger' });
    assert.match(palette.seed, /^#[0-9a-f]{6}$/);
  });

  it('falls back to triadic for an unknown harmony', () => {
    const palette = generatePalette({ harmony: 'nope' });
    assert.equal(palette.harmony, 'triadic');
  });

  it('exposes every role with a usage note', () => {
    const palette = generatePalette({ harmony: 'complementary', seed });
    for (const role of ['dominant', 'secondary', 'accent', 'ink', 'muted', 'surface', 'raised', 'onAccent', 'border']) {
      assert.match(palette.roles[role].hex, /^#[0-9a-f]{6}$/, `${role} hex`);
      assert.ok(palette.roles[role].usage, `${role} usage`);
    }
  });

  it('keeps the accent readable on the dominant and surface fields', () => {
    for (const harmony of HARMONIES) {
      for (const mode of ['dark', 'light']) {
        const palette = generatePalette({ harmony: harmony.id, seed, mode });
        const failed = palette.contrast.filter((pair) => !pair.aa);
        assert.deepEqual(failed, [], `${harmony.id}/${mode}: ${failed.map((pair) => pair.pair).join(', ')}`);
      }
    }
  });

  it('keeps monochromatic secondary in the seed hue family', () => {
    const palette = generatePalette({ harmony: 'monochromatic', seed, mode: 'dark' });
    const seedHue = hexToHsl(seed).h;
    const secondaryHue = hexToHsl(palette.roles.secondary.hex).h;
    const diff = Math.min(Math.abs(seedHue - secondaryHue), 360 - Math.abs(seedHue - secondaryHue));
    assert.ok(diff < 12, `difference ${diff}`);
  });

  it('puts a complementary accent roughly opposite the seed', () => {
    const palette = generatePalette({ harmony: 'complementary', seed, mode: 'dark' });
    const seedHue = hexToHsl(seed).h;
    const accentHue = hexToHsl(palette.roles.accent.hex).h;
    const diff = Math.abs(seedHue - accentHue);
    const distance = Math.min(diff, 360 - diff);
    assert.ok(distance > 150 && distance < 210, `distance ${distance}`);
  });

  it('uses a cool canvas in light mode even for warm seeds', () => {
    for (const warmSeed of ['#EA580C', '#F59E0B', '#B45309']) {
      const palette = generatePalette({ harmony: 'analogous', seed: warmSeed, mode: 'light' });
      assert.equal(isWarmCream(palette.roles.dominant.hex), false, `${warmSeed} -> ${palette.roles.dominant.hex}`);
    }
  });

  it('builds a brutalist palette without gradients or purple dominance', () => {
    const palette = generatePalette({ harmony: 'brutalist', seed: '#FF3B00', mode: 'dark' });
    assert.equal(palette.harmony, 'brutalist');
    assert.equal(isPurpleIndigo(palette.roles.accent.hex), false);
    assert.equal(isWarmCream(palette.roles.dominant.hex), false);
  });

  it('emits CSS custom properties with the names the starters use', () => {
    const palette = generatePalette({ harmony: 'triadic', seed });
    assert.match(palette.css, /--u-canvas:/);
    assert.match(palette.css, /--u-secondary:/);
    assert.match(palette.css, /--u-accent:/);
    assert.match(palette.css, /--u-on-accent:/);
    assert.match(palette.css, /--u-border:/);
  });

  it('exposes seven tonal stops', () => {
    const palette = generatePalette({ seed });
    assert.equal(palette.stops.length, 7);
    assert.ok(palette.stops.every((stop) => /^#[0-9a-f]{6}$/.test(stop.hex)));
  });
});

describe('curated palettes', () => {
  it('ships eight curated presets with unique ids', () => {
    const palettes = curatedPalettes();
    assert.equal(palettes.length, 8);
    assert.equal(new Set(palettes.map((palette) => palette.id)).size, 8);
  });

  it('all clear WCAG AA on every documented pair', () => {
    for (const palette of curatedPalettes()) {
      assert.deepEqual(palette.contrast.filter((pair) => !pair.aa), [], palette.id);
    }
  });

  it('never uses a warm-cream canvas', () => {
    for (const palette of curatedPalettes()) {
      assert.equal(isWarmCream(palette.roles.dominant.hex), false, palette.id);
    }
  });

  it('never puts purple in the supporting roles', () => {
    for (const palette of curatedPalettes()) {
      assert.equal(isPurpleIndigo(palette.roles.secondary.hex), false, `${palette.id} secondary`);
      assert.equal(isPurpleIndigo(palette.roles.accent.hex), false, `${palette.id} accent`);
    }
  });

  it('looks up a curated palette by id', () => {
    assert.equal(getCuratedPalette('obsidian-teal').id, 'obsidian-teal');
    assert.equal(getCuratedPalette('nope'), null);
  });

  it('picks a curated palette deterministically', () => {
    const a = pickCuratedPalette({ mode: 'dark', seed: 'abc' });
    const b = pickCuratedPalette({ mode: 'dark', seed: 'abc' });
    assert.equal(a.id, b.id);
  });

  it('respects the requested mode', () => {
    assert.equal(pickCuratedPalette({ mode: 'light', seed: 'abc' }).mode, 'light');
    assert.equal(pickCuratedPalette({ mode: 'dark', seed: 'abc' }).mode, 'dark');
  });

  it('avoids a requested hue family when another preset is left', () => {
    const palette = pickCuratedPalette({ mode: 'dark', avoidHues: [174], seed: 'x' });
    assert.ok(palette);
    assert.ok(hueDistance(palette.seedHsl.h, 174) > 40, `${palette.id} still near the avoided hue`);
  });

  it('falls back to the full set when every preset is excluded', () => {
    const palette = pickCuratedPalette({ mode: 'dark', avoidHues: [18, 22, 174, 190, 205, 235, 350, 25], seed: 'x' });
    assert.ok(palette?.id);
  });

  it('every preset declares a note for the docs', () => {
    assert.ok(CURATED_PALETTES.every((preset) => preset.note && preset.note.length > 20));
  });
});

describe('contrast maths', () => {
  it('computes the WCAG extremes', () => {
    assert.equal(contrastRatio('#000000', '#ffffff'), 21);
    assert.equal(contrastRatio('#ffffff', '#000000'), 21);
    assert.equal(contrastRatio('#777777', '#777777'), 1);
  });

  it('handles uppercase and short hex', () => {
    assert.equal(contrastRatio('#FFF', '#000'), 21);
    assert.equal(contrastRatio('rgb(255,255,255)', '#000000'), 21);
  });

  it('checks AA and AAA for normal and large text', () => {
    const normal = checkContrast('#767676', '#ffffff');
    assert.equal(normal.aa, true);
    const large = checkContrast('#949494', '#ffffff', { large: true });
    assert.equal(large.aa, true);
    assert.equal(checkContrast('#cccccc', '#ffffff').aa, false);
    assert.equal(checkContrast('#000000', '#ffffff', { level: 'AAA' }).aaa, true);
  });

  it('picks readable ink for a background', () => {
    assert.equal(readableOn('#0d1117'), '#ffffff');
    assert.equal(readableOn('#f4f5f7'), '#0b0d11');
  });

  it('nudges a colour until it clears the target ratio', () => {
    const result = ensureContrast('#7dd3c0', '#ffffff', 4.5);
    assert.ok(result.ratio >= 4.5, `${result.hex} ${result.ratio}`);
    assert.equal(result.adjusted, true);
  });

  it('reports a matrix of role pairs', () => {
    const matrix = contrastMatrix([['ink', 'surface']], { ink: { hex: '#111111' }, surface: { hex: '#ffffff' } });
    assert.equal(matrix[0].ratio, 18.88);
    assert.equal(matrix[0].aa, true);
  });

  it('mixes, lightens, and darkens', () => {
    assert.equal(mix('#000000', '#ffffff', 0.5), '#808080');
    assert.equal(lighten('#000000', 0.5), '#808080');
    assert.equal(darken('#ffffff', 0.5), '#808080');
  });

  it('computes hue distance across the wheel', () => {
    assert.equal(hueDistance(350, 10), 20);
    assert.equal(hueDistance(10, 350), 20);
    assert.equal(hueDistance(0, 180), 180);
  });
});

describe('palette audit', () => {
  it('flags pure black and cream canvases', () => {
    const audit = auditPalette([{ hex: '#000000', roles: ['canvas'] }, { hex: '#faf6ee', roles: ['canvas'] }]);
    const ids = audit.issues.map((issue) => issue.id);
    assert.ok(ids.includes('pure-black'));
    assert.ok(ids.includes('warm-cream'));
  });

  it('does not flag cream used as ink', () => {
    const audit = auditPalette([{ hex: '#faf6ee', roles: ['ink'] }, { hex: '#0d1117', roles: ['canvas'] }]);
    assert.equal(audit.issues.some((issue) => issue.id === 'warm-cream'), false);
  });

  it('flags purple dominance', () => {
    const audit = auditPalette(['#6366f1', '#8b5cf6', '#a855f7', '#7c3aed']);
    assert.ok(audit.issues.some((issue) => issue.id === 'purple-dominance'));
  });

  it('flags too many hue families', () => {
    const audit = auditPalette(['#ef4444', '#22c55e', '#2563eb', '#eab308', '#14b8a6']);
    assert.ok(audit.issues.some((issue) => issue.id === 'too-many-hues'));
  });

  it('passes a clean cool palette', () => {
    const audit = auditPalette(['#0d1117', '#14b8a6', '#e8eef6', '#9fb0c3']);
    assert.deepEqual(audit.issues, []);
    assert.equal(audit.stats.pureBlack, 0);
    assert.equal(audit.stats.cream, 0);
  });

  it('survives malformed input', () => {
    assert.deepEqual(auditPalette([null, 'nope', {}]).issues, []);
    assert.deepEqual(auditPalette(null).issues, []);
  });
});

describe('CSS output and labels', () => {
  it('maps the dominant role to --u-canvas', () => {
    const css = paletteToCss(generatePalette({ seed }));
    assert.match(css, /--u-canvas: #[0-9a-f]{6};/);
    assert.doesNotMatch(css, /--u-dominant/);
  });

  it('labels roles for humans', () => {
    assert.match(roleLabel('dominant'), /60%/);
    assert.match(roleLabel('accent'), /10%/);
    assert.equal(roleLabel('surface'), 'Surface');
    assert.equal(roleLabel('unknown'), 'unknown');
  });

  it('converts between hex and hsl', () => {
    const hsl = hexToHsl('#14b8a6');
    assert.equal(hslToHex(hsl.h, hsl.s, hsl.l), '#14b8a6');
  });
});

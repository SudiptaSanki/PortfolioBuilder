const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const repoRoot = path.resolve(__dirname, '..');

function runEsm(code) {
  const stdout = execFileSync(process.execPath, ['--input-type=module', '-e', code], {
    cwd: repoRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  return JSON.parse(stdout.trim());
}

describe('Effects Shelf & Component Options Reactivity', () => {
  it('scales shadow blur and spread accurately even when offsets use bare 0', () => {
    const out = runEsm(`
      import { scaleShadowBlur, extractShadowBlur } from './showcase/public/effects-shelf/src/core/live-tokens.js';
      const css = '.a{box-shadow:0 10px 26px -6px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.1);text-shadow:0 0 12px rgba(29,78,216,.5);filter:drop-shadow(0 6px 14px rgba(0,0,0,.35)) blur(4px)}';
      console.log(JSON.stringify({
        scaled: scaleShadowBlur(css, 2),
        blur: extractShadowBlur('0 10px 26px -6px rgba(0,0,0,.4)')
      }));
    `);
    assert.equal(out.blur, 26);
    assert.ok(out.scaled.includes('0 10px 52px -12px rgba(0,0,0,.4)'), `unexpected box-shadow: ${out.scaled}`);
    assert.ok(out.scaled.includes('text-shadow:0 0 24px rgba(29,78,216,.5)'), `unexpected text-shadow: ${out.scaled}`);
    assert.ok(out.scaled.includes('drop-shadow(0 6px 28px rgba(0,0,0,.35))'), `unexpected drop-shadow: ${out.scaled}`);
    assert.ok(out.scaled.includes('blur(8px)'), `unexpected blur(): ${out.scaled}`);
  });

  it('shortens durations when Motion speed increases and lengthens when slowed', () => {
    const out = runEsm(`
      import { scaleTimes, tuneTailwind } from './showcase/public/effects-shelf/src/core/live-tokens.js';
      const css = '.a{transition:transform 0.4s ease;animation:spin 1000ms linear infinite}';
      console.log(JSON.stringify({
        fast: scaleTimes(css, 2),
        slow: scaleTimes(css, 0.5),
        twFast: tuneTailwind('rounded-full duration-400', { rf: 0.5, spd: 2 })
      }));
    `);
    assert.ok(out.fast.includes('0.2s'), `2x speed should halve 0.4s: ${out.fast}`);
    assert.ok(out.fast.includes('500ms'), `2x speed should halve 1000ms: ${out.fast}`);
    assert.ok(out.slow.includes('0.8s'), `0.5x speed should double 0.4s: ${out.slow}`);
    assert.ok(out.slow.includes('2000ms'), `0.5x speed should double 1000ms: ${out.slow}`);
    assert.equal(out.twFast, 'rounded-[12px] duration-[200ms]');
  });

  it('scales pill radii (999px), rem/em radii, calc(), and longhand corner radii', () => {
    const out = runEsm(`
      import { scaleRadii } from './showcase/public/effects-shelf/src/core/live-tokens.js';
      const css = '.a{border-radius:999px;border-top-left-radius:1rem}.b{border-radius:calc(20px - 2px)}';
      console.log(JSON.stringify({
        zero: scaleRadii(css, 0),
        half: scaleRadii(css, 0.5),
        wide: scaleRadii(css, 1.5)
      }));
    `);
    assert.ok(out.zero.includes('border-radius:0px'));
    assert.ok(out.half.includes('border-radius:12px'));
    assert.ok(out.half.includes('border-top-left-radius:0.5rem'));
    assert.ok(out.half.includes('calc(10px - 1px)'));
    assert.ok(out.wide.includes('border-radius:999px'));
    assert.ok(out.wide.includes('border-top-left-radius:1.5rem'));
  });

  it('scales shadow alpha and injects fallback color/glow for neutral pieces', () => {
    const out = runEsm(`
      import { paletteFor, tuneCss } from './showcase/public/effects-shelf/src/core/live-tokens.js';
      const css = '.bt-push{border:1.5px solid #17191f;box-shadow:0 4px 0 #17191f}.sh{box-shadow:0 10px 26px rgba(0,0,0,0.4)}';
      const pal = paletteFor('#be123c', 100);
      const tuned = tuneCss(css, pal, { rf: 1, spd: 1, glow: 100, blur: 1, tilt: 0 }, { customColor: true, hasCanvas: false });
      console.log(JSON.stringify({ tuned, ag: pal.ag }));
    `);
    assert.ok(out.tuned.includes('#be123c'), 'custom color should tint neutral piece');
    assert.ok(out.tuned.includes('rgba(0,0,0,0.74)'), `rgba shadow alpha should increase at glow=100: ${out.tuned}`);
    assert.ok(out.ag.includes('0.85'), `glow=100 should raise accent glow alpha: ${out.ag}`);
  });

  it('achieves 100% color, radius, speed, and glow reactivity across all 7,357 Effects Shelf components', () => {
    const out = runEsm(`
      import { COMPONENTS } from './showcase/public/effects-shelf/src/families/index.js';
      import { ALL, buildCatalog, content, defaultColor } from './showcase/public/effects-shelf/src/core/engine.js';
      import { paletteFor, tuneCss, scaleRadii, scaleTimes } from './showcase/public/effects-shelf/src/core/live-tokens.js';
      buildCatalog(COMPONENTS);
      let colorDead = 0, glowDead = 0, radiusDead = 0, speedDead = 0;
      const defTune = { rf: 1, spd: 1, glow: 70, blur: 1, tilt: 0 };
      for (const m of ALL) {
        const c = content(m);
        const css = c.rawCss || '';
        const hasCanvas = /<canvas/i.test(c.html || '');
        const defCol = defaultColor(m);
        const altCol = defCol.toLowerCase() === '#be123c' ? '#0f766e' : '#be123c';
        const base = tuneCss(css, paletteFor(defCol, 70), defTune, { customColor: false, hasCanvas });
        const colored = tuneCss(css, paletteFor(altCol, 70), defTune, { customColor: true, hasCanvas });
        if (!hasCanvas && colored === base) colorDead++;
        const glowElig = /--accent-glow|--accent-soft|box-shadow|text-shadow|drop-shadow|filter\\s*:\\s*[^;}]*blur\\(/i.test(css) || hasCanvas || m.isGlow;
        if (glowElig && !hasCanvas) {
          const g100 = tuneCss(css, paletteFor(defCol, 100), { ...defTune, glow: 100 }, { customColor: false, hasCanvas });
          const g10 = tuneCss(css, paletteFor(defCol, 10), { ...defTune, glow: 10 }, { customColor: false, hasCanvas });
          if (g100 === base && g10 === base) glowDead++;
        }
        if (/border(?:-(?:top|bottom)-(?:left|right))?-radius\\s*:\\s*[^;}]*[1-9][0-9.]*(?:px|rem|em)\\b/i.test(css)) {
          if (scaleRadii(css, 0.5) === css) radiusDead++;
        }
        if (/(?:animation|transition)(?:-duration)?\\s*:\\s*[^;}]*[0-9.]+(?:ms|s)\\b/i.test(css)) {
          const s2 = scaleTimes(css, 2);
          const getSec = (str) => {
            const m1 = /(?:animation|transition)(?:-duration)?\\s*:\\s*[^;}]*?([0-9]*\\.?[0-9]+)(ms|s)\\b/i.exec(str);
            return m1 ? (m1[2].toLowerCase() === 'ms' ? parseFloat(m1[1]) / 1000 : parseFloat(m1[1])) : null;
          };
          const d1 = getSec(css), d2 = getSec(s2);
          if (!(d1 != null && d2 != null && (d1 === 0 || d2 < d1))) speedDead++;
        }
      }
      console.log(JSON.stringify({ total: ALL.length, colorDead, glowDead, radiusDead, speedDead }));
    `);
    assert.ok(out.total >= 7000, `expected 7000+ components, got ${out.total}`);
    assert.equal(out.colorDead, 0, 'every non-canvas component must respond to Color changes');
    assert.equal(out.glowDead, 0, 'every glow-eligible component must respond to Glow intensity');
    assert.equal(out.radiusDead, 0, 'every component with pixel/rem/em radius must respond to Corner radius');
    assert.equal(out.speedDead, 0, 'every animated component must speed up at 2x Motion speed');
  });

  it('defines all Page Lab accent tokens, compiles every wired family JS without syntax errors, and scopes preview CSS', () => {
    const out = runEsm(`
      import { COMPONENTS } from './showcase/public/effects-shelf/src/families/index.js';
      import { ALL, FAM, buildCatalog, content } from './showcase/public/effects-shelf/src/core/engine.js';
      import { scopeCssToRoot } from './showcase/public/effects-shelf/src/core/live-tokens.js';
      buildCatalog(COMPONENTS);
      let checked = 0;
      const bad = [];
      const seenFam = new Set();
      for (const m of ALL) {
        if (m.kind === 'gen') {
          if (seenFam.has(m.f.slug)) continue;
          seenFam.add(m.f.slug);
        }
        const c = content(m);
        if (c.js) {
          checked++;
          try { new Function('root', c.js); }
          catch (err) { bad.push(m.id + ': ' + err.message); }
        }
      }
      const scoped = scopeCssToRoot('.nv-pill{border-radius:999px}@keyframes x{from{opacity:0}to{opacity:1}}@media (max-width:600px){.nv-pill{padding:4px}}', '#pgCanvas');
      console.log(JSON.stringify({ checked, bad, scoped }));
    `);
    assert.ok(out.checked >= 50, `expected >= 50 wired JS families, got ${out.checked}`);
    assert.deepEqual(out.bad, [], `wired JS syntax errors: ${out.bad.join('; ')}`);
    assert.ok(out.scoped.includes('#pgCanvas .nv-pill{border-radius:999px}'), `missing scoped rule: ${out.scoped}`);
    assert.ok(out.scoped.includes('@keyframes x{from{opacity:0}to{opacity:1}}'), `keyframes should stay untouched: ${out.scoped}`);
    assert.ok(out.scoped.includes('@media (max-width:600px){#pgCanvas .nv-pill{padding:4px}}'), `media child should be scoped: ${out.scoped}`);

    const canvasJs = fs.readFileSync(path.join(repoRoot, 'showcase/public/effects-shelf/src/families/canvas.js'), 'utf8');
    const hoverJs = fs.readFileSync(path.join(repoRoot, 'showcase/public/effects-shelf/src/families/hover.js'), 'utf8');
    assert.ok(!/getComputedStyle\(document\.documentElement\)\.getPropertyValue\("--accent"\)/.test(canvasJs.replace(/\|\|\s*getComputedStyle\(document\.documentElement\)\.getPropertyValue\("--accent"\)/g, '')));
    assert.ok(!/getComputedStyle\(document\.documentElement\)\.getPropertyValue\("--accent"\)/.test(hoverJs.replace(/\|\|\s*getComputedStyle\(document\.documentElement\)\.getPropertyValue\("--accent"\)/g, '')));

    const composerJs = fs.readFileSync(path.join(repoRoot, 'showcase/public/effects-shelf/src/lab/composer.js'), 'utf8');
    assert.ok(composerJs.includes('--lab-accent-soft:'), 'composer must define --lab-accent-soft');
    assert.ok(composerJs.includes('--lab-accent-glow:'), 'composer must define --lab-accent-glow');
    assert.ok(composerJs.includes('--lab-accent-ink:'), 'composer must define --lab-accent-ink');

    for (const pack of ['editorial-webgl-and-layout-pack', 'ghost-type-and-blueprint-pack']) {
      const previewJs = fs.readFileSync(path.join(repoRoot, 'showcase/public/component-packs', pack, 'preview.js'), 'utf8');
      assert.ok(!previewJs.includes('mountOne(card)'), `${pack}/preview.js must pass entry, not card, to mountOne()`);
    }
  });
});

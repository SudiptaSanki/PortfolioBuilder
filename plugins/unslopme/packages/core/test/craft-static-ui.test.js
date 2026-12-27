/**
 * The four static-UI and library-motion craft rules: each fires on the defect,
 * stays quiet on the fix, and lands in the craft pass with the other six.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CRAFT_RULES, craftRuleIds, runCraftChecks } from '../rules/craft-3d-audio.js';
import { STATIC_UI_RULES, runStaticUiChecks, staticUiRuleIds } from '../rules/craft-static-ui.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadProject } from '../lib/source.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));

const check = async (sources, options) => {
  const ctx = await loadProject(sources);
  return runCraftChecks(ctx, options);
};
const ids = (findings) => findings.map((finding) => finding.id);

const HERO_WITH_EMPTY_SLOT = `<html><body><section class="hero">
  <div><h1>Send the invoice before lunch</h1><p>Built for two-person freight operators.</p></div>
  <div class="hero__media"></div>
</section></body></html>`;

describe('static UI: the rules are part of the craft pass', () => {
  it('adds four rules with unique ids to the craft set', () => {
    assert.equal(STATIC_UI_RULES.length, 4);
    assert.equal(CRAFT_RULES.length, 12);
    assert.equal(new Set(craftRuleIds()).size, 12);
    for (const id of staticUiRuleIds()) assert.ok(craftRuleIds().includes(id), `${id} is not in the craft set`);
  });

  it('runs the four on their own when asked', async () => {
    const ctx = await loadProject({ html: HERO_WITH_EMPTY_SLOT });
    const all = runStaticUiChecks(ctx);
    assert.deepEqual(ids(all), ['static-hero-no-depth']);
    const only = runStaticUiChecks(ctx, { only: ['generic-placeholder-mockup'] });
    assert.deepEqual(only, []);
  });

  it('reports a fix and evidence for every finding', async () => {
    const findings = await check({ html: HERO_WITH_EMPTY_SLOT });
    const finding = findings.find((entry) => entry.id === 'static-hero-no-depth');
    assert.ok(finding);
    assert.ok(finding.fix.length > 40);
    assert.ok(finding.evidence[0].line >= 1);
    assert.match(finding.evidence[0].file, /inline|html/);
  });
});

describe('motion-library-reduced-motion', () => {
  it('flags a Motion import with no reduced-motion path', async () => {
    const findings = await check({
      jsx: "import { motion } from 'motion/react';\nexport default function Hero() { return <motion.div animate={{ x: 100 }} />; }",
    });
    assert.ok(ids(findings).includes('motion-library-reduced-motion'));
  });

  it('flags GSAP and Lottie imports too', async () => {
    for (const source of ["import gsap from 'gsap';", "import lottie from 'lottie-web';", "const THREE = require('three');"]) {
      const findings = await check({ js: source });
      assert.ok(ids(findings).includes('motion-library-reduced-motion'), source);
    }
  });

  it('stays quiet once the project guards the motion', async () => {
    const findings = await check({
      jsx: "import { motion, useReducedMotion } from 'motion/react';\nconst reduce = useReducedMotion();",
    });
    assert.ok(!ids(findings).includes('motion-library-reduced-motion'));
  });

  it('stays quiet when the guard is a media query in the stylesheet', async () => {
    const findings = await check({
      js: "import gsap from 'gsap';",
      css: '@media (prefers-reduced-motion: reduce) { .card { transition: none; } }',
    });
    assert.ok(!ids(findings).includes('motion-library-reduced-motion'));
  });

  it('ignores a project with no animation library at all', async () => {
    const findings = await check({ html: '<html><body><h1>Plain page</h1></body></html>' });
    assert.ok(!ids(findings).includes('motion-library-reduced-motion'));
  });
});

describe('static-hero-no-depth', () => {
  it('flags an empty hero media slot', async () => {
    const findings = await check({ html: HERO_WITH_EMPTY_SLOT });
    assert.ok(ids(findings).includes('static-hero-no-depth'));
  });

  it('accepts a real image in the slot', async () => {
    const findings = await check({
      html: HERO_WITH_EMPTY_SLOT.replace('<div class="hero__media"></div>', '<div class="hero__media"><img src="/shot.webp" alt="The ledger"></div>'),
    });
    assert.ok(!ids(findings).includes('static-hero-no-depth'));
  });

  it('accepts a slot painted with a CSS background image', async () => {
    const findings = await check({
      html: HERO_WITH_EMPTY_SLOT,
      css: '.hero__media { background-image: url(/scene.webp); min-height: 420px; }',
    });
    assert.ok(!ids(findings).includes('static-hero-no-depth'));
  });

  it('leaves a text-only hero alone', async () => {
    const findings = await check({ html: '<html><body><section class="hero"><h1>Invoices that match the trip</h1></section></body></html>' });
    assert.ok(!ids(findings).includes('static-hero-no-depth'));
  });
});

describe('generic-placeholder-mockup', () => {
  it('flags a placeholder image service', async () => {
    const findings = await check({ html: '<html><body><img src="https://placehold.co/600x400" alt=""></body></html>' });
    assert.ok(ids(findings).includes('generic-placeholder-mockup'));
  });

  it('flags a browser window drawn from empty divs', async () => {
    const findings = await check({
      html: '<html><body><div class="browser-bar"><span></span><span></span><span></span></div><div class="panel"></div></body></html>',
    });
    assert.ok(ids(findings).includes('generic-placeholder-mockup'));
  });

  it('accepts the same chrome wrapped around a real screenshot', async () => {
    const findings = await check({
      html: '<html><body><div class="browser-bar"><span></span><span></span><span></span></div><img src="/app.webp" alt="The ledger"></body></html>',
    });
    assert.ok(!ids(findings).includes('generic-placeholder-mockup'));
  });

  it('leaves a real photograph alone', async () => {
    const findings = await check({ html: '<html><body><figure><img src="/studio.webp" alt="The workshop"></figure></body></html>' });
    assert.ok(!ids(findings).includes('generic-placeholder-mockup'));
  });
});

describe('missing-viewport-overflow-guard', () => {
  it('flags a fixed 1320px container with no guard', async () => {
    const findings = await check({ css: '.wrap { width: 1320px; margin: 0 auto; }' });
    assert.ok(ids(findings).includes('missing-viewport-overflow-guard'));
  });

  it('stays quiet once an overflow guard exists', async () => {
    const findings = await check({ css: '.wrap { width: 1320px; } body { overflow-x: hidden; }' });
    assert.ok(!ids(findings).includes('missing-viewport-overflow-guard'));
  });

  it('stays quiet for a fluid container', async () => {
    const findings = await check({ css: '.wrap { max-width: 1080px; width: min(100% - 2rem, 1080px); margin: 0 auto; }' });
    assert.ok(!ids(findings).includes('missing-viewport-overflow-guard'));
  });

  it('does not fire on a phone-width layout', async () => {
    const findings = await check({ css: '.card { width: 320px; }' });
    assert.ok(!ids(findings).includes('missing-viewport-overflow-guard'));
  });
});

describe('clean fixture', () => {
  it('stays clean on the reference page', async () => {
    const ctx = await loadProject(path.join(HERE, 'fixtures', 'clean-page.html'));
    assert.deepEqual(ids(runCraftChecks(ctx)), []);
  });
});

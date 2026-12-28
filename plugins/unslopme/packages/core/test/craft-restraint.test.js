/**
 * The v1.4.0 Radical Restraint & CSSOM craft rules: each fires on the defect,
 * stays quiet on the fix, and is part of the craft pass.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CRAFT_RULES, craftRuleIds, runCraftChecks } from '../rules/craft-3d-audio.js';
import { RESTRAINT_RULES, restraintRuleIds, runRestraintChecks } from '../rules/craft-restraint.js';
import { loadProject } from '../lib/source.js';
import { GATES, gateCheckIds, gateIds } from '../rules/gates.js';

const check = async (sources, options) => {
  const ctx = await loadProject(sources);
  return runCraftChecks(ctx, options);
};
const ids = (findings) => findings.map((finding) => finding.id);

const HUD_HERO = `<html><body><section class="hero">
  <p class="hero__eyebrow">NEW SEASON ARCHIVE</p>
  <h1>Field notes, 01 / 06</h1>
  <p>35.0116° N, 135.7681° E · AZ 045° · MODE // DUSK · FIG. 01</p>
  <div class="stat">04</div><div class="stat">4.8M</div><div class="stat">09</div><div class="stat">60</div>
  <span class="pill">Dawn</span><span class="pill">Noon</span><span class="pill">Golden</span>
  <span class="pill">Night</span><span class="pill">Exterior</span>
</section></body></html>`;

const QUIET_HERO = `<html><body><section class="hero">
  <h1>Objects with a past life</h1>
  <p>A small archive of things we kept and what they taught us.</p>
  <a class="btn" href="#archive">Open the archive</a>
</section></body></html>`;

describe('restraint: the v1.4.0 rules join the craft pass', () => {
  it('adds eight rules with unique ids to the craft set', () => {
    assert.equal(RESTRAINT_RULES.length, 8);
    assert.equal(new Set(restraintRuleIds()).size, 8);
    assert.equal(CRAFT_RULES.length, 20);
    assert.equal(new Set(craftRuleIds()).size, 20);
    for (const id of restraintRuleIds()) assert.ok(craftRuleIds().includes(id), `${id} is not in the craft set`);
  });

  it('runs the eight on their own when asked', async () => {
    const ctx = await loadProject({ html: HUD_HERO });
    const own = runRestraintChecks(ctx);
    assert.ok(ids(own).includes('fake-hud-telemetry'));
    const only = runRestraintChecks(ctx, { only: ['ease-in-motion'] });
    assert.deepEqual(only, []);
  });

  it('lists the restraint gate with its static and runtime halves', () => {
    assert.deepEqual(gateIds(), ['hover-delta', 'zero-cls-streaming', 'restraint-cssom']);
    const gate = GATES.find((entry) => entry.id === 'restraint-cssom');
    assert.ok(gate);
    for (const id of ['fake-hud-telemetry', 'hud-stat-strip', 'pill-wall-cluster', 'allcaps-eyebrow', 'hover-outside-hover-media', 'ease-in-motion', 'dialog-missing-overscroll', 'touch-target-undersized']) {
      assert.ok(gate.static.includes(id), `gate is missing static rule ${id}`);
    }
    for (const id of ['touch-targets', 'hover-media-query', 'ease-in-transition', 'dialog-overscroll', 'transition-timing', 'active-feedback']) {
      assert.ok(gate.runtime.includes(id), `gate is missing runtime check ${id}`);
      assert.ok(gateCheckIds().includes(id));
    }
  });

  it('every new finding carries a fix and evidence with a line number', async () => {
    const findings = await check({ html: HUD_HERO, css: '.btn:hover{color:red} .open{transition:opacity .2s ease-in} button.icon{width:24px;height:24px} dialog{display:block}' });
    for (const id of ['fake-hud-telemetry', 'hud-stat-strip', 'pill-wall-cluster', 'allcaps-eyebrow', 'hover-outside-hover-media', 'ease-in-motion', 'touch-target-undersized']) {
      const finding = findings.find((entry) => entry.id === id);
      assert.ok(finding, `expected ${id} to fire`);
      assert.ok(finding.fix.length > 40);
      assert.ok(finding.evidence[0].line >= 1);
      assert.match(finding.evidence[0].file, /inline|html|css/);
    }
  });
});

describe('fake-hud-telemetry', () => {
  it('flags coordinates, bearings, mode strings, figure labels and clocks', async () => {
    for (const snippet of [
      '<span>35.0116° N, 135.7681° E</span>',
      '<span>AZ 045°</span>',
      '<span>MODE // DUSK</span>',
      '<span>FIG. 01 SOUTH ELEVATION</span>',
      '<span>LOCAL TIME 14:32</span>',
      '<span>LAT 35.0116</span>',
    ]) {
      const findings = await check({ html: `<html><body>${snippet}</body></html>` });
      assert.ok(ids(findings).includes('fake-hud-telemetry'), snippet);
    }
  });

  it('stays quiet on a restrained hero and inside scripts', async () => {
    const findings = await check({
      html: QUIET_HERO,
      js: 'const cfg = { mode: "MODE // DUSK", coordinates: "35.0116° N" };',
    });
    assert.ok(!ids(findings).includes('fake-hud-telemetry'));
  });
});

describe('hud-stat-strip and pill-wall-cluster', () => {
  it('flags four or more numeric stat tiles in the hero', async () => {
    const findings = await check({ html: HUD_HERO });
    assert.ok(ids(findings).includes('hud-stat-strip'));
  });

  it('accepts three stat tiles', async () => {
    const html = HUD_HERO.replace('<div class="stat">04</div><div class="stat">4.8M</div><div class="stat">09</div><div class="stat">60</div>', '<div class="stat">04</div><div class="stat">4.8M</div><div class="stat">09</div>');
    const findings = await check({ html });
    assert.ok(!ids(findings).includes('hud-stat-strip'));
  });

  it('flags five or more pills in the hero but not a quiet two-link row', async () => {
    const bad = await check({ html: HUD_HERO });
    assert.ok(ids(bad).includes('pill-wall-cluster'));
    const good = await check({ html: QUIET_HERO.replace('</section>', '<a href="#one">One</a><a href="#two">Two</a></section>') });
    assert.ok(!ids(good).includes('pill-wall-cluster'));
  });

  it('flags a hero control cluster of five buttons', async () => {
    const buttons = Array.from({ length: 5 }, (_, i) => `<button>Mode ${i}</button>`).join('');
    const findings = await check({ html: `<html><body><section class="hero"><h1>Pick a view</h1><div class="hero__controls">${buttons}</div></section></body></html>` });
    assert.ok(ids(findings).includes('pill-wall-cluster'));
  });
});

describe('allcaps-eyebrow', () => {
  it('flags an ALL-CAPS eyebrow and accepts sentence case', async () => {
    const bad = await check({ html: HUD_HERO });
    assert.ok(ids(bad).includes('allcaps-eyebrow'));
    const good = await check({ html: QUIET_HERO.replace('<h1>', '<p class="hero__eyebrow">New this week</p><h1>') });
    assert.ok(!ids(good).includes('allcaps-eyebrow'));
  });
});

describe('hover-outside-hover-media', () => {
  it('flags :hover outside the hover media query', async () => {
    const findings = await check({ html: QUIET_HERO, css: '.btn:hover { background: #000; }' });
    assert.ok(ids(findings).includes('hover-outside-hover-media'));
  });

  it('accepts :hover wrapped in @media (hover: hover)', async () => {
    const findings = await check({ html: QUIET_HERO, css: '@media (hover: hover) { .btn:hover { background: #000; } } .btn:focus-visible { outline: 2px solid #000; }' });
    assert.ok(!ids(findings).includes('hover-outside-hover-media'));
  });
});

describe('ease-in-motion', () => {
  it('flags ease-in timing and scale(0) opens', async () => {
    for (const css of ['.a{transition:opacity .2s ease-in}', '.a{transition-timing-function:ease-in}', '.a{animation:in .3s ease-in}', '.a{transform:scale(0)}', '.a{scale:0}']) {
      const findings = await check({ html: QUIET_HERO, css });
      assert.ok(ids(findings).includes('ease-in-motion'), css);
    }
  });

  it('accepts ease-out, ease-in-out and scaleX(0) underline reveals', async () => {
    for (const css of ['.a{transition:opacity .2s ease-out}', '.a{transition:opacity .2s ease-in-out}', '.a{transition:transform .3s cubic-bezier(.22,1,.36,1)}', '.a::after{transform:scaleX(0)}']) {
      const findings = await check({ html: QUIET_HERO, css });
      assert.ok(!ids(findings).includes('ease-in-motion'), css);
    }
  });
});

describe('dialog-missing-overscroll', () => {
  it('flags a dialog with no overscroll containment', async () => {
    const findings = await check({ html: '<html><body><dialog id="ask">Book a slot</dialog></body></html>', css: 'dialog{padding:20px}' });
    assert.ok(ids(findings).includes('dialog-missing-overscroll'));
  });

  it('flags a role="dialog" drawer with no containment', async () => {
    const findings = await check({ html: '<html><body><aside class="drawer" role="dialog" aria-modal="true">Menu</aside></body></html>', css: '.drawer{overflow-y:auto}' });
    assert.ok(ids(findings).includes('dialog-missing-overscroll'));
  });

  it('accepts overscroll-behavior: contain and pages with no dialog at all', async () => {
    const fixed = await check({ html: '<html><body><dialog id="ask">Book</dialog></body></html>', css: 'dialog{overscroll-behavior:contain;overflow:auto}' });
    assert.ok(!ids(fixed).includes('dialog-missing-overscroll'));
    const plain = await check({ html: QUIET_HERO, css: '.btn{padding:12px}' });
    assert.ok(!ids(plain).includes('dialog-missing-overscroll'));
  });
});

describe('touch-target-undersized', () => {
  it('flags an explicitly sized button under 44px', async () => {
    const findings = await check({ html: QUIET_HERO, css: 'button.icon{width:24px;height:24px}' });
    assert.ok(ids(findings).includes('touch-target-undersized'));
  });

  it('accepts a 44px control and ignores prose links and pseudo elements', async () => {
    const findings = await check({
      html: QUIET_HERO,
      css: 'button.icon{width:44px;height:44px} a:hover{text-decoration:underline} .btn::after{width:12px;height:12px}',
    });
    assert.ok(!ids(findings).includes('touch-target-undersized'));
  });
});

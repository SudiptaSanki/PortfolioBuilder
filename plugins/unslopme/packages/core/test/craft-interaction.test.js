/**
 * The 1.3.0 interaction and streaming craft rules.
 *
 * `flat-hover-state` and `uncontained-stream` are the source-level half of the
 * hover-delta and zero-CLS gates. Each test states the defect, the fix, and the
 * false positive the rule has to avoid: a Tailwind hover utility, a dark-mode
 * class name, a container that already reserves its height.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  INTERACTION_RULES,
  interactionRuleIds,
  runInteractionChecks,
} from '../rules/craft-interaction.js';
import { CRAFT_RULES, craftRuleIds, runCraftChecks } from '../rules/craft-3d-audio.js';
import { GATES, GATE_THRESHOLDS, gateCheckIds, gateIds, gatesMarkdown, getGate } from '../rules/gates.js';
import { loadProject } from '../lib/source.js';

const check = async (sources, options) => {
  const ctx = await loadProject(sources);
  return runCraftChecks(ctx, options);
};
const ids = (findings) => findings.map((finding) => finding.id);

const DEAD_HOVER = `<html><head><style>
  .btn { background: #14b8a6; color: #04110f; }
  @media (hover: hover) { .btn:hover { cursor: pointer; } }
</style></head><body>
  <button class="btn">Send invoice</button>
  <button class="btn">Save draft</button>
  <a class="btn" href="/pricing">Pricing</a>
</body></html>`;

const LIVE_HOVER = `<html><head><style>
  .btn { background: #14b8a6; transition: transform 140ms ease; }
  .btn:hover { transform: translateY(-1px); background: #1ed3bf; }
  .btn:focus-visible { outline: 2px solid #e8eef6; }
</style></head><body>
  <button class="btn">Send invoice</button>
  <a class="btn" href="/pricing">Pricing</a>
</body></html>`;

const TAILWIND_HOVER = `<html><body>
  <button class="rounded-lg bg-teal-500 hover:bg-teal-400 focus-visible:ring-2">Send invoice</button>
  <a class="underline hover:text-teal-300" href="/pricing">Pricing</a>
</body></html>`;

const STREAM_UNCONTAINED = `<html><body>
  <div class="answer-stream" aria-live="polite"></div>
  <button class="go">Stop</button>
</body></html>`;

const STREAM_CONTAINED = `<html><head><style>
  .answer-stream { min-height: 8rem; }
</style></head><body>
  <div class="answer-stream" aria-live="polite"></div>
</body></html>`;

describe('interaction rules: the rules are part of the craft pass', () => {
  it('adds two rules with unique ids to the craft set', () => {
    assert.equal(INTERACTION_RULES.length, 2);
    assert.deepEqual(interactionRuleIds(), ['flat-hover-state', 'uncontained-stream']);
    for (const id of interactionRuleIds()) assert.ok(craftRuleIds().includes(id), `${id} is not in the craft set`);
    assert.equal(new Set(craftRuleIds()).size, CRAFT_RULES.length);
  });

  it('every rule carries a real description, a fix and a weight', () => {
    for (const rule of INTERACTION_RULES) {
      assert.ok(rule.title.length > 10);
      assert.ok(rule.description.length > 80);
      assert.ok(rule.fix.length > 40);
      assert.ok(rule.weight > 0);
      assert.ok(rule.area.length > 3);
    }
  });
});

describe('flat-hover-state', () => {
  it('flags controls whose only hover change is the cursor', async () => {
    const findings = await check({ html: DEAD_HOVER, label: 'dead.html' });
    assert.deepEqual(ids(findings), ['flat-hover-state']);
    assert.ok(findings[0].count >= 2);
    assert.match(findings[0].evidence[0].value, /hover/);
  });

  it('flags controls with no hover rule at all', async () => {
    const findings = await check({
      html: '<html><body><button>One</button><button>Two</button></body></html>',
      css: '.btn { background: #111; }',
      label: 'none.html',
    }, { only: ['flat-hover-state'] });
    assert.deepEqual(ids(findings), ['flat-hover-state']);
  });

  it('stays quiet when the hover changes something visible', async () => {
    const findings = await check({ html: LIVE_HOVER, label: 'live.html' }, { only: ['flat-hover-state'] });
    assert.deepEqual(ids(findings), []);
  });

  it('understands Tailwind hover utilities', async () => {
    const findings = await check({ html: TAILWIND_HOVER, label: 'tailwind.html' }, { only: ['flat-hover-state'] });
    assert.deepEqual(ids(findings), []);
  });

  it('does not flag a page with no interactive element', async () => {
    const findings = await check({
      html: '<html><body><h1>Harbor Ledger</h1><p>Invoices for freight.</p></body></html>',
      css: 'h1 { color: #e8eef6; }',
      label: 'text.html',
    }, { only: ['flat-hover-state'] });
    assert.deepEqual(ids(findings), []);
  });
});

describe('uncontained-stream', () => {
  it('flags a live answer container that reserves nothing', async () => {
    const findings = await check({ html: STREAM_UNCONTAINED, label: 'stream.html' }, { only: ['uncontained-stream'] });
    assert.deepEqual(ids(findings), ['uncontained-stream']);
    assert.match(findings[0].evidence[0].value, /answer-stream/);
  });

  it('stays quiet when the container has a min-height', async () => {
    const findings = await check({ html: STREAM_CONTAINED, label: 'stream.html' }, { only: ['uncontained-stream'] });
    assert.deepEqual(ids(findings), []);
  });

  it('accepts containment on the class instead of the element', async () => {
    const findings = await check({
      html: '<html><body><div class="chat-log" role="log"></div></body></html>',
      css: '.chat-log { contain: content; min-height: 240px; }',
      label: 'chat.html',
    }, { only: ['uncontained-stream'] });
    assert.deepEqual(ids(findings), []);
  });

  it('does not flag a page with no streaming region', async () => {
    const findings = await check({
      html: '<html><body><main><h1>Harbor Ledger</h1></main></body></html>',
      label: 'plain.html',
    }, { only: ['uncontained-stream'] });
    assert.deepEqual(ids(findings), []);
  });
});

describe('gates catalogue', () => {
  it('lists the gates with static and runtime halves', () => {
    assert.deepEqual(gateIds(), ['hover-delta', 'zero-cls-streaming', 'restraint-cssom']);
    for (const gate of GATES) {
      assert.ok(gate.static.length >= 1, `${gate.id} needs a static rule`);
      assert.ok(gate.runtime.length >= 1, `${gate.id} needs a runtime check`);
      assert.ok(gate.threshold.length > 30);
      assert.ok(gate.fix.length > 30);
    }
    const ids = gateCheckIds();
    for (const id of ['flat-hover-state', 'uncontained-stream', 'hover-delta', 'layout-shift', 'streaming-container', 'canvas-motion']) {
      assert.ok(ids.includes(id), `${id} missing from the gate catalogue`);
    }
    assert.equal(getGate('nope'), null);
    assert.equal(GATE_THRESHOLDS.cls, 0.1);
  });

  it('renders Markdown for MCP and the docs', () => {
    const markdown = gatesMarkdown();
    assert.match(markdown, /# The UnslopMe gates/);
    assert.match(markdown, /## Hover-Delta Gate/);
    assert.match(markdown, /## Zero-CLS Streaming & Reduced-Motion Gate/);
    assert.match(markdown, /unslopme-verify/);
  });
});

describe('interaction rules: the rule entry point', () => {
  it('runs just the two rules on demand', async () => {
    const ctx = await loadProject({ html: DEAD_HOVER, label: 'dead.html' });
    const findings = runInteractionChecks(ctx);
    assert.deepEqual(findings.map((finding) => finding.id), ['flat-hover-state']);
    assert.equal(findings[0].category, 'craft');
    assert.equal(findings[0].source, 'craft');
  });
});

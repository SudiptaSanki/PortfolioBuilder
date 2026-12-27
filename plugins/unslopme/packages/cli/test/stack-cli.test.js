/**
 * CLI: `unslopme stack` and the stack hints inside `unslopme check`.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.join(HERE, '..', 'bin', 'unslopme.js');

function cli(args, options = {}) {
  const result = spawnSync(process.execPath, [BIN, ...args], {
    cwd: options.cwd || path.join(HERE, '..'),
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '' },
  });
  return { status: result.status, stdout: result.stdout || '', stderr: result.stderr || '' };
}

function heroWithEmptySlot() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'unslopme-stack-'));
  writeFileSync(
    path.join(dir, 'index.html'),
    `<html><head><style>.hero{display:grid;grid-template-columns:1fr 1fr;gap:40px}</style></head>
<body><section class="hero"><div><h1>Send the invoice before lunch</h1></div><div class="hero__media"></div></section>
<script type="module">import { motion } from 'motion/react';</script></body></html>`,
  );
  return dir;
}

describe('cli: stack listing', () => {
  it('lists every shelf and every entry', () => {
    const result = cli(['stack']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /UNSLOPME STACK/);
    assert.match(result.stdout, /65 curated entries/);
    for (const shelf of ['MOTION AND DYNAMIC UI', 'UI SECTIONS AND COMPONENT LIBRARIES', 'TYPEFACES', 'MOCKUPS AND PRODUCT SHOTS', 'BACKGROUNDS, ICONS AND IMAGERY', 'REFERENCE AND INSPIRATION']) {
      assert.ok(result.stdout.includes(shelf), `${shelf} missing`);
    }
    assert.match(result.stdout, /npm i motion/);
    assert.match(result.stdout, /https:\/\/shots\.so/);
    assert.match(result.stdout, /Commons Clause/);
    assert.match(result.stdout, /PRACTICE/);
  });

  it('filters to one shelf', () => {
    const result = cli(['stack', 'fonts']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /2 curated entries in fonts/);
    assert.match(result.stdout, /Fontshare/);
    assert.ok(!result.stdout.includes('Motion  ·  engine'));
  });

  it('filters the listing with --query', () => {
    const result = cli(['stack', 'ui', '--query', 'marquee']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /Magic UI/);
    assert.ok(!result.stdout.includes('Accessible components copied into your repository'), 'shadcn does not match "marquee"');
    assert.match(result.stdout, /Cult UI/, 'Cult UI matches "marquee" through its use-when line');
  });

  it('drops the practice list with --no-practices', () => {
    const result = cli(['stack', 'mockups', '--no-practices']);
    assert.equal(result.status, 0);
    assert.ok(!result.stdout.includes('PRACTICE'));
  });

  it('emits JSON with every field a bot needs', () => {
    const result = cli(['stack', '--json']);
    assert.equal(result.status, 0);
    const payload = JSON.parse(result.stdout);
    assert.equal(payload.command, 'stack');
    assert.equal(payload.mode, 'list');
    assert.equal(payload.count, 65);
    assert.equal(payload.total, 65);
    assert.equal(payload.categories.length, 6);
    assert.equal(payload.libraries.length, 65);
    assert.equal(payload.practices.length, 8);
    for (const entry of payload.libraries) {
      assert.ok(entry.url.startsWith('https://'));
      assert.ok(entry.license);
      assert.ok(entry.useWhen);
    }
  });

  it('prints Markdown with --format markdown', () => {
    const result = cli(['stack', 'visuals', '--format', 'markdown']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /^# The Non-Slop Stack/);
    assert.match(result.stdout, /## Backgrounds, icons and imagery/);
  });

  it('rejects an unknown shelf with exit 2', () => {
    const result = cli(['stack', 'nonsense']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown stack category "nonsense"/);
    assert.match(result.stderr, /motion, ui, fonts, mockups, visuals, reference, all/);
  });

  it('rejects an unknown format with exit 2', () => {
    const result = cli(['stack', '--format', 'xml']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown format "xml"/);
  });
});

describe('cli: stack recommendation', () => {
  it('ranks a shelf against a brief', () => {
    const result = cli(['stack', 'ui', '--need', 'pricing section for a fintech', '--limit', '2']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /# Recommended stack — ui/);
    assert.match(result.stdout, /Oversight Supply sections/);
    assert.match(result.stdout, /Why this one: matches "pricing"/);
  });

  it('honours --framework', () => {
    const result = cli(['stack', 'motion', '--framework', 'react', '--limit', '1', '--json']);
    const payload = JSON.parse(result.stdout);
    assert.equal(payload.mode, 'recommend');
    assert.equal(payload.picks[0].items[0].id, 'motion');
  });

  it('returns the picks as JSON with a count', () => {
    const result = cli(['stack', 'mockups', '--need', 'app store screenshots', '--json']);
    const payload = JSON.parse(result.stdout);
    assert.equal(payload.mode, 'recommend');
    assert.ok(payload.count >= 1);
    assert.ok(payload.picks[0].items.some((item) => item.id === 'shipframe'));
    assert.equal(payload.practices.length, 8);
  });
});

describe('cli: stack hints in check', () => {
  it('names the tools that answer the findings', () => {
    const dir = heroWithEmptySlot();
    const result = cli(['check', dir]);
    assert.match(result.stdout, /STACK/);
    assert.match(result.stdout, /Shots/);
    assert.match(result.stdout, /https:\/\/shots\.so/);
    assert.match(result.stdout, /Full shelves: `unslopme stack`/);
  });

  it('puts the hints in the JSON summary', () => {
    const result = cli(['check', heroWithEmptySlot(), '--json']);
    const payload = JSON.parse(result.stdout);
    assert.ok(Array.isArray(payload.stack.hints));
    assert.ok(payload.stack.hints.length >= 1);
    for (const hint of payload.stack.hints) {
      assert.ok(hint.id);
      assert.ok(hint.why);
      assert.ok(hint.url.startsWith('https://'));
    }
  });

  it('lists the stack in the JSON index', () => {
    const index = JSON.parse(cli(['--json']).stdout);
    assert.equal(index.stackSkills, 65);
    assert.equal(index.stackCategories.length, 7);
    assert.ok(index.stackSkillIds.includes('motion'));
    assert.equal(index.craftRules.length, 12);
  });

  it('documents the command in the help text', () => {
    const main = cli(['help']);
    assert.match(main.stdout, /stack \[category\]/);
    assert.match(main.stdout, /unslopme 1\.3\.0/);
    const stackHelp = cli(['stack', '--help']);
    assert.match(stackHelp.stdout, /unslopme stack \[category\]/);
    assert.match(stackHelp.stdout, /--need <text>/);
    assert.match(stackHelp.stdout, /motion, ui, fonts, mockups, visuals, reference, all/);
  });
});

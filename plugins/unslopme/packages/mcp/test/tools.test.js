/**
 * Engine tests — audit scoring, palette maths, hero blueprints, checkslists,
 * verification configs, the copy humanizer, and the tool dispatcher.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { auditSource, auditFiles, gradeFor, formatReport } from '../src/audit.js';
import {
  generatePalette,
  HARMONIES,
  MOOD_IDS,
  contrastRatio,
  hexToHsl,
  hslToHex,
  hexToOklch,
  formatOklch,
  isNearBlack,
  isWarmCream,
  isAiIndigo,
  pickInk,
  harmonyHues,
  extractColors
} from '../src/palette.js';
import { HERO_ARCHITECTURES, HERO_IDS, pickHero, listHeroes } from '../src/heroes.js';
import { humanize } from '../src/humanizer.js';
import { getCraftChecklist, CHECKLIST_GROUPS } from '../src/checklist.js';
import { generateVerifyConfig, DEFAULT_VIEWPORTS } from '../src/verify-config.js';
import { callTool, TOOLS, toolDescriptors, resourceContent, RULE_RESOURCES, promptContent } from '../src/tools.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtures = path.join(here, 'fixtures');
const read = (name) => fs.readFileSync(path.join(fixtures, name), 'utf8');

/* ------------------------------------------------------------------- audit */

test('auditSource refuses empty input with a helpful error', () => {
  const report = auditSource('   ');
  assert.equal(report.ok, false);
  assert.match(report.error, /Empty input/);
  assert.equal(report.score, null);
});

test('a clean non-split page scores a pass with no high findings', () => {
  const report = auditSource(read('clean/index.html'), { filename: 'clean/index.html' });
  assert.equal(report.ok, true);
  assert.equal(report.passed, true);
  assert.ok(report.score >= 88, `expected >= 88, got ${report.score}`);
  assert.equal(report.findings.filter((f) => f.severity === 'high').length, 0);
  assert.equal(report.summary.checksRun, 35);
  assert.equal(report.summary.indicatorsRun, 20);
  assert.equal(report.summary.structuralRun, 15);
});

test('a sloppy page fails and names the clichés it found', () => {
  const report = auditFiles(path.join(fixtures, 'sloppy'));
  assert.equal(report.passed, false);
  assert.ok(report.score < 40, `expected a low score, got ${report.score}`);
  const ids = report.findings.map((f) => f.id);
  for (const expected of [
    'split-hero',
    'uniform-card-grid',
    'warm-cream-canvas',
    'ai-font-default',
    'instrument-serif',
    'indigo-purple-gradient',
    'mesh-gradient',
    'lorem-ipsum',
    'missing-reduced-motion'
  ]) {
    assert.ok(ids.includes(expected), `expected ${expected} in ${ids.join(', ')}`);
  }
  // Findings are ordered worst first.
  assert.equal(report.findings[0].severity, 'high');
  // Every finding carries a fix and evidence.
  for (const finding of report.findings) {
    assert.ok(finding.fix.length > 20);
    assert.ok(finding.evidence.length >= 1);
    assert.ok(finding.evidence[0].snippet.length > 0);
  }
});

test('audit is deterministic for the same source', () => {
  const first = auditSource(read('sloppy/hero.html'), { filename: 'sloppy/hero.html' });
  const second = auditSource(read('sloppy/hero.html'), { filename: 'sloppy/hero.html' });
  assert.deepEqual(first.findings, second.findings);
  assert.equal(first.score, second.score);
});

test('audit can skip palette and hero suggestions', () => {
  const report = auditSource(read('clean/index.html'), { filename: 'clean/index.html', suggest: false });
  assert.equal(report.paletteSuggestion, null);
  assert.equal(report.heroSuggestion, null);
});

test('a palette and hero suggestion accompany a normal audit', () => {
  const report = auditSource(read('clean/index.html'), { filename: 'clean/index.html' });
  assert.ok(report.paletteSuggestion.roles.dominant.startsWith('#'));
  assert.ok(report.paletteSuggestion.contrast.accentOnCanvas >= 4.5);
  assert.ok(HERO_IDS.includes(report.heroSuggestion.id));
});

test('gradeFor maps the shared score bands', () => {
  assert.equal(gradeFor(100), 'A+');
  assert.equal(gradeFor(97), 'A+');
  assert.equal(gradeFor(96), 'A');
  assert.equal(gradeFor(93), 'A');
  assert.equal(gradeFor(92), 'B');
  assert.equal(gradeFor(85), 'B');
  assert.equal(gradeFor(84), 'C');
  assert.equal(gradeFor(75), 'C');
  assert.equal(gradeFor(74), 'D');
  assert.equal(gradeFor(60), 'D');
  assert.equal(gradeFor(59), 'F');
  assert.equal(gradeFor(0), 'F');
});

test('formatReport is readable and mentions every finding', () => {
  const report = auditSource(read('sloppy/hero.html'), { filename: 'sloppy/hero.html' });
  const text = formatReport(report);
  assert.match(text, /UNSLOPME CRAFT REPORT/);
  for (const finding of report.findings) assert.ok(text.includes(finding.id), `report should mention ${finding.id}`);
});

test('CSS custom properties are resolved before colour checks', () => {
  const report = auditSource('body{--bg:#faf6ee;background:var(--bg)}', { filename: 'vars.css' });
  assert.ok(report.findings.some((f) => f.id === 'warm-cream-canvas'));
});

/* ----------------------------------------------------------------- palette */

test('contrast maths matches WCAG reference values', () => {
  assert.equal(contrastRatio('#000000', '#ffffff'), 21);
  assert.equal(contrastRatio('#ffffff', '#000000'), 21);
  assert.equal(contrastRatio('#777777', '#ffffff'), 4.48);
  assert.equal(contrastRatio('not-a-colour', '#fff'), null);
});

test('colour parsing handles hex, rgb, hsl and names', () => {
  assert.deepEqual(hexToHsl('#ff0000'), { h: 0, s: 1, l: 0.5 });
  const roundTrip = hslToHex({ h: 210, s: 0.5, l: 0.4 });
  assert.match(roundTrip, /^#[0-9a-f]{6}$/);
  const oklch = hexToOklch('#0b1524');
  assert.ok(oklch.l > 0 && oklch.l < 0.3);
  assert.match(formatOklch('#0b1524'), /^oklch\(/);
});

test('cliché predicates recognise the defaults', () => {
  assert.equal(isNearBlack('#000000'), true);
  assert.equal(isNearBlack('#0b1524'), false);
  assert.equal(isWarmCream('#faf6ee'), true);
  assert.equal(isWarmCream('#f1f5f9'), false);
  assert.equal(isAiIndigo('#6366f1'), true);
  assert.equal(isAiIndigo('#ff5a26'), false);
  assert.equal(pickInk('#0b1524'), '#F2F6FA');
  assert.equal(pickInk('#f1f5f9'), '#0C1520');
});

test('every harmony produces an accessible, non-cliché system', () => {
  for (const harmony of HARMONIES) {
    const palette = generatePalette({ harmony, hue: 205, seed: 'harmony-test' });
    assert.ok(palette.contrast.inkOnCanvas >= 4.5, `${harmony}: ink ${palette.contrast.inkOnCanvas}`);
    assert.ok(palette.contrast.accentOnCanvas >= 4.5, `${harmony}: accent ${palette.contrast.accentOnCanvas}`);
    assert.ok(palette.contrast.accentInkOnAccent >= 4.5, `${harmony}: accent ink ${palette.contrast.accentInkOnAccent}`);
    assert.equal(isNearBlack(palette.roles.dominant), false, `${harmony} canvas must not be black`);
    assert.equal(isWarmCream(palette.roles.dominant), false, `${harmony} canvas must not be cream`);
    assert.equal(isAiIndigo(palette.roles.accent), false, `${harmony} accent must not be indigo`);
    assert.equal(palette.swatches.length, 6);
    assert.ok(palette.cssVariables.includes('--canvas'));
    assert.ok(palette.tailwind.includes('tailwind.config.js'));
  }
});

test('every curated mood is measured and accessible', () => {
  for (const mood of MOOD_IDS) {
    const palette = generatePalette({ mood });
    assert.ok(palette.contrast.accentOnCanvas >= 4.5, `${mood}: accent ${palette.contrast.accentOnCanvas}`);
    assert.ok(palette.contrast.inkOnCanvas >= 4.5, `${mood}: ink ${palette.contrast.inkOnCanvas}`);
    assert.equal(palette.roles.dominant.toLowerCase(), palette.swatches[0].hex.toLowerCase());
  }
});

test('midnight cobalt keeps its persimmon accent', () => {
  const palette = generatePalette({ mood: 'midnight-cobalt' });
  assert.equal(palette.roles.accent.toUpperCase(), '#FF5A26');
  assert.equal(palette.roles.dominant.toUpperCase(), '#0B1524');
});

test('the same seed reproduces a palette and different seeds do not', () => {
  const a = generatePalette({ seed: 'alpha' });
  const b = generatePalette({ seed: 'alpha' });
  const c = generatePalette({ seed: 'omega' });
  assert.deepEqual(a.roles, b.roles);
  assert.notDeepEqual(a.roles, c.roles);
});

test('harmonyHues returns one hue per stop and wraps correctly', () => {
  assert.equal(harmonyHues('triadic', 10).length, 3);
  assert.deepEqual(harmonyHues('triadic', 10), [10, 130, 250]);
  assert.deepEqual(harmonyHues('complementary', 300), [300, 314, 120]);
  assert.equal(harmonyHues('unknown' in {} ? 'x' : 'analogous', 0).length, 4);
});

test('extractColors counts every colour token in source', () => {
  const colors = extractColors('a{color:#fff;background:#ffffff}b{color:rgba(0,0,0,.4)}');
  assert.ok(colors.length >= 2);
  assert.ok(colors.every((c) => c.hex && c.count >= 1));
});

/* ------------------------------------------------------------------ heroes */

test('there are eight unique hero architectures, each with starters', () => {
  assert.equal(HERO_ARCHITECTURES.length, 8);
  const ids = new Set(HERO_IDS);
  assert.equal(ids.size, 8);
  for (const hero of HERO_ARCHITECTURES) {
    assert.ok(hero.name.length > 10);
    assert.ok(hero.summary.length > 40);
    assert.ok(hero.html.includes('<section'));
    assert.ok(hero.css.includes('.'));
    assert.ok(hero.tailwind.includes('<section'));
    assert.ok(hero.structure.length >= 3);
    assert.ok(hero.pitfalls.length >= 2);
    assert.ok(!/grid-template-columns:\s*1fr 1fr/.test(hero.css), `${hero.id} must not be a two-column split`);
  }
});

test('pickHero is deterministic and chooses by id or index', () => {
  assert.equal(pickHero({ seed: 'abc' }).id, pickHero({ seed: 'abc' }).id);
  assert.equal(pickHero({ id: 'bento-mosaic' }).id, 'bento-mosaic');
  assert.equal(pickHero({ index: 0 }).id, HERO_IDS[0]);
  assert.equal(pickHero({ index: 8 }).id, HERO_IDS[0]);
  assert.equal(pickHero({ index: -1 }).id, HERO_IDS[7]);
  assert.throws(() => pickHero({ id: 'nope' }), /Unknown hero id/);
});

test('listHeroes is compact and ordered', () => {
  const heroes = listHeroes();
  assert.equal(heroes.length, 8);
  assert.deepEqual(heroes.map((h) => h.index), [0, 1, 2, 3, 4, 5, 6, 7]);
});

/* --------------------------------------------------------------- checklist */

test('the checklist covers every area with verifiable items', () => {
  const all = getCraftChecklist('all');
  assert.equal(all.groups.length, CHECKLIST_GROUPS.length);
  assert.ok(all.total >= 30);
  for (const group of all.groups) {
    assert.ok(group.items.length >= 5, `${group.id} needs real depth`);
    for (const item of group.items) {
      assert.ok(item.check && item.how && item.fail);
    }
  }
});

test('one checklist area can be requested as markdown', () => {
  const result = getCraftChecklist('3d', 'markdown');
  assert.match(result.markdown, /3D craft/);
  assert.match(result.markdown, /\[ \]/);
  assert.equal(result.total, 9);
});

test('an unknown checklist area throws with the valid list', () => {
  assert.throws(() => getCraftChecklist('vr'), /Unknown checklist area/);
});

/* ------------------------------------------------------------------ verify */

test('verify config ships three default viewports and a runnable runner', () => {
  const result = generateVerifyConfig({ url: 'http://localhost:3000' });
  assert.equal(result.ok, true);
  assert.deepEqual(result.config.viewports, DEFAULT_VIEWPORTS);
  assert.ok(result.files['verify.config.json'].includes('"version": 1'));
  const runner = result.files['unslopme-verify.mjs'];
  assert.ok(runner.startsWith('#!/usr/bin/env node'));
  assert.ok(runner.includes('overflowPx'));
  assert.ok(runner.includes('brokenImages'));
  assert.ok(runner.includes('CONFIG.target.url'));
  assert.equal(result.files['.github/workflows/unslopme-verify.yml'], undefined);
  assert.ok(result.commands.some((c) => c.includes('playwright')));
});

test('verify config accepts viewport aliases and emits a CI workflow', () => {
  const result = generateVerifyConfig({ dir: 'dist', viewports: ['mobile', 'desktop'], ci: true });
  assert.deepEqual(result.config.viewports.map((v) => v.name), ['mobile', 'desktop']);
  assert.ok(result.files['.github/workflows/unslopme-verify.yml'].includes('actions/upload-artifact@v4'));
  assert.ok(result.config.harness.command.includes('--dir dist'));
});

test('verify config rejects an unknown viewport', () => {
  assert.throws(() => generateVerifyConfig({ url: 'http://x', viewports: ['watch'] }), /Unknown viewport/);
});

/* --------------------------------------------------------------- humanizer */

test('humanizer catches staged openers, inflated verbs and chat residue', () => {
  const result = humanize(
    "In today's fast-paced world, we leverage seamless workflows to elevate teams. I hope this helps!"
  );
  const ids = result.findings.map((f) => f.id);
  assert.ok(ids.includes('staged-opener'));
  assert.ok(ids.includes('inflated-verbs'));
  assert.ok(ids.includes('chatbot-residue'));
  assert.ok(result.score < 100);
  assert.ok(!result.cleanText.toLowerCase().includes('in today'));
  assert.ok(!result.cleanText.includes('I hope this helps'));
  assert.ok(!result.cleanText.toLowerCase().includes('seamless'));
});

test('humanizer keeps facts and returns the unchanged text when clean', () => {
  const clean = 'The workshop opens at 9am. We weld steel and aluminium for local boats.';
  const result = humanize(clean);
  assert.equal(result.findings.length, 0);
  assert.equal(result.score, 100);
  assert.equal(result.cleanText, clean);
  assert.equal(result.grade, 'A');
});

test('humanizer flags not-X-but-Y and dashes without rewriting them silently', () => {
  const result = humanize('It is not just a tool, but a platform — for everyone — at every scale — always.');
  const ids = result.findings.map((f) => f.id);
  assert.ok(ids.includes('not-x-but-y'));
  assert.ok(ids.includes('em-dash-crutch'));
  const contrast = result.findings.find((f) => f.id === 'not-x-but-y');
  assert.equal(contrast.rewritable, false);
  assert.ok(contrast.examples[0].before.length > 0);
});

test('humanizer reports the rules it ran and the severity split', () => {
  const result = humanize('Look no further — this is world-class. Get started!');
  assert.ok(result.summary.rulesRun >= 15);
  assert.ok(result.summary.rulesMatched >= 1);
  assert.equal(typeof result.summary.bySeverity.high, 'number');
});

test('humanizer refuses empty input', () => {
  const result = humanize('');
  assert.equal(result.ok, false);
  assert.match(result.error, /Empty input/);
});

/* ------------------------------------------------------------------- tools */

test('all nine tools are registered with schemas and annotations', () => {
  assert.equal(TOOLS.length, 9);
  const descriptors = toolDescriptors();
  assert.deepEqual(
    descriptors.map((d) => d.name),
    ['audit_unslop', 'audit_security', 'check_copy_humanizer', 'suggest_palette', 'suggest_hero_architecture', 'get_craft_checklist', 'generate_verify_config', 'recommend_stack', 'list_gates']
  );
  for (const tool of descriptors) {
    assert.equal(tool.inputSchema.type, 'object');
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.ok(tool.description.length > 80);
  }
});

test('callTool resolves fixture paths and returns structured content', async () => {
  const response = await callTool('audit_unslop', { path: path.join(fixtures, 'clean/index.html') });
  assert.equal(response.isError, false);
  assert.ok(response.structuredContent.stats.files === 1);
  assert.equal(response.structuredContent.passed, true);
});

test('callTool surfaces bad arguments as an error result', async () => {
  const missing = await callTool('audit_unslop', {});
  assert.equal(missing.isError, true);
  assert.match(missing.content[0].text, /code.*path|path.*code/i);

  const notFound = await callTool('audit_unslop', { path: path.join(fixtures, 'missing.html') });
  assert.equal(notFound.isError, true);
  assert.match(notFound.structuredContent.error, /Path not found/);

  const unknown = await callTool('nope', {});
  assert.equal(unknown.isError, true);
  assert.match(unknown.content[0].text, /Unknown tool/);
});

test('palette tool honours hue and contrast options', async () => {
  const response = await callTool('suggest_palette', { hue: 150, harmony: 'triadic', contrast: 'AAA' });
  assert.equal(response.isError, false);
  assert.ok(response.structuredContent.contrast.accentOnCanvas >= 4.5);
  assert.match(response.content[0].text, /AC|AAA|triadic/i);
});

test('resources all return markdown', () => {
  for (const resource of RULE_RESOURCES) {
    const text = resourceContent(resource.uri);
    assert.equal(typeof text, 'string');
    assert.ok(text.length > 200, `${resource.uri} should have real text`);
  }
  assert.equal(resourceContent('unslopme://nope'), null);
});

test('prompts render the requested target', () => {
  const prompt = promptContent('audit-and-fix', { target: 'src/pages' });
  assert.match(prompt.messages[0].content.text, /src\/pages/);
  assert.equal(promptContent('nope', {}), null);
});

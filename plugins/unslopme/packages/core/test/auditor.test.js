import { describe, it, before } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { auditProject, auditContext, auditSource, auditCopy, inferPalette } from '../auditor.js';
import { loadProject, resolveTarget, createSourceFile, kindForPath, DEFAULT_IGNORE_DIRS } from '../lib/source.js';
import { formatMarkdown } from '../format/markdown.js';
import { formatTerminal, formatPlain, formatScoreBar, supportsColor } from '../format/terminal.js';
import { indicatorIds } from '../rules/slop-indicators.js';
import { readFileSync } from 'node:fs';

const FIXTURES = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
const SLOP_PAGE = readFileSync(path.join(FIXTURES, 'slop-page.html'), 'utf8');
const CLEAN_PAGE = readFileSync(path.join(FIXTURES, 'clean-page.html'), 'utf8');

function tempDir(prefix = 'unslopme-') {
  return mkdtempSync(path.join(os.tmpdir(), prefix));
}

describe('auditProject: fixtures', () => {
  it('gives a clean page 100 and a pass', async () => {
    const report = await auditProject(path.join(FIXTURES, 'clean-page.html'), { now: 0 });
    assert.equal(report.score, 100);
    assert.equal(report.grade, 'A+');
    assert.equal(report.passed, true);
    assert.deepEqual(report.findings, []);
  });

  it('catches all twenty indicators on the slop page', async () => {
    const report = await auditProject(path.join(FIXTURES, 'slop-page.html'), { now: 0 });
    const found = new Set(report.findings.map((finding) => finding.id));
    for (const id of indicatorIds()) assert.ok(found.has(id), `missing ${id}`);
    assert.ok(report.score < 40, `score ${report.score}`);
    assert.equal(report.passed, false);
  });

  it('includes copy findings with file and line evidence', async () => {
    const report = await auditProject(path.join(FIXTURES, 'slop-page.html'), { now: 0 });
    const copy = report.findings.filter((finding) => finding.source === 'copy');
    assert.ok(copy.length >= 2);
    for (const finding of copy) {
      assert.ok(finding.evidence.every((entry) => entry.file === 'slop-page.html'));
      assert.ok(finding.evidence.every((entry) => entry.line >= 1));
    }
  });

  it('reports the split hero and recommends a different architecture', async () => {
    const report = await auditProject(path.join(FIXTURES, 'slop-page.html'), { now: 0 });
    assert.equal(report.heroSuggestion.splitHero, true);
    assert.ok(report.heroSuggestion.recommended.id);
    assert.notEqual(report.heroSuggestion.detected?.id, report.heroSuggestion.recommended.id);
  });
});

describe('auditProject: input forms', () => {
  it('accepts an inline HTML string', async () => {
    const report = await auditProject('<div class="bg-black">Hello</div>', { now: 0 });
    assert.ok(report.findings.some((finding) => finding.id === 'pure-black-canvas'));
  });

  it('accepts an in-memory source bag', async () => {
    const report = await auditProject({ html: '<h1>Title</h1>', css: 'h1{letter-spacing:-0.05em}', label: 'demo' }, { now: 0 });
    assert.equal(report.target, 'demo');
    assert.ok(report.findings.some((finding) => finding.id === 'negative-kerning'));
  });

  it('audits JSX with className utilities', async () => {
    const report = await auditProject({ jsx: '<div className="bg-black"><h1 className="text-6xl tracking-tighter">Title</h1></div>' }, { now: 0 });
    const ids = report.findings.map((finding) => finding.id);
    assert.ok(ids.includes('pure-black-canvas'));
    assert.ok(ids.includes('negative-kerning'));
  });

  it('audits a TSX file in a directory', async () => {
    const dir = tempDir();
    writeFileSync(path.join(dir, 'Hero.tsx'), 'export const Hero = () => <header className="hero lg:grid-cols-2"><h1>Title</h1><img src="x.png" alt="" /></header>;\n');
    writeFileSync(path.join(dir, 'hero.css'), '.hero{display:grid;grid-template-columns:1fr 1fr}');
    const report = await auditProject(dir, { now: 0 });
    assert.ok(report.findings.some((finding) => finding.id === 'split-hero'));
  });

  it('audits a directory and its files', async () => {
    const dir = tempDir();
    writeFileSync(path.join(dir, 'index.html'), '<html><body><p>Our seamless platform ships today.</p></body></html>');
    writeFileSync(path.join(dir, 'style.css'), 'body{background:#000000}');
    writeFileSync(path.join(dir, 'app.js'), 'export const ready = true;');
    const report = await auditProject(dir, { now: 0 });
    assert.equal(report.summary.files, 3);
    assert.ok(report.findings.some((finding) => finding.id === 'pure-black-canvas'));
    assert.ok(report.findings.some((finding) => finding.id === 'inflated-lexicon'));
  });

  it('audits an empty directory as perfect', async () => {
    const dir = tempDir();
    const report = await auditProject(dir, { now: 0 });
    assert.equal(report.score, 100);
    assert.equal(report.summary.files, 0);
    assert.deepEqual(report.findings, []);
  });

  it('audits the prose when the target is a Markdown file', async () => {
    const dir = tempDir();
    const file = path.join(dir, 'notes.md');
    writeFileSync(file, '# Notes\n\nWe leverage robust solutions in order to empower teams.\n');
    const report = await auditProject(file, { now: 0 });
    assert.ok(report.findings.some((finding) => finding.id === 'inflated-lexicon'));
    assert.ok(report.findings.some((finding) => finding.id === 'wordy-phrase'));
  });

  it('does not scan Markdown prose while walking a directory', async () => {
    const dir = tempDir();
    writeFileSync(path.join(dir, 'notes.md'), 'We leverage robust solutions in order to empower teams.');
    const report = await auditProject(dir, { now: 0 });
    assert.equal(report.findings.length, 0);
  });

  it('rejects a path that does not exist', async () => {
    await assert.rejects(() => auditProject(path.join(os.tmpdir(), 'definitely-not-here-12345')), (error) => error.code === 'ENOENT');
  });

  it('skips binary and oversized files', async () => {
    const dir = tempDir();
    writeFileSync(path.join(dir, 'image.png'), Buffer.from([0, 1, 2, 3]));
    writeFileSync(path.join(dir, 'huge.css'), `body{background:#000000}\n${'/* pad */'.repeat(80_000)}`);
    const report = await auditProject(dir, { now: 0, maxFileSize: 1024 });
    assert.equal(report.summary.files, 0);
    assert.equal(report.score, 100);
  });

  it('audits an explicit file even when it is larger than the walk limit', async () => {
    const dir = tempDir();
    const file = path.join(dir, 'page.html');
    writeFileSync(file, `<html><body class="bg-black">${'<p>Text</p>'.repeat(2000)}</body></html>`);
    const report = await auditProject(file, { now: 0, maxFileSize: 1024 });
    assert.equal(report.summary.files, 1);
    assert.ok(report.findings.some((finding) => finding.id === 'pure-black-canvas'));
  });

  it('accepts ignoreDirs as an array', async () => {
    const dir = tempDir();
    mkdirSync(path.join(dir, 'legacy'), { recursive: true });
    writeFileSync(path.join(dir, 'legacy', 'page.html'), '<body class="bg-black"></body>');
    const report = await auditProject(dir, { now: 0, ignoreDirs: ['legacy'] });
    assert.equal(report.summary.files, 0);
  });

  it('ignores node_modules by default', async () => {
    const dir = tempDir();
    mkdirSync(path.join(dir, 'node_modules', 'bad'), { recursive: true });
    writeFileSync(path.join(dir, 'node_modules', 'bad', 'index.css'), 'body{background:#000000}');
    const report = await auditProject(dir, { now: 0 });
    assert.equal(report.summary.files, 0);
  });

  it('reports truncation when the file cap is reached', async () => {
    const dir = tempDir();
    for (let index = 0; index < 5; index += 1) writeFileSync(path.join(dir, `page-${index}.html`), '<p>Text</p>');
    const report = await auditProject(dir, { now: 0, maxFiles: 2 });
    assert.equal(report.summary.truncated, true);
  });
});

describe('auditProject: options', () => {
  it('honours the threshold', async () => {
    const low = await auditProject(SLOP_PAGE, { threshold: 0, now: 0 });
    assert.equal(low.passed, true);
    const high = await auditProject(CLEAN_PAGE, { threshold: 100, now: 0 });
    assert.equal(high.passed, true);
  });

  it('can skip copy, craft, palette, and hero', async () => {
    const report = await auditProject(SLOP_PAGE, { copy: false, craft: false, palette: false, hero: false, now: 0 });
    assert.equal(report.paletteSuggestion, null);
    assert.equal(report.heroSuggestion, null);
    assert.equal(report.findings.some((finding) => finding.source === 'copy'), false);
  });

  it('supports only and ignore for design indicators', async () => {
    const only = await auditProject(SLOP_PAGE, { only: ['split-hero'], copy: false, craft: false, now: 0 });
    assert.deepEqual(only.findings.map((finding) => finding.id), ['split-hero']);
    const ignore = await auditProject(SLOP_PAGE, { ignore: ['split-hero'], copy: false, craft: false, now: 0 });
    assert.equal(ignore.findings.some((finding) => finding.id === 'split-hero'), false);
  });

  it('is deterministic apart from the timestamp', async () => {
    const a = await auditProject(SLOP_PAGE, { now: 0 });
    const b = await auditProject(SLOP_PAGE, { now: 0 });
    assert.equal(a.score, b.score);
    assert.deepEqual(a.findings.map((finding) => finding.id), b.findings.map((finding) => finding.id));
    assert.equal(a.generatedAt, b.generatedAt);
  });

  it('audits a context directly', async () => {
    const ctx = await loadProject(CLEAN_PAGE);
    const report = auditContext(ctx, { now: 0 });
    assert.equal(report.score, 100);
    assert.equal(report.targetKind, 'inline');
  });
});

describe('report shape', () => {
  let report;
  before(async () => {
    report = await auditProject(SLOP_PAGE, { now: 0 });
  });

  it('has stable top-level fields', () => {
    for (const key of ['tool', 'version', 'schemaVersion', 'target', 'targetKind', 'generatedAt', 'score', 'grade', 'passed', 'threshold', 'summary', 'findings', 'paletteSuggestion', 'heroSuggestion', 'stats']) {
      assert.ok(key in report, key);
    }
    assert.equal(report.tool, 'unslopme');
    assert.equal(report.schemaVersion, 1);
    assert.equal(report.generatedAt, new Date(0).toISOString());
  });

  it('summarises by severity, category, and source', () => {
    assert.equal(report.summary.findings, report.findings.length);
    assert.equal(
      Object.values(report.summary.bySeverity).reduce((sum, value) => sum + value, 0),
      report.findings.length,
    );
    assert.ok(report.summary.bySource.design >= 1);
    assert.ok(report.summary.bySource.copy >= 1);
  });

  it('provides a palette suggestion that passes AA', () => {
    const suggestion = report.paletteSuggestion;
    assert.ok(suggestion.reason.length > 20);
    assert.ok(suggestion.detected.length > 0);
    assert.ok(suggestion.palette.roles.dominant);
    assert.match(suggestion.palette.css, /--u-canvas/);
    assert.ok(suggestion.palette.contrast.every((pair) => pair.aa));
  });

  it('recommends a hero with a blueprint', () => {
    const hero = report.heroSuggestion;
    assert.ok(hero.recommended.name);
    assert.ok(hero.recommended.blueprint.notes.length >= 2);
    assert.ok(hero.reason.length > 10);
  });

  it('serialises to JSON without functions or cycles', () => {
    const json = JSON.stringify(report);
    assert.ok(json.length > 500);
    const parsed = JSON.parse(json);
    assert.equal(parsed.score, report.score);
  });
});

describe('formatters', () => {
  it('renders a Markdown report', async () => {
    const report = await auditProject(SLOP_PAGE, { now: 0 });
    const markdown = formatMarkdown(report);
    assert.match(markdown, /^# UnslopMe audit:/);
    assert.match(markdown, /## Findings/);
    assert.match(markdown, /\| # \| Indicator \|/);
    assert.match(markdown, /\*\*Fix:\*\*/);
    assert.match(markdown, /## Palette suggestion/);
    assert.match(markdown, /## Hero suggestion/);
    assert.match(markdown, /## Next steps/);
  });

  it('renders Markdown for a clean report', async () => {
    const report = await auditProject(CLEAN_PAGE, { now: 0 });
    const markdown = formatMarkdown(report);
    assert.match(markdown, /No slop indicators were found/);
    assert.match(markdown, /PASS/);
  });

  it('renders a colourless terminal report', async () => {
    const report = await auditProject(SLOP_PAGE, { now: 0 });
    const text = formatTerminal(report, { color: false });
    assert.doesNotMatch(text, /\u001b\[/);
    assert.match(text, /FAIL/);
    assert.match(text, /Top fix/);
  });

  it('renders colours when asked', async () => {
    const report = await auditProject(SLOP_PAGE, { now: 0 });
    const text = formatTerminal(report, { color: true });
    assert.match(text, /\u001b\[/);
  });

  it('prints every fix in verbose mode', async () => {
    const report = await auditProject(SLOP_PAGE, { now: 0 });
    const text = formatTerminal(report, { color: false, verbose: true });
    assert.match(text, /fix/);
    assert.doesNotMatch(text, /Run with --verbose/);
  });

  it('formats a score bar of the requested width', () => {
    for (const score of [0, 25, 50, 99, 100]) {
      assert.equal(formatScoreBar(score).length, 20);
    }
    assert.equal(formatScoreBar(100), '█'.repeat(20));
    assert.equal(formatScoreBar(0), '░'.repeat(20));
  });

  it('formatPlain matches the colourless terminal output', async () => {
    const report = await auditProject(CLEAN_PAGE, { now: 0 });
    assert.equal(formatPlain(report), formatTerminal(report, { color: false }));
  });

  it('exposes a colour support probe', () => {
    assert.equal(typeof supportsColor(), 'boolean');
  });
});

describe('auditCopy wrapper', () => {
  it('audits prose', () => {
    const audit = auditCopy('We leverage robust solutions in order to empower teams.');
    assert.ok(audit.score < 100);
    assert.ok(audit.findings.length >= 1);
  });
});

describe('source helpers', () => {
  it('maps extensions to kinds', () => {
    assert.equal(kindForPath('index.html'), 'markup');
    assert.equal(kindForPath('styles.scss'), 'style');
    assert.equal(kindForPath('app.tsx'), 'component');
    assert.equal(kindForPath('readme.md'), 'doc');
    assert.equal(kindForPath('image.png'), null);
  });

  it('creates source files with line indexes', () => {
    const file = createSourceFile({ relPath: 'a.css', content: 'a{}\nb{}' });
    assert.equal(file.kind, 'style');
    assert.deepEqual(file.lineStarts, [0, 4]);
  });

  it('resolves inline markup and rejects prose that is not markup', async () => {
    const resolved = await resolveTarget('<h1>Title</h1>');
    assert.equal(resolved.kind, 'inline');
    await assert.rejects(() => resolveTarget('just some words'), (error) => error.code === 'ENOENT');
  });

  it('lists the default ignore directories', () => {
    for (const name of ['node_modules', '.git', 'dist', 'build', 'coverage']) {
      assert.ok(DEFAULT_IGNORE_DIRS.has(name), name);
    }
  });

  it('infers the interface palette from CSS variables', async () => {
    const ctx = await loadProject({ html: '<p>Text</p>', css: ':root{--u-canvas:#0d1117;--u-ink:#e8eef6;--u-accent:#14b8a6} body{background:var(--u-canvas);color:var(--u-ink)}' });
    const detected = inferPalette(ctx);
    const hexes = detected.map((entry) => entry.hex);
    assert.ok(hexes.includes('#0d1117'));
    assert.ok(hexes.includes('#14b8a6'));
  });
});

describe('auditSource alias', () => {
  it('returns the same report as auditProject', async () => {
    const report = await auditSource(CLEAN_PAGE, { now: 0 });
    assert.equal(report.score, 100);
  });
});

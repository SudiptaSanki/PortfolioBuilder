import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.join(HERE, '..', 'bin', 'unslopme.js');
const FIXTURES = path.join(HERE, '..', '..', 'core', 'test', 'fixtures');
const CLEAN = path.join(FIXTURES, 'clean-page.html');
const SLOP = path.join(FIXTURES, 'slop-page.html');
const ROOT = path.join(HERE, '..');

function tempDir(prefix = 'unslopme-cli-') {
  return mkdtempSync(path.join(os.tmpdir(), prefix));
}

function cli(args, options = {}) {
  const result = spawnSync(process.execPath, [BIN, ...args], {
    cwd: options.cwd || ROOT,
    encoding: 'utf8',
    input: options.input,
    env: { ...process.env, NO_COLOR: '1', FORCE_COLOR: '' },
  });
  return { status: result.status, stdout: result.stdout || '', stderr: result.stderr || '' };
}

function json(result) {
  return JSON.parse(result.stdout);
}

const copyText = "We're excited to announce our seamless, robust, and cutting-edge platform — it's a testament to our journey — and it will elevate your workflow.";

describe('cli: basics', () => {
  it('prints the version', () => {
    const result = cli(['--version']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /^unslopme 1\.3\.0/);
  });

  it('prints help with no arguments', () => {
    const result = cli([]);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /Usage:/);
    assert.match(result.stdout, /Commands:/);
  });

  it('prints help for a command', () => {
    const result = cli(['audit', '--help']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /unslopme audit/);
    assert.match(result.stdout, /--threshold/);
  });

  it('prints main help for the help command', () => {
    const result = cli(['help']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /Commands:/);
  });

  it('rejects an unknown command with exit 2', () => {
    const result = cli(['wat']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /unknown command/);
  });

  it('describes itself as JSON with --json and no command', () => {
    const result = cli(['--json']);
    assert.equal(result.status, 0);
    const payload = json(result);
    assert.equal(payload.name, 'unslopme');
    assert.equal(payload.indicators.length, 20);
    assert.equal(payload.heroes.length, 8);
    assert.equal(payload.harmonies.length, 7);
    assert.ok(payload.commands.includes('audit'));
    assert.ok(payload.initTargets.includes('all'));
  });

  it('rejects an unknown indicator id', () => {
    const result = cli(['audit', CLEAN, '--only', 'nope']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown indicator/);
  });

  it('rejects an out-of-range threshold', () => {
    const result = cli(['audit', CLEAN, '--threshold', '200']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Threshold must be/);
  });

  it('rejects an unknown option with exit 2', () => {
    const result = cli(['audit', '--nope']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown option --nope/);
  });

  it('rejects a missing option value with exit 2', () => {
    const result = cli(['palette', '--harmony']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /needs a value/);
  });
});

describe('cli: init', () => {
  it('writes the cursor rule by default', () => {
    const dir = tempDir();
    const result = cli(['init', '--dir', dir]);
    assert.equal(result.status, 0);
    const file = path.join(dir, '.cursor', 'rules', 'unslopme.mdc');
    assert.ok(existsSync(file));
    const content = readFileSync(file, 'utf8');
    assert.match(content, /^---\n/);
    assert.match(content, /alwaysApply: true/);
    assert.match(content, /The 20 AI-slop indicators/);
    assert.match(content, /Eight non-split hero architectures|Hero architectures/);
    assert.match(result.stdout, /created/);
  });

  it('writes all four targets with --target all', () => {
    const dir = tempDir();
    const result = cli(['init', '--target', 'all', '--dir', dir]);
    assert.equal(result.status, 0);
    for (const relative of [
      '.cursor/rules/unslopme.mdc',
      '.claude/skills/unslopme/SKILL.md',
      '.windsurf/rules/unslopme.md',
      '.github/copilot-instructions.md',
    ]) {
      assert.ok(existsSync(path.join(dir, relative)), relative);
    }
    const claude = readFileSync(path.join(dir, '.claude/skills/unslopme/SKILL.md'), 'utf8');
    assert.match(claude, /^---\nname: unslopme/);
    const windsurf = readFileSync(path.join(dir, '.windsurf/rules/unslopme.md'), 'utf8');
    assert.match(windsurf, /trigger: always_on/);
  });

  it('skips existing files unless --force is given', () => {
    const dir = tempDir();
    cli(['init', '--target', 'vscode', '--dir', dir]);
    const file = path.join(dir, '.github/copilot-instructions.md');
    const before = readFileSync(file, 'utf8');
    const second = cli(['init', '--target', 'vscode', '--dir', dir]);
    assert.equal(second.status, 0);
    assert.match(second.stdout, /skipped/);
    assert.equal(readFileSync(file, 'utf8'), before);
    const forced = cli(['init', '--target', 'vscode', '--dir', dir, '--force']);
    assert.match(forced.stdout, /overwritten/);
  });

  it('does not write in dry-run mode', () => {
    const dir = tempDir();
    const result = cli(['init', '--target', 'all', '--dir', dir, '--dry-run']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /would-create/);
    assert.equal(existsSync(path.join(dir, '.cursor')), false);
  });

  it('returns machine-readable JSON', () => {
    const dir = tempDir();
    const result = cli(['init', '--target', 'all', '--dir', dir, '--json']);
    assert.equal(result.status, 0);
    const payload = json(result);
    assert.equal(payload.ok, true);
    assert.equal(payload.files.length, 4);
    assert.ok(payload.files.every((file) => file.status === 'created'));
    assert.ok(payload.files.every((file) => file.bytes > 1000));
  });

  it('rejects an unknown target', () => {
    const result = cli(['init', '--target', 'emacs']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown target/);
  });
});

describe('cli: audit', () => {
  it('passes a clean page', () => {
    const result = cli(['audit', CLEAN]);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /100\/100/);
    assert.match(result.stdout, /PASS/);
  });

  it('fails a slop page with exit 1', () => {
    const result = cli(['audit', SLOP]);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /FAIL/);
    assert.match(result.stdout, /Split|split/);
  });

  it('emits a JSON report', () => {
    const result = cli(['audit', SLOP, '--json']);
    assert.equal(result.status, 1);
    const report = json(result);
    assert.equal(report.tool, 'unslopme');
    assert.ok(report.score < 40);
    assert.ok(Array.isArray(report.findings));
    assert.ok(report.paletteSuggestion.palette.roles.dominant);
  });

  it('emits JSON via --format json', () => {
    const result = cli(['audit', CLEAN, '--format', 'json']);
    assert.equal(result.status, 0);
    assert.equal(json(result).score, 100);
  });

  it('emits a Markdown report', () => {
    const result = cli(['audit', SLOP, '--format', 'markdown']);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /^# UnslopMe audit:/);
    assert.match(result.stdout, /## Findings/);
  });

  it('rejects an unknown format', () => {
    const result = cli(['audit', CLEAN, '--format', 'html']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown format/);
  });

  it('honours --only', () => {
    const result = cli(['audit', SLOP, '--json', '--only', 'split-hero', '--no-copy', '--no-craft']);
    const report = json(result);
    assert.deepEqual(report.findings.map((finding) => finding.id), ['split-hero']);
  });

  it('honours --ignore', () => {
    const result = cli(['audit', SLOP, '--json', '--ignore', 'split-hero']);
    assert.equal(json(result).findings.some((finding) => finding.id === 'split-hero'), false);
  });

  it('honours --threshold', () => {
    const result = cli(['audit', SLOP, '--threshold', '0']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /PASS/);
  });

  it('writes the report to a file with --output', () => {
    const dir = tempDir();
    const out = path.join(dir, 'report.md');
    const result = cli(['audit', SLOP, '--format', 'markdown', '--output', out]);
    assert.equal(result.status, 1);
    assert.ok(existsSync(out));
    assert.match(readFileSync(out, 'utf8'), /# UnslopMe audit/);
    assert.match(result.stdout, /Report written/);
  });

  it('rejects a missing path with exit 2', () => {
    const result = cli(['audit', path.join(os.tmpdir(), 'no-such-dir-abc')]);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /No such file or directory/);
  });

  it('is quiet with --quiet', () => {
    const result = cli(['audit', CLEAN, '--quiet']);
    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), '');
  });

  it('audits a directory', () => {
    const dir = tempDir();
    writeFileSync(path.join(dir, 'index.html'), '<html><body><p>Our seamless platform ships today.</p></body></html>');
    const result = cli(['audit', dir, '--json']);
    assert.equal(result.status, 0);
    const report = json(result);
    assert.ok(report.summary.files >= 1);
    assert.ok(report.findings.some((finding) => finding.id === 'inflated-lexicon'));
  });

  it('reads .unslopme.json for defaults', () => {
    const dir = tempDir();
    writeFileSync(path.join(dir, 'index.html'), '<body class="bg-black"><p>Text</p></body>');
    writeFileSync(path.join(dir, '.unslopme.json'), JSON.stringify({ threshold: 0 }));
    const result = cli(['audit', '.'], { cwd: dir });
    assert.equal(result.status, 0);
    assert.match(result.stdout, /PASS/);
  });
});

describe('cli: copy', () => {
  it('flags slop prose and exits 1 below the threshold', () => {
    const dir = tempDir();
    const file = path.join(dir, 'copy.txt');
    writeFileSync(file, copyText);
    const result = cli(['copy', file, '--threshold', '99']);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /FAIL/);
    assert.match(result.stdout, /Inflated vocabulary/);
  });

  it('passes clean prose', () => {
    const dir = tempDir();
    const file = path.join(dir, 'copy.txt');
    writeFileSync(file, 'Import a manifest, check the rate, then send the invoice.');
    const result = cli(['copy', file]);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /No AI-prose tells/);
  });

  it('emits JSON', () => {
    const dir = tempDir();
    const file = path.join(dir, 'copy.txt');
    writeFileSync(file, copyText);
    const result = cli(['copy', file, '--json']);
    const audit = json(result);
    assert.ok(audit.findings.some((finding) => finding.id === 'inflated-lexicon'));
    assert.ok(audit.stats.words > 10);
  });

  it('prints a rewrite with --fix', () => {
    const dir = tempDir();
    const file = path.join(dir, 'copy.txt');
    writeFileSync(file, copyText);
    const result = cli(['copy', file, '--fix']);
    assert.match(result.stdout, /Rewrite/);
    assert.match(result.stdout, /smooth/);
    assert.doesNotMatch(result.stdout.split('Rewrite')[1] || '', /—/);
  });

  it('rewrites the file with --write', () => {
    const dir = tempDir();
    const file = path.join(dir, 'copy.txt');
    writeFileSync(file, copyText);
    const result = cli(['copy', file, '--write']);
    const after = readFileSync(file, 'utf8');
    assert.notEqual(after, copyText);
    assert.doesNotMatch(after, /—/);
    assert.match(result.stdout, /written to/);
  });

  it('reads stdin with -', () => {
    const result = cli(['copy', '-', '--json'], { input: copyText });
    const audit = json(result);
    assert.ok(audit.findings.length >= 1);
  });

  it('rejects a missing file with exit 2', () => {
    const result = cli(['copy', path.join(os.tmpdir(), 'missing-copy-file.txt')]);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /No such file/);
  });

  it('rejects a missing argument', () => {
    const result = cli(['copy']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /needs a file/);
  });

  it('rejects --write for stdin', () => {
    const result = cli(['copy', '-', '--write'], { input: copyText });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /real file/);
  });
});

describe('cli: palette', () => {
  it('prints a palette with roles and CSS', () => {
    const result = cli(['palette']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /60-30-10/);
    assert.match(result.stdout, /Contrast/);
    assert.match(result.stdout, /:root \{/);
  });

  it('emits JSON', () => {
    const result = cli(['palette', '--harmony', 'triadic', '--seed', '#14B8A6', '--json']);
    assert.equal(result.status, 0);
    const palette = json(result);
    assert.equal(palette.harmony, 'triadic');
    assert.ok(palette.roles.dominant.hex);
    assert.equal(palette.split.dominant, 60);
    assert.ok(palette.contrast.every((pair) => pair.aa));
  });

  it('rejects an unknown harmony', () => {
    const result = cli(['palette', '--harmony', 'rainbow']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown harmony/);
  });

  it('rejects an unknown mode', () => {
    const result = cli(['palette', '--mode', 'sepia']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown mode/);
  });

  it('supports light mode', () => {
    const result = cli(['palette', '--mode', 'light', '--json']);
    assert.equal(json(result).mode, 'light');
  });

  it('lists the curated palettes', () => {
    const result = cli(['palette', '--list']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /obsidian-teal/);
    assert.match(result.stdout, /signal-clay/);
  });

  it('prints a curated palette by id', () => {
    const result = cli(['palette', '--curated', 'obsidian-teal']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /Obsidian Teal/);
  });

  it('rejects an unknown curated id', () => {
    const result = cli(['palette', '--curated', 'nope']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown curated palette/);
  });

  it('prints only CSS with --css', () => {
    const result = cli(['palette', '--css']);
    assert.equal(result.status, 0);
    assert.match(result.stdout.trim(), /^:root \{/);
    assert.doesNotMatch(result.stdout, /Contrast/);
  });
});

describe('cli: hero', () => {
  it('lists the eight architectures', () => {
    const result = cli(['hero']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /Eight non-split hero architectures/);
    for (const id of ['full-bleed-stage', 'top-band-filmstrip', 'bento-mosaic', 'floating-monolith', 'editorial-panorama', 'diagonal-staircase', 'index-directory', 'accordion-bands']) {
      assert.match(result.stdout, new RegExp(id));
    }
  });

  it('emits JSON for a pick', () => {
    const result = cli(['hero', '--pick', 'bento-mosaic', '--json']);
    assert.equal(result.status, 0);
    const hero = json(result);
    assert.equal(hero.id, 'bento-mosaic');
    assert.match(hero.html, /<section class="u-hero/);
    assert.ok(hero.blueprint.notes.length >= 2);
  });

  it('picks by index', () => {
    const result = cli(['hero', '--pick', '3', '--part', 'html']);
    assert.equal(result.status, 0);
    assert.match(result.stdout.trim(), /^<section class="u-hero u-hero--bento"/);
  });

  it('prints only CSS with --part css', () => {
    const result = cli(['hero', '--pick', 'bento-mosaic', '--part', 'css']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /\.u-hero--bento/);
    assert.doesNotMatch(result.stdout, /<section/);
  });

  it('prints the blueprint only', () => {
    const result = cli(['hero', '--pick', 'bento-mosaic', '--part', 'blueprint']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /Blueprint/);
    assert.doesNotMatch(result.stdout, /<section/);
  });

  it('is deterministic when picking with a seed', () => {
    const a = cli(['hero', '--pick', '--seed', 'harbor', '--json']);
    const b = cli(['hero', '--pick', '--seed', 'harbor', '--json']);
    assert.equal(json(a).id, json(b).id);
  });

  it('rejects an unknown hero', () => {
    const result = cli(['hero', '--pick', 'nope']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown hero/);
  });

  it('rejects an unknown part', () => {
    const result = cli(['hero', '--pick', 'bento-mosaic', '--part', 'js']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown part/);
  });

  it('lists JSON with --list --json', () => {
    const result = cli(['hero', '--list', '--json']);
    assert.equal(result.status, 0);
    assert.equal(json(result).length, 8);
  });
});

describe('cli: package metadata', () => {
  it('declares the binary and node engine', () => {
    const pkg = JSON.parse(readFileSync(path.join(HERE, '..', 'package.json'), 'utf8'));
    assert.equal(pkg.bin.unslopme, 'bin/unslopme.js');
    assert.equal(pkg.type, 'module');
    assert.equal(pkg.engines.node, '>=18');
    assert.ok(pkg.dependencies['@unslopme/core']);
  });

  it('ships an executable with a shebang', () => {
    const bin = readFileSync(BIN, 'utf8');
    assert.match(bin, /^#!\/usr\/bin\/env node/);
  });

  it('creates the init target directory when needed', () => {
    const dir = tempDir();
    const result = cli(['init', '--target', 'windsurf', '--dir', path.join(dir, 'nested', 'project')]);
    assert.equal(result.status, 0);
    assert.ok(existsSync(path.join(dir, 'nested', 'project', '.windsurf', 'rules', 'unslopme.md')));
  });

  it('has a config reader that ignores invalid JSON', () => {
    const dir = tempDir();
    mkdirSync(path.join(dir, 'src'), { recursive: true });
    writeFileSync(path.join(dir, '.unslopme.json'), '{not json');
    writeFileSync(path.join(dir, 'src', 'index.html'), '<p>Text</p>');
    const result = cli(['audit', 'src'], { cwd: dir });
    assert.equal(result.status, 0);
    assert.match(result.stderr, /not valid JSON/);
  });
});

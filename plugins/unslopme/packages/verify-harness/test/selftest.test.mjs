/**
 * Integration self-test.
 *
 * Runs the real CLI in headless Chromium against the two built-in sample
 * pages and asserts that:
 *   · clean.html passes every error-level check at all three viewports,
 *   · broken.html fails the checks it was built to fail.
 *
 * The browser library is resolved the same way the CLI resolves it, so export
 * UNSLOPME_MODULE_PATHS (and PLAYWRIGHT_BROWSERS_PATH) when Playwright or
 * Puppeteer lives outside this package.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, existsSync, statSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PKG_ROOT = path.resolve(HERE, '..');
const CLI = path.join(PKG_ROOT, 'bin', 'unslopme-verify.js');
const SAMPLES = path.join(PKG_ROOT, 'src', 'samples');

const RUN_TIMEOUT = 300000;

function runCli(args) {
  const result = spawnSync(process.execPath, [CLI, ...args], {
    encoding: 'utf8',
    timeout: RUN_TIMEOUT,
    env: process.env
  });
  return result;
}

function runJson(args) {
  const result = runCli(args);
  let report = null;
  try {
    report = JSON.parse(result.stdout);
  } catch {
    assert.fail(`CLI did not print JSON.\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`);
  }
  return { result, report };
}

function checksByViewport(report) {
  const map = {};
  for (const viewport of report.viewports) {
    map[viewport.name] = {};
    for (const check of viewport.checks) map[viewport.name][check.id] = check;
  }
  return map;
}

const screenshotsDir = mkdtempSync(path.join(os.tmpdir(), 'unslopme-verify-shots-'));

test('clean sample page passes every check in headless Chromium', () => {
  const { result, report } = runJson([
    '--dir',
    SAMPLES,
    '--entry',
    'clean.html',
    '--json',
    '--screenshots',
    screenshotsDir
  ]);

  assert.equal(result.status, 0, `expected exit 0, got ${result.status}\n${result.stderr}`);
  assert.equal(report.passed, true);
  assert.equal(report.summary.errors, 0, JSON.stringify(report.failures, null, 2));
  assert.equal(report.summary.warnings, 0, JSON.stringify(report.warnings, null, 2));
  assert.equal(report.summary.viewports, 3);

  assert.deepEqual(
    report.viewports.map((v) => [v.name, v.width, v.height]),
    [
      ['desktop', 1440, 900],
      ['mobile', 390, 844],
      ['landscape', 844, 390]
    ]
  );

  const byViewport = checksByViewport(report);
  const expectedPasses = [
    'horizontal-overflow',
    'broken-images',
    'empty-svg',
    'clipped-controls',
    'document-structure',
    'contrast',
    'reduced-motion',
    'focus-visible',
    'dead-controls',
    'modal-escape',
    'console-errors',
    'page-errors',
    'failed-requests',
    'layout-shift',
    'streaming-container',
    'hover-delta'
  ];
  for (const viewport of ['desktop', 'mobile', 'landscape']) {
    for (const id of expectedPasses) {
      const check = byViewport[viewport][id];
      assert.ok(check, `${viewport} is missing check ${id}`);
      assert.equal(check.status, 'pass', `${viewport}/${id}: ${check.message}`);
    }
  }

  // Every interactive control that was exercised actually responded.
  const dead = byViewport.mobile['dead-controls'];
  assert.match(dead.message, /controls responded to click/);
  // The dialog opened and closed on Escape.
  assert.match(byViewport.mobile['modal-escape'].message, /closed on Escape/);

  assert.equal(report.engine && typeof report.engine.name, 'string');
  assert.ok(['playwright', 'puppeteer'].includes(report.engine.kind));
});

test('clean sample screenshots are written for all three viewports', () => {
  for (const name of ['desktop', 'mobile', 'landscape']) {
    const file = path.join(screenshotsDir, `${name}.png`);
    assert.ok(existsSync(file), `missing screenshot ${file}`);
    const info = statSync(file);
    assert.ok(info.size > 2000, `${name}.png is only ${info.size} bytes`);
  }
  rmSync(screenshotsDir, { recursive: true, force: true });
});

test('gate sample fails the hover, streaming and canvas checks', () => {
  const { result, report } = runJson([
    '--dir',
    SAMPLES,
    '--entry',
    'gates.html',
    '--viewports',
    '390x844',
    '--json'
  ]);

  assert.equal(result.status, 1, `expected exit 1, got ${result.status}\n${result.stderr}`);
  assert.equal(report.passed, false);
  const checks = checksByViewport(report).mobile;
  assert.equal(checks['hover-delta'].status, 'fail', checks['hover-delta'].message);
  assert.match(checks['hover-delta'].message, /identical at rest/);
  assert.equal(checks['streaming-container'].status, 'fail', checks['streaming-container'].message);
  assert.equal(checks['canvas-motion'].status, 'fail', checks['canvas-motion'].message);
  assert.match(checks['canvas-motion'].message, /kept drawing/);
});

test('broken sample page fails the checks it was built to fail', () => {
  const { result, report } = runJson([
    '--dir',
    SAMPLES,
    '--entry',
    'broken.html',
    '--json'
  ]);

  assert.equal(result.status, 1, `expected exit 1, got ${result.status}\n${result.stderr}`);
  assert.equal(report.passed, false);
  assert.ok(report.summary.errors >= 15, `expected many errors, got ${report.summary.errors}`);

  const byViewport = checksByViewport(report);

  const mustFailEverywhere = [
    'broken-images',
    'empty-svg',
    'clipped-controls',
    'contrast',
    'reduced-motion',
    'dead-controls',
    'modal-escape',
    'console-errors',
    'page-errors'
  ];
  for (const viewport of ['desktop', 'mobile', 'landscape']) {
    for (const id of mustFailEverywhere) {
      const check = byViewport[viewport][id];
      assert.ok(check, `${viewport} is missing check ${id}`);
      assert.equal(check.status, 'fail', `${viewport}/${id} should fail: ${check.message}`);
    }
  }

  // Overflow appears only where the 1200px artwork cannot fit.
  assert.equal(byViewport.desktop['horizontal-overflow'].status, 'pass');
  for (const viewport of ['mobile', 'landscape']) {
    const check = byViewport[viewport]['horizontal-overflow'];
    assert.equal(check.status, 'fail', `${viewport}/horizontal-overflow should fail`);
    assert.ok(check.details && check.details.docWidth > check.details.viewportWidth);
    assert.ok(check.details.offenders.length > 0, 'overflow should name the offending element');
  }

  // Soft findings stay warnings.
  for (const viewport of ['desktop', 'mobile', 'landscape']) {
    assert.equal(byViewport[viewport]['document-structure'].status, 'warn');
    assert.equal(byViewport[viewport]['focus-visible'].status, 'warn');
    assert.equal(byViewport[viewport]['failed-requests'].status, 'warn');
  }

  // Machine-readable failures carry enough context to auto-fix.
  assert.ok(report.failures.length > 0);
  for (const failure of report.failures) {
    assert.ok(failure.viewport, 'failure has no viewport');
    assert.ok(failure.id, 'failure has no check id');
    assert.ok(typeof failure.message === 'string' && failure.message.length > 0);
  }
  assert.ok(report.fixHints.length > 0, 'report should carry fix hints');
});

test('--strict turns warnings into a failing exit code', () => {
  const { result, report } = runJson([
    '--dir',
    SAMPLES,
    '--entry',
    'broken.html',
    '--json',
    '--strict',
    '--viewports',
    '390x844',
    '--max-controls',
    '4'
  ]);
  assert.equal(report.passed, false);
  assert.equal(result.status, 1);
  assert.ok(report.summary.warnings > 0);
  assert.equal(report.viewports.length, 1);
  assert.equal(report.viewports[0].name, 'mobile');
});

test('the same page produces the same verdict on the other engine', () => {
  if (!process.env.UNSLOPME_SECOND_ENGINE) {
    return; // opt-in: set UNSLOPME_SECOND_ENGINE=playwright|puppeteer
  }
  const { result, report } = runJson([
    '--dir',
    SAMPLES,
    '--entry',
    'broken.html',
    '--json',
    '--engine',
    process.env.UNSLOPME_SECOND_ENGINE,
    '--viewports',
    '390x844'
  ]);
  assert.equal(result.status, 1);
  assert.equal(report.engine.name, process.env.UNSLOPME_SECOND_ENGINE);
  const byViewport = checksByViewport(report);
  assert.equal(byViewport.mobile['horizontal-overflow'].status, 'fail');
  assert.equal(byViewport.mobile['broken-images'].status, 'fail');
  assert.equal(byViewport.mobile['modal-escape'].status, 'fail');
});

test('CLI rejects a missing target and unknown flags', () => {
  const noTarget = runCli(['--json']);
  assert.equal(noTarget.status, 2);
  assert.match(noTarget.stderr, /--url|--dir/);

  const badFlag = runCli(['--nonsense']);
  assert.equal(badFlag.status, 2);

  const badDir = runCli(['--dir', path.join(SAMPLES, 'does-not-exist'), '--json']);
  assert.equal(badDir.status, 2);
});

test('--help and --version print without a browser', () => {
  const help = runCli(['--help']);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /unslopme-verify/);
  assert.match(help.stdout, /--dir/);

  const version = runCli(['--version']);
  assert.equal(version.status, 0);
  assert.match(version.stdout.trim(), /^\d+\.\d+\.\d+$/);
});

/**
 * CLI: `audit --security`, the security summary in a normal audit, and `check`.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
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

function riskyProject() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'unslopme-cli-sec-'));
  writeFileSync(
    path.join(dir, 'index.html'),
    `<html><head><link href="https://fonts.googleapis.com/css2?family=Inter" rel="stylesheet"></head>
<body><form><input type="email" name="email"><input type="tel" name="phone"></form>
<div class="chat"><textarea placeholder="Ask"></textarea></div></body></html>`,
  );
  writeFileSync(path.join(dir, 'app.js'), "const key = '" + ['AIzaSyD', '1234567890abcdefghijklmnopqrstuv'].join('-') + "';\nfetch('/api/chat');\n");
  writeFileSync(path.join(dir, 'vercel.json'), '{ "builds": [] }');
  return dir;
}

function allDefectsProject() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'unslopme-cli-sec-all-'));
  writeFileSync(
    path.join(dir, 'index.html'),
    `<html><head><link href="https://fonts.googleapis.com/css2?family=Inter" rel="stylesheet"></head>
<body><h1>Storytime for kids</h1><form><input type="email" name="email"><input type="tel" name="phone"></form>
<div class="chat"><textarea placeholder="Ask"></textarea></div></body></html>`,
  );
  writeFileSync(
    path.join(dir, 'app.js'),
    "const supabase = createClient('https://abcd.supabase.co', 'anon');\n" +
      "const gemini = 'AIzaSyD-1234567890abcdefghijklmnopqrstuv';\n" +
      "fetch('/api/chat');\nconst s = await navigator.mediaDevices.getUserMedia({ video: true });\nconst f = await startFaceScan(s);\n",
  );
  mkdirSync(path.join(dir, 'api'), { recursive: true });
  writeFileSync(path.join(dir, 'api', 'otp.js'), "export default async function handler(req, res) { res.end('sent'); }\n");
  writeFileSync(path.join(dir, 'vercel.json'), '{ "builds": [] }\n');
  return dir;
}

function safeProject() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'unslopme-cli-sec-ok-'));
  writeFileSync(
    path.join(dir, 'index.html'),
    `<html><body><form><input type="email" name="email"><label><input type="checkbox" name="sms"> I agree to receive text messages. Message and data rates may apply. Reply STOP to opt out.</label><input type="tel" name="phone"></form>
<footer><a href="/privacy">Privacy policy</a></footer></body></html>`,
  );
  writeFileSync(path.join(dir, 'app.js'), 'export const ready = true;\n');
  return dir;
}

describe('cli: audit --security', () => {
  it('prints the ten-point table and fails on a risky project', () => {
    const dir = riskyProject();
    const result = cli(['audit', '--security', dir]);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /UNSLOPME SECURITY & PRIVACY AUDIT/);
    assert.match(result.stdout, /Provider key exposed/);
    assert.match(result.stdout, /FIX/);
    assert.match(result.stdout, /FAIL/);
    for (const index of ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10']) {
      assert.ok(result.stdout.includes(index), `row ${index} missing`);
    }
  });

  it('passes a project with the controls in place', () => {
    const result = cli(['audit', '--security', safeProject()]);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /PASS/);
    assert.match(result.stdout, /0 of 10 checks failed/);
  });

  it('emits the security report as JSON', () => {
    const result = cli(['audit', '--security', riskyProject(), '--json']);
    assert.equal(result.status, 1);
    const report = JSON.parse(result.stdout);
    assert.equal(report.report, 'security');
    assert.equal(report.points.length, 10);
    assert.ok(report.summary.failedIds.includes('frontend-api-key-leak'));
    assert.ok(report.summary.failedIds.includes('third-party-font-cdn'));
    assert.ok(Array.isArray(report.findings));
    assert.equal(report.findings.length, report.summary.failed);
  });

  it('emits Markdown with --format markdown', () => {
    const result = cli(['audit', '--security', riskyProject(), '--format', 'markdown']);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /^# UnslopMe security audit:/);
    assert.match(result.stdout, /\| # \| Check \| Status \|/);
  });

  it('writes the security report to a file', () => {
    const dir = riskyProject();
    const outPath = path.join(dir, 'security.md');
    const result = cli(['audit', '--security', dir, '--format', 'markdown', '--output', outPath]);
    assert.equal(result.status, 1);
    assert.ok(existsSync(outPath));
    assert.match(readFileSync(outPath, 'utf8'), /UnslopMe security audit/);
    assert.match(result.stdout, /Report written/);
  });

  it('filters with --only and accepts security ids', () => {
    const result = cli(['audit', '--security', riskyProject(), '--json', '--only', 'frontend-api-key-leak']);
    const report = JSON.parse(result.stdout);
    assert.deepEqual(
      report.points.map((point) => point.id),
      ['frontend-api-key-leak'],
    );
    assert.equal(report.summary.failed, 1);
  });

  it('rejects an unknown id', () => {
    const result = cli(['audit', '--security', riskyProject(), '--only', 'not-a-rule']);
    assert.equal(result.status, 2);
    assert.match(result.stderr, /Unknown indicator/);
  });
});

describe('cli: all ten rules through one command', () => {
  it('reports ten failures, one per rule, with evidence', () => {
    const result = cli(['audit', '--security', allDefectsProject(), '--json']);
    assert.equal(result.status, 1);
    const report = JSON.parse(result.stdout);
    assert.equal(report.summary.failed, 10, report.summary.failedIds.join(','));
    assert.equal(report.summary.failedIds.length, 10);
    for (const id of [
      'missing-privacy-policy',
      'frontend-api-key-leak',
      'third-party-font-cdn',
      'sms-missing-consent',
      'supabase-open-rls',
      'coppa-age-gate',
      'unthrottled-auth-sms',
      'missing-spend-cap-hint',
      'biometric-consent',
      'chatbot-policy-disclaimer',
    ]) {
      const point = report.points.find((entry) => entry.id === id);
      assert.equal(point.status, 'fail', id);
      assert.ok(point.evidence.length >= 1, `${id} needs evidence`);
      assert.ok(point.evidence[0].line >= 1, `${id} needs a line`);
    }
    assert.match(result.stderr || '', /^$/);
  });

  it('prints every rule in the terminal table with a fix', () => {
    const result = cli(['audit', '--security', allDefectsProject()]);
    assert.equal(result.status, 1);
    for (const index of ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10']) {
      assert.ok(result.stdout.includes(index), `row ${index}`);
    }
    assert.equal((result.stdout.match(/FAIL/g) || []).length >= 10, true);
    assert.match(result.stdout, /FIX/);
  });
});

describe('cli: the security summary in a normal audit', () => {
  it('adds a security block to the JSON report', () => {
    const result = cli(['audit', riskyProject(), '--json']);
    const report = JSON.parse(result.stdout);
    assert.ok(report.security, 'security summary missing');
    assert.equal(report.security.points, 10);
    assert.ok(report.security.failed >= 3);
    assert.ok(report.findings.some((finding) => finding.source === 'security'));
  });

  it('drops the security pass with --no-security', () => {
    const result = cli(['audit', riskyProject(), '--json', '--no-security']);
    const report = JSON.parse(result.stdout);
    assert.equal(report.security, null);
    assert.equal(
      report.findings.some((finding) => finding.source === 'security'),
      false,
    );
  });

  it('prints the security line under the terminal report', () => {
    const result = cli(['audit', riskyProject()]);
    assert.match(result.stdout, /security \d+ of 10 checks failed/);
    assert.match(result.stdout, /unslopme audit --security/);
  });

  it('lists the security rules in the JSON index', () => {
    const result = cli(['--json']);
    const index = JSON.parse(result.stdout);
    assert.equal(index.securityRules.length, 10);
    assert.ok(index.securityRules.includes('missing-privacy-policy'));
  });
});

describe('cli: check', () => {
  it('prints one line per pass and the overall verdict', () => {
    const result = cli(['check', safeProject()]);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /UNSLOPME CHECK/);
    assert.match(result.stdout, /design/);
    assert.match(result.stdout, /copy/);
    assert.match(result.stdout, /craft/);
    assert.match(result.stdout, /security/);
    assert.match(result.stdout, /PASS {2}overall/);
  });

  it('fails when the security audit fails', () => {
    const result = cli(['check', riskyProject()]);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /FAIL {2}overall/);
    assert.match(result.stdout, /security: /);
  });

  it('emits a JSON summary', () => {
    const result = cli(['check', riskyProject(), '--json']);
    assert.equal(result.status, 1);
    const payload = JSON.parse(result.stdout);
    assert.equal(payload.command, 'check');
    assert.ok(payload.passes.security.failed >= 3);
    assert.equal(payload.passes.security.points, 10);
    assert.equal(payload.overall.passed, false);
    assert.ok(payload.files >= 1);
  });

  it('reports a clean project as a pass', () => {
    const result = cli(['check', path.join(HERE, '..', '..', 'core', 'test', 'fixtures', 'clean-page.html'), '--json']);
    const payload = JSON.parse(result.stdout);
    assert.equal(payload.overall.passed, true);
    assert.equal(payload.passes.security.failed, 0);
  });

  it('is documented in the help text', () => {
    const main = cli(['help']);
    assert.match(main.stdout, /check \[path\]/);
    const auditHelp = cli(['audit', '--help']);
    assert.match(auditHelp.stdout, /--security/);
    const checkHelp = cli(['check', '--help']);
    assert.match(checkHelp.stdout, /unslopme check/);
  });
});

/**
 * The 10-point security and privacy audit in the MCP package, the
 * `audit_security` tool, its resource, and parity with `@unslopme/core`.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  SECURITY_CHECKS,
  SECURITY_CHECK_IDS,
  getSecurityCheck,
  securityChecklist,
  runSecurityAudit,
  auditSecuritySource,
  auditSecurityTarget,
  formatSecurityReport
} from '../src/security.js';
import { callTool, resourceContent, RULE_RESOURCES } from '../src/tools.js';

const docs = (files) => files.map(([filename, text]) => ({ text, filename }));

const SAMPLES = {
  'missing-privacy-policy': {
    broken: docs([['index.html', '<html><body><form><input type="email" name="email"></form></body></html>']]),
    fixed: docs([['index.html', '<html><body><form><input type="email" name="email"></form><a href="/privacy">Privacy</a></body></html>']])
  },
  'frontend-api-key-leak': {
    broken: docs([['app.js', 'const k = "AIzaSyD-1234567890abcdefghijklmnopqrstuv";\n']]),
    fixed: docs([['app.js', 'const k = process.env.GEMINI_API_KEY;\n']])
  },
  'third-party-font-cdn': {
    broken: docs([['index.html', '<html><head><link href="https://fonts.googleapis.com/css2?family=Inter" rel="stylesheet"></head></html>']]),
    fixed: docs([['index.html', '<html><head><style>@font-face{src:url("/f/inter.woff2")}</style></head></html>']])
  },
  'sms-missing-consent': {
    broken: docs([['signup.html', '<html><body><form><input type="tel" name="phone"></form></body></html>']]),
    fixed: docs([
      ['signup.html', '<html><body><form><input type="tel" name="phone"><p>I agree to receive recurring automated text messages. Message and data rates may apply. Reply STOP to opt out.</p></form></body></html>']
    ])
  },
  'supabase-open-rls': {
    broken: docs([['app.js', "import { createClient } from '@supabase/supabase-js';\ncreateClient('https://abcd.supabase.co', 'anon');\n"]]),
    fixed: docs([
      ['app.js', "import { createClient } from '@supabase/supabase-js';\ncreateClient('https://abcd.supabase.co', 'anon');\n"],
      ['supabase/migrations/001.sql', 'alter table notes enable row level security;\ncreate policy "own" on notes for select using (auth.uid() = user_id);\n']
    ])
  },
  'coppa-age-gate': {
    broken: docs([['index.html', '<html><body><h1>Storytime for kids</h1><form><input type="email"></form></body></html>']]),
    fixed: docs([['index.html', '<html><body><h1>Storytime for kids</h1><form><p>Parental consent is required under COPPA.</p><input type="email"></form></body></html>']])
  },
  'unthrottled-auth-sms': {
    broken: docs([['api/otp.js', "export default async function handler(req, res) { res.end('sent'); }\n"]]),
    fixed: docs([['api/otp.js', "import rateLimit from './rl.js';\nconst limiter = rateLimit({ max: 5 });\nexport default async function handler(req, res) { res.end('sent'); }\n"]])
  },
  'missing-spend-cap-hint': {
    broken: docs([['vercel.json', '{ "builds": [] }\n']]),
    fixed: docs([['vercel.json', '{ "budget": { "limit": 20 }, "functions": { "maxDuration": 10 } }\n']])
  },
  'biometric-consent': {
    broken: docs([['verify.js', 'const s = await navigator.mediaDevices.getUserMedia({video:true});\nconst f = await startFaceScan(s);\n']]),
    fixed: docs([['verify.js', '// biometric consent notice: the face scan runs on device\nconst s = await navigator.mediaDevices.getUserMedia({video:true});\nconst f = await startFaceScan(s);\n']])
  },
  'chatbot-policy-disclaimer': {
    broken: docs([
      ['index.html', '<html><body><div class="chat-shell"><textarea placeholder="Ask"></textarea></div></body></html>'],
      ['chat.js', "fetch('/api/chat', { method: 'POST' });\n"]
    ]),
    fixed: docs([
      ['index.html', '<html><body><div class="chat-shell"><textarea placeholder="Ask"></textarea><p>Automated assistant. Answers may be inaccurate.</p></div></body></html>'],
      ['chat.js', "fetch('/api/chat', { method: 'POST' });\n"]
    ])
  }
};

const statusOf = (report, id) => report.points.find((point) => point.id === id)?.status;

/* ------------------------------------------------------------------ checks */

test('there are ten checks with the ids from the brief', () => {
  assert.equal(SECURITY_CHECKS.length, 10);
  assert.deepEqual(SECURITY_CHECK_IDS, [
    'missing-privacy-policy',
    'frontend-api-key-leak',
    'third-party-font-cdn',
    'sms-missing-consent',
    'supabase-open-rls',
    'coppa-age-gate',
    'unthrottled-auth-sms',
    'missing-spend-cap-hint',
    'biometric-consent',
    'chatbot-policy-disclaimer'
  ]);
  assert.equal(getSecurityCheck('biometric-consent').index, 9);
  assert.equal(getSecurityCheck('nope'), null);
  const rows = securityChecklist();
  assert.equal(rows.length, 10);
  for (const row of rows) {
    assert.ok(row.fix.length > 40, row.id);
    assert.ok(row.exposure.length > 20, row.id);
  }
});

for (const [id, sample] of Object.entries(SAMPLES)) {
  test(`${id} fails on the defect`, () => {
    const report = runSecurityAudit(sample.broken);
    const point = report.points.find((entry) => entry.id === id);
    assert.equal(point.status, 'fail', `${id} should fail`);
    assert.ok(point.evidence.length >= 1, `${id} needs evidence`);
    assert.ok(point.evidence[0].file);
    assert.ok(point.evidence[0].line >= 1);
  });

  test(`${id} passes once the control is in place`, () => {
    const report = runSecurityAudit(sample.fixed);
    assert.equal(statusOf(report, id), 'pass', `${id} should pass`);
  });
}

test('a page with no surface is marked not applicable, not passing', () => {
  const report = runSecurityAudit(docs([['index.html', '<html><body><h1>Landing page</h1></body></html>']]));
  assert.equal(report.summary.failed, 0);
  assert.ok(report.summary.notApplicable >= 7);
  assert.equal(statusOf(report, 'missing-privacy-policy'), 'n/a');
  assert.match(report.points.find((point) => point.id === 'missing-privacy-policy').reason, /No /);
  assert.equal(report.score, 100);
});

test('all ten fail together and the report scores them', () => {
  const all = Object.values(SAMPLES).flatMap((sample) => sample.broken);
  const report = runSecurityAudit(all);
  assert.equal(report.summary.failed, 10, report.summary.failedIds.join(','));
  assert.equal(report.passed, false);
  assert.ok(report.summary.critical >= 1);
  assert.ok(report.score < 60, `score ${report.score}`);
  assert.equal(report.topFixes.length, 5);
  assert.equal(report.summary.passed + report.summary.failed + report.summary.notApplicable, 10);
});

test('the report is stable JSON', () => {
  const a = runSecurityAudit(SAMPLES['sms-missing-consent'].broken);
  const b = runSecurityAudit(SAMPLES['sms-missing-consent'].broken);
  assert.equal(a.score, b.score);
  assert.deepEqual(a.points.map((p) => p.status), b.points.map((p) => p.status));
  assert.doesNotThrow(() => JSON.parse(JSON.stringify(a)));
  for (const key of ['ok', 'score', 'grade', 'passed', 'points', 'summary', 'stats']) assert.ok(key in a, key);
});

test('empty input is refused with a readable error', () => {
  const report = auditSecuritySource('   ');
  assert.equal(report.ok, false);
  assert.match(report.error, /Empty input/);
  assert.equal(report.score, null);
});

test('auditSecurityTarget reads a directory, a file and an object', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'unslopme-mcp-sec-'));
  fs.writeFileSync(path.join(dir, 'index.html'), '<html><body><form><input type="tel" name="phone"></form></body></html>');
  fs.writeFileSync(path.join(dir, 'vercel.json'), '{ "builds": [] }');
  const fromDir = auditSecurityTarget(dir);
  assert.ok(fromDir.summary.failed >= 2);
  assert.equal(fromDir.stats.root, path.resolve(dir));
  const fromFile = auditSecurityTarget(path.join(dir, 'index.html'));
  assert.equal(fromFile.summary.failed, 2); // privacy + sms
  const fromObject = auditSecurityTarget({ files: [{ path: 'index.html', content: '<form><input type="tel" name="p"></form>' }] });
  assert.ok(fromObject.summary.failed >= 2);
});

test('formatSecurityReport renders a table, fixes and not-applicable rows', () => {
  const report = runSecurityAudit(SAMPLES['frontend-api-key-leak'].broken);
  const text = formatSecurityReport(report);
  assert.match(text, /^# Security and privacy audit/);
  assert.match(text, /\| # \| Check \| Status \|/);
  assert.match(text, /## Fixes/);
  assert.match(text, /## Not applicable/);
});

/* -------------------------------------------------------------------- tool */

test('audit_security is registered and returns markdown plus structure', async () => {
  const result = await callTool('audit_security', {
    code: '<html><body><form><input type="tel" name="phone"></form></body></html>',
    filename: 'signup.html'
  });
  assert.equal(result.isError, false);
  assert.match(result.content[0].text, /UnslopMe security audit/);
  assert.match(result.content[0].text, /Phone field without SMS consent/);
  const structured = result.structuredContent;
  assert.equal(structured.points.length, 10);
  assert.ok(structured.summary.failedIds.includes('sms-missing-consent'));
});

test('audit_security accepts a path and a json format', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'unslopme-mcp-tool-'));
  fs.writeFileSync(path.join(dir, 'app.js'), 'const k = "sk-proj-abcdefghijklmnopqrstuvwxyz123456";\n');
  const result = await callTool('audit_security', { path: dir, format: 'json' });
  assert.equal(result.isError, false);
  assert.match(result.content[0].text, /"score"/);
  assert.ok(result.structuredContent.summary.failedIds.includes('frontend-api-key-leak'));
});

test('audit_security needs code or path', async () => {
  const result = await callTool('audit_security', {});
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /code|path/);
});

test('the security rules are published as an MCP resource', () => {
  assert.ok(RULE_RESOURCES.some((resource) => resource.uri === 'unslopme://rules/security'));
  const text = resourceContent('unslopme://rules/security');
  assert.match(text, /10-point security and privacy audit/);
  for (const check of SECURITY_CHECKS) assert.ok(text.includes(check.title), check.id);
  assert.equal(resourceContent('unslopme://rules/nope'), null);
});

/* ------------------------------------------------------------------ parity */

test('the MCP engine and the core engine agree on all ten statuses', async () => {
  const { auditSecurity } = await import('../../core/auditor.js');
  const files = Object.values(SAMPLES).flatMap((sample) => sample.broken.map((doc) => ({ path: doc.filename, content: doc.text })));
  const target = { label: 'parity', files };
  const core = await auditSecurity(target, { now: 0 });
  const mcp = auditSecurityTarget({ files: files.map((file) => ({ path: file.path, content: file.content })) });
  assert.deepEqual(
    mcp.points.map((point) => [point.id, point.status]),
    core.points.map((point) => [point.id, point.status])
  );
  // Evidence caps differ slightly per surface, so the scores can differ by a
  // point or two; the ten verdicts are what has to agree.
  assert.ok(Math.abs(mcp.score - core.score) <= 3, `mcp ${mcp.score} vs core ${core.score}`);
});

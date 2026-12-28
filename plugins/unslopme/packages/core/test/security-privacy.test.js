/**
 * The 10-point security and privacy audit.
 *
 * One block per point: the defect fails, the fix passes, and a project without
 * the surface is marked not applicable. The last blocks cover the report shape,
 * the filters, the formatters and the integration with `auditProject`.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { auditProject, auditSecurity } from '../auditor.js';
import {
  SECURITY_POINTS,
  securityRuleIds,
  getSecurityPoint,
  listSecurityPoints,
  runSecurityChecks,
  auditSecurityContext,
  summarizeSecurity,
} from '../rules/security-privacy.js';
import { formatSecurityTerminal, formatSecurityMarkdown, formatSecuritySummary } from '../format/security.js';
import { loadProject } from '../lib/source.js';

const project = (files) => ({ label: 'memory', files });

const SAMPLES = {
  'missing-privacy-policy': {
    broken: project([
      { path: 'index.html', content: '<html><body><form action="/signup"><input type="email" name="email"><button>Join</button></form></body></html>' },
    ]),
    fixed: project([
      {
        path: 'index.html',
        content:
          '<html><body><form action="/signup"><input type="email" name="email"></form><footer><a href="/privacy">Privacy policy</a></footer></body></html>',
      },
    ]),
  },
  'frontend-api-key-leak': {
    broken: project([{ path: 'app.js', content: 'const key = "' + ['AIzaSyD', '1234567890abcdefghijklmnopqrstuv'].join('-') + '";\nexport default key;\n' }]),
    fixed: project([{ path: 'app.js', content: 'const key = process.env.GEMINI_API_KEY;\nexport default key;\n' }]),
  },
  'third-party-font-cdn': {
    broken: project([
      { path: 'index.html', content: '<html><head><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap" rel="stylesheet"></head><body></body></html>' },
    ]),
    fixed: project([
      {
        path: 'index.html',
        content: '<html><head><style>@font-face{font-family:Inter;src:url("/fonts/inter.woff2") format("woff2")}</style></head><body></body></html>',
      },
    ]),
  },
  'sms-missing-consent': {
    broken: project([
      { path: 'signup.html', content: '<html><body><form><label>Phone</label><input type="tel" name="phone"><button>Text me a code</button></form></body></html>' },
    ]),
    fixed: project([
      {
        path: 'signup.html',
        content:
          '<html><body><form><label>Phone</label><input type="tel" name="phone"><label><input type="checkbox" name="sms_consent"> I agree to receive recurring automated text messages. Message and data rates may apply. Reply STOP to opt out.</label><button>Text me a code</button></form></body></html>',
      },
    ]),
  },
  'supabase-open-rls': {
    broken: project([
      {
        path: 'app.js',
        content: "import { createClient } from '@supabase/supabase-js';\nexport const db = createClient('https://abcd1234.supabase.co', 'anon');\nexport const rows = () => db.from('notes').select('*');\n",
      },
    ]),
    fixed: project([
      {
        path: 'app.js',
        content: "import { createClient } from '@supabase/supabase-js';\nexport const db = createClient('https://abcd1234.supabase.co', 'anon');\nexport const rows = () => db.from('notes').select('*');\n",
      },
      {
        path: 'supabase/migrations/001_notes.sql',
        content: 'alter table notes enable row level security;\ncreate policy "own rows" on notes for select using (auth.uid() = user_id);\n',
      },
    ]),
  },
  'coppa-age-gate': {
    broken: project([
      {
        path: 'index.html',
        content: '<html><body><h1>Storytime for kids</h1><p>Bedtime stories for little ones.</p><form><input type="email" name="email"></form></body></html>',
      },
    ]),
    fixed: project([
      {
        path: 'index.html',
        content:
          '<html><body><h1>Storytime for kids</h1><form><label>Year of birth</label><input type="number" name="birth_year"><p>Under 13 needs a parent or guardian to approve this account under COPPA.</p><input type="email" name="email"></form></body></html>',
      },
    ]),
  },
  'unthrottled-auth-sms': {
    broken: project([{ path: 'api/otp.js', content: "export default async function handler(req, res) {\n  res.end('sent');\n}\n" }]),
    fixed: project([
      {
        path: 'api/otp.js',
        content: "import rateLimit from './rate-limit.js';\nexport const limiter = rateLimit({ max: 5, window: '1h' });\nexport default async function handler(req, res) {\n  res.end('sent');\n}\n",
      },
    ]),
  },
  'missing-spend-cap-hint': {
    broken: project([{ path: 'vercel.json', content: '{ "builds": [{ "src": "api/*.js" }] }\n' }]),
    fixed: project([{ path: 'vercel.json', content: '{ "builds": [], "budget": { "limit": 20 }, "functions": { "api/*.js": { "maxDuration": 10 } } }\n' }]),
  },
  'biometric-consent': {
    broken: project([
      {
        path: 'verify.js',
        content: "const stream = await navigator.mediaDevices.getUserMedia({ video: true });\nconst scan = await startFaceScan(stream);\n",
      },
    ]),
    fixed: project([
      {
        path: 'verify.js',
        content:
          "// Consent screen: this biometric consent notice explains that the face scan runs on device\nconst consent = await showConsentScreen('We do not store your face image.');\nconst stream = await navigator.mediaDevices.getUserMedia({ video: true });\nconst scan = await startFaceScan(stream);\n",
      },
    ]),
  },
  'chatbot-policy-disclaimer': {
    broken: project([
      {
        path: 'index.html',
        content: '<html><body><div class="chat-shell"><textarea placeholder="Ask us anything"></textarea></div></body></html>',
      },
      { path: 'chat.js', content: "export const ask = (q) => fetch('/api/chat', { method: 'POST', body: q });\n" },
    ]),
    fixed: project([
      {
        path: 'index.html',
        content:
          '<html><body><div class="chat-shell"><textarea placeholder="Ask us anything"></textarea><p class="chat-note">Automated assistant. Answers may be inaccurate; policies in the help centre apply.</p></div></body></html>',
      },
      { path: 'chat.js', content: "export const ask = (q) => fetch('/api/chat', { method: 'POST', body: q });\n" },
    ]),
  },
};

function statusOf(report, id) {
  return report.points.find((point) => point.id === id)?.status;
}

describe('security: ruleset', () => {
  it('exposes ten stable points with ids, weights and fixes', () => {
    assert.equal(SECURITY_POINTS.length, 10);
    for (const point of SECURITY_POINTS) {
      assert.match(point.id, /^[a-z0-9-]+$/);
      assert.ok(point.title.length > 10, point.id);
      assert.ok(point.fix.length > 40, point.id);
      assert.ok(point.exposure.length > 20, point.id);
      assert.ok(['critical', 'high', 'medium', 'low'].includes(point.severity), point.id);
      assert.ok(point.weight > 0, point.id);
      assert.ok(['privacy', 'security'].includes(point.category), point.id);
    }
    assert.deepEqual(securityRuleIds(), SECURITY_POINTS.map((point) => point.id));
    assert.equal(getSecurityPoint('missing-privacy-policy').index, 1);
    assert.equal(getSecurityPoint('nope'), null);
    assert.equal(listSecurityPoints().length, 10);
  });

  it('covers the ten named rules from the brief', () => {
    assert.deepEqual(securityRuleIds(), [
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
    ]);
  });
});

describe('security: each point fails on the defect', () => {
  for (const [id, sample] of Object.entries(SAMPLES)) {
    it(`${id} fails on the defect and carries evidence`, async () => {
      const report = await auditSecurity(sample.broken, { only: [id], now: 0 });
      assert.equal(statusOf(report, id), 'fail', `${id} should fail`);
      const point = report.points.find((entry) => entry.id === id);
      assert.ok(point.evidence.length >= 1, `${id} needs evidence`);
      assert.ok(point.evidence[0].file, `${id} evidence needs a file`);
      assert.ok(point.evidence[0].line >= 1, `${id} evidence needs a line`);
      assert.equal(report.passed, false);
      assert.ok(report.score < 100);
    });

    it(`${id} passes once the control is in place`, async () => {
      const report = await auditSecurity(sample.fixed, { only: [id], now: 0 });
      assert.equal(statusOf(report, id), 'pass', `${id} should pass`);
      assert.equal(report.points.length, 1);
      assert.equal(report.passed, true);
      assert.equal(report.score, 100);
    });
  }
});

describe('security: all ten at once', () => {
  const broken = project([
    ...SAMPLES['missing-privacy-policy'].broken.files,
    ...SAMPLES['third-party-font-cdn'].broken.files,
    ...SAMPLES['sms-missing-consent'].broken.files,
    ...SAMPLES['frontend-api-key-leak'].broken.files,
    ...SAMPLES['supabase-open-rls'].broken.files,
    ...SAMPLES['coppa-age-gate'].broken.files,
    ...SAMPLES['unthrottled-auth-sms'].broken.files,
    ...SAMPLES['missing-spend-cap-hint'].broken.files,
    ...SAMPLES['biometric-consent'].broken.files,
    ...SAMPLES['chatbot-policy-disclaimer'].broken.files,
  ]);
  const fixed = project([
    ...SAMPLES['missing-privacy-policy'].fixed.files,
    ...SAMPLES['third-party-font-cdn'].fixed.files,
    ...SAMPLES['sms-missing-consent'].fixed.files,
    ...SAMPLES['frontend-api-key-leak'].fixed.files,
    ...SAMPLES['supabase-open-rls'].fixed.files,
    ...SAMPLES['coppa-age-gate'].fixed.files,
    ...SAMPLES['unthrottled-auth-sms'].fixed.files,
    ...SAMPLES['missing-spend-cap-hint'].fixed.files,
    ...SAMPLES['biometric-consent'].fixed.files,
    ...SAMPLES['chatbot-policy-disclaimer'].fixed.files,
  ]);

  it('fails every point on a project that ships all ten defects', async () => {
    const report = await auditSecurity(broken, { now: 0 });
    assert.equal(report.summary.points, 10);
    assert.equal(report.summary.failed, 10, report.summary.failedIds.join(','));
    assert.equal(report.passed, false);
    assert.ok(report.summary.critical >= 1);
    assert.deepEqual(
      report.findings.map((finding) => finding.source),
      Array(10).fill('security'),
    );
  });

  it('passes all ten once every control is in place', async () => {
    const report = await auditSecurity(fixed, { now: 0 });
    assert.equal(report.summary.failed, 0, report.summary.failedIds.join(','));
    assert.equal(report.summary.passed, 10);
    assert.equal(report.score, 100);
    assert.equal(report.passed, true);
    assert.equal(report.grade, 'A+');
  });
});

describe('security: not applicable is not a pass', () => {
  it('marks points n/a when the surface is absent', async () => {
    const report = await auditSecurity(project([{ path: 'index.html', content: '<html><body><h1>A landing page</h1></body></html>' }]), { now: 0 });
    assert.equal(report.summary.failed, 0);
    assert.ok(report.summary.notApplicable >= 7, `n/a was ${report.summary.notApplicable}`);
    const privacy = report.points.find((point) => point.id === 'missing-privacy-policy');
    assert.equal(privacy.status, 'n/a');
    assert.match(privacy.reason, /No any page|surface/i);
    assert.equal(report.score, 100);
  });

  it('reports a pass only when the surface exists and the control is there', async () => {
    const report = await auditSecurity(SAMPLES['third-party-font-cdn'].fixed, { only: ['third-party-font-cdn'], now: 0 });
    assert.equal(report.points[0].status, 'pass');
  });
});

describe('security: report shape and filters', () => {
  it('returns a stable report for the same input', async () => {
    const a = await auditSecurity(SAMPLES['missing-privacy-policy'].broken, { now: 0 });
    const b = await auditSecurity(SAMPLES['missing-privacy-policy'].broken, { now: 0 });
    assert.equal(a.score, b.score);
    assert.deepEqual(
      a.points.map((point) => [point.id, point.status]),
      b.points.map((point) => [point.id, point.status]),
    );
    assert.equal(a.generatedAt, new Date(0).toISOString());
    for (const key of ['tool', 'report', 'target', 'score', 'grade', 'passed', 'summary', 'points', 'findings', 'stats']) {
      assert.ok(key in a, key);
    }
    assert.equal(a.report, 'security');
    assert.doesNotThrow(() => JSON.parse(JSON.stringify(a)));
  });

  it('honours only and ignore', async () => {
    const only = await auditSecurity(SAMPLES['sms-missing-consent'].broken, { only: ['sms-missing-consent'], now: 0 });
    assert.deepEqual(
      only.points.map((point) => point.id),
      ['sms-missing-consent'],
    );
    const ignored = await auditSecurity(SAMPLES['sms-missing-consent'].broken, { ignore: ['sms-missing-consent'], now: 0 });
    assert.equal(
      ignored.points.some((point) => point.id === 'sms-missing-consent'),
      false,
    );
  });

  it('scores repeated evidence harder', async () => {
    const one = project([{ path: 'index.html', content: '<form><input type="tel" name="phone"></form>' }]);
    const three = project([
      { path: 'a.html', content: '<form><input type="tel" name="phone"></form>' },
      { path: 'b.html', content: '<form><input type="phone" name="phone"></form>' },
      { path: 'c.html', content: '<form><input name="sms_number"></form>' },
    ]);
    const a = await auditSecurity(one, { only: ['sms-missing-consent'], now: 0 });
    const b = await auditSecurity(three, { only: ['sms-missing-consent'], now: 0 });
    assert.ok(b.score < a.score, `${b.score} should be under ${a.score}`);
  });

  it('summarises points for the main audit', async () => {
    const report = await auditSecurity(SAMPLES['frontend-api-key-leak'].broken, { now: 0 });
    const summary = summarizeSecurity(report.points);
    assert.equal(summary.points, 10);
    assert.ok(summary.failed >= 1);
    assert.ok(summary.failedIds.includes('frontend-api-key-leak'));
    assert.equal(summary.passed + summary.failed + summary.notApplicable, 10);
  });
});

describe('security: formatters', () => {
  it('renders a terminal table with a fix list', async () => {
    const report = await auditSecurity(SAMPLES['frontend-api-key-leak'].broken, { now: 0 });
    const text = formatSecurityTerminal(report, { color: false });
    assert.match(text, /UNSLOPME SECURITY & PRIVACY AUDIT/);
    assert.match(text, /Provider key exposed/);
    assert.match(text, /FAIL/);
    assert.match(text, /FIX/);
    assert.equal(text.includes('\u001b['), false);
  });

  it('renders Markdown with a table and not-applicable reasons', async () => {
    const report = await auditSecurity(SAMPLES['coppa-age-gate'].broken, { now: 0 });
    const text = formatSecurityMarkdown(report);
    assert.match(text, /^# UnslopMe security audit:/);
    assert.match(text, /\| # \| Check \| Status \|/);
    assert.match(text, /\*\*FAIL\*\*/);
    assert.match(text, /## Not applicable/);
  });

  it('renders a one-line summary', async () => {
    const report = await auditSecurity(SAMPLES['unthrottled-auth-sms'].broken, { now: 0 });
    assert.match(formatSecuritySummary(report), /security \d+\/100/);
  });
});

describe('security: project loading', () => {
  it('reads SQL migrations and deploy configs from disk', async () => {
    const dir = mkdtempSync(path.join(os.tmpdir(), 'unslopme-sec-'));
    mkdirSync(path.join(dir, 'supabase', 'migrations'), { recursive: true });
    writeFileSync(
      path.join(dir, 'app.js'),
      "import { createClient } from '@supabase/supabase-js';\ncreateClient('https://abc.supabase.co', 'anon');\n",
    );
    writeFileSync(path.join(dir, 'vercel.json'), '{ "builds": [] }');
    const before = await auditSecurity(dir, { only: ['supabase-open-rls', 'missing-spend-cap-hint'], now: 0 });
    assert.equal(before.summary.failed, 2);
    writeFileSync(path.join(dir, 'supabase', 'migrations', '001.sql'), 'alter table notes enable row level security;\ncreate policy "own" on notes for select using (auth.uid() = user_id);\n');
    writeFileSync(path.join(dir, 'vercel.json'), '{ "budget": { "limit": 20 } }');
    const after = await auditSecurity(dir, { only: ['supabase-open-rls', 'missing-spend-cap-hint'], now: 0 });
    assert.equal(after.summary.failed, 0);
  });

  it('audits an inline HTML string', async () => {
    const report = await auditSecurity('<html><body><input type="tel" name="phone"></body></html>', { now: 0 });
    assert.equal(statusOf(report, 'sms-missing-consent'), 'fail');
  });
});

describe('security: integration with auditProject', () => {
  it('adds security findings to the design audit and a summary', async () => {
    const report = await auditProject(SAMPLES['frontend-api-key-leak'].broken, { now: 0 });
    assert.ok(report.security);
    assert.equal(report.security.points, 10);
    assert.ok(report.security.failedIds.includes('frontend-api-key-leak'));
    const finding = report.findings.find((entry) => entry.id === 'frontend-api-key-leak');
    assert.ok(finding, 'the leak should be a finding');
    assert.equal(finding.source, 'security');
    assert.equal(finding.category, 'security');
    assert.equal(report.summary.bySource.security, report.security.failed);
  });

  it('skips the security pass with security: false, and with --no-security in the config shape', async () => {
    const report = await auditProject(SAMPLES['frontend-api-key-leak'].broken, { now: 0, security: false });
    assert.equal(report.security, null);
    assert.equal(
      report.findings.some((finding) => finding.source === 'security'),
      false,
    );
  });

  it('runs only the named security ids when only is set', async () => {
    const report = await auditProject(SAMPLES['frontend-api-key-leak'].broken, { now: 0, only: ['frontend-api-key-leak'], copy: false, craft: false, design: false });
    assert.deepEqual(
      report.findings.map((finding) => finding.id),
      ['frontend-api-key-leak'],
    );
  });

  it('runs the checks straight from a context', async () => {
    const ctx = await loadProject(SAMPLES['third-party-font-cdn'].broken);
    const { points, findings } = runSecurityChecks(ctx);
    assert.equal(points.length, 10);
    assert.ok(findings.some((finding) => finding.id === 'third-party-font-cdn'));
    const report = auditSecurityContext(ctx, { now: 0 });
    assert.equal(report.summary.failed, findings.length);
  });

  it('keeps a clean page at a perfect score', async () => {
    const report = await auditProject(project([{ path: 'page.html', content: '<html><body><h1>Invoices that match the trip</h1></body></html>' }]), { now: 0 });
    assert.equal(report.security.failed, 0);
    assert.equal(report.score, 100);
  });
});

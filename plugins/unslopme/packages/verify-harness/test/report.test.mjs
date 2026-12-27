import { test } from 'node:test';
import assert from 'node:assert/strict';

import { createCheck, countChecks, formatHuman, formatJson, FIX_HINTS } from '../src/report.mjs';

function sampleReport() {
  return {
    tool: 'unslopme-verify',
    version: '0.1.0',
    startedAt: new Date().toISOString(),
    finishedAt: new Date().toISOString(),
    durationMs: 1234,
    node: process.version,
    strict: false,
    target: { input: 'dir', path: '/tmp/site', url: 'http://127.0.0.1:9/', served: true, port: 9 },
    engine: { name: 'playwright', kind: 'playwright', version: '1.49.0' },
    options: { viewports: [], screenshots: null, maxControls: 12, fullPage: false },
    viewports: [
      {
        name: 'desktop',
        width: 1440,
        height: 900,
        checks: [
          createCheck({ id: 'horizontal-overflow', title: 'no horizontal overflow', status: 'pass', message: 'document 1440px ≤ viewport 1440px' }),
          createCheck({ id: 'contrast', title: 'text contrast', status: 'fail', message: '2 text elements below WCAG AA', details: { violations: [{ text: 'Grey line', ratio: 2.8, required: 4.5, selector: '.low' }] } })
        ]
      },
      {
        name: 'mobile',
        width: 390,
        height: 844,
        checks: [
          createCheck({ id: 'horizontal-overflow', title: 'no horizontal overflow', status: 'fail', message: 'document is 840px wide in a 390px viewport', details: { docWidth: 840, viewportWidth: 390, offenders: [{ selector: 'div.hero-art', width: 1200, over: 450 }] } }),
          createCheck({ id: 'focus-visible', title: 'keyboard focus is visible', status: 'warn', severity: 'warning', message: '2 of 8 focus stops show no visible focus ring' })
        ]
      }
    ]
  };
}

test('countChecks counts statuses', () => {
  const counts = countChecks(sampleReport());
  assert.deepEqual(counts, { errors: 2, warnings: 1, passes: 1, checks: 4 });
});

test('formatHuman renders icons, details and fix hints', () => {
  const text = formatHuman(sampleReport());
  assert.match(text, /UnslopMe Verify · http:\/\/127\.0\.0\.1:9\//);
  assert.match(text, /desktop 1440×900/);
  assert.match(text, /✔ horizontal-overflow/);
  assert.match(text, /✖ contrast/);
  assert.match(text, /⚠ focus-visible/);
  assert.match(text, /div\.hero-art/);
  assert.match(text, /Result: FAIL — 2 errors, 1 warning, 4 checks/);
  assert.match(text, /Fix hints:/);
  assert.ok(text.includes(FIX_HINTS['horizontal-overflow']));
});

test('formatHuman passes a clean report', () => {
  const report = sampleReport();
  report.viewports = [
    {
      name: 'desktop',
      width: 1440,
      height: 900,
      checks: [createCheck({ id: 'broken-images', title: 'images render', status: 'pass', message: '4 images loaded' })]
    }
  ];
  const text = formatHuman(report);
  assert.match(text, /Result: PASS — 0 errors, 0 warnings, 1 check/);
});

test('formatJson round-trips the report', () => {
  const report = sampleReport();
  const parsed = JSON.parse(formatJson(report));
  assert.equal(parsed.tool, 'unslopme-verify');
  assert.equal(parsed.viewports.length, 2);
  assert.equal(parsed.viewports[0].checks[0].status, 'pass');
});

test('quiet output is a single result line', () => {
  const text = formatHuman(sampleReport(), { quiet: true });
  assert.equal(text.split('\n').length, 1);
  assert.match(text, /^Result: FAIL/);
});

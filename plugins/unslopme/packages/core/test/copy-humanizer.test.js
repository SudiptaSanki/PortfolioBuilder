import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  COPY_RULES,
  LEXICON,
  copyRuleIds,
  getCopyRule,
  scanCopy,
  humanizeCopy,
  auditCopy,
  checkHeadline,
  stripCode,
} from '../rules/copy-humanizer.js';

const SLOP =
  "We're excited to announce that our seamless, robust, and cutting-edge platform will elevate your workflow — and it's worth noting that teams delve into the tapestry of data — every day.";

describe('copy rules: metadata', () => {
  it('defines the documented rules with unique ids', () => {
    assert.ok(COPY_RULES.length >= 6);
    assert.equal(new Set(copyRuleIds()).size, COPY_RULES.length);
  });

  it('every rule explains the pattern and the fix', () => {
    for (const rule of COPY_RULES) {
      assert.ok(rule.description.length > 30, rule.id);
      assert.ok(rule.fix.length > 15, rule.id);
      assert.ok(['low', 'medium', 'high'].includes(rule.severity), rule.id);
    }
  });

  it('looks up a rule by id', () => {
    assert.equal(getCopyRule('forced-triad').id, 'forced-triad');
    assert.equal(getCopyRule('nope'), null);
  });
});

describe('copy rules: detectors', () => {
  it('flags a forced triad', () => {
    const scan = scanCopy('Fast, simple, and reliable.');
    assert.ok(scan.findings.some((finding) => finding.id === 'forced-triad'));
  });

  it('ignores a technical three-item list', () => {
    const scan = scanCopy('The report contains score, grade, and findings.');
    assert.equal(scan.findings.some((finding) => finding.id === 'forced-triad'), false);
  });

  it('ignores a three-verb list', () => {
    const scan = scanCopy('We design, build, and maintain the systems we hand over.');
    assert.equal(scan.findings.some((finding) => finding.id === 'forced-triad'), false);
  });

  it('flags an adjective triad after a copula', () => {
    const scan = scanCopy('The service is fast, reliable, and affordable.');
    assert.ok(scan.findings.some((finding) => finding.id === 'forced-triad'));
  });

  it('ignores a triad of numbers', () => {
    const scan = scanCopy('The window is 24, 48, and 72 hours.');
    assert.equal(scan.findings.some((finding) => finding.id === 'forced-triad'), false);
  });

  it('flags two em dashes in one sentence', () => {
    const scan = scanCopy('The plan — a rewrite — starts on Monday.');
    assert.ok(scan.findings.some((finding) => finding.id === 'em-dash-crutch'));
  });

  it('ignores a single em dash', () => {
    const scan = scanCopy('The plan, a rewrite, starts on Monday — and ends in June.');
    assert.equal(scan.findings.some((finding) => finding.id === 'em-dash-crutch'), false);
  });

  it('flags inflated vocabulary with plain replacements', () => {
    const scan = scanCopy('We delve into the tapestry and elevate every seamless journey.');
    const finding = scan.findings.find((entry) => entry.id === 'inflated-lexicon');
    assert.ok(finding);
    const values = finding.evidence.map((entry) => entry.value);
    assert.ok(values.some((value) => value.startsWith('delve -> explore')));
    assert.ok(values.some((value) => value.startsWith('tapestry -> mix')));
  });

  it('flags wordy phrases', () => {
    const scan = scanCopy('In order to start, we utilize the old form due to the fact that it works.');
    const finding = scan.findings.find((entry) => entry.id === 'wordy-phrase');
    assert.ok(finding);
    assert.ok(finding.count >= 3);
  });

  it('flags call-centre filler', () => {
    const scan = scanCopy('Look no further. Unlock the power of your data. We have got you covered.');
    const finding = scan.findings.find((entry) => entry.id === 'call-center-filler');
    assert.ok(finding);
    assert.ok(finding.count >= 2);
  });

  it('flags the not-just construction', () => {
    const scan = scanCopy("This isn't just a dashboard, it's a new way to work.");
    assert.ok(scan.findings.some((finding) => finding.id === 'not-just-construction'));
  });

  it('reports line and column for each hit', () => {
    const scan = scanCopy('Clean line.\n\nOur seamless platform ships today.');
    const finding = scan.findings.find((entry) => entry.id === 'inflated-lexicon');
    assert.equal(finding.evidence[0].line, 3);
    assert.ok(finding.evidence[0].column > 0);
  });

  it('counts words, sentences, and em dashes', () => {
    const scan = scanCopy('One sentence. Two sentences — with a dash.');
    assert.equal(scan.stats.sentences, 2);
    assert.equal(scan.stats.emDashes, 1);
    assert.ok(scan.stats.words >= 6);
    assert.ok(scan.stats.readingSeconds >= 0);
  });

  it('returns a perfect score for clean copy', () => {
    const scan = scanCopy('Import a manifest, check the rate, then send the invoice.');
    assert.equal(scan.findings.length, 0);
    assert.equal(scan.score, 100);
    assert.equal(scan.grade, 'A+');
    assert.equal(scan.passed, true);
  });

  it('scores slop below the copy threshold', () => {
    const scan = scanCopy(SLOP);
    assert.ok(scan.score < 80, `score ${scan.score}`);
    assert.equal(scan.passed, false);
  });

  it('handles empty and whitespace input', () => {
    for (const value of ['', '   ', '\n\n']) {
      const scan = scanCopy(value);
      assert.equal(scan.findings.length, 0);
      assert.equal(scan.score, 100);
    }
  });

  it('limits scanning to requested rules', () => {
    const scan = scanCopy(SLOP, { rules: ['inflated-lexicon'] });
    assert.equal(scan.findings.length, 1);
    assert.equal(scan.findings[0].id, 'inflated-lexicon');
  });

  it('ignores prose inside code fences', () => {
    const text = 'Clean intro.\n\n```\nWe delve into the tapestry — and elevate it — every day.\n```\n\nClean outro.';
    const scan = scanCopy(text);
    assert.equal(scan.findings.length, 0);
  });

  it('preserves line count when stripping code', () => {
    const text = 'a\n```\ncode\n```\nb';
    assert.equal(stripCode(text).split('\n').length, text.split('\n').length);
  });
});

describe('copy rules: rewrites', () => {
  it('rewrites inflated vocabulary', () => {
    const result = humanizeCopy('We delve into the tapestry and elevate every seamless journey.');
    assert.match(result.text, /explore/);
    assert.match(result.text, /proof|mix/);
    assert.match(result.text, /improve/);
    assert.match(result.text, /smooth/);
    assert.equal(result.changed, true);
  });

  it('rewrites wordy phrases', () => {
    const result = humanizeCopy('In order to start, we utilize the form.');
    assert.equal(result.text, 'To start, we use the form.');
  });

  it('rewrites em dashes to a semicolon', () => {
    const result = humanizeCopy('The plan — a rewrite — starts Monday.');
    assert.doesNotMatch(result.text, /—/);
    assert.match(result.text, /; /);
  });

  it('never changes clean copy', () => {
    const result = humanizeCopy('Import a manifest, check the rate, then send the invoice.');
    assert.equal(result.changed, false);
    assert.equal(result.text, 'Import a manifest, check the rate, then send the invoice.');
    assert.equal(result.changes.length, 0);
  });

  it('is idempotent after one pass', () => {
    const once = humanizeCopy(SLOP);
    const twice = humanizeCopy(once.text);
    assert.equal(twice.changed, false);
  });

  it('reports score before and after', () => {
    const result = humanizeCopy('We leverage robust solutions in order to empower teams.');
    assert.ok(result.after.score >= result.before.score);
    assert.ok(result.before.findings >= result.after.findings);
  });

  it('records each applied rule', () => {
    const result = humanizeCopy('We leverage robust solutions in order to empower teams.');
    const ids = result.changes.map((change) => change.ruleId);
    assert.ok(ids.includes('inflated-lexicon'));
    assert.ok(ids.includes('wordy-phrase'));
  });
});

describe('auditCopy', () => {
  it('returns a structured audit', () => {
    const audit = auditCopy(SLOP);
    assert.ok(audit.score < 80);
    assert.equal(audit.passed, false);
    assert.ok(audit.findings.length >= 3);
    assert.ok(audit.suggestions.length >= 3);
    assert.equal(audit.threshold, 80);
    assert.ok(['C', 'D', 'F'].includes(audit.grade), audit.grade);
  });

  it('respects a custom threshold', () => {
    const audit = auditCopy('Fast, simple, and reliable.', { threshold: 99 });
    assert.equal(audit.passed, false);
  });

  it('can include a rewrite', () => {
    const audit = auditCopy(SLOP, { rewrite: true });
    assert.ok(audit.rewritten);
    assert.ok(audit.rewriteScore >= audit.score);
    assert.ok(Array.isArray(audit.changes));
  });

  it('checks supplied headlines for a dramatic period', () => {
    const audit = auditCopy('Clean body copy.', { headings: ['Design that matters.'] });
    assert.ok(audit.findings.some((finding) => finding.id === 'dramatic-period-headline'));
  });
});

describe('checkHeadline', () => {
  it('flags a short headline with a full stop', () => {
    assert.ok(checkHeadline('Design that matters.').some((issue) => issue.id === 'dramatic-period-headline'));
  });

  it('leaves a sentence-case heading without a period alone', () => {
    assert.deepEqual(checkHeadline('Invoices that match the trip'), []);
  });

  it('flags inflated vocabulary in a headline', () => {
    assert.ok(checkHeadline('Elevate your seamless workflow').some((issue) => issue.id === 'inflated-lexicon'));
  });

  it('flags a headline triad', () => {
    assert.ok(checkHeadline('Fast, simple, and reliable').some((issue) => issue.id === 'forced-triad'));
  });
});

describe('lexicon', () => {
  it('contains the documented inflated words', () => {
    for (const word of ['delve', 'testament', 'tapestry', 'elevate', 'seamless', 'leverage', 'robust', 'unlock']) {
      assert.ok(LEXICON[word], word);
    }
  });

  it('every replacement differs from the source word', () => {
    for (const [word, replacement] of Object.entries(LEXICON)) {
      assert.notEqual(word, replacement);
    }
  });
});

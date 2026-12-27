/**
 * Copy humanizer: deterministic detectors and safe rewrites for AI-sounding
 * prose.
 *
 * The rules here are conservative on purpose. They flag patterns that are
 * almost always filler (forced triads, em-dash crutches, inflated lexicon,
 * call-centre phrasing) and only auto-rewrite the substitutions that cannot
 * change meaning.
 */

import { buildLineIndex, lineAt, excerpt, countWords, splitSentences, squish, truncate } from '../lib/text.js';
import { createFinding, scoreFindings } from '../lib/findings.js';

/** Inflated words with a plain-language replacement. */
export const LEXICON = {
  delve: 'explore',
  delves: 'explores',
  delving: 'exploring',
  testament: 'proof',
  tapestry: 'mix',
  elevate: 'improve',
  elevates: 'improves',
  elevated: 'improved',
  elevating: 'improving',
  seamless: 'smooth',
  seamlessly: 'smoothly',
  leverage: 'use',
  leverages: 'uses',
  leveraging: 'using',
  robust: 'solid',
  'cutting-edge': 'new',
  unlock: 'open',
  unlocks: 'opens',
  unlocking: 'opening',
  harness: 'use',
  harnesses: 'uses',
  meticulous: 'careful',
  meticulously: 'carefully',
  realm: 'field',
  journey: 'process',
  embark: 'start',
  vibrant: 'lively',
  nestled: 'set',
  passionate: 'keen',
  empower: 'help',
  empowers: 'helps',
  empowering: 'helping',
  myriad: 'many',
  plethora: 'many',
  holistic: 'complete',
  synergy: 'teamwork',
  paradigm: 'model',
  unprecedented: 'rare',
  revolutionize: 'change',
  revolutionary: 'new',
  transformative: 'big',
  streamline: 'simplify',
  streamlines: 'simplifies',
  curated: 'selected',
  bespoke: 'custom',
  unparalleled: 'rare',
  multifaceted: 'varied',
  intricate: 'detailed',
  pivotal: 'key',
  crucial: 'key',
  'ever-evolving': 'changing',
  'ever-changing': 'changing',
  'fast-paced': 'busy',
  'world-class': 'excellent',
  'best-in-class': 'leading',
  'state-of-the-art': 'best',
  'game-changer': 'change',
};

/** Wordy phrases with a safe rewrite. */
export const WORDY_PHRASES = [
  { pattern: /\bin order to\b/gi, replacement: 'to' },
  { pattern: /\bdue to the fact that\b/gi, replacement: 'because' },
  { pattern: /\bat this point in time\b/gi, replacement: 'now' },
  { pattern: /\beach and every\b/gi, replacement: 'every' },
  { pattern: /\bin the event that\b/gi, replacement: 'if' },
  { pattern: /\bprior to\b/gi, replacement: 'before' },
  { pattern: /\bwith regard to\b/gi, replacement: 'about' },
  { pattern: /\bit'?s important to note that\b/gi, replacement: '' },
  { pattern: /\bit'?s worth noting that\b/gi, replacement: '' },
  { pattern: /\bneedless to say,?\s*/gi, replacement: '' },
  { pattern: /\butilize\b/gi, replacement: 'use' },
  { pattern: /\bsubsequently\b/gi, replacement: 'then' },
];

/** Multi-word replacements applied before single-word ones. */
export const PHRASE_REWRITES = [
  [/\bdelve(?:s|d|ing)? into\b/gi, 'explore'],
  [/\bdive into\b/gi, 'start'],
  [/\bembark(?:s|ed|ing)? on\b/gi, 'start'],
  [/\bin the realm of\b/gi, 'in'],
  [/\ba testament to\b/gi, 'proof of'],
];

/** Call-centre and landing-page filler phrases. */
export const FILLER_PHRASES = [
  { pattern: /we(?:'| a)re (?:so )?excited to (?:announce|share|introduce)/gi, label: 'press-release excitement' },
  { pattern: /\blook no further\b/gi, label: 'classified-ad opener' },
  { pattern: /\bin today'?s (?:fast-paced|ever-changing|competitive|digital) world\b/gi, label: 'generic world-setting' },
  { pattern: /\bwhether you(?:'| a)re an? [^.]{0,60} or an? [^.]{0,60},/gi, label: 'whether-you-are construction' },
  { pattern: /\brest assured\b/gi, label: 'reassurance filler' },
  { pattern: /\bat the end of the day\b/gi, label: 'cliché closer' },
  { pattern: /\btake (?:it|your [^.]{0,30}) to the next level\b/gi, label: 'next-level promise' },
  { pattern: /\bunlock the (?:power|potential|secret) of\b/gi, label: 'unlock-the-power promise' },
  { pattern: /\b(?:your|the) one-stop shop\b/gi, label: 'one-stop-shop claim' },
  { pattern: /\bwe(?:'| ha)ve got you covered\b/gi, label: 'support cliché' },
  { pattern: /\bimagine a world where\b/gi, label: 'imagine-a-world opener' },
  { pattern: /\bsay goodbye to\b/gi, label: 'say-goodbye formula' },
  { pattern: /\bthe possibilities are endless\b/gi, label: 'endless-possibilities claim' },
  { pattern: /\byour trusted partner\b/gi, label: 'trusted-partner claim' },
  { pattern: /\blet'?s dive in\b/gi, label: 'dive-in transition' },
  { pattern: /\bin the realm of\b/gi, label: 'realm-of phrase' },
];

const TRIAD = /\b([\p{L}'-]{2,}(?:\s+[\p{L}'-]{2,}){0,2}),\s+([\p{L}'-]{2,}(?:\s+[\p{L}'-]{2,}){0,2}),\s+and\s+([\p{L}'-]{2,}(?:\s+[\p{L}'-]{2,}){0,2})\b/gu;

/** Value adjectives that make a three-item list read as marketing copy. */
const TRIAD_ADJECTIVES = new Set([
  'fast', 'simple', 'reliable', 'powerful', 'scalable', 'secure', 'modern', 'beautiful',
  'intuitive', 'seamless', 'flexible', 'robust', 'easy', 'affordable', 'efficient',
  'elegant', 'clean', 'bold', 'minimal', 'delightful', 'effortless', 'smart',
  'innovative', 'cutting-edge', 'world-class', 'premium', 'bespoke', 'human',
  'thoughtful', 'precise', 'clear', 'fresh', 'vibrant', 'dynamic', 'creative',
  'unique', 'proven', 'trusted', 'comprehensive', 'integrated', 'accessible',
  'responsive', 'sustainable', 'ethical', 'transparent', 'friendly', 'professional',
  'stunning', 'gorgeous', 'immersive', 'engaging', 'memorable', 'actionable',
  'holistic', 'data-driven', 'future-proof', 'end-to-end', 'reliable', 'smooth',
  'documented', 'tested', 'considered', 'crafted', 'refined', 'consistent',
  'predictable', 'dependable', 'resilient', 'maintainable', 'performant',
]);

const COPULA_LEAD = /\b(is|are|was|were|feels?|feels like|offers?|delivers?|provides?|looks?|sounds?)\s+$/i;

function isSlopTriad(value) {
  const parts = String(value || '')
    .replace(/\s+and\s+/i, ', ')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length < 3) return false;
  // The adjective sits at the end of the first item, the middle item, and the
  // start of the last item: "our seamless, robust, and cutting-edge platform".
  const words = [
    parts[0].split(/\s+/).pop(),
    parts[1].split(/\s+/).pop(),
    parts[2].split(/\s+/)[0],
  ].map((word) => String(word || '').toLowerCase().replace(/[.,]$/, ''));
  return words.every((word) => word && TRIAD_ADJECTIVES.has(word));
}

function sentenceAround(sentences, index) {
  return sentences.find((sentence) => index >= sentence.start && index < sentence.end) || null;
}
const NOT_JUST = /\b([\p{L}][\p{L}'’ -]{1,40}?)\s+is(?:n'?t| not)\s+just\s+([\p{L}][\p{L}'’ ,-]{1,40}?),?\s+it'?s\s+/giu;
const EM_DASH = /—|–/g;

/** Strip fenced code and inline code so docs do not trigger prose rules. */
export function stripCode(text) {
  return String(text || '')
    .replace(/```[\s\S]*?```/g, (block) => '\n'.repeat((block.match(/\n/g) || []).length))
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ');
}

function positions(text) {
  const lineStarts = buildLineIndex(text);
  return (index) => {
    const line = lineAt(lineStarts, index);
    const start = lineStarts[line - 1] ?? 0;
    return { line, column: index - start + 1 };
  };
}

/**
 * The copy rules.
 * Each rule exposes `patterns` (global regexes), an optional safe `rewrite`,
 * and a concrete suggestion.
 */
export const COPY_RULES = [
  {
    id: 'forced-triad',
    title: 'Forced three-item list',
    severity: 'medium',
    weight: 6,
    description:
      'Three parallel items joined by a comma and "and" is the default cadence of generated copy. It sounds balanced and says little.',
    fix: 'Keep the single strongest item, or split the three into two concrete sentences.',
    patterns: [TRIAD],
    rewrite: null,
  },
  {
    id: 'em-dash-crutch',
    title: 'Em-dash crutch',
    severity: 'medium',
    weight: 5,
    description:
      'Repeated em dashes used as a pause, a reveal, or a substitute for sentence structure. Two or more in one sentence is the tell.',
    fix: 'Replace the dash with a colon, a comma, or a full stop and a new sentence.',
    patterns: [EM_DASH],
    rewrite: (text) => String(text).replace(/\s+[—–]\s+/g, '; ').replace(/[—–]/g, ', '),
    rewriteLabel: 'em dash -> comma',
  },
  {
    id: 'inflated-lexicon',
    title: 'Inflated vocabulary',
    severity: 'medium',
    weight: 6,
    description:
      'Words such as "delve", "testament", "tapestry", "elevate", and "seamless" make simple claims sound significant. They are the strongest prose tell after the em dash.',
    fix: 'Replace each inflated word with the plain word a person would say out loud.',
    patterns: [new RegExp(`\\b(${Object.keys(LEXICON).map((word) => word.replace(/[-]/g, '\\-')).join('|')})\\b`, 'gi')],
    rewrite: (text) =>
      PHRASE_REWRITES.reduce((current, [pattern, replacement]) => current.replace(pattern, replacement), String(text))
        .replace(/\bexplore into\b/gi, 'explore')
        .replace(/\bdelve\b/gi, 'explore')
        .replace(new RegExp(`\\b(${Object.keys(LEXICON).join('|')})\\b`, 'gi'), (match) => {
        const lower = match.toLowerCase();
        const replacement = LEXICON[lower];
        if (!replacement) return match;
        if (match[0] === match[0].toUpperCase()) return replacement.charAt(0).toUpperCase() + replacement.slice(1);
        return replacement;
      }),
    rewriteLabel: 'inflated word -> plain word',
  },
  {
    id: 'wordy-phrase',
    title: 'Wordy filler phrase',
    severity: 'low',
    weight: 4,
    description:
      'Phrases that add syllables without adding meaning: "in order to", "due to the fact that", "it is important to note that".',
    fix: 'Cut the phrase or use the short form in the table.',
    patterns: WORDY_PHRASES.map((entry) => entry.pattern),
    rewrite: (text) =>
      WORDY_PHRASES.reduce(
        (current, entry) =>
          current.replace(entry.pattern, (match) => {
            if (!entry.replacement) return match;
            const startsSentence = /(^|[.!?]\s+)$/.test(current.slice(0, current.indexOf(match)));
            const value = entry.replacement;
            return startsSentence && /^[A-Z]/.test(match) ? value.charAt(0).toUpperCase() + value.slice(1) : value;
          }),
        String(text),
      ),
    rewriteLabel: 'wordy phrase -> short form',
  },
  {
    id: 'call-center-filler',
    title: 'Call-centre and landing-page filler',
    severity: 'medium',
    weight: 6,
    description:
      'Phrases such as "look no further", "we are excited to announce", and "take it to the next level" are borrowed from advertising templates and carry no information.',
    fix: 'Delete the phrase and lead with the specific claim, number, or action it was standing in for.',
    patterns: FILLER_PHRASES.map((entry) => entry.pattern),
    rewrite: null,
  },
  {
    id: 'not-just-construction',
    title: '"Not just X, it is Y" construction',
    severity: 'medium',
    weight: 5,
    description:
      'The contrast sentence is a formula: name a category, deny it, reveal a grander category. It delays the point by a full clause.',
    fix: 'State Y directly, then support it with one concrete fact.',
    patterns: [NOT_JUST],
    rewrite: null,
  },
  {
    id: 'dramatic-period-headline',
    title: 'Period at the end of a short headline',
    severity: 'low',
    weight: 4,
    description:
      'A full stop after a three-word headline is used to make a slogan sound final. It reads as a template and adds nothing.',
    fix: 'Drop the full stop. Let the size and spacing end the line.',
    patterns: [],
    headline: true,
  },
];

export function getCopyRule(id) {
  return COPY_RULES.find((rule) => rule.id === id) || null;
}

export function copyRuleIds() {
  return COPY_RULES.map((rule) => rule.id);
}

/** Collect matches for one global regex without sharing lastIndex state. */
function matchesOf(text, pattern) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const regex = new RegExp(pattern.source, flags);
  const matches = [];
  let match;
  while ((match = regex.exec(text))) {
    matches.push({ index: match.index, text: match[0], groups: match.slice(1) });
    if (match.index === regex.lastIndex) regex.lastIndex += 1;
    if (matches.length > 500) break;
  }
  return matches;
}

/**
 * Scan prose and return findings plus statistics.
 *
 * @param {string} input
 * @param {{rules?: string[], stripCode?: boolean, headings?: string[], threshold?: number}} [options]
 */
export function scanCopy(input, options = {}) {
  const raw = String(input || '');
  const text = options.stripCode === false ? raw : stripCode(raw);
  const at = positions(text);
  const only = Array.isArray(options.rules) && options.rules.length ? new Set(options.rules) : options.rules instanceof Set && options.rules.size ? options.rules : null;
  const findings = [];
  const words = countWords(text);
  const sentences = splitSentences(text);
  let emDashCount = 0;

  for (const rule of COPY_RULES) {
    if (only && !only.has(rule.id)) continue;
    if (rule.headline) continue;
    const evidence = [];
    let count = 0;

    if (rule.id === 'em-dash-crutch') {
      const matches = matchesOf(text, EM_DASH);
      emDashCount = matches.length;
      const denseSentences = sentences.filter((sentence) => matchesOf(sentence.text, EM_DASH).length >= 2);
      if (matches.length >= 3 || denseSentences.length) {
        for (const match of matches) {
          const { line, column } = at(match.index);
          evidence.push({ line, column, snippet: excerpt(text, match.index, 48), value: 'em dash' });
          count += 1;
        }
      }
    } else if (rule.id === 'forced-triad') {
      for (const match of matchesOf(text, TRIAD)) {
        const [a, b, c] = match.groups;
        if (!a || !b || !c) continue;
        if (/\d/.test(`${a}${b}${c}`)) continue;
        const sentence = sentenceAround(sentences, match.index);
        const before = sentence ? sentence.text.slice(0, Math.max(0, match.index - sentence.start)) : '';
        const copula = COPULA_LEAD.test(before);
        if (!copula && !isSlopTriad(match.text)) continue;
        const { line, column } = at(match.index);
        evidence.push({ line, column, snippet: truncate(match.text, 120), value: `${a} / ${b} / ${c}` });
        count += 1;
      }
    } else if (rule.id === 'inflated-lexicon') {
      for (const match of matchesOf(text, rule.patterns[0])) {
        const { line, column } = at(match.index);
        evidence.push({
          line,
          column,
          snippet: excerpt(text, match.index, 44),
          value: `${match.text} -> ${LEXICON[match.text.toLowerCase()] || 'plain word'}`,
        });
        count += 1;
      }
    } else if (rule.id === 'call-center-filler') {
      for (const entry of FILLER_PHRASES) {
        for (const match of matchesOf(text, entry.pattern)) {
          const { line, column } = at(match.index);
          evidence.push({ line, column, snippet: truncate(match.text, 90), value: entry.label });
          count += 1;
        }
      }
    } else if (rule.id === 'wordy-phrase') {
      for (const entry of WORDY_PHRASES) {
        for (const match of matchesOf(text, entry.pattern)) {
          const { line, column } = at(match.index);
          evidence.push({ line, column, snippet: truncate(match.text, 80), value: `-> ${entry.replacement || '(cut)'}` });
          count += 1;
        }
      }
    } else {
      for (const pattern of rule.patterns) {
        for (const match of matchesOf(text, pattern)) {
          const { line, column } = at(match.index);
          evidence.push({ line, column, snippet: truncate(match.text, 110), value: rule.title });
          count += 1;
        }
      }
    }

    if (!evidence.length) continue;
    findings.push(
      createFinding({
        id: rule.id,
        title: rule.title,
        category: 'copy',
        severity: rule.severity,
        weight: rule.weight,
        message: rule.description,
        fix: rule.fix,
        evidence,
        count,
        source: 'copy',
      }),
    );
  }

  // Headline-only checks.
  const headings = options.headings || [];
  if (headings.length) {
    const headlineEvidence = [];
    for (const heading of headings) {
      const headingText = squish(heading).replace(/^#+\s*/, '');
      if (!headingText) continue;
      if (/[.!]$/.test(headingText) && countWords(headingText) <= 7 && !/[.!?].+[.!?]/.test(headingText)) {
        headlineEvidence.push({ line: 1, snippet: headingText, value: 'period at the end of a short headline' });
      }
    }
    if (headlineEvidence.length) {
      const rule = getCopyRule('dramatic-period-headline');
      findings.push(
        createFinding({
          id: rule.id,
          title: rule.title,
          category: 'copy',
          severity: rule.severity,
          weight: rule.weight,
          message: rule.description,
          fix: rule.fix,
          evidence: headlineEvidence,
          count: headlineEvidence.length,
          source: 'copy',
        }),
      );
    }
  }

  const result = scoreFindings(findings, { threshold: options.threshold ?? 80 });
  return {
    findings: result.total ? findings.sort((a, b) => a.id.localeCompare(b.id)) : [],
    stats: {
      characters: text.length,
      words,
      sentences: sentences.length,
      paragraphs: text.split(/\n\s*\n/).filter((part) => part.trim()).length,
      emDashes: emDashCount,
      readingSeconds: Math.round((words / 220) * 60),
    },
    score: result.score,
    grade: result.grade,
    passed: result.passed,
  };
}

/**
 * Apply the safe rewrites and report every change.
 *
 * @param {string} input
 * @param {{rules?: string[]}} [options]
 */
export function humanizeCopy(input, options = {}) {
  const before = String(input || '');
  const only = options.rules ? new Set(options.rules) : null;
  let text = before;
  const changes = [];
  for (const rule of COPY_RULES) {
    if (only && !only.has(rule.id)) continue;
    if (typeof rule.rewrite !== 'function') continue;
    const next = rule.rewrite(text);
    if (next !== text) {
      const beforeWords = countWords(text);
      const afterWords = countWords(next);
      changes.push({
        ruleId: rule.id,
        label: rule.rewriteLabel || rule.title,
        before,
        after: next,
        wordsBefore: beforeWords,
        wordsAfter: afterWords,
      });
      text = next;
    }
  }
  // Clean up doubled spaces and space-before-punctuation introduced by cuts.
  text = text
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/,\s*,/g, ',')
    .replace(/^\s*,\s*/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const scanBefore = scanCopy(before, options);
  const scanAfter = scanCopy(text, options);
  return {
    text,
    changed: text !== before,
    changes,
    before: { score: scanBefore.score, grade: scanBefore.grade, findings: scanBefore.findings.length },
    after: { score: scanAfter.score, grade: scanAfter.grade, findings: scanAfter.findings.length },
    findings: scanAfter.findings,
    stats: scanBefore.stats,
  };
}

/**
 * Audit a block of copy.
 *
 * @param {string} text
 * @param {{threshold?: number, rules?: string[], headings?: string[], rewrite?: boolean}} [options]
 */
export function auditCopy(text, options = {}) {
  const scan = scanCopy(text, options);
  const audit = {
    target: options.label || 'copy',
    score: scan.score,
    grade: scan.grade,
    passed: scan.passed,
    threshold: options.threshold ?? 80,
    findings: scan.findings,
    stats: scan.stats,
    suggestions: scan.findings.map((finding) => ({ id: finding.id, fix: finding.fix })),
  };
  if (options.rewrite) {
    const humanized = humanizeCopy(text, options);
    audit.rewritten = humanized.text;
    audit.rewriteScore = humanized.after.score;
    audit.changes = humanized.changes.map(({ ruleId, label, wordsBefore, wordsAfter }) => ({
      ruleId,
      label,
      wordsBefore,
      wordsAfter,
    }));
  }
  return audit;
}

/** Check one headline for the copy-level tells (period, triad, inflated words). */
export function checkHeadline(text) {
  const value = squish(text);
  const issues = [];
  if (countWords(value) <= 7 && /[.]$/.test(value)) {
    issues.push({ id: 'dramatic-period-headline', fix: 'Drop the full stop.' });
  }
  for (const match of matchesOf(value, TRIAD)) {
    if (/\d/.test(match.text)) continue;
    if (!isSlopTriad(match.text)) continue;
    issues.push({ id: 'forced-triad', fix: 'Keep one item or split the sentence.', match: match.text });
  }
  for (const match of matchesOf(value, new RegExp(`\\b(${Object.keys(LEXICON).join('|')})\\b`, 'gi'))) {
    issues.push({ id: 'inflated-lexicon', fix: `Replace "${match.text}" with plain language.`, match: match.text });
  }
  return issues;
}

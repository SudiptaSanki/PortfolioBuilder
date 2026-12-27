/**
 * Copy humanizer — finds AI-sounding prose in UI copy, docs and marketing text
 * and returns line-level rewrites.
 *
 * The rules are structural first (staged openers, not-X-but-Y, forced triads,
 * one-line closers, dash crutches) and lexical second (inflated verbs, stock AI
 * nouns, filler, hedging). Lexical habits change with every model release, so
 * the rewrite map is deliberately small and reversible.
 *
 * `humanize(text)` returns stable JSON:
 *   { ok, score, grade, words, findings[], cleanText, summary }
 */

import { lineStarts, lineOf, snippet } from './rules-data.js';

export const SEVERITY_WEIGHT = { high: 10, medium: 5, low: 2 };

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function matchCase(original, replacement) {
  if (!replacement) return '';
  if (original === original.toUpperCase() && original.length > 2) return replacement.toUpperCase();
  if (original[0] === original[0].toUpperCase()) return replacement[0].toUpperCase() + replacement.slice(1);
  return replacement;
}

/** Replace a phrase (or a map of phrases) case-insensitively. */
function replacePhrase(text, phrase, replacement) {
  const re = new RegExp(`\\b${escapeRe(phrase).replace(/\\ /g, '\\s+')}\\b`, 'gi');
  return text.replace(re, (m) => matchCase(m, replacement));
}

const sentenceAround = (text, index, max = 180) => {
  const start = Math.max(0, Math.max(text.lastIndexOf('. ', index), text.lastIndexOf('\n', index)) + 1);
  let end = text.indexOf('. ', index);
  end = end === -1 ? Math.min(text.length, index + max) : Math.min(text.length, end + 1);
  return text.slice(start, end).trim().replace(/\s+/g, ' ').slice(0, max);
};

/* ------------------------------------------------------------------- rules */

/**
 * Each rule: `test(text)` returns matches `[{ index, length, match }]`, and
 * `apply(text)` returns the text with the rule's confident rewrites applied.
 * `examples` are generated from the first few matches.
 */
export const COPY_RULES = [
  {
    id: 'staged-opener',
    title: 'Staged opener that announces the subject instead of starting',
    severity: 'high',
    why: '“In today’s fast-paced world” and “In a world where” delay the first fact by a sentence. A reader who is deciding whether to stay gets nothing.',
    fix: 'Delete the opener and begin with the claim or the noun.',
    test: (text) => collect(text, /\b(In today'?s [a-z-]+ (?:world|landscape|market|economy)|In a world where|In the age of|Now more than ever|These days,|We live in a time when)\b[,:]?\s*/gi),
    apply: (text) =>
      text
        .replace(/\b(In today'?s [a-z-]+ (?:world|landscape|market|economy)|In a world where|In the age of|Now more than ever|These days,|We live in a time when)\b[,:]?\s*/gi, '')
        .replace(/(^|\n\n|\n)([ \t]*)([a-z])/g, (m, lead, space, letter) => `${lead}${space}${letter.toUpperCase()}`),
    example: (text, m) => ({ before: sentenceAround(text, m.index), after: sentenceAround(text.replace(/\b(In today'?s [a-z-]+ (?:world|landscape|market|economy)|In a world where|In the age of|Now more than ever|These days,|We live in a time when)\b[,:]?\s*/gi, ''), Math.max(0, m.index - 10)) })
  },
  {
    id: 'not-x-but-y',
    title: '“Not X, but Y” contrast that adds weight, not a claim',
    severity: 'high',
    why: 'The negative half names something nobody claimed, so the positive half sounds bigger than it is. It is the most common generated-prose tell.',
    fix: 'State Y on its own. Keep a contrast only when the reader actually believes X.',
    test: (text) => collect(text, /\b(?:not (?:just |only |merely |simply )?[^.,;!?\n]{2,60}?,? but [^.,;!?\n]{2,60})/gi),
    apply: null,
    example: (text, m) => ({ before: sentenceAround(text, m.index), after: sentenceAround(text, m.index).replace(/\bnot (?:just |only |merely |simply )?[^.,;!?\n]{2,60}?,? but\s+/i, '') })
  },
  {
    id: 'one-line-closer',
    title: 'One-line closer that repeats the paragraph',
    severity: 'medium',
    why: 'A three-word final sentence after every section (“That’s the point.”) is rhythm by rule. It sounds final without adding a fact.',
    fix: 'Cut the closer, or replace it with the specific consequence.',
    test: (text) => {
      const out = [];
      for (const para of paragraphs(text)) {
        const sentences = para.text.match(/[^.!?]+[.!?]?/g) || [];
        if (sentences.length < 4) continue;
        const last = sentences[sentences.length - 1].trim();
        const words = last.split(/\s+/).filter(Boolean);
        const looksLikeCta = /^(learn more|read more|get started|get in touch|see more|buy now|try it|sign up|book now|contact us)\b/i.test(last);
        if (!looksLikeCta && words.length > 0 && words.length <= 6 && /\.$/.test(last) && !/\d/.test(last)) {
          out.push({ index: para.start + para.text.lastIndexOf(last), length: last.length, match: last });
        }
      }
      return out.slice(0, 6);
    },
    apply: null,
    example: (text, m) => ({ before: m.match, after: '(delete)' })
  },
  {
    id: 'em-dash-crutch',
    title: 'Dashes used as the only connective',
    severity: 'medium',
    why: 'More than two em dashes per hundred words turns every sentence into an aside. It reads as a stylistic tic rather than a voice.',
    fix: 'Use a comma, a colon or a full stop where the dash is not doing real work. Keep one or two per page.',
    test: (text) => {
      const words = Math.max(1, wordCount(text));
      const dashes = collect(text, /[—–]/g);
      const per100 = (dashes.length / words) * 100;
      return per100 > 2 ? dashes : [];
    },
    apply: null,
    example: (text, m) => ({ before: sentenceAround(text, m.index), after: sentenceAround(text, m.index).replace(/\s*[—–]\s*/g, ', ') })
  },
  {
    id: 'forced-triad',
    title: 'Forced three-item lists',
    severity: 'low',
    why: 'Three parallel items is a rhythm, not a structure. When every sentence has three, the reader stops believing the count is real.',
    fix: 'Keep two items, or list the four or five that actually exist.',
    test: (text) => {
      const matches = collect(text, /\b[a-z][a-z-]*[^,.;\n]{0,24}, [a-z][a-z-]*[^,.;\n]{0,24}, and [a-z][a-z-]*[^,.;\n]{0,24}/gi);
      return matches.length >= 2 ? matches : [];
    },
    apply: null,
    example: (text, m) => ({ before: m.match.trim(), after: m.match.replace(/,\s*and\s+/, ', ').trim() })
  },
  {
    id: 'inflated-verbs',
    title: 'Inflated verbs doing ordinary work',
    severity: 'medium',
    why: '“Elevate”, “leverage”, “unlock” and “seamlessly” dress a plain fact as a transformation. They are the fastest way to sound like a pitch deck.',
    fix: 'Use the ordinary verb: use, improve, open, combine, ship.',
    rewrites: {
      seamlessly: 'cleanly',
      seamless: 'clean',
      leverage: 'use',
      leverages: 'uses',
      leveraging: 'using',
      elevate: 'improve',
      elevates: 'improves',
      elevating: 'improving',
      unlocking: 'opening',
      unlock: 'open',
      unlocks: 'opens',
      harness: 'use',
      harnesses: 'uses',
      empower: 'help',
      empowers: 'helps',
      revolutionizing: 'changing',
      revolutionize: 'change',
      transform: 'change',
      transforms: 'changes',
      supercharge: 'speed up',
      streamline: 'simplify',
      curate: 'choose',
      curated: 'chosen'
    },
    test: (text) => collect(text, /\b(seamless(ly)?|leverage[sd]?|leveraging|elevate[sd]?|elevating|unlock(s|ed|ing)?|harness(es|ed|ing)?|empower(s|ed|ing)?|revolutioniz(e|es|ed|ing)|transform(s|ed|ing)?|supercharge[sd]?|streamline[sd]?|curate[sd]?|curated)\b/gi),
    apply: (text) => {
      let out = text;
      for (const [word, replacement] of Object.entries(COPY_RULES.find((r) => r.id === 'inflated-verbs').rewrites)) {
        out = replacePhrase(out, word, replacement);
      }
      return out;
    },
    example: (text, m) => {
      const rule = COPY_RULES.find((r) => r.id === 'inflated-verbs');
      const replacement = rule.rewrites[m.match.toLowerCase()] || m.match;
      return { before: sentenceAround(text, m.index), after: sentenceAround(text, m.index).replace(new RegExp(escapeRe(m.match), 'i'), replacement) };
    }
  },
  {
    id: 'stock-ai-nouns',
    title: 'Stock AI nouns and metaphors',
    severity: 'medium',
    why: '“Tapestry”, “testament”, “realm”, “landscape”, “journey” and “myriad” are the vocabulary models reach for when they have nothing specific to say.',
    fix: 'Name the actual thing. If you cannot, the sentence has no content.',
    rewrites: {
      'a testament to': 'shows',
      tapestry: 'mix',
      'rich tapestry': 'mix',
      realm: 'area',
      myriad: 'many',
      holistic: 'complete',
      'in the realm of': 'in',
      'the landscape of': 'the market for',
      'navigate the': 'handle the',
      'embark on': 'start',
      'on a journey': 'over time',
      'resonates with': 'works for'
    },
    test: (text) => collect(text, /\b(a testament to|rich tapestry|tapestry|realm|myriad|holistic|in the realm of|the landscape of|navigate the|embark on|on a journey|resonates with)\b/gi),
    apply: (text) => {
      let out = text;
      for (const [phrase, replacement] of Object.entries(COPY_RULES.find((r) => r.id === 'stock-ai-nouns').rewrites)) {
        out = replacePhrase(out, phrase, replacement);
      }
      return out;
    },
    example: (text, m) => {
      const rule = COPY_RULES.find((r) => r.id === 'stock-ai-nouns');
      const replacement = rule.rewrites[m.match.toLowerCase()] || '…';
      return { before: sentenceAround(text, m.index), after: sentenceAround(text, m.index).replace(new RegExp(escapeRe(m.match), 'i'), replacement) };
    }
  },
  {
    id: 'sales-filler',
    title: 'Sales filler with no information',
    severity: 'medium',
    why: '“Look no further”, “the perfect solution” and “when it comes to” take a line and say nothing. Visitors skim exactly these lines.',
    fix: 'Delete the filler and keep the noun and the number.',
    rewrites: {
      'look no further': 'here it is',
      'in the fast-paced world of': 'in',
      'the perfect solution for': 'built for',
      'when it comes to': 'for',
      'at the end of the day': 'ultimately',
      'needless to say': '',
      'it goes without saying that': '',
      "it's important to note that": '',
      'it is worth noting that': '',
      'the fact of the matter is that': ''
    },
    test: (text) => collect(text, /\b(look no further|in the fast-paced world of|the perfect solution for|when it comes to|at the end of the day|needless to say|it goes without saying that|it'?s important to note that|it is worth noting that|the fact of the matter is that)\b/gi),
    apply: (text) => {
      let out = text;
      for (const [phrase, replacement] of Object.entries(COPY_RULES.find((r) => r.id === 'sales-filler').rewrites)) {
        out = replacePhrase(out, phrase, replacement);
      }
      return out.replace(/\s{2,}/g, ' ').replace(/\s+([.,;])/g, '$1');
    },
    example: (text, m) => {
      const rule = COPY_RULES.find((r) => r.id === 'sales-filler');
      const replacement = rule.rewrites[m.match.toLowerCase()];
      const after = sentenceAround(text, m.index).replace(new RegExp(escapeRe(m.match) + ',?\\s*', 'i'), replacement ? `${replacement} ` : '');
      return { before: sentenceAround(text, m.index), after: after.trim() };
    }
  },
  {
    id: 'chatbot-residue',
    title: 'Chat residue that never belonged to the reader',
    severity: 'high',
    why: '“I hope this helps”, “Let me know if you have any questions” and “Certainly!” are drafting moves from a conversation, not copy for a page.',
    fix: 'Delete them. If a page needs a next step, make it a button.',
    test: (text) => collect(text, /\b(I hope this helps|Hope this helps|Let me know if you (have|need)|Feel free to (ask|reach out)|Certainly!|Of course!|As an AI|Great question)\b/gi),
    apply: (text) => text.replace(/\b(I hope this helps|Hope this helps|Let me know if you (have|need)[^.!?\n]*|Feel free to (ask|reach out)[^.!?\n]*|Certainly!|Of course!|As an AI[^.!?\n]*|Great question[.!?]?)\s*/gi, ''),
    example: (text, m) => ({ before: sentenceAround(text, m.index), after: '(delete)' })
  },
  {
    id: 'adverb-stack',
    title: 'Intensifier adverbs propping up weak adjectives',
    severity: 'low',
    why: '“Very”, “truly”, “incredibly” and “extremely” ask the reader to feel something the sentence has not earned.',
    fix: 'Cut the adverb and choose a stronger adjective, or leave the plain one.',
    test: (text) => {
      const matches = collect(text, /\b(very|really|truly|incredibly|extremely|absolutely|highly|remarkably|exceptionally)\b/gi);
      return matches.length >= 3 ? matches : [];
    },
    apply: (text) => text.replace(/\b(very|really|truly|incredibly|extremely|absolutely|highly|remarkably|exceptionally)\s+/gi, ''),
    example: (text, m) => ({ before: snippet(text, m.index, m.length, 90), after: snippet(text, m.index, m.length, 90).replace(new RegExp(`\\b${m.match}\\s+`, 'i'), '') })
  },
  {
    id: 'empty-superlative',
    title: 'Superlatives with nothing behind them',
    severity: 'medium',
    why: '“World-class”, “unparalleled” and “best-in-class” are claims a competitor can copy in one keystroke, so they persuade nobody.',
    fix: 'Replace with the measurable fact: the number, the client, the time saved.',
    test: (text) => collect(text, /\b(world-class|best-in-class|unparalleled|unmatched|second to none|cutting-edge|state-of-the-art|next-generation|game-changer|groundbreaking)\b/gi),
    apply: null,
    example: (text, m) => ({ before: sentenceAround(text, m.index), after: '(name the number, client or result instead)' })
  },
  {
    id: 'vague-scale',
    title: 'Vague quantity where a number belongs',
    severity: 'low',
    why: '“Many teams”, “a range of services” and “countless hours” are unfalsifiable. A specific number is more persuasive and easier to read.',
    fix: 'Use the real count, or drop the claim.',
    test: (text) => {
      const matches = collect(text, /\b(many|various|numerous|countless|a range of|a number of|several|some of the)\b/gi);
      return matches.length >= 3 ? matches : [];
    },
    apply: null,
    example: (text, m) => ({ before: sentenceAround(text, m.index), after: '(replace with the actual count)' })
  },
  {
    id: 'intent-hedge',
    title: '“Designed to” / “aims to” instead of what it does',
    severity: 'low',
    why: '“Is designed to help you” describes intent, not behaviour. The reader has to translate it into a verb.',
    fix: 'Say what it does: “cuts the report to one page”.',
    test: (text) => collect(text, /\b(is designed to|is built to|aims to|strives to|seeks to|helps you to|allows you to)\b/gi),
    apply: (text) =>
      text
        .replace(/\bis designed to\s+/gi, '')
        .replace(/\bis built to\s+/gi, '')
        .replace(/\baims to\s+/gi, '')
        .replace(/\bstrives to\s+/gi, '')
        .replace(/\bseeks to\s+/gi, '')
        .replace(/\bhelps you to\s+/gi, '')
        .replace(/\ballows you to\s+/gi, ''),
    example: (text, m) => ({ before: sentenceAround(text, m.index), after: sentenceAround(text, m.index).replace(new RegExp(`${escapeRe(m.match)}\\s+`, 'i'), '') })
  },
  {
    id: 'generic-cta',
    title: 'Generic call-to-action labels',
    severity: 'medium',
    why: '“Learn more” and “Get started” tell the visitor nothing about what happens next, so they are the least-clicked labels on a page.',
    fix: 'Name the destination or the outcome: “See the 2026 programme”, “Book a table”, “Download the report”.',
    test: (text) => collect(text, /\b(Learn more|Get started|Get in touch|Discover more|Find out more|Read more|Click here|Submit)\b/gi),
    apply: null,
    example: (text, m) => ({ before: m.match, after: '(name the action: “Book a table”, “See the programme”)' })
  },
  {
    id: 'exclamation-stack',
    title: 'Stacked exclamation marks',
    severity: 'low',
    why: 'Two or more exclamation marks in interface copy reads as a newsletter from 2004.',
    fix: 'Keep at most one per page, and only where the moment is genuinely light.',
    test: (text) => {
      const matches = collect(text, /!/g);
      return matches.length >= 2 ? matches : [];
    },
    apply: null,
    example: (text, m) => ({ before: sentenceAround(text, m.index), after: sentenceAround(text, m.index).replace(/!/g, '.') })
  },
  {
    id: 'title-case-heading',
    title: 'Title Case Applied To Every Heading',
    severity: 'low',
    why: 'Capitalising every word in a heading is a 2016 SaaS convention. Sentence case is easier to scan and matches how people read.',
    fix: 'Use sentence case for headings and reserve capital letters for proper nouns.',
    test: (text) => {
      const out = [];
      const re = /<h[1-6][^>]*>([^<]{4,90})<\/h[1-6]>/gi;
      let m;
      while ((m = re.exec(text)) !== null) {
        const words = m[1].trim().split(/\s+/);
        if (words.length < 4) continue;
        const capped = words.filter((w) => /^[A-Z][a-z]/.test(w)).length;
        if (capped / words.length > 0.7) out.push({ index: m.index, length: m[0].length, match: m[1].trim() });
      }
      return out;
    },
    apply: null,
    example: (text, m) => {
      const lower = m.match
        .split(/\s+/)
        .map((w, i) => (i === 0 || w.length <= 3 ? w : w.toLowerCase()))
        .join(' ');
      return { before: m.match, after: lower };
    }
  },
  {
    id: 'bold-label-padding',
    title: 'Bold labels glued to short sentences',
    severity: 'low',
    why: '“**Speed:** It is fast.” repeats the label inside the sentence and bolds it for emphasis nobody needs.',
    fix: 'Drop the label and write the sentence, or use a real definition list.',
    test: (text) => collect(text, /\*\*[A-Z][^*]{2,30}:\*\*\s/g),
    apply: (text) => text.replace(/\*\*([A-Z][^*]{2,30}):\*\*\s/g, ''),
    example: (text, m) => ({ before: snippet(text, m.index, m.length, 90), after: snippet(text, m.index, m.length, 90).replace(/\*\*[^*]{2,30}:\*\*\s/, '') })
  }
];

/* ----------------------------------------------------------------- helpers */

function collect(text, re) {
  const rx = new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`);
  const out = [];
  let m;
  while ((m = rx.exec(text)) !== null) {
    out.push({ index: m.index, length: m[0].length, match: m[0] });
    if (m[0].length === 0) rx.lastIndex += 1;
    if (out.length > 400) break;
  }
  return out;
}

function paragraphs(text) {
  const out = [];
  const rx = /(?:^|\n\s*\n)([^\n][\s\S]*?)(?=\n\s*\n|$)/g;
  let m;
  while ((m = rx.exec(text)) !== null) {
    if (!m[1].trim()) continue;
    out.push({ start: m.index + m[0].indexOf(m[1]), text: m[1].trim() });
  }
  return out;
}

export const wordCount = (text) => (String(text).trim().match(/\S+/g) || []).length;

export function gradeCopy(score) {
  if (score >= 95) return 'A';
  if (score >= 85) return 'B';
  if (score >= 70) return 'C';
  if (score >= 50) return 'D';
  return 'F';
}

/**
 * Run the copy rules over a string.
 *
 * @param {string} text
 * @param {object} [options]
 * @param {boolean} [options.rewrite]  apply confident rewrites to `cleanText` (default true)
 * @param {number} [options.maxExamples] examples kept per rule (default 3)
 */
export function humanize(text, options = {}) {
  const { rewrite = true, maxExamples = 3 } = options;
  const source = String(text ?? '');
  if (!source.trim()) {
    return { ok: false, error: 'Empty input: pass UI copy, a doc or a file path.', score: null, grade: null, findings: [], cleanText: '', summary: {} };
  }

  const starts = lineStarts(source);
  const findings = [];
  let cleanText = source;

  for (const rule of COPY_RULES) {
    const matches = rule.test(source);
    if (!matches.length) continue;
    const examples = matches.slice(0, maxExamples).map((m) => {
      const ex = rule.example ? rule.example(source, m) : { before: snippet(source, m.index, m.length, 120), after: null };
      return {
        line: lineOf(starts, m.index),
        before: ex.before,
        after: ex.after
      };
    });
    findings.push({
      id: rule.id,
      title: rule.title,
      severity: rule.severity,
      count: matches.length,
      why: rule.why,
      fix: rule.fix,
      rewritable: Boolean(rule.apply),
      examples
    });
    if (rewrite && rule.apply) cleanText = rule.apply(cleanText);
  }

  const deduction = findings.reduce((sum, f) => sum + SEVERITY_WEIGHT[f.severity] * Math.min(f.count, 3), 0);
  const score = Math.max(0, Math.min(100, 100 - deduction));
  const order = { high: 0, medium: 1, low: 2 };
  findings.sort((a, b) => order[a.severity] - order[b.severity] || b.count - a.count);

  const words = wordCount(source);
  return {
    ok: true,
    score,
    grade: gradeCopy(score),
    words,
    findings,
    cleanText: rewrite ? cleanText.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim() : source,
    summary: {
      rulesRun: COPY_RULES.length,
      rulesMatched: findings.length,
      bySeverity: {
        high: findings.filter((f) => f.severity === 'high').length,
        medium: findings.filter((f) => f.severity === 'medium').length,
        low: findings.filter((f) => f.severity === 'low').length
      },
      manualFixes: findings.filter((f) => !f.rewritable).length,
      changed: cleanText.trim() !== source.trim()
    }
  };
}

/** Compact terminal report for CI logs. */
export function formatCopyReport(result) {
  if (!result.ok) return `UNSLOPME COPY: ${result.error}`;
  const lines = [`UNSLOPME COPY REPORT`, `score ${result.score}/100 · grade ${result.grade} · ${result.words} words`];
  if (!result.findings.length) lines.push('', 'No AI-sounding prose patterns found.');
  for (const f of result.findings) {
    lines.push('', `[${f.severity.toUpperCase()}] ${f.title} ×${f.count}`);
    for (const ex of f.examples) {
      lines.push(`   line ${ex.line}: ${ex.before}`);
      if (ex.after) lines.push(`        → ${ex.after}`);
    }
  }
  return lines.join('\n');
}

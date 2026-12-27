/**
 * Rendering for `unslopme stack` and the `recommend_stack` tool.
 *
 * The terminal version is a shelf-by-shelf list an engineer can act on in one
 * screen per category; the Markdown version is the same data for a pull request
 * or a brief. Neither adds praise or a summary score: a stack is a decision
 * list, not a grade.
 */

import {
  STACK_CATEGORIES,
  STACK_PRACTICES,
  STACK_SKILLS,
  getStackCategory,
  listSkillLibraries,
  recommendStack,
  stackCounts,
} from '../rules/stack-skills.js';

const CODES = {
  reset: '\u001b[0m',
  bold: '\u001b[1m',
  dim: '\u001b[2m',
  teal: '\u001b[36m',
  gray: '\u001b[90m',
};

const paint = (enabled, code, text) => (enabled ? `${code}${text}${CODES.reset}` : String(text));

const KIND_LABEL = {
  engine: 'engine',
  library: 'library',
  tool: 'tool',
  skill: 'agent skill',
  components: 'components',
  sections: 'sections',
  templates: 'templates',
  kit: 'starter kit',
  'design-system': 'design system',
  builder: 'builder',
  fonts: 'typefaces',
  mockup: 'mockup tool',
  video: 'video',
  backgrounds: 'backgrounds',
  icons: 'icons',
  illustration: 'illustration',
  imagery: 'imagery',
  animation: 'animation',
  inspiration: 'gallery',
};

const kindLabel = (kind) => KIND_LABEL[kind] || kind;

/** `01  Motion  ·  engine  ·  MIT` plus the install line and the URL. */
function entryLines(entry, color, index) {
  const head = [
    `${String(index).padStart(2, '0')}  ${paint(color, CODES.bold, entry.name)}`,
    paint(color, CODES.gray, kindLabel(entry.kind)),
    entry.install ? paint(color, CODES.teal, entry.install) : paint(color, CODES.gray, 'no install'),
  ];
  const lines = [head.join(paint(color, CODES.gray, '  ·  '))];
  lines.push(`    ${entry.summary}`);
  lines.push(paint(color, CODES.dim, `    ${entry.useWhen}`));
  const where = [entry.url, entry.license].filter(Boolean).join('  ·  ');
  lines.push(paint(color, CODES.gray, `    ${where}`));
  if (entry.caveat) lines.push(paint(color, CODES.dim, `    watch: ${entry.caveat}`));
  return lines;
}

/**
 * @param {{category?: string, color?: boolean, practices?: boolean, query?: string}} [options]
 */
export function formatStackTerminal(options = {}) {
  const color = Boolean(options.color);
  const category = options.category && options.category !== 'all' ? options.category : null;
  if (category && !getStackCategory(category)) throw new Error(`Unknown stack category "${category}".`);
  const groups = category ? STACK_CATEGORIES.filter((entry) => entry.id === category) : STACK_CATEGORIES;
  const counts = stackCounts();
  const total = category ? counts[category] : STACK_SKILLS.length;

  const lines = [];
  lines.push(paint(color, CODES.bold, 'UNSLOPME STACK'));
  lines.push(
    paint(
      color,
      CODES.dim,
      `${total} curated ${total === 1 ? 'entry' : 'entries'}${category ? ` in ${category}` : ` · ${STACK_CATEGORIES.map((entry) => `${counts[entry.id]} ${entry.id}`).join(' · ')}`}`,
    ),
  );
  lines.push('');

  for (const group of groups) {
    const entries = listSkillLibraries({ category: group.id, query: options.query });
    if (!entries.length) continue;
    lines.push(paint(color, CODES.bold, group.name.toUpperCase()));
    lines.push(paint(color, CODES.dim, group.blurb));
    lines.push('');
    entries.forEach((entry, index) => {
      lines.push(...entryLines(entry, color, index + 1));
      lines.push('');
    });
  }

  if (options.practices !== false) {
    lines.push(paint(color, CODES.bold, 'PRACTICE'));
    for (const practice of STACK_PRACTICES) {
      lines.push(`- ${practice.title}. ${practice.detail}`);
    }
    lines.push('');
  }

  lines.push(paint(color, CODES.dim, 'Next: `unslopme stack motion --json`, or call recommend_stack with a need such as "product hero with depth".'));
  return lines.join('\n');
}

/** Markdown version, for a brief, a PR or a bot message. */
export function formatStackMarkdown(category = 'all') {
  const valid = category === 'all' ? null : getStackCategory(category);
  if (category !== 'all' && !valid) throw new Error(`Unknown stack category "${category}".`);
  const groups = valid ? [valid] : STACK_CATEGORIES;
  const lines = ['# The Non-Slop Stack', ''];

  for (const group of groups) {
    const entries = listSkillLibraries({ category: group.id });
    if (!entries.length) continue;
    lines.push(`## ${group.name}`, '', group.blurb, '');
    entries.forEach((entry, index) => {
      lines.push(`**${index + 1}. ${entry.name}** · ${kindLabel(entry.kind)}${entry.install ? ` · \`${entry.install}\`` : ''}`);
      lines.push('');
      lines.push(entry.summary);
      lines.push('');
      lines.push(`- Use when: ${entry.useWhen}`);
      lines.push(`- Where: ${entry.url}`);
      if (entry.repo) lines.push(`- Source: ${entry.repo}`);
      lines.push(`- Licence: ${entry.license}`);
      if (entry.caveat) lines.push(`- Watch out: ${entry.caveat}`);
      lines.push('');
    });
  }

  lines.push('## Practices that make it a stack', '');
  for (const practice of STACK_PRACTICES) lines.push(`- **${practice.title}.** ${practice.detail}`);
  return lines.join('\n');
}

/** Markdown for a `recommendStack()` result. */
export function formatRecommendation(result) {
  const lines = [`# Recommended stack${result.category !== 'all' ? ` — ${result.category}` : ''}`, '', result.note, ''];
  for (const group of result.picks) {
    lines.push(`## ${group.name}`, '');
    for (const item of group.items) {
      lines.push(`**${item.name}** · ${kindLabel(item.kind)}${item.install ? ` · \`${item.install}\`` : ''}`);
      lines.push('');
      lines.push(item.summary);
      lines.push('');
      lines.push(`- Use when: ${item.useWhen}`);
      lines.push(`- Why this one: ${item.why}`);
      lines.push(`- Where: ${item.url}`);
      if (item.repo) lines.push(`- Source: ${item.repo}`);
      lines.push(`- Licence: ${item.license}`);
      if (item.caveat) lines.push(`- Watch out: ${item.caveat}`);
      lines.push('');
    }
  }
  lines.push('## Practices that make it a stack', '');
  for (const practice of result.practices) lines.push(`- **${practice.title}.** ${practice.detail}`);
  return lines.join('\n');
}

/** One line for `unslopme check` or a bot reply. */
export function formatStackHints(hints = []) {
  return hints.map((hint) => `${hint.title} — ${hint.why}${hint.install ? ` (${hint.install})` : ''}`).join('\n');
}

export { recommendStack };

export default { formatStackTerminal, formatStackMarkdown, formatRecommendation, formatStackHints };

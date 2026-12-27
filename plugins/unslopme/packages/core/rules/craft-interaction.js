/**
 * Craft checks for interaction states and streaming layout.
 *
 * Both defects survive a screenshot review, which is why they need a rule:
 *
 *  - A control can look finished at rest and stay identical under the pointer.
 *    The markup has a button, the stylesheet has a `:hover` rule, and the rule
 *    only sets `cursor: pointer`, so nothing about the control moves.
 *  - A streamed answer, feed or result list is inserted after paint into a
 *    container with no reserved height, so everything below it jumps. The
 *    screenshot after the stream looks fine; the first second did not.
 *
 * These are the source-level half of the 1.3.0 gates. The browser half lives in
 * `packages/verify-harness/src/checks/hover.mjs` and `.../stability.mjs`, which
 * measure the computed style delta and the layout shift on a real page.
 */

import { createFinding } from '../lib/findings.js';
import { buildLineIndex, lineAt, excerpt } from '../lib/text.js';

function findAll(text, pattern) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const regex = new RegExp(pattern.source, flags);
  const results = [];
  let match;
  while ((match = regex.exec(text))) {
    results.push({ index: match.index, text: match[0], groups: match.slice(1) });
    if (match.index === regex.lastIndex) regex.lastIndex += 1;
    if (results.length > 200) break;
  }
  return results;
}

function evidenceFor(file, index, note, radius = 70) {
  return {
    file: file.label,
    line: lineAt(file.lineStarts || buildLineIndex(file.content), index) + (file.lineOffset || 0),
    snippet: excerpt(file.content, index, radius),
    value: note,
  };
}

/* ---------------------------------------------------------------- patterns */

const INTERACTIVE_ELEMENT =
  /<(?:button|a|summary)\b[^>]*>|<(?:input|select|textarea)\b[^>]*>|role\s*=\s*["'](?:button|tab|switch|link)["']/gi;

const CLICKABLE_CARD =
  /<(?:article|div|li|section)\b[^>]*(?:class|className)\s*=\s*["'][^"']*\b(?:card|tile|panel|row|item)\b[^"']*["'][^>]*>/gi;

const ANY_HOVER_SELECTOR = /:hover\b/;
const ANY_FOCUS_SELECTOR = /:focus(?:-visible|-within)?\b/;

const VISUAL_HOVER_PROPERTY =
  /(?:^|[;{\s])(?:transform|translate|rotate|scale|background(?:-color|-image|-size|-position)?|color|border(?:-color|-width|-bottom|-top)?|box-shadow|filter|opacity|text-decoration(?:-color|-line|-thickness)?|letter-spacing|outline(?:-color|-offset|-width)?|clip-path|backdrop-filter)\s*:/i;

const STREAM_CONTAINER =
  /<(?:div|section|main|ul|ol|article|aside)\b[^>]*(?:aria-live\s*=\s*["'](?:polite|assertive)["']|role\s*=\s*["'](?:log|status|feed|log)["']|(?:class|className)\s*=\s*["'][^"']*\b(?:stream|streaming|feed|live-log|chat-log|message-list|messages|results-list|token-stream)\b[^"']*["'])[^>]*>/gi;

const RESERVED_SPACE =
  /(?:min-height|height|aspect-ratio|contain-intrinsic-size|content-visibility|overflow-anchor)\s*:/i;

const CONTAINMENT_STYLE =
  /contain\s*:\s*(?:layout|paint|content|strict|size)|contain-intrinsic-size\s*:|content-visibility\s*:/i;

/* ------------------------------------------------------------------- rules */

export const INTERACTION_RULES = [
  {
    id: 'flat-hover-state',
    title: 'Interactive control with no visible hover or focus change',
    area: 'Interaction',
    severity: 'medium',
    weight: 5,
    description:
      'The page has buttons, links or clickable cards, but no style rule that changes anything visible when the pointer is over them or when they take keyboard focus. A `:hover` that only sets `cursor: pointer` does not count: the control looks identical to its resting state, so the reader cannot tell it is alive.',
    fix:
      'Give every control one visible change on `:hover` and one on `:focus-visible`: a fill shift, a border colour, a 1 to 2% scale, a small translate, an underline or a shadow. Keep the change under 200ms, and never remove the focus ring without a replacement.',
    detect(ctx) {
      const hoverBodies = [];
      let utilityHover = false;
      for (const file of ctx.allFiles) {
        for (const match of findAll(file.content, /:hover\b[^{}]*\{([^{}]*)\}/g)) {
          hoverBodies.push(match.groups[0] || '');
        }
        if (file.kind === 'markup' || file.kind === 'component' || file.kind === 'script') {
          if (/\bhover:(?:bg|text|border|shadow|scale|translate|rotate|opacity|underline|ring|from|to|via|brightness|saturate|backdrop)-/.test(file.content)) utilityHover = true;
          if (/\b(?:whileHover|whileFocus|whileTap)\s*=/.test(file.content)) utilityHover = true;
        }
      }
      const hasVisualHover = utilityHover || hoverBodies.some((body) => VISUAL_HOVER_PROPERTY.test(body));
      if (hasVisualHover) return [];

      const anyHover = ctx.allFiles.some((file) => ANY_HOVER_SELECTOR.test(file.content));
      const anyFocus = ctx.allFiles.some((file) => ANY_FOCUS_SELECTOR.test(file.content));
      const hasStyles = ctx.allFiles.some((file) => /[^{}]+\{[^{}]*:[^{}]*\}/.test(file.content));
      if (!hasStyles) return [];

      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['markup', 'component'].includes(file.kind)) continue;
        const controls = findAll(file.content, INTERACTIVE_ELEMENT);
        const cards = findAll(file.content, CLICKABLE_CARD);
        const candidates = [...controls, ...cards].sort((a, b) => a.index - b.index);
        if (!candidates.length) continue;
        if (controls.length < 2 && !cards.length) continue;
        const note = !anyHover
          ? 'no :hover rule anywhere in the stylesheet'
          : !anyFocus && !hasVisualHover
            ? ':hover rules change nothing visible and there is no :focus-visible state'
            : ':hover changes only the cursor or a non-visual property';
        for (const candidate of candidates.slice(0, 4)) {
          hits.push(evidenceFor(file, candidate.index, note));
        }
        if (hits.length >= 4) break;
      }
      // A page with stylesheets but no interactive element is not this defect.
      return hits;
    },
  },
  {
    id: 'uncontained-stream',
    title: 'Streamed or late-loaded container with no reserved space',
    area: 'Layout',
    severity: 'medium',
    weight: 4,
    description:
      'A container that fills after paint — a streamed model answer, a live feed, a results list, a chat log — has no `min-height`, `aspect-ratio` or `contain-intrinsic-size`. Every token that arrives pushes the rest of the page down, which is the layout shift a reader feels as the page twitching under the cursor.',
    fix:
      'Reserve the region: give the container a `min-height` for the first two or three lines, or `contain-intrinsic-size` with `content-visibility: auto` for long lists. Insert arriving content at the end of a reserved block, and keep the growing column away from the controls the reader is aiming at.',
    detect(ctx) {
      const styledBlocks = [];
      for (const file of ctx.allFiles) {
        if (file.kind !== 'style' && file.kind !== 'component') continue;
        for (const match of findAll(file.content, /\{([^{}]*)\}/g)) styledBlocks.push(match.groups[0] || '');
      }
      const contained = ctx.allFiles.some((file) => CONTAINMENT_STYLE.test(file.content)) ||
        styledBlocks.some((block) => RESERVED_SPACE.test(block) && /min-height|aspect-ratio|contain-intrinsic-size/i.test(block));

      const hits = [];
      for (const file of ctx.allFiles) {
        if (!['markup', 'component'].includes(file.kind)) continue;
        const matches = findAll(file.content, STREAM_CONTAINER);
        for (const match of matches) {
          const tag = match.text;
          if (RESERVED_SPACE.test(tag)) continue; // inline reservation counts
          const className = (tag.match(/(?:class|className)\s*=\s*["']([^"']*)/) || [])[1] || '';
          const first = className.trim().split(/\s+/).filter(Boolean)[0];
          const safe = first ? first.replace(/[^a-zA-Z0-9_-]/g, '') : '';
          const ruleForClass = safe
            ? ctx.allFiles.some(
                (sheet) =>
                  sheet.kind === 'style' &&
                  new RegExp('\\.' + safe + '[^{]*\\{[^}]*(?:min-height|aspect-ratio|contain-intrinsic-size)[^}]*\\}', 'i').test(sheet.content),
              )
            : false;
          if (ruleForClass || (contained && safe === '')) continue;
          hits.push(evidenceFor(file, match.index, `${safe || 'stream container'} has no reserved height or containment`));
          if (hits.length >= 4) break;
        }
        if (hits.length >= 4) break;
      }
      return hits;
    },
  },
];

export function interactionRuleIds() {
  return INTERACTION_RULES.map((rule) => rule.id);
}

/**
 * Run only the interaction and streaming checks.
 */
export function runInteractionChecks(ctx, options = {}) {
  const only = Array.isArray(options.only) && options.only.length ? new Set(options.only) : null;
  const findings = [];
  for (const rule of INTERACTION_RULES) {
    if (only && !only.has(rule.id)) continue;
    let hits = [];
    try {
      hits = rule.detect(ctx) || [];
    } catch {
      hits = [];
    }
    if (!hits.length) continue;
    findings.push(
      createFinding({
        id: rule.id,
        title: rule.title,
        category: 'craft',
        severity: rule.severity,
        weight: rule.weight,
        message: rule.description,
        fix: rule.fix,
        evidence: hits,
        count: hits.length,
        source: 'craft',
        tags: ['craft', rule.area],
      }),
    );
  }
  return findings;
}

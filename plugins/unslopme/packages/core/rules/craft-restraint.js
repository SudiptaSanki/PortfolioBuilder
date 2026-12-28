/**
 * v1.4.0 — Radical Restraint & CSSOM craft rules.
 *
 * Two December 2026 lessons, encoded as static checks:
 *
 *  1. Radical Restraint (anti-HUD): a hero buried under fake telemetry
 *     (coordinates, bearings, clocks, figure numbers), numeric KPI strips,
 *     walls of pill badges and ALL-CAPS eyebrows spends its attention on
 *     interface noise instead of the work. Filed under "Radical Restraint".
 *
 *  2. ui-skills.com CSSOM craft: `:hover` rules that leak outside
 *     `@media (hover: hover)` latch after a tap on touch screens, `ease-in`
 *     opens and `scale(0)` pop-ins feel mechanical, a `<dialog>`/drawer with no
 *     `overscroll-behavior: contain` chains its scroll to the page behind it,
 *     and a tap target under 44px is a miss waiting to happen.
 *
 * The runtime half of these rules lives in the verify harness
 * (`touch-targets`, `hover-media-query`, `ease-in-transition`,
 * `dialog-overscroll`).
 */

import { createFinding } from '../lib/findings.js';
import { buildLineIndex, lineAt, excerpt } from '../lib/text.js';

function findAll(text, pattern, limit = 200) {
  const flags = pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`;
  const regex = new RegExp(pattern.source, flags);
  const results = [];
  let match;
  while ((match = regex.exec(text))) {
    results.push({ index: match.index, text: match[0], groups: match.slice(1) });
    if (match.index === regex.lastIndex) regex.lastIndex += 1;
    if (results.length > limit) break;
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

function stripTags(html) {
  return String(html || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Blank out <script> and <style> bodies so offset-preserving regexes only
 *  read visible markup. */
function maskNonVisible(source) {
  return String(source).replace(
    /(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi,
    (match, open, tag, body, close) => open + ' '.repeat(body.length) + close,
  );
}

function heroOf(doc) {
  const elements = doc.elements || [];
  return (
    elements.find((element) => {
      const tokens = `${(element.classes || []).join(' ')} ${element.id || ''}`;
      return /(?:^|[-_ ])(?:hero|masthead)(?:[-_ ]|$)/i.test(tokens);
    }) || null
  );
}

function heroRange(doc) {
  const hero = heroOf(doc);
  if (!hero) return null;
  const source = doc.file.content;
  return { start: hero.start, end: hero.end == null ? source.length : hero.end, element: hero };
}

function within(element, range) {
  return element.start >= range.start && element.start < range.end;
}

/* ------------------------------------------------------------------ patterns */

const COORDINATES = /\b\d{1,3}\.\d{2,}\s*°\s*[NSEW]\b/g;
const BEARING = /\b(?:AZ|BEARING|BRG|HDG|HEADING)\s*[:/·|\-–]?\s*\d{1,3}\s*°?/gi;
const HUD_MODE = /\b(?:MODE|SECTOR|PHASE|STATUS)\s*\/\/\s*[A-Z]{3,}/g;
const FIGURE_LABEL = /(?:\bFIG\.?\s*0?\d+\b|\bSHEET\s+0?\d+\s+OF\s+0?\d+\b)/gi;
const FRACTION_TAG = />\s*0\d\s*\/\s*0\d\s*</g;
const LOCAL_CLOCK = /\b(?:LOCAL\s*(?:TIME|HRS?|CLOCK)|GMT\s*[+-]\s*\d{1,2}(?::\d{2})?|UTC\s*[+-]\s*\d{2}:\d{2})\b/gi;
const LATLON = /\b(?:LAT|LON|LNG)\s*[:·]?\s*-?\d{1,3}\.\d+/gi;

const HUD_PATTERNS = [
  { pattern: COORDINATES, label: 'fake coordinates' },
  { pattern: BEARING, label: 'fake bearing readout' },
  { pattern: HUD_MODE, label: 'fake HUD mode string' },
  { pattern: FIGURE_LABEL, label: 'drawing-sheet figure label' },
  { pattern: FRACTION_TAG, label: 'fraction counter chip' },
  { pattern: LOCAL_CLOCK, label: 'fake local-clock stamp' },
  { pattern: LATLON, label: 'fake latitude/longitude text' },
];

const STAT_TOKEN = /(?:^|[-_])(?:stat|stats|kpi|metric|metrics|odometer|figure)(?:$|[-_])/i;
const PILL_TOKEN = /(?:^|[-_])(?:pill|chip|badge)(?:$|[-_])/i;
const EYEBROW_TOKEN = /(?:^|[-_])(?:eyebrow|kicker|overline|pretitle)(?:$|[-_])/i;
const CONTROL_CLUSTER = /(?:^|[-_])(?:controls|actions|toolbar|cluster|pills|badges|pillwall)(?:$|[-_])/i;

const EASE_IN_VALUE = /(?:^|[\s,(])ease-in(?![\w-])/i;
const SCALE_ZERO = /scale\(\s*0(?:\.0+)?\s*[,)]/i;
const HOVER_MEDIA = /(?:any-)?hover\s*:\s*hover/i;
const INTERACTIVE_SELECTOR =
  /(?:^|[\s,>+~])(?:button\b|\[role\s*=\s*["']?(?:button|tab|switch|slider|checkbox)["']?\]|\.(?:btn|button|icon-btn|icon-button|iconbtn|tab|tab-btn)\b)/i;

/* ------------------------------------------------------------------- rules */

export const RESTRAINT_RULES = [
  {
    id: 'fake-hud-telemetry',
    title: 'Fake HUD telemetry used as interface chrome',
    area: 'Radical Restraint',
    severity: 'medium',
    weight: 6,
    description:
      'Coordinates, bearings, mode strings, figure numbers, fraction chips and local-clock stamps belong to a drafting sheet, not to a hero. Stamped around a scene they read as fake instrument panel and pull attention off the work.',
    fix:
      'Delete the telemetry. Let the scene, the type and negative space carry the first screen. If a coordinate line genuinely belongs to the piece, render it once as a single muted 9px edge line — never a boxed HUD or a cluster of readouts.',
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents || []) {
        const source = maskNonVisible(document.file.content);
        for (const entry of HUD_PATTERNS) {
          for (const match of findAll(source, entry.pattern, 4)) {
            const text = match.text.replace(/\s+/g, ' ').trim().slice(0, 42);
            hits.push(evidenceFor(document.file, match.index, `${entry.label} “${text}”`));
            if (hits.length >= 6) return hits;
          }
        }
      }
      return hits;
    },
  },
  {
    id: 'hud-stat-strip',
    title: 'Numeric KPI stat strip inside the hero',
    area: 'Radical Restraint',
    severity: 'medium',
    weight: 5,
    description:
      'Four or more numeric stat tiles (04 · 4.8M · 09 · 60) lined up in the hero turn the first screen into a dashboard. The numbers look like proof but carry no context before the fold.',
    fix:
      'Move the numbers below the fold or into a click-to-open sheet, keep at most one proof point beside the headline, and let the scene or type own the hero.',
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents || []) {
        const range = heroRange(document);
        if (!range) continue;
        const source = document.file.content;
        let count = 0;
        for (const element of document.elements || []) {
          if (!within(element, range)) continue;
          const tokens = (element.classes || []).join(' ');
          if (!STAT_TOKEN.test(tokens)) continue;
          if (element.innerStart == null || element.innerEnd == null) continue;
          const text = stripTags(source.slice(element.innerStart, element.innerEnd));
          if (text.length > 0 && text.length <= 12 && /\d/.test(text)) count += 1;
        }
        if (count >= 4) {
          hits.push(evidenceFor(document.file, range.start, `${count} numeric stat tiles sit inside the hero`));
          if (hits.length >= 3) break;
        }
      }
      return hits;
    },
  },
  {
    id: 'pill-wall-cluster',
    title: 'Stacked pill badges and button clusters',
    area: 'Radical Restraint',
    severity: 'medium',
    weight: 5,
    description:
      'Five or more pills, chips or badges — or a row of pill buttons in a hero control cluster — read as a committee of controls. Each one dilutes the one action that matters.',
    fix:
      'Keep at most one primary control and two quiet text links in the hero. Use the object or scene itself as the interface (click the item to open it), and move secondary toggles into a sheet or below the fold.',
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents || []) {
        const range = heroRange(document);
        if (!range) continue;
        let pills = 0;
        let buttons = 0;
        for (const element of document.elements || []) {
          if (!within(element, range)) continue;
          const tokens = element.classes || [];
          if (tokens.some((token) => PILL_TOKEN.test(token))) pills += 1;
          if (element.name === 'button') {
            const parentTokens = ((element.parentNode && element.parentNode.classes) || []).join(' ');
            if (parentTokens && CONTROL_CLUSTER.test(parentTokens)) buttons += 1;
          }
        }
        const total = pills + buttons;
        if (total >= 5) {
          hits.push(evidenceFor(document.file, range.start, `${pills} pill/chip/badge elements and ${buttons} clustered buttons in the hero`));
          if (hits.length >= 3) break;
        }
      }
      return hits;
    },
  },
  {
    id: 'allcaps-eyebrow',
    title: 'ALL-CAPS eyebrow above a heading',
    area: 'Radical Restraint',
    severity: 'low',
    weight: 4,
    description:
      'An eyebrow or kicker set in full capitals above every heading is one of the loudest generated-page tells. It adds a label where the headline should already be speaking.',
    fix:
      'Delete the eyebrow, or write it in sentence case with a real sentence that adds information the headline does not. Spend the boldness on one place instead of a label on every section.',
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents || []) {
        const source = document.file.content;
        for (const element of document.elements || []) {
          const tokens = element.classes || [];
          if (!tokens.some((token) => EYEBROW_TOKEN.test(token))) continue;
          if (element.innerStart == null || element.innerEnd == null) continue;
          const text = stripTags(source.slice(element.innerStart, element.innerEnd));
          if (text.length < 2 || text.length > 48) continue;
          const letters = text.replace(/[^A-Za-z]/g, '');
          if (letters.length < 3) continue;
          if (letters !== letters.toUpperCase()) continue;
          hits.push(evidenceFor(document.file, element.start, `ALL-CAPS eyebrow “${text}”`));
          if (hits.length >= 4) return hits;
        }
      }
      return hits;
    },
  },
  {
    id: 'hover-outside-hover-media',
    title: ':hover rules outside @media (hover: hover)',
    area: 'CSSOM',
    severity: 'low',
    weight: 4,
    description:
      'A :hover rule written at the top level of the stylesheet sticks after a tap on a touch screen: the first tap applies the hover style and the second tap finally activates the control. Only hover-capable pointers should ever see it.',
    fix:
      'Wrap every hover-only block in `@media (hover: hover) { … }`. Keep `:focus-visible` outside the media query so keyboard users still get the state.',
    detect(ctx) {
      const hits = [];
      const seen = new Set();
      for (const sheet of ctx.stylesheets || []) {
        for (const declaration of sheet.declarations || []) {
          if (!/:hover\b/.test(declaration.selector || '')) continue;
          if (HOVER_MEDIA.test(declaration.atRule || '')) continue;
          const key = `${sheet.file.label}:${declaration.line}:${declaration.selector}`;
          if (seen.has(key)) continue;
          seen.add(key);
          hits.push(evidenceFor(sheet.file, declaration.offset, `“${declaration.selector}” hover rule is not wrapped in @media (hover: hover)`));
          if (hits.length >= 6) return hits;
        }
      }
      return hits;
    },
  },
  {
    id: 'ease-in-motion',
    title: 'ease-in open or scale(0) pop-in',
    area: 'Motion',
    severity: 'low',
    weight: 4,
    description:
      'An ease-in curve starts slow and snaps at the end, which reads as a stutter on a UI open. A scale(0) start collapses the element to nothing and pops it back, which feels mechanical beside an ease-out or spring entrance.',
    fix:
      'Use an ease-out or spring curve (`cubic-bezier(0.22, 1, 0.36, 1)` or the library spring) for opens, and start from `scale(0.96)` with opacity instead of `scale(0)`.',
    detect(ctx) {
      const hits = [];
      for (const sheet of ctx.stylesheets || []) {
        for (const declaration of sheet.declarations || []) {
          if (/keyframes/i.test(declaration.atRule || '')) continue;
          const prop = declaration.prop;
          let note = '';
          if (
            ['transition', 'transition-timing-function', 'animation', 'animation-timing-function'].includes(prop) &&
            EASE_IN_VALUE.test(declaration.value)
          ) {
            note = `ease-in timing in ${prop}`;
          } else if (prop === 'transform' && SCALE_ZERO.test(declaration.value)) {
            note = 'transform opens from scale(0)';
          } else if (prop === 'scale' && /^0(?:\.0+)?$/.test(declaration.value.trim())) {
            note = 'scale starts at 0';
          }
          if (!note) continue;
          hits.push(evidenceFor(sheet.file, declaration.offset, `${note}: ${declaration.raw.slice(0, 70)}`));
          if (hits.length >= 6) return hits;
        }
      }
      return hits;
    },
  },
  {
    id: 'dialog-missing-overscroll',
    title: 'Dialog or drawer with no overscroll-behavior: contain',
    area: 'CSSOM',
    severity: 'low',
    weight: 4,
    description:
      'When a dialog, drawer or sheet scrolls to its end, the scroll chains straight to the page behind it. The reader loses their place in both layers at once.',
    fix:
      'Add `overscroll-behavior: contain` to every scrollable dialog, drawer, menu and side panel, and clip the page scroll while the layer is open.',
    detect(ctx) {
      let first = null;
      for (const document of ctx.documents || []) {
        for (const element of document.elements || []) {
          const role = (element.attrs && (element.attrs.role || '')).toLowerCase();
          const tokens = (element.classes || []).join(' ');
          const isDialog =
            element.name === 'dialog' ||
            role === 'dialog' ||
            role === 'alertdialog' ||
            (element.attrs && String(element.attrs['aria-modal'] || '') === 'true') ||
            /(?:^|[-_ ])(?:dialog|drawer|modal-panel|sheet)(?:$|[-_ ])/i.test(tokens);
          if (isDialog) {
            first = { document, element };
            break;
          }
        }
        if (first) break;
      }
      if (!first) return [];
      const contained = (ctx.declarations || []).some(
        (declaration) =>
          /^overscroll-behavior(?:-[xy])?$/.test(declaration.prop) && /contain/i.test(declaration.value),
      );
      if (contained) return [];
      return [evidenceFor(first.document.file, first.element.start, 'dialog/drawer layer with no overscroll-behavior: contain anywhere in the styles')];
    },
  },
  {
    id: 'touch-target-undersized',
    title: 'Button sized under the 44px touch target',
    area: 'Touch',
    severity: 'low',
    weight: 4,
    description:
      'A button, tab or icon control with an explicit width or height under 44px is easy to miss on a phone. The pointer looks precise on desktop and fails on a thumb.',
    fix:
      'Give every button, tab, icon link and nav control a 44×44px minimum hit area — `min-width: 44px; min-height: 44px` (or 44px padding on one axis) — even when the visible glyph is smaller.',
    detect(ctx) {
      const hits = [];
      const seen = new Set();
      for (const sheet of ctx.stylesheets || []) {
        for (const declaration of sheet.declarations || []) {
          const prop = declaration.prop;
          if (prop !== 'width' && prop !== 'height' && prop !== 'min-width' && prop !== 'min-height') continue;
          if (!INTERACTIVE_SELECTOR.test(declaration.selector || '')) continue;
          if (/::?(?:before|after)\b/.test(declaration.selector || '')) continue;
          const match = /^(\d+(?:\.\d+)?)px$/i.exec(String(declaration.value).trim());
          if (!match) continue;
          const value = Number(match[1]);
          if (value <= 0 || value >= 44) continue;
          const key = `${declaration.selector}|${prop}|${value}`;
          if (seen.has(key)) continue;
          seen.add(key);
          hits.push(evidenceFor(sheet.file, declaration.offset, `${prop}: ${value}px leaves a ${value}px hit area on “${declaration.selector.slice(0, 44)}”`));
          if (hits.length >= 6) return hits;
        }
      }
      return hits;
    },
  },
];

export function restraintRuleIds() {
  return RESTRAINT_RULES.map((rule) => rule.id);
}

/** Run only the v1.4.0 Radical Restraint & CSSOM checks. */
export function runRestraintChecks(ctx, options = {}) {
  const only = Array.isArray(options.only) && options.only.length ? new Set(options.only) : null;
  const findings = [];
  for (const rule of RESTRAINT_RULES) {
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

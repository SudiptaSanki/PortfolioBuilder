/**
 * UnslopMe rule catalogue.
 *
 * Two groups of checks, all dependency-free and deterministic:
 *
 *   SLOP_INDICATORS     20 interface, typography, copy and effect tells that
 *                       make a page read as "generated".
 *   STRUCTURAL_CHECKS   14 layout, colour, motion and content defects that make
 *                       a page read as a template.
 *
 * Every check exposes `scan(doc)` returning `{ count, evidence }` or `null`.
 * `doc` is `{ text, filename, starts, isProject }`. The catalogue is data, so
 * the same objects drive the auditor, the MCP resources and the docs site.
 */

import { hexToHsl, isNearBlack, isWarmCream, parseColor } from './palette.js';

/** How much each severity costs the 100-point craft score. */
export const SEVERITY_WEIGHT = { high: 9, medium: 6, low: 3 };

export const CATEGORIES = {
  ui: 'Interface chrome',
  type: 'Typography',
  copy: 'Copy and content',
  color: 'Colour and effects',
  layout: 'Layout and structure',
  motion: 'Motion and accessibility',
  content: 'Placeholder content'
};

/* ------------------------------------------------------------------ helpers */

export function lineStarts(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i += 1) if (text.charCodeAt(i) === 10) starts.push(i + 1);
  return starts;
}

/** 1-based line number for a character offset. */
export function lineOf(starts, offset) {
  let low = 0;
  let high = starts.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (starts[mid] <= offset) {
      if (mid === starts.length - 1 || starts[mid + 1] > offset) return mid + 1;
      low = mid + 1;
    } else high = mid - 1;
  }
  return 1;
}

export function snippet(text, offset, matchLength = 0, max = 120) {
  const lineStart = text.lastIndexOf('\n', offset) + 1;
  let lineEnd = text.indexOf('\n', offset);
  if (lineEnd === -1) lineEnd = text.length;
  let line = text.slice(lineStart, lineEnd).trim();
  if (line.length > max) {
    const rel = Math.max(0, offset - lineStart);
    const from = Math.max(0, rel - Math.floor(max / 2));
    line = `${from > 0 ? '…' : ''}${line.slice(from, from + max)}${from + max < line.length ? '…' : ''}`;
  }
  return line || (matchLength ? text.slice(offset, offset + max) : '');
}

/** Collect matches for one regex, capped, with line numbers. */
export function scanAll(doc, source, { max = 4, min = 1, re = null } = {}) {
  const pattern = re || source;
  const flags = `${pattern.flags.replace('g', '')}g`;
  const rx = new RegExp(pattern.source, flags);
  const evidence = [];
  let count = 0;
  let m;
  while ((m = rx.exec(doc.text)) !== null) {
    count += 1;
    if (evidence.length < max) {
      evidence.push({ line: doc.isProject ? null : lineOf(doc.starts, m.index), snippet: snippet(doc.text, m.index, m[0].length) });
    }
    if (m[0].length === 0) rx.lastIndex += 1;
  }
  return count >= min ? { count, evidence } : null;
}

const countOf = (text, re) => (text.match(re) || []).length;

function allOf(...results) {
  const kept = results.filter(Boolean);
  if (!kept.length) return null;
  return {
    count: kept.reduce((sum, r) => sum + r.count, 0),
    evidence: kept.flatMap((r) => r.evidence).slice(0, 4)
  };
}

/* ------------------------------------------------------- 20 slop indicators */

const indicator = (def) => ({ group: 'indicator', scope: 'file', ...def });

export const SLOP_INDICATORS = [
  indicator({
    id: 'pill-badges',
    title: 'Pill badges floating above every heading',
    category: 'ui',
    severity: 'medium',
    why: 'A rounded pill above the headline is the most recognisable generated-hero signature. Three or more on one page turn the page into a template.',
    fix: 'Keep at most one badge, and only when it carries real status (a version, a release date). Otherwise delete it and let the headline start the section.',
    scan: (doc) => scanAll(doc, /<(span|div|p)[^>]*class=["'][^"']*\b(pill|badge|chip|label-pill)\b[^"']*["']/gi, { min: 2 })
  }),
  indicator({
    id: 'italic-display',
    title: 'Italic display words used as fake editorial taste',
    category: 'type',
    severity: 'medium',
    why: 'Italicising one word per headline is a shortcut to "designed". It reads as a template the moment a reader sees it twice.',
    fix: 'Pick one display face with real character and set the headline in it. If you keep italics, use them for a genuine quotation or title.',
    scan: (doc) => allOf(
      scanAll(doc, /<(h[1-3])[^>]*>[\s\S]{0,120}?<(em|i)\b[^>]*>/gi, { max: 3 }),
      scanAll(doc, /font-style:\s*italic/gi, { max: 2, min: 2 })
    )
  }),
  indicator({
    id: 'instrument-serif',
    title: 'Instrument Serif as the automatic "tasteful" face',
    category: 'type',
    severity: 'high',
    why: 'Instrument Serif became the default serif of generated landing pages. A reader who has seen it ten times this week reads "no decision was made here".',
    fix: 'Choose a serif with a point of view (a real foundry serif, a newspaper face, a stencil) or commit to a grotesque instead.',
    scan: (doc) => scanAll(doc, /Instrument\s+Serif/gi)
  }),
  indicator({
    id: 'negative-kerning',
    title: 'Crushed headline tracking on every display line',
    category: 'type',
    severity: 'medium',
    why: 'Blanket `letter-spacing: -0.04em` on all display type is applied without looking at the typeface. It collapses counters and makes long words collide.',
    fix: 'Set tracking per typeface and size — usually 0 to -0.02em — and check the widest headline at the narrowest breakpoint.',
    scan: (doc) => scanAll(doc, /letter-spacing:\s*-0\.0[3-9]\d*em|tracking-\[-0\.0[3-9]\d*em\]/gi)
  }),
  indicator({
    id: 'decorative-telemetry',
    title: 'Fake telemetry and micro-widgets crammed into simple sections',
    category: 'ui',
    severity: 'medium',
    why: 'Latency readouts, uptime counters and system-status chrome in a marketing section are decorations pretending to be data. They add cognitive load and zero information.',
    fix: 'Keep one instrument panel where the product is actually shown, with real numbers. Everywhere else, remove the chrome.',
    scan: (doc) => allOf(
      scanAll(doc, /class=["'][^"']*\b(telemetry|hud|sys-readout|metric-panel|status-grid)\b[^"']*["']/gi, { max: 3 }),
      scanAll(doc, /\b(LATENCY|UPTIME|SYS\.STATUS|PING\s+\d+MS)\b/g, { max: 3 })
    )
  }),
  indicator({
    id: 'hairline-dividers',
    title: 'A hairline rule between every row, block and band',
    category: 'ui',
    severity: 'low',
    why: 'Dividers on every element flatten the page: nothing is grouped, so nothing stands out. Spacing does the same job and looks intentional.',
    fix: 'Group with whitespace and alignment. Keep a rule only where two unrelated blocks would otherwise touch.',
    scan: (doc) => allOf(
      scanAll(doc, /border-(top|bottom):\s*1px\s+(solid|dashed)/gi, { max: 3, min: 3 }),
      scanAll(doc, /<hr\b/gi, { max: 2, min: 2 })
    )
  }),
  indicator({
    id: 'opacity-wash',
    title: 'Washed-out opacity and rgba values instead of real colours',
    category: 'color',
    severity: 'medium',
    why: 'Layers of `rgba(255,255,255,0.06)` and `opacity: 0.6` produce muddy greys and unpredictable contrast. It is the "glass" look without a colour decision.',
    fix: 'Name a tinted surface colour per elevation level and use solid values. Reserve transparency for overlays that genuinely sit on imagery.',
    scan: (doc) => allOf(
      scanAll(doc, /rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*0\.0\d\s*\)/gi, { max: 3, min: 2 }),
      scanAll(doc, /rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*0\.(0\d|1\d?)\s*\)/gi, { max: 3, min: 3 })
    )
  }),
  indicator({
    id: 'bordered-containers',
    title: 'Every element wrapped in a 1px rounded box',
    category: 'ui',
    severity: 'medium',
    why: 'Borders on every card, stat, quote and feature turn a page into a wireframe. It is the fastest way to make a design feel like a dashboard.',
    fix: 'Use elevation, tint or spacing to separate elements. Keep borders for inputs and for one repeated component that needs an edge.',
    scan: (doc) => allOf(
      scanAll(doc, /border:\s*1px\s+solid/gi, { max: 3, min: 4 })
    )
  }),
  indicator({
    id: 'busy-diagrams',
    title: 'Busy wireframe diagrams used as filler art',
    category: 'ui',
    severity: 'low',
    why: 'A 40-node node-graph that means nothing is the visual equivalent of lorem ipsum. It reads as complexity without saying anything.',
    fix: 'Replace it with one real product view, a photograph, or nothing. If the diagram carries information, label the five nodes that matter.',
    scan: (doc) => {
      const evidence = [];
      let count = 0;
      const rx = /<svg\b[\s\S]*?<\/svg>/gi;
      let m;
      while ((m = rx.exec(doc.text)) !== null) {
        const nodes = countOf(m[0], /<(path|line|circle|rect|polyline|polygon)\b/g);
        if (nodes >= 24) {
          count += 1;
          if (evidence.length < 3) {
            evidence.push({ line: lineOf(doc.starts, m.index), snippet: `<svg> with ${nodes} shape nodes` });
          }
        }
      }
      return count ? { count, evidence } : null;
    }
  }),
  indicator({
    id: 'verbose-subtext',
    title: 'Generic subtitles that repeat the headline',
    category: 'copy',
    severity: 'medium',
    why: '“We help teams do more with less” under “Do more with less” adds length and no claim. It is the most common generated-copy habit in a hero.',
    fix: 'Replace the subtitle with a specific sentence: who it is for, what they get, and one number or name. If you cannot, the headline is enough.',
    scan: (doc) => scanAll(doc, /<p[^>]*>\s*(We help|Our platform|The all-in-one|A modern|Built for teams|Everything you need|Our mission is|Empowering)/gi)
  }),
  indicator({
    id: 'code-breadcrumbs',
    title: 'Fake code breadcrumbs on a non-code site',
    category: 'ui',
    severity: 'low',
    why: '`~/projects / 2026 / index` and `// SECTION` labels signal "designed by an AI that thinks developers are the audience" on a page for clients.',
    fix: 'Remove them, or use a real navigation label the visitor recognises.',
    scan: (doc) => scanAll(doc, /~\/[a-z0-9._-]+|\/\/\s*(SECTION|HERO|INTRO|OUTRO|ABOUT)\b|class=["'][^"']*\bbreadcrumb-code\b/gi)
  }),
  indicator({
    id: 'section-numbering',
    title: 'Reflexive 01 / 02 / 03 on every section header',
    category: 'ui',
    severity: 'low',
    why: 'Numbering is meaningful in a numbered process and meaningless on About and Contact. Applied everywhere, it is decoration.',
    fix: 'Keep numbers where the order matters. Elsewhere use the heading alone.',
    scan: (doc) => allOf(
      scanAll(doc, /<h[1-6][^>]*>\s*0\d\s*[.:)/]/gi, { max: 3, min: 2 }),
      scanAll(doc, /\b0\d\s*\/\s*0\d\b/g, { max: 2, min: 2 })
    )
  }),
  indicator({
    id: 'eyebrows',
    title: 'Tiny tracked-out eyebrows above every heading',
    category: 'type',
    severity: 'medium',
    why: 'An eyebrow on every section means every section is announced twice. The hierarchy stops helping the reader scan.',
    fix: 'Keep an eyebrow where it names a category the reader needs (a service line, a year). Delete the rest.',
    scan: (doc) => allOf(
      scanAll(doc, /class=["'][^"']*\b(eyebrow|kicker|overline|pre-title)\b[^"']*["']/gi, { max: 3, min: 2 }),
      scanAll(doc, /text-transform:\s*uppercase[^}]{0,60}letter-spacing:\s*0\.1[2-9]em/gi, { max: 2, min: 2 })
    )
  }),
  indicator({
    id: 'dithering',
    title: 'Gratuitous dither and grain shaders as a craft shortcut',
    category: 'color',
    severity: 'low',
    why: 'A noise overlay is one line of CSS and reads as texture. On a page that already has no colour decision, it makes the whole thing look filtered.',
    fix: 'If the grain is part of the brand, commit to it in one band. Otherwise remove it and add tonal separation instead.',
    scan: (doc) => scanAll(doc, /feTurbulence|class=["'][^"']*\b(dither|grain|noise-overlay)\b|background-image:[^;]*noise\.(png|svg|webp)/gi)
  }),
  indicator({
    id: 'ascii-art',
    title: 'ASCII art standing in for real visuals',
    category: 'ui',
    severity: 'low',
    why: 'ASCII blocks read as a placeholder to everyone who is not a terminal user, and as a gimmick to everyone who is.',
    fix: 'Use a real image, a rendered diagram, or type set with intent.',
    scan: (doc) => {
      const blocks = doc.text.match(/<pre[^>]*>[\s\S]{0,600}?<\/pre>/gi) || [];
      const art = blocks.filter((b) => /[│─┌└├┤┬┴┼▀▄█░▒▓]/.test(b) || /(?:[+*#@%]{3,}.*\n){3,}/.test(b));
      if (!art.length) return null;
      const index = doc.text.indexOf(art[0]);
      return { count: art.length, evidence: [{ line: lineOf(doc.starts, Math.max(0, index)), snippet: '<pre> ASCII art block' }] };
    }
  }),
  indicator({
    id: 'squiggles',
    title: 'Hand-drawn squiggle underlines everywhere',
    category: 'ui',
    severity: 'low',
    why: 'A wavy underline on every accent word is a personality substitute. It ships with the font stack in every generator.',
    fix: 'Pick one emphasis device and use it once per page: colour, weight, or a real rule.',
    scan: (doc) => allOf(
      scanAll(doc, /class=["'][^"']*\b(squiggle|wavy-underline|scribble|hand-underline)\b[^"']*["']/gi, { max: 2 }),
      scanAll(doc, /<path[^>]*stroke-linecap=["']round["'][^>]*d=["']M[^"']*(?:c|s)[\d\s.,-]{6,}/gi, { max: 2, min: 2 })
    )
  }),
  indicator({
    id: 'mono-overuse',
    title: 'Monospace labels on every non-technical section',
    category: 'type',
    severity: 'medium',
    why: 'Monospace metadata sprayed across a bakery, a lawyer and a ceramics studio is the same costume on every site. It says "developer portfolio", not "this business".',
    fix: 'Use mono only for data that is actually code, time or a serial number. Set labels in the body face.',
    scan: (doc) => allOf(
      scanAll(doc, /font-family:[^;]*(monospace|Menlo|Consolas|"Courier)/gi, { max: 2, min: 2 }),
      scanAll(doc, /\bfont-mono\b/g, { max: 3, min: 3 })
    )
  }),
  indicator({
    id: 'allcaps-subtitles',
    title: 'ALL CAPS subtitles with wide tracking',
    category: 'type',
    severity: 'low',
    why: 'Uppercase plus wide letter-spacing on every small line is a 2014 agency habit. It is hard to read and it flattens the hierarchy.',
    fix: 'Use sentence case for subtitles. Reserve caps for one short label per view.',
    scan: (doc) => allOf(
      scanAll(doc, /text-transform:\s*uppercase[^}]{0,80}letter-spacing:\s*0\.(0[8-9]|[1-9])/gi, { max: 3, min: 2 }),
      scanAll(doc, /class=["'][^"']*\buppercase\b[^"']*tracking-(wide|wider|widest|\[0\.1)/gi, { max: 2, min: 2 })
    )
  }),
  indicator({
    id: 'mesh-gradient',
    title: 'Muddy mesh and aurora gradients behind heroes and cards',
    category: 'color',
    severity: 'high',
    why: 'Two or three blurred radial gradients behind a hero is the single most common generated-page background, and it destroys text contrast at the edges.',
    fix: 'Choose one flat or finely graded background with a purpose. If you need depth, use a real image or a single directional gradient with a measured text-safe band.',
    scan: (doc) => allOf(
      scanAll(doc, /radial-gradient\(/gi, { max: 3, min: 2 }),
      scanAll(doc, /class=["'][^"']*\b(mesh|aurora|glow-blob|bg-blob|gradient-mesh)\b[^"']*["']/gi, { max: 2 })
    )
  }),
  indicator({
    id: 'title-period',
    title: 'A dramatic period at the end of the hero headline',
    category: 'copy',
    severity: 'low',
    why: '“Design that matters.” with a full stop is a punctuation tic used to make a short line feel final. On every generated page it reads as a signature.',
    fix: 'Drop the period. If the line needs weight, make the line better.',
    scan: (doc) => {
      const evidence = [];
      let count = 0;
      const rx = /<h1[^>]*>([\s\S]*?)<\/h1>/gi;
      let m;
      while ((m = rx.exec(doc.text)) !== null) {
        const words = m[1].replace(/<[^>]+>/g, '').trim();
        if (words.length >= 6 && /\.\s*$/.test(words)) {
          count += 1;
          if (evidence.length < 3) evidence.push({ line: lineOf(doc.starts, m.index), snippet: words.slice(0, 110) });
        }
      }
      return count ? { count, evidence } : null;
    }
  })
];

/* ------------------------------------------------------- structural checks */

const structural = (def) => ({ group: 'structural', scope: 'file', ...def });

/** CSS custom properties declared anywhere in the source. */
function cssVariableMap(text) {
  const map = new Map();
  const rx = /--([a-z0-9-]+)\s*:\s*([^;}]+)/gi;
  let m;
  while ((m = rx.exec(text)) !== null) map.set(m[1], m[2].trim());
  return map;
}

/** Expand `var(--name, fallback)` up to five levels deep. */
function resolveVars(value, vars) {
  let out = value;
  for (let i = 0; i < 5; i += 1) {
    const token = /var\(\s*--([a-z0-9-]+)\s*(?:,\s*([^)]*))?\)/i.exec(out);
    if (!token) break;
    const replacement = vars.get(token[1]) || token[2] || '';
    if (!replacement) break;
    out = out.replace(token[0], replacement);
  }
  return out;
}

/** Look at every `background` declaration and classify the colour. */
function backgroundColors(text) {
  const vars = cssVariableMap(text);
  const out = [];
  const rx = /(?:^|[;{\s])background(?:-color)?\s*:\s*([^;}]+)/gi;
  let m;
  while ((m = rx.exec(text)) !== null) {
    const value = resolveVars(m[1], vars);
    if (/gradient|url\(|inherit|currentcolor|none|transparent/i.test(value)) continue;
    const color = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|\b(?:black|white|ivory|beige)\b/i.exec(value);
    if (!color) continue;
    const parsed = parseColor(color[0]);
    if (!parsed) continue;
    out.push({ token: color[0], index: m.index + m[0].indexOf(color[0]) });
  }
  return out;
}

/** Count how strongly a chunk of markup looks like a two-column text/image hero. */
function splitHeroSignals(text) {
  const heroStart = /<(section|header|div)[^>]*(class|id)=["'][^"']*hero[^"']*["'][^>]*>/i.exec(text);
  const scope = heroStart ? text.slice(heroStart.index, heroStart.index + 4000) : text.slice(0, 4000);
  const signals = [];
  if (/<h1\b/i.test(scope)) signals.push('an h1 inside the hero');
  if (/<(img|picture|canvas|video)\b/i.test(scope)) signals.push('one visual block');
  if (/grid-template-columns:\s*(1fr\s+1fr|repeat\(\s*2|1fr\s+1\.[0-9]|minmax\(0,\s*1fr\)\s+minmax\(0,\s*1fr\))/i.test(text)) signals.push('a two-column grid');
  if (/\.hero[^{]*\{[^}]*display:\s*flex/i.test(text) && !/flex-direction:\s*column/i.test(text)) signals.push('a row flex hero');
  if (/class=["'][^"']*\b(hero-(copy|text)|hero__copy|split-copy)\b/i.test(scope)) signals.push('a dedicated copy column');
  return { scope, signals, hero: Boolean(heroStart) };
}

export const STRUCTURAL_CHECKS = [
  structural({
    id: 'split-hero',
    title: 'Two-column text-left / image-right hero',
    category: 'layout',
    severity: 'high',
    why: 'The split hero is the layout every generator produces: headline and two buttons on the left, a mockup on the right. It reads as a template before the content does.',
    fix: 'Use one of the eight non-split architectures (full-bleed stage, top band, bento mosaic, floating monolith, right editorial, diagonal staircase, index-first directory, horizontal accordion).',
    scan: (doc) => {
      const { signals, hero } = splitHeroSignals(doc.text);
      if (signals.length < (hero ? 3 : 4)) return null;
      const index = Math.max(0, doc.text.search(/<(section|header|div)[^>]*hero/i));
      return {
        count: 1,
        evidence: [{ line: lineOf(doc.starts, index), snippet: `Two-column hero (${signals.join(', ')})` }]
      };
    }
  }),
  structural({
    id: 'uniform-card-grid',
    title: 'Three identical picture-above-text cards in a row',
    category: 'layout',
    severity: 'high',
    scope: 'project',
    why: 'Three equal cards with an image, a heading and two lines of copy is the default "features" band. Equal weight means nothing is a priority.',
    fix: 'Break the rhythm: one large card and two small, an editorial list, or a horizontal band with real examples.',
    scan: (doc) => {
      const grid = /grid-template-columns:\s*repeat\(\s*3\s*,/i.test(doc.text) || /grid-cols-3\b/.test(doc.text);
      const cards = countOf(doc.text, /<(article|div|li)[^>]*class=["'][^"']*\b(card|feature|tile)\b/gi);
      const images = countOf(doc.text, /<img\b/gi);
      if (!(grid && cards >= 3 && images >= 3)) return null;
      const index = Math.max(0, doc.text.search(/grid-template-columns:\s*repeat\(\s*3|grid-cols-3\b/));
      return {
        count: 1,
        evidence: [{ line: lineOf(doc.starts, index), snippet: `${cards} uniform cards in a 3-column grid` }]
      };
    }
  }),
  structural({
    id: 'pure-black-canvas',
    title: 'Pure or near-black page canvas',
    category: 'color',
    severity: 'medium',
    why: 'Pure #000 has no depth, clips shadows and makes every screenshot look like a terminal. It is the default of every dark-mode generator.',
    fix: 'Use a tinted near-black (5-8% lightness in the brand hue) so surfaces and shadows have somewhere to go.',
    scan: (doc) => {
      const evidence = [];
      let count = 0;
      for (const color of backgroundColors(doc.text)) {
        if (!hexToHsl(color.token)) continue;
        const tokenIsBlack = isNearBlack(color.token) || color.token.toLowerCase() === 'black';
        if (tokenIsBlack) {
          count += 1;
          if (evidence.length < 3) evidence.push({ line: lineOf(doc.starts, color.index), snippet: `background: ${color.token}` });
        }
      }
      if (!count && /\bbg-black\b/.test(doc.text)) {
        return { count: 1, evidence: [{ line: lineOf(doc.starts, doc.text.indexOf('bg-black')), snippet: 'bg-black utility class' }] };
      }
      return count ? { count, evidence } : null;
    }
  }),
  structural({
    id: 'warm-cream-canvas',
    title: 'Warm cream / bone canvas as the default',
    category: 'color',
    severity: 'medium',
    why: 'Warm cream (#faf6ee and relatives) is the "premium editorial" default. Used as the automatic canvas it flattens every brand into the same beige portfolio.',
    fix: 'Pick a canvas with a hue: ice slate, sage mist, tinted charcoal, or a deliberate brand colour. Warm neutrals belong in an accent, not the background.',
    scan: (doc) => {
      const evidence = [];
      let count = 0;
      for (const color of backgroundColors(doc.text)) {
        if (!isWarmCream(color.token)) continue;
        count += 1;
        if (evidence.length < 3) evidence.push({ line: lineOf(doc.starts, color.index), snippet: `background: ${color.token}` });
      }
      if (!count && /class=["'][^"']*\bbg-(stone|amber|orange)-50\b/.test(doc.text)) {
        return { count: 1, evidence: [{ line: lineOf(doc.starts, doc.text.search(/bg-(stone|amber|orange)-50/)), snippet: 'warm cream utility background' }] };
      }
      return count ? { count, evidence } : null;
    }
  }),
  structural({
    id: 'indigo-purple-gradient',
    title: 'Indigo-to-violet gradient as the brand',
    category: 'color',
    severity: 'high',
    why: 'Purple-to-indigo gradients are the most identifiable AI-generated aesthetic. They are also the least legible background for text.',
    fix: 'Choose a hue outside 228-292 for the accent, or build the gradient from two tints of the brand hue with a measured text-safe band.',
    scan: (doc) => allOf(
      scanAll(doc, /linear-gradient\([^)]*(#6366f1|#8b5cf6|#a855f7|#7c3aed|#4f46e5|#818cf8|#c084fc)/gi, { max: 3 }),
      scanAll(doc, /\bfrom-(purple|indigo|violet)-\d{3}\b|\bvia-(purple|indigo|violet)-\d{3}\b/gi, { max: 3, min: 2 })
    )
  }),
  structural({
    id: 'ai-font-default',
    title: 'The default AI font stack',
    category: 'type',
    severity: 'high',
    why: 'Inter, Geist, Space Grotesk, Instrument Serif and JetBrains Mono are the faces generated pages reach for first. Readers now recognise them as "a generated page" before they read a word.',
    fix: 'Choose one face with a point of view (Switzer, ABC Diatype, PP Mori, Apfel Grotezk, IBM Plex Mono for data) and pair it deliberately.',
    scan: (doc) => scanAll(doc, /font-family:[^;}]*(Inter|Geist|Space Grotesk|Instrument (Serif|Sans)|JetBrains Mono|Space Mono|Bricolage)/gi, { max: 4 })
  }),
  structural({
    id: 'glow-shadow',
    title: 'Coloured glow shadows on cards and buttons',
    category: 'color',
    severity: 'low',
    why: 'A 60px blurred accent glow under every button is a 2021 SaaS habit. It lights nothing and muddies the surface beneath.',
    fix: 'Use a tight, neutral shadow for elevation, or a 1px inset highlight. Reserve glow for one state that genuinely emits.',
    scan: (doc) => scanAll(doc, /box-shadow:[^;}]{0,90}0\s+0\s+(?:[3-9]\d|\d{3,})px[^;}]{0,40}(?:rgba|#[0-9a-f]{3,8})/gi, { max: 3, min: 2 })
  }),
  structural({
    id: 'center-everything',
    title: 'Every band centred at the same width',
    category: 'layout',
    severity: 'low',
    why: 'Center-aligned headings and copy at every scroll position give the eye no edge to track. The page becomes a column of confetti.',
    fix: 'Left-align most copy, keep one centred moment, and let some bands bleed to the edge.',
    scan: (doc) => scanAll(doc, /text-align:\s*center/gi, { max: 2, min: 4 })
  }),
  structural({
    id: 'vh-without-dvh',
    title: '100vh hero with no dynamic viewport unit',
    category: 'motion',
    severity: 'low',
    why: 'On mobile browsers 100vh includes the collapsing address bar, so the hero jumps and the primary action lands under the fold.',
    fix: 'Use `min-height: 100svh` (or `100dvh`) with a `100vh` fallback, and test in mobile Safari.',
    scan: (doc) => {
      if (!/100vh/.test(doc.text)) return null;
      if (/100(svh|dvh|lvh)/.test(doc.text)) return null;
      return scanAll(doc, /height:\s*100vh/gi, { max: 2 });
    }
  }),
  structural({
    id: 'fixed-width-container',
    title: 'Hard-coded pixel container width',
    category: 'layout',
    severity: 'low',
    why: 'A `width: 1200px` container overflows on tablets and forces horizontal scrolling on phones.',
    fix: 'Use `width: min(100% - 2rem, 1200px)` with fluid padding.',
    scan: (doc) => scanAll(doc, /(?<!max-)width:\s*1[2-9]\d{2}px/gi, { max: 2 })
  }),
  structural({
    id: 'missing-reduced-motion',
    title: 'Animation with no prefers-reduced-motion guard',
    category: 'motion',
    severity: 'medium',
    why: 'Scroll reveals, parallax and autoplaying motion cause real discomfort for people with vestibular disorders. It is the most commonly skipped accessibility rule on designed sites.',
    fix: 'Add `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }` and pause any canvas loop.',
    scope: 'project',
    scan: (doc) => {
      const animated = /@keyframes|animation:\s*[\w-]|transition:\s*[^;]+|requestAnimationFrame|IntersectionObserver/.test(doc.text);
      if (!animated) return null;
      if (/prefers-reduced-motion/.test(doc.text)) return null;
      const index = Math.max(0, doc.text.search(/@keyframes|animation:\s*[\w-]|requestAnimationFrame/));
      return { count: 1, evidence: [{ line: null, snippet: snippet(doc.text, index) || 'animated page without a reduced-motion guard' }] };
    }
  }),
  structural({
    id: 'flat-hover-state',
    title: 'Interactive control with no visible hover or focus change',
    category: 'ui',
    severity: 'medium',
    scope: 'project',
    why: 'A button, link or clickable card that renders identically at rest, under the pointer and under keyboard focus reads as an image of a control. A `:hover` rule that only sets `cursor: pointer` does not fix it.',
    fix: 'Give every control one visible change on `:hover` and one on `:focus-visible`: fill, border, a 1-2% scale, a small translate, an underline or a shadow.',
    scan: (doc) => {
      const controls = countOf(doc.text, /<(?:button|a\s+[^>]*href|summary)\b/gi);
      if (controls < 2) return null;
      if (!/[^{}]+\{[^{}]*:[^{}]*\}/.test(doc.text)) return null; // no stylesheet to judge
      const hoverBodies = [...doc.text.matchAll(/:hover\b[^{}]*\{([^{}]*)\}/g)].map((m) => m[1] || '');
      const visual = /(?:transform|translate|scale|background|color|border|box-shadow|opacity|filter|outline|text-decoration|letter-spacing|clip-path)\s*:/i;
      if (hoverBodies.some((body) => visual.test(body))) return null;
      const index = Math.max(0, doc.text.search(/<(?:button|a\s+[^>]*href)/i));
      return { count: 1, evidence: [{ line: null, snippet: snippet(doc.text, index) || 'interactive controls with no visible hover state' }] };
    }
  }),
  structural({
    id: 'uncontained-stream',
    title: 'Streamed or late-loaded container with no reserved space',
    category: 'layout',
    severity: 'medium',
    scope: 'project',
    why: 'A container that fills after paint — a streamed answer, a live feed, a results list — with no `min-height`, `aspect-ratio` or `contain-intrinsic-size` pushes the page down with every arrival.',
    fix: 'Reserve the region with `min-height`, `aspect-ratio` or `contain-intrinsic-size`, insert arriving rows at the end of the reserved block, and keep cumulative layout shift under 0.1.',
    scan: (doc) => {
      const containers = [...doc.text.matchAll(/<(?:div|section|main|ul|ol|article|aside)\b[^>]*(?:aria-live\s*=\s*["'](?:polite|assertive)["']|role\s*=\s*["'](?:log|status|feed)["']|(?:class|className)\s*=\s*["'][^"']*\b(?:stream|streaming|feed|messages|chat-log|results)[^"']*["'])[^>]*>/gi)];
      if (!containers.length) return null;
      const reserved = /(?:min-height|aspect-ratio|contain-intrinsic-size|content-visibility)\s*:/i;
      const flagged = [];
      for (const match of containers) {
        const tag = match[0];
        if (reserved.test(tag)) continue;
        const className = (tag.match(/(?:class|className)\s*=\s*["']([^"']*)/) || [])[1] || '';
        const first = className.trim().split(/\s+/).filter(Boolean)[0] || '';
        const safe = first.replace(/[^a-zA-Z0-9_-]/g, '');
        if (safe && new RegExp('\\.' + safe + '[^{]*\\{[^}]*(?:min-height|aspect-ratio|contain-intrinsic-size)[^}]*\\}', 'i').test(doc.text)) continue;
        flagged.push({ line: null, snippet: snippet(doc.text, match.index) });
      }
      if (!flagged.length) return null;
      return { count: flagged.length, evidence: flagged.slice(0, 4) };
    }
  }),
  structural({
    id: 'lorem-ipsum',
    title: 'Lorem ipsum left in shipped markup',
    category: 'content',
    severity: 'medium',
    why: 'Placeholder Latin means the layout was never tested against real content — the usual reason a design collapses with the client’s own copy.',
    fix: 'Write the real headline and the real first paragraph before you tune the layout.',
    scan: (doc) => scanAll(doc, /lorem ipsum|dolor sit amet|consectetur adipiscing/gi, { max: 3 })
  }),
  structural({
    id: 'stock-social-proof',
    title: '“Trusted by” logo strip with placeholder brands',
    category: 'content',
    severity: 'low',
    why: 'Five grey rectangles labelled with invented company names are worse than no proof: a reader who checks finds nothing.',
    fix: 'Use real customers with permission, or replace the strip with one specific result and a name.',
    scan: (doc) => scanAll(doc, /trusted by\s+\d|trusted by (teams|companies|brands)|as seen in|used by teams at/gi, { max: 2 })
  })
];

export const ALL_CHECKS = [...SLOP_INDICATORS, ...STRUCTURAL_CHECKS];

export const getCheck = (id) => ALL_CHECKS.find((c) => c.id === id) || null;

/** Markdown table of the 20 indicators, used by MCP resources and the docs. */
export function indicatorsMarkdown() {
  const rows = SLOP_INDICATORS.map(
    (c, i) => `| ${i + 1} | **${c.title}** | ${CATEGORIES[c.category]} | ${c.severity} | ${c.fix} |`
  );
  return ['| # | Indicator | Category | Severity | Fix |', '| --- | --- | --- | --- | --- |', ...rows].join('\n');
}

/** Markdown table of the structural checks. */
export function structuralMarkdown() {
  const rows = STRUCTURAL_CHECKS.map(
    (c, i) => `| ${i + 1} | **${c.title}** | ${CATEGORIES[c.category]} | ${c.severity} | ${c.fix} |`
  );
  return ['| # | Check | Category | Severity | Fix |', '| --- | --- | --- | --- | --- |', ...rows].join('\n');
}

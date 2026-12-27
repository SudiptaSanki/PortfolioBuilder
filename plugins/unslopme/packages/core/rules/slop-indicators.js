/**
 * The 20 AI-design-slop indicators.
 *
 * Each indicator is a small, independent detector over a project context.
 * Detectors return raw hits; `runSlopIndicators` turns hits into findings
 * with evidence, weights, and a fix.
 *
 * The list is deliberately opinionated. These are the defaults that make
 * generated interfaces look generated: the purple gradient, the pure-black
 * canvas, the cream canvas, the split hero, the three identical cards, the
 * same five fonts, glass boxes, blobs, pills, eyebrows, and uppercase
 * micro-labels.
 */

import { createFinding } from '../lib/findings.js';
import {
  parseColor,
  isPurpleIndigo,
  isNearBlack,
  isWarmCream,
  TAILWIND_PALETTE,
} from '../lib/colors.js';
import { stripUrls } from '../lib/css.js';
import {
  findCards,
  uniformCardGroups,
  findHeroElement,
  elementsWithin,
  innerText,
} from '../lib/markup.js';
import { squish, truncate } from '../lib/text.js';

const CREAM_HEXES = new Set([
  '#faf6ee', '#faf6f0', '#faf3e8', '#faf3e9', '#fbf7f0', '#f7f3ec', '#f6f1e7',
  '#f5f0e6', '#f4efe4', '#f3ede3', '#f2ece1', '#f9f4ec', '#fdf6ec', '#fbf6ee',
  '#f8f4ee', '#f6f2ea', '#f5efe6', '#faf4e8', '#f7f2e9', '#fbf4e6',
]);

const AI_FONTS = [
  { match: /^inter$/i, family: 'Inter', reason: 'the default of every generated dashboard' },
  { match: /^geist(\s|$)/i, family: 'Geist', reason: 'the newest default, used everywhere' },
  { match: /^space grotesk$/i, family: 'Space Grotesk', reason: 'the canonical "startup" display face' },
  { match: /^instrument serif$/i, family: 'Instrument Serif', reason: 'the automatic "tasteful" serif' },
  { match: /^instrument sans$/i, family: 'Instrument Sans', reason: 'a serif brand with a sans copy' },
  { match: /^bricolage grotesque$/i, family: 'Bricolage Grotesque', reason: 'a recent template favourite' },
  { match: /^space mono$/i, family: 'Space Mono', reason: 'mono used as decoration' },
  { match: /^jetbrains mono$/i, family: 'JetBrains Mono', reason: 'mono used as decoration' },
  { match: /^dm sans$/i, family: 'DM Sans', reason: 'the safe template sans' },
  { match: /^plus jakarta sans$/i, family: 'Plus Jakarta Sans', reason: 'the safe template sans' },
  { match: /^manrope$/i, family: 'Manrope', reason: 'the safe template sans' },
];

const MONO_FAMILY = /(mono|courier|consolas|menlo)/i;

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{1F1E6}-\u{1F1FF}]/u;

/* ------------------------------------------------------------------ */
/* Context helpers                                                     */
/* ------------------------------------------------------------------ */

const cache = (ctx, key, factory) => {
  if (!ctx._cache) ctx._cache = {};
  if (!(key in ctx._cache)) ctx._cache[key] = factory();
  return ctx._cache[key];
};

function classIndex(ctx) {
  return cache(ctx, 'classIndex', () => {
    const map = new Map();
    for (const element of ctx.elements) {
      for (const token of element.classes) {
        if (!map.has(token)) map.set(token, element);
      }
    }
    return map;
  });
}

function tokenCount(ctx, pattern) {
  let total = 0;
  for (const [token, count] of ctx.classCounts) {
    if (pattern.test(token)) total += count;
  }
  return total;
}

function firstTokenElement(ctx, pattern) {
  for (const [token, element] of classIndex(ctx)) {
    if (pattern.test(token)) return { token, element };
  }
  return null;
}

function elementEvidence(element, note) {
  if (!element) return null;
  return {
    file: element.file?.label || element.file?.relPath || null,
    line: element.line,
    offset: element.start,
    snippet: truncate(element.raw || `<${element.name} class="${element.classes.join(' ')}">`, 160),
    value: note,
  };
}

function declarationEvidence(declaration, note) {
  return {
    file: declaration.file?.label || null,
    line: declaration.reportedLine ?? declaration.line,
    offset: declaration.offset,
    snippet: truncate(declaration.raw || `${declaration.prop}: ${declaration.value}`, 160),
    value: note || `${declaration.prop}: ${truncate(declaration.value, 80)}`,
  };
}

function dedupe(hits) {
  const seen = new Set();
  const list = [];
  for (const hit of hits) {
    if (!hit) continue;
    const key = `${hit.file}:${hit.line}:${hit.offset ?? ''}:${hit.snippet}`;
    if (seen.has(key)) continue;
    seen.add(key);
    list.push(hit);
  }
  return list;
}

const COLOR_TOKEN = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|\b(?:black|white|ivory|beige|linen|seashell|floralwhite|oldlace|whitesmoke|ghostwhite|lavender|indigo|purple|violet|magenta|fuchsia|teal|navy|maroon|olive|orange|gold|gray|grey|silver)\b/gi;

/** All parsable colours inside a CSS value. */
export function colorsInValue(value) {
  const clean = stripUrls(String(value || ''));
  const found = [];
  const tokens = clean.match(COLOR_TOKEN) || [];
  for (const token of tokens) {
    const color = parseColor(token);
    if (color) found.push({ ...color, source: token });
  }
  return found;
}

/** Background-flavoured declarations. */
const BG_PROP = /^(background|background-color|background-image|--(?:bg|background|surface|canvas|page-bg)[\w-]*)$/;

function backgroundDeclarations(ctx) {
  return ctx.declarations.filter((declaration) => BG_PROP.test(declaration.prop));
}

/** Map a single Tailwind background utility to a colour, when it has one. */
export function utilityColor(token) {
  if (!token) return null;
  const normalized = String(token).replace(/^[a-z-]+:/, '');
  if (normalized === 'bg-black') return parseColor('#000000');
  if (normalized === 'bg-white') return parseColor('#ffffff');
  if (normalized === 'bg-transparent') return null;
  const arbitrary = normalized.match(/^bg-\[(#(?:[0-9a-fA-F]{3,8})|rgba?\([^)]*\)|hsla?\([^)]*\))\]$/);
  if (arbitrary) return parseColor(arbitrary[1]);
  const palette = normalized.match(/^bg-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(\d{2,3})$/);
  if (palette) {
    const hex = TAILWIND_PALETTE[palette[1]]?.[palette[2]];
    if (hex) return parseColor(hex);
  }
  return null;
}

function backgroundClasses(ctx) {
  const hits = [];
  for (const element of ctx.elements) {
    for (const token of element.classes) {
      const color = utilityColor(token);
      if (!color) continue;
      hits.push({ element, token, color });
    }
  }
  return hits;
}

function fontUsages(ctx) {
  return cache(ctx, 'fontUsages', () => {
    const usages = [];
    for (const entry of ctx.fonts) {
      usages.push({
        family: entry.family,
        declaration: entry.declaration,
        file: entry.file,
        line: entry.reportedLine,
      });
    }
    // Google Fonts links and next/font imports.
    for (const file of ctx.allFiles) {
      if (file.kind === 'style' || file.kind === 'script' || file.kind === 'markup' || file.kind === 'component') {
        const linkPattern = /fonts\.googleapis\.com\/css2?\?([^"'\s>]+)/gi;
        let match;
        while ((match = linkPattern.exec(file.content))) {
          const families = match[1].match(/family=([^&:]+)/g) || [];
          for (const family of families) {
            usages.push({
              family: decodeURIComponent(family.replace('family=', '')).replace(/\+/g, ' ').replace(/:[^,]+$/, ''),
              declaration: { prop: 'font-family', value: family, line: 0, raw: truncate(match[0], 120) },
              file,
              line: 1,
            });
          }
        }
        const nextFont = /\b(Inter|Geist|Space_Grotesk|Instrument_Serif|Instrument_Sans|JetBrains_Mono|DM_Sans|Manrope|Bricolage_Grotesque)\b[^;\n]{0,120}?(?:next\/font\/google|@next\/font)/g;
        while ((match = nextFont.exec(file.content))) {
          usages.push({
            family: match[1].replace(/_/g, ' '),
            declaration: { prop: 'font-family', value: match[1], line: 0, raw: truncate(match[0], 120) },
            file,
            line: 1,
          });
        }
      }
    }
    return usages;
  });
}

function classesIn(element) {
  return element.classes.map((token) => token.replace(/^(?:sm|md|lg|xl|2xl|dark|hover|focus|group-hover):/, ''));
}

function propertyIndex(ctx) {
  return cache(ctx, 'propertyIndex', () => {
    const map = new Map();
    for (const declaration of ctx.declarations) {
      const list = map.get(declaration.prop);
      if (list) list.push(declaration);
      else map.set(declaration.prop, [declaration]);
    }
    return map;
  });
}

function declarationsWithProperty(ctx, prop) {
  return propertyIndex(ctx).get(prop) || [];
}

function declarationsBySelector(ctx) {
  return cache(ctx, 'declarationsBySelector', () => {
    const map = new Map();
    for (const declaration of ctx.declarations) {
      const list = map.get(declaration.selector);
      if (list) list.push(declaration);
      else map.set(declaration.selector, [declaration]);
    }
    return map;
  });
}

function gradientDeclarations(ctx) {
  return cache(ctx, 'gradientDeclarations', () =>
    ctx.declarations.filter((declaration) => /^background/.test(declaration.prop) || /gradient/i.test(declaration.prop)),
  );
}

/* ------------------------------------------------------------------ */
/* Indicators                                                          */
/* ------------------------------------------------------------------ */

/**
 * @typedef {object} SlopIndicator
 * @property {string} id
 * @property {string} title
 * @property {string} category
 * @property {'critical'|'high'|'medium'|'low'} severity
 * @property {number} weight
 * @property {string} description
 * @property {string} fix
 * @property {Array<string>} tags
 * @property {(ctx: object) => Array<object>} detect
 */

/** @type {SlopIndicator[]} */
export const SLOP_INDICATORS = [
  {
    id: 'purple-indigo-gradient',
    title: 'Purple or indigo gradient as the default brand',
    category: 'color',
    severity: 'high',
    weight: 10,
    description:
      'Purple-to-indigo gradients are the single most recognisable generated-interface default. They appear as hero washes, button fills, icon tiles, and gradient text without any relation to the product.',
    fix:
      'Pick one deliberate accent and two supporting neutrals from a documented harmony. Keep the gradient out of the brand unless a real product reason exists. Run `unslopme palette` for a 60-30-10 system built from a different hue family.',
    tags: ['color', 'defaults', 'brand'],
    detect(ctx) {
      const hits = [];
      for (const declaration of gradientDeclarations(ctx)) {
        if (!/gradient\(/i.test(declaration.value)) continue;
        const colors = colorsInValue(declaration.value);
        if (colors.length < 2) continue;
        const purple = colors.filter((color) => isPurpleIndigo(color));
        if (purple.length === 0) continue;
        hits.push(declarationEvidence(declaration, `gradient with ${purple.length} purple/indigo stop(s)`));
      }
      for (const element of ctx.elements) {
        const tokens = element.classes;
        const purpleStop = tokens.find((token) => /(?:^|:)(from|via|to)-(indigo|purple|violet|fuchsia)-\d{2,3}$/.test(token));
        const gradient = tokens.some((token) => /(?:^|:)(bg-gradient|bg-linear|bg-radial|bg-conic)/.test(token));
        if (purpleStop && gradient) {
          hits.push(elementEvidence(element, `gradient utility ${purpleStop}`));
        }
      }
      // A purple background is the same default even without a gradient.
      for (const { element, token, color } of backgroundClasses(ctx)) {
        if (!isPurpleIndigo(color)) continue;
        hits.push(elementEvidence(element, `purple background utility ${token}`));
      }
      return dedupe(hits);
    },
  },
  {
    id: 'pure-black-canvas',
    title: 'Pure #000000 canvas',
    category: 'color',
    severity: 'medium',
    weight: 6,
    description:
      'Pure black is a screen value, not a surface. It kills shadow depth, flattens photography, and reads as an unstyled default rather than a decision.',
    fix:
      'Use an off-black with a cast that belongs to the palette, such as #0B0F14, #101418, or #0D1117, and keep pure black for text on light surfaces only.',
    tags: ['color', 'defaults', 'dark'],
    detect(ctx) {
      const hits = [];
      for (const declaration of backgroundDeclarations(ctx)) {
        for (const color of colorsInValue(declaration.value)) {
          if (isNearBlack(color, 8)) hits.push(declarationEvidence(declaration, `pure black surface ${color.source}`));
        }
      }
      for (const { element, token, color } of backgroundClasses(ctx)) {
        if (isNearBlack(color, 8)) hits.push(elementEvidence(element, `pure black utility ${token}`));
      }
      return dedupe(hits);
    },
  },
  {
    id: 'warm-cream-canvas',
    title: 'Warm cream or bone canvas as the default',
    category: 'color',
    severity: 'medium',
    weight: 6,
    description:
      'Warm cream (#FAF6EE, #F7F3EC, #FBF7F0) has become the second automatic default. It makes every site feel like the same ceramics studio and removes any temperature decision from the palette.',
    fix:
      'Choose a canvas with an actual temperature story: a cool mist, a tinted paper, an ink wash. If the product is warm, keep warmth in one accent instead of the whole page background.',
    tags: ['color', 'defaults', 'light'],
    detect(ctx) {
      const hits = [];
      for (const declaration of backgroundDeclarations(ctx)) {
        for (const color of colorsInValue(declaration.value)) {
          if (CREAM_HEXES.has(color.hex) || isWarmCream(color)) {
            hits.push(declarationEvidence(declaration, `cream surface ${color.hex}`));
            break;
          }
        }
      }
      for (const { element, token, color } of backgroundClasses(ctx)) {
        if (CREAM_HEXES.has(color.hex) || isWarmCream(color)) {
          hits.push(elementEvidence(element, `cream background utility ${token} (${color.hex})`));
        }
      }
      return dedupe(hits);
    },
  },
  {
    id: 'gradient-text-headline',
    title: 'Gradient-clipped headline text',
    category: 'color',
    severity: 'medium',
    weight: 4,
    description:
      'Clipping a gradient into headline text is a decoration that hides weak typography. It also breaks selection, print, high-contrast mode, and screen-reader-friendly contrast.',
    fix:
      'Set the headline in one solid ink colour with real scale and tracking decisions. If a colour shift is needed, change the word, not the fill.',
    tags: ['color', 'type', 'decoration'],
    detect(ctx) {
      const hits = [];
      const clipped = [...declarationsWithProperty(ctx, 'background-clip'), ...declarationsWithProperty(ctx, '-webkit-background-clip')].filter(
        (declaration) => /text/i.test(declaration.value),
      );
      for (const declaration of clipped) {
        hits.push(declarationEvidence(declaration, 'background-clip: text'));
      }
      const bySelector = declarationsBySelector(ctx);
      for (const declaration of clipped) {
        const gradient = (bySelector.get(declaration.selector) || []).find((candidate) => /gradient\(/i.test(candidate.value));
        if (gradient) hits.push(declarationEvidence(gradient, `gradient clipped into ${declaration.selector || 'text'}`));
      }
      for (const element of ctx.elements) {
        const clip = element.classes.some((token) => token === 'bg-clip-text' || token === 'text-transparent');
        const gradient = element.classes.some((token) => /(?:^|:)(bg-gradient|bg-linear|from-|via-|to-)/.test(token));
        if (clip && gradient) hits.push(elementEvidence(element, 'gradient text utilities'));
      }
      return dedupe(hits);
    },
  },
  {
    id: 'washed-out-opacity',
    title: 'Washed-out translucent fills and text',
    category: 'color',
    severity: 'low',
    weight: 3,
    description:
      'Layering rgba(255,255,255,0.05) fills, /10 borders, and 60% text everywhere produces a low-contrast haze. It looks like depth but reads as indecision.',
    fix:
      'Use solid colour roles with real contrast steps: canvas, surface, raised surface, muted ink. Keep translucency for overlays that actually sit over media.',
    tags: ['color', 'contrast', 'depth'],
    detect(ctx) {
      const hits = [];
      const FILL = /^(background|background-color|border|border-color|box-shadow|--(?:card|panel|surface)[\w-]*)$/;
      for (const declaration of ctx.declarations) {
        if (!FILL.test(declaration.prop)) continue;
        if (!/rgba?\(|hsla?\(|\/[0-9]{1,2}\b/.test(declaration.value)) continue;
        const colors = colorsInValue(declaration.value);
        if (colors.some((color) => color.a > 0 && color.a <= 0.14)) {
          hits.push(declarationEvidence(declaration, 'translucent fill below 14% opacity'));
        }
      }
      for (const element of ctx.elements) {
        for (const token of element.classes) {
          const match = token.match(/(?:^|:)(?:bg|border|text|ring)-[a-z]+-(5|10)\b/);
          if (match) hits.push(elementEvidence(element, `low-alpha utility ${token}`));
          else if (/(?:^|:)(?:bg|border)-white\/[0-9]{1,2}$/.test(token)) hits.push(elementEvidence(element, `low-alpha utility ${token}`));
        }
      }
      return hits.length >= 3 ? dedupe(hits) : [];
    },
  },
  {
    id: 'split-hero',
    title: 'Two-column split hero (copy left, image right)',
    category: 'layout',
    severity: 'high',
    weight: 8,
    description:
      'The split hero is the default generated opener: a headline and button on the left, a screenshot or abstract render on the right, repeated on every page of a site.',
    fix:
      'Choose one of the eight non-split architectures in `unslopme hero`: a full-bleed stage, a top-band filmstrip, a bento mosaic, a monolith, a flipped editorial, a staircase, a directory index, or accordion bands.',
    tags: ['layout', 'hero', 'repetition'],
    detect(ctx) {
      const hits = [];
      const columnDeclarations = cache(ctx, 'twoColumnDeclarations', () =>
        ctx.declarations.filter((declaration) => {
          if (declaration.prop !== 'grid-template-columns' || !declaration.selector) return false;
          const value = declaration.value.toLowerCase();
          return (
            /repeat\(\s*2\s*,/.test(value) ||
            /^(?:minmax\(0,\s*1fr\)\s+){2}/.test(value) ||
            /^\d*\.?\d+fr\s+\d*\.?\d+fr$/.test(value)
          );
        }),
      );
      const columnByToken = cache(ctx, 'twoColumnByToken', () => {
        const map = new Map();
        for (const declaration of columnDeclarations) {
          for (const token of declaration.selector.split(/[,\s>+~]+/)) {
            const clean = token.replace(/^[.#]/, '').replace(/:.*$/, '');
            if (clean && !map.has(clean)) map.set(clean, declaration);
          }
        }
        return map;
      });
      const genericColumn = cache(ctx, 'genericTwoColumn', () =>
        columnDeclarations.find((declaration) => /hero|masthead|banner/i.test(declaration.selector)) || null,
      );
      const widthByToken = cache(ctx, 'halfWidthByToken', () => {
        const map = new Map();
        for (const declaration of ctx.declarations) {
          if (declaration.prop !== 'width' || !/^(4[5-9]|5[0-5])%$/.test(declaration.value) || !declaration.selector) continue;
          for (const token of declaration.selector.split(/[,\s>+~]+/)) {
            const clean = token.replace(/^[.#]/, '').replace(/:.*$/, '');
            if (clean && !map.has(clean)) map.set(clean, declaration);
          }
        }
        return map;
      });
      for (const document of ctx.documents) {
        const candidates = document.elements.filter(
          (element) =>
            !element.selfClosing &&
            (element.name === 'header' ||
              element.id === 'hero' ||
              element.classes.some((token) => /(^|[-_])(hero|masthead|banner|jumbotron)($|[-_])/.test(token))),
        );
        const unique = [...new Map(candidates.map((element) => [element.start, element])).values()];
        for (const candidate of unique) {
          const within = elementsWithin(document.elements, candidate.start, candidate.end ?? candidate.openEnd);
          const twoColumnClass = within
            .flatMap((element) => classesIn(element))
            .find((token) => /^grid-cols-2$/.test(token) || /^grid-cols-\[(?:1fr|repeat\(2)/.test(token) || token === 'flex-row');
          const media = within.find(
            (element) => ['img', 'picture', 'video', 'canvas'].includes(element.name) && (element.end ?? element.openEnd) > element.start,
          );
          const heroSelector = [...new Set(classesIn(candidate))].filter(Boolean);
          const cssTwoColumn = heroSelector.map((token) => columnByToken.get(token)).find(Boolean) || genericColumn;
          const flexTwoColumn = heroSelector.map((token) => widthByToken.get(token)).find(Boolean);
          if (media && (twoColumnClass || cssTwoColumn || flexTwoColumn)) {
            hits.push(elementEvidence({ ...candidate, file: document.file }, 'hero container'));
            hits.push({ ...elementEvidence({ ...media, file: document.file }, 'media column'), context: true });
            if (cssTwoColumn) hits.push({ ...declarationEvidence(cssTwoColumn, 'two-column hero grid'), context: true });
          }
        }
      }
      return dedupe(hits);
    },
  },
  {
    id: 'uniform-card-grid',
    title: 'Uniform three-card grid with picture above text',
    category: 'layout',
    severity: 'high',
    weight: 8,
    description:
      'Three identical cards, each with an image or icon on top and a heading and sentence below, is the most repeated content block in generated pages. It flattens real hierarchy into a grid of equals.',
    fix:
      'Break the set: vary card size and span in a bento, turn one into a wide proof row, replace one with a quote or a stat, or use an asymmetric two-column rhythm with different content types.',
    tags: ['layout', 'grid', 'repetition'],
    detect(ctx) {
      const hits = [];
      const gridThree = cache(ctx, 'threeColumnCardGrid', () =>
        ctx.declarations.find(
          (declaration) =>
            declaration.prop === 'grid-template-columns' &&
            /repeat\(\s*3\s*,/.test(declaration.value) &&
            /card|tile|feature|panel/i.test(declaration.selector),
        ),
      );
      for (const document of ctx.documents) {
        const cards = findCards(document.file.content, document.elements);
        const groups = uniformCardGroups(cards);
        for (const group of groups) {
          for (const card of group.cards.slice(0, 6)) {
            const element = { ...card.node, file: document.file };
            hits.push(elementEvidence(element, `card variant ${card.signature}`));
          }
        }
        if (gridThree && groups.length) hits.push({ ...declarationEvidence(gridThree, 'three-column card grid'), context: true });
      }
      return dedupe(hits);
    },
  },
  {
    id: 'pill-badge-eyebrow',
    title: 'Pills, badges, and eyebrows above every heading',
    category: 'layout',
    severity: 'medium',
    weight: 6,
    description:
      'A rounded pill announces each section, often with a dot and a short uppercase label, followed by an eyebrow line above the heading. The page spends its emphasis on labels instead of content.',
    fix:
      'Keep one label at most, and only where it carries information (status, category, version). Let headings and spacing create hierarchy instead of decorative capsules.',
    tags: ['layout', 'hierarchy', 'decoration'],
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents) {
        const headings = document.elements.filter((element) => /^h[1-3]$/.test(element.name));
        const flagged = document.elements.filter((element) => {
          const tokens = classesIn(element);
          const named = tokens.some((token) => /^(pill|badge|chip|tag|eyebrow|kicker|overline|label)$/.test(token));
          const shaped =
            element.classes.some((token) => /(?:^|:)rounded-full$/.test(token)) &&
            element.classes.some((token) => /(?:^|:)(px-3|px-4|py-1|py-1\.5)$/.test(token)) &&
            element.classes.some((token) => /(?:^|:)text-(xs|\[1[01]px\])$/.test(token));
          if (!named && !shaped) return false;
          if (element.selfClosing) return false;
          const text = innerText(document.file.content, element);
          if (!text || text.length > 48) return false;
          return headings.some((heading) => heading.start > element.end || heading.start > element.start);
        });
        for (const element of flagged.slice(0, 8)) {
          hits.push(elementEvidence({ ...element, file: document.file }, 'decorative label before a heading'));
        }
      }
      return dedupe(hits);
    },
  },
  {
    id: 'bordered-container',
    title: 'Every block wrapped in a bordered container',
    category: 'layout',
    severity: 'medium',
    weight: 4,
    description:
      'A 1px border plus radius plus shadow on every card, list row, and section is decorative chrome. It forces the eye to classify boxes instead of reading content.',
    fix:
      'Group with whitespace, alignment, and scale. Reserve containers and borders for content that genuinely needs containment, such as inputs, tables, or nested navigation.',
    tags: ['layout', 'gestalt', 'chrome'],
    detect(ctx) {
      const hits = [];
      const borderBySelector = cache(ctx, 'borderedBlocks', () => {
        const map = new Map();
        for (const declaration of declarationsWithProperty(ctx, 'border')) {
          if (!declaration.selector || !/1px\s+solid/.test(declaration.value)) continue;
          if (!map.has(declaration.selector)) map.set(declaration.selector, declaration);
        }
        return map;
      });
      const radiusSelectors = cache(ctx, 'radiusSelectors', () => new Set(declarationsWithProperty(ctx, 'border-radius').map((declaration) => declaration.selector)));
      const styledBlocks = [...borderBySelector.keys()].filter((selector) => radiusSelectors.has(selector));
      for (const selector of styledBlocks.slice(0, 8)) {
        hits.push(declarationEvidence(borderBySelector.get(selector), `bordered rounded ${selector}`));
      }
      const bordered = [];
      for (const element of ctx.elements) {
        const tokens = element.classes;
        const hasBorder = tokens.some((token) => /(?:^|:)(border|border-2|border-\[1px\])$/.test(token));
        const hasRadius = tokens.some((token) => /(?:^|:)rounded/.test(token));
        const hasFill = tokens.some((token) => /(?:^|:)bg-/.test(token));
        if (hasBorder && hasRadius && hasFill && !element.selfClosing) bordered.push(element);
      }
      for (const element of bordered.slice(0, 8)) hits.push(elementEvidence(element, 'bordered rounded container'));
      if (styledBlocks.length + bordered.length < 3) return [];
      return dedupe(hits);
    },
  },
  {
    id: 'divider-overuse',
    title: 'Hairline dividers between everything',
    category: 'layout',
    severity: 'low',
    weight: 3,
    description:
      'Rules between every row, section, and sidebar item turn a page into a spreadsheet of unrelated strips. Spacing already separates content more quietly.',
    fix:
      'Delete most dividers and use 24 to 64px of vertical rhythm instead. Keep a rule only where the boundary carries meaning, such as between a table header and its rows.',
    tags: ['layout', 'chrome', 'rhythm'],
    detect(ctx) {
      const hits = [];
      const hrs = ctx.elements.filter((element) => element.name === 'hr');
      const divide = [];
      for (const element of ctx.elements) {
        if (element.classes.some((token) => /(?:^|:)divide-[xy]$/.test(token))) divide.push(element);
      }
      const cssRuled = ctx.declarations.filter(
        (declaration) => /^border-(top|bottom)$/.test(declaration.prop) && /1px/.test(declaration.value),
      );
      for (const element of [...hrs, ...divide].slice(0, 8)) hits.push(elementEvidence(element, 'repeated hairline divider'));
      for (const declaration of cssRuled.slice(0, 6)) hits.push(declarationEvidence(declaration, 'section rule'));
      if (hrs.length + divide.length + cssRuled.length < 3) return [];
      return dedupe(hits);
    },
  },
  {
    id: 'section-numbering',
    title: 'Reflexive 01 / 02 / 03 section numbers',
    category: 'layout',
    severity: 'low',
    weight: 3,
    description:
      'Numbering every section (01, 02, 03) adds a layer of fake editorial structure. It is only useful when the sequence itself matters, such as steps in a process.',
    fix:
      'Remove section numbers unless the page is genuinely ordered. Name sections with real words, and put proof in the section instead of a numeral.',
    tags: ['layout', 'copy', 'decoration'],
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents) {
        for (const heading of document.headings) {
          if (/^0?\d{1,2}[.)\s:/-]\s*\S/.test(heading.text) || /^\(\d{1,2}\)/.test(heading.text)) {
            hits.push({
              file: document.file.label,
              line: heading.line,
              snippet: truncate(heading.text, 120),
              value: 'numbered heading',
            });
          }
        }
        for (const element of document.elements) {
          if (!element.classes.some((token) => /num|index|count|step/i.test(token))) continue;
          const text = innerText(document.file.content, element);
          if (!text || text.length > 4) continue;
          if (!/^0?\d{1,2}$/.test(text)) continue;
          hits.push(elementEvidence({ ...element, file: document.file }, 'section index label'));
        }
      }
      return hits.length >= 2 ? dedupe(hits) : [];
    },
  },
  {
    id: 'ai-default-fonts',
    title: 'The same AI-default typefaces',
    category: 'type',
    severity: 'high',
    weight: 9,
    description:
      'Inter, Geist, Space Grotesk, Instrument Serif, and the same two mono families appear in a large share of generated interfaces. The type choice carries no product meaning and signals template fatigue immediately.',
    fix:
      'Pick a family with a point of view and pair it deliberately: a Swiss grotesque (Switzer, ABC Diatype), a warm grotesque (PP Mori, Aeonik), an expressive grotesque (Apfel Grotezk, Familjen Grotesk), or a technical mono (IBM Plex Mono, Commit Mono, Departure Mono).',
    tags: ['type', 'fonts', 'defaults'],
    detect(ctx) {
      const hits = [];
      const seen = new Set();
      for (const usage of fontUsages(ctx)) {
        const family = squish(usage.family).replace(/["']/g, '');
        const match = AI_FONTS.find((candidate) => candidate.match.test(family));
        if (!match) continue;
        const key = `${match.family}:${usage.file?.label}:${usage.line}`;
        if (seen.has(key)) continue;
        seen.add(key);
        hits.push({
          file: usage.file?.label || null,
          line: usage.line || 1,
          snippet: truncate(usage.declaration.raw || `font-family: ${family}`, 160),
          value: `${match.family}: ${match.reason}`,
        });
      }
      return dedupe(hits);
    },
  },
  {
    id: 'italic-display',
    title: 'Italic display words as instant taste',
    category: 'type',
    severity: 'medium',
    weight: 5,
    description:
      'Italicising one word per headline, or a whole serif display line, is used as a shortcut for editorial personality. It usually fights the typeface and the reading order.',
    fix:
      'Choose a typeface that carries the voice on its own. If emphasis is needed, use weight, size, or colour, and reserve italics for real titles and quotations.',
    tags: ['type', 'emphasis', 'decoration'],
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents) {
        for (const heading of document.headings) {
          const inner = document.file.content.slice(heading.node.innerStart, heading.node.innerEnd);
          const matches = inner.match(/<(em|i)\b/gi) || [];
          for (let index = 0; index < matches.length; index += 1) {
            hits.push({
              file: document.file.label,
              line: heading.line,
              snippet: truncate(heading.text, 120),
              value: 'italic inside a heading',
            });
          }
          if (heading.node.classes.includes('italic')) {
            hits.push(elementEvidence({ ...heading.node, file: document.file }, 'italic heading class'));
          }
        }
      }
      for (const declaration of ctx.declarations) {
        if (declaration.prop !== 'font-style' || !/italic|oblique/.test(declaration.value)) continue;
        if (!/h[1-3]|display|hero|title|headline/i.test(declaration.selector)) continue;
        hits.push(declarationEvidence(declaration, 'italic display style'));
      }
      return hits.length >= 2 ? dedupe(hits) : [];
    },
  },
  {
    id: 'negative-kerning',
    title: 'Crushed negative tracking on display type',
    category: 'type',
    severity: 'medium',
    weight: 5,
    description:
      'Applying -0.04em to -0.08em tracking to every headline regardless of typeface is a fixed formula. It closes counters, harms legibility at small sizes, and looks identical across unrelated sites.',
    fix:
      'Set tracking per typeface and size. Large display sizes usually need -0.01em to -0.02em at most; body text should stay near 0; small caps labels need positive tracking.',
    tags: ['type', 'tracking', 'legibility'],
    detect(ctx) {
      const hits = [];
      for (const declaration of ctx.declarations) {
        if (declaration.prop !== 'letter-spacing') continue;
        const value = declaration.value.toLowerCase();
        if (/-0*\.0*[2-9]\d*em$/.test(value) || /^-\d+(\.\d+)?px$/.test(value)) {
          const em = value.endsWith('em') ? Number.parseFloat(value) : null;
          if (em === null || em <= -0.02) hits.push(declarationEvidence(declaration, `negative tracking ${declaration.value}`));
        }
      }
      for (const element of ctx.elements) {
        for (const token of element.classes) {
          if (/^-?0*\.?0*[3-9]\d*em\]$/.test(token) || token === 'tracking-tighter') {
            hits.push(elementEvidence(element, `negative tracking utility ${token}`));
          }
        }
      }
      return dedupe(hits);
    },
  },
  {
    id: 'mono-overuse',
    title: 'Monospace labels on non-technical content',
    category: 'type',
    severity: 'low',
    weight: 3,
    description:
      'Mono type is useful for code, versions, and technical metadata. Using it for every small label, number, and nav item signals a developer portfolio template rather than a product.',
    fix:
      'Reserve mono for values that need mechanical alignment. Set labels in the sans family with a real weight and size instead.',
    tags: ['type', 'mono', 'chrome'],
    detect(ctx) {
      const hits = [];
      for (const usage of fontUsages(ctx)) {
        if (!MONO_FAMILY.test(usage.family)) continue;
        if (/code|pre|kbd|samp|terminal|editor/i.test(usage.declaration.selector || '')) continue;
        hits.push({
          file: usage.file?.label || null,
          line: usage.line || 1,
          snippet: truncate(usage.declaration.raw || `font-family: ${usage.family}`, 160),
          value: `mono family ${usage.family}`,
        });
      }
      for (const [token, count] of ctx.classCounts) {
        if (/(?:^|:)font-mono$/.test(token) && count >= 2) {
          const element = classIndex(ctx).get(token);
          for (let index = 0; index < Math.min(count, 4); index += 1) hits.push(elementEvidence(element, 'font-mono utility'));
        }
      }
      return hits.length >= 4 ? dedupe(hits) : [];
    },
  },
  {
    id: 'all-caps-tracked-label',
    title: 'ALL CAPS tracked-out micro-labels',
    category: 'type',
    severity: 'low',
    weight: 3,
    description:
      'Uppercase 11px labels with 0.14em tracking above every block are a texture, not a hierarchy. They are hard to read and they multiply with every new section.',
    fix:
      'Use sentence case at a readable size. If a label must be uppercase, keep it to one per page and add positive tracking only for short labels.',
    tags: ['type', 'labels', 'decoration'],
    detect(ctx) {
      const hits = [];
      const tracked = declarationsWithProperty(ctx, 'text-transform').filter((declaration) => /uppercase/i.test(declaration.value));
      const bySelector = declarationsBySelector(ctx);
      for (const declaration of tracked) {
        const sibling = (bySelector.get(declaration.selector) || []).find(
          (candidate) => candidate.prop === 'letter-spacing' && /0?\.(1[0-9]|[89])\d*em|1[0-9]px/.test(candidate.value),
        );
        if (sibling) hits.push(declarationEvidence(declaration, 'uppercase tracked label'));
      }
      for (const element of ctx.elements) {
        const tokens = element.classes;
        const caps = tokens.some((token) => /(?:^|:)uppercase$/.test(token));
        const tracking = tokens.some((token) => /(?:^|:)(tracking-widest|tracking-wider|tracking-\[)/.test(token));
        if (caps && tracking) hits.push(elementEvidence(element, 'uppercase tracking-widest label'));
      }
      return hits.length >= 2 ? dedupe(hits) : [];
    },
  },
  {
    id: 'glassmorphism',
    title: 'Generic glassmorphism panels',
    category: 'texture',
    severity: 'medium',
    weight: 4,
    description:
      'Backdrop blur over a translucent fill with a light border is the default "premium" card. It reduces text contrast, costs compositing time, and says nothing about the product.',
    fix:
      'Use an opaque surface with a deliberate elevation step, or reserve glass for one element that actually overlaps media. If glass stays, raise the ink contrast and test it over bright images.',
    tags: ['texture', 'cards', 'contrast'],
    detect(ctx) {
      const hits = [];
      const blurred = [...declarationsWithProperty(ctx, 'backdrop-filter'), ...declarationsWithProperty(ctx, '-webkit-backdrop-filter')].filter(
        (declaration) => /blur/i.test(declaration.value),
      );
      const bySelector = declarationsBySelector(ctx);
      for (const declaration of blurred) {
        const siblings = bySelector.get(declaration.selector) || [];
        const translucent = siblings.find(
          (candidate) => /^background/.test(candidate.prop) && /rgba?\(|hsla?\(|\//.test(candidate.value),
        );
        hits.push(declarationEvidence(declaration, translucent ? 'glass panel' : 'backdrop blur'));
      }
      for (const element of ctx.elements) {
        if (element.classes.some((token) => /(?:^|:)backdrop-blur/.test(token))) {
          hits.push(elementEvidence(element, 'backdrop-blur utility'));
        }
      }
      return hits.length >= 1 ? dedupe(hits) : [];
    },
  },
  {
    id: 'blob-cliche',
    title: 'Organic blobs and morphing shapes',
    category: 'texture',
    severity: 'medium',
    weight: 4,
    description:
      'Layered gradient blobs, percentage border-radius shapes, and soft blurred circles are used as placeholder composition. They avoid the real work of choosing or creating an image.',
    fix:
      'Replace blobs with one real image, a type-led composition, a diagram that explains the product, or a generated pattern with a rule. Keep shape language consistent with the brand geometry.',
    tags: ['texture', 'shapes', 'art-direction'],
    detect(ctx) {
      const hits = [];
      for (const declaration of ctx.declarations) {
        if (declaration.prop !== 'border-radius') continue;
        const value = declaration.value;
        const percentParts = value.match(/\d{1,3}%/g) || [];
        if (percentParts.length >= 4 || /\/\s*[\d]+%/.test(value)) {
          hits.push(declarationEvidence(declaration, 'organic percentage radius'));
        }
      }
      for (const element of ctx.elements) {
        const blobby = element.classes.some((token) => /blob|squiggle|morph|orb|aurora/i.test(token));
        if (blobby) hits.push(elementEvidence(element, 'blob-named element'));
      }
      for (const file of ctx.allFiles) {
        if (/^\s*<svg[\s\S]*<path/i.test(file.content) && /blob|squiggle|wave/i.test(file.content)) {
          hits.push({ file: file.label, line: 1, snippet: '<svg> blob path', value: 'decorative blob SVG' });
        }
      }
      return dedupe(hits);
    },
  },
  {
    id: 'emoji-labels',
    title: 'Emoji as interface labels',
    category: 'copy',
    severity: 'low',
    weight: 3,
    description:
      'Rocket, sparkle, and target emoji in headings, buttons, and feature cards are used as personality substitutes. They render differently per platform and read as filler.',
    fix:
      'Remove emoji from interface copy. If an icon is needed, use one icon set at a consistent stroke and size, and give it a text label.',
    tags: ['copy', 'emoji', 'chrome'],
    detect(ctx) {
      const hits = [];
      for (const document of ctx.documents) {
        for (const heading of document.headings) {
          if (EMOJI.test(heading.text)) {
            hits.push({ file: document.file.label, line: heading.line, snippet: truncate(heading.text, 120), value: 'emoji in heading' });
          }
        }
        for (const node of document.text.nodes) {
          if (!['button', 'a', 'span', 'strong', 'h1', 'h2', 'h3'].includes(node.parent || '')) continue;
          if (!node.text || node.text.length > 60) continue;
          if (!EMOJI.test(node.text)) continue;
          hits.push({ file: document.file.label, line: node.line, snippet: truncate(node.text, 120), value: 'emoji in label' });
        }
      }
      return hits.length >= 1 ? dedupe(hits) : [];
    },
  },
  {
    id: 'placeholder-copy',
    title: 'Placeholder copy and lorem ipsum',
    category: 'copy',
    severity: 'medium',
    weight: 3,
    description:
      'Lorem ipsum, "your headline here", and generic filler prove the page was never written. They destroy trust faster than any visual flaw.',
    fix:
      'Write the real headline and one real supporting sentence. If the content is unknown, write a specific hypothesis instead of placeholder text.',
    tags: ['copy', 'filler', 'trust'],
    detect(ctx) {
      const hits = [];
      const patterns = /lorem ipsum|dolor sit amet|your (headline|text|content|brand|company|product) here|insert .{0,24}here|replace (this|with your)|placeholder text|sample text|example domain/i;
      for (const document of ctx.documents) {
        for (const node of document.text.nodes) {
          if (patterns.test(node.text)) {
            hits.push({ file: document.file.label, line: node.line, snippet: truncate(node.text, 140), value: 'placeholder copy' });
          }
        }
        if (patterns.test(document.meta.title || '') || patterns.test(document.meta.description || '')) {
          hits.push({ file: document.file.label, line: 1, snippet: truncate(`${document.meta.title} ${document.meta.description}`, 140), value: 'placeholder metadata' });
        }
      }
      return dedupe(hits);
    },
  },
];

/** Look up one indicator by id. */
export function getIndicator(id) {
  return SLOP_INDICATORS.find((indicator) => indicator.id === id) || null;
}

/** Indicator ids in list order. */
export function indicatorIds() {
  return SLOP_INDICATORS.map((indicator) => indicator.id);
}

/**
 * Run the slop detectors over a project context.
 *
 * @param {object} ctx
 * @param {{only?: string[], ignore?: string[]}} [options]
 * @returns {Array<object>} findings
 */
export function runSlopIndicators(ctx, options = {}) {
  const asSet = (value) => {
    if (value instanceof Set) return value.size ? value : null;
    if (Array.isArray(value)) return value.length ? new Set(value) : null;
    if (typeof value === 'string') {
      const list = value.split(',').map((entry) => entry.trim()).filter(Boolean);
      return list.length ? new Set(list) : null;
    }
    return null;
  };
  const only = asSet(options.only);
  const ignore = asSet(options.ignore) || new Set();
  const findings = [];
  for (const indicator of SLOP_INDICATORS) {
    if (only && !only.has(indicator.id)) continue;
    if (ignore.has(indicator.id)) continue;
    let hits = [];
    try {
      hits = indicator.detect(ctx) || [];
    } catch {
      hits = [];
    }
    if (!hits.length) continue;
    const primary = hits.filter((hit) => !hit.context);
    findings.push(
      createFinding({
        id: indicator.id,
        title: indicator.title,
        category: indicator.category,
        severity: indicator.severity,
        weight: indicator.weight,
        message: indicator.description,
        fix: indicator.fix,
        evidence: hits,
        count: (primary.length || hits.length),
        source: 'design',
        docs: `docs/RULES.md#${indicator.id}`,
        tags: indicator.tags,
      }),
    );
  }
  return findings;
}

/** Machine-readable summary of the ruleset. */
export function listIndicators() {
  return SLOP_INDICATORS.map(({ detect, ...rest }) => rest);
}

export { AI_FONTS, CREAM_HEXES };

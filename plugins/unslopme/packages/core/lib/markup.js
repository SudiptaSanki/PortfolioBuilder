/**
 * A forgiving HTML/JSX/Vue/Svelte reader.
 *
 * Real-world generated markup is messy, so this tokenizer never throws: it
 * walks the source once, collects tags, attributes, element ranges, raw
 * `<style>`/`<script>` blocks, and visible text with line numbers.
 */

import { buildLineIndex, lineAt, squish, stripHtmlTags } from './text.js';

const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr', 'path', 'circle', 'rect', 'line', 'polyline',
  'polygon', 'stop', 'use',
]);
const RAW_ELEMENTS = new Set(['script', 'style', 'textarea']);
const CLASS_ATTRS = ['class', 'className', 'class:list', 'classList'];

/** Parse the attribute portion of a tag. */
export function parseAttributes(source) {
  const attrs = {};
  const pattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match;
  while ((match = pattern.exec(source))) {
    const name = match[1];
    if (!name || name === '/' || name.startsWith('<')) continue;
    const raw = match[2] ?? match[3] ?? match[4] ?? '';
    let value = raw;
    if (value.startsWith('{') && value.endsWith('}')) value = value.slice(1, -1);
    attrs[name] = value
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&nbsp;/g, ' ');
  }
  return attrs;
}

/** Class tokens from an attribute bag. */
export function classTokensFrom(attrs) {
  for (const key of CLASS_ATTRS) {
    if (attrs[key]) {
      return String(attrs[key])
        .replace(/\{[^}]*\}/g, ' ')
        .split(/\s+/)
        .map((token) => token.trim())
        .filter(Boolean);
    }
  }
  return [];
}

/**
 * Tokenize markup.
 *
 * @param {string} source
 * @param {{lineStarts?: number[]}} [options]
 */
export function tokenizeMarkup(source, options = {}) {
  const text = String(source || '');
  const lineStarts = options.lineStarts || buildLineIndex(text);
  const elements = [];
  const blocks = [];
  const textNodes = [];
  const stack = [];
  let i = 0;

  const createText = (start, end) => {
    const raw = text.slice(start, end);
    if (!raw.trim()) return;
    if (stack.some((node) => RAW_ELEMENTS.has(node.name))) return;
    textNodes.push({
      text: squish(raw),
      raw,
      offset: start,
      end,
      line: lineAt(lineStarts, start),
      parent: stack[stack.length - 1]?.name || null,
    });
  };

  while (i < text.length) {
    const lt = text.indexOf('<', i);
    if (lt === -1) {
      createText(i, text.length);
      break;
    }
    if (lt > i) createText(i, lt);

    if (text.startsWith('<!--', lt)) {
      const close = text.indexOf('-->', lt + 4);
      i = close === -1 ? text.length : close + 3;
      continue;
    }
    if (text.startsWith('<![CDATA[', lt)) {
      const close = text.indexOf(']]>', lt + 9);
      i = close === -1 ? text.length : close + 3;
      continue;
    }
    const nextChar = text[lt + 1] || '';
    if (nextChar !== '/' && !/[A-Za-z]/.test(nextChar)) {
      // A literal `<` in text, a doctype, or a server-side tag.
      if (nextChar === '!' || nextChar === '?') {
        const close = text.indexOf('>', lt);
        i = close === -1 ? text.length : close + 1;
        continue;
      }
      createText(lt, lt + 1);
      i = lt + 1;
      continue;
    }

    let j = lt + 1;
    let quote = '';
    while (j < text.length) {
      const char = text[j];
      if (quote) {
        if (char === quote) quote = '';
      } else if (char === '"' || char === "'") {
        quote = char;
      } else if (char === '>') {
        break;
      }
      j += 1;
    }
    const raw = text.slice(lt, Math.min(j + 1, text.length));
    i = Math.min(j + 1, text.length);

    const closing = /^<\s*\//.test(raw);
    const nameMatch = raw.match(/^<\s*\/?\s*([A-Za-z][\w:.-]*)/);
    if (!nameMatch) continue;
    const name = nameMatch[1].toLowerCase();

    if (closing) {
      for (let index = stack.length - 1; index >= 0; index -= 1) {
        if (stack[index].name === name) {
          const node = stack[index];
          node.closeStart = lt;
          node.innerEnd = lt;
          node.end = i;
          stack.length = index;
          break;
        }
      }
      continue;
    }

    const attrSource = raw
      .replace(/^<\s*[A-Za-z][\w:.-]*/, '')
      .replace(/\/?>$/, '');
    const attrs = parseAttributes(attrSource);
    const selfClosing = /\/\s*>$/.test(raw) || VOID_ELEMENTS.has(name);
    const parent = stack[stack.length - 1] || null;
    const node = {
      name,
      attrs,
      classes: classTokensFrom(attrs),
      id: attrs.id || null,
      start: lt,
      openEnd: i,
      innerStart: i,
      innerEnd: null,
      closeStart: null,
      end: selfClosing ? i : null,
      line: lineAt(lineStarts, lt),
      selfClosing,
      parent: parent ? parent.name : null,
      parentNode: parent,
      children: [],
      raw,
    };
    if (parent) parent.children.push(node);
    elements.push(node);

    if (RAW_ELEMENTS.has(name) && !selfClosing) {
      const closePattern = new RegExp(`</\\s*${name}\\b`, 'i');
      const rest = text.slice(i);
      const found = rest.search(closePattern);
      const innerEnd = found === -1 ? text.length : i + found;
      node.innerEnd = innerEnd;
      blocks.push({
        name,
        content: text.slice(i, innerEnd),
        start: i,
        end: innerEnd,
        line: lineAt(lineStarts, i),
      });
      i = innerEnd;
      // Let the main loop parse the closing tag.
      stack.push(node);
      continue;
    }

    if (!selfClosing) stack.push(node);
  }

  return { elements, blocks, texts: textNodes, lineStarts };
}

/** All elements whose class list contains a token (exact or prefix match). */
export function elementsWithClass(elements, token, options = {}) {
  const { prefix = false } = options;
  return elements.filter((element) => element.classes.some((entry) => (prefix ? entry.startsWith(token) : entry === token)));
}

/** Count occurrences of every class token. */
export function classFrequency(elements) {
  const counts = new Map();
  for (const element of elements) {
    for (const token of new Set(element.classes)) {
      counts.set(token, (counts.get(token) || 0) + 1);
    }
  }
  return counts;
}

/** Inner source of an element. */
export function innerSource(source, element) {
  if (element.innerEnd == null) return '';
  return String(source).slice(element.innerStart, element.innerEnd);
}

/** Visible text of an element, tags stripped. */
export function innerText(source, element) {
  return stripHtmlTags(innerSource(source, element));
}

/** Headings with their text and node. */
export function extractHeadings(source, elements) {
  return elements
    .filter((element) => /^h[1-6]$/.test(element.name))
    .map((element) => ({
      level: Number(element.name[1]),
      text: innerText(source, element),
      node: element,
      line: element.line,
    }))
    .filter((heading) => heading.text);
}

/** Text nodes joined into one string, with a map back to line numbers. */
export function visibleText(source, tokenized) {
  const nodes = tokenized.texts;
  return {
    text: nodes.map((node) => node.text).join(' '),
    nodes,
    byLine: () => nodes.map((node) => ({ line: node.line, text: node.text })),
  };
}

/** Elements in document order that look like cards. */
export function findCards(source, elements) {
  const candidates = elements.filter((element) => {
    if (element.selfClosing) return false;
    if (element.classes.some((token) => /(^|[-_])card($|[-_])/.test(token))) return true;
    if (element.classes.some((token) => /^(tile|panel|feature|item)$/.test(token))) return true;
    return element.name === 'article';
  });
  return candidates.map((element) => {
    const inner = innerSource(source, element);
    const imgIndex = inner.search(/<(img|picture|video|canvas|svg)\b/i);
    const headingIndex = inner.search(/<h[1-6]\b/i);
    const textIndex = inner.search(/<p\b/i);
    return {
      node: element,
      line: element.line,
      hasImage: imgIndex !== -1,
      imageBeforeHeading: imgIndex !== -1 && headingIndex !== -1 && imgIndex < headingIndex,
      imageBeforeText: imgIndex !== -1 && textIndex !== -1 && imgIndex < textIndex,
      signature: `${element.name}.${[...element.classes].sort().join('.')}`,
      classes: element.classes,
    };
  });
}

/** Group cards by structural signature and return groups of three or more. */
export function uniformCardGroups(cards) {
  const groups = new Map();
  for (const card of cards) {
    if (!card.hasImage) continue;
    const list = groups.get(card.signature) || [];
    list.push(card);
    groups.set(card.signature, list);
  }
  return [...groups.entries()]
    .filter(([, cardsInGroup]) => cardsInGroup.length >= 3 && cardsInGroup.every((card) => card.imageBeforeHeading || card.imageBeforeText))
    .map(([signature, cardsInGroup]) => ({ signature, cards: cardsInGroup }));
}

/** Locate the most likely hero element in a document. */
export function findHeroElement(elements) {
  const header = elements.find((element) => element.name === 'header' && !element.selfClosing);
  if (header) return header;
  const flagged = elements.find(
    (element) =>
      !element.selfClosing &&
      (element.classes.some((token) => /(^|[-_])(hero|masthead|banner|jumbotron)($|[-_])/.test(token)) ||
        element.id === 'hero'),
  );
  if (flagged) return flagged;
  const withH1 = elements.find(
    (element) =>
      !element.selfClosing &&
      ['section', 'main', 'div'].includes(element.name) &&
      element.children.some((child) => child.name === 'h1'),
  );
  if (withH1) return withH1;
  return elements.find((element) => element.name === 'h1') || null;
}

/** Every element between two offsets (useful for "inside the hero" checks). */
export function elementsWithin(elements, start, end) {
  return elements.filter((element) => element.start >= start && (element.end ?? element.openEnd) <= end);
}

/** Extract simple text from <title> and meta description. */
export function documentMeta(source, elements) {
  const title = elements.find((element) => element.name === 'title');
  const description = elements.find(
    (element) => element.name === 'meta' && /description/i.test(element.attrs.name || element.attrs.property || ''),
  );
  return {
    title: title ? innerText(source, title) : '',
    description: description ? description.attrs.content || '' : '',
  };
}

/** Normalised class list for an element, excluding utility noise. */
export function layoutClasses(element) {
  return element.classes.filter((token) => !/^(text|font|p|m|px|py|pt|pb|pl|pr|mt|mb|ml|mr|gap|space|leading|tracking|w|h|min|max|flex|items|justify|content|self|order|col|row|overflow|cursor|select|transition|duration|ease|hover|focus|active|group|dark|sm|md|lg|xl|2xl|sr)-/.test(token));
}

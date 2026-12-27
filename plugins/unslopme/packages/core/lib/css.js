/**
 * A tolerant, dependency-free CSS reader.
 *
 * It is not a full CSS parser: it extracts declarations with their selector
 * and source line, which is all the audit engine needs. It understands
 * comments, quoted strings, data URIs, nested at-rules, custom properties,
 * and SCSS-style nesting well enough to stay quiet on real stylesheets.
 */

import { buildLineIndex, lineAt, squish } from './text.js';

const PROPERTY = /^(?:--)?-?[A-Za-z_][\w-]*$/;

/** Find the first colon outside of parentheses and quotes. */
function topLevelColon(value) {
  let depth = 0;
  let quote = '';
  for (let i = 0; i < value.length; i += 1) {
    const char = value[i];
    if (quote) {
      if (char === '\\') i += 1;
      else if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'") quote = char;
    else if (char === '(') depth += 1;
    else if (char === ')') depth = Math.max(0, depth - 1);
    else if (char === ':' && depth === 0) return i;
  }
  return -1;
}

/**
 * Parse a stylesheet into declarations.
 *
 * @param {string} text
 * @param {{lineStarts?: number[]}} [options]
 * @returns {{
 *   declarations: Array<{prop: string, value: string, important: boolean, selector: string,
 *     atRule: string, line: number, offset: number, raw: string}>,
 *   rules: Array<{selector: string, line: number, atRule: string, declarationCount: number}>,
 *   atRules: Array<{name: string, prelude: string, line: number}>,
 *   customProperties: Record<string, {value: string, line: number}>,
 *   animations: string[]
 * }}
 */
export function parseStylesheet(text, options = {}) {
  const source = String(text || '');
  const lineStarts = options.lineStarts || buildLineIndex(source);
  const declarations = [];
  const rules = [];
  const atRules = [];
  const customProperties = {};
  const animations = [];
  const stack = [];
  let buffer = '';
  let bufferStart = 0;
  let parenDepth = 0;

  const selectorOf = () => {
    const parts = stack.filter((entry) => entry.type === 'rule').map((entry) => entry.selector);
    return parts.filter(Boolean).join(' ');
  };
  const atRuleOf = () => {
    const parts = stack.filter((entry) => entry.type === 'atrule').map((entry) => entry.prelude);
    return parts.join(' ');
  };

  const flush = () => {
    const raw = buffer;
    const trimmed = raw.trim();
    const start = bufferStart + Math.max(0, raw.indexOf(trimmed));
    buffer = '';
    bufferStart = start + raw.length;
    if (!trimmed) return;

    if (trimmed.startsWith('@')) {
      const match = trimmed.match(/^@([\w-]+)\s*([\s\S]*)$/);
      if (!match) return;
      const entry = { name: match[1].toLowerCase(), prelude: squish(match[2]), line: lineAt(lineStarts, start) };
      atRules.push(entry);
      if (entry.name === 'keyframes' || entry.name.endsWith('keyframes')) animations.push(entry.prelude);
      return;
    }

    const colon = topLevelColon(trimmed);
    if (colon === -1) return;
    const prop = trimmed.slice(0, colon).trim();
    if (!PROPERTY.test(prop)) return;
    let value = squish(trimmed.slice(colon + 1));
    let important = false;
    if (/!important\s*$/i.test(value)) {
      important = true;
      value = value.replace(/!important\s*$/i, '').trim();
    }
    const declaration = {
      prop: prop.startsWith('--') ? prop : prop.toLowerCase(),
      value,
      important,
      selector: selectorOf(),
      atRule: atRuleOf(),
      line: lineAt(lineStarts, start),
      offset: start,
      raw: squish(trimmed),
    };
    declarations.push(declaration);
    if (prop.startsWith('--')) {
      customProperties[prop] = { value, line: declaration.line };
    }
  };

  let i = 0;
  while (i < source.length) {
    const char = source[i];
    const next = source[i + 1];

    if (char === '/' && next === '*') {
      const end = source.indexOf('*/', i + 2);
      i = end === -1 ? source.length : end + 2;
      continue;
    }

    if (char === '"' || char === "'") {
      const quote = char;
      let j = i + 1;
      while (j < source.length) {
        if (source[j] === '\\') j += 2;
        else if (source[j] === quote) {
          j += 1;
          break;
        } else j += 1;
      }
      if (!buffer) bufferStart = i;
      buffer += source.slice(i, j);
      i = j;
      continue;
    }

    if (char === '(') parenDepth += 1;
    else if (char === ')') parenDepth = Math.max(0, parenDepth - 1);

    if (char === '{' && parenDepth === 0) {
      const prelude = squish(buffer);
      buffer = '';
      bufferStart = i + 1;
      if (prelude.startsWith('@')) {
        const match = prelude.match(/^@([\w-]+)\s*([\s\S]*)$/);
        const entry = {
          type: 'atrule',
          name: match ? match[1].toLowerCase() : 'unknown',
          prelude,
          line: lineAt(lineStarts, i),
        };
        stack.push(entry);
        atRules.push({ name: entry.name, prelude: squish(prelude.replace(/^@[\w-]+/, '')), line: entry.line });
        if (entry.name === 'keyframes' || entry.name.endsWith('keyframes')) {
          animations.push(squish(prelude.replace(/^@[\w-]+\s*/, '')));
        }
      } else {
        const rule = { selector: prelude, line: lineAt(lineStarts, i), atRule: atRuleOf(), declarationCount: 0 };
        stack.push({ type: 'rule', selector: prelude, rule });
        rules.push(rule);
      }
      i += 1;
      continue;
    }

    if (char === '}' && parenDepth === 0) {
      flush();
      stack.pop();
      bufferStart = i + 1;
      i += 1;
      continue;
    }

    if (char === ';' && parenDepth === 0) {
      flush();
      bufferStart = i + 1;
      i += 1;
      continue;
    }

    if (!buffer) bufferStart = i;
    buffer += char;
    i += 1;
  }
  flush();

  for (const declaration of declarations) {
    const rule = rules.find((entry) => entry.selector === declaration.selector && entry.line <= declaration.line);
    if (rule) rule.declarationCount += 1;
  }

  return { declarations, rules, atRules, customProperties, animations };
}

/** All declarations whose property matches a set or regex. */
export function declarationsFor(declarations, matcher) {
  if (matcher instanceof RegExp) {
    return declarations.filter((declaration) => matcher.test(declaration.prop));
  }
  const set = new Set(Array.isArray(matcher) ? matcher : [matcher]);
  return declarations.filter((declaration) => set.has(declaration.prop));
}

/** Everything a `background` shorthand or longhand can hide a color in. */
export const BACKGROUND_PROPS = new Set([
  'background',
  'background-color',
  'background-image',
  'background-blend-mode',
  '--bg',
  '--background',
  '--surface',
  '--canvas',
  '--page-bg',
  '--color-bg',
  '--color-background',
  '--color-surface',
  '--color-canvas',
]);

/** Split a CSS value on top-level commas (gradient stops, font stacks). */
export function splitValueList(value, separator = ',') {
  const parts = [];
  let depth = 0;
  let quote = '';
  let current = '';
  for (let i = 0; i < value.length; i += 1) {
    const char = value[i];
    if (quote) {
      current += char;
      if (char === '\\') {
        current += value[i + 1] || '';
        i += 1;
      } else if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      current += char;
    } else if (char === '(') {
      depth += 1;
      current += char;
    } else if (char === ')') {
      depth = Math.max(0, depth - 1);
      current += char;
    } else if (char === separator && depth === 0) {
      parts.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

/** Extract quoted font family names from a font-family value. */
export function parseFontFamily(value) {
  return splitValueList(String(value || '').replace(/!important/gi, ''), ',')
    .map((part) => part.trim().replace(/^["']|["']$/g, ''))
    .filter(Boolean);
}

/** Font families declared anywhere in a stylesheet (including variables). */
export function extractFontFamilies(declarations) {
  const families = [];
  for (const declaration of declarations) {
    // @font-face defines a file, it does not use the family in the interface.
    if (/font-face/i.test(declaration.atRule || '')) continue;
    if (declaration.prop === 'font-family' || declaration.prop === 'font' || /font-(sans|serif|mono|display|body|heading)$/.test(declaration.prop)) {
      for (const family of parseFontFamily(declaration.value.replace(/^.*?\d(?:px|rem|em)\s+/, ''))) {
        families.push({ family, declaration });
      }
    }
  }
  return families;
}

/** Extract numbers with units from a value, e.g. `-0.04em` -> -0.04. */
export function numericValue(value, unit = 'em') {
  const pattern = new RegExp(`(-?\\d*\\.?\\d+)\\s*${unit}\\b`, 'i');
  const match = String(value || '').match(pattern);
  return match ? Number.parseFloat(match[1]) : null;
}

/** Convert a CSS length to pixels when the root font size is 16px. */
export function toPixels(value) {
  const source = String(value || '').trim();
  const match = source.match(/^(-?\d*\.?\d+)\s*(px|rem|em|pt|vw|vh|%)?$/i);
  if (!match) return null;
  const number = Number.parseFloat(match[1]);
  const unit = (match[2] || 'px').toLowerCase();
  if (!Number.isFinite(number)) return null;
  switch (unit) {
    case 'rem':
    case 'em':
      return number * 16;
    case 'pt':
      return number * 1.3333;
    case 'vw':
      return number * 14.4;
    case 'vh':
      return number * 9;
    case '%':
      return number;
    default:
      return number;
  }
}

/** True when a value contains any of the given substrings (case-insensitive). */
export function valueContains(value, needles) {
  const haystack = String(value || '').toLowerCase();
  return needles.some((needle) => haystack.includes(needle));
}

/** Strip `url(...)` payloads so colour and font scans do not read assets. */
export function stripUrls(value) {
  return String(value || '').replace(/url\(([^)]*)\)/gi, 'url()');
}

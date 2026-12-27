/**
 * Small, dependency-free text helpers shared by the detectors.
 *
 * Everything here is pure and synchronous so the audit engine can run over
 * hundreds of files without ceremony.
 */

/** Build an array of line start offsets for a source string. */
export function buildLineIndex(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) starts.push(i + 1);
  }
  return starts;
}

/** 1-based line number for an absolute character offset. */
export function lineAt(lineStarts, offset) {
  if (!Number.isFinite(offset) || offset <= 0) return 1;
  let low = 0;
  let high = lineStarts.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (lineStarts[mid] <= offset) {
      if (mid === lineStarts.length - 1 || lineStarts[mid + 1] > offset) return mid + 1;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return 1;
}

/** Text of a 1-based line, without its trailing newline. */
export function lineText(text, lineStarts, line) {
  const start = lineStarts[line - 1];
  if (start === undefined) return '';
  const end = line < lineStarts.length ? lineStarts[line] - 1 : text.length;
  return text.slice(start, end).replace(/\r$/, '');
}

/** A single-line excerpt around an offset, with an ellipsis when clipped. */
export function excerpt(text, offset, radius = 56) {
  if (!text) return '';
  const start = Math.max(0, offset - radius);
  const end = Math.min(text.length, offset + radius);
  let slice = text.slice(start, end).replace(/\s+/g, ' ').trim();
  if (start > 0) slice = `...${slice}`;
  if (end < text.length) slice = `${slice}...`;
  return slice;
}

/** Collapse whitespace runs into single spaces. */
export function squish(value) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
}

/** Count words in a string (unicode aware enough for prose scoring). */
export function countWords(text) {
  const matches = String(text || '').match(/[\p{L}\p{N}][\p{L}\p{N}'’_-]*/gu);
  return matches ? matches.length : 0;
}

/** Split prose into sentences while keeping offsets. */
export function splitSentences(text) {
  const input = String(text || '');
  const results = [];
  const pattern = /[^.!?…]+[.!?…]+["'”’)\]]*|[^.!?…]+$/g;
  let match;
  while ((match = pattern.exec(input))) {
    const value = match[0];
    if (!value || !value.trim()) continue;
    results.push({ text: value.trim(), start: match.index, end: match.index + value.length });
  }
  return results;
}

/** Split prose into paragraphs, tracking offsets and line numbers. */
export function splitParagraphs(text, lineStarts) {
  const input = String(text || '');
  const results = [];
  let cursor = 0;
  for (const block of input.split(/\n\s*\n/)) {
    const start = input.indexOf(block, cursor);
    cursor = start + block.length;
    if (!block.trim()) continue;
    results.push({
      text: block,
      start,
      end: start + block.length,
      line: lineStarts ? lineAt(lineStarts, start) : 1,
    });
  }
  return results;
}

/** Strip tags and entities from an HTML fragment. */
export function stripHtmlTags(html) {
  return squish(
    String(html || '')
      .replace(/<(script|style|template)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'"),
  );
}

/** Escape a string for literal use inside a RegExp. */
export function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Count occurrences of a plain substring. */
export function countOccurrences(text, needle) {
  if (!needle) return 0;
  let count = 0;
  let index = 0;
  while ((index = text.indexOf(needle, index)) !== -1) {
    count += 1;
    index += needle.length;
  }
  return count;
}

/** Stable 32-bit FNV-1a hash, used for deterministic "random" picks. */
export function stableHash(value) {
  let hash = 0x811c9dc5;
  const input = String(value);
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

/** Kebab-case a display name. */
export function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Truncate a string on a word boundary. */
export function truncate(value, max = 120) {
  const text = squish(value);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.-]+$/, '')}…`;
}

/** Title-case-ish label for rule ids. */
export function humanizeId(id) {
  return String(id)
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

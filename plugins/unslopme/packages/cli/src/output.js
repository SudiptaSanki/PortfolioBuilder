/**
 * Output helpers: colour, JSON, and consistent exit codes.
 */

export const EXIT = {
  ok: 0,
  failed: 1,
  usage: 2,
  error: 3,
};

const CODES = {
  reset: '\u001b[0m',
  bold: '\u001b[1m',
  dim: '\u001b[2m',
  red: '\u001b[31m',
  green: '\u001b[32m',
  yellow: '\u001b[33m',
  cyan: '\u001b[36m',
  gray: '\u001b[90m',
};

/** Decide whether ANSI colour should be used. */
export function useColor(flags = {}, stream = process.stdout) {
  if (flags.color === true) return true;
  if (flags.color === false || flags.json) return false;
  if (process.env.NO_COLOR) return false;
  if (process.env.FORCE_COLOR) return true;
  return Boolean(stream?.isTTY);
}

export function makePainter(enabled) {
  return (code, text) => (enabled ? `${code}${text}${CODES.reset}` : String(text));
}

/** Write a line to stdout. */
export function out(text = '') {
  process.stdout.write(`${text}\n`);
}

/** Write a line to stderr. */
export function err(text = '') {
  process.stderr.write(`${text}\n`);
}

/** Pretty JSON on stdout. */
export function printJson(value) {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

/** A two-column aligned table. */
export function table(rows, options = {}) {
  const gap = options.gap ?? 2;
  const widths = [];
  for (const row of rows) {
    row.forEach((cell, index) => {
      const length = String(cell ?? '').length;
      widths[index] = Math.max(widths[index] || 0, length);
    });
  }
  return rows
    .map((row) =>
      row
        .map((cell, index) => {
          const value = String(cell ?? '');
          return index === row.length - 1 ? value : value.padEnd(widths[index] + gap);
        })
        .join('')
        .trimEnd(),
    )
    .join('\n');
}

/** Format bytes for humans. */
export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export { CODES };

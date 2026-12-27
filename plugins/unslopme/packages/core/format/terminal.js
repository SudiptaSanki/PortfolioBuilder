/**
 * Terminal rendering for audit reports.
 *
 * Colour is opt-in through the `color` option and off automatically when
 * `NO_COLOR` is set or stdout is not a TTY.
 */

const CODES = {
  reset: '\u001b[0m',
  bold: '\u001b[1m',
  dim: '\u001b[2m',
  red: '\u001b[31m',
  green: '\u001b[32m',
  yellow: '\u001b[33m',
  blue: '\u001b[34m',
  magenta: '\u001b[35m',
  cyan: '\u001b[36m',
  white: '\u001b[37m',
  gray: '\u001b[90m',
};

const SEVERITY_COLOR = {
  critical: CODES.magenta,
  high: CODES.red,
  medium: CODES.yellow,
  low: CODES.cyan,
  info: CODES.gray,
};

export function supportsColor() {
  if (process.env.NO_COLOR) return false;
  if (process.env.FORCE_COLOR) return true;
  return Boolean(process.stdout?.isTTY);
}

function paint(enabled, code, text) {
  return enabled ? `${code}${text}${CODES.reset}` : text;
}

/** A 20-cell score bar, e.g. `████████▌░░░░░░░░░░░`. */
export function formatScoreBar(score, width = 20) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const filled = (clamped / 100) * width;
  const full = Math.floor(filled);
  const half = filled - full >= 0.5;
  const empty = width - full - (half ? 1 : 0);
  return `${'█'.repeat(full)}${half ? '▌' : ''}${'░'.repeat(Math.max(0, empty))}`;
}

function scoreColor(score) {
  if (score >= 85) return CODES.green;
  if (score >= 70) return CODES.yellow;
  return CODES.red;
}

/**
 * @param {object} report
 * @param {{color?: boolean, maxFindings?: number, verbose?: boolean}} [options]
 */
export function formatTerminal(report, options = {}) {
  const color = options.color ?? supportsColor();
  const maxFindings = options.maxFindings ?? 12;
  const lines = [];
  const bold = (text) => paint(color, CODES.bold, text);
  const dim = (text) => paint(color, CODES.dim, text);

  lines.push('');
  lines.push(`${bold('UnslopMe')} ${dim(report.version)}  ${dim(report.target)}`);
  const verdict = report.passed ? paint(color, CODES.green, 'PASS') : paint(color, CODES.red, 'FAIL');
  const scoreText = paint(color, `${CODES.bold}${scoreColor(report.score)}`, `${report.score}/100`);
  const bar = paint(color, scoreColor(report.score), formatScoreBar(report.score));
  lines.push(`${scoreText}  ${bar}  ${paint(color, CODES.bold, report.grade)}  ${verdict}  ${dim(`threshold ${report.threshold}`)}`);
  lines.push(
    dim(
      `${report.summary.analysedFiles} files · ${report.summary.findings} findings · ` +
        `${report.summary.bySeverity.critical} critical · ${report.summary.bySeverity.high} high · ` +
        `${report.summary.bySeverity.medium} medium · ${report.summary.bySeverity.low} low`,
    ),
  );
  lines.push('');

  if (!report.findings.length) {
    lines.push(paint(color, CODES.green, 'No slop indicators found.'));
    lines.push('');
  } else {
    const shown = report.findings.slice(0, maxFindings);
    shown.forEach((finding, index) => {
      const severity = paint(color, SEVERITY_COLOR[finding.severity] || CODES.white, finding.severity.toUpperCase().padEnd(6));
      const hits = finding.count > 1 ? dim(` x${finding.count}`) : '';
      lines.push(`${dim(String(index + 1).padStart(2, ' '))}. ${severity} ${bold(finding.title)}${hits}`);
      const first = finding.evidence[0];
      if (first) {
        const location = first.file ? `${first.file}${first.line ? `:${first.line}` : ''}` : '';
        lines.push(`    ${dim(location)} ${dim(first.snippet || '')}`.trimEnd());
      }
      if (options.verbose && finding.fix) {
        lines.push(`    ${paint(color, CODES.green, 'fix')} ${finding.fix}`);
      }
      for (const entry of finding.evidence.slice(1, options.verbose ? 4 : 2)) {
        const location = entry.file ? `${entry.file}${entry.line ? `:${entry.line}` : ''}` : '';
        lines.push(`    ${dim(location)} ${dim(entry.snippet || '')}`.trimEnd());
      }
    });
    if (report.findings.length > shown.length) {
      lines.push(dim(`  ... ${report.findings.length - shown.length} more findings in --json`));
    }
    lines.push('');
    if (!options.verbose) {
      const top = report.findings[0];
      if (top?.fix) lines.push(`${paint(color, CODES.green, 'Top fix')}: ${top.fix}`);
      lines.push(dim('Run with --verbose for every fix, or --json for machine output.'));
      lines.push('');
    }
  }

  const palette = report.paletteSuggestion;
  if (palette && options.palette !== false) {
    lines.push(bold('Palette'));
    lines.push(dim(palette.reason));
    const { roles, split } = palette.palette;
    for (const [role, hex] of Object.entries(roles)) {
      const swatch = paint(color, `\u001b[48;2;${hexToRgbCode(hex)}m`, '   ');
      const share = split[role] ? `${split[role]}%` : '   ';
      lines.push(`  ${swatch} ${role.padEnd(10)} ${share.padStart(3)}  ${hex}  ${dim(palette.palette.usage[role] || '')}`);
    }
    lines.push(`  ${dim(palette.palette.summary)}`);
    lines.push('');
  }

  const hero = report.heroSuggestion;
  if (hero && options.hero !== false) {
    lines.push(bold('Hero'));
    lines.push(`  ${hero.reason}`);
    lines.push(`  Try ${paint(color, CODES.cyan, hero.recommended.name)} (${hero.recommended.id})`);
    lines.push(`  ${dim(`unslopme hero --pick ${hero.recommended.id}`)}`);
    lines.push('');
  }

  return lines.join('\n');
}

function hexToRgbCode(hex) {
  const value = String(hex).replace('#', '');
  const r = Number.parseInt(value.slice(0, 2), 16) || 0;
  const g = Number.parseInt(value.slice(2, 4), 16) || 0;
  const b = Number.parseInt(value.slice(4, 6), 16) || 0;
  return `${r};${g};${b}`;
}

/** Plain-text report without colours, for logs and files. */
export function formatPlain(report, options = {}) {
  return formatTerminal(report, { ...options, color: false });
}

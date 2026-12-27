/**
 * Rendering for the 10-point security and privacy report.
 *
 * The terminal version is a fixed-width table plus a fix list; the Markdown
 * version is the same data in a table a pull request can read.
 */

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

const paint = (enabled, code, text) => (enabled ? `${code}${text}${CODES.reset}` : String(text));

const STATUS_LABEL = { fail: 'FAIL', pass: 'PASS', 'n/a': ' -- ' };

function statusColor(status) {
  if (status === 'fail') return CODES.red;
  if (status === 'pass') return CODES.green;
  return CODES.gray;
}

function severityColor(severity) {
  if (severity === 'critical') return CODES.yellow;
  if (severity === 'high') return CODES.red;
  if (severity === 'medium') return CODES.yellow;
  return CODES.gray;
}

function firstEvidence(point) {
  const evidence = point.evidence && point.evidence[0];
  if (!evidence) return '';
  const file = evidence.file || '';
  return file ? `${file}${evidence.line ? `:${evidence.line}` : ''}` : '';
}

function pad(value, width) {
  return String(value).padEnd(width);
}

function headline(report) {
  const failed = report.summary.failed;
  const total = report.summary.points;
  return `${report.score}/100 · grade ${report.grade} · ${failed === 0 ? 'PASS' : 'FAIL'} · ${failed} of ${total} checks failed · ${report.summary.notApplicable} not applicable`;
}

/**
 * @param {object} report from `auditSecurityContext`
 * @param {{color?: boolean, verbose?: boolean}} [options]
 */
export function formatSecurityTerminal(report, options = {}) {
  const color = Boolean(options.color);
  const lines = [];
  lines.push(paint(color, CODES.bold, 'UNSLOPME SECURITY & PRIVACY AUDIT'));
  lines.push(paint(color, CODES.dim, `target  ${report.target}`));
  lines.push(headline(report));
  lines.push('');

  const widths = {
    index: 3,
    status: 5,
    severity: 8,
  };
  const titleWidth = Math.min(54, Math.max(...report.points.map((point) => point.title.length), 20));
  const titleCell = (title) => (title.length > titleWidth ? `${title.slice(0, titleWidth - 1)}…` : pad(title, titleWidth));
  for (const point of report.points) {
    const status = STATUS_LABEL[point.status] || ' -- ';
    const row = [
      pad(String(point.index).padStart(2, '0'), widths.index),
      paint(color, statusColor(point.status), pad(status, widths.status)),
      paint(color, severityColor(point.severity), pad(point.severity, widths.severity)),
      titleCell(point.title),
      point.status === 'fail' ? firstEvidence(point) : '',
    ].join(' ');
    lines.push(row.trimEnd());
  }

  const fixes = report.points.filter((point) => point.status === 'fail');
  if (fixes.length) {
    lines.push('', paint(color, CODES.bold, 'FIX'));
    for (const point of fixes) {
      lines.push(`${String(point.index).padStart(2, '0')}. ${point.title}`);
      lines.push(`    ${point.fix}`);
      const evidence = options.verbose ? point.evidence : point.evidence.slice(0, 2);
      for (const entry of evidence) {
        lines.push(paint(color, CODES.dim, `    ${entry.file || ''}${entry.line ? `:${entry.line}` : ''}  ${entry.snippet || ''}`));
      }
    }
  }

  const skipped = report.points.filter((point) => point.status === 'n/a');
  if (options.verbose && skipped.length) {
    lines.push('', paint(color, CODES.bold, 'NOT APPLICABLE'));
    for (const point of skipped) lines.push(`${String(point.index).padStart(2, '0')}. ${point.title} — ${point.reason}`);
  }

  return lines.join('\n');
}

/** Markdown version, for a pull request comment or a report file. */
export function formatSecurityMarkdown(report) {
  const lines = [];
  lines.push(`# UnslopMe security audit: ${report.target}`);
  lines.push('');
  lines.push(
    `**${headline(report)}** · ${report.summary.points} checks · ${report.summary.failed} failed · ${report.summary.passed} passed · ${report.summary.notApplicable} not applicable.`,
  );
  lines.push('');
  lines.push('| # | Check | Status | Severity | Area | Evidence |');
  lines.push('| - | - | - | - | - | - |');
  for (const point of report.points) {
    const evidence = point.status === 'fail' && point.evidence[0] ? `${point.evidence[0].file || ''}${point.evidence[0].line ? `:${point.evidence[0].line}` : ''}` : '';
    lines.push(
      `| ${point.index} | ${point.title} | ${point.status === 'fail' ? '**FAIL**' : point.status === 'pass' ? 'pass' : 'n/a'} | ${point.severity} | ${point.area} | ${evidence} |`,
    );
  }
  const fixes = report.points.filter((point) => point.status === 'fail');
  if (fixes.length) {
    lines.push('', '## Findings');
    for (const point of fixes) {
      lines.push('', `### ${point.index}. ${point.title}`, '');
      lines.push(`**Why it matters:** ${point.description}`, '');
      lines.push(`**Exposure:** ${point.exposure}`, '');
      lines.push(`**Fix:** ${point.fix}`, '');
      if (point.evidence.length) {
        lines.push('**Evidence**', '');
        for (const entry of point.evidence) {
          lines.push(`- \`${entry.file || ''}${entry.line ? `:${entry.line}` : ''}\` — ${entry.value || ''}: ${entry.snippet || ''}`);
        }
      }
    }
  }
  const skipped = report.points.filter((point) => point.status === 'n/a');
  if (skipped.length) {
    lines.push('', '## Not applicable');
    for (const point of skipped) lines.push(`- **${point.title}** — ${point.reason}`);
  }
  return lines.join('\n');
}

/** One-line summary for `unslopme check` and bot replies. */
export function formatSecuritySummary(report) {
  const failed = report.points.filter((point) => point.status === 'fail');
  if (!failed.length) return `security ${report.score}/100 · all ${report.summary.points - report.summary.notApplicable} applicable checks pass`;
  return `security ${report.score}/100 · ${failed.length} failing (${failed.map((point) => point.id).join(', ')})`;
}

export default { formatSecurityTerminal, formatSecurityMarkdown, formatSecuritySummary };

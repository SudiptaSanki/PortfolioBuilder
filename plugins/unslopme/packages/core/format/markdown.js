/**
 * Markdown rendering for audit reports. Suitable for pull request comments,
 * CI summaries, and pasting into a chat.
 */

import { formatScoreBar } from './terminal.js';

const SEVERITY_BADGE = {
  critical: 'CRITICAL',
  high: 'HIGH',
  medium: 'MEDIUM',
  low: 'LOW',
  info: 'INFO',
};

function evidenceLines(finding, limit = 4) {
  return finding.evidence.slice(0, limit).map((entry) => {
    const location = entry.file ? `\`${entry.file}${entry.line ? `:${entry.line}` : ''}\`` : 'source';
    const note = entry.value ? ` ${entry.value}` : '';
    const snippet = entry.snippet ? `: ${entry.snippet}` : '';
    return `- ${location}${note}${snippet}`;
  });
}

/**
 * @param {object} report from auditProject
 * @param {{maxFindings?: number, palette?: boolean, hero?: boolean, bar?: boolean}} [options]
 */
export function formatMarkdown(report, options = {}) {
  const maxFindings = options.maxFindings ?? 25;
  const lines = [];
  const verdict = report.passed ? 'PASS' : 'FAIL';

  lines.push(`# UnslopMe audit: ${report.target}`, '');
  if (options.bar !== false) lines.push('```', formatScoreBar(report.score), '```', '');
  lines.push(`**${report.score}/100 · Grade ${report.grade} · ${verdict}** (threshold ${report.threshold})`, '');
  lines.push(
    `${report.summary.analysedFiles} files analysed · ${report.summary.findings} findings · ` +
      `${report.summary.bySeverity.critical} critical, ${report.summary.bySeverity.high} high, ` +
      `${report.summary.bySeverity.medium} medium, ${report.summary.bySeverity.low} low`,
    '',
  );

  if (!report.findings.length) {
    lines.push('No slop indicators were found. Two clean follow-ups: re-run after the next content pass, and check the page with reduced motion enabled.', '');
  } else {
    lines.push('## Findings', '');
    lines.push('| # | Indicator | Severity | Hits | Weight |', '| - | - | - | - | - |');
    report.findings.slice(0, maxFindings).forEach((finding, index) => {
      lines.push(`| ${index + 1} | ${finding.title} | ${SEVERITY_BADGE[finding.severity] || finding.severity} | ${finding.count} | ${finding.weight} |`);
    });
    lines.push('');

    report.findings.slice(0, maxFindings).forEach((finding, index) => {
      lines.push(`### ${index + 1}. ${finding.title}`, '');
      lines.push(`\`${finding.id}\` · ${finding.category} · ${finding.severity} · ${finding.count} hit${finding.count === 1 ? '' : 's'}`, '');
      lines.push(`${finding.message}`, '');
      if (finding.evidence.length) {
        lines.push(...evidenceLines(finding));
        lines.push('');
      }
      lines.push(`**Fix:** ${finding.fix}`, '');
    });
    if (report.findings.length > maxFindings) {
      lines.push(`_${report.findings.length - maxFindings} more findings are in the JSON report._`, '');
    }
  }

  const palette = report.paletteSuggestion;
  if (palette && options.palette !== false) {
    lines.push('## Palette suggestion', '');
    lines.push(palette.reason, '');
    if (palette.detected.length) {
      lines.push('| Detected | Uses | Roles |', '| - | - | - |');
      for (const entry of palette.detected.slice(0, 8)) {
        lines.push(`| \`${entry.hex}\` | ${entry.count} | ${entry.roles.join(', ')} |`);
      }
      lines.push('');
    }
    lines.push(`**${palette.palette.name}** · ${palette.palette.harmonyName} · ${palette.palette.mode} · seed \`${palette.palette.seed}\``, '');
    lines.push('| Role | Share | Hex | Usage |', '| - | - | - | - |');
    for (const [role, hex] of Object.entries(palette.palette.roles)) {
      const share = palette.palette.split[role];
      lines.push(`| ${role} | ${share ? `${share}%` : '-'} | \`${hex}\` | ${palette.palette.usage[role] || ''} |`);
    }
    lines.push('');
    const failed = (palette.palette.contrast || []).filter((entry) => !entry.aa);
    if (failed.length) {
      lines.push(`Contrast below AA: ${failed.map((entry) => `${entry.pair} (${entry.ratio}:1)`).join(', ')}`, '');
    } else {
      lines.push('All suggested text and action pairs clear WCAG AA.', '');
    }
    lines.push('```css', palette.palette.css, '```', '');
  }

  const hero = report.heroSuggestion;
  if (hero && options.hero !== false) {
    lines.push('## Hero suggestion', '');
    const detected = hero.detected ? `Detected: **${hero.detected.name}** (${Math.round(hero.detected.confidence * 100)}% match). ` : 'Detected: none. ';
    lines.push(`${detected}${hero.reason}`, '');
    lines.push(`**Recommended: ${hero.recommended.name}**`, '');
    lines.push(`${hero.recommended.tagline}`, '');
    lines.push(`${hero.recommended.description}`, '');
    if (hero.recommended.blueprint?.notes?.length) {
      lines.push('Blueprint notes:');
      for (const note of hero.recommended.blueprint.notes) lines.push(`- ${note}`);
      lines.push('');
    }
    lines.push(`Starter code: \`unslopme hero --pick ${hero.recommended.id}\``, '');
  }

  lines.push('## Next steps', '');
  const steps = [];
  if (!report.passed) steps.push(`Reach a score of ${report.threshold} or higher before shipping.`);
  if (report.findings.some((finding) => finding.severity === 'critical' || finding.severity === 'high')) {
    steps.push('Fix every high and critical finding first; they carry the most visual weight.');
  }
  if (report.findings.some((finding) => finding.id === 'split-hero')) {
    steps.push('Replace the split hero with one of the eight non-split architectures.');
  }
  if (report.findings.some((finding) => finding.category === 'type')) {
    steps.push('Set one deliberate type pairing and remove the default families.');
  }
  steps.push('Run `unslopme init --target all` so the rules reach the editor as well as CI.');
  for (const step of steps) lines.push(`1. ${step}`);
  lines.push('');
  lines.push(`_UnslopMe ${report.version} · ${report.generatedAt}_`);
  return lines.join('\n');
}

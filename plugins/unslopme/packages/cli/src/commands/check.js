/**
 * `unslopme check [path]` — one command, one screen: a score per pass plus the
 * 10-point security summary, for the moment before a commit.
 */

import path from 'node:path';
import { loadCore } from '../core.js';
import { loadConfig } from '../config.js';
import { UsageError } from '../args.js';
import { out, err, useColor, printJson, EXIT } from '../output.js';

const COLOR = { reset: '\u001b[0m', bold: '\u001b[1m', dim: '\u001b[2m', red: '\u001b[31m', green: '\u001b[32m', yellow: '\u001b[33m' };

const paint = (on, code, text) => (on ? `${code}${text}${COLOR.reset}` : String(text));

function scoreTone(score) {
  if (score >= 93) return COLOR.green;
  if (score >= 85) return COLOR.yellow;
  return COLOR.red;
}

function findingsNote(report) {
  if (!report.findings.length) return 'clean';
  const high = report.findings.filter((finding) => finding.severity === 'critical' || finding.severity === 'high').length;
  const total = report.findings.length;
  return `${total} finding${total === 1 ? '' : 's'}${high ? ` (${high} high)` : ''}`;
}

/**
 * `unslopme check [path] [--threshold 85] [--json]`
 *
 * Runs the design, copy and craft passes plus the 10-point security and
 * privacy audit, and prints one line per pass with an overall verdict.
 */
export async function runCheck(args, ctx) {
  const targetArg = args[0] || '.';
  const target = path.resolve(ctx.cwd, targetArg);
  const { config, warnings } = await loadConfig(ctx.cwd);
  for (const warning of warnings) err(`warning: ${warning}`);

  const threshold = ctx.flags.threshold ?? config.threshold ?? 85;
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100) {
    throw new UsageError(`Threshold must be between 0 and 100, got ${threshold}.`);
  }

  const core = await loadCore();
  let project;
  try {
    project = await core.loadProject(target, {
      maxFiles: ctx.flags['max-files'] ?? config.maxFiles,
      maxFileSize: config.maxFileSize,
      ignore: config.ignore || [],
      ignoreDirs: new Set(config.ignoreDirs || []),
    });
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new UsageError(`No such file or directory: ${targetArg}`, 'Pass a directory, a file, or a path to an HTML document.');
    }
    throw error;
  }

  const base = { palette: false, hero: false, threshold };
  const design = core.auditContext(project, { ...base, copy: false, craft: false, security: false });
  const copy = core.auditContext(project, { ...base, design: false, craft: false, security: false, threshold: 80 });
  const craft = core.auditContext(project, { ...base, design: false, copy: false, security: false });
  const security = core.auditSecurityContext(project, { threshold: 80 });
  const overall = core.auditContext(project, { ...base, threshold });
  const stackHints = core.stackHintsFor(overall.findings);

  const securityNote = security.summary.failed
    ? `${security.summary.failed} of ${security.summary.points} checks failed${security.summary.critical ? ` (${security.summary.critical} critical)` : ''}`
    : `all ${security.summary.points - security.summary.notApplicable} applicable checks pass`;

  const payload = {
    tool: 'unslopme',
    command: 'check',
    target: project.target,
    threshold,
    files: project.stats.files,
    passes: {
      design: { score: design.score, grade: design.grade, passed: design.passed, findings: design.findings.length },
      copy: { score: copy.score, grade: copy.grade, passed: copy.passed, findings: copy.findings.length },
      craft: { score: craft.score, grade: craft.grade, passed: craft.passed, findings: craft.findings.length },
      security: { score: security.score, grade: security.grade, passed: security.passed, ...security.summary }
    },
    overall: { score: overall.score, grade: overall.grade, passed: overall.passed && security.passed, penalty: overall.penalty },
    stack: { hints: stackHints },
    findings: overall.findings.map(({ id, title, severity }) => ({ id, title, severity }))
  };

  if (ctx.flags.json) {
    printJson(payload);
    return payload.overall.passed ? EXIT.ok : EXIT.failed;
  }

  const color = useColor(ctx.flags);
  const rows = [
    ['design', design.score, design.grade, findingsNote(design)],
    ['copy', copy.score, copy.grade, findingsNote(copy)],
    ['craft', craft.score, craft.grade, findingsNote(craft)],
    ['security', security.score, security.grade, securityNote]
  ];

  out(paint(color, COLOR.bold, 'UNSLOPME CHECK'));
  out(paint(color, COLOR.dim, `${project.target} · ${project.stats.files} files read · ${project.stats.analysedFiles} analysed`));
  out('');
  out(paint(color, COLOR.dim, `${'pass'.padEnd(10)}${'score'.padStart(5)}   grade  state`));
  for (const [name, score, grade, note] of rows) {
    const paddedScore = String(score).padStart(5);
    out(`${name.padEnd(10)}${paint(color, scoreTone(Number(score)), paddedScore)}   ${grade.padEnd(6)} ${note}`);
  }
  out('');
  const verdict = payload.overall.passed ? 'PASS' : 'FAIL';
  out(
    `${paint(color, payload.overall.passed ? COLOR.green : COLOR.red, verdict)}  overall ${payload.overall.score}/100 (grade ${payload.overall.grade}) · threshold ${threshold}`,
  );
  if (security.summary.failed) {
    out(paint(color, COLOR.dim, `security: ${security.summary.failedIds.join(', ')} — run \`unslopme audit --security ${targetArg}\` for the fixes`));
  }
  if (stackHints.length) {
    out('');
    out(paint(color, COLOR.bold, 'STACK'));
    for (const hint of stackHints) {
      out(`${hint.title}${hint.install ? `  ${paint(color, COLOR.dim, hint.install)}` : ''}`);
      out(paint(color, COLOR.dim, `  ${hint.why}`));
      out(paint(color, COLOR.dim, `  ${hint.url}`));
    }
    out(paint(color, COLOR.dim, 'Full shelves: `unslopme stack`'));
  }
  return payload.overall.passed ? EXIT.ok : EXIT.failed;
}

export default runCheck;

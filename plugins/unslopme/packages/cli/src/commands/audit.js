import { promises as fs } from 'node:fs';
import path from 'node:path';
import { loadCore } from '../core.js';
import { loadConfig } from '../config.js';
import { UsageError } from '../args.js';
import { out, err, useColor, EXIT } from '../output.js';

const FORMATS = new Set(['terminal', 'markdown', 'json']);

function parseList(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : String(value).split(',').map((entry) => entry.trim()).filter(Boolean);
}

/**
 * `unslopme audit [path] [--json] [--format terminal|markdown|json]
 *  [--threshold 85] [--only ids] [--ignore ids] [--no-copy] [--no-craft]
 *  [--security] [--no-security] [--verbose] [--output file]`
 *
 * With `--security` the command runs only the 10-point security and privacy
 * audit and prints that report instead of the design score.
 */
export async function runAudit(args, ctx) {
  const targetArg = args[0] || '.';
  const target = path.resolve(ctx.cwd, targetArg);
  const { config, warnings } = await loadConfig(ctx.cwd);
  for (const warning of warnings) err(`warning: ${warning}`);

  const format = String(ctx.flags.format || (ctx.flags.json ? 'json' : config.format) || 'terminal').toLowerCase();
  if (!FORMATS.has(format)) {
    throw new UsageError(`Unknown format "${format}".`, 'Use terminal, markdown, or json.');
  }
  const threshold = ctx.flags.threshold ?? config.threshold ?? 85;
  if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100) {
    throw new UsageError(`Threshold must be between 0 and 100, got ${threshold}.`);
  }

  const core = await loadCore();
  const only = parseList(ctx.flags.only);
  const ignore = parseList(ctx.flags.ignore);
  const known = new Set([...core.indicatorIds(), ...core.securityRuleIds()]);
  for (const id of [...only, ...ignore]) {
    if (!known.has(id)) {
      throw new UsageError(`Unknown indicator "${id}".`, `Valid ids: ${[...known].join(', ')}.`);
    }
  }

  const projectOptions = {
    ignoreFiles: config.ignore || [],
    ignoreDirs: new Set(config.ignoreDirs || []),
    maxFiles: ctx.flags['max-files'] ?? config.maxFiles,
    maxFileSize: config.maxFileSize,
  };

  /* --------------------------------------------------- security-only report */

  if (ctx.flags.security) {
    let securityReport;
    try {
      securityReport = await core.auditSecurity(target, { ...projectOptions, only, ignore, threshold });
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new UsageError(`No such file or directory: ${targetArg}`, 'Pass a directory, a file, or a path to an HTML document.');
      }
      throw error;
    }
    let text;
    if (format === 'json') text = JSON.stringify(securityReport, null, 2);
    else if (format === 'markdown') text = core.formatSecurityMarkdown(securityReport);
    else text = core.formatSecurityTerminal(securityReport, { color: useColor(ctx.flags), verbose: Boolean(ctx.flags.verbose) });

    if (ctx.flags.output) {
      const outputPath = path.resolve(ctx.cwd, ctx.flags.output);
      await fs.mkdir(path.dirname(outputPath), { recursive: true });
      await fs.writeFile(outputPath, `${text.trimEnd()}\n`, 'utf8');
      if (!ctx.flags.quiet && format !== 'json') out(`Report written to ${path.relative(ctx.cwd, outputPath) || outputPath}`);
    } else if (!ctx.flags.quiet) {
      out(text.replace(/\n+$/, ''));
    } else if (format === 'json') {
      out(text);
    }
    return securityReport.passed ? EXIT.ok : EXIT.failed;
  }

  /* ------------------------------------------------------------ full audit */

  let report;
  try {
    report = await core.auditProject(target, {
      ...projectOptions,
      threshold,
      design: ctx.flags.design !== false && config.design !== false,
      copy: ctx.flags.copy !== false && config.copy !== false,
      craft: ctx.flags.craft !== false && config.craft !== false,
      security: ctx.flags.security !== false && config.security !== false,
      palette: ctx.flags.palette !== false && config.palette !== false,
      hero: ctx.flags.hero !== false && config.hero !== false,
      only,
      ignore,
    });
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new UsageError(`No such file or directory: ${targetArg}`, 'Pass a directory, a file, or a path to an HTML document.');
    }
    throw error;
  }

  let text;
  if (format === 'json') {
    text = JSON.stringify(report, null, 2);
  } else if (format === 'markdown') {
    text = core.formatMarkdown(report, { maxFindings: ctx.flags['max-findings'] });
  } else {
    text = core.formatTerminal(report, {
      color: useColor(ctx.flags),
      verbose: Boolean(ctx.flags.verbose),
      maxFindings: ctx.flags['max-findings'],
    });
  }

  const securityLine =
    report.security && (report.security.failed > 0 || Boolean(ctx.flags.verbose))
      ? report.security.failed > 0
        ? `security ${report.security.failed} of ${report.security.points} checks failed (${report.security.failedIds.join(', ')}) — run \`unslopme audit --security ${targetArg}\``
        : `security all ${report.security.passed} applicable checks pass`
      : null;
  if (securityLine && format === 'terminal' && !ctx.flags.quiet) text = `${text.replace(/\n+$/, '')}\n\n${securityLine}`;

  if (ctx.flags.output) {
    const outputPath = path.resolve(ctx.cwd, ctx.flags.output);
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, `${text.trimEnd()}\n`, 'utf8');
    if (!ctx.flags.quiet && format !== 'json') out(`Report written to ${path.relative(ctx.cwd, outputPath) || outputPath}`);
  } else if (!ctx.flags.quiet) {
    out(text.replace(/\n+$/, ''));
  } else if (format === 'json') {
    out(text);
  }

  return report.passed ? EXIT.ok : EXIT.failed;
}

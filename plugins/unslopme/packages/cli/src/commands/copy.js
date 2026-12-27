import { promises as fs } from 'node:fs';
import path from 'node:path';
import { loadCore } from '../core.js';
import { UsageError } from '../args.js';
import { out, printJson, useColor, makePainter, CODES, EXIT } from '../output.js';

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

/**
 * `unslopme copy <file|-> [--fix] [--write] [--json] [--threshold 80]`
 */
export async function runCopy(args, ctx) {
  const source = args[0];
  if (!source) {
    throw new UsageError('copy needs a file path.', 'Usage: unslopme copy <file|-> [--fix] [--write] [--json]');
  }

  let text;
  let filePath = null;
  let label;
  if (source === '-') {
    label = 'stdin';
    text = await readStdin();
  } else {
    filePath = path.resolve(ctx.cwd, source);
    label = path.relative(ctx.cwd, filePath) || source;
    try {
      text = await fs.readFile(filePath, 'utf8');
    } catch (error) {
      if (error.code === 'ENOENT') throw new UsageError(`No such file: ${source}`);
      throw error;
    }
  }

  if (!text.trim()) {
    if (ctx.flags.json) printJson({ target: label, score: 100, grade: 'A+', passed: true, findings: [], stats: { words: 0 } });
    else out(`No prose found in ${label}.`);
    return EXIT.ok;
  }

  const core = await loadCore();
  const threshold = ctx.flags.threshold ?? 80;
  const wantRewrite = Boolean(ctx.flags.fix || ctx.flags.write);
  const audit = core.auditCopy(text, { threshold, rewrite: wantRewrite, label });
  const exitScore = wantRewrite && Number.isFinite(audit.rewriteScore) ? audit.rewriteScore : audit.score;
  const scoreNote = wantRewrite && Number.isFinite(audit.rewriteScore) && audit.rewriteScore !== audit.score ? ` (rewritten from ${audit.score})` : '';

  if (ctx.flags.write) {
    if (!filePath) throw new UsageError('--write needs a real file, not stdin.');
    await fs.writeFile(filePath, audit.rewritten, 'utf8');
  }

  if (ctx.flags.json) {
    printJson({ ...audit, file: label, written: Boolean(ctx.flags.write) });
    return exitScore >= threshold ? EXIT.ok : EXIT.failed;
  }

  const color = useColor(ctx.flags);
  const paint = makePainter(color);
  out('');
  out(`${paint(CODES.bold, 'UnslopMe copy')}  ${label}`);
  const scoreColor = exitScore >= threshold ? CODES.green : CODES.red;
  out(`${paint(CODES.bold, paint(scoreColor, `${exitScore}/100`))}${paint(CODES.dim, scoreNote)}  ${exitScore >= threshold ? paint(CODES.green, 'PASS') : paint(CODES.red, 'FAIL')}  ${paint(CODES.dim, `threshold ${threshold}`)}`);
  out(
    paint(
      CODES.dim,
      `${audit.stats.words} words · ${audit.stats.sentences} sentences · ${audit.stats.emDashes} em dashes · ${audit.findings.length} findings`,
    ),
  );

  if (audit.findings.length) {
    out('');
    for (const finding of audit.findings) {
      out(`${paint(CODES.yellow, finding.severity.toUpperCase().padEnd(6))} ${finding.title} ${paint(CODES.dim, `x${finding.count}`)}`);
      for (const item of finding.evidence.slice(0, 4)) {
        const where = item.line ? `line ${item.line}${item.column ? `:${item.column}` : ''}` : 'text';
        out(`  ${paint(CODES.dim, where)}  ${item.snippet}${item.value ? paint(CODES.cyan, `  [${item.value}]`) : ''}`);
      }
      out(`  ${paint(CODES.green, 'fix')} ${finding.fix}`);
    }
  } else {
    out('');
    out(paint(CODES.green, 'No AI-prose tells found.'));
  }

  if (wantRewrite && audit.rewritten) {
    out('');
    out(`${paint(CODES.bold, 'Rewrite')} ${paint(CODES.dim, `${audit.score} -> ${audit.rewriteScore}`)}${ctx.flags.write ? paint(CODES.green, ` (written to ${label})`) : ''}`);
    out('');
    out(audit.rewritten);
  } else if (!ctx.flags.fix && audit.findings.length) {
    out('');
    out(paint(CODES.dim, 'Add --fix to print a clean rewrite, or --write to apply it.'));
  }
  out('');

  return exitScore >= threshold ? EXIT.ok : EXIT.failed;
}

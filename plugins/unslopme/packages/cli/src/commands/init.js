import { promises as fs } from 'node:fs';
import path from 'node:path';
import { loadCore } from '../core.js';
import { filesForTarget, isValidTarget, INIT_TARGETS } from '../init-templates.js';
import { UsageError } from '../args.js';
import { out, printJson, EXIT, formatBytes } from '../output.js';

/**
 * `unslopme init [--target cursor|claude|windsurf|vscode|all] [--dir .] [--force] [--dry-run] [--json]`
 */
export async function runInit(args, ctx) {
  const target = String(ctx.flags.target || 'cursor').toLowerCase();
  if (!isValidTarget(target)) {
    throw new UsageError(`Unknown target "${target}".`, `Choose one of: ${INIT_TARGETS.join(', ')}, all.`);
  }
  const dir = path.resolve(ctx.cwd, ctx.flags.dir || '.');
  const core = await loadCore();
  const files = filesForTarget(target, core);
  const dryRun = Boolean(ctx.flags['dry-run']);
  const results = [];

  for (const file of files) {
    const absolute = path.join(dir, file.path);
    let exists = false;
    try {
      await fs.access(absolute);
      exists = true;
    } catch {
      exists = false;
    }

    let status;
    if (dryRun) {
      status = exists ? 'would-overwrite' : 'would-create';
    } else if (exists && !ctx.flags.force) {
      status = 'skipped';
    } else {
      await fs.mkdir(path.dirname(absolute), { recursive: true });
      await fs.writeFile(absolute, file.content, 'utf8');
      status = exists ? 'overwritten' : 'created';
    }
    results.push({
      path: file.path,
      label: file.label,
      status,
      exists,
      bytes: Buffer.byteLength(file.content, 'utf8'),
    });
  }

  if (ctx.flags.json) {
    printJson({ ok: true, target, dir, dryRun, files: results });
    return EXIT.ok;
  }

  if (!ctx.flags.quiet) {
    out('');
    out(`UnslopMe init  ${target}  ${dir}`);
    out('');
    for (const result of results) {
      const marker =
        result.status === 'created'
          ? '+'
          : result.status === 'overwritten'
            ? '~'
            : result.status === 'skipped'
              ? '='
              : '?';
      out(`  ${marker} ${result.status.padEnd(14)} ${result.path}  ${formatBytes(result.bytes)}`);
    }
    out('');
    if (results.every((result) => result.status === 'skipped')) {
      out('Everything was already present. Use --force to overwrite, or --dry-run to preview.');
    } else if (dryRun) {
      out('Dry run only. Run without --dry-run to write these files.');
    } else {
      out('Next: run `unslopme audit .` and fix the high findings first.');
    }
    out('');
  }
  return EXIT.ok;
}

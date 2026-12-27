/**
 * CLI entry point used by `bin/unslopme.js` and by tests.
 */

import { parseArgs, UsageError } from './args.js';
import { helpText } from './commands/help.js';
import { out, err, printJson, EXIT } from './output.js';
import { loadCore } from './core.js';
import { runInit } from './commands/init.js';
import { runAudit } from './commands/audit.js';
import { runCheck } from './commands/check.js';
import { runCopy } from './commands/copy.js';
import { runPalette } from './commands/palette.js';
import { runHero } from './commands/hero.js';
import { runStack } from './commands/stack.js';
import { INIT_TARGETS } from './init-templates.js';

const HANDLERS = {
  init: runInit,
  audit: runAudit,
  check: runCheck,
  copy: runCopy,
  palette: runPalette,
  hero: runHero,
  stack: runStack,
};

/**
 * Run the CLI.
 *
 * @param {string[]} argv process.argv.slice(2)
 * @param {{cwd?: string}} [context]
 * @returns {Promise<number>} exit code
 */
export async function run(argv = [], context = {}) {
  const ctx = {
    cwd: context.cwd || process.cwd(),
    flags: {},
  };

  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (error) {
    err(`error: ${error.message}`);
    if (error.hint) err(error.hint);
    return EXIT.usage;
  }

  const { command, args, flags, errors } = parsed;
  ctx.flags = flags;

  if (flags.version) {
    const core = await loadCore();
    out(`unslopme ${core.VERSION}`);
    return EXIT.ok;
  }

  if (errors.length) {
    for (const message of errors) err(`error: ${message}`);
    err('');
    err(helpText(command));
    return EXIT.usage;
  }

  if (!command && flags.json) {
    const core = await loadCore();
    printJson({
      name: 'unslopme',
      version: core.VERSION,
      description: 'Design lint for generated interfaces.',
      commands: Object.keys(HANDLERS),
      initTargets: [...INIT_TARGETS, 'all'],
      exitCodes: { ok: 0, failed: 1, usage: 2, error: 3 },
      indicators: core.listIndicators().map(({ id, title, category, severity, weight }) => ({ id, title, category, severity, weight })),
      heroes: core.heroIds(),
      harmonies: core.harmonyIds(),
      copyRules: core.copyRuleIds(),
      craftRules: core.craftRuleIds(),
      securityRules: core.securityRuleIds(),
      stackCategories: core.stackCategoryIds(),
      stackSkills: core.STACK_SKILLS.length,
      stackSkillIds: core.stackSkillIds(),
    });
    return EXIT.ok;
  }

  if (!command || command === 'help') {
    out(helpText(args[0]));
    return EXIT.ok;
  }

  if (flags.help) {
    out(helpText(command));
    return EXIT.ok;
  }

  const handler = HANDLERS[command];
  if (!handler) {
    err(`error: unknown command "${command}".`);
    err('');
    err(helpText());
    return EXIT.usage;
  }

  try {
    return await handler(args, ctx);
  } catch (error) {
    if (error instanceof UsageError || error.exitCode === EXIT.usage) {
      err(`error: ${error.message}`);
      if (error.hint) err(error.hint);
      return EXIT.usage;
    }
    err(`error: ${error.message}`);
    if (flags.verbose && error.stack) err(error.stack);
    return EXIT.error;
  }
}

export default run;

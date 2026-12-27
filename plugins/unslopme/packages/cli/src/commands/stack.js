/**
 * `unslopme stack [category]` — the curated Non-Slop Stack, on one screen per
 * shelf.
 *
 * Plain listing shows every entry with what it is for, how to install it, where
 * it lives and the licence it arrives under. `--need "..."` switches to
 * `recommendStack()` and prints only the picks that match the brief, which is
 * what an agent should do before it invents a component.
 */

import { loadCore } from '../core.js';
import { UsageError } from '../args.js';
import { out, useColor, printJson, EXIT } from '../output.js';

const FORMATS = new Set(['terminal', 'markdown', 'json']);

/**
 * @param {string[]} args
 * @param {{flags: Record<string, any>}} ctx
 */
export async function runStack(args, ctx) {
  const core = await loadCore();
  const flags = ctx.flags;
  const category = args[0] || 'all';
  if (!core.stackCategoryIds().includes(category)) {
    throw new UsageError(
      `Unknown stack category "${category}".`,
      `Use one of: ${core.stackCategoryIds().join(', ')}.`,
    );
  }

  const format = flags.format || (flags.json ? 'json' : 'terminal');
  if (!FORMATS.has(format)) throw new UsageError(`Unknown format "${format}". Use terminal, markdown, or json.`);

  const need = typeof flags.need === 'string' ? flags.need : null;
  const framework = typeof flags.framework === 'string' ? flags.framework : null;
  const limit = Number.isFinite(flags.limit) ? flags.limit : undefined;

  /* --------------------------------------------------------- recommendation */

  if (need || framework || limit || flags.recommend) {
    const result = core.recommendStack({ category, need: need || '', framework, limit });
    const payload = {
      tool: 'unslopme',
      command: 'stack',
      mode: 'recommend',
      category,
      need: result.need,
      framework: result.framework,
      count: result.picks.reduce((total, group) => total + group.items.length, 0),
      picks: result.picks,
      practices: result.practices,
    };
    if (format === 'json') {
      printJson(payload);
      return EXIT.ok;
    }
    if (format === 'markdown') {
      out(core.formatRecommendation(result));
      return EXIT.ok;
    }
    out(core.formatRecommendation(result));
    return EXIT.ok;
  }

  /* --------------------------------------------------------------- listing */

  const libraries = core.listSkillLibraries({ category });

  if (format === 'json') {
    printJson({
      tool: 'unslopme',
      command: 'stack',
      mode: 'list',
      category,
      count: libraries.length,
      total: core.STACK_SKILLS.length,
      categories: core.STACK_CATEGORIES,
      libraries,
      practices: core.STACK_PRACTICES,
    });
    return EXIT.ok;
  }

  if (format === 'markdown') {
    out(core.formatStackMarkdown(category));
    return EXIT.ok;
  }

  out(
    core.formatStackTerminal({
      category,
      color: useColor(flags),
      practices: flags.practices !== false,
      query: typeof flags.query === 'string' ? flags.query : undefined,
    }),
  );
  return EXIT.ok;
}

export default runStack;

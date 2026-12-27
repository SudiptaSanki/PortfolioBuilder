import { loadCore } from '../core.js';
import { UsageError } from '../args.js';
import { out, printJson, table, useColor, makePainter, CODES, EXIT } from '../output.js';

const PARTS = new Set(['all', 'html', 'css', 'blueprint']);

/**
 * `unslopme hero [--list] [--pick [id|index]] [--part html|css|blueprint] [--json] [--seed text]`
 */
export async function runHero(args, ctx) {
  const core = await loadCore();
  const color = useColor(ctx.flags);
  const paint = makePainter(color);

  if (ctx.flags.list || (!ctx.flags.pick && !args[0])) {
    const heroes = core.listHeroArchitectures();
    if (ctx.flags.json) {
      printJson(heroes);
      return EXIT.ok;
    }
    out('');
    out(paint(CODES.bold, 'Eight non-split hero architectures'));
    out('');
    const rows = [['#', 'id', 'name', 'tagline']];
    heroes.forEach((hero, index) => rows.push([String(index + 1), hero.id, hero.name, hero.tagline]));
    out(table(rows));
    out('');
    out(paint(CODES.dim, 'Print a starter with: unslopme hero --pick bento-mosaic'));
    out('');
    return EXIT.ok;
  }

  const pick = ctx.flags.pick ?? args[0];
  let architecture;
  if (pick === true || pick === undefined) {
    architecture = core.suggestHero({ seed: ctx.flags.seed || 'unslopme' });
  } else if (/^\d+$/.test(String(pick))) {
    architecture = core.getHeroArchitecture(Number(pick) - 1);
  } else {
    architecture = core.getHeroArchitecture(String(pick));
  }

  if (!architecture) {
    throw new UsageError(`Unknown hero "${pick}".`, `Choose one of: ${core.heroIds().join(', ')}.`);
  }

  const part = String(ctx.flags.part || 'all').toLowerCase();
  if (!PARTS.has(part)) throw new UsageError(`Unknown part "${part}".`, 'Use all, html, css, or blueprint.');

  const starter = core.heroStarter(architecture.id);

  if (ctx.flags.json) {
    printJson({
      id: starter.id,
      name: architecture.name,
      tagline: architecture.tagline,
      description: architecture.description,
      bestFor: architecture.bestFor,
      blueprint: starter.blueprint,
      html: part === 'css' || part === 'blueprint' ? undefined : starter.html,
      css: part === 'html' || part === 'blueprint' ? undefined : starter.css,
    });
    return EXIT.ok;
  }

  if (part === 'html') {
    out(starter.html);
    return EXIT.ok;
  }
  if (part === 'css') {
    out(starter.css);
    return EXIT.ok;
  }

  out('');
  out(`${paint(CODES.bold, architecture.name)}  ${paint(CODES.dim, architecture.id)}`);
  out(architecture.tagline);
  out('');
  if (part === 'blueprint') {
    out(paint(CODES.bold, 'Blueprint'));
    out(`  layout: ${starter.blueprint.layout}`);
    out(`  tracks: ${starter.blueprint.tracks.join(' | ')}`);
    out(`  zones: ${starter.blueprint.zones.join(' | ')}`);
    for (const note of starter.blueprint.notes) out(`  note: ${note}`);
    out('');
    return EXIT.ok;
  }

  out(paint(CODES.bold, 'Blueprint'));
  out(`  layout: ${starter.blueprint.layout}`);
  out(`  tracks: ${starter.blueprint.tracks.join(' | ')}`);
  out(`  zones: ${starter.blueprint.zones.join(' | ')}`);
  for (const note of starter.blueprint.notes) out(`  note: ${note}`);
  out('');
  out(paint(CODES.bold, 'HTML'));
  out('');
  out(starter.html);
  out('');
  out(paint(CODES.bold, 'CSS'));
  out('');
  out(starter.css);
  out('');
  out(paint(CODES.dim, 'Palette variables are --u-*; prepend `unslopme palette --css` to retheme.'));
  out('');
  return EXIT.ok;
}

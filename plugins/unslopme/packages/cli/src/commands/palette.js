import { loadCore } from '../core.js';
import { UsageError } from '../args.js';
import { out, printJson, table, useColor, makePainter, CODES, EXIT } from '../output.js';

function swatch(hex, color) {
  if (!color) return '     ';
  const value = String(hex).replace('#', '');
  const r = Number.parseInt(value.slice(0, 2), 16) || 0;
  const g = Number.parseInt(value.slice(2, 4), 16) || 0;
  const b = Number.parseInt(value.slice(4, 6), 16) || 0;
  return `\u001b[48;2;${r};${g};${b}m     \u001b[0m`;
}

/**
 * `unslopme palette [--harmony id] [--seed "#hex"] [--mode dark|light]
 *  [--curated [id]] [--list] [--css] [--json]`
 */
export async function runPalette(args, ctx) {
  const core = await loadCore();
  const color = useColor(ctx.flags);
  const paint = makePainter(color);

  if (ctx.flags.list) {
    const palettes = core.curatedPalettes();
    if (ctx.flags.json) {
      printJson(palettes.map((palette) => ({
        id: palette.id,
        name: palette.name,
        mode: palette.mode,
        harmony: palette.harmony,
        seed: palette.seed,
        roles: Object.fromEntries(Object.entries(palette.roles).map(([role, value]) => [role, value.hex])),
      })));
      return EXIT.ok;
    }
    out('');
    out(paint(CODES.bold, 'Curated palettes'));
    out('');
    const rows = [['id', 'name', 'mode', 'harmony', '60-30-10']];
    for (const palette of palettes) {
      rows.push([
        palette.id,
        palette.name,
        palette.mode,
        palette.harmony,
        `${palette.roles.dominant.hex} / ${palette.roles.secondary.hex} / ${palette.roles.accent.hex}`,
      ]);
    }
    out(table(rows));
    out('');
    out(paint(CODES.dim, 'Generate with: unslopme palette --curated <id>'));
    out('');
    return EXIT.ok;
  }

  const requestedMode = ctx.flags.mode === undefined ? undefined : String(ctx.flags.mode).toLowerCase();
  if (requestedMode && !['dark', 'light'].includes(requestedMode)) {
    throw new UsageError(`Unknown mode "${requestedMode}".`, 'Use dark or light.');
  }

  let palette;
  if (ctx.flags.curated) {
    const id = ctx.flags.curated === true ? null : String(ctx.flags.curated);
    if (id) {
      palette = core.getCuratedPalette(id);
      if (!palette) {
        const ids = core.CURATED_PALETTES.map((entry) => entry.id).join(', ');
        throw new UsageError(`Unknown curated palette "${id}".`, `Choose one of: ${ids}.`);
      }
    } else {
      palette = core.pickCuratedPalette({ mode: requestedMode, seed: ctx.flags.seed || 'unslopme' });
    }
  } else {
    const harmony = String(ctx.flags.harmony || 'split-complementary').toLowerCase();
    if (!core.getHarmony(harmony)) {
      throw new UsageError(`Unknown harmony "${harmony}".`, `Choose one of: ${core.HARMONIES.map((entry) => entry.id).join(', ')}.`);
    }
    const mode = requestedMode || 'dark';
    palette = core.generatePalette({ harmony, seed: ctx.flags.seed || '#14B8A6', mode });
  }

  if (ctx.flags.json) {
    printJson(palette);
    return EXIT.ok;
  }
  if (ctx.flags.css) {
    out(palette.css);
    return EXIT.ok;
  }

  out('');
  out(`${paint(CODES.bold, palette.name)}  ${palette.harmonyName}  ${palette.mode}  seed ${palette.seed}`);
  out(paint(CODES.dim, `60-30-10 · ${palette.roles.dominant.hex} ${palette.roles.secondary.hex} ${palette.roles.accent.hex}`));
  out('');
  for (const [role, value] of Object.entries(palette.roles)) {
    const share = palette.split[role] ? `${palette.split[role]}%` : '   ';
    out(`  ${swatch(value.hex, color)}  ${role.padEnd(10)} ${share.padStart(3)}  ${value.hex}  ${paint(CODES.dim, value.usage || '')}`);
  }
  out('');
  const failures = palette.contrast.filter((entry) => !entry.aa);
  out(paint(CODES.bold, 'Contrast'));
  for (const entry of palette.contrast) {
    const status = entry.aa ? paint(CODES.green, entry.aaa ? 'AAA' : 'AA ') : paint(CODES.red, 'FAIL');
    out(`  ${entry.pair.padEnd(24)} ${String(entry.ratio).padStart(6)}:1  ${status}`);
  }
  if (failures.length) {
    out(paint(CODES.yellow, `  ${failures.length} pair(s) below AA. Adjust the roles before shipping.`));
  }
  out('');
  out(paint(CODES.bold, 'CSS'));
  out(palette.css);
  out('');
  return EXIT.ok;
}

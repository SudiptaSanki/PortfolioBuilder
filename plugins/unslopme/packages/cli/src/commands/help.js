/**
 * Help text. Kept in one place so `--help` and the README stay aligned.
 */

const VERSION_LINE = 'unslopme 1.3.0';

const MAIN = `${VERSION_LINE}

Catch AI design slop in generated interfaces, then replace it with a
deliberate system: palette, hero, type, copy, and craft.

Usage:
  unslopme <command> [options]

Commands:
  init [--target cursor|claude|windsurf|vscode|all]
      Write the rule sheet into editor instructions.
  audit [path] [--json] [--format terminal|markdown|json] [--threshold 85]
      Score a project, a file, or an HTML string.
  audit --security [path]
      Run only the 10-point security and privacy audit.
  check [path]
      One line per pass: design, copy, craft and security.
  copy <file|-> [--fix] [--write] [--json]
      Flag AI-sounding prose and optionally rewrite it.
  palette [--harmony id] [--seed "#hex"] [--mode dark|light]
      Generate a 60-30-10 palette with WCAG checks.
  hero [--list] [--pick [id|index]] [--part html|css|blueprint]
      Print one of the eight non-split hero starters.
  stack [category] [--need "..."] [--json]
      Browse the curated motion, UI, font, mockup, visual and reference stack,
      or get picks for a brief.

Global options:
  --json              machine-readable output
  --verbose           include every fix in the terminal report
  --quiet             suppress human output
  --no-color          disable ANSI colour
  -h, --help          show help
  -v, --version       show the version

Exit codes:
  0  pass
  1  audit or copy below the threshold
  2  usage error
  3  unexpected error

Run \`unslopme <command> --help\` for command details.`;

const COMMANDS = {
  init: `unslopme init [options]

Write the UnslopMe rule sheet where your editor will read it.

Options:
  --target <name>     cursor, claude, windsurf, vscode, or all  (default: cursor)
  --dir <path>        project directory to write into            (default: .)
  --force             overwrite files that already exist
  --dry-run           show what would be written
  --json              machine-readable output

Files:
  cursor    .cursor/rules/unslopme.mdc
  claude    .claude/skills/unslopme/SKILL.md
  windsurf  .windsurf/rules/unslopme.md
  vscode    .github/copilot-instructions.md`,
  audit: `unslopme audit [path] [options]

Audit a directory, a file, or an HTML string. The default path is the current
directory. The report includes a score, grade, findings with file and line,
a palette suggestion, and a hero suggestion.

Options:
  --json                    print the full report as JSON
  --format <format>         terminal, markdown, or json   (default: terminal)
  --threshold <n>           pass mark, 0 to 100           (default: 85)
  --only <ids>              comma-separated indicator ids to run
  --ignore <ids>            comma-separated indicator ids to skip
  --security                run only the 10-point security and privacy audit
  --no-security             skip the security and privacy pass
  --no-copy                 skip the copy humanizer
  --no-craft                skip the 3D, audio, and motion checks
  --no-design               skip the 20 design indicators
  --no-palette              omit the palette suggestion
  --no-hero                 omit the hero suggestion
  --max-findings <n>        limit the table in the output
  --max-files <n>           cap the number of files scanned
  --output <file>           write the report to a file
  --verbose                 print every fix

Exit codes: 0 pass, 1 below threshold.`,

  check: `unslopme check [path] [options]

Print one line per pass — design, copy, craft — plus the 10-point security and
privacy audit, then an overall verdict and the stack hints that fit the findings.
Use it before a commit.

Options:
  --threshold <n>     pass mark for the overall score   (default: 85)
  --max-files <n>     cap the number of files scanned
  --json              machine-readable summary
  --no-color          disable ANSI colour

Exit codes: 0 pass, 1 below threshold.`,

  stack: `unslopme stack [category] [options]

Browse the 53-entry Non-Slop Stack: motion engines, component libraries,
typefaces, mockup tools, visual sources and reference galleries. Every entry
carries where it lives, how to install it and the licence it arrives under.

Categories: motion, ui, fonts, mockups, visuals, reference, all

Options:
  --need <text>       rank the shelf against a brief, e.g. "product hero with depth"
  --framework <name>  prefer entries that support react, next, vue, svelte, vanilla or python
  --limit <n>         entries per shelf in a recommendation (default 3)
  --query <text>      filter the listing by text
  --format <format>   terminal, markdown, or json
  --json              same as --format json
  --no-practices      drop the closing practice list

Examples:
  unslopme stack motion
  unslopme stack mockups --json
  unslopme stack ui --need "pricing section for a fintech" --limit 2`,

  copy: `unslopme copy <file|-> [options]

Scan prose for forced triads, em-dash crutches, inflated vocabulary,
call-centre filler, and wordy phrases.

Options:
  --fix          print a clean rewrite
  --write        rewrite the file in place (not valid for stdin)
  --json         machine-readable output
  --threshold    pass mark for copy                    (default: 80)

Exit codes: 0 pass, 1 below threshold.`,
  palette: `unslopme palette [options]

Generate a palette with 60-30-10 roles and WCAG AA checks.

Options:
  --harmony <id>     monochromatic, analogous, complementary,
                     split-complementary, triadic, tetradic, brutalist
  --seed <value>     hex colour or any phrase            (default: #14B8A6)
  --mode <mode>      dark or light                       (default: dark)
  --curated [id]     use a curated palette, or pick one
  --list             list curated palettes
  --css              print only the CSS custom properties
  --json             full palette object`,
  hero: `unslopme hero [options]

Print one of eight non-split hero architectures with HTML and CSS starters.

Options:
  --list              list all eight
  --pick [id|index]   choose one, or pick deterministically
  --part <part>       all, html, css, or blueprint
  --seed <text>       seed for a deterministic pick
  --json              machine-readable output`,
};

export function helpText(command) {
  if (command && COMMANDS[command]) return COMMANDS[command];
  return MAIN;
}

export { MAIN, COMMANDS, VERSION_LINE };

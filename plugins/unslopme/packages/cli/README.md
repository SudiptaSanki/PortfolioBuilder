# @unslopme/cli

The `unslopme` command line: write editor rules, audit a project for design slop
and for security and privacy defects, clean up prose, generate a palette, and
print a hero starter.

Zero dependencies beyond `@unslopme/core`, Node 18 or newer.

## Install

```bash
npm install --global @unslopme/cli
```

From this repository:

```bash
node packages/cli/bin/unslopme.js --help
```

## Commands

### init

Write the rule sheet where an editor will read it.

```bash
unslopme init                            # .cursor/rules/unslopme.mdc
unslopme init --target claude            # .claude/skills/unslopme/SKILL.md
unslopme init --target windsurf          # .windsurf/rules/unslopme.md
unslopme init --target vscode            # .github/copilot-instructions.md
unslopme init --target all --dir ./app   # all four, in ./app
```

Existing files are skipped unless `--force` is passed. `--dry-run` previews, `--json` returns a machine-readable list.

### audit

```bash
unslopme audit                    # current directory
unslopme audit ./dist             # a build output
unslopme audit index.html         # one file
unslopme audit ./dist --json
unslopme audit ./dist --format markdown --output report.md
```

| Flag | Effect |
| - | - |
| `--json` | Print the full JSON report |
| `--format terminal\|markdown\|json` | Choose the output format |
| `--threshold 85` | Pass mark from 0 to 100 |
| `--only id,id` | Run only these design indicators |
| `--ignore id,id` | Skip these design indicators |
| `--no-copy` | Skip the copy humanizer |
| `--no-craft` | Skip the 3D, audio, and motion checks |
| `--no-design` | Skip the 20 design indicators |
| `--no-palette` / `--no-hero` | Omit the suggestions |
| `--max-findings n` | Limit the table |
| `--max-files n` | Cap the scan |
| `--output file` | Write the report to a file |
| `--verbose` | Print every fix |

Exit code is `0` at or above the threshold, `1` below it, `2` for a usage error.

### audit --security

The 10-point security and privacy audit on its own: privacy policy, keys in the
front end, third-party font CDNs, SMS consent, Supabase row-level security,
children's data, OTP rate limits, spending caps, biometric consent, and AI chat
disclaimers.

```bash
unslopme audit --security .                  # terminal table, fixes, evidence
unslopme audit --security ./apps/web --json  # the full report
unslopme audit --security . --format markdown --output security.md
unslopme audit --security . --only frontend-api-key-leak
```

Each check answers `FAIL`, `PASS` or `--` (not applicable). The command exits `1`
when any applicable check fails.

`unslopme audit` also runs the ten points as part of the normal score and prints
a one-line summary under the report; `--no-security` skips them.

### check

```bash
unslopme check            # one line per pass, then the verdict
unslopme check ./apps/web --json
```

```
UNSLOPME CHECK
/workspace/app · 24 files read · 26 analysed

pass      score   grade  state
design       92   B      2 findings (1 high)
copy         88   B      3 findings
craft       100   A+     clean
security     61   D      8 of 10 checks failed (1 critical)

FAIL  overall 74/100 (grade C) · threshold 85
```

### copy

```bash
unslopme copy src/copy.md              # report only
unslopme copy src/copy.md --fix        # report plus a clean rewrite
unslopme copy src/copy.md --write      # rewrite the file in place
cat copy.md | unslopme copy - --json   # stdin
```

The default copy pass mark is 80. Flags: `--fix`, `--write`, `--json`, `--threshold`.

### palette

```bash
unslopme palette
unslopme palette --harmony triadic --seed "#14B8A6" --mode dark
unslopme palette --curated obsidian-teal   # a curated preset
unslopme palette --list                    # every curated preset
unslopme palette --css                     # only the CSS custom properties
```

Harmonies: `monochromatic`, `analogous`, `complementary`, `split-complementary`, `triadic`, `tetradic`, `brutalist`.

### hero

```bash
unslopme hero                              # list all eight
unslopme hero --pick bento-mosaic          # full HTML and CSS
unslopme hero --pick 3 --part html
unslopme hero --pick bento-mosaic --part css
unslopme hero --pick bento-mosaic --part blueprint
unslopme hero --pick --seed project-name   # deterministic pick
```

### stack

The curated Non-Slop Stack: 65 motion engines, component and section libraries,
typefaces, mockup tools, visual sources and reference galleries, each with an
install command, a URL, a licence and a caveat.

```bash
unslopme stack                        # every shelf
unslopme stack motion                 # one shelf
unslopme stack mockups --json         # machine-readable, with licences
unslopme stack ui --need "pricing section for a fintech" --limit 2
unslopme stack motion --framework react --format markdown
```

| Option | What it does |
| --- | --- |
| `--need <text>` | Rank the shelf against a brief and explain each pick |
| `--framework <name>` | Prefer entries that work in react, next, vue, svelte, vanilla or python |
| `--limit <n>` | Entries per shelf in a recommendation (default 3, maximum 8) |
| `--query <text>` | Filter the listing by text |
| `--format <terminal\|markdown\|json>` | Output format |
| `--json` | Same as `--format json` |
| `--no-practices` | Drop the closing practice list |

`unslopme check` also ends with the stack hints that fit its findings, and puts
them in `stack.hints` when `--json` is set.

## Global flags

`--json`, `--verbose`, `--quiet`, `--no-color`, `-h` / `--help`, `-v` / `--version`.

Colour is automatic on a TTY and off when `NO_COLOR` is set or output is piped.

## Configuration

Optional `.unslopme.json` in the project root or a parent directory:

```json
{
  "threshold": 85,
  "format": "terminal",
  "ignore": ["legacy"],
  "ignoreDirs": ["fixtures"],
  "copy": true,
  "craft": true,
  "design": true,
  "security": true
}
```

Flags win over the file. Unknown keys produce a warning and are ignored.

## Exit codes

| Code | Meaning |
| - | - |
| 0 | Pass |
| 1 | Audit or copy below the threshold |
| 2 | Usage error: unknown command, option, format, or path |
| 3 | Unexpected error |

## License

MIT.

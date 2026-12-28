# @unslopme/mcp

Model Context Protocol server for **UnslopMe** — the design lint for interfaces
that look generated.

It gives any MCP client nine tools: audit a page for AI design slop, run the
10-point security and privacy audit, humanize UI copy, generate a measured
60-30-10 palette, choose a non-split hero architecture, read the craft checklist,
emit a headless browser verification config, recommend the curated non-slop
stack for a brief, and list the three 1.4.0 runtime gates. Zero runtime dependencies, Node 18+, MIT.

```
npx -y @unslopme/mcp
```

## Client setup

**Claude Desktop** — `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or
`%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "unslopme": { "command": "npx", "args": ["-y", "@unslopme/mcp"] }
  }
}
```

**Cursor** — `.cursor/mcp.json` with the same `mcpServers` block.

**VS Code / Copilot** — `.vscode/mcp.json`:

```json
{
  "servers": {
    "unslopme": { "type": "stdio", "command": "npx", "args": ["-y", "@unslopme/mcp"] }
  }
}
```

**Claude Code** — the plugin in `adapters/claude/` registers the server and the
skill together, or add it directly:

```bash
claude mcp add unslopme -- npx -y @unslopme/mcp
```

**From a checkout** — point `command` at `node` and `args` at
`plugins/unslopme/packages/mcp/bin/unslopme-mcp.js`.

## Tools

| Tool | Arguments | Returns |
| --- | --- | --- |
| `audit_unslop` | `code` or `path`, `filename?`, `suggest?` | Score 0-100, grade, findings with line numbers and fixes, palette and hero suggestions |
| `audit_security` | `code` or `path`, `filename?`, `format?` | The ten security and privacy points, each `fail` / `pass` / `n/a` with evidence, exposure and fix, plus a 0-100 risk score |
| `check_copy_humanizer` | `text` or `path`, `rewrite?` | Findings with before/after, cleaned text, copy score |
| `suggest_palette` | `mood?`, `harmony?`, `seed?`, `mode?`, `hue?`, `contrast?` | Roles, hex/oklch/hsl swatches, contrast ratios, CSS variables, Tailwind config |
| `suggest_hero_architecture` | `id?`, `index?`, `seed?`, `includeCode?` | One of eight architectures with structure, HTML, CSS, Tailwind, motion and a11y notes |
| `get_craft_checklist` | `area?` = `all\|2d\|3d\|audio\|motion\|verify`, `format?` | Items with what to check, how to verify, and the failure it prevents |
| `generate_verify_config` | `url` or `dir`, `outDir?`, `ci?`, `viewports?`, `failOn?` | `verify.config.json`, a standalone Playwright runner, commands, optional CI workflow |
| `recommend_stack` | `category?` = `motion\|ui\|fonts\|mockups\|visuals\|reference\|all`, `need?`, `framework?`, `limit?`, `format?` | Ranked picks per shelf with what each is for, the install command, URL, licence, caveat and why it was chosen |
| `list_gates` | `id?` = `hover-delta\|zero-cls-streaming\|restraint-cssom`, `format?` | The three runtime gates with their static rule ids, runtime check ids, thresholds, how each measures, and the fix |

### `audit_unslop`

```json
{
  "name": "audit_unslop",
  "arguments": {
    "code": "<section class=\"hero\"><div><h1>Design that matters.</h1></div><img src=\"a.png\"></section>",
    "filename": "hero.html"
  }
}
```

Returns 20 indicators (pills, italic display, Instrument Serif, negative kerning,
fake telemetry, hairline dividers, opacity washes, bordered containers, busy
diagrams, verbose subtext, code breadcrumbs, section numbering, eyebrows,
dithering, ASCII art, squiggles, mono overuse, ALL CAPS subtitles, mesh
gradients, title periods) and 15 structural checks (split hero, uniform card
grid, pure-black canvas, warm-cream canvas, indigo gradient, AI font stack, glow
shadows, centred everything, `100vh` without `dvh`, fixed-width containers,
missing reduced-motion, lorem ipsum, stock social proof).

Every finding is `{ id, title, category, severity, count, why, fix, evidence[] }`.
`evidence` carries the file, the line and a snippet.

### Output shape

```json
{
  "score": 34,
  "grade": "F",
  "passed": false,
  "findings": [
    {
      "id": "split-hero",
      "title": "Two-column text-left / image-right hero",
      "severity": "high",
      "count": 1,
      "why": "The split hero is the layout every generator produces...",
      "fix": "Use one of the eight non-split architectures...",
      "evidence": [{ "file": "hero.html", "line": 3, "snippet": "<section class=\"hero\">" }]
    }
  ],
  "summary": {
    "bySeverity": { "high": 5, "medium": 4, "low": 3 },
    "checksRun": 33,
    "indicatorsRun": 20,
    "structuralRun": 13,
    "filesScanned": 2,
    "topFixes": []
  },
  "paletteSuggestion": { "mood": "midnight-cobalt", "harmony": "split-complementary", "roles": {} },
  "heroSuggestion": { "id": "stage-and-bar", "name": "Full-bleed stage with a bottom control bar" }
}
```

## Resources

| URI | Content |
| --- | --- |
| `unslopme://rules/slop-indicators` | The 20 indicators with fixes |
| `unslopme://rules/structural-checks` | The 15 structural checks |
| `unslopme://rules/heroes` | The 8 hero architectures |
| `unslopme://rules/palette` | Harmonies, curated moods, example system |
| `unslopme://rules/copy` | Copy humanizer rules |
| `unslopme://rules/checklist` | The full craft checklist |
| `unslopme://skills/stack` | The 65-entry non-slop stack with licences and practices |
| `unslopme://rules/gates` | The three 1.4.0 gates with thresholds and check ids |

## Prompts

- `audit-and-fix` — audit a target, fix high-severity findings first, re-audit.
- `redesign-hero` — replace a split hero using an architecture + palette.
- `humanize-copy` — rewrite copy without losing facts.

## Protocol

- JSON-RPC 2.0 over stdio, newline-delimited by default. `Content-Length`
  header framing is accepted and answered in kind, so LSP-style clients work.
- Supported versions: `2026-07-28` (per-request `_meta` + `server/discover`),
  `2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05` (handshake).
- Capabilities: tools, resources, prompts, logging.
- stdout carries protocol frames only. Diagnostics go to stderr when
  `UNSLOPME_MCP_DEBUG=1`.

## CLI conveniences

```bash
node bin/unslopme-mcp.js --help        # usage, tool list, client config
node bin/unslopme-mcp.js --discover    # versions, capabilities, instructions as JSON
node bin/unslopme-mcp.js --list-tools  # tool descriptors as JSON
```

## Development

```bash
node --test test/          # 56 tests: protocol, engine, tools, CLI
```

The rules live in `src/rules-data.js`, the palette maths in `src/palette.js`, the
hero blueprints in `src/heroes.js`, the copy rules in `src/humanizer.js`. The
same modules back the HTTP API in `../server`, so a bot and an IDE get identical
results.

## Licence

MIT.

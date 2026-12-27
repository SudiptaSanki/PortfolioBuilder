# Portfolio Upscaler Plugin

Zero-dependency UI upgrade plugin pairing **UnslopMe v1.3.0** (`plugins/unslopme/`) with **Portfolio Builder** (`mcp/server.js`, catalog templates, Effects Shelf components, multi-stack component packs, and Agent Kit design skills).

## What It Includes

- `bin/upscale.js`: Runs UnslopMe design, copy, craft, and 10-point security audits against any folder or HTML file, then pairs the findings with a matching Portfolio Builder design skill, hero architecture, reference templates (excluding quarantined IDs from `registry/featured.json`), and component packs.
- `SKILL.md`: Step-by-step upscale workflow for coding agents.
- `rules/AGENTS.md`: Concise anti-slop, security, and responsive-verification rules.
- `plugin.json` and `adapters/`: Drop-in manifests for Antigravity, Claude Code (`claude-plugin.json`), Cursor (`cursor.mdc`), and MCP clients (`mcp.json`).

## Usage

```bash
node plugins/portfolio-upscaler/bin/upscale.js path/to/site --brief "dark precision devtools engineer"
node plugins/portfolio-upscaler/bin/upscale.js path/to/site --brief "warm editorial architect" --seed "#B45309" --mode light --json
```

## Run Tests

```bash
node --test plugins/portfolio-upscaler/test/portfolio-upscaler.test.mjs
```

## License

MIT. Builds on `plugins/unslopme/` (MIT) and Portfolio Builder repository tooling.

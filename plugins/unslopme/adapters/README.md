# UnslopMe adapters

Drop-in instruction files that make an AI coding tool follow the UnslopMe craft
standard, plus the MCP configs that give it the audit tools directly.

Everything here is MIT licensed and contains no project-specific content. Copy a
folder into your repository and commit it.

## What to install

| Tool | Copy | File that does the work |
| --- | --- | --- |
| **Cursor** | `adapters/cursor/.cursor/` → your repo root | `.cursor/rules/unslopme.mdc` |
| **Claude Code** | `adapters/claude/` → `.claude-plugin/` + `SKILL.md` + `CLAUDE.md` | plugin manifest, skill, project memory |
| **Windsurf** | `adapters/windsurf/.windsurfrules` | project rules |
| **VS Code + Copilot** | `adapters/vscode/.vscode/` and `.github/` | MCP server + repository instructions |
| **Codex, OpenCode, Gemini CLI, Amp, Goose** | `adapters/universal/AGENTS.md` | agent instructions |
| **GitHub Actions** | `adapters/github-actions/unslopme-ci.yml` → `.github/workflows/` | score gate + browser verification |
| **MCP clients** | `adapters/mcp-configs/*.json` | server registration |

## Cursor

```bash
mkdir -p .cursor/rules
cp adapters/cursor/.cursor/rules/unslopme.mdc .cursor/rules/
```

The rule file uses `alwaysApply: true` and a glob covering markup, styles,
components and docs. Cursor reads the frontmatter, so keep the `---` block at the
top intact.

## Claude Code

```bash
mkdir -p .claude-plugin
cp adapters/claude/.claude-plugin/plugin.json .claude-plugin/
cp adapters/claude/SKILL.md .
cp adapters/claude/CLAUDE.md .
```

The plugin manifest registers the skill and the UnslopMe MCP server:

```json
{
  "skills": ".",
  "mcpServers": { "unslopme": { "command": "npx", "args": ["-y", "@unslopme/mcp"] } }
}
```

Validate it with `claude plugin validate .` before publishing. `SKILL.md` carries
the rules; `CLAUDE.md` carries the project-level definition of done.

## Windsurf

```bash
cp adapters/windsurf/.windsurfrules .
```

Windsurf reads `.windsurfrules` as plain Markdown, so there is no frontmatter to
preserve.

## VS Code + GitHub Copilot

```bash
mkdir -p .vscode .github
cp adapters/vscode/.vscode/mcp.json .vscode/
cp adapters/vscode/.github/copilot-instructions.md .github/
```

`.vscode/mcp.json` uses VS Code's `servers` key with a `stdio` type. Copilot Chat
then has the seven UnslopMe tools, and the repository instructions apply to every
suggestion.

## Any other agent

```bash
cp adapters/universal/AGENTS.md .
```

`AGENTS.md` is a plain instruction file: no frontmatter, no tool-specific syntax.
Codex, OpenCode, Gemini CLI, Amp and Goose all read it from the repository root.

## GitHub Actions

```bash
mkdir -p .github/workflows
cp adapters/github-actions/unslopme-ci.yml .github/workflows/
```

The `audit` job runs `npx @unslopme/cli audit . --json`, prints the findings, and
fails when the score is under `MIN_SCORE` (default 85) or when any high-severity
finding is present. The `verify` job runs only when the repository variable
`UNSLOPME_VERIFY_URL` is set, and checks the preview at three viewports.

## MCP configs

| File | Goes in | Top-level key |
| --- | --- | --- |
| `mcp-configs/claude-desktop.json` | Claude Desktop config | `mcpServers` |
| `mcp-configs/cursor-mcp.json` | `.cursor/mcp.json` | `mcpServers` |
| `mcp-configs/vscode-mcp.json` | `.vscode/mcp.json` | `servers` |

All three start the same stdio server with `npx -y @unslopme/mcp`. To run from a
local checkout instead:

```json
{
  "mcpServers": {
    "unslopme": {
      "command": "node",
      "args": ["plugins/unslopme/packages/mcp/bin/unslopme-mcp.js"]
    }
  }
}
```

## Keeping adapters in sync

The rules in these files mirror the engine in `packages/mcp/src/rules-data.js`.
When a rule changes, update the engine first, then the adapters, then run:

```bash
node --test adapters/test/adapters.test.mjs
```

The test parses every JSON and YAML file, checks the required frontmatter and
confirms that each adapter still mentions the hero, colour, type, copy and
verification rules.

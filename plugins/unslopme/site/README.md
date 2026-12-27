# UnslopMe — Playground & Docs site

A five-page static site for the UnslopMe method: score an interface against 20
design tells and 14 copy rules, audit the ten security and privacy points, read
the fix, try a palette, generate a non-split hero, and browse the 65-entry
non-slop stack.

## Live

- Preview: the `sandbox_id` printed by the deploy command below, served at
  `https://<sandbox_id>.csb.app/`; the editor is `https://codesandbox.io/s/<sandbox_id>`.
- Screenshots: `downloads/unslopme-v1.3-live.png`, `downloads/unslopme-v1.3-stack.png`.

The Define API is create-only: every deploy returns a new id and the previous
sandbox stays online, so share only the id from the latest run. Do not hard-code
an id in this file — it would be the id of the deploy before it.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Index-first console hero with a replayable audit run, a four-pass architecture inspector, seven install tabs with clipboard copy, live rule-set counters, and the 10-point security ledger |
| `playground.html` | Local auditor for HTML, CSS, JSX and copy: three presets, weighted slop score, line-by-line findings, a **Security** mode that runs the ten points on the same input, humanizer before/after, seven 60-30-10 palettes with contrast readouts, eight non-split hero blueprints |
| `security.html` | The 10-point security and privacy audit: three presets (leaky build, half-fixed build, compliant build), a live per-check report with evidence, exposure and fix, a copyable report, the rule ledger, and the CLI / MCP / HTTP commands |
| `adapters.html` | Eight adapters (Cursor MDC, Claude skill, Windsurf, VS Code, AGENTS.md, MCP stdio, HTTP API, GitHub Actions) with category filter, search and a preview sheet that copies the config |
| `rules.html` | Filterable rulebook: 20 indicators, 8 blueprints, 7 harmonies, 14 copy rules, 10 security checks, the **Gates** collection (hover-delta and zero-CLS streaming, with their static and runtime check ids), an 18-item headless verification checklist with saved progress, and the **Stack** collection: all 65 curated motion engines, component libraries, typefaces, mockup tools, visual sources and reference galleries, with category chips, search, the install command and a copy button per entry |

## Stack and design

- The rulebook's Gates collection shows both 1.3.0 gates with their static and runtime check ids, thresholds, measurement and fix.
- Hand-written HTML, CSS and vanilla JS. No build step, no dependencies, no package.json.
- `sandbox.config.json` is `{ "template": "static" }` so the CodeSandbox Define API serves files as-is.
- Switzer 400/500/600 and Commit Mono 400/700, subset to Latin and inlined as base64 woff2 in `assets/fonts.css`. The site makes no external font or asset request.
- Palette: Obsidian Slate `#0D1117` (60), Ice Mist `#F1F5F9` (30), Electric Teal `#14B8A6` (10), Signal Amber `#F59E0B` (accent). No pure black, no warm cream, no purple gradient.
- All rule, palette, adapter, blueprint and stack content lives in `assets/data.js`; the security rules live in `assets/security.js`. Edit there rather than in page markup. The stack block is mirrored from `packages/core/rules/stack-skills.js` — regenerate it there rather than hand-editing the site copy.

## The browser security engine

`assets/security.js` is a standalone, dependency-free implementation of the same
ten checks the core package runs, adapted to one pasted file. It exposes
`window.unslopSecurity` with `run(text)`, the rule list, and the report
formatter, so `security.html` and the playground's Security mode share one
engine. The report says what a single file can prove: a project-wide check such
as "no SQL migration enables row-level security" is reported from the pasted
source, and the page points at `npx unslopme audit --security .` for the full
scan.

## Deploy

```bash
python3 - <<'PY'
import json, os, urllib.request
ROOT = 'plugins/unslopme/site'
files = {}
for base, dirs, names in os.walk(ROOT):
    for name in names:
        full = os.path.join(base, name)
        rel = os.path.relpath(full, ROOT).replace(os.sep, '/')
        files[rel] = {'content': open(full, encoding='utf-8').read()}
data = json.dumps({'files': files}).encode()
req = urllib.request.Request('https://codesandbox.io/api/v1/sandboxes/define?json=1', data=data,
    headers={'Content-Type': 'application/json', 'Accept': 'application/json'}, method='POST')
print(urllib.request.urlopen(req, timeout=180).read().decode())
PY
```

Sandboxes are create-only without an account: a redeploy returns a new ID and the
old URL stays online, so update the shared link after each deploy.

## Verification

- 5 pages x 3 viewports (1440x900, 390x844, 844x390): `scrollWidth === innerWidth`, 0px overflow.
- The 1.3.0 gates on the overview: hover-delta on every sampled control, CLS under 0.1 on load, every live container reserving its space, and no canvas loop or CSS animation running under emulated reduced motion.
- Stack collection: 65 cards render, 7 category chips, each chip filters, search narrows (for example `mockup` → 5 of 65), a card's copy button writes to the clipboard and toasts, and `End` on the tab strip lands on Stack.
- Local file run and live run: navigation, drawer + Escape, tabs, copy buttons, playground presets and scoring, security mode and its presets, palettes, blueprints, adapter filter/search/modal, rulebook collections including Security, search, checklist progress, internal links, console.
- CodeSandbox's own injected banner loads Inter from Google Fonts and its anti-phishing probe returns 400/CORS errors; both are host noise, not app behaviour.

## Credits

The 20 indicators and the 10 security points follow Charles Liu's lists. Copy
rules derive from blader's humanizer skill (MIT). The unslop method is by Damir
Sokolovsky (CC BY 4.0). Site code is MIT.

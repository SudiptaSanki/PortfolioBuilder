# Changelog

All notable changes to UnslopMe are recorded here. The format follows Keep a Changelog, and the project uses semantic versioning.

## [1.3.0] - 2026-12-16

### Added

- **Hover-Delta Gate.** `hover-delta` in the verify harness puts a real pointer on each button, link and card, waits for the transition, then focuses it and compares the visible computed properties —transform, fill, text colour, border, shadow, opacity, filter, outline, underline, tracking, clip-path — on the element and up to three children. A control that looks identical at rest and under the pointer fails. A `cursor: pointer` change alone does not pass. Inspired by ns-ui, whose registry refuses to pass a component whose hover equals its resting state.
- **Zero-CLS Streaming & Reduced-Motion Gate.** Three runtime checks: `layout-shift` reads `PerformanceObserver` layout-shift entries from first paint and fails at CLS 0.1 (warns at 0.05); `streaming-container` inspects in-flow `aria-live`, `role=log|status|feed` and stream-classed containers for `min-height`, `aspect-ratio`, `contain-intrinsic-size` or containment; `canvas-motion` counts `requestAnimationFrame` callbacks under emulated reduced motion and fails a visible canvas still drawing more than 18 frames per 600ms. Inspired by affectUI's streaming guide and easy-3dkit.
- Two static craft rules, taking the craft pass from 10 to 12: `flat-hover-state` (interactive controls whose only hover declaration is `cursor`, or whose stylesheets change nothing visible; Tailwind `hover:` utilities and Motion `whileHover` count as a state) and `uncontained-stream` (a live or streamed container with no reserved height or containment). New craft checklist areas: **Interaction states** and **Streaming layout**.
- Twelve new stack entries, taking the registry from 53 to 65: `html-in-canvas` (Google Chrome Labs, Apache-2.0), `ns-ui` (MIT, 542 shadcn-compatible components), `easy-3dkit` (MIT, 50+ 3D effects), `volt-ui` (README says MIT; no LICENSE file in the repository), `depthui` (MIT, CSS-3D only), `viberdy-ui` (MIT with a Commons Clause, 181 components in 18 styles), `affectui` (75 free MIT items + 238 Pro), `recordmee-design` (subscription; answers HTTP 402), `fontinlogo`, `awesome-design-stack` (CC0-1.0), `awesome-3d-ai-websites` (MIT) and `recent-design`.
- Two stack practices: **A resting control is half a control** and **Reserve the space before the text arrives**.
- **Verify harness 0.2.0.** Four new checks: `hover-delta`, `layout-shift`, `streaming-container` and `canvas-motion`. A new `--cookie name=value` flag sets a cookie on the target origin before the first load, so a page behind a trust or consent gate (such as a CodeSandbox preview) can still be verified.
- MCP: the ninth tool `list_gates` and the `unslopme://rules/gates` resource. Two structural checks join the MCP engine (`flat-hover-state`, `uncontained-stream`) and two checklist items cover the gates.
- HTTP: `GET /gates` and `GET /api/gates` (one gate with `?id=`, JSON with `?format=json`), and `/health` now counts the gates.
- Site: a **Gates** collection in the rulebook with both gates, their static and runtime ids, thresholds and fixes; the playground runs the two static rules live; the checklist gains three items (18 total).

### Changed

- Versions to 1.3.0 across the packages, the CLI banner, the MCP server and the Claude plugin manifest. The verify harness is 0.2.0.
- The site's reduced-motion block now overrides `.audit-row.is-in`, and the brand and current-page nav links gained a visible hover state, so the site clears the two new gates it now documents.
- `docs/RULES.md` gains a generated "The runtime gates" section and the new rules, checklist areas and stack entries.

### Notes

- Licences were re-checked against each repository and site on 2026-12-16. Volt UI's badge says MIT but the repository has no LICENSE file, so its entry records exactly that; `design.recordmee.com` answered HTTP 402 without a plan, so its entry says the terms could not be verified from outside.

## [1.2.0] - 2026-12-15

### Added

- **The Non-Slop Stack**, a curated registry of 53 motion engines, component and section libraries, typefaces, mockup tools, visual sources and reference galleries in `packages/core/rules/stack-skills.js`. Every entry carries what it is for, a use-when line, an install command, its URL and repository, the licence it arrives under, and the caveat that changes how it may ship.
- Six shelves: `motion` (Motion, Anime.js, Lottie Web, Motion Canvas, Remotion skills, Two.js, Konva, Lume, Manim, Ola, Shifty, TweenJS, Gifenc, Jitter, DialKit, the MotionSites skill), `ui` (shadcn/ui, Cult UI, Magic UI, Animate UI, React Bits, 21st.dev, Oversight Supply templates/sections/components, Recordmee 3D sections, Lounchpad, Toolcraft, Readymag), `fonts` (Fontshare), `mockups` (Shots, Shipframe, Shotbase, Shotreel, premotio), `visuals` (backgrounds.supply, Gradient Lab, the animated background generator, ASCII Magic, DotForge, Isocons, Hugeicons, Neat Icons, Whirrls, Sceneries, Ideogram) and `reference` (Refero, DesignBookmark, profiles.gallery, Vibrant, Inspicado, Slidshift).
- `recommendStack(context)` ranks a shelf against a brief and explains each pick, `listSkillLibraries()` filters the registry, and `stackHintsFor(findings)` turns audit findings into the tool that answers them. Six `STACK_PRACTICES` carry the discipline that makes the list a stack: one motion engine, a still frame for every entrance, one animated library and its licence, self-hosted fonts, framed real captures, and depth from layers.
- Four new craft rules, taking the craft pass from six to ten: `motion-library-reduced-motion` (an imported Motion, GSAP, Anime, Lottie, Three or Lenis animation with no reduced-motion path), `static-hero-no-depth` (a hero media slot filled with an empty div), `generic-placeholder-mockup` (placeholder image services, and browser chrome drawn from divs with no screenshot inside) and `missing-viewport-overflow-guard` (a 1200px-plus fixed container with no `overflow-x` guard). The craft checklist gains **Static UI** and **Layout safety** areas.
- CLI: `unslopme stack [category]` with `--need`, `--framework`, `--limit`, `--query`, `--format terminal|markdown|json`, `--json` and `--no-practices`. `unslopme check` now ends with the stack hints that fit its findings, and `--json` carries them in `stack.hints`.
- MCP: the `recommend_stack` tool and the `unslopme://skills/stack` resource. The eighth tool returns Markdown or JSON with the picks, reasons, licences and caveats.
- HTTP: `GET /stack` and `GET /api/stack` with `?category=&need=&framework=&limit=&format=`, and `POST /api/stack` with a JSON body. `/health` counts the stack entries.
- Site: a **Stack** collection in the rulebook — a filterable directory of all 53 entries with category chips, search, install commands and a copy button per entry.
- 84 new tests: 53 core (registry, recommendation, hints, rendering, the four rules), 15 CLI, 10 MCP and 6 HTTP.

### Changed

- `docs/RULES.md` gains a generated "Craft rules" section and a "The non-slop stack" reference with every shelf, licence and practice.
- Every adapter (Cursor, Claude Code, Windsurf, VS Code Copilot, `AGENTS.md`) names `recommend_stack` and the CLI `stack` command, and states the two licence facts that are easy to get wrong: React Bits and Animate UI are MIT with a Commons Clause, and a closed-source Fontshare family may not be redistributed inside a template.
- The MCP engine keeps its own structural checks for reduced motion and fixed widths, so those two defects are reported by its existing rules rather than duplicated by the new craft pair.

### Notes

- Package names, versions and licences in the registry were checked against npm, PyPI and each repository on 2026-12-15. Beta and alpha lines are marked in the caveat (`lume` 0.3 alpha, `@createjs/tweenjs` 2.0 beta).

## [1.1.0] - 2026-12-15

### Added

- **10-point security and privacy audit** in the core engine: `SECURITY_POINTS`, `runSecurityChecks`, `auditSecurity`, `auditSecurityContext`, `listSecurityPoints`, and `formatSecurityTerminal` / `formatSecurityMarkdown`. Each point reports `fail`, `pass` or `n/a` with evidence, exposure and a fix.
- The ten checks: `missing-privacy-policy`, `frontend-api-key-leak`, `third-party-font-cdn`, `sms-missing-consent`, `supabase-open-rls`, `coppa-age-gate`, `unthrottled-auth-sms`, `missing-spend-cap-hint`, `biometric-consent`, `chatbot-policy-disclaimer`.
- Security findings now join every `auditProject` run and appear in `report.summary.bySource.security` and the new `report.security` block.
- CLI: `unslopme audit --security <path>` prints the 10-point report (terminal, Markdown or JSON), `unslopme check <path>` prints one line per pass including security, and `--no-security` skips the pass.
- MCP: the `audit_security` tool and the `unslopme://rules/security` resource.
- HTTP API: `POST /audit/security` and `POST /api/audit/security`, plus `GET` for bots.
- Source loading reads `.sql`, `.yml`, `.yaml` and `.toml`, so migrations and deploy configs are audited.
- Site: a fifth page `security.html` with a live checker and three presets, a Security mode in the playground, a Security collection in the rulebook, and the security ledger on the overview.
- 100 new tests: 40 core, 18 CLI, 32 MCP, 10 HTTP.

### Changed

- `docs/RULES.md` gains a "Security and privacy" section, generated from the live ruleset.
- Adapter instructions list `audit_security` alongside the other tools.

## [1.0.0] - 2026-12-13

### Added

- Core engine with 20 AI-design-slop indicators, each with detectors, evidence, weighted scoring, and a concrete fix.
- Colour system: 60-30-10 role mapping, seven harmonies, eight curated palettes, WCAG AA contrast checks, and deterministic generation.
- Eight non-split hero architectures with blueprints and self-contained HTML and CSS starters.
- Copy humanizer for forced triads, em-dash crutches, inflated vocabulary, call-centre filler, wordy phrases, and the not-just construction, with safe rewrites.
- Craft checks for primitive 3D characters, WebGL disposal and context loss, audio opt-in, `prefers-reduced-motion`, and canvas accessibility.
- Audit engine returning a structured report with score, grade, findings, palette suggestion, and hero suggestion, plus Markdown and terminal formatters.
- `unslopme` CLI with `init`, `audit`, `copy`, `palette`, and `hero` commands, JSON output, configuration through `.unslopme.json`, and stable exit codes.
- Editor rule sheets for Cursor, Claude, Windsurf, and VS Code Copilot.
- 342 `node --test` tests across the core and CLI packages.

### Notes

- Zero runtime dependencies. Node 18 or newer. ESM only.
- MIT licensed.

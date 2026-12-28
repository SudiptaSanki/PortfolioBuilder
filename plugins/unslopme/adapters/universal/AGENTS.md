# AGENTS.md — UnslopMe for any agent

This file works for Codex, OpenCode, Gemini CLI, Amp, Goose, and any other agent
that reads `AGENTS.md` or a project instruction file. Copy it to the repository
root, or merge the sections you need.

## What this project expects

Every interface must survive one question: **does this look generated?** The
answer is usually "yes" for five repeatable reasons, and each has a fix.

## 1. Hero — never the two-column split

Do not produce a hero with a headline and two buttons on the left and a product
mockup on the right. Choose one of eight architectures:

| # | Architecture | Shape |
| --- | --- | --- |
| 1 | Stage + bottom bar | One full-viewport visual; headline top-left; action in a bar |
| 2 | Oversized top band | `clamp(3rem, 13vw, 12rem)` type, filmstrip underneath |
| 3 | Asymmetric bento | 12-col grid, unequal panels, one bleeding edge |
| 4 | Floating monolith | One wide low panel over three flat bands |
| 5 | Right editorial | Left-bleed panorama; right-aligned copy |
| 6 | Diagonal staircase | Three columns at 0 / 8vh / 16vh offsets |
| 7 | Index-first directory | The hero is a list of real work |
| 8 | Horizontal accordion | One expanded band carries the headline |

One pill badge maximum per page, for real status only. No eyebrow above every
heading. No period at the end of the headline.

## 2. Colour — 60-30-10 with measured contrast

```
--canvas  60%   tinted near-black or a cool tinted neutral (never #000, never #faf6ee)
--surface 30%   raised panels, clearly separate from the canvas
--accent  10%   one action colour, high chroma, outside hue 228-292
--ink           headlines and body, ≥ 4.5:1 on canvas
--muted         secondary copy, ≥ 3:1 on canvas
```

No purple→indigo gradient, no mesh radial-gradient stack, no glow shadows, no
glassmorphism by default. If you generate a palette, measure it: `contrastRatio()`
or the `suggest_palette` tool.

## 3. Type — one face with a point of view

Banned as defaults: Inter, Geist, Space Grotesk, Instrument Serif, Instrument
Sans, JetBrains Mono, Space Mono, Bricolage Grotesque.

Use Switzer, ABC Diatype, PP Mori, Aeonik, GT Walsheim, Apfel Grotezk, Familjen
Grotesk, Aktiv Grotesk. Mono only for code, times and serials (IBM Plex Mono,
Commit Mono, Departure Mono). One scale, ≤ 5 sizes, 52-78ch measure, no blanket
negative tracking, no ALL CAPS subtitles.

## 4. Interface chrome — remove, do not add

No pills everywhere, no `01 / 02 / 03` on every section, no code breadcrumbs, no
fake telemetry, no hairline rule between every row, no 1px box around everything,
no `rgba(255,255,255,0.06)` washes, no squiggles, no ASCII art, no busy 40-node
diagrams, no lorem ipsum, no invented "Trusted by" logos.

## 5. Copy — state, do not announce

Delete staged openers, "not just X but Y", forced triads, one-line closers,
inflated verbs (elevate, leverage, unlock, seamless, harness, empower, transform),
stock AI nouns (tapestry, testament, realm, myriad, holistic, journey), sales
filler, hedging and chatbot residue. CTAs name the action. Sentence case headings.

## 6. Motion, 3D, audio

- Every animation, transform and parallax disabled under
  `prefers-reduced-motion: reduce`.
- UI transitions 120-240ms, reveals 400-700ms, nothing over 1s; pause loops over
  5s.
- 3D characters: scanned humans, wool dolls or photographic subjects — never
  primitive geometric busts.
- Dispose geometry, materials, textures, render targets and the renderer on
  unmount. Clamp DPR to 2. Ship a poster fallback.
- Audio off by default, started by a gesture, mute state persisted.

## 7. Verification before you report done

```
viewports: 1440x900, 390x844, 844x390
overflow:  document.documentElement.scrollWidth <= window.innerWidth
console:   zero errors, zero pageerror
assets:    every img complete && naturalWidth > 0, no empty <svg>
controls:  every button/tab/drawer/modal changes state; Escape closes overlays
a11y:      one h1, landmarks, visible focus, reduced-motion honoured
```

Report the audit score, the findings you fixed, and the ones you accepted with a
reason.

## Tools

```bash
npx @unslopme/cli audit .            # score the tree
npx @unslopme/cli audit . --json     # machine-readable for CI
npx @unslopme/cli copy docs/*.md     # copy check with rewrites
npx @unslopme/cli palette --harmony triadic
npx @unslopme/cli hero --pick
```

With MCP configured: `audit_unslop`, `audit_security`, `check_copy_humanizer`,
`suggest_palette`, `suggest_hero_architecture`, `get_craft_checklist`,
`generate_verify_config`, `recommend_stack`, `list_gates`.

## Stack, not invention

- `npx @unslopme/cli stack [motion|ui|fonts|mockups|visuals|reference]` lists the
  curated stack with install commands, URLs and licences; `--need "..."` ranks it
  against the brief, and `recommend_stack` returns the same picks over MCP.
- One motion engine per page. React Bits, Animate UI and viberdy-dev/ui are MIT
  with a Commons Clause (inside products yes, resale no). Volt UI's README says
  MIT but ships no LICENSE file. Fontshare is free for commercial use but
  closed-source families may not be redistributed inside a template.
- Before shipping, run the three gates: `list_gates` describes them, and
  `npx unslopme-verify --dir dist` measures the hover-delta and zero-CLS
  streaming checks in headless Chromium.

## Non-negotiables

1. Keep every fact, name, number and claim when you rewrite.
2. Commit to a decision per page: one hero, one palette, one typeface.
3. Never ship a page you have not looked at in a browser at three viewports.

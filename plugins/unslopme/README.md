# UnslopMe

Design lint for interfaces that look generated — and a security pass for the
things that cost money when they are missing.

UnslopMe reads your markup, styles, copy and project config, then returns a
score with the exact fix for every finding. It runs in the editor you already
use, from the first draft to the release check.

- **20 AI-slop indicators** — gradients, pill badges, split heroes, default
  canvases, AI type stacks, fake telemetry, and the rest of the list.
- **14 copy rewrite rules** — line-level rewrites that keep every fact.
- **Colour systems** — 60-30-10 palettes with measured WCAG contrast.
- **8 non-split hero architectures** — with working HTML, CSS and Tailwind.
- **Craft checks** - 20 rules: 3D disposal, audio consent, reduced motion, canvas a11y, restraint checks, touch targets, animation libraries with no reduced-motion path, empty hero media slots, placeholder mockups, fixed-width overflow, controls with no visible hover or focus state, and streamed containers with no reserved space.
- **The Non-Slop Stack** — 65 curated motion engines, component libraries, typefaces, mockup tools, visual sources and reference galleries, each with its install command, URL, licence and caveat.
- **10-point security and privacy audit** — privacy policy, keys in the bundle,
  SMS consent, row-level security, children's data, OTP rate limits, spending
  caps, biometric consent, AI chat disclaimers, third-party font CDNs.

Zero runtime dependencies. Node 18 or newer. MIT.

## Live

Docs, playground, security audit and stack directory: **https://qhnmlk.csb.app/** ·
editor `https://codesandbox.io/s/qhnmlk`. The site is `site/` — see
[`site/README.md`](site/README.md). Each deploy creates a new sandbox id; this is
the current one.

## Packages

| Package | What it does |
| --- | --- |
| [`packages/core`](packages/core/README.md) | Ruleset and audit engine: `auditProject`, `auditSecurity`, palette generator, hero blueprints, copy humanizer, the 10 security points, the 65-entry stack registry and `recommendStack` |
| [`packages/cli`](packages/cli/README.md) | `npx unslopme` with `init`, `audit`, `audit --security`, `check`, `copy`, `palette`, `hero`, `stack` |
| [`packages/mcp`](packages/mcp/README.md) | Model Context Protocol server: nine tools over stdio, including `audit_security`, `recommend_stack` and `list_gates` |
| [`packages/server`](packages/server/README.md) | Zero-dependency HTTP and bot API, including `POST /audit/security` and `/stack` |
| [`packages/verify-harness`](packages/verify-harness/README.md) | Headless browser verification at three viewports |
| [`adapters/`](adapters/README.md) | Cursor, Claude Code, Windsurf, VS Code, a universal `AGENTS.md`, MCP configs, GitHub Actions |
| [`site/`](site/README.md) | The docs and playground site |

## Try it

```bash
npx unslopme check .                 # design, copy, craft and security in one screen
npx unslopme audit src/              # the craft score with every finding and fix
npx unslopme audit --security src/   # the 10-point security and privacy audit
npx unslopme copy src/copy.md --fix  # prose, rewritten
npx unslopme palette --seed "#14B8A6"
npx unslopme hero --pick bento-mosaic
npx unslopme stack motion             # the curated shelf, with licences
npx unslopme stack ui --need "pricing section for a fintech"
```

In code:

```js
import { auditProject, auditSecurity } from '@unslopme/core';

const report = await auditProject('./dist');
console.log(report.score, report.grade, report.security.failedIds);

const security = await auditSecurity('./apps/web');
console.log(security.score, security.summary);
```

## The non-slop stack

Before inventing a component, an animation, a face or a mockup, take the curated
one. `unslopme stack [motion|ui|fonts|mockups|visuals|reference]` prints every
entry with its install command, URL, licence and caveat; `--need "..."` ranks
the shelf against a brief and explains each pick. The same data is one call away
as `recommend_stack` over MCP and `GET /stack` over HTTP.

| Shelf | Entries | Examples |
| - | - | - |
| `motion` | 17 | Motion, Anime.js, Lottie Web, Motion Canvas, Konva, Lume, Manim, Jitter |
| `ui` | 20 | shadcn/ui, Cult UI, Magic UI, Animate UI, React Bits, 21st.dev, ns-ui, affectUI |
| `fonts` | 2 | Fontshare — free for commercial use, self-hosted WOFF2 — and Font In Logo for identification |
| `mockups` | 5 | Shots, Shipframe, Shotbase, Shotreel, premotio |
| `visuals` | 12 | backgrounds.supply, Gradient Lab, ASCII Magic, DotForge, Isocons, Hugeicons |
| `reference` | 9 | Refero, DesignBookmark, profiles.gallery, Vibrant, Inspicado, Slidshift, Recent, awesome-design-stack, awesome-3d-ai-websites |

Four licence facts are recorded because they change what a project may ship:

- **React Bits, Animate UI and viberdy-dev/ui are MIT with a Commons Clause.**
  Use them inside a product; do not resell the components themselves.
- **Volt UI states MIT in its README badge, but the repository ships no LICENSE
  file**, so a redistribution audit needs the file before the components ship.
- **Fontshare is free for commercial use, but a closed-source family may not be
  redistributed.** Self-host the WOFF2 for your own site; a template you hand on
  must not bundle the font files.
- **Remotion's skills repository carries no licence file** and the renderer has
  its own commercial terms, so read both before a commercial render.

## The security audit

Ten checks, each answering **fail**, **pass** or **not applicable** — a static
marketing page has no SMS endpoint to throttle, and the report says so instead
of showing a green tick.

| # | Check | What it catches |
| - | - | - |
| 1 | `missing-privacy-policy` | A form, account, analytics or payment with no reachable privacy policy |
| 2 | `frontend-api-key-leak` | Gemini, OpenAI, Stripe, GitHub, Slack or AWS keys, private key blocks, and secrets behind `NEXT_PUBLIC_`/`VITE_` prefixes |
| 3 | `third-party-font-cdn` | `fonts.googleapis.com`, `fonts.gstatic.com`, Typekit and friends instead of self-hosted WOFF2 |
| 4 | `sms-missing-consent` | A phone or OTP field with no TCPA-style consent language |
| 5 | `supabase-open-rls` | A Supabase client with no `enable row level security` or `create policy` anywhere |
| 6 | `coppa-age-gate` | A children's product collecting data with no age gate or parental consent |
| 7 | `unthrottled-auth-sms` | A route that sends or verifies codes with no rate limit (SMS pumping) |
| 8 | `missing-spend-cap-hint` | A deploy config with no budget, usage cap or rate limit noted |
| 9 | `biometric-consent` | A camera or face scan with no consent notice, retention statement or written release |
| 10 | `chatbot-policy-disclaimer` | An AI chat widget with no "answers may be inaccurate" notice and no policy link |

Every point carries the exposure if it ships and the fix that clears it. The
full text is in [`docs/RULES.md`](docs/RULES.md), and the site's rulebook has a
security collection that runs the same ten checks in the browser.

## How a score works

Every audit starts at 100 and subtracts a weighted penalty per finding. A single
hit costs 60% of the rule weight, each repeat adds 18% up to a 150% cap. Grades
run A+ (97) to F. The default pass mark is 85; the security report passes only
when no applicable check fails.

## The runtime gates

Three gates (v1.4.0) pair static rules with measurements in headless Chromium.
The **Hover-Delta Gate** (1.3.0) hovers each button, link and card, then
focuses it, and fails a control that looks identical at rest and under the
pointer (inspired by ns-ui's Playwright gate). The **Zero-CLS Streaming &
Reduced-Motion Gate** (1.3.0) reads layout-shift entries, inspects live
containers for reserved space, and counts canvas frames under emulated reduced
motion (inspired by affectUI's streaming guide and easy-3dkit's 3D kit).

The **Radical Restraint & CSSOM Craft Gate** (1.4.0) adds eight static rules
and six runtime checks:

- **Radical Restraint / anti-HUD** — `fake-hud-telemetry` (coordinates,
  bearings, `MODE // DUSK`, `FIG. 01`, `01 / 06`, local-clock stamps),
  `hud-stat-strip` (four or more numeric KPI tiles in the hero),
  `pill-wall-cluster` (five or more pills or a hero button cluster) and
  `allcaps-eyebrow`.
- **ui-skills.com CSSOM craft** — `hover-outside-hover-media` (static) and
  `hover-media-query` (runtime CSSOM), `ease-in-motion` (static) and
  `ease-in-transition` (runtime CSSOM, also catches `scale(0)`),
  `dialog-missing-overscroll` (static) and `dialog-overscroll` (runtime CSSOM).
- **Live feedback & timing** — `transition-timing` (runtime CSSOM: state
  transitions stay at or under 700ms with delays under 250ms) and
  `active-feedback` (a real pointer holds each sampled control down and
  compares its pressed computed style with its hovered state, so a control
  with only a hover state is caught; the Hover-Delta, focus-visible and
  dead-control checks already cover hover, keyboard focus and click).
- **Touch & reduced-motion** — `touch-target-undersized` (static) and
  `touch-targets` (runtime, 44×44px minimum on every visible control), with the
  existing `reduced-motion` / `canvas-motion` checks guarding the motion.

```bash
npx unslopme audit src/              # static rules, now 20 craft checks
npx unslopme-verify --dir dist/      # the runtime checks at three viewports
npx unslopme stack ui --need "agent chat streaming"
```

Over MCP: `list_gates` and the `unslopme://rules/gates` resource. Over HTTP:
`GET /gates`. The precise thresholds are in [`docs/RULES.md`](docs/RULES.md#the-runtime-gates).

### Clone X-Ray bridge

[`tools/clone-xray/extract.mjs`](../../tools/clone-xray/extract.mjs) writes
`tokens.json`, `hover-effects.json`, `animations.json` (including its
`cssSignals`: hover-rule wrapping, ease-in, scale(0), reduced-motion),
`blueprint.json` (with `audit.flags`: `allcaps-eyebrows`, `decorative-numbering`,
`arrow-spam`, `hover-outside-hover-media`, `ease-in-opens`, `scale-zero`,
`images-missing-aspect-ratio`, plus `controlsUnder44`) and a `spec.json`.
UnslopMe v1.4.0 reads those findings as its own rule ids, so the rebuild you
write from the X-ray is gated on exactly what the X-ray flagged. The full
mapping and the extract → rebuild → audit → verify loop is in
[`docs/CLONE-XRAY.md`](docs/CLONE-XRAY.md).

## Verification

- **664 tests** with `npm test` (20 of them cover the v1.4.0 rules and gate),
  plus 17 browser tests in `packages/verify-harness` (`node --test
  packages/verify-harness/test`), which need Playwright or Puppeteer with a
  Chromium build.
- The site passes three viewports (1440×900, 390×844, 844×390) with 0px
  horizontal overflow and no app console errors, locally and on the live
  `csb.app` deployment. The Stack collection was driven end to end: 65 cards,
  seven category chips, search, a card copy, and `End` on the tab strip.

## Licence and credits

MIT. The 20 indicators follow Charles Liu's list of AI design tells; the security
audit follows his 10-point app security and privacy checklist. Copy rules derive
from [blader/humanizer](https://github.com/blader/humanizer) under MIT. The unslop
method is by [Damir Sokolovsky](https://x.com/heydamir) under CC BY 4.0.

# Clone X-Ray → UnslopMe v1.4.0 bridge

[`tools/clone-xray/extract.mjs`](../../../tools/clone-xray/extract.mjs) puts a live
website under an X-ray: one command walks the page in headless Chromium and writes
the design system, hover recipes, keyframes, scroll choreography, a section
blueprint, an anti-slop audit, a `REPORT.md` and a self-contained `viewer.html`.
UnslopMe v1.4.0 is the other half of the loop — the gate that reads the rebuild
you write from those blueprints and refuses to pass the same defects.

Clone X-Ray extracts *mechanics for study*. A rebuild replaces every name, logo,
line of copy, photograph, font file and trademark with original or copyright-free
material. UnslopMe audits the original rebuild, not the source site.

## One loop

```bash
# 1 — Extract the reference (blueprints, tokens, motion, audit flags)
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
node tools/clone-xray/extract.mjs https://example.csb.app/ \
  --out tools/clone-xray/demo-example --name example

# 2 — Read REPORT.md + spec.json, then rebuild with original assets

# 3 — Static audit of the rebuild source (craft rules + the 8 new v1.4.0 rules)
npx unslopme audit src/ --json --report unslop.json

# 4 — Runtime audit of the built page (CSSOM + touch targets + the 3 gates)
npx unslopme-verify --url https://your-rebuild.csb.app/ --json
```

Step 4 runs the **Radical Restraint & CSSOM Craft Gate** (`restraint-cssom`)
alongside the Hover-Delta and Zero-CLS gates. A page passes only when every
runtime check of every gate passes at all three viewports.

## What Clone X-Ray writes, and where UnslopMe v1.4.0 reads it

| Clone X-Ray output | What it holds | UnslopMe v1.4.0 rule / check |
| --- | --- | --- |
| `blueprint.json → audit.flags.allcaps-eyebrows` | Uppercase ≤15px labels outside links and buttons | static `allcaps-eyebrow` |
| `blueprint.json → audit.flags.decorative-numbering` | Pure `01` / `(02)` markers and zero-padded `01 — Label` prefixes | slop indicator `section-numbering` + static `hud-stat-strip` |
| `blueprint.json → audit.flags.arrow-spam` | `→ ↗ ⇒` in link and button labels, and in visible text | copy-humanizer arrow checks |
| `blueprint.json → audit.flags.hover-outside-hover-media` | `:hover` rules outside `@media (hover: hover)` | static `hover-outside-hover-media` + runtime `hover-media-query` |
| `blueprint.json → audit.flags.ease-in-opens` | `ease-in` transitions and ease-in-like cubic-béziers on opens | static `ease-in-motion` + runtime `ease-in-transition` |
| `blueprint.json → audit.flags.scale-zero` | `scale(0)` starts (axis-only `scaleX(0)` reveals are not flagged) | static `ease-in-motion` + runtime `ease-in-transition` |
| `blueprint.json → info.controlsUnder44` | Interactive controls measuring under 44×44px | static `touch-target-undersized` + runtime `touch-targets` |
| `blueprint.json → audit.flags.images-missing-aspect-ratio` | Rendered vs intrinsic ratio drift / no `aspect-ratio` | Zero-CLS gate (`layout-shift`) |
| `blueprint.json → audit.flags.scroll-trap` | Page locked with no scrollable height | layout checks |
| `animations.json → cssSignals` (hover-rule wrapping, ease-in, scale(0), reduced-motion / focus-visible / tap-highlight / text-wrap / tabular-nums counts) | CSSOM-level inventory of the reference | same CSSOM checks as above, so a rebuild can match the good counts and drop the bad ones |
| `animations.json → keyframes` + `scrollChoreography` | `@keyframes`, transitions and scroll-driven transforms | reduced-motion gate (`reduced-motion`, `canvas-motion`) |
| `tokens.json → contrast` | WCAG contrast table for every ink and accent token | runtime `contrast` |
| `tokens.json → radii + concentric check`, `shadows`, `typography` | Shape, elevation and type roles | design system inputs — not rule ids |
| `blueprint.json → regions[]` | Section kinds, CTAs, media, layout widths | hero architecture and layout review |
| `spec.json → rebuildPrompt` | Copy-ready original-rebrand brief | working prompt; run the rebuild, then audit it |

### Rule ids added for this bridge in v1.4.0

| Rule id | Kind | Fires when |
| --- | --- | --- |
| `fake-hud-telemetry` | static | Coordinates, bearings, `MODE // DUSK` strings, `FIG. 01`, `01 / 06` chips, local-clock stamps or `LAT/LON` appear as interface chrome |
| `hud-stat-strip` | static | Four or more numeric stat tiles sit inside the hero |
| `pill-wall-cluster` | static | Five or more pill/chip/badge elements, or a cluster of pill buttons, stack in the hero |
| `allcaps-eyebrow` | static | An eyebrow/kicker/overline element is set in full capitals |
| `hover-outside-hover-media` | static | A `:hover` rule is not inside `@media (hover: hover)` |
| `ease-in-motion` | static | `ease-in` timing or a `scale(0)` start appears in transition/animation/transform |
| `dialog-missing-overscroll` | static | A dialog/drawer exists with no `overscroll-behavior: contain` anywhere in the styles |
| `touch-target-undersized` | static | A button/tab selector has an explicit width or height under 44px |
| `touch-targets` | runtime | Any visible button, tab, input, summary or nav link measures under 44×44px |
| `hover-media-query` | runtime | The live CSSOM contains a `:hover` rule outside a hover-capable media query |
| `ease-in-transition` | runtime | The live CSSOM declares `ease-in` timing or `scale(0)` |
| `dialog-overscroll` | runtime | A dialog/drawer is on the page and no dialog-ish rule carries `overscroll-behavior: contain` |
| `transition-timing` | runtime | The live CSSOM runs a state transition past 700ms or delays it past 250ms |
| `active-feedback` | runtime | A pressed control looks identical to its hovered state (no `:active` feedback) |

Clone X-Ray and UnslopMe v1.4.0 therefore agree on the same vocabulary: what
the X-ray flags on the reference is either fixed in the rebuild (radical
restraint, hover wrapping, ease-out opens, containment, 44px targets) or
deliberately kept with a documented reason. The `restraint-cssom` gate collects
all eight static rules and all four runtime checks into one verdict.

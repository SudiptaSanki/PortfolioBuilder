---
name: unslopme
description: Review and build interfaces that do not read as AI-generated. Use when generating or reviewing any HTML, CSS, JSX/TSX, Vue, Svelte or Astro markup, a hero section, a colour system, typography, marketing copy, a 3D scene or an audio bed — and whenever a page must pass a "does this look generated?" review.
license: MIT
metadata:
  version: "1.4.0"
  homepage: https://github.com/unslopme/unslopme
---

# UnslopMe

Most generated pages fail for the same five reasons: a two-column hero, a purple
gradient, the same three fonts, a three-card feature row, and copy that announces
instead of states. This skill finds those and replaces them with a decision.

## How to work

1. **Audit before you build.** If the UnslopMe MCP server is available, call
   `audit_unslop` with the file, directory or code. If not, run
   `npx @unslopme/cli audit <path>`. Read the findings top-down: high severity
   first, then medium, then low.
2. **Fix in this order:** layout → colour → type → chrome → copy → motion.
   Changing the palette before the hero leaves you with a repainted template.
3. **Generate with the tools, not from memory.** `suggest_palette` for colour,
   `suggest_hero_architecture` for the hero, `get_craft_checklist` before a 3D or
   audio build, `generate_verify_config` before calling anything done.
4. **Re-audit.** Report the before and after score and list what remains, with
   the reason each remaining item was accepted.

## Non-negotiables

### Hero
- Never a two-column split (copy left, image right). Use one of eight
  architectures: stage + bottom bar, oversized top band over a filmstrip,
  asymmetric bento mosaic, centred floating monolith, right editorial with a
  left-bleed panorama, stepped diagonal staircase, index-first directory,
  horizontal accordion bands.
- At most one pill badge, only for real status. No eyebrow above every heading.
  No period at the end of the headline.

### Colour
- 60% canvas, 30% surfaces, 10% action, all named as variables.
- No `#000000` canvas, no warm cream canvas, no indigo/violet accent (H 228-292),
  no purple→indigo gradient, no mesh gradient behind a hero, no glow shadows.
- Measure contrast: ≥ 4.5:1 body, ≥ 3:1 large text, on the actual surface.

### Type
- Banned as defaults: Inter, Geist, Space Grotesk, Instrument Serif/Sans,
  JetBrains Mono, Space Mono, Bricolage Grotesque.
- One family with a point of view, one scale, ≤ 5 sizes, measure 52-78ch.
- No blanket negative tracking, no ALL CAPS subtitles, no mono labels on
  non-technical pages.

### Chrome
- No pills everywhere, no `01 / 02 / 03` on every section, no code breadcrumbs,
  no fake telemetry, no hairline between every row, no 1px box around everything,
  no opacity washes, no squiggles, no ASCII filler, no lorem ipsum, no invented
  "Trusted by" logos.

### Copy
- Start with the fact. No "In today's fast-paced world", no "not just X but Y",
  no forced triads, no one-line closers, no inflated verbs (elevate, leverage,
  unlock, seamless, harness, empower), no stock AI nouns (tapestry, testament,
  realm, myriad, holistic, journey), no chatbot residue.
- CTAs name the action.

### Motion, 3D, audio
- Every effect disabled under `prefers-reduced-motion: reduce`; loops over 5s
  need a pause control.
- 3D characters are scanned humans, wool dolls or photographic subjects — never
  primitives. Dispose GPU resources, clamp DPR to 2, ship a poster fallback.
- Audio off by default, started by a gesture, mute state persisted.

### Verify
- 1440×900, 390×844, 844×390: 0px overflow, zero console errors, no broken
  images, no empty SVGs, working controls, Escape closes overlays, visible focus.

## MCP tools

| Tool | Use it for |
| --- | --- |
| `audit_unslop` | Score code or a directory against 20 indicators + 15 structural checks |
| `audit_security` | The 10-point security and privacy audit: privacy policy, keys in the bundle, SMS consent, Supabase row-level security, children's data, OTP rate limits, spending caps, biometric consent, AI chat disclaimers |
| `check_copy_humanizer` | Find and rewrite AI-sounding copy |
| `suggest_palette` | A measured 60-30-10 palette from 8 moods × 7 harmonies |
| `suggest_hero_architecture` | One of 8 non-split heroes with HTML/CSS/Tailwind |
| `get_craft_checklist` | 2D, 3D, audio, motion and verification checklists |
| `generate_verify_config` | A JSON config + Playwright runner for three viewports |
| `recommend_stack` | Curated motion engines, component libraries, typefaces, mockup tools, visual sources and reference galleries, with licences |
| `list_gates` | The Hover-Delta and Zero-CLS Streaming & Reduced-Motion gates, with their static rule ids, runtime checks, thresholds and fixes |

## Stack

Before inventing a component, an animation or a mockup, ask for the curated one.
`recommend_stack` (or `npx @unslopme/cli stack <shelf>`) returns six shelves:
motion engines (Motion, Anime.js, Lottie, Motion Canvas, Konva, Lume, Manim),
UI component and section libraries (shadcn/ui, Cult UI, Magic UI, Animate UI,
React Bits, 21st.dev), typefaces (Fontshare, self-hosted WOFF2), mockup tools
(Shots, Shipframe, Shotbase, Shotreel), visual sources (backgrounds.supply,
ASCII Magic, Isocons, Hugeicons, DotForge) and reference galleries (Refero,
DesignBookmark, profiles.gallery, Vibrant, Inspicado).

Three facts decide what may ship:

- **React Bits and Animate UI are MIT with a Commons Clause.** Use them inside a
  product; never resell the components themselves as a pack.
- **Fontshare is free for commercial use, but a closed-source family may not be
  redistributed.** Self-host the WOFF2 for the site you are building; do not
  bundle the font files inside a template you hand on.
- **One motion engine per page.** Two engines mean two loops, two cleanup paths
  and a doubled bundle. Read `prefers-reduced-motion` through the engine's own
  hook, not only through CSS.

## When to stop

UnslopMe is a craft pass, not a rewrite. Keep every fact, name, number and claim.
If a rule conflicts with the brand's own established system, the brand wins —
record why in the review.
## v1.4.0 Restraint & Runtime Gates

Run `list_gates` before shipping to verify all three runtime gates:

- **`hover-delta`**: interactive controls must show visible hover or focus-visible delta.
- **`zero-cls-streaming`**: keep load CLS under 0.1 with reserved container space.
- **`restraint-cssom`**: enforce 44px minimum touch targets, guard hover styles behind `@media (hover: hover)`, avoid `ease-in` on UI transitions, and set `overscroll-behavior: contain` on scrollable overlays and drawers.

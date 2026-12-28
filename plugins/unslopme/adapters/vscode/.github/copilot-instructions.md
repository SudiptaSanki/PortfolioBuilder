# Copilot instructions — UnslopMe

This repository follows the UnslopMe craft standard. Generated code that ignores
it will be rejected in review.

## Layout

- Do not write a two-column hero (text left, image right). Pick one of: stage
  with bottom bar, oversized top band over a filmstrip, asymmetric bento mosaic,
  centred floating monolith, right editorial with left-bleed panorama, stepped
  diagonal staircase, index-first directory, horizontal accordion bands.
- Vary section rhythm: alternate dense bands with open space. Do not stack three
  identical picture-above-text cards.
- No horizontal overflow at 390px. Use `min(100% - 2rem, 1200px)` containers and
  `100svh` rather than `100vh` for full-height sections.

## Colour

- 60% canvas, 30% surfaces, 10% action, defined once as CSS variables.
- Never `#000`, `#09090b` or warm cream (`#faf6ee`) as the canvas.
- Never an indigo/violet accent (hue 228-292) or a purple→indigo gradient.
- No mesh gradient backdrops, no glow shadows, no glassmorphism by default.
- Body text ≥ 4.5:1 contrast on its real surface; large text ≥ 3:1.

## Type

- Do not use Inter, Geist, Space Grotesk, Instrument Serif, JetBrains Mono or
  Space Mono as the default typeface stack.
- One family, one modular scale, at most five sizes, 52-78ch measure.
- Sentence case headings; no ALL CAPS subtitles; no tracked-out eyebrows on every
  section.

## Components

- Model every state: rest, hover, active, focus-visible, disabled, loading,
  empty, error.
- Never remove focus outlines without a replacement.
- Prefer spacing and elevation over 1px borders around every element.
- Keep one accent colour for actions; do not tint six different things.

## Copy

- Begin with the fact. Cut "In today's fast-paced world", "not just X but Y",
  forced triads, one-line closers, inflated verbs (elevate, leverage, unlock,
  seamless), stock AI nouns (tapestry, testament, realm, myriad) and chatbot
  residue.
- CTAs name the action: "Book a table", "See the programme".
- No lorem ipsum, no placeholder brand names, no invented statistics.

## Motion and 3D

- Wrap every animation and transform in a `prefers-reduced-motion: reduce`
  guard.
- UI transitions 120-240ms; reveals 400-700ms; nothing over 1s.
- 3D characters must be scanned humans, wool dolls or photography — no primitive
  geometric busts. Dispose geometry, materials and textures on unmount; clamp
  device pixel ratio to 2; ship a poster fallback.
- Audio off by default, started by a gesture, mute state persisted.

## Stack, not invention

- Before adding motion, a component library, a typeface or a mockup, check the
  curated shelf: `npx @unslopme/cli stack <motion|ui|fonts|mockups|visuals|reference>`
  or the `recommend_stack` MCP tool.
- One motion engine per page, and the reduced-motion path comes from that
  engine's own hook.
- React Bits and Animate UI are MIT with a Commons Clause — usable in a product,
  not resellable as a component pack.
- Self-host Fontshare WOFF2 from your own domain.

## Definition of done

- `npx @unslopme/cli audit .` scores ≥ 85 with no high-severity findings.
- Zero console errors and zero broken images at 1440×900, 390×844 and 844×390.
- Keyboard reachable in DOM order with a visible focus ring at every stop.
## v1.4.0 Restraint & Runtime Gates

Run `list_gates` before shipping to verify all three runtime gates:

- **`hover-delta`**: interactive controls must show visible hover or focus-visible delta.
- **`zero-cls-streaming`**: keep load CLS under 0.1 with reserved container space.
- **`restraint-cssom`**: enforce 44px minimum touch targets, guard hover styles behind `@media (hover: hover)`, avoid `ease-in` on UI transitions, and set `overscroll-behavior: contain` on scrollable overlays and drawers.

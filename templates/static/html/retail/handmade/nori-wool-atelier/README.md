# Nori & Co. — Wool Atelier

A four-page, zero-build template for a needle-felting atelier in Tromsø. Static HTML, one shared stylesheet per page, ES modules, Three.js r160 vendored locally. No framework, no bundler.

**Live:** https://htn52h.csb.app/ · **Editor:** https://codesandbox.io/s/htn52h

## Pages

| Page | What it carries |
| --- | --- |
| `index.html` | Four-band full-width stacked horizontal accordion hero (01 Felted Snowman / 02 Ribbon Gift Box / 03 Pine Ornament / 04 Knit Stocking), a full-bleed Three.js r160 tableau of a felted snowman, wrapped parcels, felt pines and a string of brass lights, a scroll-poured edition gauge with a live countdown, toasts, and a Web Audio music-box toggle. |
| `editions.html` | Sixteen background-less transparent SVG cut-outs on dark felt stages — ornaments, gifts, garlands and stockings — with category chips, two range sliders, pagination, skeleton loading, an empty state, breadcrumbs, and a detail sheet that becomes a bottom sheet on a phone. |
| `craft.html` | A 6 × 10 dye-bath / needle-density heat map with keyboard navigation and a read-out panel, an ASCII knit-stitch chart with a reveal slider, twin wool-doll eyes that follow the pointer and blink, fibre tooltips, a batch-card popover, and a five-stage carousel. |
| `commission.html` | Three-step gated stepper (object → fibre & palette → details), toggle switches, a live estimate, a validated form with inline errors and a logged confirmation, and a single-open FAQ accordion. |

## Palette

| Token | Value | Role |
| --- | --- | --- |
| Deep Spruce | `#071E19` | ground, every dark band |
| Frost Alabaster | `#F3F6FA` | alternating light band, type on dark |
| Holly Crimson | `#E11D48` | primary CTA, gauge, accents |
| Gold Foil | `#F59E0B` | secondary CTA, foil display words, lights |

Cream, bone, terracotta and warm off-whites are absent by design.

## Type

- **Switzer** (Indian Type Foundry, Fontshare free licence) — 400 / 500 / 600 / 700
- **Commit Mono** (Eigil Nikolajsen, SIL OFL 1.1) — 400 / 700

Both are self-hosted and inlined as `data:` URIs in `assets/css/fonts.css`, so the static build carries its own type.

## The 3D tableau

`assets/js/stage.js` builds the whole scene in code — no models, no textures on disk:

- Every felt form is a displaced sphere (`lump()`), the surface carries a generated fibre bump map and a mottled colour map, and a halo of ~2,000 loose fibre points sits over each silhouette.
- The snowman is one felted body, a lathed birch carrot, a collar of 30 knitted ribs with two hanging tails, three stitched gold buttons, two twig arms, and a felted beanie with a pom.
- Parcels are rounded extruded boxes with crossed ribbon bands, stitched bows and tails; the pines are noise-displaced cone tiers; the lights are a catenary with instanced emissive bulbs and three real point lights.
- Drag orbits, scroll leans the camera in, the loop pauses off-screen, and `prefers-reduced-motion` renders one honest frame.

## Audio

`assets/js/site.js` carries a small synthesised music box: an original 6/8 lullaby on a triangle/sine celesta with noise sleigh bells, a feedback delay and a compressor. Off until a hand asks for it; nothing autoplays; it never blocks the page.

## Structure

```
nori-wool-atelier/
  index.html  editions.html  craft.html  commission.html
  sandbox.config.json        { "template": "static" }
  assets/
    css/  fonts.css  styles.css  index.css  editions.css  craft.css  commission.css
    js/   site.js  home.js  stage.js  editions.js  craft.js  commission.js
    vendor/three.module.js   r160
```

Deployed to `csb.app` through the static Define API (no `package.json`, no bundler), verified in headless Chromium at `1440×900`, `390×844` and `844×390` with zero horizontal overflow on all four pages.

## Controls worth clicking

Accordion bands (hover, click, arrow keys, Home/End) · music-box toggles (nav + stage) · reset view · edition chips · two sliders · pagination · skeleton on every filter change · empty state reset · product sheet (click, Escape, backdrop, focus trap) · heat-map cells (click + arrows) · chart reveal slider, replay, copy · eyes (pointer + blink) · batch popover · carousel (arrows, dots, swipe, arrow keys) · stepper gating and validation · toggle switches · accordion · workshop shortcut.

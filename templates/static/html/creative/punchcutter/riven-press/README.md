# Riven Press — type-casting & letterpress foundry

A four-page, zero-build template for a working metal type foundry and letterpress floor.
Static HTML, one stylesheet, ES modules; Three.js r160 vendored locally. No framework, no bundler.

**Live:** https://f52z5q.csb.app/ · **Editor:** https://codesandbox.io/s/f52z5q

## Pages

| Page | What it carries |
| --- | --- |
| `index.html` | Centered floating monolith over a full-bleed Three.js cylinder press with floating cast type. Pour-scroll impression gauge, platen-clack Web Audio toggle, toasts, press-floor ledger, interactive impression setter, live editions. |
| `specimens.html` | Sixteen transparent cut-out SVG sorts (no backgrounds, drawn in isometric), chase and ink-roller plates, search + chips + two range sliders, pagination, skeleton loading, empty-drawer state, breadcrumbs, specimen modal / mobile bottom sheet. |
| `ink.html` | 8 × 12 ink-density heat map with keyboard navigation, ASCII woodcut R with a reveal slider, a pointer-following loupe whose pupils track the hand, batch-card popover, tooltips, swatch carousel. |
| `edition.html` | 3-step commission stepper with gating, toggle switches, accordion, fully validated form, live estimate summary and a logged-commission state. |

## Palette

| Token | Value | Role |
| --- | --- | --- |
| Deep Charcoal Slate | `#0E1117` | ground |
| Paper Mist | `#F1F5F9` | alternating band, type on dark |
| Crimson | `#E11D48` | primary CTA, gauge, impression |
| Cobalt | `#2563EB` | secondary CTA, links, ink rollers |

Cream and terracotta are absent by design.

## Type

- **Switzer** (Indian Type Foundry, Fontshare free licence) — 400/500/600/700
- **Commit Mono** (Eigil Nikolajsen, SIL OFL 1.1) — 400/600/700

Both are self-hosted and inlined as `data:` URIs in `assets/fonts.css`, so the static build stays self-contained on `csb.app`.

## Structure

```
riven-press/
  index.html  specimens.html  ink.html  edition.html
  sandbox.config.json        { "template": "static" }
  assets/
    css/main.css
    fonts.css                data-URI @font-face
    js/site.js               header, drawer, toasts, platen audio
    js/press.js              Three.js r160 press floor
    js/index.js              impression setter, gauge, pull-sheet
    js/specimens.js          case data, cut-out sorts, filters, sheet
    js/ink.js                heat map, ASCII, loupe, popover, carousel
    js/edition.js            stepper, switches, accordion, validation
    vendor/three.module.js   three r160 (MIT)
```

## Craft notes

- No left/right hero split anywhere; the hero is a centered monolith floating over a full-bleed scene.
- Zero horizontal overflow at 1440 × 900, 390 × 844 and 844 × 390 (verified in headless Chromium).
- Every control is wired: filters, pagination, sliders, modal/bottom sheet, popover, carousel, toggles, accordion, stepper validation, toasts, drawer (Escape + resize), audio toggle.
- `prefers-reduced-motion` stops the 3D loop (single composed frame), the loupe drift, the ASCII replay and the toast animation.
- Type blocks are generated as inline SVG from a data model — no raster, no external images.
- Three.js is vendored so the template works offline; the scene is transparent over the CSS slate ground.

## Run locally

Any static server, for example:

```sh
python3 -m http.server 8000
```

then open `http://localhost:8000/`.

## Credits

Fictional foundry. Copy, cast numbers and press data are invented for the template.
Three.js © three.js authors, MIT. Switzer © Indian Type Foundry. Commit Mono © Eigil Nikolajsen.

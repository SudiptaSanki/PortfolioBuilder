# Vespera Atelier

A four-page template for a small rangefinder workshop in Trieste. Carbon obsidian,
cool silver, electric violet and acid lime; Switzer and Commit Mono, both embedded
as WOFF2 data URIs, so the site makes no font requests.

**Live:** https://fjpv46.csb.app/
**Editor:** https://codesandbox.io/s/fjpv46

## Pages

| Page | What it holds |
| --- | --- |
| `index.html` | Interactive vertical curtain wipe (`clip-path` split of optical blueprint vs finished body), a background-less cutout camera that scroll-explodes into five assemblies, a pour-scroll exposure gauge with a live iris, toasts and a Web Audio leaf-shutter click. |
| `optics.html` | Sixteen hand-drawn, background-less SVG cutouts: six lenses, four shutters, three finders and three service modules. Chips, two range sliders, skeleton loading, pagination, empty state, breadcrumbs, and a modal that becomes a bottom sheet under 860 px. |
| `lab.html` | MTF / vignetting heat map with a 216-cell matrix and readout, a depth-of-field plot drawn in ASCII and revealed on scroll, twin rangefinder viewfinders that track the pointer (the split-image patch coincides at centre), popover, tooltip and a five-slide film-report carousel. |
| `commission.html` | Three-step stepper (body, optics, engraving + contact), finish and lens choices, toggle switches, a validated form with a success reference, a live summary, and an accordion FAQ. |

## Palette

| Role | Value |
| --- | --- |
| Ground | Carbon Obsidian `#0D1117` |
| Alternating band | Cool Silver `#EEF2F6` |
| Primary | Electric Violet `#8B5CF6` |
| Secondary | Acid Lime `#A3E635` |

No warm cream, no terracotta, no pure black.

## Structure

```
index.html · optics.html · lab.html · commission.html
sandbox.config.json        {"template":"static"}
assets/
  fonts.css                Switzer 400/600/700/800 + Commit Mono 400, inlined
  css/base.css             tokens, type, buttons, header, drawer, footer, toasts, crumbs
  css/index.css            hero wipe, explode, pour, shelf, bench, CTA
  css/optics.css           toolbar, filters, card grid, skeleton, empty, pager, sheet
  css/lab.css              heat map, ASCII terminal, viewfinders, popover, carousel
  css/commission.css       stepper, choices, switches, form, summary, accordion
  js/site.js               drawer, Web Audio shutter, toasts, reveal, clock
  js/art.js                rangefinder drawing (finished + blueprint + exploded + minis)
  js/index.js              wipe drag/keyboard, scroll explode, pour gauge, iris
  js/data.js               optics catalogue, bodies, films
  js/optics-art.js         16 cutout drawings
  js/optics.js             filtering, skeleton, pagination, sheet
  js/lab.js                heat map, ASCII plot, viewfinders, carousel, popover, tooltip
  js/commission.js         stepper, summary, toggles, validation, accordion
build-fonts.py             regenerates assets/fonts.css from WOFF2 sources
```

## Running it

Any static server works — no build step, no dependencies:

```sh
cd templates/vespera-atelier
python3 -m http.server 8080
# open http://localhost:8080/
```

## Verification

Checked in headless Chromium at 1440 × 900, 390 × 844 and 844 × 390:

- 0 px horizontal overflow on every page and viewport; one `h1` per page; links resolve; console clean.
- 158 local interaction checks and 56 checks against the live `csb.app` deployment
  (wipe drag and keyboard, explode progress and part chips, pour readouts and iris,
  sound toggle and toasts, filters, skeleton, pagination, empty state, sheet open /
  Escape / backdrop / focus return, heat map hover and modes, ASCII aperture change,
  pointer tracking and coincidence, carousel, popover, tooltip, three-step form,
  validation, success and reference, accordion, mobile drawer).

Screenshots: `downloads/vespera-atelier-live.png`, `downloads/vespera-atelier-optics.png`.

## Notes

- The camera, the blueprint and the 16 optics drawings are hand-authored inline SVG generated from plain geometry functions — no raster assets, no icon font.
- The leaf-shutter sound is synthesised with Web Audio (two noise bursts through a bandpass plus a low thump); it only starts on a user gesture and the preference is kept in `localStorage`.
- Reduced motion is respected: the wipe intro is skipped, reveals are immediate, and scroll-linked transforms still follow the user's own scrolling.
- `prefers-reduced-motion`, keyboard focus, Escape handling and focus return are wired on the sheet, drawer and popover.

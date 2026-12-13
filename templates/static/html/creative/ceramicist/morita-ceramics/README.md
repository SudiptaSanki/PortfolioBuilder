# Morita Kiln &amp; Ceramics

A four-page portfolio for a wood-fired anagama pottery studio in Sasayama, Hyogo.
Static HTML, CSS and vanilla JavaScript with Canvas 2D. No build step, no dependencies.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Scroll-driven kiln firing curve and clay cross-section hero, studio intro with kiln facts, glaze recipe ledger with a procedural vessel preview, upcoming firings. |
| `vessels.html` | Draggable raw-clay / reduction-fired split comparator (chawan, tokkuri, tsubo), filterable archive of ten pieces with expandable detail rows. |
| `kiln.html` | Interactive firing schedule, cone 06 to cone 10 over seven stages, with expandable stoking notes and a live chamber view that responds to the selected stage. |
| `lab.html` | Pottery wheel and glaze simulator: wheel speed, clay moisture, silica-alumina ratio and kiln reduction drive the thrown profile, the glaze build-up map and the readouts. |

## Stack and structure

```
index.html · vessels.html · kiln.html · lab.html
sandbox.config.json          {"template":"static"}
assets/css/main.css          design tokens, layout, all page styles
assets/fonts.css             @font-face declarations
assets/fonts/*.woff2         Switzer (4 weights), Commit Mono (2 weights)
assets/js/site.js            header, drawer, reveal, canvas helpers
assets/js/data.js            glazes, pieces, firing stages (edit content here)
assets/js/vessel.js          procedural vessel renderer (profile → clay, glaze, drips)
assets/js/hero.js            firing curve + cross-section canvas
assets/js/ledger.js          glaze row hover/select → preview canvas
assets/js/vessels.js         comparator drag + archive filter/expand
assets/js/kiln.js            stage accordion + chamber canvas
assets/js/lab.js             sliders, presets, wheel canvas
```

Run it by opening `index.html`, or serve the folder as static files. `python3 -m http.server` from this directory is enough.

## Design

Palette is 60 % celadon porcelain (`#DCE8E4`) and cool mist (`#EEF4F2`), 30 % indigo dye
(`#1A233A`) and ink (`#101522`), 10 % verdigris copper (`#0D9488`) for actions and persimmon
glaze (`#EA580C`) for heat. No warm cream, no beige, no terracotta.

Type is Switzer (display and text) with Commit Mono for kiln data, glaze weights and instrument
readouts only.

Every image on the site is drawn in Canvas 2D from one profile renderer, so a vessel in the
ledger, the archive and the comparator is the same shape with different surfaces. Nothing is a
photograph, and nothing is a stock illustration.

## Interaction and accessibility

- Hero fires with scroll; instrument readout follows the curve; static at `prefers-reduced-motion`.
- Glaze rows respond to hover, focus and click; they are buttons with `aria-pressed`-free
  `data-active` state and a live region for the preview text.
- Comparator is a pointer draggable split with a keyboard slider (`role="slider"`, arrows, Home/End).
- Archive filters use `aria-pressed`; each row is a button with `aria-expanded` and a labelled panel.
- Kiln stages are buttons with `aria-expanded` panels; the chamber view follows the selection.
- Lab sliders are native range inputs; presets and reset are buttons; status text announces a warning state.
- Drawer traps Tab, closes on Escape and on link click, and unlocks scroll.
- Reveal animations fail open: anything not revealed within 2.6 s is shown.

## Content

Studio name, address, prices, firing dates and glaze recipes are fictional demo content written
for the template. Replace them in `assets/js/data.js` and the HTML.

## Fonts

Switzer by Indian Type Foundry (Fontshare, free licence).
Commit Mono by Eigil Nikolajsen (SIL Open Font Licence 1.1). Both are self-hosted in `assets/fonts/`.

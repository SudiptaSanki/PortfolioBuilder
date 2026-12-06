# Vesper Hair Lab

A four-page site for a hair colour studio: poster hero, a draggable bleach-to-vivid
comparison, a formula ledger, a filterable service menu with a formula drawer, a
colour-mixing bench, and a booking form that issues a receipt.

Everything runs from the folder. No build step, no package manager, no server code.

| Page | What it holds |
| --- | --- |
| `index.html` | Poster hero with a drawn hair study, before/after split slider, formula ledger with a live preview panel, studio note, closing band |
| `treatments.html` | Six services filtered by category, expandable rows, slide-over with formula, pricing table and a booking link |
| `colour-lab.html` | Base level 5–10, fuchsia/teal/copper weights, live strand swatch on canvas, contrast readout, accent test, saved mixes |
| `book.html` | Service, stylist, date and time, contact details, hair history with a character counter, blur validation, `VH-26-####` receipt, reset |

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8080
```

## Files

```
index.html · treatments.html · colour-lab.html · book.html
sandbox.config.json            static template for CodeSandbox hosting
assets/fonts.css               Switzer + Commit Mono, embedded as data URIs
assets/css/main.css            all layout and type
assets/js/drape.js             the canvas hair renderer
assets/js/site.js              nav, compare slider, ledger, filters, drawer, lab, booking
```

## Type and colour

- **Switzer** (Fontshare, free licence) for text and display. Weights 400, 500, 600, 700, 800.
- **Commit Mono** (SIL Open Font License, v1.43 variable) only for formula values, prices, times and the brief technical readouts. Not used as decoration.
- Deep teal `#004D40`, pine `#0B2E27`, bone `#F9F6F2`, sage `#E3EFEA`.
- Fuchsia `#C2185B` for text and small controls (5.45:1 on bone), `#E91E63` for fills and the hero accent word.

## The hair images

There is no stock photography in this folder. Every hair image is drawn at runtime by
`assets/js/drape.js`: a seeded pseudo-random strand field, clumped and layered, with a
blurred far pass, a light sheen and a vignette. The before and after canvases use the
same seed and geometry, so the split slider reveals the same strands in bleach and in
vivid colour rather than two unrelated pictures.

Palettes live in `VesperDrape.PALETTES` (`vivid`, `bleach`, `fuchsia`, `teal`, `copper`,
`smoke`, `mint`). Change a palette and every surface that uses it updates.

## Verified

172 automated checks across `1440×900`, `390×844` and `844×390` in headless Chromium,
0 failures:

- every page: no console, page or network errors, no horizontal overflow, both fonts
  loaded, every canvas drawn (non-uniform pixel sample)
- compare slider: pointer drag, arrow keys, `aria-valuenow` and clip-path follow
- ledger: click, hover preview, keyboard arrows, panel text and canvas repaint
- menu: open, focus moved inside, Escape closes, focus restored
- treatments: filter counts (6 / 3 / 1), accordion open and close, drawer open, focus
  trap, Escape, backdrop, booking link carries `?service=`
- colour lab: level press, slider change, contrast readout, accent toggle, save and
  remove of a mix
- booking: blur validation, closed-day rejection, receipt code format and fields,
  reset, `?service=` preselect

## Notes

- Brand, address, phone, prices and stylists are invented for this template.
- The studio runs Tuesday to Saturday; the booking form rejects Sunday and Monday.
- Saved colour mixes live in `localStorage` under `vesper.mixes.v1`.
- Motion respects `prefers-reduced-motion`.

# Nori Botanics

A four-page site for a coastal botanical formulation lab: a split-curtain hero with a
living specimen field, a scroll-pinned formulation track, a filterable ledger with batch
maths, a raw-to-distilled comparator, a pH and viscosity bench, field notes, a harvest
calendar and a sample request form.

Everything runs from the folder. No build step, no package manager, no server code, no
external images.

| Page | What it holds |
| --- | --- |
| `index.html` | Split hero with a Canvas 2D growth field, apothecary index panel, scroll-pinned track of six extracts with concentration and pH scales, extraction schematic, sample call |
| `formulations.html` | Ten formulas filtered by type, each row opening a dosage and batch drawer with a live batch calculator |
| `lab.html` | Draggable raw / cold-distilled comparator with three specimens, plus a bench that takes pH, viscosity, humectant and botanical load and draws the vial |
| `journal.html` | Three field notes, a 12-month harvest ledger, and a wholesale or sample request form with blur validation and an inline receipt |

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8080
```

## Files

```
index.html · formulations.html · lab.html · journal.html
sandbox.config.json              static template for CodeSandbox hosting
assets/fonts.css                 Familjen Grotesk + IBM Plex Mono, embedded as data URIs
assets/css/main.css              layout, type and responsive rules
assets/js/data.js                six extracts, ten formulas, harvest windows
assets/js/botany.js              growth field, comparator and vial renderers
assets/js/site.js                navigation, panels, track, ledger, bench, calendar, form
```

## Type and colour

- **Familjen Grotesk** (SIL Open Font License) for display and text, weights 400 to 700.
- **IBM Plex Mono** (SIL Open Font License) only for measured values, batch codes, dates
  and the pH readout. It is not used as decoration.
- Matcha mist `#E4ECE0`, lavender clay `#DDD4E8`, deep moss `#162B22`, muted pine `#244034`.
- Persimmon `#C73818` with `#F7FAF5` ink for the primary action (4.98:1). `#E84A27` for
  dots, drips and non-text marks only.

## The drawings

There is no photography in this folder. Every plant, field and vial is drawn at runtime.

- `assets/js/botany.js` keeps one seeded specimen geometry per plant. The comparator
  draws that geometry twice, once as dense raw matter on clay, once as a pale ghost in a
  glass tank, so the silhouette matches while the material changes.
- The hero field is a field of breathing cells with a branching vine layer. It grows on
  load, the pointer leaves a bloom trail, and page scroll moves the season and the tide.
- The bench vial takes its colour from pH, its bubbles and meniscus from viscosity, its
  flecks from botanical load, and its sheen from the humectant.

## Interactions

- Apothecary index opens over the hero, traps focus, closes on Escape or backdrop, and
  carries a chosen extract into the pinned track.
- The track scrolls with the page while pinned, drags with a pointer, snaps on touch,
  and responds to the arrow buttons or arrow keys. Two rulers mark concentration and pH
  and follow the active card.
- Ledger filters keep their count in step. The drawer calculates extract weight for any
  batch between 10 g and 20,000 g.
- The comparator drags, works with arrow keys, Home and End, and swaps specimen tabs.
- Bench values update the vial and three readouts. Batches log to `localStorage` under
  `nori.batches.v1` and can be removed.
- The request form validates each field on blur and on submit, then replaces itself with
  a reference and a summary. `Send another request` resets it.

## Verified

186 automated checks across `1440×900`, `390×844` and `844×390` in headless Chromium,
0 failures:

- every page: no console, page or network errors, no horizontal overflow, both fonts
  loaded, every canvas drawn (non-uniform pixel sample)
- index: curtain opens, index panel open and Escape close, a selected extract becomes
  active, arrows and arrow keys move the track, pointer drag moves it, two scales carry
  12 marks, menu targets are at least 44 px, focus stays in the drawer, backdrop closes
- formulations: 10 rows become 3 under Serums and back, drawer fields and focus, batch
  maths at 1000 g and 250 g, Escape and backdrop close, a second row loads its own data
- lab: comparator drag and clip follow, keyboard steps, Home and End, specimen tab
  repaints, bench readouts for pH and viscosity, bench note, logging and removal,
  reset, vial ink
- journal: note disclosure, 12 month buttons and 72 cells, March / June / December
  detail, empty submit errors, email blur error, successful submission, reference
  format, summary values, reset

Also swept at `320×568`, `768×1024`, `1024×768`, `1280×800` and `1920×1080` with no
overflow or console errors.

The same build was deployed to CodeSandbox static hosting and checked live with 79
checks across the three required viewports: all four pages, fonts, canvases, track
arrows, drawer, comparator drag, batch calculator and form validation. There were no
app-origin console, page or network errors. CodeSandbox's preview host adds its own
blocked request to `/api/v1/sandboxes/{id}/phishing` and a generic `ERR_FAILED` line;
those are host noise and are excluded.

## Notes

- Brand, people, addresses, prices, batch codes and numbers are invented for this
  template.
- Bench thresholds and stability estimates are illustrative, not making advice.
- Saved batches live in `localStorage`; nothing is sent anywhere.
- Motion respects `prefers-reduced-motion`; the curtain is removed and the field holds
  its final frame.

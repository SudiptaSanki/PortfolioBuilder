# Brume Alpine

Live: https://j8m476.csb.app/ · Editor: https://codesandbox.io/s/j8m476

A four-page ski club and mountain gondola site for a fictional resort in the Vallon de Brume:
two cableways, twelve marked runs, a lodge at the mid-station, and a field journal that changes
with the weather.

Static HTML, CSS and vanilla JavaScript with Canvas 2D. No build step, no dependencies, no CDN.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Floating glass rail and an overlapping magazine-spread hero. Procedural Canvas 2D ridge with three cable towers and moving cabins. Season swap (Powder Day, Bluebird, Night Ski, Spring Corn), scroll-poured elevation meter, lift board with live toasts, and a horizontal numbers strip. |
| `runs.html` | The run book: difficulty and elevation chips, two range sliders, halftone trail plates that draw on hover, a telemetry dialog that becomes a bottom sheet on phones, skeleton loading, an empty state, and pagination. |
| `passes.html` | Three-step pass and rental builder: pass type, party size, kit, boot size, ability, helmet and beacon switches, a sticky live summary, validated booking form, and a weather and refund accordion. |
| `lodge.html` | A six-camera ticker ribbon, an owl badge whose eyes follow the cursor, trailhead popovers and tooltips, and a four-hut carousel with bed checks. |

## Stack and structure

```
index.html · runs.html · passes.html · lodge.html
sandbox.config.json              {"template":"static"}
assets/css/main.css              tokens, rail, drawer, footer, toasts, tooltips, popovers
assets/css/home.css              hero spread, pour meter, season band, lift board, strip
assets/css/runs.css              filters, halftone plates, dialog, skeleton, pager
assets/css/passes.css            stepper, radio cards, switches, form, accordion, summary
assets/css/lodge.css             webcam ticker, owl badge, trail notes, huts
assets/fonts.css                 @font-face declarations
assets/fonts/*.woff2             Switzer (4 weights), Commit Mono (2 weights)
assets/js/site.js                rail, drawer, toasts, tooltips, popovers, reveal fail-open
assets/js/home.js                ridge renderer, season state, pour meter, lift board
assets/js/runs.js                run data, filters, skeleton, dialog, pagination
assets/js/passes.js              pricing, steps, validation, success, accordion
assets/js/lodge.js               camera ticker, owl eyes, carousel, bed checks
```

Open `index.html`, or serve the folder as static files (`python3 -m http.server`).

## Design

60 % Glacier Ice (`#F0F6FA`) and paper, 30 % Midnight Slate (`#0F172A`) bands, 10 % Electric
Cobalt (`#2563EB`) actions with Signal Safety Orange (`#F97316`) reserved for lift holds, live
dots and the owl's beak. No warm cream, no terracotta, no beige.

Type is Switzer for display and text, Commit Mono only for instruments, folios and data.
The architecture is a floating glass pill rail over overlapping editorial plates: sharp-cornered
magazine frames against round glass controls.

All imagery is drawn: the ridge scene, the maps, the badge, the hut elevations and the camera
frames are inline SVG or Canvas 2D. Nothing is a photograph or a stock asset.

## Interaction and accessibility

- Season buttons, chips and switches expose `aria-pressed` / `aria-checked`; readouts change with them.
- The ridge scene redraws on season change and pauses when offscreen or the tab is hidden.
  `prefers-reduced-motion` keeps it static.
- The elevation meter fills from scroll and reports altitude, stage and percentage in text.
- Lift board refreshes announce changes with a toast; toasts pause on hover and while the tab is hidden.
- Run filters use native range inputs with visible outputs. Page changes show a skeleton, then the cards.
- Run telemetry uses a native `<dialog>` (focus trap and Escape for free) and turns into a bottom sheet
  below 700 px.
- The booking form validates on blur and on submit, moves focus to the first invalid field, disables the
  submit button while it checks, and shows a reference on success.
- The carousel supports buttons, dots, and left/right arrows; the ticker pauses on hover and by button.
- Popovers and tooltips close on Escape, outside click, and scroll, and stay inside the viewport.
- The drawer traps Tab, closes on Escape, and locks background scroll.
- Reveal animations fail open: anything still hidden after 4.2 s is shown.

## Content

Resort name, lift names, runs, prices, dates, hut details and cameras are fictional demo content
written for this template. Edit the run data in `assets/js/runs.js`, the season numbers in
`assets/js/home.js`, and the pass prices in `assets/js/passes.js`.

## Fonts

Switzer by Indian Type Foundry (Fontshare, free licence).
Commit Mono by Eigil Nikolajsen (SIL Open Font Licence 1.1).
Both are self-hosted in `assets/fonts/`.

# Oakhaven Observatory

A four-page template for a meridian house on a ridge at 61°11′ N: a winter
solstice planetarium, a cabinet of sixteen instruments, a clarity matrix for
the coming nights, and a three-step booking for fourteen seats under a 6.4 m
dome. Static HTML, CSS and vanilla JavaScript, with one vendored Three.js
module for the orrery. No build step, no framework, no CDN, no photograph.

Live preview: **https://hvzpdm.csb.app/** (editor: https://codesandbox.io/s/hvzpdm)

## Pages

| File | What is on it |
| --- | --- |
| `index.html` | An asymmetric six-tile bento mosaic hero (statement, solstice dial, instrument spine, site numbers, tonight's programme, next open night) over a full-bleed Three.js r160 winter solstice orrery: seven orbits on geared brass rings under a glass dome, a two-band star field, the ecliptic tipped 23.44° against the equator, and a camera that answers to the pointer, to drag, to the arrow keys and to scroll. Below it, a 250 vh pour-scroll declination and altitude gauge that fills as you scroll and raises two toasts at the equinox and midsummer lines. A Web Audio harmonic chime toggle sits in the header on every page. |
| `ephemeris.html` | Sixteen transparent instrument cutouts — astrolabes, sextants, dome optics and meridian circles — each drawn as line work with no plate behind it. Family chips, three range filters (aperture floor, epoch, graduation), a shimmer skeleton between states, six records to a page, an empty state with its own reset, breadcrumbs, and one record sheet that becomes a bottom sheet under 760 px. |
| `sky.html` | A fifteen-night, eight-block clarity matrix (120 cells) in three measures (seeing, transparency, sky brightness) with roving-tabindex arrow-key navigation and a live readout; the solstice meridian transit plotted in ASCII type and revealed row by row, with a time scrubber and a replay; twin equatorial guide scopes whose pupils follow the pointer; a Bortle popover; a tooltip on "seeing"; and a four-slide carousel of nights with meters. |
| `visit.html` | A three-step booking with per-step validation and an error summary on the last step, a live draft card with a running total, four `role="switch"` toggles, a five-item conditions accordion, and a confirmation that issues a reference and copies it. |

## Palette and type

- Midnight Emerald `#041B15` — ground, roughly 60% of the page.
- Glacier Ice `#F0F6FA` — the alternating band and its ink, roughly 30%.
- Aurora Mint `#10B981` — primary action, 8%.
- Signal Rose `#F43F5E` — secondary action, caution and the solstice line, 2%.

Brass `#B7A16A` appears only as instrument line work inside the drawings, never
as a surface. Switzer (Indian Type Foundry, Fontshare free licence) and Commit
Mono (Eigil Nikolajsen, SIL OFL 1.1) are self-hosted; `assets/fonts.css` inlines
both as data URIs so the static build travels as text, and the `.woff2` files
sit beside it for local editing.

## Stack and structure

```
index.html · ephemeris.html · sky.html · visit.html
sandbox.config.json                  {"template":"static"}
assets/css/main.css                  tokens, shell, bento hero, 3D stage, pour gauge, house ledger, tables, footer
assets/css/pages.css                 ephemeris catalogue and record sheet, sky matrix and ASCII, visit stepper and form
assets/fonts.css                     Switzer + Commit Mono, inlined as data URIs
assets/fonts/*.woff2                 the same faces as files
assets/vendor/three.module.min.js    Three.js r160, MIT, vendored — the only runtime import
assets/js/site.js                    header, drawer, reveals, toasts, copy, harmonic chime bed, clock
assets/js/scene.js                   Three.js orrery: star field, geared rings, planets, glass dome, camera, readout
assets/js/index-page.js              solstice dial, pour-scroll gauge, threshold toasts
assets/js/optics-art.js              sixteen parametric SVG instrument cutouts
assets/js/ephemeris.js               records, chips, ranges, skeleton, paging, empty state, record sheet
assets/js/sky.js                     clarity matrix, ASCII transit, guide scopes, popover, carousel
assets/js/visit.js                   stepper, validation, switches, draft, confirmation, accordion
```

Serve the folder as static files (`python3 -m http.server` from this directory).
`index.html` is the only page with a module import, so that page needs a server
or `https://`; the other three also open from `file://` with the working parts intact.

## Interaction notes

- The orrery is drawn on a `<canvas>` with a WebGL context. If WebGL is absent
  the section keeps a CSS sky and a static ring pattern instead of failing.
  Under `prefers-reduced-motion` the rings stop turning but the pointer, drag,
  keys and the Reset view button still work.
- The gauge maps scroll to real numbers: declination −23°26′ → +23°26′, noon
  altitude 5°22′ → 52°12′, day length 5 h 34 → 18 h 52. On a short screen where
  the section is not scrollable it rests at the winter mark and raises nothing.
- The cabinet's filters are cumulative. The aperture floor reads "at least",
  the epoch "from", and the graduation "finer than", so a combination that
  matches nothing shows the empty state rather than an empty grid.
- The record sheet traps Tab, closes on Escape, on the close button and on the
  scrim, and returns focus to the record it came from.
- The heat map is a roving-tabindex grid: arrow keys move a cell at a time,
  Home and End jump to the ends of a row, and every cell carries its three
  values in its label.
- The ASCII plot is 106 columns on a desktop and 58 on a phone, redrawn on
  resize. Its full reading is also present as visually hidden text.
- The guide scopes report an offset from the last star, not a sky position.
  They read the pointer only; no camera or sensor is requested anywhere.
- The booking form validates each step before moving on, never posts anything,
  and issues a reference locally. The copy button falls back to a hidden
  textarea where the clipboard API is blocked.

Rights: the house, the instruments, the copy and every drawing are original to
this template. Three.js is MIT. The typefaces are used under their stated
licences.

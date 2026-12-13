# Orpheo Vinyl

A four-page site for a one-lathe cutting room in Lisbon: lacquers, dubplates, and the
measurements taken at the bench. Static HTML, CSS and vanilla JavaScript with inline SVG and
Canvas 2D — no build step, no dependencies, no network requests.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Sticky overlapping plate deck (four full-width plates wiped with `clip-path`) and a transparent cutout lathe — platter, cutting-head carriage, tonearm — that swings, cuts and separates on scroll. Below: a Web Audio 33.33 / 45 test bench, a scroll-driven groove-depth gauge, and cutting-head toast alerts. |
| `lathes.html` | Sixteen background-less cutout drawings (six lacquer discs, five cartridges, five phono preamps), category chips, two range sliders (platter speed / cut duration), a detail modal that becomes a bottom sheet on phones, pagination, a loading skeleton and an empty state with reset. |
| `groove.html` | Groove-wall modulation heat map with sweep and band-solo, an ASCII stereo goniometer with a character reveal, a stylus loupe whose eyes follow the pointer, a popover with tooltips, and a drag/keyboard carousel of six pressings. |
| `cut.html` | Three-step cut order (format → cut → details) with a live summary, Half-Speed Master and 180 g press-run switches, an accordion, validated fields with `aria-invalid` and inline errors, and a reference receipt. |

## Structure

```
index.html · lathes.html · groove.html · cut.html
sandbox.config.json            {"template":"static"}
assets/css/main.css            tokens, layout, every page
assets/fonts.css               Switzer + Commit Mono, inlined as data URIs
assets/js/site.js              header, drawer, toasts, reveal, smooth anchors
assets/js/lathe-art.js         the cutout drawings (discs, cartridges, preamps)
assets/js/index.js             plate deck, lathe, pour gauge, Web Audio bench
assets/js/lathes.js            inventory data, filters, paging, skeleton, modal
assets/js/groove.js            heat map, ASCII scope, loupe, popover, carousel
assets/js/cut.js               stepper, switches, summary, validation, receipt
```

Fonts are inlined as base64 `woff2` in `assets/fonts.css` so the site is a single self-contained
folder with no binary assets. Open `index.html` directly, or `python3 -m http.server` here.

## Design

Deep Slate `#0B0D14` carries about 60 % of the page, Paper Mist `#F1F5F9` the alternating bands at
30 %, Crimson `#E11D48` is the primary action and Cobalt `#2563EB` the secondary. No warm cream, no
terracotta, no pure black.

Type is Switzer for display and text, Commit Mono only for measurements (µm, dB, rpm, diameters).

The hero is not a split: four plates stack in a sticky stage and wipe over one another with
`clip-path: inset()`, while the lathe drawing sits above them at full bleed. Its line colour inverts
per plate, so the same cutout is light ink, then dark ink, without a second asset. The plate is
rotating; the arm swings from rest to the outer groove; the cut arc grows as the head travels; the
assembly separates as the last plate arrives.

Every image on the site is drawn: the discs, cartridges and preamps in `lathe-art.js` are SVG paths
on transparent backgrounds, and the scope and heat map are drawn by script.

## Interaction and accessibility

- Plate deck is scroll-driven and degrades to a single plate at `prefers-reduced-motion: reduce`.
- Web Audio is synthesised live (surface noise, rumble, two plate patterns) and only starts on a
  click; the pitch/tempo follows the 33.33 / 45 switch, and the scope shows a real analyser trace
  plus a peak-hold line.
- Toasts are `aria-live="polite"`, pause on hover or focus, cap at three, and dismiss with Escape.
- Range sliders are native inputs with live values; chips use `aria-pressed`; results are announced
  through a `role="status"` count.
- The inventory modal traps Tab, closes on Escape, on backdrop click and on the close button, and
  restores focus.
- The drawer traps Tab, closes on Escape, on link click and on resize, and locks scroll.
- The stepper is a `tablist` with arrow-key support; step panels are `tabpanel`s; errors are tied to
  inputs with `aria-describedby` and `aria-invalid`, and submit focuses the first invalid field.
- Carousel supports drag, arrow keys and dots, and keeps `aria-current` on the active dot.
- 0 px horizontal overflow measured at 1440×900, 390×844 and 844×390.

## Content

Orpheo Vinyl is a fictional cutting room. The copy, prices and cut log are written for the template;
the cuts are not real and nothing is sent or charged from the order page.

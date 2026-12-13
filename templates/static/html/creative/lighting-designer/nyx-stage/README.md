# Nyx Stage

Stage-rig architecture and kinetic light — a four-page template for a concert lighting and
volumetric stage-rig studio working out of Berlin. Built as a static site: no build step, no
dependencies, no framework.

**Live:** https://sd6grw.csb.app/  ·  **Editor:** https://codesandbox.io/s/sd6grw

## The idea

The hero is not a split text/visual block. It is a **full-width four-column horizontal
accordion**: four tall stage-rig panels that expand on hover, focus, arrow key or tap, each
running a live canvas beam preview behind its copy. On portrait phones the same mechanism
turns into a vertical stack; in landscape the panels stay side by side and compress.

Everything on the site is about light as a built thing: throw distances, aperture angles,
universe counts, cue timecodes. The copy reads like a studio's spec sheet, not a pitch deck.

## Pages

| Page | What is on it |
| --- | --- |
| `index.html` | Accordion band hero, studio ledger, four-pass method, interactive beam lab (drag to aim eight heads, cue presets, haze fader, cue-stack toasts), scroll-driven lumen gauge, recent rigs, CTA |
| `fixtures.html` | 18 fixture types; type chips, wattage and throw range sliders, skeleton loading, empty state, halftone hover, pagination, detail sheet (modal on desktop, bottom sheet on mobile), breadcrumbs |
| `dmx.html` | 384-cell lux throw field with three patterns, ASCII-reveal timecode cue sheet, a moving head whose iris follows the pointer, popover address map, channel tooltips, five-look carousel |
| `book.html` | Three-step reservation (room → rig → handover) with a live summary, package choices, haze and redundant-console switches, validated form with a hold reference, FAQ accordion |

## Palette and type

- Obsidian `#09090B` — structural base
- Ice `#F8FAFC` — alternating light bands
- Electric violet `#8B5CF6` — primary actions
- Laser cyan `#06B6D4` — secondary signals, live states
- No warm cream, no terracotta, no default black-on-beige.

Type is self-hosted and inlined as `data:` URIs in `assets/fonts.css`, so the whole build is
portable: **Switzer** (Indian Type Foundry, Fontshare licence) for display and UI, **Commit
Mono** (Eigil Nikolajsen, SIL OFL 1.1) for labels, figures and the cue sheet.

## Files

```
index.html  fixtures.html  dmx.html  book.html
sandbox.config.json          {"template":"static"}
assets/fonts.css             @font-face rules + base64 woff2 (self-contained)
assets/fonts/*.woff2         same faces on disk for local work
assets/css/main.css          all styling, tokens at the top
assets/js/site.js            header state, drawer, toasts, scroll reveal
assets/js/index.js           accordion bands + canvas previews, beam lab, lumen gauge
assets/js/fixtures.js        fixture data, filtering, paging, skeleton, spec sheet
assets/js/dmx.js             timecode, lux field, ASCII reveal, tracking head, carousel, popover
assets/js/book.js            stepper, packages, switches, summary, validation, accordion
```

## Running it

Open `index.html` directly (the fonts are inlined, so `file://` works) or serve the folder:

```sh
python3 -m http.server 8080
```

Deploys as a CodeSandbox static sandbox — the folder intentionally has no `package.json`,
lockfile or bundler config, only `sandbox.config.json` set to `{"template":"static"}`.

## Notes

- Zero horizontal overflow verified at 1440×900, 390×844 and 844×390.
- Every control is exercised in headless Chromium: filtering, paging, sheet open/close with
  Escape and backdrop, stepper validation, switches and totals, slide carousel, cue replay.
- `prefers-reduced-motion` removes the animations but keeps every state change and all copy.
- Keyboard: accordion bands accept arrow keys and Enter/Space, carousel accepts left/right,
  sheets and dialogs trap nothing that cannot be escaped with Escape, focus returns to the
  trigger on close.

# Vela Conservatory

A four-page portfolio template for a botanical glasshouse that roasts its own coffee. The
photography is real (Pexels, licence-free); the depth comes from three independent layers
moving at different rates in Z-space, not from an illustrated background.

Open `index.html` in a browser, or serve the folder with any static server. Deploys to
CodeSandbox as a static site (`sandbox.config.json` = `{"template": "static"}`).

```
index.html           The house — asymmetric bento mosaic + 3D depth stage, the two rooms, the counter, roast ledger
origins.html         Origins — filterable lot list by process, region and cup, each lot opening a detail panel
conservatory.html    Conservatory — the frame, the canopy hotspots, the room's climate, the roast curve scrubber
visit.html           Visit — hours, access, booking modal, private-hire enquiry, FAQ
assets/css/fonts.css     Gloock + Spline Sans + Spline Sans Mono, latin, embedded WOFF2
assets/css/cutout.css    The transparent monstera foreground layer as a data-URI WebP (single file, no binary assets)
assets/css/main.css      Design tokens, layout, header, drawer, hero depth stage, home sections
assets/css/pages.css     Origins, conservatory, visit, modal, form systems
assets/js/site.js        Header state, mobile drawer (Escape + focus return), reveals, depth-stage parallax, opening state
assets/js/home.js        Counter tabs, days-off-roast, next cupping
assets/js/origins.js     Three-way filtering, result count, lot accordions
assets/js/conservatory.js Canopy hotspots, live climate readout, roast curve + scrubber
assets/js/visit.js       Booking modal (validation, receipt, focus trap), enquiry form, FAQ
assets/img/monstera-cutout.webp  Source cutout, kept for reference (the page uses the data URI)
```

## The depth stage

The hero tile is one `perspective: 1200px` stage with four layers inside
`transform-style: preserve-3d`:

| Layer | Z | Motion |
| --- | --- | --- |
| Glasshouse photograph | −190 px | 46 px of scroll travel, scaled 1.16 |
| Green wash + grain | −120 px / flat | static, holds the type readable |
| Display type (Gloock) | +55 px | −58 px of scroll travel |
| Monstera cutout (WebP alpha) | +150 px | −104 px of scroll travel, cursor-tilted |

The whole stage tilts ±7° / ±5° with the pointer (lerped at 0.09 per frame, rAF-gated) and
each layer shifts on scroll, so the cutout passes in front of the headline. Under
`prefers-reduced-motion: reduce` every transform is pinned and the effect is a still plate.

## Design system

| Token | Value | Role |
| --- | --- | --- |
| Deep forest | `#04231D` | 60% — page ground, hero, ledgers |
| Forest deep | `#031A15` | footer, strip, modal veil |
| Mint mist | `#ECFDF5` | 30% — light sections, display type on dark |
| Emerald | `#10B981` | 10% — the only action colour |
| Coral berry | `#F43F5E` | accent: fresh-roast flags, compass mark, roast marker |

Type: **Gloock** for display, **Spline Sans** for text, **Spline Sans Mono** for figures and
labels. No pure black, no warm cream, no gradient buttons.

## Interactions (all keyboard-reachable)

- **Mobile drawer** — opens from the burger, closes on Escape, veil click or resize past
  900 px; focus is trapped while open and returned to the burger on close.
- **Depth stage** — pointer tilt + scroll parallax, rAF-lerped; disabled for reduced motion.
- **Counter tabs** — Filter / Espresso / Cold with arrow-key movement between tabs.
- **Origins** — process × region × cup filter, live count (`aria-live`), reset, empty state,
  one open lot at a time with scroll-into-view on open.
- **Canopy** — five hotspots, each a button with `aria-expanded`; the card is
  `aria-live="polite"`, Escape closes and returns focus.
- **Roast curve** — a range input scrubs a real bean-temperature curve: time, bean temp,
  rate of rise and phase all update from the same data.
- **Booking modal** — date defaults to the next open day, closed days are rejected inline,
  per-field errors, focus trap, Escape, receipt with a reference, "book another".
- **Private hire** — inline validation with a status message, no page reload.
- **FAQ** — single-open accordion with `aria-expanded`.

## Verification

Headless Chromium at `1440×900`, `390×844` and `844×390`: zero horizontal overflow, every
image `complete && naturalWidth > 0`, zero console errors, and a scripted click-through of
every control (drawer open/Escape/focus return, filters to empty and back, every lot panel,
every hotspot, the slider at both ends, the modal's validation and success path, FAQ items).

Photography: Pexels (licence-free), served as JPEG from the Pexels CDN.

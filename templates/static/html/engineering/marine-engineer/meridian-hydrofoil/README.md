# Meridian Hydrofoil

A four-page template for a battery-electric hydrofoil shuttle: the M42, built at
Laksevåg on the Byfjord. Static HTML, CSS and vanilla JavaScript. Three.js r160
for the hero, hand-authored SVG for everything else. No build step, no fonts
fetched from a CDN, no photographs.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Full-bleed curtain-wipe hero over two live Three.js states (hull-down displacement / foil-borne flight), a measured comparison ledger, the powertrain band, the lift section with a scroll-driven foil-lift gauge, the timetable, and the berth toasts. |
| `foils.html` | Sixteen transparent, dimensioned SVG cutouts of T-foils, stabilisers, rudders and battery pods. Family chips, span and mass range windows, a shimmer skeleton while the stock re-filters, an empty state, pagination, breadcrumbs, and a part modal that becomes a bottom sheet under 860 px. |
| `wake.html` | A foil-load stress matrix (ten stations × eight load cases) with a linked readout and hover tip, a wake-vortex plot computed from two counter-rotating vortices and revealed character by character in ASCII, the AM-3 bow LiDAR pod with eyes that follow the pointer, a popover, and a five-run test carousel. |
| `sea-trial.html` | Three-step booking stepper with per-step validation, vessel radio cards, toggle switches, a review panel, a confirmation state with a reference code and toast, and a five-item conditions accordion. |

## Stack and structure

```
index.html · foils.html · wake.html · sea-trial.html
sandbox.config.json                 {"template":"static"}
assets/css/main.css                 tokens, shell, hero, index sections, footer
assets/css/pages.css                interior pages: catalogue, wake lab, sea trial
assets/fonts.css                    Switzer + Commit Mono, inlined as data URIs
assets/fonts/*.woff2                the same faces as files, for local editing
assets/vendor/three.module.min.js   Three.js r160 (MIT)
assets/js/site.js                   header, drawer, reveals, toasts, Web Audio hum
assets/js/hero.js                   the two-state Three.js curtain (ES module)
assets/js/index-page.js             hero mount, lift meter, pour gauge, toasts
assets/js/foil-art.js               16 parametric, dimensioned SVG drawings
assets/js/foils.js                  catalogue filters, paging, skeleton, modal
assets/js/wake.js                   stress matrix, ASCII field, eyes, carousel
assets/js/trial.js                  stepper, validation, switches, accordion
```

Open `index.html` directly, or serve the folder as static files:
`python3 -m http.server` from this directory is enough. `assets/js/hero.js` is an
ES module and imports `../vendor/three.module.min.js`, so the folder needs to be
served over HTTP (a `file://` page cannot import modules).

## Design

Palette is a 60-30-10 system: deep ocean indigo `#061121` as the ground, glacier
mist `#F1F5F9` as the alternating band and its ink, electric teal `#14B8A6` for
primary actions, signal coral `#F43F5E` for the second action, alerts and the
heavy end of every scale. No warm cream, no beige, no terracotta.

Type is Switzer for display and text, Commit Mono for instruments only: spec
strips, station labels, load percentages, reference codes. Numerals are
tabular wherever they can change.

The hero is one WebGL canvas rendered twice per frame with a scissor split:

- left of the curtain, the hull in displacement, foils stowed, spray at the bow;
- right of the curtain, the same hull lifted 2 m on its T-foils at 42 kt.

Both scenes share one camera framing, one wave field and one clock, so the sea
is continuous across the seam and the comparison reads as one boat in two
states rather than two pictures. The split is scissored rather than clipped so
the two renders cost one screen of fill, not two; the curtain's coral grade
panel is what carries the `clip-path: inset(0 calc(100% - var(--p)) 0 0)` wipe
in CSS, and the handle is a real `role="slider"` with arrow, Home and End keys.

Every image on the site is drawn: the hydofoil, sea, sky and spray in WebGL, the
foil cutouts and the LiDAR pod in SVG, the wake vortex as computed ASCII.

## Interaction and accessibility

- Curtain: pointer drag anywhere on the hero, arrow keys on the handle, an intro
  sweep on first load that stops the moment a visitor grabs it.
- The lift meter under the hero follows the curtain; the fixed pour gauge follows
  the scroll. Both are `aria-hidden` decoration over real text.
- Sound is opt-in: the header and drawer buttons start a Web Audio turbine and
  hydrofoil hum, and the hum changes register when the curtain crosses 50%.
- Catalogue: chips are `aria-pressed`, the result count is a live region, the
  skeleton is hidden from assistive tech, pagination is labelled, and the modal
  traps Tab, closes on Escape and on the scrim, and restores focus.
- Wake lab: matrix cells are buttons that update a polite live region; the
  popover closes on Escape or a click outside; the carousel supports arrow keys,
  dots as tabs and a 44 px swipe.
- Sea trial: each step validates on Continue, marks `aria-invalid`, writes the
  message under the field and focuses the first problem; the stepper is a real
  ordered list; switches are `role="switch"`.
- Drawer traps Tab, closes on Escape and on link click, and unlocks scroll.
- Reveals fail open: anything not revealed within 3 s is shown.
- `prefers-reduced-motion` stops the hero loop at a single frame, cancels the
  intro sweep, reveals the ASCII plot at once and freezes the eyes.

## Content

All hull, foil, load and timetable data is fictional but internally consistent:
M42 is 8.4 m, 2,650 kg loaded, 96 kWh LFP, 2 × 180 kW, 42 kt top, 46 nm range,
26.0 kN of lift at cruise, take-off at 14 kt. Change the figures in
`assets/js/foil-art.js` and `assets/js/wake.js` and the drawings and matrices
follow.

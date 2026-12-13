# Koma Kinetic Lab

A four-page template for a motion-engineering studio: articulated rigs, haptic
teleoperation gear and kinetic stage sets. The shape is a fixed left-rail spine
with a diagonal sky-tear hero, a pinned horizontal motion ribbon and a set of
instrument pages that draw live in Canvas 2D.

Everything is hand-built. One CSS file, six vanilla JS files, inline SVG and
Canvas 2D. No frameworks, no build step, no external requests. Fonts are
embedded as base64 `woff2` (Familjen Grotesk and IBM Plex Mono, both SIL OFL).

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Sky-tear hero, studio ledger, pinned eight-study motion ribbon, spec deck with segmented control and accordion, sticky plate deck, hover-reveal run ledger, four-level nested zoom portal, pixel-animal test tank, galaxy band |
| `systems.html` | Twelve-rig archive with chip filters and a dual-thumb payload window, halftone plates, skeleton preview and refresh, pagination, breadcrumbs with overflow menu, empty state, modal / bottom-sheet spec reader |
| `telemetry.html` | Pointer heat map with palette and reset, ASCII sensor feed, two-axis gimbal eyes, seasonal field-conditions rig, five-run carousel, calibration popovers and tooltips |
| `contact.html` | Three-step bench booking wizard with per-step validation, live review, toast confirmation and a demo reference |

## Architecture

- **Desktop (960px and up)** uses a 220px fixed left rail: brand mark, four page
  links with index numbers, an explore mega menu, a live telemetry badge, two
  switches (calm motion, live heat map) and a control-room toast trigger. The
  content column sits to its right; there is no top navigation.
- **Below 960px** the rail becomes a compact top bar and a hamburger that opens
  a left drawer. Escape closes it, focus is trapped while it is open, the scrim
  closes it, and resizing past 960px closes it. In landscape the drawer scrolls
  so the switches and the ping button stay reachable.
- **The hero is not text-left / image-right.** A single Canvas 2D scene splits
  on a torn seam: the workshop sky above, an aurora chamber below. The seam can
  be dragged, moved with the arrow keys when focused, or driven by the Peel and
  Close buttons, and the label reports the real percentage.
- **No card grid hero and no picture-above-text sections.** The page rhythm is
  asymmetric: an editorial rule list, a pinned horizontal strip, a light spec
  band, a sticky overlapping plate deck, a hover ledger with a floating plate,
  and a nested drawing portal.

## Colour

Applied roughly 60 / 30 / 10.

| Role | Hex | Notes |
| --- | --- | --- |
| Canvas | `#071E22` Deep Petrol | Body, hero, footer; ice text sits at 16.5:1 |
| Surface | `#0D2B30` Harbor Slate | Rail, panels, cards |
| Contrast band | `#EAF4F4` Ice Mint | Spec deck; petrol text at 15.4:1 |
| Primary CTA | `#FF5E3A` Electric Coral | Buttons, seams, active rules; petrol text at 5.7:1 |
| Secondary | `#D9F99D` Acid Chartreuse | Focus, pills, live states; petrol at 14.8:1 |
| Muted ink | `#A8C6C6` | Secondary copy on dark, 8.6:1 |

Coral is never used as text on the ice band (2.7:1), only as a fill that carries
petrol text. The light band's links use `#0A6366` (6.3:1).

## The twenty interface components

Every one is a real control, keyboard reachable and tested.

Badges (`index`, rail status, plate status, run labels), Toggle switch (rail calm
motion and live heat map, synced across rail and drawer), Toast notification
(stack, auto-dismiss, pause on hover, click-through body), Drawer (mobile nav),
Hamburger menu (three bars to X), Mega menu (rail panel on desktop, inline in the
drawer on phones, arrow-key navigation), Modal dialog (spec reader on desktop),
Bottom sheet (spec reader on mobile, drag to dismiss), Popover (calibration
notes, breadcrumb overflow), Tooltip (delay, focus, caret, Escape), Accordion
(spec deck, single-open), Stepper (booking wizard), Segmented control (spec
family), Carousel (field runs, snap, dots, drag, arrows, keys), Range slider
(dual thumb payload window, keyboard steps), Chips (family filters), Breadcrumbs
(mid-crumb collapse under 560px), Skeleton screen (preview switch and refresh),
Pagination (ellipsis-aware), Empty state (zero-result filter with reset).

## The ten effects

| Effect | Where |
| --- | --- |
| Sky tear | Hero seam, draggable Canvas 2D with torn edge and aurora reveal |
| Zoom into the screen | Nested four-level drawing portal on the home page |
| Video ribbon | Scroll-pinned horizontal strip of eight procedural mechanism studies |
| Halftone hover | Archive plate artwork, dot-matrix duotone with pointer light, idles as a still frame |
| Swimming pixel animals | Test tank: koi, micro-drones and a turtle with avoidance steering and feeding |
| Galaxy hover reveal | Night-shift band; the nebula appears only under the pointer |
| Heat map | Telemetry pointer buffer with thermal / spectral palettes, press bursts and reset |
| ASCII reveal | Pressure and torque field converted to glyphs under a spotlight |
| Eyes that follow you | Two-axis gimbal tracker with spring follow, blink and click squint |
| Season swap | Field-conditions rig: winter, spring, summer and autumn palettes with particles |

## Interaction notes

- All motion respects `prefers-reduced-motion` and the rail's **calm motion**
  switch. Calm mode stops the ribbon pin, the canvases and the reveals but keeps
  every control and every last frame visible.
- The **live heat map** switch pauses the telemetry buffer and shows an overlay
  with a resume button; the choice persists in `localStorage`.
- The pinned ribbon degrades to a native horizontal scroll strip below 960px and
  in calm mode.
- Plates idle as still halftone frames and only animate under the pointer, so a
  page of twelve plates costs almost nothing.
- Canvas backing stores are guarded against sub-pixel resize feedback, which
  matters when a canvas is measured inside a scaling dialog.
- The booking form validates on step advance and on submit, marks fields with
  `aria-invalid`, ties each error to its field with `aria-describedby`, and shows
  a generated `KX-26-####` reference. Nothing is sent; wire your endpoint where
  the success panel is triggered.

## Accessibility

Skip link, visible focus rings (coral on dark, deep teal on light), 44px minimum
hit areas, real buttons and links throughout, labelled canvases with text
alternatives, `aria-live` announcements for filter and toast changes, focus
traps and focus return for dialog, sheet, drawer and mega menu, Escape on every
overlay, and scroll locking that is released on close.

## Run it

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Deploy on CodeSandbox

The folder is ready for the static Define API. Keep `sandbox.config.json` as
`{"template": "static"}` and do not add `package.json`, `package-lock.json` or a
bundler config, or CodeSandbox switches to a bundler and serves CSS with the
wrong MIME type.

## File map

```
koma-kinetic/
├── index.html
├── systems.html
├── telemetry.html
├── contact.html
├── sandbox.config.json
├── README.md
├── assets/
│   ├── fonts.css          embedded Familjen Grotesk + IBM Plex Mono
│   ├── css/main.css       tokens, rail, components, pages, responsive
│   └── js/
│       ├── ui.js          rail, drawer, mega, toast, dialog, sheet, popover,
│       │                  tooltip, accordion, segmented, range, carousel,
│       │                  switches, reveal
│       ├── fx.js          ten canvas / SVG engines and the plate artwork
│       ├── home.js        tear, ribbon, spec deck, ledger, zoom, tank, galaxy
│       ├── systems.js     filters, range, plates, skeleton, pager, spec reader
│       ├── telemetry.js   heat, ascii, eyes, season, carousel
│       └── contact.js     wizard, validation, review, submit
└── verify/                local Chromium harness (not part of the deployed site)
```

## Notes for the buyer

- The studio, its people, clients, rigs, projects, figures and runs are fictional
  template content. Replace them before publishing.
- Plate artwork and mechanism studies are generated in `fx.js`; edit the drawing
  functions to change a plate without touching the layout.
- The contact form and booking wizard are demonstrations with local validation
  only.

# Alpin Nord

A four-page winter alpine equipment and mountain-studio template, built as static HTML, CSS and ES modules with no framework and no build step. All illustrations are authored SVG or canvas; nothing loads from a CDN.

- Live: **https://s2vccx.csb.app/**
- Editor: https://codesandbox.io/s/s2vccx
- Source: `templates/alpin-nord/`
- Deploy type: CodeSandbox static (`sandbox.config.json` → `{"template":"static"}`)

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Season-swap hero on a field map, live station telemetry, three-item range band, sky-tear aurora reveal, expedition story carousel, pixel tarn, closing booking band. |
| `gear.html` | Fourteen-piece catalogue with category chips, dual-thumb price and weight sliders, skeleton loading switch, halftone hover plates, pagination, badges, empty state, bottom-sheet quick inspect and modal spec sheet. |
| `passes.html` | Four-step booking wizard (dates → pass tier → gear add-ons → confirm) with validation, fee popover, tooltips, FAQ accordion and a summary cart drawer. |
| `studio.html` | Weather station with a 24-hour chart, “eyes that follow you” mascot, three-camera bench feed with a 3× magnifier lens, and a validated contact form. |

The mega menu, mobile hamburger drawer, breadcrumbs and every overlay close on `Escape`; focus returns to the trigger.

## The 20 core components in use

| Component | Where |
| --- | --- |
| Bottom sheet | `gear.html` quick inspect |
| Drawer | Site menu (all pages), trip summary (`passes.html`) |
| Modal dialog | Full specification (`gear.html`) |
| Toast | Every action that changes state |
| Mega menu | Header → Equipment |
| Popover | Fee breakdown (`passes.html`) |
| Tooltip | Info dots on fees and cancellation |
| Hamburger menu | Mobile header, with accordion submenu |
| Accordion | Mountain FAQ, single-open |
| Stepper | Booking wizard, 4 steps with revisits |
| Segmented control | Units (all pages), party size, camera select |
| Toggle switch | Live telemetry, slow connection, magnifier |
| Carousel | Expedition field notes (drag, buttons, dots, keyboard) |
| Range slider | Dual-thumb price and weight filters |
| Chips | Category filters |
| Breadcrumbs | Equipment, passes, studio |
| Skeleton screen | Catalogue loading state |
| Pagination | Catalogue, 6 per page |
| Badges | Product states, conditions, tags |
| Empty state | Catalogue zero-results with reset |

## Effects

- **Season swap** — four palettes and skies (winter/spring/summer/autumn), snow-plate offset, particle type, and readout values, with a wipe transition.
- **Sky tear** — a jagged CSS clip-path split over a night aurora scene; drag the seam, use the button, or use the arrow keys.
- **Halftone hover** — radial dot screen on product plates, also revealed on keyboard focus.
- **Eyes that follow you** — pupils track the pointer with a lerp delay; blink loop paused under `prefers-reduced-motion`.
- **Swimming pixel animals** — six pixel sprites (arctic char, mallard, common frog) on a 240 × 150 canvas; tap or press “Scatter feed”; pauses offscreen and when the tab is hidden.

## Design system

Palette (60-30-10): glacier ice canvas `#F0F6FA`, alpine frost surfaces `#E2ECF4`, deep alpine navy ink `#0F1E33` (dark bands and type), cobalt signal `#2563EB` for primary actions, glacier emerald `#10B981` for live/eco states, alpine rescue rose `#F43F5E` for rescue/route accents. No warm cream, no terracotta, no black-only template.

Type: **Switzer** (400/500/600/700) for display and body, **Commit Mono** (400/700) for labels, data and coordinates. Both self-hosted under `assets/fonts/`; the deploy step inlines them as `data:` URIs because the CodeSandbox static API stores text only.

Layout: 1560px max shell, hairline rules, corner ticks, 8.33% column grid lines, 2–8px radii, tabular numbers, motion under 300ms for UI and `ease-out` on entry. All hover effects sit behind `@media (hover: hover)`.

## Files

```
index.html · gear.html · passes.html · studio.html
sandbox.config.json
assets/css/base.css      tokens, type, shell, header, mega menu, drawer, toasts, footer
assets/css/ui.css        the 20 components and the five effects
assets/css/pages.css     page layouts and responsive rules
assets/fonts.css         self-hosted @font-face declarations
assets/fonts/*.woff2     Switzer + Commit Mono
assets/js/site.js        navigation, overlays, toasts, segmented controls, tooltips, popovers, accordion
assets/js/data.js        catalogue, stories, passes, weather, authored SVG gear art
assets/js/home.js        season swap, sky tear, carousel, telemetry, pixel tarn
assets/js/gear.js        filters, ranges, skeletons, pagination, empty state, inspect layers
assets/js/passes.js      wizard, totals, fees, cart drawer
assets/js/studio.js      chart, mascot, bench camera + lens, contact validation
verify/                  local server + puppeteer harnesses and screenshots (not deployed)
```

## Running locally

No install, no build. Serve the folder over HTTP so ES modules load:

```
python3 -m http.server 8080 --directory templates/alpin-nord
```

Then open `http://localhost:8080/`.

## Verification

- **84/84 automated checks** in headless Chromium (`verify/alpin-verify.mjs`): 4 pages × 3 viewports (1440×900, 390×844, 844×390) with 0 page/console errors and 0px horizontal overflow at top and bottom; plus every control group: season swap, sky tear, carousel, units, telemetry, pixel pond, mega menu, mobile drawer and Escape, chips, ranges, skeleton state, pagination, empty state and reset, bottom sheet, modal, wizard validation at each step, booking confirmation, cart drawer, popover, accordion, mascot tracking, camera canvas, contact validation and success.
- **Live build checked** at https://s2vccx.csb.app/ in Chromium: all four pages load, navigation and overlays work, the station clock runs on Europe/Oslo, and screenshots are saved at `downloads/alpin-nord-live.png` and `downloads/alpin-nord-gear.png`.
- The booking and contact submissions are client-side simulations; there is no server, account, payment or email delivery behind them.

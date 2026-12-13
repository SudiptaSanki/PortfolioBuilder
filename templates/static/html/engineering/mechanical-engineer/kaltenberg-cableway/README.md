# Kaltenberg Cableway

A four-page site for a Swiss aerial cableway and a small observatory on the north ridge: 840 m in the larch valley, 3,240 m on the terrace, nine minutes between them.

**Live preview: https://z8pwzq.csb.app/** — editor: https://codesandbox.io/s/z8pwzq

Open `index.html` in a browser. No build step, no package manager, no server: every page, stylesheet, script, font and the 3D scene travels with the folder. `sandbox.config.json` sets `{"template": "static"}` so CodeSandbox serves the folder as it stands.

## Pages

| File | What is on it |
| --- | --- |
| `index.html` | Full-bleed Three.js r160 alpine dusk — a gondola travelling a sagging haul rope between two pylons, snow-capped ridges, a snow-dusted pine valley and the observatory beacon — with a **bottom-docked telemetry strip** (altitude, wind, cabin speed, cabin temperature, cabin state), a **pour-scroll altitude gauge** that fills from 840 m to 3,240 m as the page descends, **toasts**, and a **Web Audio** alpine-wind + station-bell toggle |
| `cabins.html` | Sixteen **transparent SVG cutouts** (six gondolas, six pylons, four machinery parts), no background plate, with **chips**, **range sliders** (capacity floor, elevation band), a **modal that becomes a bottom sheet** on a phone, **pagination**, **skeleton** loading, an **empty state**, and **breadcrumbs** |
| `weather.html` | A 384-cell **heat map** (48 half-hours × eight elevation bands) with three layers, a **popover**, **tooltips** and a keyboard-navigable grid; an **ASCII reveal** of the elevation profile with a scrubber and replay; the summit **beacon camera whose eyes follow the pointer**; and a **carousel** of field notes |
| `passes.html` | A **three-step stepper** pass booking — day and departure, party and extras, guest details — with **toggle switches**, an **accordion**, a validated form, a live total, and an issued pass with a reference and QR block |

## Stack

Plain HTML, CSS and ES modules. Three.js r160 is vendored at `assets/vendor/three.module.min.js`; nothing else is fetched at runtime.

- `assets/css/main.css` — the whole design system: tokens, shell, every component, the three breakpoints and the reduced-motion block.
- `assets/js/site.js` — one module per page, each guarded by its own hooks, so all four pages share one file. Scene and cutouts load only where they are used.
- `assets/js/scene.js` — the hero scene: sky shader, five shader-graded ridge silhouettes, snow valley, 115 instanced pines with snow caps, two pylons, a quadratic-sag haul rope, one cabin in transit, drifting snow, and the observatory beacon. Pointer parallax, scroll lift, `IntersectionObserver` pause, DPR cap 1.75, and a single static frame under `prefers-reduced-motion`.
- `assets/js/cutouts.js` — 16 generated transparent SVGs, produced by `kaltenberg-verify/gen-cutouts.mjs` (3/4-view cabins with hanger, yoke, mullions and trim; lattice pylons with sheave trains; sheave, disc brake, grip and buffer).
- `assets/fonts.css` — Switzer and Commit Mono as woff2 data URIs, so the type renders the same offline and on a text-only static host.

## The page-level craft

- **No two-column hero.** The hero is a single full-bleed canvas; the title sits in the lower left over the snowfield, the telemetry strip is docked to the bottom edge, and nothing is boxed.
- **The gauge is the scrollbar.** There is no reading progress bar: the rail on the right fills like a tilted glass, labelled 840 → 3,240 m, and the bottom strip's altitude value is the same number. On a phone the rail becomes a pill above the thumb.
- **One state, many surfaces.** Filters are chips + sliders + pager with a skeleton on every change, an empty state that names what failed, and a reset in the empty state and in the toolbar.
- **Keyboard everywhere.** The heat map is a grid of buttons with arrow-key movement; the stepper nodes are buttons; the dialog is a native `<dialog>` so focus trapping and Escape are the browser's; the carousel answers arrow keys and swipe.

## Colour system

| Role | Hex | Where it lands | Contrast |
| --- | --- | --- | --- |
| Deep Pine Slate | `#071A15` | Ground, header, footer | — |
| Glacier Frost | `#F1F5F9` | Alternating band, headings on dark, table ink | 16.42:1 on pine |
| Signal Amber | `#F59E0B` | Primary CTA, gauge knob, live values | 8.37:1 on pine |
| Sky Cyan | `#06B6D4` | Secondary accent, data, beacon, active layers | 7.41:1 on pine |
| Mist | `#9DB1AB` | Body copy on dark | 7.97:1 on pine |

The Glacier Frost band carries the "line in numbers" **and** is the only inverted section, so the palette alternates exactly once per page rather than striping.

## Verified

- **1440×900, 390×844, 844×390** on all four pages: `scrollWidth === clientWidth` (0 px overflow), no console errors from the app.
- **60 scripted interaction checks** (`kaltenberg-verify/interactions.mjs`), all passing: drawer open/Escape, sound toggle and bell, toasts from the ring/copy/board actions, newsletter validation, gauge altitude and fill, filter chips, capacity and elevation sliders, empty state and reset, pagination, dialog open/close with Escape, 384 heat cells, tooltip/readout on hover and focus, arrow-key grid movement, layer switching, popover open/outside-close, ASCII scrub and replay, pupil tracking and tracking lock, carousel arrows/dots/keyboard, all three booking steps, per-step totals (CHF 132 → 198 → 234 → 180), inline validation, pass issue with reference and QR, and the phone stepper layout.
- **Live build** on `csb.app`: WebGL canvas renders (no fallback), all four pages 200, no horizontal overflow at 390 px.

## Notes

- Dates in the booking flow are generated from the visitor's clock (tomorrow + five days); no fixed dates are baked in.
- The wind, snow and rime grids are deterministic sample data, not live readings — the page says "sample feed" nowhere and should not be used for a real dispatch decision.
- Audio starts only on a click (browsers require it) and stops when toggled off.

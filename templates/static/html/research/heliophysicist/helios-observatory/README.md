# Helios Observatory

A four-page site for a coronagraph station on Cerro Sombra, 3,412 m. Deep space ground, ice-silver instrument bands, one solar amber for everything you can press and one electric violet for the second passband.

Live preview: **https://p2xx3c.csb.app/** (editor: https://codesandbox.io/s/p2xx3c).

Open `index.html` in a browser. No build step, no package manager, no server: every page, stylesheet, script, font and 3D scene travels with the folder. `sandbox.config.json` sets `{"template": "static"}` so CodeSandbox serves the folder as it is.

## Pages

| File | What is on it |
| --- | --- |
| `index.html` | Full-bleed diagonal `clip-path` wipe slider over a Three.js r160 solar corona and orbiting coronagraph satellite, a scroll-poured X-ray flux gauge with class alerts, a hover-revealed deep field, an instrument ledger and the next open nights |
| `flares.html` | Sixteen transparent flare and sunspot cutouts with class chips, class-floor and peak-flux sliders, pagination, skeletons, an empty state, breadcrumbs, and a modal that becomes a bottom sheet on a phone |
| `corona.html` | A 288-cell magnetogram heat map with three projections, an ASCII space-weather shockwave with a time scrubber and replay, a telescope dome badge whose eyes follow the pointer, a popover, a tooltip, and a channel carousel that retunes the map |
| `book.html` | A three-step night-slot booking: date, slot and dome, instrument toggles and policy accordion, review with validation, and an issued gate reference with a copyable summary |

## Stack

Plain HTML, CSS and ES modules. Three.js r160 is vendored at `assets/vendor/three.module.min.js`; nothing else is imported at runtime.

- `assets/css/main.css` — the whole design system: tokens, layout, every component, the three responsive layouts and the reduced-motion block.
- `assets/js/site.js` — one module per page, each guarded by its own hooks, so all four pages share one file.
- `assets/js/solar.js` — the Three.js scene: solar surface shader, corona billboard, 950 coronal grains, prominence loops, the coronagraph satellite on its orbit, and the screen-space wipe mask.
- `assets/js/cutouts.js` — 16 generated transparent SVGs (no background plate, no card), produced by `helios-verify/gen-cutouts.mjs`.
- `assets/fonts.css` — Switzer and Commit Mono as woff2 data URIs, so type renders the same offline and on a text-only static host.

## The diagonal wipe

The hero upper layer (`.hero-euv`) is clipped with a CSS `clip-path` polygon whose two edges are the same seam: `x = 54% ± 14.35%` of the width, a 16° lean at 1440 × 900. The seam is driven by drag, by the slider handle (arrow keys, Home/End) and by a one-off reveal on first paint.

The shader receives the seam as a normalized screen value and applies the same line in `gl_FragCoord` space, so the corona's palette turns exactly where the clipped layer ends. Both the DOM edge and the 3D edge are computed from one number, so they cannot drift apart.

## Colour system

| Role | Hex | Where it lands | Contrast |
| --- | --- | --- | --- |
| Deep space | `#040712` | Ground, header, footer | — |
| Ice silver | `#E2E8F0` | Instrument bands, headings on dark | 16.31:1 on deep space |
| Solar amber | `#F59E0B` | Primary CTA, live flux, seam head | 9.36:1 on deep space; deep space on amber 9.36:1 |
| Electric violet | `#8B5CF6` | EUV passband, secondary marks, seam foot | 4.75:1 on deep space (borders, large type) |
| Violet light | `#A78BFA` | Small violet text on dark | 7.39:1 |
| Violet ink | `#6D28D9` | Violet text on ice silver | 5.76:1 |
| Ink soft | `#404D63` | Body copy on ice silver | 7.9:1 |

Amber controls always take deep-space ink, never white: `#040712` on `#F59E0B` is 9.36:1, while white on amber is 2.1:1. On the ice bands, amber is used only as a fill, never as small text, and violet drops to `#6D28D9` so it holds 5.76:1.

## Motion and noise

Seam drag, gauge pour, ASCII resolve, orbiting satellite, drifting grains and the toast stack. `prefers-reduced-motion: reduce` stops the orbit and drift, resolves the ASCII immediately, drops the pour animation and removes every transition. The Web Audio solar-wind hum is off by default, starts only on a click, and ramps in over half a second.

## Verified

- 48 layout checks across `index.html`, `flares.html`, `corona.html`, `book.html` at `1440×900`, `390×844` and `844×390`: zero horizontal overflow, exactly one `h1` per page, both fonts loaded, no console errors.
- 71 interaction checks: wipe drag/keyboard/clip-path, gauge fill and class threshold, alert toasts, sound toggle, galaxy reveal, ledger accordion, drawer open/Escape, chip and slider filtering, empty state, skeleton refresh, pagination, sheet open/next/Escape with focus restore, mobile bottom-sheet position, heat map modes and keyboard, ASCII scrub and replay, popover, tooltip, dome eyes, carousel retune, all three booking steps, validation, confirmation and reference.
- Live preview at `https://p2xx3c.csb.app/`: 64 checks passed there too — 12 page/viewport combinations (overflow, one `h1`, both fonts, console), the wipe drag, gauge pour, alert toast, deep-field reveal, flare chips and sheet, 288 magnetogram cells with modes and tooltip, ASCII, carousel, and the full booking flow through to the issued gate reference.

Telemetry on the site is simulated; the line is printed in the footer.

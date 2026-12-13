# Arden Maglev

A four-page template for a fictional superconducting maglev operator: a centered floating
monolith over a full-bleed Three.js scene of a cryogenic bogie held 15 mm above its guideway,
plus a sixteen-unit bogie library, a flux-instrumentation page and a three-step corridor
request. Static HTML, CSS and ES modules — no framework, no build step, no CDN.

- Live: **https://nz4jrr.csb.app/**
- Editor: https://codesandbox.io/s/nz4jrr
- Source: `templates/arden-maglev/`
- Deploy: CodeSandbox static (`sandbox.config.json` → `{"template":"static"}`)

## The idea

The hero is not a photograph beside a paragraph. It is a **centered monolith** — a floating,
corner-bracketed instrument panel carrying the line, the number and the live readout — over a
**full-bleed 3D guideway** where a superconducting bogie hangs on a magnetic field. The machine
runs the width of the viewport on glowing flux rails, past station gantries, and the monolith
floats above it rather than covering it.

Everything else follows the same instrument logic: a five-row system ledger, a scroll-poured
0 → 580 km/h gauge, a pinned horizontal walk through the corridor sections, and three subpages
that read like bench documentation rather than marketing.

## Palette & type

| Role | Colour |
| --- | --- |
| 60% structure | Deep Graphite `#090E14`, raised `#0F1A24` / `#16232F` |
| 30% surface | Cool Ice `#F1F5F9` alternating bands, hairlines `#CBD5E1` |
| 10% signal | Electric Cyan `#06B6D4` (primary CTA, live values), Laser Lime `#84CC16` (secondary, success) |
| Data tints | `#67E8F9` ice-cyan, `#A3E635` lime-light, `#8CA1B3` muted slate |

No warm cream, no terracotta, no gold. Surface bands alternate graphite → ice → graphite so the
page reads in strata rather than cards.

- **Switzer** (Indian Type Foundry, Fontshare free licence) for display and text.
- **Commit Mono** (Eigil Nikolajsen, SIL OFL 1.1) for every number, label, control and diagram.

Both are self-hosted in `assets/fonts/` and inlined as `data:` URIs at deploy time, so the
sandbox makes no external requests.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Centered floating monolith over the 3D bogie and cryo guideway; system ledger; pour-scroll 0 → 580 km/h gauge with a levitation-gap meter; pinned corridor strip; platform-alert toasts; cryo-coil and linear-motor audio toggle. |
| `bogies.html` | Sixteen bogies as transparent SVG line cutouts — side, end, plan and cryostat elevations — with duty chips, lift and cold-head range sliders, skeleton loading, an empty state, pagination, a detail modal / bottom sheet and deep links (`#AB-07`). Plus an interactive Hollin crossover and the coil architecture table. |
| `flux.html` | A 16 × 10 flux-density matrix with field switching, sweep and pinned probe readout; an ASCII-revealed eddy-current brake curve; twin optical gap sensors whose pupils follow the pointer; popover, metric tooltips and a coil-assembly carousel. |
| `corridor.html` | Three-step corridor request — corridor and run profile, optional conditions with live summary, validated contact form — plus a five-item FAQ accordion. |

## The 3D scene

`assets/js/hero.js` builds everything in code with three.js r160 (vendored, MIT):

- **Guideway** — 40 m concrete deck, two emissive flux rails with additive glow strips, cryogenic
  side walls with lit edges, speed dashes racing along the rails.
- **Bogie** — chassis, belly, skirt panels with cooling slots, two banded cryostats with
  cryocooler heads and transfer lines, four lift-coil pairs with lime levitation pads, linear-motor
  stator, four guidance magnets per flank, nose fairings, bolt rows and a rendered ARDEN SC-04 badge.
- **Station pylons** — seven gantries pass the platform and recycle, each with a lit bar and sign.
- **Motion** — the bogie breathes on its field (±6 mm world), rails pulse, dashes and gantries
  travel, the camera drifts with the pointer. Frame rate is capped at 45 fps, rendering pauses when
  the hero leaves the viewport or the tab is hidden, and `prefers-reduced-motion` renders one frame.
- **Framing** — four camera setups keyed to aspect ratio and viewport height, solved against the
  monolith's measured height so the machine sits in the band below the panel at 1440×900, 390×844
  and 844×390.
- **Fallback** — if WebGL is unavailable the canvas is replaced by a static SVG elevation.

## Components in use

| Component | Where |
| --- | --- |
| Floating monolith hero | `index` — centered panel, corner brackets, 11 s float, backdrop blur |
| Full-bleed 3D stage | `index` — three.js r160 scene, pointer parallax, reduced-motion still |
| Pour scroll gauge | `index` — 300vh sticky pin, speed 0 → 580, gap meter, stage swap, completion toast |
| Pinned horizontal strip | `index` — 280vh, track transform driven by scroll progress, 5 sections |
| Toast stack | every page — audio, cruise complete, filter reset, switch change, validation, request sent |
| Web Audio toggle | header on every page — cryo-coil 41.2/41.9 Hz bed, helium-vent noise, 116 Hz motor hum with LFO, 85 ms master ramp |
| Drawer / hamburger | all pages — full-height panel, Escape, focus trap, scroll lock, landscape-tight |
| Breadcrumbs | bogies, flux, corridor |
| Chips | bogies duty filter with counts |
| Range sliders | bogies lift (0–900 kN) and cold-head (4.2–9.6 K) |
| Skeleton | bogies filter changes |
| Empty state | bogies impossible filter pair |
| Pagination | bogies 6 per page, 3 pages |
| Modal / bottom sheet | bogies unit detail, focus trap, Escape, hash deep link, sheet under 720 px |
| Guideway switch | bogies — blade rotates 8.4°, lock pin, cryo loop and speed limit follow |
| Heat map | flux — 160 probes, three fields, sweep, pinned cell, hover/focus readout, legend |
| ASCII reveal | flux — 88 × 16 character plot of the eddy-current brake envelope, scroll-triggered, replay |
| Eyes that follow | flux — twin sensor housings, pupils track the pointer, blink cycle, live gap readout |
| Popover | flux — "How a gap is read" |
| Tooltips | flux — differential, pitch rejection, loop latency |
| Carousel | flux — five coil assemblies, arrows, dots, drag, keyboard |
| Stepper | corridor — 3 steps, progress line, validation, summary |
| Toggle switches | corridor — five run conditions + consent |
| Accordion | corridor — FAQ, single-open |
| Validated form | corridor — inline errors, focus management, reference on submit |

## Data

- `assets/data/bogies.js` — the 16 units (duty, lift, gap, current, cold head, coils, mass,
  corridor, year, note, drawing parameters) and the three switch states.
- `assets/data/flux.js` — the three field definitions, the 16 × 10 field function, five coil
  assemblies and 30 brake samples.
- No copy is generated at runtime; every string is in the markup or the data files.

## Structure

```
arden-maglev/
  index.html  bogies.html  flux.html  corridor.html
  sandbox.config.json
  assets/
    fonts/        Switzer + Commit Mono (woff2, inlined at deploy)
    fonts.css
    vendor/       three.module.min.js (r160, MIT)
    css/          base.css, index.css, bogies.css, flux.css, corridor.css
    js/           site.js, hero.js, pour.js, strip.js, bogie-art.js, bogies.js, flux.js, corridor.js
    data/         bogies.js, flux.js
  verify/         local server, overflow/shots, interaction audit, live check, deploy (not deployed)
```

## Verification

- **Headless Chromium** (`chrome-headless-shell`, SwiftShader) at `1440×900`, `390×844` and
  `844×390`: **0 px** horizontal overflow on all four pages, no application console errors.
- **Interaction audit** (`verify/audit.mjs`): **34 checks**, all passing — drawer + Escape, audio
  latch + toast, pour scroll driving speed and fill, pinned strip translate, duty chips, skeletons,
  empty state, reset, pagination, modal open/Escape, switch blade and limits, field switching,
  160 probes, probe readout, sweep, ASCII reveal, popover, carousel arrows and dots, live sensor
  readout, stepper validation, summary toggles, request confirmation with reference and accordion.
- **Live re-check on `csb.app`**: four pages × three viewports, fonts loaded (Switzer + Commit Mono),
  0 px overflow, correct h1 on each page. The only console noise is CodeSandbox's own
  `api/v1/sandboxes/nz4jrr/phishing` cross-origin check, which is host behaviour, not the app.
- Deliverable captures: `downloads/arden-maglev-live.png`, `downloads/arden-maglev-bogies.png`.

Arden Maglev is a fictional operator. No corridor is real, no slot is booked and no card is charged.

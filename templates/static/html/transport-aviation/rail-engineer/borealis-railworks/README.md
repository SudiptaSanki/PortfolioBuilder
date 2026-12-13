# Borealis Railworks

A four-page template for a fictional alpine locomotive works: an **index-first directory
hero** over a **full-bleed Three.js alpine electric locomotive and articulated pantograph**,
plus a sixteen-assembly traction library, a grade-and-adhesion instrumentation page and a
three-step path request. Static HTML, CSS and ES modules — no framework, no build step, no CDN.

- Live: **https://ym2jkt.csb.app/**
- Editor: https://codesandbox.io/s/ym2jkt
- Source: `templates/borealis-railworks/`
- Deploy: CodeSandbox static (`sandbox.config.json` → `{"template":"static"}`)

## The idea

The hero is not a paragraph beside a picture. It is a **works register**: six locomotive classes
as tabular rows — number, class, effort, mass, axles, power, status — each one opening a floating
outline on hover or focus, and each one deep-linking to its assembly fit. The rows sit above a
**full-bleed 3D band** where a BR-12 stands on snow-dusted catenary track, pantograph on the wire,
mountain ridge behind, snow falling. Drag to orbit, scroll to approach.

Everything else reads like works documentation rather than marketing: a five-system ledger in an ice
band, a scroll-poured 0 → 420 kN tractive-effort gauge with an adhesion-demand meter, and a pinned
horizontal walk through the five sections of the climb.

## Palette & type

| Role | Colour |
| --- | --- |
| 60% structure | Deep Slate `#070D19`, raised `#0D1626` / `#131E30` |
| 30% surface | Ice Fog `#F1F5F9` alternating bands, hairlines `#C7D3E0` |
| 10% signal | Volt Cyan `#06B6D4` (primary CTA, live values), Signal Red `#EF4444` (secondary, alarms) |

No warm cream, no terracotta, no gold. Bands alternate slate → ice → slate so the page reads in
strata rather than cards.

- **Switzer** (Indian Type Foundry, Fontshare free licence) for display and text.
- **Commit Mono** (Eigil Nikolajsen, SIL OFL 1.1) for every number, label, control and diagram.

Both are self-hosted and inlined as `data:` URIs in `assets/fonts.css`, so the sandbox makes no
external requests.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Index-first directory of six classes with hover/focus floating cutouts, over a full-bleed 3D locomotive and catenary scene (orbit by drag, camera approach on scroll). Works ledger, pour-scroll 0 → 420 kN gauge with adhesion meter, pinned five-section climb, toasts, traction-inverter and horn audio. |
| `traction.html` | Sixteen assemblies as **background-less transparent SVG cutouts** — bogie frames, pantographs, transformers, traction motors — with family chips, mass and height sliders, skeleton loading, empty state, pagination, a detail modal / bottom sheet, class deep links (`#BR-12`) and an interactive catenary tension rig. |
| `grade.html` | A 10 × 16 wheel-rail adhesion matrix with field switching, pinning and readout; an ASCII-revealed gradient braking envelope; twin track-geometry laser heads whose pupils follow the pointer; popover, metric tooltips and a permanent-way carousel. |
| `charter.html` | Three-step path request — haul and path, optional conditions with a live summary, validated contact form — plus a five-item FAQ accordion. |

## The 3D scene

`assets/js/hero.js` builds everything in code with three.js r160 (vendored, MIT):

- **Locomotive** — 19.4 m body extruded from a side profile, painted flanks drawn to a canvas texture
  (panel seams, louvres, doors, wordmark, livery), raked cab faces with twin windscreens, three-axle
  bogies with wheels, axleboxes, traction motors, dampers and sanders, air tanks, buffer beams.
- **Pantograph** — single-arm head built from connected struts: base frame, four insulators, lower arm,
  upper arm, pull rod, collector bar with horns, and an arc glow at the contact strip.
- **Catenary** — eleven masts with cantilevers and registration arms, contact and messenger wire,
  droppers, and a signal gantry with a red aspect.
- **Alpine ground** — procedural snow and ballast textures, sleepers with snow caps, rail heads,
  snow banks, three ridge layers with crest lines, a cold moon glow, fog and 900 drifting flakes.
- **Camera** — frames the machine to the band's aspect, orbits on pointer drag, approaches on scroll,
  and holds a single frame under `prefers-reduced-motion`.

## Controls that work

Drawer with focus trap and Escape, toasts, tooltips, popovers, bottom-sheet modals with focus return,
chips, range sliders, pagination, skeleton → grid loading, empty state, carousel with drag and arrow
keys, accordion, toggles, three-step stepper with per-step validation and a success receipt, deep links
into the traction library, and a Web Audio traction-inverter bed with a two-tone horn.

## Verification

Headless Chromium (SwiftShader) at `1440×900`, `390×844` and `844×390`: **0 px horizontal overflow**
and **no console errors** on all four pages (24/24 viewport checks), plus 31 scripted interaction
checks covering every control listed above (index 8/8, traction 7/7, grade 9/9, charter 7/7) and a
live pass on the deployed sandbox: chip filter, class deep link and the full three-step path request
with its reference receipt. Screenshots live in `verify/`.

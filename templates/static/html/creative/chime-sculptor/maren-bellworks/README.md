# Maren Bellworks

A four-page bellfoundry template: an interactive vertical curtain wipe comparing an
acoustic mode-shape blueprint with a cast bronze section, a full-bleed Three.js r160
induction foundry with a suspended cathedral bell, a scroll-driven pour gauge, and a
Web Audio struck-bell partial synthesis toggle.

## Stack

Zero build, zero dependencies beyond a vendored Three.js:

- `index.html`, `profiles.html`, `acoustics.html`, `casting.html`
- `assets/css/main.css` — design tokens, layout, components
- `assets/fonts.css` — Switzer (400/500/700) + Commit Mono (400/700) as inlined woff2
- `assets/js/site.js` — drawer, toasts, shared shell
- `assets/js/curtain.js` — clip-path split: drag, click, arrow keys, reset
- `assets/js/foundry.js` — Three.js scene (lathe bell, crucible, mould, sparks, ripples, pour scroll)
- `assets/js/audio.js` — additive bell partials, sound toggle
- `assets/js/profiles.js` — 16 SVG cutouts, chips, search, range filters, pagination, skeleton, empty state, modal / bottom sheet, draft
- `assets/js/acoustics.js` — partial heat map, Chladni ASCII reveal, following optics, popover, tooltip, carousel
- `assets/js/casting.js` — 3-step stepper, switches, live estimate, validation, success state, accordion
- `assets/vendor/three.module.min.js` — Three.js r160

## Palette (60/30/10)

| Role | Value |
| --- | --- |
| Ground, 60% | Deep Charcoal `#0A0D12` |
| Alternating band, 30% | Cool Quartz `#F3F6FA` |
| Primary action, 10% | Electric Emerald `#10B981` |
| Heat / measurement | Molten Amber `#F59E0B` |

No warm cream, no terracotta, no pure-black hero, no gradient mesh backgrounds.

## Pages

- **index** — curtain-wipe hero, Three.js crucible + suspended bell with ring ripples,
  1,150 °C pour gauge driven by scroll, toasts, bell-resonance sound toggle.
- **profiles** — 16 transparent SVG components (ribs, yokes, clappers, tuning forks),
  chips, search, two range sliders, modal on desktop and bottom sheet on mobile,
  pagination, skeleton loading, empty state, breadcrumbs, commission draft.
- **acoustics** — 7 × 6 partial-cent heat map with per-cell tooltips, an ASCII Chladni
  nodal-line plot with modal selection and replay, two pointer-following laser
  vibrometer heads, a method popover, and a strike-recordings carousel.
- **casting** — three-step stepper with validation, three toggle switches feeding a
  live estimate, an accordion, and a success state with a reference number.

## Behaviour notes

- Zero horizontal overflow at `1440×900`, `390×844`, `844×390`.
- Curtain: pointer drag, click-to-place, `ArrowLeft/Right` (±2, Shift ±8), Home/End,
  double-click resets to 50/50, ARIA slider semantics.
- Web Audio starts only on a user gesture; the toggle is non-blocking and the strike
  works visually with sound off.
- Respects `prefers-reduced-motion` (static 3D frame, no ASCII sweep animation).
- The casting form never sends anything: it validates locally and shows a mock
  reference. No payment is taken.

## Run locally

Any static server from this folder:

```bash
python3 -m http.server 8000
```

`csb.app` deployment uses `sandbox.config.json` = `{"template":"static"}` and no
`package.json`.

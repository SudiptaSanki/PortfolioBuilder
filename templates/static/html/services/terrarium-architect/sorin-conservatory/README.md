# Sorin Conservatory

A four-page winter botanical glasshouse and nocturnal conservatory template.
Static HTML/CSS/JS, no build step, no external CDNs. Fonts are self-hosted
(Switzer + Commit Mono), embedded as data URIs on the deployed copy.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Layered glasshouse hero, koi-basin ripple canvas, season swap (four climate houses), dome-biome zoom portal, house-pass toasts, bloom cards |
| `biomes.html` | 27-specimen index with house chips, temperature and humidity ranges, halftone hover plates, specimen dialog / bottom sheet, pagination, skeleton loading and an empty state |
| `night.html` | Spore-map canvas with pointer reveal, Pip the frog (eyes track the pointer, blinks), pollination tooltips and popovers, six-bloom carousel |
| `visits.html` | Three-step lantern booking with party stepper, Lantern Walk and Tea Pavilion switches, live total, validated details step, confirmation, and an accessibility accordion |

## Structure

```
assets/
  css/main.css      tokens, header, orbit dock, buttons, glass cards, toasts, footer
  css/index.css     home sections
  css/biomes.css    specimen index, dialog
  css/night.css     night map, frog, popovers, carousel
  css/visits.css    hero, stepper, form, accordion
  js/core.js        orbit dock, snowfall, reveal, toasts, Web Audio ambience
  js/pond.js        koi basin canvas (ripples, carp, lily pads)
  js/specimens.js   parametric botanical plate generator (28 species)
  js/biomes.js      filters, halftone plates, pagination, dialog
  js/night.js       spore map, frog, popovers, carousel
  js/visits.js      stepper, switches, validation, confirmation
```

## Palette

- Pine-charcoal `#0C1B18`, ice glass `#EEF6F4`
- Ink `#F0FDF9` / `#0C1B18`
- Electric mint `#10B981` (primary action), neon coral `#FB7185` (accent only)
- No warm cream, no terracotta

## Behaviour notes

- The orbit dock sits top-right on every page, opens with a radial fan and closes on
  Escape, a scrim click or a destination.
- Everything interactive is keyboard reachable: dock (arrow keys), carousel (arrow
  keys), dialog (focus trap), accordion (native buttons), switches (`role="switch"`).
- `prefers-reduced-motion` stops the pond, snowfall and spore drift and shows the
  spore map fully revealed.
- Date input defaults to the next Thursday and is clamped to the winter session.

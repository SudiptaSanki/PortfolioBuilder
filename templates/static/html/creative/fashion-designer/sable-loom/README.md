# Sable & Loom

Jacquard weavers in Halifax — a four-page template built as a static site with no build step,
no dependencies and no framework. Everything is hand-drawn SVG and plain DOM.

**Live:** https://64yrtd.csb.app/  ·  **Editor:** https://codesandbox.io/s/64yrtd

## The idea

The hero is a **four-column horizontal accordion**: the four sheds running this week, each a
full-height panel that opens on hover, focus, click or arrow key. The collapsed panels keep
their names on a rotated spine; the open one carries its set, draft and numbers.

Below it, the **cutout jacquard loom** is drawn in line on no ground at all, and comes apart on
scroll — warp beam, heald frames, reed and sley, shuttle, punch-card chain and cloth beam each
travel to their own station while a rail tracks progress and the parts list names the station
you are looking at.

## Pages

| Page | What is on it |
| --- | --- |
| `index.html` | Four-shed accordion hero, cutout loom scroll-explode, pour-scroll warp-tension gauge, cloth record, sample-card toast, Web Audio shuttle clack |
| `looms.html` | 16 background-less cutout parts, type chips, weight and year range sliders, skeleton load, empty state, pagination, part sheet (modal on desktop, bottom sheet on mobile), breadcrumbs |
| `weave.html` | Thread-density heat map (canvas, four structures), ASCII punch-card reveal, inspection loupe with eyes that follow the pointer, popover, tooltips, five-look carousel |
| `commission.html` | Three-step stepper, cloth radio cards, toggle switches, validated brief, review and reference number, FAQ accordion |

## Palette and type

- Midnight Indigo `#0D1024` — structural base and the cutout drawings
- Paper Mist `#F4F6FA` — alternating bands and the commission form
- Crimson `#E11D48` — primary actions, the live tension band, errors
- Acid Lime `#A3E635` — signals, working states, success

No warm cream, no terracotta, no pure black. Type is self-hosted and inlined as `data:` URIs in
`assets/fonts.css`: **Switzer** (Indian Type Foundry, Fontshare licence) and **Commit Mono**
(Eigil Nikolajsen, SIL OFL 1.1).

## Files

```
index.html · looms.html · weave.html · commission.html
sandbox.config.json          {"template":"static"}
assets/fonts.css             font faces, inlined
assets/fonts/*.woff2         source faces (not needed by the static build)
assets/css/base.css          tokens, header, drawer, footer, toasts
assets/css/home.css          accordion hero, loom explode, tension gauge, record
assets/css/looms.css         filter bar, cutout grid, sheet
assets/css/weave.css         heat map, ASCII card, loupe, carousel
assets/css/commission.css    stepper, form, switches, accordion
assets/js/site.js            drawer, toasts, Web Audio shuttle, reveals
assets/js/home.js            shed accordion, explode scroll, gauge
assets/js/looms.js           part data, SVG art, filters, paging, sheet
assets/js/weave.js           canvas density, ASCII, loupe, carousel
assets/js/commission.js      steps, validation, summary, accordion
```

## Notes

- Every interactive control is live: chips, both sliders, pagination, sheet open/close/request,
  weave structures, zoom, loupe keyboard, carousel dots/arrows/swipe, stepper, validation,
  toggles, accordion, drawer with Escape, sound toggle.
- `prefers-reduced-motion` freezes the loom at a mid-exploded state and the gauge at a fixed
  reading, and removes transitions.
- Layout verified at 1440×900, 390×844 and 844×390 with 0 px horizontal overflow on all four pages.

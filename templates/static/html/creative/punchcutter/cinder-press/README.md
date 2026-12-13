# Cinder Press

A four-page template for a Risograph print studio and type foundry: Mabgate Mills, Leeds. Built as a static site with no dependencies, no build step and no external requests.

## Pages

| Page | What is on it |
| --- | --- |
| `index.html` | Bento-blueprint hero with live specimen plates, an ink-drop mascot whose eyes follow the pointer, an ASCII proof panel, badges and stock meter; press-run ribbon with animated frames; a hover-reveal edition ledger with a sticky plate preview; a sticky specimen stack for the three type cuts. |
| `editions.html` | 26-edition catalogue with ink-family chips, a price range slider, an In stock / Archive / Everything segmented control, a slow-press skeleton toggle, pagination, an empty state, and a native dialog print-spec sheet that becomes a bottom sheet on phones. |
| `pressroom.html` | Season swap that reloads the poster in four ink pairs with an ink-temperature readout, an ink-density heat map overlay, a scroll-snap carousel of press sheets, paper tooltips and a comparison popover, and a 4× loupe inspector on the halftone. |
| `order.html` | Four-step quote wizard (count, paper and ink, artwork, details) with a live estimate card, a two/four-colour switch, field validation on blur and submit, and an FAQ accordion. |

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Chalk Paper | `#E8ECF0` | primary canvas |
| Pressroom Grey | `#DCE2E8` | secondary surface |
| Carbon Ink | `#111827` | text, dark bands |
| Graphite | `#4B5563` | secondary text, mono labels |
| Electric Vermilion | `#DC2626` | primary CTA, accents |
| Cobalt Registration | `#2563EB` | links, focus, secondary accent |

Printed artwork on the canvases uses Riso ink colours (fluor pink, federal blue, aqua, sunflower and the rest), which is what the plates are of. The interface itself stays on the six values above.

## Type

Self-hosted and served from `assets/fonts/`:

- **Switzer** (Indian Type Foundry, Fontshare free licence) in 400, 500, 600, 700.
- **Commit Mono** (Eigil Nikolajsen, SIL Open Font Licence 1.1) in 400, 700.

No Google Fonts, no CDN, no network request at runtime.

## How the plates work

`assets/js/plates.js` draws every printed image in the site on a canvas:

1. A mask is drawn offscreen (a letterform, bands, arcs, a grid, a wave, a paragraph of type, rays) at a third of the display size.
2. The mask is sampled on a rotated screen: 15° for the first drum, 75° for the second, dots sized by the square root of coverage, with a small seeded jitter.
3. The second drum is drawn first and the first drum over it with `multiply`, so the overlap darkens like real overprint.
4. Hover adds dot gain plus a misregistration drift, eased over 240 ms. `prefers-reduced-motion` and touch pointers skip it.
5. Canvas text re-renders once the webfont is ready, so specimen plates do not stick in the fallback face.

The ASCII panel samples the same mask into a character grid and swaps to a 92-tone ramp on hover. The loupe crops the plate canvas at 4× with smoothing off, so the dots stay hard.

## Verification

Every page was checked in headless Chromium at 1440×900, 390×844 and 844×390: no console errors, no failed requests, no horizontal overflow, and each control below was clicked or keyed through at least once (drawer open/close with Escape, mega menu, chips, slider, segmented control, skeleton toggle, pagination, dialog open/close, season swap, density toggle, carousel arrows and keys, paper popover, loupe pointer and arrow keys, stepper next/back, switch, accordion and form validation).

## Running it

Any static server works; open `index.html` directly or:

```
python3 -m http.server
```

`sandbox.config.json` is set to `{"template": "static"}` for CodeSandbox.

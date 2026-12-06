# Cairn Editions

A four-page portfolio for an independent art-book and monograph press in Leith. The build takes its cues from Stripe Press (tactile spines, serif-led hierarchy, one jacket colourway per edition) and from the Codrops wave-shader study (sine refraction, chromatic separation, gaussian click ripples).

Everything is static. No package manager, no CDN, no external request at runtime. Fonts ship as WOFF2 data URIs, artwork is drawn in Canvas 2D or inline SVG.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Perspective spine rack with hover lift, click-to-preview, scroll-scrubbed foil sheen, and a live wave-refraction proof bench with four sliders |
| `editions.html` | Eight-edition catalogue with live series counts, filtering, and a slide-over specification drawer deep-linked at `#ce-01` through `#ce-08` |
| `press-lab.html` | Wave bench with presets, cloth/foil/linen spine switcher, and a contrast inspector measured from rendered canvas pixels |
| `contact.html` | Manuscript intake with blur validation, inline errors, a live character counter, and a `CE-26-####` receipt |

## The wave bench

`assets/js/wave.js` paints a source plate once, splits it into three channel tints, then draws it back row by row. Each row is displaced by two sine octaves plus a sum of gaussian ripples, and the red and blue channels are offset by the chromatic amount. The four controls map to `uCell`, `uAmp`, `uChrom` and `uSpeed`.

- Click or tap the canvas to drop a ripple.
- Enter or Space on the focused canvas drops one at the centre.
- Pause, Ripple and Reset sit under the sliders.
- Presets in the press lab: Proof, Foil, Newsprint, Grain.

## Palette

Split-complementary jewel tones. Burgundy-plum carries the dark bands, dusty rose carries the reading surface, jade carries the panels, champagne is reserved for buttons and foil.

| Token | Hex | Use |
| --- | --- | --- |
| `--plum` | `#380b1d` | Dark bands, footer, drawer |
| `--plum-soft` | `#4a1128` | Jackets, secondary dark |
| `--jade` | `#115e54` | Panels, signal buttons |
| `--gold` | `#f3c969` | Buttons, foil rules |
| `--rose` | `#f5dfe6` | Paper tints |
| `--rose-pale` | `#faedf1` | Reading surface |
| `--ink` | `#260713` | Ink on gold |

No pure black and no warm cream. Every text pair shipped in the interface clears WCAG AA at body size; the press lab recomputes each pair from painted pixels rather than trusting the hex label.

## Local preview

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Verification

Tested in headless Chromium at 1440 × 900, 390 × 844 and 844 × 390. Checks cover horizontal overflow on all four pages, spine hover and preview, sliders and canvas response, filter counts, drawer open/close with Escape and backdrop, focus return, form validation, receipt and reset.

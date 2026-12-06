# Taro Acoustics

A four-page portfolio for a fictional acoustic architecture and sound sculpture studio in Marseille. Every visual is hand-drawn inline SVG or Canvas 2D. No images, no external fonts, no runtime requests.

**Live preview:** https://typp7n.csb.app/
**Editor:** https://codesandbox.io/s/typp7n


## Pages

| Page | What it holds |
| --- | --- |
| `index.html` | Modular expanding blueprint grid (six measured rooms), sticky overlapping plate deck (four chapters), scroll-driven signal path with measured arrival times |
| `installations.html` | Six filterable overlapping split bands, inline octave telemetry, slide-over spec drawer with `#ta-01` deep links and a focus trap |
| `acoustics.html` | Draggable before/after split-view comparator, RT60 slider with Sabine model, octave decay chart, live WCAG contrast readout |
| `contact.html` | Blur-validated acoustic brief with `aria-describedby` errors, character counter, `TA-26-####` receipt and reset |

## Interactions

- **Hero cells:** hover or keyboard focus opens a cell; click pins it. Each cell expands to show its octave decay and a live Canvas 2D impulse trace. Click the cell again, or move to another, to close it.
- **Sticky deck:** four `position: sticky` plates slide over each other on desktop (901 px wide and 620 px tall or more), each with a 34 vh reading buffer. Below that they stack in flow so nothing clips.
- **Signal path:** `stroke-dasharray` on a `pathLength="100"` path, driven by scroll progress. Reflection markers light as the pulse passes; the readout distance and delay are computed from the drawing at 40 px per metre and 343 m/s.
- **Installs:** filters, inline telemetry toggles, spec drawer with backdrop, Escape, focus trap and hash deep links. Reloading `installations.html#ta-03` opens the Tide Organ sheet.
- **Acoustics:** pointer drag on the drawing or the 44 x 44 handle, arrow keys, Home and End. Below 480 px the comparator becomes two stacked panels. The RT60 model is `0.161 x 420 / (32 + 0.75 x surface)`.
- **Contrast:** ratio computed from the two hex values with the WCAG relative luminance formula. `#149e75` is used for marks only; white text on it measures 3.4:1, so mint labels sit on `#0e7a5a` at 5.3:1.
- **Brief:** validates on blur, then live; each error is tied to its input with `aria-describedby` and `aria-invalid`; submit focuses the first invalid field; success swaps in a receipt with a copy button and a reset.

## Palette

| Token | Hex | Use |
| --- | --- | --- |
| Chalk | `#e9eef2` / `#f5f8fa` | 60 % ground |
| Petrol navy | `#0f2633` / `#173647` | 60 % ink and dark plates |
| Terracotta clay | `#b53e24` / `#cc4e31` | 30 % accent and primary buttons |
| Slate blue | `#335466` | 30 % secondary text and line work |
| Mint | `#149e75` / `#0e7a5a` | 10 % live marks, pass states, mint buttons |
| White | `#ffffff` | Ink on clay (5.71:1) and on mint deep (5.32:1) |

No `#000`, no `#09090b`, no warm cream or gold. Measured pairs: chalk on petrol 13.36:1, slate on chalk 6.91:1, muted slate on chalk 4.85:1, white on clay 5.71:1, white on mint deep 5.32:1, clay on chalk 4.89:1, mint deep on chalk 4.55:1. White on `#149e75` measures 3.40:1, so that mint is used for marks and fills only; every mint label sits on `#0e7a5a`.

## Verification

Checked in headless Chromium at 1440 x 900, 390 x 844 and 844 x 390:

- 0 page, script and request errors. The live host adds its own preview interstitial and a blocked phishing-check request; both are excluded as host chrome, not app errors.
- 0 horizontal overflow on all four pages at all three sizes.
- All six blueprint cells open by hover, click and keyboard, one at a time, with the Canvas trace running.
- The four sticky plates pin at 66 to 102 px, with 0 px of clipped content and a 34 vh reading buffer between plates.
- The signal path reaches `stroke-dashoffset: 0` with all reflection markers lit and measured arrivals of 31 / 33 / 55 / 71 / 88 ms.
- Filters return 2 rooms, 2 public and 2 sculpture projects; telemetry expands; the spec drawer opens from a button and from `#ta-03`, traps focus, closes on Escape and clears the hash.
- The comparator splits by pointer and arrow keys; presets produce 2.11 s bare and 0.59 s dead; the contrast sample updates from 13.36 to 5.71.
- The brief blocks with 3 errors and focus on the first field; a valid submit returns `TA-26-####`, and "send another" resets to a clean form.

## Type

Bricolage Grotesque, Public Sans and IBM Plex Mono, latin subsets embedded as base64 WOFF2 in `assets/fonts.css`. No Google Fonts request at runtime.

## Files

```
index.html
installations.html
acoustics.html
contact.html
sandbox.config.json
assets/
  fonts.css
  css/main.css
  js/site.js
  js/hero-grid.js
  js/deck.js
  js/installations.js
  js/acoustics.js
  js/contact.js
```

## Deploy

Static import: `sandbox.config.json` is `{"template":"static"}` and there is no `package.json`. Map this folder into the CodeSandbox Define API `files` payload, with each file's text content, to publish a `csb.app` preview.

# Forma Triad

A four-page static portfolio template for a product systems, motion and interactive design collective. No build step, no package manager, no framework. Open `index.html` and the site runs.

Live preview: https://9xh62n.csb.app/  
Editor: https://codesandbox.io/s/9xh62n

The studio, its projects, prices, staff, address and phone numbers are invented. Replace them before use.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Triadic hero with a live canvas, odometer metrics, three featured system cards, a four-step working loop, and a scope selector that rewrites the call to action. |
| `systems.html` | Eight case studies with discipline filters, expandable spec drawers, expand all, and deep links such as `systems.html#kettlepay`. |
| `lab.html` | A button bench for the lime offset, rose pill and dotted variants, with live CSS output, a contrast meter, and the token table. |
| `contact.html` | A project brief form with blur validation, a character count, a sample fill, and an in-page confirmation with a reference number. |

## Palette

Triadic harmony at 60 / 30 / 10.

| Role | Token | Value |
| --- | --- | --- |
| Canvas and statement bands | `--peri` | `#678cec` |
| Reading surfaces | `--surface` | `#eef2fd` |
| Deep ink and shadows | `--ink` | `#182033` |
| Rose feature panels and badges | `--rose` / `--rose-wash` | `#d49bae` / `#f5e6eb` |
| Primary action | `--lime` | `#bbcb50` |

Contrast pairs in use: navy on periwinkle 5.06:1, navy on lime 9.1:1, navy on rose wash 13.46:1, navy on rose 7.04:1, navy on paper 14.5:1. Every button label, badge and reading surface clears WCAG 2.2 AA.

The stylesheet uses OKLCH colour mixing for shadows and lines, `in oklch` gradients, chroma-tapered tints, tinted neutrals, and a Display-P3 override inside `@supports`.

## Interaction inventory

- Sticky header with a stuck state.
- Mobile drawer: focus trap, Escape to close, inert when shut, resize close, scrollable in landscape.
- Canvas 2D triad that follows the pointer, with a static fallback for reduced motion.
- Odometer counters that roll when the metrics band enters the viewport, plus a live counter that keeps ticking.
- Working loop tabs with arrow key navigation.
- Scope selector that rewrites the price, the timing and the call to action link.
- Case filters, per-case spec drawers, expand all, and hash deep links.
- Button bench with variant, size, radius, press travel, dot size and dot gap controls, generated CSS and copy.
- Contrast meter with live ratio and AA / AAA grades.
- Token rows that copy their hex.
- Brief form validation on blur, live clearing, submit summary, focus to the first error, sample fill, and reset.

All controls use a minimum 44 px hit area. Press states use `transform: translateY(n) scale(0.97)` so the plinth compresses under the cap.

## Type and assets

- Bricolage Grotesque (display), Instrument Sans (text), DM Mono (labels), all embedded as WOFF2 data URIs in `assets/fonts/fonts.css`. The build makes no font request.
- All art is hand-authored inline SVG or Canvas 2D. There are no raster images and no stock assets.

## Deploy

`sandbox.config.json` sets the CodeSandbox template to `static`. Keep `package.json`, `vite.config.js` and `package-lock.json` out of the folder, or CodeSandbox will treat the build as a bundler project and serve HTML for CSS requests.

## Files

```
forma-triad/
  index.html
  systems.html
  lab.html
  contact.html
  sandbox.config.json
  README.md
  assets/
    css/main.css
    fonts/fonts.css
    js/site.js
    js/index.js
    js/systems.js
    js/lab.js
    js/contact.js
```

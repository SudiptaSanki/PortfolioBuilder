# Sola Citrus

A four-page site for a small sparkling-citrus press in Burjassot, Valencia. Whole fruit goes in, four cans come out, and the shop side is built for bars and grocers rather than a cart.

Live: https://y7hlms.csb.app/ · Editor: https://codesandbox.io/s/y7hlms

Everything is hand-built: HTML, one CSS file, vanilla JavaScript, inline SVG and Canvas 2D. No frameworks, no build step, no external requests. The typeface is embedded as a base64 WOFF2, so the site renders identically offline and on CodeSandbox.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Poster hero with a Canvas carbonation field that reacts to scroll velocity and pointer, a hand-drawn can, the press story, and a scroll-pinned horizontal strip of four full-bleed tasting plates |
| `flavors.html` | Four-can tasting matrix (juice %, Brix, CO₂ volumes, kcal, profile), profile filters with live counts, and a slide-over case-pack drawer with size options, quantity, live total and a reservation link |
| `fizz-lab.html` | Carbonation workbench: Brix, CO₂ and lime-to-orange accent sliders, live Canvas bubble physics, a label that recolours as you drag, and a WCAG contrast readout that reports the real ratios |
| `stockists.html` | Ten stockists with live search, and a blur-validated sample-case form that issues an `SC-26-####` receipt and resets |

## Colour

Orange and cream carry the site; lime is spent on actions and promises (10%).

| Role | Hex | Notes |
| --- | --- | --- |
| Field | `#FFF0CC` warm citrus cream | Page ground |
| Surface | `#FFF7E2` cream | Cards, forms, receipts |
| Primary | `#FF5E00` blood orange | Plate fields, discs, display blocks |
| Deep orange | `#E04E00` | Display type on cream, 3.5:1 (passes large text) |
| Ink | `#2B1406` espresso rind | Body copy, 16.3:1 on cream |
| Secondary ink | `#4A2A14` | 11.4:1 on cream |
| Soft apricot | `#FFD9A0` | Mandarino plate, spec column rule |
| Accent | `#C4F042` electric lime | Buttons, badges, progress; `#1A2600` ink at 12.0:1 |
| Error | `#A32000` | 7.1:1 on cream |

The lime rule is enforced in the fizz lab: as type on cream it measures about 1.2:1, so the readout tells you to keep headlines in espresso and use lime as a fill. Buttons pair lime with `#1A2600` at 12:1.

## Type

**Familjen Grotesk** (OFL), variable 400–700, roman and italic, latin subset, embedded in `assets/fonts/fonts.css` as data URIs. No Google Fonts request at runtime.

## Interaction inventory

- **Hero carbonation** — ~30–96 bubbles sized to viewport, rising with wobble, pushed away from the pointer, accelerated by scroll velocity, cream-coloured where they cross the orange disc so they stay visible. Paused off-screen, static under `prefers-reduced-motion`.
- **Can tilt** — pointer parallax on fine pointers only; reset on leave.
- **Flavour strip** — pinned above 900 px: the section height is set to the track width so vertical scroll maps 1:1 to horizontal travel; four progress segments, one active dot, progress bar, keyboard focus scrolls the matching plate into view. Below 900 px it becomes a native scroll-snap track with the same dots.
- **Tasting filters** — `aria-pressed` toggles, live row count in an `aria-live` region.
- **Case drawer** — opens from either the table or a card, deep-links from `#sc-01`–`#sc-04`, Escape/backdrop close, focus trapped and returned, body scroll locked, two pack sizes, quantity 1–12, live total, and a reservation link that prefills the stockists form.
- **Fizz lab** — three ranges with numeric readouts and tasting notes, three presets, reset, click-to-agitate bubbles, HSL interpolation between orange and lime, and a contrast engine that reports AAA / AA / large-only / fail for both pairings. Copy recipe via Clipboard API with a `execCommand` fallback and toast.
- **Stockists** — live search across city, name, type and address, no-results state, per-field blur validation with `aria-invalid` and `aria-describedby`, submit focus handling, generated receipt, and a reset that clears errors.

## Verification

Local, headless Chromium at 1440×900, 390×844 and 844×390: **97 checks, 0 failures, 0 console/page/network errors**, no horizontal overflow on any page at any size, all internal links resolving, and every control above exercised.

Live on `csb.app`: four pages HTTP 200 with correct MIME types once the preview gate is passed, and the filters, drawer, receipt form, mobile menu and mobile strip all re-tested. CodeSandbox puts a one-time "Yes, proceed to preview" gate in front of new `csb.app` links and returns the document with HTTP 400 until it is clicked; that page and its phishing-check CORS errors are host behaviour, not app errors. The only other network calls are CodeSandbox's own banner font.

Screenshots: `downloads/sola-citrus-live.png`, `downloads/sola-citrus-mobile.png`.

## Notes

- The brief asked for a generated can/glass visual. The image tool returned `429 insufficient_quota` on every call, so the hero can and the citrus slices are hand-authored inline SVG (gradients, condensation, four fruit builds). Nothing in the site depends on a raster asset.
- Deployed through the CodeSandbox Define API as a static sandbox: `sandbox.config.json` is `{"template":"static"}` and there is deliberately no `package.json`, so CSS and JS are served with their real MIME types. Redeploys create a new sandbox ID.

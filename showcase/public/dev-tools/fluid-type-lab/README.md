# Fluid Type Lab

A zero-dependency fluid typography workbench for frontend developers: a `clamp()` scale builder, a variable-font bench, and a WCAG contrast pairer. Everything runs from a static folder — no build step, no package manager, no network calls.

Live: <https://df99p5.csb.app/> · Editor: <https://codesandbox.io/s/df99p5>

## What it does

**01 · Fluid scale engine**
- Min/max viewport sliders (`320`–`1600px`) and min/max base sizes (`12`–`32px`).
- Six modular ratios: `1.125`, `1.200`, `1.250`, `1.333`, `1.414`, `1.618`.
- Seven generated steps: `h1`, `h2`, `h3`, `h4`, `body`, `small`, `mono` (`0.9 × body`).
- A computed table with `px` and `rem` at `375`, `768`, and `1440px`, plus a live specimen frame at each width.
- Every step gets a real `clamp(min, preferred, max)` expression; the `h1` expression is copyable.

**02 · Variable font bench**
- Weight (`wght`), tracking (`letter-spacing`), line-height, and measure (`ch`) sliders.
- Switzer (100–900) and Commit Mono (200–700) embedded locally as WOFF2 data URIs.
- A clickable weight ramp, an editable specimen, and the rendered CSS declaration.

**03 · WCAG contrast pairer**
- Foreground/background color pickers with synced hex fields.
- Six curated pairs, a swap control, and live ratios.
- Pass/fail badges for AA and AAA at normal and large text sizes, plus the 3:1 UI threshold. Ratios use the WCAG 2.x relative-luminance formula.

**04 · Export drawer**
- CSS custom properties with `clamp()` values.
- Tailwind v4 `@theme` tokens (each text size ships with its line-height pair).
- A full stylesheet with `@font-face` declarations and base element styles.
- Clipboard copy with a `Copied!` confirmation.

Settings persist in `localStorage`. `⌘E` / `Ctrl+E` opens the export drawer; `Esc` closes it.

## Run it

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

The only files needed at runtime are `index.html`, `sandbox.config.json`, and `src/` (`fonts.css`, `styles.css`, `app.js`).

## Files

```
fluid-type-lab/
├── index.html
├── sandbox.config.json     # {"template": "static"} for CodeSandbox
├── src/
│   ├── fonts.css           # Switzer + Commit Mono WOFF2 data URIs
│   ├── styles.css
│   └── app.js
└── verify/                 # Puppeteer checks and screenshots (not deployed)
```

## Fonts

- **Switzer Variable** — Indian Type Foundry, distributed free via Fontshare (ITF Free Font License).
- **Commit Mono** — Eigil Nikolajsen, SIL Open Font License 1.1.

Both are embedded as `data:` URIs so the tool works offline and on static hosts that only store text files. The Full CSS export references local `./fonts/*.woff2` files instead of inlining them; point those URLs at your own copies.

## Verification

`verify/test-all.mjs` drives the local page in headless Chromium at `1440×900`, `390×844`, and `844×390`: it exercises every slider, ratio, viewport preview, curated pair, contrast field, drawer tab, and copy button, and checks for overflow, console errors, external requests, and embedded font loading. Run with:

```bash
node verify/test-all.mjs
```

Result at delivery: **65/65 checks passed**, no console/page errors, no external requests, zero horizontal overflow at all three viewports.

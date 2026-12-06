# Kroma Kinetic

A four-page static portfolio template for a kinetic typography, generative signage and exhibition systems practice. Swiss grid, hard offset buttons, a live type field on the home page, a filterable case grid with spec drawers, a working motion bench, and a validated project intake.

Everything is hand-built: HTML, one CSS file, vanilla ES5-style JavaScript, inline SVG and Canvas 2D. No frameworks, no build step, no external requests.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Hero with an interactive kinetic type canvas, variable-weight headline animator, services, field quote, three selected cases, project ticker, CTA |
| `work.html` | Eight case studies, category filters (Identity / Spatial / Signage), spec drawer with glyph set, motion rules, client specs, deliverables and palette |
| `motion-lab.html` | Interactive bench: three button archetypes, speed and overshoot sliders, live easing curve, WCAG contrast readout, copyable CSS |
| `contact.html` | Blur-validated intake form, scope selector, 600-character counter, generated `KK-26-####` booking reference |

## Colour system

Swiss Bold / Primary Twist, applied 60 / 30 / 10.

| Role | Hex | Notes |
| --- | --- | --- |
| Canvas | `#81cad6` sky-teal | Hero field; indigo ink sits at 8.7:1 |
| Reading surface | `#f4fafb` crisp paper | 15.3:1 with ink |
| Ink | `#15222e` deep indigo | Body copy, panels, borders |
| Contrast panel | `#15222e` deep indigo | Quote and stats band |
| Highlight | `#edcd44` citrus | Badges and stickers; 10.3:1 with ink |
| Accent | `#dc3e26` vermilion | Graphic accent, large display, rule lines |
| Button surface | `#cf3a22` vermilion AA | White text at 4.90:1 |

**One deliberate adjustment.** `#dc3e26` with white text measures 4.41:1 under WCAG 2.x, not the 4.8:1 often quoted for this palette. Button surfaces use `#cf3a22` (the same vermilion, darkened about 5%) so 13 px labels clear the 4.5:1 normal-text threshold. `#dc3e26` remains the accent colour for rules, art and large display type. The motion bench reports the real ratio of whatever pair is selected, including failures.

Other palette mechanics: chromatic indigo shadows instead of black, `in oklab` / `in oklch` gradients, tinted neutrals, and a Display-P3 override for the accent hues with sRGB fallbacks.

## Interaction inventory

- **Home canvas** — pointer repulsion, per-glyph velocity tilt, pulse on press, reset on resize, paused off-screen and when the tab is hidden. A `Pulse` button gives keyboard users the same effect.
- **Headline animator** — five words continuously interpolate weight 250–900 and width 76–120. Hover holds a word at 900/78. Pause button; static under `prefers-reduced-motion`.
- **Ticker** — CSS marquee with scroll-velocity skew, pauses on hover.
- **Work filters** — `aria-pressed` chips, live count, re-laid grid (12/7/5/4 column spans by visible order).
- **Spec drawer** — opens from card art, title, Open spec, or a `#kk-01` hash; Escape and backdrop close it; focus is trapped and returned; body scroll locks; deep links work on load.
- **Motion bench** — three archetypes, speed 120–900 ms, overshoot 0–100%, label colour switch, live bezier curve, contrast pass/fail for AA and AAA, play carriage, copy CSS, reset. Native radio and range inputs.
- **Contact** — validation on blur and submit, inline errors with `aria-invalid`, textarea counter, success panel with generated reference, reset flow. Nothing is sent; this is a static demo.
- **Mobile drawer** — Escape, scrim, focus trap, resize above 900 px closes it, body lock. 44 px hit areas throughout.
- **Liquid distortion** — an `feTurbulence` + `feDisplacementMap` filter animates over card art on hover.

## Accessibility notes

- Skip link, visible `:focus-visible` rings (vermilion on light, citrus on indigo).
- Body copy 15–18 px at 4.5:1 or better on its surface; large display at 3:1 or better.
- Every control is a real button, link, radio, range or input.
- All motion is optional: `prefers-reduced-motion` removes the ticker, canvas idle wave, weight animation and scroll reveals, and the bench still changes colour and border.
- Form errors are tied to fields with `aria-describedby`; the success panel takes focus.
- Drawers are `role="dialog"` with `aria-modal`, labelled panels and scroll containment.

## Run it

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Deploy on CodeSandbox

The folder is ready for the static Define API. Keep `sandbox.config.json` as `{"template": "static"}` and do not add `package.json`, `package-lock.json` or `vite.config.js`, or CodeSandbox will switch to a bundler and serve CSS with the wrong MIME type.

## Notes for the buyer

- All studio details, clients, projects, people, metrics and case figures are fictional template content. Replace them before publishing.
- The contact form validates locally and shows a demo reference. Connect your own endpoint in `contact.js` where the success panel is triggered.
- Fonts are Archivo (variable) and JetBrains Mono, both SIL Open Font License, subset to Latin and embedded as base64 in `assets/fonts/fonts.css` so the site works offline and on static hosts with no font CDN.
- Case art is generated by `assets/js/art.js` — one function per project, all inline SVG. Edit a function, or map a case to a new key in `cases.js`.

## File map

```
kroma-kinetic/
├── index.html
├── work.html
├── motion-lab.html
├── contact.html
├── sandbox.config.json
├── README.md
└── assets/
    ├── css/main.css
    ├── fonts/fonts.css
    └── js/
        ├── site.js      shared header, drawer, clock, reveals, ticker, toast, clipboard
        ├── art.js       eight inline-SVG case artworks
        ├── cases.js     case data + card markup
        ├── home.js      canvas type field, weight animator, selected cases
        ├── work.js      filters + spec drawer
        ├── lab.js       motion bench
        └── contact.js   intake validation + reference
```

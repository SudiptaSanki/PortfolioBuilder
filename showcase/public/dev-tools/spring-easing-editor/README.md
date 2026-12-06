# Spring & Easing Curve Editor

A visual workbench for spring physics and cubic-bezier easing that writes the code for you: real CSS `linear(...)`, Web Animations API, Motion/Framer configs, and an SVG path.

Zero dependencies, zero build step. Open `index.html` and it runs.

## What it does

**Two curve models**
- **Spring physics** — stiffness (50–800), damping (4–60), mass (0.5–4), initial velocity (−6–10). The curve is solved analytically as a damped harmonic oscillator, not numerically integrated, so every readout is exact.
- **Cubic bezier** — draggable P1/P2 handles on the SVG canvas plus numeric inputs. Y is allowed outside 0–1 so overshoot curves (back-out) can be authored.

**Live preview, one clock**
Four real UI targets animate from the same progress value:
- `translateX` toast pill
- scale / pop card
- off-canvas drawer with scrim
- 3D `rotateY` icon

A comparison lane races the current curve against a second easing (Ease, Linear, Material, Back out, Ease in-out) so timing differences are visible side by side. The timeline can be played, paused, replayed, looped, scrubbed, and stepped with the keyboard.

**Export**
| Tab | Output |
| --- | --- |
| CSS | `linear(...)` sampled from the spring (or native `cubic-bezier(...)` in bezier mode) |
| WAAPI | `element.animate()` with the same easing string |
| Motion | `transition={{ type: 'spring', … }}` or a bezier ease array |
| SVG | A normalised 0–100 path of the response |

Every tab has one-click copy with a `Copied!` state. The share link encodes the entire state in the URL hash, so a curve can be sent to another person.

## Keyboard

| Key | Action |
| --- | --- |
| `Space` | Play / pause |
| `R` | Replay from the start |
| `←` `→` | Scrub by 1% (hold Shift for 5%) |
| `Tab` + arrows | Focus a bezier handle, nudge by 0.01 (Shift 0.05) |

Reduced-motion users get a paused, static preview; playback stays available on demand.

## Files

```
index.html              markup and panels
styles/fonts.css        Switzer + Commit Mono, embedded as WOFF2 data URIs
styles/app.css          the charcoal workbench
src/motion.js           spring + bezier maths, presets, sampling
src/exporters.js        CSS / WAAPI / Motion / SVG generators
src/main.js             state, graph rendering, drag, clock, UI wiring
sandbox.config.json     {"template": "static"}
```

No npm packages, no bundler, no network requests at runtime.

## Run locally

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Verification

`58` automated checks pass in headless Chromium at `1440×900`, `390×844`, and `844×390`: zero horizontal overflow, zero console/page errors, mode switching, handle dragging, all presets, number inputs, replay/loop/scrub, export tabs, `CSS.supports()` parsing of the generated easing, WAAPI string validity, SVG XML validity, clipboard contents, share-link restore, and reduced motion.

## Deploy

The folder is a static site with no build step. `sandbox.config.json` pins CodeSandbox's static template, so uploading `index.html`, `styles/`, and `src/` (without a `package.json`) serves the tool directly at `https://<sandbox>.csb.app/`.

## Notes on the maths

- The spring step response is solved in closed form for all three damping regimes (under-, critical, over-damped), including initial velocity.
- Settle time is the last moment the response is further than 0.15% from its target, plus a 45 ms tail, rounded to 10 ms.
- `linear()` stops are sampled at even time steps (about 12 ms each, 24–64 stops) so the CSS output stays compact and every stop is exact at its time.
- Bezier x is solved with Newton–Raphson and a bisection fallback; y is never clamped, so overshoot and anticipation curves survive the round trip.

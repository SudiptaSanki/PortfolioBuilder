# Refract — shader & mesh gradient studio

A zero-dependency studio for nine real-time GLSL backgrounds. Pick a shader, tune
the five uniforms, recut the four-stop palette, test a card on top of it, then take
the code out: vanilla WebGL, a CSS mesh fallback, or a complete page.

Open `index.html` from any static server. No build step, no npm, no framework.

```
index.html              shell: topbar, rails, stage, export drawer
styles/fonts.css        Switzer + Commit Mono as WOFF2 data URIs (no font requests)
styles/app.css          charcoal shell, hairlines, one cyan signal colour
src/shaders.js          GLSL prelude, nine shader bodies, fragment assembly
src/palettes.js         six curated palettes + per-shader opening angle
src/engine.js           WebGL program cache, uniforms, pause, resize, thumbnails
src/export.js           vanilla WebGL / CSS fallback / full HTML codegen
src/main.js             state, controls, drawer, clipboard, downloads
sandbox.config.json     {"template": "static"}
```

## The shader contract

Every effect is one fragment shader with the same uniforms, so the engine and the
exports never change between shaders:

| uniform | control | range |
| --- | --- | --- |
| `uTime` | Speed (accumulated) | 0 – ∞ |
| `uScale` | Scale | 0.4 – 2.6 |
| `uWarp` | Warp | 0 – 1 |
| `uAngle` | Angle | 0 – 360° |
| `uGrain` | Grain | 0 – 1 |
| `uC0`–`uC3` | Base / Low / High / Peak | any hex |
| `uRes` | canvas size | device pixels |

`uGrain` and `uAngle` are applied in the shared `main()` pass, so every shader
answers both. Each shader body defines `vec3 shade(vec2 uv)`.

## Shaders

Ambient Mesh · Grainy Aurora Mesh · Liquid Chrome · Simplex Plasma · Iridescent Silk ·
Topo Contour Waves · Glass Caustics · Halftone Gradient · Noise Dither Field

## Export

- **Vanilla WebGL** — a `.js` file with the vertex shader, the fragment shader, the
  uniform wiring and a resize-aware render loop. Attach it to `<canvas id="shader">`.
- **CSS mesh fallback** — layered radial gradients drifting under a blur, with a
  `prefers-reduced-motion` guard. Same colour story, no noise: an approximation.
- **Full HTML** — a self-contained page that runs the shader full-bleed.
- **`.glsl`** — the current fragment shader on its own.

Copy uses the async clipboard API with an `execCommand` fallback, and reports
`Copied!` only when the write resolves.

## Verification

The harness runs headless Chromium at 1440×900, 390×844 and 844×390 in two passes,
because the container's thread budget makes one long browser session flaky:

```
node ../shader-verify/verify-desktop.mjs      # 73 checks, 1440×900
node ../shader-verify/verify-responsive.mjs   # 29 checks, phone + landscape
```

Every shader is sampled for pixels, every slider checked against its uniform, copy
and download captured, the drawer opened and escaped, and the exported page loaded
on its own. Results land in `../shader-verify/report-desktop.json`,
`report-responsive.json` and the merged `report.json`.

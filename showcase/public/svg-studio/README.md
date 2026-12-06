# Shape Forge

A generative SVG pattern studio: thirty-two parametric pattern engines across eight families,
each one a live `<svg>` you can tune, copy and download.

- **Catalogue** (`#/`) — every engine rendered as live vector geometry, filterable by family and searchable by name, category or tag.
- **Saved** (`#/saved`) — hearts keep patterns in `localStorage`, so the shelf survives a reload.
- **Editor** (`#/pattern/{slug}`) — a large stage (dark, paper or transparent checker), the live node/path count, six to ten pattern-specific sliders with synced numeric fields, stroke and background swatches, seeded randomisation and reset. Copy SVG / Download .svg produce a standalone file with `xmlns` and a `1000 × 1000` viewBox.

## Families

| Family | Engines |
| --- | --- |
| Grid | Corner Lattice · Pivot Tiles · Crosshatch Field · Receding Matrix |
| Radial | Funnel Well · Spoke Burst · Crescendo Arcs · Polar Mesh |
| Flow | Ribbon Stream · Contour Drift · Curl Vectors · Woven Currents |
| Noise | Terrain Ridges · Perlin Horizon · Static Grain Grid · Signal Decay |
| Isometric | Stepped Plinths · Sine Cube · Axonometric Louvers · Faceted Blocks |
| Distortion | Lens Warp Grid · Ripple Interference · Moiré Pinch · Wave Shear |
| Organic | Phyllotaxis Bloom · Cellular Voronoi · Coral Branching · Ripple Rings |
| Physics | Orbit Attractors · Pendulum Harmonics · Spring Lattice · Gravity Wells |

## Structure

```
index.html            shell, top bar, footer
styles/fonts.css      Switzer + Commit Mono embedded as WOFF2 data URIs
styles/app.css        one charcoal theme, two preview stages
src/main.js           router, catalogue, editor, events
src/store.js          saved patterns, stage preference, clipboard, download
src/util.js           seeded PRNG, value/fBm noise, SVG element context, serialiser
src/patterns/         one module per family, plus params helpers and the catalogue index
```

No framework, no build step, no network requests: the page is a folder of ES modules.

## Run locally

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080/
```

## Notes

- Every engine is deterministic: the same seed produces the same drawing. `Randomize seed` draws a new one.
- The stage switcher swaps the pattern's own ink and background for the paper counterpart until you edit a colour yourself.
- Copy and download both serialise the current parameter state, so what you see is exactly what ships.
- Deployed as a static CodeSandbox sandbox (`sandbox.config.json` → `{"template": "static"}`).

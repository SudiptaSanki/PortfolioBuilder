# Yuki Sato — creative direction portfolio

A four-page studio site for a fictional Tokyo creative director, built around a real human head scan that follows the pointer in Three.js.

## Run it

It is a static site. Open `index.html` through any static server (the ES modules need `http`, not `file://`):

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

There is no build step, no package manager and no external request at runtime. Fonts, the head model and every texture are embedded in the files.

## Pages

| File | What is on it |
| --- | --- |
| `index.html` | Split hero with the live bust, hover-reveal ledger of six projects, practice band, studio footer |
| `work.html` | Filterable archive of eight projects and a split-screen case study overlay (deep links, arrow keys, Escape) |
| `motion.html` | Four studies: text scramble, weighted CSS cube, nine-strip blinds, Commit Mono weight axis |
| `about.html` | Manifesto, portrait still, track record, validated inquiry form |

## The head

- Geometry: `LeePerrySmith.glb`, a photogrammetry scan of a real human head by Lee Perry-Smith / Infinite Realities, used by the three.js examples. Licensed **CC BY 3.0** — the credit line sits in every footer.
- Files: `assets/models/LeePerrySmith.glb` (source, 405 KB) and `assets/js/head-model.js` (the same bytes as a data URI, so the deployed page needs no binary request and works on hosts that only accept text).
- Runtime: Three.js r187 (`assets/vendor/three.module.js` + `three.core.js`, minified) and `GLTFLoader`. Studio lighting is three directional lights plus a PMREM environment generated from a canvas gradient; the skin is `MeshPhysicalMaterial` with a procedurally painted colour map and roughness map.
- Behaviour: yaw and pitch ease toward the pointer with frame-rate-independent damping, the head drifts slowly when nobody is pointing, the chest breathes, a tap or click produces a damped nod and a rim-light flash. It pauses when scrolled out of view or when the tab is hidden, and honours `prefers-reduced-motion`.
- Fallback: if WebGL is unavailable the panel says so instead of showing an empty box.

## Design system

- Palette: bone `#F6F2EA`, espresso `#1F1815`, terracotta `#C94A29` (text-safe `#A93A1C` / `#B8401F`), sage `#6D8C78` (text-safe `#54715E`).
- Type: Switzer (400–800) and Commit Mono (variable 200–700), both embedded as WOFF2 data URIs in `assets/fonts.css`.
- Layout: split hero, hairline ledger rows, asymmetric essay spreads, a full-bleed dark practice band. No pills, no numbered eyebrows, no card grids, no gradient text.

## Verification

Checked in headless Chromium at 1440×900, 390×844 and 844×390: no horizontal overflow, no console errors, WebGL model rendered, every filter, case link, arrow-key step, Escape close, drawer item, cube drag and slider control exercised.

## Credits

- Head scan: Lee Perry-Smith, Infinite Realities — CC BY 3.0.
- Switzer: Indian Type Foundry, ITF Free Font License.
- Commit Mono: Eigil Nikolajsen, SIL OFL 1.1.
- Three.js: MIT.

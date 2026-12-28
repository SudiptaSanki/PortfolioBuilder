# Living Background #01 — Real Koi Pond

A photorealistic, interactive koi pond that lives behind your website's headline. Real koi cutouts swim on a bending mesh spine, sunlight breathes across mossy garden rocks, lily pads and Japanese maple leaves float on the surface, and every pointer move draws dual-tone ripples across the water. Zero dependencies. Pure Canvas 2D. No audio, no WebGL, no network calls after load.

**Quick search keywords (typo-tolerant):** koi pond background · koi fish living background · coiffish / coi fish / koy fish / koipond · real koi pond hero · interactive water background · canvas pond animation · water ripples background · ripple physics · mouse ripple · click splash · lily pad / lotus pad · japanese maple leaf · autumn leaves floating · sunlight on rocks · dappled sunlight · mossy garden rocks · japanese zen garden pond · smartduke koi-pond inspired · living background 01 · real image background · photorealistic background · photo cutout background · react hero background · next.js hero background · vue background · tailwind hero pond · drop-in website background · animated landing page background · zero dependency canvas background · subtle moving background · pond hero section · aquarium koi top view · nishikigoi · kohaku · yamabuki ogon · taisho sanke · hariwake · koi cutout · transparent koi png · webp koi.

> Aliases people actually type: *koi, koipond, koy pond, coy pond, coi pond, coi fish, coiffish, coifish, koyfish, nishiki goi, zen pond, lilypad, lilly pad, lili pad, mapleleaf, water ripple, water rippels, rippels, sun light shafts, moss rocks, living backround, liveing background, backgound, herro background.*

---

## 01 — Why

A still hero photograph holds attention for a moment, then sits frozen. A looping video is 5–20 MB, fights mobile autoplay, and cannot answer a cursor. WebGL scenes are heavy to load and hard to keep accessible.

This background keeps a **real high-resolution top-down Japanese pond photograph intact** — the pebbles, slate, emerald shadows and mossy rocks are genuine photography, not a drawing — and animates only what a living pond would move:

- four **real koi photographs** (alpha cutouts) whose actual bodies, fins and tails bend as they swim;
- **sunlight** that karaoke-breathes across the exact mossy rocks photographed in the scene;
- **caustic light ribbons** drifting over the pebbles so the bed reads as submerged under clear moving water;
- **lily pads and maple leaves** drifting, rotating and nudged aside by passing ripples;
- **ripples** that follow the pointer and burst into multi-ring splashes on click or tap;
- **reactive fish** — Scatter (flee) or Curious (glide toward the pointer, like waiting for feed).

The result reads as *a place*, not a picture — with no video file, no WebGL, no fonts, no audio and no dependencies. Total ship weight including every sprite is **about 0.68 MB**.

---

## 02 — What

### Files

| Path | Role |
| --- | --- |
| `index.html` | Interactive demo: editable sample headline, collapsible floating control dock, Code drawer. |
| `src/demo.css` | Demo chrome only (the engine ships zero CSS). |
| `src/demo.js` | Demo wiring: speed, fish mode, ripples, headline, pause, drawer, copy buttons. |
| `src/snippets.js` | The copy-ready React / HTML / Tailwind snippets shown in the drawer. |
| `koi-pond.html` | Standalone plain HTML drop-in example (no controls — just the pond + copy). |
| `KoiPond.tsx` | Zero-dependency React 18+ / TypeScript component with typed props and an imperative ref handle. |
| `src/koi-pond-engine.js` | The engine: asset loading, cover framing, simulation, rendering, interaction, lifecycle. |
| `src/koi-pond-engine.d.ts` | TypeScript declarations for the engine module. |
| `assets/embedded-assets.js` | Generated bundle of every WebP sprite as a base64 data URI (`window.KOI_POND_ASSETS`) for text-only hosts. |
| `build-embed.py` | Regenerates `assets/embedded-assets.js` from `assets/web/*.webp`. |
| `assets/pond-bed-raw.png` … | Generated source raws + transparent PNG cutouts (full resolution). |
| `assets/web/*.webp` | Optimized runtime sprites (what the engine loads if you don't pass `assets`). |

### Asset table

| Sprite | Source | Cutout PNG | Runtime WebP | Size |
| --- | --- | --- | --- | --- |
| Pond bed (no fish) | `pond-bed-raw.png` | — | `assets/web/pond-bed.webp` | 1152 × 864 · 271.7 KB |
| Kohaku koi (red & white) | `koi-kohaku-raw.png` | `koi-kohaku.png` 900 × 366 | `assets/web/koi-kohaku.webp` | 35.3 KB |
| Yamabuki Ogon koi (gold) | `koi-yamabuki-raw.png` | `koi-yamabuki.png` 900 × 388 | `assets/web/koi-yamabuki.webp` | 42.4 KB |
| Taisho Sanke koi (tri-colour) | `koi-sanke-raw.png` | `koi-sanke.png` 900 × 363 | `assets/web/koi-sanke.webp` | 34.8 KB |
| Hariwake koi (silver & copper) | `koi-platinum-raw.png` | `koi-platinum.png` 900 × 451 | `assets/web/koi-platinum.webp` | 48.4 KB |
| Lily pad | `lily-pad-raw.png` | `lily-pad.png` 514 × 520 | `assets/web/lily-pad.webp` | 38.2 KB |
| Japanese maple leaf | `maple-leaf-raw.png` | `maple-leaf.png` 507 × 520 | `assets/web/maple-leaf.webp` | 40.5 KB |

All cutouts were produced with `rembg` (`isnet-general-use`), then post-processed in `PIL`/`numpy`: soft alpha threshold (removes residual studio shadow), white-background un-mixing on semi-transparent edges (no white halos), tight transparent-bbox crop and downscale to 900 px (koi) / 520 px (pad, leaf). `assets/embedded-assets.js` is 682.1 KB (0.67 MB) — the whole deploy payload is under 0.9 MB.

### Rock coordinates targeted by sunlight

Measured from `pond-bed-raw.png` (1152 × 864), stored as normalised `(x, y)` fractions of the photograph in `ROCKS` inside the engine:

| Rock | Heart (x, y) | Radius | Intensity | Shaft |
| --- | --- | --- | --- | --- |
| Upper-left mossy boulder | 0.235, 0.155 | 0.205 | 1.00 | 1.00 |
| Upper-left lower lobe | 0.085, 0.275 | 0.125 | 0.82 | 0.55 |
| Top-edge stone | 0.520, 0.035 | 0.090 | 0.50 | 0.35 |
| Right-middle boulder | 0.915, 0.585 | 0.125 | 0.95 | 0.80 |
| Lower-right mossy boulder | 0.730, 0.868 | 0.150 | 1.00 | 0.90 |
| Right-lower stone | 0.915, 0.862 | 0.100 | 0.80 | 0.50 |

The engine maps these fractions through the same `cover` framing transform as the pond bed, so the sun pools land on the photographed rocks at any viewport size or aspect ratio. Each pool is modulated by a two-frequency canopy-breeze breath and a small drifting hot-spot; each shaft streams in from the upper-left along a ~53° light direction.

### Engine internals (`src/koi-pond-engine.js`)

- **Framing** — `cover` scale + focal point (`0.5, 0.5` landscape; `0.43, 0.48` portrait) so the mossy rocks stay in frame on a phone.
- **DPR** — canvas backing store capped at `min(devicePixelRatio, 2)` on `high`, `1.5` on `medium`, `1` on `low`.
- **Caustics** — two families of travelling sine ribbons (9 horizontal + 7 vertical on high) drawn into a half-resolution offscreen canvas with `lighter` compositing, plus a slow diagonal shimmer sweep; composited over the bed with `screen` at 0.72, and again over the fish at 0.26 so the water light sits *on top* of them.
- **Sunlight** — pools + flickering hot-spot + diagonal shaft per rock, drawn into a quarter-resolution offscreen layer and composited with `screen`. `sunlight` prop scales the whole layer (`0`–`1.5`).
- **Koi mesh-spine swimming** — each koi sprite is cut into **20 vertical slices** (16 medium / 12 low). For slice `i` at body coordinate `u ∈ [0, 1]`, lateral offset is `A · (amp(u) − amp(0.42)) · sin(phase − 6.3u)` where `amp(u)` ramps smoothly **head 0.04 → torso 0.18 → tail 0.95**; each slice is translated laterally and rotated to the local tangent `atan(d lat/ds)`. `A = 0.105 · L · ampMul · (0.85 + 0.45 · agitate)`, so the tail literally sweeps, the torso flexes and the head barely moves. Two tinted copies per koi (`deep` water veil) give swim depth; a pre-blurred black silhouette is sliced the same way for the submerged drop shadow, offset down-right and lagging 0.3 rad behind the body wave.
- **Steering** — per-fish wander (two incommensurate sines) + boundary-ellipse centring + rock avoidance + neighbour separation; critically damped turning (`turnVel`); speed couples to tail-beat frequency and `agitate`.
- **Fish modes** — `scatter`: pointer within ~30% of the short edge triggers an away-heading steer, 1.75× speed, `agitate` 1.5 and faster wag for ~1.5 s. `curious`: fish glide toward the pointer and orbit it (~11.5% of short edge) while the pointer has been active in the last 7.5 s. Splash events add a heading kick and burst speed in both modes.
- **Floaters** — 5–6 lily pads and 6 maple leaves with slow currents, gentle bob/rotation, blurred shadows, and impulse push (linear + angular) from every ripple.
- **Ripples** — hover: 2-ring dual-tone ripple every ~4.5% of the short edge / ≥70 ms (life 1.95 s, radius 15.5% of short edge). Click/tap: 4 queued bursts (3-ring splash + 2-ring + 1-ring + bright drop flash), 5 ripples total. Each ring = cool trough stroke offset down-right + warm `screen` highlight crest + wide glossy band, all fading with `(1 − p)^1.55`.
- **Lifecycle** — `requestAnimationFrame` loop skips work when `IntersectionObserver` reports off-screen or `document.hidden`; `prefers-reduced-motion: reduce` enters calm mode (0.18× sim pace, half wag amplitude, dimmer caustics, hover ripples off, half-strength splash); `ResizeObserver` re-frames without reloads.
- **Audio** — none. The engine contains no `AudioContext`, `<audio>` or sound code (verified: 0 audio API calls during the full test sweep).

### Options

| Option | Type | Default | Notes |
| --- | --- | --- | --- |
| `assets` | `{ bed, koi, lilyPad, mapleLeaf }` | `./assets/web/*.webp` | URLs or data URIs; e.g. `window.KOI_POND_ASSETS`. Read once on mount. |
| `speed` | `number` | `1` | Simulation speed multiplier (dock presets 0.5× / 1× / 2×). |
| `interactive` | `boolean` | `true` | Pointer / touch ripples and fish reactions. |
| `fishMode` | `'scatter' \| 'curious'` | `'scatter'` | Flee or approach the pointer. |
| `fishCount` | `number` | `6` | 1–12 koi. |
| `sunlight` | `number` | `1` | 0–1.5 multiplier on pools & shafts. |
| `paused` | `boolean` | `false` | Freeze on the current frame; Play resumes seamlessly. |
| `quality` | `'high' \| 'medium' \| 'low'` | `'high'` | DPR cap, slice count, offscreen scales. |
| `reducedMotion` | `'auto' \| 'off'` | `'auto'` | `auto` follows `prefers-reduced-motion`. |
| `seed` | `number` | `20261227` | Deterministic composition. |
| `onReady` | `(pond) => void` | — | Fires once sprites are decoded and the scene is built. |

Imperative API (`pond`): `setOptions(partial)`, `getOptions()`, `pause()`, `play()`, `setPaused(bool)`, `splash(x, y)`, `pointerMove(x, y)`, `resize()`, `getState()`, `destroy()`.

---

## 03 — How

### React / Next.js

1. Copy `KoiPond.tsx`, `src/koi-pond-engine.js`, `src/koi-pond-engine.d.ts` and `assets/web/` (or `assets/embedded-assets.js` with `window.KOI_POND_ASSETS`) into your project.
2. Put the pond behind a `position: relative` hero:

```tsx
<section style={{ position: 'relative', minHeight: '100svh', overflow: 'hidden' }}>
  <KoiPond style={{ position: 'absolute', inset: 0 }} fishMode="scatter" />
  <div style={{ position: 'relative', zIndex: 1 }}>Your headline here</div>
</section>
```

3. Content layered above with `relative z-10` (Tailwind: `<KoiPond className="absolute inset-0" />`) stays clickable — the engine listens on `window`, maps pointer coordinates to the canvas rect, and ignores events whose target is a button, link, input, dialog, or `contenteditable` element.

### Plain HTML (no build step)

```html
<section class="hero">
  <div id="koi-pond" class="hero__pond"></div>
  <div class="hero__content"><h1>Your headline here</h1></div>
</section>
<style>
  .hero { position: relative; min-height: 100svh; overflow: hidden; }
  .hero__pond { position: absolute; inset: 0; }
  .hero__content { position: relative; z-index: 1; }
</style>
<script src="./assets/embedded-assets.js"></script>
<script type="module">
  import { createKoiPond } from './src/koi-pond-engine.js';
  const pond = createKoiPond(document.getElementById('koi-pond'), {
    assets: window.KOI_POND_ASSETS, fishMode: 'scatter', speed: 1
  });
</script>
```

See `koi-pond.html` for the complete standalone page.

### Tailwind

Use `<KoiPond className="absolute inset-0" ... />` inside `relative min-h-svh overflow-hidden`; layer copy at `z-10`. The component detects `absolute`/`fixed` in `className` and will not overwrite it with inline `position: relative`.

### Text-only hosts (CodeSandbox Define API, some CMS embeds)

Raster files can't be uploaded everywhere. Run `python3 build-embed.py` to regenerate `assets/embedded-assets.js`, include it before your module, and pass `assets: window.KOI_POND_ASSETS`. The whole 0.67 MB of sprites then travels inside one JS file as data URIs — no network requests at all.

### Verify

- 123/123 local checks passed across `1440×900`, `390×844`, `844×390` and reduced-motion (37 interaction checks per viewport): zero console/page errors, zero external requests, 0 px horizontal overflow, all sprites decoded, motion delta, hover-ripple delta, splash delta, Pause = 0 pixel delta, all controls, all 3 drawer tabs, clipboard copy matches, Escape/close-button/backdrop close, editable headline, standalone `koi-pond.html`.
- Re-run: `living-backgrounds/koi-pond-verify/run.sh verify.mjs desktop|mobile|landscape|reduced` (`LIVE=1 BASE=https://<id>.csb.app` for the deployed sandbox).

---

## 04 — Growing the family: how to swap in any future scene

This engine is **Living Background #01**. The scene-specific parts are deliberately small — everything else (DPR, framing, pointer mapping, reduced motion, lifecycle, slicing renderer, ripple physics) is reusable for a hill, a river, a sea, a house, a garden or a tree.

| Scene idea | Base photo | Cutout sprites | Targeted light (`ROCKS` → your `ANCHORS`) | Sim tweaks |
| --- | --- | --- | --- | --- |
| Hill / meadow | top-down or wide meadow photo | sheep, hikers, trees, clouds | sun pools on ridge & lone tree | replace koi update with slow graze wander; ripples → wind gusts bending grass |
| River | river looking down | trout/salmon, stones, leaves | sun glints on boulders | flow field along the river axis; ripples from current |
| Sea / shore | beach from above | waves foam strips, gulls, shells | sun glitter path | wave line advance + foam alpha; pointer leaves wake |
| House / interior | room photo | curtains, cat, plant leaves | window light rectangles on floor | sway sprites around an anchor; dust motes instead of caustics |
| Garden | garden path photo | butterflies, petals, cat | sun pools on flower beds | fluttering flight = higher wag freq, tiny amplitude, faster turning |
| Tree | big tree photo | birds, falling leaves | sun pools on canopy | leaves spawn at canopy anchors and fall; wind gusts |

**Six-step recipe**

1. **Generate or license** a base photo (no movers in it) and 2–6 subject cutouts on pure white. Save raws under `assets/`.
2. **Cut out** — `rembg` + alpha soft-threshold + white un-mix + tight crop (reuse the steps in “Asset table”), export WebP q82 into `assets/web/` and re-run `build-embed.py` (update its `MAP`).
3. **Measure anchors** — note normalised `(x, y, radius, intensity, shaft)` of every lit surface in the base photo and replace `ROCKS`.
4. **Swap sprites in `loadAll()` / `buildScene()`** — koi → your cutouts, pads/leaves → your floaters. The sliced renderer `drawSliced()` works for any horizontal sprite (bird wings, fish, leaves); for non-bending entities draw the sprite rotated around its anchor.
5. **Tune the motion model** — keep `updateFish()`’s steering scaffold (wander + boundary + anchor avoidance + separation + pointer reaction) and change constants: amplitude profile `lateralAt`, wag frequency, speed range, reaction radius.
6. **Re-run** `verify.mjs` on the three viewports + reduced motion, then deploy with `deploy.py` (static, text-only) and capture screenshots.

---

## 05 — Credits & provenance

- Pond bed, four koi, lily pad, maple leaf: generated for this project with the `images` CLI (2026-12-27) and stored as raw PNGs beside the cutouts.
- Cutouts: local `rembg` (`isnet-general-use`) + PIL/numpy post-process (script notes in the asset section).
- Format inspired by the reusable living-scene pattern of `smartduke.studio/backgrounds/koi-pond`; all code and assets here are original.
- No copyright-restricted imagery, no external fonts, no analytics, no audio.

## 06 — Known limits (honest notes)

- The pond bed source is 1152 × 864, so on very large displays (≥ 2560 px wide) it is upscaled ~2× and softens slightly.
- The sliced koi renderer is tuned for horizontal cutouts whose nose points left; portrait-aligned source sprites would need a 90° pre-rotation in `loadAll()`.
- On `390×844` the cover framing shows the centre-left of the photograph (the upper-left mossy rock and emerald water); the right-hand boulders sit outside the crop by design.
- Sprite tinting and silhouettes are canvas copies built at load; changing `assets` after mount is not re-loaded (remount / recreate the pond instead).
- `markdown` README numbers above reflect the local verification run of 2026-12-27; re-run `verify.mjs` after edits.

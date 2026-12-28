# Vespera 58 — Automatic Chronometer · Calibre V58 · 3D Watch Stage (React 18 + Vite 5.4 + Three.js r170)

**Vespera Horology** — **Calibre V58** (`V58 · 138G`). A lean, visual-first one-page product stage where a
**real-time Three.js mechanical wristwatch is the actor from top to bottom**. The watch stands in the
middle of giant display typography (**`V58`** / **`CHRONO`**) on a clean pale `#ECECEC` studio ground,
surrounded by a **4-way segmented colourway ring** that smoothly re-finishes every PBR material and the
background tone across four original finishes — *Brushed Titanium*, *Obsidian PVD*, *Champagne Brass* and
*Deep Cobalt*. Scrolling rotates and glides the watch *through* giant horizontal/vertical display type
(`THE CALIBRE V58 AUTOMATIC`), then dissolves the stage into a **dark `#08090B` Mechanical Heart**
movement act with orbiting luminous dust and a live seconds counter. Next the calibre separates into
**six clickable 3D assemblies** (Dial · Balance Wheel · Mainplate · Barrel · Bridge · Rotor) under a
**HOLD TO EXPLORE** inspection with a concise 2-line spec overlay, prev/next and `×`. Finally 69 scattered
bracelet links gather cleanly into an articulated bracelet on scroll, and the footer offers the four
finishes as watch glyphs that glide the page back to the top in the chosen finish. A minimal top-bar
**opt-in Web Audio escapement tick** (8 beats/s = 28,800 vph) is the only sound.

Every mesh, texture, material, pattern and glyph is generated in code — **no images, no HDRIs, no Google
Fonts CDN, no animation library**. All names, copy and specs are 100 % original to Vespera Horology.

> **Hook:** *A calibre you can turn, open and watch beat — without leaving the page.*

| | |
|---|---|
| **Live preview** | **https://j2y3ny.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/j2y3ny |
| **Sandbox ID** | `j2y3ny` — create-only static sandbox, **5 files / 893,113 chars** (`index.html`, `assets/index-CUyS7lPf.js`, `assets/style-BySH4Lkx.css`, `assets/three-BQS7R3sd.js`, `sandbox.config.json`) |
| **Source folder** | `templates/vespera-58-watch-react/` |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · **Three.js 0.170.0** · hand-written CSS (one 174 KB bundle) · zero runtime libraries beyond React + Three |
| **Type** | **Unbounded** (display, variable 400–900) · **Familjen Grotesk** (body/UI, variable 400–700) · **Commit Mono** (labels/readouts, 400/700) — self-hosted WOFF2 **data URIs** in `src/fonts.css`, no CDN requests |
| **Build** | `npm install && npm run build` → `dist/` (`base: './'`, Three.js split into its own vendor chunk) |
| **Verification harness** | `/workspace/vespera58-verify/` — `verify.mjs` (100–102 assertions per profile), `run.sh`, `run-profile.sh`, `try.sh`, `deploy.py`, `deliver-shots.mjs`, `look.mjs`, `look2.mjs`, `shots/`, JSON reports `verify-local-*.json` + `verify-live-*.json` |
| **Local checks** | **402 / 402 PASS** — desktop `1440×900` (100), mobile `390×844` (100), landscape `844×390` (100), desktop `prefers-reduced-motion: reduce` (102) — 0 failed, 0 app console/page errors, **0 px horizontal overflow** |
| **Live checks** | **402 / 402 PASS** on **https://j2y3ny.csb.app/** — same four profiles (100 / 100 / 100 / 102), including the canvas colourway ring, audio toggle, live seconds, hold-to-explore inspection, footer finish switch and reduced-motion freeze |
| **Delivery screenshots** | `downloads/vespera-58-watch-react-live.png` (1440×900 live hero) · `downloads/vespera-58-watch-react-exploded.png` (1440×900 live exploded calibre, dark) · bonus `downloads/vespera-58-watch-react-heart.png` (live Mechanical Heart) · mobile live shots in `vespera58-verify/shots/live-mobile-*.png` |
| **Archive** | No `.zip` was created (as requested). `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not touched. |

---

## 1. What was built (and the deliberate lean trim)

The stage is **one continuous page** driven by a fixed, transparent WebGL canvas (`z-index: 5`) over a CSS
studio ground (`z-index: 0`) with giant type **behind** the canvas (`z-index: 2`) and readable copy +
controls **in front** (`z-index: 20`), a solid footer in normal flow (`z-index: 30`) and a minimal top bar
(`z-index: 60`). Each act is a tall transparent scroll-runway `<section>`; its DOM layer is `position:
fixed` and toggled by `visibility`, while scroll progress drives both the 3D timeline and CSS custom
properties (`--ph`, `--pt`, `--pht`, `--pe`, `--pb`, `--oh…--ob`, `--dark`, `--ring-r`).

**Deliberately absent (per the brief):** multi-card walls, pricing tables, checkout forms, FAQ accordions,
paragraphs of fluff, ham menus, cookie banners, stock photography, CDN fonts, icon packs, CSS frameworks,
animation libraries and any copied brand or text from the reference site.

### Page anatomy

| # | Act | Scroll runway | Background / tone | 3D actor | DOM layer (fixed) |
|---|---|---|---|---|---|
| — | **Hero** | `190vh` | pale studio `#ECECEC` (per colourway) · light ink | Watch front, gentle idle rotation; **4-way segmented ring** behind it | Ghost **`V58`** behind canvas; `CHRONO` outline; 4 ring-label buttons; colourway readout; `SCROLL` cue; `sr-only` `<h1>` |
| 01 | **The Calibre** | `190vh` | light → darkens in last 26 % | Watch rotates 0.44 → 3.26 rad, glides right/left and toward camera through type | Two giant marquee lines (`THE CALIBRE V58 — AUTOMATIC —`, `28,800 VPH · 188 COMPONENTS · 42 HOURS ·`) behind canvas, vertical `AUTOMATIC · CHRONOMETER · V58`, title + 3 stats |
| 02 | **Mechanical Heart** | `180vh` | `#08090B` dark, light ink | Watch turns to its **caseback** (rotor spinning, bridges, perlage, jewels), 300 orbiting dust particles | `MECHANICAL / HEART`, live **seconds counter** (00–59), 8 beat bars, 4 micro-specs |
| 03 | **Exploded Calibre** | `250vh` | `#08090B` dark | Watch rotates back to front, shell shrinks away, **6 assemblies** separate horizontally (or grid) with halo rings | `SIX ASSEMBLIES — ONE HEARTBEAT`, `CLICK OR HOLD TO EXPLORE`, 6 projected part-label buttons, glass spec overlay (2 lines, prev/next, `×`) |
| 04 | **Articulated Bracelet** | `210vh` | back to light studio tone | 69 scattered links gather into a tilted 23-row bracelet on scroll | `ARTICULATED / BRACELET` + foot copy |
| 05 | **Finishes (footer)** | in flow, `min-height 100svh`, covers the canvas | solid `var(--bg)` | — | `Four finishes. One calibre.` + 4 SVG watch glyph cards (click = pick finish + smooth glide to top) + base line |

Total page height ≈ `1120vh`. Horizontal overflow is `0 px` on every profile because every oversized line
lives inside a `position: fixed; overflow: hidden` layer and `html, body { overflow-x: hidden }`.

---

## 2. The 3D watch — procedural anatomy (`src/three/buildWorld.js`)

The watch is built in **world units where the case radius ≈ 1.0**, facing `+Z`, centred on the origin.
No model loader, no image maps: geometry is `LatheGeometry`, `ExtrudeGeometry`, `Shape` with holes,
`TorusGeometry`, `TubeGeometry`, `CylinderGeometry`, `RoundedBoxGeometry` (from
`three/examples/jsm/geometries/RoundedBoxGeometry.js`) and procedural `CanvasTexture`s.

| Assembly | What is modelled | Notes |
|---|---|---|
| **Case band** | Lathe profile `r 0.885 → 1.02`, `z −0.245 → +0.13` (96 seg) | `metalness 1`, `roughness 0.30` + procedural **brushed roughness map** |
| **Bezel** | Rounded lathe `r 0.802 → 1.028`, crown to `z 0.196` | Polished `roughness 0.16`, own roughness map |
| **Rehaut + chapter ring** | Lathe flange `r 0.80 → 0.806` + `RingGeometry 0.768–0.802` on dial | `dialRing` material |
| **Crystal** | Domed lathe cap `r 0 → 0.80`, `z 0.20 → 0.224` | `MeshPhysicalMaterial`: transparent, `opacity 0.13`, `clearcoat 1`, `envMapIntensity 1.9`, `depthWrite false`, `renderOrder 12` |
| **Crown @ 3 h** | 16-facet knurled cylinder (`flatShading`) + torus collar + marker cabochon | sits at `x 1.02` |
| **Lugs ×4** | `RoundedBoxGeometry(0.235, 0.46, 0.27, 2, 0.06)` tilted ±0.2 / ±0.05 | at `x ±0.435, y ±0.985` |
| **Caseback** | `RingGeometry(0.675, 0.985)` at `z −0.228`, inner lip, 6 bezel screws, sapphire back crystal (`z −0.248`) | Visible in the Mechanical Heart act |
| **Bracelet** | 2 runs × 10 rows of 3 links (centre `RoundedBox 0.305×0.258×0.11`, sides `0.202×0.252×0.102` at `x ±0.253`) placed on an arc `R 1.15`, `φ 0.15 → 2.02 rad`, `y = ±(1.0 + 1.15 sin φ)`, `z = −1.15(1 − cos φ) − 0.045`, row tilt `rotation.x = ∓φ`; deployant clasp at the end of the bottom run | 60 link meshes + clasp, shared 2 geometries |
| **Dial** (`partDial`, anchor `[0,0,0]`) | `ExtrudeGeometry` disc `r 0.80` (bevelled, `depth 0.03`) with **four real apertures**: open-heart `(0, −0.34) r 0.215`, left `(−0.43, 0.10) r 0.142`, right `(0.43, 0.10) r 0.142`, top `(0, 0.365) r 0.10`; minute track ring; **11 applied baton indices** (double at 12, six o'clock left clear for the open-heart); canvas **dial print** decal (`VESPERA` / `CALIBRE V58 · 138G`); **dauphine hour & minute hands** (`ExtrudeGeometry` kites), **accent sweep second hand** with counterweight; marker cap + accent dot | Hands read the **real local time** every frame (hour, minute, continuous sweeping seconds). In `prefers-reduced-motion` the frozen time at load is held |
| **Balance Wheel** (`partBalance`, anchor `[0, −0.34, −0.02]`) | Torus rim `r 0.15`, 3 spokes, hub, 8 rim screws; **blued hairspring** (`TubeGeometry` on a 3.6-turn `CatmullRomCurve3`, `r 0.03→0.122`); **tourbillon cage**: torus ring `r 0.17` + 3 arms + hub at `z +0.046` | Balance oscillates `sin(phase)·1.85 rad` at **4 Hz** (28,800 vph ÷ 7200 = 4 Hz), hairspring counter-rotates `−0.55·sin`, cage rotates `0.52 rad/s` (≈ 12 s/rev — an accelerated ×5 display rate of the one-minute tourbillon for legibility) |
| **Mainplate** (`partMainplate`, anchor `[0,0,−0.11]`) | `CylinderGeometry(0.8, 0.8, 0.032, 96)` with **perlage canvas map** (2× repeat), 5 ruby jewels (`CylinderGeometry` in gold `TorusGeometry` chatons), **5-gear going train** (`ExtrudeGeometry` toothed outlines with spoke cut-outs): `r 0.185/36t`, `0.115/24t`, `0.10/20t`, `0.088/18t`, `0.07/16t` at independent speeds 0.5 / −0.9 / 1.2 / −1.5 / 1.9 rad/s | Seen through the four dial apertures |
| **Barrel** (`partBarrel`, anchor `[0.42, 0.13, −0.07]`) | 46-tooth drum gear `r 0.208`, open drum wall, dark floor, **mainspring coil** (`TubeGeometry` 4.6-turn spiral), 28-tooth ratchet with 4 windows, centre screw | Rotates `0.16 rad/s` |
| **Bridge** (`partBridge`, anchor `[0,0,−0.046]`) | Ring `r 0.715–0.80` + **three tapered arms at 55° / 175° / 295°** (clear of the 6 o'clock aperture), each with a gold chaton + ruby jewel + polished screw; central hub + jewel | **Côtes de Genève canvas map** on `matBridge` |
| **Rotor** (`partRotor`, anchor `[0,0,−0.21]`) | Half-disc `absarc −0.32 → π+0.32`, outer `r 0.655` / inner `0.15`, extruded & bevelled; **tungsten rim tube** along the arc; hub + bearing torus + 6-sided screw; engraved `VESPERA · V58 / AUTOMATIC · 138G` decal on the caseback face (readable with the watch turned over) | `map: geneva` + brushed roughness; spins `0.85 + 0.45·sin(0.8 t)` rad/s |
| **Back-side decor** (`backDetails`, assembled only) | Two Geneva bridge bars, two gears (`r 0.135 / 0.11`), three ruby chatons at `z −0.14…−0.168` | Visible through the sapphire caseback during Mechanical Heart; hides when the calibre explodes |
| **Colourway ring** | Four **`RingGeometry` arcs** at radius **1.79** on the plane `z = −0.34` behind the watch — deep enough that the bracelet links pass both in front of and behind it in 3D | 4 base arcs (84° each at 3°/93°/183°/273°) + 4 accent hot arcs + midpoint pips + end ticks + outer hairline `r 1.875` |
| **Dust** | `THREE.Points` × **300** seeded positions in a cylindrical shell `r 1.55 → 5.45`, `y ±~3`, `z ±1.7`, additive glow sprite (`CanvasTexture`), `size 0.1`, colour `#FFE3BD` | `rotation.z += 0.042 rad/s` (frozen in reduced motion), opacity `0.9 × dark` |
| **Glow / shadow** | Warm radial glow plane behind the watch in dark acts; soft contact-shadow plane is present but unused (opacity 0) to keep the pale studio ground pristine | Both `toneMapped: false` |

**Procedural textures** (`src/three/textures.js`): `makeBrushTexture` (1,400 hairline strokes → roughness
multiplier), `makePerlageTexture` (overlapping radial-gradient circles + ring strokes), `makeGenevaTexture`
(45° gradient bands), `makeGlowTexture` (64 px radial dot), `makeHaloGlowTexture`, `makeShadowTexture`,
`makeDialPrintTexture` (512×1024), `makeRotorPrintTexture` (512×128), `makeBackdropTexture` (present, kept
hidden so giant DOM type can sit behind the transparent canvas).

**Lighting & reflections** (`src/three/engine.js`): `PMREMGenerator` over Three's procedural
**`RoomEnvironment`** (`environmentIntensity 0.94`) + warm key directional `1.55` at `(3.4, 4.6, 6.5)`, cool
rim `1.3` at `(−5.5, −3.2, −4.5)`, fill `0.55`, and an accent `PointLight` tinted by the live colourway.
`ACESFilmicToneMapping`, exposure `1.03`, sRGB output.

---

## 3. Four original colourways & the 4-way segmented ring (`src/data/content.js`)

### 3.1 The finishes

| # | Finish | Idle line | `--bg` | `--ghost` | `--ink` | Accent (DOM) / dark | 3D case · bezel · bracelet · centre | Dial · ring · markers · hands | Accent (3D) | Movement · gear · bridge · rotor |
|---|---|---|---|---|---|---|---|---|---|---|
| 01 | **Brushed Titanium** | Grade 5 titanium · circular satin | `#ECECEC` | `#D6D6D7` | `#111318` | `#C9531F` / `#F0722F` | `#B0B5BD · #C9CED5 · #858A92 · #A6ABB3` | `#20242A · #2B3037 · #EEF0F3 · #F4F5F7` | `#E2682E` | `#2C3036 · #C9A25C · #7F858F · #A2A8B1` |
| 02 | **Obsidian PVD** | DLC-coated steel · stealth polish | `#E0E2E5` | `#CCCFD3` | `#0F1115` | `#C9531F` / `#F0722F` | `#1B1E23 · #2B2F36 · #16181C · #23262C` | `#0C0D10 · #15171B · #E3DCCB · #F4EFE4` | `#EC6A2E` | `#1C1E23 · #95815B · #40444C · #23262C` |
| 03 | **Champagne Brass** | CuSn brass alloy · hand-beaten | `#EDE7DA` | `#DDD2BB` | `#19140D` | `#8A351B` / `#E0A257` | `#C39C55 · #DCB977 · #A57F3C · #CFA962` | `#E7D3A8 · #F0DFBC · #4A371A · #3B2C14` | `#8E351E` | `#3A3327 · #DCB86F · #B99C5C · #CDAA64` |
| 04 | **Deep Cobalt** | Blue PVD steel · sunburst frost | `#E1E8F1` | `#CBD6E6` | `#0C1322` | `#2C5FC6` / `#7FAEFF` | `#20408F · #3559B5 · #17306F · #29499F` | `#0B1733 · #122250 · #E4ECFB · #F1F5FF` | `#7FB4FF` | `#141D32 · #B4C6EA · #3D5794 · #29468A` |

Also tinted per finish: hairspring `#4C69A8` (cobalt: `#8FB0F2`), ruby `#B5143D` (champagne/obsidian
`#A9123A` / `#C21846`), ring track, halo rings, dial print, rotor print and the accent point light.

### 3.2 The ring

* **Geometry:** the 4 quadrants of the ring around the watch are `RingGeometry` arc meshes in the 3D scene
  at `z = −0.34`, radius `1.79` world units, spanning `3°–87°` (NE → 01), `93°–177°` (NW → 02),
  `183°–267°` (SW → 03), `273°–357°` (SE → 04) — so the watch head and bracelet genuinely overlap it in
  depth. Each quadrant = base arc (soft colourway ring colour, opacity `0.66`), **hot arc** (wider, accent
  colour, opacity `0 → 0.95`), midpoint pip, two end ticks. An outer hairline at `r 1.875` frames it.
* **Hit-test without raycasting:** `ringHit(clientX, clientY)` projects the ring centre `(0, 0, −0.34)` and
  edge point `(1.79, 0, −0.34)` through the live camera to pixels, takes the polar angle
  `atan2(−dy, dx)` and accepts a pointer within `0.84 r … 1.20 r` and within ±4° of a quadrant span.
  It works at any viewport/aspect because radius comes from the live projection.
* **DOM labels:** four real `<button>`s (`.ring-label--ne/nw/sw/se`) sit outside the ring using
  `--ring-r` (written every frame from the same projection). Full names on desktop, short names
  (`Titanium`, `Obsidian`, `Brass`, `Cobalt`) under 640 px. Hovering or focusing a label sets
  `engine.setHoverRing(i)` so the 3D arc lights up too; hovering the canvas quadrant syncs back to the
  label's `.is-hover` state.
* **What a click changes:** `engine.setColourway(i)` → PBR material `color` targets (and `emissive` for the
  accent), accent light, halo/ring colours, dial/rotor print colours → damped every frame with
  `1 − e^(−5.2 dt)` (instant under reduced motion). DOM side: `<html data-cw="i">` switches `--bg`,
  `--ghost`, `--ink`, `--accent`, `--accent-dark` (CSS transitions `0.7–0.9 s`), hero readout swaps
  `01 / Brushed Titanium · Grade 5 titanium · circular satin`, `aria-pressed` moves, and a polite
  `sr-only` live region announces the finish.

---

## 4. Scroll-driven camera & giant type choreography (`src/three/engine.js`)

`computeScroll()` in `App.jsx` runs inside the engine's single `requestAnimationFrame` loop and returns
`{ hero, type, heart, exploded, bracelet, active }`:

```
p_i   = clamp01(−section_i.getBoundingClientRect().top / section_i.getBoundingClientRect().height)
active = the section with rect.top ≤ 1 < rect.bottom, else 5 when past the last section
```

Every act layer fades with `--o = min(1, p / inK, (1 − p) / outK)` so the hand-off between fixed layers is
a soft dip rather than a cut. The camera is a single `PerspectiveCamera(30°)`; frame fitting:

```
HALF = 2·tan(15°) = 0.5359
dist = max(frameH / HALF, frameW / (HALF · aspect))        // guarantees the requested frame fits either axis
```

### 4.1 Act-by-act timeline

| Act | Watch rotation `rotY` | Position / scale | Camera frame | Dark mix `dark` | Ring |
|---|---|---|---|---|---|
| **Hero** | `0.02 + 0.42 p + 0.05 sin(1.1 t)` (idle frozen when reduced) | `y += 0.025 sin(0.7 t)` | `frameH 6.5 · frameW 4.5`, `camY −0.05` | 0 | fades out over the last 12 % (`(1 − p)·8`) |
| **Type** | `0.44 + 2.82 p` (ends at `3.26 = π + 0.12`, ready to show the back) | `x = 0.72 sin(2πp)`, `y = 0.42 sin(πp)`, `z = 1.55 sin(πp)` — **glides toward the camera through the type at mid-act** | `frameH 7.4 · frameW 5.4` | `smoothstep(0.74, 1, p)` | fades in first 5 % |
| **Heart** | `3.26 + 0.24 sin(0.42 t)·smoothstep(0, 0.2, p)` (back view wobble) | `y += 0.03 sin(0.55 t)`, `scale 0.985` | `frameH 6.1 · frameW 4.9`, `camY −0.08` | 1 | off |
| **Exploded** | `3.26 → 2π` over `p 0 → 0.2` (turns back to the dial), then still | origin | layout frame (below), or inspection frame | 1 | off |
| **Bracelet** | watch hidden | — | `frameH 5.55 · frameW 5.0`, `camY 0.05` | `1 − smoothstep(0, 0.14, p)` | off |
| **Footer** | watch hidden | — | — | 0 | off |

All scroll-driven targets are exponentially damped (`1 − e^(−k·dt)`, `k = 7.5` transforms, `6.2`
explode/fade, `6.4` camera, `5.2` inspect) using a `dt` clipped to 50 ms so slow devices still converge
and tab-switches never jump.

**Giant type choreography** (DOM, `z-index: 2`, behind the transparent canvas):
`THE CALIBRE V58 — AUTOMATIC —` is a 3-copy inline-flex marquee at `clamp(70px, 13.2vw, 190px)` driven by
`translate3d(calc(8vw − var(--pt) · 118vw), 0, 0)`; `28,800 VPH · 188 COMPONENTS · 42 HOURS ·` is an
outlined marquee travelling the other way `translate3d(calc(−122vw + var(--pt) · 132vw), 0, 0)`; a
vertical `AUTOMATIC · CHRONOMETER · V58` on the right edge drifts `−14vh`. Because the canvas is
transparent and the watch's `z` reaches `+1.55`, it literally passes **through** the letterforms.

**Tone flip:** `dark` mixes the CSS `--dark` overlay (`.bg-dark`, a radial `#15171C → #08090B` ground) and
when it crosses `0.5` `engine` fires `onTone(true)` → `<html class="tone-dark">`, switching all DOM
`--ink / --sub / --line / --panel / --accent` tokens with CSS transitions.

---

## 5. Mechanical Heart (dark `#08090B` act)

* The watch has rotated to `π + 0.12` so the **sapphire caseback** is the actor: Geneva-striped rotor
  spinning at `0.85 + 0.45 sin(0.8 t) rad/s`, perlage mainplate, gold train gear, ruby-set bridge, six
  screws and the brushed case ring, all lit by the same studio environment plus the warm accent light.
* **Orbiting luminous dust:** 300 additive glow points (seeded PRNG) rotate slowly around the watch
  (`0.042 rad/s`) and breathe with opacity `0.9·(0.86 + 0.14 sin 1.6t)`; a soft warm halo plane sits
  behind the caseback. Under `prefers-reduced-motion` dust rotation, twinkle, balance wheel, gears,
  rotor and hands are all frozen (assertions 102/102 cover this).
* **Live seconds counter:** `<div class="seconds-digits">` renders `String(new Date().getSeconds())
  .padStart(2,'0')` from a 200 ms interval, labelled `LOCAL SECONDS`, with a pulsing accent dot and **8
  beat bars** (`--bi` delays `−0.125 s · i`, a CSS wave synchronised to the 8 beats/s escapement), plus the
  foot specs `28,800 VPH · 42 H RESERVE · 31 JEWELS · CASEBACK SAPPHIRE`.

---

## 6. Exploded Calibre inspection + “HOLD TO EXPLORE”

The six assemblies are **real sub-groups of the watch model** that normally sit at their assembled anchors
inside the case. On scroll they interpolate to exploded positions and the outer shell (case, bezel,
crystal, crown, lugs, caseback, back decor, bracelet) scales down to zero (`1 − smoothstep(0.02, 0.28, e)`)
so only the six parts remain, each with a thin accent **halo ring** and an invisible hit disc.

| # | Part | id | Assembled anchor `(x, y, z)` | Halo radius | Scale-in when exploded | Spec lines (the only text shown) |
|---|---|---|---|---|---|---|
| 01 | **Dial** | `dial` | `0, 0, 0` | 0.94 | ×1 | “Skeletonised graphite plate, milled on five axes, with an open-heart at six.” / “Twelve applied baton indices, faceted dauphine hands, chapter-ring minute track.” |
| 02 | **Balance Wheel** | `balance` | `0, −0.34, −0.02` | 0.48 | ×1.95 | “Glucydur balance beating at 28,800 vph under a hand-blued hairspring.” / “A one-minute tourbillon cage averages out gravity on the wrist.” |
| 03 | **Mainplate** | `mainplate` | `0, 0, −0.11` | 0.94 | ×1 | “Perlage-finished anthracite plate, 31 ruby jewels set in gold chatons.” / “The structural floor that carries all 188 components of the calibre.” |
| 04 | **Barrel** | `barrel` | `0.42, 0.13, −0.07` | 0.60 | ×1.42 | “Twin-arbor mainspring barrel holding 42 hours of power reserve.” / “Fifty-five centimetres of blued spring coiled inside a 0.2 mm wall.” |
| 05 | **Bridge** | `bridge` | `0, 0, −0.046` | 0.94 | ×1 | “Geneva-striped rhodium bridges, bevelled and hand-polished on three arms.” / “Locks the going train and centre wheel in place beneath the dial.” |
| 06 | **Rotor** | `rotor` | `0, 0, −0.21` | 0.76 | ×1 | “Tungsten-weighted oscillating mass with bidirectional winding.” / “A sapphire caseback keeps the full swing — and the calibre — in view.” |

### 6.1 Layout modes (responsive)

`computeLayout(aspect)` picks the arrangement from the live camera aspect:

| Camera aspect | Mode | Positions | Frame |
|---|---|---|---|
| `≥ 1.08` (desktop, landscape) | **row6** — one horizontal row | `x = (i − 2.5) · 2.12`, `y = 0` | `13.6 × 2.35` |
| `0.62 – 1.08` (tablet portrait / square) | **grid3x2** | cols `x = −2.32, 0, 2.32`, rows `y = +1.3, −1.3` | `6.79 × 4.75` |
| `< 0.62` (phone portrait) | **grid2x3** | cols `x = ±1.42`, rows `y = +2.52, 0, −2.52` | `4.99 × 7.19` |

The explode amount `e = smoothstep(0.17, 0.6, p)`; each part is staggered
`ei = smoothstep(i·0.055, 0.56 + i·0.055, e)`, positions lerp from anchor to layout target, parts get a
subtle `rotation.y = 0.15·ei` for depth, hover lifts `0.07` and scales `1.045`, selected scales `1.05`
while others dim to `0.9`.

### 6.2 “HOLD TO EXPLORE” state machine

* **Pointer** (`pointerdown` on canvas, act 3, `explode > 0.5`, not inspecting): `rayPart()` casts a ray
  through the camera against the 6 invisible hit discs (`CircleGeometry(haloR + 0.05)`, opacity 0,
  `depthWrite false`). On a hit a **190 ms hold timer** starts:
  * releasing before 190 ms with < 14 px movement = **click → inspect**;
  * holding ≥ 190 ms = **hold → inspect** (fires while the button is still down; `pointercancel` clears).
* **Hover feedback:** `pointermove` raycast sets the hovered part (lift + halo opacity `0.22 → 0.77`,
  border highlight on its label, `cursor: pointer`).
* **DOM part labels:** six buttons (`.part-label`, `01 Dial … 06 Rotor`) are projected every frame from
  each part's world position `(x, y − 1.12)` to viewport pixels (`left/top`), shown when
  `labelOpacity = smoothstep(0.55, 0.85, p)` and hidden while inspecting or when the panel is open. They
  are the keyboard/touch-friendly equivalent of the 3D click and sync hover with the 3D part.
* **Inspection camera:** when `selIndex ≥ 0`, the camera damped-glides to the part's exploded position
  with `frame = 3.15` (aspect ≥ 1) or `2.6` (portrait); on wide screens the target shifts left by
  `0.16 × visibleWidth` so the part sits right of the glass panel, in portrait it shifts down by
  `0.10 × visibleHeight` so the part rises above the bottom sheet. Selected part rotates to face the
  camera (`rotation.y → 0.01`), halo rises to `0.85`, its label is hidden.
* **Spec overlay** (`<aside role="dialog" aria-label="Part specification">`, glass panel
  `backdrop-filter: blur(16px)`): index `03 / 06`, part name, **two concise lines**, `←` / `→` step
  buttons with counter, and `×` close. The close button takes focus on open; `Escape` closes and returns
  focus to the label button that opened it; `ArrowLeft` / `ArrowRight` step parts.
* **Closing** glides the camera back to the overview frame and brings the six labels back.

---

## 7. Articulated bracelet assembly

The final watch act swaps the watch head for a second root group: **23 rows × 3 links = 69 meshes**
(shared `RoundedBoxGeometry` link geometries, reusing the live colourway's `bracelet` / `braceletCenter`
materials, so the finish carries straight through).

* **Assembled pose:** rows lie on an arc `a ∈ [−132°, +132°]`, radius `1.58`, `pos = (1.58 sin a,
  −1.58 cos a + 0.05, 0)`, row rotation `z = a − 90°`, three sub-links offset `±0.253` along the local
  radial axis → an open horseshoe bracelet of 0.72-wide three-piece links.
* **Scattered pose:** seeded PRNG (`seeded(580138)`) per link: radius `2.4 – 5.0`, `y` compressed 0.72,
  `z ±1.6`, random Euler rotations `±1.3…1.7 rad`, plus a per-link lift `0.25–0.75` and phase.
* **Gather timeline:** `q = smoothstep(0.03, 0.46, p)` (damped). Each link `t = smoothstep(delay,
  delay + 0.5, q)` with `delay = (row / 23)·0.26 + rand·0.14`, position lerps scatter → assembled with a
  `sin(πt)·lift` arc in `y/z`, rotation lerps to `(0, 0, rotZ)`. Assembled links get a whisper of `z`
  breathing (`0.006 sin(0.9 t + phase)`); root tilts `rotation.x = −0.5 → −0.34`, `rotation.y = 0.26 +
  0.07 sin(0.34 t)` so the loop reads in 3D. Under reduced motion only the auto sway is dropped; the
  scroll-driven gather still works.
* **Hand-off:** the footer enters the viewport at `p ≈ 0.52` of the bracelet act (because the footer is
  `100svh` tall in flow), which is why the gather completes at `p = 0.46` — the assembled bracelet holds
  fully visible before the footer rises over the canvas.

---

## 8. Footer colourway picker + SVG watch glyphs

* `<footer>` is solid `var(--bg)` at `z-index: 30`, so it rises over the fixed stage; heading
  `Four finishes. / One calibre.`, note, four `button.finish[data-cw]` cards in a 4-col grid (2-col ≤ 640 px,
  4-col compact in short landscape) and a base line.
* Each card contains `<WatchGlyph>` — a hand-drawn 120×168 SVG top-view watch (grade-5 strap with centre
  link, lugs, crown + cabochon, case gradient, bezel gradient, dial radial, 12 applied ticks, 10:09:33
  hands, open-heart aperture with gear cross, crystal sheen) built from that finish's own palette via
  `lighten()/darken()` hex helpers. **No extra WebGL contexts.**
* Clicking a card calls `chooseColourway(i)` (damped 3D re-finish + CSS tokens + `aria-pressed` /
  `.is-current` `ON STAGE` flag) and `window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })`
  40 ms later; when the page arrives at the top the hero is already wearing the chosen finish and the
  matching ring quadrant is pressed. The brand mark in the top bar does the same scroll-to-top.

---

## 9. Opt-in Web Audio escapement tick (`src/lib/audio.js`)

* `EscapementAudio` class — nothing is created until the user presses **TICK** in the top-right pill
  (`aria-pressed`, label `TICK OFF/ON`, 4-bar equaliser animation while on).
* Beat rate is authentic: **28,800 vph = 8 beats/s → one beat every 0.125 s**. A 40 ms `setInterval`
  look-ahead scheduler places each beat inside a 140 ms horizon.
* Each beat synthesises a **band-passed noise click** (22 ms buffer, `(1−k)^5.5` decay,
  tick `5400 Hz / Q 2.2` vs tock `4100 Hz / Q 2.2`) plus a tiny **triangle ping** (`2380 Hz` / `1890 Hz`,
  32 ms exponential decay), through a master gain ramp `0 → 0.065`. Toggling off ramps the gain to 0,
  clears the interval; `dispose()` closes the context on unmount. Unsupported browsers degrade to a
  silent no-op.

---

## 10. Design system (`src/styles/main.css`)

* **Palette roles:** 60 % studio ground `var(--bg)` / `#08090B`, 30 % ink + paper panels, 10 % per-finish
  accent (`--accent` light ground, `--accent-dark` on the dark acts via `html.tone-dark`). The four
  finishes each swap `--bg`, `--ghost`, `--ink`, `--accent`, `--accent-dark`; dark tone overrides
  `--ink #F2F1EC`, `--sub #9CA1AA`, `--line rgba(255,255,255,.16)`, `--panel rgba(16,18,22,.72)`.
* **Type scale:** Unbounded 800/700/600 for display (V58 up to 37vw · 560 px, marquees to 190 px, section
  titles 34–84 px, spec names 22–32 px); Familjen Grotesk 400–500 for body (13–17 px, line-height 1.45–1.5);
  Commit Mono 400–700 for labels (9–11 px, letter-spacing 0.14–0.34 em, uppercase).
* **Spacing:** `--pad: clamp(16px, 2.6vw, 40px)`; radii 999 px pills, 16–22 px panels/cards; hairline
  borders `1px var(--line)`; glass panels `backdrop-filter: blur(8–16px)`.
* **Focus & a11y:** every control is a real `<button>` with `aria-label` / `aria-pressed`, visible
  `:focus-visible` 2 px accent outline, `sr-only` `<h1>`, polite colourway live region, `role="dialog"`
  spec panel with focus + Escape + arrow keys, canvas `aria-hidden`, inactive layers `visibility: hidden`
  (removed from tab order).
* **z-layers:** 0 ground · 2 giant type · 5 WebGL canvas · 20 act layers · 30 footer · 60 top bar.
* **Breakpoints:** ≤ 960 px hides the centred top-bar line; ≤ 640 px compacts labels to short names,
  stacks hero bottom into a grid (`CHRONO` full-width above readout + scroll cue), reduces titles, turns
  the spec panel into a bottom sheet and the finish grid to 2 columns; short landscape
  (`max-height: 540px` + `orientation: landscape`) compacts every act to one-row headings and tighter
  pads so `844×390` shows the full composition.
* **Reduced motion (`prefers-reduced-motion: reduce`):** CSS animations/transitions collapse to 0.001 ms
  (tick bars, beat bars, hold pulse, scroll line and beat dot render in a static state), JS freezes idle
  rotation, dust orbit/twinkle, balance oscillation, tourbillon, gears, barrel, rotor, background gears
  and hands (frozen at load time), makes colourway transitions instant and speeds camera damping — while
  ring clicks, colourway selection, exploded part hover/click/hold, spec prev/next/close, label clicks,
  footer switch and scroll-driven states all still work.

---

## 11. Architecture & file tree

```
templates/vespera-58-watch-react/
├── index.html                 1.3 KB   meta, theme-color #ECECEC, inline SVG favicon, #root
├── package.json               0.7 KB   react 18.3.1 · react-dom 18.3.1 · three ^0.170.0 · vite 5.4.21
├── vite.config.js             0.7 KB   base './' · cssCodeSplit false · three → vendor chunk
├── sandbox.config.json         27 B    { "template": "static" }
├── README.md                  this file
├── dist/                      892 KB   5 deploy files (index.html + 3 hashed assets + config)
└── src/
    ├── main.jsx                29      font warm-up via document.fonts.load then createRoot
    ├── fonts.css              148 KB   4 @font-face rules, WOFF2 data URIs (Unbounded, Familjen Grotesk, Commit Mono ×2)
    ├── App.jsx                501      4 acts' DOM layers, rAF computeScroll, CSS var bridge, state (cw, tone, active, inspect, hover, sound, sec), keyboard & focus, onFrame projection → part labels
    ├── data/content.js        214      BRAND, COLOURWAYS (4), RING_QUADRANTS, PARTS (6 with 2-line specs), seeded PRNG
    ├── lib/audio.js           120      EscapementAudio (Web Audio tick/tock)
    ├── lib/color.js            22      hex lighten/darken for glyphs
    ├── components/
    │   ├── TopBar.jsx          29      brand button, centre line, TICK pill
    │   ├── Footer.jsx          44      4 finish cards
    │   └── WatchGlyph.jsx     106      SVG top-view watch per finish
    ├── three/
    │   ├── engine.js          707      WebGLRenderer, PMREM RoomEnvironment, lights, camera fit, computeDesired, damping, part rigs, bracelet gather, ring state, pointer hit-testing, projections, getDebug()
    │   ├── buildWorld.js      971      every material, mesh, assembly, bracelet, ring, dust, glow, colourway tween, tick()
    │   └── textures.js        217      9 procedural CanvasTextures
    └── styles/main.css       1716      tokens, layers, acts, topbar, ring labels, panels, footer, 2 breakpoints, reduced motion
```

**Runtime flow:** `App` mounts → `new WatchEngine(canvas, callbacks)` → engine builds world, starts its
rAF loop → each frame: `computeScroll()` → `computeDesired()` → damp `cur` → apply to world → render →
project ring radius + part labels back to DOM via `onFrame`. React state changes only on discrete events
(colourway, tone flip, active act, inspect, hover, sound, seconds), so there are no per-frame React
renders. Debug surface: `window.__vespera.getDebug()` (active act, all progress values, cw, tone, dark,
sel, explode, braceletQ, camera, watch pose, ring screen metrics, per-part screen coords & halo, renderer
calls/triangles, fps).

---

## 12. Performance notes

* **Draw calls / triangles:** hero **233 calls · 68,382 triangles**; Mechanical Heart **192 · 65,470**;
  exploded **111 · 33,162**; bracelet **69 · 20,700** — comfortably within a single 16 ms frame on real
  GPUs, and still interactive under software WebGL (verification ran on `chromium_headless_shell` with
  SwiftShader at 4–45 fps depending on the act).
* **No post-processing, no shadow maps, no transmission passes.** Micro-bloom is an additive sprite plane;
  glass is a cheap `MeshPhysicalMaterial` with clearcoat reflections; brass/ruby depth comes from
  environment reflections + emissive accents.
* **Shared geometry & textures:** 3 link geometries for 129 bracelet/assembly meshes; 9 canvas textures
  total; one PMREM env map; DPR capped at `1.75`; off-screen acts have `visibility: hidden` and the canvas
  keeps rendering behind the footer at ~0 calls (matrix-only).
* **Stable UI:** fonts are warmed before first React render (no FOUT on the giant type); `--ring-r`,
  `left/top` of part labels and CSS vars are written directly to the DOM in `onFrame`, bypassing React.

---

## 13. Verification results

Harness: `/workspace/vespera58-verify/verify.mjs` (`run-profile.sh <local|live> <profile>`), Playwright
`chromium_headless_shell-1148` with `--use-angle=swiftshader`. Each profile asserts boot, fonts, zero
overflow at every act, DOM copy, canvas ring clicks (all 4 quadrants + labels + hover sync), audio toggle,
auto-rotation vs reduced freeze, type glide, tone flip, live seconds (matches local clock ±2 s and ticks),
dust opacity, 6 raycast hits, hover, hold-to-explore zoom (camera distance + focus + 2-line spec + labels
hidden), next/prev/arrow keys/Escape/×, DOM label pick, quick click, bracelet gather + scatter, footer
finish switch + return to top, and an error budget of zero app console/page errors.

| Profile | Viewport | Local | Live (`https://j2y3ny.csb.app/`) |
|---|---|---|---|
| Desktop | 1440×900 | **100 / 100** | **100 / 100** |
| Mobile (touch) | 390×844 | **100 / 100** | **100 / 100** |
| Landscape (touch) | 844×390 | **100 / 100** | **100 / 100** |
| Reduced motion | 1440×900 · `reduce` | **102 / 102** | **102 / 102** |
| **Total** | | **402 / 402** | **402 / 402** |

*Horizontal overflow measured `scrollWidth === innerWidth` at load, mid-hero, type, heart, exploded,
bracelet and after returning to the top on all four profiles. JSON reports:
`vespera58-verify/verify-{local,live}-{desktop,mobile,landscape,reduced}.json`.*

Screenshots: `vespera58-verify/shots/` (per-profile hero, colourways, type, heart, exploded, inspect,
bracelet, footer, return) and live delivery captures `downloads/vespera-58-watch-react-live.png`,
`downloads/vespera-58-watch-react-exploded.png`, `downloads/vespera-58-watch-react-heart.png`.

---

## 14. Build & deploy notes

* `npm run build` → Vite 5.4 production build in ~2 s:
  `index.html 1.30 kB` · `assets/style-BySH4Lkx.css 174.30 kB (gzip 118.76)` ·
  `assets/index-CUyS7lPf.js 204.94 kB (gzip 66.44)` · `assets/three-BQS7R3sd.js 512.55 kB (gzip 131.11)`.
  `fonts.css` data-URI fonts are folded into the CSS bundle; nothing in `dist/` is binary.
* **CodeSandbox:** `deploy.py` POSTs the text-only `dist/` files plus a
  `sandbox.config.json = {"template":"static"}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`
  (5 files · 908,889-byte body) and writes `vespera58-verify/deploy.json`. Because account-free Define
  sandboxes are create-only, **the final live ID is `j2y3ny` → https://j2y3ny.csb.app/** (editor
  https://codesandbox.io/s/j2y3ny). Earlier create-only IDs from iteration (`trd66t`) are superseded.
* First visits to a `*.csb.app` URL show CodeSandbox's one-time “Yes, proceed to preview” gate; the live
  verification and screenshot scripts click through it and ignore host-origin phishing-check noise.
* Container note: the shared 4 GB workspace caps user threads, so browser launches can intermittently fail
  with `pthread_create: Resource temporarily unavailable`; `run-profile.sh` / `try.sh` retry with backoff
  and all reported runs completed cleanly.

---

## 15. Font credits

* **Unbounded** — NaN Type Foundry (Google Fonts v12, latin subset, variable 400–900), SIL Open Font License 1.1.
* **Familjen Grotesk** — Indian Type Foundry (latin subset, variable 400–700), SIL Open Font License 1.1.
* **Commit Mono** — Eigil Nikolajsen (CommitMono 1.143, 400/700, latin subset), SIL Open Font License 1.1.

All three are stored as WOFF2 **data URIs** inside `src/fonts.css` (148 KB) — zero runtime requests to any
font CDN. No photographs, 3D assets, icons or code were sourced from third parties; the reference site
was used only as a behavioural brief for the interaction concepts, and every name, model code, spec line
and visual is original Vespera Horology work.

---

## 16. 5-minute remix guide

1. **Rename the house/model:** `BRAND`, hero `V58` / `CHRONO`, top-bar mid line, `sr-only` `<h1>`, and
   the dial/rotor print texts in `src/three/textures.js` (`makeDialPrintTexture`, `makeRotorPrintTexture`).
2. **Re-skin a finish:** edit `COLOURWAYS[i].three` (`case`, `bezel`, `bracelet`, `braceletCenter`,
   `dial`, `dialRing`, `marker`, `hand`, `accent`, `movement`, `gear`, `bridge`, `rotor`, `spring`,
   `ruby`, `ring`) and the flat keys (`bg`, `ghost`, `ink`, `accent`, `accentDark`); mirror the flat
   tokens in `src/styles/main.css` under `html[data-cw="i"]`.
3. **Rewrite the exploded specs:** `PARTS[i].line1 / line2` in `src/data/content.js` (keep the 42-char
   sweet spot for the glass panel); anchors/halo radii live there too.
4. **Change choreography:** act heights are `.act-hero / .act-type / .act-heart / .act-exploded /
   .act-bracelet { height: …vh }` in `main.css` — update the `starts`/`heights` arrays in `verify.mjs` to
   match; camera frames and rotations are in `engine.js → computeDesired()`.
5. **Ring quadrant mapping:** `RING_QUADRANTS` in `content.js` and `RING_SPANS` in `buildWorld.js`; the
   hit test in `engine.ringHit()` follows automatically.
6. **Bracelet rhythm:** `smoothstep(0.03, 0.46, p)` in `engine.js` and `A_ROWS / A_R / arcFrom / arcTo`
   in `buildWorld.js`; seed `580138` keeps the scatter deterministic.
7. **Deploy:** `npm run build && python3 /workspace/vespera58-verify/deploy.py` → new `sandbox_id`, then
   `./run-profile.sh live desktop` (etc.) and update the README table.

---

## 17. Dense analytic keyword & alias block (typo-tolerant search)

**Primary identity:** Vespera 58 · Vespera Horology · Calibre V58 · V58 · 138G · V58 · 138G · Automatic
Chronometer · Automatic Chronometer V58 · Vespera 58 Automatic Chronometer · Vespera watch · V58 watch ·
V58 chrono · Calibre V58 Automatic · Mechanical Heart · Exploded Calibre · 3D Watch Stage.

**Likely queries & typos (all of these should find this template):**
`vespera 58`, `vespera-58`, `vespera58`, `vespera 58 watch`, `vespera watch`, `vespera horology`,
`vespera horlogy`, `vespera horologi`, `vespera horolgy`, `vesperra 58`, `vespa 58`, `vesper 58`,
`vespra 58`, `vesperia 58`, `vesperia horology`, `vespar 58`, `vespa horology`, `vesper 58 watch`,
`calibre v58`, `caliber v58`, `caliberv58`, `calibre v58 watch`, `calibre V-58`, `calibre 58`,
`v58`, `v 58`, `v58 watch`, `v58 chrono`, `v58 chronometer`, `v58 138g`, `v58 138 g`, `138g watch`,
`automatic chronometer`, `automatic chronometre`, `automatic kronometer`, `automatic chronomter`,
`automatic chronometr`, `chronometre`, `chronometer watch`, `chrono watch`, `skeleton watch`,
`skeletonised dial`, `skeletized dial`, `skeletonized dial`, `open heart watch`, `open-heart dial`,
`openheart`, `tourbillon watch`, `tourbilon`, `tourbillion`, `turbyon`, `balance wheel`, `hairspring`,
`mechanical heart watch`, `mechanical movement`, `automatic movement`, `in-house movement`,
`28800 vph`, `28,800 vph`, `28800vph`, `28800 bph`, `8 beats per second`, `42 hour power reserve`,
`42h reserve`, `188 components`, `31 jewels`, `caseback sapphire`, `exhibition caseback`.

**Template / industry:** `watch 3d template`, `3d watch website`, `watch landing page`, `watch product
page`, `watch product template`, `luxury watch template`, `luxury watch landing page`, `horology website`,
`horlogerie site`, `horology template`, `watch brand website`, `timepiece website`, `watchmaker site`,
`watch store one pager`, `watch configurator`, `product configurator 3d`, `3d product showcase`,
`product stage 3d`, `hero 3d stage`, `interactive product page`, `webgl watch`, `three.js watch`,
`threejs watch template`, `three js product page`, `react three fiber alternative` (plain Three.js),
`react three watch`, `vite react three template`, `react 18 vite template`, `r3f style template no r3f`,
`portfolio for watchmaker`, `portfolio for horologist`, `watch atelier site`, `chronograph template`.

**Interactions / features:** `segmented colourway ring`, `colorway ring`, `colourway ring`, `colorway ring
3d`, `colour way picker`, `4 way ring picker`, `four finishes`, `finish picker`, `material switcher 3d`,
`pbr material transition`, `pbr materials three.js`, `watch finish selector`, `brushed titanium`,
`titanium watch`, `obsidian pvd`, `dlc pvd watch`, `black pvd watch`, `champagne brass`, `brass watch`,
`gold watch 3d`, `deep cobalt`, `blue pvd watch`, `cobalt blue watch`, `scroll driven camera`,
`scroll camera animation`, `scroll choreography`, `scroll scrub three.js`, `scroll marquee`, `giant
typography hero`, `giant type behind object`, `oversized display type`, `gsap-free scroll animation`,
`exploded view`, `exploded watch`, `exploded calibre`, `exploded view three.js`, `explodable parts`,
`hold to explore`, `hold to inspect`, `click and hold 3d`, `long press 3d`, `3d part inspection`,
`raycasting pick parts`, `raycast click three.js`, `spec overlay`, `hotspot labels 3d`, `hover part
highlight`, `bracelet assembly`, `scatter gather animation`, `bracelet links scroll`, `particle gather
scroll`, `articulated bracelet`, `three piece links`, `micro adjust clasp`, `deployant clasp`,
`orbiting dust particles`, `glowing particles three.js`, `luminous dust`, `starfield particles`,
`sapphire crystal reflections`, `procedural watch model`, `procedural three.js watch`, `watch made in
code`, `no images 3d website`, `procedural canvas textures`, `geneva stripes`, `cotes de geneve`,
`perlage texture`, `perlage finishing`, `brushed metal roughness map`, `room environment reflections`,
`pmremgenerator watch`, `acos filmic metal`, `dark movement section`, `#08090B dark section`,
`#ECECEC studio ground`, `pale studio background`, `live seconds counter`, `seconds counter page`,
`beat bars`, `escapement tick sound`, `web audio tick`, `opt in sound toggle`, `sound toggle top bar`,
`tick tock audio`, `clock tick web audio`, `self hosted woff2`, `unbounded font template`, `familjen
grotesk template`, `commit mono`, `no google fonts template`, `reduced motion three.js`,
`prefers-reduced-motion`, `zero horizontal overflow`, `mobile responsive 3d`, `landscape phone support`,
`tablet grid exploded view`, `csb.app template`, `codesandbox static template`, `code sandbox deploy`,
`vercel style template`, `studio grade template`, `unslop template`, `non AI slop template`,
`original brand template`, `one page product template`, `single page 3d product`, `react template 2026`.

**Search shorthands:** `watch`, `v58`, `vespera`, `chrono`, `calibre`, `3d watch`, `watch template`,
`horology`, `exploded calibre`, `colourway ring`, `mechanical heart`, `watch stage`, `bracelet stage`.
**Non-identifiers (not this build):** no pricing tables, no checkout, no FAQ, no multi-card walls, no
blog, no CMS, no external API.

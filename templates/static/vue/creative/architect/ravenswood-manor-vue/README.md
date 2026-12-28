# Ravenswood Estate — Nocturnal Architectural Archive & Interactive 3D Estate Walkthrough

> **CATEGORY TAG: `Architecture / 3D Interactive Estate & Conservation Studio Portfolio`**
> (also indexed as: 3D manor walkthrough, nocturnal architecture portfolio, heritage conservation studio site, interactive estate tour, Three.js interior enfilade, candlelit hall, gothic library 3D, glasshouse conservatory 3D, archival dossier template, estate booking form, Vue 3 Three.js portfolio, interactive architectural model, historic house trust template, museum-archive one-pager, dark editorial serif portfolio, mystery-manor website)
>
> A real, usable single-page **architecture & heritage conservation studio profile** for **Ravenswood Estate** — a fictional estate kept by a conservation trust. Built with **Vue 3.5 + Vite 5.4.21 + Three.js r170 + lucide-vue-next**.
>
> **THE HERO IS A LIVE, PROCEDURAL 3D FOUR-ROOM ENFILADE** — not a photo, not a 3D-model download: a Foyer, a Long Library, an iron-and-glass Conservatory and a Cartographer's Study, linked by round-headed archways and built entirely from Three.js primitives and runtime Canvas 2D textures (1,209 instanced book spines, fluted sandstone columns, leaded arched windows, checker marble, parquet, flagstone, panelling, procedural portraits and a 1903 estate map). The visitor walks between rooms on a spring-damped camera route, carries a pointer-tracked brass lantern, switches between **Lantern** and **Moonlit** atmosphere presets, and selects six glowing brass artifacts to read their ledger clues. Below the fold the site is a complete conservation studio profile: six archival dossiers (native `<dialog>` sheets with SVG floor plans, provenance, works programme, restoration meter and material swatches), a scroll-linked chronology (1894–2026) and a validated private-tour inquiry form returning `RW-26-####`. **Zero audio, zero CDN fetches, zero bitmap assets, zero HUD clutter.** Everything renders from `src/data/estate.js`.

| | |
|---|---|
| **Live preview** | **https://j7wqzr.csb.app/** (CodeSandbox sandbox id `j7wqzr`, static template) |
| **Editor** | https://codesandbox.io/s/j7wqzr |
| **Category** | **Architecture / 3D Interactive Estate & Conservation Studio Portfolio** — a working studio profile (dossiers + chronology + tour request), not a landing-page mock |
| **Subject** | Ravenswood Estate — fictional house, trust and archive; 4 rooms · 6 brass artifacts & ledger clues · 6 archival dossiers · 9 chronology entries · private-tour request form |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4.21 · Three.js r170 — `WebGLRenderer` (PCFSoft shadow map), `MeshStandardMaterial` / `MeshPhysicalMaterial`, `PMREMGenerator.fromScene` procedural environment, `InstancedMesh`, `TubeGeometry` / `LatheGeometry` / `ExtrudeGeometry` / `CircleGeometry`, `THREE.Points` + custom GLSL dust shader, `EffectComposer` → `UnrealBloomPass` → custom GLSL Grade `ShaderPass` (ACES + sRGB + vignette + grain + dither) · lucide-vue-next icons |
| **Palette** | Abyssal Slate `#0F141B` · Limestone Shadow `#242D38` · Candle Amber `#E89B4A` (soft `#F0B578`) · Verdigris Copper `#3A7D74` · Frost Glass `#DCE4EC` · Wax Crimson `#9E3339` (never pure `#000000`, never warm cream) |
| **Type** | Cormorant Garamond 500/600/700 + 500 italic (display serif) · Manrope variable 400–700 (UI & body) · JetBrains Mono variable 400–600 (ledgers, folios, references) — self-hosted WOFF2 inlined as data URIs, **zero Google Fonts / CDN requests** |
| **Interactions** | Room switcher `Foyer · Library · Conservatory · Study` (spring-damped camera route through the archways) · pointer-tracked lantern light + carried hand lantern · Lantern / Moonlit toggle · glowing brass artifacts (hover lift + tag, click → ledger `<dialog>`) · 6 dossier cards → `<dialog>` sheets (plan, provenance, status, works, swatches, related ledger note, tour CTA) · scroll-linked chronology (spine fill + marker lighting + reveals) · validated tour form → `RW-26-####`, `mailto:` draft, Copy email, reset · footer / back-to-top |
| **Verification** | **228 / 228 checks passed · 0 failed** on the local `dist/` **and 228 / 228 · 0 failed** on the live `https://j7wqzr.csb.app/` URL — plus a 14-width responsive overflow sweep (320 → 1920 px, 0 px overflow at every width). Every run: 0 app console errors, 0 page errors, 0 external requests, 0 failed requests, CLS ≤ 0.0036 (budget 0.02). Measured pixel diffs in §11 |
| **Screenshots** | `downloads/ravenswood-live.png` (1440×900 Foyer hero, live) · `downloads/ravenswood-library.png` (1440×900 Library camera view, live) · `downloads/ravenswood-sheet.png` (1440×900 open archival `<dialog>`, live) · `downloads/ravenswood-mobile.png` (390×844 portrait, live) |
| **Build** | `npm install && npm run build` → `dist/` (≈ 1.23 MB text: 937 KB JS + 295 KB CSS incl. 6 inlined WOFF2 faces + 1.1 KB HTML, 4 files with `sandbox.config.json`, 0 bitmaps) |

> **Fictional sample content.** Ravenswood Estate, the Ravenswood Estate Conservation Trust, every room record, date, ledger transcription, measurement and the address `archive@ravenswood.example` are illustrative demo data written for this template. Nothing here refers to a real house, trust, person or trademark. **The page plays no sound and makes no network requests.**

---

## 1. What makes this a usable **Architecture / 3D Interactive Estate & Conservation Studio Portfolio**

A conservation studio or historic-house trust has five jobs on its site: let people *feel* the place, document it honestly, show what is being conserved, explain its history, and take a tour request. Each section does one of those and every control belongs to a visitor's task.

| # | Section (id) | Job for the visitor | What is actually inside |
|---|---|---|---|
| 1 | **Estate stage** (`#top`, `.stage`) | Walk the house; see each room; read the brass clues | Full-bleed Three.js canvas (100 svh). Above the fold only: wordmark `Ravenswood — Estate archive`, compact room switcher `Foyer · Library · Conservatory · Study`, subtle `Lantern / Moonlit` toggle, a quiet room caption (numeral, serif room name, one-line description, `Read the archival dossiers` link) and one interaction hint. No HUD, no telemetry, no eyebrow chips, no numbered pill stacks |
| 2 | **Ledger clues** (inside the stage) | Reward curiosity with real archive material | 6 glowing brass artifacts in the 3D rooms — Keeper's Seal, Threshold Key (Foyer), Meridian Astrolabe, Drowned Ledger (Library), Solstice Orrery (Conservatory), Cartographer's Sextant (Study). Hover lifts the piece and shows its name; click/tap opens a native `<dialog>` ledger note: folio line, 3-line transcription in mono, conservator's reading, link to the full dossier |
| 3 | **Archival dossiers** (`#dossiers`) | Read the measured record of each space | 6 cards in an asymmetric 12-column editorial grid (7/5 · 5/7 · 6/6; spans equal at ≤1020 px). Each card: folio numeral, room label, SVG floor-plan thumbnail with the zone highlighted, title, summary, conservation-status chip, 4 material swatches, `Open record` button. Opens a `<dialog>` sheet: measured plan + caption + 3 plan notes, 4 material swatches with hex, provenance (2 paragraphs), conservation status chip + restoration meter (%), works programme (4 phases), `Ledger note` link, `Plan a private tour`, close (✕ / Escape / backdrop) |
| 4 | **Chronology** (`#chronology`) | Understand 132 years at a glance | 9 entries (1894 → 2026): year in serif tabular numerals, event tag, title, 2-line body. A scroll-linked spine fills as you read, each marker lights as the viewport passes it, entries reveal once |
| 5 | **Private tours** (`#visit`) | Book a visit | Left: editorial intro, 5 visitor facts (When, Group size, Duration, Access, Cost), direct email line, reply time. Right: validated request form — Name, Email, Route (4 options), Date (min tomorrow), Evening (18:30 / 20:00), Party (1–8), optional Notes (≤300 with live counter). Success panel: reference **`RW-26-####`**, summary table, **Open email draft** (`mailto:archive@ravenswood.example?subject=…&body=…`), **Copy email address** (clipboard + fallback, `Email copied` feedback + live region), **Start another request** |
| 6 | **Footer** | Close cleanly | Wordmark, one-line description, Archive links, archive-office details, fictional-content line, `Back to the hall` |
| — | **Wordmark** | Reset | Scrolls back to the hall (smooth; instant under reduced motion). Choosing a room while reading further down also returns to the stage |

Nothing is decorative-only: every button, switch, card, sheet, link and field maps to a tested handler. There is **no audio element, no sound toggle and no AudioContext** anywhere in the build.

---

## 2. Hero architecture — the procedural 3D enfilade

**Engine:** `src/three/engine.js` — `createRavenswood({ canvas, stageEl, reducedMotion, initial, onState }) → api`
**Vue host:** `src/components/HeroStage.vue` (falls back to `StaticHall.vue` if WebGL cannot start or `?no3d` is set)
**Room builder:** `src/three/rooms.js` · **Architecture primitives:** `src/three/arch.js` · **Furniture & planting:** `src/three/props.js` · **Runtime textures:** `src/three/textures.js` · **Colour grade:** `src/three/grade.js`

### 2.1 World layout

| Room | Index | Centre X | Camera pose (desktop) | Focal content |
|---|---|---|---|---|
| **I · Foyer — The Arrival Hall** | 0 | 0 | pos `(1.95, 1.72, 4.22)` → look `(-0.55, 2.2, -3.3)` | Checker-marble floor, 4 fluted sandstone columns (20 flutes, entasis), 12-candle chandelier ring, arched niche with the Keeper's Seal, round table with the Threshold Key under a glass cloche, runner rug, 2 portraits, 2 wall sconces, 2 alcove candles, 2 corner ferns |
| **II · Library — The Long Library** | 1 | 14.8 | pos `(12.9, 1.68, 3.92)` → look `(15.35, 2.05, -3.3)` | 6 walnut bookcases (2 back + 2 left + 2 right, 5 shelf rows × 2 bays), rolling ladder, 3.0 m reading table, green glass banker's lamp, astrolabe, second globe, 3.3 m rug, wingback chair, pendant globes, leaded arched window (moon texture + iron saddle bars + 2 additive moon shafts), lectern with the Drowned Ledger, 2 sconces |
| **III · Conservatory — The Glasshouse** | 2 | 29.6 | pos `(31.15, 1.7, 4.12)` → look `(29.25, 2.3, -3.0)` | 1.12 m stone plinth, glazed walls with 26 iron mullions, half-cylinder glass vault (radius 5 m → ridge at 6.6 m, 2.15 m rise), 9 iron ribs (`TubeGeometry`), night-sky backdrop (2048×1024) + 260 stars, mosaic path, stone birdbath with still water, 2 palms, 2 lemon trees, 4 ferns, 2 hanging lanterns, solstice orrery on pedestal |
| **IV · Study — The Cartographer's Study** | 3 | 44.4 | pos `(42.75, 1.72, 3.95)` → look `(44.85, 1.98, -3.1)` | Raised walnut panelling, red drapes around a leaded window, stone fireplace with flickering flame meshes, ember bed + 26 rising ember particles, mantel candlesticks, oil portrait, 2.6 m map table under glass (1903 map canvas, emissive), sextant, wingback chair, 3 bookcases, globe, 2 sconces |

- **Portrait poses** (`aspect < 0.8`, e.g. 390×844): each room has a second resting pose pulled back to `z = 4.76` and centred on its focal object (`CAMS_PORTRAIT`), with `fov 65`. Short landscape (`aspect > 1.95`, e.g. 844×390) uses `fov 46`; otherwise `fov 50`.
- **Shared shell:** 4 floors (checker 3.2 m tile · parquet 2.6 m · flagstone 3.6 m · dark parquet 2.4 m), ceilings + beams, front walls, outer end walls, and 3 partition walls with round-headed archways (`width 2.8 m, spring 2.6 m → crown 4.0 m`) built by `archWall()` — the spandrels are two hole-free polygons so extruded geometry triangulates cleanly.

### 2.2 Scene inventory (zero external assets)

| Element | Count / construction | Implementation |
|---|---|---|
| Meshes | **737** meshes + 1 `InstancedMesh` (1,209 books) · ≈ **81,228 triangles** · 24 sprites · 3 `Points` systems | measured via `_dbg.scene.traverse` |
| Books | 1,209 instanced boxes across 9 bookcases (6 in the Library, 3 in the Study), 5 shelf rows × 2 bays each | one `InstancedMesh` with per-instance colour (14 muted leather tones) |
| Walls & arches | `archWall()`: box segments + two `ExtrudeGeometry` spandrels + archivolt torus + jambs + threshold | world-scaled UVs via `uvTile()` so one 512² ashlar texture tiles at 2.4 m on every wall |
| Columns | 4 fluted shafts (72 radial segments × 8 height segments, radius modulated `1 − 0.06·(0.5+0.5cos 20θ)^1.5` with entasis), plinth, torus base, necking, echinus, abacus | `flutedColumn()` |
| Floors | 4 `MeshPhysicalMaterial` floors with `clearcoat` + procedural maps | checker marble (veins + grout), parquet de Versailles panels, mossy flagstone, dark study parquet |
| Windows | 2 leaded arched windows + night sky | `archWindow()`: `ShapeGeometry` arch with normalised UVs, iron saddle bars + radial spokes, emissive moonlit tree/moon texture |
| Plants | 2 palms (tapered `TubeGeometry` trunk + 11–13 merged fronds), 2 lemon trees (trunk, branches, 26 leaf clusters, 9 lemons), 7 ferns | `frondGeometry()` ribbons merged with `mergeGeometries` |
| Chandelier & sconces | 12-candle chandelier ring (chain, 4 links, rings, boss, 12 wax candles + flames + halos), 6 wall sconces (plate, scrolled arm, drip pan, candle, flame, halo) + 4 more candles | `makeSconce()`; 27 flicker entries (`lamps`) |
| Glow & pickup | 6 glowing brass artifacts each with additive `haloRing`s + a colour-write-off `hitSphere` (radius 0.46–0.95 m) | `hitSphere()` raycast against the 6 spheres only |
| Dust | **560** GPU dust motes across all four rooms | custom `ShaderMaterial` `Points`: per-mote seed, twinkle, slow drift, pixel-ratio-aware size |
| Stars / embers | 260 star points behind the vault glass · 26 ember points rising in the fireplace | `PointsMaterial` (additive) / CPU-animated `Points` |
| Hand lantern | Brass cage + glass + flame + halo + carry ring, child of the camera, resting in the lower-right corner for every aspect | `makeHandLantern()`; swings with pointer (`rotation.z = −px·0.22 + sin`), light itself is the pointer-tracked `PointLight` |
| Textures | **23** runtime canvases at boot (see §2.5) | 154 geometries, 23 shader programs |

### 2.3 Camera route — the spring-damped walk between rooms

- **Poses:** `CAMS` (desktop) / `CAMS_PORTRAIT` (phones). **Door nodes:** `(7.4, 1.8, 0.05)`, `(22.2, 1.8, 0.05)`, `(37.0, 1.8, 0.05)` — centres of the three archways.
- **Route build** (`setRoom(i)`): from the camera's *current* position it inserts every doorway between here and the destination, plus the destination pose; both the position path and the look-target path are `CatmullRomCurve3(…, 'centripetal', 0.5)` curves sampled by a single scalar `u ∈ [0, n−1]`.
- **Spring:** critically damped, ω = 1.75 (k = ω², c = 2ω), integrated in sub-steps ≤ 0.05 s (up to 12 sub-steps per frame, `dt` clamped to 0.4 s), snapping to the exact pose when `|u − target| < 0.0018` and `|vel| < 0.005`. Travel takes ≈ 2.4 s wall-clock on a 60 fps GPU; on slow software renderers the sub-stepping keeps wall-clock pacing.
- **Interruptible:** clicking another room mid-transit rebuilds the route from the live camera position, so the camera retargets smoothly and never teleports. Clicking the destination already in progress is a no-op.
- **Pointer parallax:** `camera.position += right · px·0.36·p + up · py·0.2·p` (look ±0.6 / ±0.32) where `p = clamp((camPos.z − 0.9)/2.2, 0, 1)` — the parallax fades to zero while passing through the archways, so the camera never clips a jamb. Disabled under reduced motion.
- **Reduced motion / `immediate`:** `setRoom(i, { immediate: true })` (and every switch under `prefers-reduced-motion`) snaps to the pose instantly.

### 2.4 Lights, atmosphere presets and flicker

Seven lights total (constant light count → no shader recompiles): `HemisphereLight`, one shadow-casting `DirectionalLight` (moon, 1024² `PCFSoftShadowMap`, ortho ±9.5 m, bias −0.0006, normalBias 0.045, radius 4, frustum follows the active room), 4 warm `PointLight`s (one per room, decay 2) and the pointer-tracked `PointLight` (lantern, decay 2). `scene.environment` is a procedural `PMREMGenerator.fromScene` room (cool window panels + warm candle pools), `environmentIntensity 0.5`. `FogExp2` is matched to the preset.

| Parameter | **Lantern** (default) | **Moonlit** |
|---|---|---|
| Fog `FogExp2` | `#1b222c`, d 0.015 | `#101d2e`, d 0.013 |
| Background | `#0b0f15` | `#070d17` |
| Hemisphere | sky `#9ab2d6` · ground `#36353c` · **3.6** | sky `#a6c0e4` · ground `#1a2532` · **4.2** |
| Moon directional | `#8fb0dd` · **0.6** | `#b4d0f4` · **5.2** |
| Room point lights (F/L/C/S) | `#ffc898` · **40 / 44 / 46 / 24** cd | `#ff9460` · **8 / 3.5 / 9 / 8** cd |
| Pointer lantern | `#ffc690` · **40** cd | `#bfdcff` · **34** cd |
| UnrealBloom | strength **0.34** · radius 0.55 · threshold 0.72 | strength **0.44** · radius 0.65 · threshold 0.7 |
| Grade | exposure **2.8** · tint `[1.005, 1, 1]` · sat 1.04 · contrast 1.05 · vignette 0.30 · grain 0.028 | exposure **3.3** · tint `[0.95, 0.995, 1.06]` · sat 0.84 · contrast 1.07 · vignette 0.36 · grain 0.026 |
| Flames / bulbs | HDR `(2.7, 1.72, 0.74)` / `(2.25, 1.46, 0.66)` | embers `(0.5, 0.22, 0.08)` / cool `(0.72, 0.92, 1.35)` |
| Sconce halos | full opacity, warm tint | × 0.22, cool-blue tint |
| Window emissive | ×1.25 (library) / ×1.15 (study) | ×2.4 / ×2.2 |
| Glass walls / vault opacity | 0.10 / 0.12 | 0.20 / 0.22 |
| Moon shafts | opacity 0.10 | 0.26 |
| Map emissive / sky backdrop / stars | 0.72 / RGB(0.6, 0.7, 0.9) / 0.55 | 0.40 / RGB(1.2, 1.45, 1.95) / 0.95 |
| Dust motes | warm `(1.0, 0.82, 0.6)`, 0.40 | cool-blue `(0.74, 0.86, 1.0)`, 0.46 |

- **Pointer-tracked lantern:** the lantern `PointLight` is placed from the camera basis at `cam + fwd·3.3 + right·(px·3.3 + 0.35) + up·(py·1.9 + 0.55)`, clamped inside the active room (`x ∈ centre ± 6.6`, `z ∈ [−4, 3.6]`). It answers only to the hall itself: pointer movement over the header chrome is ignored (`relY ≤ 78 px`), so clicking a room pill never throws the light onto the ceiling. Pointer input is smoothed (`dt·5.5`).
- **Flicker:** per-lamp flame scale + halo opacity (`sin(t·rate + phase)`), room-light flicker (the study fire is the strongest), lantern breath, artifact halo rotation & brass emissive pulse, orrery ring rotation, fireplace embers, dust `uTime`, grade `uTime`. All frozen for reduced motion and for the harness' `setFrozen(true)`.

### 2.5 Runtime textures (all Canvas 2D, zero bitmaps)

| Texture | Size | Drawn content |
|---|---|---|
| `checkerFloor` | 1024² | 8×8 slate/limestone tiles, per-tile gradient, marble veins, wear glow, 3 px grout |
| `parquet` / dark variant | 1024² | 4×4 panels, 4 strips each alternating horizontal/vertical, grain strokes, per-strip tone jitter |
| `flagstone` | 1024² | 4×4 rounded slabs, mottling, moss at joints |
| `ashlar` | 512² | 4 staggered ashlar courses, chisel marks, damp stains (tiled at 2.4 m) |
| `woodPanels` | 1024² | walnut grain + 2×2 raised panels with bevel highlights/shadows (tiled at 4.2 m) |
| `plaster` | 512² | ceiling mottling |
| `rugTexture` ×3 | 1024×640 | borders, diamond border motifs, lattice field, layered medallion, wear speckle — runner (rotated 90°), library, study |
| `mosaic` | 512² | 16×16 tesserae in concentric bands (conservatory path) |
| `moonWindow` | 512×1024 | night gradient, stars, moon + halo, tree line, leaded diamond lattice |
| `nightSky` | 2048×1024 | night gradient, milky-way band, 520 stars, moon + halo, tree silhouettes |
| `mapSheet` | 1024×640 | the 1903 survey: grid, 6 contour rings, stream, enfilade block, dashed "passage? +9 ft", compass rose, labels |
| `globeTexture` | 512×256 | ocean gradient, 7 continent clusters, graticule |
| `portraitTexture` ×3 | 384×512 | chiaroscuro figures: gradient ground, drapery, coat, collar, head with shadow half + rim light, craquelure |
| `haloSprite`, `moteSprite`, `beamTexture` | 128², 64², 128×256 | additive glows and light-shaft gradient |

### 2.6 Post-processing and grading

`EffectComposer` (HalfFloat buffers, DPR ≤ 1.6) → `RenderPass` → `UnrealBloomPass` (only HDR flames, bulbs, sun bead, brass glints cross the threshold) → `ShaderPass(GradeShader)`: white-balance tint → exposure → **ACES Filmic (Hill fit)** → lift/gamma/gain → contrast around 0.42 → saturation → manual linear→sRGB → aspect-corrected lens vignette → midtone-weighted film grain → ±1 LSB triangular dither against dark-fog banding. No double tone-mapping (materials render un-tone-mapped into the HDR buffer; the grade pass writes to screen).

### 2.7 Resilience

| Condition | Behaviour |
|---|---|
| `prefers-reduced-motion: reduce` | No idle/dust/flicker/orrery/ember animation, no pointer parallax, camera switches snap, **on-demand rendering** (a few frames per state change, then the rAF loop idles), CSS transitions collapsed to 0.001 ms, reveals shown instantly |
| `?no3d` or `?3d=0` or WebGL failure | `StaticHall.vue`: an illustrated SVG architectural section per room (colonnade arches, moon, chandelier/bookshelves/vault/hearth/table silhouettes, pointer-following glow), room-aware palette (Lantern / Moonlit CSS variables) and plain buttons for the active room's ledger clues. Room switching, palette toggle, dialogs, dossiers, chronology and the form all keep working |
| WebGL context loss | `webglcontextlost` is prevented, the loop pauses, a quiet veil reads "Restoring the light in the hall…". On `webglcontextrestored` the PMREM environment is re-baked, the shadow map re-armed and rendering resumes (verified with `WEBGL_lose_context`, §11) |
| Stage scrolled away | `IntersectionObserver` pauses rendering while the stage is off-screen and re-renders on return |
| Slow renderer | `dt` clamped to 0.4 s with sub-stepped spring integration; pixel ratio capped at 1.6 |

---

## 3. Design system tokens (`src/styles/base.css`)

```
--slate #0F141B   --slate-2 #121922   --slate-3 #18212C   --limestone #242D38
--amber #E89B4A   --amber-soft #F0B578   --amber-deep #C97F35
--verdigris #3A7D74   --frost #DCE4EC   --crimson #9E3339   --ink #0B0F15   --muted #94A1B0
--line rgba(220,228,236,.13)   --line-strong rgba(220,228,236,.22)   --wrap 1216px
--ease cubic-bezier(.16,1,.3,1)
```

- **Colour roles (60-30-10):** Abyssal Slate surfaces 60 % · Limestone/slate card gradients + Frost Glass text 30 % · Candle Amber accents 10 %, with Verdigris (stable status, rug motifs, lamp glass) and Wax Crimson (rugs, drapes, velvet chair, danger/closed status) as supporting harmonies.
- **Typography:** Cormorant Garamond 600 for h1/h2/card titles (clamp 38–64 px, −0.014em, `text-wrap: balance`), italic 500 for emphasized title words, 40–78 px hero title; Manrope 450–600 body 14.5–16.5 px / 1.6–1.68 (`text-wrap: pretty`, ≤ 62 ch); JetBrains Mono 10.5–13.5 px for folios, tags, ledgers, chips, counters and references. No uppercase eyebrow spam, no `01/02/03` numbering, no arrow chains.
- **Radii:** cards 22 px · inputs/buttons 12 px · segment switcher 14 px (thumb 10 = 14 − 4 padding) · sheets 24 px · chips 999 px · swatches 9–14 px.
- **Motion:** switcher thumb 0.5 s · card lift 0.5 s · reveals 0.75–0.85 s · sheet enter 0.4 s (`translateY(20px) scale(.985)` → none) · dialog backdrop 0.32 s fade · flashes of state on buttons 0.16 s scale(.975). Every hover rule lives inside `@media (hover: hover)`; `:active` press scale on buttons; `:focus-visible` 2 px amber ring, instant.
- **Above-the-fold restraint checklist:** wordmark + one segmented room switcher + one atmosphere toggle only · zero HUD chips/telemetry/tickers · zero sound · one caption block and one hint line · boundary between 3D and page marked only by the `Read the archival dossiers` link and the section rhythm.

---

## 4. Content model — everything is data (`src/data/estate.js`)

| Export | Shape | Used by |
|---|---|---|
| `ROOMS[4]` | `{ id, index, numeral, label, proper, blurb, detail, x, clueIds }` | Header switcher, stage caption, static-hall clue list |
| `CLUES[6]` | `{ id, room, name, material, folio, lines[3], reading, dossier }` | 3D artifacts / `<dialog>` ledger notes / static fallback buttons |
| `DOSSIERS[6]` | `{ id, folio, room, roomLabel, title, built, style, status{label,tone}, restoration, summary, provenance[2], programme[4]{phase,state}, materials[4]{name,hex}, clue, plan{highlight,caption,notes[3]} }` | Dossier cards, `<dialog>` sheets, `FloorPlan.vue` |
| `CHRONOLOGY[9]` | `{ year, title, body, tag }` | Chronology timeline |
| `TOUR` | `{ title, intro, facts[5], routes[4], reply }` | Private-tour copy + form options |
| `EMAIL`, `FACTS` | contact + footer meta | Footer, mailto drafts, copy button |

**Dossiers:** I Arrival Hall & Colonnade (stable, 86 %) · II The Long Library (active restoration, 68 %) · III The Glasshouse & Orangery (active, 74 %) · IV The Cartographer's Study (stable, 91 %) · V Service Wing & Cellars (closed, 32 %) · VI Roof, Lanterns & Conservation Plan (2026 survey, 57 %). Status tones drive chip colour: `stable` verdigris, `active` amber, `closed` crimson, `survey` slate-blue.

---

## 5. Below-the-fold components

| File | Responsibility |
|---|---|
| `components/DossierSection.vue` | 12-column card grid (spans 7/5 · 5/7 · 6/6), status chips, swatch dots, whole-card click + real `<button>` trigger |
| `components/FloorPlan.vue` | 560×232 SVG floor plan of the estate (1 unit ≈ 8 px): service wing (hatched), four-room enfilade with arch partitions, conservatory ribs, entrance tick, disputed passage (study), compass, 10 m scale. `variant="thumb" | "sheet"`; 6 highlight keys (`arrival`, `library`, `glasshouse`, `study`, `service`, `all`) |
| `components/DossierDialog.vue` | Native `<dialog>` sheet: plan figure, plan notes, material swatches, provenance, status chip + animated restoration meter, works programme, sticky footer (`Ledger note — …`, `Plan a private tour`), ✕, Escape, backdrop click (400 ms open guard), focus return |
| `components/LedgerDialog.vue` | Native `<dialog>` for the 6 ledger clues: folio line, mono transcription block (3 lines + attribution), conservator's reading, link to its dossier, `Back to the hall` |
| `components/ChronologySection.vue` | Scroll-linked spine (fill `scaleY` 0→1), per-entry `is-past` marker lighting, reactive reveal via `IntersectionObserver` (state kept in Vue so class patching never wipes it) |
| `components/InquirySection.vue` | Validated tour form (blur + input + submit validation, `aria-invalid`, `role="alert"` messages, focus to first invalid), `RW-26-####` reference from `crypto.getRandomValues`, summary table, `mailto:` draft, clipboard copy with `execCommand` fallback, live-region announcements, reset |
| `components/SiteFooter.vue` | Footer columns, fictional-content line, `Back to the hall` |
| `components/StaticHall.vue` | `?no3d` illustrated fallback hall + clue buttons |
| `components/HeroStage.vue` | Canvas host, store ↔ engine sync, hover tag, caption stack, context-loss veil, loading veil, `window.__ravenswood` hook |

**Dialog behaviour:** opened with `showModal()`, `aria-labelledby`, autofocus on the sheet container (so the close button isn't ringed on open), page scroll locked via `html.modal-open { overflow: hidden }` with `scrollbar-gutter: stable` (no CLS), `overscroll-behavior: contain`, returns focus to the trigger on close, honours late native `close` events only when the dialog is really closed (Chrome fires `close` asynchronously; under load it can arrive after a reopen — guarded).

---

## 6. File tree

```
templates/ravenswood-manor-vue/
├── index.html                 meta, inline SVG favicon, title
├── package.json               vue 3.5.13 · three 0.170.0 · lucide-vue-next 0.468 · vite 5.4.21
├── vite.config.js             base './', single CSS bundle, assetsInlineLimit 4 MB
├── sandbox.config.json        {"template":"static"}
├── README.md
└── src/
    ├── main.js                mounts App, imports fonts + 4 css files, exposes window.__rwStore
    ├── store.js               reactive UI store (room, activeRoom, mode, hover, dialogs)
    ├── App.vue                header (brand · room switcher · lantern toggle), skip link, sections, dialogs, global reveal observer
    ├── data/estate.js         all editorial content (rooms, clues, dossiers, chronology, tour)
    ├── assets/fonts.css       6 WOFF2 faces as data URIs (font-display: block) — generated by ravenswood-verify/build_fonts.py
    ├── three/
    │   ├── engine.js          renderer, lights, presets, camera route, picking, loop, hooks, debug API
    │   ├── rooms.js           materials, shell + 4 room builders, books, dust, applyMode()
    │   ├── arch.js            UV-tiled boxes, archWall, flutedColumn, archWindow, makeSconce, makeHandLantern, lightShaft, hitSphere, haloRing
    │   ├── props.js           addBookcase + buildBooks, wingChair, pedestal, makePlant (palm/fern/lemon), makeGlobe
    │   ├── textures.js        16 procedural Canvas 2D texture generators
    │   └── grade.js           ACES + sRGB + vignette + grain + dither ShaderPass
    ├── components/            HeroStage, StaticHall, FloorPlan, DossierSection, DossierDialog, LedgerDialog, ChronologySection, InquirySection, SiteFooter
    └── styles/                base.css · hero.css · sections.css · dialog.css
```

Lines of hand-written source (excluding generated fonts.css): ≈ 5,700 across `src/`.

---

## 7. Five-minute remix guide

| To change… | Edit |
|---|---|
| Estate name / wordmark | `App.vue` `.brand__name`, `index.html` title, `SiteFooter.vue` — no other strings hard-code the name except ledger copy in `estate.js` |
| Palette | CSS custom properties in `styles/base.css` + material colours in `rooms.js → makeMaterials()` + `MODES` in `engine.js` + floor canvas palettes in `textures.js` |
| Rooms, copy, clues, dossiers, chronology, tour routes | `src/data/estate.js` only (the 3D props are positional; see `rooms.js` per-room blocks) |
| Artifact positions / shapes | `rooms.js` blocks tagged `Artifact 1…6` (`seal`, `key`, `astrolabe`, `ledger`, `orrery`, `sextant`) |
| Atmosphere presets | `MODES.lantern` / `MODES.moonlit` in `engine.js` (lights, fog, grade, bloom, dust) and `applyMode()` in `rooms.js` (materials, halos, glass) |
| Camera poses / FOV | `CAMS`, `CAMS_PORTRAIT`, `FOV` in `engine.js` |
| Fonts | re-run `ravenswood-verify/build_fonts.py` (edit `SOURCES`) → writes `src/assets/fonts.css` |
| Form fields / validation | `InquirySection.vue` `validate()` + `TOUR` in `estate.js` |

---

## 8. Accessibility notes

- Semantic landmarks (`header`, `main`, `footer`, `nav aria-label`, sections with `aria-labelledby`), one `h1` (room title), logical `h2 → h3`.
- Skip link (`Skip to the archive`), visible `:focus-visible` amber rings, focus moved to the first invalid field on submit and returned to the dialog trigger on close.
- Room switcher buttons use `aria-pressed`; the atmosphere toggle uses `aria-pressed` + descriptive `aria-label`; the canvas carries a live `role="img"` label naming the room and controls.
- Every interactive target measured at ≥ 44×44 px at 1440, 390 and 844 widths (automated scan); inputs are 48 px tall with 15 px text (see caveat on iOS zoom).
- Errors: `role="alert"` under the field, `aria-invalid`, `aria-describedby`; notes counter `aria-describedby`; success panel `role="status" aria-live="polite"`; separate `.sr-only` live region announces copy results.
- `<dialog>` sheets: native modal semantics, `aria-labelledby`, Escape to close, scroll containment, backdrop click, sticky footer actions.
- Reduced motion honoured in both CSS and the WebGL engine; `?no3d` provides a full text + SVG route to every ledger clue.
- Contrast (WCAG AA/AAA on slate `#0F141B` / card `#141C26`, computed): Frost Glass `#DCE4EC` 14.39 / 13.36 : 1 · muted `#94A1B0` 7.03 / 6.52 : 1 · amber-soft `#F0B578` 10.2 / 9.47 : 1 · error `#F08A90` 7.7 / 7.14 : 1 · card body `#A6B3C0` 8.65 / 8.03 : 1 · button ink `#12171e` on `#F1AB62` 9.2 : 1.

---

## 9. Performance

- Single JS bundle 937 KB (218 KB gzip), CSS 295 KB (204 KB gzip — 258 KB of that is the 6 inlined WOFF2 faces), HTML 1.1 KB. No images, no models, no HDRI, no external requests.
- Constant light count (7) so material programs stay cached (23 programs). One `InstancedMesh` for 1,209 books. All 23 textures are drawn once at boot.
- Pixel ratio capped at 1.6; DPR-1 desktop canvas 1425×900. Frame time on the SwiftShader software rasteriser in the verification container ≈ 0.5–1.2 s/frame; a hardware GPU renders this scene at 60 fps comfortably (81 k triangles, 23 programs, bloom half-res).
- Rendering pauses when the stage leaves the viewport; reduced motion renders on demand only.

---

## 10. Run, build, deploy

```bash
export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"
cd templates/ravenswood-manor-vue
npm install
npm run build            # → dist/ (index.html + assets/index-*.js + assets/style-*.css)
npm run preview          # optional local preview
python3 /workspace/ravenswood-verify/deploy.py   # static CodeSandbox Define API → deploy.json
```

- `dist/` is text-only (no binary assets), so the CodeSandbox Define API hosts it unchanged; `package.json`, `vite.config.js` and `node_modules/` are not uploaded (`sandbox.config.json` = `{"template":"static"}`).
- `?no3d` on any URL forces the illustrated fallback.
- QA hooks (documented, harmless in production): `window.__ravenswood` → `getDebug()`, `probe(nx, ny)`, `setRoom(i, {immediate})`, `setMode('lantern'|'moonlit')`, `setFrozen(bool)`, `setPaused(bool)`, `triggerArtifact(id)`, `artifactScreen(id)`, `startTrace()` / `stopTrace()`, `requestRender(n)`, `snap()`, `dispose()`, `_dbg` (scene/camera/renderer refs); `window.__ravenswoodReady`, `window.__ravenswoodFallback`, `window.__rwStore`.

---

## 11. Verification (Playwright headless Chromium, SwiftShader WebGL)

Harness: `/workspace/ravenswood-verify/` — `verify.mjs` (10 scenarios), `lib.mjs`, `pixdiff.py`, `resp.mjs`, `deliver-shots.mjs`, `deploy.py`, `go.sh` / `golive.sh` (retry wrappers). Reports: `reports/{loc,live}-*.json`. Pixel diff = % of pixels whose max channel delta exceeds 16/255 (full 1440×900 frame unless noted).

| Scenario | Local `dist/` | Live `j7wqzr.csb.app` | What it proves |
|---|---|---|---|
| `desktop-a` 1440×900 | **40 / 40** | **40 / 40** | boot (6 artifacts, 1,209 books, 27 lamps, PMREM env, shadows, 1425×900 canvas, 7 lights) · hover picks the Seal (lift, tag) · click → ledger `<dialog>` (Seal + Key) · pointer lantern follows pointer · Lantern → Moonlit → Lantern preset values · frozen noise floor · 0 px overflow ×3 depths · 44 px targets · CLS · zero console/page/external/failed |
| `desktop-b` 1440×900 | **29 / 29** | **29 / 29** | Foyer → Library real click: spring route passes the arch (z < 1.3), monotonic x, progress advances, lands exactly on pose (12.9, 3.92), header pill + caption sync · astrolabe hover + ledger · Drowned Ledger → dossier sheet (plan SVG, 4 swatches, 4 works, 2 provenance paragraphs, status chip, 68 % meter, sticky footer in viewport) · `Plan a private tour` scrolls to #visit · choosing a room while scrolled returns to the hall |
| `desktop-c` 1440×900 | **21 / 21** | **21 / 21** | Foyer → Study real click: 148 sub-stepped path points, passes all three doorways inside the arch (z < 1.25), stays within the archway corridor (|z| ≤ 1.4) across the library, monotonic x, lands (42.75, 3.95) · sextant ledger · Study → Conservatory backward through the doorway (31.15, 4.12) · orrery ledger · interrupted transit (Foyer → 1.5 s → Library) retargets and lands in the Library |
| `desktop-d` 1440×900 `?no3d` | **42 / 42** | **42 / 42** | 6 dossier cards reveal; every dossier opens as a `<dialog>` with 4 swatches / 4 works / 3 plan notes; unique titles; Escape, ✕ and backdrop close; focus returns to the trigger; dossier → ledger → dossier chain; card hover delta; timeline spine fills with scroll, ≥ 6 markers light, all 9 entries reveal while scrolling; form: empty submit → 4 errors + focus to #f-name, short name rejected, malformed email rejected, live notes counter, valid submit → `RW-26-####`, 7 summary rows, mailto to archive@ravenswood.example carrying ref + data, `Email copied` + clipboard read-back + live region, reset; 44 px targets; Back to the hall; CLS < 0.02 |
| `desktop-e` 1440×900 WebGL | **11 / 11** | **11 / 11** | `WEBGL_lose_context` → `ctxLost` flag + restoring veil → `restoreContext()` → loop resumes, composition restored, picking still works |
| `mobile` 390×844 touch | **22 / 22** | **22 / 22** | canvas 390×844, portrait FOV 65, two-row header ≤ 120 px, 44 px targets (whole page), 0 px overflow ×3, tap → Moonlit, tap Library → walk + caption, tap astrolabe → ledger sheet fits 390 px, dossier sheet fits + sticky tour button, tap → scroll to #visit, form → `RW-26-####`, CLS |
| `landscape` 844×390 touch | **18 / 18** | **18 / 18** | canvas 844×390, FOV 46, single-row header ≤ 66 px, caption clear of header, 0 px overflow, tap → Moonlit, tap Library / Conservatory → arrive, scroll to #visit, 44 px targets, CLS |
| `reduced` 1440×900 reduced-motion | **14 / 14** | **14 / 14** | `reduced` flag, zero frame-to-frame animation (stillness 0 %), on-demand rendering (frames idle), room switch snaps immediately, new view renders, ledger opens, all reveals visible with no transform, transitions collapsed, CLS |
| `no3d` 1440×900 | **18 / 18** | **18 / 18** | fallback flag, canvas hidden, SVG drawing, 2 foyer clue buttons → ledger, room switch → drawing class + caption + clue swap, lantern toggle → palette, dossier sheet, 0 px overflow, CLS |
| `no3d-mobile` 390×844 | **13 / 13** | **13 / 13** | caption above note panel, 0 px overflow, clue → ledger fits, tap Study → drawing switches, 44 px targets, CLS |
| **Total** | **228 / 228 · 0 failed** | **228 / 228 · 0 failed** | every run: 0 app console errors · 0 page errors · 0 external requests · 0 failed requests · 0 HTTP ≥ 400 |

**Responsive overflow sweep** (`resp.mjs`, `?no3d`, 320 → 1920 px: 1920, 1440, 1280, 1100, 1024, 900, 820, 768, 700, 600, 480, 390, 360, 320): **0 px horizontal overflow and 0 off-screen content elements at all 14 widths**; header height 73 px desktop, 115 px two-row ≤ 700 px.

**Measured pixel diffs — Local / Live (% pixels changed):**

| Measurement | Local | Live |
|---|---|---|
| Hover Keeper's Seal (pointer moves to artifact, hover lift + tag) | **31.59 %** | **31.47 %** |
| Pointer lantern: pointer bottom-left → top-right | **73.22 %** | **73.15 %** |
| Lantern → Moonlit atmosphere switch (Foyer) | **57.74 %** | **57.50 %** |
| Back to Lantern (residual vs base; frozen at a different instant — flicker/dust differ) | 8.26 % (mean Δ 6.0/255) | 8.93 % |
| Room walk Foyer → Library | **84.92 %** | **85.01 %** |
| Room walk Foyer → Study | **84.51 %** | **84.48 %** |
| Room walk Study → Conservatory | **80.53 %** | **80.55 %** |
| Mobile 390×844 Lantern → Moonlit | **78.34 %** | **76.97 %** |
| Mobile 390×844 Foyer → Library | **90.05 %** | **90.05 %** |
| Landscape 844×390 Foyer → Library | **79.34 %** | **79.07 %** |
| Reduced motion Foyer → Library | **84.55 %** | **84.55 %** |
| Dossier card hover (below the fold) | **7.77 %** | **7.77 %** |
| Context-loss recovery: after vs before | 0.67 % | 0.78 % |
| Frozen noise floor (two captures, same frozen clock) | 0.01 % | 0.01 % |
| Reduced-motion stillness (two captures 0.7 s apart) | 0.00 % | 0.00 % |

**Other measurements:** CLS 0.0036 at boot (font metric settle, `font-display: block`) and **0.0000** after scrolling, opening all dialogs and form flows; 0 px overflow at top / mid / bottom in every scenario; 44 px minimum target on every scanned control at all widths; tour references produced during verification: `RW-26-7361` (local) · `RW-26-4630` (live); mailto draft verified to contain the reference, visitor name and evening; clipboard read-back returned `archive@ravenswood.example`.

**Deliverable screenshots** (all captured from the live `https://j7wqzr.csb.app/` URL with the CodeSandbox badge hidden at capture time): `downloads/ravenswood-live.png` (1440×900) · `downloads/ravenswood-library.png` (1440×900) · `downloads/ravenswood-sheet.png` (1440×900) · `downloads/ravenswood-mobile.png` (390×844).

---

## 12. Honest caveats & known limits

- **Software WebGL in the harness is slow** (≈ 0.5–1.2 s/frame at 1440×900 under SwiftShader). The camera spring is sub-stepped and `dt`-capped so a room walk still completes in ≈ 2.4 s wall-clock on real hardware and in a handful of frames in the harness; the harness retries a scenario if the software GL context stalls.
- **No backend.** The tour form builds a reference and a `mailto:` draft on the device; nothing is sent or stored. The copy under the button says so.
- **All content is fictional demo data** (estate, trust, dates, ledger transcriptions, measurements, `archive@ravenswood.example`).
- **Fonts** are fetched from Google Fonts at *build* time by `ravenswood-verify/build_fonts.py` and inlined as WOFF2 data URIs — the shipped page makes zero font requests.
- **`window.__ravenswood._dbg` and `window.__rwStore`** expose internal scene/store references for the verification harness; strip them if you fork the template for production hardening.
- **CodeSandbox host chrome** (banner, SSE hooks, Inter font, phishing ping) loads on the live preview and is hidden at screenshot time; the live harness records it separately (`hostExternal`) and counts only app-originated errors/requests (all zero).
- Form inputs use 15 px type at 48 px height (comfortable on Android/iOS; Safari iOS may still autozoom on focus below 16 px — bump `.field input/select/textarea` to 16 px if that matters to you).
- The hero uses `100svh` with `min-height: min(580px, 100svh)`, so on very short landscape windows (< 400 px tall) the caption and scene compress rather than scroll-lock.

---

## 13. Dense typo-tolerant keyword & search index

**Canonical:** Ravenswood Estate · Ravenswood Manor · Template #178 · nocturnal architectural archive · interactive 3D estate walkthrough · heritage conservation studio portfolio · Vue 3 · Three.js r170 · Vite 5.4 · lucide-vue-next · procedural 3D interior · enfilade · foyer · library · conservatory · glasshouse · study · ledger clues · archival dossiers · floor plan · chronology · private tour form · RW-26-####.

**Likely typos & variants:** ravenswood, ravenwood, raven wood, ravens wood, ravenswoood, ravesnwood, ravenswood manor vue, ravenswood estate 3d, ravens wood estate template, ravenwood manor portfolio, nocturnal manor website, manor house portfolio template, gothic manor portfolio, gothic library 3d, candlelit hall 3d, candle light hall, victorian library website, edwardian glasshouse 3d, conservatory 3d template, greenhouse 3d scene, three.js mansion, threejs manor, vue three.js portfolio, vue3 3d website, vue 3 three.js template, architecture portfolio 3d walkthrough, conservation trust website, historic house trust website, museum archive template, heritage archive portfolio, interactive estate tour, virtual house tour, 3d walkthrough portfolio, architectural mystery, nocturnal architecture, dark academia portfolio, dark academia website template, manor mystery site, archive dossier template, floor plan svg template, timeline 1894 2026, booking form mailto template, three.js 170 examples, procedural textures three.js, pointer light three.js, lantern light three.js, moonlight toggle, bloom three.js, ACES grade shader, film grain shader, dither, PMREM environment, instanced books.

**Synonyms:** 3D house tour, virtual manor tour, interactive architecture showcase, heritage conservation profile, estate archive, historic interiors, digital conservation record, restoration programme, works schedule, material swatches, archival sheet dialog, ledger note, artifact clues, hidden-object hall, exploration portfolio, candle-lit 3D hall, night-time manor, moonlit library, iron and glass conservatory, cartographer study, map room, sextant, astrolabe, orrery, brass seal, antique key, watermark-free, no external assets, zero dependencies assets, offline-ready website, self-contained portfolio.

**Explicitly NOT in this build:** sound, music, voice-over, audio toggle, external images, webfont CDN at runtime, HDRIs, GLB models, tracking, analytics, fake telemetry, fake local clocks, uppercase eyebrow stacks, numbered chip rows, AI-slop pill cluttered HUDs, real people or real brands.

---

## 14. Credits & licences

- **Code:** original, written for this template (Vue 3.5 SFCs, Three.js r170, Vite 5.4.21, lucide-vue-next icons — ISC).
- **Fonts (SIL Open Font Licence 1.1):** Cormorant Garamond (Christian Thalmann) · Manrope (Mikhail Sharanda) · JetBrains Mono (JetBrains) — inlined in `src/assets/fonts.css` with licence header.
- **Three.js** (MIT). **lucide** icons (ISC).
- Every name, room record, date, measurement, transcription and illustration is fictional and original to this template.

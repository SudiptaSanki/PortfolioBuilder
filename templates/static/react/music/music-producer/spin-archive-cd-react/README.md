# 💿 SPIN ARCHIVE · 3D CD Jewel-Case Showcase · React 18 + Three.js

**Category: Music label / Archival record catalogue / Sound-design portfolio** · **Template #158** · **Folder ID:** `spin-archive-cd-react`

**SPIN ARCHIVE** is an independent archival record label and sound-design studio with twelve fictional pressings, `SPN-001` through `SPN-012`, kept in print from 1996 to 2026. The page opens on a real-time WebGL stage: twelve procedural clear-acrylic CD jewel cases arranged in two switchable layouts — a **Wave** ribbon fanned along a Z curve and an upright spine-out **Shelf** — with the focused case stepping forward, sliding its rainbow-diffraction disc out to the right and spinning it, tilting toward the pointer and shifting its diffraction sheen as the pointer moves. A quiet curved timeline (1996–2026) sits underneath; clicking a tick glides the focused disc to centre with a spring. Clicking the focused case (or any Archive Index row) opens a native `<dialog>` **liner & tracklist sheet** with a CSS-3D jewel case whose lid swings open to reveal a spinning disc, the full tracklist, studio notes, pressing details and an opt-in Web Audio preview tone. Below the stage: a sortable, decade-filterable **Archive Index**, the label **Manifesto & mastering chain**, and a validated **Licensing / press** form that issues an `SA-26-####` receipt, drafts a `mailto:` and copies the inbox address.

Everything in the build is original: the label, the twelve artists, pressings, liner notes, studio notes, genre labels, cover art and spine labels are drawn from code (`src/lib/coverArt.js`) and written for this template. Zero images, zero CDN requests, zero copied names or copy from any reference site.

| | |
|---|---|
| **Live preview** | **https://j3xlgq.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/j3xlgq |
| **Sandbox ID** | `j3xlgq` — create-only static sandbox, **4 files / 978,997 chars** (POST body 996,485 B): `index.html` 2,005 B · `assets/index-CPh0txgR.js` 718,734 B · `assets/style-BQE7Cpit.css` 258,250 B · `sandbox.config.json` 21 B |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · Three.js 0.170.0 (custom ShaderMaterial + MeshPhysicalMaterial + RoomEnvironment PMREM) · lucide-react 0.468.0 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (5 files, 2,906 lines) · 8 self-hosted WOFF2 faces as data URIs (`src/fonts.css`, 160,832 raw bytes → 216,487 chars) · **zero runtime network requests** |
| **Source folder** | `templates/spin-archive-cd-react/` — 26 files in `src/`, **6,718 lines** (6,694 hand-written + 24-line `fonts.css`): `stage.js` 976 · `coverArt.js` 825 · `sections.css` 825 · `base.css` 704 · `dialog.css` 665 · `hero.css` 639 · `albums.js` 359 · `Press.jsx` 274 · `Hero.jsx` 232 · `discShader.js` 117 · `audio.js` 104 · plus 21 more |
| **Build** | `npm install && npm run build` → `dist/` (one JS bundle, one CSS bundle, `base: './'`, `assetsInlineLimit: 0`) |
| **Asset pipeline** | `spin-work/build_fonts.py` → `src/fonts.css`. No other binary assets: covers, spines, glare, scuffs, logo, favicon and all icons are code or inline SVG |
| **Local checks** | **782 / 782 PASS** — desktop `1440×900` (213) · mobile `390×844` touch (178) · landscape `844×390` touch (179) · `prefers-reduced-motion` `1440×900` (212) · **0 failed · 0 app errors · 0 failed requests · 0 px overflow · max CLS 0.01392** · plus **WebGL-disabled fallback 25 / 25** |
| **Live checks** | **782 / 782 PASS** on **https://j3xlgq.csb.app/** with the same 213 / 178 / 179 / 212 assertions · **fallback 25 / 25 live** · max CLS 0.01392 · 0 px overflow · 0 errors |
| **Delivery screenshots** | `downloads/spin-archive-live.png` (1440×900 live Wave hero) · `downloads/spin-archive-shelf.png` (1440×900 Shelf view) · `downloads/spin-archive-sheet.png` (1440×900 open liner sheet, SPN-006 with the lid open) · `downloads/spin-archive-mobile.png` (780×1688 = 390×844 @2x live mobile hero) · 16 QA extras in `spin-verify/shots/live-*.png` |
| **Verification harness** | `spin-verify/` — `verify.mjs` (1,431 lines), `fallback.mjs` (286), `live-shots.mjs` (214), `deploy.py` (61), `lib.mjs`, `serve-lib.mjs`, `run.sh`, `verify-run.sh`; reports `verify-local.json`, `verify-live.json`, `fallback-local.json`, `fallback-live.json`, `deploy.json`, per-profile logs |
| **Archive** | **No `.zip` produced** (per brief). `effects-shelf/`, `component-packs/` and `notes.md` untouched. |

---

## 1 · Search terms & typo aliases (for the template finder)

**Primary keywords:** spin archive · spinarchive · cd archive · cd jewel case · jewel case 3d · 3d cd showcase · cd collection · record label website template · independent record label · archival record label · musical archive · album archive · discography template · music portfolio · sound design portfolio · sound-design studio · mastering studio · cd liner notes · album liner notes · tracklist template · three.js cd · three.js disc · webgl cd · webgl jewel case · react three.js music template · vite three.js template · music label portfolio · catalogue template · discography 3d.

**Style & aesthetic:** obsidian dark `#090A0C` · paper light `#F2F3F0` dual theme · monochrome UI · spectral rainbow diffraction · iridescent cd · polycarbonate disc · clear acrylic · transparent jewel case · scuffed plastic · procedural cover art · canvas album art · editorial serif · instrument serif · switzer grotesk · commit mono · radical restraint · anti-HUD · no fake telemetry · whisper-quiet chrome · curved timeline · 1996 to 2026 · archival minimal · gallery dark · museum case · iPhone-smooth springs · tactile press states.

**Layout / feature keywords:** Twelve pressings SPN-001 to SPN-012 · Wave layout (fanned Z-wave ribbon) · Shelf layout (upright spine-out record shelf) · Wave ↔ Shelf spring toggle · pointer tilt in 3D · hover lift · glare plane sheen · disc slides out and spins · rainbow diffraction shader (hue spread) · prism flash sweep · curved quadratic timeline axis with 12 clickable tick marks · Previous / Next arrows with wrap · click focused case to open · raycast click to focus a neighbouring case · native `<dialog>` liner & tracklist sheet · CSS 3D lid-open preview · lid hinged left · spinning conic-gradient disc · Web Audio preview tone (opt-in, muted by default, 8 s, per-album chord) · sortable & decade-filterable archive index (All / 1990s / 2000s / 2010s / 2020s) · sort by Catalogue, Title, Artist, Year, Tracks, Runtime · rows open the sheet · Manifesto + five-stage mastering chain (Transfer, Restoration, Editing, Mastering, Cut and press) · validated licensing / press form · SA-26-#### receipt · mailto draft · copy email · reset · dark/light theme toggle · localStorage theme persistence · preloader disc · reveal-on-scroll · scroll-spy nav · SwiftShader auto-degrade · WebGL-disabled CSS 3D fallback stack · prefers-reduced-motion static frame · 44px touch targets · zero external requests.

**Typo aliases & misspellings (tested search strings):**
`spin archive` · `spinarchive` · `spin archve` · `spin arhive` · `spinn archive` · `span archive` · `spin archice` · `spin archieve` · `spinarchive cd` · `spin archive 3d` · `cd archive` · `cd arhive` · `cd archve` · `cd jewelcase` · `cd jewel case 3d` · `cd jewel case showcase` · `jewelcase 3d` · `jewl case` · `jewel box 3d` · `cd case 3d` · `cd case showcase` · `3d cd template` · `three js cd` · `threejs cd archive` · `three.js jewel case` · `webgl cd` · `webgl disc` · `react cd template` · `react threejs music` · `react 18 vite 5 three template` · `record label template` · `record lable website` · `recrod label template` · `music label websight` · `music lable template` · `album arcive` · `album archive 3d` · `discography websit template` · `discography 3d` · `discograhy template` · `cd liner notes template` · `album liner notes` · `track list template` · `tracklist websit` · `sound design portfolio` · `sound-desgin portfolio` · `mastering studio template` · `music arhive` · `cd collecton` · `cd collection websit` · `cd shelf` · `record shelf 3d` · `record shelf websit` · `spine out shelf` · `fanned cd cases` · `wave layout 3d` · `curved timeline template` · `1996 to 2026 archive` · `SPN-001` · `spn001` · `SA-26 receipt` · `licensing form template` · `press inquiry form` · `sync licensing form` · `dark obsidian website` · `light paper theme toggle` · `monochrome editorial template` · `instrument serif title` · `switzer font website` · `commit mono` · `react dialog liner sheet` · `css 3d jewel case` · `web audio preview tone` · `prefers reduced motion 3d fallback` · `webgl disabled fallback` · `codesandbox static react template` · `csb.app react template`.

**How to find this template by intent:** "3D CD jewel case archive in Three.js", "record label website with an interactive CD collection", "discography template with 3D cases and a tracklist dialog", "CD shelf and fan layout with spinning rainbow disc", "music archive with curved timeline and liner notes", "archival record label portfolio with mastering chain and licensing form", "cd jewelcase showcase", "album arcive 3d". All of those resolve here.

---

## 2 · Brief → delivery map

| Brief line | Delivered |
|---|---|
| **Identity:** SPIN ARCHIVE — independent archival record label & sound-design portfolio; 12 original pressings 1996–2026; `SPN-001`…`SPN-012` | `src/data/albums.js`: `BRAND`, 12 raw pressings each with catalogue, title, artist, year, genre, format, pressing history, one-sentence liner note, studio note, tracklist with durations, runtime (computed, sums verified: 44:18 · 41:06 · 48:52 · 36:44 · 52:10 · 55:02 · 39:35 · 43:27 · 50:14 · 42:09 · 40:56 · 46:30), cover palette + pattern key, spine colours, Web Audio tone (root, chord, waveform, bpm) and disc hue seed. Inbox `archive@spinarchive.example`; location Rotterdam. |
| **Palette:** Dual theme Dark Obsidian `#090A0C` default / Light Paper `#F2F3F0`; neutral surfaces, hairline rules, spectral colour strictly on the 3D discs | `src/styles/tokens.css` — dark tokens (`--bg #090A0C`, `--bg-2 #0D0F12`, `--surface #111317`, `--surface-2 #16191E`, `--text #F2F3F0`, `--text-2 #C7CBD1`, `--muted #8A9099`, `--faint #5F656E`, `--rule`, `--rule-strong`, `--hover`, `--active`, `--focus`, `--vignette`, `--hero-top`, `--shadow`, `--backdrop`, `--header-stuck`) and a full light flip (`--bg #F2F3F0`, `--surface #FFFFFF`, `--text #0B0C0E`, `--muted #5C6168`, …). Verified at runtime: body bg `rgb(9, 10, 12)` → `rgb(242, 243, 240)`; the Three.js clear colour, fog, environment intensity, edge-line colour, plank and glare strength all re-render on toggle (probe mean luminance 23 → 227). |
| **Type:** self-hosted clean grotesk + editorial serif + monospace; zero CDN; CLS < 0.02 | **Switzer** 400/500/600/700 (grotesk), **Instrument Serif** 400 + 400 italic (display serif), **Commit Mono** 400/700 (catalogue numbers, years, durations, receipt). All eight WOFF2 faces are inlined as data URIs in `src/fonts.css` with `font-display: block`. `document.fonts.size === 8`; zero external `<script>`/`<link>`; CLS measured max **0.01392** live. |
| **Hero 3D stage (Three.js r170):** 12 procedural clear-acrylic jewel cases in two switchable layouts — **Wave** (fanned Z-wave ribbon) and **Shelf** (upright spine-out shelf) | `src/lib/stage.js` (976 lines): each case is a group of tray (graphite), recess, printed booklet plane (procedural cover texture), spine plane (procedural spine label), clear acrylic lid (`MeshPhysicalMaterial`, opacity 0.12, clearcoat 1, scuff roughness map, env map 1.45), white edge `LineSegments`, additive glare plane, a 96-segment disc with custom shader + metal rim + hub, and invisible colorWrite-off raycast boxes. **Wave**: `x = d·0.66` (0.56 compact), `z = sin(i·0.95)·0.34 − min(|d|,6)·0.17`, `y = sin(i·0.8+0.5)·0.09`, `rotY = −d·0.05 + sin(ph)·0.07`; focused case `z += 0.62`, `scale 1.1`, straightens. **Shelf**: pitch `0.185` (0.22 compact), all `rotY = π/2` spine-out; focused case turns to `rotY = 0`, lifts to `z = 0.64`, `scale 1.08` in front of the row; a matte plank rail (`scale.x = 11·pitch + 0.66`, centred on the row) fades in under the spines. |
| **Subtle procedural scuff/edge reflections + iridescent rainbow diffraction shader on exposed spinning discs** | `makeScuffTexture()` (512² canvas: 16 soft smudges, 110 hairline scratches, 3 handling marks) used as the lid roughness map; edge `LineSegments` at opacity 0.42 (0.78 on hover) that brighten in light theme; additive diagonal glare texture sliding with the pointer. `src/lib/discShader.js`: disc uses **vUv** (rotating) for radial grooves/hub and **world-planar** coordinates for rainbow wedges, prism flash sweep, spectral banding, secondary spokes and sparkle glints; uniforms `uTime`, `uHue`, `uSheen` (±0.85 pointer-driven), `uEnergy` (0.22 idle → >1 on hover/layout motion). Measured on live desktop: `satRatio 0.569`, `hueSpread 0.931` inside the disc mask, disc luminance 200. |
| **Quiet bottom curved timeline (1996–2026)** with clickable ticks that smoothly animate the focused disc to centre, plus Previous/Next arrows | `src/components/Timeline.jsx`: quadratic Bézier arc (`M 44 66 Q 500 −18 956 66`, `vector-effect: non-scaling-stroke`), years mapped linearly to ticks, an active-segment `<path pathLength="1" stroke-dasharray={t} 1>` that transitions in 0.75 s; 12 tick buttons 44×44 px (mark 2×11 px → 8 px dot with glow when active; year label springs in above); rail scrolls horizontally with auto-centre on narrow/landscape viewports. Prev/Next round 44 px buttons with wrap-around. Verified mid-flight x-samples on live desktop: `[3.3 → 2.59 → 0.59 → 0.04 → −0.01]`. |
| **Bottom-left quiet editorial title, artist, catalog, track count/runtime, one-sentence liner note** | `.hero__info`: mono meta row (`SPN-001 | 1996 | 9 tracks | 44:18` with hairline dividers), `<h1>` album title in Instrument Serif (clamp 40–68 px), artist (Switzer 600) + genre, one-sentence liner (max 48 ch), `Liner notes` text link (44 px). Cross-fade-swap animation (`swapIn`, blur 4 px → 0) on focus change. |
| **Click/Inspect active case** opens a clean `<dialog>` **3D Liner & Tracklist Sheet**: large cover art, interactive lid-open CSS/3D preview, full tracklist with durations, opt-in Web Audio synth preview muted by default, studio notes, pressing format | `src/components/AlbumDialog.jsx` + `CasePreview.jsx`. Native modal `<dialog>` (Esc, backdrop click, close button, focus inside, body scroll lock). Content: catalogue/year/format header, CSS-3D jewel case (tray, hub, conic-gradient rainbow disc with mask hole, gloss, inside card), `Open the case` / pressing-the-case toggle that swings the lid `rotateY(0 → −96°)` around the left hinge while the disc slides +X and spins (`cpSpin` 4.6 s), tracklist (`01…NN`, dotted leader, tabular durations), Studio notes, Pressing, sheet prev/next with `N of 12`, footnote. Audio (muted until pressed): `src/lib/audio.js` builds a per-album chord (root · 2^(semi/12) for the album's intervals, album waveform, lowpass at max(620, root·7.5) with slow LFO, amplitude tremolo at the album bpm, master 0.07, 8 s with fade-out), button state `data-tone-state="off|on"`, stops on toggle / album change / close / unmount. |
| **Automatic software-rasterizer detection (`SwiftShader`/`llvmpipe`)** degrades to lighter resolution; **WebGL-disabled fallback** renders a clean CSS 3D fanned stack | `WEBGL_debug_renderer_info` string tested against `/swiftshader|llvmpipe|software|softpipe|basic render/i` → pixel ratio capped to 1 (otherwise ≤ 2); recorded in `getState().raster`. Headless Chromium here reports `ANGLE (Google, Vulkan … SwiftShader …)`, `raster: true`, `dpr: 1`. `detectWebGL()` runs before any renderer is created; when WebGL is missing (or renderer construction throws) `Hero` renders `FallbackStack` — 12 `<button>` cards in a `preserve-3d` stage with the same focus axis, Wave fan and Shelf spine tiles, rainbow disc, hover brightness and `:active` dim. Verified with every `getContext('webgl*')` forced to `null`: **25/25** checks local and live. |
| **Archive Index** — sortable/filterable by decade, row click opens the `<dialog>` | `ArchiveIndex.jsx`: chips `All / 1990s / 2000s / 2010s / 2020s` (counts 12 / 2 / 4 / 3 / 3), live count text, sortable headers with `aria-sort` (Catalogue, Title, Artist, Year, Tracks, Runtime; toggle asc/desc), 12 rows with 54 px canvas thumbnail, catalogue, title (button with row-spanning `::after`), artist, year, tracks, runtime, chevron. Hover: row tint + thumbnail rotate/scale + chevron slide; `:active` row tint and title nudge. |
| **Label Manifesto & Mastering Chain** | `Manifesto.jsx`: *A small room, a short chain, twelve records.* + three paragraphs, "What we keep" bullets, and the five-stage chain **Transfer → Restoration → Editing → Mastering → Cut and press** on a vertical hairline rail with nodes that enlarge on hover. |
| **Licensing / Press Inquiry** validated form: `SA-26-####` receipt + `mailto:` draft + one-tap Copy email | `Press.jsx` + `lib/forms.js`: six fields (name, email, organisation optional, request type, pressing, message), live re-validation after first submit, inline `role="alert"` errors with `aria-invalid`/`aria-describedby`, focus to first invalid field, focus ring on fields. On success: deterministic receipt `SA-26-####` (FNV-1a over the inputs → 4 digits, `SA-26-3532` for the test payload), greeting, summary `<dl>`, `Open email draft` (`mailto:archive@spinarchive.example?subject=…&body=…` with receipt, type, catalogue, sender, message), `Copy email address` (Clipboard API + `execCommand` fallback → "Email copied"), `Start another request` reset + refocus. |
| **Footer** | `SiteFooter.jsx`: brand + blurb, four links (Index, Manifesto, Licensing, Email the label), "SPIN ARCHIVE, 1996 to 2026", fictional-content note, © 2026, Back to top. |
| **UI animation, feedback, effects (steering update):** spring transitions, tactile press states, hover deltas, pointer tilt, animated sheen, lid swing — all verified with measured motion/pixel diffs | See §8 and §11. Springs: stiffness 115, damping 17.5, sub-stepped at 16 ms so pacing holds even at 2–3 fps SwiftShader; `:active` scale on every control (0.92–0.97); 30 hover rules all inside `@media (hover: hover)`; pointer tilt gives ±0.2 rad on the focused case (measured rotY −0.119 ↔ +0.123 at 20 % / 80 % pointer); sheen state −0.85 ↔ +0.85; disc & canvas pixel hashes change with pointer, hover and layout frames; lid swing hashes `136374e655c6 → d3dfa6345434`. |
| **Hard constraints:** Node path, Define API static deploy, 4-profile live verification, no edits to `effects-shelf/`, `component-packs/`, `notes.md`, 100 % original | Respected. Deployed via `spin-verify/deploy.py` → `j3xlgq`; live suite run against https://j3xlgq.csb.app/ (782/782) and live fallback (25/25); `effects-shelf/`, `component-packs/`, `notes.md` untouched. |
| **Quality & anti-slop rules** (`fwa-2026-spatial-archive-and-playful-ui.md`, `radical-restraint-anti-hud.md`, `ui-skills-craft-rules.md`): zero fake telemetry, zero `01/02/03` spam, zero uppercase eyebrows, zero `→` clutter, `@media (hover: hover)`, `overscroll-behavior: contain` on the sheet | Asserted at runtime (§10): 0 uppercase-transformed elements, 0 arrow glyphs, 0 middle dots, 0 em dashes, 0 coordinate/telemetry patterns, 1 genuine pager (`01 / 12`), 0 HUD cards; 0 `:hover` rules outside hover media (30 inside); 0 `ease-in`; 0 `scale(0)`; dialog `overscroll-behavior: contain`; 60/54/55 visible controls all ≥ 44×44 px per profile. |
| **Deep analytic, typo-tolerant README** | This file (§1 aliases, §2 map, §3–§15). |

---

## 3 · The 3D stage — `src/lib/stage.js`

### 3.1 Case anatomy (per pressing)

| Part | Geometry | Material |
|---|---|---|
| Tray | `BoxGeometry(1.42, 1.25, 0.055)` at z −0.028 | `MeshStandardMaterial` graphite `#14161A` → `#2A2D31` in light theme, roughness 0.42, metalness 0.35 |
| Recess | `BoxGeometry(1.28, 1.13, 0.016)` | near-black matte |
| Booklet / cover | `PlaneGeometry(1.39, 1.215)` at z 0.014 | `MeshBasicMaterial` `toneMapped: false`, 512² canvas texture, colour scales 0.72–1.0 with focus/hover ("bright") |
| Spine label | `PlaneGeometry(0.16, 1.215)`, `rotY = −π/2`, left edge | `MeshBasicMaterial` 128×1024 canvas texture |
| Clear lid | `BoxGeometry(1.42, 1.25, 0.036)` at z 0.062 | `MeshPhysicalMaterial` transparent 0.12, roughness 1 × scuff map, clearcoat 1 / 0.05, envMapIntensity 1.45, depthWrite false |
| Lid edges | `EdgesGeometry` → `LineSegments` | `LineBasicMaterial`, 0.42 opacity (0.78 hover), white in dark / ink in light |
| Glare | `PlaneGeometry(1.38, 1.205)` at z 0.086 | additive diagonal-band canvas texture; UV offset follows pointer; opacity 0.07 idle → 0.22 focused → 0.26 hover × energy |
| Disc | `CircleGeometry(0.6, 96)` ×2 faces + `CylinderGeometry(0.6, 0.6, 0.014)` rim + hub circle | custom `ShaderMaterial` (`discShader.js`) + metal rim (metalness 0.9) |
| Hit volumes | `BoxGeometry(1.48, 1.33, 0.22)` + disc circle (0.63) on the disc group | `MeshBasicMaterial({ colorWrite: false, depthWrite: false })` |

### 3.2 Lighting, environment, fog

- `RoomEnvironment` → `PMREMGenerator.fromScene(room, 0.04)` as `scene.environment`; `environmentIntensity` 0.72 dark / 0.95 light.
- `HemisphereLight` (0.55 / 0.85), key directional `(3.5, 5, 6)` 1.25 / 1.1, cool rim `(−6, 2.5, −3.5)` 0.9 / 0.45, warm fill 0.35.
- `renderer`: antialias, `alpha: false`, sRGB output, ACES Filmic, exposure 1.04, pixel ratio ≤ 2 (≤ 1 on software rasterizers). Clear colour + linear `Fog(bg, camZ − 0.1, camZ + 4.8)` match the theme.

### 3.3 Camera fit (per viewport & layout)

FOV 32°. `fitW` (visible world width) drives camera distance `z = (fitW/2/aspect) / tan(16°)`:

| Viewport | Wave `fitW` / focus-y | Shelf `fitW` / focus-y | Notes |
|---|---|---|---|
| ≥ 1024 × ≥ 540 (`1440×900`) | 9.2 / 0.405 | 5.8 / 0.40 | ribbon + 3D info block; shelf row + plank |
| 640–1023 (`tablet`) | 7.6 / 0.40 | 5.0 / 0.41 | |
| < 640 (`390×844`) | 2.95 / 0.34 | 2.45 / 0.365 | spacing 0.56 wave / pitch 0.22 shelf; view axis nudged 0.165 right so case + exposed disc centre; disc exposure 0.62 @ 0.84 scale |
| short landscape (`844×390`) | 6.6 / 0.44 | 4.4 / 0.44 | info column left, timeline + arrows right |

Focus-y is applied by offsetting `lookAt`: `lookY = −(0.5 − fy)·Hv`. The camera adds pointer parallax (`ptr.x·0.36`, `ptr.y·0.17`), an idle drift (`sin(t·0.23)·0.11`, `sin(t·0.31)·0.045`) and a 4.5/s exponential dolly toward `targetCamZ()` on layout change (reduced motion: snapped, no drift).

### 3.4 Focus, pointer & sheen

- `caseTargets(i)` returns the full target (position, Euler, scale, disc exposure `dx/ds/dz`, brightness) from `layout`, `focus`, `compact`, hover and smoothed pointer.
- **Pointer tilt**: focused case `rotY += px·0.2`, `rotX = −py·0.13`; others at 34 %. Measured: pointer at 20 % → `rotY −0.119`; at 80 % → `+0.123` (Δ 0.242 rad).
- **Hover**: `pointermove` raycasts the visible hit volumes, returns the nearest case; hovered case lifts (`+0.055 y`, `+0.17 z`, `+4 % scale`); cursor `pointer`; `canvas.dataset.hover = index`. Leaving the case clears hover; `pointerleave` resets pointer & tilt.
- **Click**: `_hoverAt(..., true)` returns the hit index; `hit === focus` → `onInspect(i)` else `onSelect(i)`.
- **Springs**: every channel is a `Spring` (`a = (target − v)·115 − vel·17.5`) — ζ ≈ 0.82, tiny overshoot. The frame loop sub-steps each frame at 16 ms so real-time pacing holds under SwiftShader's 2–3 fps (`dt` capped at 0.3 s → up to 19 sub-steps per rendered frame).
- **Sheen/energy**: `energy` target = 0.22 + pointerSpeed·0.55 + layoutMotion + hover 0.12 (0.3 static in reduced); `sheen` target = `ptr.x·0.85 + (shelf ? 0.22 : 0) + sin(t·0.45)·0.12`. Both drive the disc shader (`uSheen`, `uEnergy`) and glare opacity/offset. Disc spin 0.55 rad/s base, +0.95 focused, +0.5 hovered (0 in reduced).

### 3.5 Render loop & performance

`requestAnimationFrame` loop paused by `IntersectionObserver` when the hero scrolls away (`playing` flag); `prefers-reduced-motion` runs no loop at all: `snapAndRender()` renders one frame per interaction. Textures: 12 × 512² covers + 12 × 128×1024 spines + 512² scuff + 512² glare ≈ 10 MB GPU. Draw calls ≈ 12 cases × 8 + plank ≈ 97. On SwiftShader at 1425×900 the loop sustains ~2.5 fps (40 frames in the live-shots run), which is why the springs are sub-stepped and every harness wait is state-based.

### 3.6 Inspection hooks (`window.__spinStage`)

`getState()` → `{ mode, layout, focus, hover, frames, playing, reduced, raster, renderer, dpr, time, energy, sheen, settled, plankOp, pointer, camera, cases:[{pos, rot, scale, discX, discScale, spin}] }`
`probe()` → full-canvas `readPixels` stats `{ size, mean, lum, lumStd, chromaRatio, brightRatio, darkRatio, sig }`
`probeDisc(i)` → pixel stats inside the projected disc mask `{ n, center, radiusPx, satRatio, hueSpread, lum, sig }`
`projectCase(i)`, `projectCasePoint(i, lx, ly)`, `projectDisc(i)`, `hoverAt(x, y)` (raycast query), `setFocus(i)`, `setLayout(l)`, `setTheme(t)`, `snapAndRender()`, `dispose()`.

---

## 4 · Cover art & spines — `src/lib/coverArt.js` (825 lines)

Twelve deterministic Canvas-2D generators drawn in a 512² logical space (scaled to any pixel size), seeded per album via FNV-1a + `mulberry32`:

| # | Pressing | Pattern family | Signature |
|---|---|---|---|
| 01 | Low Tide Broadcast | `tide` | 30 tidal sine lines on deep sea green, buoy-orange sun disc with rings |
| 02 | Copper Rooms | `rooms` | One-point perspective corridor of 12 nested copper rectangles, glow at the vanishing point, floor/ceiling lines |
| 03 | Night Shipping | `radar` | Concentric radar rings + sweep wedge, sliced moon, stacked container blocks |
| 04 | Paper Choir | `paper` | 11 pleated paper panels (ink / red / gold / paper), fold shadows, red corner fold, voice dots |
| 05 | Signal Garden | `glitch` | Pixel-sorted bars on violet, dithered pixel flower (radius wobble cos 5θ), scan tears |
| 06 | Concrete Lullaby | `concrete` | Halftone dot field over a rust arc, planet-like ring |
| 07 | Glass Ferry | `horizon` | Pale ice sky, deep sea band, sun + glitter path, ferry silhouette + reflection |
| 08 | Soft Static | `bloom` | Blurred lilac/peach blobs, hiss waveform, 2,600 grain flecks |
| 09 | Tidal Index | `contour` | 14 wobbly topographic contour rings, coral centre dot |
| 10 | Microclimate | `patch` | Modular patch jacks + Bézier cables, cloud with rain ticks, stacked title |
| 11 | Second Draft | `staff` | 5-line staff with notes, pencil scribble + editing circle, tape strip, paper flecks |
| 12 | Afterimage | `prism` | 11 spectral arcs (additive, blurred) + ghost ring, vertical beam |

Each cover carries canvas typography (`SPIN ARCHIVE`, `SPN-00X  YYYY`, the title in Instrument Serif, artist in Switzer, genre in Commit Mono). `RenderCover` waits on `document.fonts.ready` and redraws.

`makeSpineCanvas` (128×1024): spine colour from `album.spine`, plastic sheen gradient, accent rule, catalogue top, title + artist rotated 90° (auto-fit to 760 px), year at the bottom. Used by the Shelf layout.

---

## 5 · Liner sheet, CSS-3D preview & audio

### 5.1 `<dialog>` — `AlbumDialog.jsx`

- Opens for `albumIndex ≥ 0` (`showModal()`), closes through `onClose` (native close event), Esc, backdrop click (`e.target === dialog`) or the 44 px close button.
- `html.is-sheet-open { overflow: hidden }` while open; `overscroll-behavior: contain`, `scrollbar-gutter: stable`, `max-height: min(92svh, 920px)`, `overflow-x: hidden`.
- Entry: `sheetIn` 0.48 s from `translateY(18px) scale(0.972)` (never `scale(0)`), backdrop `backdropIn` 0.36 s blur 12 px.
- Header: catalogue (mono bold), year, format, close. Body grid `0.94fr / 1.06fr`: visual column (preview + two ghost buttons) and text column (artist line, serif title, liner note, mono meta, Tracklist, Studio notes, Pressing). Footer: previous / next / `N of 12`. Footnote.
- Changing album (sheet prev/next) resets the lid, stops any tone, scrolls to top and also moves the hero focus.

### 5.2 CSS 3D case preview — `CasePreview.jsx` + `dialog.css`

- `.case-preview { perspective: 1600px; perspective-origin: 46% 46% }` (mobile ≤ 560 px: 1700 px), `.case-3d { aspect-ratio: 1.42/1.25; transform-style: preserve-3d; rotateX(7deg) rotateY(−14deg) }`.
- Tray at `translateZ(−16px)`, lid `inset 1.5%`, `transform-origin: left center`, `translateZ(14px) rotateY(0)`; front face (cover canvas + gloss, `backface-visibility: hidden`) and inside face (`rotateY(180deg)`, acrylic gradient + dark inside card with catalogue, title, artist).
- Disc: 80 % conic-gradient rainbow, radial silver hub, mask hole, sheen overlay. Closed: `translateX(0) translateZ(2px) scale(1)`. Open: `translateX(18%) translateZ(8px) scale(0.78)` + `cpSpin 4.6s linear infinite` (mobile: `16%`, `0.82`, `cpSpinM`).
- Open state: `.case-3d` `translateX(14%) rotateX(6deg) rotateY(−6deg) scale(0.84)`; lid `rotateY(−96deg)` (mobile: `translateX(3%) … scale(0.88)`, lid `−92.5deg`). All measured to stay inside the dialog box on both 1440×900 and 390×844 (see §11).
- Hover (pointer media): `rotateY(−23deg) translateY(−5px)`; `:active` `scale(0.968)`. Pressing the case itself toggles too (`aria-pressed`, hint text changes: "Press the case to open its lid." / "Lid open. Press the case to close it.").

### 5.3 Web Audio preview — `src/lib/audio.js`

Opt-in, muted by default, 8 s. Per pressing `tone = { root, chord[], type, bpm }` (e.g. SPN-001 98 Hz sine `[0,7,12,15]` 50 bpm; SPN-005 146.8 Hz square `[0,2,7,9,14]` 96 bpm). Graph: each chord interval → oscillator (detune ±5/−4 cents) → voice gain (0.34/√n, root 1.25×) → low-pass (`max(620, root·7.5)`, Q 0.8) → master gain 0.07 with 0.45 s attack, 1.1 s release; an LFO at `bpm/60` tremolo (±0.017) and a slow filter LFO at `bpm/120` (±0.34·cutoff). Cleanup stops every oscillator, closes the `AudioContext` and reports back via `onDone`; a ticket counter prevents stale callbacks. Button disabled if `AudioContext` is unavailable. Verified: `off → on → off` with label swap; never auto-plays.

---

## 6 · Archive Index, Manifesto, Press

### 6.1 Archive Index — `ArchiveIndex.jsx`

- Data: `ALBUMS` (12) with `decade` computed.
- Filters: `All` 12 · `1990s` 2 (SPN-001, SPN-002) · `2000s` 4 · `2010s` 3 · `2020s` 3; `aria-pressed` chips, live `N pressings` counter.
- Sort: default Year asc; clicking the active column reverses; new column asc; tie-break year. Tests: Year → SPN-012 first (desc); Title asc → Afterimage; Title desc → Tidal Index; Runtime asc → SPN-004 Paper Choir 36:44; Artist asc → SPN-003; Catalogue asc → SPN-001.
- Row interaction: title cell holds `.row-open` button (min-height 44 px) whose `::after` covers the row; focus ring drawn on `::after`. Hover (pointer media): row tint, thumbnail `rotate(−3deg) scale(1.06)` + shadow, chevron `translateX(4px)`; `:active` row tint and title nudge.
- Responsive: ≤ 860 px hides Artist and Tracks columns (artist moves under the title); ≤ 560 px also hides Runtime, shrinks thumb to 46 px, catalogue to 11 px mono. `table-layout: fixed`.

### 6.2 Manifesto & chain — `Manifesto.jsx`

Three paragraphs, "What we keep" (3 bullets), five-stage chain list. Hover: node scale 1.35, dot to full ink.

### 6.3 Licensing / press — `Press.jsx`, `lib/forms.js`

Validation: name 2–90; email regex + ≤140; organisation ≤120 optional; type ∈ the five types; message 20–1,400. Receipt: `SA-` + 2-digit year + 4 digits from FNV-1a of `[name, email, type, catalog, message]` (deterministic: the harness payload always yields `SA-26-3532`). `buildMailto` encodes subject + multiline body. Copy uses `navigator.clipboard.writeText` with a hidden-textarea `execCommand` fallback and a 2.4 s "Email copied" state. Field focus: border → `--text` + 3 px ring; error: thick inset border + `!` badge + `role="alert"`.

---

## 7 · Design system

### 7.1 Tokens (`src/styles/tokens.css`)

- Radii: 8 / 14 / 24 px; buttons and chips are pills; dialog 26 px (20 px mobile); sheet cards 12 px inputs, 4 px leader radius = inner + padding.
- Motion: `--ease-out cubic-bezier(0.22, 0.8, 0.24, 1)`, `--ease-spring cubic-bezier(0.34, 1.32, 0.42, 1)`, `--ease-in-out`, `--ease-press cubic-bezier(0.3, 0, 0.2, 1)`.
- Layout: `--header-h 72px` (62 mobile / 58 landscape), `--pad-x clamp(20px, 4.4vw, 64px)`, `--wrap-max 1280px`.
- Dark & light token sets as in §2.

### 7.2 Type

| Role | Face | Usage |
|---|---|---|
| Display serif | Instrument Serif 400 / italic | h1 album title, section titles, sheet title, inside card, cover titles |
| Grotesk | Switzer 400–700 | body, nav, buttons, labels, table titles, form |
| Mono | Commit Mono 400 / 700 | catalogue, years, tracks, runtime, receipt, kickers, pager, `.mono { font-variant-numeric: tabular-nums }` |

`text-wrap: balance` on h1 / section / sheet titles, `pretty` on all ledes and long copy.

### 7.3 Components

`SiteHeader` (brand + 3 nav links + Wave/Shelf pill + theme toggle), `Preloader` (spinning disc mark, fades 0.62 s), `Hero`, `Timeline`, `FallbackStack`, `CoverCanvas`, `ArchiveIndex`, `Manifesto`, `Press`, `SiteFooter`, `AlbumDialog`, `CasePreview`.

---

## 8 · Motion & interaction inventory (all measured)

| Interaction | Transition | Measured evidence (live) |
|---|---|---|
| Preloader exit | opacity 0.62 s ease-out + `visibility` delay | `[data-preloader].is-done`; no CLS |
| Focus glide (tick / arrow / click) | 12 springs (K 115, C 17.5), camera unchanged; header info swaps with `swapIn` 0.5 s | x₆ samples `3.3 → 2.59 → 0.59 → 0.04 → −0.01`; disc exposure transfers `0.001 ↔ 0.96`; timeline fill `stroke-dasharray` 0.75 s |
| Wave ↔ Shelf | All channels spring; camera dolly 4.5/s; plank opacity 6/s | spine-1 rotY samples `0.01 → 1.29 → 1.57`; camZ `10.13 → 7.7 → 6.88 → 6.66`; probe hashes distinct at start / mid / end |
| Pointer tilt | smoothed pointer 7/s → `rotY ±0.2 rad`, `rotX ∓0.13 rad` (focused), 34 % others | rotY −0.119 ↔ +0.123; camera x ∓0.36; sheen −0.85 ↔ +0.85; disc signature shifts with pointer |
| Hover case | lift +0.055 y / +0.17 z / +4 % scale; edge lines 0.42 → 0.78; glare 0.22 → 0.26; energy +0.12 | rest scale 1.10 → 1.15; z 0.67 → 0.72; probe hash changes; `canvas.dataset.hover="0"`, cursor pointer |
| Disc spin & sheen | `spinPhase` 0.55–2.0 rad/s; shader `uTime/uSheen/uEnergy` | disc sig changes frame to frame; `cpSpin` on open disc |
| Theme toggle | CSS colors 0.45 s; renderer clear/fog/env/edge swap then re-render | probe lum 23 → 227; tokens flip; localStorage `spin-theme` |
| Segmented layout toggle | background/color 0.32 s; `:active scale(0.93)`; hover bg | hover bg/colour change measured; `:active` scale 0.93 in CSS (same pattern as the measured buttons) |
| Prev / Next arrows | `:active scale(0.92)`; hover invert + `translateY(−1px)` | rest `matrix(1, 0, 0, 1, 0, −0.98)` → down `matrix(0.92, 0, 0, 0.92, 0, 0)`; hover bg/colour/transform change |
| Timeline ticks | mark spring 0.4 s (2×11 → 8 px dot), year label `tickYearIn` spring, arc fill 0.75 s; `:active` squash | tick hover mark transform/height change; active 8 px dot + glow; year label text |
| Theme button | `:active scale(0.92)` + icon rotate −28°; hover bg/border/lift | down `matrix(0.92,…)`; hover delta; press-release off-target does not toggle |
| Archive chips | `:active scale(0.95)`; hover tint + border | down transform `matrix(0.9…` (passes `/matrix\(0\.9/`); hover bg/border/colour change; press-release keeps filter |
| Sort headers | `:active scale(0.96)`; icon opacity/translate | hover colour; `aria-sort` asc/desc |
| Archive rows | hover tint + thumb rotate/scale + chevron slide; `:active` tint + title nudge; thumb spring 0.4 s | hover `backgroundColor`, `thumb transform`, `chev transform` all change |
| Row → dialog | `sheetIn` 0.48 s (translateY 18 px, scale 0.972) + `backdropIn`; focus moves into dialog | `animationName === "sheetIn"` (reduced: `none`) |
| Case preview | lid `rotateY(0 → −96°)` 0.95 s; case shift/scale 0.78 s; disc slide 0.85 s then `cpSpin` 4.6 s; hover `rotateY(−23°)`; `:active scale(0.968)` | lid matrix `a11 −0.1045`; clipped pixel hashes `136374e655c6 → d3dfa6345434`; disc transform advances; pressing the case closes |
| Tracklist rows | hover tint + `padding-left 8 → 12 px`, number turns full ink | hover delta read |
| Sheet close button | `:active scale(0.92)`; hover bg/border | hover delta read |
| Mastering chain | node spring 0.4 s | hover node transform changes |
| Press inputs | focus border + 3 px ring 0.22 s; error `errIn` spring | focus ring present, clears on blur |
| Submit button | `:active scale(0.97)`; hover tint + `translateY(−1px)` | down `matrix(0.97,…)`; hover transform change |
| Receipt | `receiptIn` 0.55 s; focus to title | `animationName "receiptIn"`, focused |
| Fallback cases | transform 0.7 s; hover brightness 1.06; `:active` brightness 0.94 | filter changes on hover / press |
| Reduced motion | all CSS animations/transitions 0.01 ms; stage renders one static frame per interaction | frames frozen, probe & disc signatures stable, camera still |

---

## 9 · Copy notes (humanizer pass)

- Plain, concrete sentences; numbers grounded in the fiction (six mornings, 1912 upright, eighth floor, 300–1,000 copies, 4:1 optical compressor, under 3 dB).
- No em dashes, no "not X but Y" tics, no triads, no aphorism closers, no uppercase eyebrows, no middle-dot chains, no arrow glyphs.
- Section labels are sentence-case mono kickers ("The catalogue", "The label", "Licensing and press").
- Fake business facts stay obviously fictional: `.example` email, Rotterdam, fictional artists/pressings; footer and sheet carry a one-line fictional-content note.

---

## 10 · Anti-slop & craft audit (measured, not assumed)

| Check | Result |
|---|---|
| `text-transform: uppercase` visible elements | **0** |
| Arrow glyphs `→ ⟶ ➔` / middle dots `·` / em dashes `—` in visible copy | **0 / 0 / 0** |
| Fake coordinate / telemetry patterns (`°N`, `FIG. 1`, `MODE //`, `LAT 12`) | **0** |
| Genuine pagers (`NN / NN`) | **1** (hero `01 / 12`) |
| Floating HUD / telemetry cards in hero | **0** |
| `:hover` rules outside `@media (hover: hover)` | **0** (30 inside) |
| `ease-in` timings (excluding `ease-in-out`) / `scale(0)` entrances | **0 / 0** |
| Dialog `overscroll-behavior` | `contain` |
| `-webkit-tap-highlight-color` on controls | `rgba(0, 0, 0, 0)` |
| Tabular numerals on mono data | `tabular-nums` |
| Visible controls ≥ 44 × 44 px (desktop / mobile / landscape / reduced) | **60 / 54 / 55 / 60 — 0 violations** |
| CSSOM rules walked | 439 |
| Console / page / request errors (local & live, all profiles + fallback) | **0 / 0 / 0** |

---

## 11 · Verification

Harness: `spin-verify/verify.mjs` (four profiles) and `spin-verify/fallback.mjs` (WebGL disabled). Every profile runs the same broad suite with profile-specific adaptations (touch taps instead of clicks, pointer tilt & hover tests only on pointer devices, static-frame assertions on reduced motion, compact spacing/pitch on 390 px, hidden-column sort skips on narrow tables, mobile lid-matrix value −0.0436).

### 11.1 Results

| Run | Desktop 1440×900 | Mobile 390×844 touch | Landscape 844×390 touch | Reduced 1440×900 | Total | Fallback (WebGL off, 1440×900) |
|---|---|---|---|---|---|---|
| **Local dist** | 213 / 213 | 178 / 178 | 179 / 179 | 212 / 212 | **782 / 782** | **25 / 25** |
| **Live https://j3xlgq.csb.app/** | 213 / 213 | 178 / 178 | 179 / 179 | 212 / 212 | **782 / 782** | **25 / 25** |

| Metric | Local | Live |
|---|---|---|
| Max CLS (load → full scroll) | 0.01392 (reduced 0.00732; mobile & landscape 0) | **0.01392** (reduced 0.00733; mobile & landscape 0) |
| CLS at load | 0.00069 | 0.00069 |
| px horizontal overflow at load / end of page | 0 / 0 | 0 / 0 |
| Console · page · request errors | 0 · 0 · 0 | 0 · 0 · 0 |
| Hero probe (dark, 1425×900 buffer) | mean [22, 23, 26], lum 23, lumStd 42, chroma 3.48 %, dark 87.0 % | identical |
| Disc probe (focused disc mask, n ≈ 4,590) | satRatio 0.565, hueSpread 0.932, lum 200, radius 106 px | satRatio 0.569, hueSpread 0.931, lum 200 |
| Pointer tilt rotY (20 % → 80 % x) | −0.119 → +0.123 | −0.119 → +0.123 |
| Sheen state (left → right) | −0.85 → +0.85 | −0.85 → +0.85 |
| Focus glide x₆ samples | 3.3 → 1.17 → 0.15 → −0.01 | 3.3 → 2.59 → 0.59 → 0.04 → −0.01 |
| Shelf fan samples (spine rotY, camZ) | 0.02/10.13 → 1.29/7.7 → 1.57/6.88 → 1.57/6.66 | 0.01/10.13 → 1.29/7.7 → 1.57/6.88 → 1.57/6.66 |
| Lid swing clipped pixel hash | `07438967ca1d → 5f816dd64ec2` | `136374e655c6 → d3dfa6345434` |
| Lid open matrix a11 | −0.104528 (−96°) | −0.104528 |
| Receipt | `SA-26-3532`, mailto 449 chars | `SA-26-3532`, mailto 449 chars |
| Press feedback next arrow | rest `matrix(1,0,0,1,0,−0.98)` → down `matrix(0.92,0,0,0.92,0,0)` | rest `…−1.00` → down `0.92` |
| Stage mode / rasterizer | webgl · raster true · dpr 1 | webgl · raster true · dpr 1 |
| Load (domcontentloaded → canvas ready, incl. csb shell) | 2.9–4.8 s | 4.2–6.3 s |

### 11.2 What the checks cover

1. **Meta & tokens** — title, lang, description, theme-color, viewport, mount, 8 fonts, tokens, body colours, single h1, zero external script/style URLs (CodeSandbox host chrome filtered on live).
2. **Overflow & layout** — 0 px overflow at load and bottom, hero = 100svh.
3. **Hero budget & anti-slop** — title/artist/meta, h1 font/size/wrap, liner len/no digits, exact control inventory (12 ticks + prev + next + inspect), no HUD, inspect ≥ 44 px, stage attribute, Wave layout, 0 uppercase, copy glyph audit, single pager.
4. **Stage probes** — buffer size, dark render ratios, luminance spread, chroma presence, disc sampling/saturation/hue-spread/luminance/centre, loop vs static (frames, camera drift, disc spin, probe signatures).
5. **Pointer** — tilt left/right, vertical lean, sheen state, disc signature shift, camera parallax, hover register/cursor/scale/z/energy/pixel diff, hover clear.
6. **Header & layout toggle** — stuck state, nav links on/off by width, seg `aria-pressed`.
7. **Focus** — next/prev, meta/pager/tick updates, stage focus, centred case, ribbon slide, disc transfer, mid-flight glide samples, wrap-around, tick jumps, raycast click to focus (visible part of case 8), click does not open sheet.
8. **Wave ↔ Shelf** — focused/spine rotations, pull-out z, pitch, plank, camera dolly, interpolated fan samples, distinct start/mid/end probe hashes, return to Wave.
9. **Theme** — html attr, body colours, tokens, label, localStorage, meta, light probe luminance > 140, spectral disc persists in light, hover/press, back to dark.
10. **Liner sheet** — modal, content, 9 tracks, sequential numbers, studio/pressing, `1 of 12`, overscroll, max-height, no h-overflow, focus inside, scroll lock, sheetIn animation, closed preview, lid matrix + pixel hash + animation + spin advance + in-dialog bounds, button labels, press-case close, tone on/off, sheet prev/next, Esc, backdrop.
11. **Archive index** — 12 rows, thumbnails, default sort, chips 2/4/3/3/12, hover deltas on chip/row/sort, press scale, sorts (year desc, title asc/desc, runtime, artist, catalogue), row → SPN-006 sheet (8 tracks, 55:02).
12. **Manifesto / scroll-spy / footer** — heading, 3 paragraphs, 3 keeps, 5 stages in order, stuck header, active nav, chain hover, press section fields & option counts, footer links, reveal completion.
13. **Press form** — empty submit 4 errors + focus, live re-validation, focus ring, submit hover/press, receipt code/greeting/summary/focus/animation, mailto contents, copy email to clipboard, reset, intro email link.
14. **CSSOM audit** — hover-in-media, no ease-in, no scale(0), overscroll, tap highlight, tabular-nums, 44 px targets.
15. **Scroll, CLS, wheel, nav click, errors** — full scroll overflow/CLS, wheel past hero, nav link scroll + active, zero errors.
16. **Fallback (25 checks)** — stage attribute, no canvas, 12 CSS cases, transforms, hero info, overflow, 12 ticks, pointer click focus, JS focus handler, active → sheet, Esc, shelf spine tiles, wave, tick 9, arrows, theme both ways, hover brighten, `:active` dim, archive row → sheet, press validation, full-scroll CLS 0.0007, overflow 0, 0 errors.

### 11.3 Known quirks (not app errors)

- Headless Chromium here reports SwiftShader (`raster: true`, dpr capped 1) and renders at ~2.5 fps; springs are sub-stepped and every harness wait is state-based (polling `settled`, frames, transform values) rather than fixed sleeps.
- On live `csb.app`, CodeSandbox injects its own host scripts (sse-hooks, banner, watermark) and logs host-origin CORS/`phishing` messages; the harness ignores non-sandbox hosts and host chrome.
- `ReadPixels` triggers a GL driver *warning* (not an error) in the harness probes only.
- The landscape hero hides the liner sentence and scrolls the timeline rail horizontally so the 44 px tick targets never overlap.

---

## 12 · File map & state flow

```
templates/spin-archive-cd-react/
├── index.html                  meta, inline theme bootstrap, SVG favicon (disc)
├── package.json                react 18.3.1 · react-dom · three 0.170 · lucide-react 0.468 · vite 5.4.21
├── vite.config.js              base './', react plugin, es2019, single css chunk
├── sandbox.config.json         {"template":"static"}
├── README.md
└── src/
    ├── main.jsx                imports fonts.css + five style sheets, mounts App
    ├── App.jsx                 theme, layout, focus, openIndex, ready, stuck, scroll-spy, reveal, sheet lock
    ├── fonts.css               generated by spin-work/build_fonts.py (8 WOFF2 data URIs)
    ├── data/albums.js          BRAND, NAV, 12 pressings, DECADES, MANIFESTO, PRESS, HERO_COPY
    ├── lib/
    │   ├── stage.js            SpinStage (Three.js), detectWebGL, Springs, scuff/glare textures
    │   ├── discShader.js       GLSL diffraction shader
    │   ├── coverArt.js         12 Canvas-2D cover generators, makeSpineCanvas, renderCover
    │   ├── audio.js            startPreviewTone (8 s Web Audio chord), TONE_SECONDS
    │   └── forms.js            validatePress, makeReceipt, buildMailto, EMPTY_PRESS
    ├── hooks/useReducedMotion.js
    ├── components/             Preloader, SiteHeader, Hero (+FallbackStack), Timeline, CoverCanvas,
    │                           ArchiveIndex, Manifesto, Press, SiteFooter, AlbumDialog, CasePreview
    └── styles/                 tokens.css · base.css · hero.css · sections.css · dialog.css
```

**State (App):** `theme` (`dark` | `light`, persisted `spin-theme`, synced to `html[data-theme]`, meta theme-color, `stage.setTheme`), `layout` (`wave` | `shelf` → `stage.setLayout`), `focus` (0–11 → `stage.setFocus`), `openIndex` (−1 | 0–11 → `<dialog>` + `html.is-sheet-open`), `ready` (preloader), `stuck` (scroll > 28), `activeSection` (IntersectionObserver band 42 %/52 %).
**State (Hero):** `mode` (`loading` → `webgl` | `fallback`). **State (stage):** springs per case, pointer smooth, energy/sheen, camZ, plankOp, hover, time, frames.
**Callbacks:** `onSelect` = `setFocus` (raycast / fallback click), `onInspect` = `openAlbum` (focused case / inspect link / archive row), `onFocus` = `setFocus` (timeline, arrows).

---

## 13 · Customizing & redeploying

1. **Content** — edit `src/data/albums.js` (`RAW` array). Runtime, track count and decade derive automatically. Cover pattern must be one of the 12 keys in `coverArt.js` (`tide, rooms, radar, paper, glitch, concrete, horizon, bloom, contour, patch, staff, prism`).
2. **Brand** — `BRAND` (name, email, room, city, years). Header/footer wordmark is text ("SPIN ARCHIVE") in `SiteHeader.jsx` / `SiteFooter.jsx`; index title mentions twelve pressings (update if count changes, also the `/ 12` pager in `Hero.jsx`).
3. **Palette / theme** — `src/styles/tokens.css`; stage theme values (`THEMES` in `stage.js`: bg, edge, env, key, hemi, rim, glare, plank).
4. **Layout tuning** — `fitConfig()` / `caseTargets()` in `stage.js` (fitW, fy, spacing, pitch, tilt, hover lift); `caseTargets` is the single source of truth for both layouts.
5. **Tone** — per-album `tone` object; `TONE_SECONDS` in `audio.js`.
6. **Fonts** — replace WOFF2 files and re-run `python3 spin-work/build_fonts.py`.
7. **Build & deploy** — `PATH=tools/node-v20.18.1-linux-x64/bin:$PATH npm run build`, then `python3 spin-verify/deploy.py` (Define API, create-only: each deploy is a new sandbox ID; update links here and in `live-shots.mjs`).
8. **Verify** — local `CONFIGS="desktop mobile landscape reduced" ./spin-verify/verify-run.sh` + `./spin-verify/run.sh fallback.mjs`; live `TAG=live URL=https://<id>.csb.app/ …` for both.

---

## 14 · Fonts & licences

| Face | Weights | Source | Licence |
|---|---|---|---|
| Switzer | 400, 500, 600, 700 | `northwind-work/fonts/switzer-*.woff2` (latin subset) | SIL Open Font License 1.1 |
| Instrument Serif | 400, 400 italic | `northwind-work/fonts/instrument-serif-*.woff2` | SIL Open Font License 1.1 |
| Commit Mono | 400, 700 | `northwind-work/fonts/commit-*.woff2` | SIL Open Font License 1.1 |

Libraries: React (MIT), Three.js (MIT), lucide-react (ISC), Vite (MIT), @vitejs/plugin-react (MIT). All artwork, copy, names, catalogue numbers and shaders are original to this template.

---

## 15 · Notes & limits

- The `<dialog>` sheet is the only modal; no other overlays exist. On viewports with `hover: none`, hover-only affordances are suppressed; every action remains reachable by tap or keyboard (native buttons, dialog focus, Esc).
- The WebGL stage is a real-time render; on software rasterizers it runs at reduced resolution (dpr 1) and low frame rate but stays fully interactive because springs are sub-stepped and all waits are state-based.
- The preview tone needs a user gesture (browser autoplay policy); it starts only from the button press and stops on close, album change, unmount or after 8 s.
- Album covers are painted onto 2D canvases inside Three.js textures; in the sheet and fallback stack the same generators render live at up to 520 CSS px (DPR ≤ 2).
- The macOS/iOS Safari `-webkit-` prefixes for `backdrop-filter`, `mask` and `backface-visibility` are included; testing in this workspace was headless Chromium only.

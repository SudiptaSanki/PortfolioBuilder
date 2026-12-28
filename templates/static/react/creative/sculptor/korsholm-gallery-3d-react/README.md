# 🏛️ Korsholm Sculpture Hall · 3D Museum Sculpture Gallery · React 18 + Three.js

**Category: Gallery / Museum / Sculpture Exhibition Portfolio** · **Template #150** · **Folder ID:** `korsholm-gallery-3d-react`

**Korsholm Sculpture Hall** is a lean, museum-grade portfolio template built around one procedural Three.js room: a sunlit limestone hall with a single long skylight, eight concrete fins that break the sun into bands, and four travertine plinths carrying four original procedural sculptures (*Tide Fold*, *Ring for a Quiet Room*, *Seven Stones for the Harbour*, *Undertow*). Hovering a plinth lifts its sculpture softly and floats one crisp dark placard (artist, title, year, material) pinned to the sculpture's projected top; clicking opens a native `<dialog>` **exhibition sheet**. Below the hall the page scrolls normally through a filterable 10-work **Collection** (inline SVG catalogue plates), **Exhibitions** (now / upcoming / archive rows), **The hall** (curatorial & architecture notes plus a quiet SVG section drawing), and **Visit** with a validated private-view booking form that issues a `KH-26-####` reference, builds a `mailto:` draft and copies the inbox address in one tap. A deep-slate footer closes the page.

The direction follows the **MotionSites “Sculpture Gallery”** brief (a 3D museum room with spatial placard hover), rebuilt from zero with 100 % original branding, fictional artists, works, dates, addresses and copy. No real institution, artist or person is represented; every line of prose in `src/data/site.js` was written for this template.

| | |
|---|---|
| **Live preview** | **https://l7323v.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/l7323v |
| **Sandbox ID** | `l7323v`, create-only static sandbox, **4 files / 872,616 chars** (`index.html` 1,681 B · `assets/index-CKaeKMvj.js` 689,668 B · `assets/style-DNLRXbX9.css` 181,279 B · `sandbox.config.json` 21 B) |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · Three.js 0.170.0 · lucide-react 0.468.0 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (5 files, 1,934 lines) · 6 self-hosted WOFF2 faces as data URIs (`src/fonts.css`, 115,048 raw bytes → 155,168 chars) · **zero network requests at runtime** |
| **Source folder** | `templates/korsholm-gallery-3d-react/` — 5,143 lines across the 21 files in `src/` (1,256 lines in `hallStage.js`, 380 in `site.js`, 465 in `Visit.jsx`, 225 in `WorkPlate.jsx`, 894 in `sections.css`), plus `index.html`, `package.json`, `vite.config.js`, `sandbox.config.json` |
| **Build** | `npm install && npm run build` → `dist/` (one JS bundle, one CSS bundle, `base: './'`, `assetsInlineLimit: 0`) |
| **Asset pipeline** | `korsholm-work/build_fonts.py` — WOFF2 subsets → `src/fonts.css` (no other binary assets exist: plates, drawing and hall are code) |
| **Verification harness** | `korsholm-verify/` — `verify.mjs` (1,203 lines), `lib.mjs`, `serve-lib.mjs`, `deploy.py`, `live-shots.mjs`, `peek.mjs`, `verify-run.sh`; reports `verify-local.json`, `verify-live.json`, per-profile logs and 23 live screenshots under `shots/live-*.png` |
| **Local checks** | **626 / 626 PASS** — desktop `1440×900` (162) · mobile `390×844` touch (155) · landscape `844×390` touch (148) · `prefers-reduced-motion` `1440×900` (161) · **0 failed · 0 app errors · 0 failed requests · 0 px overflow · max CLS 0.00154** |
| **Live checks** | **626 / 626 PASS** on **https://l7323v.csb.app/** — same four profiles and the same 626 assertions, re-run against the deployed sandbox |
| **Delivery screenshots** | `downloads/korsholm-gallery-live.png` (1440×900 live hero) · `downloads/korsholm-gallery-collection.png` (1440×900 live Collection with the Stone filter and the *Undertow* exhibition sheet open) · `downloads/korsholm-gallery-mobile.png` (780×1688 = 390×844 @2x live mobile hero) |
| **Archive** | **No `.zip` produced** (per brief). `effects-shelf/` and `component-packs/` untouched. |

---

## 1 · Search terms & typo aliases (for the template finder)

**Primary keywords:** korsholm · korsholm sculpture hall · sculpture gallery · sculpture hall · sculpture museum · museum website template · 3d museum · 3d gallery · 3d sculpture gallery · sculpture portfolio · art gallery portfolio · contemporary sculpture exhibition · virtual museum room · museum 3d website · gallery website template · art exhibition website · sculptor portfolio · curator portfolio · gallery template · three.js museum · webgl gallery · react three.js template · aarhus museum · danish gallery · limestone gallery.

**Style & aesthetic:** museum-warm stone · limestone gallery wall `#EAE6DF` · deep shadow slate `#1B1C1E` · travertine pedestal `#CFC7BA` · charcoal ink `#222325` · muted stone `#63605B` · bronze verdigris `#2E5E53` accent · spectral display serif · instrument sans · ibm plex mono · radical restraint · anti-HUD · no hero buttons · no fake telemetry · single skylight · concrete fins · sunlight stripes · travertine plinths · carved twisted monolith · perforated bronze ring · stacked travertine totem · alabaster wave · procedural museum room · spatial placard hover · floating wall-label card · catalogue plates · inline SVG drawings · native `<dialog>` exhibition sheet · editorial museum typography · quiet luxury gallery · scandinavian museum · north gallery lighting.

**Layout / feature keywords:** procedural Three.js museum room · sunlit limestone walls with plaster canvas texture · poured concrete floor · skylight slot with 8 concrete fins · directional sun shadow map rendered once · soft light shafts · doorway to Hall II · bench · 4 hero sculptures (twisted oak monolith, dimpled bronze arch, 7-stone totem, alabaster wave ribbon) · raycast pedestal hover · soft highlight (emissive lift, floor ring, 18 mm rise, 2.6° turn) · spatial placard projected from sculpture top · tap-to-pin on touch · keyboard work list · WebGL unavailable → DOM fallback hall · hero 100svh in normal flow (no scroll trap) · filterable collection All/Stone/Bronze/Wood/Plaster · 10 works by 6 artists · 4:5 plates with inset 1px outline · press Esc / backdrop / close to dismiss the exhibition sheet · focus trap · scroll lock with scrollbar gutter tint · loan inquiry preset jump · exhibitions now/upcoming/archive · architecture notes + SVG section drawing · live Copenhagen open/closed status · hours table with today row · validated private view form (name, email, date, time, guests, work, note) · Monday closed validation · +12 month horizon · KH-26-#### confirmation · mailto draft · one-tap copy email · deep slate footer · prefers-reduced-motion static frame · lucide icons · self-hosted fonts · zero CDN · static CodeSandbox deploy.

**Typo aliases & misspellings (tested search strings):**
`korsholm sculpture hall` · `korsholmskulpturehall` · `korsholm galery` · `korsholm gallary` · `korsholm sculpure hall` · `korsholm skulpture hall` · `korsholm skulptur` · `korsholme` · `korsholn` · `korsholm museum` · `korsholm 3d` · `sculpture galery` · `sculpture gallary` · `sculpture galerie` · `sculpture galleri` · `skulpture gallery` · `skulptur gallery` · `sculptur gallery` · `sculputre gallery` · `statue gallery 3d` · `3d sculpture galery` · `3d muesum` · `3d museam` · `museum 3d template` · `museam website template` · `galery website template` · `gallery websight` · `art exhibiton template` · `art exibition website` · `exibition hall` · `exhibition hall 3d` · `3d art gallry` · `virtual galery 3d` · `three js galery` · `threejs museum template` · `webgl musem` · `webgl sculpture` · `react 3d gallery template` · `react three fiber alternative gallery` · `csb.app 3d gallery` · `museum portfolio website` · `curator portfolio template` · `artist gallery website` · `sculptor website template` · `sculpture exhibition website` · `gallery with wall labels` · `placard hover gallery` · `museum room 3d website` · `sunlight skylight gallery website` · `limestone room website` · `travertine plinth website` · `verdigris accent website` · `catalogue plate svg` · `exhibition sheet dialog` · `private view booking form` · `KH-26 reference` · `gallery opening hours widget` · `sculpture collection filter` · `stone bronze wood plaster filter` · `3d gallery viten` · `vite three.js template` · `react 18 vite 5 three template` · `static csb deploy` · `codesandbox static react template`.

**How to find this template by intent:** “3D sculpture gallery”, “museum room in Three.js with pedestals”, “3D museum website template with placard hover”, “sculpture hall portfolio with collection filter and exhibition sheet”, “art gallery template with private view booking form”, “skulpture gallery 3d”, “art exhibiton website”. All of those resolve here.

---

## 2 · Brief → delivery map

| Brief line | Delivered |
|---|---|
| **Identity:** Korsholm Sculpture Hall — fictional contemporary sculpture museum, Aarhus / Copenhagen flavour, original artists & works (Maren Lind, Tomasz Kowal, Nora Al-Mansoor, Soraia Neves, Hector Solis, Henrik Dalgaard) | `src/data/site.js`: `BRAND`, 10 works by those six artists, 8 exhibitions, hall notes, hours, visit copy, private-view copy. Address `Havnegade 21, 8000 Aarhus C, Denmark`; emails on `.example`. Zero real artists or institutions. |
| **Colour system (Museum-Warm Stone):** Limestone `#EAE6DF`, Deep Shadow Slate `#1B1C1E`, Travertine `#CFC7BA`, Charcoal Ink `#222325`, Muted Stone `#63605B`, single Bronze Verdigris `#2E5E53` accent | Tokens in `src/styles/tokens.css` (plus `--limestone-2 #E4DFD6`, `--limestone-3 #D9D3C8`, `--paper #F2EEE7` for sheets). 60 % limestone surfaces, 30 % charcoal/slate (text, active chips, confirmation chip, footer), 10 % verdigris (links-underlines, active nav rule, "On view" dots, placard button, focus rings, section-drawing sun rays). Verified via computed `getPropertyValue` on all six tokens. |
| **Hero stage (Three.js 3D museum room — radical restraint):** real procedural architectural room, sunlit limestone walls with plaster canvas texture, poured concrete floor with soft shadows, vaulted skylight opening with warm directional sunlight, 3–4 sculptural pedestals with refined procedural sculptures (carved twisted monolith, perforated bronze torus/arch, stacked travertine totem, smooth alabaster wave), NO crude box/sphere primitives | `src/lib/hallStage.js` (1,256 lines) builds the full room: 11.4 m × 5.2 m hall, back wall with plaster canvas texture, poured concrete floor, skylight slot 4.4 m × 4.5 m crossed by 8 concrete fins, light well + emissive sky, a doorway to Hall II, a bench, 2048² PCF-soft sun shadows rendered once, skylight bounce point light, fill light and six soft light shafts. The four sculptures are custom lofted geometry (monolith, wave), a deformed torus with carved hollows and end caps (ring) and lathe-turned pebbles (totem) — no primitives anywhere. |
| **Gentle pointer camera drift + spatial placard hover:** hovering/clicking a pedestal highlights the sculpture softly and shows one crisp floating spatial placard (title, artist, year, material) with zero HUD, zero coordinates, zero button stacks | Pointer drift ±0.52 m x / ±0.13 m y with 4.5/s smoothing plus an idle breathing sine; camera also dollies 0.55 m as the hero scrolls away. Raycast against forgiving invisible hit volumes (pedestal + sculpture + 0.35 m). Highlight = emissive lift (bronze only 0.012, stone/wood 0.05), +0.14 `envMapIntensity`, verdigris floor ring, 18 mm rise, 2.6° turn. Placard = single dark card (`.placard`, `rgba(27,28,30,.95)`, hairline, 12 px radius) projected each frame from the sculpture's top anchor, clamped inside the hero, with a 16 px leader stem. No HUD, no counters, no coordinates in the hero. |
| **Full connected vertical scroll (ZERO scroll-trap):** hero → Collection → Exhibitions → Curatorial & Architecture → Visit & Private View → clean footer | `#hall` (100svh, normal flow) → `#collection` → `#exhibitions` → `#hall-notes` → `#visit` → `.site-footer`. `html { scroll-behavior: smooth }` + `scroll-margin-top: header+8px`; nothing pinned, no wheel interception. Verified with real `mouse.wheel` events (desktop) and `scrollBy` (touch). |
| **Collection:** interactive filterable works ledger / plates; clicking any work opens a native `<dialog>` exhibition sheet with materials, dimensions, gallery room, artist note, and loan/inquiry jump | `Collection.jsx` (filter chips All works / Stone / Bronze / Wood / Plaster, live count “N of 10 works shown”), `WorkPlate.jsx` (one inline SVG catalogue drawing per form, 4:5, zero-CLS, 1 px inset outline), `WorkDialog.jsx` (native modal `<dialog>`: plate, artist, title, year, 6-row facts incl. accession, artist note, `Ask about a loan` → closes, scrolls to `#visit`, preselects the work and focuses the name field). |
| **Exhibitions:** current, upcoming & archive schedule with clean horizontal rows | `Exhibitions.jsx`: “On view now” feature (*Held by Daylight*, 14 Nov 2026 – 21 Feb 2027, six artists), 2 upcoming rows (*Nora Al-Mansoor: Seven Stones*, *Soraia Neves: The Thinning*), 5 archive rows (2026 back to 2019). |
| **Curatorial & Architecture:** hall narrative, daylight design, conservation notes | `Architecture.jsx` + `HALL_NOTES`: heading *A grain warehouse, emptied out*, 3 paragraphs (1911 grain warehouse → one limestone room), an inline SVG section drawing (skylight slot, fins, fan of sun rays, 4 plinths, 4 plain labels — no scale stamp, no telemetry), and 3 notes: *The walls*, *The skylight*, *Conservation*. |
| **Visit & Private View:** hours, admission, accessibility, inline validated booking form returning `KH-26-####` + `mailto:` draft + one-tap Copy email | `Visit.jsx` (465 lines): live open/closed pill computed for Europe/Copenhagen, hours table with today highlighted, admission, address, getting-there, 5 accessibility lines; 6-field validated form (name, email, date, time, guests, work, note); confirmation block with `KH-26-####`, long-date summary, `Open email draft` (`mailto:` with subject + body), `Copy email` (Clipboard API + execCommand fallback, “Email copied” state), `Book another view` reset. |
| **Clean Footer** | `SiteFooter.jsx`: deep slate `#1B1C1E`, name, address, 5 nav links, `mailto:`, “Free entry, Tuesday to Sunday. Closed on Mondays.”, © 2026, registered-charity line. |
| **Quality & anti-slop rules** (`radical-restraint-anti-hud.md`, `ui-skills-craft-rules.md`, `site-cloning-extraction-playbook.md`): zero fake telemetry, zero ALL-CAPS eyebrows, zero 01/02/03, zero middle-dot chains, zero arrow spam, zero floating HUD; concentric radii, 2 px optical icon padding, monochrome 1 px inset outlines on media, `:hover` only inside `@media (hover: hover)`, transparent tap highlight, `overscroll-behavior: contain` on dialogs, one icon set (lucide), `aspect-ratio` everywhere, `text-wrap: balance/pretty`, `tabular-nums`, ≥ 44×44 targets | All asserted at runtime in §9 (uppercase-transformed elements = 0, arrow glyphs = 0, middle dots = 0, `0N / 0N` = 0, coordinate/FIG patterns = 0, HUD elements = 0, `:hover` rules outside hover media = 0, `ease-in` = 0, `scale(0)` = 0, every visible control ≥ 44 px tall and ≥ 44 px wide, plates `aspect-ratio: 4 / 5`, `text-wrap: balance` on h1 + `pretty` on lede, tabular numerals on counts/hours/dates/reference). |
| **Humanized, grounded curatorial copy** | Every string reviewed. Zero em dashes in visible UI copy; plain sentences, concrete numbers (11 m room, 8 fins, 1911 warehouse, 45–55 % RH). No “not X but Y”, no triads, no aphorism closers. |
| **Deep analytic, typo-tolerant README** | This file (§1 aliases, §2 map, §3–§14). |
| **Verification across 4 profiles: 0 errors, 0 px overflow, CLS < 0.02, real vertical scroll past hero, placard/sculpture click opens detail, filters & `<dialog>` & Escape & form mutate state** | `korsholm-verify/verify.mjs` — 162 desktop / 155 mobile / 148 landscape / 161 reduced = **626 / 626 local**, **626 / 626 live**. Full breakdown §10. |
| **Deploy to csb.app via Define API, re-verify live URL, save 3 live screenshots** | `deploy.py` → sandbox `l7323v` (4 files, 872,616 chars, POST body 889,166 B). Live suite re-run on https://l7323v.csb.app/. `live-shots.mjs` captured `downloads/korsholm-gallery-live.png`, `downloads/korsholm-gallery-collection.png`, `downloads/korsholm-gallery-mobile.png` (all inspected) + 20 QA extras. |
| **Do NOT edit `notes.md`; do NOT edit `effects-shelf/` or `component-packs/`** | Respected. |

---

## 3 · The 3D hall — `src/lib/hallStage.js`

`createHallStage(canvas, section, { works, reduced, onHoverChange, onSelect, onReady, onFail, placardEl })` returns `{ focusWork, clearWorkFocus, clearPin, projectWork, probe, getState, dispose }`, also published as `window.__korsholmStage` for the harness.

### 3.1 Room spec

| Item | Value |
|---|---|
| Room | width 11.4 m (`x ±5.7`), height 5.2 m, back wall `z = −7.2`, open front to `z = 15` (camera sits inside) |
| Floor | 11.4 × 22.2 plane, `#B9B3A8`, concrete canvas texture (aggregate flecks + two control joints, repeat 4 × 8), roughness 0.50, envMapIntensity 0.55 |
| Walls | back wall `#EAE6DF`, sides `#E4E0D8`, plaster canvas texture (170 trowel clouds, 90 drags, ±3.5 grain); shadow-line skirting box |
| Ceiling | 4 slabs around the slot, `#DFDAD1`, `y = 5.2…5.38` |
| Skylight slot | `x −2.3…2.1`, `z −5.4…−0.9` (4.4 m × 4.5 m); light well planes + emissive sky plane at `y = 6.1` |
| Concrete fins | 8 boxes 5.0 × 0.36 × 0.13 m, 0.6 m pitch, `y = 5.02`, cast shadows → sun bands on floor and plinths |
| Doorway to Hall II | 1.9 × 2.9 m bright opening in the back wall (`x = −3.55`) with a stone frame |
| Bench | 2.4 m oak bench along the back wall |
| Light shafts | 7 additive planes (opacity 0.03, rotated −0.23 rad to follow the sun) |
| Camera | desktop FOV 34°, base `(0.3, 1.62, 8.8)` looking at `(0.15, 1.98, −3.5)`; portrait (aspect < 0.82) FOV 42°, `(0.1, 1.58, 12.4)` → `(0.06, 1.86, −3.5)`; extreme landscape (aspect > 2) FOV 36°, x-spread ×0.94; scroll dolly 0.55 m |

### 3.2 Lighting & renderer

- `WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true })`, ACES Filmic tone mapping, exposure **1.0**, sRGB output, clear `#EAE6DF`.
- **Sun** `DirectionalLight(0xffecd0, 4.1)` at `(−2.4, 12.5, −3.2)` → target `(0.4, 0.8, −3.2)`: a 13.5° tilt from vertical. The tilt is deliberate — a perfectly vertical directional light makes `lookAt` degenerate with the default up vector and the shadow projection fails; tilting also lets the sun pool land across the plinths. Shadow map **2048² PCFSoft**, ortho frustum ±7.5 / ±8, bias −0.0004, normalBias 0.028, radius 3.5. `renderer.shadowMap.autoUpdate = false; needsUpdate = true` → the shadow map is rendered **once** (hover only changes emissive/pose by 18 mm, invisible to the baked shadow), which keeps SwiftShader fast enough for a 626-check suite.
- **Hemisphere** `(0xfff6e9, 0x8a8274, 0.30)`; **fill** directional `(0xf3f2ee, 0.20)` from the street side; **skylight bounce** `PointLight(0xfff2dd, 3.6 cd, 15 m, decay 2)` under the slot; **ambient** 0.03.
- **Environment** for metals/alabaster: a small equirect canvas gradient (`#f4ebdb → #c4bdb0 → #8a8479 → #55514b`) run through `PMREMGenerator.fromEquirectangular`, `scene.environmentIntensity = 0.22`. (Ambient IBL is deliberately low; an earlier near-white environment washed the room out.)
- Pixel ratio `min(devicePixelRatio, 1.75)` desktop, `min(dpr, 1.5)` portrait (phone perf).

### 3.3 The four sculptures

| Work (artist, year) | Form | Geometry | Material |
|---|---|---|---|
| **Tide Fold** — Maren Lind, 2024 | twisted oak monolith, plinth 0.92 m | 112 lofted layers × 64 radial (≈14.3k tris). Superellipse exponent 0.42 (rounded-square section, depth 0.62 × width), twist **−0.5 → +3.1 rad (206°)**, width profile `0.68 + 0.34·sin(π·t^0.9·0.94 + 0.32)` tapering 36 % above t = 0.56, ends closed with a power curve, S-lean `0.075·sin(π·1.1·t)`, 2.8 % ripple. | `#CFBFA4`, wood-grain canvas texture, roughness 0.78, env 0.4 |
| **Ring for a Quiet Room** — Tomasz Kowal, 2023 | pierced bronze arch, plinth 1.12 × 0.94 m | Lofted torus `R = 0.63`, tube 0.155, **arc 4.15 rad (238°)** standing on two feet, 280 × 64 segments, rotated so the gap is at the bottom. Tube radius breathes `1 + 0.20·sin(2.8φ) + 0.075·sin(6.3φ)`. **33 carved hollows** (15 outer, 8 inner, 5 + 5 side) push the tube in by up to 62 mm with a smooth quadratic falloff. End fans close both feet; vertex colours add mottled patina and darken the hollows ×0.42. `DoubleSide`. | `#5F7B6E` bronze + vertex colours, roughness 0.40, metalness 0.78, env 1.0 |
| **Seven Stones for the Harbour** — Nora Al-Mansoor, 2025 | stacked travertine totem, low plinth 0.90 × 0.52 m | 7 `LatheGeometry` pebbles (52 segments, 30-point half-sine profile `sin^0.82`), radii 0.385 → 0.115 m, thickness 0.42 → 0.155 m, each 8 % overlap, cumulative x/z offsets (top drifts ≈ 0.14 m) and alternating 0.02·i rad tilts. | `#D2C5B0`, travertine texture repeat 1 × 2.4, roughness 0.88 |
| **Undertow** — Soraia Neves, 2024 | alabaster wave ribbon, plinth 0.86 m | 136 × 36 loft. Centreline S `cx = 0.25·sin(1.55πt) + 0.10t`, `cz = 0.20·sin(2.1πt + 0.4)`; half-width `(0.30 + 0.14·cos(2.35πt + 0.25))` (0.85 m base → 0.34 m waist → 0.66 m crest), thickness 0.056–0.082 (×2), twist ±0.78 rad, superellipse 0.74 / 0.9 section, both ends closed by `(1 − |2t − 1|^26)^0.5`. | `#E2D7C4` `MeshPhysicalMaterial`: roughness 0.36, clearcoat 0.35, sheen 0.4 warm, env 0.8 |

Each plinth is a `RoundedBoxGeometry(w, h, w, 4, 0.022)` travertine block on a 5 cm dark shadow-gap foot, carrying a 0.34 × 0.17 m canvas-drawn catalogue plaque (title, artist + year, accession) on its front face, and a thin verdigris `RingGeometry` on the floor that fades in with the highlight.

### 3.4 Placements & portrait re-staging

Authored desktop coordinates (pedestal index order = work order): Tide Fold `(−1.05, −2.3)`, Ring `(1.35, −2.75)`, Seven Stones `(0.25, −4.85)`, Undertow `(2.95, −1.15)`. On portrait screens (`aspect < 0.82`, `narrow`) the four x-positions are re-staged to `[−0.98, 0.56, −0.10, 1.36]` so none hides behind another and the tall totem peeks through the ring's arch; wide screens (> 2.0 aspect) pull the spread in ×0.94.

### 3.5 Hover, pin, placard

- **Hit volumes:** invisible `BoxGeometry` per pedestal (`max(w + 0.36, 1.3)` wide, `topY + sculptureHeight + 0.35` tall) with `colorWrite: false` material — generous targets for pointer and touch.
- **State:** `hoverIdx` (mouse only), `pinIdx` (touch), `keyIdx` (sr-only keyboard list). `activeIdx = hoverIdx ?? pinIdx ?? keyIdx`.
- **Desktop:** pointermove raycasts; a **keep-alive** zone keeps the hover while the pointer travels onto the placard or within 96 px of the sculpture's anchor, so the card never flickers when you move to its button. Click (≤ 12 px, ≤ 800 ms) → `onSelect(work.id)` opens the exhibition sheet.
- **Touch:** first tap pins the placard for that plinth; a second tap on the same plinth opens the sheet; tapping empty space unpins. The placard card and its `Exhibition sheet` button also open the sheet, but only when the press *started* on the placard (`pointerdown` origin check in `HallHero.jsx`), so the tap that pinned the card can never “click” it in the same gesture.
- **Placard placement (`placePlacard`, each frame while active):** project the world anchor above the sculpture's top → CSS px; `left = clamp(anchorX − width/2, 12, viewW − width − 12)`; `top = anchorY − height − 16`, or below the anchor when that would rise above the header; exposes `--stem-x` (leader line lands on the anchor) and `data-below`. Idle: parked at `translate3d(−9999px, 0, 0)`.
- **Highlight:** `hover` eases at 11/s. Emissive `#FFE6BD` × 0.012 (bronze) or 0.05 (stone/wood), `envMapIntensity + 0.14`, floor ring opacity 0.9, holder +18 mm, rotation +2.6°. The bronze gain is deliberately small: a dark metal lifts disproportionately under emissive and turned pale at the first tuning, so it is now 4× lower than the pale forms.
- **Reduced motion:** one static frame; no drift, no breathing; pointer moves re-render that single frame (throttled with rAF) so hover/placard still work. `state.mode === 'static'`, `state.playing === false`, frame count frozen.
- **Off-screen pause:** `IntersectionObserver` on the hero (rootMargin 120 px) stops the rAF loop; the harness checks frames freeze and resume.
- **Fallback:** if `WebGLRenderer` throws (or a context is lost), `HallHero` swaps in a DOM hall — four plate cards of the same works in a 4-up / 2-up grid with hover/focus highlight and click → exhibition sheet — and sets `data-stage="fallback"`.
- **Probe API:** `stage.probe()` reads back a centred 60 % rectangle from the framebuffer (`gl.readPixels`) and returns mean RGB, luminance, luminance σ, green-pixel ratio (verdigris ring) and dark-pixel ratio (shadows). Desktop live: mean `[152, 140, 123]`, lum 141, σ 47, green 1.21 %, dark 3.13 %.

### 3.6 Canvas-painted textures (no image files)

`paintPlaster` (512², 170 radial trowel clouds + 90 drags + fine grain), `paintConcrete` (512², clouds + 2,600 aggregate flecks + 2 control joints), `paintTravertine` (256², 70 sediment bands + 520 pores), `paintWood` (256², 150 bezier grain strokes), `paintPlaque` (512 × 256 per work), `paintEquirect` (256 × 128 environment). All near-white multiplicative maps so `material.color` stays the single source of tone. Deterministic `mulberry32` seeds make every load identical.

---

## 4 · Collection, plates and the exhibition sheet

- **`Collection.jsx`** — heading *The collection*, one-paragraph lede, filter row (`All works`, `Stone`, `Bronze`, `Wood`, `Plaster`; 44 px chips, `aria-pressed`), live count (`aria-live="polite"`). Counts: Stone 4, Bronze 3, Wood 2, Plaster 1. Cards appear/disappear by React state; no layout animation needed.
- **`WorkPlate.jsx`** — ten hand-drawn inline SVG forms (`monolith`, `ring`, `totem`, `wave`, `bowl`, `orb`, `arch`, `slab`, `weight`, `fold`) in one ink line over a warm paper `#EBE6DD` field with a floor hairline and contact shadow; the ring plate is generated from polar coordinates (outer R 120, inner R 82, 150° → 390° arc, six dimples on the R 101 centreline) so it matches the 3D arch. `aspect-ratio: 4 / 5`; `::after { box-shadow: inset 0 0 0 1px oklch(0 0 0 / .1) }`. Each work carries its own material tone.
- **`WorkDialog.jsx`** — native `<dialog class="sheet">`, `showModal()` in an effect; closes via close button, Esc (`onCancel` → `preventDefault()` → React state so scroll lock and focus stay in sync), or a press on the backdrop itself (`onPointerDown`, so the tap that opens the sheet cannot re-dismiss it). `useFocusTrap` wraps Tab / Shift+Tab; `overscroll-behavior: contain` on the sheet body; content stays mounted while the close happens. Facts table: Materials, Dimensions, Room, Status, Edition, Accession. Primary action `Ask about a loan` → `App.inquireAbout(work.id)`: closes the sheet, bumps a nonce, scrolls to `#visit`, sets the work select, focuses `#pv-name` after the dialog has handed focus back.
- Sheet layout: 960 px wide, two columns (plate 0.82 fr / text 1.18 fr), 20 px radius, `#F2EEE7` paper, 30 % enter animation from `translateY(14px) scale(.982)`; on ≤ 720 px it becomes a bottom sheet (`100vw`, 92svh, 20 px top radius, slide-up 26 px).
- **Scroll lock:** `html.is-locked { overflow: hidden }` with `scrollbar-gutter: stable` on `html` so nothing shifts when the bar disappears; during lock the reserved gutter is tinted `rgb(114,113,111)` — exactly the dimmed backdrop colour (verified by pixel sample: gutter `(114,113,111)` = backdrop `(114,113,111)`), so the overlay reads edge to edge.

---

## 5 · Exhibitions, The hall, Visit & Private View

- **Exhibitions** (`#exhibitions`, full-bleed band via `box-shadow: 0 0 0 100vmax` + `clip-path: inset(0 -100vmax)`): one feature row (*Held by Daylight*, group exhibition, 14 Nov 2026 – 21 Feb 2027, six artists, note, “On view” dot), 2 upcoming rows (*Nora Al-Mansoor: Seven Stones* 13 Mar – 27 Jun 2027; *Soraia Neves: The Thinning* 11 Sep 2027 – 9 Jan 2028) and 5 archive rows (2026 → 2019). Block labels are sentence case: “On view now”, “Coming up”, “From the archive”.
- **The hall** (`#hall-notes`): *A grain warehouse, emptied out* + 3 paragraphs, the SVG section drawing (640 × 380: room shell, skylight well, 8 fins, fan of 7 verdigris rays from the slot to a 316 px light band on the floor, four plinth silhouettes, labels “skylight slot”, “concrete fins”, “lime-washed limestone”, “poured concrete floor”), caption, and 3 notes — *The walls*, *The skylight*, *Conservation*.
- **Visit** (`#visit`, limestone-2 band): live status pill (`Open now, until 17:00` / `Closed, opens today at 11:00` / `Closed, opens tomorrow at 10:00` / `Closed, opens Tuesday at 11:00`) computed from `Intl.DateTimeFormat` in `Europe/Copenhagen` at page load; 7-row hours table with the current weekday marked `today`; Admission / Address / Getting there / Access (5 bullets).
- **Private-view form** (`validateBooking()` exported and mirrored by the harness):

| Field | Rule | Error copy |
|---|---|---|
| Name | trimmed length ≥ 2 | “Please tell us your name.” |
| Email | required + `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | “We need an email address to confirm the time.” / “That email address does not look right. Please check it.” |
| Date | required, valid, ≥ today, **not Monday**, ≤ today + 12 months (`min`/`max` also set) | “…Choose a date…” / “Please choose a date from today onward.” / “The hall is closed on Mondays. Please pick another day.” / “We only take private-view requests up to twelve months ahead.” |
| Time | must be one of `09:00`, `10:00` | “Choose one of the two times.” |
| Guests | integer 1–6 (default 2) | “Tell us how many people are coming.” |
| Work | optional; must be a known id | “Please choose a work from the list, or leave it as No particular work.” |

  On success: the form is replaced by a `role="status"` confirmation focused for screen readers, showing **`KH-26-####`** (4 random digits), e.g. “Saturday 26 December 2026 at 10:00, for 3 guests.”, “Work of interest: Undertow (KS-2024-019)”, a `mailto:privateview@korsholmsculpturehall.example?subject=Private view KH-26-####…&body=…` draft link, a **Copy email** button (Clipboard API, textarea/execCommand fallback, switches to “Email copied” with a tick for 2.5 s, SR announcement), the fallback line with the address and reference, and **Book another view** which resets to a clean form.
- **Header & menu:** fixed header, transparent over the hall and frosted limestone once `scrollY > 24`; scroll-spy probes a line at 42 % of the viewport and marks the active nav link with a 1.5 px verdigris rule. ≤ 840 px the inline nav is replaced by a `Menu` button opening a right-hand native `<dialog>` (`min(344px, 88vw)`), which closes via Esc (`onCancel` → state), the close button, the backdrop, or a link click; `html.is-menu-open` locks scroll while it is open. 844 px landscape keeps the inline 4-link nav.

---

## 6 · Design system

### 6.1 Tokens (`src/styles/tokens.css`)

| Token | Hex | Role | Contrast notes |
|---|---|---|---|
| `--limestone` | `#EAE6DF` | page surface, header frosted state | ink `#222325` on it = 12.3 : 1 |
| `--limestone-2` | `#E4DFD6` | Exhibitions + Visit full-bleed bands | ink 11.7 : 1 |
| `--limestone-3` | `#D9D3C8` | hover wash, input borders | — |
| `--slate` | `#1B1C1E` | footer, placard, dim-state | limestone on slate = 13.6 : 1 |
| `--travertine` | `#CFC7BA` | plinth reference token | — |
| `--ink` | `#222325` | text, active chips, primary button | 12.3 : 1 on limestone |
| `--stone` | `#63605B` | secondary copy | 5.3 : 1 on limestone |
| `--verdigris` | `#2E5E53` | single accent: active rule, tags, dots, placard button, focus ring, sun rays | 6.3 : 1 on limestone; limestone on verdigris = 6.9 : 1 |
| `--paper` | `#F2EEE7` | dialog + booking card | — |
| `--danger` | `#9A3A2D` | field errors | 6.6 : 1 on paper |

60 / 30 / 10: limestone surfaces dominate; charcoal & slate carry type, chips, confirmation chip and footer; verdigris appears only as the interaction accent.

### 6.2 Type

- **Spectral 400 + 400 italic** (SIL OFL) — hall title `clamp(40px, 4.9vw, 78px)` / 0.98 line-height / −0.026 em, section titles, work titles, placard title, confirmation summary.
- **Instrument Sans variable 400–700 + italic** (SIL OFL) — body, nav, chips, labels, buttons, inputs.
- **IBM Plex Mono 400 / 500** (SIL OFL) — accession numbers, section-drawing labels, confirmation reference, `tabular-nums` on hours, counts, dates, reference.
- `src/fonts.css` holds six latin WOFF2 faces as base64 data URIs (115,048 raw bytes → 155,168 chars), `font-display: block` so the first paint is already in final type (zero FOUT shift).

### 6.3 Space, radii, motion

- `--gutter: clamp(20px, 5vw, 72px)`, `--maxw: 1320px`, section padding `clamp(70px, 8.5vw, 128px)`.
- Radii: chips/pills 999 px, buttons 999 px (46 px tall), inputs 8 px, cards 20 px (booking) / 12 px (placard) / 20 px (sheet) with concentric inner plate 10 px (sheet) / 4 px (plates).
- Easing only `cubic-bezier(0.22, 0.68, 0.2, 1)` (ease-out family). Reveal: opacity + 16 px rise, 0.75 s. Sheet enter 0.30 s from `translateY(14px) scale(.982)`; menu 0.28 s from `translateX(28px)`; plate drawing hover scale 1.035 over 0.6 s; chip/title colour 0.2 s. All transitions collapse to ~0 ms under `prefers-reduced-motion`.
- One icon family: `lucide-react` at 1.5–1.75 px stroke, `currentColor` (`Menu`, `X`, `ChevronDown`, `Copy`, `Check`).

---

## 7 · Motion & interaction inventory

| Trigger | Result | Timing |
|---|---|---|
| Pointer move over hall | camera drifts ±0.52 m x, ±0.13 m y; idle breathing | 4.5/s smoothing |
| Hover plinth | highlight eases in; placard fades in and tracks the anchor | 11/s hover, 160 ms placard |
| Pointer leaves plinths | highlight eases out, placard fades and parks | 160 ms |
| Click plinth (mouse) / 2nd tap (touch) / placard click | exhibition sheet opens (native modal) | 300 ms enter |
| Esc / backdrop press / close | sheet closes, focus returns, scroll unlocks | immediate |
| Filter chip | plate grid re-renders with pressed state + count | 200 ms chip |
| Plate hover | plate drawing scales 1.035, title underlines | 600 ms |
| Nav link / menu link | smooth scroll to section; spy rule moves | CSS smooth |
| Header scroll past 24 px | frosted limestone bar + hairline | 350 ms |
| Section enters viewport | opacity 0 → 1, translateY 16 → 0 | 750 ms one-shot |
| Form submit invalid | 4 `role="alert"` messages, `aria-invalid`, focus to first invalid | immediate |
| Form submit valid | confirmation replaces form, focus moves to it | immediate |
| Copy email | button swaps to “Email copied” for 2.5 s | 0.2 s |
| Reduced motion | no drift/breathing/smooth scroll; hero renders one static frame; hover still works | — |

---

## 8 · Copy notes (humanizer pass)

- **Voice:** a curator who has worked in the building for years — concrete nouns (feed barley since 1911, 11 m room, eight fins, humidity 45–55 %), small admissions (“on a dark December day you may want to come back”). No exclamation marks, no “immersive”, “dive in”, “unleash”, “journey”.
- **No em dashes** in visible UI copy; the few dashes in prose are commas or the word “and”. No middle-dot chains. No ALL-CAPS eyebrows (block labels are sentence-case: “On view now”, “From the archive”).
- **Work notes** read like artist statements trimmed to two sentences, each with one physical fact (six weeks in a press; patina left out for a winter; eight-ounce rope pressed into the sand mould; the middle thinned to a hand's width). All ten are original fiction.
- **Labels that could read as fabrications are named as fiction:** the address, emails (`…example`), charity number, artists, works and dates are invented for the template; the README and `site.js` header say so.
- **Restraint on the hero:** one headline (*The room is part of the work.*), one sentence, one link (*Enter collection*), one touch hint (*Tap a plinth to see the work*, coarse pointers only). No numbers, no KPI strip, no coordinates, no status pills, no button cluster.

---

## 9 · Anti-slop & craft audit (measured, not assumed)

| Rule | How it is checked | Result |
|---|---|---|
| Zero ALL-CAPS eyebrows | every leaf element in `#root` whose computed `text-transform` is `uppercase` | 0 in all profiles |
| Zero arrow spam | regex `[→↗↓↑⇒]` on `#root` text | 0 |
| Zero middle-dot chains | regex `·` on text | 0 |
| Zero decorative numbering | regex `0\d\s*/\s*0\d` | 0 |
| Zero fake telemetry | regex `\d+(\.\d+)?°\s*[NSEW]` and `FIG\.\s*\d`, plus no `hud/telemetry/coords` classes and no fixed elements inside `#hall` | 0 |
| Hero budget | visible interactive elements inside `#hall` = 1 (the `Enter collection` link); no digits in hero copy | pass |
| `:hover` only in hover media | walk every CSSOM rule; count `:hover` selectors outside `@media (hover: hover)` | 0 (of 274 style rules in the CSSOM walk) |
| No `ease-in` | walk CSSOM `cssText` for `ease-in` not followed by `-out` | 0 |
| No `scale(0)` | walk CSSOM for `scale(0)` | 0 |
| ≥ 44×44 touch targets | every visible `button, a[href], select, input, textarea` in `#root` | 0 shorter than 44 px, 0 narrower than 44 px |
| `aspect-ratio` | `.work-plate` = `4 / 5`; section drawing = `640 / 380`; hero = 100svh canvas | pass |
| Inset media outline | `getComputedStyle(plate, '::after').boxShadow` contains `inset`, pure `oklch(0 0 0 / .1)` | pass |
| `text-wrap` | h1 `balance`, hero lede `pretty` | pass |
| `tabular-nums` | `.filters__count`, `.hours td`, `.exh-row__dates`, `.confirm__ref` | pass |
| Overlay scroll containment | `overscroll-behavior-y` on the sheet scroll area = `contain`; `overscroll-behavior: contain` on both dialogs | pass |
| Tap highlight | `-webkit-tap-highlight-color: transparent` on `*` | pass |
| Reduced motion | `prefers-reduced-motion` media rules + static stage frame + frame count frozen | pass |
| Focus rings | immediate `:focus-visible { outline: 2px solid var(--verdigris); outline-offset: 2px }` (inputs use border + 3 px wash, no transition on the ring) | pass |
| Hover-Delta | plate drawing `transform` `none → matrix(1.035…)` on hover | pass |

What was deliberately removed during tuning: an early near-white environment map (washed the room), emissive 0.24 on hover (turned the bronze ring pale — now 0.012), the `Z` that closed a stray diagonal across the section drawing, a 40 px CTA on short landscape (now 44 px), and a `:has()`/hover block that briefly sat outside `@media (hover:hover)`.

---

## 10 · Verification

### 10.1 Results

| Profile | Local (`dist` on 127.0.0.1:4499) | Live (`https://l7323v.csb.app/`) |
|---|---|---|
| desktop 1440 × 900 | **162 / 162** | **162 / 162** |
| mobile 390 × 844 (touch, @2x) | **155 / 155** | **155 / 155** |
| landscape 844 × 390 (touch, @2x) | **148 / 148** | **148 / 148** |
| reduced-motion 1440 × 900 | **161 / 161** | **161 / 161** |
| **Total** | **626 / 626 · 0 failed** | **626 / 626 · 0 failed** |

Metrics (local final build; live within noise):

| Metric | desktop | mobile | landscape | reduced |
|---|---|---|---|---|
| Canvas probe mean RGB | 153, 142, 124 | 161, 148, 131 | 150, 139, 122 | 153, 141, 124 |
| Luminance / σ | 143 / 48 | 150 / 50 | 140 / 45 | 143 / 48 |
| Green (verdigris) pixels | 1.22 % | 1.23 % | 0.79 % | 1.23 % |
| Dark (shadow) pixels | 3.30 % | 3.71 % | 2.08 % | 3.28 % |
| CLS load → full scroll | 0.00013 | 0.00057 | 0.00154 | 0.00037 |
| Page height | 6,292 px | 9,100 px | 7,403 px | 6,292 px |
| Console / page errors / failed requests | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Horizontal overflow | 0 px | 0 px | 0 px | 0 px |

### 10.2 What the 626 checks cover

- **Meta & tokens:** title, `lang=en`, 120+ char description, theme-color, viewport, single h1, 3 fonts via `document.fonts.check`, six token values, body bg/ink.
- **3D hall:** stage not fallback, canvas ready, mode matches motion profile, pixel probe (warm render, lit + non-flat, > 0.3 % verdigris pixels, > 0.5 % deep shadow pixels), loop advancing + camera drifting (non-reduced), static frame with frozen frames and identical signature (reduced), pause off-screen + resume at top, shadow map present (2048²) and baked once.
- **Restraint & interaction:** h1 copy/size/font, one-sentence lede, exactly one hero link ≥ 44 px, no digits in hero copy, placard hidden/idle/off-screen at rest; desktop hover work 0 → placard copy + card colour + geometry above anchor + inside viewport + button 44 px + highlight > 0.7 and others < 0.15; hover work 2 switches; leave hides; click opens sheet with the right title; Esc closes. Touch: tap pins (copy, highlight), second tap opens, Esc/close closes, tap empty unpins.
- **Scroll:** real `mouse.wheel` × 10 moves > 800 px and past 100svh; scroll-spy header solid + active link for all 4 sections + landing under the header; touch `scrollBy` past hero; menu sheet (open as modal, locks scroll, 4 links, docks right, close 44 px, link closes + scrolls, Esc closes).
- **Collection & sheet:** 10 plates, 5 chips, initial count, 4 tags, chip heights; each filter count & category purity & pressed state & count label; All restores; Hover-Delta; dialog modal + facts (materials, dimensions, room, status, edition, accession) + note + 2 actions + scroll lock + focus into dialog + `overscroll-behavior: contain` + inside viewport + close button 44 px + 14-Tab focus trap + Esc releases lock + backdrop closes + loan jump (sheet closed, `#visit` under header, `pv-work` = undertow, focus `pv-name`).
- **Exhibitions / hall notes / visit:** now title/kind/dates/tag/artists/note, 2 + 5 rows, labels sentence case; notes heading, 3 paragraphs, 3 notes, drawing ratio 1.684 ± 0.05, plain labels; status text matches one of the expected Copenhagen strings (computed for now ± 65 s), 7 hour rows, today row, Monday closed, free admission, 5 access lines, 4 fact labels.
- **Booking form:** preset work + default guests + slot list + guest options + date min/max; empty submit → 4 errors and focus on name; bad email + Monday → 2 specific errors and valid fields cleared; past date rejected; valid submit → confirmation role=status, `KH-26-\d{4}`, exact summary for the computed long date/time/3 guests, work line, mailto with subject + encoded reference + name, buttons 44 px, focus on confirmation; Copy email → “Email copied” and clipboard equals the address; reset → clean form.
- **Craft / CSSOM / targets / CLS / footer / errors** as in §9, plus footer bg slate, ≥ 6 links with 44 px height, CLS on load and across full scroll, 0 px overflow after scroll, all 4 reveal blocks in, hero copy unshifted, 0 errors.

### 10.3 Known quirks (not app errors)

- **CodeSandbox preview shell:** the live `csb.app` page wraps the sandbox in a preview shell that loads its own overlay assets (it pulls Inter from `fonts.gstatic.com` and logs a generic 400). The harness attributes requests by host and ignores shell-only noise in live mode; the built bundle contains no external URL (grep for `gstatic|googleapis` = 0).
- **SwiftShader timing:** software WebGL renders at a few frames per second; the harness therefore polls for state (dialog open, animation settled, scroll settled) rather than using fixed sleeps. On a real GPU the same checks pass faster.
- **Browser launch flakiness:** under memory pressure Chromium occasionally failed to open a context during the live sweep; `verify.mjs` retries context creation up to 5 times and logs the retry.
- **Bottom sheet on phones:** the exhibition sheet is a full-width bottom sheet ≤ 720 px with a slide-up enter (26 px); the harness waits for the rect to settle inside the viewport before measuring.
- **Reference numbers are random per submit** (`KH-26-####`); nothing is persisted — the draft email is the hand-off, which is stated in the confirmation copy.

---

## 11 · File map & state flow

```
templates/korsholm-gallery-3d-react/
├─ index.html                     meta, theme-color, inline SVG favicon, #root
├─ package.json                   react 18.3.1 · three 0.170.0 · lucide-react 0.468.0 · vite 5.4.21
├─ vite.config.js                 base './', cssCodeSplit false, assetsInlineLimit 0
├─ sandbox.config.json            {"template":"static"}
├─ README.md                      this file
└─ src/
   ├─ main.jsx                    mounts <App/>, imports fonts + 5 css files
   ├─ App.jsx        (124)        header state, scroll-spy, reveal observer, scroll lock, dialog state, inquireAbout
   ├─ fonts.css      (gen.)       six data-URI faces
   ├─ data/site.js   (380)        BRAND, NAV, WORKS (10), HERO_WORKS, CATEGORIES, EXHIBITIONS, HALL_NOTES, HOURS, VISIT, PRIVATE_VIEW, FOOTER
   ├─ hooks/
   │  ├─ useReducedMotion.js (22) matchMedia hook
   │  └─ useFocusTrap.js     (33) Tab / Shift+Tab wrap for native dialogs
   ├─ lib/hallStage.js (1,256)    the whole 3D hall: textures, geometry, lights, hover, placard, loop, probe, dispose
   ├─ components/
   │  ├─ SiteHeader.jsx  (97)     wordmark, inline nav, Menu button + right-hand menu dialog
   │  ├─ HallHero.jsx    (176)    canvas mount, stage lifecycle, fallback hall, hero copy, placard, sr-only work list
   │  ├─ Collection.jsx  (64)     filter chips + count + plates grid
   │  ├─ WorkPlate.jsx   (225)    ten SVG catalogue forms + <WorkPlate/>
   │  ├─ WorkDialog.jsx  (117)    native exhibition sheet dialog
   │  ├─ Exhibitions.jsx (67)     now / upcoming / archive rows
   │  ├─ Architecture.jsx (109)   narrative + SVG section drawing + 3 notes
   │  ├─ Visit.jsx       (465)    openStatus(), validateBooking(), form, confirmation, copy email
   │  └─ SiteFooter.jsx  (39)     slate footer
   └─ styles/
      ├─ tokens.css   (43)        palette, fonts, gutters, radii, easing
      ├─ base.css     (393)       reset, buttons, focus, skip link, section frame, reveal, header, hover media
      ├─ hero.css     (331)       hero, scrim, copy, placard, fallback hall, phone + short-landscape rules
      ├─ sections.css (894)       collection, exhibitions, notes, visit, booking, confirmation, footer
      └─ dialogs.css  (273)       exhibition sheet, bottom-sheet breakpoint, menu sheet, keyframes
```

**State flow.** `App` owns `activeWorkId` (dialog), `preset {id, n}` (loan jump), `stuck`, `activeSection`, `reduced`. `HallHero` owns `activeId` (placard work, driven by the stage's `onHoverChange`) and `mode`. `Collection` owns `filter`. `Visit` owns `values`, `errors`, `booking`, `copied`. `SiteHeader` owns `menuOpen`. Dialogs keep a `shown` copy of the last work so closing never flashes empty.

**Harness utilities (not shipped):** `korsholm-work/build_fonts.py`; `korsholm-verify/{verify.mjs, verify-run.sh, deploy.py, live-shots.mjs, peek.mjs, lib.mjs, serve-lib.mjs}`.

**Commands**

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
cd templates/korsholm-gallery-3d-react && npm run build

cd /workspace/korsholm-verify
CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs           # one profile against dist
CFG_FILTER=mobile MERGE=1 ./run.sh verify.mjs            # merge into verify-local.json
URL=https://l7323v.csb.app/ TAG=live CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs
python3 deploy.py                                         # rebuild → new static sandbox via Define API
URL=https://<new-id>.csb.app/ ./run.sh live-shots.mjs     # re-capture live screenshots
```

---

## 12 · Customizing & redeploying

1. **Brand & copy** — everything is in `src/data/site.js`: `BRAND` (name, emails, address), `NAV`, `WORKS`, `EXHIBITIONS`, `HALL_NOTES`, `HOURS`, `VISIT`, `PRIVATE_VIEW` (slots, guests, all error strings), `FOOTER`. `src/App.jsx` holds the hero headline/lede (also `index.html` title/description/theme-color).
2. **Palette** — edit the six hex values in `src/styles/tokens.css`; the 3D room has its own `PALETTE` object at the top of `src/lib/hallStage.js` (`limestone`, `concreteFloor`, `plinth`, `wood`, `alabaster`, `bronze`, `verdigris`) plus light colours in the `lights` block (`sun`, `hemi`, `fill`, `bounce`).
3. **Adding a work** — append to `WORKS` with `id, title, artist, year, category (Stone|Bronze|Wood|Plaster), materials, materialsShort, dimensions, room, status, accession, edition, form, tone, note`; `form` picks one of ten `WorkPlate` drawings (`monolith, ring, totem, wave, bowl, orb, arch, slab, weight, fold`) and `tone` paints it. The filter counts and the booking “Work of interest” list update automatically.
4. **Putting a work in the 3D hall** — add `hero: { pedestal, x, z, plinthH, plinthW, rot }`; `HERO_WORKS` is derived by sorting on `pedestal`. Supported 3D `form` values are `monolith`, `ring`, `totem`, `wave` (see `SCULPTURE_HEIGHT`). For portrait re-staging add its x to `NARROW_X` in `applyLayout()`.
5. **New sculpture geometry** — add a builder beside `buildMonolith` / `buildRing` / `buildTotem` / `buildWave`; register its height in `SCULPTURE_HEIGHT`; branch in the `entries.map` geometry switch. Keep `castShadow`/`receiveShadow` on every mesh; leave `side: DoubleSide` only where the form is open.
6. **Hero staging / camera** — `camBase`, `lookBase`, FOVs and `NARROW_X` in `applyLayout()`; lights in the `lights` block; fin pitch (`0.6`) and `SLOT` bounds for the skylight. Remember a near-vertical directional light breaks the shadow camera `lookAt` — keep at least ~10° of tilt.
7. **Hours & status** — `HOURS` in `site.js`; `openStatus()` in `Visit.jsx` reads it with `Europe/Copenhagen`. The harness has a mirror (`HOURS`, `openStatusAt`) that you should update in the same edit when you run the suite.
8. **Fonts** — swap the six paths in `korsholm-work/build_fonts.py` and re-run `python3 korsholm-work/build_fonts.py` (regenerates `src/fonts.css`).
9. **Deploy** — `npm run build`, then `python3 korsholm-verify/deploy.py` (reads `dist/`, refuses binaries, posts to `https://codesandbox.io/api/v1/sandboxes/define?json=1`, writes `deploy.json`). Re-run the four live profiles and `live-shots.mjs` against the new `*.csb.app` URL. The Define API is create-only; every deploy yields a new sandbox id.

---

## 13 · Fonts & licences

| Face | Source file | Licence |
|---|---|---|
| Spectral 400, 400 italic | `sora-score-work/fonts/Spectral-{regular,italic}.woff2` (latin subset) | SIL Open Font License 1.1 |
| Instrument Sans variable 400–700 (normal + italic) | `loom-work/fonts/instrumentsans-{normal,italic}-400_700.woff2` | SIL Open Font License 1.1 |
| IBM Plex Mono 400 / 500 | `loom-work/fonts/plexmono-normal-{400,500}.woff2` | SIL Open Font License 1.1 |
| lucide-react 0.468.0 icons | npm dependency, tree-shaken (5 icons used) | ISC |
| Three.js 0.170.0 / React 18.3.1 / Vite 5.4.21 | npm dependencies | MIT |

No photographs, stock images, maps or third-party embeds are used. All artwork (catalogue plates, section drawing, favicon, canvas textures, sculptures) is generated in code for this template.

---

## 14 · Notes & limits

- **Fictional institution.** Korsholm Sculpture Hall, its artists, works, accession numbers, exhibitions, hours, address, emails (`@korsholmsculpturehall.example`) and charity number are invented for this template. Nothing here should be read as a real museum's data.
- **The booking form is front-end only.** It validates, issues a reference, builds a `mailto:` draft and copies the inbox address; it does not send mail or store the request (no backend on a static sandbox). Wire the submit handler to your own endpoint before using it for real bookings, and keep the same validation rules server-side.
- **Live open/closed status** is computed once at mount from the visitor's clock (converted to Europe/Copenhagen); it does not tick while the page stays open. The harness allows ±65 s around the boundary minute.
- **Latin-only font subsets.** The UI copy is English; add the needed unicode-range faces if you localise.
- **WebGL requirement** (or the DOM fallback hall): the page is fully usable without WebGL — plates, dialog, form and all copy are plain DOM — and the hero swaps to a four-card DOM hall with the same hover/click behaviour.
- **File-size note:** the single JS bundle is 689 KB (189 KB gzip) and the CSS is 181 KB (122 KB gzip, most of it the six inlined WOFF2 faces). There are no runtime network requests of any kind.
- **The harness lives outside the template folder** (`/workspace/korsholm-verify/`) and is not part of the deployed sandbox; the template folder contains only the source, config and this README.

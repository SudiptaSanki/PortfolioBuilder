# Kestrel Structural · KESTREL · 72

A 3D construction & structural engineering website built the **Video → Image Frames → Scroll-Scrubbed Website** way: an 8-second architectural time-lapse is cut into **72 WebP frames** and scrubbed on a pinned full-bleed `<canvas>` as you scroll from an empty urban lot to an illuminated 9-storey tower at blue hour — then extended into a full studio site (structural compare, systems ledger, 12 flip-card projects, beam & crane load lab, bid dialog, opt-in Web Audio).

| | |
|---|---|
| **Live preview** | https://w99gds.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/w99gds |
| **Folder** | `templates/kestrel-structural-frames/` |
| **Stack** | React 18.3 + Vite 5.4 · self-hosted WOFF2 · zero runtime dependencies beyond React |
| **Hero architecture** | Oversized top-band type (`KESTREL · 72`) over a full-bleed stage + bottom 4-cell editorial bar + ticker (non-split; no left-text/right-image hero) |
| **Palette** | Asphalt Charcoal `#0E1116` (60%) · Blueprint Concrete `#F3F5F8` (30%) · Crane Safety Amber `#F97316` + Structural Cyan `#38BDF8` (10%) |
| **Type** | Archivo Black (display) · Space Grotesk (body) · IBM Plex Mono (telemetry) — latin WOFF2 inlined as data URIs |
| **Frames** | 72 × `960×540` WebP, `frame_001.webp … frame_072.webp`, 2,374,114 bytes (2.37 MB / 2.26 MiB), avg 32.97 KB |
| **Theme** | Industrial structural · blueprint modernism for a steel / concrete / civil contractor |

---

## 1. The Video → Image Frames → Scroll-Scrubbed Canvas pipeline

### 1.1 Source video

- File: `downloads/kestrel-timelapse.mp4` — `1280×720`, 24 fps, 8.04 s, H.264 + AAC, 5.99 MB.
- Generated with the `videos` shell command (AI video, one continuous time-lapse, no text, no watermark):

```bash
videos 'Locked-off architectural wide shot of an empty urban lot transforming smoothly in time-lapse:
excavation and concrete foundation, orange lattice tower crane assembling dark steel I-beam framing,
concrete floor plates rising story by story, and finishing as an illuminated 15-storey modern
glass-and-timber-accented tower at blue-hour twilight, crisp architectural photography, no text,
no watermarks.' --duration 8 --aspect-ratio 16:9 --out downloads/kestrel-timelapse.mp4
```

The generated tower reads as **9 storeys (ground + 8 glazed bands)** in the frames, so every line of site copy says **9-storey** — the prompt's "15-storey" wording was corrected to match what is actually on screen.

### 1.2 Frame extraction (ffmpeg → WebP)

```bash
# 8.04 s × 9 fps ≈ 72 frames; width 960 (960×540, 16:9)
ffmpeg -y -i downloads/kestrel-timelapse.mp4 \
  -vf "fps=9,scale=960:-2" \
  -c:v libwebp -quality 50 -compression_level 6 \
  public/frames/frame_%03d.webp
```

Why these settings:

- **`fps=9`** turns the 8-second clip into exactly 72 frames — 72 samples of scroll across a 420vh track (one frame every ~6vh, which still feels like continuous motion at 60 fps interpolation).
- **`scale=960:-2`** keeps the 16:9 ratio at 960×540. The canvas upscales ~1.5× on a 1440px desktop, so 960 is the smallest width that stays crisp behind type and scrims.
- **`-quality 50 -compression_level 6`** is the QA sweet spot: the earlier q30 set showed visible 8×8 blocking in the blue-hour sky and curtain-wall mullions (block-boundary metric 2.03 vs 1.12 at q50, PSNR 31.9 → 34.5 dB). Total size is 2.37 MB; CodeSandbox Define API accepted it cleanly (3.58 MB JSON body). No pre-blur is applied (pre-blur softened cables and roof edges).

### 1.3 Frame-by-frame QA fixes (applied on the lossless source frames before the q50 encode)

A dedicated 72-frame audit (`kestrel-structural-work/qa-report.md`) checked every frame against the lossless source PNGs (motion MAD, PSNR, 2–3× zooms, 8×8 block metric). Five fixes were applied to `qa-ref/ref_XXX.png` with numpy/PIL, then all 72 frames were re-encoded at q50:

| Frame | Finding | Fix applied |
|---|---|---|
| **50** | One-frame dark blob + vertical halo in the sky (~x 836, y 140) and a ghost crane jib | Sky patch from frame 51 over `x 795–890, y 55–225` with per-channel brightness offset (+0.5, +0.6, −0.1) and an 18 px smoothstep feather |
| **56 / 57** | Crane mast dissolves into black smoke (56) / double-exposure ghost jib (57) | Cross-dissolve 55→58: `56 = 0.50·f55 + 0.50·f58`, `57 = 0.25·f55 + 0.75·f58` — reads as a clean crane-dismantle fade |
| **32** | One-frame orange spark burst from the glint on the steel | `0.5·f31 + 0.5·f33` |
| **04** | Melted/smeared excavators & trucks | `0.5·f03 + 0.5·f05` |
| **15** | Hard scene cut (camera jump, MAD 44.3 at 19.7% scroll) | 72 frames kept. Chapter 01→02 boundary moved to **20% (frame 15)** and a **2-frame canvas cross-dissolve spans frames 14→15** (progress 18.3%→19.7%): eased alpha blend + a subtle 0.34 dark editorial dip at mid-dissolve |

All 72 frames stay intact: 72 files, 960×540, non-empty (26.4–37.5 KB), `frame_001.webp … frame_072.webp` in `public/frames/`.

### 1.4 How the frames reach the deployed site (text-only CodeSandbox Define API)

CodeSandbox's Define API stores **text only** (no binary assets). So:

1. `public/frames/frame_001…072.webp` is the canonical extracted folder (kept in the repo for reuse in any stack).
2. `src/assets/frames/frame_001…072.webp` is a byte-identical copy that Vite can import.
3. `src/data/framesInline.js` (auto-generated) imports all 72 and exports `FRAME_URLS`. Vite is configured with `assetsInlineLimit: 100000000`, so each WebP becomes `data:image/webp;base64,…` — 72 data URIs in one **async chunk** `assets/frames-<hash>.js` (~3.17 MB) because `ScrollFrameStage` loads `framesInline.js` with a dynamic `import()`.
4. `vite.config.js` also pins `base: './'`, `cssCodeSplit: false` (one CSS bundle with the three WOFF2 families inlined as data URIs), `manualChunks` for the frames chunk, and `sandbox.config.json = {"template":"static"}`.
5. `dist/` is therefore text-only (5 files in the deployed sandbox: `index.html`, `assets/style-*.css`, `assets/index-*.js`, `assets/frames-*.js`, `sandbox.config.json`). The `dist/frames/` binaries copied from `public/` are skipped by the deploy script.

### 1.5 Canvas draw & preload mechanics (`src/components/ScrollFrameStage.jsx`)

- **Track**: `<section id="timeline">` is `420vh` tall (inline style `height: 420vh`); inside it `.stage-sticky` is `position: sticky; top: 0; height: 100vh; overflow: hidden`.
- **Progress**: `progress = clamp(-track.getBoundingClientRect().top / (track.offsetHeight - innerHeight), 0, 1)` — 0 at the top of the page, 1 when the track's last viewport ends on the compare section.
- **Frame index**: `frame = round(progress × 71) + 1` → `FRAME 01 / 72` … `FRAME 72 / 72`; percentage = `round(progress × 100)`.
- **rAF interpolation**: the canvas follows `d.p += (target − d.p) × 0.28` each `requestAnimationFrame` (snaps within 0.0006) so the film glides between frames; the HUD counter, percentage, progress rail and chapter state follow the scroll target immediately so they never lag on slow devices.
- **Preload order**: the async frames chunk is imported once; keyframes `1, 9, 18, 27, 36, 45, 54, 63, 72` load first in parallel, then the remaining 63 in batches of 8. Each `img.onload` marks the frame ready, bumps the telemetry (`FRAMES 06/72` … `FRAMES 72/72` + thin progress bar + `LOADING` → `READY`) and redraws. No explicit `img.decode()` call: `onload` + `drawImage` avoids a headless-Chromium decoder crash when many large data-URI WebPs decode concurrently.
- **Fallback**: if the target frame is not loaded yet, `drawFrame` scans outward for the nearest loaded index and draws that — never a blank flash.
- **Cover math + DPR**: canvas backing store = `clientWidth × min(devicePixelRatio, 2)`; `scale = max(w/960, h/540)`, centred crop, `imageSmoothingQuality = 'high'`. A `ResizeObserver` + resize listener redraws the current frame crisp after any viewport/DPR change.
- **Chapters** (`CHAPTERS` in `src/data/site.js`):
  - **01 Site & Steel** — 0–19% (frames 1–14), "We engineer, lift and frame the structures that hold cities up." + stats `38 caissons · 6,400 m³ · ±0 mm datum`
  - **02 Crane & Core** — 20–52% (frames 15–38), "From an empty lot to a 9-storey tower." + chips `640 t/day · HEB 220 · C40/50`
  - **03 Curtain Wall** — 53–78% (frames 39–57), "Millimetre tolerance. Forty-metre wind load." + chips `±1.5 mm tolerance · 2.4 kN/m² wind load · 1,840 panels`
  - **04 Illuminated Tower** — 79–100% (frames 58–72), "Framed in 414 days. Lit for the next fifty years." + stats `9 storeys · 42,000 m² · 3,200 t · 414 days` + CTAs *Explore specs ↓* (scrolls to the ledger) and *Request a structural bid* (opens the dialog)
- **Cross-dissolve**: inside `drawFrame(idx, fpos)`, when `fpos ∈ [13, 14)` (frames 14→15) both frames are painted: frame 14 at alpha 1, frame 15 at alpha `smoothstep(t)`, then a `rgba(10,13,18, 0.34·sin(πt))` veil. The loop redraws every rAF inside the window. Chapter 02 begins at 20%, right after the cut.
- **HUD & chapter jump bar**: 4 chapter pills (`aria-pressed`, click → smooth scroll to chapter start; reduced motion → static keyframe), live `FRAME XX / 72`, `%`, `▶ Play / || Pause` auto-scrub (one full pass ≈ 22 s, stops at 100%, pauses on manual scrub or pill jump), manual native range input (`min=1 max=72`, React controlled via `onChange`), and a 2px progress rail above the editorial bar.
- **Cursor-responsive 3D parallax** (normal scroll mode): full-stage `pointermove` normalises cursor position to −1…+1 and lerps at 0.08/frame; per rAF the three foreground layers are transformed (only written when the string changes):
  - `<canvas>`: `perspective(1300px) translate3d(∓16px, ∓10px, 0) rotateX(±1.9°) rotateY(∓2.4°) scale(1.075)` — the full-bleed time-lapse pans and tilts like a plate behind glass.
  - rembg crane-hook cutout: `rotateX(∓11°) rotateY(±15°)` plus scroll travel (`+20px` X, `−28px` Y across the timeline).
  - HEB 220 blueprint schematic: `translate3d(∓10px, ∓8px − 16px·progress, 0) rotateX(±5°) rotateY(±8°)`.
- **`prefers-reduced-motion: reduce`**: the track collapses to a normal 100vh still stage and the rAF loop never starts. Chapter pills and the range input switch between **crisp static keyframes per chapter**: frame **12** (chapter 01), **32** (02), **54** (03), **72** (04). No Play button (`STATIC KEYFRAMES` note instead), all transforms pinned to `none`, ticker/transitions/animations off. Cards flip without rotation (front/back swap statically). The hook/blueprint/canvas never respond to pointer.

### 1.6 Hero foreground cutout & blueprint callout

- **Crane-hook cutout**: Pexels `#29224565` ("Yellow industrial crane hook in a factory setting", fetched with `&fm=jpg`), segmented with `rembg` (`isnet-general-use`, `post_process_mask=True`), cropped to the alpha bounding box (442×890), exported as `src/assets/hook.webp` (30.9 KB, q88). Vite inlines it as a data URI; it floats at right with `drop-shadow` and the pointer tilt above.
- **HEB 220 blueprint SVG**: hand-authored inline schematic (`src/components/ScrollFrameStage.jsx`): I-section outline scaled to h 220 / b 220 / tf 16 / tw 9.5 with dimension lines, leader arrow in amber, mono labels `h = 220 mm`, `b = 220 mm`, `tf 16`, `tw 9.5`, caption `HEB 220 — S355 · A = 9,100 mm² · Iy = 8,091 cm⁴` in a cyan-bordered glass panel.
- **Wordmark**: `KESTREL` in Archivo Black solid concrete, amber square-dot separator, `72` as cyan outline (`-webkit-text-stroke`). Editorial bar cells: `DISCIPLINE — STEEL · CONCRETE · CIVIL` / `FLAGSHIP — MERIDIAN WHARF · 9 STOREYS` / `FRAME SYSTEM — HEB 220 · S355` / `LIFT LOG — 72 FRAMES · 640 T/DAY`. Ticker: `STEEL STRUCTURES ◆ CONCRETE ◆ CIVIL ◆ CURTAIN WALL ◆ DEEP CAISSONS ◆ TOWER CRANES ◆ POST-TENSIONED SLABS ◆ EARTHWORKS`.

---

## 2. Sections below the scroll stage

### 02 · Voronoi Crack-Seam Structural Compare (`#compare`, light)

- Two real Pexels photos: bare steel lattice `#32239084` (left) vs completed glazed curtain wall `#19336094` (right, clipped on top).
- The seam is a **25-point jittered Voronoi-style crack** (`JITTER` array, ±3.4% offsets); the glass layer's `clip-path: polygon()` is rebuilt from the seam position on every change, with a double SVG polyline (amber 2px + concrete dashed 0.8px) and a diamond-crack handle.
- Interaction: `role="slider"` with `aria-valuemin/max/now/valuetext`; pointer drag with pointer capture + `touch-action: none`; keyboard `ArrowLeft/Right/Up/Down` (±4%, Shift ±10%), `Home`/`End`; readout `SEAM 50% · 920 / 1,840 PANELS`. Telemetry row beneath: frame system, facade system, envelope limit.

### 03 · 7-Row Structural Systems & Project Ledger (`#systems`, dark)

Single-open accordion (`aria-expanded`, `aria-controls`, `role="region"`), first row open by default, each panel pairs a Pexels photo (3:2 crop, caption with photo ID) with body copy, 4 spec cells and a `USED ON — …` line:

1. HEB 220 Primary Steel Frame — S355 · 3,200 t — Pexels `#31197870`
2. Post-Tensioned Floor Slabs — C40/50 · 180 mm — `#37733181`
3. Unitized Curtain Wall — ±1.5 mm · 2.4 kN/m² — `#34376921`
4. Deep Caisson Foundations — 38 caissons · 24 m — `#19408681`
5. Tower Crane & Heavy Lift — 64 m jib · 12 t max — `#5504388`
6. Long-Span Bridge Deck — 58 m span · 4 girders — `#38933029`
7. Site Earthworks & Excavation — 6,400 m³ cut — `#37393680`

### 04 · 12 3D-Flip Engineering & Project Cards (`#projects`, light)

- 12 cards, 3 per family: **Steel** (K1 Meridian Wharf Tower, K2 Foundry Yard Long-Span Roof, K3 Crane 04 Lift Study), **Concrete** (C1 Northbank Core & Slabs, C2 Caisson Field 09, C3 PT Slab Deck), **Civil** (V1 Calder River Crossing, V2 Eastline Underpass, V3 Basin Street Earthworks), **Facades** (F1 Quay Light Veil, F2 Halo Tower Glazing, F3 Meridian Facade Handover).
- Filter tabs `All 12 / Steel 3 / Concrete 3 / Civil 3 / Facades 3` (`aria-pressed`), search across code, title, family, location, year and tags, live `SHOWING nn / 12` count (`aria-live`), empty state with **Reset filters** button.
- Cards are real 3D flips: `perspective: 1400px`, `preserve-3d`, `backface-visibility: hidden`, hover flip on fine pointers, click `SPECS +` toggles `.is-flipped` (persistent; front/back tabIndex and `aria-hidden` swap), back face in charcoal with amber/cyan telemetry, 3 stats and tags. Under reduced motion the faces swap without rotation.

### 05 · Interactive Beam & Crane Load Lab (`#lab`, dark)

Live sizing implemented in `src/lib/beam.js` (EN 10365 HEB properties, E = 210,000 N/mm², tributary width 6.0 m, serviceability L/300, simply supported beam):

- Inputs: **Span** 4–24 m (step 0.5, default 5.5), **Floor load** 2–12 kN/m² (step 0.5, default 4), **Storey count** 1–20 (default 8), **Steel grade** S275 / S355 / S460 (default S355). Every input has a range slider plus a synced numeric field (or select).
- Equations: `q = floorLoad × 6 m`; `M = qL²/8`; `δ = 5qL⁴ / (384·E·I)`; limit `L/300`; `M_Rd = W_el · f_y`; the smallest HEB 160→600 passing **both** bending and deflection is recommended.
- Default result: **HEB 220 · PASS**, M = 91 kN·m, δ = 16.8 mm (limit 18 mm), utilisation 92% (bending 35% · deflection 92%), pick weight 1.19 t (two beams + 0.4 t rigging), lift height 28.8 m, crane SWL 10.4 t, total steel to lift 228 t (192 lifts). Overload example (span 24 m, load 12 kN/m²) returns `> HEB 600 · REDESIGN`.
- Crane schedule: pick = `(mass × span × 2)/1000 + 0.4 t`, lift height = `storeys × 3.6 m`, SWL = `12 t × (1 − H/220)`, total tonnage = `pick × storeys × 24 bays`. A `PICK CHECK` tile reports `WITHIN CHART` / `OVER SWL`.
- SVG load diagram: 13 distributed-load arrows, beam deflection curve (red when failing), supports, span dimension, mid-span deflection callout, and an I-section silhouette scaled to the recommended section depth/width.
- **4 lighting presets** (`Daylight`, `Overcast`, `Blue Hour`, `Site Amber`) re-theme the diagram panel through CSS custom properties (`--lab-bg / --lab-ink / --lab-soft / --lab-beam / --lab-accent / --lab-grid`).
- Copy notes it is *indicative concept sizing only* — every bid gets a chartered engineer's check.

### Bid & Structural Consultation `<dialog>`

- Native `<dialog>` opened with `showModal()` from the header, chapter 04 CTA, drawer and footer; closes on ✕, Cancel, Escape, backdrop click; focus moves to the first field.
- Fields: full name*, company, work email*, phone, project type* (Steel frame / Concrete core & slabs / Civil infrastructure / Curtain wall / facade / Full design & build), site city/postcode*, required start date*, budget range, site notes.
- Date validation: must be **at least 14 days from today** and **not a Sunday** (inline errors with `role="alert"` and `aria-invalid`; focus jumps to the first invalid field). Email regex + optional phone regex.
- Success: confirmation reference `KS-XXXXX` (5 chars from an unambiguous 32-char alphabet), receipt summary, *Submit another* and *Close*; reopening after a receipt gives a fresh form.

### Opt-in Web Audio (`src/hooks/useSiteAudio.js`)

Header toggle `SITE AUDIO OFF/ON` (and a drawer copy). Nothing is created before the click; each ON creates **one** `AudioContext` (55 Hz sine + 82.5 Hz detuned triangle → 190 Hz low-pass hum, plus a 4-second brown-noise loop → 420 Hz band-pass air bed, 0.08 Hz LFO swell, master exponentiating to 0.085). OFF calls `ctx.close()`; leaving the page closes it. Debug counters: `window.__kestrelAudio` (`running`/`closed`), `window.__kestrelAudioCount`.

### Header, drawer, footer

- Fixed header: brand, 5 numbered anchor links (`01 Timeline … 05 Load Lab`), audio toggle, amber *Request a bid*, burger below 1080px.
- Drawer: right slide-over with veil, focus moves in on open, Tab trap, Escape/veil/close-button closes and returns focus to the burger, body scroll lock, auto-closes on resize past 1080px, scrollable on short landscape screens.
- Footer: brand block, studio addresses, section links, colophon (8 s timelapse → 72 WebP frames, scroll-scrubbed canvas, React 18 + Vite, Pexels photography, rembg cutout).

---

## 3. Design system

| Token | Hex | Role |
|---|---|---|
| Asphalt Charcoal | `#0E1116` | 60% — page ground, stage, dark sections, card backs, dialog backdrop |
| Blueprint Concrete | `#F3F5F8` | 30% — light sections (compare, projects), display type on dark, dialog |
| Crane Safety Amber | `#F97316` | 10% — primary action, active pills, ticker, handles, highlights (`#C2410C` for amber text on light sections for AA contrast) |
| Structural Cyan | `#38BDF8` | 10% accent — telemetry, outline `72`, blueprint, links, audio-on state |
| Steel | `#8B95A5` | secondary labels |
| Line dark / light | `rgba(243,245,248,.14)` / `rgba(14,17,22,.14)` | hairlines, borders |

- **No warm cream, no terracotta, no pure black, no gradient buttons.** Cool charcoal + blueprint white + safety orange/cyan.
- **Type**: Archivo Black 400 for the wordmark/section titles/dialog title; Space Grotesk 600/500/400 for headlines, body, buttons; IBM Plex Mono 400/500/600 for every telemetry string, counter, label and code. All faces are latin WOFF2 data URIs in `src/fonts.css` (112.7 KB raw), warmed before React mounts (`document.fonts.load` in `main.jsx`) so the first paint uses final metrics — measured load CLS ≈ 0.0001.
- **Shape**: square corners on panels, inputs, cards, buttons (industrial / structural); pill radius reserved for chapter pills, filter tabs and the Play button.
- **Focus**: 2px cyan `:focus-visible` outline with offset; seam and dialog use amber outlines.

---

## 4. Real photography credits (Pexels, licence-free, pinned `&fm=jpg`)

All photos are real Pexels photographs requested with `?auto=compress&cs=tinysrgb&w=<w>&fm=jpg`. `&fm=jpg` is pinned because Pexels otherwise serves AVIF to Chromium, which can stall in headless paints.

| Pexels ID | Use | Title |
|---|---|---|
| 29224565 | Hero crane-hook cutout (rembg isnet-general-use) | Yellow industrial crane hook in a factory setting |
| 32239084 | Compare — bare frame | Industrial steel framework under blue sky |
| 19336094 | Compare — glazed facade | Close-up of a modern skyscraper facade |
| 31197870 | Ledger 01 — HEB 220 frame | Structural steel frame against clear sky |
| 37733181 | Ledger 02 — PT slabs | Worker on reinforced concrete foundation |
| 34376921 | Ledger 03 — unitized curtain wall | Modern glass facade of Milan skyscraper |
| 19408681 | Ledger 04 — deep caissons | Men building a foundation |
| 5504388 | Ledger 05 — tower crane | Yellow tower cranes |
| 38933029 | Ledger 06 — bridge deck | Large bridge construction at sunrise |
| 37393680 | Ledger 07 — earthworks | Excavator at construction site under blue sky |
| 10143241 | Project K1 | Tower cranes under night sky |
| 39485114 | Project K2 | Construction worker on high steel framework |
| 8272123 | Project K3 | Construction site with hydraulic crane on top |
| 29152268 | Project C1 | Industrial construction site with concrete columns |
| 36797579 | Project C2 | Construction site with covered foundations and rebar |
| 37733176 | Project C3 | Construction worker balancing on rebar grid foundation |
| 39855722 | Project V1 | Massive bridge under construction with cranes |
| 31241244 | Project V2 | Dramatic underpass view of modern concrete bridges |
| 36657008 | Project V3 | Excavator at construction site with earth mound |
| 18319367 | Project F1 | Corrugated glass facade of a modern skyscraper |
| 37320179 | Project F2 | Modern glass skyscraper against blue sky |
| 34362346 | Project F3 | Modern skyscraper architecture in Milan |

72 WebP timeline frames are our own generated media (`downloads/kestrel-timelapse.mp4` → 72 frames); no third-party footage is used.

---

## 5. Verification

Harness: `/workspace/kestrel-structural-frames-verify/verify.mjs` (Playwright 1.49, headless Chromium). Live results:

| Viewport / mode | Passed | Failed | Result file |
|---|---:|---:|---|
| Desktop `1440×900` | 107 | 0 | `verify-live-desktop.json` |
| Mobile `390×844` | 22 | 0 | `verify-live-mobile.json` |
| Landscape `844×390` | 13 | 0 | `verify-live-landscape.json` |
| Reduced motion `1440×900` | 13 | 0 | `verify-live-reduced.json` |
| **Total** | **155** | **0** | |

What the harness proves on the live `csb.app` URL:

- **All 72 WebP frames** are present in the deployed chunk (count 72), load sequentially with `naturalWidth > 0`, and decode as **960×540**.
- **Scroll scrubbing 0% → 25% → 50% → 75% → 100%** updates the `<canvas>` pixel checksum at every stop (5 distinct non-blank outputs) and the HUD readout shows `FRAME 01`, `19`, `37`, `54`, `72` / `72` with `00%`, `25%`, `50%`, `75%`, `100%`.
- **Chapter 01→02 boundary at 20%** (frame 15) with the 14→15 cross-dissolve active mid-way (`window.__kestrel.dissolve` ≈ 0.49 at 19.0%).
- **Chapter pills** jump to 0%, 20%, 53%, 79% and set `aria-pressed`; **manual range** sets frame 30 and frame 72; **Play** auto-scrubs forward and **Pause** stops it.
- **Pointermove** drives 3D transforms on the canvas stage, hook cutout and HEB 220 blueprint (all change between two cursor positions); under `prefers-reduced-motion` they stay `none`.
- **Hover-Delta**: hovering a project card changes its computed transform to `matrix3d(...)` (rotateY 180°).
- **Zero-CLS**: layout-shift total ≈ 0.0001 on load (fonts preloaded before mount, telemetry widths fixed).
- **0px horizontal overflow** at hero, compare, systems, projects, lab across all three viewports; **0 console/page errors** (CodeSandbox's one-time host `/api/v1/sandboxes/w99gds/phishing` gate noise is filtered — it is the preview host, not the app).
- Compare seam (drag to ~25%, keyboard Home/End/Arrow), ledger accordion (7 rows, open/close, Pexels `&fm=jpg` photo loaded), 12 project cards (filter 3/3/3/3, search, empty state + reset, all 12 photos loaded), load lab (default HEB 220, span/load/grade/storeys recompute, REDESIGN case, 4 presets), bid dialog (empty errors, past date → 14-day error, Sunday → Sunday error, valid → `KS-XXXXX`, Escape close, fresh form on reopen), audio (0 contexts before opt-in → 1 on → closed on off → exactly one more on second opt-in), footer, drawer (open, focus, Escape + focus return, link navigation, close button), mobile pill fit (all 4 visible in a 2×2 grid), landscape HUD fit and drawer scrolling.

Final live screenshots (captured from https://w99gds.csb.app/):

- `downloads/kestrel-structural-frames-live.png` — 1440×900 live hero / timeline stage at 0%
- `downloads/kestrel-structural-frames-systems.png` — 1440×900 live systems ledger (row 01 open)
- Extra live evidence: `kestrel-structural-frames-verify/shots/live-{compare,projects,lab,stage-50,mobile-hero,landscape-hero,dialog}.png`

Note on this container: headless Chromium's `/tmp` is a 128 MB tmpfs; running with `--disable-dev-shm-usage` writes shared memory there and crashes the renderer once 72 decoded frames are in flight. The harness sets `TMPDIR=/workspace/.chromium-tmp` so shared memory lands on disk. No app-level errors were observed in any run.

---

## 6. Cross-profession remix guide (how to swap the story while keeping the pipeline)

The pipeline is profession-agnostic. To make "Video → 72 Frames → Scroll Canvas" for another business:

1. **Write a new locked-off time-lapse prompt** — one camera, one continuous transformation, 8 s, 16:9, no text/watermark. Examples:
   - Dental clinic: *locked-off wide shot of an empty high-street unit becoming a lit, modern dental clinic in time-lapse: partition walls, treatment chairs, glass frontage, evening sign glow.*
   - Coffee roastery: *empty brick warehouse → roaster, green-bean sacks, bar, pendant lights, warm morning light.*
   - EV factory: *greenfield pad → robot cells, battery line, finished car rolling off at dawn.*
   - Film studio / theatre: *bare stage → truss rig, camera crane, lights coming up on set.*
   - Law chambers / library: *empty office floor → timber shelving, long table, glass meeting rooms, lamps at dusk.*
2. **Generate & extract**:
   ```bash
   videos '<prompt>' --duration 8 --aspect-ratio 16:9 --out downloads/<slug>.mp4
   ffmpeg -y -i downloads/<slug>.mp4 -vf "fps=9,scale=960:-2" -c:v libwebp -quality 50 -compression_level 6 public/frames/frame_%03d.webp
   ```
   Copy to `src/assets/frames/` and regenerate `src/data/framesInline.js` (72 imports). Keep the count at 72 unless you also update `FRAME_COUNT`, `KEYFRAMES` and chapter percentages.
3. **Audit the frames** like the QA pass: contact sheets (all 72), 1-frame artifact scan, check for hard camera cuts (ffmpeg `scene` score / MAD). If there is a cut at frame N, move the matching chapter boundary to `(N−1)/71` and set `DISSOLVE_FROM/TO` in `ScrollFrameStage.jsx` for a 2-frame cross-dissolve and dark dip; single-take videos need no dissolve.
4. **Rewrite story data** in `src/data/site.js`: `CHAPTERS` (4 beats: before / build / detail / completion) with title, body, stats or chips; `EDITORIAL_CELLS` (4 bottom bar cells); `TICKER_ITEMS`; `COMPARE` (two real states + labels); 7 `SYSTEMS` rows; 12 `PROJECTS` cards in 4 families; `PEXELS_CREDITS`.
5. **Swap palette & type**: edit the tokens at the top of `src/styles/main.css` (`--charcoal`, `--concrete`, `--amber`, `--cyan`, `--amber-ink`) and the three family names in `src/fonts.css`/`main.jsx` (keep WOFF2 inlined; keep the font pre-warm). Avoid warm cream/terracotta defaults.
6. **Swap foreground cutout & schematic**: pick a clean real Pexels subject on a plain background, run `rembg` (`isnet-general-use`), export WebP (≈30–60 KB) as `src/assets/hook.webp`; redraw the inline SVG schematic for the new trade (e.g., a tooth implant cross-section, espresso portafilter geometry, robot-cell envelope) and update the caption.
7. **Re-purpose the lab & dialog**: `src/lib/beam.js` can be replaced by any live calculator (roast curve, clinic chair utilisation, acoustics RT60, extraction CFM) keeping the same SVG/readout layout; dialog fields/labels live in `BidDialog.jsx`.
8. **Rebuild & verify**: `npm run build` → deploy with the Define API script (skip binary `frames/`) → re-run `verify.mjs` against the new URL, updating the chapter/frame expectations to the new frame count.

---

## 7. Project structure

```
templates/kestrel-structural-frames/
  index.html                  single entry (title, meta, data-URI K favicon)
  package.json                react 18.3 · react-dom 18.3 · vite 5.4 · @vitejs/plugin-react
  vite.config.js              base './', assetsInlineLimit 1e8, frames manualChunk, cssCodeSplit false
  sandbox.config.json         {"template":"static"}
  public/frames/              frame_001.webp … frame_072.webp (canonical 72 frames, 960×540)
  src/
    main.jsx                  pre-warms the three fonts, then mounts <App/>
    App.jsx                   section order + bid dialog + audio state
    fonts.css                 Archivo Black / Space Grotesk / IBM Plex Mono WOFF2 data URIs
    styles/main.css           tokens, stage, sections, dialog, footer, responsive, reduced-motion
    assets/
      hook.webp               rembg crane-hook cutout (data-URI inlined at build)
      frames/frame_001…072.webp   identical copy imported for inlining
    data/site.js              chapters, editorial cells, ticker, compare, 7 systems, 12 projects, Pexels credits
    data/framesInline.js      auto-generated 72 imports → FRAME_URLS
    lib/beam.js               EN 10365 HEB table + designBeam() + crane schedule
    hooks/useReducedMotion.js matchMedia listener
    hooks/useSiteAudio.js     opt-in single-AudioContext ambience
    components/
      Header.jsx              nav, audio toggle, bid button, burger + focus-trapped drawer
      ScrollFrameStage.jsx    420vh track, sticky canvas, preloader, dissolve, HUD, pointer parallax
      CompareSeam.jsx         jittered crack-seam slider (drag + keyboard)
      SystemsLedger.jsx       7-row accordion ledger
      ProjectsGrid.jsx        filters, search, empty state, 12 3D flip cards
      LoadLab.jsx             live inputs, SVG load diagram, 4 presets, 8 result tiles
      BidDialog.jsx           native <dialog> form validation → KS-XXXXX receipt
      Footer.jsx              studio columns + colophon
  README.md                   this file
```

External working files (not part of the deploy): `kestrel-structural-work/` (source video, QA frames/sheets, fix previews, `qa-report.md`), `kestrel-structural-frames-verify/` (`verify.mjs`, `deploy.py`, live screenshots, result JSONs), `downloads/kestrel-timelapse.mp4`.

## 8. Commands

```bash
# inside templates/kestrel-structural-frames
PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
npm run dev        # local dev server
npm run build      # dist/ (text-only: html + css + index js + frames chunk)
npm run preview    # serve dist

# deploy dist to CodeSandbox Define API (static sandbox)
python3 /workspace/kestrel-structural-frames-verify/deploy.py

# full Playwright harness (local dist server or live csb.app)
cd /workspace/kestrel-structural-frames-verify
./run.sh verify.mjs                                         # local http://127.0.0.1:8971
BASE=https://w99gds.csb.app ./runbase.sh verify.mjs         # live
```

---

## 9. Searchable keywords & typo aliases

> Use this block so a site search finds Kestrel Structural even through misspellings.

**Name & identity:** Kestrel Structural, Kestrel, KESTREL · 72, Kestrel 72, Meridian Wharf, HEB 220, S355, C40/50, structural engineering studio, steel frame contractor, concrete frame contractor, civil engineering, curtain wall, deep caissons, tower crane, post-tensioned slabs, earthworks, bridge deck, blue-hour tower, construction time-lapse.

**Pipeline & tech:** video to frames, video-to-frames, video to image frames, video frames scroll, scroll scrubbed video, scroll-scrubbed canvas, scroll scrubbing website, scroll driven animation, scroll animation, scroll animations, scroll website, scroll timeline, canvas scroll animation, scroll scrubbing, 72 frames, 72 WebP frames, ffmpeg webp frames, ffmpeg fps extract frames, React scroll canvas, React 18 Vite template, vite react template, self-hosted fonts, WOFF2 data URI, rembg cutout, transparent png cutout, rembg isnet-general-use, Pexels real photography, Pexels fm=jpg, Three.js alternative, 2D canvas cover math, DPR aware canvas, rAF interpolation, prefers-reduced-motion, static keyframes, ease dissolve, cross-dissolve, 3D flip cards, voronoi crack seam, before after slider, load calculator, beam deflection calculator, HEB section table, crane lift plan, Web Audio ambience, opt-in audio, CodeSandbox Define API, csb.app static deploy, static template.

**Profession & look:** construction website, construction company website, construction template, structural engineer website, structural engineering website, civil engineer website, steel fabricator website, building contractor website, engineering firm website, 3d building, 3d building scroll, 3d tower, skyscraper time lapse, building timelapse website, architecture construction site, industrial dark website, blueprint aesthetic, blueprint grid, safety orange black website, cool dark palette, non-split hero, oversized wordmark hero, editorial bottom bar, ticker marquee, monospace telemetry HUD, construction portfolio, engineering portfolio.

**Common typos & aliases (typo-tolerant search):** kestral, kestrel structual, kestrell, kestrel-structural, kestrel structural frames, kestrel72, kestrel 72 template, constuction website, consturction, constructoin, construction websit, construction webiste, structral engineering, structual, structur engineering, enginering, engeneering, civil engeneer, scrol animation, scroll anmation, scroll scrubed, scroll scrubbed canvas website, video to frams, video to frame, frames to canvas, frams, canvas scrol, 3d flip card website, voronoi seam, compair slider, before-after compare, beem calculator, beam calculater, HEB220, HEB-220, heb 220 section, S 355 steel, curtainwall, curtain-wall, caisson fundations, tower crain, tower cranes website, post tensioned slab, posttensioned, time lapse website, timelapse scroll website, one page scroll animation, gsap alternative scroll, no library scroll animation, vanilla canvas scroll, webp frames website, lightweight scroll video alternative, video scrubbing without video tag, scroll video without mp4.

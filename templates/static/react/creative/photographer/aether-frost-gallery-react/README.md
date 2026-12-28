# ❄️ Aether & Frost · Winter Light · Scroll-Reactive Z-Depth 3D Winter Gallery (React 18 + Three.js)

**Category: Personal Portfolio / Fine-Art Winter Photographer** · **Template ID:** `aether-frost-gallery-react`

**Aether & Frost** is a calm, museum-quiet portfolio for a fine-art winter photographer. The opening view holds only a small wordmark, one `Index` link, a full-bleed Three.js corridor of floating photographs that recede in Z depth, the display title *Winter Light*, and a minimal `Scroll` line. Scrolling glides the camera down the corridor; each photograph carries its own mood palette that crossfades the GLSL background as it nears focus, and scroll velocity makes the plates tilt and breathe. Clicking any plate opens its right-hand monograph sheet. Below the corridor sit the Selected Series ledger, Exhibitions & Prints, a short About note and a validated Print Inquiry dialog.

The depth-corridor, velocity signal and mood-shader idea follow Houmahani Kane's Codrops tutorial *Building a Scroll-Reactive 3D Gallery with Three.js, Velocity, and Mood-Based Backgrounds* (9 March 2026): https://tympanus.net/codrops/2026/03/09/building-a-scroll-reactive-3d-gallery-with-three-js-velocity-and-mood-based-backgrounds/ . Every line of code, the shaders, the fan geometry, the palette, the six photographs, the interfaces and the copy were built fresh for this template; nothing from the tutorial's demo assets, flower imagery, labels or code was reused.

| | |
|---|---|
| **Live preview** | **https://zl2k7m.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/zl2k7m |
| **Sandbox ID** | `zl2k7m`, create-only static sandbox, **4 files / 2,186,786 chars** (`index.html` 1,610 · `assets/index-BXpmB2iI.js` 1,885,836 · `assets/style-qc0YLjki.css` 299,319 · `sandbox.config.json` 21) |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · Three.js 0.170.0 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (5 files, 1,604 lines) · five self-hosted WOFF2 faces as data URIs · six WebP winter photographs as data URIs · **zero network requests at runtime** |
| **Source folder** | `templates/aether-frost-gallery-react/` (27 files incl. README, generated `fonts.css`, generated `data/photos.js`; 3,679 hand-written lines incl. HTML/config/CSS/JS) |
| **Build** | `npm install && npm run build` → `dist/` (1 JS + 1 CSS bundle, `base: './'`) |
| **Asset pipeline** | `aether-work/build_assets.py` (WOFF2 subsets + six WebP photos → `src/fonts.css` + `src/data/photos.js`) |
| **Verification harness** | `aether-frost-verify/` · `verify.mjs`, `deploy.py`, `deliver-shots.mjs`, `peek.mjs`, `sweep.mjs`, `run.sh`; reports `verify-{local,live}-{desktop,mobile,landscape,reduced}.json` |
| **Local checks** | **239 / 239 PASS** · `1440×900` (69) · `390×844` (56) · `844×390` (58) · `prefers-reduced-motion` (56) · **0 failed · 0 app errors · 0 px overflow · max CLS 0.0001** |
| **Live checks** | **238 / 238 PASS** on **https://zl2k7m.csb.app/** · same four profiles (the desktop-only `?webgl=off` fallback extra is local only) · **max CLS 0.0001** |
| **Delivery screenshots** | `downloads/aether-frost-gallery-live.png` (1440×900 live hero) · `downloads/aether-frost-gallery-sheet.png` (1440×900 live monograph sheet over Selected Series) |
| **Archive** | **No `.zip` produced** (per brief). `effects-shelf/` untouched. |

---

## 1 · Search terms & typo aliases (for the template finder)

**Primary keywords:** aether & frost · aether and frost · winter light · fine-art winter photographer · winter photographer portfolio · fine art photography portfolio · photographer personal portfolio · photo gallery website · winter gallery · 3d gallery website · scroll-reactive gallery · three.js gallery · webgl gallery · codrops depth gallery inspired · z-depth gallery · monograph sheet · print inquiry · print editions · snow photography portfolio · alpine photographer portfolio.

**Style & aesthetic:** cool polar slate · polar slate website · ice blue #142636 · slate violet #1A1728 · alpine teal #0F2426 · dusk indigo #111626 · chalk #EEF3F7 type · glacier #7DD3FC interaction accent · newsreader display serif · switzer grotesque · tinos italic accent · museum-quiet hero · radical restraint · anti-slop-HUD · no hero buttons · no KPI strips · no fake coordinates · floating photography plates · full-bleed 3d corridor · dark slate editorial portfolio · minimal gallery · quiet luxury photography template · new forms from the long winter.

**Layout / feature keywords:** 6 verified winter photographs · z-axis corridor · bounded camera corridor · smooth scroll damping · scroll velocity breathing · plate tilt on scroll · pointer parallax · scroll drift · mood palette per plate · GLSL gradient background · film grain shader · two-blob mood shader · click a plate opens monograph · clickable WebGL plates · keyboard arrow gallery · native `<dialog>` monograph · right-hand sheet · full-screen index drawer · selected series ledger · row hover photo preview · exhibitions & prints 2024 to 2026 · about note · validated print inquiry form · AF-26 reference number · localStorage draft · prefers-reduced-motion static frame · `?webgl=off` DOM fallback · self-hosted WOFF2 data URIs · zero CDN · static CodeSandbox deploy.

**Typo aliases & misspellings (tested search strings):**
`aether frost` · `aetherfrost` · `aether and forst` · `aether & forst` · `aether and frost` · `either and frost` · `ether and frost` · `aether n frost` · `aether-frost` · `aether frost gallery` · `aether frost portfolo` · `aether frost photography` · `winter light portfolo` · `winter light gallry` · `winter fotographer portfolio` · `winter photgrapher` · `fine art winter photograhpy` · `fine-art photgrapher` · `photgraphy portfolo template` · `photo galery website` · `3d galery` · `3d gallary` · `3d portfolo` · `z-depth galery` · `z depth gallery` · `scroll reactive galery` · `scroll reactive 3d gallry` · `threejs photgraphy portfolio` · `three js galery template` · `webgl photo galery` · `codrops depth galery` · `codrops 3d galery` · `depth gallery template` · `velosity shader background` · `mood shader galery` · `polar slate website` · `cool polar slate` · `ice blue and slate violet` · `alpine teal and dusk indigo` · `museum minimal portfolo` · `restrained hero portfolio` · `quiet gallery website` · `monograph dialog` · `print inquery` · `print inquiry dialog` · `AF-26 reference form` · `series ledger hover preview` · `react 18 vite 5 threejs template` · `codesandbox static react template` · `static csb.app gallery`.

---

## 2 · Brief → delivery map

| Brief line | Delivered |
|---|---|
| **Heap above the fold: quiet museum space.** Only small wordmark `Aether & Frost`, one quiet `INDEX` link, full-bleed 3D corridor, display title `Winter Light`, minimal `Scroll` line | `SiteHeader.jsx` (wordmark + `Index` button) and `Corridor.jsx` stage: `canvas`, veil, `h1` *Winter Light*, `p` *Scroll*, hover hint (empty at rest), SR live region. DOM assertions: 0 buttons/links/inputs inside `.corridor`; header has exactly 2 interactive elements; visible corridor text is `Winter Light` + `Scroll`; 0 HUD/KPI elements; 0 stat or coordinate patterns. Title + Scroll cue fade out (progress 0.015 → 0.058) as the camera leaves plate 01 so focused plates stay clean. |
| **ZERO hero CTAs, pills, control boxes, KPI strips, fake GPS/telemetry, HUD borders** | Verified at runtime in all four profiles. No glass cards, no badge walls, no counters, no coordinates. The only numbers in the hero are none; plate numbers (`01`…`06`) appear only on hover captions inside the corridor and inside the monograph sheet. |
| **Palette:** Cool Polar Slate `#0C131C`, Ice Blue `#142636`, Slate Violet `#1A1728`, Alpine Teal `#0F2426`, Dusk Indigo `#111626`; Chalk `#EEF3F7`; Glacier `#7DD3FC` active accent only while interacting | Tokens in `src/styles/tokens.css`. Per-plate mood triplets (bg + two soft blob tones) in `src/data/site.js`; the fragment shader blends them by camera depth: 01 Ice Blue `#142636`, 02 Slate Violet `#1A1728`, 03 Dusk Indigo `#111626`, 04 Alpine Teal `#0F2426`, 05 Ice Blue variant `#122333`, 06 Dusk Indigo variant `#121826`; renderer clear `#0C131C`. Screenshot corner sampling confirms the shift (hero `#0b1f2e/#051420` → violet stop `#131021/#0a0c1a` → indigo `#090f1f`). Glacier is used only for hover/active/focus states: hover caption, hover border, hovered row title, link underline, focus rings, confirmation reference, solid button hover. |
| **Fonts:** self-hosted WOFF2 data URIs only (`Switzer` or `Archivo` + `Newsreader` or `Tinos`); no Google Fonts, no Geist/Space Grotesk/Instrument Serif/JetBrains Mono | **Switzer** 400/500/600 (wordmark, labels, ledger, forms) · **Newsreader** variable 200 to 800 (display title, headings, plate titles, monologue copy) · **Tinos** italic 400 (one italic caption in About). All latin subsets as base64 data URIs in generated `src/fonts.css` (206,688 raw bytes → 277,081 chars). `document.fonts.check` probes all true; zero external font or CDN requests (harness counts network failures = 0). |
| **6 verified copyright-free real winter photographs (Pexels / Unsplash), HTTP 200 & naturalWidth > 0, bundled/inlined** | Six Pexels photographs (IDs + photographers in §12), each fetched from `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?...&w=1800&fm=jpg` with **HTTP 200** and `image/jpeg`, then re-encoded with PIL to WebP q84 (924,388 raw bytes → `src/data/photos.js` 1,233,633 chars). In browser: `canvas.dataset.textures === "6"` (all six `THREE.TextureLoader` loads fired), every ledger preview `<img>` `complete && naturalWidth > 0` (6/6), monograph image `1500×1000` etc., fallback stack 3/3 loaded. |
| **Floating Z-axis WebGL planes inside a smooth bounded camera corridor** | `src/lib/galleryStage.js`: six unit planes with photo texture + 1 px chalk `LineSegments` border + soft canvas-gradient shadow, z = `-i × 3.0`, camera FOV 36°, focus distance 2.7, start offset 4.25, end offset 2.55. Corridor section height `100vh + 560vh` (660vh = 5,940 px at 1440×900). Camera position clamped by construction to `[camEndZ, camStartZ]`; every plate is positioned relative to the smoothed progress; plates further down the corridor fan out to ±68% (left) / ±84% (right) of their depth plane's half-width until the camera approaches, then converge into focus. |
| **Scrolling glides the camera along −Z with smoothed velocity damping; scroll velocity stretches plate tilt / subtle breathing; per-plate mood pair crossfades background GLSL gradient** | Scroll progress → `progressTarget`; `progressCurrent` lerps with `1 − exp(−dt × 4.8)`; `scrollCur = progress × span`. Velocity = smoothed `d(scrollCur)/dt` (5.5/s smoothing, clamp ±9, dead-zone 0.02). Velocity feeds `rotation.x/y` tilt, scale breath (x +1.8%, y −0.6%), drift follow (4.2/s), and the shader's `uVelocity` brightness lift (+4.5%). Two-blob + grain `ShaderMaterial` on a clip-space quad rendered before the gallery with a cleared depth buffer; colours crossfade with `smoothstep` between consecutive focus depths. |
| **Clicking any plate opens a quiet right-hand `<dialog>` monograph sheet (full photo, location, camera notes, print edition inquiry trigger)** | `MonographDialog.jsx`: native `showModal()` dialog, 580 px wide, full height, hairline left border, matted photo (max-height 42vh so the notes stay in view), plate number, title, location · year, exposure note, 4-row spec table (Camera, Lens, Exposure, Edition), print edition block and `Inquire about this print` text link. Opens from a canvas click/tap, canvas Enter key, or any ledger row. Visible in `downloads/aether-frost-gallery-sheet.png`. |
| **Below the corridor: Selected Series ledger (6 rows with hover preview), Exhibitions & Prints list (2024 to 2026), concise About note, validated Print Inquiry `<dialog>` (`AF-26-XXXX`)** | `SeriesLedger.jsx` (6 row buttons; fixed floating photo preview following the pointer on fine pointers; all 6 previews load), `Exhibitions.jsx` (5 entries 2024 to 2026 + Editions note + inquiry link), `AboutNote.jsx` (3 paragraphs, 4-row facts table, italic caption), `InquiryDialog.jsx` (5 fields, inline errors, `aria-invalid`, live email re-validation, confirmation with `AF-26-XXXX` reference and `aether.inquiries` localStorage draft, Edit request round-trip, reset on reopen). |
| **Copy passed through `tools/design-skills/humanizer/SKILL.md` (zero em dashes, zero AI clichés)** | Every visible string reviewed (see §8). Zero em/en dashes in UI copy and in this README's prose; zero words from the humanizer overused-AI word list; no not-X-but-Y contrasts, no aphorism closers, no forced triads, no bold-label prose. |
| **Deep analytic, typo-tolerant README** | This file (§1 aliases, §2 map, §3 to §13). |
| **Playwright harness across 4 profiles: 0 errors, 0 px overflow, CLS < 0.02, hero restraint, dialog focus/Esc/backdrop, form validation, hover-delta** | `aether-frost-verify/verify.mjs`: 69 desktop / 56 mobile / 58 landscape / 56 reduced checks locally, all pass; 238/238 live. Full breakdown in §9. |
| **Deploy via CodeSandbox static Define API (create-only), re-run Playwright live** | `aether-frost-verify/deploy.py` built the 4-file static sandbox `zl2k7m` (POST 2,202,261 bytes). Live results in §9. |
| **Save live screenshots `downloads/aether-frost-gallery-live.png` and `downloads/aether-frost-gallery-sheet.png`, inspect both** | `deliver-shots.mjs` captured both from https://zl2k7m.csb.app/ at 1440×900 with the host “Open Sandbox” pill hidden (1,777,170 B and 283,578 B). Both inspected by image read: hero shows wordmark + INDEX + fan of photographs + title + Scroll; sheet shows monograph over the ledger. |
| **Do NOT edit `effects-shelf/`. Do NOT build a source `.zip`** | Both respected. |

---

## 3 · The 3D corridor (`src/lib/galleryStage.js`, 729 lines)

**Geometry in world units.** Six plates sit on `z = -i × 3.0` (`GAP = 3.0`). The perspective camera has `fov = 36°` and travels on the Z axis only: `camStartZ = 4.25` at corridor progress 0, `camEndZ = -(5 × 3.0) + 2.55 = -12.45` at progress 1, so the corridor span is 16.7 world units. Both ends are clamped in construction (progress is clamped 0..1, then `scrollCur = progress × span`), so the camera can never drift past plate 06 or behind plate 01.

**Plate sizing** is computed per resize from the visible frustum at the focus distance (`FOCUS_DIST = 2.7`, visible height ≈ 1.754 world units at FOV 36°): landscape plates take 82% of the visible width (94% on narrow phone viewports, capped at 86% of visible height); portrait plates take 46% of visible width on wide screens (86% on narrow) capped at 80% of visible height. 01 (3:2), 04 (3:2), 05 (16:9) and 06 (3:2) are landscape; 02 and 03 are portrait (2:3).

**Z-depth fan.** Plates after the opening frame sit toward the left/right edge of *their own depth plane* while far from focus: `spreadX = side × sideFactor × (dist × tan(fov/2) × aspect) × spread`, where `spread = smoothstep(FOCUS_DIST + 0.2, FOCUS_DIST + 3.6, dist)` and `sideFactor` is 0.68 on the left and 0.84 on the right (0.60 / 0.72 on narrow viewports). Because the offset is expressed as a fraction of the half-width at that plate's current depth, the plate holds the same screen position as the camera glides, then slides smoothly into its focus composition (`layout.x`, `layout.y`, `layout.rot` from `site.js`). This is why the opening view shows plate 01 in the centre-right with plate 02 peeking at left, 03 at right, and deeper plates behind them, and why the corridor reads as depth immediately rather than one card on a flat background.

**Mood shader.** A 2×2 clip-space quad is drawn first with an orthographic camera; the gallery then renders with `autoClear = false` and a cleared depth buffer. Fragment shader (linear-light, `#include <colorspace_fragment>`): base mood colour → two drifting radial blobs (`smoothstep(0.62, 0.0, distance)` and `smoothstep(0.72, 0.0, distance)`, each mixed 30% toward the base) → gentle edge falloff (`mix(0.84, 1.03, edge)`) → velocity lift (`+abs(uVelocity) × 0.045`) → static fine grain (±0.007). Moods are `THREE.Color`s (sRGB hex → linear working space) and lerp between plate `i` and `i+1` using `smoothstep` of camera Z against the six focus depths `focusZ[i] = -3i + 2.7`.

**Scroll, smoothing, velocity, drift.** Passive scroll listener reads `-section.top / (section.height - innerHeight)`; clamp 0..1; `progressCurrent` follows with `1 − exp(−dt × 4.8)`; velocity is the smoothed derivative of `scrollCur` (`1 − exp(−dt × 5.5)`, clamped ±9 world/s, snapped to 0 under 0.02); drift follows velocity at 4.2/s. Delta time is capped at 0.2 s so the motion stays real-time even when frame rate drops (e.g. SwiftShader at ~5 fps). Pointer position is smoothed at 5/s for parallax.

**Per-plate frame maths.** Opacity = near-side fade-in `smoothstep(0.92, 1.85, dist)` × far fade `1 − smoothstep(10.5, 19.5, dist) × 0.74` × intro ramp (0.9 s). Brightness = `0.66 + 0.34 × focus + 0.1 × hover`. Border = chalk hairline at 0.2 + 0.18 focus + 0.55 hover, colour lerping to Glacier `#7DD3FC` on hover. Hover scale +2.4%. Tilt `rotation.x = pointerY × 0.028 + velN × 0.055`, `rotation.y = −pointerX × 0.034 − velN × 0.04`, plus scroll drift `+0.1 × drift` on Y and per-depth parallax (0.028 + 0.0035 × index).

**Interaction.** `pointermove` raycasts the six photo meshes (hit only when plate opacity > 0.32); hovering sets cursor `pointer`, updates the quiet bottom-right caption (`01 · Blue Hour, Lake Sils`) and brightens the border to Glacier. `pointerdown`/`pointerup` with < 10 px movement and < 700 ms triggers the monograph for the hit plate (works for mouse, touch tap and pen). Keyboard: the canvas is focusable (`role="application"`), ArrowRight / ArrowLeft scroll to the next / previous focus depth, Enter opens the focused plate’s monograph. A visually hidden `aria-live` region announces `Photograph 0i of 06. Title, Location.` as focus changes.

**Reduced motion.** When `prefers-reduced-motion: reduce` matches, the corridor section collapses to exactly `100vh`, the render loop never starts, the camera sits at the opening composition, `uTime` is 0, pointer/velocity/tilt are zero, and the canvas is drawn once (and again on resize or hover colour change). The title and Scroll cue remain; below-the-fold reveal blocks start visible; smooth scrolling is off. The first ledger row (or canvas click) still opens monographs.

**Fallback.** `createGalleryStage` throws if WebGL is unavailable; `Corridor.jsx` catches it and mounts a static DOM stack of three framed photographs (`corridor__fallback`), with the title, cue, header and full ledger still working. `?webgl=off` forces the same path and is tested in the desktop profile (3/3 images load, zero hero controls).

---

## 4 · Monograph sheet and Print Inquiry

**Monograph (`#monograph-dialog`).** Native `<dialog>` opened with `showModal()`. Fixed right: `x = 860`, `w = 580`, `h = 900` at 1440×900 (measured); full-width bottom-style sheet at ≤ 640 px. Layout: sticky bar (`Monograph · Plate 0N` + `Close`), scrollable body with title (`Newsreader` 300), location · year uppercase label, matted photo (flex centre, max-height 42vh, hairline frame), serif exposure note, four-row spec table, print edition block with `Inquire about this print`. Closes via Escape, the Close button, or a backdrop click; the hook `useFocusTrap` wraps Tab/Shift+Tab so focus never leaves the sheet (native dialog focus wraps to the browser chrome otherwise). Focus returns to the triggering row on close.

**Hand-off.** `Inquire about this print` closes the monograph and opens the inquiry dialog with the plate preselected (`#inquiry-print` value = plate id, e.g. `long-road`). Verified.

**Print Inquiry (`#inquiry-dialog`).** Centred native dialog, `min(600px, 100vw − 28px)`, max-height 88 to 90dvh. Fields: Name, Email, Photograph (6 plates + “Not sure yet”), Print size (30 × 45, 60 × 90, 90 × 135 cm, Not sure yet), Note (optional, 600 chars). Rules: name ≥ 2 trimmed chars; email `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`; photograph required. Empty submit flags inline errors with `data-error`, sets `aria-invalid="true"`, `aria-describedby`, `role="alert"` and moves focus to the first invalid field. Email re-validates on blur (`maya@` → “That email does not look right. Please check it.”) and clears live once valid. Valid submit produces a confirmation (`role="status"`, focus moved to the panel) with reference `AF-26-NNNN`, “Thank you, {name}.”, reply email, a summary table (Print, Size, Name, Email), `Edit request` (returns to the filled form, focuses Name) and `Close`. Drafts are stored in `localStorage` under `aether.inquiries` (last 20). Reopening resets the form. The form is client-side only and says so twice on screen; connect `handleSubmit` to a real endpoint before collecting live enquiries.

---

## 5 · Below the corridor, Index and footer

- **Selected Series (`#series`).** Eyebrow, large serif headline *Six photographs from the long winter.*, short lede, then six full-width row buttons (No. · Title · Location · Year) separated by hairlines. Hover or keyboard focus shifts the title 12 px and turns it Glacier; on fine pointers a fixed preview card follows the cursor (clamped to the viewport, hidden on touch/coarse pointers). The preview loads the row’s photograph; the harness hovers all six rows and confirms each preview image loads.
- **Exhibitions & Prints (`#exhibitions`).** Two-column spread: left eyebrow `2024 / 2026` + headline; right five hairline rows (year, title, venue · kind, dates) for 2024 to 2026 and an Editions note box with the print sizes, edition policy and `Inquire about a print` text link.
- **About (`#about`).** Left column: eyebrow, headline *Working in winter light.*, four-row facts table (Based, Working, Print sizes, Editions). Right column: serif lead paragraph, two body paragraphs, and one Tinos italic caption under a hairline.
- **Index sheet (`#index-sheet`).** Full-screen native dialog (`100vw × 100dvh`): header (wordmark + Close), four large serif nav links (`01 Winter Light`, `02 Selected Series`, `03 Exhibitions & Prints`, `04 About`), footer line `Prints · Editions of twelve · Oslo` + `Print Inquiry`. Tab is trapped, background scroll locked, Escape and Close close it, focus returns to the header `Index` button, nav links close the sheet and smooth-scroll to the section (verified landing at `top = 0` on `#series`).
- **Footer.** Wordmark, `Winter Light, 2024 to 2026. Fine-art winter photography, Oslo.`, `Back to top`, `Index`, `Print Inquiry`, and a legal line with © 2026 and the Pexels credit.
- **Scroll reveals.** Ten `[data-reveal]` blocks animate opacity + translateY only (no layout shift); harness walks all ten and confirms `is-in` and opacity 1.

---

## 6 · Design system, restraint and responsive rules

**Type scale.** Title `clamp(54px, 7.3vw, 116px)` at weight 300, line-height 0.94, letter-spacing −0.03em. Section titles `clamp(34px, 4.6vw, 60px)` at 400. Plate titles `clamp(22px, 2.4vw, 33px)`. Eyebrow 11 px Switzer 500, tracking 0.24em. Body 13 to 16 px Switzer. Ledger numbers 11 px tracking 0.18em. Everything is set in fluid clamps with no breakpoint-dependent font jumps.

**Spacing & line.** Gutter `clamp(20px, 4.4vw, 64px)`, max width 1280 px. Hairlines `rgba(238,243,247,0.14)`, soft `0.07`. Header 22 px padding at rest → 13 px + translucent `rgba(12,19,28,0.84)` + 14 px backdrop blur when `scrollY > 40`.

**Glacier accent discipline.** Glacier `#7DD3FC` appears only for: hover caption in the corridor, plate border on hover, row-title + number + year on hover/focus, link underline growth and text colour on hover, `:focus-visible` outlines, confirmation reference, solid button hover, active nav label hover. Resting state is 100% chalk/slate.

**Responsive.** Phone portrait (below 760 px): fan offsets tighten (0.60 left / 0.72 right, x layout scale 0.16, y scale 0.4), title `clamp(46px, 14.5vw, 76px)`, ledger rows stack title/place under the number, exhibition rows wrap dates, monograph and inquiry become full-width sheets, form fields go single-column. Landscape phone (`844×390`): title `clamp(34px, 6vw, 54px)` bottom 32 px, shorter cue, Index list scrolls inside its own `overflow-y: auto` container while still spanning exactly 844×390. Checked at 1440, 390 and 844 with 0 px horizontal overflow before and after every interaction.

**Accessibility.** Landmarks (`header`, `main`, `footer`, `nav`), one `h1`, section `h2`s, dialog `h2`s, skip link visible on focus, `aria-haspopup="dialog"` on ledger buttons, `aria-expanded`/`aria-controls` on Index, `aria-invalid`/`aria-describedby` + `role="alert"` on field errors, `role="status" aria-live="polite"` for focus announcements and confirmation, descriptive alts on all photographs, `:focus-visible` 1.5 px Glacier outlines, minimum 44 px tall controls in header and footer, 16 px inputs (no iOS zoom), dialog focus traps, `prefers-reduced-motion` path.

---

## 7 · Motion inventory

| Motion | Where | Driver | Reduced-motion behaviour |
|---|---|---|---|
| Opening fan + intro opacity | Corridor | 0.9 s intro ramp | No ramp, static frame |
| Camera glide along −Z | Corridor | scroll progress, 4.8/s damping | Disabled (100vh section) |
| Velocity tilt, breath, drift | Plates | smoothed scroll velocity + pointer | Zero |
| Mood crossfade + drifting blobs | GLSL background | camera Z between focus depths, 0.08 to 0.11 Hz | Frozen at `uTime = 0` |
| Pointer parallax | Plates | smoothed pointer XY | Zero |
| Title + Scroll fade | Corridor overlay | progress 0.015 → 0.058 | Title/cue stay visible |
| Cue line pulse | `corridor__cue::before` | 2.8 s keyframes | `animation: none` |
| Row title shift + preview fade | Ledger | CSS transitions | Colour-only transition |
| Dialog enter animations | Index / Monograph / Inquiry | 0.4 to 0.5 s CSS | Disabled |
| Scroll reveals | 10 blocks | IntersectionObserver | Start visible, no transform |

---

## 8 · Copy notes (humanizer pass)

All site copy was drafted against `tools/design-skills/humanizer/SKILL.md` v4.0.0 and edited where a tell appeared:

- **No staging contrasts.** Statements are direct: “Forty minutes after sunset the lake went flat and the far ridge turned the colour of slate.” No “not X but Y”, no “at its core”, no aphorism closers.
- **Concrete detail instead of adjectives.** Camera bodies, lenses, apertures, shutter speeds and ISO; eight kilometres of road along the ice; a cabin without power since morning; editions of twelve with two artist proofs; three named print sizes.
- **No forced triads or bold-label prose.** Lists only where the content is a list (facts table, specs table, exhibitions, nav). No bold lead-ins in paragraphs.
- **No sales language.** Words such as *breathtaking*, *stunning*, *nestled*, *vibrant*, *meticulous*, *seamless*, *showcase*, *elevate*, *curated* do not appear in the UI copy.
- **Zero em dashes or en dashes** in visible UI copy and in this README (checked by grep for em and en dash characters; separators use `·`, commas or periods).
- **Honest demo framing.** The confirmation and form notes say plainly that nothing is sent and the draft stays in the browser; the footer credits Pexels. Plate titles, locations, camera notes, exhibitions and the studio email are original fiction written for the template (see §12).

---

## 9 · Verification

**Harness:** `aether-frost-verify/verify.mjs` (Playwright, headless Chromium with `--enable-unsafe-swiftshader`). Profiles: `desktop` 1440×900 · `mobile` 390×844 (touch) · `landscape` 844×390 (touch) · `reduced` 1440×900 with `prefers-reduced-motion: reduce`. Local runs serve `dist/` through `aether-frost-verify/run.sh`; live runs set `LIVE=1 BASE=https://zl2k7m.csb.app`. CodeSandbox's own preview-host noise (HTTP 400 on the sandbox root + blocked CORS fetch to `codesandbox.io/api/v1/sandboxes/zl2k7m/phishing`) is filtered by URL/location; the app makes zero network requests after load.

### 9.1 Results

| Profile | Viewport | Local | Live (`zl2k7m.csb.app`) | CLS (local / live) | App errors | Overflow |
|---|---|---|---|---|---|---|
| Desktop | 1440×900 | **69 / 69** | **68 / 68** | 0.0000 / 0.0001 | 0 / 0 | 0 px |
| Mobile | 390×844 | **56 / 56** | **56 / 56** | 0.0000 / 0.0000 | 0 / 0 | 0 px |
| Landscape | 844×390 | **58 / 58** | **58 / 58** | 0.0000 / 0.0001 | 0 / 0 | 0 px |
| Reduced motion | 1440×900 | **56 / 56** | **56 / 56** | 0.0001 / 0.0001 | 0 / 0 | 0 px |
| **Total** | | **239 / 239** | **238 / 238** | **max 0.0001** | **0** | **0 px** |

JSON reports: `aether-frost-verify/verify-local-{desktop,mobile,landscape,reduced}.json` and `verify-live-{...}.json`. Shots: `aether-frost-verify/shots/{,live-}{profile}-*.png`.

### 9.2 What the checks cover

- **Boot & layout:** ready flag, reduced flag, stage = viewport height, corridor runway = 660vh (100vh in reduced), `scrollWidth − clientWidth ≤ 0` on html and body, CLS via buffered `layout-shift` observer, WebGL active with `data-textures="6"` and `data-ready="1"`, canvas covers the stage.
- **Hero restraint:** exact six stage children (`corridor__canvas`, `corridor__veil`, `corridor__title`, `corridor__cue`, `corridor__hover`, `sr-only`); 0 interactive elements inside `.corridor`; header = 2 interactive (wordmark + Index); visible hero text exactly `Winter Light` + `Scroll`; 0 stat/KPI/coordinate/HUD matches; title + cue fade check on return to top.
- **Typography:** title Newsreader 300 `rgb(238,243,247)`, wordmark Switzer, five `document.fonts.check` probes true, section headings Newsreader, italic accent Tinos.
- **3D hover & click:** hovering the canvas centre shows the caption `01 · Blue Hour, Lake Sils` with `opacity 1` and `cursor: pointer`; clicking the canvas opens the right-hand monograph with loaded photo, 4 specs, inquiry trigger, focus inside and scroll lock.
- **Corridor scroll:** desktop walks all six focus progress stops (0.0928, 0.2725, 0.4521, 0.6317, 0.8114, 0.9910) and reads the live region: each announces the right plate (`Photograph 0i of 06…`); mobile/landscape walk stops 1, 3 and 6. Cropped canvas screenshots differ between stops; returning to top restores plate 01 and title opacity 1.
- **Reduced motion:** cue animation `none`, title opacity 1, reveals visible, `scroll-behavior: auto`, corridor height = 100vh, two canvas captures 1.4 s apart are byte-identical (no animation loop), live region stays on plate 01 after scrolling.
- **Index sheet:** opens full-viewport with 4 links + inquiry, focus inside, scroll locked, 9 Tab presses stay inside, Escape closes and returns focus to `Index`, unlocks scroll; nav link lands on `#series` (top 0); Close button; Index → Print Inquiry hand-off with no preset.
- **Series ledger:** 6 rows, 5 exhibitions, 4 facts, 4 about paragraphs, footer; hovering all six rows shows the preview card (opacity ≥ 0.9) and every preview image loads; hover-delta on row title = colour `rgb(238,243,247)` → `rgb(125,211,252)` and transform `matrix(1,0,0,1,12,0)`.
- **Monograph:** opens for three different plates via ledger; title, loaded photo, ≥ 4 specs, inquiry button, focus inside, fits viewport; 8 Tab presses trapped; closes via Escape, Close button and backdrop click (Escape/Close on mobile where the sheet is full-width); right-hand geometry check (`x > half viewport`, full height); hand-off to inquiry with `print = long-road`.
- **Form validation:** preset open empty submit → 2 errors (name, email) + 2 `aria-invalid` + focus `name`; fresh open empty submit → 3 errors + 3 `aria-invalid` + focus `name`; `maya@` on blur → “does not look right”; valid email clears live; full submit → confirmation with `^AF-26-\d{4}$`, plate `Crown Snow, Kuusamo`, name/email echoed, focus in confirmation, 0 errors, fits, locked, localStorage entry with the same reference; `Edit request` returns to the preserved form and focuses Name; resubmit → Close button → unlocked; reopening resets the form; backdrop/Escape close.
- **Footer & hover-delta:** footer has Index + Print Inquiry + Pexels credit + © 2026; footer Index opens the sheet; hover-delta verified on wordmark, Index, exhibitions text-link, and the solid inquiry button (background `rgb(238,243,247)` → `rgb(125,211,252)`).
- **Reveals & final:** all 10 reveal blocks reach opacity 1; final CLS < 0.02; 0 px overflow after all interactions; scroll unlocked; zero console/page/network errors.
- **Fallback (desktop local only):** `?webgl=off` mounts 3 fallback images (all loaded), title visible, zero hero controls, no errors.

### 9.3 Known quirks (not app errors)

- First direct visit to `*.csb.app` shows CodeSandbox's one-time “Yes, proceed to preview” gate; the harness clicks through it. The injected “Open Sandbox” pill is host chrome and is hidden for the two deliverable screenshots.
- `scrollbar-gutter: stable` reserves the classic 15 px scrollbar, so `documentElement.scrollWidth` (1425) is smaller than `clientWidth` (1440); overflow is asserted as `scrollWidth − clientWidth ≤ 0`. Ring geometry and dialog rectangles are measured against the visible 1425 px layout viewport.
- Under SwiftShader, Chromium logs “GPU stall due to ReadPixels” console warnings when screenshots are taken; these are warnings (not errors) and originate in the headless GL driver, not the app. Error counts stay at 0.
- In this 4 GB shared container, several headless Chromium instances running at once can fail with `pthread_create`; the four profiles were run sequentially.

---

## 10 · File map & state flow

```
templates/aether-frost-gallery-react/
├── index.html                        meta, OG, inline SVG favicon (slate plate + chalk peak + glacier line)
├── package.json                      react 18.3.1 · react-dom 18.3.1 · three 0.170.0 · vite 5.4.21 · plugin-react 4.7.0
├── vite.config.js                    base './', react plugin, single CSS chunk, target es2019
├── sandbox.config.json               {"template":"static"} for csb.app static delivery
├── README.md                         this file
└── src/
    ├── main.jsx                      mounts App inside StrictMode; imports fonts + 5 stylesheets
    ├── App.jsx                       state: ready/stuck/indexOpen/monographId/inquiryOpen/presetPlate; scroll lock; reveals; hand-offs
    ├── fonts.css                     generated, 5 @font-face data URIs (277,081 chars)
    ├── data/
    │   ├── site.js                   BRAND, NAV, PLATES (moods, layouts, camera notes, editions), SERIES, EXHIBITIONS, PRINTS, ABOUT, INQUIRY_SIZES, FORM_COPY
    │   └── photos.js                 generated, six WebP data URIs + natural dimensions + Pexels credit (1,233,633 chars)
    ├── lib/
    │   └── galleryStage.js           Three.js stage: renderer, mood shader, 6 plates + fan, scroll/velocity smoothing, raycast hover/click, keyboard step, reduced static frame, dispose
    ├── hooks/
    │   ├── useReducedMotion.js       matchMedia('(prefers-reduced-motion: reduce)') listener
    │   └── useFocusTrap.js           Tab / Shift+Tab wrap inside an open native dialog
    ├── components/
    │   ├── SiteHeader.jsx            fixed wordmark + Index button, stuck state
    │   ├── Corridor.jsx              sticky stage, canvas lifecycle, fallback stack, title, cue, hover hint, live region
    │   ├── SeriesLedger.jsx          six row buttons + floating preview card
    │   ├── Exhibitions.jsx           five exhibition rows + editions note + inquiry link
    │   ├── AboutNote.jsx             facts table + prose + italic caption
    │   ├── SiteFooter.jsx            footer
    │   ├── IndexSheet.jsx            full-screen native dialog navigation
    │   ├── MonographDialog.jsx       right-hand native dialog plate monograph
    │   └── InquiryDialog.jsx         validated print inquiry + confirmation
    └── styles/
        ├── tokens.css                colour, type, layout tokens
        ├── base.css                  reset, header, text links, reveals, footer, reduced-motion global
        ├── hero.css                  corridor, stage, canvas, veil, title, cue, hover hint, fallback stack
        ├── sections.css              series ledger, preview, exhibitions, prints note, about
        └── dialogs.css               index sheet, monograph sheet, inquiry form + confirmation
```

**State flow**

```
scroll ──▶ galleryStage loop ──▶ progressTarget → progressCurrent (lerp) → camZ
                                      ├─▶ plates: opacity, brightness, tilt, breath, drift, fan spread
                                      ├─▶ mood uniforms: uBgColor / uBlob1 / uBlob2 crossfade
                                      ├─▶ uVelocity (shader lift), uTime (blobs)
                                      ├─▶ --hero-fade on .corridor (title + cue fade)
                                      └─▶ onFocus(id) → Corridor live region (aria-live)

canvas pointer/click ──▶ raycast ──▶ onHover(id) → caption | onSelect(id) → App.monographId
ledger row click ──▶ App.monographId ──▶ MonographDialog.showModal()
monograph "Inquire about this print" ──▶ monographId=null + presetPlate=id + inquiryOpen=true
Index nav ──▶ indexOpen=false → smooth scroll to section
Index/Footer "Print Inquiry" ──▶ inquiryOpen=true (no preset)
inquiry submit ──▶ validate → confirmation (AF-26-NNNN) + localStorage aether.inquiries
any dialog open ──▶ html.is-locked (overflow hidden, scrollbar gutter preserved)
```

---

## 11 · Customizing & redeploying

1. **Photographs.** Replace the six entries in `src/data/photos.js` (or drop six WebP/JPEG files into `aether-work/final/`, update the `PHOTO_FILES` list in `aether-work/build_assets.py`, and run `python3 aether-work/build_assets.py`). Data URIs keep the static deploy text-only. If you switch to hosted URLs, keep `&fm=jpg` on Pexels URLs and re-check `naturalWidth > 0`.
2. **Copy, titles, locations, camera notes, editions, moods.** Everything is in `src/data/site.js`: `PLATES[i]` holds `title`, `location`, `year`, `photo`, `aspect`, `alt`, `camera`, `lens`, `exposure`, `note`, `edition`, `sizes`, `mood` (`bg`, `blob1`, `blob2`), and `layout` (`x`, `y`, `rot`). Keep `aspect` equal to the image width / height or the WebGL plane will stretch.
3. **Corridor feel.** Constants at the top of `src/lib/galleryStage.js`: `FOV`, `FOCUS_DIST`, `GAP`, `START_OFFSET`, `END_OFFSET`, `VEL_MAX`; damping rates are inside `loop()` (4.8 scroll, 5.5 velocity, 4.2 drift). The corridor runway length is `calc(100vh + 560vh)` in `src/styles/hero.css` (change both together if you add plates; `FOCUS_P(i)` spacing assumes 6 plates × 3.0 gap).
4. **Palette & type.** `src/styles/tokens.css`; swap the `@font-face` families in `aether-work/build_assets.py` if you replace the type. Keep `font-display: block` on data-URI faces (metrics are stable enough for CLS 0).
5. **Build.** `cd templates/aether-frost-gallery-react && npm install && npm run build`.
6. **Verify locally.** `cd aether-frost-verify && ./run.sh verify.mjs desktop` (then `mobile`, `landscape`, `reduced`).
7. **Deploy.** `python3 aether-frost-verify/deploy.py` (dry run first with `--dry`). It uploads `dist/` + `sandbox.config.json` to the CodeSandbox Define API and writes `aether-frost-verify/deploy.json`. Sandboxes are create-only without an account: every change produces a new `sandbox_id`, so share only the newest link.
8. **Live verify.** `LIVE=1 BASE=https://<new-id>.csb.app ./run.sh verify.mjs desktop` for each of the four profiles.
9. **Screenshots.** `./run.sh deliver-shots.mjs` (set `BASE` to the new live URL) refreshes the two files in `downloads/`.
10. **Real inquiries.** Wire `handleSubmit` in `src/components/InquiryDialog.jsx` to your endpoint (Formspree, Basin, Resend, your API) and replace the demo note text. `studio@aetherandfrost.studio` is placeholder copy.

---

## 12 · Photograph attribution & font licenses

All six photographs are free under the **Pexels License** (free to use, no attribution required; credit given here and in the footer). Each Pexels image URL returned **HTTP 200** with `Content-Type: image/jpeg` at `w=1800&fm=jpg` before processing. Local WebP files are encoded with Pillow (quality 84, Lanczos). Plate titles, locations, camera notes and years on the site are original demo fiction; the Pexels page captions are the source of the few real location notes (Mayrhofen, Tirol; Tromsø).

| Plate | Site title | Pexels photo | Photographer | Pexels page | Original | Bundled WebP |
|---|---|---|---|---|---|---|
| 01 | Blue Hour, Lake Sils | `29399268` | Francesco Ungaro | https://www.pexels.com/photo/serene-snow-covered-mountains-and-lake-at-dusk-29399268/ | 6240 × 4160 | 1500 × 1000 · 112,748 B |
| 02 | Crown Snow, Kuusamo | `36141631` | Darya Grey_Owl | https://www.pexels.com/photo/snow-covered-pine-trees-at-dusk-in-winter-forest-36141631/ | 2730 × 4096 | 1000 × 1500 · 317,600 B |
| 03 | First Light, Mayrhofen | `15547140` | Darius Krause | https://www.pexels.com/photo/a-snowy-mountain-range-with-a-blue-sky-15547140/ | 4160 × 6240 | 1000 × 1500 · 113,826 B |
| 04 | Frost Line, Syöte | `29841995` | Raul Ling | https://www.pexels.com/photo/serene-snowy-pine-forest-at-twilight-29841995/ | 7183 × 4789 | 1500 × 1000 · 167,702 B |
| 05 | The Long Road | `29712006` | Raul Ling | https://www.pexels.com/photo/scenic-winter-landscape-with-snowy-mountains-29712006/ | 9000 × 5063 | 1500 × 844 · 80,758 B |
| 06 | After Snow, Tromsø | `32075083` | Efrem Efre | https://www.pexels.com/photo/winter-landscape-of-snowy-mountains-in-tromso-32075083/ | 6960 × 4640 | 1500 × 1000 · 131,754 B |

**Fonts (latin subsets, self-hosted as WOFF2 data URIs):**

- **Switzer** 400 / 500 / 600, Indian Type Foundry, distributed free via Fontshare (Fontshare license): https://www.fontshare.com/fonts/switzer · 16,728 / 19,564 / 19,640 bytes.
- **Newsreader** variable (wght 200 to 800, opsz 6 to 72), Production Type, SIL Open Font License 1.1: https://fonts.google.com/specimen/Newsreader · 132,000 bytes.
- **Tinos** italic 400, Monotype Imaging / Steve Matteson, Apache License 2.0: https://fonts.google.com/specimen/Tinos · 18,756 bytes.

**Reference:** Houmahani Kane, *Building a Scroll-Reactive 3D Gallery with Three.js, Velocity, and Mood-Based Backgrounds*, Codrops, 9 March 2026 (concept reference only): https://tympanus.net/codrops/2026/03/09/building-a-scroll-reactive-3d-gallery-with-three-js-velocity-and-mood-based-backgrounds/

---

## 13 · Notes & limits

- The Print Inquiry is a front-end demo: it validates, produces an `AF-26-NNNN` reference and stores the draft in `localStorage` (`aether.inquiries`). It does not transmit.
- The exhibitions, venues, dates, camera notes and studio email are invented sample content for the template; replace them in `src/data/site.js`.
- The corridor is tuned for six plates (runway 660vh). Adding a seventh requires updating both the runway height and `FOCUS_P`/`camEndZ` logic, which currently derive from `plates.length` for geometry but are visually tuned for six.
- The fallback stack shows three photographs rather than six; the selected series ledger below remains the full index of all six monographs in that mode.
- No source `.zip` was built for this template (per brief). `effects-shelf/` was not modified.

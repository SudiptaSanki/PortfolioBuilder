# 🧵 Soraia Atelier — Computational Knitwear & Digital Couture · Interactive 3D GLSL Cloth Stage (React 18 + Vite 5.4 + Three.js)

**Category: Creator / Fashion & Textile Portfolio** · **Template ID:** `soraia-couture-3d-react`

**Soraia Atelier** is a subject-native **Creator / Fashion & Textile portfolio template** with a real **Three.js WebGL GLSL cloth simulator**. No "bg photo + cutout + 6-plate grid": the hero itself is a length of couture cloth stitched in a GPU shader — gathered pleats, iridescent silk-warp highlights, a visible hem that moves in the wind, and a drape you can grab. Visitors switch four **house textile swatches** (*Obsidian Silk · Liquid Copper · Cobalt Jacquard · Raw Cashmere*), slide **Wind** and **Drape Tension**, and drag or hover across the cloth to send ripples through it. Around that: a tailor-thread stitch preloader (`ATELIER SORAIA` + split curtain), an editorial navbar with a full-screen lookbook index, a custom magnetic tailor's needle cursor with a garment lookbook trail, a **pinned horizontal-scroll runway** of six SS26 looks (each opening a pattern, fabric & sizing sheet in a native `<dialog>`), three **bespoke commission tiers**, a four-cloth **Material Archive**, the studio story, and a **Private Fitting & Appointment** `<dialog>` with validation → reference → edit. Clean two-line footer.

> **Hook:** *Cloth, coded to move.* — drag the fabric, switch the swatch, raise the wind, and the couture answers in real time.

| | |
|---|---|
| **Live preview** | **https://5mlgpk.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/5mlgpk |
| **Sandbox ID** | `5mlgpk` — create-only static sandbox, **4 files / 897,898 chars** (`index.html`, `assets/index-GGDKVZ4D.js` 679,036 B, `assets/style-CQ_gaD8Z.css` 217,580 B, `sandbox.config.json`) |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · **Three.js r170** (custom `ShaderMaterial`) · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (5 files, ~4,258 lines) · three self-hosted WOFF2 families inlined as data URIs |
| **Source folder** | `templates/soraia-couture-3d-react/` (23 source files, ~7,397 lines) |
| **Build** | `npm install && npm run build` → `dist/` (1 JS + 1 CSS bundle; `base: './'`) |
| **Verification harness** | `soraia-verify/` — `verify.mjs`, `deploy.py`, `deliver-shots.mjs`, `run.sh`, `run-one.sh`, JSON reports `verify-local-*.json` + `verify-live-*.json`, screenshots in `shots/` |
| **Local checks** | **352 / 352 PASS** — `1440×900` (92), `390×844` (88), `844×390` (88), `prefers-reduced-motion` (84) · **0 failed · 0 app errors · 0 px overflow · CLS max 0.0019** |
| **Live checks** | **352 / 352 PASS** on **https://5mlgpk.csb.app/** — same four profiles, same gates (GLSL swatches, sliders, drag ripple, preloader curtain, index menu, runway pinning, dialogs, validation overflow, reduced motion) |
| **Delivery screenshots** | `downloads/soraia-couture-3d-live.png` (1440×900, live hero — Liquid Copper, W42 · T55) · `downloads/soraia-couture-3d-cloth.png` (1440×900, live hero — Cobalt Jacquard, W74 · T38, pointer-drag ripple wake) |
| **Archive** | **No `.zip` produced** (per brief). `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not touched. |

---

## 1. Brief → delivery map

| Brief line | Delivered |
|---|---|
| **No "bg photo + rembg cutout + 6-plate grid"** | Zero cutout hero, zero six-plate grid. Hero stage = procedural GLSL cloth mesh filling the hero; looks are a horizontal runway; materials are a list + single specimen plate; studio is an editorial collage |
| **Hero: real interactive Three.js 3D waving cloth / couture drape mesh with custom GLSL silk/knit shader** | `src/lib/clothStage.js` (556 lines): `PlaneGeometry` 128×84 desktop / 88×58 mobile with a custom vertex shader (gathered pleats, diagonal bias, wind waves, hem flutter, pointer bulge, 4 ripple slots, finite-difference normals) and a custom fragment shader (key/fill light, crease AO, fresnel, iridescent sheen, twill / knit / jacquard micro-weave with `fwidth` anti-moiré, sRGB output) |
| **Drag / hover to ripple the fabric** | Pointer drag spawns ripple impulses along the cloth (up to 4 concurrent wave slots) and a soft pointer bulge follows hover; light fresnel responds to pointer position. Verified by ripple count + frame-hash change |
| **4 Textile Swatches** | **Obsidian Silk** (silk charmeuse, 0.86 drape, twill), **Liquid Copper** (copper-filament knit, 0.72, iridescent), **Cobalt Jacquard** (640-hook jacquard, 0.64, structured), **Raw Cashmere** (raw cashmere, 0.78, oat chevron knit) — each drives shader uniforms (`uBase`, `uSheen`, `uWeaveType`/scale, roughness, iridescence) and an aria-pressed pill |
| **Wind / Drape Tension controls** | Two accessible range sliders (`data-slider="wind"`, `data-slider="tension"`) with live readouts (`W42`, `T55`), drape state label (*Drape balanced / taut / flowing*), `Reset cloth` button; all animate the shader in real time |
| **Preloader: tailor thread-stitch SVG path draw (`ATELIER SORAIA`) + split curtain (~0.6 s), skipped under `prefers-reduced-motion`** | `Preloader.jsx`: SVG `ATELIER SORAIA` mark, `.preloader-thread` draw path + travelling needle, `STITCH 000 → 100` counter, two 50 % curtain panels sliding apart in **0.62 s** (`transitionend`-driven, safety fallback), waits for the cloth's first rendered frame before revealing; renders nothing under reduced motion |
| **Minimalist editorial navbar + full-screen lookbook index menu** | `Navbar.jsx` + `IndexMenu.jsx`: frosted pill on scroll, brand lockup, 4 editorial links, live `SS26 OPEN` status, `Index` toggle → full-screen obsidian overlay with 6 numbered entries (5 anchors + *Private Fitting* action), staggered opacity, focus trap-ish restore, Escape/close-button return focus, scroll lock with zero layout shift |
| **Custom magnetic tailor's needle/ring cursor + cursor-tail garment lookbook trail** | `Cursor.jsx`: instant 8 px dot + lerped 40 px ring that expands and magnets over controls, contextual `DRAG` label over the cloth stage, `WALK` over the hero CTA, `OPEN` over look cards; desktop fine-pointer only. `Lookbook.jsx`: 8-thumbnail garment trail that spawns along the runway on pointer movement, each with the real Pexels look image and accent ring; disabled on touch / reduced motion |
| **Horizontal Scroll Lookbook Runway — 6 collections + `<dialog>` garment pattern, fabric & sizing sheet** | `#lookbook`: pinned sticky stage on desktop (`≥1024 px`, non-reduced) with JS-measured travel height and translateX-driven track + progress meter; native snap-scroller on mobile / landscape / reduced motion. Six SS26 looks + a *Private Viewing* end card; every card opens `LookDialog` (`dialog.look-dialog`) with story, 6 pattern specs, 5-size measurement table, care/lead/edition and *Commission this look* |
| **Bespoke Commission Tiers** | `#commissions`: **Runway Piece** $4,800 · **Custom Tailoring** $9,600 (*Most commissioned*, featured) · **Textile R&D** $18,000, each with 4 deliverables, lead time, editions and a CTA that opens the fitting dialog pre-filled with tier + price; 4-step process rail (*Conversation → Pattern & Cloth → Drape & Fitting → Hand-Off*) |
| **Material Archive** | `#archive`: 4 house textiles (Obsidian Silk · Liquid Copper · Cobalt Jacquard · Raw Cashmere) with real fabric photography, hex chip, composition, weight, mill, drape coefficient, hand-feel quote, 6 spec cells; click or arrow-key to switch (roving tablist), 4 loaded Pexels specimen photos |
| **Studio Story** | `#studio`: 3 Pexels editorial photos (atelier, draping, founder), founder story of Soraia Vale, pull-quote, 4 press credits (Vogue Portugal · Dazed · Metal Magazine · Wallpaper* City Index), 4 studio stats, signature |
| **Private Fitting & Appointment `<dialog>`** | `FittingDialog.jsx`: native modal from nav CTA, hero ghost CTA, closing CTA, index menu, look dialog (commission look) or any tier CTA → pre-filled *regarding* + request. Fields: Name, Email, Request, Preferred date (min = today), Time slot, Fitting room, Occasion / brief. Validates empty/invalid email, shows inline errors (positioned so errors never shift layout), generates `SA-YYYY-####` reference, copy details (`COPIED ✓`), edit request (values preserved), close / Escape reset + scroll unlock synced via `close` + `MutationObserver` |
| **Clean 2-line footer** | `Footer.jsx`: exactly two lines — brand + 5 nav links / © 2026 Soraia Atelier · Lisbon · `atelier@soraia.studio` · *Made to move* |
| **Palette** | Deep Silk Obsidian `#09070C` (surfaces `#0D0A13` → `#1C1528`) · **Liquid Copper `#F97316`** (bright `#FB923C`, soft `#FDBA74`) · **Iridescent Rose `#FB7185`** (soft `#FDA4AF`) · Crisp Pearl `#FAF8F5` + Cobalt `#3B82F6` accent · success mint `#34D399` |
| **Self-hosted WOFF2, zero Google Fonts CDN** | **Instrument Serif** 400 roman + italic, **Instrument Sans** variable 400–600, **Commit Mono** 400 + 700 — WOFF2 inlined as data URIs in `src/fonts.css` (5 `@font-face`, `font-display: block` so text never flashes/settles); verified 0 Google Fonts requests and 0 Google Fonts `<link>` in the document |
| **Real Pexels photos (`&fm=jpg`)** | 13 distinct Pexels photos (6 looks, 4 textile specimens, 3 studio), every response HTTP 200 and every visible `<img>` `naturalWidth > 0` on live |
| **Deploy / verify / screenshots / README** | CodeSandbox static Define API (`5mlgpk`), 352/352 local + 352/352 live Playwright checks across 4 profiles, two delivery PNGs in `downloads/`, this README |

---

## 2. Page anatomy (single page, anchor-scrolled)

| # | Section | Anchor | What lives there |
|---|---|---|---|
| — | **Preloader** | overlay | SVG stitch wordmark `ATELIER SORAIA`, needle + thread path draw, `STITCH 000→100`, split curtain reveal (0.62 s), waits for first cloth frame; skipped under reduced motion |
| 1 | **Hero — GLSL Cloth Stage** | `#hero` | Kicker *Computational Knitwear & Digital Couture — Lisbon*; headline **“Cloth, coded to move.”**; lede; *Walk the lookbook ↓* + *Book a private fitting*; stats `06 SS26 Collections · 04 House Textiles · 100% Traceable Yarn`; full-bleed `<canvas class="hero-canvas">`; floating **Live Cloth — GLSL** deck with 4 swatch pills, **Wind** slider, **Drape Tension** slider, drape state readout, *Reset cloth* |
| 2 | **Ticker** | — | Copper stitch band: `Liquid Copper ✦ Obsidian Silk ✦ Cobalt Jacquard ✦ Raw Cashmere ✦ 640-Hook Jacquard ✦ Zero-Waste Pattern Blocks ✦ Hand-Cut in Lisbon ✦` ×16 items (static under reduced motion) |
| 3 | **Lookbook Runway** | `#lookbook` | *Substrate Studies — six looks, six ways to move.*; pinned horizontal runway on desktop / snap-scroller on touch; progress meter `01 — 06`; 6 look cards (photo, index chip, fabric dot, title, blurb, *Pattern sheet ↗*) + *Private viewing* end card; look dialog; cursor-tail trail on desktop |
| 4 | **Bespoke Commissions** | `#commissions` | 3 tier cards with prices, lead times, 4 deliverables each, featured badge, *Commission* CTA; 4-step process rail |
| 5 | **Material Archive** | `#archive` | *Four house textiles. Every metre traceable.*; roving tablist of 4 rows with colour chips + GSM + arrow; specimen plate with cross-fading photo, name overlay, hand-feel quote and 6 spec cells; swatch-book note |
| 6 | **Studio Story** | `#studio` | Editorial collage: atelier photo, founder portrait, draping photo; story of Soraia Vale; pull-quote; 4 stats; 4 press credits |
| 7 | **Closing CTA** | — | Copper marquee line + headline *“Draft something that moves with you.”*; *Book a private fitting* + mailto; meta *SS26 books open · 2 commission slots for March* |
| 8 | **Footer** | — | Two lines: brand + 5 links / © 2026 Soraia Atelier · Lisbon · email |
| — | **Index Menu** | overlay | Full-screen lookbook index (`01 Cloth Study · 02 Lookbook · 03 Commissions · 04 Material Archive · 05 Studio Story · 06 Private Fitting`), numbering, hover sweep, Escape/close restore |
| — | **Fitting `<dialog>`** | native | Request form / confirmation with `SA-YYYY-####` reference, copy, edit, close |
| — | **Look `<dialog>`** | native | Pattern sheet: photo, story, 6 spec rows, 5-size table, care, lead time, edition, from-price, *Commission this look* |

---

## 3. Hero GLSL cloth stage — technical anatomy (`src/lib/clothStage.js`, 556 lines)

`createClothStage(canvas, host, opts)` is a dependency-free Three.js factory that owns the renderer, cloth mesh, both shaders, pointer listeners, resize observer and resize/DPR logic.

**Geometry & layout**
- `PlaneGeometry(1, 1, 128, 84)` on desktop, `88 × 58` on narrow viewports; scaled to world units and placed to the right on wide heroes (`aspect ≥ 1.15`: width `clamp(4.1, visW·0.72, 5.6)`, height `3.05`, `x = visW·0.145`, slight `rotY -0.1`, `z -0.055`) and full-frame on portrait (height `3.0`, width `max(2.5, visW·1.55)`).
- Fixed perspective camera (FOV 34°) framed by `resize()` recomputing visible width/height from the camera distance; DPR capped at 1.5.

**Vertex shader**
- **Gathered pleats**: ~`foldFreq = mix(52, 22, tension)` rad across U with harmonic mix and a diagonal phase term (`+ v * 3.4`) so pleats shear like bias-cut silk; amplitude `mix(0.36, 0.09, tension)`.
- **Wind waves**: layered low-frequency travelling waves along X/Y scaled by `uWind`, plus **hem flutter** stronger toward `v = 0/1` edges.
- **Pointer bulge** (`uPointer`, `uPointerAmt`): Gaussian falloff around the hovered point lifts the surface toward camera.
- **Ripple slots** (`uRipples[4]` + amplitude/age): each pointer drag pulse emits an expanding ring that displaces Z with decaying amplitude — ring wavefronts collide naturally in the normals.
- **Finite-difference normals** are computed in-shader by sampling the displaced surface at two neighbours, then rotated with `normalMatrix` / `modelMatrix` so lighting stays consistent with the mesh transform.

**Fragment shader**
- Directional key + cool fill light, half-vector specular, dark **crease AO** and depth-based shade baked from the displacement, Fresnel rim, **iridescent sheen** term mixing copper → rose → violet by view/normal angle.
- **Micro-weave** texture at 480–520 rad scale with `fwidth` anti-moiré: diagonal twill (Obsidian), ribbed knit + chevron (Liquid Copper / Raw Cashmere), box jacquard (Cobalt).
- Filters colour transitions by `rawDt` (real elapsed time, clamped) so swatch lerps settle in ~0.4 s even at low frame rates; final colour passes through `tonemapping_fragment` / `colorspace_fragment` for correct sRGB output.

**Swatches** (`src/data/materials.js` → `MATERIALS`)

| Swatch | Shader character | Hand-feel / archive spec |
|---|---|---|
| **Obsidian Silk** `#09070C` | deep plum-black silk, tight twill, rose/pearl sheen | 100% mulberry silk 22-momme charmeuse · 190 GSM · Como, Italy · drape 0.86 |
| **Liquid Copper** `#F97316` *(default)* | molten copper knit, ribbed weave, warm iridescence | 88% silk twill, 12% recycled copper filament · 240 GSM · Kyoto (Hoshikawa Loom) · drape 0.72 |
| **Cobalt Jacquard** `#2563EB` | vivid blue box jacquard, structured folds, cyan flashes | 640-hook silk jacquard, deadstock warp · 310 GSM · Biella (Jacquard House 11) · drape 0.64 |
| **Raw Cashmere** `#D8C5B6` | soft oat two-ply knit, chevron/rib texture, matte | 100% raw Ladakh cashmere — Cooperative 09 · 420 GSM · drape 0.78 |

**Controls & state**
- Defaults: `swatch: 'copper'`, `wind: 42`, `tension: 55`; sliders range 0–100; `Reset cloth` restores defaults.
- Readouts: deck state `LIQUID COPPER · W42 · T55`, wind/tension numeric labels, drape label `Drape {taut | balanced | fluid} · NN%` (`taut` ≤ 32, `balanced` 33–62, `fluid` ≥ 63).
- **Warm-up + gating**: one frame renders immediately to compile shaders; the loop is then held while the preloader is up (`setActive(false)`), resumes when the preloader finishes (`ready`), so the curtain reveals over an already-painted stage without starving CSS transitions. Reduced motion renders a **single static frame** and re-renders only on control/pointer changes.
- **Pointer handling**: `pointerdown` on the host (ignoring controls) → dragging; `pointermove` adds ripple slots + pointer bulge; `pointerup/cancel/leave` release. `touch-action: pan-y` keeps vertical scroll usable on touch. Hover updates the pointer light even without a press.
- **Test hooks** on `<canvas>`: `data-frames`, `data-swatch`, `data-wind`, `data-tension`, `data-ripples`, `data-webgl="1"`; hero host mirrors `data-swatch / data-wind / data-tension`.
- **Cleanup**: `destroy()` cancels rAF, removes listeners/observers, disposes geometry/material/renderer.

---

## 4. Lookbook runway, dialogs & interactive details

### 4.1 Horizontal-scroll runway (`Lookbook.jsx`)
- **Pinned desktop mode** (`data-mode="pinned"`, `≥1024 px` wide and `≥560 px` tall, non-reduced): `.lookbook-pin` is `position: sticky; top: 0; height: 100vh`; the section's height is set to `innerHeight + (track.scrollWidth − viewport.clientWidth)` so vertical scroll progress maps 1:1 to horizontal `translateX`. A thin progress rail scales with progress; `data-progress` is exposed on `.runway-track`.
- **Native scroll mode** (`data-mode="scroll"`): mobile, landscape phones and reduced motion use a real horizontal scroller with `scroll-snap-type: x mandatory`; progress is derived from `scrollLeft`.
- **Six looks** (`src/data/looks.js`): each card shows a real Pexels photo, index chip, glass fabric chip with material dot, SS26/fabric eyebrow, title, one-line blurb and a *Pattern sheet ↗* cue; an end card invites a private viewing with the fitting dialog.
- **Cursor-tail trail**: 8 `.look-trail-item` thumbnails (36 px squares, accent ring, Pexels 360 px crop) follow the pointer across the runway, placed alternately left/right of the cursor with a small horizontal offset and 0.26 s fade; each fades after 640 ms. Only active when `useFinePointer()` is true and motion is allowed.

### 4.2 Look pattern sheet (`<dialog class="look-dialog">`, `LookDialog.jsx`)
- Opens from any card (`.look-hit`) or via *Private viewing*; native `showModal()`, backdrop blur, Escape/close button closes, `html.look-dialog-open` scroll lock (scrollbar width compensated via `--sbw`).
- Content: photo (Pexels 1200 px `&fm=jpg`), collection/season eyebrow, title, story, **6 pattern & cloth specs** (silhouette, composition, weight, drape, stretch, finish/lead), **5-size measurement table** (XS–XL; bust/waist/hip/length in cm, horizontally scrollable on small screens), care line, lead time, edition, from-price and *Commission this look →* (closes look sheet, opens fitting dialog pre-filled `Look 0X — Title`).

| # | Look | Collection | Fabric | From |
|---|---|---|---|---|
| 01 | Liquid Seam Slip | Nacre | Obsidian Silk | $4,800 |
| 02 | Copper Filament Column | Filament | Liquid Copper Knit | $5,600 |
| 03 | Cobalt Cipher Wrap | Substrate | Cobalt Jacquard | $6,200 |
| 04 | Halo Cashmere Cape | Raw | Raw Cashmere | $7,400 |
| 05 | Iridescent Pli Gown | Ripple | Iridescent Silk | $8,900 |
| 06 | Obsidian Cocoon Mantle | After Dark | Obsidian Silk + Horsehair | $6,800 |

### 4.3 Material Archive (`MaterialArchive.jsx`)
- Accessible `role="tablist"` of 4 `.material-row` buttons (`aria-selected`, ArrowUp/Down keyboard switching, roving focus). Clicking or keyboard-selecting updates the plate: cross-fading `.material-photo.is-active` image, plate number, hex chip, name, uses line, hand-feel quote and **6 spec cells** (composition, weight, mill, drape coefficient, uses, edition/traceability) from `MATERIALS`.
- Photos (Pexels, `&fm=jpg`): Obsidian 7676886 · Copper 35993324 · Cobalt 14933287 · Cashmere 36198549.
- Rows lift with `transform: translateX(7px)` and copper gradient (no layout shift); plate info block has stable `min-height` per breakpoint so switching fabrics never moves the list below (Zero-CLS).

### 4.4 Private Fitting & Appointment (`FittingDialog.jsx`)
- Native `<dialog class="fitting-dialog">` opened via `openFitting(prefill)` from: nav *Book a fitting*, hero *Book a private fitting*, Index menu *Private Fitting*, closing CTA, any tier CTA (`Custom Tailoring — $9,600` etc.), or *Commission this look* (`Look 03 — Cobalt Cipher Wrap`). Prefill fills the Request select, a `.fitting-regarding` context line and a starter note; otherwise the form opens clean.
- Fields (`data-field`): `name`, `email`, `interest` (Runway Piece · Custom Tailoring · Textile R&D · Private Fitting · Press & Editorial), `date` (`min` = today), `slot` (10:00 · 12:00 · 14:30 · 16:30 · 18:00 WET), `location` (Lisbon Atelier — Príncipe Real · Paris Salon — Le Marais · Milan Salon — Brera · Private video fitting), `notes`.
- Validation: empty submit → 3 inline errors (`name`, `email`, `date`) and focus moves to Name; invalid email → single `email` error; errors live in reserved absolute space so showing/hiding them never shifts the card. Focus uses `focus({ preventScroll: true })`.
- Success panel: thanks the visitor by first name, shows **`SA-YYYY-####`** reference, summary (request, date, slot, location, email, brief), **Copy details** (writes a plain-text summary, button flips to `COPIED ✓`), **Edit request** (returns to the form with all values intact), **Close**.
- Robust scroll-lock: `setLock('dialog-open', …)` + `--sbw` scrollbar compensation; `close` event **and** a `MutationObserver` on the dialog's `[open]` attribute keep React state and the document lock in sync after Escape, cancel or programmatic close.

### 4.5 Cursor (`Cursor.jsx`) & shared UI
- Desktop fine-pointer only (`(hover: hover) and (pointer: fine)` and width ≥ 1024): `.cursor-dot` 8 px follows immediately, `.cursor-ring` 40 px lerps at 0.16, expanding over interactive elements (`.is-hover`), magnetising toward targets (`.is-magnet`), and reading `data-cursor-label` (or default `DRAG` over the cloth stage, `OPEN` over looks, `WALK` over the primary CTA). Hidden via CSS until first pointer move (`html.cursor-armed`), native cursor disabled under `html.has-cursor`; never mounted on touch or reduced motion (`display: none` verified).
- **Index menu** (`IndexMenu.jsx`): full-screen obsidian panel, 6 numbered links (`01`…`06`), counts/short descriptors, inline plate numerals, hover sweep along the row, links staggered via `transition-delay`; Escape closes and returns focus to the Index button; anchor links smooth-scroll (instant under reduced motion) and close the menu; scroll lock via `setLock('menu-open')`.

---

## 5. Palette, typography & motion tokens

| Token | Value | Role |
|---|---|---|
| `--obsidian` … `--obsidian-4` | `#09070C` · `#0D0A13` · `#140F1D` · `#1C1528` | 60 % dark ground, cards, glass deck, dialogs |
| `--pearl` / dim / faint | `#FAF8F5` · 68 % · 46 % | 30 % display + body type, headings, hairlines |
| `--copper` / bright / soft / deep | `#F97316` · `#FB923C` · `#FDBA74` · `#9A3412` | 10 % primary actions, glow, active swatch, focus |
| `--rose` / soft | `#FB7185` · `#FDA4AF` | Iridescent italic headline accent, active borders, errors |
| `--cobalt` / `--violet` | `#3B82F6` · `#A78BFA` | Swatch accents, mini bars, gradient companion |
| `--success` | `#34D399` | Live status dot / copied confirmation |

- **Display:** *Instrument Serif* — oversized editorial headlines (`clamp` fluid sizing), italic copper→rose gradient emphasis (`coded to move.`, `Every metre traceable.`).
- **Body:** *Instrument Sans* variable (400–600) — ledes, paragraphs, buttons, labels.
- **Mono:** *Commit Mono* (400/700) — uppercase eyebrows, numeric readouts, chips, care/spec captions.
- **Easing:** `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` (lifts, reveals), `--ease-curtain: cubic-bezier(0.76, 0, 0.24, 1)` (preloader split). Gutter `clamp(20px, 5vw, 76px)`, radii 10 / 16 / 24 px.
- **Reduced motion (`prefers-reduced-motion: reduce`)**: preloader never renders; GLSL cloth renders one static frame; ticker pauses; smooth scroll falls back to instant; lookbook switches to native scroll; cursor & trail disabled; dialog/menu transitions collapse to ~0 ms.

---

## 6. Verification summary

Harness: `soraia-verify/verify.mjs` (Playwright + Chromium headless shell, SwiftShader WebGL) run at `1440×900` desktop, `390×844` mobile touch, `844×390` landscape touch and `1440×900` with `reducedMotion: 'reduce'` — locally and against **https://5mlgpk.csb.app/**.

| Profile | Local checks | Live checks | Live CLS |
|---|---|---|---|
| Desktop `1440×900` | **92 / 92** | **92 / 92** | 0.0023 |
| Mobile `390×844` | **88 / 88** | **88 / 88** | 0.0016 |
| Landscape `844×390` | **88 / 88** | **88 / 88** | 0.0022 |
| Reduced motion `1440×900` | **84 / 84** | **84 / 84** | 0.0006 |
| **Total** | **352 / 352** | **352 / 352** | — |

**What is asserted** (per profile where applicable)
- **Preloader**: `ATELIER SORAIA` SVG text, 2 split panels, needle/thread, `STITCH nnn` counter, 0.62 s transition, reveal class, left curtain `translateX < 0` / right `> 0` mid-flight (frames forced via screenshot because headless-shell only ticks transitions when frames are produced), unmount, scroll lock released; reduced motion: no preloader, no `is-loading`.
- **Hero / GLSL**: WebGL canvas mounted (`data-webgl="1"`, fallback unused), canvas fills hero, frame loop advancing (static ≥ 1 frame reduced), title/CTAs/stats; 4 swatch buttons update state + `aria-pressed` + deck readout and produce **4 distinct screenshot hashes**; wind 92 / tension 10 update readouts and produce different frames; Reset restores `copper · 42 · 55 · balanced`; pointer drag spawns ripple impulses (`data-ripples` increases) and visibly changes the frame; cursor ring/dot & contextual labels (`WALK`, `DRAG`) on fine desktop, hidden on touch/reduced.
- **Navbar & index menu**: brand/links/Index/Book, `is-scrolled` frost on scroll (waits for class), menu opens with 6 links (5 anchors + action), focus on first link, opacities settle to 1, scroll lock, Escape closes + focus restored to toggle, *Lookbook* link closes menu and lands `#lookbook` at `top 0`.
- **Runway**: 6 cards + end card, all look photos loaded, pinned sticky mode on desktop with tall travel section + translateX/progress driven by vertical scroll (start → mid → late), native snap scroll mode on touch/landscape/reduced with progress update; trail items spawn with Pexels images on desktop, disabled on touch/reduced.
- **Look dialog**: opens as native `<dialog>`, title/specs/5-size table/price/fabric image, fits viewport, Escape & close button, *Commission this look* closes look sheet and opens fitting prefilled (`Look 03 — Cobalt Cipher Wrap` is added automatically), Escape closes.
- **Commissions**: 3 tiers with exact names/prices, featured badge, 4 deliverables each, 4 process steps, Hover-Delta on card + button, tier CTA prefills fitting (`Custom Tailoring — $9,600`), Escape closes.
- **Archive**: 4 rows, 4 loaded photos, 6 spec cells, initial Obsidian Silk, each selection updates dataset/plate/name/specs/active photo/aria-selected, ArrowDown switches to next, Hover-Delta on row.
- **Studio / closing / footer**: 3 loaded photos, founder/quote/stats/press, closing title/mailto/meta, footer exactly 2 lines with 5 links, footer link Hover-Delta.
- **Fitting dialog**: opens from closing CTA + nav, viewport fit, scroll lock, name focused, empty submit → 3 errors + name focus, invalid email → 1 error, valid submit → success + `SA-YYYY-####` + summary, Copy → `COPIED`, Edit preserves values, Close button closes, reopen from nav resets clean, Escape closes & unlocks.
- **Hover-Delta sweep**: hero copper CTA, swatch pill, nav link / index toggle, look card lift + photo border, tier card/button, material row transform/tint, footer link, dialog close button — each polled until computed style changes (SwiftShader delays hover recalc).
- **Final gates**: 0 px horizontal overflow at start and end; fonts loaded (Instrument Serif / Sans / Commit Mono) with **0 Google Fonts requests & 0 links** (live measurement window starts after the CodeSandbox shell, which itself loads Inter); 13 visible images loaded; 13 distinct Pexels IDs all HTTP 200; **Zero-CLS < 0.01** (observed 0.0006–0.0023 live, 0.0010–0.0019 local); 0 app console/page errors.

---

## 7. Remix guide

| To change… | Edit |
|---|---|
| Brand name, copy, nav labels, footer | `src/components/Navbar.jsx`, `IndexMenu.jsx`, `Hero.jsx`, `Footer.jsx`, `Closing.jsx`, `StudioStory.jsx` |
| Looks (titles, stories, pattern specs, size charts, photos, prices) | `src/data/looks.js` — `LOOKS` array (`pexels(id, width)` helper appends `&fm=jpg`; keep `fm=jpg` for direct JPEG delivery) |
| Textile swatches & shader behaviour | `src/data/materials.js` — `MATERIALS` (colours, `shader` block: base/sheen/iridescence/weave…) + `MATERIAL_MAP` used by `Hero.jsx`; archive specs live on the same objects |
| Commission tiers, process, fitting options, press | `src/data/commissions.js` — `TIERS`, `PROCESS`, `FITTING_INTERESTS`, `FITTING_LOCATIONS`, `FITTING_SLOTS`, `PRESS` |
| Colours, fonts, easing | `src/styles/tokens.css`, `src/fonts.css` (replace the base64 WOFF2 data URIs; keep `font-display: block`) |
| Cloth physics / drape look | `src/lib/clothStage.js` — pleat frequency & amplitude, wind/hem terms, ripple decay, weave scales, lighting constants; defaults (`copper`, 42, 55) in `Hero.jsx` |
| Default hero swatch | `Hero.jsx` `createClothStage({ swatch: 'copper' … })` and initial `useState` values |
| Lookbook pin breakpoint / card width | `Lookbook.jsx` `useEffect` mode condition + `sections.css` `.look-card` widths |
| Fitting reference format | `FittingDialog.jsx` — `SA-${year}-${String(ref).padStart(4,'0')}` and `refSeq` |

**Rebuild & redeploy**
```bash
cd templates/soraia-couture-3d-react
npm install
npm run build                 # → dist/
cd /workspace && python3 soraia-verify/deploy.py --dry   # manifest check
python3 soraia-verify/deploy.py                          # → new CodeSandbox (create-only) + soraia-verify/deploy.json
```
**Re-verify**
```bash
cd soraia-verify
./run-one.sh local desktop        # also: mobile, landscape, reduced
./run-one.sh live desktop https://<new-id>.csb.app
```

**Design conventions baked in**: dark obsidian ground (never warm cream / terracotta card grids), copper + rose accent system, full-bleed subject-native hero (no split text/photo hero), real Pexels `&fm=jpg` photography, zero Google Fonts CDN, `cursor: none` custom cursor only on fine pointers, fluid `clamp()` type, and `prefers-reduced-motion` honoured everywhere.

---

## 8. File map

```
templates/soraia-couture-3d-react/
├── index.html                     title, meta description, inline SVG favicon, theme-color
├── package.json                   react 18.3.1 · react-dom · three 0.170 · vite 5.4.21
├── vite.config.js                 base './', single CSS chunk
├── sandbox.config.json            {"template":"static"}
├── README.md
└── src/
    ├── main.jsx · App.jsx         scroll-lock wiring, cloth-ready gating, shared dialogs
    ├── fonts.css                  Instrument Serif (400, italic), Instrument Sans (var 400–600), Commit Mono (400/700) — WOFF2 data URIs
    ├── data/                      looks.js · materials.js · commissions.js
    ├── hooks/useReducedMotion.js  useReducedMotion() + useFinePointer()
    ├── lib/
    │   ├── clothStage.js          Three.js GLSL cloth factory (556 lines)
    │   └── scrollLock.js          setLock() + measureScrollbar() (--sbw compensation)
    ├── components/                Preloader · Cursor · Navbar · IndexMenu · Hero · Ticker · Lookbook · LookDialog · Commissions · MaterialArchive · StudioStory · Closing · Footer · FittingDialog
    └── styles/                    tokens.css · base.css · layout.css · sections.css · overlays.css
```

---

## 9. Keywords, search aliases & typo-tolerant index

> Use this block for template search, catalogue indexing and typo-tolerant lookup.

**Primary tags:** Creator / Fashion & Textile Portfolio · Fashion Portfolio · Fashion Designer Portfolio · Digital Couture · Computational Knitwear · Textile Studio Portfolio · Atelier Portfolio · Lookbook Template · Creative Director Portfolio · Sustainable Fashion · Slow Fashion · Lisbon Atelier · React 18 · Vite 5.4 · Three.js · WebGL · GLSL Shader · Interactive 3D · Dark Editorial.

**Core phrases:** Soraia Atelier · Soraia Couture · Soraia Couture 3D · computational knitwear · digital couture · couture atelier · knitwear designer · textile designer portfolio · fashion designer portfolio template · creator portfolio template · 3D cloth simulator · GLSL cloth shader · interactive fabric drape · fabric drape simulator · WebGL silk shader · Three.js cloth · drag to ripple fabric · textile swatches · fabric swatches · wind and tension controls · live cloth stage · Editorial fashion hero · CSS + WebGL hero · tailor stitch preloader · split curtain preloader · full-screen index menu · magnetic cursor · tailor needle cursor · cursor trail · garment cursor trail · horizontal scroll lookbook · pinned horizontal runway · SS26 runway · six looks · lookbook runway · garment pattern sheet · pattern & cloth spec · sizing sheet · measurement table · bespoke commission tiers · Runway Piece · Custom Tailoring · Textile R&D · commission pricing · private fitting appointment · booking dialog · native dialog · material archive · fabric archive · house textiles · Obsidian Silk · Liquid Copper · Cobalt Jacquard · Raw Cashmere · traceable yarn · 640-hook jacquard · drape coefficient · GSM · studio story · press credits · Vogue Portugal · Dazed · Metal Magazine · Wallpaper* City Index · zero-waste pattern blocks · made to move · cloth coded to move · Pexels fashion photography · self-hosted WOFF2 · zero Google Fonts · reduced motion · Zero-CLS · responsive fashion portfolio.

**Profession synonyms:** fashion designer · couturier · couturière · atelier owner · knitwear designer · textile artist · textile engineer · fabric designer · pattern cutter · pattern maker · dressmaker · stylist portfolio · creative director · fashion house · luxury brand portfolio · sustainable designer · digital fashion designer · fashion technologist · computational designer · lookbook creator · editorial stylist · bridal atelier · slow-fashion studio.

**Section & feature aliases:** hero cloth · cloth simulator hero · fabric playground · fabric configurator · swatch picker · wind slider · tension slider · drape control · lookbook cards · pattern card · look dialog · commission card · tier cards · process steps · material rows · fabric specimen · studio collage · founder story · fit booking · appointment request · enquiry form · form validation · reference number · copy to clipboard · index overlay · anchor nav · frosted navbar.

**Misspellings / typos (search must still match):** Soraya · Soraya Atelier · Soraia Atelie · Soraia Atilier · Soraia Coutur · Soraia Coture · Soraia Couturee · Soraia Couture 3d · Soraia Kouture · Soraia Cuture · Saraia · Soraiah · Soraia-portfolio · couture portfoli · couture portofolio · fashion portfolo · fasion portfolio · fashon portfolio · fasion designer · fashon designer · fasion template · knitwear knittwear · knitwere · nitwear · knit ware · knit-wear · textil · texile · textilee · texstyle · texstile · fabrik · fabricc · swatch swwatch · swatchs · swatches · drape draap · drrape · drap · cloths · cloth sim · cloth simulatr · simluator · glsl cloth shader · glsl shader · gl shader · threejs · three js · three.js · react18 · react portfolo · vite 5 · vitejs · lookbok · look book · look-book · runnway · run way · runwayy · bespoke bespke · bispoke · comission · commision · commissoin · comission tier · custom tailering · tailering · taleoring · fitng · fitting appointment · apointment · apointement · schedual · schedle · dialog diaglog · modal modle · material archieve · archieve · materail · textlies · obsidan silk · obsidian silk · liqid copper · liqud copper · liquid coper · coper · cobalt jacqard · jacquard jackard · jacguard · raw cashmire · cashmear · kashmere · cashemere · haloo cashmere · capp · capee · liquid seam · seam slip · copper filament colum · coloum · cobalt cipher wrap · cifer · iridescent iridescant · iridesant · pli gowm · gown gwn · obsidian cocoon mantel · coccon · mantel mantle · studio story · studio stroy · press creddits · privat fitting · private fiting · book a fitting · book a privte fitting · appointment dailog · SA reference · pattern sheat · sizing sheat · sizing table · measurment · measuremnt · drape coeffecient · drape coefcient · GSM gms · traceble yarn · zero wastes · redused motion · prefers reduced motion · zero cls · zero cls portfolio · no google fonts · self hosted fonts · pexels photos · codesandbox · csb.app · react vite three · dark fashion template · editorial template · portfolio template 2026 · SS26 · SS 26 · substrate studies · soraia vale.

**Related template family:** Creator / Fashion & Textile Portfolio. Pairs with the studio's component packs and daily template waves; this template is self-contained (no external CSS framework, no icon fonts, no CDN scripts).

---

*Soraia Atelier is a fictional atelier created for this template. All names, measurements, prices, mills and press credits are editorial fiction. Photography: Pexels (free to use under the Pexels license), served with `&fm=jpg`.*

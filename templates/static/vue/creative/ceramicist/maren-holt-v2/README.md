# Maren Holt — Emerald & Chrome Ceramic Archive (v2)

A lean, visual-first portfolio for a Copenhagen ceramic studio: a giant edge-to-edge **HOLT** top band over a draggable horizontal photo filmstrip, a `rembg` ceramic vessel cutout that floats with cursor-driven 3D parallax, six archival work plates, a native `<dialog>` inspection sheet and a two-line studio footer.

**Stack:** Vue 3.5.13 + Vite 5.4.21 · single static bundle · zero runtime CDN
**Live preview:** https://24kvhv.csb.app/
**CodeSandbox editor:** https://codesandbox.io/s/24kvhv
**Source folder:** `templates/maren-holt-v2/` (the old `templates/maren-holt/` stays untouched so earlier master archives never break)

---

## 1. Design thesis — Emerald & Chrome Ceramic Archive

The brief was to rebuild the early-December `maren-holt` leftover from scratch as a lean v2 in a cool **Emerald & Chrome** system, with zero info bloat:

- **Palette:** Deep Forest Obsidian `#061310`, Botanical Emerald `#10B981`, Crisp Platinum `#F1F5F9`, Frosted Sage `#94A3B8`. No warm cream, bone, espresso or terracotta anywhere in the UI.
- **Architecture:** oversized top-band display type → interactive horizontal photo filmstrip → `rembg` ceramic vessel transparent cutout with cursor-driven 3D parallax → 6 visual-first work plates with clean `<dialog>` inspection → minimal 2-line studio footer. No spec walls, no multi-page text dump.
- **Photography:** 12 real, licence-free Pexels photographs (every URL pinned with `&fm=jpg`, HTTP 200 verified, loaded in Chromium as inline data URIs) plus a `rembg` vessel cutout (Pexels `#28486140`). A subtle cool "archive grade" is baked into the JPEGs at build time so the real photography sits inside the emerald/obsidian palette without looking artificial.
- **Type:** self-hosted WOFF2 only — Bodoni Moda (variable 400–900, roman + italic), Switzer (400/600/700), Commit Mono (400) — inlined as `data:` URIs, **zero Google Fonts / CDN requests at runtime**.
- **Noise-free experience:** a first-paint gate holds `#app` until the inline fonts are ready, so layout shift stays at **Zero-CLS (0 entries)** on desktop and mobile.

---

## 2. Architecture — the 4-plane hero stack

| Layer | Plane | What it is | Asset | Motion / Z |
| --- | --- | --- | --- | --- |
| 1 | Backdrop | Full-bleed real photo of a potter flame-glazing a vase in a dark workshop + obsidian/emerald gradient shade + faint 84px archive grid | `strip-blowtorch.jpg` (1000×1250, 41 kB) from Pexels `#14317761` | `translate3d(--px × -14px, --py × -9px)` · scale 1.04 |
| 2 | Filmstrip | 12-frame horizontal photo rail (6 archive plates + 6 process photos), portrait 4:5 & landscape 3:2 frames, edge scrims, counter, progress bar, Prev/Next buttons | 12 JPEGs, 705 kB raw → 940 kB base64 | `translate3d(--px × -20px, --py × -10px)` + native horizontal scroll / drag inertia |
| 3 | Top band | Edge-to-edge **HOLT** wordmark, 4 letters justified `space-between` across the viewport, chrome→emerald gradient fill with emerald offset echo + shadow | Bodoni Moda 900, `clamp(104px, 23vw, 420px)` | `translate3d(--px × 14px, --py × 8px)` |
| 4 | Cutout hero | `rembg` emerald-and-ash ceramic vessel (two joined hand-built forms), floating over the `T`, overlapping the band bottom by ~93px, emerald plinth glow + vertical caption tag | `vessel-cutout.webp` 624×900, 53 kB, alpha from Pexels `#28486140` | `translate3d(--px × 46px, --py × 28px) rotateY(--px × 8°) rotateX(--py × -5°)` + 7.5s float |
| — | Copy card | Glass caption card bottom-left: eyebrow, 2-line Bodoni headline, one subline, emerald + chrome CTAs | DOM | `translate3d(--px × 8px, --py × 5px)` |

### Cursor-driven 3D parallax

- A `pointermove` listener on `window` (mouse/pen only; `pointerType: 'touch'` ignored) normalises the cursor into `--px` / `--py` ∈ `[-1, 1]` on the `.hero` element.
- Easing is **time-based exponential** (`k = 1 − exp(−dt × 11)`), so it converges in ~450 ms at any frame rate.
- Every plane reads the same CSS variables with its own multiplier, producing true layered depth (`perspective: 1500px`, `preserve-3d` on the vessel).
- Touch devices: the parallax transforms are disabled in CSS at `≤ 860px`. `prefers-reduced-motion: reduce` pins `--px/--py` to `0 !important` and the JS listener is not attached. Verified live: vessel bounding box moves > 20 px with cursor and stays still under reduced motion.

### Vessel cutout & inner negative-space check

- Source: Pexels `#28486140` ("Unique Green Ceramic Sculptures from Eskişehir" by Onur Kaya), 1600×2000.
- Extracted with `rembg` (`isnet-general-use`), cropped to subject bbox, single connected alpha component, exported as 624×900 WebP q88 (53 kB). The source PNG is kept in `maren-v2-work/photos/cuts/green-sculptures.png`.
- Automated alpha audit in the live verification:
  - **All four corner pixels are fully transparent** (`alpha < 16`).
  - Transparent alpha field ≈ **30 %** of the bbox, opaque body ≈ **70 %** — a clean silhouette with no leftover backdrop.
  - Connected-component hole scan (OpenCV, in `maren-v2-work/cut.py` / `cut_one.py`) reported **0 enclosed transparent holes** — this vessel form has no handle/negative-space opening to key out. Candidates that *did* contain inner negative space were tested too (`blue-jug #15697358` failed rembg isolation with 16 background holes; `vase-closeup-onur #28486158` and `vase-eskisehir #28486148` had none), so the clean `#28486140` cutout was chosen rather than shipping a noisy mask.
  - If you swap in a handled jug, run `cut.py` — it reports enclosed holes for your new cutout so you can confirm the inner openings are transparent.

---

## 3. Palette & typography tokens

| Token | Value | Role (60-30-10) |
| --- | --- | --- |
| `--obsidian` | `#061310` | 60 % — page/hero ground, Deep Forest Obsidian |
| `--obsidian-2` / `--obsidian-3` | `#081A15` / `#0B241D` | panels, frame beds, dialog surface |
| `--ink` | `#03130D` | dark text on emerald buttons/chips |
| `--emerald` | `#10B981` | 10 % accent — CTA, rule lines, hover borders, active counter, italic headline |
| `--emerald-bright` / `--emerald-deep` | `#34D399` / `#059669` | hover lifts, progress gradient |
| `--platinum` | `#F1F5F9` | 30 % neutrals — primary text, chrome wordmark top, plate titles |
| `--sage` | `#94A3B8` | secondary copy, mono labels, hairline text |
| `--hairline` / `--hairline-soft` | `rgba(148,163,184,.22)` / `.14` | frame & plate borders, fact dividers |

- **Chrome wordmark gradient:** `linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 24%, #94A3B8 54%, #5EEAD4 80%, #10B981 100%)` with `-webkit-background-clip: text`, an emerald `drop-shadow(5px 5px 0 rgba(16,185,129,.22))` echo and a deep shadow.
- **Headline italic accent:** `linear-gradient(180deg, #A7F3D0, #10B981)` clipped to `em` text.
- **Buttons:** emerald primary (`#10B981` fill → `#34D399` hover, `#03130D` ink) and chrome ghost (platinum 28 % border → emerald border/text hover). Distinct primary CTA colour.

| Face | Weights | Licence | Use |
| --- | --- | --- | --- |
| **Bodoni Moda** | variable 400–900 (roman + italic) | SIL OFL 1.1 | HOLT wordmark, archive heading, plate titles, dialog titles, italic accent |
| **Switzer** | 400 / 600 / 700 | Fontshare ITF Free Font Licence | body, nav, buttons, captions |
| **Commit Mono** | 400 | SIL OFL 1.1 | archive codes, counters, eyebrows, footer |

- All six faces are inlined in `src/assets/fonts.css` (232 kB, built by `maren-v2-work/build_fonts.py`).
- `font-display: block` + a tiny `fonts-ready` first-paint gate in `index.html` means the page fades in once the inline fonts are decoded — **no fallback-metric reflow, CLS = 0**.
- Bodoni Moda display headings enable proportional lining figures (`font-feature-settings: 'pnum' 1`) so plate years and numbers sit on the baseline.

---

## 4. Component & behaviour inventory

```
templates/maren-holt-v2/
├─ index.html                 meta, OG, inline SVG favicon, fonts-ready gate
├─ vite.config.js             base './', cssCodeSplit false, assetsInlineLimit 4 MB
├─ package.json               vue ^3.5.13 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├─ sandbox.config.json        {"template":"static"}
├─ src/
│  ├─ main.js                 fonts.css + 4 stylesheets + App mount
│  ├─ App.vue                 skip link · HeroStage · PlateGrid · SiteFooter · PlateDialog
│  ├─ data/archive.js         studio copy · vessel/backdrop meta · 6 plates · 12 filmstrip frames
│  ├─ composables/useReducedMotion.js
│  ├─ components/
│  │  ├─ SiteHeader.vue       brand monogram (hover fill), Plates anchor, status pill (pulsing dot)
│  │  ├─ HeroStage.vue        band, backdrop, parallax listener, copy card, vessel plate
│  │  ├─ FilmStrip.vue        rail, drag/inertia, keys, wheel, buttons, wrap, auto-drift
│  │  ├─ PlateGrid.vue        12-col editorial grid, scroll reveals with sweep
│  │  ├─ PlateDialog.vue      native <dialog> modal lifecycle, prev/next, focus restore
│  │  └─ SiteFooter.vue       exactly two studio lines
│  ├─ styles/                 base.css · hero.css · plates.css · dialog.css
│  └─ assets/                 fonts.css · vessel-cutout.webp · photos/ (12 JPEGs)
├─ README.md
└─ dist/                      index.html + assets/index-*.js + assets/style-*.css
```

### Filmstrip (`FilmStrip.vue`)

- **12 frames:** 01 Flame-glaze · 02 Tidal Bowl · 03 Harbour Vessels · 04 Stacked bisque · 05 Wheel / wet clay · 06 Morning Cups · 07 Rim tests · 08 Glaze mix · 09 Celadon Study · 10 Kiln cycle · 11 Mould room · 12 Archive Shelf.
- **Frame ratios:** portrait frames 4:5, landscape frames 3:2 (class `is-wide`), height fixed to the rail so mixed orientations keep visual rhythm without cropping landscape subjects.
- **Pointer drag (mouse/pen):** `pointerdown` captures the pointer, `pointermove` maps horizontal drag to `scrollLeft`, `pointerup` applies decaying inertia (`× 0.93` per frame until < 0.4 px). Touch uses native horizontal panning (`touch-action: pan-x`, `overscroll-behavior-x: contain`).
- **Wheel:** horizontal trackpad deltas and `Shift + wheel` scroll the rail; a plain vertical wheel **passes through to the page** (never hijacked).
- **Keyboard:** with the rail focused — `ArrowRight` / `ArrowLeft` step one frame, `Home` jumps to 01, `End` jumps to 12. Buttons also wrap at both ends (Next at 12 → 01, Prev at 01 → 12).
- **Auto-drift:** gentle **~16 px/s** ambient drift (frame-rate independent `dt × 16`, committed in whole pixels because Chromium rounds `scrollLeft`). It pauses while dragging, hovering or focused and resumes ~1 s after the last interaction; fully disabled under reduced motion.
- **Counter & progress:** `01 / 12` updates from `scrollLeft`, progress bar uses `scaleX`; `aria-live="polite"` announces frame changes.
- **Edge scrims:** obsidian gradient fades left/right; the cutout and copy card sit above them on desktop.

### Six archival plates (`PlateGrid.vue` + `data/archive.js`)

| # | Title | Year | Material | Dimensions | Edition | Plate photo (Pexels) | Aspect |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | **Tidal Bowl** | 2026 | Ash-glazed stoneware | Ø 34 cm · H 12 cm | Edition of 8 | `#40895353` (wheel-bowl-16) | 16:10 |
| 02 | **Harbour Vessels** | 2025 | Unglazed stoneware | H 18–42 cm · 24 forms | Site series | `#32877675` (vases-workshop) | 4:5 |
| 03 | **Kiln Cycle** | 2025 | Stoneware · reduction firing | 1240 °C · 36 hours | Kiln record | `#10482695` (kiln-room) | 4:5 |
| 04 | **Morning Cups** | 2026 | Porcelain · celadon liner | H 7 cm · 220 ml | Edition of 12 | `#4830753` (handmade-cups) | 3:2 |
| 05 | **Celadon Study** | 2024 | Chrome-celadon glaze | 14 trials · refired ×2 | Glaze study | `#38517800` (green-pottery-fabric) | 2:3 |
| 06 | **Archive Shelf** | 2026 | Mixed stoneware & porcelain | Shelf 2.4 m · Refshaleøen | Studio archive | `#6692149` (ceramics-shelves) | 2:3 |

- **Desktop layout (≥ 1000px):** 12-column editorial mosaic with explicit row/column spans and staggered `margin-top` — plate 1 spans 7 cols, plate 2 sits right-aligned at cols 9–12 offset 68 px; plate 3 (4 cols) pairs with plate 4 (7 cols, offset 52 px); plate 5 (cols 2–6) pairs with plate 6 (cols 8–12, offset 88 px). No two plates share the same rectangle.
- **Tablet / landscape phone (620–999px):** compact 2-column mosaic; plate 1 spans both columns at 16:9, pairs below use alternating 4:5, 3:4, 1:1 crops and offsets.
- **Mobile (< 620px):** single column, 350px wide at 390px viewport, each plate keeps its own aspect ratio.
- **Hover-Delta on every plate:** lift `translateY(-5px)`, emerald border `rgba(16,185,129,.85)`, emerald glow ring, image zoom `scale(1.05)` + saturation lift, index chip turns emerald, emerald title underline scales from 18 % → 100 %, and the emerald **Inspect ↗** chip fades/slides in top-right (always visible at 94 % on touch devices). Keyboard `:focus-visible` triggers the same state plus a 2px emerald outline.
- **Scroll reveals:** IntersectionObserver adds `.is-in` (opacity + translateY only, so CLS stays zero). A scroll `sweep()` also reveals any plate above the viewport, so anchor jumps / End-key scrolls never leave skipped plates hidden.
- **Titles & captions:** image-first — only index, title, year · material on the card; the short poetic note lives in the dialog (zero dense spec walls).

### Plate inspection dialog (`PlateDialog.vue`)

- **Native `<dialog>`** opened with `showModal()` (top layer, `:modal`, inert background). Focus moves to the Close pill; Tab stays inside the modal; `Esc`, Close, or backdrop click closes it; focus returns to the triggering plate button.
- **Layout:** 2-column on desktop (media left, body right), stacked on mobile, compact 2-column on short landscape viewports (≤ 520px tall) where Close / Prev / Next remain visible and hittable without scrolling.
- **Body:** eyebrow `PLATE 0X / 06`, Bodoni title, one-paragraph note, 2×2 facts (Year · Material · Dimensions · Edition), Prev / counter / Next pills with wrap-around.
- **Scroll lock:** `html.is-modal-open { overflow: hidden }` toggled on open/close; cleaned up on Escape / backdrop / route unmount.
- **Reduced motion:** dialog animation disabled (`animation: none`), everything still opens/cycles/closes instantly.

### Footer (`SiteFooter.vue`)

Exactly two lines (and two visual lines at 390px too):

1. `■ Maren Holt — Emerald & Chrome Ceramic Archive · Refshaleøen, Copenhagen` (mobile: `Maren Holt — Ceramic Archive · Refshaleøen, CPH`)
2. `Studio enquiries studio@marenholt.dk · © 2026 · Plates 01–06` (mobile hides the trailing `· Plates 01–06`)

---

## 5. Photography manifest (real Pexels photos, pinned `&fm=jpg`)

Every photo below was downloaded from `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=…&fm=jpg` (HTTP 200 confirmed at fetch time), cool-graded, resized and re-compressed for inline delivery. No Unsplash/Pinterest/copyrighted pins, no procedural hero.

| Output file | Pexels ID | Photographer | Stored size | Bytes |
| --- | --- | --- | --- | --- |
| `photos/plate-tidal-bowl.jpg` | `40895353` | Vitaly Gariev | 1200×675 | 63 kB |
| `photos/plate-harbour-vessels.jpg` | `32877675` | Hang Thu | 900×1199 | 61 kB |
| `photos/plate-kiln.jpg` | `10482695` | Mavluda Tashbaeva | 900×1125 | 125 kB |
| `photos/plate-morning-cups.jpg` | `4830753` | Diana Light | 1200×800 | 53 kB |
| `photos/plate-celadon.jpg` | `38517800` | Jennelope | 820×1303 | 58 kB |
| `photos/plate-archive-shelf.jpg` | `6692149` | Tara Winstead | 820×1230 | 65 kB |
| `photos/strip-blowtorch.jpg` (backdrop + frame 01) | `14317761` | Ghanim Alfaraj | 1000×1250 | 41 kB |
| `photos/strip-wheel-hands.jpg` | `36717713` | Letícia Alvares | 1000×666 | 50 kB |
| `photos/strip-plates-stack.jpg` | `6611482` | Yan Krukau | 1000×666 | 34 kB |
| `photos/strip-mix-glaze.jpg` | `6023611` | Kampus Production | 1000×666 | 55 kB |
| `photos/strip-atelier.jpg` | `7221092` | cottonbro studio | 1000×666 | 64 kB |
| `photos/strip-bowls.jpg` | `28867386` | Lâm Thanh | 1100×618 | 44 kB |
| `vessel-cutout.webp` (rembg cutout) | `28486140` | Onur Kaya | 624×900 | 53 kB |

- **Total inline payload:** photos 711 kB raw → ~949 kB base64; cutout 53 kB → ~71 kB base64.
- **Cool archive grade (build step):** red × 0.93, blue × 1.075 + 0.012 lift, 42 % desaturation of warm orange/pink pixels toward luminance, +4 % contrast. Applied in `maren-v2-work/build_assets.py`; originals stay in `maren-v2-work/photos/final/src/`.
- **Verified in Chromium (local + live):** 20 rendered `<img>` elements — 20 loaded, `naturalWidth > 0`, 20/20 inline `data:image/*` (no runtime image requests). Pexels licence allows free commercial use without attribution; attribution is listed here for provenance.
- All images carry explicit `width` / `height` attributes plus CSS `aspect-ratio`, keeping CLS at zero.

---

## 6. Build, dist & deployment

```bash
cd templates/maren-holt-v2
npm install          # vue 3.5, vite 5.4, @vitejs/plugin-vue 5.2
npm run build        # → dist/index.html + dist/assets/index-*.js + dist/assets/style-*.css
npm run dev          # local Vite dev server
```

- **Vite config:** `base: './'` (portable on any sub-path), `build.cssCodeSplit: false`, `build.assetsInlineLimit: 4 * 1024 * 1024`.
- **Why one JS + one CSS + one HTML:** the CodeSandbox **Define API** stores text files only. All 12 JPEGs and the WebP cutout are inlined by Vite as `data:` URIs inside the single JS bundle, and all six WOFF2 faces live as `data:` URIs inside `src/assets/fonts.css` → the built CSS. The `dist/` folder is three text files (plus `sandbox.config.json` `{"template":"static"}` added at deploy).
- **Final dist:** `index.html` 2.9 kB · `assets/style-DyuCwrIX.css` 266 kB · `assets/index-DTqTKAV3.js` 1,134 kB → **1,402,532 chars** deployed.
- **Deploy script:** `maren-v2-verify/deploy.py` (POSTs `{files:{…}}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`, dry-run with `--dry`).
- **Live sandbox:** `24kvhv` → **https://24kvhv.csb.app/** · editor https://codesandbox.io/s/24kvhv. (CodeSandbox sandboxes are create-only without an account; older intermediate IDs like `nrjyv5` were superseded — share only `24kvhv`.)

---

## 7. Verification — 230 live checks, 0 failures

Playwright harness: `maren-v2-verify/verify.mjs` (run with `./runv.sh verify.mjs all` locally, or `BASE=https://24kvhv.csb.app/ LIVE=1 ./runv.sh verify.mjs <section>` against live). Live run summary: `maren-v2-verify/verify-summary-live.json`.

| Section | Viewport | Checks | Result |
| --- | --- | --- | --- |
| desktop-hero | 1440×900 | 69 | **69 / 0** |
| desktop-archive | 1440×900 | 23 | **23 / 0** |
| desktop-dialog | 1440×900 | 66 | **66 / 0** |
| mobile | 390×844 | 31 | **31 / 0** |
| landscape | 844×390 | 24 | **24 / 0** |
| reduced-motion | 1440×900 (`prefers-reduced-motion: reduce`) | 17 | **17 / 0** |
| **Total (live https://24kvhv.csb.app/)** | | **230** | **230 passed · 0 failed** |

What the gates prove:

- **0px overflow** — `document.documentElement.scrollWidth − innerWidth === 0` at 1440×900, 390×844, 844×390 (before/after scrolling, filmstrip drag, dialog open/close) and under reduced motion.
- **0 app errors / 0 failed app requests** — console errors + `pageerror` filtered only for documented CodeSandbox host-origin artefacts (the preview gate's `/api/v1/sandboxes/{id}/phishing` 400 fetch + the host shell's own Inter webfont request; the app itself loads only `Bodoni Moda`, `Switzer`, `Commit Mono`). Every section ended with 0 app errors.
- **Hover-Delta** — computed-style delta measured on every interactive control: brand monogram, header nav link, status pill, emerald CTA, chrome CTA, filmstrip button, filmstrip frame (lift + border + image zoom), plate card (6 properties changed: transform, border, shadow, CTA opacity, image transform, underline) and dialog Close / Prev / Next.
- **Zero-CLS** — Layout Instability API observer installed before first paint: **CLS 0.000** (0 shift entries) on desktop and mobile after load, parallax, hover, drag, wheel, scroll reveals and dialog open/close. The `fonts-ready` gate removed the single 0.033 font-swap shift measured in early testing.
- **Parallax** — `--px/--py` swing from > +0.5 / < −0.5 with cursor position, vessel shifts > 20 px, vessel transform is a `matrix3d`, wordmark moves too; frozen under reduced motion (bounding box unchanged, `--px` stays `0`).
- **Filmstrip** — baseline 01/12; Next → 02/12 at exactly `max/11` px; Prev → 01/12; pointer drag > 120 px with counter update; ArrowRight / Home / End; Next wraps end→start; Prev wraps start→end; horizontal wheel scrolls; vertical wheel scrolls the page (not hijacked); idle auto-drift measured at ~16 px/s; buttons are hit-tested with `elementFromPoint` (never covered by the vessel at 1440, 390 or 844).
- **Plate dialog** — all 6 plates open modal, correct title/eyebrow/facts, image loaded & > 700 px, fits 1440×900 / 390×844 / 844×390, note length bounded, Close focused, Escape closes + restores focus to the trigger, scroll lock toggled, Next/Prev walk and wrap, Close button closes, backdrop click closes, Tab focus stays inside the modal. In live runs the dialog was tested on every plate.
- **Cutout alpha** — canvas alpha audit on the shipped WebP: corners transparent, ~30 % transparent field, no opaque stray backdrop; OpenCV hole scan reported 0 enclosed holes.
- **Responsive layout** — hero fits 844px mobile viewport exactly; band-meta stays single-line at 390px; mobile single-column plates 350px; tablet 2-column plate mosaic (lead plate spans both columns, height < 2700px); landscape compact hero (subline hidden, 34px film buttons, copy + buttons in one row, band meta clear of header); footer is 2 paragraphs and 2 visual lines on desktop and mobile.
- **Reduced motion** — `scroll-behavior: auto`, vessel float / status pulse / scroll nudge animations ≤ 0.001 ms, plate & film transitions ≤ 0.001 ms, reveals instantly visible with no scroll, parallax inactive, filmstrip Next instant (no smooth scroll), auto-drift off, dialog opens with `animation: none`, all controls still work.
- **Screenshots captured from the live URL** (1440×900 tiles stitched): `downloads/maren-holt-v2-live.png` (1440×3606 full page) and `downloads/maren-holt-v2-plates.png` (1440×2618 archive section: heading + all six plates).

> Note on the CodeSandbox host shell: first visit to a `.csb.app` URL shows a one-time "Yes, proceed to preview" gate and the host iframe badge `#sb__open-sandbox…` ("Open Sandbox"); the gate button is clicked by the harness, the badge is hidden only for screenshots, and host-origin console/font noise is excluded from app-error counts.

---

## 8. Accessibility notes

- Skip link → `#archive`; one `<h1>` (screen-reader text "Maren Holt — Emerald & Chrome Ceramic Archive", visual letters aria-hidden); landmarks `header`, `main`, `section`, `footer`.
- Every control is a real `<button>` or `<a>` with a visible `:focus-visible` emerald outline; plates have descriptive `aria-label` ("Inspect plate 01: Tidal Bowl, 2026 — Ash-glazed stoneware").
- Filmstrip is a labelled `role="region"` with `tabindex="0"`, keyboard support and `aria-live` counter; decorative backsplash, scrims, vessel and ghost wordmark are `aria-hidden`.
- Dialog is native modal (`aria-labelledby`), traps focus, restores trigger focus; all images carry descriptive `alt` text (decorative backdrop `alt=""`).
- Colour contrast: platinum `#F1F5F9` on obsidian `#061310` ≈ 16.9:1; sage `#94A3B8` on obsidian ≈ 7.3:1; ink `#03130D` on emerald `#10B981` ≈ 8.0:1.
- Full `prefers-reduced-motion: reduce` path (see §7).

---

## 9. Edit & remix guide

### Change content
1. Copy lives in `src/data/archive.js`: `studio`, `plates[]` (id, slug, title, year, material, size, edition, note, alt, aspect ratio) and `filmFrames[]` (image, label, alt).
2. Copy card, band meta and footer read from the same file / components (`HeroStage.vue`, `SiteFooter.vue`).
3. Colours & fonts are CSS variables at the top of `src/styles/base.css`; the wordmark gradient is in `hero.css` (`.hero-word span`).

### Swap photos
- Drop new JPEGs into `src/assets/photos/` and update imports in `src/data/archive.js` (keep `width`/`height` accurate for Zero-CLS).
- For live CodeSandbox delivery keep files ≤ ~130 kB each so Vite inlines them as data URIs (`assetsInlineLimit: 4 MB`).
- To rebuild the cool grade or re-crop: edit `JOBS` in `maren-v2-work/build_assets.py` and run it.

### Swap the cutout
- Put a clean-background vessel photograph in `maren-v2-work/photos/cut-src/<name>.jpg`, run `python3 maren-v2-work/cut_one.py <name>` (uses `.rembg/models/isnet-general-use`, reports any enclosed holes), then copy `photos/cuts/<name>.png` through the cleanup block in `build_assets.py` → `src/assets/vessel-cutout.webp`.

### 5-minute cross-profession remix

| Profession | Swap these | Keep | Suggested palette pivot |
| --- | --- | --- | --- |
| **Ceramicist / potter** (default) | — | Everything | Obsidian + Emerald `#10B981` |
| **Industrial / furniture designer** | Title "Atelier Archive", 6 furniture plates, cutout → chair/lamp cutout | 4-plane hero, filmstrip, dialog, footer | Obsidian + Emerald + brushed platinum |
| **Architect / studio** | Plates → façades & models, filmstrip → site photos, band word → surname | 12-col mosaic, reveal sweep | Cobalt or emerald accents, same obsidian |
| **Photographer** | Plates → 6 series, filmstrip → contact sheet frames, cutout → camera/lens | Counter, wrap, drag inertia, dialog facts | Obsidian + chrome neutrals + one accent |
| **Fashion atelier** | Plates → lookbook 01–06, cutout → garment/mannequin, band → label name | Figure labels, italic accent, editorial grid | Any cool accent; keep Bodoni |
| **Florist / botanical studio** | Photos → arrangements & stems, material rows → seasonal notes | Hero filmstrip + plate dialog | Deep green + sage or dark plum |
| **Jeweller / object maker** | Plates → small objects macro, cutout → ring/vessel, facts → metal & stone | Hover-delta, dialog inspection, Zero-CLS gate | Obsidian + emerald + chrome |

**Stack reuse:** the three core pieces are framework-agnostic — the CSS parallax multiplier system (`--px/--py`), the scrollLeft filmstrip with wrap/drift, and the native `<dialog>` component — copy them into a static HTML page or a React/Next.js build without changing the visual result.

---

## 10. Deep typo-tolerant keyword block (main-site search)

Use this block for search indexing — every token below is relevant to this template.

**Identity & subject:** maren holt, maren holt v2, maren-holt-v2, emerald and chrome ceramic archive, emerald & chrome, emerald filmstrip, ceramic archive, ceramics portfolio, ceramicist portfolio, potter portfolio, pottery portfolio, pottery studio, ceramic studio, copenhagen ceramic studio, refshaleøen, refshaleoen, refshaleøen copenhagen, danish ceramics, scandinavian pottery, danish design, stoneware, celadon, chrome celadon, ash glaze, tenmoku (related), kiln, kiln cycle, 1240 °C, reduction firing, wheel-thrown, hand-built, vessels, bowls, cups, vases, ceramic vessel, glaze study, tidal bowl, harbour vessels, morning cups, archive shelf, studio archive, vol 02, 2024–26.

**Visual & interaction:** oversized top band, giant wordmark, holt wordmark, edge-to-edge typography, horizontal photo filmstrip, film strip, draggable filmstrip, drag to scroll, photo rail, photo carousel alternative, 3d parallax, cursor parallax, mouse parallax, pointer parallax, layered hero, 4-plane depth, perspective hero, rembg cutout, transparent cutout, vessel cutout, floating vessel, ceramic cutout, photo plates, work plates, archival plates, editorial grid, asymmetric grid, staggered mosaic, native dialog, modal inspection, plate dialog, plate modal, hover delta, hover lift, emerald glow, chrome gradient, glass caption card, film grain, scroll reveal, intersection observer, zero cls, no layout shift, reduced motion, prefers-reduced-motion, self-hosted fonts, woff2 data uri, no google fonts, no cdn, inline images, single bundle, static site, spa, vue 3, vue3, vuejs, vue 3.5, vite, vitejs, vite 5, composition api, script setup, vue transition, pexels photography, real photography, cool color grade, dark emerald theme, obsidian green palette, #061310, #10B981, #F1F5F9, #94A3B8, bodoni moda, switzer, commit mono, variable serif, didone, high contrast serif, editorial typography.

**Alternate professions / intent:** industrial designer, furniture designer, architect portfolio, interior designer, studio archive template, object designer, maker portfolio, craft portfolio, artisan portfolio, atelier website, minimal artist portfolio, dark portfolio template, visual-first portfolio, lean portfolio, one-page portfolio, portfolio redesign, template v2, second version, leftover redesign.

**Misspellings & aliases (typo tolerance):** templete, templte, tempalte, templat, portofolio, portfilio, potrfolio, porfolio, portfolow, protfolio, websit, webiste, vortfolio, desgin, disgne, dsgn, ceramcs, ceramix, ceramc, kermics, potery, pottrey, potteryy, ceramist, emrald, emerld, emergard, emerald, crome, chrom, chorme, filmstrp, flimstrip, flim strip, flimstrip, filmstirp, parralax, paralax, parallex, parrallax, parallax 3d, cuttout, cut-out, cut out, rem bg, remgb, transparant, trasnsparent, bodnoi, bodoni moda, swtizer, switzer font, comit mono, commit mono, vuee, veu, vieu, vte, vite, csb, codesandbox, csb.app, plate dialog, dibalog, diaglog.

**Comparison / alternatives:** awwwards style, behance style, dribbble style portfolio, editorial web design, minimal dark portfolio, horizontal gallery website, interactive photo gallery, ceramic artist website template, pottery website template, free portfolio template.

---

## 11. Credits & licences

- **Photography:** Pexels (`pexels.com`) — free to use under the Pexels Licence; photographers listed in §5.
- **Fonts:** Bodoni Moda © The Bodoni Moda Project Authors (SIL OFL 1.1) · Commit Mono © Eigil Nikolajsen (SIL OFL 1.1) · Switzer © Indian Type Foundry / Fontshare (ITF Free Font Licence). Self-hosted as WOFF2 data URIs.
- **Cutout tooling:** `rembg` (`isnet-general-use` ONNX model) + OpenCV + Pillow, run locally in `maren-v2-work/`.
- **Names, plate copy, dimensions, editions and studio details are sample content** for the template.

**Live preview:** https://24kvhv.csb.app/

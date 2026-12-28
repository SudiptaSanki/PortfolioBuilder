# Aurum Atelier — Silver & Sapphire Jewellery Studio (v2)

A lean, visual-first portfolio for a fine-jewellery atelier: a **split-screen interactive `clip-path` slider hero** that drags or hovers between raw silver casting and a finished sapphire piece, laid over a 4-plane real-photo 3D parallax stage with an oversized **AURUM** wordmark and a `rembg` sculpted silver ring cutout (inner ring hole fully transparent), followed by six jewellery plates with native `<dialog>` inspection and a two-line studio footer.

**Stack:** Vue 3.5.13 + Vite 5.4.21 · single static bundle · zero runtime CDN
**Live preview:** https://9cz58f.csb.app/
**CodeSandbox editor:** https://codesandbox.io/s/9cz58f
**Source folder:** `templates/aurum-atelier-v2/` (the old `templates/aurum-atelier/` stays untouched so earlier master archives never break)

---

## 1. Design thesis — Sapphire Night & Liquid Silver

The brief was to rebuild the early-December `aurum-atelier` leftover from scratch as a lean v2 in a cool **Sapphire Night & Liquid Silver** system, with zero info bloat:

- **Palette:** Sapphire Night `#050816`, Electric Sapphire `#3B82F6`, Liquid Silver `#F1F5F9`, Ice Blue `#93C5FD`. No warm cream, bone, espresso or terracotta anywhere in the UI.
- **Architecture:** full-bleed split-screen `clip-path` comparator hero (raw metal casting ↔ finished sapphire piece) → 4-plane 3D parallax stage + `rembg` silver ring cutout → 6 crisp visual-first jewellery plates with clean `<dialog>` inspection → minimal 2-line studio footer. No spec walls, no multi-page text dump.
- **Photography:** 9 real, licence-free Pexels photographs — 8 inlined photographs (2 hero, 6 plates) plus 1 cutout source (`#5370646`) — every URL pinned with `&fm=jpg`, HTTP 200 verified at fetch time and loaded in Chromium as inline data URIs. A subtle cool "sapphire grade" is baked into the JPEGs at build time so real photography sits inside the navy/sapphire palette.
- **Type:** self-hosted WOFF2 only — Italiana (display), Cormorant Garamond Italic (variable accent), Switzer (grotesque body), Commit Mono (labels) — inlined as `data:` URIs, **zero Google Fonts / CDN requests at runtime**.
- **Noise-free experience:** a first-paint gate holds `#app` until the inline fonts are decoded, so layout shift stays at **Zero-CLS (0 entries)** on desktop and mobile; the slider seam is animated by `transform` (not `left`) so dragging/hovering produces no layout shifts either.

---

## 2. Architecture — the 4-plane hero stage

| Layer | Plane | What it is | Asset | Motion / Z |
| --- | --- | --- | --- | --- |
| 1 | Raw casting | Full-bleed real photo of hands guiding a blue torch flame over silver castings on a soldering block | `photos/hero-raw.jpg` 1400×1400, 159 kB from Pexels `#15955332` | `translate3d(--px × -10px, --py × -7px)` |
| 2 | Finished sapphire | Portrait sapphire ring photograph revealed **right of the seam** by `clip-path: inset(0 0 0 var(--split))` | `photos/hero-finished.jpg` 1400×1745, 92 kB from Pexels `#18451697` | `translate3d(--px × -16px, --py × -10px)` inside a clipped window that stays pinned to the seam |
| 3 | Wordmark | Edge-to-edge **AURUM** display wordmark, silver→ice→sapphire gradient text with a deep shadow and sapphire glow | Italiana 400, `clamp(68px, 12.2vw, 186px)`, letter-spacing `.26em` | `translate3d(--px × 18px, --py × 10px)` |
| 4 | Ring cutout | `rembg` sculpted silver band with a continuous vine-scroll engraving, floating over the seam and sapphire photograph | `ring-cutout.webp` 707×715, 40.5 kB, alpha from Pexels `#5370646` | `translate3d(--px × 46px, --py × 28px) rotateY(--px × 10°) rotateX(--py × -7°)` + 7.5s float |
| — | Scrim / grid | Left-to-right legibility scrim, top/bottom vignette, 92px ice-blue blueprint grid with radial mask | CSS | static |

### Interactive clip-path slider

- **The seam is a real slider** — `role="slider"`, `tabindex="0"`, `aria-valuemin="8"`, `aria-valuemax="92"`, `aria-valuenow`, `aria-valuetext="54% raw metal casting, 46% finished sapphire piece"`.
- **Hover / pointer follow (mouse & pen):** `pointermove` maps cursor X to a percentage of the hero width, clamped to 8–92 %; the default rest position is **54 %**. A time-based exponential ease (`k = 1 − exp(−dt × 14)`) converges in ~350 ms at any frame rate.
- **Drag (mouse, pen & touch):** `pointerdown` on the handle (a 52px knob with an expanded 20px hit area and `touch-action: none`) latches the drag and keeps the position after release. Touch devices ignore hover, so drag is the touch interaction.
- **Keyboard:** with the handle focused — `ArrowLeft` / `ArrowDown` step −4 %, `ArrowRight` / `ArrowUp` +4 %, `PageDown` / `PageUp` ±10 %, `Home` → 8 %, `End` → 92 %. Keyboard adjustments are held (pointer-leave does not reset them).
- **Return home:** leaving the hero (pointer-leave / window blur) eases the split back to 54 % and parallax back to centre when the user was only hovering.
- **No layout shift:** `--split` (a percentage) drives `clip-path`; a matching pixel value `--split-px` (recomputed on resize) drives the seam line and handle with `transform: translate3d(...)`, never `left`.
- **Reduced motion:** the cursor listener is inert, `--px/--py/--split-px` transitions are disabled in CSS, the float animation stops and the handle pulse stops — drag and keyboard still move the seam exactly (user-driven, instant).

### Cursor-driven 3D parallax

- A `pointermove` listener on `window` (mouse/pen only; touch ignored) normalises the cursor to `--px` / `--py` ∈ `[−1, 1]` on `.hero`; every plane carries its own multiplier for true layered depth (`perspective: 1100px` on the ring stage, `preserve-3d` on the ring parallax wrapper).
- The same time-based exponential easing is shared by the split and parallax in a single `requestAnimationFrame` loop.
- Under `prefers-reduced-motion: reduce` the CSS pins `--px/--py` to `0`, removes all plane transforms, and the JS skips pointer parallax (verified: ring & wordmark bounding boxes do not move with the cursor).
- Touch / ≤900px layouts keep the GPU-friendly transforms but CSS disables them only via reduced motion; no horizontal overflow occurs because the hero is `overflow: hidden` and no plane is wider than the viewport.

### Ring cutout & inner negative-space check

- **Source:** Pexels `#5370646` ("Silver Ring in Close Up Photography" by The Glorious Studio), 6722×4489, downloaded at 1800px wide with `&fm=jpg`.
- **Extraction:** `rembg` (`isnet-general-use`), cropped to subject bbox, saved as 707×715 WebP q88 (40.5 kB) with `method=6`. Source PNG kept at `aurum-v2-work/photos/cuts/ring-closeup-hi.png`.
- **Inner negative space — the ring hole — is cleanly transparent:**
  - OpenCV connected-component hole scan on the shipped alpha reported **1 enclosed transparent component**: **228,580 px**, centred at (356, 380), **45.2 % of the 707×715 bbox**, with **centre alpha = 0.0** (fully transparent).
  - All four corner pixels have **alpha = 0**; transparent pixels are **66.7 %** of the bbox (fully cleared backdrop, no leftovers).
  - The Playwright harness repeats this audit on the live-rendered WebP via an offscreen canvas: corners `< 16`, ring-hole centre `< 16`, ring band top `> 180` — so the viewport photograph shows straight through the hole as the ring floats.
- A second candidate (`#15727970`, a gold snake ring on white) also isolated cleanly (hole alpha 0) but its warm gold clashed with the cool palette; `#5370646`'s engraved silver band was chosen for palette, scale and the clearly visible hole. `cut.py` reports holes for any replacement cutout.

---

## 3. Palette & typography tokens

| Token | Value | Role (60-30-10) |
| --- | --- | --- |
| `--night` | `#050816` | 60 % — Sapphire Night page/hero ground |
| `--night-2` / `--night-3` / `--ink` | `#070C22` / `#0B1433` / `#02040D` | panels, dialog surface, ink on sapphire |
| `--sapphire` | `#3B82F6` | 10 % Electric Sapphire — primary CTA, hover borders, slider dots, active rings |
| `--sapphire-bright` / `--sapphire-deep` | `#60A5FA` / `#2563EB` | hover lifts, gradient ends |
| `--silver` | `#F1F5F9` | 30 % Liquid Silver — primary text, plate titles, brackets |
| `--ice` | `#93C5FD` | Ice Blue — eyebrows, secondary labels, italic gradient start, focus ring |
| `--slate` | `#94A3B8` | mono meta, fact labels |
| `--hairline` / `--hairline-soft` | `rgba(147,197,253,.24)` / `.14` | borders, plate frames, clipboard dividers |

- **Wordmark gradient:** `linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 28%, #93C5FD 64%, #3B82F6 100%)` clipped to text, with `drop-shadow(0 10px 34px rgba(2,4,13,.65))` and a sapphire glow.
- **Headline italic accent:** `linear-gradient(180deg, #DBEAFE 0%, #93C5FD 45%, #3B82F6 100%)` clipped to `<em>` text (Cormorant Garamond Italic).
- **Buttons:** Electric Sapphire primary (`#3B82F6` fill, Sapphire Night ink → `#60A5FA` hover) and Liquid Silver ghost (silver 42 % border → solid silver with navy ink hover). The primary CTA colour is distinct from the silver neutral system.

| Face | Weights | Licence | Use |
| --- | --- | --- | --- |
| **Italiana** | 400 | SIL OFL 1.1 | AURUM wordmark, hero headline, plate titles, dialog titles |
| **Cormorant Garamond** (italic) | variable 400–600 | SIL OFL 1.1 | "sapphire." / "bench." accents |
| **Switzer** | 400 / 600 / 700 | Fontshare ITF Free Font Licence | body, nav, buttons, captions |
| **Commit Mono** | 400 | SIL OFL 1.1 | plate numbers, slider readout, eyebrows, footer |

- All six faces are inlined in `src/assets/fonts.css` (166 kB built by `aurum-v2-work/build_fonts.py`), `font-display: block` + a tiny `fonts-ready` first-paint gate in `index.html` → no fallback-metric reflow, **CLS = 0**.

---

## 4. Component & behaviour inventory

```
templates/aurum-atelier-v2/
├─ index.html                 meta, OG, inline SVG ring favicon, fonts-ready gate
├─ vite.config.js             base './', cssCodeSplit false, assetsInlineLimit 4 MB
├─ package.json               vue ^3.5.13 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├─ sandbox.config.json        {"template":"static"}
├─ src/
│  ├─ main.js                 fonts.css + 4 stylesheets + App mount
│  ├─ App.vue                 skip link · CompareHero · PlateGrid · SiteFooter · PlateDialog
│  ├─ data/collection.js      studio copy · hero/ring metadata · 6 plates
│  ├─ composables/useReducedMotion.js
│  ├─ components/
│  │  ├─ SiteHeader.vue       ring monogram (hover fill + rotate), Plates anchor, status pill
│  │  ├─ CompareHero.vue      split-screen clip-path slider, 4-plane parallax, cutout, copy
│  │  ├─ PlateGrid.vue        12-col editorial grid, scroll reveals with sweep
│  │  ├─ PlateDialog.vue      native <dialog> lifecycle, prev/next, Arrow keys, focus restore
│  │  └─ SiteFooter.vue       exactly two studio lines
│  ├─ styles/                 base.css · hero.css · plates.css · dialog.css
│  └─ assets/                 fonts.css · ring-cutout.webp · photos/ (8 JPEGs)
├─ README.md
└─ dist/                      index.html + assets/index-*.js + assets/style-*.css
```

### Six jewellery plates (`PlateGrid.vue` + `data/collection.js`)

| # | Title | Year | Material | Stone | Size | Edition | Plate photo (Pexels) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | **The Solitaire** | 2026 | 18k white gold | Brilliant-cut diamond, 1.4 ct | US 6 · band 2.1 mm | Edition of 1 | `#15684125` (Arif khan) |
| 02 | **Empire Necklace** | 2025 | 925 silver · rhodium finish | 34 unheated Ceylon sapphires | 42 cm drop · 34 stones | Edition of 3 | `#29986280` (The Glorious Studio) |
| 03 | **Velvet Drops** | 2026 | Rhodium-plated silver | Kite-cut blue kyanite | Drop 36 mm · pair | Edition of 12 | `#34010218` (Tahir Xəlfəquliyev) |
| 04 | **Signet No. IV** | 2025 | Brushed sterling silver | Three cabochon moonstones | Face 14 mm · US 9 | Edition of 8 | `#16266423` (Alex Lo) |
| 05 | **Ceylon, Loose** | 2026 | Loose stone | 3.2 ct cushion-cut sapphire | 8.9 × 8.1 mm · unheated | One of one | `#37702969` (Marian Florinel Condruz) |
| 06 | **Amethyst Orb** | 2024 | 925 silver chain | Violet sapphire orb | Pendant 18 mm · 45 cm | Edition of 6 | `#11215773` (Alexey Demidov) |

- **Desktop layout (≥ 1025px):** 12-column editorial grid with asymmetric rows — row 1: **7 + 5** columns (The Solitaire / Empire Necklace); row 2: **5 + 7** columns (Velvet Drops / Signet No. IV); row 3: **6 + 6** equal 16:10 cards (Ceylon, Loose / Amethyst Orb). The 7-column anchor cells define each row's 4:3 height; the 5-column partners stretch to fill the same row exactly, so every row shares one clean baseline while the column split alternates 7⁄5 → 5⁄7 → 6⁄6.
- **Tablet (≤ 1024px):** 2-column grid, every card 4:3.
- **Mobile (≤ 640px):** single column, 4:3 cards, the **Inspect ↗** chip stays visible (touch has no hover).
- **Hover-Delta on every plate:** lift `translateY(-8px)`, border turns Electric Sapphire, the icon chip turns sapphire with navy ink, the **Inspect ↗** chip fades/slides in top-right, the image zooms `scale(1.055)`, the bottom scrim deepens and the title brightens to pure white; keyboard `:focus-visible` triggers the same state plus a 2px ice outline.
- **Scroll reveals:** IntersectionObserver adds `.is-in` (opacity + translateY only, so CLS stays zero); a scroll `sweep()` also reveals plates already passed, so anchor jumps / End-key scrolls never leave skipped cards hidden.
- **Titles & captions:** image-first — only index, title, year · material on the card; the one-sentence note and 5 compact facts live in the dialog (zero dense spec walls).

### Plate inspection dialog (`PlateDialog.vue`)

- **Native `<dialog>`** opened with `showModal()` (top layer, inert background). Focus moves to the Close pill; Tab stays inside; `Esc`, Close or a backdrop click closes; focus returns to the triggering plate.
- **Layout:** 2-column on desktop (photo left 1.1fr, body right 0.9fr), stacked on mobile (photo 38svh max 340px), compact 2-column on short landscape viewports (≤ 560px tall) where Close / Prev / Next stay visible without scrolling.
- **Body:** eyebrow `PLATE 0X / 06`, Italiana title, one-paragraph note, 2-column facts (Year, Material, Stone, Size, Edition), Prev / counter / Next buttons with wrap-around; `ArrowLeft` / `ArrowRight` also step while the dialog is open.
- **Scroll lock:** `html.is-modal-open { overflow: hidden }` toggled on open/close and cleaned up on unmount.
- **Reduced motion:** dialog animation disabled, everything opens/cycles/closes instantly.

### Footer (`SiteFooter.vue`)

Exactly two lines at every breakpoint:

1. `◆ Aurum Atelier — Silver & Sapphire Jewellery Studio · Antwerp · Jaipur` (mobile: `Aurum Atelier — Jewellery Studio · Antwerp · Jaipur`)
2. `Studio enquiries studio@aurumatelier.studio · © 2026 · Plates 01–06 · Photographs via Pexels` (mobile hides the trailing credits)

---

## 5. Photography manifest (real Pexels photos, pinned `&fm=jpg`)

Every photo below was downloaded from `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=…&fm=jpg` (HTTP 200 confirmed at fetch time), cool-graded, resized and re-compressed for inline delivery. No Unsplash/Pinterest/copyrighted pins, no procedural hero.

| Output file | Pexels ID | Photographer | Role | Stored size | Bytes |
| --- | --- | --- | --- | --- | --- |
| `photos/hero-raw.jpg` | `15955332` | COPPERTIST WU | Plane 1 — raw silver casting with blue torch | 1400×1400 | 159.1 kB |
| `photos/hero-finished.jpg` | `18451697` | The Glorious Studio | Plane 2 — finished sapphire ring on black | 1400×1745 | 91.8 kB |
| `ring-cutout.webp` (rembg cutout) | `5370646` | The Glorious Studio | Plane 4 — engraved silver band, transparent hole | 707×715 | 40.5 kB |
| `photos/plate-solitaire.jpg` | `15684125` | Arif khan | Plate 01 — The Solitaire | 1100×1100 | 50.6 kB |
| `photos/plate-necklace.jpg` | `29986280` | The Glorious Studio | Plate 02 — Empire Necklace | 1100×1100 | 191.0 kB |
| `photos/plate-drops.jpg` | `34010218` | Tahir Xəlfəquliyev | Plate 03 — Velvet Drops | 1100×734 | 70.2 kB |
| `photos/plate-signet.jpg` | `16266423` | Alex Lo | Plate 04 — Signet No. IV | 1000×1500 | 108.1 kB |
| `photos/plate-ceylon.jpg` | `37702969` | Marian Florinel Condruz | Plate 05 — Ceylon, Loose | 1000×714 | 36.3 kB |
| `photos/plate-amethyst.jpg` | `11215773` | Alexey Demidov | Plate 06 — Amethyst Orb | 1100×734 | 47.3 kB |

- **Total inline payload:** 8 photos 754.3 kB raw → ~1,006 kB base64; cutout 40.5 kB → ~54 kB base64.
- **Sapphire grade (build step):** red × 0.915, blue × 1.085 + 0.010 lift, 48 % desaturation of warm pixels toward luminance, +6 % contrast, cool shadow tint `(0, .008, .028)`. Applied in `aurum-v2-work/build_assets.py`; originals stay in `aurum-v2-work/photos/final/src/`.
- **Verified in Chromium (local + live):** all 9 rendered `<img>` elements loaded, `naturalWidth > 0`, 9/9 inline `data:image/*` (no runtime image requests). Pexels licence allows free commercial use without attribution; attribution is listed here for provenance.
- All images carry explicit `width` / `height` attributes plus CSS sizing, keeping CLS at zero.

---

## 6. Build, dist & deployment

```bash
cd templates/aurum-atelier-v2
npm install          # vue 3.5, vite 5.4, @vitejs/plugin-vue 5.2
npm run build        # → dist/index.html + dist/assets/index-*.js + dist/assets/style-*.css
npm run dev          # local Vite dev server
```

- **Vite config:** `base: './'` (portable on any sub-path), `build.cssCodeSplit: false`, `build.assetsInlineLimit: 4 * 1024 * 1024`, `target: 'es2020'`.
- **Why one JS + one CSS + one HTML:** the CodeSandbox **Define API** stores text files only. All 8 JPEGs and the WebP cutout are inlined by Vite as `data:` URIs inside the single JS bundle, and all six WOFF2 faces live as `data:` URIs inside `src/assets/fonts.css` → the built CSS. `dist/` is three text files (plus `sandbox.config.json` `{"template":"static"}` added at deploy).
- **Final dist:** `index.html` 2.9 kB · `assets/style-*.css` 194.9 kB · `assets/index-*.js` 1,170.6 kB → **1,368,400 chars** deployed.
- **Deploy script:** `aurum-v2-verify/deploy.py` (POSTs `{files:{…}}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`, dry-run with `--dry`).
- **Live sandbox:** `9cz58f` → **https://9cz58f.csb.app/** · editor https://codesandbox.io/s/9cz58f. (CodeSandbox sandboxes are create-only without an account; share only this final ID.)

---

## 7. Verification — 153 live checks, 0 failures

Playwright harness: `aurum-v2-verify/verify.mjs` (run with `sh runv.sh verify.mjs all` locally, or `BASE=https://9cz58f.csb.app/ LIVE=1 sh runv.sh verify.mjs <section>` against live). Live run summary: `aurum-v2-verify/verify-summary-live.json`.

| Section | Viewport | Checks | Result |
| --- | --- | --- | --- |
| desktop-hero | 1440×900 | 54 | **54 / 0** |
| desktop-plates | 1440×900 | 38 | **38 / 0** |
| mobile | 390×844 | 28 | **28 / 0** |
| landscape | 844×390 | 17 | **17 / 0** |
| reduced-motion | 1440×900 (`prefers-reduced-motion: reduce`) | 16 | **16 / 0** |
| **Total (live https://9cz58f.csb.app/)** | | **153** | **153 passed · 0 failed** |

What the gates prove:

- **0px overflow** — `document.documentElement.scrollWidth − innerWidth === 0` at 1440×900, 390×844 and 844×390, before and after slider hover/drag/keyboard, scrolling, plate hover and dialog open/close, and under reduced motion.
- **0 app errors / 0 failed app requests** — console errors + `pageerror` filtered only for documented CodeSandbox host-origin artefacts (the preview gate's `/api/v1/sandboxes/{id}/phishing` request, host CORS noise). The app loads no third-party requests: fonts and images are data URIs inside its two bundle files.
- **Hover-Delta** — computed-style deltas measured on every interactive control: brand monogram (fill + rotate), header nav link, status pill, Sapphire CTA, Silver CTA, slider handle knob, plate card (transform, border, image zoom, CTA opacity, index chip, title, scrim) and dialog Close / Prev / Next.
- **Zero-CLS** — Layout Instability API observer installed before navigation: **CLS 0.000** on desktop after load, cursor parallax, hover-follow, drag, keyboard and pointer-leave; across plate scroll & reveals and dialog open/close; on mobile and landscape; and under reduced motion.
- **Clip-path slider** — initial split 54 % (clip-path `inset(0px 0px 0px 54%)`), hover at 80 % / 20 % moves split & `aria-valuenow`, clip-path value differs between positions, pointer-leave returns to 54 % and resets parallax, mouse drag latches at 70 % with `.is-dragging`, `ArrowLeft`/`ArrowRight`/`Home`/`End` step and clamp to 8–92 %, `aria-valuetext` reports the split.
- **Parallax** — `--px` flips sign across the hero; ring cutout moves > 12 px; wordmark moves too; frozen under reduced motion (bounding boxes unchanged, `--px = 0`, `--py = 0`, animations off, hover does not move the split), while drag & keyboard still work.
- **Ring-hole alpha audit** — live canvas audit of the shipped WebP: 707×715, all four corners alpha `< 16`, inner ring-hole centre alpha `< 16` (fully transparent), ring band opaque `> 180`.
- **Plate dialog** — all 6 plates open modal with the right title/eyebrow/5 facts; image loaded; Close focused; scroll lock toggled; fits 1440×900, 390×844 and 844×390; Next/Prev with wrap-around; `ArrowLeft`/`ArrowRight`; `Esc`, Close button and backdrop click all close; focus returns to the opening plate.
- **Real photography & fonts** — 9/9 images loaded from data URIs, 0 external image/font requests; `document.fonts.check` confirms Italiana, Cormorant Garamond italic, Switzer and Commit Mono loaded.
- **Screenshots captured from the live URL** (1440×900 tiles stitched): `downloads/aurum-atelier-v2-live.png` (1440×2957 full page) and `downloads/aurum-atelier-v2-plates.png` (1440×1979 plates section — heading + all six plates).

> Note on the CodeSandbox host shell: first visit to a `.csb.app` URL shows a one-time "Yes, proceed to preview" gate and the host iframe badge `#sb__open-sandbox…`; the gate button is clicked by the harness, the badge is hidden only for screenshots, and host-origin console/font noise is excluded from app-error counts.
>
> Note on the verification container: `/tmp` in this container is a 128 MB tmpfs, and with `--disable-dev-shm-usage` Chromium writes its compositor shared-memory tiles there — large jewellery photographs overflowed it and killed the renderer (`Target crashed`). `aurum-v2-verify/runv.sh` therefore exports `TMPDIR=/workspace/aurum-v2-verify/tmp` on the 241 GB workspace disk; with that in place every section completes cleanly (summary in `aurum-v2-verify/verify-summary-live.json`).

---

## 8. Accessibility notes

- Skip link → `#plates`; one `<h1>` (screen-reader text "Aurum Atelier — Silver & Sapphire Jewellery Studio", visual headline lines aria-hidden); landmarks `header`, `main`, `section`, `footer`.
- Every control is a real `<button>` or `<a>` with a visible `:focus-visible` ice outline; plates carry descriptive `aria-label` ("Inspect plate 01: The Solitaire, 2026 — 18k white gold, Brilliant-cut diamond, 1.4 ct").
- The clip-path comparator is a labelled `role="slider"` with `aria-valuemin/max/now/valuetext`, arrow/Page/Home/End keys and a 20px expanded hit area; decorative photographs, grid, scrim, wordmark and cutout are `aria-hidden`.
- Dialog is native modal (`aria-labelledby`), traps focus, restores trigger focus; every content image has descriptive `alt` (decorative planes `alt=""`).
- Colour contrast: Liquid Silver `#F1F5F9` on Sapphire Night `#050816` ≈ 18:1; Ice `#93C5FD` on Sapphire Night ≈ 10.9:1; Sapphire Night ink `#02040D` on Electric Sapphire `#3B82F6` ≈ 5.5:1; Slate `#94A3B8` on Sapphire Night ≈ 8:1.
- Full `prefers-reduced-motion: reduce` path (see §7).

---

## 9. Edit & remix guide

### Change content
1. Copy lives in `src/data/collection.js`: `studio`, `heroRaw`, `heroFinished`, `ring`, `plates[]` (id, slug, title, year, material, stone, size, edition, note, alt, position).
2. Hero copy, labels and footer read from the same file / components (`CompareHero.vue`, `SiteHeader.vue`, `SiteFooter.vue`).
3. Colours & fonts are CSS variables at the top of `src/styles/base.css`; the wordmark gradient is in `hero.css` (`.hero-word`).

### Swap photos
- Drop new JPEGs into `src/assets/photos/` and update imports in `src/data/collection.js` (keep `width`/`height` accurate for Zero-CLS).
- For live CodeSandbox delivery keep files ≤ ~150 kB each so Vite inlines them as data URIs (`assetsInlineLimit: 4 MB`).
- To rebuild the cool grade or re-crop: edit `JOBS` in `aurum-v2-work/build_assets.py` and run it.

### Swap the cutout
- Put a clean-background ring/pendant photograph in `aurum-v2-work/photos/cut-src/<name>.jpg`, add its name to `NAMES` in `aurum-v2-work/cut.py`, and run `python3 aurum-v2-work/cut.py` (uses `.rembg/models/isnet-general-use` and reports corners + enclosed holes + hole centre alpha). The chosen `ring-closeup` is re-extracted at 2400px inside `build_assets.py` → `src/assets/ring-cutout.webp`.

### 5-minute cross-profession remix

| Profession | Swap these | Keep | Suggested palette pivot |
| --- | --- | --- | --- |
| **Jeweller / object maker** (default) | — | Everything | Sapphire Night + Electric Sapphire |
| **Watchmaker / horology** | Plates → 6 calibres, cutout → watch case/gear with open centre, raw ↔ finished = movement vs cased watch | Split slider, 4-plane parallax, dialog, footer | Same navy + ice, or charcoal + amber |
| **Glassblower / ceramicist** | Plates → vessels, cutout → glass vessel (hole not required), raw ↔ finished = molten vs blown | Clip-path comparator, gallery, facts | Deep teal or obsidian green |
| **Fashion atelier** | Plates → lookbook 01–06, cutout → dress form or handbag with handle loop, raw ↔ finished = muslin vs couture | Editorial 7⁄5 grid, italic accent | Any cool accent; keep Italiana |
| **Interior / furniture studio** | Plates → chairs & lighting, cutout → chair silhouette, hero photos → workshop | Parallax typography + dialog | Charcoal + brass-free cool bronze / cobalt |
| **Photographer** | Plates → 6 series, cutout → camera lens (ring hole reads as lens barrel), raw ↔ finished = contact sheet vs print | Hover-delta, dialog, Zero-CLS gate | Any dark neutral + one electric accent |
| **Web designer / portfolio** | Keep as is and swap copy only | Full interaction stack | Swap `--sapphire` to any accent token |

**Stack reuse:** the core pieces are framework-agnostic — the `--px/--py` parallax multiplier system, the `--split` / `--split-px` clip-path comparator (hover + drag + keyboard), and the native `<dialog>` component — copy them into a static HTML page or a React/Next.js build without changing the visual result.

---

## 10. Deep typo-tolerant keyword block (main-site search)

Use this block for search indexing — every token below is relevant to this template.

**Identity & subject:** aurum atelier, aurum atelier v2, aurum-atelier-v2, aurum atelier 2, goldsmith portfolio, silver and sapphire jewellery studio, silver & sapphire, silver and sapphire jewelry studio, jewellery studio, jewelry studio, fine jewellery portfolio, fine jewelry portfolio, jewellery atelier, jewelry atelier, sapphire ring, blue sapphire, ceylon sapphire, unheated sapphire, silver ring, 925 silver, sterling silver, 18k white gold, signet ring, sapphire necklace, blue gemstone earrings, kyanite earrings, moonstone, moonstone signet, amethyst orb, loose sapphire, gemstone, gems, high jewellery, haute joaillerie, bespoke jewellery, commission a piece, atelier, bench jeweller, hand-forged silver, raw casting, lost-wax casting, metal casting, silver casting, finishing, engraving, the solitaire, empire necklace, velvet drops, signet no iv, ceylon loose, amethyst orb, vol 02, 2024–26, antwerp, jaipur.

**Visual & interaction:** split screen, split-screen, clip path, clip-path, clip-path slider, clip-path hero, image comparison slider, before-after slider, before and after, comparator, drag to compare, hover to compare, interactive slider, slider hero, seam, draggable handle, range slider, slider, 4-plane hero, four plane stage, layered hero, layered parallax, 3d parallax, cursor parallax, mouse parallax, pointer parallax, perspective hero, oversized wordmark, giant wordmark, aurum wordmark, gradient wordmark, silver gradient, sapphire gradient, rembg cutout, transparent cutout, ring cutout, sculpted ring, engraved silver band, floating ring, ring hole transparent, inner negative space, alpha check, real photography, pexels photography, cool color grade, sapphire night, electric sapphire, liquid silver, ice blue, #050816, #3b82f6, #f1f5f9, #93c5fd, six plates, jewellery plates, jewelry plates, visual-first, image-first, editorial grid, asymmetric grid, 7/5 grid, native dialog, dialog inspection, plate dialog, modal inspection, lightbox, hover delta, hover lift, hover zoom, scroll reveal, intersection observer, zero cls, no layout shift, reduced motion, prefers-reduced-motion, self-hosted fonts, woff2 data uri, no google fonts, no cdn, inline images, single bundle, static site, spa, vue 3, vue3, vuejs, vue 3.5, vite, vitejs, vite 5, composition api, script setup, pexels, real photos, dark blue theme, navy palette, sapphire blue palette, italiana, cormorant garamond, switzer, commit mono, display serif, variable italic, editorial typography.

**Alternate professions / intent:** watchmaker portfolio, horology portfolio, jewellery store website, jewelry shop template, jeweller website, gemologist portfolio, luxury brand landing page, fashion atelier, lookbook template, product showcase, object designer, artisan portfolio, craft portfolio, minimal luxury website, dark luxury template, visual-first portfolio, lean portfolio, one-page portfolio, portfolio redesign, template v2, second version, leftover redesign, unslop template.

**Misspellings & aliases (typo tolerance):** aurum atlier, aurumn atelier, aurum ateliar, arum atelier, aurum atieler, orum atelier, aruum, atelierr, atleir, saphire, sapphir, saphire, safire, sahpire, saphiere, jewellry, jewlery, jewelery, jwellery, jwellry, jewlry, jewely, jewellry studio, jewerly, jewlery studio, silve, silvre, sllver, siler, sterling sliver, engravng, engraving, engaving, rings, rng, saphire ring, sapphire rign, clipath, clip path slider, clippath, clip-path, clip pth, comparision, comparision slider, before/after, beforeafter, parralax, paralax, parallex, parrallax, parallax 3d, cuttout, cut-out, cut out, rem bg, remgb, transparant, trasnsparent, alpha transparant, italiana font, cormorant, cormarant, cormorant garamond, swtizer, switzer font, comit mono, commit mono, vuee, veu, vieu, vte, vite, csb, codesandbox, csb.app, platte, pltes, plates dialog, dibalog, diaglog, portofolio, portfilio, potrfolio, porfolio, portfolow, protfolio, websit, webiste, desgin, disgne, templte, tempalte, templat, templete, portfolo, portfoloi, portofolio template, jewelery portfolio.

**Comparison / alternatives:** awwwards style, behance style, dribbble style portfolio, editorial web design, minimal dark portfolio, luxury jewellery website, fine jewelry showcase, interactive image comparison website, clip-path hero website template, free portfolio template, pexels jewelry photos.

---

## 11. Credits & licences

- **Photography:** Pexels (`pexels.com`) — free to use under the Pexels Licence; photographers listed in §5.
- **Fonts:** Italiana © Santiago Orozco (SIL OFL 1.1) · Cormorant Garamond © Christian Thalmann (SIL OFL 1.1) · Switzer © Indian Type Foundry / Fontshare (ITF Free Font Licence) · Commit Mono © Eigil Nikolajsen (SIL OFL 1.1). Self-hosted as WOFF2 data URIs.
- **Cutout tooling:** `rembg` (`isnet-general-use` ONNX model) + OpenCV + Pillow, run locally in `aurum-v2-work/`.
- **Names, plate copy, dimensions, editions, prices and studio details are sample content** for the template; the studio, its people, pieces and contact address are invented. Replace them before using the template for a real practice.

**Live preview:** https://9cz58f.csb.app/

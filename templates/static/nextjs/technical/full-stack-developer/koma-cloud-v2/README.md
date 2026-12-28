# Koma & Cloud v2 — Magenta & Midnight Kinetic Motion Studio

A lean, visual-first single-page portfolio for a fictional kinetic motion studio in Lisbon making title sequences, brand motion and film identities. Built fresh as a v2 redesign of the old Koma & Cloud leftover `templates/koma-cloud-y2k/` (left untouched — there is no `templates/koma-cloud/` folder in this workspace; the older `templates/koma-kinetic/` is untouched too), in **Next.js 15.5.31 App Router with static export**, React 19.1.1 and plain CSS — no Tailwind, no UI library, no animation library, no runtime CDN fonts.

- **Live:** https://8xrjd8.csb.app/
- **Editor:** https://codesandbox.io/s/8xrjd8 (sandbox id `8xrjd8`, CodeSandbox Define API, static template)
- **Source:** `templates/koma-cloud-v2/`
- **Live screenshots:** `downloads/koma-cloud-v2-live.png` (1440×3555 full page) and `downloads/koma-cloud-v2-plates.png` (1440×2545 selected-reels section), both captured from the live `csb.app` URL.
- **Verification:** **413/413 local Playwright checks passed** across `1440×900`, `390×844`, `844×390` and `prefers-reduced-motion` (`104 + 103 + 103 + 103`) — **0 horizontal overflow**, **0 application errors**, **CLS = 0.0000** (initial → after full scroll), Hover-Delta passing on 7 controls, **19/19 unique in-page Pexels photographs loaded** in Chromium, and **44/44 production URLs returned HTTP 200 JPEG** (20 unique photo IDs including the cut-out source). **413/413 live checks passed** on `https://8xrjd8.csb.app/` in the same four modes.

> CodeSandbox sandboxes are create-only. Only `8xrjd8` should be shared; any earlier test sandbox is superseded.

---

## 1. What changed from v1 (the old `koma-cloud-y2k/`)

The old leftover is a four-page static HTML site from mid-December: a Y2K / Frutiger Aero portable synth lab (Koma & Cloud Unit 04) with cobalt and acid-lime glass, Michroma / Chakra Petch / Silkscreen fonts, a top-band wordmark, a Winamp status strip, spec matrices, an audio patch bay and a batch-reservation form. It is left **completely untouched** so older master zips and live links are unaffected.

v2 is a brand-new build in `templates/koma-cloud-v2/` — the same studio name, re-founded as a kinetic motion and film studio:

| | v1 (`templates/koma-cloud-y2k/`) | v2 (`templates/koma-cloud-v2/`) |
| --- | --- | --- |
| Stack | 4 × static HTML, vanilla JS | Next.js 15.5.31 App Router static export, React 19.1.1 |
| Pages | 4 (studio, hardware, lab, order) | 1 lean page: hero → 6 reels → 2-line footer |
| Subject | Portable synth hardware lab | Kinetic motion studio — title sequences, brand motion & film identity |
| Palette | Deep slate `#0B132B` / cobalt `#0284C7` / acid lime `#84CC16` on ice `#E8F4F8` | **Midnight Void `#070612` / Electric Magenta `#EC4899` / Ice White `#F8FAFC` / Cool Lavender `#A78BFA`** |
| Hero | Oversized top-band wordmark over 4-plane synth stage | **Flipped editorial left-bleed panorama** over a **4-plane real-photo 3D parallax stage** — projector-beam photograph, blueprint grid, Syne `KOMA & CLOUD` display title, `rembg` sculptural studio camera cut-out |
| Foreground | Retro Sony MD Walkman cut-out | **`rembg` (isnet-general-use) analog studio camera with wrist strap** — photographic cut-out; strap-loop inner negative space verified transparent |
| Work | 9 flip cards, spec sheets, patch bay, order flow | **6 crisp visual-first motion/film plates** in an asymmetric editorial mosaic + clean native `<dialog>` inspection |
| Type | Michroma / Chakra Petch / Silkscreen | **Syne** (display) / **Outfit** (body) / **Space Mono** (labels) — self-hosted WOFF2 data URIs |
| Copy | Telemetry, counters, forms, FAQ | Zero info bloat: one-line tagline, one-line plate briefs, 1–2 sentence notes |

---

## 2. Design system

### Palette — 60 / 30 / 10, strictly cool

| Role | Token | Hex | Share | Used for |
| --- | --- | --- | --- | --- |
| Dominant | `--ink` Midnight Void | `#070612` | 60% | Page ground, work section, footer, hero base |
| Raised neutral | `--ink-2` / `--ink-3` | `#0D0B1F` / `#141029` | — | Plate frames, dialog panel, header/footer wells |
| Secondary highlight | `--white` Ice White | `#F8FAFC` | 30% | `KOMA` wordmark, work heading, plate names, dialog titles |
| Secondary accent | `--lav` Cool Lavender | `#A78BFA` | — | Kickers, sub-labels, `CLOUD` gradient, grid ticks, focus accents |
| Accent | `--magenta` Electric Magenta | `#EC4899` | 10% | CTA fill, `&` ampersand, seam rule, plate hover border, active thumb, focus ring, cue |
| Accent bright / deep | `--magenta-bright` / `--magenta-deep` | `#F472B6` / `#BE185D` | — | Brand seal gradient, plate numerals, dialog kickers |
| Body neutral | `--mist` | `#B4B8D6` | — | Lede, body copy, metadata, nav links |
| Dim neutral | `--lav-dim` | `#7477A0` | — | Micro-labels, helper copy, secondary metadata |
| Ink on magenta | `--magenta-ink` | `#20030F` | — | Text on Electric Magenta fills (≈ 5.5 : 1) |
| Hairline | `--line` / `--line-strong` | `rgba(167,139,250,.18)` / `.36` | — | Borders, dividers, frame outlines |

**No warm cream, bone, espresso or terracotta anywhere.** Every neutral leans violet-blue. The hero panorama (a real projector photograph) is graded midnight-magenta in CSS (`saturate(.9) contrast(1.1) brightness(.84) hue-rotate(-14deg)` + a `#7C3AED → #EC4899 → #070612` `mix-blend-mode: color` tint layer), and the six plate photographs are cool-graded (`saturate(.82) contrast(1.06) brightness(.9) hue-rotate(-4deg)`, lifting to `1 / 1.06 / 1` + `scale(1.055)` on hover).

### Typography — self-hosted, zero external font requests

All four faces are inlined as **WOFF2 base64 data URIs** in `app/fonts.css` (134,578 bytes) — no Google Fonts / Fontshare / Typekit request at any point:

- **Syne** variable `wght 400–800` (SIL OFL 1.1, latin subset 34,608 B) — the `KOMA & CLOUD` wordmark, `&` ampersand, work heading, plate names, dialog titles, footer wordmark.
- **Outfit** variable `wght 100–900` (SIL OFL 1.1, latin subset 32,292 B) — lede, body, captions, dialog copy, footer line 1.
- **Space Mono** 400 / 700 (SIL OFL 1.1, latin subsets 16,520 B / 16,724 B) — kickers, indices, counters, metadata, buttons, footer line 2.

Type scale highlights: hero wordmark `clamp(3.6rem, 6.4vw, 6rem)` at `line-height .82` (measured separately: `KOMA` 474 px wide, `&` 63 px type / 80 px box, `CLOUD` 568 px wide at 1440×900, inside the 600 px type column); ampersand `clamp(2.3rem, 4.4vw, 4.2rem)` tilted −8°; work heading `clamp(2.1rem, 3.6vw, 3.5rem)`; plate names `clamp(1.1rem, 1.45vw, 1.42rem)` uppercase; dialog titles `clamp(1.45rem, 2vw, 2rem)`; mono labels 7.5–10.5 px with `.1–.28em` tracking.

**Font-load gate for Zero-CLS:** an inline script in `layout.js` adds `fonts-loading` to `<html>` before first paint; `globals.css` hides `body` while that class is present, and the script removes it on `document.fonts.ready` (1.2 s safety timeout). First paint therefore always uses the inlined faces and no text re-flows — measured CLS is **0.0000** in every mode.

**Syne width note:** Syne 800 is wide (`KOMA` ≈ 5.14 em, `CLOUD` ≈ 6.16 em). The desktop/mobile/landscape clamps were sized against measured glyph widths so `CLOUD` never exceeds its column (474 px / 336 px / 353 px at 1440 / 390 / 844).

---

## 3. Hero — flipped editorial left-bleed panorama over a 4-plane real-photo 3D parallax stage

The hero is a single continuous stage (`height: clamp(680px, 100svh, 980px)` on desktop, measured 1440×900) built from four depth planes plus a hairline grid. The composition is **flipped editorial, not split**: a left-bleed photograph fills the left 66% with a slanted right edge, a magenta/lavender seam rule marks that edge, the editorial type column sits in the right half, and the sculptural camera floats over the panorama just short of the type column.

| Plane | Selector | z-index | Content | Motion (CSS vars `--px`, `--py`, `--sy`) |
| --- | --- | --- | --- | --- |
| **L1 far** | `.hero__pan` | 1 | Real Pexels `#20728625` “Light of Projector” (Natasha Latinovska): a stacked projector in a flight case throwing a violet beam in a dark room. `left: -3vw; width: 66%`, `clip-path: polygon(0 0, 100% 0, calc(100% − clamp(44px,5.6vw,96px)) 100%, 0 100%)`, midnight-magenta grade + tint | `translate3d(-22px·px − 28px·sy, -14px·py, 0) scale(1.09)` |
| *(decor)* | `.hero__grid` | 3 | Blueprint vertical hairlines (12.5% pitch, masked to the right side), ruler ticks bottom-left, vertical outline word `KINETIC`, axis label `L1 — L4 · PARALLAX` | `translate3d(20px·px, 10px·py, 0)` |
| **L2 mid** | `.hero__seam` | 4 | 5 px magenta → lavender rule at `left: 63%`, `skewX(-5.8deg)`, magenta glow — follows the slanted panorama edge and passes behind the wordmark | static (layout) |
| **L3 front** | `.hero__type` | 20 | Kicker (`Kinetic Motion Studio — Lisbon, Portugal`), stacked `KOMA` / `&` / `CLOUD` (Ice White → Cool Lavender gradient clipped text, ampersand in Electric Magenta rotated −8°), one-line lede, `See the reels →` CTA, `Six reels · 2024—2026` meta | `translate3d(-9px·px, -50% − 7px·py − 18px·sy, 0)` |
| **L4 nearest** | `.hero__cam` | 30 | Transparent `rembg` sculptural analog studio camera with wrist strap (760 × 756 WebP data URI), plus a breathing magenta/lavender radial glow and a slow 22 s conic-gradient ring behind it | `translate3d(46px·px + 16px·sy, 16px·py − 56px·sy, 0)`; inner `.hero__cam-float` bobs ±8 px / rotates ±1° over 7.2 s |

Additional hero furniture:

- **Header** — gradient magenta→lavender brand seal + `KOMA & CLOUD / Motion Studio · Lisbon` (Syne 800 + Space Mono), `Reels` (`#work`) and `Contact` (`mailto:`) nav links.
- **Bottom editorial bar** (`.hero__bar`, z 40, 56–66 px) — `Studio — Lisbon, Portugal — est. 2015`, `Coordinates — 38°43′N — 9°08′W`, and the `Selected reels — 06 ↓` cue; blurred midnight gradient with a 1 px top hairline.
- **Pointer & scroll loop** — one `requestAnimationFrame` loop reads pointer position over the hero (`--px`, `--py` in −0.5…0.5) and scroll depth (`--sy` in 0…1), eases with a 0.1 lerp, and writes CSS custom properties plus `data-px/py/sy` attributes (used by the verification harness). When idle it drifts on a slow sine/cosine so touch devices still feel depth. Measured: pointer to 84% / 26% moves `--px` to **+0.237**, all four planes change transform; scroll to 30% gives `--sy = 0.300`.
- **Measured desktop geometry (1440×900):** hero `0,0 1440×900`; panorama `x −43→907, 950×900`; camera `x 344→760, y 190→604` (416×414); type `x 761→1361, y 239→661` (600×422); title `y 287→495`; bar at base. Camera clears the type column by 1 px and floats 415 px over the panorama.
- **Responsive hero:**
  - `> 980px` — absolute 4-plane stage described above.
  - `≤ 980px` (`390×844` measured) — stacked flex column: full-width panorama band `−31→421, y 0→456` (452×456, slanted bottom edge); camera `176→388, y 62→273` (212×211) floating top right inside the band below the header; type block `0,70 390×770` overlapping the band's lower edge (kicker at y ≈ 470, band bottom 456); title `y 509→635`; bar relative at the bottom. Hero height 932 px (min 100svh).
  - `(orientation: landscape) and (max-height: 560px) and (min-width: 640px)` (`844×390` measured) — single-viewport absolute stage exactly 390 px tall: panorama `−25→464, 490×390`, camera `246→449, y 95→296` (203×201) between panorama edge and type, type `x 458→818, y 83→316` (360×233), lede visible, bar 40 px.
- **Reduced motion** — the hook `useReducedMotion()` sets `.hero.is-reduced` / `data-reduced="1"`; the rAF loop never starts; the CSS `prefers-reduced-motion` block zeroes every parallax transform and idle animation while keeping type vertical centring (`translate3d(0,-50%,0)`), landscape type centring (`-48%`) and landscape camera centring (`-50%`). All controls and dialog interaction remain fully functional; measured 0 running animations.

### Studio camera cut-out (`public/koma-camera-cut.webp` → `app/cutout.js`)

- **Source:** Pexels photo **`#4219113`** “Vintage Camera on White Background” by **craveiro_ pics** (Pexels licence), 4971 × 5184 original; fetched at `w=2400&fm=jpg` (2400 × 2503).
- **Processed locally** with **`rembg` 2.0.92** (`new_session('isnet-general-use')`, `post_process_mask=True`); silhouette bounding box `(456, 540)–(1653, 1730)` = 1197 × 1190.
- **Inner negative space (wrist-strap loop) verified transparent:** rembg already outlined the enclosed loop (9,575 enclosed transparent pixels at 2400 scale); `koma-v2-work/build_cutout.py` additionally punches residual near-white pixels inside the loop (luminance > 170, saturation < 42, dilated + feathered) — 6,886 pixels cleared. In the final cut-out the enclosed loop holds **4,075 transparent pixels**; loop centre `(49, 86)` has alpha **0**.
- Cropped with a 12 px pad, LANCZOS-resized to **760 × 756**, encoded WebP q88 method 6 at **44,548 bytes**.
- Because CodeSandbox’s static Define API stores text only, the WebP is embedded as a `data:image/webp;base64,…` URI in `app/cutout.js` (59,876 bytes JS module). `public/koma-camera-cut.webp` is kept as the editable master asset and copied to `out/`, but is not referenced at runtime.
- **In-browser canvas alpha probe on the live page (760×756):**
  - camera body `(430, 430)` → alpha **255** (opaque)
  - strap-loop inner negative space `(49, 86)` → alpha **0** (cleanly transparent)
  - outer corner `(2, 2)` → alpha **0**; all four corners 0
  - probe window `(10, 10, 140×220)` across the strap loop: **77.1 % transparent / 18.8 % opaque** (the rest is the antialiased strap edge).

### Footer — exactly 2 lines

1. `Koma & Cloud — Kinetic Motion Studio, Lisbon, Portugal` (Outfit with Syne 800 wordmark)
2. `studio@komaandcloud.studio · Instagram · © 2026 — KOMA & CLOUD` (Space Mono, 9 px; links shift to Electric Magenta on hover)

Measured footer height: **110 px**; `.foot__line` count: 2.

---

## 4. Selected reels — 6 visual-first plates + `<dialog>` inspection

Each plate is a semantic `<button aria-haspopup="dialog" aria-controls="plate-dialog">` wrapping a fixed-aspect frame (cover photograph, veil gradient, `PLATE 0n` numeral, hover `Inspect ↗` pill) and a two-line caption (uppercase Syne name + Space Mono programme · place · year). Hover/focus lifts the image `scale(1.055)`, switches the frame border to Electric Magenta with a soft glow, reveals the Inspect pill, shifts the title 4 px and brightens the metadata.

| Plate | Title | Programme · Place · Year | Shape | Views (Pexels IDs) | 1-line brief |
| --- | --- | --- | --- | --- | --- |
| 01 | **Afterimage** | Title sequence · Lisbon · 2026 | wide 16:10 | 32728014, 34084909, 3921045 | A main title cut in negative light — one frame held and burned. |
| 02 | **Pulse Theory** | Brand motion · Porto · 2025 | tall 4:5 | 30558537, 11829358, 14212241 | A moving identity that breathes to a 120-bpm grid. |
| 03 | **Prism Hours** | Stage visuals · Madrid · 2025 | tall 4:5 | 41023023, 5389619, 5405838 | Refracted film loops for a concert hall at midnight. |
| 04 | **Cloud Index** | Film identity · London · 2025 | wide 16:10 | 7676856, 8339244, 4486665 | A studio ident that stutters and reforms like weather. |
| 05 | **Ribbon Echo** | Music video · Amsterdam · 2024 | wide 16:10 | 10910560, 13696617, 33049091 | One continuous light ribbon, folded through a night club. |
| 06 | **Midnight Reel** | Broadcast ident · Kyoto · 2024 | tall 4:5 | 39587241, 7991491, 8774464 | A 3 a.m. channel ident that never fully wakes up. |

### Asymmetric editorial mosaic

- **Desktop (> 1020 px):** 12-column grid, 3 wide + 3 tall plates, staggered with margins: `01` cols 1–7 row 1 (wide) · `02` cols 9–12 row 1 (tall, offset 36–72 px) · `03` cols 1–4 row 2 (tall) · `04` cols 6–12 row 2 (wide, offset 48–96 px) · `05` cols 1–7 row 3 (wide) · `06` cols 9–12 row 3 (tall, offset 32–64 px). Measured aspect ratios 1.60 (wide) and 0.80 (tall); work section `y 900→3445`.
- **Tablet (≤ 1020 px):** 2-column grid (1, 4, 5 full width) with `Inspect` pills permanently visible.
- **Phone (≤ 680 px):** single column; work head stacks; aside becomes left-aligned; wide frames become 4:3.
- Caption below each frame keeps only the title and one mono meta line; the cover `alt` text is descriptive.

### Native `<dialog>` inspection sheet

- Opens via `showModal()` (true modal, `:modal` verified), locks `html` scroll with `.is-locked`, closes on **Escape** (`cancel` event synced to React state), **× close button** or **backdrop click** (`e.target === dialog`), and returns focus to the exact plate button that opened it (`focus({ preventScroll: true })`).
- **Layout:** two-column sheet on desktop (`min(1060px, 92vw)`; measured 1060 × 559 at 1440×900) — photo frame 16:10 + three view thumbnails on the left, kicker / title / place·year / view caption / brief / 1–2 sentence note / Prev–Next nav on the right. At ≤ 760 px it stacks into a scrollable 4:3 frame + details panel (94vw × 90vh max, measured inside 390×844); in short landscape it locks to 94vh with a flexible photo frame and scrolling side column (verified inside 844×390).
- **Navigation:** `Prev` / `Next` buttons cycle all six reels with wrap-around; `←` / `→` arrow keys do the same while open; switching reels resets the view counter to `01 / 03`; each reel has three thumbnails (`aria-pressed`, active Electric Magenta outline) that swap the main 1600 px view and caption. Counters read `view 0n / 03` and `plate 0n / 06`.
- **No heavy specs** — only kicker, title, meta, view caption, one-line brief and one short note.
- Titles are styled uppercase via CSS `text-transform`; `data.js` keeps title case and the accessible names read “Inspect Afterimage — Title sequence, Lisbon, 2026”.

---

## 5. Verification — 413/413 local checks + 413/413 live checks

Harness: `koma-v2-verify/verify.mjs` (Playwright against Chromium headless). Container Chromium temp files live on the large filesystem (`TMPDIR=/workspace/koma-v2-work/tmp` in `koma-v2-verify/run.sh`); `koma-v2-verify/retry.sh` retries a run when the shared container PID/thread limit temporarily blocks Chromium launch.

### Local results (`out/` served on 127.0.0.1:4433)

| Mode | Viewport | Local `out/` | Horizontal overflow | App errors | CLS (initial → after scroll) |
| --- | --- | --- | --- | --- | --- |
| Desktop | 1440×900 | **104 / 104** | 0 px | 0 | 0.0000 → 0.0000 |
| Mobile | 390×844 | **103 / 103** | 0 px | 0 | 0.0000 → 0.0000 |
| Landscape | 844×390 | **103 / 103** | 0 px | 0 | 0.0000 → 0.0000 |
| Desktop, `prefers-reduced-motion` | 1440×900 | **103 / 103** | 0 px | 0 | 0.0000 → 0.0000 |

Local console is completely empty. Result files: `koma-v2-verify/verify-local-{desktop,mobile,landscape,desktop-reduced}.json`; logs `koma-v2-verify/log-local-*.txt`; photo HTTP audit `koma-v2-verify/photos-http.json` (`koma-v2-work/check_photos.py`).

### Live results (`https://8xrjd8.csb.app/`)

| Mode | Viewport | Live `csb.app` | Horizontal overflow | App errors (host noise excluded) | CLS (initial → after scroll) |
| --- | --- | --- | --- | --- | --- |
| Desktop | 1440×900 | **104 / 104** | 0 px | 0 (3 host-origin phishing/CORS console lines) | 0.0000 → 0.0000 |
| Mobile | 390×844 | **103 / 103** | 0 px | 0 (3 host-origin lines) | 0.0000 → 0.0000 |
| Landscape | 844×390 | **103 / 103** | 0 px | 0 (3 host-origin lines) | 0.0000 → 0.0000 |
| Desktop, `prefers-reduced-motion` | 1440×900 | **103 / 103** | 0 px | 0 (3 host-origin lines) | 0.0000 → 0.0000 |

Result files: `koma-v2-verify/verify-live-{desktop,mobile,landscape,desktop-reduced}.json`; logs `koma-v2-verify/log-live-*.txt`. The 3 raw console lines on live are CodeSandbox's own `/api/v1/sandboxes/8xrjd8/phishing` 400 + CORS messages, identical to every prior static `csb.app` deploy in this workspace.

### What the 100+ checks per mode cover

- **Zero-CLS** — `PerformanceObserver({ type: 'layout-shift', buffered: true })` injected before load; CLS measured after 2.4 s settle and again after scrolling the full page. All **0.0000** (font-load gate + fixed aspect-ratio frames + explicit `width`/`height` + CSS-only hero layout).
- **Hover-Delta (7 controls, all pass)** — computed-style signatures on element + descendants captured at rest and under the pointer (480 ms settle):
  - nav `Reels` link: `color rgb(180,184,214) → rgb(248,250,252)` (+ underline scaleX)
  - hero CTA: `transform none → matrix(1,0,0,1,0,-2)`, `color rgb(32,3,15) → rgb(7,6,18)`, background → Ice White, box-shadow
  - plate 01 button: frame `border-color rgba(167,139,250,.18) → rgb(236,72,153)` (+ image scale, Inspect pill opacity, title shift/color)
  - footer email link: `color rgb(180,184,214) → rgb(236,72,153)`
  - dialog close: `background rgba(7,6,18,.74) → rgb(236,72,153)`, `color rgb(248,250,252) → rgb(32,3,15)`
  - dialog Next: `transform none → matrix(1,0,0,1,0,-1)`, color → dark ink, background → magenta
  - dialog thumbnail: `transform none → matrix(1,0,0,1,0,-2)`, `border-color rgba(167,139,250,.18) → rgb(167,139,250)`; active state magenta outline
- **Hero** — title `KOMA & CLOUD`, aria-label `Koma & Cloud`, kicker `KINETIC MOTION STUDIO — LISBON, PORTUGAL`, one-line lede (83 chars), `#work` CTA, 4 planes + grid present with z-order `1 < 3 < 20 < 30`, backdrop photograph loaded (`images.pexels.com` + `&fm=jpg`), cut-out data URI 760 × 756, bottom bar content, CTA unobstructed (`elementFromPoint` inside CTA), title clear of the bar, plus geometry per mode (desktop: panorama bleeds off left edge, type in right half, camera floats over the panorama seam; mobile: full-width band, type overlaps band edge, camera floats top right inside band; landscape: single-viewport stage fits, camera between panorama edge and type).
- **Parallax** — pointer moved to 84% / 26% of hero: `--px` moves from idle drift to **+0.237** and all four planes change transform (pan, grid, type, camera); scroll to 30% of viewport: `--sy = 0.300` and pan/camera shift. Motion check: 4 running animations (camera float, glow breathe, ring spin, cue drop).
- **Reduced motion** — `data-reduced="1"`, `--px/--py/--sy` stay `0` after pointer & scroll, pan/grid/camera transforms are `none`, type keeps only vertical centring matrix with zero X translation (landscape camera retains only its `-50%` centring), **0 running animations**, and the full dialog/hover suite still passes.
- **Cut-out alpha** — in-browser canvas probe as listed in §3 (body 255, loop centre 0, corner 0, loop window 77.1 % transparent / 18.8 % opaque).
- **Plates** — 6 buttons, uppercase titles in order (`AFTERIMAGE → MIDNIGHT REEL`), every cover complete with `naturalWidth > 0` and `&fm=jpg`, 3 wide + 3 tall shapes, dialog semantics attributes.
- **Dialog** — full open/state/close cycle for all six reels plus: modal match, scroll lock/unlock, title/kicker/meta/view count/plate index, 3 thumbnails all loaded, thumbnail view switching (all 18 views verified loaded at 1600 px), Next/Prev wrap-around, ArrowRight/ArrowLeft, close via button + Escape + backdrop click (rotating methods across reels), focus return to opener, sheet fully inside viewport each time.
- **Photos** — **19 unique in-page Pexels IDs loaded** in Chromium (1 hero + 18 reel views; covers are the first view of each reel — 7 photos in the resting DOM + 12 further unique view/thumb IDs from the dialogs); separate Python audit confirmed **44/44 production URLs** (hero at 2400, 6 covers at 1100/1400, 18 views at 1600, 18 thumbnails at 420, cut-out source at 2400) returned **HTTP 200 `image/jpeg`** — 20 unique photo IDs.
- **Footer & fonts** — 2 `.foot__line` rows, 110 px tall, copy checks, Syne + Outfit + Space Mono loaded, 0 external font `<link>`s.

---

## 6. Live deployment & screenshots

### 6.1 Deployment to CodeSandbox (`koma-v2-verify/deploy.py`)

- POSTs a `{ files: { path: { content } } }` map to `https://codesandbox.io/api/v1/sandboxes/define?json=1` with `sandbox.config.json` = `{"template":"static"}`.
- Uploads **20 text files / 1,115,021 chars**: `index.html`, `404.html`, `index.txt`, all 16 JS/CSS/TXT files under `_next/`, and `sandbox.config.json`. Single route, so no App Router `.html` flattening or `next/link` workarounds are needed (navigation is in-page `#work` / `#top` anchors, a `mailto:` link and one external Instagram link).
- Binary handling: fonts are WOFF2 data URIs inside the CSS bundle; the camera cut-out is a WebP data URI inside the page JS chunk; the hero panorama and all 18 reel views are remote Pexels URLs pinned with `&fm=jpg`. The deploy script asserts no binary asset reference remains in the text payload.
- Final sandbox: **`8xrjd8`** → https://8xrjd8.csb.app/ · https://codesandbox.io/s/8xrjd8

### 6.2 Live verification results

See §5 table — 413/413 checks passed on the live URL (104 + 103 + 103 + 103), 0 px overflow, CLS 0.0000, 0 application errors, 19 unique Pexels photos loaded.

### 6.3 Live screenshots

Captured from the live URL with `koma-v2-verify/live-tiles.mjs` (desktop 1440×900 viewport tiles, host “Open Sandbox” iframe suppressed, last tile clamped to `scrollHeight − 900`) and stitched with `koma-v2-verify/stitch_live.py`:

- `downloads/koma-cloud-v2-live.png` — 1440 × 3555 full page (hero + six reels + 2-line footer)
- `downloads/koma-cloud-v2-plates.png` — 1440 × 2545 selected-reels section (heading + six plates)

---

## 7. Project structure

```
templates/koma-cloud-v2/
├── package.json                 next 15.5.31 · react 19.1.1 · react-dom 19.1.1
├── next.config.mjs              output: 'export', trailingSlash: true, images.unoptimized
├── sandbox.config.json          {"template":"static"}
├── README.md
├── public/
│   └── koma-camera-cut.webp         editable master cut-out (760×756, 44,548 B)
├── app/
│   ├── layout.js                metadata, viewport, CSS imports, font-load gate script, skip link, footer
│   ├── page.js                  <Hero /> + <Plates />
│   ├── data.js                  STUDIO, HERO, 6 PROJECTS (single content source)
│   ├── cutout.js                base64 WebP data URI + dimensions (760×756)
│   ├── fonts.css                @font-face WOFF2 data URIs (Syne, Outfit, Space Mono)
│   ├── components/
│   │   ├── Hero.jsx             flipped editorial 4-plane stage + rAF parallax + header + bar
│   │   ├── Plates.jsx           6 reels + native <dialog> inspection state machine
│   │   ├── SiteFooter.jsx       2-line studio footer
│   │   └── useReducedMotion.js  prefers-reduced-motion hook
│   └── styles/
│       ├── globals.css          tokens, reset, font-load gate, skip link, reduced-motion freeze
│       ├── hero.css             hero planes, seam, camera + glow + ring, responsive + short landscape
│       ├── plates.css           12-column asymmetric mosaic, hover states, tablet/phone
│       ├── dialog.css           native dialog sheet, backdrop, thumbs, viewport-fit variants
│       └── footer.css           two-line footer
└── out/                         Next static export (index.html, 404.html, _next/…, koma-camera-cut.webp)
```

### Build & run

Node v20.18.1 was used (`tools/node-v20.18.1-linux-x64/bin`).

```bash
cd templates/koma-cloud-v2
npm install          # if node_modules is absent; package.json is self-contained
npm run dev          # http://localhost:3000
npm run build        # writes static export to out/
npx serve out        # or any static server
```

In this workspace `node_modules` is a symlink to the existing Next 15.5.31 install and is excluded from master zips.

Working files kept outside the template: `koma-v2-work/` (Pexels candidates `candidates.py` + contact sheets, cut-out pipeline `build_cutout.py` + `cut-meta.json`, font fetch + `build_fonts.py` + `fonts/`, `check_photos.py`) and `koma-v2-verify/` (Playwright harness `verify.mjs`, `run.sh`, `retry.sh`, `look.mjs`, `shots.mjs`, `measure.mjs`, `deploy.py`, `live-tiles.mjs`, `stitch_live.py`, result JSONs and logs).

---

## 8. Customising

- **Content (studio name, tagline, reels, places, notes, photo IDs):** edit `app/data.js` only — `STUDIO`, `HERO.panorama`, `HERO.kicker`, `HERO.titleTop/titleAmp/titleBottom`, `HERO.cta`, and the six entries of `PROJECTS`. The mosaic shapes are driven by `shape: 'wide' | 'tall'` plus the nth-child grid rules in `app/styles/plates.css`.
- **Colours:** all tokens live at the top of `app/styles/globals.css` (`--ink`, `--ink-2`, `--white`, `--mist`, `--lav`, `--lav-dim`, `--magenta`, `--magenta-bright`, `--magenta-deep`, `--magenta-ink`, `--line`, `--line-strong`).
- **Camera cut-out:** replace `public/koma-camera-cut.webp` (keep the 760:756 ratio or update `CAM_W/CAM_H`), then re-encode it into `app/cutout.js` as a `data:image/webp;base64,…` string for csb deployment. Any `rembg`-style transparent product PNG/WebP works; keep any enclosed negative space (strap loop, handle hole) truly transparent.
- **Fonts:** `app/fonts.css` is generated from local WOFF2 files as base64 data URIs; swap the `@font-face` blocks or regenerate with the same pattern. No CDN links needed. Remember Syne is wide — re-check the title clamps if you change faces.
- **Copy tone:** keep the hero lede to one sentence, each reel `brief` to one line and `note` to 1–2 short sentences — the lean layout has room for exactly that.

---

## 9. Photography credits (Pexels licence)

All photographs are from [Pexels](https://www.pexels.com) under the [Pexels licence](https://www.pexels.com/license/) — free for commercial use, attribution not required (credited here for traceability). URL pattern:

`https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={width}&fm=jpg`

`&fm=jpg` is appended to every URL because Pexels otherwise serves AVIF to Chrome, which can fail to paint in headless Chromium. All 44 production URLs returned HTTP 200 `image/jpeg`; every image loaded with `naturalWidth > 0` in Chromium during the live verification.

| Role | Pexels ID | Photographer (as listed on Pexels) |
| --- | --- | --- |
| Hero panorama — projector beam in a dark studio | 20728625 | Natasha Latinovska |
| Plate 01 cover — black & white film strip with bokeh | 32728014 | DΛVΞ GΛRCIΛ |
| Plate 01 view 2 — vintage film reel in soft light | 34084909 | Sami TÜRK |
| Plate 01 view 3 — silver film reel on dark table | 3921045 | Dmitry Demidov |
| Plate 02 cover — magenta abstract light streaks | 30558537 | Landiva Weber |
| Plate 02 view 2 — close-up pink and violet light streaks | 11829358 | Marek Piwnicki |
| Plate 02 view 3 — purple and pink light beams | 14212241 | Beyza Kaplan |
| Plate 03 cover — stage spotlights and moving-head rig | 41023023 | Wolf Art |
| Plate 03 view 2 — purple wash on an empty stage | 5389619 | Isabella Mendes |
| Plate 03 view 3 — concert crowd under pink wash | 5405838 | Tony Pham |
| Plate 04 cover — magenta and red smoke plume | 7676856 | Mikhail Nilov |
| Plate 04 view 2 — purple/pink neon geometry | 8339244 | Chris F |
| Plate 04 view 3 — pink and purple smoke on black | 4486665 | Martin Lopez |
| Plate 05 cover — purple/blue light painting pass | 10910560 | Галина Ласаева |
| Plate 05 view 2 — long-exposure light trails | 13696617 | Mahdi Bafande |
| Plate 05 view 3 — magenta/violet light streaks in motion | 33049091 | Landiva Weber |
| Plate 06 cover — empty theater with projector beam | 39587241 | Uday Veeru |
| Plate 06 view 2 — red theater seats under a spotlight | 7991491 | Tima Miroshnichenko |
| Plate 06 view 3 — dark editing suite with monitors | 8774464 | Wallace Chuck |
| Camera cut-out source — vintage camera on white (Olympus Trip XB3) | 4219113 | craveiro_ pics |

**Fictional studio:** Koma & Cloud, its six reels, places, years and contact details (`studio@komaandcloud.studio`) are invented for this template set in Lisbon. The photographs illustrate them; they are not photographs of the fictional projects. The camera cut-out was produced locally from Pexels `#4219113` with `rembg`; no copyrighted third-party asset was used.

---

## 10. Searchable keyword & typo-alias index

This block is intentionally dense so site search, grep and fuzzy search find this template through typos, abbreviations and intent phrases. (Comma-separated; includes deliberate misspellings.)

**Name & folder:** Koma & Cloud, Koma & Cloud v2, koma-cloud-v2, koma cloud v2, koma and cloud, koma and cloud v2, koma cloud, koma-cloud, komacloud, koma cloud 2, koma v2, koma-cloud redesign, koma cloud redesign, redesign koma cloud, redsign koma cloud, koma & cloud 2, koma cloud redo, koma cloud magenter, koma-cloud-v2 magenta panorama, koma cloud magenta, koma cloud midnight, koma cloud kinetic motion studio, koma cloud motion studio, koma cloud film studio, koma cloud lisbon, koma cloud portugal, koma cloud title sequence, koma cloud studio, coma & cloud, comma & cloud, komma & cloud, komaa and cloud, koma & clod, koma & cloude, koma & clowd, koma & clould, koma & clouud, koma & cluod, koma-cloude, koma-clod, koma-cloud-v1 vs v2, koma cloud y2k, koma-cloud-y2k, koma cloud old template, コマ アンド クラウド, コマ＆クラウド, 动态影像工作室, 动效工作室, 動態影像工作室.

**Theme & palette:** Magenta & Midnight, magenta midnight, Magenta & Midnight Kinetic Motion Studio, Magenta Panorama, Midnight Void, Electric Magenta, Ice White, Cool Lavender, `#070612`, `#EC4899`, `#F8FAFC`, `#A78BFA`, `#F472B6`, `#BE185D`, midnight magenta palette, magenta and midnight, magenta and lavender, hot pink and dark navy, cool dark portfolio, dark magenta portfolio, kinetic motion studio, motion design studio, title sequence studio, brand motion, film identity, broadcast ident, stage visuals, music video studio, light painting, film strip, cinema projector, studio camera, analog camera, Olympus Trip XB3, rembg cutout, transparent camera cutout, camera cutout, studio camera cutout, kinetic prism alternative, strap loop transparency, negative space transparent, isnet-general-use, no warm cream, no bone, no terracotta, cool neutral palette, 60-30-10 palette, 60 30 10 color, violet neutral, magenta accent on navy, dark cinematic portfolio.

**Layout & components:** flipped editorial hero, flipped editorial, left-bleed panorama, left bleed image, left-bleed studio panorama, left-bleed projector photograph, four-plane parallax, 4-plane parallax, 4 plane 3d parallax, 3d parallax hero, pointer parallax, scroll parallax, rAF parallax, depth planes, slanted panorama clip-path, magenta seam, kinetic seam, oversized display typography, editorial type, Syne hero, stacked three-line title, KOMA & CLOUD wordmark, tilted ampersand, spinning conic ring, kinetic ring, camera glow, breathing glow, blueprint grid hero, vertical outline word KINETIC, hero bottom editorial bar, two-line footer, 2-line footer, minimal footer, asymmetric project mosaic, 12-column mosaic, six plates, 6 plates, 6 reels, six reels, visual-first plates, visual first portfolio, lean portfolio, zero info bloat, native dialog, `<dialog>`, showModal, modal inspection, project lightbox alternative, plate inspection sheet, thumbnail switcher, prev next wrap, arrow key navigation, Escape close, backdrop click close, focus return, scroll lock, hover delta, hover lift, zoom on hover, zero cls, zero-CLS, reduced motion, prefers-reduced-motion, skip link, focus-visible magenta, aria-haspopup dialog.

**Stack & technical:** Next.js 15, Next.js 15.5.31, nextjs 15, Next 15 App Router, App Router static export, output export, static HTML export, React 19, react 19.1.1, plain CSS, vanilla CSS, no tailwind, no ui library, no animation library, self-hosted fonts, self-hosted woff2, zero google fonts, font data uri, base64 woff2, font-load gate, Syne variable font, Outfit variable font, Space Mono, Syne + Outfit + Space Mono, CodeSandbox Define API, csb.app, static sandbox, sandbox.config.json, static template, static export deploy codsandbox, deploy nextjs to codesandbox, codesandbox static nextjs, base64 webp cutout, data uri image, media queries 980 680 760 560, landscape short-screen layout, mobile stacked hero.

**Feature & intent phrases:** redesign old template into lean site, v2 redesign template, template redesign magenta, visual-first motion portfolio, minimalist motion design portfolio, dark motion studio portfolio, editorial film portfolio, real photo motion template, Pexels motion studio photos, Pexels magenta light photos, verified Pexels photography, responsive portfolio, mobile and landscape tested, accessible dialog, keyboard accessible dialog, focus management, Playwright verified template, hover state verified, 1440 900 390 844 844 390 tested, zero layout shift portfolio, CLS verified portfolio, motion desgin portfoilo, moton design portfolio, kineitc motion studio, kinetic motion studioo, magentta midnight, magneta midnight, panarama hero, parralax hero, parallex parallax, rembg camrea, camrea cutout, studio camra cutout, left-blede panorama, four plane parralax.

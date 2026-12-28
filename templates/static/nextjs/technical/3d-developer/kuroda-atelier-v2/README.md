# Kuroda Atelier v2 — Crimson & Titanium Spatial Studio

A lean, visual-first single-page portfolio for a fictional architecture and light studio in Otaru, Hokkaido. Built fresh as a v2 redesign of the early-December `templates/kuroda-atelier/` folder (which stays untouched), in **Next.js 15.5.31 App Router with static export**, React 19.1.1 and plain CSS — no Tailwind, no UI library, no animation library, no runtime CDN fonts.

- **Live:** https://hdn6zm.csb.app/
- **Editor:** https://codesandbox.io/s/hdn6zm (sandbox id `hdn6zm`, CodeSandbox Define API, static template)
- **Source:** `templates/kuroda-atelier-v2/`
- **Live screenshots:** `downloads/kuroda-atelier-v2-live.png` (1440×3569 full page) and `downloads/kuroda-atelier-v2-plates.png` (1440×2558 selected-work plates), both captured from the live `csb.app` URL.
- **Verification:** **412/412 live Playwright checks passed** across `1440×900`, `390×844`, `844×390` and `prefers-reduced-motion` (`104 + 103 + 102 + 103`), with **0 horizontal overflow**, **0 application errors**, **zero-CLS 0.0049–0.0082**, Hover-Delta passing on 7 controls, and **19/19 unique Pexels photographs loaded** (25/25 production URLs returned HTTP 200 JPEG).

> CodeSandbox sandboxes are create-only. Only `hdn6zm` should be shared; any earlier test sandbox is superseded.

---

## 1. What changed from v1 (the old `kuroda-atelier/`)

The old folder is a four-page static HTML site from early December: cobalt/amber palette, top-band wordmark, SVG brise-soleil hero, dense spec tables, material registers, method timelines and multi-field enquiry page. It is left **completely untouched** so older master zips and older live links are unaffected.

v2 is a brand-new build in `templates/kuroda-atelier-v2/`:

| | v1 (`templates/kuroda-atelier/`) | v2 (`templates/kuroda-atelier-v2/`) |
| --- | --- | --- |
| Stack | 4 × static HTML, vanilla JS | Next.js 15.5.31 App Router static export, React 19.1.1 |
| Pages | 4 (home, projects, studio, contact) | 1 lean page: hero → 6 plates → 2-line footer |
| Palette | `#0B132B` / cobalt / amber | Charcoal Titanium `#0E0F12` / Signal Crimson `#DC2626` / Cool Ash `#CBD5E1` / Pure White `#F8FAFC` |
| Hero | Top band wordmark + full-bleed stage | **Flipped editorial**: left-bleed architectural panorama + crimson seam + right-side Fraunces display type + hanging luminaire cut-out, 4-plane 3D parallax |
| Foreground | Hand-drawn SVG colonnade | `rembg` (isnet-general-use) **sculpted bronze/steel luminaire** photographic cut-out, inner negative space verified transparent |
| Work | 11 filtered projects + spec sheets + accordions | **6 crisp visual-first plates** in an asymmetric editorial mosaic + clean native `<dialog>` inspection |
| Type | Familjen Grotesk / Switzer / Commit Mono | Fraunces variable (display) / Switzer / Commit Mono — all self-hosted WOFF2 data URIs |
| Copy | Dense specs, timelines, people, awards | Zero info bloat: one-line tagline, one-line briefs, 1–2 sentence notes |

---

## 2. Design system

### Palette — 60 / 30 / 10, strictly cool

| Role | Token | Hex | Share | Used for |
| --- | --- | --- | --- | --- |
| Dominant | `--ink` Charcoal Titanium | `#0E0F12` | 60% | Page ground, hero right field, work section, footer |
| Raised neutral | `--ink-2` / `--ink-3` | `#14161B` / `#1A1D24` | — | Plate frames, dialog panel, chips |
| Secondary | `--ash` Cool Ash | `#CBD5E1` | 30% | Body copy, kickers, labels, hairlines, metadata |
| Secondary highlight | `--white` Pure White | `#F8FAFC` | — | Display headline, footer name, plate titles |
| Accent | `--crimson` Signal Crimson | `#DC2626` | 10% | “Atelier”, hero seam, CTA, hover states, active thumb, focus ring |
| Accent deep | `--crimson-deep` | `#991B1B` | — | Token only (reserved state) |
| Dim neutral | `--ash-dim` | `#8B97A8` | — | Coordinate labels, helper copy, secondary metadata |
| Hairline | `--line` / `--line-strong` | `rgba(203,213,225,.16)` / `.34` | — | Borders, dividers, frame outlines |

**No warm cream, bone, espresso or terracotta anywhere.** Every neutral leans blue-grey, and every photograph is graded cool in CSS (`saturate(.66–.74) contrast(1.06–1.1) brightness(.8–.9) hue-rotate(-8deg)` on the hero; `saturate(.72) brightness(.9)` on plates) so timber reads as weathered larch rather than warm orange.

### Typography — self-hosted, zero external font requests

All faces are inlined as **WOFF2 base64 data URIs** in `app/fonts.css` (331 KB), so there is no Google Fonts / Fontshare network request at any point:

- **Fraunces** variable `wght 100–900`, normal + italic (Undercase Type, SIL OFL 1.1) — hero `KURODA` / *Atelier*, section heading, plate titles, dialog titles, brief lines. Optical size axis (9–144) is left on automatic, so the 130 px display cut gets its high-contrast editorial look.
- **Switzer** 400 / 500 / 600 (Indian Type Foundry, ITF Free Font License) — body, lede, notes.
- **Commit Mono** 400 / 700 (Eigil Nikolajsen, SIL OFL 1.1) — kickers, coordinates, counters, metadata, buttons, footer line 2.

Type scale highlights: hero `clamp(4.8rem, 9.2vw, 9.8rem)` / italic `clamp(4.5rem, 8.7vw, 9.2rem)`; work heading `clamp(2.4rem, 4.8vw, 4.6rem)`; plate names `clamp(1.5rem, 2.2vw, 2.05rem)`; mono labels 8–10.5 px with `.16–.26em` tracking.

---

## 3. Hero — flipped editorial, left-bleed panorama, 4-plane 3D parallax

The hero is a single continuous stage (`height: clamp(680px, 100svh, 980px)` on desktop) built from four depth planes, never a two-column split. The panorama is anchored to the left edge and clipped with a slanted edge; the editorial type block lives in the right half and overlaps the image edge; the luminaire hangs in the foreground in front of the panorama.

| Plane | Selector | z-index | Content | Motion (CSS vars `--px`, `--py`, `--sy`) |
| --- | --- | --- | --- | --- |
| **L1 far** | `.hero__pan` | 1 | Real Pexels `#28589265` curved glass facade at dusk (Francesco Ungaro), `left: -3vw; width: 66%`, `clip-path: polygon(0 0, 100% 0, calc(100% - clamp(44px,5.6vw,96px)) 100%, 0 100%)`, cool-graded | `translate3d(-22px·px − 28px·sy, −14px·py, 0) scale(1.09)` |
| **L2 mid** | `.hero__grid` | 3 | Blueprint hairline grid on the right field, ruler ticks along the bottom of the panorama, vertical outline word `SPATIAL`, axis label `L1—L4 · PARALLAX` | `translate3d(20px·px, 10px·py, 0)` |
| **L3 front** | `.hero__type` | 20 | Kicker, `KURODA` (Fraunces white) + *Atelier* (Fraunces italic crimson), one-line lede, crimson `See the work` CTA, `Six spaces · 2023—2026` | `translate3d(-9px·px, -50% − 7px·py − 18px·sy, 0)` (the `-50%` is layout centring, preserved under reduced motion) |
| **L4 nearest** | `.hero__lamp` | 30 | Transparent bronze/steel cage luminaire cut-out (390×1020 WebP data URI), hanging from `top: 0` at `left: 31%`, `height: min(85%, 800px)` | `translate3d(46px·px + 16px·sy, 14px·py − 62px·sy, 0)`; inner `.hero__lamp-sway` idles ±1.4° over 7.5 s; crimson `.hero__lamp-glow` breathes 0.72→1.0 over 6 s |

Additional hero furniture:

- **Crimson seam** — a 5 px Signal Crimson rule at `left: 63%` skewed `-5.8deg` to follow the panorama’s slanted cut, with a crimson glow; it passes behind the display type as a visual spine.
- **Bottom editorial bar** — three cells (`Studio — Otaru, Hokkaido — est. 2009`, `Coordinates — 43°11′N — 141°00′E`, `Selected work — 06 ↓`), blurred charcoal gradient, 1 px top hairline.
- **Pointer & scroll loop** — one `requestAnimationFrame` loop reads pointer position over the hero (`--px`, `--py` in −0.5…0.5) and scroll depth (`--sy` in 0…1), eases pointer with a 0.1 lerp, and writes CSS custom properties plus `data-px/py/sy` attributes (used by the verification harness). When idle it drifts on a slow sine/cosine so touch devices still feel depth.
- **Reduced motion** — the hook `useReducedMotion()` sets `.hero.is-reduced` / `data-reduced="1"`; the rAF loop never starts; the CSS `@media (prefers-reduced-motion: reduce)` block zeroes every parallax transform and animation while keeping the type block’s layout centring (`-50%` desktop, `-48%` short landscape, none in the mobile stack). All controls and dialog interaction remain fully functional.
- **Responsive hero:**
  - `> 980px` — absolute 4-plane stage described above. Measured live at 1440×900: panorama `x -43 → 907`, type block `x 761 → 1361`, luminaire `x 452 → 744`, `y 1 → 766`; CTA hit-test returns a child of the CTA (unobstructed).
  - `≤ 980px` (portrait/tablet) — hero becomes a vertical editorial stack: full-bleed panorama band `height: clamp(330px, 54svh, 480px)` with slanted lower cut, luminaire hanging top-right (`clamp(220px, 34svh, 310px)`), type block overlapping the panorama’s lower edge by 62 px, bottom bar in normal flow.
  - `(orientation: landscape) and (max-height: 560px) and (min-width: 640px)` — returns to the absolute stage with compressed type (title `clamp(2.8rem, 11vw, 4rem)`), panorama 58% width, type in the right 45%, one-viewport `100svh` stage (measured 844×390: hero exactly 390 px tall).

### Luminaire cut-out (`public/kuroda-luminaire-cut.webp` → `app/cutout.js`)

- Source: Pexels photo **`#5216864`** “Loft metal pendant lamp in room” by **HONG SON** (Pexels licence).
- Processed locally with **`rembg` 2.0.92** (`new_session('isnet-general-use')`, `post_process_mask=True`) at 1600×2400, then cropped to `(640, 0)–(1420, 2040)` and resized to **390×1020**, encoded WebP q88 at **58,806 bytes**.
- Because CodeSandbox’s static Define API stores text only, the WebP is embedded as a `data:image/webp;base64,…` URI in `app/cutout.js` (78.9 KB JS module). `public/kuroda-luminaire-cut.webp` is kept as the editable master asset and is also copied to `out/` by Next, but is not referenced at runtime.
- **Inner negative-space check (in-browser canvas alpha probe on the live page):**
  - bulb centre `(198, 739)` → alpha **255** (opaque)
  - inner gap between cage bars `(282, 776)` → alpha **0** (fully transparent)
  - outer corner `(2, 2)` → alpha **0**
  - inside the cage bounding box `(70, 550, 250, 410)`: **39.5% transparent pixels / 58.2% opaque pixels** — the gaps between the wire bars are genuinely cut out, not filled.

---

## 4. Selected work — 6 visual-first plates + `<dialog>` inspection

Each plate is a semantic `<button aria-haspopup="dialog" aria-controls="plate-dialog">` wrapping a fixed-aspect frame (cover photo, veil gradient, `PLATE 0n` label, hover `Inspect ↗` pill) and a gallery caption (title + mono programme/place/year). Hover/focus lifts the image `scale(1.055)`, switches the frame border to Signal Crimson, reveals the Inspect pill, shifts the title 4 px and brightens the metadata. On tablet (≤ 1020 px) the mosaic reflows to two columns; on phones (≤ 680 px) it becomes one column.

| Plate | Title | Programme · Place · Year | Shape | Views (Pexels IDs) | 1-line brief |
| --- | --- | --- | --- | --- | --- |
| 01 | **Hikari Light Hall** | Exhibition hall · Otaru · 2026 | wide 16:10 | 38281828, 13034007, 13476967 | A timber-roofed hall where every pendant is the only wall. |
| 02 | **Aoi Glass Pavilion** | Pavilion · Sapporo · 2025 | tall 4:5 | 30850426, 29644165, 33389163 | A glass room folded around a steel curve, open to the snow. |
| 03 | **Kanda Stair Hall** | Cultural · Hakodate · 2025 | tall 4:5 | 18891783, 8761851, 4328661 | One concrete stair, cut to catch the afternoon. |
| 04 | **Larch Weave House** | Residence · Niseko · 2024 | wide 16:10 | 34472791, 24603645, 39467795 | Laminated larch screens that turn a small house into a long one. |
| 05 | **Kita Timber Canopy** | Market hall · Asahikawa · 2024 | wide 16:10 | 41433791, 997606, 37753207 | A market roof built like a forest floor — timber trusses, one long light. |
| 06 | **Furano Snow Pavilion** | Pavilion · Furano · 2023 | tall 4:5 | 2438678, 27866831, 3964575 | An A-frame shelter for winter walkers, in steel, timber and snow. |

### Native `<dialog>` inspection sheet

- Opens via `showModal()` (true modal, `:modal` verified), locks `html` scroll with `.is-locked`, closes on **Escape** (`cancel` event synced to React state), **× close button**, or **backdrop click** (`e.target === dialog`), and returns focus to the exact plate button that opened it (`focus({ preventScroll: true })`).
- **Layout:** two-column sheet on desktop (`min(1060px, 92vw)`; measured 1060×559 at 1440×900) — photo frame (16:10) + three view thumbnails on the left, title / place·year / view caption / italic brief / 2-sentence note / prev–next nav on the right. At ≤ 760 px it stacks into a scrollable 4:3 frame + details panel; in short landscape it locks to 94vh with a flexible photo frame and scrolling side column (verified inside 844×390).
- **Navigation:** `Prev` / `Next` buttons cycle all six plates with wrap-around; `←` / `→` arrow keys do the same while open; switching plates resets the view counter to `01 / 03`; each plate has three thumbnails (`aria-pressed`, active crimson outline) that swap the main 1600 px image and caption. Counters read `view 0n / 03` and `plate 0n / 06`.
- **No heavy specs** — only kicker, title, meta, view caption, one-line brief and one short note.

### Studio footer — exactly 2 lines

1. `Kuroda Atelier — Architecture & Light, Otaru, Hokkaido` (Fraunces, ash with white studio name)
2. `studio@kuroda-atelier.jp · Instagram · © 2026 — KURODA` (Commit Mono, 9 px; email and Instagram links shift to Signal Crimson on hover)

Measured footer height: 111 px; `.foot__line` count: 2.

---

## 5. Verification — 412/412 live checks

Harness: `kuroda2-verify/verify.mjs` (Playwright against Chromium `chromium_headless_shell-1148`). Note: in this container Chromium’s temp files must live on a large filesystem (`TMPDIR=/workspace/kuroda2-work/tmp` in `kuroda2-verify/run.sh`), because `/tmp` is a 128 MB tmpfs; without that redirect the renderer can crash while opening the dialog.

### Results

| Mode | Viewport | Local `out/` | Live `https://hdn6zm.csb.app/` | Horizontal overflow | App errors | CLS (initial → after scroll) |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop | 1440×900 | **104 / 104** | **104 / 104** | 0 px | 0 | 0.0049 → 0.0049 |
| Mobile | 390×844 | **103 / 103** | **103 / 103** | 0 px | 0 | 0.0071 → 0.0071 |
| Landscape | 844×390 | **102 / 102** | **102 / 102** | 0 px | 0 | 0.0082 → 0.0082 |
| Desktop, `prefers-reduced-motion` | 1440×900 | **103 / 103** | **103 / 103** | 0 px | 0 | 0.0049 → 0.0049 |

Live console raw count is 3 — all CodeSandbox host noise (`400` on `/api/v1/sandboxes/hdn6zm/phishing` + its CORS message + `ERR_FAILED`); 0 application errors. Local console is completely empty.

Result files: `kuroda2-verify/verify-{local,live}-{desktop,mobile,landscape,desktop-reduced}.json`; logs `kuroda2-verify/log-{local,live}-*.txt`; photo HTTP audit `kuroda2-verify/photos-http.json`.

### What the 100+ checks per mode cover

- **Zero-CLS** — `PerformanceObserver({ type: 'layout-shift', buffered: true })` injected before load; CLS measured after 2.4 s settle and again after scrolling the full page. All 0.0049–0.0082 (budget < 0.02, well under the 0.1 web-vitals threshold). Fixed aspect-ratio wrappers, explicit `width`/`height` attributes, inline data-URI fonts and CSS-only hero layout keep everything stable.
- **Hover-Delta (7 controls, all pass)** — computed-style signatures on element + descendants captured at rest and under the pointer (480 ms settle):
  - nav `Work` link: `color rgb(203,213,225) → rgb(248,250,252)`
  - hero CTA: `transform none → matrix(1,0,0,1,0,-2)`, `color rgb(248,250,252) → rgb(14,15,18)` (+ white background / border)
  - plate 01 button: frame border `rgba(203,213,225,.16) → rgb(220,38,38)` (+ image scale, Inspect pill, title shift)
  - footer email link: `color rgb(203,213,225) → rgb(220,38,38)`
  - dialog close: `background rgba(14,15,18,.74) → rgb(220,38,38)`
  - dialog Next: `transform none → translateY(-1px)`, `color ash → white`
  - dialog thumbnail: `transform none → translateY(-2px)`, border → ash / crimson active state
- **Hero** — title text `KURODA` + `Atelier`, aria-label, kicker, one-line lede, `#work` CTA, meta, 4 planes present with z-order `1 < 3 < 20 < 30`, panorama loaded (`images.pexels.com` + `&fm=jpg`), cut-out data URI 390×1020, bottom bar content, CTA unobstructed (`elementFromPoint` inside CTA), title clear of bottom bar, plus layout geometry per mode (left-bleed panorama, right-half editorial type, mobile overlap, landscape single-viewport fit).
- **Parallax** — pointer moved to 84% / 26% of hero: `--px` moves from idle ≈ −0.20 to **+0.23** and all four plane transforms change (pan, grid, type, lamp; grid hidden on mobile); scroll to 30% of viewport: `--sy = 0.300` and planes shift.
- **Reduced motion** — `data-reduced="1"`, `--px/--py/--sy` stay `0` after pointer & scroll, pan/grid/lamp transforms are `none`, type keeps only its vertical centring matrix with zero X translation, **0 running animations**, and the full dialog/hover suite still passes.
- **Cut-out alpha** — in-browser canvas probe as listed in §3.
- **Plates** — 6 buttons, titles in order, every cover complete with `naturalWidth > 0` and `&fm=jpg`, mixed 3 wide + 3 tall shapes, dialog semantics attributes.
- **Dialog** — full open/state/close cycle for all six plates plus: modal match, scroll lock/unlock, title/kicker/meta/view count/plate index, 3 thumbnails all loaded, thumbnail view switching (each of 18 views verified loaded at 1600 px), Next/Prev wrap-around, ArrowRight/ArrowLeft, close via button + Escape + backdrop click (rotating methods across plates), focus return to opener, sheet fully inside viewport each time.
- **Photos** — **19 unique Pexels IDs loaded** (hero 1 + 6 × 3 views); separate Python audit (`kuroda2-work/check_photos.py`) confirmed **25/25 production URLs** (19 full-size at 2400/1400/1100/1600 + 6 thumbnail checks at 420) returned **HTTP 200 `image/jpeg`** — hero 263 KB, covers 72–371 KB, views 113 KB–1.14 MB.
- **Footer & fonts** — 2 `.foot__line` rows < 160 px, copy checks, Fraunces normal + italic + Switzer + Commit Mono loaded, 0 external font `<link>`s.

---

## 6. Project structure

```
templates/kuroda-atelier-v2/
├── package.json                 next 15.5.31 · react 19.1.1 · react-dom 19.1.1
├── next.config.mjs              output: 'export', trailingSlash: true, images.unoptimized
├── sandbox.config.json          {"template":"static"}
├── README.md
├── public/
│   └── kuroda-luminaire-cut.webp    editable master cut-out (390×1020, 58,806 B)
├── app/
│   ├── layout.js                metadata, viewport, CSS imports, skip link, footer
│   ├── page.js                  <Hero /> + <Plates />
│   ├── data.js                  STUDIO, HERO, 6 PROJECTS (single content source)
│   ├── cutout.js                base64 WebP data URI + dimensions
│   ├── fonts.css                @font-face WOFF2 data URIs (Fraunces, Switzer, Commit Mono)
│   ├── components/
│   │   ├── Hero.jsx             flipped editorial 4-plane stage + rAF parallax + header + bar
│   │   ├── Plates.jsx           6 plates + native <dialog> inspection state machine
│   │   ├── SiteFooter.jsx       2-line studio footer
│   │   └── useReducedMotion.js  prefers-reduced-motion hook
│   └── styles/
│       ├── globals.css          tokens, reset, skip link, reduced-motion freeze
│       ├── hero.css             hero planes, parallax transforms, responsive + short landscape
│       ├── plates.css           12-column asymmetric mosaic, hover states, tablet/phone
│       ├── dialog.css           native dialog sheet, backdrop, thumbs, viewport-fit variants
│       └── footer.css           two-line footer
└── out/                         Next static export (index.html, 404.html, _next/…)
```

### Build & run

Node v20.18.1 was used (`tools/node-v20.18.1-linux-x64/bin`).

```bash
cd templates/kuroda-atelier-v2
npm install          # if node_modules is absent; package.json is self-contained
npm run dev          # http://localhost:3000
npm run build        # writes static export to out/
npx serve out        # or any static server
```

In this workspace `node_modules` is a symlink to the existing Next 15.5.31 install and is excluded from master zips.

### Deployment to CodeSandbox (`kuroda2-verify/deploy.py`)

- POSTs a `{ files: { path: { content } } }` map to `https://codesandbox.io/api/v1/sandboxes/define?json=1` with `sandbox.config.json` = `{"template":"static"}`.
- Uploads **19 text files / 1,338,815 chars**: `index.html`, `404.html`, all 16 JS/CSS files under `_next/`, and `sandbox.config.json`. Single route, so no App Router `.html` flattening or `next/link` workarounds are needed (navigation is in-page `#work` / `#top` anchors, a `mailto:` link and one external Instagram link).
- Binary handling: fonts are WOFF2 data URIs inside the CSS bundle; the luminaire cut-out is a WebP data URI inside the page JS chunk; the six plate covers, the hero panorama and all 18 dialog views are remote Pexels URLs pinned with `&fm=jpg`. The deploy script asserts no binary asset reference remains in the text payload.
- Final sandbox: **`hdn6zm`** → https://hdn6zm.csb.app/ · https://codesandbox.io/s/hdn6zm

---

## 7. Customising

- **Content (studio name, tagline, projects, places, notes, photo IDs):** edit `app/data.js` only — `STUDIO`, `HERO.panorama`, `HERO.kicker`, `HERO.titleTop/Em`, `HERO.cta`, and the six entries of `PROJECTS`. The mosaic shapes are driven by `shape: 'wide' | 'tall'` plus the nth-child grid rules in `app/styles/plates.css`.
- **Colours:** all tokens live at the top of `app/styles/globals.css` (`--ink`, `--white`, `--ash`, `--crimson`, `--ash-dim`, `--line`, `--line-strong`).
- **Luminaire cut-out:** replace `public/kuroda-luminaire-cut.webp` (keep the 390:1020 ratio or update `LUMINAIRE_W/H`), then re-encode it into `app/cutout.js` as a `data:image/webp;base64,…` string for csb deployment. Any `rembg`-style transparent product PNG/WebP works; keep the negative space between bars truly transparent.
- **Fonts:** `app/fonts.css` is generated from local WOFF2 files as base64 data URIs; swap the `@font-face` blocks or regenerate with the same pattern. No CDN links needed.
- **Copy tone:** keep hero lede to one sentence, each project `brief` to one line and `note` to 1–2 short sentences — the lean layout has room for exactly that.

---

## 8. Photography credits (Pexels licence)

All photographs are from [Pexels](https://www.pexels.com) under the [Pexels licence](https://www.pexels.com/license/) — free for commercial use, attribution not required (credited here for traceability). URL pattern:

`https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={width}&fm=jpg`

`&fm=jpg` is appended to every URL because Pexels otherwise serves AVIF to Chrome, which can fail to paint in headless Chromium. All 25 production URLs returned HTTP 200 `image/jpeg`; every image loaded with `naturalWidth > 0` in Chromium during the live verification.

| Role | Pexels ID | Photographer (as listed on Pexels) |
| --- | --- | --- |
| Hero panorama — curved glass facade at dusk | 28589265 | Francesco Ungaro |
| Plate 01 cover — timber truss hall with pendants | 38281828 | annisha firdausy |
| Plate 01 view 2 — pendant lamps over concrete | 13034007 | Jimmy Chan |
| Plate 01 view 3 — corridor with square light | 13476967 | Connor Scott McManus |
| Plate 02 cover — glass pavilion in snow | 30850426 | Garrison Gao |
| Plate 02 view 2 — dark glass facade & clouds | 29644165 | Adiel A. Munir |
| Plate 02 view 3 — curved concrete and glass interior | 33389163 | Vincent Rivaud |
| Plate 03 cover — concrete stair with oak treads | 18891783 | Filipp Romanovski |
| Plate 03 view 2 — concrete skylight corridor | 8761851 | Ismail Hossain |
| Plate 03 view 3 — brutalist civic block | 4328661 | Steve Pancrate |
| Plate 04 cover — laminated larch corner | 34472791 | Yusuf Kılınç |
| Plate 04 view 2 — larch balcony screens | 24603645 | Anne van der Valk |
| Plate 04 view 3 — timber slat screen & concrete | 39467795 | Sergei Starostin |
| Plate 05 cover — timber truss grid | 41433791 | Pol CORNEC |
| Plate 05 view 2 — dark timber arches with lights | 997606 | Baptiste Valthier |
| Plate 05 view 3 — larch slat facade | 37753207 | Teju |
| Plate 06 cover — A-frame shelter in snowy forest | 2438678 | Alex Dolle |
| Plate 06 view 2 — concrete window wall with pendant | 27866831 | Tischa Francis |
| Plate 06 view 3 — board-formed concrete | 3964575 | ready made |
| Luminaire cut-out source | 5216864 | HONG SON |

**Fictional studio:** Kuroda Atelier, its six projects, places, years, staff and contact details (`studio@kuroda-atelier.jp`) are invented for this template. The photographs illustrate them; they are not photographs of the fictional projects. The luminaire cut-out was produced locally from Pexels `#5216864` with `rembg`; no copyrighted third-party asset was used.

---

## 9. Searchable keyword & typo-alias index

This block is intentionally dense so site search, grep and fuzzy search find this template through typos, abbreviations and intent phrases. (Comma-separated; includes deliberate misspellings.)

**Name & folder:** Kuroda Atelier, Kuroda Atelier v2, kuroda-atelier-v2, kuroda atelier 2, kuroda v2, kurodda atelier, kuroda ateliar, kuroda atalier, kuroda attelier, kuroda altelier, kuroda atelierr, kuroda atelier redesign, redsign kuroda, kuroda atelier crimson, kuroda crimson, kuroda panorama, kuroda atelier spatial studio, kuroda atelier architecture, kuroda atelier otaru, kuroda atelier hokkaido, kuroda atelier japan, クロダ アトリエ, 黒田アトリエ, 建筑工作室, 空间工作室.

**Theme & palette:** Crimson & Titanium, crimson panorama, crimson and titanium, Signal Crimson, Charcoal Titanium, Cool Ash, Pure White, `#0E0F12`, `#DC2626`, `#CBD5E1`, `#F8FAFC`, dark editorial portfolio, charcoal crimson portfolio, red and charcoal, red accent architecture portfolio, no warm cream, no bone, no terracotta, cool neutral palette, 60-30-10 palette, 60 30 10 color, architectural lighting portfolio, light and architecture, spatial studio, architecture and light, lighting design studio, luminaire, pendant lamp, bronze luminaire, steel luminaire, hanging lamp, industrial pendant, sculpted lamp cutout, transparent lamp cutout, rembg cutout, rembg luminaire, isnet-general-use, png transparency, negative space transparent.

**Layout & components:** flipped editorial hero, flipped editorial, left-bleed panorama, left bleed image, left-bleed architectural panorama, four-plane parallax, 4-plane parallax, 4 plane 3d parallax, 3d parallax hero, pointer parallax, scroll parallax, rAF parallax, depth planes, oversized display typography, editorial type, Fraunces hero, giant serif title, vertical outline word, blueprint grid hero, crimson seam, slanted clip-path panorama, hero bottom editorial bar, asymmetric project mosaic, 12-column mosaic, six plates, 6 project plates, visual-first projects, visual first portfolio, lean portfolio, zero info bloat, minimal footer, two-line footer, 2-line footer, native dialog, `<dialog>`, showModal, modal inspection, project lightbox alternative, thumbnail switcher, prev next wrap, arrow key navigation, Escape close, backdrop click close, focus return, scroll lock, hover delta, zero cls, reduced motion, prefers-reduced-motion.

**Stack & technical:** Next.js 15, Next.js 15.5.31, nextjs 15, Next 15 App Router, App Router static export, output export, static HTML export, React 19, react 19.1.1, plain CSS, vanilla CSS, no tailwind, no ui library, no animation library, self-hosted fonts, self-hosted woff2, zero google fonts, font data uri, base64 woff2, Fraunces variable font, Fraunces + Switzer + Commit Mono, CodeSandbox Define API, csb.app, static sandbox, sandbox.config.json, static template, Next.js architecture template, nextjs portfolio template, architecture studio template, architect portfolio, architecture firm website, japanese architecture studio, hokkaido architecture, otaru architecture, larch and concrete architecture, board-formed concrete, laminated larch, timber truss, glass pavilion, market hall, stair hall, A-frame pavilion, exhibition hall, residence, cultural building.

**Feature & intent phrases:** redesign old template into lean site, v2 redesign template, template redesign crimson, visual-first architecture portfolio, minimalist architect portfolio, dark architecture portfolio, editorial architecture portfolio, real photo architecture template, Pexels architecture photos, verified Pexels photography, responsive portfolio, mobile and landscape tested, accessible dialog, keyboard accessible dialog, focus management, aria-haspopup dialog, skip link, focus-visible crimson, CLS verified portfolio, playwright verified template, hover state verified, 1440 900 390 844 844 390 tested, static export deploy codsandbox, deploy nextjs to codesandbox, codesandbox static nextjs, architcture portfoilo, architecure portfolio, paralax hero, parallex parallax, crimsn titanum.

# Kenji Takahashi · Documentary Filmmaker & Cinematographer (Vue 3.5 + Vite 5.4)

**Portfolio type: Creator / Editorial Portfolio** (filmmaker, cinematographer, photographer-adjacent). An ultra-minimal, premium portfolio built around one editorial device: a **real photographic portrait, cut out with rembg and wrapped in a crisp Glacier White sticker contour**, standing inside a whisper-thin **Electric Ice Cyan tracking frame**, with a **flowing script word and bold condensed italic caps tucked behind his shoulder** on a **Midnight Cobalt** field.

The page stays quiet above the fold on purpose. There is no hero button, no stat strip, no HUD chip and no floating card: only the wordmark top-left, a lone `INDEX` link top-right, the outlined cutout, the tucked typography, the hairline tracking frame with corner ticks and tiny coordinates, and one scroll cue. Everything a client or festival programmer actually needs waits below the fold in four calm sheets: a **filmography index** with pointer-following still previews and **film dossier dialogs**, a **festival laurel ledger**, a **screening kit** with a generated plain-text press kit, and a **validated `<dialog>` commission inquiry**.

| | |
| --- | --- |
| **Live** | https://sqsw2r.csb.app/ |
| **Editor** | https://codesandbox.io/s/sqsw2r |
| **Sandbox** | `sqsw2r` (create-only ID; this is the verified final build, share only this ID). Supersedes the earlier `7kng8w` build, whose portrait was flat-cropped at the source frame edge |
| **Source** | `templates/kenji-takahashi-film-vue/` |
| **Stack** | Vue 3.5.48 (`<script setup>` SFCs) · Vite 5.4.21 · `@vitejs/plugin-vue` 5.2.4 · pure CSS · no router, no store, no UI library, no runtime CDN |
| **Hero architecture** | **Centred-right outlined portrait + tucked type cluster** (neither a two-column split nor a background-photo plate): type layer z2 sits behind the cutout z3, so `LONGER` slips under his shoulder |
| **Cutout** | Pexels 13324936 (SLAYTINA, Pexels Licence) → rembg `isnet-general-use` → mid-torso crop → cool cinematic desaturated grade with soft highlight shoulder → solid sticker silhouette → `#EEF4FF` contour 4.3 px at source / ~3.0 CSS px at 1440 render → WebP 889×1042 with alpha, 124 KB, inlined as a data URI. Full rounded head + hair (headroom inside the band) and both shoulders + crossed arms completely inside the frame |
| **Palette** | Midnight Cobalt `#0A1526` (60 %) · Glacier White `#EEF4FF` (30 %, type + contour) · Electric Ice Cyan `#38BDF8` (10 %, hairlines, ticks, hover, the one filled CTA). Supporting ice greys `#C9D8EC` / `#93A9C7` / `#5E7594`, deep `#060D18`, lift `#10233C` |
| **Type** | **Big Shoulders Display** (condensed caps, variable 500–900, obliqued −8°) · **Pinyon Script** (script accent) · **Instrument Serif** (editorial italics) · **Instrument Sans** (body, variable 400–700 + italic) · **JetBrains Mono** (tracking labels, metadata). 7 self-hosted WOFF2 faces as data URIs, 276.6 KB CSS, zero Google Fonts requests |
| **Imagery** | 1 portrait cutout + 6 graded film stills, all real Pexels photographs, all inlined as data URIs. No external image request at runtime |
| **Bundle** | `dist/` = 4 text files, 850,788 chars: `index.html` 1,496 · `assets/style-CGFUfemA.css` 329,696 · `assets/index-CPUwdmhi.js` 519,574 · `sandbox.config.json` 22 |
| **Verification** | `kenji-verify/verify.mjs`: **261 / 261 checks passed locally** and **261 / 261 on the live csb.app URL** across 1440×900, 390×844 touch, 844×390 touch, and 1440×900 `prefers-reduced-motion` (desktop 76, mobile 55, landscape 55, reduced 75). **CLS 0.0000 on all four configs**, 0px horizontal overflow, 0 app console/page errors, 0 failed requests |
| **Screenshots (live URL)** | `downloads/kenji-takahashi-film-live.png` (1440×900 hero) · `downloads/kenji-takahashi-film-index.png` (1440×900 filmography index with the pointer-following still preview open on *Sharpener*) |
| **Reference frames** | `browser/yt-greatness-frame1-2026-12-23-052121.png`, `frame2-…052132.png`, `frame3-…052146.png`, `frame4-…052158.png` (outlined cutout speakers, script + condensed italic caps tucked by the shoulder, hairline band with corner ticks and dotted coordinate leaders) |

All films, festival selections, credits, awards, fees and the persona of Kenji Takahashi are **fictional sample content** written for this template (the footer says so in one line). The portrait and stills are real, licence-free Pexels photographs (IDs in section 11). Fonts are SIL Open Font Licence 1.1. The stylesheet and JS bundle are the only runtime assets deployed.

---

## 1. What this is

A **usable filmmaker's portfolio**, not a gallery wall. A visitor lands on a poster-like hero, scrolls once, scans six documentary shorts by title, year and runtime, hovers a title to see a graded still, opens a **film dossier** (synopsis, director's note, festival history, full credits, previous/next stepping), reads the **festival ledger** (17 selections, 3 award chips), checks what a **projectionist asks for** in the screening kit, downloads a generated plain-text press kit, and sends a **commission inquiry** through a validated dialog that builds a `mailto:` draft and a copyable text summary.

The editorial mechanic comes straight from the reference frames: an outlined human cutout on a dark field, a flying script accent over bold condensed italic caps that collide with the shoulder, thin full-bleed hairlines forming a band, tiny coordinate readouts with dotted leaders, and one soft glow. The palette is rebuilt from scratch as **Midnight Cobalt & Electric Ice Cyan** instead of black & red.

### Section map

| # | Section | ID / trigger | What it holds |
| --- | --- | --- | --- |
| 00 | Header | `.site-header` | Wordmark (`KENJI TAKAHASHI`, Big Shoulders 650, tracking 0.26em) + cyan square that turns 135° on hover; quiet `INDEX` link with a rotating crosshair glyph that opens the full-screen index sheet. Shrinks from 86 px to 60 px and gains a blurred cobalt bar once scrolled |
| 01 | Hero | `#top` / `.hero` | Full-viewport band between two full-bleed cyan hairlines; inner vertical hairlines at 5vw; 4 corner ticks; 3 coordinate labels; a camera focus scale (`∞ 10 3 1.5 1m`); script `Quiet` (Pinyon Script, −7°) over `FRAMES / HOLD / LONGER` (Big Shoulders 800, obliqued −8°, staggered 0 / .54em / .1em) tucked behind the cutout; dotted leader + 24×24 target box + live `x 736 · y 430 / FOCUS LOCK` readout; role line bottom-left; the single `SCROLL` cue bottom-right |
| 01 | Filmography index | `#films` | Kicker `01 Filmography`, title `SELECTED films`, editorial note; six hairline rows (number, title, year · runtime, format, rotating plus). Hover/focus reveals the floating still preview card; click opens the dossier |
| 02 | Festival ledger | `#festivals` | Kicker `02 Festivals`, title `LAURELS, year by year`, line-drawn laurel mark, 17-row ledger (year, festival + city, film in Instrument Serif italic, section, award chip with mini laurel or quiet `Official selection`) |
| 03 | Screening kit | `#kit` | Sticky left rail (kicker, title `WHAT A projectionist ASKS FOR`, lede, two text actions, one cyan fill CTA) + right spec sheet: Formats, Subtitles, Press pack, Fees (4 groups / 13 lines) |
| 04 | Commission inquiry | `<dialog class="inquiry">` | Validated 6-field form (Name, Email, Kind of work, Timeline, Budget range, About the project) → confirmation with summary, `Open in mail app`, `Copy inquiry text`, `Edit details` |
| — | Film dossier | `<dialog class="sheet dossier">` | Sticky bar, 16:10 still with caption, title, meta, synopsis, director's note quote, festivals, credits, previous/next film footer; ArrowLeft/ArrowRight also step films |
| — | Index sheet | `<dialog class="index-sheet">` | Full-screen overlay: four big nav items (01 Filmography, 02 Festivals, 03 Screening kit, 04 Commission inquiry), film jump list, write block, script sign-off |
| — | Footer | `.site-footer` | Oversized script sign-off `Quiet frames hold longer.`, wordmark, role, mailto link, section links, studio facts with a live JST clock, sample-content note, baseline row |
| — | Focus reticle | `.reticle` | Custom mouse cursor: four cyan focus brackets + centre dot, tightens over controls, shrinks for text fields, hides after 1.4 s idle; never present on touch/coarse pointers |

---

## 2. Hero anatomy: the reference mechanics, re-engineered

The two source frames (`yt-greatness-frame1/2/3`) use a black field, two seated speakers wrapped in a white cutout outline, a script word colliding with condensed bold italic caps, a thin red horizontal band with corner ticks and coordinate labels, and a dotted leader from a target box. This build keeps every mechanic and swaps the palette to cobalt + ice cyan.

### 2.1 Layering (`.hero`, 1440×900)

| Layer | z-index | Transform on pointer (depth) | Contents |
| --- | --- | --- | --- |
| Background | 0 | none | `radial-gradient(125% 95% at 66% 34%, #102543 0%, #0a1526 45%, #050b15 100%)` + faint top/bottom cyan light wash |
| Ambient glow | z0 | `--px * 16px`, `--py * 9px` | Radial cyan bloom centred on the subject (`rgba(56,189,248,.22)` → transparent 72 %) |
| Tucked type | z2 | `--px * 7px`, `--py * 4px` | `.hero__script` (`Quiet`) + `.hero__caps` (3 lines, each an `overflow:hidden` mask with a skewed inner span) |
| Outlined cutout | z3 | `--px * -10px`, `--py * -6px` | `<img>` 889×1042 at `height:100%` of the band, `bottom:-14px` so the hair keeps 28 px headroom under the top hairline, bottom-clipped by the band's `overflow:hidden`; `drop-shadow(0 0 46px rgba(56,189,248,.18))` halo. The SVG tracking marks (dotted leader, 24 px target box, 2 px dot) and the live readout live inside this figure so they ride with the shoulder |
| Tracking frame | z4 | `--px * -3px`, `--py * -2px` | Two vertical hairlines at `max(18px, 5vw)`, four 15 px corner ticks (1.5 px, `rgba(125,211,252,.92)`), 3 coordinate labels, focus scale |
| Band hairlines | z7 | none | `.hero__band::before/::after`, 1 px `rgba(56,189,248,.45)`, drawn in by `scaleX(0 → 1)` from opposite ends |
| Header / foot | 6–70 | none | Fixed header; in-flow `.hero__foot` with the role line and the scroll cue |

Pointer values arrive as CSS custom properties `--px` / `--py` (−1…1, rAF-throttled) set by `HeroStage.vue`; every layer reads them in `translate3d(calc(var(--px) * Npx), …)` so parallax is transform-only and cannot cause layout shift. The live readout is computed in the same rAF tick: `x = round(736 + px*118)`, `y = round(430 + py*96)`, written straight to the readout span's `textContent` (no Vue re-render). Reduced motion disables the listener entirely and resets the readout to `x 736 · y 430`.

### 2.2 Typography colliding with the shoulder

- `.hero__type` sits at `left: 17%`, `top: 19%` of the band (desktop) and is `pointer-events:none`.
- `Quiet` is Pinyon Script at `clamp(62px, 10vw, 158px)`, rotated −7°, with a three-layer text shadow: `0 0 36px rgba(56,189,248,.45)` glow, `0 0 8px rgba(56,189,248,.28)` core, `0 2px 24px rgba(4,10,20,.6)` drop.
- Caps are `clamp(58px, 10.4vw, 162px)` Big Shoulders Display 800, line-height 0.8, `text-transform: uppercase`, staggered with `padding-left: .54em` on line 2 and `.1em` on line 3. Because Big Shoulders has no italic cut, each line's inner span is **skewed −8°** (`transform: skewX(-8deg)`, origin bottom-left) rather than relying on synthetic obliquing.
- The cutout is z3 over the z2 type: at 1440 the last letters of `LONGER` slide under the jacket shoulder (verified: `line3.right > figure.left + 4`). On mobile the portrait rises to 80 % of the band so `LONGER` meets the hair/cheek line; in short landscape (844×390) the type and the cutout sit side by side and the check switches to a non-overlap assertion.
- Entry choreography (all transform/opacity, no layout reads): band lines scale in (0.08 s / 0.18 s), portrait rises 30 px and settles (0.12 s, 1.4 s), script flies in (0.5 s), caps lines slide up through their masks (0.34 / 0.45 / 0.56 s), frame fades (0.75 s), foot fades (0.95 s); header drops in at 0.55 s.

### 2.3 Tracking frame and marks

| Mark | Geometry | Colour |
| --- | --- | --- |
| Band hairlines | full-bleed 1 px top & bottom of `.hero__band` | `rgba(56,189,248,.45)` |
| Inner verticals | `max(18px, 5vw)` from each side, 1 px gradient (strong at ends, faint mid) | `rgba(56,189,248,.34/.08)` |
| Corner ticks | 15×15 px L brackets, 1.5 px, hung on the band corners | `rgba(125,211,252,.92)` |
| Coordinates | `x 000 · y 000` (TL), `35.18° N · 136.90° E` (TR), `REEL 2018 / 2025` (BL), 8.5 px JetBrains Mono, tracking 0.14em | `rgba(125,211,252,.58)` |
| Focus scale | 5 ticks + labels `∞ 10 3 1.5 1 m` bottom-right, 7.5 px | `rgba(125,211,252,.5)` |
| Leader | SVG path `M134 578 L 222 120` in the cutout's 889×1042 space, `stroke-dasharray: 1 7`, `vector-effect: non-scaling-stroke` | `rgba(56,189,248,.7)` |
| Target box | SVG rect 24×24 at (118, 566) + 2 px dot | `rgba(125,211,252,.85)` / `#7DD3FC` |
| Live readout | `x 736 · y 430` 9.5 px + `FOCUS LOCK` 7.5 px, positioned at 1.6 % / 5.2 % of the figure | `rgba(125,211,252,.9)` |

Mobile hides the TR coordinate, BL coordinate, focus scale and readout (the leader, target box and TL coordinate stay). Short landscape hides the readout, TR and BL coordinates and the scale as well.

---

## 3. Palette, typography and surfaces

### 3.1 60 · 30 · 10

| Role | Share | Tokens | Where |
| --- | --- | --- | --- |
| Midnight Cobalt | 60 % | `--cobalt #0a1526`, `--cobalt-deep #060d18`, `--cobalt-lift #10233c`, `--cobalt-card #0c1a2e` | Page field, hero radial, dialog surfaces, footer gradient |
| Glacier White | 30 % | `--glacier #eef4ff`, `--ice #c9d8ec`, `--ice-dim #93a9c7`, `--ice-faint #5e7594` | Headline caps, script, sticker contour, body copy, secondary labels |
| Electric Ice Cyan | 10 % | `--cyan #38bdf8`, `--cyan-soft #7dd3fc`, `--cyan-deep #0ea5e9`, `--rose #fb7185` (validation errors only) | Hairlines, ticks, leader, numbers, hover shifts, focus ring, the single `.btn-solid` fill |
| Hairlines | — | `--line rgba(56,189,248,.42)`, `--line-dim .18`, `--hair rgba(238,244,255,.13)`, `--hair-soft .08` | Row rules, dialog borders, dividers |

Contrast: `#EEF4FF` on `#0A1526` ≈ 15:1; `#93A9C7` on `#0A1526` ≈ 7.4:1; `#38BDF8` on `#0A1526` ≈ 8.6:1; ink `#04111f` on `#38BDF8` ≈ 8.9:1. Selection is cyan on ink. A 4.5 % screen-blended SVG film grain (data URI) sits over the whole page at `z-index:60`, pointer-events none.

### 3.2 Type stack

| Face | Licence | Weight / style | Role | Size scale |
| --- | --- | --- | --- | --- |
| Big Shoulders Display | OFL 1.1 (Patric King) | variable 500–900 (loaded 500–900) | Hero caps, section titles, film titles, dialog titles, wordmark, index nav, dossier step titles | Hero caps `clamp(58px,10.4vw,162px)`; section titles `clamp(44px,6.6vw,104px)`; film rows `clamp(27px,3.7vw,54px)`; dialog title `clamp(42px,6.4vw,92px)` |
| Pinyon Script | OFL 1.1 (Nicole Fally) | 400 | `Quiet`, footer and index-sheet sign-off | Hero `clamp(62px,10vw,158px)`; footer `clamp(46px,7.4vw,112px)` |
| Instrument Serif | OFL 1.1 (Rodrigo Fuenzalida) | 400 roman + italic | Section-title accent words, section notes, ledger film names, dossier synopsis quotes, director's note, film previews in index sheet, email links | 16–27 px, title accents 1.05em |
| Instrument Sans | OFL 1.1 (Rodrigo Fuenzalida) | variable 400–700 roman + italic | Body, rows, forms, footer links, nav | 14.5–17 px body; 15 px inputs |
| JetBrains Mono | OFL 1.1 (JetBrains) | variable 400–600 | Kickers, coordinates, metadata, labels, buttons, tracking readout | 7.5–11.5 px, tracking .1–.34em |

All faces are fetched once from Google Fonts at build time by `kenji-work/build_fonts.py` and inlined as base64 WOFF2 in `src/assets/fonts.css` (latin subsets, 7 faces, 276.6 KB). `main.js` waits for the emitted stylesheet to load, then `document.fonts.load()` for each face before mounting, so the first paint already uses final metrics (**CLS 0.0000**).

---

## 4. Cutout and still pipeline

Scripts live in `kenji-work/` (`process_portrait.py`, `process_stills.py`, `build_fonts.py`); intermediate masters in `kenji-work/hero-cutout.png` and `kenji-work/hero-cutout.webp`.

### 4.1 Portrait cutout

1. **Source**: Pexels photo `13324936`, "A Man in a Black Leather Jacket" by SLAYTINA, Pexels Licence (free to use and modify). Page and image URL both HTTP 200; `w=2400&fm=jpg` download = 571,540 bytes, 2400×3600. The full head sits below a generous band of backdrop (hair top at y≈780 of 3600) and both elbows/shoulders are inside the frame, so nothing is flat-cropped at the source edge.
2. **matte**: `rembg` 2.0.92 with `isnet-general-use`, image resized to 1200×1800 (`post_process_mask=False`), raw RGBA in `portrait-cut-raw.png`.
3. **Crop**: the matte is cropped at y=1425 of 1800 (mid-torso, just under the crossed forearms) so the exported cutout keeps the whole head, both shoulders and the crossed arms at an 0.85 aspect that matches the old hero footprint; the bottom edge is clipped flush by the hero band.
4. **Grade** (`process_portrait.py`): luminance-weighted desaturation to 42 %; soft contrast `(x − .02) × 1.32`; gamma 0.94; channel multipliers `[0.90, 0.97, 1.08]` for a cool cast; shadow lift toward navy `+[.02, .045, .085] × (1 − lum)`; then a soft highlight shoulder `0.58 + (x − 0.58) × 0.46` above 0.58 and ×0.95 so the studio-lit skin stays below the Glacier White contour instead of blowing out.
5. **Sticker silhouette**: keep the largest connected component → 35 px ellipse closing → **row-solid fill** (every row spans its leftmost to rightmost opaque pixel, which closes the arm/torso gaps into one clean sticker shape) → 1.1 px Gaussian feather.
6. **Contour**: `cv2.distanceTransform` on the outside of the silhouette; contour alpha `clip((R + 0.5 − dist) / 0.8)`, `R = 4.3 px` at source. Drawn under the cutout in `#EEF4FF`. At the 1440×900 render the cutout is 626 px wide from 889 px source (scale 0.704), so the contour reads **≈ 3.0 CSS px** wide (measured median 3 px at 734 px render height); the brief asked for 2.5–3 px.
7. **Export**: 889×1042, `hero-cutout.png` (899 KB master) and `hero-cutout.webp` q93 method 6, **124 KB**, shipped in `src/assets/hero-cutout.webp`.
8. **Alpha checks** (in-page canvas sample at 520 px wide, re-run every verification): transparent field 15–75 %, all three sampled corners alpha 0, white contour band 0.4–12 % of pixels (measured 0.6 %).
9. **Archived previous portrait**: the earlier Pexels 3136182 masters are kept beside the new ones with a `-3136182` suffix (`portrait-src-3136182.jpg`, `portrait-cut-raw-3136182.png`, `hero-cutout-3136182.png/.webp`, `process_portrait-3136182.py`); the `7kng8w` sandbox remains untouched.

### 4.2 Film stills

All six are Pexels photos (licence-free), centre-cropped to 16:10, resized to 900×563, graded with the same cool recipe (50 % saturation, `[0.86, 0.96, 1.12]` bias, navy shadow lift), saved WebP q84.

| Film | Title | Pexels ID | Photographer | File | Size |
| --- | --- | --- | --- | --- | --- |
| 01 | The 5:40 Ferry | 17157583 | Sena | `src/assets/stills/ferry.webp` | 21 KB |
| 02 | Sharpener | 4417247 | Himesh Mehta | `src/assets/stills/sharpener.webp` | 50 KB |
| 03 | Salt Hours | 33326478 | Quang Nguyen Vinh | `src/assets/stills/salt.webp` | 35 KB |
| 04 | Night Bus to Wakkanai | 34105075 | Niraj Yadav | `src/assets/stills/nightbus.webp` | 39 KB |
| 05 | A Projectionist | 5515483 | Ann Hannes | `src/assets/stills/projector.webp` | 16 KB |
| 06 | Lantern | 12399616 | Stefanie Jockschat | `src/assets/stills/lighthouse.webp` | 8 KB |

Every URL returned HTTP 200 when fetched; every still is imported through Vite (`assetsInlineLimit` 3 MB) and checked in-page as a `data:image/webp` URI. Total binary payload inlined: ~200 KB portrait + ~170 KB stills.

---

## 5. Component inventory

| File | Lines | Responsibility |
| --- | --- | --- |
| `src/App.vue` | 80 | Owns dialog state (`indexOpen`, `dossierOpen`, `filmIndex`, `inquiryOpen`), toggles `html.modal-open`, routes index-sheet choices to scroll / dossier / inquiry, mounts sections + dialogs + reticle |
| `src/components/SiteHeader.vue` | 35 | Fixed wordmark + `INDEX` button; scroll listener toggles `.is-scrolled` past 28 px |
| `src/components/HeroStage.vue` | 149 | Band, tracking frame, tucked type, portrait + SVG leader/target/readout, pointer parallax rAF, live coordinate text, scroll cue → emits `to-films` |
| `src/components/FilmographyIndex.vue` | 130 | 6 rows; pointer hover preview (fixed card clamped to viewport, flips below when `clientY < 280`), keyboard focus preview anchored to the row, emits `open(i)` |
| `src/components/FilmDossier.vue` | 154 | `<dialog>` with native `showModal()`, backdrop-click and Escape close, prev/next + ArrowLeft/Right, scroll reset per film, focus to close button, emits `update:open` / `navigate` |
| `src/components/FestivalLedger.vue` | 34 | 17-row ledger from `festivals`, award chips vs muted `Official selection`, decorative laurel |
| `src/components/LaurelMark.vue` | 28 | Line-art laurel SVG (two mirrored branches, 10 leaves), `vector-effect: non-scaling-stroke`, used at 168 px, 92 px and 17 px |
| `src/components/ScreeningKit.vue` | 108 | Spec sheet from `kit`; `downloadKit()` Blob → `kenji-takahashi-screening-kit.txt`; `copyEmail()` Clipboard API + textarea fallback + `mailto:` last resort; emits `inquiry` |
| `src/components/IndexSheet.vue` | 111 | Full-screen `<dialog>`: 4 section buttons, 6 film buttons, write block, script sign-off; emits `to-section` / `open-film` / `inquiry` |
| `src/components/InquiryDialog.vue` | 351 | Validated form (see 6.4), mailto + copy + edit confirmation, reset on open, focus first invalid field |
| `src/components/SiteFooter.vue` | 73 | Script sign-off, brand mailto, section links, studio facts + live `Asia/Tokyo` clock (Intl, 30 s interval), sample-content line |
| `src/components/FocusReticle.vue` | 85 | Fine-pointer-only reticle: pointermove → rAF lerp (0.26), `is-hot` / `is-field` / `is-down` states, 1.4 s idle fade, `has-reticle` class on `<html>` |
| `src/data/content.js` | 294 | Studio identity, 6 films (synopsis, note, festivals, credits), 17 festivals, 4 kit groups, inquiry option lists, nav |
| `src/data/kitText.js` | 52 | Builds the downloadable screening kit text from `content.js` |
| `src/directives/reveal.js` | 41 | `v-reveal` IntersectionObserver adding `.is-in` (opacity + translateY only); instant under reduced motion or missing IO |
| `src/styles/*.css` (9 files) | 3,142 | `base` 274 tokens/reset/sections, `hero` 576, `header` 185, `films` 328, `festivals` 219, `kit` 214, `footer` 180, `dialogs` 1,045, `cursor` 121 |

---

## 6. Interaction inventory

### 6.1 Hover-Delta (every hover state changes a measurable computed property)

| Element | Rest → hover |
| --- | --- |
| Wordmark `.mark` | dot rotates 135° + scales 1.25, name shifts to `--cyan-soft`, tracking 0.26em → 0.31em |
| `INDEX` `.index-link` | text `--cyan-soft`, tracking 0.34em → 0.42em, glyph rotates 90°, cyan underline scales in |
| Film row `.film-row` | cyan gradient wash fades in, bottom hairline `scaleX(0→1)`, title slides 12 px and turns `#fff`, plus rotates 135° to cyan, still preview card pops in |
| Festival row `.ledger__row` | gradient wash, left 2 px cyan bar `scaleY(0→1)`, festival name slides 6 px, award chip gains cyan tint |
| Dossier step | cap tracking 0.26em → 0.32em, title slides 6 px, row wash |
| Sheet close | text `--cyan-soft`, tracking +, × rotates 90° |
| Kit text actions `.link-action` | text `--cyan-soft`, tracking 0.2em → 0.25em, underline brightens and widens 4 % |
| Cyan CTA `.btn-solid` | background `#38bdf8 → #7dd3fc`, lifts 2 px, cyan glow, inner keyline tightens 4 px → 2 px |
| Ghost button `.btn-ghost` | cyan wash, border `--cyan`, text `#fff`, lifts 1 px |
| Index sheet item | label slides 16 px to `--cyan-soft`, hairline rule scales in |
| Index sheet film link | serif title slides 5 px, turns `--cyan-soft` |
| Footer links | slide 5 px, turn `#fff`; footer mail widens tracking and brightens |
| Hero scroll cue | word turns `--cyan-soft`, tracking 0.34em → 0.42em, line brightens |
| Form fields | border-bottom cyan, background lightens, 3 px cyan focus ring halo |

The harness measures computed style before/after hover for 10 of these (title transform, plus transform, dossier step transform, festival name transform, kit action letter-spacing, CTA background, INDEX letter-spacing, index item transform) and fails if any is unchanged.

### 6.2 Filmography hover preview

- Component state: `previewIndex`, `previewOn`, `previewBelow`, `posX/posY`, `source` (`pointer` | `focus`).
- Desktop only (`matchMedia('(hover: hover) and (pointer: fine)')` sets `canHover`; the card is also `display:none` outside that media query, so touch layouts never render it).
- The fixed 320 px card is `translate3d(x, y)` on the outer element (x clamped to `[184, vw − 184]`) and `translate(-50%, calc(-100% - 26px)) rotate(-1.2deg)` on the inner card; when the pointer is in the top 280 px it flips below (`translate(-50%, 26px) rotate(1deg)`). It carries the still (900×563 WebP), `STILL PREVIEW · 02 / 06`, the film's frame note, title and year · runtime, plus four tick corners and a cyan hairline border.
- Keyboard: focusing a row (`Tab`) opens the same card anchored near the row's right edge; blur closes it. Clicking or pressing Enter opens the dossier and hides the card.
- Measured in verification: preview opacity 1, caption matches the hovered film, src is a `data:image/webp`, transform changes when the pointer moves across the row.

### 6.3 Dialogs (native `<dialog>`, top layer, no focus-trap library)

- `showModal()` on open through a `watch` on the `open` prop; `close()` on Escape or backdrop click (click target must be the `<dialog>` element itself). Native modal semantics give inert background, top-layer stacking and automatic focus return to the invoking element.
- `html.modal-open { overflow: hidden }` locks page scroll while any sheet is open; `scrollbar-gutter: stable` on `<html>` prevents the lock from shifting layout.
- **Dossier**: opening resets the inner scroller to top and focuses the close button. Prev/next buttons and ArrowLeft/ArrowRight wrap around all six films. Film change also resets scroll. Verified: open on click, ArrowRight → `Sharpener`, Next → `Salt Hours`, Prev → `Sharpener`, Escape closes + focus returns to the film row, backdrop click closes.
- **Index sheet**: 4 section buttons close the sheet and smooth-scroll (instant under reduced motion) to `#films` / `#festivals` / `#kit`; the 4th opens the inquiry; the film list opens the dossier. Verified: sheet → 02 Festivals lands within the section's scroll-margin band; film #05 opens `A Projectionist`.
- **Inquiry**: see 6.4.

### 6.4 Commission inquiry validation matrix

Fields (6): `name`, `email`, `kind` (select), `timeline` (select, optional), `budget` (select, optional), `message` (textarea). `novalidate` is set so the app's own messages replace browser bubbles.

| Rule | Message | State |
| --- | --- | --- |
| `name.trim().length >= 2` | "Add your name so I know who is writing." | `aria-invalid="true"`, `aria-describedby="err-name"`, `.field.is-invalid` (rose border + 0.36 s shake), error `<p id="err-name">` |
| `email` matches `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | "That email address looks incomplete." | `err-email` |
| `kind` selected | "Pick the closest kind of work." | `err-kind` |
| `message.trim().length >= 20` | empty: "Tell me a little about the project." / short: "A few more words, please (N to go)." | `err-message` |

- Submitting runs all four checks, sets `attempted`, focuses the first invalid field, writes a polite live-region summary ("4 fields need attention: name, email, kind, message.") plus a visible role=alert banner ("4 fields need a second look before the note can be prepared.").
- Once a field is flagged (or after the first submit), every `input`/`change` re-runs its rule and clears the error the moment it passes; blur validates non-empty or attempted fields.
- Valid submit builds `mailto:studio@kenjitakahashi.film?subject=Commission%20inquiry%3A%20{name}%20({kind})&body=…` (name, email, kind, timeline or "Not sure yet", budget or "Not specified", message, origin line) and swaps to the confirmation panel: summary `<dl>`, **Open in mail app** (`<a class="btn-solid" :href="mailtoHref">`), **Copy inquiry text** (Clipboard API + textarea fallback, label flips to "Copied to clipboard" for 3 s), **Edit details** (returns to the form with all values kept, focus back on Name). The page never claims to send anything: the fine print says "Nothing is sent from this page".
- Reopening the dialog resets errors, live message, done state and copied flag. `Escape` closes and returns focus to the cyan CTA that opened it. Backdrop click closes it.

### 6.5 Screening kit actions

- **Download screening kit (.txt)**: builds ~6.6 KB of plain text from `content.js` (header, six film entries with synopsis and festivals, spec sheet, full festival history, booking note), `Blob` → `URL.createObjectURL` → temporary `<a download="kenji-takahashi-screening-kit.txt">` click → revoke after 4 s; the button label reads "Saved · screening-kit.txt" for 3.2 s. Verified through Playwright's download event and file contents.
- **Copy booking address**: `navigator.clipboard.writeText('studio@kenjitakahashi.film')`, textarea + `execCommand` fallback, `mailto:` last resort; label flips to "Copied · studio@kenjitakahashi.film" for 3.2 s. Verified by reading the clipboard in-page.

### 6.6 Focus reticle cursor

Enabled only when `(hover: hover) and (pointer: fine)`. `html.has-reticle` sets `cursor: none` on the page, links and buttons (inputs keep `cursor: auto`). The reticle is a fixed 34 px box of four 1.5 px cyan corner brackets and a 3 px centre dot; it eases toward the pointer with a 0.26 lerp in rAF (skipped under reduced motion), grows to 46 px (`is-hot`) over links, buttons, rows and sheet controls, collapses to a 14 px ring over inputs/selects/textareas, squashes to 24 px on pointerdown, and fades out after 1.4 s without movement. It never renders on touch configs (`has-reticle` asserted false there).

---

## 7. Responsive behaviour

| Breakpoint | Hero | Films | Festivals | Kit / dialogs |
| --- | --- | --- | --- | --- |
| Desktop ≥1181 px (1440×900 verified) | band 88 px top / 78 px bottom; type left 17 %, top 19 %; figure right 14 %, height 100 %, bottom −14 px (28 px headroom under the top hairline) | 5-column rows (num, title, meta, format, plus) | 5-column ledger | 2-column kit with sticky intro (top 110 px); dossier 1060 px max |
| 901–1180 px | type left 13 %, figure right 8 % | format column hidden ≤1080 | section column hidden ≤1080 | — |
| 641–900 px | type left 9 %, top 15 %; figure right 2 % | — | ledger drops to 4 columns | kit stacks at ≤940 |
| ≤640 px (390×844 verified) | band 64/64 px, frame inset 16 px; type left 18 px top 7 %; script 19vw, caps 16.4vw; figure right −58 px, height 80 %, bottom −14 px (portrait 573 px tall, 489 px wide, clipped at the band bottom); TR/BL coords, scale and readout hidden; role line drops the location span | 3-area rows: num / title + meta / 74×46 thumb; plus hidden; hover nudge 5 px | 2-column ledger with award chip on its own row; laurel 92 px top-right, title padded 96 px | kit single column, full-width CTA; dialogs near-fullscreen (`100vw − 16px`), dossier side column stacks under synopsis, prev/next stack; index sheet single column |
| Short landscape `(max-height:560px) and (orientation:landscape)` (844×390 verified) | band 52/44 px; type left 11 % top 8.5 %; script 12.4vh, caps 11.8vh; figure right 10 %, height 96 %, bottom 0 (portrait 251×294 px, 17 px headroom); header 54 px; TR coord, BL coord, scale, readout hidden | same rows, fewer visible | same | index sheet 54 px bar, two columns, script hidden |

Verified at each config: `documentElement.scrollWidth − clientWidth ≤ 0`, hero caps/script inside the viewport and band, hero foot inside the fold, all dialogs within the viewport.

---

## 8. Engineering notes

- **Vite asset inlining**: `assetsInlineLimit: 3 * 1024 * 1024`, `cssCodeSplit: false`, `base: './'`. Fonts (CSS urls), the portrait `<img>` and the six stills (JS imports) all become data URIs, so the deployed folder is 4 text files and the page makes zero network requests after load.
- **CodeSandbox Define API**: `kenji-verify/deploy.py` posts `{files}` (dist + `sandbox.config.json` `{"template":"static"}`, no `package.json`) to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. 850,788 chars, 4 files, sandbox `sqsw2r` (the earlier `7kng8w` deploy record is kept in `kenji-verify/deploy-7kng8w.json`).
- **Host chrome, not app errors**: on a live `csb.app` visit CodeSandbox's preview host POSTs an anti-phishing probe to the sandbox root (HTTP 400) and to `codesandbox.io/api/v1/sandboxes/{id}/phishing` (CORS + `ERR_FAILED` console lines), and injects an "Open Sandbox" iframe. The verification harness counts any other ≥400 response on the app origin as an error and filters only those host endpoints; `capture-live.mjs` hides the host iframe before taking the two deliverable screenshots. No app request failed on local or live.
- **CLS 0.0000**: fonts are awaited before mount; the portrait has intrinsic `width="889" height="1042"` and `height:100%` of a `100svh` band; stills have `width="900" height="563"` and `aspect-ratio` boxes; reveals animate only opacity/transform; the floating preview is `position:fixed`; dialogs live in the top layer; `scrollbar-gutter: stable` reserves the scrollbar so opening a modal does not shift layout.
- **No layout thrash in pointer handlers**: parallax writes CSS variables inside a single rAF; the preview card writes `transform: translate3d()` only; the live readout uses `textContent`.
- **Reduced motion**: CSS override collapses every animation/transition to 0.001 ms; `hero.css` sees `scroll-behavior: auto`; `HeroStage` never attaches its pointer listener (verified `--px` and the readout stay unchanged); the reticle lerps are bypassed; the reveal directive marks elements `.is-in` immediately.
- **Scrollbar gutter vs overflow**: at 1440×900 `documentElement.clientWidth` is 1425 while `innerWidth` is 1440; the overflow test compares `scrollWidth − clientWidth` (0) and separately inspects visible elements against `innerWidth` (nothing outside except children of clipped containers such as the band, the preview and the scroll-cue line).
- **Vue build**: 41 modules, ~1.1 s build, one CSS file 329.70 KB (gzip 223.08 KB) and one JS file 519.57 KB (gzip 347.77 KB). The >500 KB chunk warning is Vue runtime + inlined data URIs; no code splitting is wanted for a text-only single-sandbox deploy.

---

## 9. Verification

Harness: `kenji-verify/verify.mjs` (Playwright 1.49.0, Chromium headless from `tools/pw-browsers`), served locally by `kenji-verify/serve.mjs` (port 4491) via `./run.sh verify.mjs`, or pointed at the live URL with `URL=https://sqsw2r.csb.app/ TAG=live REPORT=… SHOTS=… ./run.sh verify.mjs`.

| Config | Viewport | Touch | Motion | Checks | Failed | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| desktop | 1440×900 | no | normal | 76 | 0 | 0.0000 |
| mobile | 390×844 | yes | normal | 55 | 0 | 0.0000 |
| landscape | 844×390 | yes | normal | 55 | 0 | 0.0000 |
| reduced | 1440×900 | no | `prefers-reduced-motion: reduce` | 75 | 0 | 0.0000 |
| **Total local** | | | | **261** | **0** | **0.0000** |
| **Total live** (`https://sqsw2r.csb.app/`) | | | | **261** | **0** | **0.0000** |

Reports: `kenji-verify/verify-local.json` / `.log`, `kenji-verify/verify-live.json` / `.log`. Screenshots per config in `kenji-verify/shots/` (local) and `kenji-verify/shots-live/` (live).

What the suite checks, per config:

1. **Load & network**: CLS < 0.05 from buffered `layout-shift` entries; all 7 font faces return true from `document.fonts.check`; no external non-host resource requests; portrait, thumbs, preview and dossier images are `data:image/*`.
2. **Hero restraint**: wordmark top-left, INDEX top-right, zero `<button>` and exactly one `<a>` inside `.hero` (the scroll cue), zero `.btn-solid` above the fold, no KPI/stat copy, scroll cue inside the fold, copy reads Quiet / Frames / Hold / Longer, Pinyon and Big Shoulders computed families, caps skew matrix present.
3. **Cutout & contour**: image complete at 889×1042 WebP data URI, clipped by the band, drop-shadow halo present, in-page canvas sampling: transparent field ratio, three corners alpha 0, white contour ratio.
4. **Tucked type**: caps layer z-index 2 under figure z-index 3; `LONGER` right edge crosses the figure left edge by > 4 px on desktop and mobile (non-overlap asserted in short landscape); hero type inside viewport and inside the band.
5. **Tracking frame**: 2 vertical edges, 4 corner ticks, ≥3 coordinate labels, SVG leader + target box present.
6. **Pointer parallax / reduced motion**: `--px`/`--py` change on pointer move, figure and frame transforms change, live readout flips to a new `x N · y N`; under reduced motion all three stay frozen, animation duration collapses, `scroll-behavior: auto`. Reticle class on fine pointers only.
7. **Overflow**: 0px horizontal overflow at the top and after the whole tour, plus per-element viewport sweep.
8. **Films**: six rows in order, scroll reveals fire, header condenses; hover preview visible with correct caption and WebP source, follows the pointer; keyboard focus shows the preview; Hover-Delta on title and plus; dossier open content counts (2 synopsis paragraphs, 3 festivals, 7 credits), modal scroll lock, focus to close, ArrowRight / Next / Prev, Escape + focus return, backdrop click closes.
9. **Festivals**: 17 rows, newest first, 3 award chips, laurel present, head + visible rows reveal, Hover-Delta on festival name.
10. **Kit**: 4 groups / 13 lines / 2 actions / 1 CTA; download event named `kenji-takahashi-screening-kit.txt`, content markers (title, film, sections, booking note, length > 3000); saved label; clipboard equals `studio@kenjitakahashi.film` + Copied label; Hover-Delta on action and CTA.
11. **Index sheet**: opens with 4 nav items + 6 film buttons, INDEX hover delta; 02 Festivals jumps to the section (after scroll settles); film #05 opens `A Projectionist`; hover delta on nav label.
12. **Inquiry**: open + focus Name + 6 fields; empty submit → 4 errors, 4 `aria-invalid`, alert, live region, focus Name; bad email + 7-char message → 2 specific errors, focus Email, `aria-describedby` wired; typing a valid email clears `err-email` and `aria-invalid`; valid submit → confirmation summary, mailto to studio@ with encoded subject (`Commission inquiry: Aiko Tanaka (Documentary commission)`) and body (message, budget); Copy inquiry text; Edit details keeps values and refocuses Name; Escape closes + focus returns to the CTA; reopen is clean; backdrop closes.
13. **Footer & cue**: script sign-off, mailto, `#films,#festivals,#kit` links, fictional-content note, JST clock matches `\d\d:\d\d JST`; hero scroll cue lands on the film index.
14. **Errors**: 0 page errors, 0 unhandled rejections, 0 console errors (host noise filtered only on live), 0 failed requests, 0 app-origin HTTP ≥400 responses.

---

## 10. File map

```
templates/kenji-takahashi-film-vue/
├─ index.html                  meta, theme-color #0A1526, SVG favicon (K + cyan square), no-JS line
├─ package.json                vue ^3.5.13 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├─ vite.config.js              base './', cssCodeSplit false, assetsInlineLimit 3 MB
├─ sandbox.config.json         {"template":"static"}
├─ README.md
├─ dist/                       built, deployed output (index.html + assets/style-*.css + assets/index-*.js)
└─ src/
   ├─ main.js                  waits for CSS + fonts, boots app, registers v-reveal
   ├─ App.vue                  dialog orchestration + section order
   ├─ assets/
   │  ├─ fonts.css             7 WOFF2 faces as data URIs (generated)
   │  ├─ hero-cutout.webp      outlined portrait 889×1042 with alpha (124 KB)
   │  └─ stills/{ferry,sharpener,salt,nightbus,projector,lighthouse}.webp
   ├─ components/              SiteHeader, HeroStage, FilmographyIndex, FilmDossier,
   │                           FestivalLedger, LaurelMark, ScreeningKit, IndexSheet,
   │                           InquiryDialog, SiteFooter, FocusReticle
   ├─ data/                    content.js · kitText.js
   ├─ directives/              reveal.js
   └─ styles/                  base · hero · header · films · festivals · kit · footer · dialogs · cursor

kenji-work/                    source masters + build scripts (not deployed)
├─ portrait-src.jpg · portrait-cut-raw.png · hero-cutout.png/.webp · process_portrait.py
├─ *-3136182.* (archived Pexels 3136182 masters + process_portrait-3136182.py) · candidates2/ (Pexels 13324936 scouting sheets)
├─ stills-src/*.jpg · stills-out/*.webp · process_stills.py
├─ build_fonts.py · gf.css
└─ cutout-preview-full.jpg · cutout-edge-zoom.jpg · cutout-grid.jpg

kenji-verify/                  local server, verification + capture harness
├─ serve.mjs · run.sh · verify.mjs · capture-live.mjs · deploy.py · deploy.json
├─ verify-local.json/.log · verify-live.json/.log
└─ shots/ (per-config local plates) · shots-live/ (live plates + deliverable copies)
```

Commands:

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
cd templates/kenji-takahashi-film-vue && npm install && npm run build
cd /workspace/kenji-verify && ./run.sh verify.mjs                        # local, 4 configs
URL=https://sqsw2r.csb.app/ TAG=live REPORT=verify-live.json \
  SHOTS=/workspace/kenji-verify/shots-live ./run.sh verify.mjs           # live, 4 configs
python3 deploy.py                                                        # re-deploy dist → new ID
```

---

## 11. Credits, licences & honesty notes

- **Persona and copy**: Kenji Takahashi, his six films, the 17 festival selections, the two awards, all credits, company names (`Hokuriku Film Office`, `Sora Lab Kyoto`), people (Yui Nakamura, Mika Arai, Taro Fujii, Hana Mori, Rena Okabe, Sora Ito, Hiroshi Ueda, Mr. Sakai, Kiyoshi Sato) and fee notes are fictional sample content written for this template. Festival names are real public events used as fictional selections; no affiliation is implied.
- **Email** `studio@kenjitakahashi.film` is a fictional placeholder domain used in `mailto:` links; replace it in `src/data/content.js`.
- **Portrait**: Pexels photo 13324936, SLAYTINA (https://www.pexels.com/photo/a-man-in-a-black-leather-jacket-13324936/), Pexels Licence. Edited: background removed (rembg), cropped mid-torso, silhouette closed, cool-graded with a soft highlight shoulder, `#EEF4FF` contour added. The model is a stock subject, not the fictional Kenji Takahashi. (The earlier build used Pexels photo 3136182, David Yu; that flat-cropped cutout is archived in `kenji-work/` with a `-3136182` suffix.)
- **Stills**: Pexels 17157583 (Sena), 4417247 (Himesh Mehta), 33326478 (Quang Nguyen Vinh), 34105075 (Niraj Yadav), 5515483 (Ann Hannes), 12399616 (Stefanie Jockschat). All Pexels Licence, cropped and cool-graded.
- **Fonts**: Big Shoulders Display (Patric King), Pinyon Script (Nicole Fally), Instrument Serif and Instrument Sans (Rodrigo Fuenzalida), JetBrains Mono (JetBrains). All SIL Open Font Licence 1.1, self-hosted as inline WOFF2 (latin subsets).
- **Reference frames**: `browser/yt-greatness-frame1-2026-12-23-052121.png` … `frame4-…052158.png` were used only as an aesthetic brief (outlined cutout, tucked script + condensed italic caps, hairline band, coordinate leaders). No text, name, footage or logo from them is reproduced.
- **No tracking, no analytics, no cookies, no third-party requests** at runtime.

---

## 12. 5-minute remix guide (cross-profession)

The whole identity lives in `src/data/content.js` + `kenji-work/process_portrait.py` + three CSS variables in `src/styles/hero.css`. To turn this into another Creator / Editorial portfolio:

1. **Keep**: hero band, tucked type mechanic (script word + 3-line stencil phrase), tracking frame, filmography hover preview + dossier dialog, ledger, kit + inquiry dialog, reticle, reveal.
2. **Swap**: `studio` object (name, role, place, email, tagline), `films` (6 entries: title, year, runtime, ratio, format, sound, language, still import, stillAlt, frameNote, synopsis ×2, note, festivals ×2–3, credits ×4–7), `festivals` (10–18 rows), `kit` groups (4 × 3 lines), inquiry option lists, footer facts.
3. **Re-cut the portrait**: replace `portrait-src.jpg` with a new vertical studio portrait (dark, clean background, subject off-centre with shoulder space on one side), adjust `OUTLINE` colour and `R` in `process_portrait.py`, run it, copy `hero-cutout.webp` to `src/assets/`, rebuild.
4. **Re-tune the hero**: `--band-top/bot`, `.hero__type` `left/top`, `.hero__figure` `right/height`, script/caps `clamp()` sizes. The overlap check wants `line3.right > figure.left`; nudge `figure right` or caps size until `LONGER` (or your 3-line phrase) slips under the shoulder.
5. **Re-colour**: `--cobalt`, `--glacier`, `--cyan` (+ their soft/deep siblings) in `base.css`; update `theme-color` in `index.html` and the gradient stops in `hero.css`, `index-sheet`, `footer.css`.

| Profession | Script accent | Three-line caps phrase | Section nouns (replace film language) | Portrait / stills direction | Suggested 10 % accent |
| --- | --- | --- | --- | --- | --- |
| Photographer | "Still" | LIGHT / STAYS / LONGER? or "Slow" / SHUTTER / OPEN / WIDE | Series index → photo series dossier (frame count, camera, location), exhibitions, print shop kit, shoot inquiry | Seated photographer holding a camera body, low-key portrait; stills: landscapes / street / portrait studies | Amber `#F59E0B` |
| Illustrator / printmaker | "Drawn" | INK / DRIES / SLOW | Series index → print dossier (edition, paper, size), shows & fairs, trade/wholesale kit, commission form | Artist at drafting table, half-lit; stills: sketchbooks, prints, studio details | Vermilion `#FB7185` |
| Architect | "Built" | PLANS / OUTLAST / PEOPLE? or MATERIAL / HOLDS / TIME | Project index → built-work dossier (programme, m², status, team), awards ledger, press kit (drawings list, photo set), project inquiry | Architect in a concrete studio; stills: facades, stairs, models | Copper `#D97706`… pick a cool alternative like Mint `#34D399` |
| Musician / producer | "Loose" | NOTES / FALL / SLOW | Release index → record dossier (tracklist, runtime, credits), label/press ledger, tech rider & stems kit, booking inquiry | Artist at a console or with instrument, rim-lit; stills: studio gear, tape reels, live shots | Magenta `#E879F9` |
| Writer / journalist | "Long" | SENTENCES / TAKE / TIME | Pieces index → article dossier (word count, outlet, date, pull quote), bylines & awards, rights/reprints kit, commission inquiry | Writer at window/doorway, moody; stills: notebooks, desks, cities | Sage `#A7F3D0` or warm Paper accent |
| Chef / restaurateur | "Slow" | FIRES / KEEP / WARM or DINNER / TAKES / HOURS | Menus index → dish/supper-club dossier (courses, provenance, seats), press ledger, private-dining kit, event inquiry | Chef in a dark kitchen pass; stills: hands, steam, plated dishes | Ember `#F97316` (avoid terracotta/cream pairings; keep the cool field) |
| Fashion designer / creative director | "Worn" | CUT / FALLS / TRUE | Collection index → lookbook dossier (season, fabrics, look count), showroom ledger, line-sheet kit, wholesale inquiry | Designer in a studio with rail of garments; stills: fabric details, runway, atelier | Acid Lime `#A3E635` |

The inquiry form's kind list (`inquiryKinds`) becomes "Commission / Editorial / Workshop / Licensing"; the kit's `Formats / Subtitles / Press pack / Fees` groups become the profession's technical sheet (e.g. "Print sizes · Framing · Editioning · Shipping" for a photographer).

---

## 13. Search keywords, typo aliases & discovery terms

**Primary** · Kenji Takahashi · documentary filmmaker portfolio · documentary filmmaker website template · cinematographer portfolio · director of photography portfolio · documentary director portfolio template · creator portfolio · filmmaker portfolio template · cinematographer website · film director portfolio · short film portfolio · cinema portfolio · indie filmmaker portfolio · film portfolio Vue

**Aesthetic & signature** · outlined cutout hero · human cutout with white outline · sticker contour portrait · cutout with outline · editorial cutout portrait · tucked typography · typography behind shoulder · script and condensed italic caps · flowing script accent · Pinyon Script hero · Big Shoulders Display · condensed italic caps · hairline tracking frame · camera focus hairlines · corner ticks · dotted leader line · coordinate readout · live tracking readout · pointer parallax hero · focus reticle cursor · crosshair cursor · film grain overlay · vignette · editorial minimal portfolio · radical restraint hero · anti-HUD hero · no-button hero · single scroll cue · midnight cobalt · electric ice cyan · cobalt portfolio · cyan hairline · dark editorial portfolio · film studio aesthetic · movie title card aesthetic · poster hero · auteur portfolio · festival film portfolio

**Stack & engineering** · Vue 3.5 portfolio · Vue 3 Vite portfolio template · Vue SFC portfolio · Vite 5.4 · `<script setup>` · self-hosted WOFF2 fonts · data URI fonts · inline fonts · no CDN · static portfolio · CodeSandbox csb.app portfolio · CodeSandbox Define API deploy · rembg cutout · isnet-general-use · Pexels portrait · transparent PNG/WebP cutout · native dialog element · `<dialog>` modal · validated form · mailto form · Blob download · clipboard API · IntersectionObserver reveal · prefers-reduced-motion · zero CLS · CLS 0 · 0px overflow · Playwright verification · Hover-Delta · Zero-CLS gate · typo-tolerant README · searchable template README

**Sections & features** · filmography index · selected films list · film index hover preview · still preview on hover · film dossier dialog · film synopsis · film credits · runtime format ratio · director's note · festival laurels list · festival ledger · award chips · laurel mark svg · screening kit · press kit · downloadable screening kit txt · copy booking email · tech rider · screening formats DCP · commission inquiry form · project inquiry · full-screen index sheet · site index overlay · Kanazawa filmmaker · Japanese documentary filmmaker · JST clock footer · 2018–2025 reel

**Common misspellings & typo aliases** · templete · tempalte · templte · portofolio · portfoloi · portfolo · protfolio · filmaker · film-maker · fillmaker · filmmkaer · cinematograher · cinematographyer · cinematographor · documentry · documantary · documnetary · documentery · cuttout · cutt-out · cut out hero · cutoutt · out-line · outlin · parralax · paralax · parallaxx · hair-line · hairlne · hairlins · laurell · laural · lorrel · caracter · typogrophy · tipography · vue3 · vue js portfolio · vitejs · vite template · portpolio vue · short film portfoloi · documentry portfolio · directer portfolio · film festival portofolio · radial restraint hero · midnight cobalt and electric ice cyan · kenji takahashi film · kenjitakahashi

# ✨ Camila Reyes — Executive Coach & Founder Advisor · Burgundy & Rose Editorial Portrait (React 18 + Vite 5.4)

**Category: Personal Portfolio / Executive Advisor & Founder Coach** · **Template ID:** `camila-reyes-coach-react`

**Camila Reyes** is an ultra-minimal, editorial portfolio built around one idea: a real human cutout outlined in soft pearl, standing on a deep burgundy plum ground, with calligraphy and condensed caps tucked into her shoulder. The hero carries a wordmark, a quiet `MENU` link, the outlined portrait, the tucked statement *"Lead — Without / Losing / Yourself"*, rose-copper hairline tracking threads with tiny coordinate ticks, and one subtle scroll cue. Everything else lives below the fold or behind click-to-open sheets: three advisory formats, three client notes, three client voices, an about spread and a private consultation sheet.

The visual grammar follows two reference frames (`yt-greatness-frame1` / `frame3`): dark editorial ground, outlined human cutout, script + tight bold condensed caps, thin tracking frame, coordinate ticks, dashed connector into the shoulder. The palette, brand, portrait, copy, fonts, threads and every component are original to this template.

> **Hook:** *Lead without losing yourself.* — a coach's front door that gets out of the way.

| | |
|---|---|
| **Live preview** | **https://ynwytx.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/ynwytx |
| **Sandbox ID** | `ynwytx` — create-only static sandbox, **4 files / 754,282 chars** (`index.html` 1,536 · `assets/index-DTMdhYk0.js` 351,737 · `assets/style-DZCfRpHp.css` 400,988 · `sandbox.config.json` 21) |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (6 files, 2,431 lines) · six self-hosted WOFF2 faces inlined as data URIs · hero cutout as an inline WebP data URI — **zero network requests at runtime** |
| **Source folder** | `templates/camila-reyes-coach-react/` (35 files incl. README + 2 pipeline scripts; 3,798 hand-written lines incl. HTML/config + 2 generated asset modules) |
| **Build** | `npm install && npm run build` → `dist/` (1 JS + 1 CSS bundle, `base: './'`) |
| **Pipeline scripts** | `scripts/make_cutout.py` (rembg → grade → pearl contour → WebP) · `scripts/build_assets.py` (WOFF2 + cutout → data URIs) |
| **Verification harness** | `camila-verify/` — `verify.mjs`, `deploy.py`, `deliver-shots.mjs`, `peek.mjs`, `dialogs.mjs`, `run.sh`; JSON reports `verify-local-*.json` + `verify-live-*.json`; shots in `camila-verify/shots/` |
| **Local checks** | **206 / 206 PASS** — `1440×900` (56) · `390×844` (49) · `844×390` (49) · `prefers-reduced-motion` (52) · **0 failed · 0 app errors · 0 px overflow · CLS max 0.0002** |
| **Live checks** | **206 / 206 PASS** on **https://ynwytx.csb.app/** — same four profiles, same gates · **CLS max 0.0002** |
| **Delivery screenshots** | `downloads/camila-reyes-coach-live.png` (1440×900, live hero) · `downloads/camila-reyes-coach-formats.png` (1440×900, live Advisory formats section) |
| **Archive** | **No `.zip` produced** (per brief). |

---

## 1 · Search terms & typo aliases (for the template finder)

**Primary keywords:** camila reyes · camila reyes coach · executive coach portfolio · founder advisor · executive coach & founder advisor · founder coaching · CEO coaching · leadership coach website · personal portfolio template · advisor portfolio · executive coaching website · private consultation form · founder advisory · board prep · board meeting coaching · leadership offsite facilitator · client notes · essays · testimonials · Mexico City executive coach · bilingual coach English Spanish.

**Style & aesthetic:** burgundy plum · burgundy rose · deep plum website · warm rose-copper accent · editorial portrait · outlined human cutout · sticker outline portrait · pearl contour · cutout hero · human cutout website · tucked typography · script + condensed caps · Great Vibes script · Anton condensed caps · Fraunces serif · hairline tracking lines · coordinate ticks · editorial magazine layout · minimal dark portfolio · premium personal brand · no-card portfolio · restrained above the fold · human cutout hero · reference frame editorial style.

**Layout / feature keywords:** hero cutout with text behind shoulder · pointer drift parallax · hairline threads · SVG tracking frame · native dialog sheets · click-to-open advisory formats · essay reader dialog · validated consultation form · lead without losing yourself · React 18 portfolio · Vite 5 portfolio · static CodeSandbox deploy · self-hosted fonts · zero CDN portfolio.

**Typo aliases & misspellings (tested search strings):**
`camila reyes` · `camila ray es` · `camilla reyes` · `camila reyes coach` · `camilareyes` · `camila-reyes` · `camila reyes portfolio` · `camila reyes executive coach` · `camila reyes founder advisor` · `camila reye` · `excecutive coach portfolio` · `execuitve coach website` · `exectutive coach template` · `exective coach portfolio` · `executive coash` · `founder adivsor` · `founder advisor portfolo` · `founder advisor portofolio` · `buisness coach website` · `buisness coach portfolo` · `leadership coash` · `life coach portfolo` · `coach personal website` · `advisor website template` · `burgandy portfolio` · `burgundy and rose` · `burgandy rose website` · `deep plum website` · `plum and rose gold` · `rose copper accent` · `cutout portait template` · `cutout hero portfolo` · `outlined portrait website` · `stick outline hero` · `editorial cutout hero` · `human cutout portfolo` · `tucked type hero` · `scirpt and caps hero` · `great vibes hero` · `anton condensed hero` · `fraunces italic portfolio` · `hairline tracking lines` · `cord ticks hero` · `coordiante labels hero` · `privte consultation form` · `consultaton dialog` · `validted form react` · `board prep coach` · `leadership ofsite` · `leadership off-sites` · `founder advisory 1:1` · `lead without losing yourself` · `without losing yourself` · `react 18 vite 5 portfolo` · `codesandbox static react template`.

**Explicitly related references (aesthetic only, nothing reused):** two editorial reference frames captured as `browser/yt-greatness-frame1-2026-12-23-052121.png` and `browser/yt-greatness-frame3-2026-12-23-052146.png` — dark ground, outlined cutout figures, script + bold condensed caps, thin tracking frame, coordinate ticks, dashed line to the shoulder. No person, logo, wording, layout file or image from the source clip appears here; the portrait is a separate, licensed Pexels photograph (see §12).

---

## 2 · Brief → delivery map

| Brief line | Delivered |
|---|---|
| **Visual signature**: Deep Burgundy Plum `#1E0B14`, desaturated editorial portrait grade, Soft Pearl `#FAF4F6` 2.5–3 px sticker contour, Rose-Copper `#E5A38F` hairline tracking frame & script accent | Tokens in `src/styles/tokens.css`; hero ground `radial-gradient` plum/wine glow + 5 % SVG grain; portrait graded in `scripts/make_cutout.py` (saturation 0.76 → soft contrast → plum-tinted shadows → warm ivory highlights) with a baked disk dilation outline (5 px at 1200 px tall ≈ **2.8–3.0 CSS px** at 765 px display height) in `#FAF4F6`; script `Lead` and signature in `#E5A38F`. |
| **Human cutout**: real, copyright-free portrait of a poised woman / founder advisor; verify HTTP 200 & license-free; `rembg` cutout; crisp `#FAF4F6` 2.5–3 px contour; verify clean alpha | **Pexels photo 13188831 "Woman in Suit"** by Marcos Felipe (Pexels License, Free; 2667×4000). Downloaded at `w=1800&fm=jpg` → **HTTP 200**; license line verified on the Pexels page (`License: Free`). `rembg` **isnet-general-use** (bria-rmbg hit the container's ONNX 2 GB protobuf limit, u2net ran out of memory) → auto-crop → 737×1200 → grade → disk dilation outline → WebP 90 (126 kB source, 168.9 kB base64). Verified in Chromium: `naturalWidth 737 × 1200`, `complete`, corner alphas `[0,0,0,0]`, transparent area **34.7 %**, opaque **64.0 %**, semi-transparent edge **1.3 %**, near-pearl contour pixels **6.13 %**. |
| **Typography-on-human hero**: delicate italic calligraphy/serif + tight bold condensed uppercase caps tucked beside/behind her shoulder (*"Lead"* in rose-copper script, *"WITHOUT / LOSING / YOURSELF"* in crisp tight caps) | **Great Vibes** 400 `Lead` in `--rose` (186 px max, rotated −4°) + **Anton** 400 caps in `--pearl` (110 px max, line-height 0.855, letter-spacing 0.008em). Real bounding-box overlap measured in Chromium: last line right edge **744 px** vs portrait left **718 px** at 1440×900 (tucks ~26 px behind her sleeve); mobile **192 px vs 130 px**; landscape **491 px vs 464 px**. Screen-reader `<h1>` reads *"Lead without losing yourself — Camila Reyes, executive coach and founder advisor"*. |
| **Hairline tracking threads**: faint rose-copper threads + tiny node ticks reacting gently to pointer drift | `Threads.jsx`: two hand-drawn SVG layouts (wide 1440×900 and narrow 390×844) with 4 thread groups each = 8 paths + 18 nodes/halos + 3 monospace coordinate ticks (`X 056 · Y 238`, `X 1216 · Y 206`, `X 190 · Y 690`). Each group has a `--d` depth; `Hero.jsx` lerps pointer position into `--px / --py` on `.hero` via rAF (0.09 easing), and frame (3 px), script (5 px), caps (4 px), portrait (−7 px) and threads (8–20 px) drift at different rates. Halo pulse 4.8 s. Disabled on touch and under reduced motion. |
| **Hard Anti-AI-Slop-HUD / Radical Restraint Rule**: above the fold ONLY wordmark top-left, quiet `MENU` top-right, outlined portrait, tucked typography, delicate tracking lines, 1 subtle scroll cue. ZERO pill clusters, ZERO floating boxes, ZERO fake stats/KPIs, ZERO clutter | Verified by DOM assertion: `.hero__stage` has exactly six children — `hero__frame`, `threads--wide`, `threads--narrow`, `hero__title`, `hero__figure`, `hero__scroll`. Above the fold there are exactly **3 interactive elements**: brand link, `MENU` button, scroll cue (the skip link is visually hidden until focused). Zero `<button>` inside the hero, zero stat/KPI patterns in hero text. No cards, chips, pills, badges or boxes anywhere above the fold. |
| **Below the fold / click-to-open sheets**: clean Advisory Formats (1:1 Founder Advisory, Board Prep, Leadership Offsites — click opens details), selected client notes/essays, testimonials, and validated `<dialog>` Private Consultation form | §3 anatomy. Three advisory rows → `FormatDialog` (lede, 5-item work-on list, cadence, engagement, meta, italic "good fit", CTA that hands off to consultation with the format preselected). Three essay rows → `EssayDialog` (4 original paragraphs + signature). Three testimonial blocks. About spread with drop cap, brief bio, signature, 4 fact rows. `ConsultDialog` with 6 fields and full client-side validation → confirmation. `MenuSheet` full-viewport navigation dialog. All native `<dialog>` with `showModal()`. |
| **Stack**: React 18.3 + Vite 5.4, self-hosted WOFF2 fonts, static deploy to CodeSandbox Define API | React 18.3.1 / Vite 5.4.21 (`base: './'`, single CSS + single JS chunk). Six WOFF2 faces (Anton, Great Vibes, Fraunces roman + italic, Instrument Sans roman + italic) inlined as data URIs via `scripts/build_assets.py`. Deployed `dist/` + `sandbox.config.json` (`{"template":"static"}`) to **https://ynwytx.csb.app/** through the Define API (4 files, 754,282 chars, no binary uploads). |
| **Copy**: follow `tools/design-skills/humanizer/SKILL.md` | Plain, specific first-person copy; no not-X-but-Y contrasts, no "at its core", no staged one-line closers, no forced triads, no bold-label formatting, no sales language. Full pass notes in §8. |
| **README**: deep analytic, typo-tolerant `README.md` | This file (§1 aliases, §2 map, §3–§11). |
| **Verification**: headless Chromium Playwright locally AND live on `csb.app` across `1440×900`, `390×844`, `844×390`, `prefers-reduced-motion`: 0 px overflow, 0 console/page errors, crisp transparent cutout verified, low CLS (< 0.05) | 206 checks per environment, **206/206 local, 206/206 live**, 0 failures, 0 app errors, 0 px overflow, CLS max **0.0002**, cutout alpha/pixels verified. Full breakdown in §9. |
| **Screenshots**: `downloads/camila-reyes-coach-live.png`, `downloads/camila-reyes-coach-formats.png` | Both captured from **https://ynwytx.csb.app/** at 1440×900 with the CodeSandbox "Open Sandbox" iframe hidden and fonts/entrance settled. Hero ≈ 1.2 MB, formats ≈ 0.08 MB. |

---

## 3 · Page anatomy

| # | Section | Anchor | What lives there |
|---|---|---|---|
| — | **Fixed chrome** | — | Wordmark top-left: `CAMILA REYES` (Fraunces, wide tracking) + `EXECUTIVE COACH & FOUNDER ADVISOR` (Instrument Sans, rose, 10 px, 0.22em). Top-right: quiet `· MENU` button (letterspaced, underline sweeps on hover, dot fills). Transparent over the hero; after 48 px scroll it gains a `rgba(20,7,16,.82)` blurred bar with a 1 px pearl hairline (`data-stuck="1"`). |
| 1 | **Hero — Lead / Without Losing Yourself** | `#top` | Full `100svh`. Layered: plum/wine radial glow + grain → rose-copper hairline frame (`inset: clamp(66px,8.8vh,92px) pad clamp(52px,7.2vh,74px)`, 13 px corner ticks) → 4 hairline tracking threads with nodes, halos and coordinate ticks → Anton caps (z-index 2, behind the portrait) → graded cutout with pearl contour (z-index 3, anchored to bottom, `height: min(85svh, 820px)`, aspect 737/1200) → Great Vibes `Lead` (z-index 6, above the cutout) → centered `SCROLL` cue with animated rose thread (z-index 8). Entrance: portrait rises + fades (1.2 s), `Lead` rotates into its −4° rest (1 s, 0.38 s delay), each caps line slides up from behind its own overflow mask (1.05 s, 0.42 s + 0.09 s stagger) — triggered once fonts settle (`document.fonts.ready`, 1.4 s fallback). |
| 2 | **Advisory — Ways to work together** | `#advisory` | Eyebrow `ADVISORY`, Fraunces title with italic rose *work*, intro paragraph. Three full-width hairline rows (native `<button>`): `01 · 1:1 Founder Advisory · Six-month engagement`, `02 · Board Prep · 2–4 sessions per meeting`, `03 · Leadership Offsites · Founder teams of 5–25`. Columns: index / Fraunces title / tagline / meta + cadence / drawn arrow. Hover or keyboard focus: rose wash sweeps in from the left (`::before` opacity 0 → 1), title warms and shifts 10 px, tagline brightens, arrow line extends and arrowhead travels 4 px. Click opens the format sheet. |
| 3 | **Client Notes — Notes from the work** | `#notes` | Three editorial rows (`N.01–N.03`): italic-serif-on-click titles with one-line dek, read time · year, drawn arrow. Hover: wash, rose title + 10 px shift, arrow travel. Click opens the essay reader. |
| 4 | **Voices — In their words** | `#voices` | Three columns divided by 1 px rose top rules (`V.01–V.03`): quotes in Fraunces 340 (18–23 px, 1.44 line-height), name in tracked uppercase rose, role in muted pearl. Hover lifts the quote 4 px and brightens the rule. |
| 5 | **About — I spent twelve years in the seat before I started coaching.** | `#about` | Sticky left column (Fraunces headline with italic rose *in the seat*, Great Vibes `Camila Reyes` signature rotated −4°). Right: three paragraphs with an italic rose drop cap on the first, then a 4-row definition list (Based in · Languages · Training · Before coaching) separated by hairlines. |
| 6 | **Private consultation — Tell me where you are.** | `#consult` | Two-column closing band with a rose top rule: Fraunces headline with italic rose *where you are.*, paragraph explaining the 45-minute no-fee first conversation, rose solid CTA **Request a conversation →** (inverts to pearl on hover, arrow travels 5 px) and a direct email link. |
| — | **Footer** | — | Three-part single row: brand + role, `© 2026 Camila Reyes · Mexico City · hello@camilareyes.co`, links `Consultation` (opens the sheet) and `Back to top ↑`. |
| — | **Menu sheet** `<dialog id="menu-sheet">` | overlay | Full-viewport native dialog (`100vw × 100dvh`, `role` implicit dialog, `aria-label="Site menu"`). Header repeats the wordmark + `CLOSE ×`. Left: 5 numbered links in Fraunces 300 (29–54 px) with notes (`1:1, board prep, offsites` …), staggered 0.065 s entrance, hover warms + shifts 12 px. Right: script `Camila`, underlined email, location and languages. Mobile stacks to one column; landscape hides notes and tightens to 21–28 px so all 5 links read without wrap. Clicking a link closes the sheet and smooth-scrolls (instant under reduced motion) to the section; focus returns to `MENU` on Escape/Close. |
| — | **Format sheet** `<dialog id="format-dialog">` | native | Width `min(760px, 100vw−28px)`. Bar: `ADVISORY · 01 / 03` + `CLOSE ×`. Body: title, lede, `WHAT WE WORK ON` 5-row hairline list with rose ticks, `Cadence / Engagement / Meta` definition grid, italic rose **Good fit** line, then **Ask about this format →** (closes this sheet and opens the consultation sheet with the format preselected after 60 ms) and **Back to advisory**. Fits 1440×900 without scroll (measured 720×872 at top 14). |
| — | **Essay sheet** `<dialog id="essay-dialog">` | native | Width `min(690px, 100vw−28px)`. Bar: `CLIENT NOTE · 4 MIN READ · 2026` + `CLOSE ×`. Italic Fraunces title, dek, 4 paragraphs (15.5–17 px, 1.82 line-height, max 62ch), rose rule + script `Camila` sign-off. Body scrolls internally on short viewports. |
| — | **Consultation sheet** `<dialog id="consult-dialog">` | native | Width `min(660px, 100vw−28px)`. Form or confirmation view (see §6). |
| — | **Scroll reveals** | — | 15 `[data-reveal]` blocks (section headers, list rows, voices, about columns, consult band). `IntersectionObserver` adds `.is-in` once (threshold 0.08, rootMargin `0 0 −8% 0`); opacity 0 → 1 + 22 px rise, 0.9 s `--ease-out`, stagger `--rd × 90 ms`. Under reduced motion every block starts visible. |

---

## 4 · Hero composition, cutout pipeline & threads

### 4.1 Desktop geometry at 1440×900 (measured)
| Element | Box | Notes |
|---|---|---|
| Frame | inset 79 px top/bottom, 56 px sides | 1 px `rgba(229,163,143,.20)` + 13 px rose-70 corner ticks; drifts ±3 px with pointer |
| Portrait `.hero__figure` | x 718, y 135, **470 × 765** | `height: min(85svh, 820px)`, `right: 16.5vw`, `aspect-ratio: 737/1200`; pearl contour from the baked WebP; `drop-shadow(0 36px 48px rgba(8,2,6,.55))` |
| `Lead` `.hero__script` | x 346, y 144, **308 × 163** box (font-size 181 px) | Great Vibes 400, `left: 24vw`, `top: 16svh`, rotate −4°, z-index 6 |
| Caps `.hero__caps` | x 360, y 320, **384 × 283** | Anton 400 at 106 px, `left: 25vw`, `top: 35.5svh`, 3 lines × 90.6 px, z-index 2 (behind the cutout — last line overlaps the sleeve by ~26 px) |
| Scroll cue | bottom 30 px, centered | 10 px tracked uppercase + 1 × 40 px thread with travelling rose gradient |
| Threads | 8 paths, 18 circles, 3 labels | Coordinates anchored to frame left (56), right (1384), script tail (652, 330) and shoulder (836, 372) |

### 4.2 Responsive composition
- **≤1080 px (tablet-ish)**: portrait `height: min(80svh, 760px)`, right 4 vw; script at 13 vw/16 svh; caps at 15 vw/36 svh, font `clamp(50px, 7.6vw, 84px)`.
- **≤720 px (phones, 390×844 measured)**: portrait centered `left: 50%`, `height: 66svh`, box **342 × 557** at y 287; script at 22 px/12.5 svh (**126 × 67**, 74 px); caps at 22 px/22.5 svh, font 46.8 px, box **170 × 127** — the last line (right edge 192) passes behind her hair/head (figure left 16). Frame inset `64px 16px 50px`; narrow 390×844 thread set; scroll cue switches to a horizontal `SCROLL ——` at bottom 13 px so it never sits on the white blouse.
- **≤380 px**: script 62 px, caps 39 px, shifted up for 360-wide phones.
- **Landscape phones (`max-height: 480px` and landscape, 844×390 measured)**: portrait **230 × 374** at x 464 (right 16 vw); script 64 px at 28 vw/8.5 svh; caps 54 px at 35 vw/32 svh — last line right edge **491 px** tucks 27 px behind the sleeve; frame inset `48px 20px 14px`; threads and scroll cue hidden for the 390 px-tall viewport.

### 4.3 Cutout pipeline (`scripts/make_cutout.py`)
1. **Source**: Pexels 13188831 JPEG at `w=1800&fm=jpg` (1800×2700, HTTP 200, Pexels License Free).
2. **Background removal**: `rembg.remove(..., session=new_session('isnet-general-use'), post_process_mask=True)` → RGBA with clean alpha (corner alphas 0).
3. **Crop** to alpha bbox + 30 px margin → resize to height 1200 (737×1200).
4. **Editorial grade** (NumPy, float): saturation 0.76 → contrast 1.07 around 0.5 → shadows (weight `(1−lum)^1.6 × 0.13`) pushed toward plum `#1E0B14` → highlights (`lum^2.2 × 0.08`) toward warm ivory `(1.0, 0.945, 0.925)` → tiny warm lift on red channel. Neutral greys stay cool; skin stays warm; blacks settle into the burgundy ground.
5. **Pearl contour**: hard alpha mask dilated with a 5 px disk (`scipy.ndimage.binary_dilation`), Gaussian-softened σ 0.65 and gain 1.25 → `#FAF4F6` layer composited **behind** the cutout.
6. **Export**: trim 8 px → WebP quality 90 method 6 → `src/assets/cutout.webp` (126 kB). `scripts/build_assets.py` base64-inlines it as `src/assets/cutoutData.js` (168.9 kB) so the Define API deploy stays text-only.
7. **Verification hooks**: `<img data-cutout>` with explicit `width="737" height="1200"` (zero CLS), `fetchpriority="high"`, descriptive alt. The harness samples the drawn image on a 200×320 canvas to assert transparent corners, >18 % transparent area, >35 % opaque area and >0.8 % near-pearl contour pixels.

### 4.4 Threads & pointer drift (`src/components/Threads.jsx`, `src/components/Hero.jsx`)
- **Wide layout (1440×900)**: `M56 152 L56 238 L252 238` (frame-left → script node, label `X 056 · Y 238`), `M1384 138 L1384 206 L1216 206` (right return, label `X 1216 · Y 206`), dashed `M652 330 L836 372` (script tail → shoulder node), `M56 690 L190 690 L190 792 L356 792` (lower-left turn, label `X 190 · Y 690`). Solid dim lines at 36 % rose, dashed at 44 % `stroke-dasharray: 2 6`, 1 px `vector-effect: non-scaling-stroke`.
- **Narrow layout (390×844)**: `M16 118 L16 176 L52 176`, `M374 104 L374 164 L338 164`, dashed `M64 300 L146 330`, `M16 672 L66 672 L66 742 L112 742`.
- **Pointer response**: `pointermove` writes normalised `(tx, ty)`; rAF lerps `--px / --py` at 0.09 per frame and stops when settled (<0.002). Depth multipliers: frame 3/2, script 5/3, caps 4/2.5, portrait −7/−4.5, threads 8–20 × 0.62 vertical. Verified moving `--px` to **0.6996**, `--py` **−0.5817** at (1240, 180) on desktop and to exactly 0 under reduced motion.
- **Hover/focus micro-interactions**: wordmark and `MENU` warm to `#F2BBA8` (+ underline sweep + dot fill), scroll cue warms, format/note rows wash + shift + arrow travel, voices lift 4 px, primary CTA inverts rose → pearl, sheet Close rotates its × 90°, brand role slides 4 px.

---

## 5 · Design tokens & typography

| Token | Value | Use |
|---|---|---|
| `--plum` / `--plum-deep` | `#1E0B14` / `#140710` | Canvas, footer ground, menu bottom |
| `--plum-panel` / `--plum-lift` | `#24101B` / `#2B1220` | Select options, dialog gradient stops |
| `--wine` / `--wine-deep` | `#6E2340` / `#4A1529` | Hero glow, menu glow, depth gradient |
| `--pearl` | `#FAF4F6` | Type, cutout contour, light button hover |
| `--pearl-82 / 70 / 55 / 38 / 16 / 10` | Pearl at 82–10 % | Body, captions, hairlines, placeholders |
| `--rose` / `--rose-strong` | `#E5A38F` / `#F2BBA8` | Script, eyebrow, threads, active states, primary CTA |
| `--rose-70 … --rose-10` | Rose at 70–10 % | Hover borders, rules, washes, thread strokes |
| `--error` | `#FFB4A6` | Validation messages and invalid borders |
| `--font-display` | **Anton** 400 | Hero caps, nothing else — keeps the condensed punch exclusive to the hero |
| `--font-script` | **Great Vibes** 400 | `Lead`, signature `Camila Reyes`, menu `Camila`, confirm `Thank you, …`, essay sign-off |
| `--font-serif` | **Fraunces** 300–700 roman + italic | Section titles, row titles, quotes, essay titles, dialog headings, wordmark |
| `--font-sans` | **Instrument Sans** 400–700 roman + italic | Body, labels, buttons, forms, coordinate ticks |

**Fonts, all self-hosted and inlined (SIL Open Font License 1.1):** Anton (18.2 kB) · Great Vibes (41.8 kB) · Fraunces roman variable (65.8 kB) · Fraunces italic variable (79.6 kB) · Instrument Sans roman (29.4 kB) · Instrument Sans italic (31.1 kB) → `src/fonts.css` 356.4 kB / 364,992 chars. `font-display: block` + `document.fonts.ready` gate means the entrance animation waits for the real faces, so there is no FOUT flash and no font-swap shift (CLS 0.0001–0.0002).

**60-30-10 discipline:** 60 % plum fields and negative space → 30 % pearl type, portrait midtones and the pearl contour → 10 % rose-copper (script `Lead`, eyebrow rules, hairline threads/frame, active labels, primary CTA). No pure black, no warm cream, no second accent hue. The only other color is the portrait's own graded grey and skin.

**Scale (fluid, no pure clamp walls):** hero script `clamp(96px, 12.6vw, 186px)`; hero caps `clamp(56px, 7.35vw, 110px)`; section title `clamp(34px, 4.4vw, 62px)`; about title `clamp(32px, 3.9vw, 54px)`; consult title `clamp(42px, 5.6vw, 84px)`; dialog title `clamp(29px, 3.7vw, 43px)`; body 14–18 px; labels 10–12 px with 0.16–0.3em tracking.

---

## 6 · Interaction details

### 6.1 Sheets (`useSheet` hook)
Every overlay is a real `<dialog>` opened with `showModal()` and closed with `.close()`:
- **Backdrop click** — `e.target === dialog` (clicks inside `.sheet__inner` never bubble as backdrop) → close.
- **Escape** — `onCancel` calls `preventDefault()` and closes through React state, keeping `open` and state in sync.
- **Tab trap** — `onKeyDown` gathers all visible focusable elements (`a[href]`, `button`, `input`, `select`, `textarea`, `[tabindex]`), wraps `Tab` from last → first and `Shift+Tab` from first → last; if focus somehow sits outside the dialog it is pulled to the first focusable. Verified by pressing `Tab` 7× in the menu (all focus stays inside). Native `showModal()` also makes the rest of the document inert.
- **Scroll lock** — `html.is-locked { overflow: hidden }` toggled from a single `anyDialogOpen` effect in `App.jsx`; `scrollbar-gutter: stable` is permanent on `<html>` so locking never shifts layout (CLS unchanged).
- **Focus return** — the browser restores focus to the invoker when the dialog closes; verified `document.activeElement` is the `MENU` button after Escape.
- **Focus first invalid field** — the consultation form focuses the first failing input on submit (`name` first).
- **Animate** — `sheet-in` 0.55 s (opacity + 20 px rise + 0.985 scale); disabled under reduced motion.

### 6.2 Menu flow
`MENU` → full-viewport `#menu-sheet`. Links `01 Advisory / 02 Client Notes / 03 Voices / 04 About / 05 Private Consultation`. Choosing one closes the sheet and scrolls `#<id>` into view after 80 ms (`scrollIntoView` smooth; `auto` under reduced motion); verified end position `scrollY 892`, section top 8 px. The `Private Consultation` item goes to the closing band (its CTA opens the sheet), matching the page's quiet funnel.

### 6.3 Advisory hand-off
Clicking **Ask about this format →** inside any format sheet sets the format sheet closed, maps the id into the consultation select (`founder-advisory` / `board-prep` / `leadership-offsites`) and opens `#consult-dialog` 60 ms later. Verified: `formatOpen false`, `consultOpen true`, select value `board-prep`, title `Tell me where you are.`

### 6.4 Consultation form — rules & states
| Field | Name | Rule | Error copy |
|---|---|---|---|
| Name | `name` | trimmed length ≥ 2 | Please tell me your name. |
| Email | `email` | non-empty + `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | An email address lets me reply. / That email does not look right. Please check it. |
| Role & company | `role` | optional | — |
| Which format fits? | `format` | select, default `unsure` (or preset) | — |
| What are you navigating? | `focus` | trimmed length ≥ 20 | A sentence or two helps me prepare — at least 20 characters. |
| Consent | `consent` | checkbox must be checked | Please tick the box so I know I can reply by email. |

- Empty submit shows **4 inline errors**, sets `aria-invalid="true"` on all four controls, marks them with `aria-describedby="err-<name>"` and moves focus to Name. Each error has `role="alert"`.
- Blur re-validates a field once it has content (so a half-typed email does not shout while typing); typing clears an existing error the moment the value becomes valid (`maya@` → error stays / appears; `maya@halden.studio` → cleared live).
- Valid submit swaps the form for the confirmation view (`role="status" aria-live="polite"`): script **Thank you, Maya.**, title *Your note is on its way to Camila.*, 2-business-day reply line with mailto fallback, `Format noted: Board Prep`, **Close**.
- Reopening resets the fields and returns the select to `unsure` (or the preset when handed off from a format).
- **Template note:** the form is fully client-side — it validates and shows the confirmation without sending anything. Connect `onSubmit` in `src/components/ConsultDialog.jsx` to Formspree, Basin, Resend or your own endpoint before collecting real enquiries (see §11).
- Mobile keyboard safety: inputs use `font-size: 16px` (no iOS zoom), `type="email" inputMode="email"` and `autocomplete` tokens.

### 6.5 Header & scroll
- Scroll listener (passive) toggles `data-stuck` at 48 px. Stuck state: compact 14 px padding, `rgba(20,7,16,.82)` background, `backdrop-filter: blur(14px)`, 1 px pearl hairline — verified in the Advisory and Notes shots.
- Anchor targets have `scroll-margin-top: 8px`; fixed header height 68–80 px is absorbed by the section's own top padding so section eyebrows remain clear.
- `html { scroll-behavior: smooth }`; `prefers-reduced-motion` forces `auto`.

---

## 7 · Accessibility & motion

- **Landmarks / headings**: one `<h1>` (with `.sr-only` full sentence), one `<h2>` per section (Advisory, Client Notes, Voices, About, Consultation) and dialog titles; `<header>`, `<main>`, `<footer>`, `<nav aria-label="Primary">` inside the menu.
- **Skip link** first in DOM; visible on focus (rose plate, plum text). Note: it jumps to `#advisory` since the hero is presentational — tested focusable.
- **Keyboard**: all interactive controls are native `<button>`, `<a>`, `<input>`, `<select>`, `<textarea>`; visible `:focus-visible` outline 2 px `#F2BBA8` offset 4 px; inputs also get a rose border + 1 px ring. Menu and every sheet trap Tab and close on Escape. Rows open with Enter/Space.
- **ARIA**: `aria-haspopup="dialog"` on row buttons; `aria-expanded` on `MENU`; `aria-controls="menu-sheet"`; `aria-required`, `aria-invalid`, `aria-describedby` on form controls; `role="alert"` errors; `role="status" aria-live="polite"` confirmation; decorative SVG `aria-hidden="true" focusable="false"`; portrait alt describes the subject and styling; script/caps duplicates are `aria-hidden` behind the screen-reader sentence.
- **Contrast**: pearl `#FAF4F6` on plum `#1E0B14` ≈ 16:1; pearl-70 body ≈ 9.5:1; rose `#E5A38F` on plum ≈ 8.1:1; plum text on rose CTA ≈ 8.1:1; pearl-55 secondary labels ≈ 5.5:1. Small 10 px labels are decorative eyebrows with larger equivalents in headings.
- **Reduced motion (`prefers-reduced-motion: reduce`)**: hero entrance skipped (portrait opacity 1, script at its −4° rest, caps untransformed — no mid-slide transforms), pointer drift listener never attached (`--px / --py` 0 and every parallax transform `none`), node halos and scroll threads set to `animation: none`, reveal blocks start at opacity 1, smooth scrolling off, all CSS animations/transitions cut to 0.001 ms. Verified 52/52 checks in the reduced profile.
- **Zoom / reflow**: fluid clamps + 1-column collapses at 900/760/620/520 px; no horizontal overflow at 1440, 390, 844 or 360.
- **Touch**: no hover-only information; hover styles are purely additive. `pointermove` drift only binds when `(hover: hover) and (pointer: fine)`.

---

## 8 · Copy notes (humanizer pass)

Every string was drafted against `tools/design-skills/humanizer/SKILL.md` v4.0.0 and edited where a tell appeared:
- Removed contrast formulas — e.g. "What changes is less about volume than tone" replaced an earlier "It is not volume, it is tone"; "There is no associate and no fixed curriculum" replaced "not a junior associate and not a curriculum".
- Replaced aphorisms and staged closers ("the real work", "the room nobody sees") with concrete facts: a 41-question week sorted into three piles, a 20-person company grown past 300, a laid-off Tuesday followed by a Wednesday morning.
- Avoided forced triads and bold labels in prose; lists appear only where the content is genuinely a list (what we work on, cadence, engagement).
- Plain, specific voice: numbers (75 minutes, 45 minutes, 2–4 sessions, 5–25 people, six weeks, 60-day follow-up, two business days) instead of vague promises; first person where Camila speaks; no "unlock", "elevate", "journey" or "thrive".
- All names, companies, quotes, essays, fees policy and biography are original fiction written for this template; testimonials are clearly framed as shared with permission.

---

## 9 · Verification

**Harness:** `camila-verify/verify.mjs` (Playwright 1.48 / headless Chromium 1148 shell). Modes: `desktop` 1440×900 · `mobile` 390×844 (touch) · `landscape` 844×390 (touch) · `reduced` 1440×900 with `prefers-reduced-motion: reduce`. Local runs serve `dist/` through `run.sh`; live runs set `LIVE=1 BASE=https://ynwytx.csb.app`. CodeSandbox's own preview-host noise (HTTP 400 on the sandbox root + the CORS fetch to `codesandbox.io/api/v1/sandboxes/ynwytx/phishing`) is filtered by URL/location; the app itself makes **zero network requests**.

### 9.1 Results

| Profile | Viewport | Local | Live (`ynwytx.csb.app`) | CLS (local / live) | App errors | Overflow |
|---|---|---|---|---|---|---|
| Desktop | 1440×900 | **56 / 56** | **56 / 56** | 0.0000 / 0.0000 | 0 / 0 | 0 px |
| Mobile | 390×844 | **49 / 49** | **49 / 49** | 0.0000 / 0.0000 | 0 / 0 | 0 px |
| Landscape | 844×390 | **49 / 49** | **49 / 49** | 0.0000 / 0.0000 | 0 / 0 | 0 px |
| Reduced motion | 1440×900 | **52 / 52** | **52 / 52** | 0.0002 / 0.0002 | 0 / 0 | 0 px |
| **Total** | | **206 / 206** | **206 / 206** | **max 0.0002** | **0** | **0 px** |

JSON reports: `camila-verify/verify-local-{desktop,mobile,landscape,reduced}.json` and `camila-verify/verify-live-{...}.json`. Shots: `camila-verify/shots/{,live-}{profile}-*.png`.

### 9.2 What the checks cover
- **Boot & layout** — app ready flag, reduced flag match, hero = viewport height (±2 px), `scrollWidth ≤ clientWidth` on `<html>` and `<body>`, CLS via buffered `layout-shift` observer (recent-input shifts excluded).
- **Restraint** — exact six children of `.hero__stage`; above-the-fold interactive count = 3 (brand, menu, scroll cue); 0 hero buttons; no stat/KPI regex in hero text; frame + ≥8 thread elements present.
- **Type & cutout** — `Lead` = Great Vibes + `rgb(229,163,143)`; caps = Anton + `rgb(250,244,246)`; full SR sentence; all five `document.fonts.check` probes true; portrait rendered height > 480 px (300 px landscape); caps last-line right edge overlaps `.hero__figure` left +4 px; cutout complete, natural 737×1200, corners alpha 0, 34.7 % transparent, 64 % opaque, 6.13 % near-pearl contour pixels; alt text descriptive.
- **Pointer drift / reduced motion** — desktop moves `--px` to 0.6996 and changes the portrait transform; reduced keeps `--px/--py` 0 and transforms `none`; halo `animation-name: none`, portrait opacity 1, first reveal opacity 1, `scroll-behavior: auto`, caps not left mid-transform.
- **Hover-delta (6 states)** — `MENU` colour, wordmark colour, advisory title colour + 10 px transform, advisory row wash opacity 0.24 → 1, note title colour + transform, consult CTA background + border `rgb(229,163,143)` → `rgb(250,244,246)`. Every hover/focus state measures different from rest.
- **Menu** — opens as 100vw × 100dvh dialog with 5 links, locks scroll, keeps Tab focus inside across 7 presses, Escape closes + focus returns to `MENU` + unlocks, nav item closes and scrolls to Advisory (top 8 px).
- **Formats** — each of the 3 rows opens its sheet with matching title, 5 work-on items, CTA, fits viewport; each closes (Escape, Close button, backdrop click); hand-off to consultation with preset works.
- **Consultation** — empty submit → 4 errors, 4 `aria-invalid`, focus on `name`; invalid email on blur → specific message; valid email clears live; valid submit → confirmation with `Thank you, Maya.` + `Format noted: Board Prep`, 0 errors left, scroll still locked; confirm Close unlocks; reopen resets form (`name ''`, format `unsure`, no confirm).
- **Essays** — 3 rows open with title, ≥4 paragraphs, signature, fits viewport; close via Escape / Close / backdrop.
- **Sections & reveals** — 3 formats, 3 notes, 3 voices, 4 facts, 5 sections each >200 px tall, footer present; every one of the 15 `[data-reveal]` blocks revealed and opacity 1 after walking them through the viewport; no overflow after all interactions.

### 9.3 Known quirks (not app errors)
- The live preview's first direct visit shows CodeSandbox's one-time **"You are opening a CodeSandbox preview … Yes, proceed to preview"** gate; the harness clicks through it. The injected **"Open Sandbox"** iframe (`iframe[id^="sb__open-sandbox"]`) and the anti-phishing probe are host chrome and are hidden/excluded from the deliverable shots and error counts.
- With `scrollbar-gutter: stable`, `document.documentElement.scrollWidth` (1425) is *smaller* than `clientWidth` (1440) because the 15 px gutter is reserved; overflow is reported as `scrollWidth − clientWidth ≤ 0`.
- In this 4 GB shared container, launching several headless Chromium instances at once can fail with `pthread_create: Resource temporarily unavailable`; retrying once the other builds settle succeeds.

---

## 10 · Source map

```
templates/camila-reyes-coach-react/
├── index.html                    meta, OG, inline SVG favicon (plum plate + rose frame + CR)
├── package.json                  react 18.3.1 · react-dom 18.3.1 · vite 5.4.21 · plugin-react 4.7.0
├── vite.config.js                base './', react plugin, single CSS chunk, target es2019
├── sandbox.config.json           {"template":"static"}
├── README.md                     this file
├── scripts/
│   ├── make_cutout.py            rembg isnet → grade → pearl contour → cutout.webp + previews
│   └── build_assets.py           fonts/*.woff2 → src/fonts.css · cutout.webp → src/assets/cutoutData.js
└── src/
    ├── main.jsx                  mounts App, imports fonts + 6 stylesheets
    ├── App.jsx                   state: ready/stuck/menu/format/note/consult(+preset); scroll lock; reveal; hand-off
    ├── fonts.css                 generated — 6 @font-face data URIs (356 kB)
    ├── assets/
    │   ├── cutout.webp           graded transparent cutout with pearl contour (737×1200, 126 kB)
    │   └── cutoutData.js         generated — base64 WebP + alt string
    ├── data/content.js           NAV · FORMATS (3) · NOTES (3 × 4 paragraphs) · VOICES (3) · ABOUT_FACTS (4)
    ├── hooks/
    │   ├── useReducedMotion.js   matchMedia listener
    │   ├── useInView.js          useReveal — one IntersectionObserver for all [data-reveal]
    │   └── useSheet.js           showModal/close + backdrop + cancel + Tab trap
    ├── components/
    │   ├── Header.jsx            wordmark + MENU
    │   ├── MenuSheet.jsx         full-viewport menu dialog
    │   ├── Hero.jsx              pointer-drift rAF, title, portrait, scroll cue
    │   ├── Threads.jsx           wide + narrow SVG tracking threads
    │   ├── Formats.jsx           advisory rows
    │   ├── FormatDialog.jsx      format detail sheet
    │   ├── Notes.jsx             essay rows
    │   ├── EssayDialog.jsx       essay reader
    │   ├── Voices.jsx            testimonials
    │   ├── About.jsx             about spread + facts
    │   ├── ConsultBand.jsx       closing CTA band
    │   ├── ConsultDialog.jsx     validated form + confirmation
    │   └── Footer.jsx            quiet footer
    └── styles/
        ├── tokens.css            color/type/easing tokens
        ├── base.css              reset, utilities, buttons, eyebrow, reveal, reduced-motion
        ├── chrome.css            header, brand, menu button, menu sheet, footer
        ├── hero.css              hero layers, frame, threads, type tuck, portrait, scroll cue, responsive
        ├── sections.css          sec-head, formats, notes, voices, about, consult, responsive
        └── dialogs.css           sheet base, format, essay, consult form, confirm, responsive
```

---

## 11 · Build, deploy & customization

```bash
cd templates/camila-reyes-coach-react
npm install
npm run build        # → dist/index.html + dist/assets/index-*.js + dist/assets/style-*.css

# deploy (text-only Define API upload; omit package.json / vite.config.js)
python3 /workspace/camila-verify/deploy.py   # writes camila-verify/deploy.json

# verify
cd /workspace/camila-verify
./run.sh verify.mjs desktop | mobile | landscape | reduced
LIVE=1 BASE=https://<id>.csb.app /workspace/tools/node-v20.18.1-linux-x64/bin/node verify.mjs desktop
```

**Swapping the portrait.** Put a new source cutout at `camila-work/cut-isnet-general-use.png` (or edit `SRC` in `scripts/make_cutout.py`) and run:
```bash
python3 scripts/make_cutout.py     # requires rembg, pillow, scipy, numpy
python3 scripts/build_assets.py    # re-inlines fonts + cutout
npm run build
```
The script targets height 1200 and a 5 px outline; keep the aspect near 0.6 for the current hero geometry or adjust `.hero__figure` width/right in `src/styles/hero.css`. Note: the pipeline scripts use `/workspace/...` absolute paths from this build environment — edit `HERE` / `ROOT` at the top if the folder moves.

**Changing the palette.** All colors are tokens in `src/styles/tokens.css` (`--plum`, `--pearl`, `--rose`, `--wine`) plus two literal gradients in `hero.css` (`.hero__glow`) and `dialogs.css` (`dialog.sheet`) and three stop colors in `index.html` (theme-color, favicon). Search for `#1E0B14`, `#FAF4F6`, `#E5A38F` to catch the remainder.

**Changing the copy.** Everything readable lives in `src/data/content.js` (nav, formats, notes, voices, facts) or directly in components for one-off lines (hero, about prose, consult band, confirmations, form errors). Section anchors are `#advisory #notes #voices #about #consult` and are referenced by `NAV` and the hero scroll cue.

**Connecting the form.** In `src/components/ConsultDialog.jsx`, replace `setConfirmed(true)` inside `onSubmit` with your request, e.g.:
```js
await fetch('https://formspree.io/f/<id>', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify({ ...values, source: 'camila-reyes-coach-react' })
});
setConfirmed(true);
```
Add a `sending` state and an error message for failures; keep the existing validation and ARIA wiring.

**Why the Define API deploy is 4 text files.** `package.json`, `vite.config.js` and `node_modules` are intentionally not uploaded; `sandbox.config.json` sets the static template so CodeSandbox serves `index.html` + `assets/*` as-is. Fonts and the cutout are data URIs because the static Define API accepts text only. `dist/` is about 752 kB on disk; gzip ≈ 471 kB.

---

## 12 · Credits, licenses & provenance

| Asset | Source | License | Verification |
|---|---|---|---|
| Portrait "Woman in Suit" (photo 13188831) | Pexels — Marcos Felipe, 12 Aug 2022, 2667×4000 · https://www.pexels.com/photo/woman-in-suit-13188831/ | **Pexels License** (free to use, no attribution required, no identifiable-person endorsement implied) — https://www.pexels.com/license/ | Pexels page fetched: `License: Free`, author Marcos Felipe; image fetched at `w=1800&fm=jpg` → HTTP 200. Cutout derived locally (rembg + grade + outline). The person depicted is a stock model and is **not** the fictional Camila Reyes; replace the portrait with your client's own licensed headshot before a real launch. |
| Anton 400 | Vernon Adams / Google Fonts | SIL Open Font License 1.1 | Self-hosted latin WOFF2 (18.2 kB) |
| Great Vibes 400 | TypeSETit / Google Fonts | SIL Open Font License 1.1 | Self-hosted latin WOFF2 (41.8 kB) |
| Fraunces variable roman + italic | Undercase Type (Phaedra Charles, Flavia Zimbardi) / Google Fonts | SIL Open Font License 1.1 | Self-hosted latin WOFF2 (65.8 + 79.6 kB) |
| Instrument Sans variable roman + italic | Rodrigo Fuenzalida, Jordan Egstad / Google Fonts | SIL Open Font License 1.1 | Self-hosted latin WOFF2 (29.4 + 31.1 kB) |
| Aesthetic reference | `browser/yt-greatness-frame1-2026-12-23-052121.png`, `yt-greatness-frame3-2026-12-23-052146.png` (editorial cutout / tucked-type / tracking-thread frames) | Inspiration only | No pixels, names, copy or files reused; composition rebuilt from scratch in CSS/SVG. |
| Brand, copy, essays, testimonials, code | Original, written for this template | Free for the user's catalogue; no personal references to the requester inside | Humanizer pass (§8); fictional names and companies. |

**Template identity:** Camila Reyes · Executive Coach & Founder Advisor — `camila-reyes-coach-react` · built 2026-12-23 · React 18.3 + Vite 5.4 · live at https://ynwytx.csb.app/ · editor at https://codesandbox.io/s/ynwytx.

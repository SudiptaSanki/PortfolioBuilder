# Yearbox 2026 — A year, zipped · Lumen Desk

> **CATEGORY TAG: `Interactive Year-in-Review / Creative Studio Portfolio`**
> (also indexed as: year in review template, 2026 rewind site, annual report microsite, creative studio portfolio, interactive studio showcase, zip folder scroll site, frosted-glass desktop UI, playful year archive, Vue 3 year-in-review, FWA-style playful landing page, year recap portfolio, digital agency annual review, unzip scroll experience, spring-physics card grid, desktop metaphor website, Lumen Desk Yearbox)

> A playful, tactile **frosted-glass 2026.zip folder** sitting on a soft lavender–mint dot-grid desktop. Scrolling physically **pulls the metal zipper across, hinges the lid open in 3D and unpacks twelve milestone cards (Jan–Dec 2026)** that fan out and spring-settle into an interactive 4 × 3 desktop grid. Every card opens a clean native `<dialog>` case study. Below the stage the page keeps going: an editorial **Year in Summary**, a filterable **Directory Index** of all twelve releases, and a validated **Book a 2027 slot** inquiry form that returns a `YB-26-####` receipt with a ready `mailto:` draft and one-tap Copy email.
>
> **Fictional studio, 100 % original content.** Built with **Vue 3.5 + Vite 5.4 + lucide-vue-next**. Zero images, zero external requests, zero trackers — every illustration is hand-authored inline SVG.

| | |
|---|---|
| **Live preview** | **https://plnf4z.csb.app/** (CodeSandbox sandbox id `plnf4z`, static template) |
| **Editor** | https://codesandbox.io/s/plnf4z |
| **Category** | **Interactive Year-in-Review / Creative Studio Portfolio** — a usable studio recap site, not a static poster |
| **Subject** | **Lumen Desk** — a fictional six-person interactive studio; twelve 2026 releases: Sundial, Ori & Oven, Glasshouse FM, Fold.js, Tally, Rill & Reed, Tidepool, Loom Pass, Halo Icons, Nine Yards, Wavelength, Yearbox |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4 · lucide-vue-next 0.468 · **no other runtime libraries** (no GSAP, no Three.js, no CSS framework) |
| **Palette** | Lavender–Mint Desk `#EBF0FA → #E8F4F2` (60) · deep indigo ink `#1B1D3A` + frosted white glass (30) · Indigo Zip `#3F37C9` / Violet `#6C5CE7` + Mint `#7FE0C8` (10). No warm cream, no pure black |
| **Type** | **Gabarito** 400–900 (display: wordmark, headlines, numerals, card titles) · **Instrument Sans** 400–700 (body, UI, forms) · **Geist Mono** 400–600 (the `2026.zip` filename, month stamps, counters, receipt) — self-hosted WOFF2 inlined as data URIs, **zero Google Fonts / CDN requests** |
| **Interactions** | Sticky unzip stage with a real scroll-driven zipper (pull travel, splitting teeth, opened-track glow) · 3D perspective lid hinge · 12 cards unpacked with a genuine spring integrator (velocity, stiffness, damping, sub-stepping) · hover lift + pointer-tracking 3D tilt + sheen + press scale on cards · `Scroll to unzip` / `Zip it back` pill · **Auto-unzip tour** with moving spotlight & live chip · two-row scrubber rail (Highlights markers + All 12 ticks, clickable) · native `<dialog>` case-study sheet (origin-aware scale+fade, prev/next, ← → keys, Esc / backdrop / ×, overscroll-contain) · filterable directory (5 chips + staggered rows) · validated 2027 inquiry with shake, inline errors, `YB-26-####` receipt, `mailto:` draft, Copy email with in-place confirmation · opt-in Web Audio synth (muted on load) |
| **Verification** | **668 / 668 checks passed · 0 failed** on the live `csb.app` URL across `1440×900` (194), `390×844` (179), `844×390` (179) and `prefers-reduced-motion` (116): 0 px overflow, 0 console/page/request errors, CLS on load ≤ 0.0056 and scroll-only ≤ 0.0026, measured pixel diffs for every scroll phase, measured hover-delta and press feedback, spring lag/overshoot/settle, full keyboard + form coverage |
| **Screenshots** | `downloads/yearbox-2026-live.png` (sealed zip hero 1440×900) · `downloads/yearbox-2026-unzipped.png` (12-card grid 1440×900) · `downloads/yearbox-2026-sheet.png` (open case study 1440×900) · `downloads/yearbox-2026-mobile.png` (390×844) · extras: `yearbox-2026-fanning.png`, `yearbox-2026-hover.png`, `yearbox-2026-tour.png`, `yearbox-2026-mobile-hero.png`, `yearbox-2026-mobile-sheet.png`, `yearbox-2026-summary.png`, `yearbox-2026-index.png`, `yearbox-2026-book.png`, `yearbox-2026-receipt.png`, `yearbox-2026-footer.png`, `yearbox-2026-landscape.png`, `yearbox-2026-landscape-hero.png` |
| **Build** | `npm install && npm run build` → `dist/` = 4 files, ~324 KB text: `index.html` 1.5 KB + `assets/index-*.js` 158 KB (56.9 KB gzip) + `assets/style-*.css` 165 KB (98.9 KB gzip, includes 3 inlined WOFF2 faces). Zero bitmap assets, zero network calls |

> **Fictional sample content.** Lumen Desk, its clients, projects, numbers, talks, cities, quotes and email (`hello@lumendesk.example`, reserved `.example` domain) are illustrative demo data written for this template. Nothing on the page is a real company, client record or person. Edit `src/data/releases.js` and `src/data/site.js` to make it yours.

---

## 1. Quick facts

| | |
|---|---|
| Template number | **#159 — YEARBOX 2026** |
| Folder | `templates/yearbox-2026-zip-vue/` |
| Live | https://plnf4z.csb.app/ · editor https://codesandbox.io/s/plnf4z |
| Verification evidence | `yearbox-verify/verify-live.json` (live) · `yearbox-verify/verify-local.json` (local dist) · harness `yearbox-verify/verify.mjs` |
| Hero architecture | **Sticky physical object + scroll choreography** — a frosted-glass zip folder that unzips into a desktop grid (not a left-text / right-image split, not a photo cutout, not a 3D turntable) |
| Data files | `src/data/releases.js` (12 releases) · `src/data/site.js` (studio, summary numbers, inquiry options) |
| Artwork | `src/components/CardArt.vue` — 12 bespoke inline SVG scenes on a 240 × 150 canvas (`sundial`, `ori-oven`, `glasshouse`, `fold`, `tally`, `rill-reed`, `tidepool`, `loom-pass`, `halo`, `nine-yards`, `wavelength`, `yearbox`) |
| Reduced motion | `prefers-reduced-motion: reduce` → static headline + already-unzipped grid, no pinning, no rail, no tour; dialog/content animations off; all interactions still work |

---

## 2. What makes this template distinctive

1. **One physical metaphor carried through everything.** The zip folder is not a hero decoration that disappears — the zipper keeps working on the scrubber (`Highlights` · `All 12`), the counter reads `00 / 12 → 12 / 12`, the folder label reads `2026.zip · Lumen Desk · Year archive`, the footer says "Yearbox, unzipped", the December release is the page itself, and the booking form produces a tear-off receipt. DISС™ / 2026.zip-style restraint from the FWA reference wave, rebuilt with an original studio, objects, copy and code.
2. **Real scroll-driven physics, not keyframe theatre.** Card positions are computed every frame from scroll progress and chased by a per-card **spring integrator** (`STIFF = 0.14`, `DAMP = 0.81`, sub-stepped for slow frames). Cards lag the scroll, overshoot, oscillate and settle inside 0.7 px of their computed grid slot — verified by sampling the transform matrix frame by frame.
3. **The zipper actually unzips.** `--zp` (0 → 1 over the first 28 % of the pin) drives: the pull travelling across the track (0 → 496 px on desktop), the two interlocking teeth rows drifting apart and re-clipping (`clip-path`), the two metal rails separating, a glowing gap scaling across the opened span, and a swinging pull-tab (`--tab`).
4. **The lid hinges in 3D.** `--lo` rotates the frosted-glass lid around its bottom edge (`rotateX(-112deg)`, `perspective: 1400px`, `backface-visibility: hidden`), revealing a lit interior tray; measured `m22` foreshortening confirms the perspective transform is live.
5. **Tactile cards.** Hovering a settled card lifts it 7 px, tilts it toward the pointer (`--rx` / `--ry` set from the pointer position), moves a soft sheen across it (`--mx` / `--my`), zooms the SVG artwork, deepens the shadow and re-tints the title; pressing compresses it to 96.5 %. All of it is CSS-variable driven on top of the JS transform, wrapped in `@media (hover: hover)` so touch never latches hover.
6. **Radical restraint above the fold.** Top bar = wordmark + 3 plain links + one sound toggle. Hero = one headline ("A year, zipped.") + one sentence + the folder + a quiet bottom rail: `Scroll to unzip` · `Auto-unzip tour` · scrubber. No HUD boxes, no fake telemetry, no pill walls, no coordinates.
7. **A real working footer of the page.** Summary numbers are editorial (12 releases, 3 open-source, 4 talks, 6 cities — each explained in a sentence), the directory filters and re-staggers, and the inquiry form validates, shakes, focuses the first invalid field, issues a `YB-26-####` receipt and fills an email draft.

---

## 3. Scroll choreography & spring physics (`src/components/ZipStage.vue`)

The stage is a `500vh` runway (mobile `520vh`, landscape `620vh`) with a `position: sticky` pin (`100vh`). Progress `p = (scrollY − top) / travel`, where `travel = stageHeight − viewport − hold` and `hold = 0.85 × viewport` is an extra pinned beat at `p = 1` so the finished grid stays fully clickable before the page moves on.

| Phase | Progress `p` | What happens (all measured live) |
|---|---|---|
| **Zipper** | `0.00 → 0.28` | `--zp = easeInOutCubic(p / 0.28)`. Pull translates `0 → foldWidth − 64 px`; `zip__teeth--top` & `--bot` translate `∓3 px` and re-clip `inset(0 0 0 zp·100%)`; rails separate `∓3 px`; `zip__gap` scales in from the left; pull tab swings `sin(zp·2.2π)·(1−zp·0.55)·16°` |
| **Lid** | `0.24 → 0.47` | `--lo` rotates the lid `rotateX(lo·−112°)` about `50% 100%`; interior glow `--inner` fades in; lid z-index drops behind the cards at `lo > 0.34`; hero copy has already stepped aside (`--copyfade` over `0.015 → 0.2`) |
| **Rise (fan)** | `0.36 → 0.80` | Card `i` starts at `0.36 + i·0.02` and rises over `0.22` from a tight pile inside the folder to a **fanned arc** (desktop/tablet/landscape: radius `640/560/470-374 px`, angles `±44°/±42°/±36°`; mobile: a diagonal ribbon cascade because 390 px cannot hold a horizontal arc) |
| **Land (grid)** | `0.70 → 0.98` | Card `i` morphs from its fan slot to its 4 × 3 desktop slot over `0.17` starting at `0.70 + i·0.01`; the folder recedes and fades (`--ff`, `0.62 → 0.92`) |
| **Hold** | `1.00` + hold | Grid is `is-ready`, fully clickable; counter `12 / 12`; pill flips to `Zip it back`; scrubber fill at 100 % |

**Spring integrator (per card, 4 channels x / y / rotate / scale):**

```
steps = ceil(dtf);  sd = dtf / steps;  dSub = DAMP^sd
v += (target − cur) · STIFF · sd;   v *= dSub;   cur += v · sd
```

- `dtf` is frame-time normalised to 60 fps and clamped to `[0.4, 2.6]`; sub-stepping keeps the spring stable on slow frames.
- Live measurement (desktop): jumping straight to `p = 1` — the tracked card is still **8 px short of its target 200 ms later**, overshoots by ~41 px, **reverses 5 times**, integrates over **49 frames** and settles within **0.15 px** of its computed grid slot (gate: all 12 cards inside 0.7 px).
- The rAF loop only runs while something is animating (`lastT` resets when idle) — no idle CPU.

**Layout is computed in JS from the scene box** (`buildLayout()`), so the grid adapts: desktop 4 × 3 (card 236 × 160), tablet 3 × 4, mobile 2 × 6 compact row cards (art 34 %), short landscape 4 × 3 compact row cards. `--cw`, `--ch` and `--fold-dy` are set on the stage; card transforms are written directly to the DOM.

**Controls**

- `Scroll to unzip` / `Zip it back` — rAF tween of `window.scrollY` (easeInOutCubic, 1.15 s / 0.95 s).
- `Auto-unzip tour` — tweens to `p = 1` in 2.3 s, then spotlight-steps the 5 highlight releases every 1.9 s (`is-spot` ring, pulse, lift 14 px, chip `2 of 5 · March — Glasshouse FM`). Any wheel/touch input, a card click or `Stop tour` ends it.
- Scrubber rail — two rows: `Highlights` (5 circular markers) and `All 12` (12 ticks, highlight ticks taller) plus a progress fill and the `tabular-nums` counter. Clicking a tick or marker scrubs to that month's unpack moment (`0.36 + i·0.02 + 0.22 − 0.012`).
- `role="progressbar"` with `aria-valuenow = unpacked`; every tick/marker has a descriptive `aria-label`.

---

## 4. Page inventory

| # | Section | Job | What is inside |
|---|---|---|---|
| 1 | **Fixed header** (`SiteHeader.vue`) | Identity + nav + sound | Lumen Desk mark, `Yearbox 2026` tag, links `Summary` / `Index` / `Book 2027`, Sound toggle (`aria-pressed`, strictly muted on load) |
| 2 | **Unzip Stage** (`ZipStage.vue`, `MilestoneCard.vue`, `CardArt.vue`) | The hero and the whole metaphor | Hero copy `A year, zipped.` + one line · frosted folder with `2026.zip` lid, zipper track, pull + pull-tab, foot labels, interior tray · 12 cards · tour chip · bottom rail (pill, tour, scrubber, counter) |
| 3 | **Year in Summary** (`YearSummary.vue`) | Editorial numbers | "The year, out of the box." + intro + signature · 2 × 2 glass stat table (12 Releases shipped · 3 Open-source releases · 4 Talks given · 6 Cities worked from) with a sentence each · strip listing the four talks and six cities |
| 4 | **Directory Index** (`DirectoryIndex.vue`) | Find any release | Heading + lede · 5 filter chips with live counts (All 12 · Product 4 · Brand 3 · 3D 2 · Open Source 3) · `aria-live` count line · 12 rows (index, title, client, month, category, 3 palette dots, arrow) that re-stagger on filter change; every row opens the same case-study dialog |
| 5 | **Book a 2027 slot** (`BookingSection.vue`) | Convert | Left: heading, lede, 3 facts (next opening, reply window, studio inbox with quick Copy), jump link to Index. Right: form panel with 6 fields (name, email, project type, start window, optional budget, message with live `0 / 600` counter), `role="alert"` error summary, inline errors, `aria-invalid`, shake on invalid submit, focus to first invalid field · success receipt with `YB-26-####`, 5 line items, message, `Open email draft` (`mailto:` with subject + full body), `Copy studio email` (clipboard + in-place confirmation), honest demo note, `Send another inquiry` reset |
| 6 | **Footer** (`SiteFooter.vue`) | Close cleanly | One line: mark + `Lumen Desk` + `© 2026 · Yearbox, unzipped` + 4 links (Summary, Index, Book 2027, Back to top ↑). One colophon line: fictional demo · Vue 3.5 + Vite · self-hosted fonts · zero trackers, zero cookies |
| 7 | **Case-study dialog** (`CaseDialog.vue`) | Inspect a release | Native `<dialog>` opened with `showModal()`: month + category kicker, display title, tagline, large artwork (16:6.2), two body paragraphs, 4 deliverable chips, outcome card with 2 metrics, 4 fact rows (Client, Role, Timeline, Team), palette chip (4 named swatches with hex), prev/next arrows naming the neighbouring months, `NN / 12`, arrow-key navigation, Esc / backdrop / × close, focus returns to the trigger |

**Reveal:** a tiny `v-reveal` directive (IntersectionObserver, opacity + translateY only → zero CLS) gives below-the-fold blocks a quiet entrance with a 26–70 ms stagger; disabled for reduced motion.

---

## 5. Palette & typography tokens (`src/styles/base.css`)

```
--paper #EBF0FA  --paper-2 #E8F4F2  --ink #1B1D3A  --ink-soft #474C78  --ink-muted #6B7096  --ink-faint #9AA0C2
--indigo #3F37C9  --indigo-deep #2F28A8  --violet #6C5CE7  --violet-soft #A79BFF
--mint #7FE0C8  --mint-deep #1B9E86  --sky #9BB8FF  --lilac #C9C2FF
category dots: Product #3F37C9 · Brand #E0538A · 3D #1AA39C · Open Source #D97A1F
```

- **Canvas:** fixed `.bg` layer = three soft radial washes (lilac top-left, mint top-right, periwinkle bottom) over a `#EEF2FB → #EBF0FA → #E8F4F2` vertical wash with a 22 px indigo dot grid (`radial-gradient` 0.2 alpha, masked slightly).
- **Glass:** folder body/lid use gradient glass + `backdrop-filter: blur(9px) saturate(1.35)` (kept light so scroll stays at 60 fps on software-rendered browsers); cards are opaque cool white (`#FDFEFF → #F8FAFF`) with white inset ring so the grid stays crisp; the folder is the only true blur on the stage.
- **Shadows:** layered indigo-tinted elevation (`0 34px 64px -28px rgba(63,55,201,.46)`), never grey/black mud.
- **Radii:** cards 16 px (compact 12–13), panel 28 px, dialog 28 px, pills full; nested radii follow outer = inner + padding where surfaces nest.
- **Type scale:** hero `clamp(42px, 6vw, 84px)` Gabarito 800 / −0.035em; section `clamp(34px, 4.6vw, 62px)`; dialog title `clamp(38px, 5vw, 64px)`; card title 18 px Gabarito 700; body 15–17 px Instrument Sans; mono 9–11.5 px uppercase tracking 0.08–0.15em for months, labels, counters; `font-variant-numeric: tabular-nums` on every counter/date/number.
- No warm cream, no pure black, no purple-on-white default — the indigo/violet/mint trio on cool lavender is the deliberate system.

---

## 6. Sound design (`src/composables/useSound.js`)

- **Muted on load** — no `AudioContext` is constructed until the visitor presses the Sound toggle (verified: `__acCount === 0` before, `≥ 1` after).
- 9 tiny synthesised cues, all short and soft: `click`, `toggle`, `zip` (band-passed noise sweep 1.7 → 3.6 kHz), `pop` (lid), `tick` (tour step), `open`/`close` (two-note sines), `success` (C–E–G), `error` (low triangle). Master gain 0.5; every cue ≤ 0.1 peak; nothing loops.
- The stage emits `zip` while scrubbing (throttled 110 ms) and `pop` when the lid passes 0.24 — only audible when sound is on.

---

## 7. Anti-slop & craft checklist

- **Hero budget:** wordmark + 3 links + 1 toggle; 1 headline; 1 sentence; 1 physical object; 1 control rail. No HUD cards, no coordinates, no live clocks, no `FIG. 01`.
- **Motion:** one orchestrated moment (the unzip) + micro-interactions tuned for frequency: cards 220–550 ms, chips/pills 160–200 ms with `:active` scale 0.94–0.965, dialog 340 ms in / 170 ms out, no `ease-in` on opens, no `scale(0)`.
- **Origin-aware sheet:** the dialog's `transform-origin` is computed from the clicked card's centre (e.g. `23% 30%`) so it grows out of the card you pressed.
- **Accessibility:** cards are real `<button aria-label="Open case study — …">`, ticks/markers are labelled buttons, rail exposes `role="progressbar"`, dialog is `aria-labelledby="sheet-title"` with native focus containment, page scroll locked via `html.modal-open` while open, focus returns to the trigger on close, `:focus-visible` rings throughout, `role="alert"` error summary, `aria-live` filter count, `aria-pressed` on chips/toggles.
- **Craft rules:** `@media (hover: hover)` on every hover style (21 blocks), `-webkit-tap-highlight-color: transparent` on custom controls (12 declarations), `overscroll-behavior: contain` on the dialog scroller, `text-wrap: balance` on headings / `pretty` on prose, `aspect-ratio` on the dialog artwork, `overflow-x: clip` on html/body, `scroll-margin-top` for anchor targets under the fixed 68 px header.
- **Performance:** rAF-throttled scroll handler, direct DOM style writes (no per-frame Vue re-render for the 12 cards), rAF loop self-stops, zero external requests, no layout-affecting scroll animations (zipper gap/teeth animate via transforms → CLS ≈ 0).
- **Copy:** plain studio voice; no lorem, no emoji, no "elevate / seamless / game-changer"; numbers are explained in words rather than dumped as KPI tiles.

---

## 8. Verification (live `https://plnf4z.csb.app/` — 2026-12-25)

Harness: `yearbox-verify/verify.mjs` (Playwright + headless Chromium, `./run.sh verify.mjs`; env `URL=… TAG=live CFG_FILTER=… MERGE=1`). Raw output: `yearbox-verify/verify-live.json`.

| Profile | Viewport | Checks | Passed | CLS on load | CLS scroll-only | Console / page / request errors | px overflow |
|---|---|---|---|---|---|---|---|
| `desktop` | 1440 × 900, mouse | 194 | **194** | 0.0056 | 0.0006 | 0 / 0 / 0 | 0 |
| `mobile` | 390 × 844, touch | 179 | **179** | 0.0000 | 0.0002 | 0 / 0 / 0 | 0 |
| `landscape` | 844 × 390, touch | 179 | **179** | 0.0000 | 0.0026 | 0 / 0 / 0 | 0 |
| `reduced` | 1440 × 900, reduced-motion | 116 | **116** | 0.0056 | 0.0000 | 0 / 0 / 0 | 0 |
| **Total** | | **668** | **668** | | | | |

**What the checks actually measure (highlights, desktop live run):**

- **Scroll choreography (measured):** zipper pull matrix `m41` 4 px → 376 px at `p = 0.17`; teeth rows translate `−2.27 / +2.27 px`, `clip-path` opens; gap glow opacity 0.72, scale 0.76 × 0.79; pull tab `−8.08°`; at `p = 0.35` lid `--lo = 0.436`, computed transform is a `matrix3d` with `m22 = 0.646` and origin y = 104 px (= lid height); interior glow 0.756.
- **Pixel diffs between phases (down-sampled 180 × 112, channel delta > 24):** zipped → zipper moving **4.25 %** of pixels; zipper → lid **3.38 %**; lid → fan **11.9 %**; fan → grid **35.9 %**; tour step **31.1 %**; filter All → 3D **20.0 %**; card hover **2.49 %**.
- **Spring (measured):** 8 px lag at 200 ms, 49 frames, 5 velocity reversals, min/max span 100 px overshoot, final error **0.09 px**; all 12 cards within 0.7 px of their computed slots.
- **Hover-delta (measured):** hovered card lifts **7.32 px** (bounding-box delta), `--lift: 7px`, `rotateY 3.08°`, `rotateX 1.88°`, sheen `--mx` off-centre at opacity 1, artwork zoom `scale(1.055)`, border/shadow/title colour all change; press compresses to `--press: 0.965` (width −3.5 %); pill background deepens and scales `matrix(0.96…)` held; row slides 6 px + arrow nudges 3,−3 px.
- **Tour:** tween to `p = 1`, spot 0 → `1 of 5 · January — Sundial` → auto-advance to `2 of 5 · March — Glasshouse FM`, `Stop tour` clears spotlight + chip.
- **Scrubber:** tick 6 → `p = 0.67`, ≥ 6 ticks lit, markers lit; highlight marker 3 → `p = 0.63`.
- **Dialog:** title/month/category per card, 2 paragraphs, 4 deliverables, 2 metrics, 4 facts, 4 swatches, prev/next names, `overscroll-behavior: contain`, scrollable body, modal scroll lock, origin from clicked card, Next/Prev/←/→ wrap correctly, Esc / backdrop / × close, focus restored to the card, CSS keyframes `sheetIn` (scale 0.92 → 1) and `sheetOut` present.
- **Booking:** empty submit → 5 errors, alert role, focus to `#inq-name`, shake class; malformed email message; typing clears error; live counter `83 / 600`; submit → `/^YB-26-\d{4}$/` code, 5 echoed rows, message, `mailto:hello@lumendesk.example?subject=…` including code; Copy email → clipboard reads `hello@lumendesk.example`, label "Email copied" + `is-copied`, resets after 2.2 s; quick Copy beside the inbox too; `Send another inquiry` resets & refocuses.
- **Sound:** `aria-pressed=false` and `__acCount = 0` on load → toggle on creates one AudioContext (background `rgb(63,55,201)`) → scrubbing with sound on raises no errors → toggles off.
- **Reduced motion:** static `p = 1`, 12/12, no rail, no tour, folder hidden, stage height < 1.6 viewport, headline visible, grid still clickable, dialog opens/closes instantly with focus retained.

Local dist run (`yearbox-verify/verify-local.json`) also passed **665 / 665** with the same harness before the final header tweak (the final live run supersedes it).

---

## 9. File map

```
templates/yearbox-2026-zip-vue/
├── index.html                    title, description, og tags, inline SVG favicon (zip folder)
├── package.json                  vue 3.5.13 · lucide-vue-next 0.468 · vite 5.4.21 · @vitejs/plugin-vue 5.2.4
├── vite.config.js                base './', single CSS file, fonts inlined (Define-API friendly)
├── sandbox.config.json           {"template":"static"}
├── README.md
└── src/
    ├── main.js                   app mount + v-reveal directive (IntersectionObserver)
    ├── App.vue                   layout, dialog state, sound wiring, window.__yearbox inspection API
    ├── assets/fonts.css          Gabarito · Instrument Sans · Geist Mono WOFF2 as data URIs (generated by yearbox-verify/build_fonts.py)
    ├── data/
    │   ├── releases.js           12 releases (copy, outcomes, deliverables, palettes, highlight flags) + CATEGORIES, HIGHLIGHT_INDEXES
    │   └── site.js               studio info, summary numbers, talks, cities, inquiry options
    ├── composables/
    │   ├── useSound.js           opt-in Web Audio synth (9 cues), muted on load
    │   └── useReducedMotion.js   live prefers-reduced-motion watcher
    ├── components/
    │   ├── SiteHeader.vue        fixed bar, nav, sound toggle
    │   ├── ZipStage.vue          sticky stage, zipper/lid CSS vars, spring engine, tour, scrubber rail
    │   ├── MilestoneCard.vue     card button + pointer tilt/sheen vars
    │   ├── CardArt.vue           12 inline SVG artworks
    │   ├── YearSummary.vue       editorial summary
    │   ├── DirectoryIndex.vue    filters + rows
    │   ├── BookingSection.vue    validated form, receipt, mailto, copy email
    │   ├── CaseDialog.vue        native <dialog> case study
    │   └── SiteFooter.vue        2-line footer
    └── styles/
        ├── base.css              tokens, reset, canvas, header, footer, buttons
        ├── stage.css             folder, zipper, lid, cards, rail, reduced-motion stage
        ├── sections.css          summary, index, booking, form, receipt
        └── dialog.css            <dialog>, sheet, outcome, palette, prev/next
```

Inspection API (used by the harness, handy for remixing): `window.__yearbox => { stage(), scrollToP(p), scrollForP(p), openRelease(i), closeDialog(), dialogIndex(), soundOn() }`.

---

## 10. 5-minute remix guide (make the year yours)

1. **Your twelve releases** → `src/data/releases.js`. Each object needs `id, n (1–12), month, m (3-letter), monthShort, category (Product | Brand | 3D | Open Source), title, client, tagline, art, highlight, role, timeline, team, outcome, metrics [{v,l}], body [p1, p2], deliverables[4], palette[{n,c}]`. Keep `n` in calendar order — the scrubber, rail counter, dialog order and prev/next all read from it.
2. **New artwork** → add a `v-else-if="name === 'your-art'"` block in `CardArt.vue` (240 × 150 viewBox, unique gradient ids) and point `art` at it; or reuse one of the 12 existing scenes.
3. **Studio identity** → `src/data/site.js` (name, email, reply window, summary numbers, talks, cities, inquiry options), `index.html` (title/description/theme-color), the wordmark in `SiteHeader.vue` / `SiteFooter.vue`, and the two tokens `--indigo` / `--ink` in `base.css` if you want a different hue family.
4. **Timeline feel** → constants at the top of `ZipStage.vue`: `ZIP_END, LID_START/END, RISE_START/STAGGER/DUR, GRID_START/STAGGER/DUR, HOLD_RATIO` and the spring `STIFF / DAMP` (raise `DAMP` toward 0.9 for bouncier, toward 0.7 for calmer).
5. **Swap the profession** → the same stage works for a product launch year (12 releases), a festival's 12 editions, a research lab's 12 papers, a band's 12 singles, a travel log's 12 months. Only the data + CardArt need changing; the zipper, grid, dialog, filter and form stay.

---

## 11. Build & deploy notes

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
cd templates/yearbox-2026-zip-vue && npm install && npm run build   # → dist/ (index.html + 1 CSS + 1 JS)
cd ../../yearbox-verify && python3 deploy.py                          # POST dist → CodeSandbox Define API → deploy.json
URL=https://<id>.csb.app/ TAG=live CFG_FILTER=desktop  MERGE=0 ./run.sh verify.mjs
URL=https://<id>.csb.app/ TAG=live CFG_FILTER=mobile   MERGE=1 ./run.sh verify.mjs
URL=https://<id>.csb.app/ TAG=live CFG_FILTER=landscape MERGE=1 ./run.sh verify.mjs
URL=https://<id>.csb.app/ TAG=live CFG_FILTER=reduced  MERGE=1 ./run.sh verify.mjs
URL=https://<id>.csb.app/ ./run.sh live-shots.mjs                     # downloads/yearbox-2026-*.png
```

- The Define API stores **text only**, so `dist/` is text-only by design (fonts are data URIs inside the CSS, all artwork is inline SVG). `package.json`, `vite.config.js` and `node_modules` are **not** uploaded; `sandbox.config.json` is set to `{"template":"static"}`.
- Deployment is create-only without an account: each `deploy.py` POST mints a new sandbox id. **The live id for this delivery is `plnf4z`** (earlier drafts `nwl4gg`, `cdh5gt`, `qc3whk` are superseded — ignore them).
- CodeSandbox's preview injects a one-time "Yes, proceed to preview" gate and an "Open Sandbox" iframe button; both are host chrome, not part of the template. The screenshot script hides the iframe for clean captures; the verify harness parks the pointer in a corner after the gate click so the leftover hover doesn't sit on a card.
- `backdrop-filter` is used sparingly (folder lid/body only) — heavy multi-layer blur made software-rendered Chromium crawl and stretched the spring settle from ~1 s to ~5 s; trimming card/header blur fixed live frame pacing (rAF 61 fps, spring settled by 1 s).

---

## 12. Search keywords & typo aliases (typo-tolerant index block)

**Primary:** year in review template, 2026 year in review, year in review 2026, rewind 2026 template, year recap website, 2026 zip folder website, zip folder scroll animation, unzip scroll site, frosted glass folder UI, desktop metaphor website, playful year archive, interactive annual review, creative studio year in review, Lumen Desk, Yearbox 2026, yearbox, 2026.zip, interactive studio portfolio, Vue 3 year in review, Vue 3.5 Vite template, FWA playful UI template, milestone cards grid, spring physics card grid, case study dialog, book a slot form with receipt.

**Secondary:** twelve releases, monthly milestone cards, January to December cards, Product Brand 3D Open Source filters, filterable directory index, directory list with chips, editorial summary numbers, no fake telemetry, auto-unzip tour, auto tour spotlight, scrubber rail, timeline scrubber with highlights, scroll to unzip pill, zip it back, sound toggle muted on load, Web Audio zip click synth, opt-in audio, native dialog case study sheet, origin-aware dialog animation, prev next arrows keyboard arrows, overscroll-behavior contain, mailto draft, copy email button, YB-26 receipt code, validated inquiry form, form error alert shake, prefers-reduced-motion static grid, inline SVG illustrations, 12 original card artworks, self-hosted fonts Gabarito Instrument Sans Geist Mono, lucide-vue-next, zero external requests, zero trackers, CodeSandbox static deploy, csb.app, Define API, rainbow-free cool palette, lavender mint dot grid, indigo violet mint, vintage desktop file folder, frosted acrylic glassmorphism, tactile hover tilt sheen, press feedback, hover delta, zero CLS, 44px touch targets.

**Common misspellings / variants (all intended to match):** year reveiw, year in reveiw, yearinreview, year in review 2026 templat, rewiind 2026, rewwind, 2026 rewind, rewind 2026 site, annual reveiw, annual report site, anual review, recap websight, zip foulder, zipfolder, zipper folder, 2026 zip, 2026.zip template, zipp folder animation, unzip animation scroll, unzipp scroll, folder opens on scroll, frosted glas, frostedglass, glassmorhpism folder, glasmorphism, desktop metephor, desktop files grid, milestone card grid, card fan animation, fanning cards, fanned cards scroll, spring phisics, spring physics cards, Vue 3 templat, vue3 year in review, vuejs year in review, vite 5 vue templat, year in review vue template, portfoliio year in review, creative agency annual review, desgin studio yearbook, studio yearbook, digtal yearbook, digital yearbook template, interaktive studio, interactiv annual recap, hinteractive recap, Lumen Desk studio, Luman Desk, LumenDesk, Year Box, Year-Box, yearbox 2026, yearbox template, 2026z ip, book 2027 slot, book a 2027 slot, inquery form, enquirey form, inquirey form, enquery form, quot request form, project inquiry form, reciept code, reciept, mailto draft, copy email adress, clipoard copy, clipboard email button, sound toggel, mute toggle, WebAudio synth, reduced motion fallback, static grid reduced motion, resposive year in review, mobile 390, landscape 844, touch targets 44, accessibility dialog, focus trap dialog, focus returns to card, zero layout shift, CLS zero, hover tilt card, pointer tilt, sheen hover, template #159, template 159, yearbox-2026-zip-vue.

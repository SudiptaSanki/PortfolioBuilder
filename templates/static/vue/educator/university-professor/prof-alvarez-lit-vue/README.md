# Prof. Mateo Alvarez — Comparative Literature & Philosophy (Vue 3 + Vite)

A **Vue 3 + Vite** (`<script setup>` single-file components) **Cinematic Editorial
Humanities & Seminar Hub** for a fictional comparative literature and philosophy
professor at Calderbridge University. Real copyright-free Pexels photography, a
four-plane 3D parallax hero with a `rembg` transparent vintage typewriter cut-out,
a Voronoi crack-seam manuscript-vs-print comparator, twelve 3D flip reading-list
cards, an interactive **Scansion Lab** with a cadence player, caesura tension meter
and four reading-room lighting presets, and a native `<dialog>` office-hours booking
form with real date validation.

| | |
| --- | --- |
| **Live** | https://2xmkt8.csb.app/ |
| **Editor** | https://codesandbox.io/s/2xmkt8 |
| **Sandbox** | `2xmkt8` (create-only ID — this is the verified final build; no redeploy since verification) |
| **Source** | `templates/prof-alvarez-lit-vue/` |
| **Stack** | Vue 3.5.48 (`<script setup>` SFCs) · Vite 5.4.21 · `@vitejs/plugin-vue` 5.2.4 · pure CSS · no router library, no store library, no UI framework, no runtime CDN |
| **Views** | 4 client-side hash routes: `#/` Overview · `#/seminars` · `#/scansion` · `#/office-hours` |
| **Hero** | Flipped right-aligned editorial + left-bleed vertical panorama over a 4-plane real-photo 3D depth stage (no two-column split) |
| **Cut-out** | `rembg` transparent WebP of a real Pexels Continental mechanical typewriter, 1000 × 1042, 218 kB, inlined as a data URI |
| **Palette** | Deep Slate `#101218` 60 % · Cool Archival Mist `#F4F5F7` 30 % · Signal Vermilion `#E11D48` + Cobalt `#2563EB` 10 % |
| **Type** | Bodoni Moda · Newsreader · Instrument Sans · IBM Plex Mono — self-hosted WOFF2 inlined in `src/assets/fonts.css` (no Google CDN at runtime) |
| **Audio** | Opt-in Web Audio typewriter key-click, carriage-return bell and page-turn (synthesised, no audio files, no autoplay) |
| **Verification** | Headless Chromium harness `alvarez-verify/verify.mjs`: **285 checks, 0 failures** on the live URL (and 285 / 0 locally) at 1440 × 900, 390 × 844 and 844 × 390 |
| **Screenshots (live)** | `downloads/prof-alvarez-lit-vue-live.png` (1440 × 8306) · `downloads/prof-alvarez-lit-vue-seminars.png` (1440 × 4314) |
| **Deliverable** | Source + built `dist/` + live static sandbox; **no zip archive** (as asked) |

All people, books, rooms, quotations, press names and dates are **fictional**.
The eleven photographs are real, free-licence **Pexels** photos; the cut-out is
derived from a twelfth Pexels photo (Pexels licence, free for commercial and
non-commercial use, no attribution required — credited here anyway). Fonts are
self-hosted under SIL Open Font Licence 1.1.

---

## 1. What this is

**Prof. Mateo Alvarez** studies how sentences hold a world together: comparative
literature and philosophy from the ancient quarrel to the printed page. The site
is built as a **cinematic editorial monograph that also works as a seminar hub** —
a reader can land on the hero, flip from the manuscript seam into the reading
ledger, enter a flipped seminar card, play a line’s cadence in the Scansion Lab,
then book a real desk slot through the Office Hours dialog.

| Field | Detail |
| --- | --- |
| Brand | **Prof. Mateo Alvarez** — ALVAREZ · LIT, Calderbridge University |
| Fiction | Chair of Comparative Literature & Philosophy since 2021; Room 14, Old Library Court; Spring Term 2027, Semester II, 12 Jan – 7 May 2027 |
| Direction | **Cinematic Editorial Humanities** — Didone display masthead, long-form Newsreader prose, mono optical HUD, film grain, deep slate & archival mist with vermilion / cobalt signals |
| Hero architecture | **Flipped Right-Aligned Editorial + Left-Bleed Vertical Panorama** over a 4-plane stage — no left-text / right-image split |
| Pages | 4 Vue views (Overview, Seminars, Scansion Lab, Office Hours) with a fixed header, full-screen mobile drawer and shared footer |
| Navigation | Hash router (`#/`, `#/seminars`, `#/scansion`, `#/office-hours`) — works on static hosting with zero rewrite rules |
| Language | English (content mix: a few Latin, German and Spanish titles inside reading lists) |
| Dependencies | `vue` only at runtime; `vite` + `@vitejs/plugin-vue` at build time |

### View map

| Route | View component | What it holds |
| --- | --- | --- |
| `#/` | `src/views/OverviewView.vue` | 4-plane 3D hero (`HeroStage.vue`), term deckbar, the Chair’s note (drop-cap prose, epigraph, facts), **Voronoi crack-seam manuscript-vs-print compare** (`VoronoiCompare.vue`), **semester reading ledger** (`ReadingLedger.vue`, six expandable weeks), three CSS typographic book covers + press band, three working plates, closing CTA band over a lecture-theatre photograph |
| `#/seminars` | `src/views/SeminarsView.vue` | Header band + plate, sticky filter bar (All / Literature / Philosophy / Poetics / Ethics + live search + count + reset), **12 reading seminars** as **3D flip cards** (`SeminarCard.vue`), empty state, “How to read a card” band, closing strip |
| `#/scansion` | `src/views/ScansionView.vue` | Seven hand-scored lines, scansion sheet (`ScansionSheet.vue`), cadence player & tempo, six readouts, **caesura tension** card, **reading-room lighting** studio (4 presets), **bench log** (record / clear, max 6) |
| `#/office-hours` | `src/views/OfficeView.vue` | Desk card with hours, three advising formats, “Before you come” checklist + plate, six-item FAQ accordion, **booking `<dialog>`** (`OfficeDialog.vue`) with full validation matrix |

---

## 2. The 4-plane 3D depth stage (Z-depth map)

The hero is one overflow-hidden stage (`min-height: 100svh`) with four stacked
planes (`data-depth` values below). Every plane moves by pointer and scroll
parallax proportional to its Z; the typewriter cut-out also carries a slow CSS
float. Under `prefers-reduced-motion: reduce`, all inline plane transforms are
emptied and every animation/transition collapses to an instant change.

| Plane | Z / `data-depth` | Contents | Motion |
| --- | --- | --- | --- |
| **L1** photograph | −180 px (`-180`) | Pexels **38796476** — archive stacks and a rolling ladder in a dim historic library, in a **left-bleed vertical panorama** (`width: clamp(320px, 42vw, 660px)`, `height: 110%`, `top: −5%`, masked to slate at the right edge), `saturate(.74) contrast(1.08) brightness(.76)`; slate gradient wash, cobalt glow top-right (`rgba(37,99,235,.22)`), vermilion glow bottom-left (`rgba(225,29,72,.17)`); vertical caption “Fig. L1 · Old Library Court · photographic plate · Pexels 38796476” and folio “Plate 01 — Archive stacks, Old Library Court” | pointer `x −9 px / y −5 px`, scroll `+54 px`, `scale(1.04)` — the far plane drifts opposite and rises slowest |
| **L2** atmosphere / optical HUD | −90 px (`-90`) | Editorial 12-column hairline grid (masked to the right two-thirds), full-height right **margin rule** + 9 px ruler ticks every 28 px, four crop marks, hairline rule, two mono tag blocks (`Vol. XII · Folio 01 · 2026–27`, `Optical margin · 12 col · Baseline 72`), and a **film-grain** layer (inline SVG `feTurbulence` fractal noise, 180 px tile, `mix-blend-mode: overlay`, opacity .32) | pointer `x −5 / y −3`, scroll `+28 px` |
| **L3** editorial display type | +40 px (`40`) | Right-aligned editorial copy: kicker (`Calderbridge University · Faculty of Humanities`), **`ALVAREZ` / `· LIT`** in Bodoni Moda 800 roman + 500 italic (`clamp(58px, 9.2vw, 140px)` / `clamp(44px, 7.1vw, 106px)`, line-height .82, vermilion interpunct), serif role line, serif standfirst, two CTAs (“Explore the seminars →” solid vermilion, “Open the Scansion Lab” outline), and a four-item mono meta row | pointer `x +4 / y +2.5`, scroll `−10 px` |
| **L4** `rembg` cut-out | +145 px (`145`, also rotated) | `src/assets/alvarez-typewriter.webp` — **1000 × 1042**, 218 kB transparent WebP: a real vintage **Continental mechanical typewriter**, background removed with `rembg` (`isnet-general-use`, `post_process_mask=True`, 0.7 px Gaussian alpha feather, alpha-bbox trim + 8 px pad, resized to 1000 px wide, WebP quality 86 / method 6). Source: Pexels **102100** (“Black Continental Typewriter on White Surface”, mali maeder). Crimson corner registration marks behind, a cobalt/vermilion halo, drop shadows, vertical caption “Fig. L4 — Continental portable, c. 1957 · rembg cut-out · pointer tilt & scroll parallax” | pointer `x ±16 px, y ±9 px`, `rotate(±1.6deg)`, scroll `−22 px`; inner CSS float 7.5 s alternate ±6 px ±1.2°; disabled under reduced motion |

**Why it is not a two-column split.** The photograph is not a right-hand card
beside text: it bleeds off the left, top and bottom edges as a vertical column
while the editorial copy sits hard right and low, with the typewriter crossing
the seam between photograph and paper-slate field. The composition reads like a
flipped magazine spread; on mobile it stays a single stacked composition
(left-bleed panorama cropped to the top-left 66vw × 45vh, cut-out top-right,
copy right-aligned at the bottom); on landscape phones (max-height 560 px,
min-width 600 px) the panorama returns to a full-height 38vw left column with a
compressed h1 (34–50 px) and the cut-out at 138 px bottom-left.

**Inlining the cut-out.** Vite is configured with `assetsInlineLimit: 1024 * 1024`,
so the 218 kB WebP becomes a base64 data URI inside the single JS bundle at build
time. That is deliberate: the CodeSandbox Define API stores text files only, so
the built `dist/` is **three text files** with no binary asset requests.

---

## 3. Palette, type and surfaces

**60 / 30 / 10. No pure black (`#000`), no warm cream, no terracotta.**

| Role | Colour | Use |
| --- | --- | --- |
| 60 % | **Deep Slate `#101218`** + elevations `#0b0d12`, `#151821`, `#1b1f2b`, `#242a3a`, `#2f3749` | hero ground, dark sections, cards, dialog, footer, lab panels |
| 30 % | **Cool Archival Mist `#F4F5F7`** + tints `#e6e9ef`, `#c4cad6` | Chair’s note, ledger, plates, form cards, flip-card fronts, FAQ |
| 10 % | **Signal Vermilion `#E11D48`** (+ `#fb4e6d` on dark, `#a3122f` for small text on mist) | primary buttons, active underline, kickers, seam, numeral accents, error states, active sound |
| 10 % | **Cobalt `#2563EB`** (+ `#6b9bff` on dark) | secondary signals: print side, lighting module, how-it-works, top rules, focus rings |
| Ink on mist | `#101218`, `#20263a`, `#475064`, `#687186` | headings, body, captions, mono labels |

**Measured contrast (WCAG 2.1):** Mist `#F4F5F7` on Slate `#101218` **17.16 : 1**;
secondary `#C4CAD6` on Slate **11.38 : 1**; muted `#8D95A8` on Slate **6.24 : 1**;
`#FB4E6D` on Slate **5.72 : 1**; `#6B9BFF` on Slate **6.92 : 1**; Slate on Mist
**17.16 : 1**; `#475064` on Mist **7.41 : 1**; white on Vermilion **4.70 : 1**;
white on Cobalt **5.17 : 1**; small accent text on Mist uses `#A3122F` at
**7.17 : 1** (the main `#E11D48` is kept for large display italics ≥ 36 px and
fills, where 3 : 1 applies).

**Type stack — all self-hosted and inlined in `src/assets/fonts.css` (692 kB, latin
subsets only, no Google CDN request at runtime):**

| Family | Variable axes | Size (WOFF2) | Job |
| --- | --- | --- | --- |
| **Bodoni Moda** (OFL 1.1) | `opsz 6–96`, `wght 400–900`, roman + italic | 45.2 + 52.5 kB | `ALVAREZ · LIT` masthead, section `h2`s, book covers, numbers, office headings |
| **Newsreader** (OFL 1.1) | `opsz 6–72`, `wght 200–800`, roman + italic | 128.9 + 143.4 kB | long-form prose (Chair’s note, blurbs, reading lists, FAQ answers, scansion syllables) |
| **Instrument Sans** (OFL 1.1) | `wdth 75–100`, `wght 400–700`, roman + italic | 56.0 + 60.2 kB | UI, buttons, nav, labels, form fields, captions |
| **IBM Plex Mono** (OFL 1.1) | 400 / 500 | 14.3 + 14.6 kB | folios, kickers, HUD, readouts, scansion marks, form labels, error copy |

**Editorial craft rules followed:** hairline 1 px rules instead of card shadows
(except book covers and the dialog); 2 px corners at most; numbered folios and
cross-marks; no glassmorphism except the header scroll state and drawer backdrop;
no radius-24 pill stacks; no centred generic SaaS grid; asymmetric editorial
sections (`split` heads, offset plates, triptych with stepped baselines).

---

## 4. The four views in detail

### 4.1 Overview (`#/`)

1. **Hero stage** — §2 above.
2. **Deckbar** — `Spring Term 2027 · Semester II · 12 Jan – 7 May · Old Library Court`, three chips (12 seminars · 7 scored lines · 3 advising formats) and a link to the full seminar catalogue.
3. **01 · From the Chair** (mist) — plate 02 (Pexels 16827795: candle, magnifier, old leather books) with “PL. 02 — Room 14” tag; a drop-cap `C` lead (“Comparative literature and philosophy are, for me, one question wearing two coats…”), two further paragraphs, a vermilion-ruled epigraph attributed to the fictional monograph *The Margin and the Machine* (2024), a four-cell facts grid (Chair since 2021 · Room 14 · office hours · 12 seminars, capped at 14), and a serif signature line.
4. **02 · Manuscript vs print — Voronoi crack-seam comparator** (`VoronoiCompare.vue`, `src/lib/voronoi.js`)
   - **Sheet:** 1000 × 620 viewBox; **40 Voronoi cells** (8 columns × 5 rows) from `buildVoronoi({ cols: 8, rows: 5, seed: 20261218 })`. Seeds are jittered by a seeded `mulberry32` PRNG (±0.29 cell) and each cell is the sheet rectangle clipped by the perpendicular bisector of every other seed (Sutherland–Hodgman half-plane clip). Shared interior edges are collected by rounded endpoint keys: **95 shared edges**.
   - **Two real photos inside the SVG:** base = printed book page (Pexels **954198**, w=1400); manuscript overlay = red-ink handwritten letter (Pexels **7333503**, w=1200) clipped to `#ms-clip`, a `<clipPath>` holding one `<polygon>` per manuscript-owned cell.
   - **Crack seam:** every shared edge whose two cells belong to opposite owners is drawn as a glowing vermilion line (`feDropShadow`, flood `#E11D48`, stroke `#fb4e6d`, 3.2 px, non-scaling). The seam therefore follows real Voronoi boundaries and changes shape as whole cells flip sides.
   - **Controls:** range slider 8–92 % (default 50 %), quick presets **Lean draft (22)**, **Midline (50)**, **Lean print (78)**, **Reset seam (50)**; live readout `Draft N% (N cells) / Print N% (N cells) / Seam E edges`. At 50 % the split is 20 / 20 cells; at 22 % and 78 % the cell counts change and the same number of `<polygon>`s and seam `<line>`s are re-rendered. A side column carries three notes (“What the draft keeps”, “What print fixes”, “What the seam measures”) and a two-swatch legend.
5. **03 · Semester reading ledger** (`ReadingLedger.vue`, `src/data/ledger.js`) — six accordion rows (WK 01–WK 06: POE 275 — *The sonnet’s argument*; LIT 204 — *Confessions I–II*; PHI 260 — *The essay as form*; ETH 218 — *Witness & testimony*; LIT 311 — *Exile writes back*; POE 320 — *Translating the untranslatable*), first row open by default. Each expanded row shows the week’s question, an edition note and an **“Open the POE 275 seminar card →”** button that crosses views: it sets a pending seminar id in `useSeminarsState`, navigates to `#/seminars`, and that exact card arrives already flipped. ARIA: `aria-expanded`, `aria-controls`, real `<button>` rows, plus/minus glyph.
6. **04 · Selected books** — three CSS-built monograph covers (no cover images): *The Margin and the Machine* (vermilion, diagonal hatch, 2024), *Sentences of Exile* (mist with cobalt block, 2021), *How to Read a Footnote* (cobalt with oversized footnote mark `¹`, 2018), each with a folio, title, one-line description and hover lift; a bordered press-quote band cites *The Calderbridge Review* (fictional).
7. **05 · Working plates** (mist) — three-photo triptych with stepped baselines: Pexels 8549590 (tea & spectacles, 4:5), 6207365 (illuminated manuscript leaf, 3:4 offset 46 px), 8199134 (seminar discussion, 4:3); each caption carries a plate number, italic description and print-style credits.
8. **Closing CTA band** — Pexels 19253501 (abandoned wooden lecture theatre) under a slate veil, headline “Bring a page. *Leave with a question.*”, copy for Tuesday/Thursday hours and two CTAs (Book office hours, Browse the seminars).

### 4.2 Seminars (`#/seminars`)

- **Header band:** kicker, `Seminars & Reading Lists`, lead paragraph, meta row (12 seminars · 4 fields · 14 readers max · 7 weeks from 12 Jan) and a figure plate (Pexels 6618014: glasses on a stack of books) with “FIG. 02” tag.
- **Sticky filter bar** (desktop ≥ 721 px; static on phones): five tabs with live counts — All 12 · Literature 3 · Philosophy 3 · Poetics 3 · Ethics 3; search field (with clear × button) matching across code, title, category, blurb, day, time, room, preparation note and every reading’s author/title/note (all query words must match); live `Showing N of 12`; Reset filters button appears only when a filter or query is active.
- **12 seminars** (`src/data/seminars.js`):

| Code | Title | Field | Day · time | Room |
| --- | --- | --- | --- | --- |
| LIT 204 | The Novel as Confession | Literature | Tue 10:00–12:00 | Room 14 |
| LIT 311 | Exile & the Sentence | Literature | Wed 14:00–16:00 | Room 14 |
| LIT 228 | The Short Story: Chekhov to the Present | Literature | Thu 10:00–12:00 | Room 9 |
| PHI 207 | Reading the Ancients: Plato & Aristotle | Philosophy | Mon 14:00–16:00 | Room 14 |
| PHI 314 | Phenomenology & Attention | Philosophy | Tue 14:00–16:30 | Room 14 |
| PHI 260 | The Essay as Form | Philosophy | Fri 10:00–12:00 | Room 9 |
| POE 210 | Meter & the Body: Scansion from Homer to Free Verse | Poetics | Mon 10:00–12:00 | Room 4 |
| POE 320 | Translation as Reading | Poetics | Wed 10:00–12:00 | Room 4 |
| POE 275 | The Sonnet’s Argument | Poetics | Thu 14:00–16:00 | Room 4 |
| ETH 230 | The Good Life: Ancient & Modern | Ethics | Mon 16:00–18:00 | Room 14 |
| ETH 345 | Literature & Moral Injury | Ethics | Wed 16:00–18:00 | Room 14 |
| ETH 218 | Witness & Testimony | Ethics | Fri 14:00–16:00 | Room 9 |

- **3D flip cards** (`SeminarCard.vue`): 474 px card, `perspective: 1500px`, inner `rotateY(180deg)` at 0.72 s cubic-bezier. **Front:** code, category chip, display-serif title, mono day/time/room line, blurb, a “Readings Author · Author · Author +N” preview line (ellipsised), footer with `5 readings · 14 seats` and **Reading list →**. **Back:** code + “Reading list”, title, numbered list of the five readings with author, italic title and edition note, a cobalt-ruled **Prep** block, and **← Back to card**. Accessibility: the toggle has `aria-expanded` / `aria-controls`; the hidden face is `inert` + `aria-hidden="true"`; opening moves focus to the back’s close button; Escape closes and returns focus to the front toggle; clicking another card’s toggle flips it and returns the previous card; filters that remove the open card reset the state so no hidden card stays open. Reduced motion makes the flip instant.
- **Empty state:** appears with 0 cards, shows the query and category, suggests broader terms, and offers a **Reset filters** button that returns all 12, clears the search and the field focus.
- **How to read a card** band: three numbered steps + plate (Pexels 8199134) + closing strip CTA to Office Hours and the Scansion Lab.

### 4.3 Scansion Lab (`#/scansion`)

**Seven public-domain lines, hand-scored** (`src/data/scansion.js`). Stress marks
are `/` for stressed and `˘` for unstressed; feet group consecutive syllables in
pairs (a lone final syllable is marked *catalectic*).

| Line chip | Poet · work | Meter (base) | Syllables | Feet | Substitutions | Natural caesura · tension |
| --- | --- | --- | --- | --- | --- | --- |
| Shakespeare · Sonnet 18 | “Shall I compare thee to a summer’s day?” | Iambic pentameter (`01`) | 10 | iamb × 5 | 0 | after 4 · **18 Restful** |
| Shakespeare · Sonnet 130 | “My mistress’ eyes are nothing like the sun” | Iambic pentameter (`01`) | 10 | iamb × 5 | 0 | after 4 · **18 Restful** |
| Shakespeare · Sonnet 116 | “Let me not to the marriage of true minds” | Iambic pentameter (`01`) | 10 | trochee, trochee, iamb, pyrrhic, spondee | 4 | after 3 · **42 Leaning** |
| E. B. Browning · Sonnet 43 | “How do I love thee? Let me count the ways.” | Iambic pentameter (`01`) | 10 | trochee, iamb × 4 | 1 | after 5 · **2 Restful** |
| Frost · Stopping by Woods | “The woods are lovely, dark and deep” | Iambic tetrameter (`01`) | 8 | iamb × 4 | 0 | after 5 · **31 Leaning** |
| Blake · The Tyger | “Tyger Tyger, burning bright” | Trochaic tetrameter, catalectic (`10`) | 7 | trochee × 3 + catalectic | 0 | after 2 · **38 Leaning** |
| Dickinson · Because I could not stop | “Because I could not stop for Death” | Iambic tetrameter (`01`) | 8 | iamb × 4 | 0 | after 6 · **54 Strained** |

- **Scansion sheet (`ScansionSheet.vue`)**: a CSS grid of N columns with four rows — stress marks, syllables (active syllable fills vermilion), foot brackets spanning their syllables (feet that differ from the base meter are underlined and tinted vermilion; the incomplete final foot is dashed cobalt), and a **cadence rail** of bars (30 px stressed / 15 px unstressed). A dashed vermilion **caesura marker** with `‖` sits absolutely at `caesura / N × 100 %`. Foot names come from `footName()`: `01` iamb, `10` trochee, `11` spondee, `00` pyrrhic, plus dactyl / anapest / amphibrach and single-syllable `catalectic`. On a 390 px phone the grid fits the card (325 px grid inside 324 px scroll box — 1 px tolerance; a tiny internal scroll only on narrower devices).
- **Cadence player:** `Play cadence` steps a timer through syllables at `30000 / tempo` ms each (eighth-note cadence). Tempo slider 60–180 bpm, step 2, default 96; 10 syllables at 96 bpm → **3.1 s**; 8 at 120 bpm → **2.0 s**. While playing: `aria-pressed="true"`, label becomes `Stop cadence` (with ■), the active syllable and its bar light up, and (if sound is on) each step plays a key click (softer on unstressed). Pressing stop halts immediately; the cadence ends and resets on its own after the last syllable; changing tempo or line while playing stops the timer; `onBeforeUnmount` clears it.
- **Caesura tension:** `tensionAt(line, gap) = round(100 × (0.62 × |gap − N/2| / (N/2) + 0.38 × (1 − breakStrength[gap])))`, clamped 0–100, where `breakStrength` is a hand-scored 0–1 syntactic break value for each of the N−1 gaps. Bands: **≤ 25 Restful** (cobalt), **≤ 50 Leaning** (mist), **≤ 75 Strained** (light vermilion), **> 75 Unbridled** (vermilion), each with its own sentence. Controls: “Drag the pause” range 1–N−1, N−1 numbered gap buttons (the natural break is dashed), a **Natural break** button, a four-segment meter with a moving thumb, a live sub-line (`Pause after syllable X of N — X + Y syllables. Syntactic break strength Z%`), the band note and a **foot pattern** chip row. Example: Sonnet 116 gap 5 → **36 Leaning** (5 + 5, syntax 5 %); gap 9 → **78 Unbridled**; gap 7 → **58 Strained**.
- **Reading-room lighting presets** (`LIGHTING_PRESETS`): a real photograph preview (Pexels 11388027, open antique manuscript in low light, fixed 4:3 frame) restyled with per-preset CSS filter + overlay gradient + shade gradient, with live `K · lx` badge, Kelvin / lux / CRI readouts and a one-line note.

| Preset | Clock | Kelvin | Lux | CRI | CSS filter |
| --- | --- | --- | --- | --- | --- |
| **Lamp-light** (default) | 22:40 | 2700 K | 90 lx | 98 | `brightness(.78) saturate(1.12) sepia(.28) contrast(1.06)` |
| **Morning archive** | 08:15 | 5600 K | 720 lx | 96 | `brightness(1.1) saturate(.95) contrast(1.02)` |
| **Overcast seminar** | 14:00 | 6500 K | 430 lx | 94 | `brightness(.92) saturate(.75) contrast(.96)` |
| **Candle study** | 00:10 | 1900 K | 32 lx | 82 | `brightness(.62) saturate(1.25) sepia(.42) contrast(1.12)` |

- **Bench log:** **Record this reading** prepends an entry `# — line — author`, `Caesura after X · Band T/100 · tempo bpm · preset name · seconds`, plus a link to the line’s seminar card (`POE 275` for the sonnets, `POE 210` for the meter lines — both open Seminars filtered to Poetics with that card flipped). The log holds at most **6** entries (newest first) and **Clear** empties it (disabled while empty).
- **Cross-links:** the sheet readout “Taught in POE 275 →” and every log entry open the matching seminar card in Seminars (Poetics filter, card flipped, scrolled to centre, focus on its back close button).

### 4.4 Office Hours (`#/office-hours`)

- **Header:** meta row, desk card with hours (Tue 14:00–16:30 · Thu 10:00–12:00), note and **Book a slot** button. The desk is Room 14, Old Library Court.
- **Three formats:** 01 **Drop-in · 15′** (no preparation; one question, one page), 02 **Tutorial · 30′** (one page, close reading), 03 **Dissertation desk · 45′** (send up to 3,000 words 48 h ahead); each card has a coloured 3 px top rule, a “Bring:” strip and a **Book a … →** button that opens the same dialog.
- **Before you come:** four numbered items and a plate (Pexels 8199142) with “PL. 06 — Consultation”.
- **FAQ:** six accordion questions with `aria-expanded` / `aria-controls`; first open by default; clicking opens one and collapses the others; clicking the open one collapses it.
- **Booking `<dialog>` (`OfficeDialog.vue`):** a native `<dialog>` opened with `showModal()`, `aria-labelledby`, body scroll locked while open, × button, Cancel, Escape (native cancel) and backdrop click to close; focus enters on the Format select and returns to the trigger on close.

**Validation matrix** (custom validation with `novalidate`; error summary `role="alert"` with links to fields; inline `.field-err` paragraphs wired with `aria-invalid` + `aria-describedby`; focus moves to the first invalid field; once a submit has been attempted, errors recalculate live as fields change):

| Field | Rule | Error copy |
| --- | --- | --- |
| Format | required | “Choose a format for the meeting.” |
| Full name | trimmed length ≥ 2 | “Enter your full name (at least 2 characters).” |
| Email | `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | “Enter a valid email address, e.g. name@calderbridge.example.” |
| Date — empty / malformed | required, real `YYYY-MM-DD` | “Choose a date.” / “Enter a real date as YYYY-MM-DD.” |
| Date — today or past | must be strictly after today (min attr = tomorrow) | “Choose a date after today — bookings open from tomorrow.” |
| Date — horizon | within 112 days (16 weeks) of today (max attr = today + 112) | “Bookings open up to 16 weeks (112 days) ahead.” |
| Date — winter recess | inclusive 24 Dec 2026 – 3 Jan 2027 blocked | “The Old Library Court is closed for winter recess (24 Dec – 3 Jan). Choose a date after 3 January.” |
| Date — reading week | inclusive 15–19 Feb 2027 blocked | “Reading week — no advising 15–19 February 2027.” |
| Date — weekday | Tuesday (`getDay()===2`) or Thursday (`4`) only | “Office hours run on Tuesdays and Thursdays only.” |
| Time slot | required; Tuesday dates only accept 14:00 / 14:30 / 15:00 / 15:30 / 16:00, Thursday dates only accept 10:00 / 10:30 / 11:00 / 11:30 / 12:00 | “Tuesday dates take afternoon slots (14:00–16:00).” / “Thursday dates take morning slots (10:00–12:00).” |
| Topic | trimmed length ≥ 10 | “Tell me what you would like to look at (at least 10 characters).” |

- **Success card:** “The desk is yours, {first name}.”, a booking reference `MA-27-XXXX` (4 uppercase hex digits from an FNV-1a hash of `name|date|time`), a summary (Format · long date e.g. “Tuesday 12 January 2027” · time · Room 14, Old Library Court · topic), **Done** (closes, returns focus to the trigger) and **Book another slot** (resets the form and errors, focuses Format).
- **Important:** this is a static front-end template — submitting performs **no network request** and stores nothing; the success card and dialog fine print say so in-world (“keeps the booking on screen only”). The date rules are tied to the Spring 2027 season: update `WINTER_START/END`, `READING_START/END` and `SLOTS` in `src/components/OfficeDialog.vue` for another term.

---

## 5. Vue 3 architecture

```
templates/prof-alvarez-lit-vue/
├── index.html                  meta, theme-color, inline SVG favicon, #app, module entry
├── package.json                vue ^3.5.13 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├── vite.config.js              base './', vue plugin, assetsInlineLimit 1 MiB, cssCodeSplit false
├── sandbox.config.json         {"template":"static"} — copied into the deploy payload
├── README.md                   this file
├── dist/                       built text-only output (index.html + 1 JS + 1 CSS)
└── src/
    ├── main.js                 createApp + style imports (fonts.css, base, hero, overview, seminars, lab, office)
    ├── App.vue                 route switch (<component :is> :key="view"), title + scroll reset watcher
    ├── assets/
    │   ├── alvarez-typewriter.webp    rembg cut-out, 1000×1042, 218 kB (inlined at build)
    │   └── fonts.css           8 self-hosted @font-face data URIs (Bodoni Moda, Newsreader, Instrument Sans, IBM Plex Mono)
    ├── composables/
    │   ├── useRoute.js         hash router: parseHash(), useRoute() → view, route, routes, go, sync; canonicalises unknown hashes to #/
    │   ├── useAudio.js         module-singleton sound desk: enabled ref, toggle, playKey, playReturn, playPage; localStorage 'alvarez-sound'
    │   ├── useReducedMotion.js matchMedia('(prefers-reduced-motion: reduce)') reactive ref with listener cleanup
    │   └── useSeminarsState.js cross-view hand-off refs: pendingSeminar, pendingCategory, pendingQuery, requestSeminar()
    ├── lib/
    │   └── voronoi.js          mulberry32 PRNG + Sutherland–Hodgman half-plane clip + shared-edge finder → 40 cells, 95 edges
    ├── data/
    │   ├── photos.js           11 Pexels URLs pinned &fm=jpg + ids + CUTOUT_SOURCE_ID 102100
    │   ├── seminars.js         CATEGORIES + 12 SEMINARS (code, field, title, day, time, room, blurb, 5 readings, prep)
    │   ├── ledger.js           6 LEDGER rows (week, dates, code, title, author, room, status, seminarId, note, edition)
    │   ├── scansion.js         LINES (7, hand-scored), footName, scanLine, tensionAt, tensionBand, LIGHTING_PRESETS (4)
    │   └── faq.js              6 FAQS + 4 PREP_LIST items
    ├── components/
    │   ├── SiteHeader.vue      fixed header, desktop nav (4), sound toggle, burger + full-screen drawer (focus/Escape/resize), skip link
    │   ├── SiteFooter.vue      wordmark, route links, desk details, credits, back-to-top
    │   ├── HeroStage.vue       the 4-plane stage + pointer/scroll parallax + reduced-motion guard
    │   ├── VoronoiCompare.vue  SVG comparator: clipPath polygons, seam lines, slider, presets, readout
    │   ├── ReadingLedger.vue   accordion ledger + cross-view open-card
    │   ├── SeminarCard.vue     3D flip card (front/back, inert/aria, preview authors)
    │   ├── ScansionSheet.vue   grid scansion sheet: marks, syllables, feet spans, caesura marker, cadence bars
    │   └── OfficeDialog.vue    native <dialog> booking form, validation, error summary, success card, expose open/close
    ├── views/
    │   ├── OverviewView.vue    hero + deckbar + chair + seam + ledger + books + plates + CTA
    │   ├── SeminarsView.vue    filter/search state, flip state, Escape, pendingSeminar onMounted, empty state
    │   ├── ScansionView.vue    line state, cadence timer, caesura, lighting, bench log, cross-links
    │   └── OfficeView.vue      formats, prep, FAQ accordion, opens OfficeDialog via template ref
    └── styles/
        ├── base.css            tokens, reset, utilities (.wrap, .section, .kicker, .h-sec, .btn, .is-mist …), page-head
        ├── hero.css            hero stage, panorama mask, HUD, grain, L3 copy, L4 cut-out, breakpoints
        ├── overview.css        deckbar, chair, compare, ledger, books, plates, CTA
        ├── seminars.css        seminars head, sticky filter bar, flip cards, empty state, how band, closing strip
        ├── lab.css             line chips, sheet, readouts, caesura card, lighting, bench log
        └── office.css          office head, formats, prep, FAQ, booking dialog
```

**Architectural choices (and why):**

- **Composition API only, `<script setup>` SFCs.** All state is local to the view
  that owns it (`ref` / `reactive` / `computed` / `watch`); the only shared
  reactive state is the module-singleton audio desk and the small
  `useSeminarsState` hand-off. This keeps each view readable in one file and the
  bundle small.
- **Hash routing instead of vue-router.** Four flat views on a static host need no
  rewrites and no dependency: `useRoute` parses `location.hash`, canonicalises
  unknown hashes to `#/` via `history.replaceState`, listens to `hashchange`, and
  `App.vue` watches the view to set `document.title` and scroll to top. `:key="view"`
  forces a clean remount so each view’s timers/state reset.
- **No store library.** Cross-view intent is a ref (`pendingSeminar`), consumed
  once in `SeminarsView.onMounted` and cleared.
- **Pure functions in `lib/` and `data/`.** Voronoi geometry and scansion
  mathematics are plain ES modules with no Vue imports — trivially testable in
  Node (`node -e "import('./src/data/scansion.js')…"`).
- **CSS custom properties + one global stylesheet per concern.** No CSS framework,
  no preprocessor; scoped styles only inside `SiteHeader.vue` and `SiteFooter.vue`.
- **Single-file bundle for static deployment.** `base: './'` keeps asset URLs
  relative; `assetsInlineLimit: 1 MiB` inlines the cut-out; fonts are already data
  URIs; `cssCodeSplit: false` merges all styles into one CSS file. Build output:

| File | Size | Gzip | Contains |
| --- | --- | --- | --- |
| `dist/index.html` | 1,175 B | — | shell + relative asset tags + inline favicon |
| `dist/assets/index-DA2kdzOH.js` | 463,966 B | 287 kB | Vue 3 runtime + all SFC render code + data + **inlined 218 kB typewriter WebP data URI** |
| `dist/assets/style-Bdu41-Oi.css` | 785,250 B | 547 kB | all styles + **689 kB of inlined WOFF2 font data** |
| `sandbox.config.json` (deploy only) | 21 B | — | `{"template":"static"}` |

  Deployed payload: **4 files, 1,249,910 chars**, all UTF-8 text.

### Deployment (reproducible)

1. `npm install && npx vite build` → `dist/` (three text files, verified no binary files).
2. POST a JSON `{"files": { "index.html": {"content": …}, "assets/index-….js": {"content": …}, "assets/style-….css": {"content": …}, "sandbox.config.json": {"content": "{\"template\":\"static\"}"} }}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`.
3. Response `sandbox_id` → live `https://{id}.csb.app/`, editor `https://codesandbox.io/s/{id}`.
   **The Define API is create-only without an account:** every redeploy yields a new id
   and old ids stay live, so only the final id (`2xmkt8`) should be shared.
   Do **not** upload `package.json`, `vite.config.js` or `package-lock.json` — the
   static sandbox would switch to a bundler template and serve fallbacks.
4. Harness scripts (not part of the template): `/workspace/alvarez-verify/verify.mjs`,
   `deploy.py`, `livetiles2.mjs`, `stitch2.py`, `rm-probe.mjs`.

---

## 6. Interaction inventory & accessibility

**Every control (all exercised by the harness):** desktop nav links & drawer links
(4), burger open/close, Escape closes drawer, resize ≥ 960 px closes drawer,
drawer/header sound toggles, deckbar catalogue link, hero CTAs, pointer tilt +
scroll parallax on all 4 planes, seam slider, three seam presets, seam reset,
ledger row toggles (6) with single-open accordion, ledger → seminar card
cross-link, CTA band links, 3 footer route links + back-to-top, 5 filter tabs,
search field, clear-search ×, reset-filters, empty-state reset, 12 flip-card
toggles + 12 back buttons, Escape on flipped card, how band, 7 line chips, tempo
slider, Play/Stop cadence (including auto-completion), 9 gap buttons, caesura
slider, Natural break, 4 lighting presets, Record / Clear bench log, “Taught in”
and log seminar cross-links, 3 openings of the booking dialog, submit, error
summary links, all validation rules, book-another, Done, ×, Cancel, Escape,
backdrop, 6 FAQ toggles.

**Accessibility notes:**

- Landmarks & heading order: `<header>`, `<main id="main" tabindex="-1">`, one `<h1>` per view, `<footer>`; skip link is the first tab stop.
- Focus: visible `:focus-visible` ring (cobalt 2 px, offset 3 px; dark cobalt ring on mist); drawer moves focus to its first link, traps the page with `inert`/`aria-hidden`, closes on Escape and returns focus to the burger; flip cards move focus to the back’s close button and back; dialog moves focus to Format and returns to the opener.
- Live regions: seam readout `aria-live="polite"`, filter count `aria-live="polite"`, tension readout `aria-live="polite"`, empty state `role="status"`, dialog error summary `role="alert"`.
- ARIA state: `aria-current="page"` on nav/drawer links, `aria-expanded` + `aria-controls` on ledger rows, flip buttons, FAQ questions, burger; `aria-pressed` on sound, filters, line chips, lighting presets, Play cadence; `aria-invalid` + `aria-describedby` on form fields; `aria-hidden` on decorative SVG/HUD layers.
- Motion: `prefers-reduced-motion` disables hero parallax transforms, the cut-out float, smooth scrolling and all transitions (probe: inline transforms `""`, animation duration `1e-06s`, flip still lands, 0 errors).
- Images: every photograph has descriptive `alt`; the compare images are labelled by the SVG `role="img"` + `aria-label`; decorative CTA figure uses empty alt.
- Audio: never autoplays; only created on the Sound toggle gesture; guarded in `try/catch` so a device without audio never throws.

---

## 7. Photography, cut-out and media credits

All photos are from **Pexels** (free licence; no attribution required) and are
pinned with **`&fm=jpg`** so Chromium receives JPEG rather than AVIF (large AVIF
files can report `naturalWidth` yet never paint in headless-shell rendering).

| # | Pexels ID | Photograph | Width | Used for |
| --- | --- | --- | --- | --- |
| 1 | 38796476 | Archive stacks & rolling ladder, historic library | 1600 | L1 hero panorama |
| 2 | 7333503 | Handwritten letter in red ink on aged paper | 1200 | Manuscript side of Voronoi compare (SVG image) |
| 3 | 954198 | Open printed book with visible text | 1400 | Print base of Voronoi compare (SVG image) |
| 4 | 16827795 | Candle, magnifier and old leather books | 1000 | Chair’s note plate (PL. 02) |
| 5 | 8549590 | Tea, spectacles and a stack of books by a window | 900 | Plate 03 |
| 6 | 6207365 | Illuminated manuscript leaf with calligraphy | 900 | Plate 04 |
| 7 | 8199134 | Seminar group in discussion around tables | 1400 | Plate 05 + Seminars “How to read a card” plate |
| 8 | 11388027 | Open antique manuscript in low light | 1200 | Scansion Lab lighting preview |
| 9 | 19253501 | Abandoned wooden lecture theatre | 1600 | Closing CTA band background |
| 10 | 8199142 | Professor in conversation with students | 1000 | Office Hours plate (PL. 06) |
| 11 | 6618014 | Glasses on a stack of books | 900 | Seminars header plate (FIG. 02) |

URL pattern: `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={width}&fm=jpg`.

**Cut-out source:** Pexels **102100** — “Black Continental Typewriter on White
Surface” by mali maeder → `rembg` (`isnet-general-use`, `post_process_mask=True`,
0.7 px alpha feather, alpha-bbox trim, 1000 px wide, WebP q86) →
`src/assets/alvarez-typewriter.webp` (218 kB). The network sweep in the harness
recorded **11 unique Pexels requests, all HTTP 200 and `image/jpeg`, all with
`fm=jpg`**; the cut-out is a local data URI (source photo not requested at runtime).

---

## 8. Verification

Harness: `/workspace/alvarez-verify/verify.mjs` (Playwright + Chromium
`chrome-headless-shell`, one browser, contexts for 1440 × 900 / 390 × 844 /
844 × 390). **Result: 285 checks passed, 0 failed** against the live URL
`https://2xmkt8.csb.app/` (and 285 / 0 against the local production build).

| Area | What was checked |
| --- | --- |
| Route sweep (4 routes × 3 viewports = 12 loads) | 0 px horizontal overflow (element-level scan ignoring clipped/fixed items), exactly one `<h1>` with expected text, `document.title` per view, all four self-hosted font families loaded, every `<img>` `complete && naturalWidth > 0` after scroll (7 Overview / 2 Seminars / 1 Scansion / 1 Office including the data-URI cut-out), 0 app console/page errors, footer 4 links, all Pexels `<img>` carry `fm=jpg`, burger hidden on desktop / visible on mobile & landscape, header solid on inner views |
| Header / drawer / sound | Drawer opens (4 links, labels, focus inside, body lock, full-viewport box, `aria-expanded`); Escape closes, unlocks body, returns focus; link navigates + closes + scrolls to top + updates title; resize to desktop closes; sound starts off, toggles on/off with `aria-pressed`, label, class and `localStorage`; drawer sound toggle also works |
| Hero | 4 planes with depths `-180,-90,40,145`; cut-out is `data:image/webp`, `naturalWidth === 1000`, has alt text and sits inside the first viewport; pointer tilt changes L4 (rotation) and L1 transforms; scroll changes L1/L4 transforms |
| Overview | deckbar 3 chips + link; 4 chair facts; epigraph; 3 covers; seam starts 50 % / 20+20 cells / 40 cells → seam edges count; slider 22 % reassigns polygons (polygon count = draft cell count); Lean print 78 % flips majority; Midline/Reset return to 50; 2 Pexels SVG images; ledger 6 rows, default open, single-open accordion, collapse on second click; **ledger → POE 275 card flipped in Seminars**; CTA → Office Hours |
| Seminars | 12 cards; tab counts 12 / 3×4; each category filters to its 3; search “sonnet” → 2 (POE 275, POE 210); “translation” → POE 320; Literature + “exile” → LIT 311; no results → empty state + count 0 + reset restores 12/All/empty query; clear-search ×; flip: `is-flipped`, front inert + `aria-hidden`, back active, 5 readings, prep, `aria-expanded`, focus on close, back content fits card height; Escape closes + focus returns; only one card flipped at a time; back button closes; how band 3 steps; CTA link |
| Scansion Lab | 7 chips; Sonnet 18 sheet (10 syllables/marks, 5 iambs, gap 4, tension 18 Restful, marker 40 %, 9 gaps); readouts 10/5/5/0/3.1 s/POE 275; Sonnet 116 feet (trochee ×2, iamb, pyrrhic, spondee), 4 substitutions highlighted, tension 42 Leaning; gap 5 → 36 Leaning 5+5 50 %; slider → gap 9 → 78 Unbridled 90 %; note updates; Natural break → gap 3; Frost line + tempo 120 → 2.0 s; Play cadence starts (pressed, Stop label, active syllable moves), Stop halts & clears, auto-completes; 4 lighting presets: default Lamp-light 2700 K/90 lx/CRI 98/filter, Morning 5600/720/96, Overcast 6500/430/94, Candle 1900/32/82 + filter/note; bench log: empty + Clear disabled, record adds entry with line/caesura/tempo/light, newest first, clear empties, caps at 6; **“Taught in” → Seminars on Poetics with POE 210 flipped** |
| Office Hours & dialog | 3 formats, 4 prep items, desk hours; FAQ 6 items, default open, single-open toggles; dialog opens from format card and Book a slot (native `open`, focus Format, body lock, fits viewport), Cancel closes; empty submit → summary 6 items, all 6 fields `aria-invalid`, focus first; **16 invalid cases**: past date, today, 24 Dec, 3 Jan, Saturday, reading week (16 & 18 Feb), > 16 weeks, Tue date + Thu slot, Thu date + Tue slot, malformed email, 1-char name, short topic, missing format — each with the expected copy; valid Tuesday tutorial booking → success with `MA-27-XXXX`, “Tuesday 12 January 2027”, 14:30, focus Done; Book another resets; valid Thursday dissertation booking → “Thursday 14 January 2027”, 10:30; Done closes, unlocks, returns focus; Escape closes; backdrop click closes; × closes; live error clearing after submit reduces summary 6 → 5 |
| Mobile 390 × 844 | h1/kicker/CTA inside viewport; cut-out top-right; all 5 filter tabs fully in viewport; Ethics filter → 3 cards; flip card on mobile fits without clipping and focus lands on close; scansion sheet fits (1 px tolerance); gap tap → 58 Strained 70 % marker; lighting switch; Play cadence; record log; dialog card inside viewport; empty submit → 6 errors; valid booking → success; Done closes |
| Landscape 844 × 390 | 0 px overflow; h1/CTA within first screen; cut-out left; two-column drawer opens with all 4 links + foot inside 390 px; lighting preset works; dialog fits height, scrolls internally, closes |
| Assets | 11 unique Pexels requests observed across the run, all 200 JPEG, all `fm=jpg` |

**Environment notes:** the container’s headless Chromium has no audio device and
can emit a host-level “AudioContext encountered an error from the audio device”
console error when the sound toggle is exercised; the harness filters that
message and host-origin CodeSandbox messages (`phishing`/CORS/400) from app
errors. An additional reduced-motion probe confirmed parallax transforms are
absent, transition/animation duration collapses to `1e-06s`, the flip still lands
and no errors occur. Chromium launch can fail transiently in the shared
container (`pthread_create: Resource temporarily unavailable`); the harness
retries launches.

**Screenshots (captured from the live `2xmkt8.csb.app` in 1440 × 900 tiles, stitched,
host “Open Sandbox” iframe hidden):**

- `downloads/prof-alvarez-lit-vue-live.png` — 1440 × 8306, full Overview (10 tiles)
- `downloads/prof-alvarez-lit-vue-seminars.png` — 1440 × 4314, full Seminars (5 tiles)

---

## 9. 5-minute remix guide for humanities / social-science professors

This template was built so a colleague in any writing-heavy discipline can make it
theirs without touching component logic. Everything editorial lives in `src/data/`
or in the obvious copy blocks; the palette is a token block.

1. **Run it.** `npm install` then `npm run dev` (Vite prints a local URL). To
   test a production build: `npm run build && npm run preview`.
2. **Change the person (2 min).**
   - `index.html` — `<title>` and `<meta name="description">`.
   - `src/components/SiteHeader.vue` — brand mark (`.brand-mark`), `.brand-name`
     (`ALVAREZ · LIT`), `.brand-sub`, drawer note.
   - `src/components/SiteFooter.vue` — wordmark, footer line, office details, email, credit line.
   - `src/App.vue` — `SUFFIX` in the title watcher.
   - `src/views/OverviewView.vue` — hero kicker/role/standfirst/CTAs live in
     `HeroStage.vue`; the Chair’s note, epigraph, facts, book covers, plates and
     CTA copy are in `OverviewView.vue` (search for “Calderbridge”).
3. **Replace the photographs (1 min).** Open `src/data/photos.js`; swap the Pexels
   id and width in each `px(id, w)` entry. Keep **`&fm=jpg`**. The 11 photos are
   referenced by key (`PHOTOS.heroLibrary`, etc.), so one edit per image. For the
   compare images (`manuscript`, `printPage`) keep roughly 3:2 / landscape-friendly
   crops — they are sliced into a 1000 × 620 SVG. Update alt text in the views
   that describe the old photos.
4. **Make a new `rembg` cut-out (1 min, optional).** Save a photo of an object with
   a clean silhouette on a plain background, then:

   ```python
   # pip install rembg pillow onnxruntime  (U2NET_HOME points at your model cache)
   from PIL import Image, ImageFilter
   from rembg import remove, new_session
   src = Image.open('your-photo.jpg').convert('RGBA'); src.thumbnail((1500, 1500))
   out = remove(src, session=new_session('isnet-general-use'), post_process_mask=True)
   r, g, b, a = out.split(); a = a.filter(ImageFilter.GaussianBlur(0.7))
   out = Image.merge('RGBA', (r, g, b, a)); cut = out.crop(a.getbbox())
   if cut.width > 1000: cut = cut.resize((1000, round(cut.height * 1000 / cut.width)))
   cut.save('src/assets/your-cutout.webp', 'WEBP', quality=86, method=6)
   ```

   Then change the import in `src/components/HeroStage.vue`
   (`import cutUrl from '../assets/alvarez-typewriter.webp'`), the `width`/`height`
   attributes (1000 × computed height), the alt text and the `.cut-cap` caption.
5. **Re-skin with six colour tokens (30 s).** `src/styles/base.css` `:root`:
   `--slate`, `--mist`, `--vermilion`, `--cobalt` (plus the `-deep/-2` variants and
   `--ink*`). Everything else derives from them. Keep the 60 / 30 / 10 discipline:
   dark ground, light reading surfaces, two signal colours.
6. **Swap the type (1 min).** Download the latin WOFF2 subsets you want from
   Google Fonts (or use Fontsource), base64-encode them into `@font-face` blocks in
   `src/assets/fonts.css`, and change `--font-display / --font-serif / --font-sans
   / --font-mono` in `base.css`. No CDN is called at runtime.
7. **Write your seminars & ledger (2 min).** `src/data/seminars.js`: each object is
   `{ id, code, category, title, day, time, room, blurb, readings[5]{author,title,note}, prep }`.
   Categories are the four in `CATEGORIES` (rename them to your fields — e.g.
   *History, Theory, Methods, Ethics* — the filter tabs and counts update
   automatically). `src/data/ledger.js`: six weekly rows with `seminarId` pointing at
   a seminar `id` so “Open the … seminar card” still works. Update the term card
   copy in `OverviewView.vue` `.deckbar` and the header meta in `SeminarsView.vue`.
8. **Edit or extend the Scansion lines (optional).** `src/data/scansion.js` — each
   line is `{ id, author, work, short, text, meter, footSize, basePattern: '01'|'10',
   seminarId, seminarCode, gloss, syllables: [[text, stress 0|1, wordIndex], …],
   gaps: [{ b: 0..1 } × (syllables − 1)] }`. Hand-mark stress (`1` stressed, `0`
   unstressed). Feet, substitutions, natural caesura and tension compute
   themselves. Lighting presets are the `LIGHTING_PRESETS` array below it.
9. **Move the term forward (1 min).** In `src/components/OfficeDialog.vue` update
   `WINTER_START/END`, `READING_START/END`, the `SLOTS` table, the copy in the
   dialog header, the format card minutes and the desk hours in `OfficeView.vue`
   and `SiteFooter.vue`. Dates are always compared against the reader’s “today”.
10. **Publish (1 min).** `npm run build` → `dist/` (three text files while fonts
    and the cut-out stay inlined; if you add binary files in `public/`, either keep
    them remote or base64-inline them). POST the `dist/` text files plus
    `sandbox.config.json` = `{"template":"static"}` to the CodeSandbox Define API as
    in §5. Don’t upload `package.json`/`vite.config.js`. Share the new sandbox id.

Quick global find/replace checklist: `Calderbridge`, `Mateo Alvarez`, `ALVAREZ`,
`Room 14`, `Old Library Court`, `m.alvarez@calderbridge.example`, `Spring Term 2027`.

---

## 10. Known limits & notes

- **Fictional persona.** Prof. Mateo Alvarez, Calderbridge University, Room 14,
  the books, quotes and the “Calderbridge Review” are invented for this template.
  Photographs are stock and do not depict the fictional professor.
- **Front-end only.** The booking dialog validates and shows a reference on screen
  but sends nothing and persists nothing. Wire it to a form backend or mailto
  service if you need real bookings.
- **Season-bound date rules.** The winter recess (24 Dec 2026 – 3 Jan 2027) and
  reading week (15–19 Feb 2027) are fixed to the Spring 2027 term; edit the
  constants for another term.
- **Pexels hotlinks.** The eleven photographs are loaded from `images.pexels.com`
  at runtime (so a connection is needed); the cut-out and fonts are local/inlined.
- **Sound is opt-in and synthesised.** It needs a user gesture and an audio
  output; in headless environments without an audio device the browser may log an
  AudioContext device error (the code catches exceptions and never throws).
- **Create-only sandbox id.** `2xmkt8` is the only id to share; earlier ids from
  dry experiments or intermediate builds are not the final verified build.
- **No zip archive** was created (per the brief). The source folder and the built
  `dist/` are the deliverable; the harness folder is `/workspace/alvarez-verify/`.

---

## 11. Search keywords, typo aliases & discovery terms

> Dense keyword block for the main site’s search — includes common misspellings and
> multilingual variants. Lower-case on purpose.

prof alvarez, prof. alvarez, professor alvarez, mateo alvarez, prof mateo alvarez,
comparative literature professor, philosophy professor, literature and philosophy,
lit and phil, comparative literature and philosophy, humanities professor,
humanities portfolio, faculty portfolio, academic portfolio, professor portfolio,
teacher portfolio, professor personal website, academic personal website, teacher
personal website, faculty website, university professor website, college professor
website, lecturer portfolio, educator portfolio, scholar portfolio, chair of
comparative literature, dissertation desk, office hours, seminar hub, seminar
catalogue, course catalogue, reading list, syllabus, reading ledger, semester
reading ledger, book list, academic monograph, humanities hub, dark academia,
dark academia website, cinematic editorial, editorial design, magazine layout,
swiss editorial, didone, bodoni, bodoni moda, newsreader, instrument sans, ibm plex
mono, film grain, editorial typography, parallax, 3d parallax, 4-plane hero, hero
parallax, pointer tilt, scroll parallax, typewriter cutout, typewriter,
vintage typewriter, rembg, background removed, transparent webp, pexels photo,
real photography, literary website, literature website, philosophy website,
humanities website, poetry website, poetry portfolio, poetics, scansion lab,
scansion, prosody, meter, iambic pentameter, iambic tetrameter, trochaic
tetrameter, caesura, caesura tension, syllable cadence, stress marks, feet,
sonnet, shakespeare sonnet 18, sonnet 116, sonnet 130, sonnet 43, the tyger,
stopping by woods, emily dickinson, robert frost, william blake, reading room
lighting, lighting presets, reading lamp, candle study, manuscript vs print,
manuscript, voronoi, voronoi compare, crack seam, image compare, before after
comparator, flip cards, 3d flip cards, reading list cards, accordion, dialog,
booking dialog, form validation, date validation, faq, web audio, audio toggle,
typewriter sound, page turn, vue, vue 3, vue3, vue.js, vuejs, vue js template, vue
3 template, vue3 template, vite, vitejs, vite template, vue vite portfolio, vue
vite template, script setup, `<script setup>`, composition api, sfc, single file
component, pinia-free, hash router, static site, static hosting, codesandbox,
csb.app, code sandbox template, deploy static site, single page application, spa,
responsive, mobile responsive, dark theme, slate, archival mist, vermilion, cobalt,
templete, template, tempelate, templet, templat, templte, templayt, portofolio,
portfolo, portfoli, protfolio, portofilio, portfoloio, portiflio, porfolio,
profesor, proffesor, professer, profsor, proffesor portafolio, professor vu3,
literatura comparada, filosofía, progreso, humanidades, professeur, littérature,
philosophie, 文学, 哲学, 教授, 人文学, 教授 ポートフォリオ, 문학, 철학, 교수,
teaching portfolio, course hub, seminar site, academic template, university
template, college template, humanities template, literature template, philosophy
template, cinema editorial humanities, cinematic humanities, seminar hub vue,
scansion lab vue, office hours vue, professor vue template, how to build a
professor portfolio in vue 3, literature teacher portfolio vue template,
humanities professor website template, philosophy teacher website template,
college professor portfolio template, academic personal website vue template,
seminar course catalogue template, poetry scansion interactive, vue 3 humanities
school demo.

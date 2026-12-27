# Kestrel Legal — Boutique IP, Media & Technology Law Chambers (Vue 3 + Vite)

A **Vue 3 + Vite** (`<script setup>` single-file components) **Cinematic Editorial
Legal & Chambers Hub** for a fictional boutique intellectual-property, media and
technology law chambers in London. Real copyright-free **Pexels** photography, a
**centred floating glass monolith** over a **four-plane 3D depth stage** with a
`rembg` transparent brass-balance-scale cut-out and a live `<canvas>` statutory-grid
& docket-telemetry HUD, a proprietary **Voronoi crack-seam** comparator of open
licences against exclusive grants, an active **docket ledger**, twelve 3D-flip
case-brief cards, an interactive **Royalty Lab** (territory count, exclusivity
band, gross revenue, rights-holder split, four chambers light presets), and a
native `<dialog>` consultation form with a full date-validation matrix.

| | |
| --- | --- |
| **Live** | https://rcxq48.csb.app/ |
| **Editor** | https://codesandbox.io/s/rcxq48 |
| **Sandbox** | `rcxq48` (create-only ID — this is the verified final build; no redeploy since verification) |
| **Source** | `templates/kestrel-legal-vue/` |
| **Stack** | Vue 3.5.48 (`<script setup>` SFCs) · Vite 5.4.21 · `@vitejs/plugin-vue` 5.2.4 · pure CSS · no router library, no store library, no UI framework, no runtime CDN |
| **Views** | 4 client-side hash routes: `#/` Chambers · `#/precedents` · `#/royalty-lab` · `#/consult` |
| **Hero** | **Centred Floating Glass Monolith** over a 4-plane real-photo 3D depth stage — *no two-column split* |
| **Cut-out** | `rembg` (isnet-general-use) transparent WebP of a real Pexels brass balance scale, 582 × 624, 49.7 kB, inlined as a data URI |
| **Palette** | Deep Charcoal `#0D1117` 60 % · Archival Mist `#F8FAFC` 30 % · Crimson `#DC2626` + Brass `#D97706` 10 % |
| **Type** | Playfair Display · Spectral · Manrope · Space Mono — self-hosted WOFF2 inlined in `src/assets/fonts.css` (15 latin faces, no Google CDN at runtime) |
| **Audio** | Opt-in Web Audio gentle gavel tap, chip tick and chambers room-tone (synthesised brown-noise bed + 0.07 Hz swell; no audio files, no autoplay) |
| **Photography** | 13 real Pexels photos (all `&fm=jpg`) + 1 `rembg` cut-out derived from a 14th Pexels photo |
| **Verification** | Headless Chromium harness `kestrel-verify/verify.mjs`: **310 checks, 0 failures** on the live URL (and 310 / 0 locally) at 1440 × 900, 390 × 844 and 844 × 390 |
| **Screenshots (live)** | `downloads/kestrel-legal-vue-live.png` (1440 × 6491) · `downloads/kestrel-legal-vue-precedents.png` (1440 × 3647) |
| **Deliverable** | Source + built `dist/` + live static sandbox; **no zip archive** (as asked) |

All people, chambers, benches, matters, cases, citations, dates and fees are
**fictional**. The 13 photographs are real, free-licence **Pexels** photos; the
cut-out is derived from a 14th Pexels photo (Pexels licence — free for commercial
and non-commercial use, no attribution required; credited here anyway). Fonts are
self-hosted under SIL Open Font Licence 1.1.

---

## 1. What this is

**Kestrel Legal** is a boutique IP, media and technology law chambers of nine
counsel across four benches, founded in 2012 at 14 Verulam Row, London EC4A 2AX.
The site is built as a **cinematic editorial chambers hub that also works as a
working tool**: a visitor lands on the glass monolith, reads the bench register
and the chamber's view, slides a Voronoi crack seam between an open licence and an
exclusive grant, filters the live docket, flips through twelve case briefs, models
a royalty split in the Royalty Lab across four light presets, then books a
consultation through a validated `<dialog>`.

| Field | Detail |
| --- | --- |
| Brand | **Kestrel Legal** — `KESTREL · LAW`, chambers mark: a brass balance scale on charcoal with a crimson pivot dot |
| Fiction | Head of Chambers Eleanor Kestrel KC; nine counsel; four benches; 28 territories; docket numbered KL-2026-XXXX; cases cited as `[YYYY] KLC n` |
| Direction | **Cinematic Editorial Legal** — Playfair Display Didone masthead, Spectral opinion prose, Space Mono docket telemetry, deep charcoal & archival mist with crimson seals and brass rules |
| Hero architecture | **Centred Floating Glass Monolith over a 4-Plane Real-Photo 3D Depth Stage** — the monolith is centred horizontally (tested within ±6 px at every viewport) |
| Pages | 4 Vue views (Chambers, Precedents, Royalty Lab, Consult) with a fixed header, full-screen mobile drawer and shared footer |
| Navigation | Hash router (`#/`, `#/precedents`, `#/royalty-lab`, `#/consult`) — works on static hosting with zero rewrite rules |
| Language | English (en-GB spellings: licence, counsel, chambers, organisation) |
| Dependencies | `vue` only at runtime; `vite` + `@vitejs/plugin-vue` at build time |
| Build output | 4 text files deployed: `index.html` (1.2 kB), `assets/style-*.css` (604.8 kB incl. inline fonts), `assets/index-*.js` (235.5 kB incl. inline cut-out), `sandbox.config.json` |

### View map

| Route | View component | What it holds |
| --- | --- | --- |
| `#/` | `src/views/ChambersView.vue` | 4-plane 3D hero (`HeroStage.vue`), **bench register** (4 rows with live counts), **the chamber's view** (Archival Mist paper band, drop-cap statement, study photo, at-a-glance facts), **Voronoi crack-seam compare** (`VoronoiCompare.vue` + 4-row comparison table), **active docket ledger** (`DocketLedger.vue`, 7 matters, 5 tabs, expandable rows), closing CTA band over a real-photo library gable |
| `#/precedents` | `src/views/PrecedentsView.vue` | Page head with patent-drawing plate, sticky **filter bar** (All / Copyright / Patent / Media / AI-Rights + live search + count + Reset), **12 case briefs as 3D flip cards** (`PrecedentCard.vue`), empty state, "How to read a brief" legend, fictional-cases footnote |
| `#/royalty-lab` | `src/views/RoyaltyLabView.vue` | Contract-signing plate, the **Royalty Lab** calculator (territory count 1–28 with stepper + slider, 3 exclusivity bands, gross revenue, base rate, rights-holder split), live pool figure, stacked split bar, 6 readout cells, live term sheet, **Copy term sheet**, **4 chambers light presets**, **Reset lab**, formula cards and bench assumptions |
| `#/consult` | `src/views/ConsultView.vue` | Page head with counsel plate, **three ways in** (First consultation 45 min · Client briefing 90 min · Urgent takedown or injunction), **what happens next** (4 steps), before-you-write checklist, law-reports plate, **6-item FAQ accordion**, **consultation `<dialog>`** (`ConsultDialog.vue`) with full validation matrix, success state and reference code |

---

## 2. The 4-plane 3D depth stage (Z-depth map)

The hero is one `overflow: hidden` stage (`min-height: max(100svh, 660px)`) with
four stacked planes (`data-depth` values below). Every plane moves by pointer and
scroll parallax proportional to its Z; the cut-out also carries a slow CSS float
(`cutFloat`, 7.5 s alternate). Under `prefers-reduced-motion: reduce`, all inline
plane transforms are removed from the DOM, the float animation is switched off,
the canvas is painted once as a static frame and the loop is never started.

| Plane | Z / `data-depth` | Contents | Motion |
| --- | --- | --- | --- |
| **L1** photograph | −180 px (`-180`) | Pexels **13979361** — the grand historic library hall (Biblioteca Antica di Praglia): painted ceiling, two galleries of walnut bookcases, long reading table. `object-fit: cover`, `saturate(.78) contrast(1.05) brightness(.74)`, charcoal wash with a brass glow top-right (`rgba(217,119,6,.24)`), crimson glow bottom-left (`rgba(220,38,38,.18)`), inset vignette. Mono plate label `Plate L1 · Historic library hall · Pexels 13979361` top-left, vertical `Fig. L1 — Chambers library, looking west` right edge (both hidden ≤ 900 px). | pointer `x −10 px / y −5 px`, scroll `+54 px`, `scale(1.06)` — the far plane drifts opposite the pointer and rises slowest |
| **L2** optical HUD | −90 px (`-90`) | A live **`<canvas>` statutory grid & case-docket telemetry** (2D context at device pixel ratio ≤ 2): 12-column statutory grid (`XII COL`), 6 horizontal baselines, left & right rulers with tick marks and numerals every 4th tick, top-left block `STATUTE GRID · XII COL / BASELINE 72 · TRIM 12 · Z −090`, top-right block `CASE DOCKET · 07 LIVE` with a pulsing crimson sync dot and `SYNC · LIVE · 18 DEC 2026`, bottom labels `PLANE L2 · HUD · −090 PX` (and on ≥ 640 px `KESTREL LEGAL · CHAMBERS SYSTEM 2026`), a brass **scan line** sweeping the grid with a percentage readout and rotating statute citations (`17 U.S.C. § 102`, `CDPA 1988 s.16`, `EPC Art. 52`, `Berne Art. 6bis`, `DSA Art. 17`, `TRIPS Art. 10`, `CDPA s.30A`, `HRA 1998 s.12`), **7 docket nodes** (`KL-0418`, `KL-0421`, `KL-0402`, `KL-0433`, `KL-0397`, `KL-0440`, `KL-0412`) pulsing at their grid positions, and a **pointer reticle** (dashed crosshair, brass ring, `X 0000 · Y 0000` coordinates) that appears only while a fine pointer is over the stage. An SVG `feTurbulence` film-grain layer (`opacity .26`, `mix-blend-mode: overlay`) sits above the canvas. | pointer `x −5 / y −3`, scroll `+28 px`; the canvas repaints at ~30 fps and **pauses when the hero leaves the viewport** (IntersectionObserver) or under reduced motion |
| **L3** editorial type + glass monolith | +40 px (`40`) | The **centred floating glass monolith** (`.monolith`, `width: min(940px, 100%)`, `backdrop-filter: blur(22px) saturate(1.25)`, translucent charcoal gradient, hairline border, inner top highlight, brass top rule and four brass registration corners). Inside: overline `BOUTIQUE IP, MEDIA & TECHNOLOGY LAW CHAMBERS · LONDON · EST. 2012`; the `<h1>` **`KESTREL · LAW`** in Playfair Display 900 (`clamp(3rem, 8vw, 6.6rem)`, line-height .88, tracking −.025em; crimson interpunct, brass italic *LAW*); Spectral standfirst; two CTAs ("Open the Royalty Lab →" crimson, "Book a consultation" ghost); a 4-cell meta strip (12 briefs · 4 practices · 28 licensed · 7 live matters); and a mono footer (`Chambers file · 2026` / `Z +040 · Glass monolith`). | pointer `x +4 / y +2.5`, scroll `−10 px` |
| **L4** cut-out | +145 px (`145`) | Real Pexels photograph **6077961** of an ornate brass balance scale, background removed with **`rembg` isnet-general-use** → `src/assets/kestrel-scales.webp` (582 × 624, 49.7 kB, transparent WebP, inlined as `data:image/webp;base64,…` in the JS bundle). A warm brass radial glow sits behind it; two drop-shadows ground it over the photo. | pointer `x +18 / y +10`, scroll `−22 px`, `rotate(±2°)`; CSS float `translate 0 6px → 0 −10px` |

**Responsive staging.** ≤ 900 px: the plate and vertical caption hide; the stage
min-height becomes `max(100svh, 720px)`; the monolith padding tightens; title
`clamp(2.7rem, 13vw, 4.4rem)`; the meta strip becomes 2 × 2; the cut-out docks
bottom-right at 118 px wide (102 px ≤ 420 px) with the monolith given 126 px of
bottom padding so nothing overlaps; the scroll cue moves bottom-left. ≤ 420 px:
the two CTAs go full width and the cue copy is the short `Scroll · four benches
below`.

**Why there is no SVG filter on the comparator.** The Voronoi seam glow is drawn
with two stacked strokes (a 9 px translucent crimson stroke under a 2.6 px crisp
stroke) instead of an SVG `feDropShadow`. Over a full-sheet group, `feDropShadow`
stalls software rasterisation in headless Chromium and blanked everything below
the compare section; the double-stroke passes every paint path and looks the same.

---

## 3. Palette, type and surfaces

### 60 · 30 · 10

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| **60 % Deep Charcoal** | `--charcoal` | `#0D1117` | body, hero, bench band, compare band, docket band, page heads, footer `#080b10` |
| charcoal elevations | `--charcoal-1…4` | `#111823`, `#161f2d`, `#1e2938`, `#2a3648` | gradients, track fills, borders |
| **30 % Archival Mist** | `--mist` | `#F8FAFC` | chamber's view band, Precedents archive body & filter bar, formula band, prepare band, flip-card backs, glass-card text |
| mist steps | `--mist-2…3` | `#e7ecf2`, `#c3cedb` | secondary text on dark, dividers |
| ink on mist | `--ink…--ink-muted` | `#0D1117`, `#1b2430`, `#3b4757`, `#5a677a` | all type and rules on paper bands |
| **10 % Crimson** | `--crimson` / `--crimson-2` | `#DC2626` / `#F05252` | primary CTAs, active nav underline, live dot, seam line, error borders, drop-cap, interpunct, exclusivity accent |
| **10 % Brass** | `--brass` / `--brass-2` | `#D97706` / `#F59E0B` | eyebrows, numbers, rules, corners, open-licence accent, scan line, focus rings; amber-700 `#B45309` on mist for contrast |

No pure black (`#000`), no warm cream, no purple/teal neon. Gradients are radial
glows only — brass at 12–24 % and crimson at 8–18 % on charcoal.

### Type stack (self-hosted)

| Face | Weights | Role |
| --- | --- | --- |
| **Playfair Display** | 700, 800, 900 + italic 700/800 | `KESTREL · LAW`, page titles, section titles, case names (italic), card numbers, pool figure, drawer labels |
| **Spectral** | 300, 400, 500, 600 + italic 300/400 | standfirsts, body prose, question/held/note text, readouts, FAQ answers, form consent |
| **Manrope** | variable 400–800 | nav, buttons, chips, tabs, labels, controls |
| **Space Mono** | 400, 700 + italic 400 | eyebrows, docket numbers, citations, telemetry, ranges scales, reference codes |

`src/assets/fonts.css` (543 kB) holds 15 latin-subset `@font-face` rules with
`data:font/woff2;base64` sources — **zero third-party font requests** at runtime.

### Surfaces & motion

- **Glass monolith recipe**: `background: linear-gradient(165deg, rgba(17,24,35,.62), rgba(13,17,23,.46) 55%, rgba(13,17,23,.6))`, `backdrop-filter: blur(22px) saturate(1.25)`, `border: 1px solid rgba(248,250,252,.16)`, `box-shadow: 0 40px 120px rgba(2,4,8,.62)` + inner top highlight, brass top rule (58 % width, gradient), four 14 px brass corner brackets.
- **Paper band**: `--mist` with two faint radial washes and ink typography; a crimson drop-cap on the chamber's view; 1 px rules in `rgba(13,17,23,.14/.3)`.
- **Ease**: `cubic-bezier(.2,.7,.2,1)` everywhere; flips 0.68 s, chips 0.2 s, drawer 0.28 s.
- **Focus**: global `:focus-visible { outline: 2px solid #F59E0B; outline-offset: 3px }`; inputs get a brass outline + border; dark selects keep `color-scheme: dark` so the native date picker is legible.
- **Reduced motion**: global rule collapses every animation/transition to 0.001 ms and `scroll-behavior: auto`; the hero additionally clears inline transforms and stops its rAF loop.

---

## 4. The four views in detail

### 4.1 Chambers (`#/`)

1. **HeroStage** — the 4-plane stage above.
2. **Bench register (01 · The benches)** — `Four benches, one chamber.` Four
   typographic rows (`a.bench-row[data-bench]`), each linking to
   `#/precedents` with that bench pre-filtered: number, name, blurb, a 150 × 94
   photo thumbnail and live counts computed from the data files
   (`3 briefs · 2 live`, `3 briefs · 2 live`, `3 briefs · 2 live`,
   `3 briefs · 1 live`). Photos: copyright → Pexels 4015751 (camera on
   newspaper); patent → 12738910 (disassembled 50 mm lens); media → 15920138
   (press-conference microphones); AI → 37730211 (blue server rack).
3. **The chamber's view (02)** — Archival Mist paper band with a two-column
   editorial layout: crimson drop-cap statement from Eleanor Kestrel KC, two body
   paragraphs, italic signature, study photograph (Pexels 31488463) with caption,
   and a 2 × 2 at-a-glance grid (Founded 2012 · Benches 4 · Counsel 9 · Reach 28
   territories).
4. **Licence structure (03 · One work, two licences)** — the **Voronoi crack-seam
   comparator** (`VoronoiCompare.vue`). A deterministic 8 × 5 Voronoi tessellation
   (40 cells, seed `20261218`, sheet 1000 × 620, pure-JS half-plane clipping in
   `src/lib/voronoi.js`) assigns every cell to the **open licence** side (left of
   the seam, Pexels 7988747 — developers at an open code board, warmed by a 8 %
   brass tint) or the **exclusive grant** side (right of the seam, Pexels 12244843
   — a typed CONTRACT sheet in a vintage typewriter, cooled by a 20 % charcoal
   tint). The seam follows real shared cell edges, not a straight line:
   - range `[data-seam-range]` 8–92 (default 50) + value readout
   - preset chips `Lean open` (22) · `Midline` (50) · `Lean exclusive` (78) ·
     `Reset seam` (50)
   - live readout `[data-seam-readout]` — `Open licence 50% (20 cells) /
     Exclusive grant 50% (20 cells) / Seam 9 edges` (aria-live polite)
   - labels `OPEN LICENCE — open source & commons` and `EXCLUSIVE GRANT — rights
     ring-fenced by contract` (they dim if their side has no cells)
   - the seam line is a 9 px translucent crimson glow stroke plus a 2.6 px crisp
     stroke; each cell in the left clip path carries `data-open-cell`; each seam
     edge is a `<line data-seam-edge>`.
   Below the comparator: a 3-column comparison table (Who may use it ·
   Derivatives · Revenue · Exit) and the line `Where we draw the line — we draft
   the licence that keeps the rights you meant to keep, then price the
   exclusivity you are actually giving away.`
5. **Active docket (04)** — `DocketLedger.vue`. Seven fictional live matters
   (`KL-2026-0418`, `-0421`, `-0402`, `-0433`, `-0397`, `-0440`, `-0412`) across
   the four benches. Five filter tabs (`All benches 7`, `Copyright 2`, `Patent 2`,
   `Media 2`, `AI-Rights 1`), a live count line (`Showing 7 of 7 matters · All
   benches`), and rows that expand on click (`aria-expanded`, `aria-controls`,
   `aria-hidden`-free detail panel) to reveal the summary, tags, stage (with a
   4-segment progress bar: `Judgment awaited (3 / 4)` etc.), counsel and next
   listing. Switching tab collapses any open row. Status dots: Hearing (crimson),
   Brief (brass), Mediation (mist), Reserved (hollow brass ring).
6. **Closing CTA band** over Pexels 37340932 (tall gothic library windows):
   `A seat at the table, while the deal is still a draft.` with links to the
   Royalty Lab and Consult.

### 4.2 Precedents (`#/precedents`)

- **Page head**: `Precedents & Case Briefs` (h1), intro, meta (`12 briefs`,
  `4 benches`, `sealed Dec 2026`), plate of a camera patent drawing (Pexels
  4172287).
- **Sticky filter bar** on Archival Mist (`top: var(--head-h)`; becomes static
  under 760 px so it never eats a phone screen): five bench chips with counts
  (`All briefs 12`, `Copyright 3`, `Patent 3`, `Media 3`, `AI-Rights 3`), a
  search field (`Search names, holdings, citations…`, multi-word AND matching
  across name, citation, question, held, hook, note and tags), a live count
  (`Showing 12 of 12 briefs · <Bench>`) and a **Reset** button that turns
  crimson when any filter is active.
- **12 case-brief cards** (`PrecedentCard.vue`) in a 3 / 2 / 1-column grid. Each
  card is one `<button class="card-toggle">` (`aria-pressed`, descriptive
  `aria-label` that changes between cover and brief state) wrapping a
  `transform-style` flip:
  - **Front**: `01 / 12`, bench badge (brass Copyright · slate Patent · crimson
    Media · brass→crimson gradient AI-Rights), neutral citation, case name
    (Playfair italic), `Question`, `Flip for the brief →`.
  - **Back**: brief number, short case name, **Held**, **Statutory hook**,
    **Practice note**, tag chips and `Flip back ↩`.
  - Flip is 0.68 s `rotateY(180deg)`; `preserve-3d` is promoted only on the card
    that is flipped, hovered or focused (`transform-style: flat` at rest so
    twelve idle cards do not each hold a 3D render surface). Hidden faces get
    `aria-hidden="true"`. Keyboard: the card is a native button — Enter and Space
    flip it.
  - Card heights: 500 px desktop, 566 px ≤ 1080 px, 580 px ≤ 680 px, 620 px ≤ 360 px;
    the harness confirms **0 px overflow** in every face on all 12 cards at
    desktop and mobile.
- **Empty state**: `No briefs match those filters.` with a crimson **Clear
  filters** button (`data-empty-reset`).
- **Legend**: three columns — Held · Statutory hook · Practice note — plus the
  footnote that all twelve cases, parties and citations are fictional.

| # | Bench | Citation | Case (fictional) | Question in one line |
| --- | --- | --- | --- | --- |
| 01 | Copyright | [2025] KLC 14 | *Brightwater Press Ltd v Halcyon Scrapers Ltd* | Does open access to a public archive licence commercial scraping? — No |
| 02 | Copyright | [2024] KLC 63 | *Atelier Senn v Marlow & Thread Studio* | Can a textile print be infringed by hand-redrawing? — Yes |
| 03 | Copyright | [2025] KLC 102 | *Harbour & Fen Records v Northgate Radio plc* | What is a fair needle-drop rate for a daily 40-second play? |
| 04 | Patent | [2025] KLC 27 | *Nordhaus Optics Ltd v Verity Imaging plc* | Is a lens-stabiliser claim obvious over a student thesis? — No |
| 05 | Patent | [2026] KLC 8 | *Solaris Loom Ltd v Aveline Systems BV* | What does FRAND look like for a weaving-control SEP? |
| 06 | Patent | [2024] KLC 91 | *Re Quill & Byte Ltd (Signal Claim)* | Is software carried as a signal a “product”? — Yes |
| 07 | Media | [2026] KLC 31 | *Harrow & Finch v Meridian Press Group* | Will the court restrain a memoir serial quoting a confidential draft? — In part |
| 08 | Media | [2025] KLC 74 | *The Lumen Review v Broadcast Standards Authority* | Was a live listener vote “programme content”? — No |
| 09 | Media | [2025] KLC 118 | *Okonjo v Sable Film Collective* | Does naming a barrister in a synopsis amount to passing off? — No |
| 10 | AI-Rights | [2026] KLC 12 | *Marlowe v ClearScribe Labs Ltd* | Is training a commercial writing model on scraped non-fiction fair dealing? — No |
| 11 | AI-Rights | [2026] KLC 44 | *In re Loomwright Model Card Inquiry* | May a regulator require a training-data summary? — Yes |
| 12 | AI-Rights | [2025] KLC 131 | *Sato v EchoVoice AI Inc* | Can a voice be cloned from 14 seconds of broadcast? — No |

### 4.3 Royalty Lab (`#/royalty-lab`)

An interactive **IP licensing & royalty split simulator** in a glass-card
workspace whose entire surface is themed by **CSS custom properties on
`.lab[data-preset]`**.

| Control | Element | Range / options | Default |
| --- | --- | --- | --- |
| **Territory count** | `input[data-territories]` range + `−` `[data-territories-dec]` / `+` `[data-territories-inc]` step buttons + `[data-territories-val]` output | 1–28 (buttons disable at the bounds; grant line switches to singular “1 territory”) | 14 |
| **Exclusivity band** | 3 radio cards `input[data-excl-opt]` (`non-exclusive` 1.00×, `sole` 1.25×, `exclusive` 1.60×) with blurb and `[data-excl-val]` | 1.00× / 1.25× / 1.60× | Sole 1.25× |
| **Gross revenue** | `input[data-gross]` range + `[data-gross-val]` | $50,000 – $2,000,000 step $10,000 | $600,000 |
| **Base royalty rate** | `input[data-rate]` range + `[data-rate-val]` | 2 % – 35 % step 0.5 | 12.0 % |
| **Rights-holder split** | `input[data-split]` range + `[data-split-val]` | 50–95 % lead / co-holder | 70 % / 30 % |

**Formulas** (computed live in `RoyaltyLabView.vue`):

```
exclusivity multiplier  = band.mult                         (1.00 / 1.25 / 1.60)
adjusted rate           = base rate × exclusivity multiplier
royalty pool            = gross revenue × adjusted rate / 100
lead rights holder      = pool × split / 100
co-rights holder        = pool − lead
licensee retained       = gross revenue − pool
per territory           = pool / territory count
indicative advance      = 1.0 × annual pool                (recoupable ceiling)
```

**Defaults at load**: adjusted rate 15.0 %, pool **$90,000**, lead **$63,000**,
co-holder **$27,000**, per territory **$6,429**, licensee retained **$510,000**,
advance ceiling **$90,000**; grant line `Sole licence across 14 territories`.

**Readout panel**: `pool-figure` (`$90,000` with animated tabular feel), sub-line
(`15.0% adjusted rate · 14 territories · Sole`), a **stacked split bar** sized by
share of gross (`[data-bar="lead|co|retained"]` with matching legend), six
`<dl>` cells (`[data-out-lead]`, `[data-out-co]`, `[data-out-perterritory]`,
`[data-out-retained]`, `[data-out-advance]`) and a dashed **live term sheet**
(Grant · Royalty · Split · Advance). **Copy term sheet** (`[data-lab-copy]`) writes
a 7-line plain-text sheet to the clipboard (`navigator.clipboard.writeText`, with a
textarea `execCommand` fallback; status in `[data-copy-status]`, button label
`Copied ✓` for 2.6 s). **Reset lab** (`[data-lab-reset]`) restores every control
and the light preset and prints `Lab reset to defaults.`

**Four chambers light presets** (`[data-preset-btn="midnight|brass|daylight|crimson"]`):

| Preset | Surface in one line | Palette shift |
| --- | --- | --- |
| **Midnight Court** (default) | charcoal room, one brass lamp | `#0D1117→#10161f`, accent `#F59E0B`, crimson `#DC2626` |
| **Brass Lamp** | warm brass wash for late reading | `#1c1408→#130e07→#0D1117`, accent `#FBBF24`, co `#FB923C` |
| **Daylight Bench** | archival mist paper, charcoal ink | `#F8FAFC→#EDF1F6`, panels white, ink `#0D1117`, accent `#B45309`, copy button white text |
| **Crimson Docket** | crimson seal over charcoal | `#1c0e0f→#130b0d→#0D1117`, accent `#F87171`, co `#F59E0B` |

The preset note under the toolbar explains the mood (`[data-preset-note]`).
Below the lab: a paper **formula band** (`Three moves, one number.` — Adjusted
rate / Royalty pool / Rights-holder split) and **Bench assumptions** (4 items:
gross treated as net of returns, taxes and platform fees; multipliers are
illustrative bands; advance equals one year of royalties; territories weighted
equally) plus the disclaimer line.

### 4.4 Consult (`#/consult`)

- **Page head**: `Consult Chambers`, meta (`45 min first consultation`, `1 working
  day reply`, `Mon–Fri chambers hours`), primary button **Request a
  consultation** (`data-open-consult=""`), plate of counsel with clients (Pexels
  7876149).
- **Three ways in**: three cards — **First consultation** (45 min · no charge for
  first-time rights holders), **Client briefing** (90 min · fixed fee credited
  against the engagement), **Urgent takedown or injunction** (same day · out-of-
  hours line for existing clients). Each card's button (`data-open-consult="first"`,
  `"briefing"`, `"urgent"`) opens the dialog **with that format preselected**.
- **From first message to fee letter** (paper band): 4 numbered steps — Conflicts
  check · Privilege note · The consultation · Scope & fee letter — beside a dark
  **Before you write** checklist (5 items) and a law-reports plate (Pexels
  3927126).
- **FAQ**: six items in a single-open accordion (`data-faq-q` buttons with
  `aria-expanded`, `aria-controls`, panels `data-faq-a` with `role="region"`),
  plus a closing CTA line and button.

**Consultation `<dialog>`** (`ConsultDialog.vue`, native `showModal()`):

| Field | `data-field` | Rule |
| --- | --- | --- |
| Full name | `name` | required, ≥ 2 characters |
| Work email | `email` | required, `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` |
| Organisation | `org` | optional |
| Bench | `matter` | required — Copyright & licensing · Patents & technology · Media, defamation & privacy · AI & data rights · Commercial IP & contracts · Something else |
| Format | `format` | required — First consultation · 45 min (default on a generic request) / Client briefing · 90 min / Urgent takedown or injunction; a format card preselects its own |
| Preferred date | `date` | required; must parse as a real date; **tomorrow or later**, **Monday–Friday**, **within 90 days**; `min` attribute = tomorrow; three specific messages: `Choose a date from tomorrow onward.` / `Chambers sits Monday to Friday — choose a weekday.` / `Choose a date within the next 90 days.` |
| Preferred time | `slot` | required — 09:30 / 11:00 / 14:00 / 16:00 GMT |
| Brief summary | `brief` | required, ≥ 12 characters |
| Consent | `consent` | required checkbox — no lawyer–client relationship until an engagement letter is signed |

Behaviour: a `<form novalidate>` (so the custom rules always run); on an invalid
submit a **`role="alert"` error summary** (`Please fix N fields before sending the
request.`) lists jump links, each invalid field gets `aria-invalid="true"` +
`aria-describedby` + an inline `role="alert"` message (`data-err`), and focus
moves to the first invalid field in DOM order. Typing in a field clears only that
field's error. On success the form is replaced by a confirmation panel
(`data-success`, focused) with a reference code **`KLC-YYYY-NNNN`** derived from
name, date, slot and bench, a summary (`Bench`, `Format`, `Requested: Monday 21
December 2026 · 11:00`), a demonstration note (“nothing has left this page”), and
**Make another request** (resets and focuses name) / **Close**. Escape, Cancel,
the ✕ button and a backdrop click all close the dialog; closing unlocks body
scroll and returns focus to the element that opened it. Reopening after a
successful request always starts from a clean form.

---

## 5. Vue 3 architecture

```
templates/kestrel-legal-vue/
├── index.html                 meta, inline SVG favicon, #app mount
├── package.json               vue ^3.5.13 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├── vite.config.js             base './', single CSS bundle, assetsInlineLimit 1 MB (cut-out inlined)
├── sandbox.config.json        {"template":"static"} for csb.app
├── dist/                      built output (index.html + one CSS + one JS)
└── src/
    ├── main.js                creates the app, imports fonts + 6 stylesheets
    ├── App.vue                route → view map, document.title + scroll-to-top watcher
    ├── assets/
    │   ├── fonts.css          15 self-hosted WOFF2 data-URI faces (543 kB)
    │   └── kestrel-scales.webp  rembg cut-out 582 × 624 (49.7 kB)
    ├── composables/
    │   ├── useRoute.js        ROUTES table, hash parser, go(), hashchange sync
    │   ├── useAudio.js        opt-in room tone + gavel + tick (localStorage kestrel-sound)
    │   ├── useReducedMotion.js matchMedia wrapper
    │   └── usePrecedentsState.js shared category/query state (bench → precedents handoff)
    ├── lib/
    │   ├── voronoi.js         mulberry32 + half-plane clipping → cells + sharedEdges
    │   └── date.js            local-midnight ISO helpers + validateConsultDate()
    ├── data/
    │   ├── photos.js          PHOTOS (13 Pexels URLs pinned &fm=jpg), PHOTO_IDS, CUTOUT_SOURCE_ID
    │   ├── benches.js         BENCHES (4) + BENCH_BY_ID
    │   ├── precedents.js      CATEGORIES + 12 PRECEDENTS + PRECEDENT_COUNT_BY_CAT
    │   ├── docket.js          DOCKET_TABS + 7 DOCKET matters + DOCKET_COUNT_BY_CAT
    │   └── faq.js             6 FAQ entries
    ├── components/
    │   ├── SiteHeader.vue     fixed header, nav, sound button, burger, full-screen drawer
    │   ├── SiteFooter.vue     4 columns + fictional-cases disclaimer + credits
    │   ├── HeroStage.vue      4 planes, parallax, canvas HUD, monolith, cut-out
    │   ├── VoronoiCompare.vue 40-cell crack-seam comparator + controls
    │   ├── DocketLedger.vue   tabs, rows, expandable detail
    │   ├── PrecedentCard.vue  flip card (front question / back brief)
    │   └── ConsultDialog.vue  native <dialog> form, validation, success panel
    ├── views/
    │   ├── ChambersView.vue   #/
    │   ├── PrecedentsView.vue #/precedents
    │   ├── RoyaltyLabView.vue #/royalty-lab
    │   └── ConsultView.vue    #/consult
    └── styles/
        ├── base.css           tokens, reset, type, buttons, header, drawer, footer, page head
        ├── hero.css           the 4-plane stage
        ├── chambers.css       benches, paper note, compare, docket, CTA
        ├── precedents.css     filter bar, flip cards, empty state, legend
        ├── royalty.css        .lab presets, controls, readout, formula band
        └── consult.css        formats, steps, checklist, FAQ, dialog
```

**Data flow.** Everything is static data + local component state:

- `useRoute.js` holds a module-level `view` ref synced to `window.location.hash`
  (`hashchange`), exposing `ROUTES` (id, hash, num, label, title) to both the
  header and drawer; an unknown hash is replaced with `#/` via
  `history.replaceState`.
- `usePrecedentsState.js` holds shared `category` and `query` refs so a bench row
  on Chambers (or a bench button in the footer) can hand the reader to
  `#/precedents` already filtered. Precedents' chip counts come from
  `PRECEDENT_COUNT_BY_CAT`; its filtered list is a computed AND-match over eight
  text fields.
- `useAudio.js` keeps a module-level `enabled` ref and a single `AudioContext`.
  Toggling on resumes/creates the context, starts a looping 4-second brown-noise
  buffer through a 420 Hz low-pass at gain 0.035 with an LFO swell (0.07 Hz) and
  plays one gavel tap; toggling off ramps the gain to silence and stops the nodes.
  `playGavel(vel)` synthesises a 150→62 Hz sine thock plus a short band-passed
  noise knock; `playTick(vel)` a 18 ms high-passed click. Nothing is created before
  the user opts in; every call is wrapped in try/catch for headless/no-device
  contexts. `document.documentElement.dataset.sound` mirrors the state and
  `localStorage['kestrel-sound']` remembers it.
- `HeroStage.vue` owns pointer/scroll refs, four computed transform styles, a
  ResizeObserver + IntersectionObserver, and the canvas painter. Pointer moves
  are ignored for `pointerType === 'touch'`; the parallax maths is skipped when
  `reduced` is true and inline styles become `{}`.
- `VoronoiCompare.vue` computes its tessellation once at module setup
  (`buildVoronoi({ cols: 8, rows: 5, seed: 20261218, W: 1000, H: 620 })`) and
  derives `owners`, `openCells`, `exclCells`, `seamEdges`, `openPct` from a single
  `seam` ref.
- `RoyaltyLabView.vue` uses five refs + one preset ref and five computed values;
  presets are pure CSS custom-property sets keyed by `data-preset`.
- `ConsultDialog.vue` exposes `open(opts)` / `close()` via `defineExpose`; the
  date rules live in `lib/date.js` (`parseISODate`, `daysAhead`,
  `validateConsultDate`, `minBookableDate`, `formatLongDate`) so the validation
  matrix is unit-readable.

### Build & deployment (reproducible)

```bash
cd templates/kestrel-legal-vue
npm install
npm run build          # → dist/index.html + dist/assets/style-*.css + dist/assets/index-*.js
```

CodeSandbox static deployment uses the **Define API** with the three `dist/`
text files plus `sandbox.config.json` (`{"template":"static"}`) — the script is
`kestrel-verify/deploy.py`. The Define API stores text only, which is why
(a) fonts are data URIs inside the CSS bundle, (b) the cut-out is a data URI
inside the JS bundle (Vite `assetsInlineLimit: 1024 * 1024`), and (c) every
photograph is a remote Pexels URL. A successful deploy printed:

```
4 files, 841,519 chars
   assets/index-Bc8obPNZ.js                 235,504
   assets/style-C3y6in2P.css                604,756
   index.html                                 1,238
   sandbox.config.json                           21
{"sandbox_id": "rcxq48", "live": "https://rcxq48.csb.app/", "editor": "https://codesandbox.io/s/rcxq48"}
```

The ID is create-only: any change and redeploy issues a new ID, so `rcxq48` is
the one verified and shared build. No archive (zip) was created, as asked;
`node_modules/` is never part of any deliverable.

---

## 6. Interaction inventory & accessibility

| Area | Control | Hook / behaviour |
| --- | --- | --- |
| Header | Brand link → `#/` | `.brand` |
| Header | 4 nav links with numbers | `.nav-desk a`, `aria-current="page"` on active |
| Header | Sound toggle | `[data-sound-toggle]` — `aria-pressed`, `.is-on`, label `Sound on/off`, `localStorage['kestrel-sound']`, `html[data-sound]` |
| Header | Burger (≤ 959 px) | `[data-burger]` — `aria-expanded`, `aria-controls="mobile-menu"`, animated bars |
| Drawer | 4 route links + subtitles | `#mobile-menu a.drawer-link`, focus moves to first link on open |
| Drawer | Sound toggle | `.drawer-sound` — `aria-pressed`, same shared sound state |
| Drawer | Close paths | Escape, link click, resize to ≥ 960 px; body `no-scroll` toggled; focus returned to burger; `inert` + `aria-hidden="true"` while closed; panel scrolls (works at 844 × 390) |
| Hero | Pointer & scroll parallax | mouse only; L1/L2 counter-drift, L3/L4 follow; L4 rotates ±2° |
| Hero | Canvas reticle | follows pointer, shows `X · Y` coordinates; hidden for touch and reduced motion |
| Hero | CTAs | `[data-hero-cta="lab"]` → `#/royalty-lab`, `[data-hero-cta="consult"]` → `#/consult` |
| Chambers | Bench rows | `.bench-row[data-bench]` — sets Precedents filter then navigates |
| Chambers | Compare slider + presets | `[data-seam-range]`, `[data-seam="22|50|78"]`, `[data-seam-reset]`; readout `aria-live="polite"` |
| Chambers | Docket tabs | `[data-docket-tab="all|copyright|patent|media|ai"]`, `aria-pressed`, collapses open rows |
| Chambers | Docket rows | `[data-docket-toggle]` — `aria-expanded`, `aria-controls`, detail `v-show` |
| Chambers | CTA band links | `#/royalty-lab`, `#/consult` |
| Precedents | Bench chips | `.filter-chip[data-cat]`, `aria-pressed`, counts |
| Precedents | Search | `[data-search]` — labelled, `type="search"`, multi-word AND |
| Precedents | Reset / empty reset | `[data-reset]`, `[data-empty-reset]` |
| Precedents | Flip cards | `.card-toggle[data-flip]` — `aria-pressed`, state-dependent `aria-label`, `aria-hidden` on inactive face, Enter/Space |
| Royalty Lab | Presets | `[data-preset-btn]`, `aria-pressed`, live note |
| Royalty Lab | Territories | range + `−`/`+` with disabled bounds |
| Royalty Lab | Exclusivity radios | native radios named `exclusivity`, custom-styled, whole card clickable |
| Royalty Lab | Gross / rate / split | native ranges with outputs |
| Royalty Lab | Copy / Reset | clipboard + status `role="status"`; reset announces in the same status line |
| Consult | Format cards | `[data-open-consult="first|briefing|urgent"]` |
| Consult | FAQ | `[data-faq-q]` — `aria-expanded`, `aria-controls`, region panels; single-open |
| Dialog | Open / close | native `<dialog>` `showModal()`; `aria-labelledby="consult-title"`; Escape / Cancel / ✕ / backdrop; focus to name field on open, back to trigger on close |
| Dialog | Validation | inline `role="alert"` per field + `role="alert"` summary; `aria-invalid`, `aria-describedby`; jump links move focus |
| Footer | 4 route links | `.site-foot a[href^="#/"]` |
| Footer | Bench buttons | `[data-foot-bench]` — same filter handoff as bench rows |

**Keyboard map.** Tab reaches every control in DOM order; visible 2 px brass
outline on `:focus-visible`; skip link (`Skip to content` → `#main`) appears on
focus; `main:focus { outline: none }` after programmatic focus; Enter/Space
activate buttons, flip cards and FAQ rows; range sliders use native arrow keys;
Escape closes the drawer or dialog and returns focus; the modal dialog traps tab
focus natively.

**Motion.** `prefers-reduced-motion: reduce` ⇒ no inline transforms on the four
planes, canvas frozen on one static frame, `cutout` float off, transitions and
animations collapsed; the flip card still lands (transform jumps immediately) and
all state changes remain functional.

---

## 7. Photography, cut-out and media credits

All photographs are real, free-licence **Pexels** images, served through
`images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={w}&fm=jpg`.
`&fm=jpg` is pinned on every URL so Chromium never receives an AVIF that
headless software rendering may fail to paint. In the live run the harness saw
**13 unique `200 image/jpeg` Pexels responses**.

| Key | Pexels ID | Width | Where it appears | Alt / caption |
| --- | --- | --- | --- | --- |
| `heroLibrary` | 13979361 | 1800 | L1 hero background | “The grand chambers library hall — a painted ceiling, two galleries of walnut bookshelves and a long reading table washed in window light” · Plate L1 |
| (cut-out source) | 6077961 | 2400 → rembg | L4 brass balance scale cut-out | transparent WebP 582 × 624; decorative (`alt=""`, `aria-hidden`) |
| `compareOpen` | 7988747 | 1200 | Voronoi left — open licence | two developers at an open code board |
| `compareExclusive` | 12244843 | 1200 | Voronoi right — exclusive grant | a typed CONTRACT sheet in a vintage typewriter |
| `chamberPlate` | 31488463 | 1200 | Chamber's view paper band | the ornate panelled study; caption `The long study · 14 Verulam Row · Pexels 31488463` |
| `ctaHall` | 37340932 | 1600 | Closing CTA band | tall gothic library windows over bookcases (decorative, `alt=""`) |
| `benchCopyright` | 4015751 | 800 | Copyright bench thumb | vintage camera on newspapers |
| `benchPatent` | 12738910 | 800 | Patent bench thumb | disassembled 50 mm lens |
| `benchMedia` | 15920138 | 800 | Media bench thumb | press-conference microphones |
| `benchAI` | 37730211 | 800 | AI bench thumb | blue-lit server rack |
| `labPlate` | 39148380 | 1200 | Royalty Lab page head | contract being signed with a fountain pen |
| `precedentsPlate` | 4172287 | 1200 | Precedents page head | patent drawing of a modern photo camera |
| `consultPlate` | 7876149 | 1200 | Consult page head | counsel in conversation with two clients |
| `consultDetail` | 3927126 | 800 | Consult checklist aside | leather-bound law reports on a shelf |

**Cut-out recipe.** Source Pexels 6077961 at `w=2400`, thumbnail to 1800 px,
`rembg.remove(..., session=new_session('isnet-general-use'), post_process_mask=True)`,
crop to the alpha bounding box (582 × 624), export WebP quality 90 (49.7 kB) →
`src/assets/kestrel-scales.webp`. No copyrighted Pinterest pin was used. Pexels
licence: free for commercial and non-commercial use, no attribution required.

**Fonts.** Playfair Display (Claus Eggers Sørensen), Spectral (Production Type),
Manrope (Mikhail Sharanda), Space Mono (Colophon Foundry) — all SIL Open Font
Licence 1.1, latin subsets only, self-hosted.

---

## 8. Verification

Harness: `kestrel-verify/verify.mjs` (Playwright + Chromium headless shell;
contexts for 1440 × 900, 390 × 844, 844 × 390; local server `serve.mjs` on port
4421 or `BASE=https://rcxq48.csb.app/` for the live run). **Result: 310 checks
passed, 0 failed** against the live URL (same 310 / 0 against the local production
build). The run is split into 13 independently retried sections that persist
progress to `verify-progress.json`, so a Chromium renderer dropped by the shared
container is re-launched for that section only without losing completed results.
On the live URL the section breakdown was: A sweep 130 · B header/drawer/sound 22
· B2 landscape 5 · B3 desktop nav 7 · C hero 15 · C2 mobile hero + reduced
motion 8 · D chambers 33 · E precedents 26 · E2 mobile flip cards 1 · F royalty
lab 25 · F2 mobile lab 2 · G consult 31 · G2 mobile dialog 5 → **310 / 0**.

| Area | What was checked |
| --- | --- |
| A · Route sweep (4 routes × 3 viewports = 12 loads) | 0 px horizontal overflow (element-level scan ignoring clipped/fixed items), exactly one `<h1>` and one `<main>` with expected text, `document.title` per view, all four self-hosted font families loaded, every `<img>` `complete && naturalWidth > 0`, Pexels `<img>` pinned `&fm=jpg`, 0 app console/page errors, footer 4 route links, burger hidden on desktop / visible on mobile and landscape, header transparent at Chambers top and solid on inner views |
| B · Header / drawer / sound | Drawer closed + `inert` + `aria-hidden="true"` initially; opens on burger (4 links, labels, focus inside, body lock, full-viewport box, `aria-expanded`); Escape closes, unlocks body, returns focus to burger; drawer link navigates to Royalty Lab, closes, scrolls to top, updates title; resize to desktop closes; sound starts off (no prefs), toggles on/off with `aria-pressed`, label, class, `html[data-sound]` and `localStorage['kestrel-sound']`; drawer sound toggle also works |
| B2 · Landscape 844 × 390 | burger visible; drawer opens with 4 links and scrollable panel; clicking Consult navigates and closes; 0 px overflow; 0 app errors |
| B3 · Desktop nav | burger hidden; nav link navigates with active + `aria-current="page"`, header solid, scroll top; second nav works; header transparent → solid after 200 px scroll |
| C · Hero | 4 planes at `-180,-90,40,145` with z-order 1<2<3<4; monolith horizontally centred within 6 px and using backdrop blur; canvas sized to viewport (1440 × 900) and painted; cut-out 582 × 624 with `cutFloat` animation; h1 `KESTREL · LAW` in Playfair Display; stage ≥ viewport; pointer move changes all 4 transforms with L1 drifting opposite to L4 and L4 rotating; scroll shifts L1 upward; two hero CTAs; 4 meta stats |
| C2 · Mobile hero & reduced motion | monolith fits and sits centred at 390 (≤ 6 px); cut-out inside viewport bottom-right; scroll cue fits left of the cut-out; reduced-motion context: media query active, no inline transforms, cut-out animation `none`, canvas still paints a static frame, 0 errors |
| D · Chambers | 4 bench rows in order with names, counts (3·2, 3·2, 3·2, 3·1), loaded thumbnails, links; compare: 20 open cells at seam 50, 40 cells total, seam edges drawn with matching glow lines, no SVG filter, readout 50/50 with edge count, side tags; range 78 → open majority and pct/cell sums = 100 / 40; presets 22 / 50 / 78 and Reset; 4-row table + header; docket 7 rows, 5 tabs, count text; filters 2/2/2/1 with per-cat rows and pressed state; expand → `aria-expanded`, `aria-controls`, stage/counsel/summary text; collapse; tab switch collapses open rows; CTA links; **Media bench → Precedents on Media (3 cards)** then Reset |
| E · Precedents | 12 cards on load + count; chip counts 12 / 3 / 3 / 3 / 3; each category filters to 3 cards with count text and `aria-pressed`; search “FRAND” → Solaris Loom, “voice clone” → Sato; Media + “broadcast” → Lumen Review; nonsense → empty state (0 cards, count, Clear filters) → reset to 12; Reset restores; flip: cover state (not flipped, `aria-pressed=false`, front visible/back hidden), click → `is-flipped` + `aria-pressed=true` + aria-hidden swap + matrix3d(−1…) + Held / Statutory hook / Practice note text + updated `aria-label`; second click flips back; keyboard Enter flips / Space flips back; **0 px clipped** in front/back of all 12 cards at desktop; legend 3 items |
| E2 · Mobile flip cards | all 12 cards fit with **0 px overflow** in both faces at 390 × 844 |
| F · Royalty Lab | defaults (14, sole 1.25×, $600,000, 12.0 %, 70/30) and outputs ($90,000 pool, 15.0 %, $63,000, $27,000, $6,429, $510,000, $90,000) and grant line; step + / − and bounds at 28 and 1 (disabled buttons, singular “1 territory”); exclusivity exclusive 1.60× → 19.2 % / $115,200 and non-exclusive 1.00× → $72,000; gross $1,000,000 → $150,000 / $105,000 / $45,000 / $850,000; rate 20 % → 25.0 % / $250,000; split 85 → $212,500 / $37,500; 4 presets apply with distinct computed styles and Daylight switches to ink on mist; Reset restores defaults + Midnight Court; **Copy term sheet** writes the sheet to the clipboard and confirms in status + button; formula 3 cards + 4 assumptions; 0 errors |
| F2 · Mobile lab | lab fits viewport with no overflow; preset switching works at 390 |
| G · Consult | FAQ 6 items closed; click opens (aria-expanded, aria-controls, region), opening Q2 closes Q1, second click closes, Enter opens Q3; dialog opens modally from CTA (focus name, body lock, `aria-labelledby` title); Escape closes/unlocks/returns focus; format card preselects “Client briefing”; Cancel closes + returns focus; empty submit → 7 errors (`name,email,matter,date,slot,brief,consent`), alert summary, 7 `aria-invalid`, focus name, required marks; typing clears only that field; bad email message; weekend → “Monday to Friday”, yesterday → “tomorrow onward”, +120 weekday → “90 days”, valid weekday accepted and `min` = tomorrow; full valid submit → success panel (form gone, focused) with `KLC-YYYY-NNNN`, name, bench, format, long date + slot, demo note; “Make another request” resets & focuses name; ✕ closes, reopen fresh; backdrop click closes |
| G2 · Mobile dialog | fits 390 × 844 with scrollable panel; no horizontal overflow; empty submit → 7 errors; ✕ closes and unlocks body |
| Assets | 13 unique Pexels requests observed across the run, all `200 image/jpeg` |

**Environment notes.** The shared 4 GB container’s software-rendered headless
Chromium can drop a renderer (`Target crashed` / `pthread_create: Resource
unavailable`) under load; the harness retries launches, re-runs only the affected
section and filters host-origin CodeSandbox messages (`phishing`, CORS/400,
`csb.app`) and the no-device `AudioContext` warning from app errors. First visits
to `*.csb.app` may show CodeSandbox’s one-time “Yes, proceed to preview”
interstitial, which the harness dismisses. While diagnosing the crashes we
removed an SVG `feDropShadow` from the Voronoi seam (replaced by stacked strokes)
and promoted `preserve-3d` only on the active card — both are ship improvements.

**Screenshots (captured from the live `rcxq48.csb.app` in 1440 × 900 tiles,
stitched, host iframe hidden, header hidden after the first tile, filter bar made
static for the Precedents capture):**

- `downloads/kestrel-legal-vue-live.png` — 1440 × 6491, full Chambers view (8 tiles, 4.28 MB)
- `downloads/kestrel-legal-vue-precedents.png` — 1440 × 3647, full Precedents view (5 tiles, 0.93 MB)

---

## 9. 5-minute remix guide for law / consulting / accounting firms

The build is data-driven: names, benches, briefs, docket and FAQ live in five
plain JS files, colours in 14 CSS custom properties, and imagery in one URL map.
To turn it into another firm:

1. **Rename the brand (2 min).** Edit `SiteHeader.vue`, `SiteFooter.vue` and
   `index.html` (`<title>`, meta description, favicon SVG). Replace `KESTREL ·
   LAW`, the brand sub-line, the hero overline/title/standfirst in `HeroStage.vue`,
   the footer address/phone/email, and `SUFFIX` in `App.vue`. The fictional
   chambers details live in: hero meta (12 briefs · 4 practices · 28 licensed · 7
   live matters), chamber's view (`ChambersView.vue`), consult formats
   (`ConsultView.vue`), FAQ (`data/faq.js`), docket (`data/docket.js`).
2. **Swap the palette (1 min).** In `src/styles/base.css`, change
   `--charcoal`, `--mist`, `--crimson`, `--brass` (and their `-2` steps). The
   lab’s four presets are self-contained in `src/styles/royalty.css` under
   `.lab[data-preset="…"]`. If you move away from the crimson/brass story, also
   update `#b45309` (amber text on mist) and the `#D97706` values inside the
   inline SVG marks in the header/footer.
3. **Choose your fonts (1 min).** Open Google Fonts, pick a display serif +
   text serif + sans + mono, build the CSS with
   `kestrel-work/build_fonts.py`-style inlining (latin subsets as WOFF2 data
   URIs), save to `src/assets/fonts.css`, and update `--font-display`,
   `--font-serif`, `--font-sans`, `--font-mono` in `base.css`.
4. **Rewrite the practice (2 min).** `data/benches.js` — four objects (id,
   number, name, short, practice, blurb, detail, photo key). `data/precedents.js`
   — 12 objects (`id, no, category, cite, name, short, question, held, hook,
   note, tags`); categories must stay one of the four `CATEGORIES` ids or add
   your own to `CATEGORIES`, `PrecedentCard.vue`’s `CAT_LABEL` and the CSS
   `[data-cat="…"]` accent rules. `data/docket.js` — 7 matters with
   `category, forum, status (Hearing/Brief/Mediation/Reserved), next, counsel,
   step 1–4, stepLabel, summary, tags`. `data/faq.js` — six Q&A pairs.
   Accounting firms: rename benches to Audit & Assurance, Tax Disputes,
   Advisory, Forensics; replace “Precedents” labels in `useRoute.js`/views with
   “Cases” or “Engagements”. Consulting firms: Strategy, Transactions, Market
   Access, Public Affairs. Royalty Lab inputs (territory count, exclusivity band,
   gross, base rate, split) also suit fee-share models — edit `DEFAULTS` and
   `EXCL` in `RoyaltyLabView.vue`.
5. **Swap photography (1 min).** Replace the 13 URLs in `data/photos.js`
   (`px(id, width)` keeps `&fm=jpg`). For a new cut-out, run `rembg` on a clean
   product/object photo (e.g. a gavel, scales, calculator, compass), export WebP
   to `src/assets/`, update the `import cutUrl` path in `HeroStage.vue`, and
   adjust `.cutout` width/position in `hero.css` if the aspect ratio changes.
6. **Tune the hero copy & meta (30 s).** In `HeroStage.vue` update the overline,
   `<h1>` spans (two words + dot works best), standfirst, CTAs and the four
   `hero-meta` stats; in `ChambersView.vue` update the CTA band headline.
7. **Rebuild, verify, deploy (1 min).** `npm run build` → deploy `dist/` +
   `sandbox.config.json` (`{"template":"static"}`) via the Define API;
   run `kestrel-verify/verify.mjs` against the new local/live URL. The harness
   checks are written against `data-*` hooks and the route/H1/title tables at the
   top of `verify.mjs` — update those three tables when you rename routes or
   titles.

Keep the three habits that make the template hold together: **never** add a
two-column hero (the centred glass monolith over the photo stage is the
architecture), keep **all** photographs pinned `&fm=jpg`, and keep the
**exclusivity band × territory count** arithmetic visible so the calculator never
looks like a black box.

---

## 10. Known limits & notes

- **Fictional content.** Every case, citation (`[YYYY] KLC n`), party, docket
  number, counsel, date, fee and address is invented for the demonstration.
  Nothing on the site is legal advice; the form confirmation says no data leaves
  the page and no lawyer–client relationship is created.
- **No backend.** The consultation form and the term-sheet copy are client-side
  only. Wiring a real endpoint means replacing `submit()` in `ConsultDialog.vue`
  with a `fetch` and handling its errors the same way as field errors.
- **Clipboard fallback.** `Copy term sheet` prefers `navigator.clipboard`; where
  clipboard permissions are absent it falls back to a hidden textarea +
  `document.execCommand('copy')` and reports status either way.
- **Single-page hash router.** Deep links (`/#/precedents`) work on any static
  host; there is no history API server fallback needed. An unknown hash is
  replaced by `#/`.
- **Audio is opt-in.** Nothing plays until the Sound button (header or drawer) is
  pressed; `prefers-reduced-motion` does not mute it, but the browser’s audio
  device requirement applies. In headless Chromium with no audio device the
  context can warn — all calls are guarded.
- **Headless rendering.** The comparator avoids SVG filters; 12 idle flip cards
  stay `transform-style: flat` until hovered/focused/flipped; the HUD loop pauses
  off-screen. These keep software rasterisation light and are why full-page
  stitched captures come out clean.
- **CodeSandbox gate.** First visits to any `*.csb.app` may show “Yes, proceed to
  preview”. The harness and tile-capture scripts click it automatically.

---

## 11. Search keywords, typo aliases & discovery terms

> Dense keyword block for the main site’s search — includes common misspellings and
> adjacent roles. Lower-case on purpose.

kestrel legal, kestrel law, kestrel chambers, kestrel ip, boutique ip chambers,
boutique law chambers, ip media and technology law, ip media technology,
intellectual property chambers, intellectual property law firm, ip law firm, ip
lawyer, ip attorney, ip solicitor, ip barrister, copyright lawyer, copyright
chambers, copyright and licensing, copyright licensing, patent lawyer, patent
chambers, patent attorney, patents and technology, media law, media and
defamation, defamation lawyer, media lawyer, privacy lawyer, technology lawyer,
tech law chambers, ai law, ai rights, ai and data rights, ai lawyer, training
data lawyer, model transparency, model card, voice clone law, performer rights,
open licence, open license, open source licence, open source license, exclusive
licence, exclusive license, exclusive grant, licensing, licence drafting, royalty
split, royalty calculator, royalty simulator, royalty split calculator, royalty
lab, territory count, exclusivity multiplier, exclusivity band, gross revenue,
rights holder split, term sheet, advance ceiling, licence comparator, license
comparator, voronoi, voronoi compare, voronoi crack seam, crack seam compare,
image compare, before after compare, open vs exclusive, legal chambers, law
chambers hub, chambers website, law firm website, law firm template, lawyer
template, lawyer portfolio, attorney portfolio, solicitor portfolio, barrister
portfolio, legal portfolio, legal website template, law website template, legal
hub, case briefs, case brief cards, precedent cards, precedents, case law cards,
flip cards, 3d flip cards, flip case cards, docket, active docket, docket ledger,
live docket, legal docket, case docket, matter ledger, consulting firm website,
consulting website template, consulting firm template, strategy consulting
website, accounting firm website, accounting firm template, accountant website,
cpa firm website, audit firm website, tax dispute lawyer, forensic accounting,
professional services website, professional services template, advisory firm
website, chambers directory, bench register, practice areas, faq accordion,
consultation form, booking dialog, legal consultation form, dialog form
validation, date validation, form validation vue, native dialog element,
cinematic editorial, editorial design, legal editorial, law editorial, magazine
layout, didot style, didone, playfair display, playfair, spectral, manrope, space
mono, editorial typography, film grain, grain overlay, canvas hud, canvas
telemetry, statutory grid, telemetry hud, hairline hud, docket telemetry, scan
line, grid hud, parallax, 3d parallax, 4-plane hero, 4-plane parallax, four
plane hero, hero parallax, pointer tilt, pointer parallax, scroll parallax, glass
monolith, centred glass monolith, centered glass monolith, floating glass
monolith, glassmorphism, backdrop blur glass, frosted glass hero, brass balance
scale, balance scales, scales of justice, justice scales, brass scales cutout,
cutout scale, rembg, background removed, transparent webp, cutout hero, pexels
photo, pexels photography, real photography, real photos, photo hero, library
hall photo, historic library, law library, courthouse, atrium, contract
typewriter, contract signing, patent drawing, press conference microphones,
server rack, law books, deep charcoal, archival mist, crimson, brass, dark
editorial, dark theme, 60-30-10, color system, palette, web audio, audio toggle,
room tone, gavel tap, gavel sound, sound effects ui, vue, vue 3, vue3, vue.js,
vuejs, vue js template, vue 3 template, vue3 template, vue vite, vitejs, vite
template, vue vite template, vue vite portfolio, vue vite law firm, script setup,
`<script setup>`, composition api, sfc, single file component, pinia-free, no
dependencies, hash router, client side routing, static site, static hosting,
codesandbox, csb.app, code sandbox template, deploy static site, single page
application, spa, responsive, mobile responsive, tablet responsive, landscape
responsive, accessible, aria, keyboard accessible, reduced motion, focus
visible, semantic html, templete, template, tempelate, templet, templat, templte,
templayt, temlpate, tempalte, portofolio, portfolo, portfoli, protfolio,
portofilio, portfoloio, portiflio, porfolio, portfoloi, lawfirm, law-firm,
laywer, lawer, lawyer, attorny, attourney, attoney, atorney, solisiter,
soliciter, barrister, chamers, chamber, chmabers, kestral, kestrel, kestral
legal, kesterl, kestel, court, courts, tribunal, copyright law, patent law,
trademark, ip licensing, media law, defamation, confidence, injunction,
pre-publication, right of publicity, passing off, fair dealing, fair use, text and
data mining, generative ai, training data, model card, voice cloning, frand, sep,
standard essential patent, epo, ukipo, cdpa, patents act 1977, 17 usc, berne,
trips, dsa, hra, legal tech, legal design, law tech, chambers of counsel, virtual
chambers, counsel website, abogado, derecho, propiedad intelectual, bufete,
tribunal, avocat, droit, propriété intellectuelle, cabinet d avocats, 律师事务所,
知识产权, 律师, 法律, 特許, 弁護士, 法律事務所, 著作権, 법률, 변호사, 지식재산권,
law firm website template vue, lawyer portfolio vue template, attorney website
vue 3, ip chambers website template, royalty calculator template, legal case brief
flip cards, law firm landing page vue, cinematic law firm website, boutique law
firm design, ip law chambers demo, royalty split simulator vue, kestrel legal vue
template, law chambers vue 3 template, ip attorney website template, copyright
lawyer website template, media lawyer website template, patent attorney website
template, consulting firm vue template, accounting firm vue template.

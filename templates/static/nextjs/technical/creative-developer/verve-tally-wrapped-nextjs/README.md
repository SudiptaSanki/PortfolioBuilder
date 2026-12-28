# Verve & Tally — Year-End Creative Studio & Wrapped Recap Agency (Next.js 15)

A four-route **Year-End Creative Studio & Wrapped Recap Agency** website template — **Verve & Tally**, *Year-End
Creative Studio & Wrapped Recap Agency* — built as a **Next.js 15 App Router** project with `output: 'export'` and
delivered as a static CodeSandbox bundle. Real, copyright-free **Pexels** photography leads from an **asymmetric bento
mosaic hero** (5 interlocking tiles) whose main stage tile is a **4-plane real-photo 3D depth stage** with a `rembg`
(`isnet-general-use`) transparent **vintage Heuer chronograph stopwatch** cut-out. The home page also carries a
**velocity-stretch kinetic ledger** (rows stretch along Y with scroll speed, inspired by Codrops' Nov 2025 velocity
stretch), a staggered **Recent Wraps** editorial trio, a 4-step **process stepper**, a **Lab teaser**, and a
closing emerald **CTA band**. The rest of the template ships **12 3D-flip Year-End Wrapped case-study cards** with
category Segmented Control, search and empty state (`/recaps`), an interactive **Year-End Impact & Velocity Lab**
with 4 sliders, 4 formats, 3 launch windows, 4 stage-lighting presets, a live share-velocity curve and a 4-week
sprint stepper (`/recap-lab`), and a date-validated native **`<dialog>`** wrap-kickoff booking flow with a 6-item
FAQ accordion (`/booking`). A mobile **bottom sheet** menu, a **toast** stack, and opt-in **Web Audio** chime round
out the Core 20 UI set.

- **Live:** https://wcpwmx.csb.app/
- **Editor:** https://codesandbox.io/s/wcpwmx
- **Routes (static files):** `/` · `/recaps.html` · `/recap-lab.html` · `/booking.html`
- **Source:** `templates/verve-tally-wrapped-nextjs/`
- **Stack:** Next.js **15.5.31** (App Router, React **19.1.1**) — no UI library, no router library, no CSS framework
- **Build:** `npm install && npm run build` → `out/` (static export, then deployed as `{"template":"static"}` through
  the CodeSandbox Define API; both cut-outs are inlined as data URIs at deploy time)
- **Screenshots (captured from the live `csb.app` URL):**
  - `downloads/verve-tally-wrapped-nextjs-live.png` (1440 × 4524, full home page)
  - `downloads/verve-tally-wrapped-nextjs-recaps.png` (1440 × 3012, full Recaps archive)
- **Harness:** `vervetally-verify/verify.mjs` — **319 checks passed, 0 failed** across three viewports on the live URL
  (`desktop 89/89`, `mobile 92/92`, `landscape 92/92`, plus `46/46` reduced-motion checks in a dedicated
  `prefers-reduced-motion: reduce` context), **0 app console/page errors**, **all images loaded** per route
  (`home 7/7`, `recaps 12/12`, `recap-lab 0`, `booking 2/2`), **0px horizontal overflow** on all four routes at
  1440×900, 390×844 and 844×390 (plus reduced motion)
- **Deploy script:** `vervetally-verify/deploy.py` (flattens `/recaps/` → `/recaps.html`, `/recap-lab/` →
  `/recap-lab.html`, `/booking/` → `/booking.html`; inlines both `.webp` cut-outs as `data:` URIs; 26 files,
  1,588,846 chars)
- **Archive:** **no zip archive** (per brief). `node_modules/`, `.next/` and `out/` are build artifacts and are
  excluded from any future master archive.

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Verve & Tally** — Year-End Creative Studio & Wrapped Recap Agency |
| **Fiction** | Rua da Boavista 88, 1200-068 Lisbon, Portugal · +351 21 555 0126 · hello@verveandtally.studio · Est. 2019 |
| **Founders (fictional)** | Mara Velloso & Jonas Tally |
| **Positioning** | A studio that turns twelve months of brand, creator and team data into year-end **Wrapped** recaps: stories, data films, microsites and live decks — shipped in a nine-day sprint |
| **Era / genre** | Contemporary year-end editorial studio with a nocturnal Obsidian look: Ice paper panels, emerald signals, amber tallies, oversized Familjen Grotesk display numerals, mono telemetry |
| **Sector** | Year-end recap agency · data storytelling · seasonal campaigns · creative studio |
| **Routes** | 4 App Router routes: `/` Studio · `/recaps` Wrap Archive · `/recap-lab` Impact & Velocity Lab · `/booking` Kickoff Booking & FAQ (exported as `index.html`, `recaps/index.html`, `recap-lab/index.html`, `booking/index.html`) |
| **Hero architecture** | **Asymmetric Bento Mosaic Hero** — 5 interlocking tiles above the fold: main **4-Plane Real-Photo 3D Stage** (cols 1–8, rows 1–2) · Ice headline tile (cols 9–12, row 1) · emerald CTA tile (cols 9–10, row 2) · countdown telemetry tile (cols 11–12, row 2) · full-width ticker strip (row 3). **No two-column left-text / right-image split** |
| **Hero foreground cut-out** | `rembg` (`isnet-general-use`) alpha cut-out of a real Pexels **vintage Heuer mechanical stopwatch** — 789 × 815 WebP, ~79 kB (`public/verve-chronograph-cut.webp`), pointer tilt + scroll parallax at Z **+150 px** with a dashed emerald orbit ring and amber rim glow |
| **Second cut-out** | `rembg` cut-out of a Pexels **neon red stopwatch dial** — 467 × 541 WebP, ~33 kB (`public/verve-timer-cut.webp`), tucked into the dark booking sidebar |
| **Palette** | **Obsidian `#0B0F17`** (60 %) · **Ice `#F1F5F9`** (30 %) · **Emerald `#10B981` + Amber `#F59E0B`** (10 % accents) — no warm cream, no terracotta. Deepened `#047857` for emerald text on light panels; `#04291F` for ink on the emerald CTA band |
| **Type** | **Familjen Grotesk** (variable 400–700, regular + italic — Swedish editorial grotesque for display and body) · **Commit Mono** (400 / 700 — ledger figures, countdown, lab telemetry, refs) |
| **Fonts** | All self-hosted as WOFF2 data URIs in `app/fonts.css` (~110 kB, 4 Latin-subset faces), **zero Google Fonts CDN requests** |
| **Photography** | 17 distinct Pexels photo IDs: **15 rendered photographs** + **2 cut-out sources**, 21 `<img>` elements across the four routes (`home 7`, `recaps 12`, `recap-lab 0`, `booking 2`); every URL pinned to JPEG with `&fm=jpg&w=800–1600`; all verified HTTP 200 and `complete && naturalWidth > 0` on the live URL |
| **Audio** | **Opt-in Web Audio** (off by default): quiet studio room tone (filtered brown air + A2–E3–A3 pad with slow LFO), a faint tally chime every 7.5 s, and UI voices — tick (tabs), ping (sliders), flip swish (cards), E–B–E chime (booking / preset). Exactly one `AudioContext` is created on enable and closed on disable or unmount |
| **Motion** | Pointer-tilt + scroll-parallax 4-plane hero stage, scroll-velocity ledger stretch (rAF, IntersectionObserver-gated), CSS marquee ticker, 3D card flips, countdown + live tally odometer, SVG share-velocity curve, toast slide-in, bottom-sheet slide-up — all disabled or neutralised under `prefers-reduced-motion` |

### The four routes at a glance

| Route | File in `out/` | What it holds |
| --- | --- | --- |
| `/` | `index.html` (chronograph cut-out inlined on deploy) | **Asymmetric Bento Mosaic Hero** with 4-plane photo stage, Ice headline tile, emerald CTA tile, live countdown + tally telemetry, facts ticker · **velocity-stretch kinetic ledger** (7 rows) · **Recent Wraps** staggered trio · **4-step process stepper** (Audit → Storyboard → Build → Launch) with studio plate · **Lab teaser** · emerald CTA band |
| `/recaps` | `recaps.html` | Page head with 5-stat strip · **Segmented Control** (All 12 / Brand 4 / Creator 3 / Team 2 / Venue 3) with arrow-key support · search field with clear + live count · **12 3D-flip Year-End Wrapped case-study cards** (photo front → obsidian back with summary, 3 stats, deliverable chips, client quote, palette dots) · empty state with reset · kickoff CTA band |
| `/recap-lab` | `recap-lab.html` | **Year-End Impact & Velocity Lab**: 4-format Segmented Control (Story / Film / Microsite / Live deck) · 4 Range Sliders (audience 1k–1M, engagement 1–25 %, chapters 3–12, data depth 1–36 months) · 3-window Segmented Control (7 / 30 / 90 days) · 4 lighting presets (Obsidian Night / Emerald Signal / Amber Hour / Ice Daylight) that re-skin the whole lab through CSS custom properties and fire a toast · 4 output cards (reach, peak shares/day, impact index, sprint length) · live SVG share-velocity curve with peak-day marker · 4-week sprint Stepper · auto-written brief with **Copy brief** and **Send this brief to the studio** (pre-fills the booking dialog) |
| `/booking` | `booking.html` | Kickoff page: four-question agenda, next-slot list, studio plate, animated neon-timer cut-out · **Open the booking form** button → native **`<dialog>`** with name, email, brand, format Segmented Control, date input (Mon–Fri, tomorrow → +60 days, closed 24 Dec–1 Jan), time-slot Segmented Control, notes; inline validation, `VT-26-XXXXX` confirmation view, toast on Done, backdrop/Esc/X close · **6-item FAQ accordion** (single-open) · kickoff CTA band |

---

## 2. The Asymmetric Bento Mosaic Hero

The hero is a 12-column CSS grid (`.hero__bento`) with three rows
(`minmax(330px, 1fr) 232px 60px`, min-height `min(762px, calc(100vh - 104px))`) and five tiles:

1. **`tile--stage`** — cols 1–8, rows 1–2 — the 3D stage (below).
2. **`tile--headline`** — cols 9–12, row 1 — Ice `#F1F5F9` panel: kicker, **“Your year, *tallied* with verve.”**
   (italic emerald on “tallied”), short paragraph, links to `/recaps/` and `/recap-lab/`.
3. **`tile--cta`** — cols 9–10, row 2 — full-tile emerald `<button>`: live pulse + “2026 season · 4 slots left”,
   “Book a wrap kickoff ↗” with rotating arrow disc, reassurance line. Opens the `<dialog>` booking flow.
4. **`tile--telemetry`** — cols 11–12, row 2 — Obsidian card with a live countdown (days / hrs / min / sec in
   tabular Commit Mono to 1 Jan 2027 00:00 UTC, emerald for h/m, amber for s) and “31 Dec · 23:59 WET · Lisbon”.
5. **`tile--ticker`** — cols 1–12, row 3 — full-width marquee strip (“2026 WRAP SEASON OPEN ✦ 62 WRAPS SHIPPED ✦
   41 BRANDS & TEAMS ✦ 4.8× AVG SHARE LIFT ✦ 9-DAY SPRINT ✦ LISBON · REMOTE ✦ NOW BOOKING KICKOFFS”).

### The 4-plane real-photo 3D stage

` .tile--stage` sets `perspective: 1400px`; `.stage__plane` sets `transform-style: preserve-3d`. Four layers sit at
different Z depths and move together with pointer (`--mx`, `--my`, −1…1) and scroll (`--sc` px, clamped to 900):

| Layer | Selector | Z depth | Transform (pointer / scroll) | Content |
| --- | --- | --- | --- | --- |
| L1 photo | `.stage__photo-wrap` | **−190 px**, scale 1.34 | `−12 px / −9 px` + `−0.035 × scroll` | Pexels **#5156622** — amber confetti burst over a night crowd (1600 w), brightness 0.78, saturation 1.06 |
| L2 atmosphere | `.stage__atmo` | **−90 px**, scale 1.1 | `−5 px / −4 px` + `−0.015 × scroll` | emerald radial glow bottom-left, amber radial glow top-right, dark directional beam, SVG-noise grain |
| L3 display type | `.stage__type` | **+40 px** | `+7 px / +5 px` + `+0.02 × scroll` | pill “Verve & Tally — wrap studio”, **2026** (clamp 70→126 px, −0.045 em), **WRAPPED** (amber, 0.16 em tracking) |
| L4 cut-out | `.stage__cut-wrap` | **+150 px** | `+16 px / +11 px` + `+0.045 × scroll` | `rembg` **Heuer stopwatch** (789 × 815 WebP) with dashed orbit ring, amber glow, 7.5 s float (`rotate −4° → −1°`, `translateY −12 px`) |

Fixed HUD layer: top-left “● Wrap season · 2026” pill (pulsing emerald dot), top-right live tally odometer
(`48,204,118` → increments every 2.4 s, “moments tallied this week”), bottom-left tagline “Twelve months in. One
thing worth sharing.” Under `prefers-reduced-motion`, the pointer/scroll handlers return early and the float
animation is disabled.

### Responsive behaviour

- **≤ 1100 px:** grid collapses to 2 columns — stage spans both columns at `clamp(340px, 60vw, 520px)`; headline
  spans both; CTA and telemetry sit side by side; ticker spans both.
- **≤ 640 px:** single column — stage 400 px tall with a 72 px “2026”, 47 %-wide cut-out, tagline hidden, headline
  panel, full-width CTA, full-width telemetry, ticker.
- Tested at **1440×900**, **390×844** and **844×390** with 0 px horizontal overflow.

---

## 3. Velocity-stretch kinetic ledger (Codrops Nov 2025 inspiration)

The **ledger** section (*“A wrap is just a year, told in the right order.”*) renders seven count rows — `01 JAN—FEB
Naming the year`, `02 MAR—APR The data dig`, `03 MAY—JUN Mid-year pulse`, `04 JUL—AUG Storyboard in motion`,
`05 SEP The tally salon`, `06 OCT—NOV Build week`, `07 DEC Wrap season` — each with a note and an amber tally
(`04 briefs`, `214 sources`, `12,480 moments`, `46 scenes`, `03 reviews`, `09 launches`, `4.8M shares`).

The motion follows the **velocity-based stretch shader** from Codrops' 27 Nov 2025 article *“Letting the Creative
Process Shape a WebGL Portfolio”* (Roman Jean-Elie), rebuilt in pure DOM + CSS custom properties with no GSAP or
Three.js:

- `requestAnimationFrame` reads `window.scrollY` each frame; `raw = min(1, |Δy| / 26)`;
  `sv = sv × 0.84 + raw × 0.16` (exponential decay so rows ease out when scrolling stops).
- Each row gets an envelope by distance from viewport centre (`env = cos(clamp(|centre − vh/2| / (vh × 0.62)) × π/2)`),
  then `--st = sv × env`, written to the row element.
- CSS turns `--st` into `translateX(8px × st) scale(1 + 0.04 st, 1 + 0.16 st)`, extra letter-spacing
  (`+0.012 em × st`), an emerald highlight sweep at `opacity = 0.9 × st`, and a −6 px tally nudge.
- A header **velocity meter** shows `v 0.00` + a gradient fill bar (`scaleX(vel)`), driven from the same loop.
- The loop is gated by an `IntersectionObserver` (stops writing when the ledger is off-screen) and skipped entirely
  under `prefers-reduced-motion` (verified: `data-vel` stays `0`, `--st` stays `0`).

---

## 4. Component inventory (Core 20 UI + Year-End Wrapped)

| Component | Where it lives | Behaviour verified live |
| --- | --- | --- |
| **Asymmetric Bento Mosaic Hero** | `HeroBento.jsx` (home) | 5 tiles, 4-plane stage, pointer/scroll parallax, live countdown, odometer, marquee |
| **Velocity-stretch ledger** | `VelocityLedger.jsx` (home) | `data-vel` > 0.15 on fast scroll, row `--st` > 0.08 near centre, eases below 0.08 after 1.9 s; static under reduced motion |
| **Segmented Control** | `RecapGrid.jsx` (recaps filter), `RecapLab.jsx` (format & window), `BookingProvider.jsx` (format & slot) | `role="radiogroup"` + `aria-checked`; arrow-key navigation on the recaps filter; counts change 12 → 4 → 3 → 3 → 2 → 12 |
| **Stepper** | `ProcessStepper.jsx` (home, 4 steps) and `RecapLab.jsx` (4-week sprint pills) | tab click, Next, Prev, wrap-around, `aria-selected` sync, arrow keys |
| **Range Slider** | `RecapLab.jsx` (audience, engagement, chapters, depth) | Keyboard `End`/`Home` moves values; reach, peak, impact, curve and brief all recalculate |
| **Accordion** | `FaqAccordion.jsx` (booking page, 6 items) | Single-open; `aria-expanded`; item 1 opens and closes item 0; toggle closed |
| **Toast** | `ToastProvider.jsx` | Stack of max 3, auto-dismiss 3.8 s, dismiss button, `role="status"` `aria-live="polite"`; fires on lab preset, copy brief, lab → booking, booking Done |
| **Bottom Sheet / Drawer** | `BottomSheet.jsx` (mobile menu, portalled to `body`) | Opens ≤ 1024 px; 4 links + CTA + sound toggle; Escape, scrim click, link click, sheet-book close it; focus moves to close button; body scroll locked; focus trap on Tab |
| **native `<dialog>` booking** | `BookingProvider.jsx` | `showModal()`, validation, confirmation `VT-26-XXXXX`, Esc / X / backdrop / Done close paths, form reset after confirmation |
| **12 3D-flip case-study cards** | `RecapGrid.jsx` (recaps) | `rotateY(180deg)` with `preserve-3d` + `backface-visibility: hidden`; click and Enter/Space toggle; `aria-pressed`; flip counter; reduced motion flips instantly |
| **Year-End Impact & Velocity Lab** | `RecapLab.jsx` (lab) | See §5 |
| **Opt-in Web Audio chime** | `AudioProvider.jsx` | `created` / `closed` counters: 1 context per enable, closed on disable; zero contexts when off |
| **Search + empty state** | `RecapGrid.jsx` | “microsite” → 4 cards; “zzzz” → empty state; Clear filters restores 12 |
| **Countdown + odometer** | `HeroBento.jsx` | Seconds tick; tally increments every 2.4 s |
| **Header + sticky skip link** | `SiteHeader.jsx`, layout | Active link by pathname; `Book a kickoff` opens dialog from every page |
| **Sticky footer** | `CtaBand.jsx` (`SiteFooter`) | Brand, nav, studio details, back-to-top |

### 12 Year-End Wrapped case studies (all fictional, all real photos)

| # | Client | Category | Year · Format | Hook | Big stat | Photo (Pexels ID) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Meridian Coffee** | Brand | 2026 · Story | “A year of first pours.” | 1.2M cups poured | 15635933 |
| 2 | **North Loop Run Club** | Team | 2026 · Film | “8,412 km, one crew.” | 8,412 km | 34180183 |
| 3 | **Palma Records** | Creator | 2026 · Microsite | “12 months on repeat.” | 3.1M streams tallied | 7803550 |
| 4 | **Studio Nara** | Creator | 2026 · Film | “The year in off-cuts.” | 86 reels shipped | 36287813 |
| 5 | **Harbor & Hearth** | Venue | 2025 · Microsite | “12 rooms, 1,000 nights.” | 1,014 nights hosted | 26970304 |
| 6 | **Kindling Books** | Brand | 2025 · Story | “218,000 pages turned.” | 218k pages turned | 20449691 |
| 7 | **Field Notes FC** | Team | 2026 · Live deck | “Matchday, tallied.” | 38 matchdays | 39470725 |
| 8 | **Slow Sunday Market** | Venue | 2025 · Story | “52 markets, one city.” | 52 Sundays | 38623515 |
| 9 | **Ostra Oyster Bar** | Venue | 2026 · Microsite | “A year shucked.” | 96,400 oysters shucked | 18294725 |
| 10 | **Fjord Fitness** | Brand | 2026 · Film | “1.8 million reps.” | 1.8M reps logged | 32085385 |
| 11 | **Atlas Air** | Brand | 2025 · Story | “Boarded, by the numbers.” | 4.2M passengers | 33337075 |
| 12 | **Moss & Marrow** | Creator | 2026 · Microsite | “A year of good growth.” | 11,208 plants rehomed | 31995176 |

Each card front: photo, category/year/format chips, client, hook, big stat, “Flip for the numbers ↻”. Back:
client + format/year, 2-sentence summary, 3 stat tiles, 3 deliverable chips, amber-bordered client quote, 3 palette
dots, “Back to cover ↺”.

Other photos: home process plate **#6281724** (studio brainstorm), lab-teaser plate **#39219950** (sticky-note wall),
hero **#5156622** (confetti crowd), cut-out sources **#19730401** (Heuer stopwatch) and **#8113753** (neon timer).

---

## 5. Year-End Impact & Velocity Lab — model & formulas

Inputs: format `f` (Story 1.00 / Film 1.18 / Microsite 1.32 / Live deck 0.88; base sprint 3 / 4 / 4 / 2 weeks),
audience `A` (14 log-ish buckets 1k → 1M), engagement `E` (1–25 %), chapters `C` (3–12), data depth `D` (1–36 months),
launch window `W` (7 / 30 / 90 days; divisor `k` = 4.2 / 9.5 / 17.5).

```
reach   = A × (1 + E/100 × 2.4) × f.mult × (0.72 + C×0.035) × (0.82 + min(D,24)/24 × 0.22)
peak    = reach × 0.142 / W.k × (0.8 + C×0.03)        (peak shares per day)
impact  = clamp(round(18 + E×2.1 + f.mult×14 + C×2 + log10(A)×3.8), 12, 98)
weeks   = f.weeks + (C > 9 ? 1 : 0)
shares  = reach × 0.36
engaged = A × E/100
```

Defaults (Story · 100k · 8 % · 8 chapters · 12 months · 30-day): **reach 111k · peak 1.7k/day · impact 84/100 ·
3-week sprint**. The **share-velocity curve** is 48 samples of a gamma-like pulse
`v(t) = (t + 0.02)^a · e^(−b·t)` with `a = 1.55 + 0.05C` and `b = 3.9 / 2.8 / 2.05` for 7/30/90-day windows
(−0.15 for Film); cumulative shares are normalised into an SVG area + line with a dashed peak-day marker.
Every change updates the **brief** string (`Wrap brief — Film (60s data film) · …`) and the chart’s
`data-reach`, `data-peak`, `data-impact` attributes.

Stage lighting presets re-skin the whole lab through CSS custom properties:

| Preset | Background | Accent | Accent 2 | Text |
| --- | --- | --- | --- | --- |
| Obsidian Night (default) | `#0E1522` | `#34D399` | `#F59E0B` | `#F1F5F9` |
| Emerald Signal | `#062A20` | `#34D399` | `#FDE68A` | `#ECFDF5` |
| Amber Hour | `#1B1305` | `#F59E0B` | `#34D399` | `#FFF7E6` |
| Ice Daylight | `#F1F5F9` | `#047857` | `#B45309` | `#0B0F17` |

**Send this brief to the studio** opens the booking `<dialog>` with the format preselected and the brief in the
notes field. **Copy brief** uses `navigator.clipboard` with a `textarea` + `execCommand('copy')` fallback.

---

## 6. Booking `<dialog>` rules

- **Fields:** name, work email, brand/project, format (Segmented), kickoff date (native date input), slot
  (09:00 / 11:30 / 15:00 WET), notes.
- **Validation (client-side, `noValidate`, inline errors):**
  - name ≥ 2 chars · email regex · brand ≥ 2 chars
  - date must exist; be **tomorrow → +60 days**; fall **Mon–Fri**; and avoid the **24 Dec – 1 Jan** studio closure.
  - Errors: “Kickoffs start tomorrow…”, “Kickoffs open up to 60 days ahead.”, “Kickoff calls run Monday to Friday.”,
    “The studio is closed 24 Dec – 1 Jan. Pick 2 Jan or later.”
- **Confirmation view:** emerald check stamp, reference `VT-26-XXXXX` in amber Commit Mono, lead line, “When /
  Format / Reply to” grid, reply note, **Book another** (resets fields) and **Done** (closes + fires the
  “Kickoff held — VT-26-…” toast). Reopening after a confirmed flow shows a fresh empty form.
- **Close paths:** X button, Escape (`cancel` → `preventDefault` + close), backdrop click, Done.
- **Note:** the date maths runs in the browser against the visitor’s “today”; the live verification picks its test
  dates dynamically (yesterday, next Saturday, next 24–31 Dec weekday, next valid weekday).

---

## 7. Cross-profession remix guide — what you can do with this template

The template is a studio-agency shell with a year-end recap engine. Swap the copy, photos and data and it fits:

| Profession / business | Reuse the bento hero as | Reuse the 12 flip cards as | Reuse the Lab as | Reuse the dialog as |
| --- | --- | --- | --- | --- |
| **Year-end / Wrapped agency (default)** | Wrap-season pitch with live countdown | 12 client case studies | Impact & Velocity estimate | Wrap kickoff booking |
| **Brand / marketing agency** | “Campaign of the year” mosaic | 12 campaign case studies | Campaign reach & share-velocity estimator | Strategy call booking |
| **SaaS / product analytics** | “Your year in product” dashboard mosaic | 12 customer stories with metrics | ROI / adoption impact modeller | Demo request |
| **Coffee shop / restaurant / bar** | “A year of first pours” with photo + cut-out | 12 monthly menu/guest highlights | Revenue & visit forecast sliders | Table / event booking |
| **Gym / run club / sports team** | “1.8M reps” or “8,412 km” stage | 12 member milestones / matchdays | Training-load & season impact model | Trial / membership kickoff |
| **Hotel / venue / museum** | “1,014 nights” countdown mosaic | 12 rooms, shows, exhibitions or seasons | Occupancy & event impact estimator | Site visit / venue hire |
| **Bookstore / record shop / plant shop** | “218k pages turned” / “11k plants” | 12 staff picks, releases or workshops | Loyalty & community impact model | Workshop / event slot |
| **Doctor / clinic / dentist** | “Your health year in review” | 12 treatment or patient-journey cards | Dosage / outcome impact calculator | Consultation booking (add weekday rules) |
| **Professor / university course** | “Semester wrapped” mosaic | 12 lectures or papers (flip for metrics) | Grade-distribution / impact lab | Office-hours booking |
| **Freelancer / creator portfolio** | “My year in work” hero | 12 projects with before/after stats | Rate & reach estimator | Project enquiry |
| **E-commerce / DTC brand** | “A year of orders” stage | 12 product drops with sales stats | Bundle / LTV calculator | Wholesale / partnership call |
| **Airline / travel / mobility** | “4.2M passengers” mosaic | 12 routes or journeys | Load-factor / reach forecast | Group booking |

**Easy swaps**

1. **Brand tokens** — all colours live in `app/styles/globals.css` `:root` (`--obsidian`, `--ice`, `--emerald`,
   `--amber`, `--emerald-deep`); the lab presets are in `app/styles/lab.css`.
2. **Copy & data** — `app/lib/data.js` holds `BRAND`, `TICKER`, `LEDGER` (7 rows), `STEPS` (4), `RECAPS` (12),
   `FAQ` (6), `FORMATS`, `WINDOWS`, `PRESETS`, `AUD_SIZES`, `SPRINT_STEPS`.
3. **Photography** — every card uses `px(photoId, width)`; swap the Pexels ID (or your own URL) and update `alt`.
4. **Cut-outs** — replace `public/verve-chronograph-cut.webp` / `verve-timer-cut.webp` with any transparent
   `rembg` WebP/PNG; the deploy script inlines any file listed in `CUTS`.
5. **Routes & labels** — `NAV` in `data.js` + folder names under `app/`; update `ROUTES` in `deploy.py`.
6. **Booking rules** — `validateBooking()` in `app/components/BookingProvider.jsx` (weekday range, blackout months,
   slot list) and `SLOTS`.
7. **Lab model** — the `model` memo in `app/components/RecapLab.jsx` (reach, peak, impact, curve `a`/`b`).

**What is wired and ready:** all fonts self-hosted (no CDN), no API keys, no third-party scripts, opt-in audio,
`prefers-reduced-motion` support, keyboard-operable segmented controls, stepper, sliders, accordion, flip cards,
bottom sheet and dialog, route flattening for static hosting.

---

## 8. File map

```
templates/verve-tally-wrapped-nextjs/
├── app/
│   ├── layout.js                 # fonts + 4 CSS bundles, AudioProvider → ToastProvider → BookingProvider, header/footer
│   ├── fonts.css                 # Familjen Grotesk (var 400–700 + italic) + Commit Mono 400/700 as WOFF2 data URIs
│   ├── page.js                   # Home: HeroBento, VelocityLedger, Recent Wraps, ProcessStepper, LabTeaser, CtaBand
│   ├── recaps/page.js            # Wrap Archive page head (5 stats) + RecapGrid + CtaBand
│   ├── recap-lab/page.js         # Lab page head + RecapLab + CtaBand
│   ├── booking/page.js           # Kickoff page (agenda, slots, photo, neon timer) + FaqAccordion + CtaBand
│   ├── lib/data.js               # all content: brand, ledger, steps, 12 recaps, FAQ, lab config
│   ├── components/
│   │   ├── HeroBento.jsx         # 5-tile bento, 4-plane stage, countdown, odometer, ticker
│   │   ├── VelocityLedger.jsx    # scroll-velocity stretch ledger + meter
│   │   ├── ProcessStepper.jsx    # 4-step tab/stepper with studio photo
│   │   ├── FaqAccordion.jsx      # 6-item single-open accordion
│   │   ├── RecapGrid.jsx         # segmented filter, search, empty state, 12 3D flip cards
│   │   ├── RecapLab.jsx          # Impact & Velocity Lab (sliders, SVG curve, presets, sprint stepper, brief)
│   │   ├── BookingOpenButton.jsx # "Open the booking form" trigger
│   │   ├── BookingProvider.jsx   # context + native <dialog> booking form & confirmation
│   │   ├── ToastProvider.jsx     # toast stack
│   │   ├── BottomSheet.jsx       # mobile menu bottom sheet (portal)
│   │   ├── SiteHeader.jsx        # sticky header, nav, sound toggle, CTA, hamburger
│   │   ├── CtaBand.jsx           # CtaBand + SiteFooter
│   │   └── AudioProvider.jsx     # opt-in Web Audio (room tone + UI voices)
│   └── styles/
│       ├── globals.css           # tokens, header, footer, buttons, chips, segmented, toast, sheet, reduced motion
│       ├── home.css              # bento hero, ledger, featured, process, lab teaser, CTA band
│       ├── recaps.css            # page heads, filter bar, search, 3D flip cards, empty state
│       ├── lab.css               # lab layout, sliders, presets, SVG chart, sprint stepper, brief card
│       └── booking.css           # booking page, FAQ accordion, <dialog> form + confirmation
├── public/
│   ├── verve-chronograph-cut.webp  # rembg Heuer stopwatch (789×815, 78.8 kB)
│   └── verve-timer-cut.webp        # rembg neon timer dial (467×541, 33.4 kB)
├── next.config.mjs               # output: 'export', trailingSlash: true, images.unoptimized
├── sandbox.config.json           # {"template":"static"}
├── package.json                  # next 15.5.31, react 19.1.1, react-dom 19.1.1
└── README.md
```

Verification & deploy live in `/workspace/vervetally-verify/`:
`verify.mjs` (Playwright), `deploy.py`, `deploy.json`, `live-tiles.mjs` + `stitch.py` (live screenshots),
`run.sh`, `serve.mjs`, `verify-{desktop,mobile,landscape,desktop-reduced}.json`, and `shots/`.

---

## 9. Live verification evidence (https://wcpwmx.csb.app/)

| Run | Viewport | Checks passed | Failed | Overflow | Images | App errors |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop | 1440 × 900 | **89 / 89** | 0 | 0 px on all 4 routes | home 7/7 · recaps 12/12 · booking 2/2 | 0 |
| Mobile | 390 × 844 | **92 / 92** | 0 | 0 px on all 4 routes | home 7/7 · recaps 12/12 · booking 2/2 | 0 |
| Landscape | 844 × 390 | **92 / 92** | 0 | 0 px on all 4 routes | home 7/7 · recaps 12/12 · booking 2/2 | 0 |
| Desktop, `prefers-reduced-motion: reduce` | 1440 × 900 | **46 / 46** | 0 | 0 px on all 4 routes | home 7/7 · recaps 12/12 · booking 2/2 | 0 |
| **Total** | | **319 / 319** | **0** | | | |

What the harness clicked through on the live URL: hero countdown tick, odometer increment, pointer parallax,
velocity ledger stretch + settle (and static under reduced motion), process stepper (tabs/next/prev/wrap), header
CTA → dialog → close, CTA band → dialog → Escape, header nav → recaps, mobile bottom sheet (open, Escape, scrim,
link navigation, sheet CTA), segmented filters (Brand 4 / Creator 3 / Venue 3 / Team 2 / All 12), search
(“microsite” 4, “zzzz” empty state, clear → 12), card flip by click and Enter with counter, all 4 lab sliders via
keyboard, format and window segmented controls, 4 lighting presets + toast dismiss, lab sprint stepper, copy brief
toast, lab → booking prefill (brief + Film), FAQ accordion, empty-submit errors, invalid email, past date, weekend
date, 24 Dec–1 Jan blackout, valid date + Microsite + 15:00 → `VT-26-XXXXX` confirmation, Done → toast + reset,
Book another, backdrop click close, Escape close, and the audio toggle (1 context created / closed per enable, 2
after re-enable).

Raw console noise on `csb.app` is limited to CodeSandbox's own preview host (the one-time “Yes, proceed to preview”
gate and blocked `/api/v1/sandboxes/wcpwmx/phishing` CORS calls); the harness filters those host-origin messages
and asserts **zero app console/page errors** per run.

---

## 10. Search & typo alias block (for marketplace indexing)

**Primary keywords:**
Verve & Tally, Verve and Tally, year-end creative studio, wrapped recap agency, Year-End Wrapped, Spotify Wrapped
style recap, year in review website, annual recap template, year-end campaign microsite, data storytelling studio,
recap microsite, data film, live deck, year-end wrap season, Next.js 15 template, Next.js App Router static export,
React 19 template, bento mosaic hero, asymmetric bento grid, 4-plane parallax hero, real-photo 3D depth, transparent
cutout hero, rembg cutout, chronograph cutout, stopwatch cutout, 3D flip cards, flip card case studies, velocity
scroll text stretch, kinetic ledger, scroll-velocity typography, Codrops Nov 2025 inspired, Segmented Control, Stepper,
Range Slider, Accordion, Toast, Bottom Sheet, Drawer, native dialog booking, date validation, Web Audio chime,
opt-in sound, self-hosted WOFF2, Familjen Grotesk, Commit Mono, Obsidian #0B0F17, Ice #F1F5F9, Emerald #10B981,
Amber #F59E0B, core 20 UI, CodeSandbox static deployment, csb.app, prefers-reduced-motion, accessible components.

**Profession & use-case aliases:**
wrapped agency template, recap agency website, creative studio portfolio, year-end report website, year in numbers,
annual report microsite, yearly recap, brand wrapped, team wrapped, creator wrapped, venue wrapped, coffee shop wrapped,
run club wrapped, record label wrapped, film studio wrapped, hotel wrapped, bookstore wrapped, football club wrapped,
farmers market wrapped, oyster bar wrapped, gym wrapped, airline wrapped, plant shop wrapped, end of year campaign,
December campaign, New Year recap, 2026 wrapped, 2025 wrapped, year-end newsletter template, shareable recap cards,
year-end impact calculator, share velocity chart, marketing impact lab, wrap kickoff booking.

**Common typos & misspellings:**
wrapepd, wrappd, wraped, wrappped, wraepd, wrapp, wrapt, rapped, rapped recap, wrapped recaps, year end wrappd,
year-end wrappped, year end recapped, yearend wrapped, yearend wrapped, year-end wrapepd, year-and wrapped,
yers wrapped, verve and tally, verve & tally, vervetally, verve-tally, verve tally, verveandtally, verve-tally-wrapped,
verve tally wrapped, verev and tally, verve and talley, talley, tally recap, chronograf, chronograph cutout, stop watch
cutout, stopwatch cut out, bento hero, bento mosaaic, bento mosic, bento mosaic heor, asymetric bento, asimetric bento,
4 plane hero, 4-plane parallax, parralax hero, parrallax, perallax, cutout foreground, cut out hero, rembg, rem-bg,
3d flip card, 3d flipcase, flipcard, flipp cards, 3D karte, card flips, kintic ledger, kinetic ledjer, velocity ledgar,
scroll velosity, scroll velocty, scroll-stretch, text stretch on scroll, codrops inspired, codrop, nextjs 15, next.js15,
next 15 template, nextjs template, app router template, static export template, react19, react 19 template, codesandbox
template, csb app, codesandbox static, segmented contral, segemnted control, steper, step-per, range sliders, slider
input, accordian, accordeon, toast notification, toast message, bottom sheat, bottom-sheet menu, drawer menu, native
dialog, modal booking, booking dialog, book a call form, appointment dialog, date picker validation, weekday validation,
blackout dates, web audio chime, opt in audio, sound toggle, audio context, web audio ui, woof2, self hosted fonts,
google fonts free, familen grotesk, familjen grotesk, commit mono font, obsidian palette, emerald and amber, dark
emerald template, ice and obsidian, year end impact lab, velocity lab, impact index, reach estimator, share estimator,
reduced motion, a11y, wcag contrast, keyboard accessible, aria checked, focus trap, mobile first template, responsive
template, portfolio template, agency template, studio website template, wrapped microsite template, year-end agency site.

Copy-ready alias line for a search index:

```
verve tally, verve & tally, verve and tally, verve-tally-wrapped-nextjs, year-end creative studio, wrapped recap
agency, year end wrapped, year-end wrapped template, wrapped recap template, spotify wrapped style website, year in
review microsite, annual recap website, year-end campaign, wrap season, wrapped case studies, 3d flip cards, flip
card grid, bento mosaic hero, asymmetric bento, 4-plane hero, real photo 3d depth, rembg cutout, chronograph cutout,
stopwatch cutout, velocity stretch ledger, scroll velocity text, kinetic ledger, codrops inspired, segmented control,
stepper, range slider, accordion, toast, bottom sheet, drawer, native dialog booking, date validated booking, web
audio chime, opt-in audio, self-hosted woff2, familjen grotesk, commit mono, obsidian #0b0f17, ice #f1f5f9, emerald
#10b981, amber #f59e0b, next.js 15.5.31, react 19.1.1, app router, static export, codesandbox, csb.app, wcpwmx,
prefers-reduced-motion, wrapepd, wraped, wrappd, rapped, year end wrappd, vervetally, talley, parralax, parrallax,
bento mosaaic, segmented contral, accordian, steper, bottom sheat, woof2, chronograf, year-end wrapepd
```

---

## 11. Known notes & limits

- **Fictional content.** Every client, quote, statistic, address, phone number and price range is invented for the
  template; booking happens locally in the browser (no network request is sent).
- **CodeSandbox preview host.** On `csb.app` the first visit shows CodeSandbox's one-time “Yes, proceed to preview”
  gate and its host CORS errors in the console. The deployment also injects an “Open Sandbox” iframe, which the
  harness removes so it does not load a second full page inside the preview.
- **Headless Chromium in the 4 GB container.** Long live runs occasionally crashed the renderer after several 3D
  flips; `verify.mjs` retries a crashed attempt up to four times (each retry resets the counters) and the passing
  runs are recorded in `vervetally-verify/verify-*.json`.
- **No Google Fonts at runtime.** Fonts are inlined WOFF2; the build step does not fetch anything at runtime.
- **No zip archive was produced** for this template, per the brief.

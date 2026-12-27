# Dr. Mira Chen — Veterinary & Companion Animal Hospital (CHEN · VET)

A four-route **Cinematic Naturalist & Clinical Care Hub** for a fictional companion-animal hospital, built as a
**Next.js App Router** project with `output: 'export'` and delivered as a static CodeSandbox bundle. Real,
copyright-free **Pexels** photography leads from a **4-plane 3D parallax hero** with a `rembg` transparent
**veterinary stethoscope cut-out** (plus a second `rembg` ophthalmoscope cut-out on the Triage Lab page); the hero is
an **oversized top-band `CHEN · VET` wordmark** over a full-bleed depth stage (no two-column split); the home page
carries a canvas-drawn **Voronoi crack-seam compare** (routine wellness snapshot vs diagnostic workup), a **7-row
clinic hours & triage ledger**, **12 filterable care modules** with **3D flip protocol cards**, an interactive
**Triage & Dosage Lab** (species, weight kg, heart rate, hydration, drug dose) with **4 clinic lighting presets**, and
a date-checked clinic appointment **`<dialog>`** with a 6-item FAQ.

- **Live:** https://9w37qs.csb.app/
- **Editor:** https://codesandbox.io/s/9w37qs
- **Routes (static files):** `/` · `/services.html` · `/triage-lab.html` · `/visit.html`
- **Source:** `templates/dr-chen-vet-nextjs/`
- **Stack:** Next.js **15.5.31** (App Router, React **19.1.1**) — no UI library, no router library, no CSS framework
- **Build:** `npm install && npm run build` → `out/` (static export, then deployed as `{"template":"static"}` through the CodeSandbox Define API; both cut-outs are inlined as data URIs at deploy time)
- **Screenshots:** `downloads/dr-chen-vet-nextjs-live.png` (1440 × 5963, full home page) and `downloads/dr-chen-vet-nextjs-services.png` (1440 × 4103, full Services page) — both captured from the live `csb.app` URL
- **Harness:** `chen-verify/verify.mjs` — **420 checks passed, 0 failed** across three viewports on the live URL (`desktop 138/138`, `mobile 141/141`, `landscape 141/141`), **0 app console errors**, **27/27 images loaded per viewport**, **0px horizontal overflow** on all four routes at 1440×900, 390×844 and 844×390

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Dr. Mira Chen** — CHEN · VET, Chief Veterinarian & Founder |
| **Fiction** | Chen Veterinary & Companion Animal Hospital, 27 Alderbrook Lane, Portland, OR 97210 · (503) 555-0147 · triage line (503) 555-0199 · Est. 2014 |
| **Genre / era** | Cinematic naturalist + clinical care hub (contemporary, forest-charcoal grading — not a historical era) |
| **Sector** | Veterinary medicine · companion animal hospital · diagnostics · exotics |
| **Routes** | 4 App Router routes: `/` Overview · `/services` Care Modules · `/triage-lab` Triage Lab · `/visit` Book a Visit (exported as `index.html`, `services.html`, `triage-lab.html`, `visit.html`) |
| **Hero architecture** | **Oversized Top-Band Wordmark (`CHEN · VET`)** over a **4-Plane Real-Photo 3D Depth Stage** — *no two-column split* |
| **Foreground hero** | `rembg` (`isnet-general-use`) alpha cut-out of a real Pexels **black & chrome stethoscope** — 687 × 1227 WebP, 57.3 kB (`public/chen-stethoscope-cut.webp`), pointer tilt + scroll parallax at Z +145 px |
| **Second cut-out** | `rembg` cut-out of a real Pexels **ophthalmoscope** — 254 × 1128 WebP, 66.4 kB (`public/chen-scope-cut.webp`), floating off the Triage Lab bench plate |
| **Palette** | Deep Forest Charcoal `#091410` (60 %) · Crisp Mist `#F3F7F5` (30 %) · Emerald `#10B981` + Warm Amber `#F59E0B` (10 %) |
| **Type** | Newsreader (display, variable 200–800 + italic) · Manrope (body, variable 200–800) · IBM Plex Mono (data/HUD 400–600) |
| **Fonts** | All self-hosted as WOFF2 data URIs in `app/fonts.css` (465.8 kB), zero font CDN calls |
| **Audio** | Opt-in Web Audio: quiet clinic air + gentle 92 bpm lub-dub heartbeat, soft wooden tick, two-note chime, slider ping; one `AudioContext` created on enable, closed on disable/unmount |
| **Photography** | Free-licence Pexels photographs, every URL pinned to JPEG with `&fm=jpg`; 23 distinct Pexels photo IDs (21 rendered photos + 2 cut-out sources), 27 `<img>` elements rendered across the four routes |

### The four routes at a glance

| Route | File in `out/` | What it holds |
| --- | --- | --- |
| `/` | `index.html` (203 KB, stethoscope cut-out inlined) | 4-plane hero stage, indicator ticker, statement + 5 stats, 3 care pillars, **Voronoi crack-seam compare** (routine → diagnostic), 4-step method with 3-photo plate collage, **7-row clinic hours & triage ledger**, closing CTA band |
| `/services` | `services.html` (49 KB) | Page head over a real clinic photo, **12-module explorer** (species tabs + setting select + keyword search + live result count + empty state), **12 3D flip protocol cards**, three-constants band |
| `/triage-lab` | `triage-lab.html` (207 KB, ophthalmoscope cut-out inlined) | **Triage monitor** (score gauge + live ECG canvas), species / weight / heart-rate / hydration / drug controls, **4 lighting presets**, formula disclosure, bench notes + exotic-triage plate, disclaimer |
| `/visit` | `visit.html` (27 KB) | Appointment form with real date & slot rules, confirmation **`<dialog>`** with `CHEN-XXXXX` reference, clinic aside card, **6-item FAQ** accordion, CTA band |

---

## 2. The 4-plane real-photo 3D depth stage (hero)

The hero is a true `perspective: 1500px` 3D stage, not a stack of flat backgrounds. Four layers sit at different Z
depths and answer the pointer and scroll together. A single oversized wordmark runs across the top band, with the
copy stacked beneath it — never a left-text / right-image split.

| Plane | Z | Layer | What it is | Motion |
| --- | --- | --- | --- | --- |
| **L1** | −180 px | `.hero__l1` | Real Pexels clinic photograph (`photos/6235114`, veterinarian in teal scrubs examining a German Shepherd on a clinic table, w=1600, `&fm=jpg`), plus a 3-stop forest wash (top/bottom + left gradient + emerald radial right) so type stays legible | `translateZ(-180px) scale(1.24)` + pointer offset ±22 px + scroll drift |
| **L2** | −90 px | `.hero__l2` → `TelemetryHud.jsx` | Canvas 2D HUD: scrolling **ECG trace** (P-QRS-T beat, lead II, 92 bpm, drift speed 0.075 px/ms), **optical clinical reticle** tracking the stethoscope chest piece (rotating dashed ring, 32-tick ring, inner pulse ring at 92 bpm, amber arc, crosshair, anamorphic streak), corner brackets, measurement grid, readouts (`LEAD II · 92 BPM · SINUS`, `SpO₂ 98% · RR 18 · 38.4°C`, `OPTICAL RETICLE · L4 TRACK`) | `requestAnimationFrame`; static frame under `prefers-reduced-motion` |
| **L3** | +40 px | `.hero__l3` | Oversized top-band **`CHEN · VET`** wordmark (Newsreader 700, `CHEN` solid mist, amber dot, `VET` italic outlined in 2 px stroke; `font-size: clamp(3rem, 12.4vw, 11.9rem)`, `line-height: .8`, `letter-spacing: -.05em`), meta line, kicker, lede, two CTAs, live triage-line card | `translateZ(40px)` + pointer offset ±5 px |
| **L4** | +145 px | `.hero__l4` | `rembg` cut-out of a real **stethoscope** (Pexels `photos/6753425`, Pavel Danilyuk), trimmed to alpha bbox, WebP 687 × 1227, 57.3 kB, inlined as a data URI at deploy time | pointer tilt `rotateX/rotateY ±10–12°` + `translate3d` ±30 px, scroll lift −40 px, layered `drop-shadow` |

Hero geometry at 1440 × 900: the wordmark spans 1208 px (exactly the content width, 116 → 1324 px), the stethoscope
floats on the right at 282 px wide (top ≈ 258 px, bottom ≈ 762 px), and a 4-cell editorial bar (Clinic / Today /
Triage line / Scroll) closes the section. On ≤760 px the wordmark drops to `13.2vw` (51.5 px at 390 px, still one
line spanning 18 → 372 px), the copy column reserves 86 px on the right for the 104–132 px cut-out, and the bottom
bar folds to a 2 × 2 grid.

### Pointer tilt and scroll parallax

`HeroStage.jsx` listens for `pointermove` and `pointerleave` on the `<section class="hero">` and writes two CSS
custom properties on the element (`--px`, `--py`, clamped to ±0.5), throttled through `requestAnimationFrame`. A
passive scroll listener writes `--sy` (0–1 of one viewport). The planes read them directly:

```css
.hero__l4 {
  transform: translateZ(145px)
    translate3d(calc(var(--px,0) * 30px), calc(var(--py,0) * 22px - var(--sy,0) * 40px), 0)
    rotateX(calc(var(--py,0) * -10deg)) rotateY(calc(var(--px,0) * 12deg));
}
```

Under `prefers-reduced-motion: reduce` the listeners are not attached and all three variables are set to 0.

---

## 3. Next.js App Router architecture

```
templates/dr-chen-vet-nextjs/
├── next.config.mjs              output: 'export' · trailingSlash: true · images.unoptimized
├── package.json                 next 15.5.31 · react 19.1.1 · react-dom 19.1.1
├── package-lock.json
├── sandbox.config.json          {"template":"static"} (hosting reference)
├── public/
│   ├── chen-stethoscope-cut.webp  rembg stethoscope cut-out (57.3 kB, inlined at deploy)
│   └── chen-scope-cut.webp        rembg ophthalmoscope cut-out (66.4 kB, inlined at deploy)
└── app/
    ├── layout.js                metadata, viewport, fonts.css + 5 stylesheets, AudioProvider, header, footer
    ├── fonts.css                self-hosted WOFF2 data URIs (Newsreader · Manrope · IBM Plex Mono)
    ├── page.js                  server component — Overview route
    ├── services/page.js         server component — Services route (page head + explorer + promises + CTA)
    ├── triage-lab/page.js       server component — Triage Lab route (page head + lab + bench notes + CTA)
    ├── visit/page.js            server component — Book a Visit route (page head + form + aside + FAQ + CTA)
    ├── lib/data.js              BRAND, px(), PHOTOS, TICKER, STATS, PILLARS, STEPS, HOURS, 12 SERVICES, SPECIES, HYDRATION, TRIAGE_BANDS, DRUGS, LIGHT_PRESETS, VISIT_*, CLOSED_DATES, FAQS
    ├── components/              ('use client' unless noted)
    │   ├── AudioProvider.jsx    context: enabled/toggle/play; clinic air + 92 bpm heartbeat, tick, chime, ping
    │   ├── SiteHeader.jsx       sticky header, active nav state, pulse toggle, mobile drawer (Esc/resize/route close)
    │   ├── SiteFooter.jsx       (server) footer + Pexels/type credits
    │   ├── HeroStage.jsx        4-plane hero: L1 photo, L2 HUD, L3 wordmark + copy, L4 cut-out, pointer/scroll parallax
    │   ├── TelemetryHud.jsx     L2 canvas: ECG trace, reticle tracking L4, brackets, grid, readouts
    │   ├── VoronoiCompare.jsx   routine-vs-diagnostic Voronoi crack-seam compare (range input over canvas)
    │   ├── HoursLedger.jsx      accessible 7-row accordion (aria-expanded / aria-controls, hidden panels)
    │   ├── ServicesExplorer.jsx species tabs, setting select, search, live count, empty state, 12 flip cards
    │   ├── TriageLab.jsx        triage score + dose calculator, canvas monitor, 4 lighting presets, reset
    │   ├── VisitBooking.jsx     booking form + validation, <dialog> confirmation, reference code
    │   ├── FaqAccordion.jsx     6-item single-open FAQ accordion
    │   └── useReducedMotion.js  matchMedia hook
    └── styles/
        ├── globals.css          tokens, reset, kickers, buttons, header + drawer, page heads, CTA, footer
        ├── home.css             hero stage, ticker, statement/stats, pillars, Voronoi compare, method plates, ledger
        ├── services.css         explorer controls, flip cards (front/back), empty state, promises band
        ├── lab.css              4 lighting preset variable sets, monitor, controls, bench notes
        └── visit.css            visit layout, form, errors, FAQ, dialog, backdrop
```

### Server / client split

Every route is a **server component** that exports `metadata` (per-route title template + description) and composes
client islands. Only the interactive parts ship as client components — the header (route-aware nav, audio toggle,
drawer), hero (parallax + HUD), compare, ledger, explorer, lab, booking form and FAQ. First-load JS: home 118 kB,
services 114 kB, triage-lab 116 kB, visit 115 kB (React 19 + shared chunk + page chunk).

### Static export and CodeSandbox hosting

`next.config.mjs`:

```js
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
```

`npm run build` writes `out/` (1.8 MB): `index.html`, `services/index.html`, `triage-lab/index.html`,
`visit/index.html`, `404.html`, `index.txt` RSC payloads and `_next/static/{chunks,css}`.

CodeSandbox's static template serves root files and `_next/**` but has **no directory-index routing** (`/services/`
falls back to the host's root `index.html`). Three deliberate choices make the App Router export work there
without a server:

1. **Plain `<a>` anchors** for every internal link (`href="/services/"` etc.) — no `next/link`, so navigation never
   depends on RSC route fetches or client-router `pushState`.
2. **A deploy-time flatten step** (`chen-verify/deploy.py`): `services/index.html` is published as `services.html`
   (same for `triage-lab.html`, `visit.html`) and link targets are rewritten with a lookbehind regex —
   `(?<![A-Za-z0-9_/-])/services/` → `/services.html` — so `href="/services/"` and RSC payload strings are rewritten
   while webpack chunk paths such as `app/services/page-<hash>.js` are left untouched.
3. **Inlined cut-outs**: the Define API stores text only, so both transparent WebP cut-outs are replaced with
   `data:image/webp;base64,…` URIs across HTML, JS chunks and CSS (so hydration keeps the same `src`). RSC `.txt`
   files, `404/index.html` and the raw WebPs are not uploaded.

Deploy payload: **26 files, 1,947,130 characters**.

### Fonts

`app/fonts.css` is generated from Google Fonts' CSS API (latin subset only) and embedded as data URIs: Newsreader
normal + italic `wght 200–800` (132 kB + 147 kB), Manrope `wght 200–800` (24.5 kB), IBM Plex Mono `400/500/600`
(14.6 / 14.9 / 15.6 kB). No `fonts.googleapis.com` or `fonts.gstatic.com` request is made at runtime.

### Web Audio (opt-in)

`AudioProvider` keeps a single `AudioContext` in a ref. Enabling it builds: a 2-second looping brown-noise buffer →
220 Hz low-pass → gain `0.028` (clinic air) and a `setInterval` at 652 ms (≈ 92 bpm) that schedules a two-thump
lub-dub (`58 Hz → 42 Hz` at 0.055 gain, then 170 ms later `50 Hz → 36 Hz` at 0.034 gain). `play('tick')` is a
520 → 260 Hz triangle tick; `play('chime')` is a two-note E5 → B5 sine chime; `play('ping')` is a 784 Hz slider
blip. Disabling or unmounting clears the interval, stops and disconnects the air source, and closes the context —
the harness asserts `created === 1`, `closed === 1` after one on/off cycle.

---

## 4. Route-by-route component inventory

### 4.1 Overview (`/`)

| Block | Component / markup | Interaction & details |
| --- | --- | --- |
| Hero stage | `HeroStage`, `TelemetryHud` | 4 planes at −180 / −90 / +40 / +145 px; pointer tilt + scroll parallax; `CHEN · VET` wordmark; 2 CTAs; triage-line card; 4-cell bottom bar |
| Indicator ticker | `.ticker` | 8 items (`OPEN TODAY 07:30–19:00`, `TRIAGE LINE (503) 555-0199`, `CANINE · FELINE · EXOTICS`, `IN-HOUSE LAB · RESULTS IN 25 MIN`, `DIGITAL X-RAY & ULTRASOUND`, `FEAR-FREE CERTIFIED HANDLING`, `EST. 2014 · PORTLAND, OR`, `ECG · 92 BPM`) duplicated for a seamless 46 s marquee; static under reduced motion |
| Statement | `.statement` (Crisp Mist light band) | Newsreader lede *"A heartbeat is a sentence. We are trained to hear the whole paragraph."*, practice story, signature block with Dr. Chen portrait (`39550296`), 5-row stats ledger (`12 yrs`, `14,800+`, `12`, `4`, `25 min`) |
| Care pillars | `.pillar-grid` | 3 photo cards — Canine (`routineDog`), Feline (`catExam`), Exotics (`rabbitExam`) — tag pill, read time, title, standfirst, link into Services |
| **Routine vs diagnostic compare** | `VoronoiCompare` | Canvas Voronoi field: 5 emerald routine cells (`HISTORY`, `EXAM`, `VAX`, `WEIGHT`) on the left vs 15 amber diagnostic cells + 3 growing lanes (`IMAGING`, `LAB`, `ECG`) on the right, jagged seam with handle + 4 branch cracks, big `1.2` vs `4.8` findings-per-100-exams numerals. Full-stage `<input type="range">` (`opacity: 0`) handles pointer drag and ← → / Home / End keys. 5 live readouts: seam %, findings 1.2 → 4.8, early detection 41 % → 66 %, median time to answer 11 d → 3 d, owner peace of mind 62 → 94; state line switches *Routine view — a wellness snapshot* / *Split N% — drag the seam* / *Diagnostic view — the full workup* |
| Method | `.method` (light band) | Listen / Examine / Image & test / Plan together — 4 numbered steps + overlapping 3-photo plate collage (`seniorDog`, `dental`, `imaging`) with amber `CHEN · VET · EST 2014` stamp |
| **Clinic hours & triage ledger** | `HoursLedger` | 7 rows (Mon–Sun): day, clinic hours, triage cover, status chip (Open / Surgery day / Half day / Urgent only), chevron. Row 1 open by default; `aria-expanded` + `aria-controls` + `hidden` panel with detail, on-call vet and window; grid collapses to a 2-area card on ≤820 px; 4-dot triage legend (Emergency / Urgent / Same-day / Routine) |
| CTA band + footer | `.cta-band`, `SiteFooter` | Two CTAs (`/visit/`, `/triage-lab/`); footer carries the fictional notice, Pexels credits, type credits and 4 page links |

### 4.2 Services (`/services.html`)

Page head over `servicesHead` (`7469224`, two vets examining a dog) with h1 *"Twelve protocols, one standard of
care."*, lede and four chips. Then `ServicesExplorer` on a Crisp Mist band:

- **Species tabs** — `All 12`, `Canine 3`, `Feline 3`, `Exotics 3`, `Diagnostics 3` (counts derived from data;
  `aria-pressed`; active pill = forest fill).
- **Setting select** — All settings / Consult / Day procedure / Surgery / Imaging / Lab.
- **Keyword search** — multi-word AND matching across code, title, species, setting, duration, blurb, hook,
  monitoring, follow-up, price, next slot and every protocol step (e.g. `microscope` → CV-408).
- **Readout** — *"Showing N of 12 modules · species · setting · “query”"* (`aria-live="polite"`) plus a flip hint.
- **Empty state** — message naming the active filter + `Clear all filters` button that resets species, setting,
  search and every flipped card.
- **12 flip cards** — each a single `<button aria-pressed aria-label data-code data-species>` with `perspective:
  1400px` and a 720 ms `rotateY(180deg)` inner. Front: Pexels photo (h=152 px), code chip, species pill, Newsreader
  title, blurb, italic hook line with emerald rule, duration · setting + `Protocol →`. Back: forest panel with code +
  duration, price, title, **5 numbered protocol steps**, monitor line, follow-up line, next slot and `Tap to return ←`.
  Height 502 px desktop, 522 px ≤680 px, 546 px ≤400 px; the harness confirms `scrollHeight ≤ clientHeight + 2` for
  all 12 fronts and backs at every viewport. Enter/Space work natively.

| # | Code | Module | Family | Setting | Duration | Photo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | CV-101 | Canine Wellness & Annual Exam | Canine | Consult | 30 min | `routineDog` 7470634 |
| 2 | CV-112 | Canine Vaccination & Parasite Shield | Canine | Consult | 20 min | `vaccine` 1350591 |
| 3 | CV-314 | Canine Surgery: Dental, Ortho & Soft-Tissue | Canine | Surgery | 90 min–3 h | `surgery` 22504402 |
| 4 | CV-121 | Feline Wellness & Senior Screen | Feline | Consult | 35 min | `catWellness` 28644631 |
| 5 | CV-214 | Feline Oral, Ear & Day Procedure Care | Feline | Day procedure | 60 min | `catEars` 6816836 |
| 6 | CV-322 | Feline Internal Medicine & Recovery | Feline | Day procedure | 45 min | `catBandage` 6816862 |
| 7 | CV-131 | Rabbit & Small Mammal Care | Exotics | Consult | 30 min | `rabbitExam` 6816856 |
| 8 | CV-136 | Avian Medicine & Wing/Beak Care | Exotics | Consult | 40 min | `avian` 6150797 |
| 9 | CV-141 | Reptile & Amphibian Wellness | Exotics | Consult | 40 min | `reptile` 27616909 |
| 10 | CV-401 | Digital Radiography & Ultrasound | Diagnostics | Imaging | 45 min | `imaging` 6234989 |
| 11 | CV-408 | In-House Laboratory & Cytology | Diagnostics | Lab | 30 min | `labMicroscope` 9574397 |
| 12 | CV-412 | ECG, Blood Pressure & Pre-Anaesthetic Review | Diagnostics | Lab | 30 min | `monitorRoom` 6234981 |

Closing dark band *"What never changes, whatever the species."* with three promise cards (Fear-free handling first ·
A written estimate before work · A call the next morning), then CTA.

### 4.3 Triage Lab (`/triage-lab.html`)

Page head over `monitorRoom` (`6234981`, dark reading room with imaging monitors) with h1 *"Triage Lab: a score, a
dose, a next step."* Then `TriageLab`:

**Species table (`SPECIES`)**

| Species | Typical kg | Weight range | Normal HR (bpm) | Default HR | Blood mL/kg | Maintenance mL/kg/day |
| --- | --- | --- | --- | --- | --- | --- |
| Dog | 12 | 0.5 – 90 (0.1) | 60 – 140 | 96 | 80 | 55 |
| Cat | 4.2 | 0.4 – 12 (0.1) | 140 – 220 | 168 | 65 | 50 |
| Rabbit | 1.8 | 0.4 – 6 (0.05) | 180 – 300 | 230 | 65 | 60 |
| Ferret | 1.0 | 0.4 – 2.5 (0.05) | 180 – 260 | 215 | 70 | 60 |
| Guinea Pig | 0.9 | 0.3 – 1.8 (0.05) | 230 – 310 | 265 | 70 | 60 |

**Hydration grades (`HYDRATION`):** Normal (0 %, 0 pts) · Mild ≤5 % (5 %, 16 pts) · Moderate 6–8 % (8 %, 26 pts) ·
Severe ≥9 % (10 %, 36 pts), each with a skin-turgor / gum hint.

**Score model (`TriageLab.jsx`)**

```
hrDev     = HR below low or above high (bpm)
hrPart    = min(52, 72 × hrDev ÷ (hrHigh − hrLow))
hydPart   = 0 / 16 / 26 / 36
wPart     = min(8, max(0, |ln(weight ÷ typical)| − 0.7) × 10)
score     = clamp(round(hrPart + hydPart + wPart), 0, 100)
```

| Band | Score | Action line |
| --- | --- | --- |
| Stable (emerald) | 0 – 19 | Routine slot — book within 48 hours |
| Monitor (yellow) | 20 – 39 | Same-day review — call the clinic today |
| Urgent (orange) | 40 – 64 | Be seen within 2 hours — call ahead |
| Emergency (rose) | 65 – 100 | Call the triage line now — do not feed |

**Readouts:** triage band pill, band + action line (`role="status"`), HR status (within range / bradycardic −n /
tachycardic +n), hydration deficit = `weight × pct ÷ 100 × 1000` mL with rehydrate note, maintenance fluid =
`mL/kg/day × weight`, blood volume = `mL/kg × weight` with safe single draw ≈ 10 %.

**Dosage calculator (`DRUGS`)** — total mg = `mg/kg × weight`; volume mL = `total mg ÷ concentration`.

| Drug | mg/kg | Concentration | Class | Species caution |
| --- | --- | --- | --- | --- |
| Meloxicam | 0.2 | 5 mg/mL | NSAID · pain & inflammation | Cats: 0.1 mg/kg single dose only |
| Enrofloxacin | 5 | 50 mg/mL | Antibiotic · fluoroquinolone | Cats: retinal risk at high doses |
| Maropitant (Cerenia) | 1 | 10 mg/mL | Antiemetic | — |
| Diphenhydramine | 2 | 50 mg/mL | Antihistamine | — |
| Metronidazole | 15 | 50 mg/mL | Antibiotic · anaerobic | — |
| Fenbendazole | 50 | 100 mg/mL | Anthelmintic | — |

**Canvas monitor** — one DPR-aware canvas: monitor grid, 270° score gauge in four coloured band segments with a band
needle + big Newsreader score, and a live ECG trace whose speed scales with the heart rate (`hr ÷ species default`)
and whose colour is the triage band. Under `prefers-reduced-motion` a static frame is drawn.

**Controls:** `#tl-species` select, `#tl-weight` range (species min/max/step), `#tl-hr` range (0.5× low → 1.4× high),
hydrop grid (4 `role="radio"` buttons), `#tl-drug` select, `Reset defaults` button, and 4 lighting presets.

**Four clinic lighting presets** (`data-light` on `.lab`): `Forest studio` (default deep forest), `Daylight` (Crisp
Mist light panel), `Overnight lamp` (warm amber on dark wood), `Surgical theatre` (cool cyan on near-black). Each
preset switches ~10 CSS custom properties on the panel **and** an 8-colour JS palette for the canvas (background,
grid, grid-strong, text, dim, track). The harness samples each preset's canvas corner pixel and confirms four
distinct palettes (daylight luminance > 160; forest < 90; lamp r > b; theatre b > r).

**Bench notes** under the lab: four numbered explanations (HR deviation, hydration, weight anomaly, dose), the
educational-demo disclaimer, and a photo plate of an exotic microchip scan (`snakeScan` 39171481) with the `rembg`
ophthalmoscope cut-out floating off its corner.

### 4.4 Book a Visit (`/visit.html`)

Page head over `visitHead` (`6235011`, vet + owner + pomeranian) with h1 *"Tell us who's coming, we'll hold the
room."* Then `VisitBooking` in a white card beside a clinic aside (`frontDesk` 15551426 + address / phones / hours).

**Form fields:** `#v-reason` (9 reasons), `#v-species` (7 species), `#v-date` (date, `min = tomorrow`,
`max = today + 45`), `#v-slot` (5 slots), `#v-name`, `#v-pet`, `#v-email`, `#v-phone` (optional), `#v-notes`
(optional). Inline `.field-error` messages with `role="alert"` and `aria-invalid`; first invalid field is focused.

**Validation rules** (all evaluated in the browser against the client's calendar on submit):

| Rule | Message |
| --- | --- |
| Empty required field | per-field message (7 errors on an empty submit: reason, species, date, slot, name, pet, email) |
| Date before tomorrow | *"Choose a date from tomorrow onward (earliest …)."* |
| Date after today + 45 days | *"The diary opens 45 days ahead (latest …)."* |
| Saturday / Sunday (day 0) | *"The clinic runs Monday to Saturday — Sundays are urgent-only on the triage line."* |
| Clinic holiday list (`2026-12-25`, `2026-12-26`, `2027-01-01`, `2027-04-15`) | *"That date is a clinic holiday — choose the next working day."* |
| Saturday + 13:00 / 15:30 / 17:00 | *"Saturday is a half day — choose a morning slot (09:00 or 10:30)."* |
| Wednesday + 09:00 / 10:30 | *"Wednesday mornings are reserved for surgery — choose 13:00 or later."* |
| Email pattern, optional phone pattern | format hints |

**Confirmation `<dialog>`:** valid submits call `showModal()` on a native `<dialog>` with a forest gradient surface
and blurred `::backdrop`. It shows a deterministic reference code (`CHEN-XXXXX`, 5 chars from a 32-char alphabet
without I/O/0/1, derived from an FNV-1a hash of name + date + slot), owner, email, patient (`pet · species`), reason,
pretty date + slot label, optional phone/notes, and the request-not-a-booking note. Two actions: *Close & keep
editing* and *Close & clear form*. Escape (intercepted `cancel`) and the backdrop close it (keeping values). The
dialog is capped at `100dvh − 26px` with `overflow: auto` so it fits landscape phones.

**FAQ:** 6 items (`FaqAccordion`), first open by default, `aria-expanded` / `aria-controls` / `hidden`, plus-to-minus
indicator.

---

## 5. Palette, type & tokens

```css
--forest:#091410; --forest-2:#0B1A14; --forest-3:#10241C; --forest-4:#163328;
--mist:#F3F7F5; --mist-80/.70/.50; --line:rgba(243,247,245,.13);
--emerald:#10B981; --emerald-2:#34D399; --emerald-3:#6EE7B7; --emerald-ink:#047857;
--amber:#F59E0B; --amber-2:#FBBF24; --amber-ink:#B45309;
--ink:#091410; --ink-70/.50; --line-ink:rgba(9,20,16,.14);
--display:'Newsreader',Georgia,serif;
--body:'Manrope',system-ui,sans-serif;
--mono:'IBM Plex Mono',ui-monospace,monospace;
```

- **60 % Deep Forest Charcoal** — header, hero, ticker, pillars, compare, hours ledger, CTA band, footer, page heads,
  the lab's default `Forest studio` preset and flip-card backs.
- **30 % Crisp Mist** — Statement, Method, Services explorer, Bench notes, Visit form band and the lab's `Daylight`
  preset use an `.light-band` treatment with ink text, `--emerald-ink` / `--amber-ink` accents for AA contrast.
- **10 % Emerald + Amber** — emerald for routine/left-side data, active nav, focus rings and emerald-ink accents on
  light; amber for primary buttons, the wordmark dot, seam, status highlights, scores and the L4 reticle.
- Newsreader (variable + italic) carries all display type; Manrope is the body; IBM Plex Mono holds every numeral,
  HUD label, chip, kicker and formula.
- `:focus-visible` amber outline globally; skip link; reduced-motion handling in CSS and JS.

---

## 6. Five-minute remix guide (veterinary / medical / dental clinics)

Everything editable lives in `app/lib/data.js` and the copy blocks of the four pages.

1. **Rename the doctor & clinic (1 min).** Edit `BRAND` in `app/lib/data.js` (`name`, `short`, `role`, `clinic`,
   `address`, `phone`, `triageLine`, `email`, `est`) and the literal strings `CHEN · VET` / `CHEN` / `VET` in
   `SiteHeader.jsx`, `SiteFooter.jsx`, `HeroStage.jsx` (wordmark), `layout.js` (metadata) and `README.md`. Keep both
   wordmark parts within `font-size: clamp(3rem, 12.4vw, 11.9rem)` if they are 4 + 3 letters; for a single long name
   reduce the `12.4vw` to about `9vw` and test at 390 px.
2. **Swap your palette (30 s).** Change the four families in `:root` (`--forest*`, `--mist*`, `--emerald*`,
   `--amber*`) in `globals.css` plus the four `.lab[data-light=…]` blocks and `PALETTES` in `TriageLab.jsx` if you want
   the lab presets to follow.
3. **Replace the photo set (1 min).** Edit `PHOTOS` and `px(id, w)` — any Pexels photo id works with the
   `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=…&fm=jpg` pattern (keep
   `&fm=jpg`). To swap the hero cut-out, drop a transparent WebP into `public/` with the same filename
   (`chen-stethoscope-cut.webp`, `chen-scope-cut.webp`) or update the two references in `HeroStage.jsx` /
   `triage-lab/page.js` and `chen-verify/deploy.py`'s `CUTS`.
4. **Rewrite the 12 care modules (2 min).** Each entry in `SERVICES` needs `code, title, species, setting, duration,
   photo, price, nextSlot, hook, blurb, steps[5], monitoring, followUp`. Species names are string-matched by the
   filter tabs (`SPECIES_TABS`); setting names by `SETTING_OPTIONS` — keep each at 3 modules or adjust counts.
5. **Re-point the simulators (optional, 2–5 min).** `TriageLab.jsx` holds the closed-form score, fluid and dose
   models; edit `SPECIES` ranges, `HYDRATION` scores, `TRIAGE_BANDS` cut-offs and `DRUGS` (mg/kg + concentration) in
   `data.js`. The formula line under the monitor is a literal string at the bottom of `lab__screen` and in
   `triage-lab/page.js` bench notes. For a dental or human-medical clinic, swap the `SPECIES` list for patient
   categories and update the canvas caption string.
6. **Booking rules (1 min).** Edit `VISIT_REASONS`, `VISIT_SPECIES`, `VISIT_SLOTS`, `CLOSED_DATES` and the message
   strings inside `validate()` in `VisitBooking.jsx` (Saturday half-day, Wednesday surgery morning, holiday list).
7. **Build & deploy.** `npm install && npm run build`, then `python3 chen-verify/deploy.py` (edit `ROOT` / `OUT` /
   `ROUTES` / `CUTS` if renamed). The script flattens routes to `.html`, inlines both cut-outs and prints the new
   `sandbox_id`; CodeSandbox sandboxes are create-only, so share only the newest id.

**Adjacent professions that need only copy changes:** dental practice, urgent-care clinic, physiotherapy studio,
specialist veterinary referral hospital, pet grooming & daycare, animal rescue shelter, veterinary teaching
hospital, mobile vet service, medical spa / dermatology clinic, paediatric clinic.

---

## 7. Verification

Harness: `chen-verify/verify.mjs` (Playwright + headless Chromium, run through `chen-verify/run.sh` with
`VP=desktop|mobile|landscape`), executed against the live URL `https://9w37qs.csb.app/` on 2026-12-18.

| Viewport | Checks passed | Failed | App console errors | Images | Horizontal overflow |
| --- | --- | --- | --- | --- | --- |
| Desktop 1440 × 900 | **138** | 0 | 0 | 9/9 home · 13/13 services · 3/3 lab · 2/2 visit | 0 px on all 4 routes |
| Mobile 390 × 844 | **141** | 0 | 0 | same 27/27 | 0 px on all 4 routes |
| Landscape 844 × 390 | **141** | 0 | 0 | same 27/27 | 0 px on all 4 routes |
| **Total** | **420** | **0** | 0 | **81/81** | — |

The only non-app console messages are CodeSandbox's own first-visit preview gate and the host's
`/api/v1/sandboxes/9w37qs/phishing` 400/CORS pair, filtered by the harness exactly as in prior builds.

**What the harness exercises on every viewport**

- Title, single `<h1>`, 0 px overflow before and after full scroll on `/`, `/services.html`, `/triage-lab.html`,
  `/visit.html`.
- Fonts: Newsreader (roman + italic), Manrope, IBM Plex Mono via `document.fonts.check`.
- Hero: L1 Pexels `&fm=jpg` photograph loaded, L2 HUD canvas drawn (non-empty pixels) and animating (ECG hash
  changes), L3 `CHEN·VET` title fits the viewport width and is > 48 px, L4 rembg cut-out loaded and sitting on the
  right half, pointer tilt writing `--px/--py`; 2 CTA links and 4 bottom-bar cells.
- Audio toggle: off by default → on creates exactly 1 `AudioContext` → off closes it (`closed === 1`).
- Header: 4 desktop nav links + `aria-current`; desktop navigation to `services.html`; on small viewports the
  hamburger opens a 4-link drawer that fits the viewport (landscape included), toggles, Escape closes it, resizing to
  desktop closes it, a drawer link navigates and closes it.
- Voronoi compare: initial 42, keyboard 3 × → 45, End → 100 % *Diagnostic view*, canvas hash changes, Home → 0 %
  *Routine view*, pointer drag moves the seam past 55; 5 readouts.
- Hours ledger: 7 rows, only row 1 open by default (others height 0), click Wednesday → opens Wednesday + closes
  Monday, detail text visible, click again closes; triage legend.
- Services: 12 cards; Canine/Feline/Exotics/Diagnostics tabs → 3 each; Surgery → CV-314 only; Lab → 2 cards;
  search `microscope` → CV-408 only; count readout updates; `zzzz` → empty state; clear restores 12 cards and resets
  inputs; click flip (matrix3d rotateY + aria-pressed), protocol back text (5 numbered steps + Monitor + Follow-up),
  click back, Enter and Space keyboard flips, all 12 front/back faces fit without clipping.
- Triage Lab: defaults dog / 12 kg / 96 bpm / Stable; hydration moderate → Monitor + 960 mL deficit; HR 190 + moderate
  → Emergency + Tachycardic + canvas redraw; normal hydration → Urgent; species cat resets 4.2 kg / 168 bpm / Stable
  and shows the meloxicam species caution; weight 6 kg → 1.20 mg / 0.24 mL; moderate → 480 mL; drug switch to
  maropitant → 6.00 mg / 0.60 mL and caution hidden; reset restores dog defaults; four lighting presets switch
  `data-light`, `aria-pressed` and four distinct canvas corner palettes (daylight > 160 lum, forest < 90, lamp r > b,
  theatre b > r); ECG canvas animates; disclaimer present; ophthalmoscope cut-out loaded.
- Visit: 6 FAQs, first open, item 2 opens/closes; empty submit → 7 field errors and no dialog; invalid email; invalid
  phone; past date rejected; date beyond 45 days rejected; Sunday rejected; clinic holiday rejected; Saturday
  afternoon rejected; Wednesday morning rejected; valid Wednesday 13:00 submit opens the `<dialog>` inside the
  viewport showing `CHEN-XXXXX`, owner, pet · species, reason, pretty date + slot label; *Close & keep editing*
  keeps values; resubmit + Escape closes and keeps values; resubmit + *Close & clear form* empties the form.
- Footer: 4 page links.

**Live screenshots** (captured from `https://9w37qs.csb.app/` at 1440 × 900 in tiles, stitched, with the sticky
header un-stuck and the host badge hidden):

- `downloads/dr-chen-vet-nextjs-live.png` — 1440 × 5963 (home, 7 tiles, 9/9 images)
- `downloads/dr-chen-vet-nextjs-services.png` — 1440 × 4103 (services, 5 tiles, 13/13 images)

**Deploy verification trail:** `chen-verify/deploy.json` (sandbox `9w37qs`, 26 files / 1,947,130 chars),
per-viewport result JSONs `chen-verify/verify-{desktop,mobile,landscape}.json` (pass counts, failure list, app
errors), logs `verify-*.log`.

---

## 8. Search keywords & typo-tolerant aliases

**Primary keywords:** Dr. Mira Chen, CHEN VET, veterinary hospital template, veterinarian website, companion animal
hospital, Next.js vet template, Next.js 15 App Router template, static export Next.js, React 19 veterinary website,
cinematic naturalist clinic website, clinical care hub, veterinary care modules, flip card protocol cards, 3D
parallax hero, 4-plane parallax, real photo 3D stage, rembg cutout, stethoscope cutout, ophthalmoscope cutout,
Voronoi comparison slider, routine vs diagnostic compare, clinic hours ledger, triage ledger, pet triage calculator,
dosage calculator, pet weight kg calculator, hydration score, heart rate triage, lighting presets, appointment dialog
booking form, date validation, FAQ accordion, Web Audio heartbeat, Pexels photography, self-hosted WOFF2 fonts, four
page template, deep analytic README, CodeSandbox static template.

**Search phrases users might type**

- `veterinary clinic next js template`, `nextjs vet website`, `react veterinarian portfolio template`, `animal
  hospital website template next.js static export`
- `cinematic pet clinic hero`, `4 layer parallax hero website`, `transparent stethoscope cutout hero`, `rembg
  foreground hero`, `no split screen hero`, `oversized wordmark hero`
- `pet triage calculator UI`, `dog cat heart rate normal range calculator`, `dosage mg per kg calculator mL`,
  `hydration deficit calculator pet`, `vet triage score gauge canvas`, `lighting presets dashboard`
- `flip card veterinary services template`, `care module filter search template`, `protocol card flip css 3d`,
  `appointment booking dialog date validation`, `clinic holiday validation form`, `clinic FAQ accordion`

**Typo-tolerant aliases (misspellings that must still find this template):** nextjs, next.js, next js, next-js,
nextj, next.jsx, nexjs, nexj, nex tjs, reactjs, react.js, react js, reactjs template, reactjs portfolo, vue next,
app router, app router export, react 19, next 15, next 16, static export, output export, static site, csb.app,
codesandbox static template, veterinary, veternary, vetrinary, vetrinarian, vetranarian, veterinarin, veterenary,
vet, vets, vet clinic, veterinary clinic, veterinry, veterinario, pet, pets, pet clinic, pet hospital, pet care,
companion animal, animal hospital, animal clinic, canine, k9, dog, dogs, puppy, feline, cats, cat, kitten, exotics,
exotic pets, rabbit, bunny, avian, bird, reptile, lizard, bearded dragon, guinea pig, ferret, clinic, clininc,
clincs, hospital, hopstial, doctor, dr chen, mira chen, dr mira chen, chen vet, chen veterinary, chen clinic,
veterinarian portfolio, vet portfolio, clinic landing page, clinic website, medical clinic template, dental clinic
template, dental website, dentist template, medical website template, healthcare template, cinematic, cinemactic,
cinamatic, cinematic hero, naturalist, naturalist website, editorial, editorial website, clinical, clinical care,
care hub, templete, template, tempalte, templeate, templat, portofolio, portfolio, portfolo, portfoli, protfolio,
portfolio website, parallax, parralax, paralax, parralex, parallex, scroll parallax, 3d, 3-d, three d, 3d website,
3d hero, depth stage, 4 plane, four plane, 4-layer, 4 layers, layers, plane, z depth, cutout, cut out, cut-out,
rembg, transparent webp, stethoscope, stethascope, stethoscope cutout, heart beat, ECG, EKG, pulse, reticle, HUD,
telemetry, ophthalmoscope, otoscope, microscope, voronoi, voronoy, crack seam, seam slider, compare slider,
comparison slider, routine vs diagnostic, wellness exam, diagnostics, imaging, ultrasound, x-ray, digital radiography,
laboratory, cytology, ECG, blood pressure, triage, triage lab, triage calculator, triage score, dosage calculator,
dose calculator, mg/kg, mL, meloxicam, enrofloxacin, maropitant, cerenia, diphenhydramine, metronidazole,
fenbendazole, hydration, dehydration, skin turgor, heart rate, bpm, weight kg, species, dog cat rabbit ferret guinea
pig, fluid deficit, maintenance fluid, lighting presets, light presets, theme presets, daylight, overnight lamp,
surgical theatre, dark mode presets, flip cards, flip card, 3d flip card, protocol cards, protocol, steps, services
explorer, filter tabs, search filter, empty state, ledger, hours ledger, clinic hours, triage ledger, accordion,
FAQ, booking form, appointment form, dialog, native dialog, date validation, tomorrow, 45 days, closed dates,
holidays, reference code, Web Audio, audio toggle, heartbeat sound, chime, sound toggle, self-hosted fonts, woff2,
data uri fonts, Newsreader, Manrope, IBM Plex Mono, Pexels, real photo, real photography, Portland, Oregon, 2026
template, 2026, four routes, four pages, multi-page template, deep analytic readme, classy clinic site, premium
veterinary template.

---

## 9. Photography credits & asset provenance

All photographs are **free-licence Pexels** images fetched from `images.pexels.com` with `&fm=jpg` and
`auto=compress&cs=tinysrgb`. Credits also appear in `SiteFooter.jsx` (generated from `PHOTOS[k].credit`). Every URL
below returned HTTP 200 and every rendered image was checked for `complete && naturalWidth > 0` in Chromium at all
three viewports (27/27 per viewport).

| Key | Pexels id | Rendered on | Photographer |
| --- | --- | --- | --- |
| `heroClinic` | 6235114 | Home hero L1 | Tima Miroshnichenko |
| `chenPortrait` | 39550296 | Home statement signature | Ali Merchant |
| `routineDog` | 7470634 | Home pillar · CV-101 card | Mikhail Nilov |
| `catExam` | 39550277 | Home pillar | Ali Merchant |
| `rabbitExam` | 6816856 | Home pillar · CV-131 card | Gustavo Fring |
| `seniorDog` | 7468978 | Home method plate A | Mikhail Nilov |
| `dental` | 6816865 | Home method plate B | Gustavo Fring |
| `imaging` | 6234989 | Home method plate C · CV-401 card | Tima Miroshnichenko |
| `servicesHead` | 7469224 | Services page head | Mikhail Nilov |
| `vaccine` | 1350591 | CV-112 card | Pranidchakan Boonrom |
| `surgery` | 22504402 | CV-314 card | DCC Pets |
| `catWellness` | 28644631 | CV-121 card | Sueda Güzeldere |
| `catEars` | 6816836 | CV-214 card | Gustavo Fring |
| `catBandage` | 6816862 | CV-322 card | Gustavo Fring |
| `avian` | 6150797 | CV-136 card | Nikita Belokhonov |
| `reptile` | 27616909 | CV-141 card | Ольга А |
| `labMicroscope` | 9574397 | CV-408 card | Tima Miroshnichenko |
| `monitorRoom` | 6234981 | CV-412 card · Triage Lab page head | Tima Miroshnichenko |
| `snakeScan` | 39171481 | Triage Lab bench plate | Gustavo Douville |
| `visitHead` | 6235011 | Visit page head | Tima Miroshnichenko |
| `frontDesk` | 15551426 | Visit aside card | Italo Crespi |
| `stethoscope cut-out` | 6753425 | Hero L4 (inlined WebP 687 × 1227, 57.3 kB) | Pavel Danilyuk |
| `ophthalmoscope cut-out` | 6749701 | Triage Lab bench cut-out (inlined WebP 254 × 1128, 66.4 kB) | Antoni Shkraba |

**Cut-out recipe:** downloaded at w=1600 (`&fm=jpg`), resized to ≤ 1500 px, background removed with `rembg`
`isnet-general-use` (`U2NET_HOME=/workspace/.rembg/models`, `post_process_mask=True`), alpha edge smoothed with a
0.6 px Gaussian blur, trimmed to the alpha bounding box, saved as WebP quality 88 (`chen-work/mkcut.py`).

**Type licence note:** Newsreader, Manrope and IBM Plex Mono are SIL Open Font License families served as latin
subsets from Google Fonts at build time and self-hosted as data URIs in `app/fonts.css`.

**Fiction note:** Dr. Mira Chen, Chen Veterinary & Companion Animal Hospital, its staff, prices, phone numbers and
protocols are fictional and exist only as a website template demonstration. Nothing in this template is veterinary
advice.

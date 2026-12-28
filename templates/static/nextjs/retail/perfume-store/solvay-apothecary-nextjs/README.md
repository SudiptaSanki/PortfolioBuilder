# Solvay & Bloom — SOLVAY · 26 · 1920s Art Deco Parisian Apothecary & Botanical Perfumery

A four-route **1920s Art Deco Parisian Apothecary & Botanical Perfumery** website template — *Solvay & Bloom,
Botanical Perfumery & Olfactory Lab* — built as a **Next.js 15 App Router** project with `output: 'export'` and
delivered as a static CodeSandbox bundle. Real, copyright-free **Pexels** photography leads from a **4-plane
real-photo 3D parallax hero** with an **index-first numbered directory (01–06)** and a `rembg` (`isnet-general-use`)
transparent **cut-crystal perfume flacon** cut-out; the home page also carries a photo-backed **Voronoi crack-seam
compare** (cold enfleurage vs steam distillation), a **7-row Apothecary Harvest Ledger**, and **3 signature
extractions**. The rest of the template ships **12 3D-flip botanical accord cards** with family filter, search and
empty state (`/accords`), an interactive **Accord & Dilution Lab** with top/heart/base notes, concentration %,
maceration days, live volatility curve and **4 lighting presets** (`/accord-lab`), and a date-validated **`<dialog>`**
private bespoke scent fitting with a 6-item FAQ (`/appointments`).

- **Live:** https://5hjkh9.csb.app/
- **Editor:** https://codesandbox.io/s/5hjkh9
- **Routes (static files):** `/` · `/accords.html` · `/accord-lab.html` · `/appointments.html`
- **Source:** `templates/solvay-apothecary-nextjs/`
- **Stack:** Next.js **15.5.31** (App Router, React **19.1.1**) — no UI library, no router library, no CSS framework
- **Build:** `npm install && npm run build` → `out/` (static export, then deployed as `{"template":"static"}` through the CodeSandbox Define API; the flacon cut-out is inlined as a data URI at deploy time)
- **Screenshots:** `downloads/solvay-apothecary-nextjs-live.png` (1440 × 6259, full home page) and `downloads/solvay-apothecary-nextjs-accords.png` (1440 × 4321, full Accords page) — both captured from the live `csb.app` URL
- **Harness:** `solvay-verify/verify.mjs` + `solvay-verify/reduced.mjs` — **422 checks passed, 0 failed** across three viewports on the live URL (`desktop 137/137`, `mobile 140/140`, `landscape 140/140`, plus `5/5` reduced-motion checks in a clean browser process), **0 app console errors**, **all images loaded** per route (`home 9/9`, `accords 13/13`, `accord-lab 4/4`, `appointments 2/2`), **0px horizontal overflow** on all four routes at 1440×900, 390×844 and 844×390

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Solvay & Bloom** — SOLVAY · 26, Botanical Perfumery & Olfactory Lab |
| **Fiction** | 26 Rue de l’Iris, Le Marais, Paris 75003 · +33 1 84 55 26 26 · atelier@solvaybloom.fr · Est. 1926 |
| **Founders (fictional)** | Éloise Solvay (Maître Parfumeuse, Grasse-trained) & Julian Bloom (Botaniste, Kew-trained) |
| **Era / genre** | **1920s Art Deco** Parisian apothecary & botanical perfumery — Plum Obsidian, engraved Cinzel capitals, gilded amber + violet iris, stepped ziggurat trims |
| **Sector** | Botanical perfumery · apothecary · olfactory lab · bespoke fragrance consultations |
| **Routes** | 4 App Router routes: `/` Maison · `/accords` Library · `/accord-lab` Accord & Dilution Lab · `/appointments` Fitting (exported as `index.html`, `accords.html`, `accord-lab.html`, `appointments.html`) |
| **Hero architecture** | **Index-First Numbered Directory (`01`–`06`)** under an oversized **`SOLVAY · 26`** display wordmark, over a **4-Plane Real-Photo 3D Depth Stage** — *no two-column split* |
| **Foreground hero** | `rembg` (`isnet-general-use`) alpha cut-out of a real Pexels **cut-crystal perfume flacon on a silver plinth**, 704 × 626 WebP, ~32 kB (`public/solvay-flacon-cut.webp`), pointer tilt + scroll parallax at Z +145 px |
| **Palette** | Plum Obsidian `#110D16` (60 %) · Vellum Mist `#FBF9F5` (30 %) · Violet Iris `#C084FC` + Gilded Amber `#F59E0B` (10 %) |
| **Type** | Cinzel (Art Deco engraved display, 400–900) · Jost (geometric sans body, 300–700 + italic) · IBM Plex Mono (data/HUD, 400–600) |
| **Fonts** | All self-hosted as WOFF2 data URIs in `app/fonts.css` (~172 kB, 6 Latin-subset files), zero font CDN requests |
| **Audio** | Opt-in Web Audio: quiet atelier room air + slow crystal harmonic breath every 5.5 s, lacquered tick, glass ping on sliders, two-note amber chime on confirmation; exactly one `AudioContext` created on enable and closed on disable/unmount |
| **Photography** | Free-licence Pexels photographs, every URL pinned to JPEG with `&fm=jpg`; 23 distinct Pexels photo IDs (22 rendered photos + 1 cut-out source), 28 `<img>` elements across the four routes (`home 9`, `accords 13`, `accord-lab 4`, `appointments 2`) |
| **Motion** | Live canvas olfactory HUD (pauses off-screen via IntersectionObserver, static frame under `prefers-reduced-motion`), pointer-tilt/scroll-parallax 4-plane hero, 3D card flips, ticker, hover deltas on every interactive element |

### The four routes at a glance

| Route | File in `out/` | What it holds |
| --- | --- | --- |
| `/` | `index.html` (flacon cut-out inlined on deploy) | 4-plane index-first hero stage, ingredient ticker, statement + 5 house stats, **3 signature extractions**, photo-backed **Voronoi crack-seam compare** (cold enfleurage → steam distillation), **7-row Apothecary Harvest Ledger** accordion with labelled-bottle plate, closing CTA band |
| `/accords` | `accords.html` | Page head over the glowing amber apothecary shelf, **12-card 3D-flip botanical library** (family tabs with counts + search + live count + empty state), “Three constants” light band, CTA band |
| `/accord-lab` | `accord-lab.html` | **Accord & Dilution Lab**: 6 × 6 × 6 note chips (top / heart / base), 3 house presets, concentration slider 8–35 %, maceration slider 0–90 d, **4 lighting presets** (Boudoir Lamp / Atelier Daylight / Candlelight / Violet Hour) switching the atelier stage + canvas palette, live classification / maturity / wear / sillage outputs, scent pyramid, 50 ml dilution recipe and a live **volatility curve** canvas; bench-notes light band with workshop plate |
| `/appointments` | `appointments.html` | **Date-validated fitting request form** (Tue–Sat only, tomorrow → +60 days, closed-date and Saturday closing rules) with native **`<dialog>`** confirmation and `SB-XXXXX` reference, atelier aside card with hours & contact, **6-item FAQ** accordion, CTA band |

---

## 2. The 4-plane real-photo 3D depth stage (hero)

The hero is a true `perspective: 1500px` 3D stage (`transform-style: preserve-3d`), not a stack of flat
backgrounds. Four layers sit at different Z depths and answer the pointer and scroll together. An oversized
**`SOLVAY · 26`** wordmark runs across the top band with an **index-first numbered directory** beneath it — never a
left-text / right-image split.

| Plane | Z | Layer | What it is | Motion |
| --- | --- | --- | --- | --- |
| **L1** | −180 px | `.hero__l1` | Real Pexels **apothecary bottle rack** photograph (photo `8666804`, cottonbro studio — old glass bottles on a rack, w=1600, `&fm=jpg`), plus a 4-stop plum wash (top/bottom + left gradient + violet/amber radials right) so type stays legible | `translateZ(-180px) scale(1.24)` + pointer offset ±22 px + scroll drift |
| **L2** | −90 px | `.hero__l2` → `OlfactoryHud.jsx` | Canvas 2D HUD: **Art Deco geometric reticle** that *tracks the L4 flacon cut-out* (rotating dashed ring, 48-tick bezel, inner violet ring, 4 cardinal diamonds, crosshair, scanning violet sweep, halo, stepping ziggurat fan top-right), three sweeping **olfactory volatility traces** (TOP 12 min · HEART 2 h · BASE 8 h), corner brackets, atelier grid, readouts (`OLFACTORY HUD · SOLVAY · 26`, `EVAPORATION SERIES · LIVE`, `18 °C CELLAR · 62 % RH · 26 RUE DE L’IRIS`) | `requestAnimationFrame`; **pauses when the hero scrolls off-screen** (IntersectionObserver); single static frame under `prefers-reduced-motion` |
| **L3** | +40 px | `.hero__l3` | Oversized **`SOLVAY · 26`** wordmark (Cinzel 700, `SOLVAY` solid Vellum Mist, gilded amber `·`, outlined Violet Iris `26`; `font-size: clamp(2.85rem, 11.4vw, 11.4rem)`, `line-height: .86`), meta row, kicker, sub, lede, two CTAs, and the **index-first directory**: 6 glass-panel rows `01 Maison · 02 Extraits · 03 Méthode · 04 Récolte · 05 Accords · 06 Accord Lab` with numbers, titles, notes and gold arrows (scroll links ↓ for on-page sections, route links ↗ for `/accords/` and `/accord-lab/`) | `translateZ(40px)` + pointer offset ±5 px |
| **L4** | +145 px | `.hero__l4` | `rembg` (`isnet-general-use`) cut-out of a real **cut-crystal perfume flacon on a silver plinth** (Pexels `photos/16266286`, Alex Lo), trimmed to alpha bbox, WebP 704 × 626, ~32 kB, inner glass transparency preserved, inlined as a data URI at deploy time | pointer tilt `rotateX/rotateY ±8–10°` + `translate3d` ±30 px, scroll lift −40 px, gentle 7 s bob on the image, layered `drop-shadow` + violet glow |

Hero geometry at 1440 × 900: the wordmark spans 1241 px (99 → 1341 px, 145 px tall, 164 px Cinzel), the flacon floats at
1083 → 1418 px (335 px wide, 252 → 549 px), the index panel sits left-of-centre (536 → 1045 px) clear of the
flacon, and a 4-cell editorial bar (65 px tall: Atelier / Today / Fittings / Scroll ↓) closes the section. On ≤980 px the
wordmark wraps to two lines (`SOLVAY` / `· 26`) and the index panel goes full width; on ≤560 px the flacon moves to
the top-right corner beside the first line.

### Pointer tilt and scroll parallax

`HeroStage.jsx` listens for `pointermove` / `pointerleave` on the `<section class="hero">` and writes three CSS
custom properties (`--px`, `--py`, clamped to ±0.5; `--sy`, 0–1 of one viewport) throttled through
`requestAnimationFrame`. The planes read them directly:

```css
.hero__l4 {
  transform: translateZ(145px)
    translate3d(calc(var(--px,0) * 30px), calc(var(--py,0) * 22px - var(--sy,0) * 40px), 0)
    rotateX(calc(var(--py,0) * -8deg)) rotateY(calc(var(--px,0) * 10deg));
}
```

Under `prefers-reduced-motion: reduce` the listeners are not attached and all three variables are set to 0.

### The HUD canvas (`OlfactoryHud.jsx`)

- Measures the L4 flacon with `getBoundingClientRect()` (throttled to ~220 ms) and moves the reticle to its centre —
  it stays aligned across every breakpoint and after scroll.
- Pure 2D canvas drawing; no libraries, no WebGL, no external assets.
- One `IntersectionObserver` (`threshold: 0.02`) starts/stops the rAF loop; under reduced motion no loop is created
  and a single static frame (`t = 0`) is drawn.

---

## 3. Palette & typography tokens

| Token | Hex / value | Role |
| --- | --- | --- |
| `--plum` | `#110D16` | Plum Obsidian — primary canvas (60 %) |
| `--plum-2` / `--plum-3` / `--plum-4` | `#17111F` / `#1E1629` / `#2A1F38` | raised panels, cards, hover states |
| `--vellum` | `#FBF9F5` | Vellum Mist — light bands + type on plum (30 %) |
| `--iris` / `--iris-2` / `--iris-3` | `#C084FC` / `#D8B4FE` / `#E9D5FF` | Violet Iris accent family (headings em, focus, links, HUD) |
| `--iris-ink` | `#7E22CE` | Violet Iris on Vellum light bands (AA contrast) |
| `--amber` / `--amber-2` / `--amber-3` | `#F59E0B` / `#FBBF24` / `#FCD34D` | Gilded Amber — primary CTA, gold rules, HUD reticle (10 %) |
| `--amber-ink` | `#B45309` | Gilded Amber on Vellum light bands |
| `--ink` / `--ink-70` / `--ink-50` | `#110D16` / 74 % / 56 % | type on light bands |
| `--line` | `rgba(251,249,245,0.13)` | dark hairlines |
| `--line-ink` | `rgba(17,13,22,0.14)` | light-band hairlines |

**Typography**

```css
--display: 'Cinzel', Georgia, 'Times New Roman', serif;      /* engraved Art Deco Roman capitals */
--body:    'Jost', system-ui, -apple-system, 'Segoe UI', sans-serif;  /* 1920s geometric sans */
--mono:    'IBM Plex Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace; /* HUD, ledger, data */
```

- Display: Cinzel 700, letter-spacing `.01–.05em`, `text-wrap: balance`) — hero title 164 px at 1440; section H2
  `clamp(1.75rem, 3.6vw, 3rem)`; emphasis words are *never italic* (Cinzel has no italic) — they turn Violet Iris.
- Body: Jost 400 16 px / 1.66; ledes 1.02–1.16 rem / 1.68.
- Mono: IBM Plex Mono 500–600, uppercase, `.12–.2em` tracking for kickers, chips, ledger data, HUD readouts.
- Buttons: Jost 600 12.5 px uppercase `.14em` tracking, 2 px radius, Gilded Amber gradient primary with inner
  highlight; ghost = violet hairline + blur; hover lifts 2 px and intensifies glow (Hover-Delta Gate satisfied on
  every card, tab, chip, button, list row and accordion row).

**Self-hosted fonts:** `solvay-work/fonts.py` fetched Google Fonts CSS with a Chrome UA, kept the Latin subset,
and embedded the WOFF2 files as base64 data URIs in `app/fonts.css` — **6 files / ~172 kB**: Cinzel variable
(400–900), Jost variable normal + italic (300–700), IBM Plex Mono 400 / 500 / 600. No `fonts.googleapis.com` or
`fonts.gstatic.com` request ever leaves the page.

---

## 4. Next.js 15 App Router architecture

```
templates/solvay-apothecary-nextjs/
├── next.config.mjs              output: 'export' · trailingSlash: true · images.unoptimized
├── package.json                 next 15.5.31 · react 19.1.1 · react-dom 19.1.1
├── package-lock.json
├── sandbox.config.json          {"template":"static"} (hosting reference)
├── public/
│   └── solvay-flacon-cut.webp   rembg cut-crystal flacon cut-out (704×626, 32 kB, inlined at deploy)
└── app/
    ├── layout.js                metadata, viewport, fonts.css + 5 stylesheets, AudioProvider, header, footer
    ├── fonts.css                self-hosted WOFF2 data URIs (Cinzel · Jost · IBM Plex Mono)
    ├── page.js                  server component — Maison route
    ├── accords/page.js          server component — Accords route (page head + explorer + constants + CTA)
    ├── accord-lab/page.js       server component — Accord Lab route (page head + lab + bench notes + CTA)
    ├── appointments/page.js     server component — Appointments route (page head + form + aside + FAQ + CTA)
    ├── lib/data.js              BRAND, px(), PHOTOS, TICKER, HERO_INDEX, STATS, EXTRACTIONS, HARVESTS,
    │                             FAMILIES, ACCORDS (12), TOP/HEART/BASE_NOTES, LAB_PRESETS, LIGHT_PRESETS,
    │                             CONSULTATIONS, VISIT_SLOTS, FAMILY_PREFS, CLOSED_DATES, FAQS, ATELIER_HOURS
    ├── components/              ('use client' unless noted)
    │   ├── AudioProvider.jsx    context: enabled/toggle/play; atelier air + crystal breath, tick, ping, chime
    │   ├── SiteHeader.jsx       sticky header, deco trim, active nav state, Ambience toggle, mobile drawer
    │   ├── SiteFooter.jsx       (server) footer + Pexels/type credits
    │   ├── HeroStage.jsx        4-plane hero: L1 photo, L2 HUD, L3 wordmark + index directory, L4 cut-out, parallax
    │   ├── OlfactoryHud.jsx     L2 canvas: volatility traces + flacon-tracking Art Deco reticle, IO pause
    │   ├── VoronoiCompare.jsx   photo-backed Voronoi crack-seam compare (enfleurage ↔ steam distillation)
    │   ├── HarvestLedger.jsx    7-row accessible single-open harvest accordion (aria-expanded/controls)
    │   ├── AccordExplorer.jsx   family tabs, search, live count, empty state, 12 × 3D-flip accord cards
    │   ├── AccordLab.jsx        notes + concentration + maceration + 4 lighting presets + volatility canvas
    │   ├── VisitBooking.jsx     fitting request form + validation, <dialog> confirmation, SB-XXXXX reference
    │   ├── FaqAccordion.jsx     6-item single-open FAQ accordion
    │   └── useReducedMotion.js  matchMedia('(prefers-reduced-motion: reduce)') hook
    └── styles/
        ├── globals.css          tokens, reset, chrome, buttons, page heads, CTA, footer, shared fields
        ├── home.css             hero 4-plane, ticker, statement, extractions, compare, harvest ledger
        ├── accords.css          toolbar, tabs, search, 3D flip cards, empty state, constants
        ├── lab.css              lab controls, chips, sliders, lighting stage, outputs, bench notes
        └── appointments.css     form grid, <dialog>, atelier aside card, FAQ
```

**Client/server boundary:** every route `page.js` and `layout.js` is a server component that exports `metadata`
and renders static HTML; only the interactive islands (`HeroStage` + `OlfactoryHud`, `VoronoiCompare`,
`HarvestLedger`, `AccordExplorer`, `AccordLab`, `VisitBooking`, `FaqAccordion`, `SiteHeader`, `AudioProvider`)
carry `'use client'`. `SiteFooter` is a server component.

---

## 5. Per-page component inventory

### `/` — Maison (`app/page.js`)

| Block | Component | Details |
| --- | --- | --- |
| Hero (4-plane, index-first) | `HeroStage` + `OlfactoryHud` | L1 Pexels apothecary rack · L2 live canvas reticle/HUD · L3 `SOLVAY · 26` + 6-row index directory · L4 rembg flacon cut-out · pointer + scroll parallax |
| Ticker | inline | 10 botanical accord names scrolling on a 46 s CSS marquee (`◆` separators; animation off under reduced motion) |
| 01 — La Maison | inline light band | Founders’ story (1926, 26 Rue de l’Iris), mortar & pestle signature image, **5 house stats** (1926 · 12 · 100 % · 90 d · 26) |
| 02 — Les Extraits | inline | **3 signature extractions**: N° 07 Iris Vellum (photo `10028599`), N° 14 Ambre Fumé (photo `36187271`), N° 03 Jasmin de Minuit (photo `37734736`) — photo, concentration, price, story, top/heart/base pyramid, wear hours, Accord Lab link |
| 03 — La Méthode | `VoronoiCompare` | **Voronoi crack-seam compare**: left = Cold Enfleurage (photo `13075367`, 18 °C, 12–18 weeks, 0.9 kg/100 kg, 98 % fidelity); right = Steam Distillation (photo `28792582`, 212 °F, 4–6 h, 1.4 kg/100 kg, 71 % fidelity). Both photographs are clipped by the jagged seam (`clip-path: polygon()` computed from the same jitter as the canvas), the canvas above draws Voronoi cells, site labels, stats, distillation bars, branch cracks and the gold seam handle. Range input drives 5 live readouts; keyboard ← → Home End supported |
| 04 — La Récolte | `HarvestLedger` | Labelled-bottle plate (`34234840`) + **7-row Apothecary Harvest Ledger** (Iris Pallida, Rose de Mai, Jasmin Grandiflorum, Bergamote de Calabre, Lavande Fine, Santal Mysore, Vanille Bourbon) with origin, window, yield, status chip and expanding detail + facts |
| CTA band | inline | “Sit at the organ. Leave with your own triangle.” → `/appointments/` + `/accords/` |

### `/accords` — La Bibliothèque (`app/accords/page.js` + `AccordExplorer`)

- Page head over glowing apothecary jars (`41079013`), chips: 7 families · 12 accords · 3D flip formulas · €190–€280 / 50 ml.
- **Family filter** tabs with live counts: All twelve (12) · Floral (3) · Citrus (2) · Aromatic (2) · Woody (1) · Amber (2) · Resinous (1) · Chypre (1).
- **Search** across name, family, story, notes and character words; multi-word AND match; clear (×) button.
- **Live count** (`Showing X of 12 accords · family · “query”`, `aria-live="polite"`).
- **12 3D-flip cards** (`perspective: 1400px`, `rotateY(180deg)` 0.72 s): front = photo, number · family tag, name, lead note, “turn for the formula”; back = number · family, price, name, story, Top/Heart/Base pyramid, Intensity/Sillage/Longevity meters, character tags, “Turn back”. Flip is triggered by hover / keyboard focus (`:hover`, `:focus-within`) **and** by click/Enter (`aria-pressed`, `.is-flipped`).
- **Empty state**: dashed panel with the query/family echoed back, guidance copy and a working **Reset filters** button.
- Light band: **Three constants** (Traced to lot · Composed in Paris · Kept small) + CTA band.

### `/accord-lab` — L’Atelier (`app/accord-lab/page.js` + `AccordLab`)

- **Inputs:** 3 house presets (Iris Vellum · Ambre Fumé · Jasmin de Minuit) · 6 top notes · 6 heart notes · 6 base notes (each chip shows family + volatility V0.00, `aria-pressed`) · **concentration** slider 8–35 % · **maceration** slider 0–90 days · **Reset lab**.
- **Live maths:** classification band (Eau Fraîche ≤11 % · Eau de Toilette 12–17 % · Eau de Parfum 18–24 % · Extrait de Parfum 25–35 %), optimal maceration `18 + (conc − 8) × 1.9` days → maturity %, flacon recipe for 50 ml (concentrate ml, weight g at 0.94 density, alcohol 96° ml, drops, cold filtration), pyramid shares from volatility/persistence, lift score, sillage score, estimated wear hours, character line and a formula code `SB·26·52·VIM`.
- **Lighting stage:** the rembg flacon cut-out over a copper-still atelier plate, with **4 lighting presets** — **Boudoir Lamp** (2700 K amber shade), **Atelier Daylight** (5600 K north window), **Candlelight** (1800 K single flame), **Violet Hour** (dusk iris filter) — switching `--stage-bg`, `--stage-glow`, `--stage-glow2`, the flacon `filter`, the caption and the **canvas palette**.
- **Volatility curve canvas:** square-root time axis 0 → 8 h with ticks at 0 · 15 m · 1 h · 2 h · 4 h · 8 h, three smooth curves (top / heart / base) whose amplitudes and decay follow the chosen notes, concentration and maturity; redrawn on every change and on resize.
- Light band **Bench notes**: three paragraphs explaining the triangle model, maceration scaling and dilution classes + workshop plate (`8450466`).

### `/appointments` — Rendez-vous (`app/appointments/page.js` + `VisitBooking` + `FaqAccordion`)

- **Form fields:** consultation (4 options with duration + fee), fitting date, time slot (5 slots), name, email, phone (optional), family preference, notes / scent memory (optional).
- **Validation rules (client calendar):**
  - date must be **tomorrow → +60 days**;
  - **Sunday & Monday rejected** (“The atelier is closed Sundays and Mondays — choose Tuesday to Saturday”);
  - **closed dates** rejected: `2026-12-25`, `2027-01-01`, `2027-05-01`;
  - **Saturday** 16:00 and 17:00 rejected (closes 18:00);
  - required consultation / name / email (regex) / family; phone optional but format-checked;
  - on error the first invalid field is focused and described via `aria-describedby` + `role="alert"`.
- **Confirmation `<dialog>`:** native `showModal()`, backdrop blur, split-color deco trim, `SB-XXXXX` reference derived from name + date + slot, summary list (guest, email, consultation, date & time, family, phone, notes), fee redemption note; Escape / backdrop click / “Close & keep editing” close without clearing; “Close & clear form” resets.
- **Atelier aside:** address, lift entrance note, phone, email, métro, 7-row opening hours (Mon & Sun closed), mortar plate (`8450356`), fee & cancellation fine print.
- **FAQ** light band with a 6-item single-open accordion (accessible `aria-expanded` / `aria-controls` / `hidden`).
- CTA band.

### Header, footer & audio (all routes)

- `SiteHeader`: sticky blurred Plum bar + 3 px repeating amber/violet stepped deco trim; brand mark (diamond in a double square); nav `01 Maison · 02 Accords · 03 Accord Lab · 04 Appointments`; **Ambience** toggle; **Book a fitting** CTA; hamburger drawer below 980 px (Escape / resize / route-change close).
- `SiteFooter`: brand line, fictional-atelier note, Pexels photographers and type credits, 4 route links.
- `AudioProvider`: opt-in only. One `AudioContext` created on the Ambience click, fully closed on toggle-off or unmount; brown-noise atelier air through a 260 Hz low-pass, slow crystal harmonic breath (1318.5 / 1975.5 Hz) every 5.5 s, triangle tick, sine slider ping, two-note amber chime (783.99 → 1174.66 Hz).

---

## 6. The Voronoi crack-seam compare — how it works

1. **Seam function** — 25 jittered points from `mulberry(37)`; at seam percentage `p`, each point's normalised x is
   `clamp(0.02, 0.98, p/100 + jitter[i] × (0.35 + 0.65 × sin(πt)))`. The **same** array drives:
   - the canvas seam path (`x × width`),
   - the CSS `clip-path: polygon(...)` of the left and right photo layers (in `%`),
   - the branch-crack origins.
2. **Photo layers** — two real Pexels photographs sit in the stage (`13075367` enfleurage petals, `28792582` copper
   alembic) clipped left/right by the polygon, so the seam is razor sharp at any size and the photos stay as
   ordinary `<img>` elements (lazy, CLS-safe `width`/`height`).
3. **Canvas overlay** — the canvas loads the same two Pexels URLs with `crossOrigin='anonymous'` (Pexels sends
   `Access-Control-Allow-Origin: *`), draws them cover-cropped under each clip, adds violet/amber grading washes,
   Voronoi cell meshes (5 sites left, 15 right), site labels (PETALS · CHASSIS · POMMADE / ALEMBIC · VAPOUR ·
   CONDENSER · HYDROLAT), big stats (`18°C` / `212°F`), process bars, branch cracks, gold seam line and the
   arrowed seam handle. A gradient fallback is painted first so the canvas is never empty while photos load.
4. **Input** — an invisible `input[type=range]` covers the stage (`opacity: 0`), so pointer drag, click-to-jump,
   touch and keyboard (← → Home End) all work natively; `aria-valuetext` announces the revealed percentage; the
   state line below the stage is `aria-live="polite"`.

---

## 7. The Accord & Dilution Lab — formulas

```
band(conc):        ≤11 Eau Fraîche · 12–17 Eau de Toilette · 18–24 Eau de Parfum · 25–35 Extrait de Parfum
optimalDays        = round(18 + (conc − 8) × 1.9)                     // 28 % → 56 d, 32 % → 64 d
maturity           = clamp(days / optimalDays, 0, 1)
concentrateMl      = 50 × conc / 100 ;  alcoholMl = 50 − concentrateMl ;  weightG = concentrateMl × 0.94
avgLift            = 0.5×top.lift + 0.3×heart.lift + 0.2×base.lift
liftScore          = clamp(avgLift × (0.6 + conc/100 × 1.15), 0, 10)
sillage            = clamp(liftScore × 0.88 + (conc − 8) × 0.025, 1, 10)
wear (h)           = clamp(4.2 + conc×0.17 + (1 − base.volatility)×2.3 + maturity×1.4, 2, 14)
pyramid weights    = [0.5×top.volatility, 0.7×heart.volatility, 1.5×(1 − base.volatility)] normalised to 100 %
volatility curves  = top:   top.vol × (0.78 + 0.05×lift) × concF × (1 − e^(−t/0.025)) × e^(−t/0.19)
                     heart: (0.42 + heart.vol×0.66) × concF × (0.55 + 0.45×maturity) × (1 − e^(−t/0.34)) × e^(−t/1.7)
                     base:  (0.50 + (1 − base.vol)×0.66) × concF × (0.48 + 0.52×maturity) × (1 − e^(−t/0.8)) × e^(−t/4.6)
                     where concF = 0.62 + conc/100 × 0.95,  t ∈ [0, 8] h plotted on a sqrt time axis
```

---

## 8. Accessibility, motion & performance notes

- **Semantics:** one `<h1>` per route; `main#main` + skip link; `<header>`, `<nav aria-label>`, `<section aria-labelledby>`, `<article>`, `<dl>`, `<figure>/<figcaption>`, `<fieldset>/<legend>`.
- **Controls:** every tab, chip, preset, lighting preset, card and accordion button uses a real `<button>` with `aria-pressed` or `aria-expanded` + `aria-controls`; accordion panels use the `hidden` attribute; form errors use `role="alert"` and `aria-invalid`.
- **Focus:** `:focus-visible` amber outline; the invisible compare range exposes focus via `.compare__stage:focus-within`; card flip triggers on `:focus-within`.
- **Reduced motion:** global animation/transition duration collapse; ticker stops; HUD draws one static frame and never starts a rAF loop; hero pointer/scroll listeners are skipped.
- **Zero-CLS:** every `<img>` carries intrinsic `width`/`height`; hero stage uses `min-height` reserves; canvas bitmaps are resized via ResizeObserver and DPR-capped at 2.
- **No third-party runtime:** no CDN scripts, no Google Fonts, no analytics. The only external requests are Pexels images (`&fm=jpg`), flagged lazy except hero L1 and the flacon cut-out (`fetchPriority="high"`).
- **Audio teardown:** `AudioContext.close()` is called on toggle-off and on unmount; interval cleared; sources stopped/disconnected in a try/catch.

---

## 9. 5-minute remix guide — cross-profession

Copy the folder, run `npm run build`, change the four things below. Every route, component and style is driven by
`app/lib/data.js` tokens, so no layout surgery is needed.

| New profession | Brand / wordmark | Swap photos (`PHOTOS` IDs) | Swap copy & data | Lab variables |
| --- | --- | --- | --- | --- |
| **Perfumer / fragrance house** (as shipped) | SOLVAY · 26 | apothecary rack `8666804`, flacon `16266286`, iris `10028599`, jasmine `37734736`, amber `36187271` | `ACCORDS` (12), `EXTRACTIONS` (3), `HARVESTS` (7) | top/heart/base notes, 8–35 %, 0–90 d, 4 lights |
| **Boutique spa & hammam** | MAISON · VAPEUR | steam room, towels, eucalyptus, stone bowls | rename `ACCORDS` → rituals (12), `HARVESTS` → treatment menu (7), `EXTRACTIONS` → 3 signature journeys; consultation list → massage / hammam / body ritual | notes → essential oil blend (eucalyptus, cedar, lavender), concentration → dilution ratio for massage oil (1–8 %), days → infusion days |
| **Skincare / cosmeceutical lab** | SERUM · 26 | dropper bottles, petri dishes, botanical extracts, lab bench | accords → 12 serums / actives; extractions → 3 hero formulas; ledger → ingredient sourcing ledger; fitting → skin consultation | top/heart/base → active / humectant / barrier; concentration → active %; maceration → pH-rest days; lights → clean-room / daylight / LED / UV |
| **Florist & botanical atelier** | FLEUR · 26 | flower buckets, ribbon, roses, dried stems, worktable | accords → 12 seasonal arrangements; extractions → 3 signature bouquets; ledger → flower sourcing calendar; fitting → bridal consultation | notes → flower / foliage / scent; concentration → stem count or ribbon metres; days → vase-life; lights → morning / noon / golden hour / studio |
| **Tea house / coffee roaster** | THÉ · 26 | tea leaves, copper kettle, cups, roastery | accords → 12 single-origin teas / roasts; extractions → 3 house blends; ledger → harvest & lot ledger; appointment → tasting / cupping | top/heart/base → aroma / body / finish; concentration → leaf-to-water ratio g/100 ml; days → rest / degas days; lights → counter / window / lamp / cellar |
| **Chocolatier & confectioner** | CACAO · 26 | cocoa pods, tempered bars, bonbons, marble slab | accords → 12 bonbon flavours; extractions → 3 signature boxes; ledger → cacao origin ledger; appointment → tasting session | notes → top / mid / base cocoa notes; concentration → cocoa % (55–85); days → conching days; lights → shop / kitchen / candle / evening |
| **Jewellery / watch atelier** (next js variant) | ORFEVRE · 26 | workbench, loupe, gemstones, brass tools | accords → 12 collections; extractions → 3 signature pieces; ledger → gem provenance; appointment → private viewing | notes → metal / stone / setting; concentration → carat / karat; days → bench days; lights → vitrine / daylight / lamplight / velvet |

**Swap checklist**

1. `app/lib/data.js` — `BRAND`, `PHOTOS` IDs + alts, `ACCORDS`, `HARVESTS`, `EXTRACTIONS`, `TOP/HEART/BASE_NOTES`, `LIGHT_PRESETS`, `CONSULTATIONS`, `FAQS`. Keep keys identical so components keep working.
2. `public/solvay-flacon-cut.webp` — replace with your own `rembg isnet-general-use` cut-out (transparent WebP, ~700 px wide; keep `width`/`height` on the `<img>` in `HeroStage.jsx` and `AccordLab.jsx`).
3. `app/components/HeroStage.jsx` — change the `<h1>` wordmark, meta line and `HERO_INDEX`; `OlfactoryHud.jsx` readouts (search for `SOLVAY · 26`, `FLACON`, `18 °C`).
4. `app/styles/globals.css` — swap the 6 palette tokens (`--plum`, `--vellum`, `--iris`, `--iris-ink`, `--amber`, `--amber-ink`); everything else inherits.
5. `app/layout.js` + page `metadata` — titles, descriptions, keywords. `README.md` — your keywords.
6. Rebuild: `npm run build` → `out/`. Deploy static (`sandbox.config.json` = `{"template":"static"}`) or any static host; flatten directories (`accords/index.html` → `accords.html`) if the host lacks index routing, and inline `/solvay-flacon-cut.webp` as a data URI if the host stores text only.

---

## 10. Deploy notes (CodeSandbox static via Define API)

1. `npm run build` → `out/` contains `index.html`, `accords/index.html`, `accord-lab/index.html`, `appointments/index.html`, `_next/static/...`, `solvay-flacon-cut.webp`.
2. `solvay-verify/deploy.py` flattens the three route HTMLs to `accords.html`, `accord-lab.html`, `appointments.html`; rewrites internal `/accords/`, `/accord-lab/`, `/appointments/` link targets in HTML, JS chunks and CSS; and replaces `/solvay-flacon-cut.webp` (and `./solvay-flacon-cut.webp`) with the base64 `data:image/webp` URI in HTML and JS chunks.
3. POSTs `{ files: { "sandbox.config.json": '{"template":"static"}', ... } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`; writes the sandbox id/URLs to `solvay-verify/deploy.json`.
4. `solvay-verify/verify.mjs` runs Playwright against the live `https://<id>.csb.app/` across `1440×900`, `390×844` and `844×390`, asserting `0px` horizontal overflow, `0` app console errors, every image `naturalWidth > 0`, and exercising every interactive control (hero index, HUD pause + reduced motion, compare seam, harvest ledger, accord filters / search / empty state / card flip, lab notes / presets / sliders / lighting / canvas, booking form errors + valid `<dialog>` + FAQ, audio single-AudioContext lifecycle, mobile drawer); `solvay-verify/reduced.mjs` runs the `prefers-reduced-motion: reduce` checks in a clean browser process.

**This build's live deployment:** sandbox `5hjkh9` → https://5hjkh9.csb.app/ · https://5hjkh9.csb.app/accords.html · https://5hjkh9.csb.app/accord-lab.html · https://5hjkh9.csb.app/appointments.html (results in `solvay-verify/verify-desktop.json`, `verify-mobile.json`, `verify-landscape.json`, `verify-reduced.json` — 422 passed, 0 failed). Live screenshots were tiled and stitched by `solvay-verify/live-tiles.mjs` + `solvay-verify/stitch.py` into `downloads/solvay-apothecary-nextjs-live.png` (1440 × 6259) and `downloads/solvay-apothecary-nextjs-accords.png` (1440 × 4321).

---

## 11. Photo credits (Pexels — free licence)

| Photo ID | Used for | Photographer |
| --- | --- | --- |
| `8666804` | Hero L1 — vintage apothecary bottle rack | cottonbro studio |
| `16266286` | L4 cut-out source — cut-crystal flacon on plinth (rembg) | Alex Lo |
| `34234840` | Harvest plate — labelled apothecary bottles (Almizcle, Mirra, Ambar, Benjui) | Juan Carlos Pérez Gallego |
| `41079013` | `/accords` page head — amber apothecary jars on shelves | Dan Davison |
| `5760878` | `/accord-lab` page head — gloved hands with beakers on wooden bench | Anna Shvets |
| `8450394` | `/appointments` page head — perfumer in a vintage atelier | MART PRODUCTION |
| `13075367` | Compare left — white rose petals on dark ground | Darya Melnikava |
| `28792582` | Compare right — copper alembic distillation equipment | Tiago Antonio |
| `8450356` | Statement signature + atelier aside — marble mortar & pestle with phials | MART PRODUCTION |
| `10028599` | Iris Poudré / N° 07 Iris Vellum — purple iris on black | Neil Yonamine |
| `37734736` | Jasmin de Minuit / N° 03 — white jasmine in low light | Sobraj Sarkar |
| `18331389` | Rose de Mai — pink Damask roses | Chris F |
| `36187271` | Ambre Fumé / N° 14 — amber resin on mossy bark | Reza Shahriari |
| `35510765` | Néroli Solaire — orange on black | MÖV Frame |
| `34837718` | Bergamote d’Hiver — citrus slices on black | Ray Suarez |
| `17350301` | Lavande Fine — lavender sprigs on linen | Diana Siahailo |
| `15347180` | Fougère Sauvage — dried green herbs in ceramic bowl | Egor Komarov |
| `5740453` | Santal & Épices — spices on dark stone | Eva Bronzini |
| `4963318` | Vanille Bourbon — cured vanilla pods on marble | kaboompics |
| `33035438` | Encens & Myrrhe — frankincense resin in a bowl | 晓鸟 蓝 |
| `18664163` | Mousse de Chêne — moss and dark fern | Elina Volkova |
| `33959827` | Accord Lab stage backdrop — copper stills in a sunlit atelier | Gizem Erol |
| `8450466` | Bench notes plate — overhead perfumery bench | MART PRODUCTION |

All image URLs follow the pinned-JPEG pattern
`https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={width}&fm=jpg` and were
verified HTTP 200 (`w=1600`) before shipping. Typefaces: Cinzel, Jost, IBM Plex Mono (SIL Open Font Licence),
self-hosted as WOFF2 data URIs.

---

## 12. Typo-tolerant keyword block (for main-site search & indexing)

**Brand & fiction:** Solvay & Bloom, Solvay and Bloom, SOLVAY · 26, Solvay 26, Solvay Bloom Paris, Éloise Solvay,
Eloise Solvay, Julian Bloom, 26 Rue de l’Iris, Rue de l Iris Paris, Le Marais perfumery, Parisian apothecary,
Maison de Parfum, Botanical Perfumery & Olfactory Lab, fictional perfumery, perfume house template.

**Era & style:** 1920s, 1920s Art Deco, Art Deco, Art Deco website template, art deco design, Roaring Twenties,
Paris 1926, gilded age, deco typography, Cinzel, engraved Roman capitals, ziggurat trim, stepped deco border,
sunburst fan, gilded amber, violet iris, plum obsidian, vellum mist, dark luxury, apothecary aesthetic, vintage
pharmacy, botanical still life, editorial luxury, perfume flacon, cut-crystal bottle, copper alembic.

**Profession & use cases:** perfumery, perfumer, perfume shop, perfume boutique, fragrance house, apothecary,
botanical apothecary, botanical perfumery, olfactory lab, scent lab, accord library, bespoke perfume, custom
fragrance, scent fitting, bridal fragrance, cosmetic lab, skincare lab, spa website, florist website, tea house,
coffee roaster, chocolatier, jeweller, artisan brand, small-batch maker, maker studio, atelier, Paris boutique.

**Features:** 4-plane hero, index-first hero, numbered directory hero, non-split hero, real-photo 3D hero, parallax
hero, pointer tilt, scroll parallax, rembg cutout, transparent WebP cutout, live canvas HUD, Art Deco reticle,
olfactory volatility HUD, Voronoi compare, Voronoi crack-seam slider, before/after drag compare, enfleurage vs steam
distillation, harvest ledger, accordion ledger, 3D flip cards, CSS 3D cards, flip cards, filter tabs, search with
empty state, interactive dilution lab, concentration calculator, maceration calculator, scent pyramid, volatility
curve, canvas chart, 4 lighting presets, lighting switcher, date picker validation, native dialog modal, booking
request form, FAQ accordion, opt-in web audio, AudioContext lifecycle, self-hosted fonts, WOFF2 data URI, zero CDN,
zero CLS, reduced motion, dark mode, hover delta, responsive, mobile drawer, accessible, aria, keyboard.

**Stack & aliases:** Next.js 15, Next.js, NextJS, Next JS, nextjs, next-js, next 15, App Router, React 19, React,
static export, output export, trailingSlash, images unoptimized, CodeSandbox, csb.app, sandbox.config.json, static
template, define API, JSX, CSS modules alternative, no tailwind, no UI library, Node, npm run build, out folder,
deploy static site, personal portfolio, template, website template, landing page, multi-page site, four routes,
SPA, SSR, SSG, MERN, React developer, Next.js developer.

**Common misspellings & typo aliases:** templete, tempalte, templet, teamplate, webstie, websit, landnig,
porfolio, portofolio, portfolo, portofolio template, perrfume, perfum, parfum, perfumery, parfumerie, perfumry,
apothecry, apothicary, apothecary, botantical, botonical, botanic, botnical, artdeco, art-decco, art deco0,
1920, 1926, 192o, deco, decco, slicer, slidr, parrallax, paralax, parallax, parralax, cutout, cut-out, cut out,
rembg, remove background, voronoi, voronoy, voroni, crackseam, crack seam, flipcard, flip card, flip-card, 3d flip,
3D card, dialoge, dialogue, modal, datepicker, date picker, calender, calendar validation, accordion, faq, light
presets, lighting preset, web audio, webaudio, audio context, font self host, woff2 base64, nextjs template perfume,
next.js apothecary template, art deco perfume template, 1920s perfume website, french perfume template, paris
apothecary template, luxury perfume landing page, botanical skincare template, spa template nextjs, florist
template nextjs, wedding scent website.

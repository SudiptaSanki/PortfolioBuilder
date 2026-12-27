# Bar Kissa 77 — 1970s Japanese Brutalist Concrete & Vinyl Listening Room (Jazz Kissa Era)

A 4-page **1977 Tokyo jazz kissa / vinyl listening bar** website template: poured-concrete basement, one pair of alnico horns, 2,300 sleeves in the cellar, and every record played in full. Built with real copyright-free Pexels photography (`&fm=jpg`), a 4-plane 3D parallax hero stage, a transparent `rembg` cut-out turntable collage, an interactive 12-LP wall archive with 3D flip sleeve notes, an acoustics lab (crossover + 300B tube bias + 4 room lighting presets + live SVG response curve) and a 3-step booth reservation dialog with date validation.

| | |
|---|---|
| **Live (final)** | https://qg5d62.csb.app/ |
| **Editor** | https://codesandbox.io/s/qg5d62 |
| **Source folder** | `templates/kissa-brutalist-70s/` (21 source files + this README; 16 text files deployed, ~860 KB, no zip) |
| **Pages** | `index.html` · `pressings.html` · `acoustics-lab.html` · `reserve.html` |
| **Stack** | Hand-authored HTML5 + CSS3 + vanilla ES2017 JS. No build step, zero runtime dependencies. `sandbox.config.json` = `{"template":"static"}` |
| **Fonts** | Self-hosted WOFF2 in `assets/fonts.css` as base64 data URIs — no Google CDN at runtime (Archivo Black, IBM Plex Sans, IBM Plex Mono, Noto Serif JP subset `Kissa JP`) |
| **Hero** | Oversized top-band type over filmstrip + floating cut-out over a 4-plane real-photo depth stage (no two-column split) |
| **Screenshots** | `downloads/kissa-brutalist-70s-live.png` · `downloads/kissa-brutalist-70s-pressings.png` |
| **Verified** | Live csb.app, headless Chromium at 1440×900 / 390×844 / 844×390 — 0 px horizontal overflow, 0 app console errors, 42/42 images painted, every control exercised (294 checks green) |

> **Only `qg5d62` is the final deployment.** Any earlier/intermediate sandbox ids are stale copies — share `https://qg5d62.csb.app/` only.
>
> All brand details (Bar Kissa 77, address, phone-free reservations, LP titles, artists, prices, booth names, "Kissa House Pressings") are **fictional template copy** written for this build. The photography is real, licensed free for commercial use under the Pexels License.

---

## 1. Identity & concept

**Bar Kissa 77** is a 1977 *jazz kissa* — a Japanese record-listening bar — in a poured-concrete basement beneath Shibuya ("B1F Concrete Annex, 3-7-77 Shibuya"). Established in Shōwa 52 (1977). The house rules: every record played in full, no requests during a side, phones face-down, one conversation at counter volume, 44 seats (12 counter stools + 4 booths + long bench), cover charge ¥1,000 Tue–Thu / ¥1,500 Fri–Sun (includes first pour), closed Mondays for record cleaning.

**Voice:** architectural, spare, tactile, a little stubborn. No hype adjectives, no "elevate/unleash/immersive". Every line carries a number, an object or a rule — "Eight watts, two horns, a concrete room."

**Audience:** the template is written for any analogue-minded venue or studio (listening bar, hi-fi showroom, record shop, mastering label, coffee roastery, indie cinema) and doubles as a showcase for the era style and the 4-plane cut-out hero.

### Design system at a glance

| Token | Hex | Role | Share |
|---|---|---|---|
| Concrete Slate | `#0E1114` (+ `#14181D`, `#1B2026`, `#232930` surfaces) | stage, pages, panels | **60%** |
| Architectural Ash | `#E5E7EB` (+ ink `#0E1114` on paper sections) | type, ledger/archive/FAQ paper bands, rules | **30%** |
| Tube Amber | `#F59E0B` (`#FBBF24` hover, `#B45309` deep) | CTAs, active states, eyebrow labels, chart line | **10%** |
| Vinyl Crimson | `#DC2626` (`#B91C1C` on ash) | the "77", stamps ("HOUSE PICK"), live dot, horn high-pass, focus highlights | within the 10% accent budget |

- **Type:** `Archivo Black` display (top band, section H2s, prices, readout values) · `IBM Plex Sans` 400/500/600 body · `IBM Plex Mono` 400/500 labels, tables, telemetry · `Kissa JP` (Noto Serif JP subset, 16 CJK glyphs) for 音楽喫茶, 音, 喫茶七七, 音響実験室, ご予約.
- **Grid:** 12-column hairline field (`calc(100%/12)`), 96 px baseline, `--margin: clamp(20px, 4.4vw, 64px)`, `--maxw: 1560px`, 8 px base unit. Zero border-radius (brutalist), 1 px hairline rules everywhere.
- **Texture:** raster grain PNG (`assets/img/noise.png`, 128×128, 8.6 KB) tiled at 85% opacity over dark and ash sections. (Deliberately **not** an SVG `feTurbulence` data URI — see §8.)
- **Motion:** pointer-driven 4-plane tilt/parallax on the hero, 6-plate crossfade, filmstrip switcher, 3D LP sleeve flips (`rotateY(180deg)`), a 24 s record spin, and a `<dialog>` reservation flow. `prefers-reduced-motion: reduce` kills transforms/animations and scroll-behavior.
- **Audio:** opt-in only (header toggle + drawer toggle). No autoplay.

---

## 2. The 4-plane hero stage (`index.html` → `.stage`)

> **Hero architecture:** Oversized Top-Band Type over Filmstrip + Floating Cutout. No 2-column split anywhere in the hero.

| Plane | Depth | What is on it | Files / technique | Interaction |
|---|---|---|---|---|
| **L1** | `Z −180px` (`scale 1.15`) | Six real Pexels room plates, crossfading | `37789335` horn wall · `31636027` concrete bay · `14475406` counter at nine · `17740994` record bar · `13034007` lightwell · `29396283` wall of sleeves. `grayscale(.42) contrast(1.1) brightness(.5)` + amber/crimson gradient veil | Click / keyboard a filmstrip frame → plate swaps, `data-plate-num`, caption `aria-live`, `aria-pressed` |
| **L2** | `Z −90px` (`scale 1.075`) | Brutalist concrete grid + warm vacuum-tube amber rim glow | CSS 12-col / 96 px grid + tie-hole dots; radial amber `rgba(245,158,11,.34)` + crimson `rgba(220,38,38,.22)` glow, `blur(10px)`, `mix-blend-mode:screen` | Drifts opposite the pointer; subtle scroll parallax |
| **L3** | `Z +40px` (`scale .967`) | `KISSA · 77` 3D display typography | `Archivo Black`, `clamp(3.35rem, 17.6vw, 16rem)`, stacked `text-shadow` extrusion (5 steps) for both ash letters and crimson "77"; amber interpunct. Behind it: 音 watermark (JP subset, amber 15% fill + 1.5 px stroke) at `Z +20px` | Pointer tilt `rotateY(±1.2deg)`; scroll `−24px` |
| **L4** | `Z +145px` (`scale .84`) | Floating `rembg` cut-out collage: vintage suitcase turntable (source `35886668`), vinyl record (`1300578`), vintage amplifier (`4016631`), Klipsch-style horn speaker (`33973710`) | `assets/img/kissa-*.webp` (transparent, `isnet-general-use` model, trimmed, 18–82 KB each); radial amber halo `::before` + elliptical ground shadow `::after`; record spins 24 s | Pointer tilt `rotateX(±5°) rotateY(±7°)`, `±16 px` translate, scroll `+44 px`; nested `translateZ(26/10/−6/6)` inside the collage |

**Filmstrip** (owns the bottom of the stage, z-index 12): sprocket-hole rails made from repeating-linear-gradient dashes, six 16:9 frames (200 px desktop / 124 px mobile, horizontal scroll-snap on phones), legend `PLATE 01 — THE HORN WALL…`, `ArrowLeft/ArrowRight/Home/End` supported. The stage is `min-height: 100svh`, perspective 1200 px, `overflow: clip`; JS sets `--mx`, `--my`, `--sy` via rAF.

**Mobile (≤820 px):** desktop absolute cut-out becomes an in-flow block (`width: min(74vw, 340px)`, right-aligned), L1–L3 flatten inside a 900 px perspective, the amp cut-out hides, filmstrip caption hides and frames scroll horizontally.

---

## 3. Page-by-page component inventory

### 3.1 `index.html` — Listening
1. **Masthead** (fixed, 72 px): 77 crimson mark, `BAR KISSA 77` + `TOKYO · B1F · EST. 1977`; numbered nav (01 Listening · 02 Pressings · 03 Acoustics Lab · 04 Reserve) with amber underline `aria-current="page"`; **Vinyl off/on** sound toggle (4-bar EQ icon animates when on); amber *Reserve a booth* CTA; hamburger ≤1060 px.
2. **Mobile drawer** (`role="dialog"`, `aria-modal`): 4 display links, mirrored sound toggle, CTA, visit/hours meta, 喫茶七七 stamp; focus trap (Tab), Escape, backdrop click, close button, scroll lock, auto-close on resize > 1060 px.
3. **Stage** (§2): meta row (`SHIBUYA · B1F — CONCRETE ANNEX` / `18:00—02:00 · CLOSED MONDAYS` / `PLATE 01 / 06`), top band `KISSA · 77`, 音 watermark, eyebrow + lede + two CTAs (`Tonight's ledger` → `#ledger`, `Reserve a booth` → `reserve.html`), vertical JP signature (`音楽喫茶` / `SHŌWA 52 — 1977`), cut-out collage, filmstrip.
4. **Statement band**: "We do not play *background music.*" + 4 stat tiles (44 seats · 2,300 LPs · 1977 · 8 W).
5. **Tonight's listening ledger** (ash paper): 5 day tabs (Wed 16 → Sun 20 Dec 2026, each with a theme) × 6 time slots = **30 expandable rows** rendered by `home.js` from the `DAYS`/`LP` objects. Each row: time (crimson dot on the live row), title + optional `HOUSE PICK` stamp, artist · year, `K77-xxx · Side A/B`, `+` that rotates. Panel: liner note, `Format — 12-inch LP · Side …`, `Pour pairing — …`, `Request this spin` → `reserve.html?item=K77-0xx`. Summary line (`aria-live`) reports the night, set count and last drop. 30/30 rows open & close independently.
6. **The room** (dark): overlapping photo stack (`33861679` concrete stair + `17740994` record bar inset), stamp `PL. 77-A — B1F`, caption; copy + 6-row `specs` definition list; 3 note cards (Light / Air / Silence).
7. **The system**: 4 hardware cards using the cut-outs as product shots — Idler Deck No. 4 (turntable), Type-77 Triode (amp), K-77 Horn Array (speaker), The Cellar Shelf (record) — each with 3 spec rows; below, a 6-stop **signal strip** (Deck → Step-up → Triode ×2 → Crossover 900 Hz → Horn + Woofer → Poured concrete).
8. **Tonight's pour**: 3 menu cards (Kissa Blend ¥700, Denki Highball ¥1,400 featured with amber border, Midnight Cocoa ¥600) + cover-charge note row.
9. **Closing CTA**: vinyl-groove repeating-radial background, "The room fills by *eight.*", two buttons.
10. **Footer**: brand, visit, hours, page links, vertical 喫茶七七, base line with `© 1977–<year>` (`[data-year-now]`), 44 seats · 2,300 LPs, coordinates. **Toast** helper (`window.Kissa.toast`) shared across pages.

### 3.2 `pressings.html` — The 12-LP wall
- **Page hero** (`29396283` record-store wall): `PRESS` + stroked `INGS`, meta, 3 stats (12 / 2,300 / 1971—79).
- **Toolbar** (ash): search (`input[type=search]`, matches `data-search` = title + artist + cat + genre + year), custom-styled sort `<select>` (Catalogue ↑ · Year oldest · Year newest · Most spun), 6 genre chips with counts (All 12, Hard bop 3, Modal 3, Free jazz 2, Cool 2, Fusion 2), live result count (`Showing n of 12 pressings`), condition legend (NM / EX / VG+).
- **12 LP cards** (`article.lp`, 4→3→2→1 columns, `perspective: 1400px`): duotone cover photo, catalogue tag, genre pill, two-digit year watermark, title / artist · year, `Sleeve notes +` button, condition + spin count footer. **Back face** (ink panel): sleeve note, Side A/B track lists (6 tracks each, durations), 4 specs (Label Kissa House Pressings · Pressed · Condition · Spun), amber `Request this spin` → `reserve.html?item=K77-xxx`. Flip: `rotateY(180deg)` 0.72 s, `inert` swaps between faces, focus moves into the back and returns to the flip button; Escape un-flips.
- **Empty state** (dashed panel): "No sleeve matches that." + `Clear filters` (resets genre/search/sort & refocuses search).
- **Care & grading** section: 3 cells (Grades / Cleaning / Donation shelf).

<details>
<summary><strong>12-LP catalogue data (titles are fictional; cover photos are Pexels)</strong></summary>

| Cat | Title | Artist | Year | Genre | Cond. | Spins | Cover photo ID |
|---|---|---|---|---|---|---|---|
| K77-001 | Concrete Nocturne | Reiji Aoki Quartet | 1971 | Modal | NM | 214 | 13516387 |
| K77-002 | Sōtō Blues | Mariko Fujii Trio | 1972 | Hard bop | VG+ | 178 | 12858796 |
| K77-003 | Late Set, No. 7 | Jun Ishikawa Quintet | 1973 | Hard bop | NM | 301 | 25460139 |
| K77-004 | Red Lantern Suite | Hana Sasaki Group | 1974 | Free jazz | EX | 96 | 7605371 |
| K77-005 | Glass Morning | Toshi Amemiya | 1975 | Cool | VG+ | 142 | 1135995 |
| K77-006 | Paper Moon Standards | Kiyomi Ueda Trio | 1976 | Cool | NM | 255 | 3391930 |
| K77-007 | Basalt | Tsuyoshi Kano Orchestra | 1977 | Modal | EX | 88 | 6319178 |
| K77-008 | Crossover Studies, Vol. 1 | The K-77 Workshop Band | 1977 | Fusion | NM | 132 | 31869531 |
| K77-009 | Night Ferry | Hiroshi Takagi Quartet | 1978 | Modal | VG+ | 166 | 37210791 |
| K77-010 | Broom & Sleeve | Yuko Nakanishi Duo | 1978 | Free jazz | EX | 74 | 10676928 |
| K77-011 | Horn Song | Kagami Takashi Ensemble | 1979 | Fusion | NM | 121 | 1300578 |
| K77-012 | Last Train, Shibuya | Noboru Sato Band | 1979 | Hard bop | VG+ | 149 | 6868003 |

</details>

### 3.3 `acoustics-lab.html` — The K-77 listening instrument
- **Page hero** (`2081169` concrete interior): `ACOUSTICS` + stroked `LAB`, 音響実験室 in the meta line, stats 900 Hz / 8 W / 40 W.
- **Instrument grid** (controls panel left, preview + chart + readouts right; stacks with visual first ≤1040 px):
  - **Presets** — `House standard` (900 Hz · 12 dB/oct · 0.0 dB · 52 mV · closing) · `Late-night low` (700 · 18 · −2.0 · 46 · side B) · `Horn-forward` (1400 · 12 · +1.5 · 56 · closing) · `Archive reference` (900 · 24 · 0.0 · 58 · global NF on · house lights). Active preset is amber; any manual change clears it.
  - **01 Horn crossover** — frequency range 300–4500 Hz / 50 step, slope segmented buttons 6/12/18/24 dB/oct, horn trim −6…+3 dB / 0.5 step. Each range shows an amber fill (`--pct`) and mono `<output>`.
  - **02 300B tube bias** — cathode bias 30–70 mV, channel balance −3…+3 dB, "Global negative feedback (−6 dB, lowers odd harmonics)" switch.
  - **03 Room lighting** — 4 buttons with CSS swatches: Closing time (amber), Side B (crimson), House lights (ash), Cleaning day (cool daylight).
  - **Actions** — `Copy configuration` (clipboard + toast) and `Reset to house`.
  - **Live preview** — `13034007` concrete room photo re-lit by CSS overlay per lamp preset; HUD label + caption update (`aria-live`).
  - **SVG response chart** (viewBox 680×300, 8 log x-ticks, dB grid +0/−10/−20/−30): woofer low-pass (ash dashed), horn high-pass (crimson dashed, trim gain), summed curve (amber 2.6 px + drop-shadow), crossover marker dot + `fc … · … dB` label; `<desc>` updated every change.
  - **8 readout tiles** — Crossover, Horn trim, Cathode bias (52 mV), Dissipation (27.0 W), Operating class (Sweet spot / Cool bias / Hot bias), Headroom, Balance (Centre / L 1.0 dB / R 1.5 dB), Harmonics (H2 / H3 + even/odd + NF flag).
  - **Verdict line** (`aria-live`) — composes tone (Woofer-led and dark / Warm and balanced / Presence-forward / Horn-led and bright) + bias phrasing + trim phrasing + room-lighting sentence.
- **Signal path** — 6 nodes (Idler Deck · Step-up · Type-77 Triode · Horn handover · K-77 Array · Poured concrete); the crossover node mirrors the slider (`[data-sp-xover]`, `[data-sp-slope]`).
- **Bench notes** — 3 cards explaining crossover / bias / light; link to Reserve.

**Math used (all client-side, no dependencies):**
- order `n = slope / 6`; `LP(f) = 1/√(1+(f/fc)^(2n))`; `HP(f) = 10^(trim/20)/√(1+(fc/f)^(2n))`; `Sum = 20·log10√(LP²+HP²)`; 161 log-spaced samples 20 Hz–20 kHz.
- bias: `P = bias_mV × 0.52 W` (52 mV → 27.0 W = 68 % of the 40 W 300B plate limit); class thresholds <55 % Cool, <79 % Sweet spot, ≥79 % Hot; `headroom = 20·log10((40−P)/8)`; `H2 = 0.9 + (bias−30)×0.02 %`; `H3 = max(0.15, 1.6 − (bias−30)×0.035) %` (×0.62 when NF on).
- `window.KissaLab.get()` returns the current state (used by QA).

### 3.4 `reserve.html` — Booths, reservation modal, FAQ
- **Page hero** (`31636027` concrete bay): `RESERVE`, ご予約, stats 4 / 6 / ¥1,000–1,500.
- **Spin banner** (`[data-spin-banner]`, hidden by default): appears when arriving with `?item=K77-004` from the Pressings wall; shows `K77-004 — Red Lantern Suite · Hana Sasaki Group`, prefills `#res-spin`, `Remove request ×` clears select + banner + query string (`history.replaceState`).
- **4 booth cards** (photo, code, seat badge, description, 3 bullet specs, amber reserve button that opens the modal with `data-booth`):
  - **B-01 Counter Window** — 2 seats · faces the horn wall (`14475406`) — code `counter`
  - **B-02 Horn Row** — 4 seats · centre, 1.9 m from horns (`37789335`) — code `horn`
  - **B-03 Concrete Alcove** — 2–6 seats · whole table behind the wool curtain (`17740994`) — code `alcove`
  - **B-04 Late Booth** — 2 seats · from the 00:30 session, lower volume (`18337073`) — code `late`
- **Process strip** — 3 steps (Choose a night / We hold the booth / Sit, listen).
- **FAQ** (ash paper) — 8 independent accordion items (walk-ins, cover charge, late sets, record requests, children 18+ policy, photography, cancellations, accessibility); `aria-expanded` + `aria-controls`; 8/8 open and close; header CTA opens the modal.
- **Visit** section — address, hours, reservations, cover charge; "Four house rules" panel.
- **Reservation `<dialog>`** (`showModal()`, native focus trap, `aria-labelledby`, backdrop click closes, Escape closes, body scroll lock, focus returns to the opener, full reset on every open):
  - **Step 1 Night** — `<input type="date">` (`min = today`, `max = today+60`), 4 session radio cards (18:30 Early — 4 seats left / 20:30 Prime — 2 left / 22:30 Second — 6 left / 00:30 Late — 3 left), party stepper 1–6 (default 2). Validation: *Choose a night for your reservation* · *That date has passed — pick tonight or a later night* · *Mondays are record-cleaning days — the bar is closed. Pick Tuesday to Sunday* · *We hold bookings up to 60 days ahead — pick a closer date* · *Choose a session time.*
  - **Step 2 Booth** — 4 booth radio cards, Name (≥2 chars), Phone or email (email regex or ≥7 digits), Notes (optional), Request-a-spin `<select>` (12 LPs + "No request"). Validation: *Choose a booth* · *<Booth> seats N — choose a larger booth or lower the party size* · *Tell us who the booth is for* · *Add a phone number or email so the counter can confirm* · *That email does not look complete — check the address* · *That phone number looks too short — include the area code*.
  - **Step 3 Confirm** — summary `<dl>` (Night in long form, Session label, Booth + note + seats, Party, Name, Contact, Notes, Spin request, Cover charge with breakdown + note), quiet-listening checkbox with validation, amber/crimson `Confirm reservation`.
  - **Success** — `K77-xxxx` reference, guest name, condensed summary, `Book another night` (resets to a clean step 1, keeps the spin request) and `Done` (closes). Cover formula: ¥1,500 Fri–Sun / ¥1,000 Tue–Thu × party, paid at the counter (demo only — nothing is sent anywhere; it is a front-end template flow).
  - Step dots (`aria-current="step"`, `.is-done`), `Back` / `Continue` / `Confirm reservation` visibility by step, errors `role="alert"` cleared on input.

---

## 4. Web Audio (opt-in)

`assets/js/site.js` — toggled by any `[data-audio-toggle]` (header and drawer stay in sync, `aria-pressed`, label `Vinyl off ↔ Vinyl on`, `html[data-audio]`, `window.Kissa.audio()` → `{on, state, chords}`).
- **Crackle:** 3.2 s looped noise buffer with 90 random pops → high-pass 1100 Hz → low-pass 5200 Hz → gain 0.22 → master.
- **Jazz pad:** slow 4-chord cycle every 4.8 s — **Dm9 → G13 → Cmaj9 → A7♭13** — sine + detuned triangle layers per note, 0.7 s attack, 4.6 s tail, low-pass 760 Hz, ±4 cent tape-wobble LFO on each voice.
- Master fades in 0.5 s to 0.9; off fades 0.3 s then `AudioContext.suspend()`. Nothing plays until the user clicks.

---

## 5. Accessibility & motion

- Skip link; single `<h1>` per page; landmark `main`/`header`/`footer`/`nav`/`aside`; `aria-current="page"`.
- Visible `:focus-visible` 2 px amber outline on every control; drawer focus trap + Escape + backdrop + focus return; native `<dialog>` traps focus & marks the page inert.
- Flip cards: `inert` toggling on faces, `aria-expanded` on `Sleeve notes`, focus moves to `Back ×` and back; Escape un-flips.
- Live regions: plate caption, ledger summary, room-preview caption, lab verdict, archive count, toast.
- Decorative imagery has `alt=""` + `aria-hidden` wrappers; content photos carry descriptive alt text; every input has a label (visually hidden where the design calls for it).
- Contrast: ash `#E5E7EB` on slate `#0E1114` ≈ 16:1; amber on slate ≈ 9:1; crimson `#DC2626` used only for large/decorative type, dots and on `#B91C1C` on ash for small labels (`#B91C1C` on `#E5E7EB` ≈ 5.5:1).
- `prefers-reduced-motion: reduce`: animations/transitions effectively off, smooth scroll off, hero pointer/scroll parallax not bound.

---

## 6. File map

```
templates/kissa-brutalist-70s/
├── index.html              4-plane hero stage, filmstrip, ledger, room, system, pour, CTA
├── pressings.html          12-LP wall archive, filters, 3D flip sleeve notes, care
├── acoustics-lab.html      crossover / tube bias / lamp presets / SVG response chart
├── reserve.html            4 booth cards, 3-step <dialog> reservation, 8 FAQ, visit
├── sandbox.config.json     {"template":"static"}
├── README.md               this file
└── assets/
    ├── fonts.css           self-hosted WOFF2 (Archivo Black, IBM Plex Sans 400/500/600,
    │                       IBM Plex Mono 400/500, Noto Serif JP subset 'Kissa JP') as data URIs
    ├── css/
    │   ├── base.css        tokens, reset, chrome, drawer, footer, buttons, page-hero, toast
    │   ├── home.css        stage planes, filmstrip, ledger, room, system, pour, CTA
    │   ├── pressings.css   toolbar, chips, LP flip cards, empty state, care
    │   ├── lab.css         control panel, lamps, room preview, chart, readouts, verdict
    │   └── reserve.css     booth cards, spin banner, process, FAQ, visit, modal
    ├── js/
    │   ├── site.js         drawer, Web Audio, toast, stage parallax, footer year
    │   ├── home.js         plate switcher (+ keyboard) + 5-night ledger renderer
    │   ├── pressings.js    filter / search / sort / empty state / flip + Escape
    │   ├── lab.js          state, chart drawing, readouts, presets, clipboard
    │   └── reserve.js      spin prefill, modal steps & validation, summary, FAQ
    └── img/
        ├── kissa-turntable.webp   rembg cut-out (source Pexels 35886668)
        ├── kissa-record.webp      rembg cut-out (source Pexels 1300578)
        ├── kissa-amp.webp         rembg cut-out (source Pexels 4016631)
        ├── kissa-horn.webp        rembg cut-out (source Pexels 33973710)
        └── noise.png              128×128 raster grain tile (8.6 KB)
```

**Deployment:** `python3 kissa-work/deploy.py`-style Define API POST to `https://codesandbox.io/api/v1/sandboxes/define?json=1` with every HTML/CSS/JS text file; local images (`assets/img/*.webp|png`) and fonts are inlined as `data:` URIs (the static API stores text only); photographs stay on `images.pexels.com` pinned with `&fm=jpg`. `README.md` is not uploaded. **Never upload `package.json`** — CodeSandbox would switch to bundler mode and serve `text/html` for CSS/JS; `sandbox.config.json` = `{"template":"static"}` prevents that.

---

## 7. 5-minute remix guide — 6+ professions

Everything is copy + three data objects (`DAYS`/`LP` in `home.js`, `LPS` in pressings.html, `PRESETS`/`LAMPS`/`BOOTHS`/`LPS` in `lab.js`/`reserve.js`). No build tools.

| # | New profession / venue | What to change in 5 minutes | Keep |
|---|---|---|---|
| 1 | **Vinyl mastering studio / indie record label** ("Cut & Press") | Rebrand masthead (`.brand__name`, `brand__mark`), swap hero plates for studio/lathe photos, change colophons in `LP` + pressings table to real catalogue, rename `Pressings` → `Catalogue`, `Reserve` → `Book a session`, change `---amber` CTA labels; hero cut-out turntable stays perfect | 4-plane stage, flip cards, lab chart, modal flow |
| 2 | **Hi-fi showroom / audio dealer** ("Listening Showroom") | `system` cards → product line-up with prices (spec `<dl>` already there), `pour` cards → demo-room booking tiers, `Acoustics Lab` stays as product configurator (rename readouts), footer/hours → opening hours; swap `--slate` for deep graphite `#101418` + `--amber` for hi-fi green if the amber reads too "bar" | Presets, chart, readouts, clipboard |
| 3 | **Specialty coffee roastery / listening café** ("Roastery & Listening Bar") | `pour` cards → real drink menu, `ledger` → "what's brewing / what's spinning" pairing board, `LP` data → house playlists, hero plates → roastery/counter photos (`13034007`, `17740994`), CTA cover charge → tasting flight price | Ledger engine, filmstrip, modal |
| 4 | **Barber shop / "listening barbers"** | `booths` → chairs with seat counts (change `BOOTHS` caps & labels), `LP` ledger → "cuts of the day" schedule, FAQ copy → walk-ins, lateness, kids policy; `pour` → grooming add-ons; reserve modal works unchanged for chair bookings | Modal validation, FAQ, ash/dark bands |
| 5 | **Indie cinema / film society** ("Reel Room 77") | `KISSA · 77` top band → `REEL · 77`, filmstrip frames → stills from the programme, `ledger` → screening times (swap `LP` array for film titles/years), `pressings` cards → "past programmes" with flip notes as synopsis, `booths` → seat types, `pour` → snack bar | Filmstrip, flip cards, dialog |
| 6 | **Radio station / podcast studio** ("Studio B1F") | Ledger → weekly broadcast schedule (5 tabs = Mon–Fri), `system` cards → microphones / console / monitors / tape, `Acoustics Lab` copy → mixing desk & room treatment (keep the SVG chart as a "signal chain" plot), reserve modal → studio slot booking; reuse `kissa-amp.webp` as a "console" object | Everything structural |
| 7 | **Architecture / interior design studio** | Hero plates are already brutalist concrete (`31636027`, `2081169`, `33861679`), swap the `room` section into a project case-study (keep the overlapping image stack + `specs` dl), `ledger` → "projects on the boards", `pressings` → built-work archive, `lab` → material/palette & lighting lab (4 lamp presets become 4 lighting schemes) | 4-plane stage, specs, lamps |
| 8 | **Boutique bottle shop / listening wine bar** | Keep the whole layout; rename `pour` cards to the wine list, `ledger` to "tonight's pours & sides", `cover charge` → tasting fee. Amber/crimson already reads as candle/vinyl label | All controls |

**Quick edits recipe:**
1. Find & replace brand strings (`Bar Kissa 77`, `KISSA`, `77`, `Shibuya`, `喫茶七七`, `音楽喫茶`) in the four HTML files + the three JS data blocks (`LP`, `DAYS`, `BOOTHS`, `LAMPS`) + `.brand__mark` text.
2. Swap photo IDs: every Pexels URL uses `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=<1600|1200|900|400>&fm=jpg` — keep `&fm=jpg` (AVIF responses can fail to paint in headless Chromium). Re-run a HEAD check on new IDs.
3. Re-tint: edit the palette tokens at the top of `assets/css/base.css` (`--slate`, `--ash`, `--amber`, `--crimson`); amber/crimson glow gradients are in `home.css` (`.stage__l2 .glow`, `.plate::after`, `.cut::before`) and `lab.css` (`.light-*`).
4. Re-subset JP glyphs only if you change the Japanese copy: `python3 kissa-work/subset_jp.py` (reads all HTML, subsets `NotoSerifJP.ttf` to used CJK glyphs, appends `@font-face 'Kissa JP'` to `assets/fonts.css`); rebuild latin fonts with `kissa-work/build_fonts.py`.
5. Re-deploy: run the Define API script (`kissa-work/deploy.py`, adjust `ROOT`), note the new sandbox id, verify with `kissa-work/verify/*.mjs` (`LIVE=https://<id>.csb.app`).

---

## 8. Verification (live `https://qg5d62.csb.app/`, headless Chromium)

Harnesses live in `kissa-work/verify/` (`lib.mjs`, `sweep.mjs`, `index.mjs`, `pressings.mjs`, `lab.mjs`, `reserve.mjs`); results JSON under `kissa-work/live/`.

| Run | Scope | Result |
|---|---|---|
| **Live sweep — desktop 1440×900** | 4 pages × (0 px overflow, 0 app console/page errors, all images painted, single h1, fonts loaded, title, footer year) | **28 / 28 pass** — 0 px overflow on all 4, 0 app errors, index 22/22 imgs, pressings 13/13, lab 2/2, reserve 5/5 |
| **Live sweep — mobile 390×844** | same + drawer open / focus-inside / Escape-close / close-button / 4 links on each page | **52 / 52 pass** |
| **Live sweep — landscape 844×390** | same | **52 / 52 pass** |
| **Live index interactions** | 6 filmstrip plates + keyboard (→/←/Home/End), 5 day tabs × 6 rows (all 30 open/collapse + liner notes + pour pairing + request links), audio on/off (AudioContext running + suspended, labels, data attr), CTA hrefs, pointer `--mx` + scroll `--sy` parallax | **41 / 41 pass** |
| **Live pressings interactions** | 6 genre chips (counts 3/3/2/2/2/12), search (title, artist, cat, empty state + reset, combined filter), 4 sort orders, **12/12 flips open + close** (inert toggling, focus management, 6 tracks, link), Escape, back-face fit (no clipping), wall → `reserve.html?item=K77-003` banner + select prefill | **29 / 29 pass** |
| **Live acoustics-lab interactions** | initial readouts, all 4 presets (state + controls + lamp), xover slider (min/mid/max + chart redraw + marker + verdict), 4 slopes, trim extremes, bias 30/52/66 (W, %, class, headroom, verdict), balance L/R, NF switch, 4 lamp presets (4 distinct overlays), reset + toast, clipboard copy (header + values), signal-path tags | **42 / 42 pass** |
| **Live reserve interactions** | 8/8 FAQ open/close + independent open, modal open (focus, scroll lock, min/max), step-1 errors (empty, past, Monday, +61 days, session), step-2 errors (booth, capacity, name, email, short phone), summary values + cover ¥4,500 on Friday ×3, agree gate, confirm → `K77-xxxx` ref, book-another reset, Escape/backdrop/close-button close + focus return + unlock, booth preselect, `?item` banner + clear | **50 / 50 pass** |

**Total: 294 checks, 0 failures.** All 42 `<img>` elements across the 4 pages load with `naturalWidth > 0`; 34 are remote Pexels URLs pinned `&fm=jpg`, 8 are inlined local rembg cut-outs (4 hero + 4 on the System cards). 24 distinct Pexels source photographs.

**Environment notes (things that shaped the code):**
- In this 4 GB container, headless Chromium's renderer crashed while scrolling pages that had (a) `backdrop-filter` on a fixed masthead, and (b) an SVG `feTurbulence` noise overlay with `mix-blend-mode` on full-width sections. Both were replaced: solid `rgba(12,15,18,.96)` header, gradient filmstrip, and the 128×128 raster grain PNG tile (no blend modes). `.reveal` hooks remain in the markup but are inert (content always visible) — the scroll-reveal transitions triggered the same renderer crash in this container. These choices are also just cheaper on low-end phones.
- Host noise: first visits to `*.csb.app` show CodeSandbox's "Yes, proceed to preview" gate (the harness clicks it) and emit a few `/api/v1/sandboxes/{id}/phishing` CORS/400 console lines — filtered as host errors, not app errors. The "Open Sandbox" pill in the bottom-right of screenshots is injected by CodeSandbox.
- No zip archive was created (per brief).

---

## 9. Pexels photo provenance (24 source photos, all verified HTTP 200 + painted)

Pattern: `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=<W>&fm=jpg`

| Pexels ID | Photographer | Where it appears |
|---|---|---|
| 37789335 | Tugce Turan | hero plate 01 "Horn wall", filmstrip 01, booth B-02 |
| 31636027 | Man Lau | hero plate 02 "Concrete bay", reserve hero |
| 14475406 | HU HU | hero plate 03 "Counter at nine", booth B-01 |
| 17740994 | Mirac Sendil | hero plate 04 "Record bar", room inset, filmstrip 04, booth B-03 |
| 13034007 | Jimmy Chan | hero plate 05 "Lightwell", lab live preview |
| 29396283 | Sydney Sang | hero plate 06 "Wall of sleeves", pressings hero |
| 33861679 | Ayush Sinha | room main photo (concrete stair) |
| 2081169 | David Yu | acoustics-lab hero |
| 18337073 | Oleksii Piekhov | booth B-04 |
| 13516387 | Mathias Reding | LP K77-001 cover |
| 12858796 | Andre Moura | LP K77-002 cover |
| 25460139 | Victor Cayke | LP K77-003 cover |
| 7605371 | Eva Bronzini | LP K77-004 cover |
| 1135995 | Bob Clark | LP K77-005 cover |
| 3391930 | Miguel Á. Padriñán | LP K77-006 cover |
| 6319178 | Erik Mclean | LP K77-007 cover |
| 31869531 | Alina Rossoshanska | LP K77-008 cover |
| 37210791 | Diana ✨ | LP K77-009 cover |
| 10676928 | Ron Lach | LP K77-010 cover |
| 1300578 | Diana ✨ | LP K77-011 cover **+ rembg cut-out `kissa-record.webp`** |
| 6868003 | cottonbro studio | LP K77-012 cover |
| 35886668 | Lisa Fotios | `rembg` cut-out `kissa-turntable.webp` (hero L4 + System H-01) |
| 4016631 | Dayvison Tadeu | `rembg` cut-out `kissa-amp.webp` (hero L4 + System H-02) |
| 33973710 | pooliwattano P | `rembg` cut-out `kissa-horn.webp` (hero L4 + System H-03) |

Cut-outs: `rembg` (`isnet-general-use` model), alpha-trimmed ±8 px, resized to max 1200/900/800 px, WebP q86. No copyrighted Pinterest/Instagram imagery; no AI-generated imagery.

---

## 10. Search & typo-alias block (dense, for catalogue search)

**Identity:** Bar Kissa 77 · `templates/kissa-brutalist-70s` · live `https://qg5d62.csb.app/` · 4-page static website template · 1970s Japanese Brutalist Concrete & Vinyl Listening Room (Jazz Kissa) · Shōwa 52 (1977) · Tokyo / Shibuya basement record bar.

**Primary keywords:** 70s, 1970s, 70's, 1970's, seventies, 1977, Showa 52, Shōwa, kissa, kissaten, jazz kissa, jazz-kissa, record bar, vinyl bar, vinyl listening room, listening room, listening bar, vinyl cafe, hi-fi, hifi, high-fidelity, audiophile, turntable, record player, 12-inch LP, LP archive, pressings, sleeve notes, vinyl records, album covers, brutalist, brutalism, brutalist architecture, concrete, board-formed concrete, Japanese brutalism, Tokyo, Shibuya, Japan, Japanese, jazz, modal jazz, hard bop, free jazz, cool jazz, fusion, 1970s jazz, tube amplifier, vacuum tube, 300B, triode, single-ended, horn speaker, horn array, alnico, crossover, acoustics lab, frequency response, frequency curve, room lighting, booth reservation, reserve, booking modal, FAQ, night ledger, filmstrip, 3D flip cards, 4-plane parallax, cutout, cut-out, transparent cutout, rembg, Web Audio, vinyl crackle, jazz chords, opt-in audio, archivo black, IBM Plex, self-hosted WOFF2, Japanese typography, 音楽喫茶, 喫茶七七, 音, 音響実験室, ご予約.

**Typos & aliases (typo-tolerant search):** templete, tempalte, templat, themplate, templae, webstie, websit, wedsite, portofolio, portfoli, portfolo, porfolio, parralax, paralax, parallaxx, parrallax, cutoutt, cut out, cut-out, rembg, rem-bg, brutalistt, brutlist, brutalis, brutalismm, brutelist, architechture, architure, archetecture, consrete, concrte, concret, vinal, vynil, vinyls, vinly, vinyil, turnatable, turntablee, turn table, hifi, hi fi, highfidelity, kisssa, kisa, kisah, kissaten, kissaten bar, jazz kisa, jazz-kisah, 70s templete, 1970 templete, 1970s portofolio, 1970s template, seventies template, retro vinyl template, vinyl template, record store template, record shop website, vinyl shop template, jazz bar template, listening bar website, coffee bar template, audio store template, hifi shop template, sound room template, speaker store template, amplifier shop template, music room template, vinyl cafe template, japanese bar template, izakaya template, Tokyo bar template, brutalism website, concrete architecture template, brutalist portfolio, parallax hero, cutout hero, flip card template, reservation modal template, booth booking template, acoustics calculator, crossover calculator, tube bias calculator, vinyl crackle audio, csb.app template, codesandbox static template, html css js template, no-build website template.

---

*Built for the 40-a-day era-template wave, 2026-12-16. Brand and catalogue copy fictional; photography Pexels License (free for commercial use, no attribution required — credited above as good practice).*

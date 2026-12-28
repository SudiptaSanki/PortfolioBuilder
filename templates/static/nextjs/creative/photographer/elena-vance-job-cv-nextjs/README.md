# Elena Vance — Staff Systems Engineer · **Job / Career / CV Portfolio**

> **Portfolio Type:** **Job / Career / CV Portfolio** — a candidate-facing career portfolio built to be read by hiring managers, recruiters and staff/principal interview panels, not just admired as a landing page.
> **Architecture:** **Swiss Kinetic Typography + Interactive 3D Isometric Topology** — deliberately **no** background-photo + `rembg` cutout + 6-plate grid formula.

A dark, technical, Swiss-grid job portfolio for fictional Staff Systems Engineer **Elena Vance**. Giant kinetic display typography leads; an interactive isometric server-node topology canvas carries live telemetry; a cursor-following case-study preview table expands into sticky split-scroll chapters; and every recruiter path ends in a working printable CV sheet or direct role-brief `<dialog>`. Built with **Next.js 15 App Router** (`output: 'export'`) and deployed as a static CodeSandbox bundle.

- **Live:** https://5d7tch.csb.app/
- **Editor:** https://codesandbox.io/s/5d7tch
- **Source:** `templates/elena-vance-job-cv-nextjs/`
- **Stack:** Next.js **15.5.31** App Router · React **19.1.1** · React DOM **19.1.1** — zero UI/CSS/animation libraries, zero runtime CDN, zero external fonts
- **Build:** `npm install && npm run build` → `out/` (static export; 22 text files, 2.81 M chars, deployed through the CodeSandbox Define API with `sandbox.config.json = {"template":"static"}`)
- **Screenshots (captured from the live `csb.app` URL):**
  - `downloads/elena-vance-job-cv-live.png` — live 1440 × 900 hero with HUD cursor and isometric topology
  - `downloads/elena-vance-job-cv-sections.png` — live 1440 × 1464 six-tile section tour (Experience, Stack, Cases, Credentials, CV/Contact, CS-01 deep-dive dialog)
- **Verification harness:** `elena-verify/verify-v2.mjs` — **427 live checks passed, 0 failed** across `1440×900`, `390×844`, `844×390` and `prefers-reduced-motion` (`desktop 111/111`, `mobile 105/105`, `landscape 106/106`, `reduced 105/105`), plus **431/431 local checks** including preloader boot timing. **0 app console/page errors; 0px horizontal overflow at every viewport; Zero-CLS 0.0006–0.0027; Hover-Delta 100%.**

---

## 1. What this is

| Field | Value |
| --- | --- |
| **Persona** | **Elena Vance** — Staff Systems Engineer · Control planes · Storage · Observability |
| **Fiction** | 11 years across **Stratum9** (2022–present, London/Remote), **Quanta Relay** (2019–2022), **Vellum Cloud** (2017–2019), **Cardinal Stack** (2015–2017); MSc Edinburgh, BSc Bristol; 3 granted patents; 5 certifications; 2 talks; fictional sample data |
| **Archetype** | **Job / Career / CV Portfolio** (candidate targeting Staff / Principal Systems roles) |
| **Availability** | “Open to Staff / Principal Systems Roles · Remote or London” · Available Feb 2027 · 4-week notice · replies < 1 business day |
| **Hero architecture** | **Typographic kinetic masthead + embedded isometric topology instrument** — no 2-column photo/text split, no background photo, no cutout |
| **Visual language** | Swiss International grid meets systems-console telemetry: 12-col implied grid, hairline rules, oversized Bricolage Grotesque display type, JetBrains Mono metadata, one signal cyan accent |
| **Palette** | Deep Graphite `#080C10` (60%) · Crisp Frost `#F8FAFC` + Steel Slate `#94A3B8` (30%) · Signal Cyan `#06B6D4` / `#22D3EE` (10%) |
| **Type** | Bricolage Grotesque variable 200–800 (display) · IBM Plex Sans 400/500/600 (body) · JetBrains Mono 400/500/700 (data, labels, HUD) |
| **Fonts** | Self-hosted WOFF2 data URIs in `app/fonts.css` (365 KB CSS) + three `<link rel="preload" as="font">` hints from `app/font-preloads.js`; **zero Google Fonts / CDN requests** |
| **Photography** | 5 free-licence Pexels photos inlined as data URIs: 4 case-study field plates (`cs1`–`cs4`) + 1 recruiter-dialog aside. No photo in the hero. Original fetch URLs were pinned with `&fm=jpg`; records live in `app/lib/images.js` |
| **Motion** | Terminal preloader with shutter wipe · scramble nav links · kinetic line reveals · pointer-reactive headline shift (opposing ±9/13 px) · infinite ticker · animated canvas packets · crosshair/coordinate HUD cursor · cursor-following case preview · sticky split-scroll chapter · native `<dialog>` transitions |

### The five usable sections

| # | Section | Route anchor | What a recruiter gets |
| --- | --- | --- | --- |
| 00 | **Hero** | `#top` | Name, role, discipline, availability badge, location, 4 career stats, two CTAs, live isometric topology |
| 01 | **Experience Timeline** | `#experience` | 4 roles with dates, location, scope and 3 measured bullets each (p99 `840 → 118 ms`, `9.6M ops/s`, `$4.1M / yr` saved, `41% → 78%` utilisation, `1.2 TB/month` migration, `42 s → 1.8 s`, `6 h → 22 min`) |
| 02 | **Technical Stack & Proficiency Matrix** | `#stack` | 4 domains, 21 graded skills (12 Expert / 7 Proficient / 2 Working) with 5-segment meters + 10 also-fluent tools |
| 03 | **Engineering Case Studies** | `#cases` | 4 deep problems: CS-01 control-plane tail, CS-02 latency-aware bin-packing, CS-03 zero-window migration, CS-04 tail-based tracing — index table, floating preview, expandable sticky split-scroll chapter, `<dialog>` deep dive |
| 04 | **Education, Patents & Certifications** | `#credentials` | 2 degrees, 3 granted patents (US numbers), 5 certifications, 2 conference talks |
| 05 | **CV & Recruiter Contact** | `#cv-contact` | Printable A4 CV `<dialog>` with `window.print()`, copyable direct email, looking-for brief, recruiter contact `<dialog>` with validator and mailto draft |
| — | **Footer** | — | Clean two-line footer: identity/stack note + email/status/back-to-top |

---

## 2. Why this is NOT the old 4-plane / 6-plate formula

This build was deliberately commissioned against the “bg photo + rembg cutout + 6-plate grid” template shape. The following are hard facts in the DOM, not claims:

- `.hero` contains **zero** `<img>`, **zero** `.asset` elements and **zero** background photos. Automated check: `document.querySelectorAll('.hero img, .hero .asset').length === 0`.
- There is **no** `hero__bg-plate`, `hero__cutout-plane`, `hero__cutout`, `hero-bg`, `exp-band`, or plate grid anywhere in `app/`.
- `app/styles/assets.css` was trimmed to **only** `cs1`, `cs2`, `cs3`, `cs4`, `contact` — the old `heroBg`, `expBand` and `cutout` payloads are gone.
- Typography is the hero: two lines of `clamp(4.4rem, 14.2vw, 13.6rem)` Bricolage Grotesque, with the second line indented up to 88 px and a cyan full-stop block.
- The only hero visual asset is code: a 960 × 600 canvas drawing an isometric floor grid, 7 rack cubes, 11 links and animated packets, with 7 accessible HTML hotspot buttons layered over the projected nodes.

---

## 3. Layer-by-layer interaction architecture

| Layer | Component | What it does | Reduced-motion behaviour |
| --- | --- | --- | --- |
| **Boot overlay** | `Preloader.jsx` | Terminal boot lines (`ELENA.VANCE // SYS_INIT`), three boot rows, progress track, then two graphite shutter panels wipe up/down at 0.43 s and unmount at 0.98 s | Skipped: CSS `display:none`, JS unmounts immediately, scroll never locks |
| **Precision cursor** | `HudCursor.jsx` | Fine-pointer desktop only (>900 px): crosshair X/Y hairlines, cyan ring, cyan dot, live `SCAN/TARGET` mode + `X #### Y ####` coordinate readout; ring expands over links/buttons, contracts on press; native cursor hidden only while active | Component not mounted; native cursor returns |
| **Sticky header** | `Header.jsx` | Fixed 64 px bar, 2 px scroll-progress bar (`scaleX`), 4 scramble-text links (hover/focus decode with glyphs then settle), live `01 / 05 · EXPERIENCE` section indicator, CV + Contact buttons; ≤920 px swaps to a full-height drawer with 5 scramble links and both dialog actions | Scramble disabled (label stays still); drawer and CSS hover deltas remain |
| **Hero** | `Hero.jsx` | Status badge, location/edition meta, kinetic `ELENA / VANCE.` masthead, role line, infinite ticker strip, tagline, 2 CTAs, fineprint, 4 career stats; pointer move writes `--mx/--my` which shift the two headline lines in opposite directions | Pointer listeners attach but all vars set to 0; ticker animation `none`; line-in animation resolves instantly |
| **Topology instrument** | `TopologyCanvas.jsx` | Canvas scene + live readout (node code, region, name, role, p99 latency, throughput, load meter). 7 nodes: LHR-EDGE, LHR-CTRL, FRA-LEDGER, AMS-CACHE, IAD-OBS, SIN-REPLICA, NRT-EDGE. 11 links, 2 packets per link. Telemetry jitters every 1.1 s. Hover/focus/click on hotspots updates the active node; selected cube + incident links turn cyan; packet loop pauses off-screen via `IntersectionObserver` | Static snapshot at t=0.35 s, telemetry frozen at base values, no rAF packet loop |
| **Case table** | `CaseStudies.jsx` | 4-row index with columns Code / Problem / Domain / Headline metric / +−. Clicking a row expands its chapter and collapses the previous one. On desktop, hovering a row opens a 320 px floating preview card that follows the cursor with viewport clamping; pointer-events none | Floating preview suppressed; row click/accordion still works |
| **Case chapter** | `CaseStudies.jsx` | Sticky left column (photo, tag, title, 3 metrics, stack tags, primary deep-dive button) + long right column (problem & constraint, 4 architecture steps, 4 measured outcomes, “what broke first”). `position: sticky; top: 86px` on >980 px; static stack below | Sticky retained (layout, not animation); chapter entrance animation off |
| **Case deep dive** | `CaseDialog.jsx` + `CaseDiagram.jsx` | Native `<dialog>` with problem, 3 trade-offs (1 chosen / 2 rejected), hand-authored SVG architecture schematic, 4-step explanation, 4 result cards, lesson; footer “Contact for roles” hands off to the contact dialog | Dialog still works; CSS transition instant |
| **CV dialog** | `CvDialog.jsx` + `CvSheet.jsx` | Screen preview of the A4 CV; “Print / Save PDF” adds `body.is-printing-cv` and calls `window.print()`; `@media print` hides app chrome/dialogs and prints a white A4 sheet with dark ink; 2-page PDF validated locally | Print unaffected |
| **Recruiter dialog** | `ContactDialog.jsx` | 7-field form (name, company, email, role, role type select, team/location, brief), inline `role="alert"` validation, first-invalid focus, deterministic `EV-2026-####` reference, summary panel, mailto draft, copy-brief, “Send another”, full reset on close, Escape/backdrop close, scroll lock | Dialog works; transitions instant |
| **Reveal system** | `Portfolio.jsx` | `IntersectionObserver` adds `.is-inview` for opacity + 16 px translate only. All `[data-reveal]` elements visible under reduced motion and in `<noscript>` | Everything visible immediately |

### Header section indicator + progress math

- Progress: `scaleX(clamp(window.scrollY / (scrollHeight - innerHeight), 0, 1))` written in a rAF-throttled scroll listener.
- Indicator: probe = `scrollY + min(180, innerHeight * 0.32)`; the last of `[experience, stack, cases, credentials, cv-contact]` whose `offsetTop <= probe` wins; otherwise `00 / 05 · Index`. Desktop shows number + label; ≤640 px shows only `01 / 05` with a fixed 60 px reserve so changing labels never cause layout shift.

### Scramble-link algorithm

On `mouseenter` / `focus`, 17 frames at 27 ms each rewrite unrevealed characters from `ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%+_` and reveal left-to-right until the target label settles. Screen readers always receive the stable `aria-label="01 Experience"`; the visible span is `aria-hidden="true"` and reserves `ch` width so link widths never move. Disabled under `prefers-reduced-motion`.

---

## 4. Isometric topology engine

The topology is deterministic 2.5D canvas geometry, not a WebGL dependency.

### Projection

```js
const W = 960, H = 600, CX = 480, CY = 330;
const TILE_X = 82, TILE_Y = 42, Z_LIFT = 42;
project(x, y, z) = {
  px: CX + (x - y) * TILE_X,
  py: CY + (x + y) * TILE_Y - z * Z_LIFT,
};
```

Cubes are drawn as a top diamond (`46 × 26`), left face and right face, depth-sorted by `x + y` so back nodes paint first. Each cube gets a shadow ellipse, three rack-face slots, a status LED, and a mono pill label. The floor is a 9 × 9 isometric grid from `-4` to `+4` with a subtle outer diamond.

### Node table

| ID | Code | Name | Region | `x, y, z` | Base p99 | Base throughput | Base load |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `edge-lhr` | LHR-EDGE | Edge ingress | London | −2.4, −1.0, 0.2 | 8 ms | 1.1 M req/s | 34% |
| `control-lhr` | LHR-CTRL | Control plane | London | −0.8, −2.0, 1.1 | 118 ms | 9.6 M ops/s | 61% |
| `ledger-fra` | FRA-LEDGER | Shard ledger | Frankfurt | 1.2, −1.5, 0.9 | 42 ms | 1.2 TB / mo | 48% |
| `cache-ams` | AMS-CACHE | Regional read cache | Amsterdam | −1.6, 0.7, 0.7 | 17 ms | 84 K qps | 39% |
| `telemetry-iad` | IAD-OBS | Telemetry ring | Virginia | 0.7, 0.2, 1.5 | 86 ms | 310 K spans/s | 57% |
| `storage-sin` | SIN-REPLICA | Replica store | Singapore | 2.0, 1.5, 0.8 | 164 ms | 420 MB/s | 44% |
| `edge-nrt` | NRT-EDGE | Edge ingress | Tokyo | −1.2, 2.0, 0.5 | 149 ms | 1.1 M req/s | 31% |

### Interaction & accessibility

- Seven transparent `<button class="topo__hot">` hotspots are positioned in percentages from the same projection function. They carry `aria-label`, `aria-pressed`, focus styles, and expose the node to keyboard, screen reader, mouse and touch.
- Hover or focus selects a node immediately; click pins it. The readout (`aria-live="polite"`) shows code, region, name, role, `P99 LATENCY`, `THROUGHPUT`, `LOAD` and a bottom load bar whose width transitions to `load%`.
- Latency uses one decimal below 20 ms (e.g. `8.0 ms`) and integers above; throughput uses per-node decimal precision. Telemetry jitters around base with a sine phase + small random component every 1.1 s; values settle to base and stay still for reduced motion.
- Canvas backing store is `min(devicePixelRatio, 2) × 960 × 600`, clipped correctly by a `8 / 5` CSS aspect box. Drawing pauses when off-screen (`IntersectionObserver`) and when the tab is hidden (`visibilitychange`).

---

## 5. Case-study system depth

### Cursor-following floating preview (`CaseStudies.jsx`)

- Enabled only when `matchMedia('(hover: hover) and (pointer: fine)')`, pointer type is `mouse`, viewport > 900 px and motion is not reduced.
- A single persistent `.case-float` node (320 px wide) renders the hovered case’s photo, code, domain tag, title, top 3 metrics and hint. Position is `translate3d(x, y, 0)` using `clientX + 24`, `clientY + 20`, flipped left/up near right/bottom edges, clamped to a 14 px viewport pad, and re-placed on scroll/resize.
- `pointer-events: none` means the preview never steals hover or clicks; leaving the row hides it (`opacity/visibility` only — no layout cost).

### Sticky split-scroll chapter

Each row controls `aria-expanded` and `aria-controls="chapter-CS-0n"`. Only one chapter mounts at a time; default is `CS-01`.

- **Left column** (`minmax(270px, 0.82fr)`): 4:3 Pexels field plate with mono caption, domain kicker, title, 3 headline metrics, stack tag list, primary “Open full technical breakdown” button. The inner `.case-chapter__sticky` is `position: sticky; top: 86px`.
- **Right column** (`minmax(0, 1.22fr)`): 01 Problem & constraint → 02 Architecture that shipped (4 numbered components) → 03 Measured outcome (4 cards with value, label, note) → “What broke first” lesson callout → footer hand-off to the deep dive.
- **Deep dive `<dialog>`**: full problem narrative, three trade-offs with `Chosen` / `Rejected` verdicts, 4-step architecture list beside a hand-authored 560 × 300 SVG schematic unique to each case (`control`, `fleet`, `migration`, `tracing`), 4 result cards, lesson, close + contact actions.
- Below 980 px the split collapses into a single column, sticky turns static, and the side column caps at 620 px; below 560 px metrics switch to ruled key/value rows and result cards stack.

---

## 6. Palette & typography tokens

### Colour system — Deep Graphite / Signal Cyan / Crisp Frost / Steel Slate

| Token | Hex | Role |
| --- | --- | --- |
| `--graphite` | `#080C10` | Page ground, 60% |
| `--graphite-2` | `#0A1015` | Subtle section banding |
| `--panel` / `--panel-2` | `#0C141B` / `#0F1A23` | Panels, preview card, dialog bars |
| `--line` / `--line-2` | `rgba(148,163,184,.16)` / `.32` | Hairline grid rules and borders |
| `--cyan` | `#06B6D4` | Signal Cyan — primary buttons, meters, active node, links |
| `--cyan-bright` | `#22D3EE` | Hover/accent, live dot, links, HUD |
| `--cyan-deep` | `#0E7490` | Working-level meter fill, progress bar start |
| `--cyan-soft` | `rgba(6,182,212,.12)` | Tint fills |
| `--frost` | `#F8FAFC` | Primary type, 30% |
| `--slate` | `#94A3B8` | Secondary copy |
| `--muted` | `#64748B` | Fineprint / metadata |
| `--danger` | `#FDA4AF` | Inline form error text |

No purple gradients, no warm cream, no default pure black: ground is blue-tinted graphite with a single cyan signal colour and secondary blue-grey slates.

### Type roles

| Family | Weight | Where |
| --- | --- | --- |
| **Bricolage Grotesque** | 200–800 variable, used at 500/600/700 | `ELENA / VANCE.` masthead, all section titles, stack group titles, role company names, case titles, CV name, dialog titles, numeric stat callouts (with `font-variant-numeric: tabular-nums` on live telemetry) |
| **IBM Plex Sans** | 400 / 500 / 600 | Body copy, role bullets, form inputs, buttons, dialog body |
| **JetBrains Mono** | 400 / 500 / 700 | Navigation, status badge, section indices, eyebrows, scope lines, tags, metric labels, topology labels, HUD coordinates, print CV metadata |

- Display tracking: `-0.065em` masthead, `-0.045em` section titles, `-0.03em` card titles.
- Uppercase mono metadata sits at `0.55–0.72rem` with `0.08–0.15em` tracking.
- Preload order: Bricolage Grotesque variable → IBM Plex Sans 400 → JetBrains Mono 400, all as `data:font/woff2` preloads. This removes the 0.1397 mobile font-swap CLS measured before preloads existed.

---

## 7. Next.js 15 static export architecture

```
templates/elena-vance-job-cv-nextjs/
├── next.config.mjs                  output: 'export' · trailingSlash: true · images.unoptimized
├── package.json                     next 15.5.31 · react 19.1.1 · react-dom 19.1.1
├── sandbox.config.json              {"template":"static"}
├── README.md                        this document
├── out/                             static export: 22 files, 2.81 M chars
│   ├── index.html                   391 KB (preload data URIs included)
│   ├── index.txt                    163 KB RSC payload
│   ├── 404.html · 404/index.html
│   └── _next/static/…               JS + 3 CSS bundles (fonts + assets inlined)
└── app/
    ├── layout.js                    metadata, viewport, font preloads, noscript reveal/preloader fallback
    ├── fonts.css                    self-hosted WOFF2 data URIs (7 @font-face blocks / 3 files)
    ├── font-preloads.js             generated preload hrefs for the 3 fonts
    ├── page.js                      server component → <Portfolio />
    ├── lib/
    │   ├── data.js                  PROFILE, INDEX_ITEMS, HERO_STATS, EXPERIENCE, STACK, ALSO_FLUENT, CASES, EDUCATION, PATENTS, CERTIFICATIONS, TALKS, LOOKING_FOR, ROLE_TYPES, CV_SKILL_GROUPS
    │   ├── images.js                Pexels IDs, photographers, alt text, dimensions, bytes
    │   └── clipboard.js             clipboard helper
    ├── components/
    │   ├── Portfolio.jsx            client root; reduced-motion hook, dialog state, reveal IO, Preloader + HudCursor + dialogs
    │   ├── Preloader.jsx            boot-line overlay + shutter wipe
    │   ├── HudCursor.jsx            crosshair + coordinate HUD (desktop fine pointer)
    │   ├── Header.jsx               fixed bar, progress, scramble links, section indicator, mobile drawer
    │   ├── Hero.jsx                 kinetic masthead, ticker, CTAs, stats, pointer CSS vars
    │   ├── TopologyCanvas.jsx       canvas iso scene, packets, hotspots, telemetry readout
    │   ├── SectionHead.jsx          shared Swiss section heading (outline number + eyebrow + title/lede)
    │   ├── Experience.jsx           4-role timeline + stats strip
    │   ├── StackMatrix.jsx          2×2 ruled proficiency matrix + legend + chips
    │   ├── CaseStudies.jsx          index table, floating preview, accordion sticky chapters
    │   ├── CaseDialog.jsx           deep-dive native <dialog>
    │   ├── CaseDiagram.jsx          4 unique hand-authored SVG schematics
    │   ├── Credentials.jsx          education / patents / certs + talks ledger
    │   ├── CvContact.jsx            CV + recruiter-direct panels, copy email
    │   ├── CvDialog.jsx             CV modal + window.print() controller
    │   ├── CvSheet.jsx              A4 sheet rendered in dialog and print-only container
    │   ├── ContactDialog.jsx        7-field validated role-brief form, mailto draft
    │   ├── Footer.jsx               clean 2-line footer
    │   ├── Icons.jsx · Emph.jsx
    │   ├── useModalDialog.js        showModal/close, scroll lock, Escape + backdrop, focus restoration
    │   └── usePrefersReducedMotion.js
    └── styles/
        ├── assets.css               data URIs: cs1–cs4 case plates + contact aside only (304 KB)
        ├── globals.css              tokens, reset, buttons, tags, preloader, HUD, header, drawer, footer, reduced motion
        ├── hero.css                 masthead, ticker, topology instrument, responsive hero
        ├── sections.css             section heading, timeline, stack matrix, case table + chapters + float, credentials, CV/contact
        ├── dialogs.css              native <dialog> chrome, case breakdown, CV sheet, contact form
        └── print.css                A4 print rules for CV sheet
```

### Static rendering and hydration notes

- `app/page.js` is a server component that renders the single client island `<Portfolio />`. First-load JS is **130 KB** including React 19 + shared chunks; route chunk 27.2 KB.
- `app/layout.js` renders `<head>` with three font preloads data URIs, and a `<noscript>` block that reveals all `[data-reveal]` content and hides the preloader + HUD when JS is off.
- CodeSandbox Define API stores text only: all fonts and all five photos are data URIs, so the deploy payload is **100% text (22 files, 2,814,669 chars)** with no binary handling.
- **Live hosting note:** CodeSandbox’s static preview proxy injects three host scripts (`sse-hooks`, `banner`, `watermark-button`) into `<head>`. React 19 can log a minified **#418** document-hydration warning on `csb.app` because of those proxy-injected nodes; it is absent locally (0 errors) and does not affect interaction. Our live harness counts host-injected scripts separately and records 0 app errors after excluding the 3 host scripts.
- `next.config.mjs`: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`.

---

## 8. Verification & delivery evidence

### Commands

```bash
# 1. Production build → static out/
npm install
npm run build

# 2. Local verification across viewports (starts static server on 127.0.0.1:4417)
cd /workspace/elena-verify
VP=desktop   ./run.sh verify-v2.mjs
VP=mobile    ./run.sh verify-v2.mjs
VP=landscape ./run.sh verify-v2.mjs
VP=reduced   ./run.sh verify-v2.mjs

# 3. Live CodeSandbox verification
VP=desktop URL=https://5d7tch.csb.app OUT=/workspace/elena-verify/verify-v2-live-desktop.json SHOTS=0 ./run.sh verify-v2.mjs
# …same for mobile / landscape / reduced
```

### Live results (`https://5d7tch.csb.app/`)

| Viewport / mode | Checks | Failed | CLS (Zero-CLS < 0.01) | Hover-Delta | App errors | Horizontal overflow |
| --- | --- | --- | --- | --- | --- | --- |
| Desktop 1440 × 900 | 111 | 0 | **0.0007** | 9/9 pass | 0 (3 host-injected csb scripts noted) | 0 px |
| Mobile 390 × 844 | 105 | 0 | **0.0006** | 7/7 pass | 0 | 0 px |
| Landscape 844 × 390 | 106 | 0 | **0.0027** | 7/7 pass | 0 | 0 px |
| Reduced motion 1440 × 900 | 105 | 0 | **0.0006** | 9/9 pass | 0 | 0 px |
| **Total** | **427** | **0** | all < 0.01 | **32/32** | **0** | **0 px** |

### Local results (pre-deploy build, includes preloader history)

| Viewport / mode | Checks | Failed | CLS |
| --- | --- | --- | --- |
| Desktop 1440 × 900 | 112 | 0 | 0.0008 |
| Mobile 390 × 844 | 106 | 0 | 0.0006 |
| Landscape 844 × 390 | 107 | 0 | 0.0027 |
| Reduced motion 1440 × 900 | 106 | 0 | 0.0006 |

### What `verify-v2.mjs` actually tests

- **Boot:** preloader visible with `ELENA.VANCE // SYS_INIT` and shutter duration within 0.6–1.6 s locally; skipped and unmounted under reduced motion; `document.fonts.ready`; self-hosted font loading; zero external app scripts/links; no Google Fonts link; no third-party asset host.
- **Architecture ban:** no `.hero__bg-plate`, `.hero__cutout`, `hero-bg`, `hero-cutout`, `.exp-band`, or `.hero img / .asset`; hero text length > 250 chars.
- **Hero/content:** exact status badge, exact two CTA labels, role text, one `<h1>` reading ELENA VANCE, five section `<h2>`s, no lorem ipsum.
- **Topology:** canvas backing store + CSS box size, non-empty pixel sample, packet animation diff non-reduced / static diff reduced, default LHR-CTRL, node hover/focus/click updates readout, clean latency formatting, live telemetry refresh (non-reduced) / frozen (reduced).
- **HUD cursor:** desktop presence, position sync within 3 px, live X/Y coordinate text, pointer follow, native cursor hidden; absent on mobile, landscape (≤900 px), and reduced motion.
- **Header/nav:** fixed header spans viewport, CV/Contact button bounds, initial `00 / 05`, 4 desktop scramble links, scramble text changes mid-hover then settles, reduced-motion scramble disabled, scroll progress increases, `is-scrolled` state, section indicator matches all 5 sections, no overflow at each section.
- **Content:** 4 roles × 3 bullets + dates/location/company; 4 stats; 4 stack groups / 21 skills / exact 12-7-2 level split / 5-segment meters / aria; 10 chips; 4 case rows with aria-expanded; default CS-01; 4 architecture steps + 4 outcomes + lesson; sticky column computed style and pinned top after scrolling 300 px inside chapter; CS-02 accordion swap; CS-01/02 deep-dive dialogs (3 trade-offs, 1 chosen, 2 rejected, 4 steps, 4 results, SVG, scroll lock, focus inside, no overflow, Escape restore, contact hand-off); education 2, patents 3, certifications 5 + talks 2, counters 02/03/05.
- **CV/contact:** copy email flips to Copied and writes clipboard; CV dialog complete (12 bullets, profile, experience, skills, education, certs, patents); `window.print()` call with `is-printing-cv`; `emulateMedia('print')` shows only white A4 sheet; close × restores scroll; contact dialog 7 fields + name focus; empty submit 5 errors + `aria-invalid` + `role=alert` + focus first invalid; invalid email/short brief flags exactly 2; valid brief yields `EV-2026-####` + summary + encoded mailto; copy brief; “Send another”; Escape close and reset on reopen.
- **Mobile/landscape drawer:** toggle opens 5-link drawer, scroll lock, no internal overflow, link closes and jumps to `#cases`, Escape closes, “Open CV” / “Contact for Roles” launch dialogs and close drawer.
- **Gates:** every `[data-reveal]` becomes visible after full-page step tour; CLS observer `< 0.01`; Hover-Delta on 7–9 visible controls per viewport; console/page errors filtered for known CodeSandbox host messages only.

### Screenshot capture

`elena-verify/capture-live.mjs` opens the live URL, passes the CodeSandbox preview gate, waits for boot completion, moves the pointer to show the HUD, captures the live hero → `downloads/elena-vance-job-cv-live.png`, then captures five section viewports + the CS-01 deep-dive dialog and composites a labelled 2 × 3 live tour → `downloads/elena-vance-job-cv-sections.png` (1440 × 1464).

### Photo credits (Pexels, inlined as data URIs)

| Key | Pexels ID | Photographer | Alt text | Encoded size |
| --- | --- | --- | --- | --- |
| `cs1` | 37605913 | panumas nikhomkhai | Close-up of a blue server rack with status LEDs | 800 × 534 / 56 KB |
| `cs2` | 5050305 | Brett Sayles | Rack-mounted network switches with green link lights | 800 × 532 / 52 KB |
| `cs3` | 37730212 | panumas nikhomkhai | Dark server rack fronts with green status lights | 800 × 532 / 34 KB |
| `cs4` | 17489150 | panumas nikhomkhai | Blue-lit rack hardware glowing in a dark hall | 800 × 532 / 56 KB |
| `contact` | 5473298 | cottonbro studio | Engineer working at a multi-screen workstation in a dark office | 800 × 533 / 29 KB |

All photos are free-licence Pexels assets pinned with `&fm=jpg` when fetched; nothing is fetched at runtime.

---

## 9. Five-minute cross-profession remix guide

Keep the Swiss kinetic typography + topology instrument architecture; swap the content model, node table, palette accents and dialog copy. Each remix is a content edit to `app/lib/data.js` + `TopologyCanvas.jsx`, not a rebuild.

| Profession | Persona / role line | Topology remix (7 nodes + edges) | Metric / case swaps | Accent + dialog tweak |
| --- | --- | --- | --- | --- |
| **SRE / Platform Engineer** | “Staff SRE · Reliability & Incident Response” | Regions → multi-cluster service mesh: edge → LB → k8s APIs → etcd → object store → observability → DR region; edges mirror request + failover traffic | Error budget burn, MTTR, p99, saturation, on-call load. CS-03 becomes incident postmortem | Cyan works unchanged; add `/runbooks` note in CV |
| **Security / Detection Engineer** | “Staff Security Engineer · Detection & Response” | Edges → WAF → identity broker → SIEM/stream → detection workers → case store → threat intel; packets show alerts | MTTD, false-positive rate, dwell time, coverage %. Add a threat-model diagram | Shift cyan to Signal Teal `#14B8A6`; neutral copy “role brief” → “engagement brief” |
| **Data Platform / MLOps** | “Staff Data Platform Engineer · Streaming & Lakehouse” | Kafka brokers → schema registry → Flink jobs → lakehouse → feature store → vector index → BI gateway | Freshness SLAs, backfill hours, cost/TB, streaming lag. CS cases: exactly-once, compaction, lineage | Keep cyan; node readout labels become lag/throughput/cost |
| **Design Systems / Product Engineer** | “Staff Product Engineer · Design Systems” | Component registry → tokens → docs/Playground → a11y audit → release pipeline → analytics → consumer apps | Adoption %, a11y defects, bundle KB, release velocity. CS-03 becomes token migration | Swap cyan for Electric Violet `#7C5CFF` (still dark graphite) and make the canvas nodes rounded cubes; keep Swiss type |
| **Quant / Risk Engineer** | “Staff Quantitative Engineer · Market Risk” | Market feed → normalizer → factor engine → scenario simulator → risk ledger → limits → reporting | VaR backtest exceptions, compute latency, coverage, capital saved. Cases: backtest engine, Monte Carlo acceleration | Accent amber `#F59E0B` on graphite; replace node readout “throughput” with “scenarios/s” |
| **Robotics / Autonomy Engineer** | “Staff Autonomy Engineer · Fleet Control” | Vehicle edge → perception → planner → map/fleet router → simulation twin → telemetry → OTA store | Planning Hz, intervention rate, sim-to-real delta, fleet uptime. CS-02 becomes fleet scheduling | Accent lime `#84CC16`; label hint “hover a robot cell”; keep kinetic name block |
| **Clinical Informatics / Health Data** | “Senior Clinical Systems Engineer · Interoperability” | HL7/FHIR gateway → identity matching → event bus → clinical store → rule engine → audit lake → clinician console | Sync latency, match accuracy, downtime avoided, audit completeness. Cases: zero-downtime EHR migration | Calm cyan-blue `#38BDF8`; contact dialog becomes “request a role brief / clinical advisory” |

### Remix checklist

1. Replace `PROFILE` (name, role, discipline, status, availability, location, email, phone, updated).
2. Rewrite `EXPERIENCE` (4 roles × 3 bullets with `**bold metrics**`) and `HERO_STATS` (4 figures).
3. Edit `STACK` (4 groups × 5–6 graded skills; level 5 = Expert, 4 = Proficient, 3 = Working) and `ALSO_FLUENT` (10 chips).
4. Edit `CASES` (4 items: `code`, `tag`, `title`, `teaser`, 3 `metrics`, `stack`, `problem`, `constraint`, 3 `tradeoffs`, 4 `architecture`, 4 `results`, `lesson`, `diagram`). Add or reuse SVG schematics in `CaseDiagram.jsx`.
5. Edit `EDUCATION`, `PATENTS`, `CERTIFICATIONS`, `TALKS`, `LOOKING_FOR`, `ROLE_TYPES`, `CV_SKILL_GROUPS`; the CV sheet and print view update automatically.
6. Swap topology nodes (`TOPOLOGY_NODES`), edges (`EDGES`), units and `role` labels; keep `x, y, z` within `[-2.6, 2.2]` so projected cubes stay inside the 960 × 600 canvas.
7. Recolour via CSS custom properties in `globals.css` (`--cyan*`, `--graphite*`) and re-run the harness; keep contrast and reduced-motion checks.
8. Rebuild `npm run build`, redeploy `out/` with `python3 elena-verify/deploy.py`, capture new live screenshots.

---

## 10. Dense, typo-tolerant keyword & alias block

> Use this block for the main site’s search index. It intentionally includes common misspellings, alternate spellings, synonyms and adjacent query shapes so the right template surfaces even when the query is mistyped.

**Primary tags:** Job / Career / CV Portfolio · job portfolio · career portfolio · CV portfolio · resume portfolio · curriculum vitae · staff systems engineer · principal systems engineer · infrastructure engineer · platform engineer · SRE portfolio · distributed systems engineer · hiring portfolio · recruiter-ready CV · printable CV · ATS-friendly CV · one-page CV · technical career timeline · engineering case studies · proficiency matrix · education certifications patents · open to work · open to roles · remote or London · Next.js 15 App Router · React 19 · static export · CodeSandbox · csb.app · Swiss kinetic typography · interactive 3D isometric topology · canvas data packets · crosshair HUD cursor · cursor-follow preview · sticky split-scroll · native dialog · print stylesheet · dark graphite · signal cyan · self-hosted WOFF2.

**Persona & place aliases:** Elena Vance · elena vance · Elana Vance · Elaina Vance · Elena Vence · Elena Vance CV · Elena Vance resume · Elena Vance portfolio · Staff Systems Engineer portfolio · Control planes Storage Observability · Stratum9 · Quanta Relay · Vellum Cloud · Cardinal Stack · University of Edinburgh · University of Bristol · US 11,842,110 B2 · US 12,067,401 B2 · US 12,214,566 B2 · roles@elenavance.dev · elenavance.dev · London remote systems engineer.

**Archetype & synonym queries:** job template · CV template · resume template · curriculum vitae template · candidate portfolio · engineer portfolio · developer portfolio for hiring · hire systems engineer · job application site · career site template · CV website · digital CV · interactive resume · online resume · one page resume · technical resume · staff engineer candidate · principal engineer candidate · engineering manager hiring tool · recruiter landing page · career change portfolio · promotion packet · brag document portfolio · interview portfolio.

**Design / effect queries:** Swiss design portfolio · Swiss grid · kinetic typography · kinetic type · giant type hero · editorial tech portfolio · dark technical portfolio · graphite cyan theme · telemetry interface · HUD portfolio · isometric server topology · isometric nodes · server rack canvas · live latency throughput readout · animated packets · crosshair cursor · custom cursor with coordinates · scramble text nav · text decode hover · scroll progress bar · sticky section indicator · floating preview on hover · cursor-follow card · sticky case study scroll · split-scroll chapter · expandable case table · accordion chapters · native dialog modal · printable CV modal · window.print · A4 print CSS · copy to clipboard email · validated contact form · mailto draft · reduced motion support · Zero CLS · Hover Delta · responsive landscape · mobile drawer · static export.

**Stack & file aliases:** Next.js · NextJS · Next JS · next 15 · Next.js 15 · App Router · React · React 19 · ReactJS · JavaScript · JSX · static export · output export · trailingSlash · Node 20 · npm run build · out directory · CodeSandbox Define API · sandbox.config.json static · inline data URI fonts · WOFF2 · font preload · Bricolage Grotesque · IBM Plex Sans · JetBrains Mono · Pexels · fm=jpg · no CDN · self-contained · zero dependencies · no Tailwind · no UI library · no router library · CSS custom properties · Canvas 2D · SVG diagram.

**Common misspellings & typo variants:** templete · tempalte · templte · templatee · portofolio · portfolo · portfoilio · portfoliio · portfoloi · folio · cvv · cv-portfolio · cvv-portfolio · resumee · resumne · resme · reusme · parralax · parallx · paralax · parallax · vue · vu3 · resume-template · cv-templete · job-template · job-templete · job-portofolio · carrer · carear · career-portofolio · job-cv · job cv portfolio · curriculam vitae · curiculum vitae · curriculumn vitae · enginer · engineeer · enginere · systems enginer · staff enginer · principal enginer · sistem · systmes · systesm · distribted · distrubted · distriubted · distributd · infrastucture · infastructure · kubernets · kubernetis · kuberentes · kuberenetes · observabilty · observablity · obserservability · controlplane · control-plain · topolgy · topologgy · topoolgy · toplogy · isometrick · isometrica · isomatric · swiss-typo · swis · kinetik · kinetic-type · typogaphy · typogrpahy · typograph · typographic-hero · hyrdation · framemotion · frutiger · glassmorphism · neobrutalism · nextjs-template · next-js · nextjs15 · nextjs-15 · reactjs · reat · reac · javascirpt · javscript · typescirpt · codesandbx · codesandbox-template · csb-app · csbapp · static-export · print-cv · prntable · printble · prnt cv · cv prnt · cv sheet · ats freindly · ats-frinedly · one page cv · 1-page-cv · coverletter · cover-letter · recruiter-direct · reccruter · recuiter · role-brief · role breif · mailto-draft · clipbaord · clip-board.

**Long-tail search phrases:** “Staff Systems Engineer job portfolio template” · “CV portfolio for principal systems engineer” · “dark Swiss kinetic typography portfolio” · “interactive isometric server topology portfolio” · “Next.js 15 static export CV portfolio” · “printable CV dialog React template” · “recruiter contact dialog CV portfolio” · “case study table with cursor preview and sticky chapters” · “systems engineer resume with p99 latency metrics” · “job portfolio with proficiency matrix and patents” · “CV portfolio no background photo cutout” · “Swiss typography portfolio with canvas nodes” · “SRE job portfolio template dark cyan” · “technical CV portfolio with live topology readout” · “one-page A4 CV print React static site”.

**Exclusions / not-this-template:** wedding invitation · restaurant menu · travel blog · photography gallery · ecommerce shop · SaaS pricing page · real estate listing · agency services page · academic faculty portfolio · medical clinic booking · 3D product viewer · magazine editorial · video showreel.

---

## 11. Five-minute integrity check for reviewers

1. Open https://5d7tch.csb.app/ and confirm the hero shows **ELENA / VANCE.** with the topology panel below — **no full-bleed photo and no cutout object**.
2. Move the mouse on desktop: crosshair + `X/Y` HUD tracks the pointer; hover any cube hotspot to change the readout (e.g. **LHR-EDGE** shows ~8 ms).
3. Hover the top nav links to see scramble decode; scroll and watch the progress bar + `01 / 05` … `05 / 05` indicator change.
4. In Case Studies, hover rows for the floating preview, click **CS-02** to swap chapters, scroll the chapter to see the left column stick, then open the deep dive `<dialog>`.
5. Open **CV** → check the white A4 sheet → **Print / Save PDF** (stub in harness; real print dialog in browser).
6. Open **Contact** → submit empty (5 inline errors), fill valid details → success ref `EV-2026-####` + mailto draft.
7. Resize to 390 × 844 and 844 × 390: use the menu button for the 5-link drawer; confirm no horizontal scroll; all dialogs scroll inside the viewport.
8. Enable **prefers-reduced-motion**: no preloader, no ticker animation, static topology snapshot, no HUD cursor, scramble off, all sections visible.

---

*Fictional reference template. All names, employers, metrics, patents and contact details are sample content for this design system; not a real person. Built as a Next.js 15 static export and verified from the live URL.*

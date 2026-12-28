# Niko Lindholm — Coordinate-Grid Kinetic Portfolio

**Archetype:** Personal / Creative Developer & Freelancer Portfolio · kinetic typographic coordinate-grid void
**Owner in the demo:** Niko Lindholm, Independent Motion & Creative Developer, Helsinki (fictional identity)
**Stack:** React 18.3 · Vite 5.4 · plain CSS · Canvas 2D · inline SVG · zero runtime dependencies beyond React
**Size:** 4 deployed files (`index.html`, 1 JS bundle ≈ 215 kB / 69 kB gzip, 1 CSS bundle ≈ 247 kB / 167 kB gzip — most of the CSS is inlined WOFF2 type) · zero external requests at runtime
**Live build:** https://dhypt3.csb.app/
**Editor:** https://codesandbox.io/s/dhypt3
**Source:** `templates/niko-lindholm-grid-react/`

---

## 1. What this is

A portfolio for one person: a motion and creative developer who takes freelance work, to be discovered through a dark coordinate grid, a massive double-outline wordmark, a handful of scattered kinetic type tokens, and a calm, generous index of seven builds. There are no stock photos, no 3D scenes, no stat dashboards and no photo grid: every visual is drawn live in Canvas 2D, SVG or CSS.

The page is built to answer the two questions a real freelance enquiry asks:

1. *Can this person do the work?* — the Selected Builds index (01–07) with live procedural plates, and a case dialog (brief / role / timeline / stack / approach / outcome / metrics).
2. *How do I hire them, and what will it cost?* — availability (`Q1 2027 · 1 slot open`), three transparent tiers (Sprint €4,800 · Build from €14,000 · Retainer €6,500/mo), a €950 day rate, a printable / downloadable CV summary, and a working commission form that packages a brief with a reference code.

Everything a new owner changes lives in **`src/data/content.js`**.

---

## 2. Design language

| Token | Value | Use |
|---|---|---|
| Void | `#0A0B0E` | Page background |
| Panel | `#0E1016` / `#11141B` | Cards, dialogs, preview |
| Hairline | `#1C2029` / `#2A303C` | Grid lines, rows, borders |
| Vermilion | `#FF3B1F` | Micro-pills, kinetic tokens, accents, active states |
| Bone | `#F2F3F5` | Display ink, headings |
| Steel | `#8B93A1` / `#5F6775` | Metadata, captions, default type |

**Type (all self-hosted, embedded as WOFF2 data URIs in `src/fonts.css`, zero font CDN requests):**

| Face | Weight | Role |
|---|---|---|
| Syne | 600 · 700 · 800 | Wordmark, section titles, build names, dialog titles |
| Space Grotesk | variable 300–700 | Body, kinetic tokens, buttons |
| JetBrains Mono | variable 400–700 | Eyebrows, coordinates, metadata, form labels |

Fonts are awaited in `src/main.jsx` (`document.fonts.load` for every face, 1.4 s cap) **before** React renders, so the first paint already uses the final faces and font swaps never shift layout.

**Anti-formula statement:** no background photograph, no cutout hero, no six-plate gallery, no card-everything HUD. The hero is a coordinate void with nine kinetic words, two pills and a stroked wordmark, and nothing else.

---

## 3. Signature interactions

1. **Double-outline `LINDHOLM` wordmark** — an inline SVG with four stroked `<text>` layers: two concentric bone outlines and two concentric vermilion outlines offset from them. After the preloader the outlines trace in via `stroke-dashoffset` (dasharray 16000). On scroll the vermilion echo retracts (dashoffset grows with scroll progress) while the bone and vermilion groups split apart in opposite directions (parallax split). The whole plate skews up to ±4.5° with the pointer.
2. **Scattered kinetic type tokens** — nine phrases anchored to hero percentages (`MOTION / CREATIVE / DEVELOPER`, `AVAILABLE FOR / FREELANCE / PROJECTS`, `HELSINKI · 60.17°N`, `SCROLL DOWN`). Each token is a spring: within a 250 px radius the cursor pushes it away and tilts it, then it settles home. A slow ±2.5 px sway and a per-token scroll parallax keep the field alive. Under reduced motion the tokens are static CSS-rotated spans.
3. **Live Coordinate Void canvas** — fixed full-viewport Canvas 2D behind the page. A hairline 8-column grid with tiny vermilion node dots and muted numeric ticks is baked to an offscreen plate; the live layer blits that and adds a hairline crosshair with short ruler ticks, a small ring + dot on the nearest intersection (faint glow only) and nearby node emphasis. With no pointer it drifts slowly on a Lissajous path. Telemetry (`x`, `y`, `vel`) is shared through `src/lib/telemetry.js`; the only readout is one muted mono line at the bottom-left edge (`X 0724 · Y 0512`). Canvas text is limited to the baked plate numbers.
4. **Selected Builds index (01–07)** — a generous typographic table with a quiet text filter (All · WebGL · Motion · Design Systems · Audio). On fine pointers, hovering or focusing a row wakes a cursor-following preview card (spring lag) containing a **live procedural plate** drawn in Canvas 2D. Clicking a row opens the case `<dialog>`. On phones the rows stay purely typographic (no plates, no preview).
5. **Procedural mini-demos** (`src/lib/demos.js`, Canvas 2D, one drawer per build): `flux` (low-res fluid light field upscaled), `wave` (waveform bars + playhead), `ease` (three easing curves with riders), `tokens` (colour swatches + type scale + spacing ruler), `particles` (280k-style lens particle field), `type` (bouncing `PULSE` kinetic wordmark over rising blocks), `grid` (cards snapping to a 12-column grid). Each paints a poster frame at rest and loops only while active; reduced motion always shows the poster frame.
6. **Magnetic pill-snapping cursor + velocity trail** (desktop fine pointers only) — a small dot and lagging ring; over `[data-cursor="pill"]` controls a vermilion outline pill snaps to the element's box; over rows it becomes a 58 px vermilion disc reading `OPEN`; over inputs native text caret returns. A full-viewport canvas draws perpendicular ticks at recent pointer samples, length scaling with speed, fading over 520 ms. Never mounted on coarse pointers or under reduced motion.
7. **Coordinate-lock preloader** — a 560 ms readout running `000,000 → 100,100` and `→ 100%` with a progress hairline, then the plate lifts away (`clip-path`), roughly 1 s total. Never mounted under reduced motion (the page is ready immediately).
8. **Floating vermilion micro-pills** — `MENU` and `LET'S TALK` stacked top-left like the reference. `MENU` opens the coordinate drawer on every viewport (six numbered links, availability, email; Escape/backdrop close, focus trap, scroll lock, focus restore). `LET'S TALK` opens the commission dialog.

---

## 4. Usable portfolio depth

| Section | ID | What it holds |
|---|---|---|
| Hero | `#top` | Wordmark, kinetic tokens, pills. Screen-reader `<h1>`: “Niko Lindholm — Independent Motion & Creative Developer, Helsinki”. |
| 01 Selected Builds | `#builds` | Filter + 7 rows → case `<dialog>` (client, role, timeline, stack, brief/approach/outcome, 3 metrics, 3 highlights, prev/next, “start a project like this”). |
| 02 Services | `#services` | Sprint €4,800 (1 week) · Build from €14,000 (3–6 weeks, “Most booked”) · Retainer €6,500/mo. Day rate €950 (min. 2 days). Tier CTA opens commission with the tier noted. |
| 03 Stack | `#stack` | 5 groups · 18 tools with a 4-dot level meter (4 daily, 3 shipped regularly). |
| 04 Timeline | `#timeline` | 4 entries (3 roles + education) + `VIEW CV SUMMARY →` dialog (print / save PDF, download `.txt`, copy). |
| 05 Words | `#words` | 3 client quotes. |
| 06 Contact | `#contact` | Big CTA panel: `START A PROJECT →` + mailto + availability line. Footer with nav and back-to-top. |

**Builds (all names, clients, metrics invented for the demo):**

| No. | Build | Discipline | Year | Client | Plate |
|---|---|---|---|---|---|
| 01 | Aurelia Flux | WebGL | 2026 | Aurelia Lighting | `flux` |
| 02 | Kide Waveform | Audio | 2026 | Kide Audio | `wave` |
| 03 | Takt Motion Kit | Motion | 2025 | Takt Studio | `ease` |
| 04 | Norr Layout System | Design Systems | 2025 | Norr Type Foundry | `tokens` |
| 05 | Meridian Particle Field | WebGL | 2025 | Meridian Optics | `particles` |
| 06 | Sisu Pulse Campaign | Motion | 2024 | Sisu Coffee Roasters | `type` |
| 07 | Helmi Component Grid | Design Systems | 2024 | Helmi Health | `grid` |

**Commission `<dialog>`** (`src/components/CommissionDialog.jsx`): Name, Email, Company (optional), What do you need?, Budget range, Timeline, Brief. Custom validation (`noValidate`) shows one plain message per field inside a reserved error slot (no layout shift) and focuses the first invalid field. A valid submit builds a reference (`NL-YYYY-###`), a plain-text summary shown in a `<pre>`, a prefilled `mailto:` link, and a Copy button. No backend is needed; swap the `mailto` for a `fetch()` to your endpoint when you have one.

**CV `<dialog>`** (`src/components/CvDialog.jsx`): one-page structured summary built from `CV` in `content.js`; Print / Save PDF (`window.print()` with a dedicated `@media print` sheet), Download `.txt` (Blob download), Copy.

---

## 5. Source map

```
templates/niko-lindholm-grid-react/
├── index.html                  meta, OG tags, inline SVG favicon, #root, noscript
├── package.json                react 18.3 · react-dom 18.3 · vite 5.4 · @vitejs/plugin-react
├── vite.config.js              base './', cssCodeSplit false, es2019 target
├── sandbox.config.json         {"template":"static"} for the CodeSandbox Define API
├── README.md                   this file
├── dist/                       production build (what gets deployed)
└── src/
    ├── main.jsx                font preload gate → createRoot(App)
    ├── fonts.css               Syne 600/700/800 · Space Grotesk 300–700 · JetBrains Mono 400–700 (WOFF2 data URIs)
    ├── App.jsx                 state owner: ready · menuOpen · projectId · commission{open,preset} · cvOpen
    ├── data/content.js         ALL copy, tokens, builds, services, stack, timeline, quotes, form options, CV
    ├── lib/
    │   ├── telemetry.js        shared {x,y,vel} written by GridCanvas
    │   └── demos.js            drawDemo(kind, ctx, w, h, t) — seven procedural Canvas 2D plates
    ├── hooks/
    │   ├── useReducedMotion.js synchronous first read of prefers-reduced-motion + live listener
    │   ├── useFinePointer.js   hover+fine detector with a non-touch fallback
    │   ├── useReveal.js        .reveal IntersectionObserver (transform/opacity only)
    │   └── useMagnetic.js      [data-magnetic] pointer lean (fine pointers, not reduced motion)
    ├── components/
    │   ├── Preloader.jsx       000,000 → 100,100 coordinate lock
    │   ├── GridCanvas.jsx      fixed coordinate void canvas (plate + crosshair + node ring)
    │   ├── Cursor.jsx          magnetic pill-snapping cursor + velocity tick trail canvas
    │   ├── Chrome.jsx          MENU / LET'S TALK pills, bottom-left X·Y readout, coordinate drawer
    │   ├── Hero.jsx            tokens (spring repel) + 4-layer wordmark (draw-in, split, skew)
    │   ├── Builds.jsx          filters, rows, cursor-follow preview card
    │   ├── MiniDemo.jsx        canvas host for a plate (loop while active, poster otherwise)
    │   ├── BuildDialog.jsx     case-study <dialog>
    │   ├── Services.jsx        three tiers + day rate
    │   ├── StackMatrix.jsx     5×~4 tool matrix with dot meters
    │   ├── Timeline.jsx        4 entries + CV button
    │   ├── Testimonials.jsx    3 quotes
    │   ├── Contact.jsx         CTA panel + footer
    │   ├── CommissionDialog.jsx  validated commission form → packaged brief
    │   └── CvDialog.jsx        CV summary: print / download / copy
    └── styles/
        ├── base.css            tokens, reset, pills, chrome, drawer, preloader, cursor, reduced motion
        ├── sections.css        hero, section shell, builds + preview, services, stack, timeline, quotes, contact, footer, responsive
        └── dialogs.css         dialog surfaces, commission form, CV, print sheet
```

Build: `npm install && npm run build` → `dist/index.html`, `dist/assets/index-*.js`, `dist/assets/style-*.css`.
Deploy: upload the three dist files + `sandbox.config.json` (`{"template":"static"}`) to `https://codesandbox.io/api/v1/sandboxes/define?json=1` (`tools/jstest/niko-deploy.py`).

---

## 6. Content model (`src/data/content.js`)

| Export | Shape | Used by |
|---|---|---|
| `PROFILE` | name, wordmark, role, email, location, coords, timezone, availability, bookingFrom, responseTime, dayRate, dayRateNote, socials | Chrome, Hero h1, Services, Contact, Footer, CV, commission dialog |
| `NAV` | 6 `{id,no,label}` | drawer, footer |
| `HERO_TOKENS` | 9 `{id, text, x|right, y, tone, size, rot}` — `tone` red/bone/steel, `size` lg/md/mono | Hero (also the reduced-motion static layout) |
| `DISCIPLINES` | `['All','WebGL','Motion','Design Systems','Audio']` | Builds filter |
| `PROJECTS` | 7 builds: `id,no,name,client,discipline,year,role,timeline,demo,descriptor,summary,stack[],metric{value,unit,label},metrics[3],brief,approach,outcome,highlights[3]` | Builds rows, preview, BuildDialog, mini-demos |
| `SERVICES` | 3 tiers: `id,no,name,price,unit,term,flag,best,includes[4],cta` | Services → commission preset |
| `STACK` | 5 groups: `group, items[[name, years, level 1–4]]` | StackMatrix dots |
| `TIMELINE` | 4: `period, role, org, note, tags[]` (tags kept in data, not rendered) | Timeline |
| `TESTIMONIALS` | 3: `quote, name, role, year` | Words |
| `FORM` | `disciplines[5], budgets[5], timelines[5]` | CommissionDialog selects |
| `CV` | profile, experience[3], selected[5], capabilities[5], education, languages | CvDialog (screen, print, .txt, copy) |

To rebrand: change `PROFILE`, `HERO_TOKENS`, `PROJECTS` (keep `demo` to one of the seven kinds), `SERVICES`, `STACK`, `TIMELINE`, `TESTIMONIALS`, `CV`, then `npm run build`.

---

## 7. Interaction & state map

| State | Owner | Notes |
|---|---|---|
| `ready` | `App` | `true` immediately under reduced motion; flips when the preloader hits 100% and gates the Hero draw-in loop |
| `menuOpen` | `App` → `Chrome` | `body.drawer-open`, focus to CLOSE, Tab trap, Escape, backdrop, link click; restores focus to MENU |
| `projectId` | `App` → `BuildDialog` | `showModal()`, `body.modal-open`; native `close`/`cancel` sync state; prev/next wraps 7 builds |
| `commission {open, preset}` | `App` → `CommissionDialog` | preset carries `{discipline, note}` from a case or tier; form resets on open |
| `cvOpen` | `App` → `CvDialog` | print / download / copy |
| `filter`, `active` | `Builds` | filter list; active row drives preview card + plate loop |
| preview position | `Builds` rAF | card lerps to pointer (+26, −140), clamped to viewport |
| token springs | `Hero` rAF | per-token `{x,y,vx,vy,tilt,vt}`; reach 250 px; sway; scroll parallax |
| wordmark draw / split / skew | `Hero` rAF | dashoffset 16000→0 over 1.4 s; scroll p = scrollY / heroH; skew target `(mouseX/w − .5) × 9` |
| telemetry `{x,y,vel}` | `GridCanvas` → `Chrome` | readout updated every 140 ms (`X 0000 · Y 0000`) |
| cursor mode (`default·pill·view·text`) | `Cursor` | from `[data-cursor]` on hovered element; `html[data-cursor-mode]` only switches the native caret for inputs |

**Important attribute note:** the cursor's `html[data-cursor-mode]` attribute is deliberately *not* `data-cursor`, so `target.closest('[data-cursor]')` never matches `<html>`. Keep it that way.

---

## 8. Responsive behaviour

| Breakpoint | Behaviour |
|---|---|
| ≥ 1101 px | Desktop: 8-column canvas grid; full 5-column row layout (no · name · discipline · year · arrow); hover preview card; custom cursor; bottom-left readout; 3-col tiers, 5-col stack, 3-col quotes |
| 961–1100 px | Rows tighten; stack → 3 columns |
| 821–960 px | Tiers and quotes stack to 1 column; timeline stays 2-column bands |
| ≤ 820 px | Rows: 4 columns (no · name · year · arrow), discipline hidden; stack 2 cols; timeline period above body; footer 1-col; wrap margin 40 px |
| ≤ 760 px | Hero tokens repositioned (2 hidden: FOR, coords); wordmark at 100 % width; ≤ 900 px chrome drops the readout; commission fields 1 col with taller error slots |
| ≤ 560 px | wrap margin 32 px; stack 1 col; rows 22 · name · 38 · 16 |
| ≤ 900 px / coarse pointer | Cursor, preview card, hover-only affordances and bottom-left readout are absent |
| height ≤ 540 px landscape | Compact hero field above the wordmark, pills in one row, drawer links shrink, dialogs scroll internally |
| prefers-reduced-motion | No preloader, no cursor, no rAF token/skew loops, one static canvas frame at centre, wordmark fully drawn (`dashoffset 0`), `.reveal` visible immediately, CSS transitions ≈ 0 ms, smooth scroll off; dialogs, filters, drawer and the commission form work identically |

---

## 9. Accessibility & performance

- Landmarks: `header` (chrome), `main`, one `<h1>` per page (screen-reader only in the hero, the visible wordmark is decorative `aria-hidden`), section `aria-labelledby`, `footer`; skip link to `#builds`.
- Native `<dialog>` + `showModal()` for all three sheets: Escape, backdrop click, focus inside on open, focus returned to the trigger (rows get focus back), `body.modal-open` scroll lock; `aria-labelledby` points at each title.
- Filters: `aria-pressed`; drawer: `role="dialog"` + `aria-modal`, `aria-expanded`/`aria-controls` on MENU, Tab cycle, focus restore.
- Form: real `<label for>`, `aria-invalid`, `role="alert"` error text, first invalid field focused, reduced-motion safe.
- Hover-Delta: every interactive control changes measurably at hover/focus (pills invert vermilion → bone with scale, ghost pills border/colour, filter tabs steel → bone/red underline, rows background + 2 px vermilion bar + name colour/tint + translate, tiers border/bg, quotes border, link buttons colour, drawer links colour/padding).
- Zero-CLS: fonts awaited before render; reveals use transform/opacity only; dialog errors sit in reserved slots; dialog cards are top-anchored; measured CLS 0.000 on mobile, 0.0015 in reduced motion, < 0.05 on desktop.
- Performance: all animation is transform/opacity; grid plate cached offscreen; canvas DPR capped at 2; rAF loops skip when hidden (GridCanvas) or when a modal covers the page (GridCanvas + Cursor); no backdrop-filter (keeps software-rendered devices responsive); no external requests.

---

## 10. Verification (local dist + live `csb.app`)

Harness: `tools/jstest/niko-verify.mjs` (Puppeteer 24 headless-shell). `ONLY=desktop|mobile|landscape|reduced|live`; `LIVE=https://dhypt3.csb.app/` runs the same suites against the deployment. Screenshots: `downloads/niko-lindholm-grid-live.png` (hero) and `downloads/niko-lindholm-grid-index.png` (index + live preview plate).

| Viewport | Local dist | Live `csb.app` | Highlights |
|---|---|---|---|
| 1440×900 | 51 / 51 · CLS 0.0114 | 51 / 51 · CLS 0.0111 | preloader completes; 9 tokens; 4-layer wordmark drawn (dashoffset→0), skews with cursor, splits & retracts on scroll; grid canvas non-blank & tracks pointer; token repel/settle; trail canvas ticks; 7 rows; filters 2/1/2/2/7; hover preview follows cursor + animated plate; plain-text hover stays in default cursor mode; case dialog (open, plate animates, prev/next, Escape, backdrop); commission preset hand-off; empty submit → 6 errors + focus; valid submit → NL-2026-###, copy, send-another; drawer (open, focus, Escape, link nav); 15/15 reveals; tier CTA; CV dialog (print/download/copy); overflow 0 px; CLS < 0.05; 0 console errors |
| 390×844 | 14 / 14 · CLS 0.00000 | 14 / 14 · CLS 0.00000 | overflow 0; 7 visible tokens; wordmark fits; grid canvas; drawer opens/navigates; lean rows (68 px, right ≤ 390); filters; case dialog fits; commission empty → errors → success; CLS 0 |
| 844×390 | 5 / 5 | 5 / 5 | overflow 0; wordmark inside hero; chrome compact; drawer scrolls to last link; dialog scrolls internally |
| reduced motion | 8 / 8 · CLS 0.0015 | 8 / 8 · CLS 0.0015 | no preloader/cursor; dash 0; no inline token transforms; canvas static (hash unchanged on pointer move); dialogs work; overflow 0 |
| live asset checks | — | 3 / 3 | only `style-*.css` and `index-*.js` requested from csb.app; Syne / Space Grotesk / JetBrains Mono resolve; 0 app errors (csb `/phishing` preview-gate noise filtered as host noise) |

**Totals: 78 / 78 local checks, 81 / 81 live checks — 159 / 159.** Machine-readable summary: `niko-work/verification-summary.json` (per-suite logs in `niko-work/verify-*.log`, live JSON in `niko-work/verify-live.json`). Note: `tools/jstest/niko-verify.mjs` drives clicks by computing element centres and issuing real mouse/touch input (it avoids Puppeteer's IntersectionObserver-based auto-scroll, which can stall under heavy CPU contention).

---

## 11. Search keywords & typo aliases

**Primary keywords:** Niko Lindholm, coordinate grid portfolio, kinetic typography portfolio, creative developer portfolio, motion developer portfolio, freelance creative developer, personal portfolio, React portfolio, Vite portfolio, outline wordmark, double outline type, vermilion on black, dark typographic portfolio, grid canvas hero, spring physics type, magnetic cursor portfolio, pill cursor, procedural canvas demos, case study dialog, commission form dialog, CV summary dialog, freelancer portfolio template, Helsinki creative developer, WebGL creative developer, design systems engineer portfolio, audio web developer portfolio.

**Aliases & likely misspellings (typo-tolerant):** stabondar, stabondar.com, stabondar inspired, stabondar style, coordinate-grid, coordinate grid kinetic, coordinate void, kinetic type tokens, kinetic typography hero, outline wordmark, double-outline wordmark, lindholm, niko lindhol, niko lindholme, niko lindholm portfolio, lindholme, vermilion, vermillion, vermilion micro nav, vermilion pills, micro nav pills, creative developer freelancer, creative dev portfolio, motion creative developer, motion and creative developer, freelance motion developer, personal portfolio react, react 18 vite 5 portfolio, vite react portfolio, dark grid portfolio, obsidian grid, hairline grid, monospace telemetry, live crosshair, cursor crosshair, pill snapping cursor, velocity trail cursor, magnetic pill cursor, spring repel typography, scroll split wordmark, stroke dashoffset wordmark, svg text outline, svg stroke text, procedural mini demos, canvas 2d demo plates, mini demo canvas, filterable project index, project index portfolio, typographic index, builds index, case study dialog, native dialog portfolio, commission form, project brief form, availability status freelancer, day rate tiers, sprint build retainer, engagement tiers, stack matrix, dot level meter, experience timeline portfolio, client testimonials portfolio, cv summary dialog, printable cv, download cv txt, printable resume portfolio, zero external requests, self-hosted fonts portfolio, syne font, space grotesk, jetbrains mono, woff2 inline fonts, cls zero, prefers-reduced-motion, zero layout shift, accessible dialog, focus trap drawer, coordinates nav, coordinate drawer, helsinki portfolio, 60.17N 24.94E, designer developer portfolio, interactive developer portfolio, front-end creative developer.

**Explicit non-goals (so searches don't mis-file it):** no Three.js / WebGL scene, no photography, no e-commerce, no blog/CMS, no backend — the commission form packages a brief into a mailto/plain-text summary.

---

## 12. Provenance

- Visual direction studied from the supplied reference screenshot (`attachments/2026-12-23/target-stabondar-2026-12-23-022518.png`): dark void, faint numbered coordinate grid, vermilion micro pills, scattered vermilion type, double-outline wordmark. No names, copy, code or assets were copied; every project, client, quote and number here is invented for Niko Lindholm.
- Copy follows `tools/design-skills/humanizer/SKILL.md`: plain sentences, no stacked buzzwords, no staged closers.
- Built and verified 2026-12-23. Local harness results: `niko-work/verify-local.json`, `verify-desktop.log`, `verify-mobile.log`, `verify-landscape.log`, `verify-reduced.log`; live results: `niko-work/verify-live.json`; deploy record: `tmp/niko-deploy.json`.

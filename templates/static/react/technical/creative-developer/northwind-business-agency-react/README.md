# Northwind Digital — Business & Agency Portfolio (React 18 + Vite 5)

A **usable B2B product & brand studio portfolio**: a four-column interactive horizontal accordion over a
four-plane real-photo 3D parallax stage (obsidian night tower, emerald light grid, out-lined display type
and a transparent stone-arch monolith cutout), six ROI-measured client case studies with a native
`<dialog>` case sheet, three commercial engagement tiers, a four-step process, studio leadership, client
wordmarks and testimonials, and a project-scoping inquiry `<dialog>`.

Midnight Emerald & Platinum palette — **zero** warm cream, bone or terracotta. Every photograph is real,
licence-free Pexels photography, colour-graded to the palette and inlined; every typeface is self-hosted
WOFF2 inlined as a data URI. The built site is **pure text** (HTML + one CSS bundle + one JS bundle) with
**zero external requests** and **zero audio**.

> **Tagline:** Strategy, interface, brand and front-end build for software companies that sell to other businesses.
> **Type:** Business / Agency portfolio — a complete studio website a company could put in front of clients tomorrow.

| | |
|---|---|
| **Live preview** | **https://5dftzz.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/5dftzz |
| **Sandbox ID** | `5dftzz` (create-only static sandbox; 4 files, 2,224,076 chars — fonts and all 15 images are data URIs inside the CSS/JS bundles) |
| **Stack** | React 18.3.1 · React DOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · plain CSS (10 stylesheets → one bundled file) · zero runtime dependencies beyond React |
| **Routes** | Single page — `#top` hero → `#work` → `#services` → `#process` → `#studio` → `#clients`, plus case-study `<dialog>` and project-scoping `<dialog>` |
| **Source folder** | `templates/northwind-business-agency-react/` |
| **Build** | `npm install && npm run build` → `dist/` (deployed as `{"template":"static"}` through the CodeSandbox Define API — see `northwind-verify/deploy-final.py`) |
| **Verification harness** | `northwind-verify/` — `verify.mjs` (staged Playwright suite), `live-shots.mjs`, `deploy-final.py`, `serve.mjs`, `runv.sh` |
| **Verification** | **1,192 automated checks, 0 failures** — local `1440×900` 188/188 · `390×844` 194/194 · `844×390` 194/194; live `5dftzz.csb.app` `1440×900` 228/228 · `390×844` 194/194 · `844×390` 194/194 — **0 app console/page errors, 0 px horizontal overflow, CLS 0.000** |
| **Screenshots** | `downloads/northwind-agency-live.png` (1440×900, live home) · `downloads/northwind-agency-mobile.png` (390×844, live home) |
| **Audience tags** | `business` · `startup` · `agency` |
| **Archive** | No `.zip` produced for this fix (per brief) |

---

## 1 · Why this template exists

Most portfolio templates are made for an individual creative. A **company** selling to other companies
needs different things on the page: proof expressed as numbers, commercial packaging (tiers, timelines,
teams), a process a procurement team can follow, named senior people, logos and references, and a way to
start a scoped conversation — without a wall of generic AI-slop copy or dead placeholder buttons.

Northwind Digital answers that brief as a fictional Copenhagen B2B studio (est. 2016):

- **For a business** — it is a finished, reference-quality studio site: six outcome-led case studies
  (`+38%` trial-to-paid conversion, `4.2×` faster onboarding, `−31%` support tickets, `+52%` qualified
  pipeline, `41%` faster task completion, `+27%` enterprise win rate), three priced engagement tiers, a
  four-step delivery method, three leadership profiles and three client testimonials.
- **For a startup** — it doubles as a launch narrative: positioning line, social-proof strip, pricing bands
  (`$14k` / `$26k` per month / `$58k`) and a short-scope, short-window scoping form that qualifies leads.
- **For an agency** — every section is an editable data object (`src/data/site.js`); replace the six cases,
  three tiers, four steps and three leaders and the whole site re-skins with no layout work.

### Audience tags

`business` · `startup` · `agency` · B2B studio · product design & engineering consultancy · digital agency ·
professional services portfolio · corporate portfolio · company website · marketing agency site ·
consulting firm template.

---

## 2 · What was built

### Page anatomy

| # | Section | Content | File |
|---|---|---|---|
| 01 | **Fixed header** | Northwind mark + wordmark, 4 anchor links (Work · Services · Process · Studio), emerald `Scope a Project` CTA; becomes solid on scroll (`is-scrolled`); under 900 px collapses into a hamburger drawer with scrim, Escape-to-close, focus management, scroll lock and auto-close on desktop resize | `components/Header.jsx`, `styles/header.css` |
| 02 | **4-plane hero stage** | **L1** graded night-tower photograph (1700×2552) · **L2** emerald perspective grid, north-beam light shaft, glow, ring and registration ticks · **L3** editorial copy — kicker, giant `NORTHWIND` + outlined `DIGITAL`, tagline, lede, two CTAs and three stats (48 launches · +34% median lift · 9 yrs) · **L4** transparent stone-arch monolith cutout (`640×1001` RGBA webp) with a `MONOLITH 01 · NORTH` tag. Pointer tilt (`--mx/--my/--rx/--ry`), scroll parallax (`--sy`) and a subtle 3D stage transform; all frozen under `prefers-reduced-motion` | `components/HeroAccordion.jsx`, `styles/hero.css` |
| 02b | **4-column horizontal accordion** | Sits over the stage: **01 Strategy** (Discovery · Roadmaps & positioning), **02 Interface** (Research · Flows & design systems), **03 Brand & Web** (Identity · Websites & motion), **04 Engineering** (React · CMS & handoff). Each column is a photograph with veil, glow, edge light, big ghost numeral, copy panel and a `Read case study ↗` button that opens the matching case `<dialog>`. On ≤900 px it becomes a vertical stack of tall rows; full keyboard support (← ↑ → ↓ Home End), `aria-expanded` / `aria-controls`, inactive panels `aria-hidden` + `visibility:hidden` | `components/HeroAccordion.jsx`, `styles/hero.css` |
| 03 | **Case studies** | `SELECTED WORK · 2024—2026` — “Six engagements, measured in outcomes.” Six case cards (Ledgerbird, Halden Cloud, Verta Supply, Nordform, Klinik OS, Tern Energy) each with a graded photograph, metric chip, sector · year, client, one-line summary and a full-card button | `components/CaseStudies.jsx`, `styles/cases.css` |
| 03b | **Case-study sheet** | Native `<dialog>` — split layout: photo with headline overlay, then kicker, challenge, 4-step approach list, three outcome metrics, client quote, service chips, previous / next navigation (buttons + ← → keys), `Case 0n / 06` counter, close button, Esc and backdrop-click close, focus handed back to the trigger | `components/CaseDialog.jsx`, `styles/dialog.css` |
| 04 | **Service tiers** | `CAPABILITIES & SERVICE TIERS` — “Three ways to put a senior team on it.” **Design & Prototype Sprint** (from $14,000 fixed fee · 10 working days), **Dedicated Product Squad** (from $26,000 / month · most chosen, featured), **Full Brand & Web Launch** (from $58,000 fixed scope · 8–12 weeks). Each card: timeline, team shape, 5 deliverable checks, and `Scope this engagement ↗` that pre-fills the scoping dialog's budget band and timeline window | `components/Services.jsx`, `styles/services.css` |
| 05 | **Process** | `HOW WE WORK` — “Four steps from brief to shipped.” 01 Discovery (Week 1) → 02 Architecture (Weeks 2–3) → 03 Ship (Weeks 4–8) → 04 Scale (Weeks 9+), each with a rail/node and an “Out” deliverable line | `components/Process.jsx`, `styles/process.css` |
| 06 | **Studio leadership** | `STUDIO LEADERSHIP` — “Senior people, on your project.” Ingrid Vahl (Founder & Creative Director), Amara Osei (Strategy Director), Tobias Lindqvist (Head of Product Engineering) — portraits, role, bio, specialism tag | `components/Leadership.jsx`, `styles/studio.css` |
| 07 | **Clients & testimonials** | Six typographic client wordmarks drawn as inline SVG + styled text (Ledgerbird, Halden Cloud, Verta Supply, Nordform, Klinik OS, Tern Energy — no third-party logo assets), followed by three testimonial quotes with role and metric chip | `components/Clients.jsx`, `components/ClientMarks.jsx`, `styles/clients.css` |
| 08 | **Footer** | Northwind mark, studio line, anchor links, `Scope a Project` button, `mailto:hello@northwind.digital`, © 2026 / CVR / photo credit line | `components/Footer.jsx`, `styles/footer.css` |
| 09 | **Scoping inquiry sheet** | Native `<dialog>` — company, name, work email, budget band (15k–40k · 40k–80k · 80k+ · Not sure yet), timeline window (Next 30 days · 1–3 months · 3–6 months · Exploring), brief textarea. Client-side validation with inline errors + `aria-invalid`, first-invalid focus, success state, Esc / backdrop / close, resets on reopen, accepts tier presets | `components/ScopeDialog.jsx`, `styles/dialog.css` |

### Design system — Midnight Emerald & Platinum

| Token | Value | Role |
|---|---|---|
| `--obsidian` | `#05110E` | Obsidian Forest — page ground (60 %) |
| `--surface` / `--surface-2` / `--surface-3` | `#081813` / `#0C211B` / `#112B23` | raised panel, card/input, hover |
| `--emerald` / `--emerald-2` / `--emerald-deep` | `#10B981` / `#34D399` / `#047857` | Signal Emerald — accent, CTA, metric (10 %) |
| `--platinum` | `#F1F5F9` | Crisp Platinum — primary type (30 %) |
| `--sage` | `#94A3B8` | Sage Slate — secondary type, labels |
| `--line` / `--line-e` | `rgba(148,163,184,.16)` / `rgba(16,185,129,.26)` | hairline borders |

**Typography — self-hosted WOFF2 data URIs (`src/fonts.css`, 216 KB, 8 faces, zero CDN):**

| Family | Weights | Licence | Role |
|---|---|---|---|
| **Switzer** | 400 · 500 · 600 · 700 | SIL OFL 1.1 | wordmark, hero title, headings, UI, body |
| **Instrument Serif** | 400 regular + italic | SIL OFL 1.1 | editorial accents — case headlines, quotes, testimonials |
| **Commit Mono** | 400 · 700 | SIL OFL 1.1 | kickers, indices, metrics labels, pricing meta, footer line |

`src/main.jsx` gates the first React render on `document.fonts.load(...)` for every face (with a 1.5 s
timeout) so the page paints once with final font metrics — no font-swap layout shift (**CLS 0.000**).

**Easing & layout tokens:** `--ease: cubic-bezier(0.22, 1, 0.36, 1)`, `--head-h: 72px`,
`--pad-x: clamp(16px, 2.4vw, 36px)`, `--wrap: 1400px`.

---

## 3 · How it is built

### File tree

```
templates/northwind-business-agency-react/
├── README.md                     ← this file (Why / What / How, audience tags, typo-tolerant keywords)
├── index.html                    ← title, description, theme-color #05110E, inline SVG favicon, #root
├── package.json                  ← react 18.3.1, react-dom 18.3.1, vite 5.4.21, @vitejs/plugin-react 4.7.0
├── vite.config.js                ← base './', cssCodeSplit:false, assetsInlineLimit:100000000 (data-URI inlining)
├── sandbox.config.json           ← {"template":"static"}
├── dist/                         ← vite build: index.html + assets/index-*.js + assets/style-*.css (pure text)
└── src/
    ├── main.jsx                  ← font-gated StrictMode root
    ├── fonts.css                 ← Switzer / Instrument Serif / Commit Mono (WOFF2 data URIs)
    ├── App.jsx                   ← state: caseIndex, scopeOpen, scopePreset; focus return; dialog wiring
    ├── data/site.js              ← PHOTOS, IMAGES, PRACTICES, CASES, TIERS, BUDGETS, WINDOWS, PROCESS, LEADERS, CLIENTS, TESTIMONIALS
    ├── hooks/useReducedMotion.js ← live matchMedia('(prefers-reduced-motion: reduce)')
    ├── components/
    │   ├── Header.jsx            ← fixed header, scrolled state, mobile drawer (scrim, Esc, focus, lock)
    │   ├── HeroAccordion.jsx     ← 4-plane parallax stage + 4-column accordion (keyboard + ARIA)
    │   ├── CaseStudies.jsx       ← six case cards
    │   ├── CaseDialog.jsx        ← native <dialog> case sheet (prev/next, Esc, backdrop, focus restore)
    │   ├── Services.jsx          ← three engagement tiers → preset-scope CTA
    │   ├── Process.jsx           ← 4-step timeline
    │   ├── Leadership.jsx        ← three studio leaders
    │   ├── Clients.jsx           ← logos + testimonials
    │   ├── ClientMarks.jsx       ← 6 inline-SVG typographic wordmarks
    │   ├── Footer.jsx            ← studio footer
    │   ├── ScopeDialog.jsx       ← validated project-scoping <dialog>
    │   └── Icons.jsx             ← Mark, Close, ArrowUpRight, ArrowDown, ArrowLeft, ArrowRight, Check
    ├── assets/
    │   ├── monolith-cutout.webp  ← rembg stone-arch cutout, 640×1001 RGBA
    │   └── photos/               ← 14 graded Pexels JPEGs (hero-night, acc-strategy/ux/brand/eng, cs-*, leader-*)
    └── styles/
        ├── base.css              ← tokens, reset, buttons, kickers, section heads, reveal
        ├── header.css · hero.css · cases.css · services.css · process.css · studio.css
        └── clients.css · dialog.css · footer.css
```

### State & interaction model

- `App` owns `caseIndex` (`null | 0–5`), `scopeOpen` and `scopePreset` (`null | {budget, window, tier}`).
  `lastCaseTrigger` stores the element that opened a case so focus returns there on close.
- Both dialogs are **native `<dialog>`** elements driven by `showModal()` / `close()` with fallback to the
  `open` attribute; Esc, backdrop click and the close button all funnel through the same `onClose`; ← → inside
  the case sheet steps between cases and wraps.
- `Header` drawer: `html.is-locked` scroll lock, focus to first link, Esc closes + returns focus to the
  burger, auto-closes when the viewport crosses above 900 px; `html:has(dialog[open])` also locks scroll.
- `HeroAccordion` reads/writes CSS custom properties only (`--mx`, `--my`, `--rx`, `--ry`, `--sy`) inside
  rAF; React state is only the active accordion index. Under reduced motion all parallax values reset to 0
  and accordion switching becomes instant.
- `ScopeDialog` resets on open, applies tier presets (`budget`, `window`, `tier`) and validates company,
  name, email (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`) and brief client-side — no network request is ever made.

### Responsive behaviour

| Range | Behaviour |
|---|---|
| **≥ 901 px** | Desktop: full nav, 4-plane hero with stage tilt, 4-column horizontal accordion over the stage, 3-column case grid, 3 side-by-side tiers, 4-step timeline, 3 leader cards, 6 logos + 3 testimonials |
| **≤ 900 px** | Nav collapses to burger + drawer; hero accordion becomes stacked tall rows; tiers single-column; sections reflow to 1–2 columns |
| **≤ 560 px (390×844)** | Mobile: smaller type scale, single-column case cards, compact stats row hidden on very narrow, drawer menu with 5 links + CTA |
| **≤ 900 px & ≤ 480 px height (844×390)** | Short-landscape: compact hero stage with horizontal accordion, stats row hidden to fit, scrollable dialogs |
| **Reduced motion** | `prefers-reduced-motion: reduce` → `data-reduced="true"` on `.app`, parallax off, accordion instant |

---

## 4 · Verification & fixes (2026-12-28)

### What was wrong when this leftover was picked up

The template had been built and locally verified on 2026-12-21, then a course-correction steer to replace
the hero with a Three.js shader arrived mid-way and the build run was cancelled before that redesign was
finished. The source was left **half-migrated** and could no longer build:

- `src/assets/photos/hero-night.jpg` and the four `acc-*.jpg` accordion photos had been deleted, as had
  `src/assets/monolith-cutout.webp` — yet `HeroAccordion.jsx` still imported the cutout.
- `src/data/site.js` had lost its `IMAGES` and `PRACTICES` exports (and the five photo imports).
- Four orphan files from the aborted redesign (`components/Preloader.jsx`, `components/Magnetic.jsx`,
  `hooks/useFinePointer.js`, `three/heroShader.js`) imported a `three` package that was never installed
  in this template.
- `README.md` was missing entirely.

### Fixes made (design untouched)

1. Recovered the five deleted photographs and the transparent monolith cutout **byte-for-byte** from the
   last complete built bundle (`dist/assets/index-DHcIszur.js` data-URI payloads, cross-checked against
   `northwind-work/photos/final/assets-meta.json` sizes and dimensions) into `src/assets/`.
2. Restored the `heroNight` / `accStrategy` / `accUx` / `accBrand` / `accEng` imports, `IMAGES` and the
   four-item `PRACTICES` array in `src/data/site.js` (titles, kickers, lines, meta, alt text and `caseIndex`
   values match the verified build exactly), and extended the `PHOTOS` manifest with the five photos.
3. Removed the four unused aborted-redesign orphans (they were not imported anywhere and referenced a
   missing dependency).
4. Rebuilt with Vite — the new bundle is the **same byte size** (1,960,582 B JS / 262,405 B CSS) as the
   previously verified build — and deployed the clean `dist/` via the static Define API.
5. Wrote this README.

No layout, copy, CSS or interaction was changed — the design is the same one that passed visual review on
2026-12-21.

### Verification results

Harness: `northwind-verify/verify.mjs` (Playwright + headless Chromium, `runv.sh` wrapper). Checks cover
palette & tokens, inlined fonts, zero external resources, single H1, no audio/video, 0 px overflow across
sections and dialogs, layout geometry, accordion switching + ARIA + keyboard, case dialog prev/next + Esc +
focus restore, scope dialog validation + presets + success, hover-delta on every interactive element, all
15 images loaded (`naturalWidth > 0`), drawer on mobile, reduced-motion static pass, CLS observer.

| Surface | Viewport | Checks | Failed | App errors | Bad requests | Max overflow | CLS |
|---|---|---|---|---|---|---|---|
| Local `dist/` (restored build) | 1440×900 | 188 | 0 | 0 | 0 | 0 px | 0.000 |
| Local `dist/` (restored build) | 390×844 | 194 | 0 | 0 | 0 | 0 px | 0.000 |
| Local `dist/` (restored build) | 844×390 | 194 | 0 | 0 | 0 | 0 px | 0.000 |
| **Live https://5dftzz.csb.app/** | 1440×900 | 228 | 0 | 0 | 0 | 0 px | 0.000 |
| **Live https://5dftzz.csb.app/** | 390×844 | 194 | 0 | 0 | 0 | 0 px | 0.000 |
| **Live https://5dftzz.csb.app/** | 844×390 | 194 | 0 | 0 | 0 | 0 px | 0.000 |

JSON evidence: `northwind-verify/verify-restored-desktop.json`, `verify-restored-ml.json`,
`verify-live-desktop.json`, `verify-live-ml.json`, `deploy.json`. Live section captures:
`northwind-verify/shots/live-desktop-*.png`, `live-mobile-top.png`.

Host chrome note: CodeSandbox adds its own “Open Sandbox” pill and host-origin preview messages on
`csb.app`; those are filtered out of app-error counts and are not part of this app.

---

## 5 · Run, build, deploy, remix

```sh
cd templates/northwind-business-agency-react
npm install
npm run dev        # Vite dev server
npm run build      # dist/ — pure text (assets inlined as data URIs)
python3 ../../northwind-verify/deploy-final.py   # CodeSandbox Define API (static) → northwind-verify/deploy.json
```

**To edit content:** everything editable lives in `src/data/site.js` — `CASES` (6 case studies),
`TIERS` (3 engagement tiers + `budget`/`window` presets), `PROCESS`, `LEADERS`, `CLIENTS`, `TESTIMONIALS`,
`PRACTICES` (the 4 hero accordion columns) and `BUDGETS`/`WINDOWS` (scoping form options).

**To restyle:** palette, spacing and type tokens sit at the top of `src/styles/base.css`; per-section layout
lives in the matching `styles/*.css`. Photographs are colour-graded JPEGs in `src/assets/photos/` (see
`northwind-work/build_assets.py` for the PIL grading recipe).

**To remix for another audience:** the same shell works for an architecture practice, a legal or finance
consultancy, a recruiting firm or a SaaS marketing site — swap the six cases, tiers and leadership, and the
copy tone follows.

**Accessibility:** skip link, single H1, landmark sections with `aria-labelledby`, real `<button>` elements
for all actions, ARIA accordion semantics, native `<dialog>` with Esc/backdrop, focus return, labelled form
fields with inline `role="alert"` errors, `:focus-visible` emerald outlines, `prefers-reduced-motion`
support throughout.

---

## 6 · Audience tags, keywords & typo-tolerant aliases (for site search)

**Audience tags:** `business` · `startup` · `agency`.

**Core keywords:** Northwind Digital, Northwind, northwind-business-agency-react, business portfolio,
agency portfolio, business agency website, B2B studio portfolio, B2B product & brand studio, product design
agency, design & engineering studio, digital agency template, consulting agency website, corporate portfolio,
company website template, React business template, React 18 portfolio, Vite 5, single-page business site,
service tiers pricing, engagement tiers, case studies with ROI metrics, case study dialog, project scoping
form, project inquiry dialog, studio leadership, team section, client logos, testimonials, process timeline,
horizontal accordion hero, 4-column accordion, interactive accordion, parallax hero, 4-plane parallax,
real photo 3D stage, monolith cutout, rembg cutout, Midnight Emerald, obsidian green, Signal Emerald,
#10B981, #05110E, Crisp Platinum, Switzer, Instrument Serif, Commit Mono, self-hosted fonts, Pexels
photography, zero external requests, zero audio, CLS 0, accessible, WCAG AA, keyboard accordion, native
dialog, mobile drawer, dark green business website.

**Feature phrases someone might type:** business portfolio website template, digital agency website
template, B2B agency landing page, startup agency site, studio website with pricing tiers, consulting
website with case studies and pricing, agency site with testimonials and team, portfolio for a company not
an individual, dark emerald agency website, green black business website, accordion hero website, website
with service packages and budget form, agency site with project inquiry form, one page company website
React, portfolio website for a design studio, website for a product design agency, site with six case
studies, page with three pricing tiers, studio with leadership section, page with client logo strip.

**Common misspellings & typos (expected to still find this template):**
northwind · north wind · northwynd · northwnd · northwin · norhtwind · Northwind Digital ·
northwind-digital · northwind business agency · busines portfolio · buisness portfolio · bussiness
portfolio · bsuiness portfolio · agency portfoloi · agancy portfolio · agnecy website · agencey site ·
portfoloi · portofolio · portfolo · startupp · stratup · startup wbsite · corprate portfolio · corparate
website · b2b wbsite · b2b agnecy · accordian hero · accordion herro · horizonal accordion · parralax hero ·
paralax hero · parallax heroo · cutout monolith · monolith cutt out · emarald green website · emerald
websiet · emarld · dark green agency · darl green · tetsimonials · testimonal · testominials · testimoials ·
clietn logos · client logoos · leedership · leadreship · proces timeline · engagemnet tiers · pricing
teirs · teirs · project scopeing form · scoping enqury · budget formm · conact form · dialog form ·
reactjs business template · react 18 portfolo · vite js site · swizer font · Switzer fontt · instrument
serif font · commit mono font · self hosted fonst · pexles photos · pexels photgraphy · zero ls · cummulative
layout shift zero · 0px overflow · no horizonal scroll.

**Search-friendly identifiers:** `northwind-business-agency-react`,
`templates/northwind-business-agency-react`, sandbox `5dftzz`, `#work`, `#services`, `#process`, `#studio`,
`#clients`, `template: static`.

---

## 7 · Credits & licences

- **Design, code and copy** — original for this template; Northwind Digital is a fictional studio and all
  clients, people, quotes and metrics are invented for the demo. Client “logos” are typographic wordmarks
  drawn in this codebase (no third-party logo assets).
- **Typefaces** — Switzer (Indian Type Foundry, SIL OFL 1.1), Instrument Serif (Instrument, SIL OFL 1.1),
  Commit Mono (Eigil Nikolajsen, SIL OFL 1.1); latin subsets embedded as WOFF2 data URIs in `src/fonts.css`.
- **Photography** — [Pexels](https://www.pexels.com/license/) licence (free to use, no attribution
  required). Pexels IDs: hero 39971471; accordion 7180965 (strategy), 34212988 (interface), 8489951
  (brand), 4164418 (engineering); cases 3861957, 37730212, 5025643, 34221997, 39192338, 35105445;
  leaders 13188831, 36819477, 29576609. All fetched with `&fm=jpg`, graded locally and inlined as data URIs.
- **Cutout** — stone-arch monolith, `rembg` alpha extraction from a Pexels source, shipped as a 640×1001
  transparent webp.

---

## 8 · Change log

- **2026-12-21** — v1.0.0: initial build (React 18 + Vite), local Playwright verification (188 / 194 / 194
  checks across desktop, mobile, landscape), visual polish on hero/gradient overlays and dialog contrast.
  Left un-deployed and then caught mid-way through an aborted course-correction steer.
- **2026-12-28** — v1.0.1: restored the half-migrated source (5 photos + monolith cutout recovered
  byte-identical from the prior built bundle; `IMAGES` + `PRACTICES` restored in `src/data/site.js`; orphan
  aborted-redesign files removed), added this README, rebuilt clean, deployed to CodeSandbox
  (**https://5dftzz.csb.app/** · editor https://codesandbox.io/s/5dftzz · sandbox `5dftzz`), verified live
  at 1440×900, 390×844 and 844×390 — 0 errors, 0 px overflow, CLS 0.000 — and saved
  `downloads/northwind-agency-live.png` and `downloads/northwind-agency-mobile.png`.

# Maru Press — Independent Art & Architecture Book Publisher (Svelte 5 · velocity scroll & clip-path wipes)

> **CATEGORY TAG: `Business / Agency Portfolio — Independent Book Publisher (catalogue & trade site)`**
> (also indexed as: book publisher website, art book publisher portfolio, architecture monograph publisher, typography & photography press site, editorial publisher template, indie small press template, book catalogue with colophon dialog, bookshop stockists & fairs page, trade & wholesale inquiry form, Svelte 5 portfolio template, velocity scroll typography, clip-path wipe scroll reveal, anti-slop editorial website)

**Template #157 · built 2026-12-25 · original brand, original copy, zero AI slop.**

Maru Press is a fictional independent publisher of short-run monographs on architecture, typography and photography, working between Tokyo and Zurich. The site is a complete, usable publisher portfolio: a type-led hero that reacts to scroll velocity, a scroll-scrubbed monograph strip that unclips with a `clip-path` wipe, a filterable six-title catalogue with hover edition slips and native `<dialog>` colophon sheets, a dark press-notes section, five bookshop stockists with hover photography previews, a fairs list and a validated trade inquiry form that returns an `MP-26-####` reference plus a ready-to-send `mailto:` draft.

| | |
|---|---|
| **Live preview** | **https://wrrgqf.csb.app/** (CodeSandbox sandbox id `wrrgqf`, static template) |
| **Editor** | https://codesandbox.io/s/wrrgqf |
| **Source** | `templates/maru-press-velocity-svelte/` |
| **Stack** | **Svelte 5.63** (runes: `$state`, `$derived`, `$effect`, `$props`, `{@attach}`) · **Vite 5.4** · **lucide-svelte 0.468** (1.5px stroke, `currentColor`) · zero runtime CSS frameworks · zero CDN requests |
| **Palette** | Mineral Fog Paper `#E4E8E6` (60%) · Deep Blueprint Charcoal `#12181A` / Slate Graphite `#252F33` / Crisp Paper `#F5F7F6` (30%) · Muted Pewter `#5D686C` (ink) · Vermilion Stamp `#D14228` (10% accent only) |
| **Type** | **Switzer** 400 / 500 / 600 / 700 (display, headings, body, UI) · **Commit Mono** 400 / 700 (colophon metadata, ISBNs, captions, prices, form labels). Six WOFF2 faces self-hosted and inlined as `data:` URIs — zero Google Fonts / CDN calls |
| **Photography** | **17 real Pexels photographs** (Pexels License), each fetched at `w=1600&fm=jpg` with HTTP 200 confirmed, re-encoded to WebP (915,378 raw bytes) and inlined as data URIs. 19 `<img>` nodes in DOM (17 photos + the hidden dialog cover repeat) — 19/19 decode with `naturalWidth > 0` |
| **Hero architecture** | **Edge-to-edge kinetic masthead + scroll-scrubbed clip-path monograph strip** (not a split hero, not a background-photo + cutout stack) |
| **Signature mechanics** | Velocity-reactive per-letter stretch & skew (`uVelocity` decays to 0 via rAF direct `element.style.*` writes, zero Svelte re-renders) · staggered scroll-scrubbed `clip-path: inset(...)` unclips with inner scale 1.20 → 1 · clip-path heading wipes · reversible press-notes photo wipes · hover edition slip · pointer tilt · bookshop row fill wipe + preview photo wipe · native `<dialog>` colophon · `<dialog>` mobile menu sheet · validated inquiry form with `MP-26-####` + `mailto:` draft + one-tap Copy email |
| **Verification** | **345 / 345 checks passed · 0 failed** on the **live csb.app URL** (`https://wrrgqf.csb.app/`) across `1440×900` desktop (91), `390×844` mobile touch (87), `844×390` landscape touch (87) and `prefers-reduced-motion` 1440×900 (80), and **345 / 345** on local `dist/` with identical profiles. 0 console / page / network errors on local, 0px horizontal overflow, CLS **0.00467 / 0.00000 / 0.00000 / 0.00467** local (live 0.00467 / 0.00401 / 0.00628 / 0.00467), all 19 images decoded, Hover-Delta on every interactive surface, 44px touch targets, zero uppercase transforms, zero arrows / em dashes / middle-dot chains |
| **Screenshots** | `downloads/maru-press-live.png` (1440×900 live hero) · `downloads/maru-press-catalog.png` (1440×900 live Catalog + open colophon sheet) · `downloads/maru-press-mobile.png` (390×844 live mobile hero) |
| **Build** | `npm install && npm run build` → `dist/` (**1.51 MB text-only**: `index.html` 1.1 kB · CSS 186.4 kB incl. 6 inlined WOFF2 faces · app JS 1,322.3 kB incl. 17 inlined WebP photographs) |
| **Inspiration** | Two Codrops tutorials: *"From Shader Uniforms to Clip-Path Wipes: How GSAP Drives My Portfolio"* (Thibault Guignand, 2026-05-06) and *"Letting the Creative Process Shape a WebGL Portfolio — Velocity-Based Stretch Shader"* (Roman Jean-Elie, 2025-11-27). The mechanics are re-implemented in plain DOM/Svelte with no GSAP and no WebGL; every name, word and image is original |

> **Fictional sample content.** Maru Press, its six titles, authors, ISBNs, prices (JPY), print runs, address (`Studio 4, 2-14-6 Kamimeguro, Meguro-ku, Tokyo 153-0051`), email (`trade@marupress.example`), bookshops and fair dates are illustrative demo data written for this template. Nothing here represents a real publisher, author, book or shop. Edit `src/data/books.js` and `src/data/site.js` to replace the content.

---

## 1. What was built (and what was deliberately left out)

**Built**

- A complete single-page publisher portfolio with six connected vertical sections: **Hero → Monograph strip → Catalog → Press notes → Bookshops & fairs → Trade & direct inquiry → Footer**, all in normal document flow with a sticky header and smooth anchor navigation.
- A **velocity-reactive masthead**: the display title `Maru Press` is split into nine letter spans; a rAF loop reads scroll deltas into one velocity scalar, stretches and skews each letter on Y weighted by a viewport-centre sine wave, and decays back to rest (`×0.86` per frame). All writes go directly to `element.style.transform` and a `--u-velocity` custom property — Svelte state never changes per frame.
- A **scroll-scrubbed clip-path monograph strip**: four full-bleed monograph plates, each clipped with `clip-path: inset(0 X% 0 0)`, revealed left-to-right with a 0.13 stagger as the visitor scrolls, and re-clipped when they scroll back. The inner photograph settles from `scale(1.20)` to `1` and drifts slightly with scroll velocity inside its frame.
- A **filterable catalogue** of six original monographs (All / Architecture / Type / Photo), each card carrying a hover **edition slip** (edition, run, binding, price), a subtle pointer tilt, and a native `<dialog>` **colophon sheet** with ISBN, pages, format, paper stock, binding, print run, edition and price, plus an **Order inquiry** button that closes the sheet, presets the form (title + `Trade order`) and jumps to it.
- **Press notes** on a charcoal band: paper stock, sewn binding and ink density, with two scroll-wiped photographs (a letterpress drum, a paper stack).
- **Bookshops & fairs**: five independent bookshops as clean horizontal rows; on hover a row fills charcoal with a left-to-right wipe and a sticky photo preview swaps with its own clip-path wipe. On narrow screens the preview becomes a 64px inline thumbnail per row. Three 2026 fairs listed beneath.
- **Trade & direct inquiry**: an inline validated form (Name, Email, Inquiry kind, Title, Message) with per-field errors, `aria-invalid`, focus management, a 320 ms “preparing draft” state, then a confirmation card with a random `MP-26-####` reference, a `mailto:` draft link, a **Copy email** button (Clipboard API + `execCommand` fallback, with a “Show the draft” `<pre>` for manual copy), a summary and “Send another inquiry”.
- A **sticky header** with scroll-spy (`aria-current="location"`), backdrop blur once stuck, and a full-screen `<dialog>` **mobile menu sheet** (Esc, backdrop, link-jump, focus return).
- A **deep anti-slop audit** baked into the verification harness: zero `text-transform: uppercase`, zero `→` / `↗` / `—` / `·` in visible text, zero `01 / 02` numbering, zero fake coordinates, zero lorem, 44px touch targets, `@media (hover: hover)` wrapping, `overscroll-behavior: contain`, `-webkit-tap-highlight-color: transparent`, `aspect-ratio` on every image frame, `tabular-nums`, `text-wrap: balance/pretty`, full `prefers-reduced-motion` fallback.

**Deliberately left out**

- **No scroll-jacking, no pinning, no scroll-trap** — every mechanic is scrubbed from real scroll position; wheel and touch scrolling are never intercepted. Verified: a 420px wheel event moves the page > 250px; full scroll reaches the footer.
- **No WebGL / Three.js / GSAP** — the brief's `uVelocity` and clip-path ideas are implemented in plain DOM writes and CSS transforms; zero shaders to compile, zero extra dependencies. (See §16 for when to swap in a real shader.)
- **No HUD clutter, fake telemetry, ALL-CAPS eyebrows, decorative numbers, middle-dot chains or arrow spam** — 7 interactive controls exist above the fold: brand, 4 nav links, one `Browse the catalog` link and one scroll cue.
- **No custom cursor, no audio, no preloader** — the page is readable at first paint and the hero appears immediately.
- **No backend** — the inquiry form is a demo; it prepares a `mailto:` draft instead of posting anywhere. (Wiring it to Formspree / a serverless endpoint is a one-function change, see §15.)
- **No v1 folder** — this is a first build, not a rebuild.

---

## 2. Identity & original rebrand

The two Codrops articles supplied **mechanics, not a look**: (1) a velocity scalar driving per-element stretch across the screen (originally a vertex shader), (2) scroll progress driving `clip-path: inset()` unclips and inner scale morphs via direct DOM writes (originally GSAP `ScrollTrigger`). Maru Press translates them into an **architectural Tokyo / Zurich independent-press** identity:

- **Name & mark** — *Maru* (丸, "circle") + Press. The mark is a 2px charcoal circle with a vermilion dot — an ink stamp reduced to its simplest geometry. Used at 20px in the header, mobile sheet and footer; the favicon is the same mark on charcoal.
- **Voice** — plain, specific, unhurried editorial prose. Short sentences about paper, signatures, ink and editions; no hype words, no "not X but Y" constructions, no em dashes, no exclamation marks. Prices in yen, specs in millimetres and gsm.
- **Sections** — a real publisher's site shape: catalogue → print story → stockists/fairs → trade desk. Nothing decorative that a bookseller could not use.
- **Usable archetype** — **Business / Agency portfolio** (a working catalogue + trade site), not a personal CV or a demo reel.

---

## 3. Hero architecture — edge-to-edge kinetic masthead + scroll-scrubbed clip-path strip

The brief's anti-formula rule bans the left-text / right-image split hero and the repeated background-photo + cutout stack. Maru Press uses a **type-led poster hero**:

```
┌──────────────────────────────────────────────────────────────────────┐
│ ◉ Maru Press                                  Catalog Notes Bookshops Inquire │  sticky 68px header
│                                                                      │
│ Independent publisher, Tokyo and Zurich.                             │  Commit Mono 13px, pewter
│                                                                      │
│ MARU PRESS   ← single line, Switzer 600, 288px @1440, fills the      │  font-size: calc(100cqw / 4.77)
│                content column edge to edge (3.5px / 0.0px gaps)      │  ≤720px: two stacked words
│                                                                      │
│ Short-run monographs on buildings,      Browse the catalog  (↓)      │  44px targets
│ letters and the rooms between.                                       │
├──────────────┬──────────────┬──────────────┬──────────────────────────┤
│ 4:5 photo    │ 4:5 photo    │ 4:5 photo    │ 4:5 photo                │  full-bleed strip, 2px charcoal gaps
│ clip-path    │ clip-path    │ clip-path    │ clip-path                │  staggered inset wipes (0.13)
│ caption      │ caption      │ caption      │ caption                  │  Concrete Tide · Paper, Light, Room · …
└──────────────┴──────────────┴──────────────┴──────────────────────────┘
```

- **Fit** — the masthead uses **container query units**: `.hero__inner` is `container-type: inline-size`, so `font-size: calc(100cqw / 4.77)` scales to the real content box (scrollbar excluded) at every width. Measured: left gap 3.5px, right gap 0.0px at 1440×900; mobile words fill 353.6px and 350.8px of a 354px column (0.9px / 2.3px gaps); landscape 844×390 fits at 2.0px / 0.1px with 0px overflow.
- **Mobile (≤720px)** — the masthead breaks into two stacked, separately fitted words, `Maru` at `100cqw / 2.345` and `Press` at `100cqw / 2.535` — a poster-like stack.
- **Circle mark + 9 letter spans** — `Maru` (4) + `Press` (5) are individually transformable; the accessible name of the `<h1>` is set with `aria-label="Maru Press"`.
- **The strip is already parting at rest** — at scroll 0 on desktop the four panels read `inset(0 0% 0 0)`, `inset(0 0.67% 0 0)`, `inset(0 7.66% 0 0)`, `inset(0 28.89% 0 0)`: the first plate is open and the fourth is still a sliver. Roughly 230px of scroll completes the wipe; scrolling back up re-closes it (scrubbed, reversible, not one-shot).
- **Captions inside the clip** — each plate carries a small caption row (`Concrete Tide` · `Architecture, 2025`) on a charcoal band, so the strip reads like a contact sheet / backlist rail, not a decorative image band.

---

## 4. Palette — Architectural Ink & Unbleached Mineral Paper

Deliberately **not** pure black and **not** warm cream/bone/terracotta. A cool, slightly green-grey "unbleached mineral paper" and a blue-cast charcoal carried by one vermilion stamp.

| Token | Hex | Role | Share |
|---|---|---|---|
| `--paper` Mineral Fog Paper | `#E4E8E6` | Page background, strip gaps, input draft background | ~60% |
| `--ink` Deep Blueprint Charcoal | `#12181A` | Text, sticky header tint, strip band, Press notes band, footer, solid buttons | ~30% |
| `--slate` Slate Graphite | `#252F33` | Photo wells, form select chevron, secondary surfaces | within 30% |
| `--paper-crisp` Crisp Paper | `#F5F7F6` | Catalogue dialog, inquiry card, hover edition slip, reversed text on dark | within 30% |
| `--pewter` Muted Pewter | `#5D686C` | Secondary copy, metadata, form labels, kicker | ink |
| `--vermilion` Vermilion Stamp | `#D14228` | Active nav underline, chip press, hover title underline, slip price, note rules, button hover fill, selection, error border (≈10%) | **10%** |
| `--vermilion-deep` | `#A82E18` | Error text on light surfaces (≥ 4.5:1) | text only |

Rules that keep it honest: no gradients, no glassmorphism, no coloured shadows; elevation comes from borders/hairlines (`color-mix(in srgb, var(--ink) 15%, transparent)`); photo outlines are pure monochrome `oklch(0 0 0 / 0.12)` insets; every accent appearance is either interactive state or a stamp-sized mark (favicon dot, note rules, price).

---

## 5. Typography — Switzer + Commit Mono, self-hosted

| Face | Files | Licence | Used for |
|---|---|---|---|
| **Switzer** | `switzer-400/500/600/700.woff2` (16.7–19.6 kB each) | Indian Type Foundry, Fontshare ITF Free Font Licence | Masthead (600), section titles (600), catalogue titles (600), body (400/500), nav, buttons, notes |
| **Commit Mono** | `CommitMono-400.woff2`, `CommitMono-700.woff2` (21 kB each) | Eigil Nikolajsen, SIL Open Font Licence 1.1 | `Colophon sheet` kicker, ISBN/pages/price values, strip captions, chip counts, fairs dates, form labels, draft `<pre>`, reference code |

- Six faces → `src/styles/fonts.css` (117,672 raw bytes → 158,554 chars), generated by `maru-work/build_assets.py`; every `@font-face` is `font-display: block` with a latin WOFF2 data URI.
- `letter-spacing` discipline: masthead `-0.052em`, section titles `-0.032em`, card titles `-0.022em`, body `0`; mono labels never tracked out, never uppercased.
- Numerals: `font-variant-numeric: tabular-nums` on chip counts, prices, catalog count, fair dates, reference code, ISBN, pages.

---

## 6. Motion system — every effect, its trigger, and its fallback

| # | Effect | Where | Trigger | Implementation | Reduced motion |
|---|---|---|---|---|---|
| 1 | **Velocity stretch & skew** | Masthead letters | Scroll (velocity) | `rAF` loop; `vel = clamp(vel + dy * 0.62, -110, 110)`, `vel *= 0.86` decay; per letter `scaleY(1 + min(|v|*0.0055, .34) * sin(cy/vh·π)) skewY(clamp(v*.045, ±5°) * wave)`; direct `style.transform`, `--u-velocity` & `data-velocity` on the `<h1>`; origin `50% 85%`; loop stops when `|vel| < 0.06` | Loop never starts (onMount returns early); letters stay static |
| 2 | **Clip-path strip wipe** | 4 monograph plates | Scroll position (scrubbed) | `progress = clamp((0.91·vh − top) / (0.61·vh), 0, 1)`; per panel `local = clamp((p − i·0.13) / 0.55)`, `easeOutCubic`; `clip-path: inset(0 (1−e)·100% 0 0)`; inner `scale(1.20 − 0.20e) translateX(−3(1−e)% + drift)`; `drift = clamp(v·−0.045, ±2.4%)`; single rAF loop, stops when idle | `clipPath = 'none'`, images unscaled, no scroll listener |
| 3 | **Heading clip-path wipe** | Catalog / Press notes / Bookshops titles | First intersection | `wipeIn` attachment: observes the **parent** (Chromium treats a fully clipped element as non-intersecting), adds `.is-in` → `clip-path: inset(0 100% 0 0) → inset(0)` over 0.9s | `.wipe` unclipped via media query; `is-in` added immediately |
| 4 | **Quiet rise reveal** | Intros, notes, inquiry card | First intersection | `reveal` attachment: opacity + `translateY(16px)` → 0, 0.7s, 40–210ms stagger; transform/opacity only | Instant (media query forces 0.001ms) |
| 5 | **Press-notes photo wipes** | Letterpress + paper stack figures | Scroll position (scrubbed) | `local = clamp((0.94·vh − top) / (0.62·vh))`; `clip-path: inset(0 (1−e)·100% 0 0)`; inner `scale(1.14 → 1)` | `clipPath = 'none'`, images unscaled |
| 6 | **Hover edition slip** | Catalogue cards | Hover / keyboard focus | Slip `translateY(101%) → 0` (0.42s), inner image `scale(1.045)` (0.7s), card lifts `−6px`, title underline turns vermilion | Hover styles are inside `@media (hover: hover)`; slip hidden in reduced motion (info lives in the dialog) |
| 7 | **Pointer tilt** | Catalogue cards | `pointermove` on fine pointers | `--rx` / `--ry` set on the card from pointer offset, capped ±3° / ±4°, `perspective(1000px)` on the button; CSS vars only, no state | Skipped (`prefersReduced()` + `finePointer()` guards) |
| 8 | **Bookshop row fill + preview wipe** | 5 rows / sticky preview | Hover (hover-capable only) | Row `::before` scales X 0→1 (0.42s) and text flips to crisp paper; preview `<figure>` re-keyed → `previewWipe` (clip-path inset) + `previewZoom` (1.08→1) | No hover on touch; media query makes animations instant |
| 9 | **Colophon `<dialog>`** | Catalogue | Card click | `showModal()`, animation `translateY(14px) scale(.975)` → 1 (0.32s), backdrop blur fade; `overscroll-behavior: contain`; scroll locked via `html.is-locked` + `scrollbar-gutter: stable` (no shift); Esc / backdrop / buttons all funnel to `close()` | Instant open, fully usable |
| 10 | **Mobile menu sheet** | ≤860px | Hamburger click | Full-viewport `<dialog>` (`100dvh`), 0.32s slide-in, 4 large links, scroll contained, compact ≤520px-height variant; closes on link/Esc/backdrop, returns focus to trigger | Instant, fully usable |
| 11 | **Filter re-mount** | Catalogue grid | Chip click | `{#key filter}` + per-card `bookIn` (opacity / translateY / clip) with 55ms stagger | Instant |
| 12 | **Form → confirmation** | Inquiry | Submit | 320ms “Preparing draft…”, then `confirmIn` (opacity / translate / clip 0.5s), reference focus | Instant |
| 13 | **Scroll cue nudge** | Hero circle arrow | Infinite | 2.6s `translateY(−1px → 3px)` loop | Disabled by media query |
| 14 | **Sticky header state** | Header | Scroll > 18px | `is-stuck` → 88% paper tint + `backdrop-filter: blur(12px)` + hairline | Instant background change |

**Consolidated reduced-motion fallback** — one `@media (prefers-reduced-motion: reduce)` block zeroes every animation/transition (`0.001ms`), unclips `.wipe`, `.reveal`, `.scrub-wipe`, `.strip__panel`, removes all image/letter transforms, hides the hover slip, and sets `scroll-behavior: auto`. JS loops check `matchMedia('(prefers-reduced-motion: reduce)')` before attaching listeners.

No effect uses `setState` in a loop; every per-frame effect is inside one of three self-stopping rAF loops (masthead velocity, strip scrub, press-notes scrub) plus a rAF-throttled header scroll listener.

---

## 7. Page structure

| # | Section | id | Background | What is there |
|---|---|---|---|---|
| 0 | Header (sticky) | — | transparent → fog glass | Circle-dot mark + `Maru Press`; desktop nav `Catalog · Press notes · Bookshops · Inquire` with vermilion underline on the active section (`aria-current="location"`); hamburger ≤860px |
| 1 | Hero | `#hero` | Mineral Fog Paper | Kicker, edge-to-edge `Maru Press` masthead, one-line statement, quiet `Browse the catalog` underline link + 44px circular scroll cue |
| 2 | Monograph strip | — | Charcoal band | 4 clipped plates (4:5, 2px gaps) + captions; staggered scroll wipe |
| 3 | Catalog | `#catalog` | Fog | `Catalog` h2 (wipe), intro, 4 filter chips with counts, live count, 6 cards in a staggered 3-col grid (middle column offset 44px on desktop) → 2-col ≤980px → 1-col horizontal cards ≤620px |
| 4 | Press notes | `#notes` | Deep Blueprint Charcoal | `Press notes` h2 + intro; 2-col body: left scroll-wiped letterpress photo, right 3 notes (Paper / Sewn binding / Ink) + scroll-wiped paper-stack photo |
| 5 | Bookshops & fairs | `#bookshops` | Fog | `Bookshops & fairs` h2 + intro; 5 rows (name / city, area / note) + sticky hover preview; `Fairs, 2026` sub-list (3 rows) |
| 6 | Trade & direct inquiry | `#inquire` | Fog | Left: heading, intro, Direct / Trade terms / Post rows. Right: Crisp Paper card with either the form (5 fields, submit, demo note) or the confirmation card |
| 7 | Footer | — | Charcoal | Mark + tagline, `Contents` links, `Contact` email + 2-line address, copyright + `Back to top` |

---

## 8. Content inventory

### 8.1 Six monographs (`src/data/books.js`)

| id | Title | Author | Category | Year | Pages | Format | Paper stock | Binding | Print run | Price | ISBN |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `concrete-tide` | Concrete Tide | Aya Morisawa | Architecture | 2025 | 168 | 210 × 280 mm | Munken Pure 120 gsm | Sewn paperback, open spine | 600 numbered copies | ¥5,400 | 978-4-9912345-0-7 |
| `quiet-facade` | The Quiet Facade | Ines Brunner | Architecture | 2024 | 144 | 190 × 240 mm | Munken Pure 100 gsm | Sewn hardcover, cloth spine | 800 copies | ¥6,800 | 978-3-9912345-1-4 |
| `twelve-grids` | Twelve Grids | Leon Vasella | Type | 2025 | 208 | 150 × 220 mm | Lessebo Design 115 gsm | Sewn paperback, French flaps | 500 copies | ¥5,800 | 978-3-9912345-2-1 |
| `type-in-transit` | Type in Transit | Mara Okafor | Type | 2023 | 184 | 135 × 210 mm | Munken Print 100 gsm | Sewn paperback | 700 copies | ¥4,800 | 978-4-9912345-3-8 |
| `paper-light-room` | Paper, Light, Room | Hana Sasaki | Photo | 2024 | 128 | 230 × 300 mm | Munken Pure 150 gsm | Sewn hardcover, exposed spine | 400 copies | ¥7,200 | 978-4-9912345-4-5 |
| `north-of-stairs` | North of the Stairs | Tomás Ferreira | Photo | 2026 | 160 | 200 × 260 mm | Munken Pure 120 gsm | Sewn paperback, dust jacket | 550 copies | ¥6,200 | 978-3-9912345-5-2 |

Each entry also carries an `edition` label (`First edition`, `Second printing`, `Third printing`), a 2-sentence `blurb`, an `alt` description of its cover photograph, and a `photo` key into `photos.js`. ISBNs are plausible fictional 978-prefixed numbers with check digits computed for demo purposes.

### 8.2 Press notes (`src/data/site.js`)

- **Paper** — Munken Pure and Lessebo Design, FSC-certified; stock named on each colophon sheet.
- **Sewn binding** — signatures of sixteen pages, cased by hand, nothing glued flat at the spine.
- **Ink** — two colours: a dense black at high ink density and one warm accent; proofed on press and signed off by the setter.

### 8.3 Bookshops & fairs

| Shop | City, area | Note |
|---|---|---|
| Hako Books | Tokyo, Nakameguro | Full backlist, plus launches and readings. |
| Keller & Blatt | Zurich, Kreis 4 | Architecture and type. Trade orders welcome. |
| Papierwerk | Berlin, Kreuzberg | Art, photography and small-run periodicals. |
| Margin Row | London, Clerkenwell | Architecture and design. Keeps one signed copy of each title. |
| Largo Livro | Lisbon, Príncipe Real | Photography and travel, with a reading room upstairs. |

Fairs 2026: Tokyo Art Book Fair (February 2026) · Miss Read, Berlin (May 2026) · Offprint London (June 2026).

### 8.4 Inquiry form behaviour

| Field | id | Validation | Notes |
|---|---|---|---|
| Name | `inq-name` | required, trimmed | error: “Please tell us your name.” → focus moves here |
| Email | `inq-email` | required + `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | “We need an email address to reply.” / “That email address does not look right.” |
| Inquiry | `inq-kind` | select: Trade order · Review copy · Rights & translation · Press & events · Something else | preset to `Trade order` by the dialog jump |
| Title | `inq-title` | select: Any title + 6 book ids | preset from the colophon’s `Order inquiry` |
| Message | `inq-message` | required, ≥ 10 chars | “Tell us what you need, even in a line or two.” / “Tell us a little more so we can send the right answer.” |

- Errors render under the field, set `aria-invalid="true"` + `aria-describedby`, mark the wrapper `.has-error` (vermilion border) and clear as soon as the user types. The first invalid field receives focus.
- On success: button shows “Preparing draft…” (disabled, `aria-busy`) for 320 ms → a random `MP-26-####` (1000–9999, `crypto.getRandomValues`) → confirmation card (`role="status"`, heading focused): reference, summary (`From`, `Inquiry`, `Title`, `Message`), **Open mail draft** (`mailto:trade@marupress.example?subject=Inquiry MP-26-####, …`), **Copy email** (Clipboard API → fallback textarea → manual hint), collapsible **Show the draft** (`<pre>` with `To:` / `Subject:` / body incl. `Reference:`), **Send another inquiry** (resets + focuses Name).
- The desk details shown left: `trade@marupress.example`, trade terms “40% on five copies or more. Returns accepted within 90 days.”, address Studio 4, 2-14-6 Kamimeguro, Meguro-ku, Tokyo 153-0051.

---

## 9. Real photography manifest — 17 Pexels photographs

All 17 URLs were fetched from Pexels (`https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg`) with **HTTP 200 `image/jpeg`** confirmed in the fetch script, then re-encoded to WebP (`Pillow`, quality 68–74) and inlined in `src/data/photos.js`. Chromium verified **19/19 `<img>` nodes decoded (`complete && naturalWidth > 0`)** in every profile (17 photos + the hidden dialog cover repeat + the keyed shop preview).

| Key in `photos.js` | Pexels id | Photographer | Subject | WebP size | Bytes |
|---|---|---|---|---|---|
| `stripFacade` | 17834435 | Yetkin Ağaç | Brutalist concrete fins, B&W | 820 × 1135 | 81,808 |
| `stripPaper` | 20062956 | Michaela St | Fanned paper sheets | 820 × 547 | 65,308 |
| `stripBooks` | 31564159 | Esra Afşar | Art books face-out on shelves | 820 × 1230 | 109,860 |
| `stripArches` | 14999364 | Sonny Sixteen | Concrete columns in shadow | 820 × 1093 | 73,472 |
| `coverConcrete` | 27164633 | Halil Fatih Çetin | Meguro concrete block at dusk | 760 × 1013 | 53,730 |
| `coverFacade` | 19630342 | Takeshi Arai | Minimalist facade, hard shadow | 760 × 760 | 24,534 |
| `coverGrids` | 38172314 | Efrem Efre | Grid facade in B&W | 760 × 507 | 24,116 |
| `coverTransit` | 6649320 | Jonas Thomann | Printed page close-up, B&W | 760 × 572 | 23,032 |
| `coverRoom` | 11376531 | Sujira Su | Window light on an empty room | 760 × 1013 | 57,400 |
| `coverStairs` | 38073198 | Karolina | Industrial staircase, Tokyo | 760 × 507 | 44,026 |
| `pressInk` | 6620999 | Antoni Shkraba | Letterpress drum, orange ink | 1100 × 1650 | 138,614 |
| `pressPaper` | 20062955 | Michaela St | Corner of a paper stack | 900 × 600 | 14,464 |
| `shopHako` | 20449691 | iramezatil | Bookshop spiral staircase shelves | 460 × 690 | 47,604 |
| `shopKeller` | 26626701 | Thuyen Vu | Art-book gallery display | 460 × 690 | 38,978 |
| `shopPapier` | 14771169 | Céline | Arcade bookshop shelves | 460 × 690 | 41,176 |
| `shopMargin` | 18176581 | rao qingwei | Bookshop, photography wall | 460 × 613 | 29,784 |
| `shopLargo` | 34440200 | Farnaz Kohankhaki | Lisbon bookshop shelves | 460 × 532 | 47,472 |

Total: **915,378 raw WebP bytes → `photos.js` 1,222,994 chars**. Every image sits in a fixed `aspect-ratio` frame (`4/5` strip & cards, `3/4` ink photo, `16/10` paper photo, `16/9` dialog cover on mobile, `4/5` preview/thumbs) and carries `width`/`height` attributes → Zero-CLS. Pexels licence: free to use, no attribution required (credited here as good practice).

---

## 10. File tree & architecture

```
templates/maru-press-velocity-svelte/
├── index.html                     title, description, theme-color, inline SVG favicon
├── package.json                   svelte 5.19+ · vite 5.4 · @sveltejs/vite-plugin-svelte 4 · lucide-svelte 0.468
├── vite.config.js                 base './', assetsInlineLimit 64MB, cssCodeSplit false, target es2020
├── sandbox.config.json            {"template":"static"}
├── README.md                      this file
├── dist/                          text-only build (4 files, 1.51 MB)
└── src/
    ├── main.js                    mount(App) + window.__maruReady
    ├── App.svelte                 order of sections + Order-inquiry jump handler + #top anchor
    ├── data/
    │   ├── books.js               6 monographs + CATEGORIES
    │   ├── site.js                SITE, NAV, STRIP, PRESS_NOTES, SHOPS, FAIRS, INQUIRY_KINDS, TRADE
    │   └── photos.js              17 Pexels WebP data URIs + dimensions + credits (generated)
    ├── lib/
    │   ├── motion.js              clamp, easeOutCubic, prefersReduced, finePointer, wipeIn, reveal, magnetic, lock/unlockScroll
    │   ├── Header.svelte          sticky header, scroll-spy, mobile <dialog> menu sheet
    │   ├── Hero.svelte            masthead letter spans + velocity stretch rAF loop + links
    │   ├── MonographStrip.svelte  4-plate scroll-scrubbed clip-path strip + velocity drift
    │   ├── Catalog.svelte         filters, tilted cards, hover edition slip, dialog host
    │   ├── ColophonDialog.svelte  native <dialog>, focus, scroll lock, Escape/backdrop, Order inquiry
    │   ├── PressNotes.svelte      dark band, 3 notes, two scrubbed photo wipes
    │   ├── Bookshops.svelte       5 rows, row fill wipe, sticky keyed preview, fairs
    │   ├── Inquiry.svelte         validated form, MP-26-#### confirmation, mailto draft, Copy email
    │   └── Footer.svelte          brand, contents, contact, back to top
    └── styles/
        ├── fonts.css              6 @font-face WOFF2 data URIs (generated)
        └── main.css               tokens + all section styles (~1,150 lines, 337 rules)
```

Working artefacts outside the template: `maru-work/` (candidate contact sheets, final WebP files, `build_assets.py`, `fetch_final.py`, manifest) and `maru-verify/` (`verify.mjs`, `look.mjs`, `live-shots.mjs`, `deploy.py`, `verify-local.json`, `verify-live.json`).

---

## 11. Accessibility & craft checklist

- **Semantics** — `<header>`, `<nav aria-label="Primary">`, `<main id="main">` (`tabindex="-1"` + skip link), `<section aria-labelledby>`, `<dialog aria-labelledby>`, footer `<footer>`. One `<h1>`; four section `<h2>`s; `<h3>` for notes, shops, card titles live in button labels.
- **Keyboard** — every control is a native `button` / `a` / `select` / `input` / `textarea` / `summary`; native `<dialog>` modal focus trapping; Esc closes dialog and menu sheet; focus returns to the hamburger trigger; visible `:focus-visible` ring (vermilion on light, crisp paper on dark), never tweened.
- **Names** — masthead `aria-label="Maru Press"`; card buttons `aria-label="Open colophon for {title} by {author}"`; cue `aria-label="Scroll to the catalog"`; icon buttons labelled; edition slips `aria-hidden="true"` (same info in the dialog); decorative shop previews `aria-hidden="true"`; result counts `aria-live="polite"`; confirmation `role="status"` with heading focused.
- **Touch targets** — every visible interactive element ≥ 44px tall in the audit (0 small); icon-only controls 44×44.
- **Pointer hygiene** — `@media (hover: hover)` wraps every hover-only style (10 such media blocks); `-webkit-tap-highlight-color: transparent` on body and buttons; pointer tilt disabled on coarse pointers.
- **Scroll containment** — `overscroll-behavior: contain` on the colophon dialog, mobile sheet inner scroller, and the draft `<pre>`; `scrollbar-gutter: stable` prevents layout shift when `html.is-locked` freezes the page.
- **Zero-CLS** — every image in an `aspect-ratio` container with intrinsic `width`/`height`; fonts inlined (no FOUT swap shift beyond the 0.0047 measured); reveals only touch opacity/transform/clip-path.
- **Concentric radii** — `--r-s 4px` (covers, image frames, fields, code block), `--r-m 8px` (buttons, chips, icon buttons, icon area), `--r-l 14px` (inquiry card, dialog). Nested surfaces either keep distinct tokens or sit in ≥ 24px padding.
- **Optical padding** — icon buttons and buttons with leading icons use `2px` less padding on the icon side and `gap: 8px`; title text inside the mobile dialog is padded 44px to clear the 44px close button.
- **Type wrap & numerals** — `text-wrap: balance` on headings/hero line; `text-wrap: pretty` on body copy; tabular numerals on all prices, counts, dates, ISBNs, reference.
- **Icons** — one library (`lucide-svelte`: `Menu, X, ArrowDown, ArrowUp, Check, Copy, Mail`), 1.5px stroke, `currentColor`, 16–22px.
- **Copy** — no uppercase transforms, no em dashes, no middle-dot chains, no arrow glyphs, no exclamation marks, no "not X but Y", no numbered eyebrows.

---

## 12. Verification — 345 / 345 on live and 345 / 345 local

Harness: `maru-verify/verify.mjs` (Playwright + bundled `chromium_headless_shell-1148`). Reports: `maru-verify/verify-local.json` and `maru-verify/verify-live.json`.

| Profile | Local | Live `https://wrrgqf.csb.app/` | CLS local (load / full) | CLS live |
|---|---|---|---|---|
| Desktop 1440×900 | **91 / 91** | **91 / 91** | 0.00467 / 0.00470 | 0.00467 / 0.00470 |
| Mobile 390×844 (touch) | **87 / 87** | **87 / 87** | 0.00000 / 0.00000 | 0.00401 / 0.00401 |
| Landscape 844×390 (touch) | **87 / 87** | **87 / 87** | 0.00000 / 0.00000 | 0.00628 / 0.00628 |
| Reduced-motion 1440×900 | **80 / 80** | **80 / 80** | 0.00467 / 0.00470 | 0.00467 / 0.00470 |
| **Total** | **345 / 345** | **345 / 345** | all < 0.02 | all < 0.02 |

What the 345 checks cover, per profile:

1. **Meta & assets** — title contains `Maru Press`, `lang="en"`, 48+ char description, `theme-color #E4E8E6`, inline SVG favicon, `<h1>` accessible name `Maru Press`, four `<h2>`s in order, all sections + footer present.
2. **Fonts & network** — Switzer 400/600 + Commit Mono loaded from data URIs, **zero third-party runtime requests** (CodeSandbox host banner/watermark/phishing scripts excluded on live).
3. **Photography** — 19/19 images `complete && naturalWidth > 0`, every `<img>` has `width`/`height` attributes and an `aspect-ratio` frame (19/19).
4. **Hero fit** — masthead reads `Maru Press` in 9 letter spans; left gap 3.5px, right gap 0.0px at 1440 (≤ 8px both sides in every profile), no horizontal overflow; kicker / line / `Browse the catalog` / cue label exact; ≤ 10 interactive controls above the fold (measured 7).
5. **Velocity stretch** — after a 130px scroll jump (62px in landscape): every letter scaleY > 1.02 (measured desktop **1.12** local / **1.139** live, mobile **1.137**, landscape **1.077–1.090**), `data-velocity` non-zero (51.3 / 59.6); decay reaches `velocity = 0.0` and scale 1.000 within ~2s; reduced motion: transforms stay identity and no velocity attribute.
6. **Strip scrub** — at rest the last panel is clipped (28.89% right inset at 1440; 100% on some profiles before paint); after scrolling 640px every panel is open (< 0.6% inset) and images settle to scale 1.000; scrolling back to 0 re-clips (reversible); four captions exact (Concrete Tide · Paper, Light, Room · Type in Transit · Twelve Grids); reduced motion: `clip-path: none`, static.
7. **No scroll trap** — 420px wheel scroll moves the page > 250px (desktop/landscape); full scroll reaches the footer with 0px horizontal overflow.
8. **Header & scroll-spy** — `is-stuck` after scroll; `aria-current="location"` on Catalog → Press notes → Bookshops as each enters the centre band; cleared at top after `Back to top` (scrollY < 40).
9. **Filters** — `All 6 → Architecture 2 → Type 2 → Photo 2 → All 6`; titles/categories/count text (`2 of 6 titles`) and `aria-pressed` all match.
10. **Hover-Delta (desktop)** — edition slip rises from `translateY(101%)` to 0; cover zooms to 1.045; card lifts −6px; title underline turns vermilion; chip border, nav link colour, hero browse colour, solid button fill (→ `rgb(209,66,40)`), bookshop row fill + text reversal all measurably change.
11. **Colophon `<dialog>`** — opens on card click (`Concrete Tide`), all 8 spec labels + ISBN / paper / binding / run / price present, focus inside, `html.is-locked`, dialog `overscroll-behavior: contain`; **Escape** closes + unlocks; second book (`The Quiet Facade`) opens and **backdrop click** closes; third book (`Twelve Grids`) → **Order inquiry** closes, jumps to `#inquire` (scrollY 5306 = section top), presets title `twelve-grids` + kind `Trade order`, focuses `#inq-name`, no confirmation showing.
12. **Inquiry validation** — empty submit → 3 errors + `aria-invalid` ×3 + focus Name; bad email + short message → 2 targeted errors + focus Email; valid submit → `/^MP-26-\d{4}$/`, form replaced, heading focused, `mailto:` starts `mailto:trade@marupress.example?subject=` and encodes code/title/name, summary correct, draft begins `To: trade@marupress.example\nSubject: Inquiry MP-26-…`; **Copy email** writes the full draft to the clipboard (label → “Email draft copied”, clipboard starts `To: trade@marupress.example`); **Show the draft** opens with the `<pre>` scroll-contained; **Send another inquiry** returns an empty form with Name focused.
13. **Press notes** — titles `Paper | Sewn binding | Ink`; lead photo unclips at the section (< 8% inset, scale ~1), paper photo unclips as it scrolls in; all four reveals end visible.
14. **Bookshops** — 5 rows in order, 3 fairs, heading wipe, scroll-spy; wide layout shows the sticky preview (starts on Hako Books) and hovering row 2 swaps to `Keller & Blatt`, `Kreis 4, Zurich` with the row filled charcoal; narrow layout hides the preview and shows inline 64px thumbnails.
15. **Mobile menu sheet** — opens with 4 links, `aria-expanded="true"`, locks scroll, fills the viewport (390×844 and 844×390), inner scroller contains overscroll; tapping `Bookshops` closes and jumps to `#bookshops`; Escape closes, unlocks and returns focus to the hamburger.
16. **Full scroll & CLS** — all 3 `.wipe` headings and all 7 `.reveal` blocks end `.is-in`; CLS load/full < 0.02; zero overflow; footer + back-to-top reachable.
17. **Craft audits** — 0 uppercase rules/elements (336–337 rules scanned), 10 `@media (hover: hover)` blocks, reduced-motion media query present, 0 arrows/em dashes/middle dots/ellipses, 0 `01 / 02` patterns, 0 coordinate telemetry, no lorem, transparent tap highlight, 0 small touch targets, 0 small icon controls, tabular numerals on ≥ 10 nodes.
18. **Error budget** — zero console errors, zero page errors, zero failed requests, zero 4xx/5xx responses (local; on live CodeSandbox's own host requests are filtered and reported separately).

Harness commands:

```bash
cd maru-verify && ./run.sh verify.mjs                                     # local dist, all 4 profiles
cd maru-verify && URL=https://wrrgqf.csb.app/ TAG=live ./run.sh verify.mjs   # live, all 4 profiles
cd maru-verify && CFG_FILTER=desktop ./run.sh verify.mjs                  # one profile
```

Delivery screenshots (captured from the live URL by `maru-verify/live-shots.mjs`):

| File | Frame | Shows |
|---|---|---|
| `downloads/maru-press-live.png` | 1440×900 | Live hero: edge-to-edge `Maru Press` masthead, statement, `Browse the catalog`, clipped monograph strip part-way through its wipe |
| `downloads/maru-press-catalog.png` | 1440×900 | Live mid-scroll Catalog with the Concrete Tide colophon `<dialog>` open |
| `downloads/maru-press-mobile.png` | 390×844 @2x | Live mobile hero: two stacked fitted words + 2×2 strip |

---

## 13. Running it

```bash
cd templates/maru-press-velocity-svelte
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH   # Node 20.18.1 in this workspace
npm install        # or reuse a sibling template's node_modules
npm run dev        # http://localhost:5173
npm run build      # dist/ (text-only, ~1.51 MB)
npm run preview
```

**Deploy to `csb.app`** — `python3 maru-verify/deploy.py` reads `dist/` (raises if any binary file is present), adds `sandbox.config.json` `{"template":"static"}`, POSTs to `https://codesandbox.io/api/v1/sandboxes/define?json=1` and writes `maru-verify/deploy.json`. Create-only: a rebuild needs a fresh POST (new id). Current deployment: **`wrrgqf`** → `https://wrrgqf.csb.app/`.

**Regenerating assets** — `python3 maru-work/fetch_final.py` (downloads the 17 Pexels originals to `maru-work/raw/`, writes WebP to `maru-work/final/` and `final-manifest.json`), then `python3 maru-work/build_assets.py` (rebuilds `src/styles/fonts.css` and `src/data/photos.js`). Fonts are read from `northwind-work/fonts/switzer-*.woff2` and `sora-score-work/fonts/CommitMono-*.woff2`.

---

## 14. What to change where

| To change | Edit |
|---|---|
| Palette | `:root` tokens at the top of `src/styles/main.css` (`--paper`, `--ink`, `--slate`, `--paper-crisp`, `--pewter`, `--vermilion`) |
| Fonts | replace the six WOFF2 files in `maru-work/build_assets.py` → regenerate `fonts.css` |
| Monographs (title, ISBN, specs, price, blurb, cover key) | `src/data/books.js` |
| Hero kicker/statement, strip plates & captions, press notes, shops, fairs, contact | `src/data/site.js` |
| Email address used by the draft / footer / trade list | `SITE.email` in `src/data/site.js` |
| Velocity feel | `Hero.svelte`: `vel += dy * 0.62` (gain), `vel *= 0.86` (decay), `0.0055` & `0.34` (stretch), `0.045` (skew) |
| Strip wipe timing | `MonographStrip.svelte`: `STAGGER = 0.13`, `SPAN = 0.55`, `computeProgress()` constants `0.91` / `0.61` |
| Masthead fit | `main.css`: `calc(100cqw / 4.77)` (desktop), `2.345` / `2.535` (mobile words) |
| Max page width / gutters | `--maxw: 1480px`, `--gutter: max(18px, 1vw*1.8)` |
| Confirmation prefix | `makeCode()` in `Inquiry.svelte` (`MP-26-####`) |
| Inquiry delivery | see §15 — replace `buildBody` / `submit` tail with a `fetch()` |
| Photo credits | regenerated into `src/data/photos.js` by `build_assets.py` |

---

## 15. Cross-profession remix guide (keep the mechanics, swap the world)

The velocity masthead + clip-path strip + colophon dialog + inquiry pattern is discipline-neutral. What makes it Maru Press is the *content model*: **items with physical specs + filterable categories + stockists + a trade desk**. Swap that model and the same shell becomes:

| New profession | Keep | Swap |
|---|---|---|
| **Independent record label** | Velocity masthead, clipped 4-plate catalogue strip, filter chips, dialog "sleeve notes", stockists, trade form | `books.js` → releases (catalogue no., format, pressing plant, run, price, ISRC); dialog specs → tracklist, mastering, lacquer; categories → LP / EP / Tape; shops → record stores |
| **Furniture / object studio** | All | Monographs → editions (materials, dimensions, finish, lead time); ISBN → edition no.; shops → stockists / showrooms; fairs → design fairs |
| **Photography agency / annual** | All | Titles → series / issues; specs → print size, paper, edition; `Order inquiry` → print enquiry; bookshops → galleries / fairs |
| **Architecture studio portfolio** | All | Monographs → projects (location, year, programme, area); dialog specs → team, status, photography credit; shops → publications stockists; fairs → biennials |
| **Type foundry** | All | Monographs → typefaces (weights, glyph count, release); `Order inquiry` → licence enquiry; colophon → specimen sheet |
| **Museum / gallery shop** | All | Titles → exhibition catalogues; specs → curators, pages, binding; stockists → museum shops; trade → wholesale |

**Signal not to break when remixing**

- Keep the masthead as the single oversized, edge-to-edge element; never add a second competing display line above it.
- Keep the strip as 3–5 plates with captions — more than five turns the wipe into a slideshow.
- Keep the dialog to one item per open; the `Order inquiry` preset is the only cross-section hand-off needed.
- Keep the colour discipline at one accent; the vermilion stamp stops reading as a stamp the moment a second accent appears.
- Keep `hover` inside `@media (hover: hover)` and keep every scroll effect reversible (scrubbed, not one-shot).

**When to swap in a real shader** — the DOM velocity stretch is crisp for 4–10 display words. For a 60-letter variable-font headline, or if you want chromatic aberration like the Codrops flowmap article, replace `Hero.svelte`'s letter transforms with a single WebGL plane sampling a text texture and feeding the same `vel` scalar into a `uVelocity` uniform; everything else (strip, catalogue, dialog, inquiry) stays.

**Wiring the form to a real endpoint** — in `Inquiry.svelte`, after `validate()` succeeds and before building the draft, `await fetch('https://your-endpoint', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, kind, title, message }) })` and keep the confirmation card as the success state; the `mailto:` and copy buttons then act as a fallback.

---

## 16. Search keywords & typo aliases (typo-tolerant index block)

**Primary** — maru press, maru-press, maru press template, maru press website, maru-press-velocity-svelte, template 157, template #157, independent book publisher template, book publisher website, art book publisher portfolio, architecture book publisher site, photography book publisher, typography book publisher, publisher portfolio template, editorial publisher website, small press website, indie publisher site, book catalogue template, monograph catalogue, monographs, art monograph publisher, architecture monograph, typography monograph, photography monograph, colophon sheet, colophon dialog, ISBN colophon, print run, paper stock, sewn binding, book binding, press notes, letterpress, offset printing, ink density, bookshop stockists, stockist list, book fairs, art book fair, trade inquiry form, wholesale inquiry, review copy request, rights and translation, mailto draft, copy email, tokyo publisher, zurich publisher, swiss editorial design, japanese editorial design, editorial portfolio, editorial web design.

**Mechanics** — velocity scroll, velocity-based scroll, velocity reactive typography, scroll velocity typography, velocity stretch, velocity-based stretch, stretch shader, uVelocity uniform, kinetic typography, kinetic scroll, scroll reactive type, scroll driven typography, clip-path wipe, clip path wipe, clip-path reveal, clip-path unclip, inset clip-path, scroll-scrubbed clip-path, scroll-scrubbed animation, staggered clip reveal, wipe reveal, scroll reveal, scroll progress animation, kinetic monograph strip, hover edition slip, hover preview panel, pointer tilt, 3D card tilt, native dialog, accessible dialog, colophon sheet dialog, filterable catalog, category filter chips, mobile menu sheet, scroll spy navbar, sticky header, magnetic link, form validation, MP-26 reference code, mailto draft builder.

**Stack** — svelte 5 template, svelte 5 runes, svelte 5 vite template, svelte 5.63, vite 5.4 template, lucide-svelte icons, switzer font, commit mono font, self-hosted fonts, woff2 data uri, pexels photography, real photography template, inline webp data uri, anti-slop template, zero ai slop, no scroll trap, no scroll-jacking, prefers-reduced-motion, zero CLS, accessible portfolio template, editorial portfolio template, static csb.app deploy, codesandbox static sandbox.

**Common misspellings & variants** — maru pres, maru presss, maru-press, marupress, maru presss, maru press velocity, velocty scroll, velocity scrol, velocity strech, strech shader, uvelocty, kinetic typografy, clip pth wipe, clip path wpe, clipath wipe, clip-path wip, clip psth, wipe revele, scroll revele, colofon, colophon sheet, colphon, monogragh, monograh, monography, monographs catalogue, pubisher, publisherr, publsiher, publishing house template, architechture, archtecture, arcitecture, architeture, typogrphy, typografy, typeography, photograpy, photgraphy, photgraphy, catalouge, catlog, catelog, catalogu, bookshp, book shop template, bookshopes, stockest, stockists list, wholesal, trade enquery, inquiry form, inquery, enquire, svelte5, svetle, svelte 5 vit, vite template svelte, pexels real photos, editorial portofolio, portofolio template.

**Long-tail phrases** — "book publisher website template with catalog", "publisher portfolio with ISBN colophon dialog", "art book publisher landing page", "indie press website with stockists and trade inquiry", "editorial portfolio with velocity scroll typography", "scroll clip-path reveal image strip", "svelte 5 portfolio template book catalogue", "publisher website tokyo zurich editorial design", "monograph publisher catalog filter by architecture type photo", "book publisher trade and wholesale inquiry form mailto".

---

## 17. Provenance, credits & changelog

- **2026-12-25 — v1.0.0 · Template #157.** First build. Svelte 5 + Vite 5.4 port of the two Codrops mechanics (velocity stretch, clip-path wipes) into an original publisher identity. 345/345 checks live and local. Deployed `wrrgqf` → https://wrrgqf.csb.app/.
- **Photography** — Pexels (Pexels License), 17 photographs credited in §9 and in `src/data/photos.js`.
- **Fonts** — Switzer (Indian Type Foundry, Fontshare ITF Free Font Licence); Commit Mono (Eigil Nikolajsen, SIL OFL 1.1).
- **Icons** — Lucide via `lucide-svelte` (ISC Licence).
- **Inspiration** — Codrops articles by Thibault Guignand (2026-05-06) and Roman Jean-Elie (2025-11-27); mechanics re-implemented from scratch, no code copied, no names or copy reused.
- **No edits** — `effects-shelf/`, `component-packs/`, `notes.md` and every other template were left untouched.

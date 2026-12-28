# Maison Varel · v2 — Art Direction & Still‑Life Photography · Full‑Scroll Portfolio

> **CATEGORY TAG: `Creator / Art Director & Industrial Photographer Portfolio — Full Scroll`**
> (also indexed as: art director portfolio, photographer portfolio, still-life photographer portfolio, industrial photographer portfolio, architectural photographer portfolio, creative director portfolio, studio portfolio, photography portfolio template, gallery portfolio, museum-white portfolio, minimal photographer website, 3D carousel portfolio, scrollable portfolio, one-page portfolio, vue portfolio template, case-study portfolio, editorial photography portfolio, visual artist portfolio, commercial photographer site)
>
> **Maison Varel · v2 SUPERSEDES `templates/maison-varel-carousel-vue/` (v1).** V1 was a beautiful single locked screen with separate hash tabs; v2 keeps the same museum-white canvas, the same eight real photographs, the same concave 3D plate carousel and the same full-bleed Editorial Case Study — and turns it into a **proper, seamlessly connected vertical portfolio** a real studio could send a client to.
>
> Built with **Vue 3.5.13 + Vite 5.4.21 + Three.js r170 + Lucide (`lucide-vue-next` 0.468)**. Zero runtime UI libraries, zero Google Fonts, zero CDN requests.
>
> **The original v1 folder was not touched** — every file in this build lives in `templates/maison-varel-carousel-vue-v2/`.

| | |
|---|---|
| **Live preview** | **https://xx72tz.csb.app/** (CodeSandbox sandbox id `xx72tz`, static template) |
| **Editor** | https://codesandbox.io/s/xx72tz |
| **Source folder** | `templates/maison-varel-carousel-vue-v2/` (v1 stays untouched at `templates/maison-varel-carousel-vue/`) |
| **Category** | **Creator / Art Director & Industrial Photographer Portfolio** — connected scroll flow: 3D carousel hero → selected works ledger → studio story → commissions & process → inline inquiry → connected footer, plus native `<dialog>` case studies |
| **Subject** | Maison Varel — studio for art direction and still-life photography, Antwerp (founded 2018; fictional demo content) |
| **Stack** | Vue 3.5.13 SFCs (`<script setup>`) · Vite 5.4.21 · Three.js r170 (gallery-light atmosphere shader) · lucide-vue-next 0.468.0 · native `<dialog>` · CSS scroll-spy composable · zero other dependencies |
| **Palette** | Gallery Plaster `#F4F4F0` (60) · Slate Charcoal `#181A1C` (30) · Vermilion accent `#C2402A` / `#A2311E` (10) |
| **Type** | Instrument Serif 400 + 400 italic (display serif) · Switzer 400/500/600 (UI sans) — self-hosted WOFF2 inlined as data URIs |
| **Verification** | **554 / 554 checks passed · 0 failed** on the local `dist/` build and **550 / 550 · 0 failed** on the live `https://xx72tz.csb.app/` URL across `1440×900` desktop (154), `390×844` mobile (132), `844×390` landscape (132) and `prefers-reduced-motion` (136). **CLS 0.000** in all four profiles, **0px** horizontal overflow, **0** console/page/request errors, 8/8 plate photos + echo plates loaded |
| **Screenshots (live csb.app)** | `downloads/maison-varel-v2-live.png` · `downloads/maison-varel-v2-index.png` · `downloads/maison-varel-v2-contact.png` · bonus `downloads/maison-varel-v2-services-flow.png`, `downloads/maison-varel-v2-case-study.png` |
| **Build** | `npm run build` → `dist/` 1.80 MB: JS 1,657,658 B (gzip 964.29 kB — 8 inlined WebP photos + Three.js + Vue + Lucide) · CSS 171,995 B (gzip 107.52 kB — includes 130.3 kB inlined WOFF2 faces) · HTML 1.27 kB |
| **Verification harness** | `maison-varel-v2-verify/verify.mjs` (~1,400 lines) · `verify-local.json` · `verify-live.json` · `verify-local.log` · `verify-live.log` · `deploy.py` · `live-shots.mjs` |

> **Fictional sample content.** Maison Varel, Maud Varel, every client, project narrative, address, phone number, edition size and the email `studio@maisonvarel.example` (reserved `.example` domain) are illustrative demo data. The eight photographs are real, free-to-use Pexels photographs (Pexels License), credited below and inside each case study. Nothing here records a real commission, sale or inbox.

---

## 1. Why v2 exists — what changed from v1

Muse's note on v1: *"Now make it properly for a proper portfolio how people will is this proper scrolling, connection need to made."* V1 locked the visitor in one viewport with four hash tabs (`#/`, `#/index`, `#/about`, `#/contact`) and hijacked the wheel to turn the carousel. V2 keeps everything that worked and rebuilds the shell around a **normal vertical scroll**:

| | v1 (`maison-varel-carousel-vue`) | **v2 (`maison-varel-carousel-vue-v2`)** |
|---|---|---|
| Page model | One locked screen, 4 hash-routed views + overlay sheets | **One continuous page**: `#work` → `#index` → `#about` → `#services` → `#contact` → footer |
| Wheel | Hijacked (`preventDefault`) to turn the carousel — vertical scroll trapped | **Plain vertical wheel scrolls the page.** Horizontal wheel / trackpad swipe or **Shift + wheel** turns the ring; drag, touch swipe, `←`/`→` keys and round buttons also turn it |
| Touch | `touch-action: none` on the carousel | **`touch-action: pan-y`** — vertical swipes scroll natively, horizontal swipes turn the ring |
| Navigation | 4 links that swapped the whole view | Sticky header with 5 links + **live scroll-spy** (`aria-current="location"`), smooth anchor scrolling (`scroll-behavior: smooth`, `scroll-margin-top`) |
| Index | Separate view; floating pointer-following preview card that could cover the Discipline column | **#index section** on the page; filter chips (`All`, `Architecture`, `Still Life`, `Industry`); **dedicated 4:5 preview column in the grid flow** (never overlaps text); keyboard focus drives it; mobile rows carry inline 4:5 thumbs |
| About | Overlay sheet | **#about section**: statement, story, studio facts, a **paired editorial plate spread** (Vessel No. 4 + Plaster Fold, both open their case study), selected clients, recognition, CTA to Contact |
| Services | A 4-item list inside About | **#services section**: four commission tiers (Editorial still life, Architectural monograph, Campaign art direction, Print editions) each with scope, plus a **three-step working process** (First note → The sitting → Delivery) with timings |
| Contact | Overlay sheet | **#contact section** inline: studio details (marked demo), validated inquiry form, `MV-26-####` receipt + `mailto:` draft, "Write another" reset |
| Case study | Full-screen `<div>` sheet + custom focus trap | **Native `<dialog>` opened with `showModal()`** — browser modal focus trap + inert background + top layer — plus a custom Tab wrap, Esc with 180ms exit, arrow-key pager, focus restore to the opener, `overscroll-behavior: contain`, deep link `#/work/{slug}` on open/close/step |
| Footer | Per-view footer inside Work | **Connected footer**: jump-back links to all five sections, back to top, email, socials, copyright + demo note |
| Anti-slop | Decorative live Antwerp clock, `01 / 08`-style HUD hints, arrow icons on most buttons | **Clock removed**, zero uppercase/tracked eyebrows, zero middot metadata chains, zero arrow glyphs in copy, zero card boxes — whitespace + hairlines only, copy rewritten in plain studio English (humanizer pass) |

Everything else was carried over intact: the plaster palette, Instrument Serif + Switzer WOFF2 faces, the 8 Pexels photographs, the Three.js gallery-light shader, the concave 3D arc maths, echo mini-plates, hover flatten, caption cross-fade, the case-study essay content, and the Pexels credits.

---

## 2. The connected scroll flow

```
┌ SiteHeader (sticky, z 50, plaster bg, hairline appears after 6px scroll)
│  Maison Varel + descriptor            Work  Index  About  Services  Contact
│  scroll-spy: last section whose top passed header+8px is active
│
├─ #work ──── Hero 3D Concave Plate Carousel  ·  100svh − header  ·  scene + 1 quiet CTA
│     atmosphere (Three.js shader, absolute inset 0, paused off-screen)
│     turn hint (fades after first interaction)
│     PlateCarousel — 8 plates on the concave arc + echo mini-plates
│     caption (title, discipline, year) + “Open case study”
│     ←  01 / 08  →   +   “Scroll to explore” (anchor → #index)
│
├─ #index ─── Selected Works Ledger
│     heading + intro · filter chips (All 8 · Architecture 3 · Still Life 3 · Industry 2)
│     ledger rows (No. · serif title · discipline · year)   |   4:5 preview column (sticky)
│     mobile ≤900px: preview column hidden, each row shows a 4:5 inline thumbnail
│
├─ #about ─── Studio Story & Editorial Monograph
│     “Antwerp, since 2018” + serif statement (24ch)
│     story column + studio facts ledger
│     paired plates: Vessel No. 4 (portrait, left) · Plaster Fold (landscape, right, offset down)
│     selected clients (8) · recognition (3) · “Have something in mind?” → #contact
│
├─ #services ─ Commissions & Process
│     4 tiers in a 2×2 whitespace grid (no boxes): title · body · scope line
│     3-step process: First note → The sitting → Delivery (timings)
│     CTA “Start an inquiry” → #contact + location note
│
├─ #contact ── Inline Inquiry & Studio Details
│     heading + intro + details (Email, Telephone, Studio, Hours) + demo note
│     inline validated form → MV-26-#### receipt + prefilled mailto draft → Write another
│
├─ SiteFooter ─ wordmark + line · jump-back links (Work…Contact, Back to top) · email + socials · © + demo note
│
└─ CaseDialog (native <dialog>, top layer) — deep link #/work/{slug}
```

Anchors: `#work` `#index` `#about` `#services` `#contact` (and `#top` on the shell). The header is sticky **in flow**, so at `scrollY 0` the header (78px desktop / 64px ≤900 / 100px ≤640 / 52px short landscape) plus the hero fills exactly `100svh`. Every section declares `scroll-margin-top: var(--head-h)`; `.hero-section` deliberately has **no `overflow` clipping of its own** because Chrome ignores `scroll-margin-top` on an element that is itself a scroll container — the plates are clipped by `.hero-stage { overflow: hidden }` one level down instead (found and fixed during verification: `#work` anchor alignment is ±0–2px in all profiles).

### 2.1 Zero scroll-trap engineering

- **Vertical wheel is never intercepted.** `PlateCarousel.onWheel()` returns immediately unless `e.shiftKey` or `Math.abs(e.deltaX) > Math.abs(e.deltaY)`. There is no `preventDefault` on vertical wheel anywhere. The harness proves it with real `mouse.wheel(0, 600)` → page scrolls, carousel target stays 0, and 16 further wheel impulses reach the bottom of the page (#contact) without sticking.
- **Horizontal / Shift + wheel:** `preventDefault()` only for that gesture; one plate per gesture with a 24px threshold and a 220ms re-arm window.
- **Touch:** `.carousel-viewport { touch-action: pan-y }`. A vertical touch drag scrolls the page natively (harness dispatches raw touch events: scrollY 0 → 230, carousel target unchanged); a horizontal touch swipe is handled by the pointer pipeline and turns the ring (target 0 → ≥1, page still). A mostly-vertical pointer gesture also detaches the drag.
- **Mouse / pen drag:** 6px threshold, 1:1 follow, velocity smoothed `0.72·v + 0.28·inst`, clamped ±0.0045 plates/ms, projected `+v × 90ms`, snapped to nearest whole plate. 240px drag = exactly one plate (asserted).
- **Keyboard:** `←` / `→` step the ring only while the hero is the section in view and no `<dialog>` is open (`heroActive` computed). Once scrolled to #about, arrows are inert (asserted). Inputs/selects/textareas are ignored.
- **Buttons:** two 44×44 round hairline buttons flank the tabular `01 / 08` counter.

### 2.2 Carousel geometry (unchanged maths, re-tuned for the scroll hero)

For plate `i`, `d =` shortest signed distance from continuous `position`, `θ = d·step`:

```
x   = R · sin(θ)
z   = −R · (1 − cos θ)          rotateY = −θ · (1 − 0.44h)      lift = 30h
scale = (1 − 0.07·min(1,|d|)) · (1 + 0.02h)                    veil = 0.26·|d| · (1 − 0.9h)
```

| Viewport | Plate height `H` | `step` | Radius `R` | Perspective | Drag `stepPx` |
|---|---|---|---|---|---|
| **1440×900 desktop** | `clamp(min(0.36·vh, 0.25·vw), 230, 360)` → **324px** | 50° | `clamp(2.0·H, 460, 740)` → **648px** | 1700px | 240px |
| **390×844 mobile** | `clamp(0.54·vw, 180, 320)` → **211px** | 40° | `0.85·vw` → **332px** | 1100px | `max(130, 0.42·vw)` |
| **844×390 landscape** | `clamp(0.37·vh, 128, 240)` → **144px** | 42° | `clamp(0.52·vw, 360, 720)` → **439px** | 1150px | 200px |
| **Reduced motion** | same as desktop | same | same | same | same — every step snaps (`position = target`) |

At rest exactly three plates are on stage (`opacities = 1,1,0,0,0,0,0,1`), the right neighbour reads `rotateY(-50deg)` on desktop, the left mirrors `+50deg`, echoes are visible only on the side plates, and the veil is 0 on the centre plate. Hover (hover-capable pointers, not reduced motion) reduces the hovered plate's rotation by 44%, lifts it 30px toward the camera, enlarges it 2% and swaps the layered shadow for the deeper one — measured in the harness and released when the pointer leaves.

### 2.3 Three.js gallery-light atmosphere

`src/three/atmosphere.js` is the v1 shader, unchanged: one full-screen orthographic plane behind the hero painting a drifting window glow, a cool counter-pool, two soft diagonal window bands, a museum-plaster vignette, static grain and twelve dust motes. V2 changes only *when* it runs: the canvas lives inside `#work` (absolute inset 0) and an `IntersectionObserver` calls `atmo.setVisible(inView)` so the rAF loop pauses as soon as the hero scrolls out of view (asserted: `visible=false` and frames frozen at #contact). Under `prefers-reduced-motion` it renders a single static frame. If WebGL is unavailable, `.atmosphere.is-fallback` paints a layered radial-gradient approximation and the page continues without errors.

---

## 3. Section detail

### 3.1 #work — Hero 3D carousel <!-- -->
- `<h1 class="sr-only">Maison Varel, art direction and still-life photography, Antwerp</h1>`.
- Turn hint: “Drag, or use the arrow keys, to turn the plates” (coarse pointers: “Swipe the plates to turn, or scroll on”), fades after first interaction; hidden in short landscape to save height.
- Caption: serif title, discipline + year (separate spans, no middot), text button “Open case study”. Cross-fade 220ms in / 120ms out.
- Controls: 44px round buttons + `01 / 08` counter. “Scroll to explore” is an anchor to `#index` with a 1px rule and a slow light drop (animation removed under reduced motion).
- Clicking the centre plate, a visible side plate, Enter on a focused plate, or “Open case study” all call `openCase(slug, 'work')`.

### 3.2 #index — Selected Works Ledger
- Filter groups come from `platesInGroup()` in `src/data/plates.js`: `all` (8), `architecture` (Shadow Line, Plaster Fold, Concrete Corridor), `still-life` (Vessel No. 4, Nine Glass Spheres, Prism & Tumbler), `industry` (Hall Seven, Load Path). Buttons are real `<button aria-pressed>`; rows re-enter with a 45ms-staggered `row-in`; the count line updates `aria-live="polite"`; changing filter resets the preview to the first visible plate.
- **Preview column:** `<aside class="index-preview-col" aria-hidden="true">` is column 2 of `.index-layout` (`grid-template-columns: minmax(0,1fr) clamp(220px,24vw,300px)`), `position: sticky; top: calc(var(--head-h) + 28px)`. Because it is in the grid flow it **cannot overlap the ledger or the Discipline column** — the harness asserts `preview.left − ledger.right ≥ 20px` and `preview.left − min(disc.right) ≥ 20px` on hover. Hovering or focusing any row switches the preview (200ms in / 140ms out cross-fade); leave/blur returns to the first plate. The frame is locked to `aspect-ratio: 4 / 5` so swapping between landscape and portrait plates causes no reflow (Zero-CLS). The preview has the same layered print shadow + `1px oklch(0 0 0 / 0.1)` inset outline as the hero plates.
- **Mobile / touch (≤900px):** preview column hidden; each row becomes a 2-line grid with a 54px × 4:5 inline thumbnail (`aspect-ratio: 4/5`), year hidden.
- Hover Delta: 2px vermilion accent bar scales in, title slides 10px, number turns `--accent-ink` and slides 4px. Focus-visible lights the same bar.
- Rows are real buttons: click opens the case study with context “Index”, closing returns hash to `#index` and focus to the row.

### 3.3 #about — Studio Story & Editorial Monograph
- Kicker “Antwerp, since 2018” (sentence case, no tracking), statement at up to 68px in 24ch, hairline, story column (`about-lead` serif + two paragraphs) beside a four-row studio facts ledger (Founded, Studio, Team, Languages).
- **Paired editorial plates:** a two-column diptych drawn from the same eight photographs — Vessel No. 4 (portrait 4:5, left) and Plaster Fold (landscape 3:2, right, offset down `clamp(40px, 9vh, 96px)`). Each plate is a real button with a caption (`Vessel No. 4, Ghent, 2024`) and “Open case study” hint; hover lifts the frame 4px, deepens the shadow and zooms the image 3% (`scale(1.03)`, 700ms); focus-visible ring; click opens that plate's `<dialog>` with context “About”. On ≤820px the pair stacks.
- Selected clients (8, two columns) and Recognition (3, year + note) sit in a two-column hairline-topped row. CTA “Have something in mind?” + ink `.btn-primary` anchor to `#contact`.

### 3.4 #services — Commissions & Process
- Heading “Commissions” + intro. Four tiers, each with a serif title, a plain-spoken paragraph and a small scope line: **Editorial still life** (1–2 studio days, 8–14 plates, print + web licence), **Architectural monograph** (3–6 site visits over two weeks, 12–24 plates, colour-managed for uncoated stock), **Campaign art direction** (4–8 weeks, production, files for print/screen/outdoor), **Print editions** (edition of 5 + 2 AP, 70 × 100 or 50 × 62.5 cm, ~10 working days).
- 2×2 grid separated by whitespace under a single hairline — the harness asserts the tier/step elements have no borders, background or shadow (no SaaS cards).
- “How a commission runs”: three steps — **First note** (two working days), **The sitting** (one to three weeks), **Delivery** (two to four weeks after selection) — as an `<ol>` with no decorative numbering (nothing numbered that is not sequential; the only numbers on the page are the catalogue plate numbers `01–08`).
- Closing band: “Tell us the subject, the deadline and how the images will be used. That is enough to start.” + “Start an inquiry” anchor → `#contact` + the location note.

### 3.5 #contact — Inline Inquiry & Studio Details
- Left: “Tell us what you are making.” + intro; four-row details ledger (Email link, Telephone link, Studio address, Hours) + the demo note (“Sample studio details. The address, telephone number and hours are demo data, and the email uses the reserved .example domain.”).
- Right: the validated form — Name, Email, Type of work (Commission / Editorial / Exhibition / Something else), Timeline (4 options), Project note (600-char limit with live tabular `0 / 600` counter), “Prepare inquiry”.
  - Empty submit → `role="alert"` summary “Please check the 3 highlighted fields before sending.” + three inline errors (`aria-invalid`, `aria-describedby`) + focus moves to `#cf-name`.
  - Invalid email (`ada@studio`) stays flagged while typing and clears the moment it becomes valid.
  - Valid submit → `role="status"` receipt “Thank you, Ada.” with `MV-26-####` reference, a prefilled `mailto:studio@maisonvarel.example?subject=Project inquiry: Commission, Ada Lindqvist&body=…Reference: MV-26-####…` draft, “Open mail draft”, “Write another” (resets the form and focuses Name). The receipt receives focus after the 240ms in / 130ms out swap.
- Demo only: nothing is stored or sent.

### 3.6 Connected footer
- Wordmark + “Art direction and still-life photography, Antwerp.” · jump-back links `Work Index About Services Contact` + `Back to top` (`href="#top"`, scrolls to the hero and re-activates Work) · email + Instagram / Behance (`target="_blank" rel="noopener noreferrer"`) · base line `© 2026 Maison Varel` · `Antwerp, Belgium` · `Sample portfolio. Studio details are demo data.` (separate spans, no middots). All links ≥ 44px.

### 3.7 Case study — native `<dialog>` (`src/components/CaseDialog.vue`)
- The `<dialog class="case-dialog">` is always mounted; `watch(props.plate)` calls `showModal()` when a slug is set and `close()` when it clears.
- **Layout:** full-viewport plaster dialog (`width:100vw; height:100dvh; max-width:none; max-height:none; margin:0; padding:0; border:0`), it is the scroll container (`overflow-y:auto; overscroll-behavior: contain`), sticky 68px sheet bar (Maison Varel button · `Plate 01 / 08` · context `Work` / `Index` / `About` · 44px close ×), 16:9 hero photo (4:5 ≤820px) with `1px oklch(0 0 0 / 0.1)` inset outline, serif kicker rule + discipline, display title up to 126px, italic summary, seven-row `tabular-nums` meta ledger, lede + essay, Approach list (4 points with hairline ticks), credits, Pexels credit line, and the previous/next pager with 4:3 thumbs and `01 / 08` + year.
- **Enter / exit:** `[open]` runs `case-in 320ms ease-out` (opacity + `scale(0.985)`); closing adds `.is-closing` and runs `case-out 180ms` with `scale(0.992)` before `dlg.close()`. Under reduced motion both are `animation: none`.
- **Focus:** `showModal()` makes the page inert and puts the dialog in the top layer. Initial focus lands on the dialog (`autofocus tabindex="-1"`); a custom Tab loop wraps the four focusables (`sheet-word → sheet-close → pager-prev → pager-next`), so 18 Tabs never leave the dialog (asserted). On close, focus is restored to the opener element (carousel plate, ledger row or About plate — asserted). Esc is handled via the native `cancel` event with `preventDefault()` so the 180ms exit plays first.
- **Paging:** pager buttons and `←` / `→` step in place: `sheetSlug` changes, `history.replaceState` writes `#/work/{slug}`, the dialog `scrollTop` resets to 0, title/label/hash update (asserted), the dialog stays open.
- **Deep links:** `#/work/{slug}` on load opens that case study after the intro curtain; closing a deep-linked sheet clears the hash and leaves the reader at the top (asserted). `#/work/not-a-plate` normalises to the portfolio with no dialog (asserted). Unknown hashes never strand a visitor.
- `document.title` follows the open plate (`Shadow Line — Maison Varel`) and returns to the default on close.

---

## 4. Anti‑AI‑slop sweep (Muse steering, 2026-12-24)

Checked against `tools/design-skills/unslop-design-indicators.md`, `tools/design-skills/humanizer/SKILL.md` and `tools/design-skills/ui-skills-craft-rules.md`, and asserted in the harness:

- **No fake telemetry, no decorative clocks, no coordinates, no KPI strips.** The v1 live Antwerp clock was removed; the header is wordmark + descriptor + five links. Harness: `.site-head` contains zero `<time>`/clock elements; body text matches none of `MODE //`, `FIG.`, `KPI`, `TELEMETRY`, `COORD`, `LAT n`, `LON n`, `AZ n`, `°`; zero elements with `hud|kpi|badge|telemetry|widget` classes; zero pill badges.
- **No tracked-out ALL-CAPS eyebrows.** Zero `text-transform: uppercase` rules exist in the CSS; zero visible leaf elements compute to `uppercase`; no visible text has letter-spacing above 1.2px (asserted on the rendered page + CSSOM).
- **No decorative `01 / 02 / 03` numbering on non-sequential lists.** Services and process carry no numbers; the only numbers are the real catalogue plate numbers `01–08` and the live carousel counter, plus the receipt reference `MV-26-####`.
- **No `A · B · C` middot chains, no `WORD — fragment` labels.** Body text contains zero `·` glyphs; the case-study kicker is `Plate 01 of 08` + a 28px hairline + the discipline, and captions use separate spans with whitespace.
- **No `→` appended to buttons/links by default.** Body text contains zero arrow glyphs; v1's ArrowRight/ArrowUpRight icons were removed from buttons, ledger rows, the caption, receipt and footer. The only icons left are functional: `←`/`→` arrows on the carousel and pager controls, a chevron on the two `<select>`s and the close ×.
- **No generic SaaS cards or identical shadows.** Services and process are whitespace + a single hairline (harness asserts no borders/backgrounds/shadows on `.tier` and `.process-step`); the contact form is underline fields; index is a hairline ledger. The only shadows are the photographic print elevation on plates, previews, thumbs and the paired plates.
- **Copy rewritten in plain studio English** (humanizer pass, §1–§22): no not-X-but-Y contrasts, no one-line closers, no staged openers, no forced triads, no inflated claims. Headlines: “Selected works”, “Commissions”, “How a commission runs”, “Tell us what you are making.” — sentence case, no dramatic periods beyond the one conversational question. Meta strings are whole clauses (“Two working days”, “One to three weeks”) rather than label fragments.
- **Borrowed motion (read-only, 1 module):** the masked reveal mechanic from `component-packs/2026-12-07-editorial-webgl-and-layout-pack` → `src/components/split-line-clip-reveal.js` (clip-path + rise + stagger) was reduced to a single quiet 18px lift on section heads and editorial blocks (`[data-reveal]` → `.is-in`, `useReveal.js`, IntersectionObserver, 720ms ease-out, stagger `var(--i) * 70ms`). No pack was edited; `effects-shelf/` was not touched. Nothing from the dark demo chrome (telemetry labels, re-ink counters) was copied.

---

## 5. Craft rules compliance (`ui-skills-craft-rules.md`)

| Rule | How v2 applies it | Harness assertion |
|---|---|---|
| Concentric radii | `--r-card: 2px` on plates, preview frame, row thumbs, About frames, pager thumbs, primary/ghost buttons; nested media share the radius with 0 padding | CSSOM `--r-card === 2px`; computed `border-radius: 2px` on plate, preview, about frame, button |
| Optical padding | No icon inside `.btn-primary`/`.btn-ghost` any more, so padding is symmetric (`0 24px` / `0 22px`); round icon buttons are 44×44; pager labels give the icon an 8px gap and nudge it 3px on hover | `paddingLeft === paddingRight`; `.round-btn` 44×44 |
| Shadows for elevation, borders for structure | Layered transparent shadows only on photographic surfaces; structure drawn with 1px rules; `border: 1px solid transparent` under shadow rings for forced-colors | Visual + CSSOM |
| Pure monochrome photo outlines | `1px inset oklch(0 0 0 / 0.1)` via `::after` on `.plate-frame`, `.plate-echo`, `.case-hero`, `.index-preview-frame`, `.row-thumb`, `.about-plate-frame`, `.pager-thumb` | CSSOM count ≥ 4; computed `::after` box-shadow |
| Hover only on hover-capable pointers | Every `:hover` rule lives inside `@media (hover: hover)`; touch profiles never latch hover | CSSOM walk: 0 hover rules outside `@media (hover: hover)` |
| Tap highlight | `-webkit-tap-highlight-color: transparent` on `a, button, select, input, textarea` and `.plate` | CSSOM + computed style |
| Contain scroll in overlays | `.case-dialog { overscroll-behavior: contain }` | CSSOM + computed style on the open dialog |
| Icons | Lucide only, `stroke="currentColor"`, `stroke-width="1.5"`, `aria-hidden="true"`; icon-only buttons carry `aria-label` | Every `<svg>` in the DOM checked: currentColor / 1.5 / aria-hidden |
| No ease-in, no scale(0) | Opens use `cubic-bezier(0.16,1,0.3,1)` / `(0.22,1,0.36,1)`; nothing starts from `scale(0)` | CSSOM regex over every rule and keyframe |
| Exit faster than enter | Dialog 320 → 180ms · caption 220 → 120ms · form swap 240 → 130ms · preview 200 → 140ms · reveal 720ms (enter only) | CSSOM transition/animation durations |
| Instant focus rings | Global `:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px }`, never transitioned; plate focus ring on `.plate-inner` 7px outside | CSSOM + visual |
| `aspect-ratio` | Plates, plate frames, echoes, case hero (16:9 → 4:5), pager thumbs 4:3, row thumbs 4:5, preview 4:5, About frames | Computed `aspect-ratio` |
| `text-wrap` | `balance` on headings, caption title, statement, case title/summary; `pretty` on all body copy | Computed `text-wrap` on 6 selectors |
| `tabular-nums` | `.tabular` on plate numbers, counters, years, phone, receipt ref, 600 counter, pager meta | 20+ elements; every `.tabular` computes `tabular-nums` |
| 44×44 touch targets | Round buttons 44, nav/filter/footer links 44 min, form fields 46, buttons 48, rows 76+, pager 104–124 | All visible controls measured in every profile (≥43.5px tolerance) |

---

## 6. Palette, typography & tokens

| Role | Token | Hex | Use |
|---|---|---|---|
| 60% canvas | `--plaster` | `#F4F4F0` | Page, header, footer, dialog, cards |
| secondary | `--plaster-2` | `#ECECE6` | Image placeholders, receipt ref chip, hover fills |
| tertiary | `--plaster-3` | `#E1E1DA` | Reserved |
| 30% ink | `--ink` | `#181A1C` | Wordmark, headings, active nav, primary buttons |
| | `--ink-2` | `#414649` | Body copy, ledger meta, footer links |
| | `--ink-3` | `#63696A` | Labels, years, hints, captions |
| structure | `--line` / `--line-2` | `rgba(24,26,28,.14)` / `.26` | Hairlines, row rules, round-button border |
| 10% accent | `--accent` | `#C2402A` | Index hover bar, alert border |
| | `--accent-ink` | `#A2311E` | Kicker plate number, receipt kicker, hover numbers |
| error | `--field-error` | `#9C2D1B` | Inline errors, invalid underline |

Contrast on plaster (from v1 measurements): ink 15.83:1 · ink-2 8.67:1 · ink-3 5.07:1 · accent-ink 6.36:1 · accent 4.69:1 · field-error 6.79:1. Every text token clears AA.

**Type:** Instrument Serif 400 + 400 italic (display, 20.5 kB + 21.6 kB) and Switzer 400/500/600 (16.3 + 19.1 + 19.2 kB), all WOFF2 base64 in `src/assets/fonts.css` (130.3 kB). `App.vue` explicitly loads all five faces (`document.fonts.load`) during the intro curtain, so neither the dialog italic nor any weight ever swaps after first paint. Headings letter-spacing stays within `-0.01em … +0.012em` (no crushed tracking).

**Layout tokens:** `--pad-x: clamp(16px, 2.3vw, 36px)`; `--head-h`: 78px desktop / 64px ≤900 / 100px ≤640 (stacked header) / 52px short landscape; section padding `clamp(72px, 11vh, 132px)`; `max-width: 1180px`.

---

## 7. Source map

```
templates/maison-varel-carousel-vue-v2/
├── index.html                      Title, meta description, inline SVG favicon, theme-color
├── package.json                    vue 3.5.13 · three 0.170.0 · lucide-vue-next 0.468.0 · vite 5.4.21 · @vitejs/plugin-vue 5.2.4
├── vite.config.js                  base './' · cssCodeSplit false · assetsInlineLimit 6 MB · target es2020
├── sandbox.config.json             {"template":"static"}
├── README.md                       This document
├── dist/                           Built static output deployed to CodeSandbox (index.html + 1 JS + 1 CSS)
└── src/
    ├── main.js                     Imports fonts.css, 5 style sheets, mounts App
    ├── App.vue                     Scroll shell: preload, scroll-spy, reveal, case route (#/work/{slug}), CaseDialog, window.__mv
    ├── assets/
    │   ├── fonts.css               5 WOFF2 faces base64 (Instrument Serif ×2, Switzer ×3)
    │   └── photos/                 8 optimised WebP plates (unchanged from v1)
    ├── data/
    │   ├── plates.js               The 8 plate records + `group` (architecture | still-life | industry) + PLATE_GROUPS + platesInGroup()
    │   └── site.js                 SITE · ABOUT (story, facts, pair, clients, recognition) · SERVICES (tiers, process) · CONTACT
    ├── composables/
    │   ├── useReducedMotion.js     Reactive matchMedia('(prefers-reduced-motion: reduce)')
    │   ├── useScrollSpy.js         rAF-throttled scroll-spy + ResizeObserver re-measure
    │   └── useReveal.js            IntersectionObserver entrance for [data-reveal] blocks (reduced-motion safe)
    ├── three/
    │   └── atmosphere.js           Three.js WebGLRenderer + orthographic ShaderMaterial gallery light (unchanged from v1)
    ├── components/
    │   ├── SiteHeader.vue          Sticky wordmark + 5 nav links with aria-current="location"; hairline on scroll
    │   ├── HeroCarousel.vue        #work: atmosphere + observer pause, hint, carousel, caption, controls, scroll cue
    │   ├── PlateCarousel.vue       CSS 3D concave arc, echoes, veil, spring, horizontal/Shift wheel, pan-y drag, keyboard, hover flatten
    │   ├── SelectedWorks.vue       #index: filter chips, ledger rows, sticky preview column, mobile thumbnails
    │   ├── StudioStory.vue         #about: statement, story, facts, paired plates, clients, recognition, CTA
    │   ├── ServicesProcess.vue     #services: 4 tiers, 3-step process, CTA band
    │   ├── ContactSection.vue      #contact: details + validated inline form → MV-26-#### receipt + mailto
    │   ├── SiteFooter.vue          Connected footer: jump-back links, back to top, email, socials, copyright + demo note
    │   ├── CaseDialog.vue          Native <dialog> case study: showModal, Tab wrap, Esc exit, pager, arrow keys, focus restore
    │   ├── SheetBar.vue            Sticky paper bar inside the dialog: wordmark button, label, context, 44px close
    │   └── IntroCurtain.vue        Wordmark + fill rule curtain (unchanged from v1)
    └── styles/
        ├── base.css                Tokens, reset, smooth scroll, shared buttons, skip link, reveal, intro, transitions, reduced motion
        ├── header-footer.css       Sticky header + responsive grid + connected footer
        ├── hero.css                #work stage, atmosphere, 3D ring, plates, echoes, caption, controls, scroll cue
        ├── sections.css            #index, #about, #services, #contact + responsive
        └── dialog.css              Native dialog, sticky sheet bar, case article, pager + responsive
```

**Line counts (text source):** 5,475 lines of Vue / JS / CSS / data / HTML (App 227 · PlateCarousel 488 · SelectedWorks 152 · StudioStory 100 · ServicesProcess 46 · ContactSection 271 · CaseDialog 283 · HeroCarousel 167 · SiteHeader 63 · SiteFooter 50 · SheetBar 30 · IntroCurtain 15 · site.js 117 · plates.js 372 · atmosphere.js 290 · useScrollSpy 59 · useReveal 40 · useReducedMotion 25 · dialog.css 485 · sections.css 980 · hero.css 481 · base.css 414 · header-footer.css 289 · main.js 10 · index.html 21).

---

## 8. Content data model

### 8.1 Plates (`src/data/plates.js`)

Each of the eight records is unchanged from v1 and now also carries `group`:

```js
{
  no: '01', slug: 'shadow-line', title: 'Shadow Line',
  group: 'architecture',                                  // 'architecture' | 'still-life' | 'industry'
  format: 'landscape', aspect: '3 / 2', widthRatio: 1.5,  // or 'portrait', '4 / 5', 0.8
  image: importedWebp, alt: '…descriptive alt…',
  cardPosition: '50% 50%', heroPosition: '58% 56%',
  discipline: 'Architecture', client: 'Huis Verbeke', location: 'Antwerp', year: 2025,
  role: 'Photography & art direction', edition: 'Edition of 5 + 2 AP', print: '70 × 100 cm',
  summary, lede, body: [two paragraphs], approach: [4 points], credits: [3 rows],
  source: { photographer, url }
}
```

| Group | Plates |
|---|---|
| `architecture` (3) | Shadow Line (2025) · Plaster Fold (2026) · Concrete Corridor (2022) |
| `still-life` (3) | Vessel No. 4 (2024) · Nine Glass Spheres (2024) · Prism & Tumbler (2023) |
| `industry` (2) | Hall Seven (2023) · Load Path (2026) |

Helpers: `plateBySlug`, `plateIndexBySlug`, `PLATE_COUNT`, `PLATE_GROUPS` (filter chips), `platesInGroup(group)`.

**The eight real Pexels photographs (Pexels License — credited in every case study):**

| Plate | Title | Format | Photographer | Source URL |
|---|---|---|---|---|
| 01 | Shadow Line | landscape 3:2 | Jan van der Wolf | https://www.pexels.com/photo/stairs-and-shadow-on-white-wall-20548064/ |
| 02 | Vessel No. 4 | portrait 4:5 | Onur Kaya | https://www.pexels.com/photo/handcrafted-ceramic-sculpture-with-organic-form-28486142/ |
| 03 | Plaster Fold | landscape 3:2 | Jan van der Wolf | https://www.pexels.com/photo/minimalist-architectural-shadow-play-wall-28449815/ |
| 04 | Nine Glass Spheres | portrait 4:5 | Jill Burrow | https://www.pexels.com/photo/small-fragile-glass-balls-with-shadows-on-white-table-in-daylight-6387850/ |
| 05 | Concrete Corridor | landscape 3:2 | Jakub Zerdzicki | https://www.pexels.com/photo/minimalist-industrial-stairwell-interior-design-33335187/ |
| 06 | Hall Seven | portrait 4:5 | Alex Urezkov | https://www.pexels.com/photo/orange-colonnade-of-the-production-hall-structure-12951627/ |
| 07 | Prism & Tumbler | landscape 3:2 | Mr Dr3igeteilt | https://www.pexels.com/photo/artistic-still-life-with-glass-and-prism-shadows-36166392/ |
| 08 | Load Path | portrait 4:5 | David Underland | https://www.pexels.com/photo/intricate-black-and-white-steel-structure-pattern-33910942/ |

Total 770.6 kB of WebP, inlined as data URIs by Vite.

### 8.2 Studio, About, Services, Contact (`src/data/site.js`)
`SITE` (name, descriptor, city, timeZone, email `.example`, phone, address, hours, founded, socials) · `ABOUT` (kicker, statement, intro, paragraphs, facts, `pair: [{slug, caption} ×2]`, clients ×8, recognition ×3) · `SERVICES` (heading, intro, `tiers[4] {title, body, scope}`, `process[3] {title, body, timing}`) · `CONTACT` (heading, intro, types ×4, timelines ×4, preferences, demoNote).

---

## 9. Routing, state & debug surface

| Hash | Meaning |
|---|---|
| `` (none) / `#top` | Top of the portfolio (hero) |
| `#work` `#index` `#about` `#services` `#contact` | Native anchor smooth-scroll to the section; hash-visible section tracked by the spy |
| `#/work/{slug}` | Case study `<dialog>` open for that plate (deep-linkable; written with `history.replaceState` on open and on pager steps; invalid slug normalised) |

- **Scroll-spy** (`useScrollSpy.js`): on rAF-throttled scroll/resize, picks the last section whose `top − (headerHeight + 8) ≤ 0`; at page bottom forces `contact`. The header link carries `aria-current="location"`.
- **Case state** lives in `App.vue`: `sheetSlug`, `sheetContext` (`work` | `index` | `about`). `openCase(slug, ctx)` sets both and replaces the hash; `closeCase()` clears the slug and replaces the hash with the active section hash (`#index`, `#about`, …) or none at the top; `stepCase(dir)` walks `PLATES` cyclically.
- **`window.__mv` (verification / debug):**
  - `__mv.getState()` → `{ ready, intro, reduced, activeSection, activeIndex, activeSlug, plateCount, sheetSlug, sheetContext, hash, scrollY, docHeight, viewportH, sections[{id, top, height}] }`
  - `__mv.openCase(slug, ctx)`, `closeCase()`, `stepCase(dir)`, `navigate(hash)`, `scrollToSection(id)`
  - `__mv.carousel` → `{ getState(), stepBy(dir), goTo(i), goDirect(i) }` (`position, target, activeIndex, dragging, hovered, metrics, transforms[8], opacities[8], veils[8], echoes[8]`)
  - `__mv.atmosphere` → `{ ok, software, renderer, setVisible, setReduced, setProgress, probe(), stats(), dispose() }`
  - `__mv.index` → `{ getState() (filter, visible[], preview, defaultSlug, hoverSlug), setFilter(id) }`
  - `__mv.contact` → `{ getState() (attempted, errors, receipt, messageCount) }`

---

## 10. Responsive behaviour

| Breakpoint | Header | Hero | Index | About / Services / Contact | Dialog |
|---|---|---|---|---|---|
| **≥ 901px** | Single row 78px; descriptor + nav right | Desktop metrics, echoes on | 2-col: ledger + sticky 4:5 preview column | 2-col grids, 2×2 tiers, 3-col process, 2-col contact | Full-bleed 16:9 hero, 2-col case grid, 2-col pager |
| **≤ 900px** | 64px, descriptor hidden, nav right | — | Preview column hidden; rows get 54px 4:5 inline thumbs | — | Bar 60px, context hidden |
| **≤ 820px** | — | — | — | About grid/columns/pair single-col; tiers single-col; process single-col; CTA stacks; contact single-col; field row single-col | Hero 4:5 (max 66vh), case grid single-col, pager single-col |
| **≤ 760px** | — | Caption 23px, tighter gaps | — | — | — |
| **≤ 640px** | **Two rows 100px**: wordmark row + nav row (all five links stay 44px) | Echo mini-plates hidden; plate height `0.54·vw` (211px @390) | — | — | — |
| **≤ 480px** | — | — | — | Clients 1-col, contact rows 82px label column, filter count on its own line | Tight paddings, 64px pager thumbs |
| **Short landscape ≤ 520px tall & ≥ 640px** | 52px single row | Plate `0.37·vh` (144px @844×390), hint hidden, caption 19px, scroll cue text only | Ledger rows 64px | Section padding 56px | Bar 52px |

All four profiles verified: **0px** horizontal overflow at boot and after the full tour, hero exactly fills the screen under the header (hero bottom == innerHeight ± 2px).

---

## 11. Accessibility & reduced motion

- **Landmarks & headings:** skip link (“Skip to selected works”, visible on focus), `<header>` sticky, `<main>` wrapping five `<section aria-labelledby>` (hero uses an `aria-label` + sr-only `<h1>`), `<footer>`. One `<h1>`, five `<h2>` (statement serves as `#about`'s heading), `<h3>`/`<h4>` for tiers, process and card groups.
- **Carousel:** `role="region" aria-roledescription="carousel" aria-label="Selected photographic plates"`; each plate is a real `<button>` with `aria-label="Open case study: {title}, plate 0X of 08"`; far plates `tabindex="-1" aria-hidden="true"`; focusing a side plate brings it to the centre; caption container `aria-live="polite"`.
- **Index:** filter buttons `aria-pressed`; count line `aria-live="polite"`; rows `aria-label="Open case study: …"`; preview aside `aria-hidden="true"`.
- **Dialog:** native modal semantics; `aria-labelledby` points at the plate title; initial focus on the dialog; Tab wrap keeps the four controls cycling; Esc, × and “Maison Varel” close; focus returns to the exact opener; `overscroll-behavior: contain`; the background is inert while open.
- **Forms:** explicit `<label for>` on all five fields, `aria-invalid`, `aria-describedby` → `.field-err`, `role="alert"` summary, `role="status"` receipt with `tabindex="-1"` focused after-enter, `novalidate` for consistent messages, `autocomplete="name" | "email"`, `inputmode="email"`.
- **Images:** the eight content photos carry descriptive alt text (≥ 80 chars); echoes, preview images, thumbs and pager thumbs are `alt=""` inside `aria-hidden` wrappers.
- **Icons:** Lucide only, `stroke="currentColor"`, `stroke-width="1.5"`, `aria-hidden="true"`; icon buttons have `aria-label` (Previous plate, Next plate, Close case study).
- **Reduced motion:** `useReducedMotion` drives the carousel (`position = target` immediately — asserted 50ms after click and after `←`), disables hover flatten, pauses the atmosphere after one frame; CSS collapses every duration to 0.001ms, turns off reveal transitions and `scroll-behavior`, and disables the dialog enter/exit animation. Layout, images and every interaction are identical.
- **Keyboard map:** Tab through header → skip link → plates (focus centres them) → caption → controls → scroll cue → sections → footer. On the hero `←`/`→` turn the ring; inside the dialog `←`/`→` step plates, Tab cycles, Esc closes.

---

## 12. Performance & Zero-CLS

- **CLS 0.000** in all four profiles (boot + full tour): every image container has `aspect-ratio`, the preview frame is locked to 4:5, filter changes animate only transform/opacity, the dialog hero is 16:9/4:5, fonts are data-URI faces preloaded under the intro curtain, and `html { overflow-y: scroll }` keeps the scrollbar gutter constant.
- **0px overflow:** `html, body { overflow-x: clip }` (no scroll container — sticky header works) plus `.hero-stage { overflow: hidden }` for the 3D plates.
- **Assets:** single JS 1,657,658 B (gzip 964.29 kB — Vue + Three.js + Lucide + 8 inlined WebP) and single CSS 171,995 B (gzip 107.52 kB — 5 inlined WOFF2 faces) + 1.27 kB HTML. Zero external requests at runtime.
- **GPU discipline:** plates animate only `transform`/`opacity`; the carousel is one rAF loop writing DOM styles imperatively (no Vue re-renders per frame); the atmosphere is one full-screen plane at DPR ≤ 1.5 (0.8 on SwiftShader) and pauses on `IntersectionObserver` or `visibilitychange`; reveal uses one IntersectionObserver and unobserves after firing.
- **Build:** `npm run build` → `dist/index.html` 1,270 B · `dist/assets/index-CsjFsaf_.js` 1,657,658 B · `dist/assets/style-5v8E764b.css` 171,995 B.

---

## 13. Verification summary

**Harness:** `maison-varel-v2-verify/verify.mjs` (Playwright Chromium headless, SwiftShader WebGL) against the built `dist/` served in-process and against the live csb.app URL.

```
Local dist  (http://127.0.0.1:4608/)       554 / 554 passed · 0 failed   CLS 0.000 in all profiles
  desktop   1440×900                       154 / 154
  mobile    390×844                        132 / 132
  landscape 844×390                        132 / 132
  reduced   1440×900 prefers-reduced-motion 136 / 136
Live csb.app (https://xx72tz.csb.app/)     550 / 550 passed · 0 failed   CLS 0.000 in all profiles
  desktop 153 · mobile 131 · landscape 131 · reduced 135
```

(Desktop: 154 local = 153 live + the local-only “zero external requests” check. Logs: `maison-varel-v2-verify/verify-local.log`, `verify-live.log`; JSON: `verify-local.json`, `verify-live.json`.)

**Commands**

```sh
# build
cd templates/maison-varel-carousel-vue-v2 && npm run build

# local verification (all profiles, merged report)
cd /workspace/maison-varel-v2-verify
rm -f verify-local.json
CFG_FILTER=desktop   MERGE=1 REPORT=./verify-local.json ./run.sh verify.mjs
CFG_FILTER=mobile    MERGE=1 REPORT=./verify-local.json ./run.sh verify.mjs
CFG_FILTER=landscape MERGE=1 REPORT=./verify-local.json ./run.sh verify.mjs
CFG_FILTER=reduced   MERGE=1 REPORT=./verify-local.json ./run.sh verify.mjs

# live verification
URL=https://xx72tz.csb.app/ TAG=live CFG_FILTER=desktop MERGE=1 REPORT=./verify-live.json ./run.sh verify.mjs
# … mobile, landscape, reduced the same way

# live deliverable screenshots
./run.sh live-shots.mjs     # → downloads/maison-varel-v2-{live,index,services-flow,contact,case-study}.png
```

**What the 554/550 checks cover (per profile unless noted):**

| Area | Assertions |
|---|---|
| Boot & assets | ready + intro finished, title, 5 sections in scroll order, hero fills screen under header, 0px overflow at boot, fonts (5 faces loaded via `document.fonts.load`), 8/8 plates + 16 echo images loaded, zero external requests (local), 0 errors |
| Anti-slop sweep | zero clock/`<time>`, no uppercase computed/rules, max letter-spacing ≤ 1.2px, 0 middots, 0 arrow glyphs, 0 telemetry patterns, 0 HUD/KPI/badge/widget elements, 0 pills, services/process not card boxes |
| Scroll flow | vertical wheel scrolls page & leaves carousel untouched, 16 impulse wheel run reaches #contact, vertical touch drag scrolls page (touch profiles), horizontal touch swipe turns ring & keeps page still, smooth/auto scroll behavior, anchor alignment ±3px for all 5 sections, scroll-spy active + `aria-current="location"` on click and on plain scroll, `←`/`→` inert away from hero |
| Carousel | rest transforms (0°, ±step, negative z), 3 visible opacities, echoes, veil, hint fades, atmosphere initialised + probe + rAF running (paused when hero out of view; static frame under reduced motion), horizontal wheel & Shift+wheel turn one plate without scrolling, next button spring tween (fractional sample) / reduced snap, `←`/`→` keys, 240px drag → one plate, hover flatten + shadow + release (or disabled under reduced motion) |
| Index | 8 rows, 4 filters, each filter’s exact slugs + count + preview reset, hover preview & keyboard focus preview, preview column clear of ledger & Discipline text (≥20px), preview locked to 4:5, row Hover-Delta, mobile inline thumbs & hidden preview |
| About / Services / Contact | statement + facts + clients + recognition, 2 paired plates loaded + interactive, CTA anchors, reveal completion, 4 tiers + scopes, 3-step process + timings, empty submit alert + 3 inline errors + focus Name, invalid email flagged then cleared, live counter, valid submit receipt `MV-\d{2}-\d{4}` + mailto with reference/subject, receipt focus, Write another reset + focus, footer links/socials/back-to-top |
| Dialog & routes | native `<dialog>` open/modal, deep link hash, 7 meta rows, overscroll contain, labelledby, pager titles, doc title, 18-Tab focus trap, pager step (scroll reset, hash), ←/→ stepping, Esc close + focus restore to opener plate, open from ledger row (Index context) + × close + focus restore to row + `#index`, open from About pair plate, deep-link load `#/work/prism-and-tumbler` + close to top, invalid `#/work/not-a-plate` normalised |
| Craft & CSSOM (desktop) | every hover rule in `@media (hover: hover)`, no ease-in, no scale(0) (incl. keyframes), zero uppercase rules, enter/exit durations (dialog 320/180, caption 220/120, swap 240/130, preview 200/140), dialog overscroll contain, reduced-motion media, ≥4 oklch inset outlines, tap-highlight, `--r-card 2px`, smooth scroll rule; computed: aspect-ratio, text-wrap, tabular-nums, radii, outlines, symmetric padding, 44×44 icons, Lucide currentColor/1.5 |

**Measured facts**

| Metric | Result |
|---|---|
| Console / page / request errors | **0** local and live (csb.app host chrome filtered: preview gate 400, sse-hooks/banner/watermark scripts) |
| CLS | **0.000** desktop, mobile, landscape and reduced — boot + full interaction tour |
| Horizontal overflow | **0px** at boot and after the full tour in all profiles |
| Images | 8/8 plates + 16/16 echo images + About pair + preview + dialog hero loaded; all inline data URIs |
| Carousel | horizontal wheel 0→1→2, Shift+wheel 2→3, 240px drag → +1, touch swipe → 2, arrow keys step, spring tween sampled fractional, hover flatten releases to −50°, reduced motion snaps exactly |
| Wheel trap | none — vertical wheel and touch drag scroll from hero to footer |
| Live deploy | sandbox `xx72tz` · 4 text files · 1,830,903 characters (JS 1,657,616 + CSS 171,995 + HTML 1,270 + sandbox.config.json 22); deployed `dist/` matches the verified build (JS `index-CsjFsaf_.js`, CSS `style-5v8E764b.css`) |

---

## 14. 5-minute cross-profession remix guide

1. **Swap the studio** — edit `src/data/site.js`: `SITE` (name, descriptor, city, timeZone, email, phone, address, hours, founded, socials), `ABOUT` (statement, story, facts, pair, clients, recognition), `SERVICES` (four tiers + three process steps + timings), `CONTACT` (heading, intro, option lists, demo note). Header, About, Services, Contact, footer and the `<dialog>` credit all follow.
2. **Swap the plates** — drop eight new images into `src/assets/photos/`, update imports and records in `src/data/plates.js`, keep the landscape/portrait alternation for the ring rhythm, set `group` (`architecture` | `still-life` | `industry` — or rename the groups in `PLATE_GROUPS`), tune `cardPosition` / `heroPosition`, rewrite `summary`, `lede`, `body`, `approach`, `credits`, `source`. Pick two slugs for `ABOUT.pair`.
3. **Change the accent** — only `--accent` / `--accent-ink` in `src/styles/base.css` (keep ≥ 4.5:1 on `#F4F4F0`). Keep the 60/30/10 balance.
4. **Retune the 3D arc** — `computeMetrics()` in `PlateCarousel.vue`: `H`, `step`, `R`, `persp`, `stepPx`. Raising `step` to 55–60° steepens the chamber; lowering `R` tightens the arc.
5. **Change the gallery light** — `src/three/atmosphere.js`: `lightCol`, `coolCol`, `shadeCol`, glow falloff; CSS fallback lives in `.atmosphere.is-fallback` (`src/styles/hero.css`).
6. **Add a section** — add an id to `SECTION_IDS` in `App.vue`, a link in `SiteHeader.vue` `SECTIONS`, the component inside `<main>`, and `section[id]` handles the scroll-margin automatically; the spy picks it up from `SECTION_IDS`.
7. **Rebuild & deploy** — `npm run build`, then `python3 /workspace/maison-varel-v2-verify/deploy.py` (Define API, `dist/` files only + `sandbox.config.json`; never upload `package.json` / `vite.config.js` / lockfile — they switch CodeSandbox to bundler mode).

Works unchanged for: interior studio, furniture maker, industrial designer, jewellery house, watch atelier, architecture practice, sculptor, set designer, fashion stylist, gallery curator.

---

## 15. Local development, build & deployment

```sh
cd templates/maison-varel-carousel-vue-v2
npm install            # node 20; vue, three, lucide-vue-next, vite, @vitejs/plugin-vue
npm run dev            # local dev server
npm run build          # → dist/ (index.html + assets/index-*.js + assets/style-*.css)
npm run preview        # preview built dist
```

**CodeSandbox static deployment (create-only):** `maison-varel-v2-verify/deploy.py` reads `dist/`, adds `sandbox.config.json = {"template":"static"}`, POSTs `{ files: { relPath: { content } } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. Because the Define API stores text only, Vite inlines all eight WebP photos and five WOFF2 faces as data URIs (`vite.config.js` `assetsInlineLimit: 6 MB`). This build: **sandbox `xx72tz` → https://xx72tz.csb.app/ · editor https://codesandbox.io/s/xx72tz**. Sandboxes are create-only without an account; any change produces a new id. Files inside the sandbox: `index.html`, `assets/index-CsjFsaf_.js`, `assets/style-5v8E764b.css`, `sandbox.config.json` — 4 text files, 1,830,903 characters.

**Live host notes (not app issues):** first direct visits to `*.csb.app` can show CodeSandbox's one-time “proceed to preview” gate and log a 400 document hit + host CORS messages; CodeSandbox also injects `sse-hooks`, `banner.js`, `watermark-button.js` and an “Open Sandbox” iframe. The harness filters these; the deliverable screenshots hide the host iframe.

---

## 16. Credits & licences

| Asset | Author / Source | Licence |
|---|---|---|
| Photographs 01–08 | Jan van der Wolf ×2, Onur Kaya, Jill Burrow, Jakub Zerdzicki, Alex Urezkov, Mr Dr3igeteilt, David Underland — Pexels (URLs in §8.1) | Pexels License (free to use; credited inside each plate) |
| Instrument Serif (normal + italic 400) | Instrument / Google Fonts | SIL Open Font License 1.1 |
| Switzer 400 / 500 / 600 | Indian Type Foundry (Fontshare) | ITF Free Font License |
| Vue 3.5, Vite 5.4, Three.js r170, lucide-vue-next 0.468 | Vue / Vite / Three.js / Lucide contributors | MIT (Lucide ISC) |
| Reveal mechanic (clip + rise, staggered) | Inspired by `component-packs/2026-12-07-editorial-webgl-and-layout-pack` → `split-line-clip-reveal` (read-only), reduced and restyled | workspace pack |
| Carousel, case-study, About, Contact copy and all studio facts | Original writing for v1, carried into v2; new about/services/contact copy written for v2 with a humanizer pass | Template content — replace before publishing |

All names, clients (Huis Verbeke, Atelier Dormer, Bureau Van Dijk, Glasblazerij Aerts, Bureau Noord, Metaalwerken Vos, Uitgeverij Hal, Studiebureau Verhaeghe), addresses, phone numbers, edition sizes and references are fictional. No trademarks, no real people, no real commissions.

---

## 17. Dense typo-tolerant keyword block (for main-site search)

maison varel · maisonvarel · maison-varel · maisson varel · maisn varel · maison varrel · mason varel · maison varil · maiso varel · maison varell · maisonvareel · MV studio · maison varel v2 · maison varel 2 · maison varel portfolio · maison varel template · maison varel carousel · maison varel scroll · maison varel full page · maison varel vue · maison varel photography

art director portfolio · art direction portfolio · art director portfolio template · creative director portfolio · art director website · photographer portfolio · photographer portfolio template · photography portfolio website · still life photographer portfolio · still life photography portfolio · still-life photographer site · product still life portfolio · industrial photographer portfolio · industrial photography portfolio · architectural photographer portfolio · architecture photography portfolio · editorial photographer portfolio · commercial photographer portfolio · studio portfolio · creative studio website · visual artist portfolio · gallery portfolio · exhibition portfolio · museum white portfolio · minimal photographer website · airy portfolio · editorial portfolio · calm portfolio · quiet portfolio · photography case study · one page portfolio · one-page portfolio · scrollable portfolio template · full scroll portfolio · single page portfolio · connected scroll flow · long scroll portfolio · studio commissions page · photography services section · photography process section · photographer inquiry form · photo studio contact form

3d carousel · 3d carousel portfolio · 3d perspective carousel · css 3d carousel · three.js carousel portfolio · vue 3d carousel · vue 3.5 portfolio · vue 3 portfolio template · vue portfolio template · vite portfolio template · tilted carousel · coverflow carousel · perspective plate carousel · depth arc carousel · image carousel portfolio · drag carousel · horizontal wheel carousel · shift wheel carousel · no scroll trap · zero scroll trap · momentum carousel · inertia carousel · infinite ring carousel · hover flatten card · echo cards · stacked gallery cards · tilted gallery wall · museum carousel · gallery ledger · index ledger · filterable index · discipline filter · hover preview column · sticky preview column · full bleed case study · native dialog case study · showModal dialog · case study sheet · editorial case study template · plate metadata · prev next pager · hash deep link · focus trap dialog · accessible carousel · reduced motion portfolio · zero CLS portfolio · zero layout shift

etienne studio inspired · etienne studio style · white minimal photographer portfolio · awwwards carousel · gallery white · gallery plaster #f4f4f0 · slate charcoal · vermilion accent · instrument serif portfolio · switzer font template · lucide icons vue · ui-skills rules · anti ai slop · no hud portfolio · radical restraint · zero telemetry · humanizer copy

photographie d'art · directeur artistique · fotografia de producto · fotógrafo industrial · arquitectura fotografía · ポートフォリオ · 摄影作品集 · 사진 포트폴리오 · portfolio fotografo · stillevens fotografie · industriële fotografie · architectuurfotografie · studio fotografie Antwerpen

Typo aliases & misspellings: carrousel 3d · 3d carosel · 3d carusel · carousel portofolio · portfolio templat · scrollabel portfolio · scrolable portfolio · one page portofolio · fotograf portfolio · photogrpahy portfolio · photgraphy portfolio · stillife portfolio · still life fotografia · industrial fotography · architecural photography · editorial fotografia · vue3 portfolo · vue portfoli · vite portfoliotemplate · persepctive carousel · perspecive carousel · hover previev · index ledeger · casestudy sheet · case study diolog · zero CLS websit · zero layout shift template · reduced-motion accessible carousel · 3d gallery vue · museum white website · maissonvarel.com · maisonvarel.csb.app · xx72tz · maison varel v2 supersedes v1 · full scroll portfolio upgrade · scroll connection portfolio

---

## 18. Deliverables & file paths

- **Source:** `templates/maison-varel-carousel-vue-v2/` (`README.md`, `index.html`, `package.json`, `vite.config.js`, `sandbox.config.json`, `src/**`, `dist/**`). Original v1 at `templates/maison-varel-carousel-vue/` is untouched.
- **Live:** https://xx72tz.csb.app/ · **Editor:** https://codesandbox.io/s/xx72tz (sandbox id `xx72tz`)
- **Screenshots (captured from the live csb.app URL, host iframe hidden):**
  - `downloads/maison-varel-v2-live.png` — 1440×900 hero above the fold, plate 01 *Shadow Line*
  - `downloads/maison-varel-v2-index.png` — 1440×900 Selected Works ledger, *Vessel No. 4* hovered, clean non-overlapping preview column
  - `downloads/maison-varel-v2-contact.png` — 1440×900 Contact section: studio details (marked demo) + inline validated inquiry form
  - `downloads/maison-varel-v2-services-flow.png` — bonus: Services CTA band flowing into Contact
  - `downloads/maison-varel-v2-case-study.png` — bonus: native `<dialog>` case study, *Shadow Line*
- **Verification:** `maison-varel-v2-verify/verify.mjs`, `verify-local.json` (554/554), `verify-live.json` (550/550), `verify-local.log`, `verify-live.log`, `deploy.py`, `live-shots.mjs`, `sandbox_id.txt` (`xx72tz`), `deploy.json`

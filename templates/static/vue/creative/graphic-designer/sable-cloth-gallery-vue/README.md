# Sable & Cloth — Avant-Garde Poster & Textile Printmaking Studio (`SABLE · 26`) · Vue 3 + Vite

A **Vue 3.5 + Vite** (`<script setup>` single-file components) **Avant-Garde Poster &
Textile Printmaking Studio** site for a fictional two-press studio in Hudson, New York.
The home page opens with an **oversized `SABLE · 26` top-band display headline over a
full-width curved barrel filmstrip and a live cloth-wave mesh** (no two-column
left-text / right-image hero), built as a **five-layer real-photo 3D parallax stage**
with a `rembg` transparent **vintage letterpress cut-out**. Below it sits a **Codrops-style
curved 3D barrel poster wall** where clicking a poster opens an in-place detail view,
a pair of studio **Optics** toggles (**RGB channel split** and **Halftone hover**), a
**Studio Telemetry** strip with an **ASCII reveal** mode, twelve **3D-flip print edition
cards**, an interactive **Cloth Tension & Ink Screen Lab** (one live `<canvas>`, five
sliders, four presets, a squeegee pull animation), a native **`<dialog>` edition inquiry**
with validation, and an opt-in **Web Audio press-roller** sound desk.

| | |
| --- | --- |
| **Live** | **https://8436p8.csb.app/** |
| **Editor** | https://codesandbox.io/s/8436p8 |
| **Sandbox** | `8436p8` — create-only ID; this is the verified final build (the earlier `dsnmc2` sandbox was a pre-fix build and is not referenced anywhere) |
| **Source** | `templates/sable-cloth-gallery-vue/` |
| **Stack** | Vue 3.5.48 (`<script setup>` SFCs) · Vite 5.4.21 · `@vitejs/plugin-vue` 5.2.4 · pure CSS · Canvas 2D · Web Audio · no router library, no store library, no UI framework, no runtime CDN |
| **Views** | 4 client-side hash routes: `#/` Gallery (barrel wall) · `#/editions` The 2026 Editions · `#/lab` Cloth Tension & Ink Screen Lab · `#/studio` The Studio |
| **Hero** | **Oversized Top-Band Display Type over a Full-Width Curved Barrel / Cloth-Wave Filmstrip** — 5 stacked planes (`data-plane="0…4"`), **no two-column split** |
| **Cut-out** | `rembg` (`isnet-general-use`) transparent WebP of a real Pexels vintage letterpress (photo 6620985, Antoni Shkraba), cleaned to its main connected component, **694 × 860, 124.3 kB**, inlined as a `data:image/webp` URI |
| **Palette** | Deep Indigo `#0A0D1A` 60 % · Chalk `#F8FAFC` 30 % · Electric Violet `#8B5CF6` + Acid Lime `#84CC16` 10 % — no warm cream, no terracotta |
| **Type** | **Anton** (display) · **Switzer** 400/600/700/800 (body & UI) · **Commit Mono** 400/700 (telemetry & codes only) — 7 self-hosted WOFF2 faces inlined in `src/assets/fonts.css` (178.9 kB, 132.9 kB raw), zero Google CDN requests at runtime |
| **Audio** | Opt-in Web Audio press-roller room tone (brown-noise rumble + 58 Hz press chug + post chug + soft thump every 8th beat), squeegee swish on “Pull a print” and card flips, click tick on toggles — no audio files, no autoplay, off by default |
| **Photography** | 17 unique real, free-licence **Pexels** photos (all pinned `&fm=jpg`), plus 1 `rembg` cut-out derived from photo 6620985 |
| **Verification** | Headless Chromium Playwright harness `sable-cloth-verify/verify.mjs`: **252 checks, 0 failures on the live URL `https://8436p8.csb.app/`** and **252 / 0 locally** — `1440 × 900`, `390 × 844`, `844 × 390`, and `prefers-reduced-motion: reduce` (`0px` horizontal overflow, 0 app console/page errors, every image `naturalWidth > 0`) |
| **Screenshots (live)** | `downloads/sable-cloth-gallery-vue-live.png` (1440 × 3984 full page, 1.93 MB) · `downloads/sable-cloth-gallery-vue-editions.png` (1440 × 3321 full page, 2.44 MB) |
| **Deliverable** | Source + built `dist/` + live static sandbox; **no zip archive** (as asked) |

All people, editions, prices, dimensions, stories, addresses and fees are **fictional**
(the email domain is `.example`). The 17 photographs are real, free-licence **Pexels**
photos; the cut-out is derived from Pexels photo 6620985 (Pexels licence — free for
commercial and non-commercial use, no attribution required; credited below anyway).
Fonts are self-hosted under SIL Open Font Licence 1.1 (Anton, Commit Mono) and the
Fontshare ITF Free Font Licence (Switzer).

---

## 1. What this is

**Sable & Cloth** is an avant-garde poster and textile printmaking studio — two presses,
one dye vat, and a lot of pegs — set at *Studio 7, 238 Warren Street, Hudson, New York
12534*. The site is built as a **gallery you can spin, flip, tune and inquire from**: a
visitor lands on the giant `SABLE · 26` band, watches eight 2026 posters ride a curved
barrel filmstrip, spins the poster wall, opens a sheet in place without leaving the
page, flips the optics switches, reads the studio-floor telemetry — then switches it
into ASCII — browses the twelve edition cards (tap to flip), pulls a simulated
squeegee across woven cloth in the lab, reads the studio story, and sends an inquiry
through a validated native `<dialog>`.

| Field | Detail |
| --- | --- |
| Brand | **Sable & Cloth** — mark `SABLE · 26`; favicon: indigo square with violet frame, lime disc and ink bar (an ink roller) |
| Fiction | Founders Mira Sable & Ines Cloutier (2019) · Studio 7, 238 Warren Street, Hudson, NY · Thursday–Sunday 11:00–18:00 · press floor open Saturdays |
| Direction | **Avant-Garde Poster & Textile Printmaking** — Anton top-band poster type, Switzer Swiss body, Commit Mono telemetry; deep indigo night studio, chalk poster paper, electric violet + acid lime ink accents |
| Hero architecture | **Oversized Top-Band Display Type over Full-Width Curved Barrel / Cloth-Wave Filmstrip** (variant #2 of the eight non-split hero architectures; tested to be one full-width band, never a 2-column split) |
| Pages | 4 Vue views (`GalleryView`, `EditionsView`, `LabView`, `StudioView`) with a fixed header, full-screen mobile drawer and shared footer |
| Navigation | Hash router (`#/`, `#/editions`, `#/lab`, `#/studio`) — works on static hosting with zero rewrite rules |
| Language | English (en-GB spellings: colour, licence, favourite; copy written to the Humanizer standard — plain studio voice, no marketing filler) |
| Dependencies | `vue` only at runtime; `vite` + `@vitejs/plugin-vue` at build time |
| Build output | 4 text files deployed: `index.html` (1.26 kB), `assets/style-xZf9PZvV.css` (231.1 kB incl. inline fonts), `assets/index-1z3118P5.js` (320.6 kB incl. inline cut-out), `sandbox.config.json` (21 B) |

### View map

| Route | View component | What it holds |
| --- | --- | --- |
| `#/` | `src/views/GalleryView.vue` | **Hero stage** (`HeroStage.vue`: 5 planes, cloth-wave canvas, curved barrel filmstrip, `SABLE · 26`, rembg press cut-out), **The poster wall** (`BarrelGallery.vue`: 8-sheet 3D barrel, drag/keyboard spin, prev/next, Optics bar, in-place `PosterSheet` detail), **Studio telemetry** (`TelemetryStrip.vue`: 4 live readings, SVG pull chart, **ASCII reveal**), **Three kinds of work** (3 mediums), closing CTA band over a real studio photo |
| `#/editions` | `src/views/EditionsView.vue` | Page head, filter bar (**All editions 12 / Posters 7 / Textiles 5** + live count), Optics bar, **12 `EditionCard.vue` 3D-flip cards** with real Pexels photos, run note + general inquiry CTA |
| `#/lab` | `src/views/LabView.vue` | Page head, **`ClothLab.vue`** — live canvas weave + halftone ink deposit, 5 sliders, 3 inks, 4 presets, **Pull a print**, Reset, live status line and 5 readouts; “How to read the lab” guide (3 items) |
| `#/studio` | `src/views/StudioView.vue` | Page head, 4-photo plate grid, story + 5-row fact ledger, 4-step process, visit block + email/phone, 4-item FAQ accordion, inquiry CTA |

---

## 2. The 5-plane hero stage (Z-depth map)

The hero is one `overflow: hidden` section (`min-height: max(100svh, 700px)`; `660px`
on ≤700 px) with five stacked layers that move by pointer and scroll parallax
proportional to their depth (`--px`, `--py`, `--sc` CSS custom properties written from a
single rAF-throttled pointermove listener and a passive scroll listener).

| Plane | `data-plane` | Element | Parallax multiplier (pointer `--px`/`--py`, scroll `--sc`) | What it is |
| --- | --- | --- | --- | --- |
| 0 | `0` | `.hero__bg > img[data-hero-bg]` | `-8px` / `-6px` + `+18px × sc` | Real Pexels studio photo (5642074, Anna Shvets — printmaker at an etching press), `saturate(.58) brightness(.72)`, opacity `.46`, behind an indigo readability veil |
| 1 | `1` | `canvas[data-cloth-wave]` | `-20px` / `-9px` | **3D cloth-wave mesh** drawn every frame on Canvas 2D: 15 weft sine threads + 27 warp curves + 12 lime woven knots; amplitude rises with depth and pointer; violet/lime accent threads among chalk hairlines; DPR capped at 2; paused when the hero scrolls out of view (`IntersectionObserver`) |
| 2 | `2` | `.hero__strip[data-hero-strip]` | `-32px` / `-10px` | **Full-width curved barrel filmstrip**: 8 photo cards (2026 sheets, 640 px Pexels) placed on a vertical-axis 3D cylinder — `rotateY(i × 45°) translateZ(radius)`, radius computed in JS from the rendered card width (`w / 2 / tan(22.5°)`), `perspective: 1050px`, back-face hidden. Auto-rotates 7.5 °/s; **drag to spin** (pointer delta × 0.32); `ArrowLeft` / `ArrowRight` step 22.5°; edge-faded with `::before` / `::after` indigo gradients |
| 3 | `3` | `h1.hero__title` | `+12px` / `+5px` | **Oversized `SABLE · 26` display type** in Anton: `font-size: clamp(4.4rem, 20vw, 18.6rem)`, one nowrap band (`SABLE` chalk, `·` acid lime, `26` electric violet), `aria-label="Sable and Cloth · 26"` |
| 4 | `4` | `.hero__cutout > img` | `-44px` / `-18px` + `+46px × sc`, plus a 7.5 s alternate `cutFloat` | **`rembg` vintage-press cut-out** — Pexels 6620985, isnet-general-use mask, connected-component clean (stray type fragments removed), 694 × 860 WebP, inlined as a data URI; `drop-shadow` + slow float |

Additional hero details:

- **Top line**: “Poster & textile print studio — Hudson, New York” / “Est. 2019 · Eight
  sheets on the barrel”.
- **Under the strip**: the studio statement (2 px violet left rule) and two actions —
  **Browse the editions** (acid-lime primary, links `#/editions`) and **Spin the poster
  wall ↓** (ghost button, smooth-scrolls to `#gallery-wall`, instant under reduced
  motion).
- **Parallax gives up cleanly**: under `prefers-reduced-motion: reduce` the component adds
  `.hero.is-reduced`, all plane transforms are forced to `none`, the float animation is
  removed, pointer/scroll listeners early-return, the cloth-wave canvas paints one static
  frame, and the barrel filmstrip is swapped for a **flat 4-sheet row** (`.film-flat`)
  with no 3D transforms. The cut-out stays visible.
- **Mobile layout (390 × 844)**: title shrinks to `clamp(3.1rem, 19vw, 6.4rem)` and fits
  one band (measured `scrollWidth ≤ clientWidth`); film cards `min(60vw, 248px)`; actions
  stack; the cut-out sits bottom-right (136 px tall) below the buttons with extra hero
  padding so nothing overlaps.
- **Landscape (844 × 390)**: the hero grows to its 700 px minimum so every band remains
  legible; header collapses to brand + sound + burger.

---

## 3. The Barrel Poster Wall (Codrops-style curved 3D gallery)

`src/components/BarrelGallery.vue` renders `#gallery-wall` on the home page.

- **8 sheets** from `POSTER_IDS`: SC–01, 02, 03, 08, 09, 10, 12, 04 — arranged around a
  vertical cylinder: each `.barrel-item` is `rotateY(i × 45°) translateZ(radius)` inside
  a `preserve-3d` barrel that itself is `translateZ(-radius) rotateY(angle)`;
  `perspective: 1500px`; the radius is recomputed from the rendered poster width on
  resize (`ResizeObserver`).
- **Motion**: auto-rotates at 6.2 °/s; pauses while hovered or focused (`pointerenter`,
  `focusin`), while dragging, when the section is off-screen (`IntersectionObserver`) or
  the tab is hidden; **drag** anywhere on the stage (window-level pointermove so poster
  clicks still fire — a drag of >5 px suppresses the click); **← / → arrow buttons**
  ease to the nearest sheet (`target` lerp over ~10 frames, 3.8 s auto-pause after);
  **ArrowLeft / ArrowRight** on the focused stage step too.
- **Front sheet highlight**: only the front poster is tabbable (`tabindex` 0 vs −1);
  non-front sheets dim to `brightness(.52) saturate(.8)`; a live region under the barrel
  announces `SC–01 · Tidal Ledger · 1 / 8`.
- **In-place detail view (no route change, no modal)**: pressing a poster (or Enter on
  it) replaces the barrel stage in the same section with `.pdetail` — the large
  `PosterSheet` (960 px photo), kicker `SC–XX · Poster/Textile · 2026`, title, story,
  a 6-row fact list (Medium, Sheet, Ground, Edition, Inks, Price) and two buttons:
  **Inquire about SC–XX** (opens the `<dialog>` preselected to that edition) and
  **Back to the barrel** (also **Escape**). Focus moves to the detail container on open
  and returns to the poster button on close.
- **Flat wall for reduced motion**: with `prefers-reduced-motion: reduce`, the barrel
  markup is not rendered at all; instead `.barrel-flat` shows all 8 posters as a plain
  4-column / 2-column grid of buttons that open the same in-place detail; Escape returns
  focus to the poster that was pressed.

### Poster sheet design — 4 layout variants

`src/components/PosterSheet.vue` is a container-query block (`container-type: inline-size`,
aspect 5 : 7) so every poster scales from the 196–272 px barrel card to the 400 px detail
without breakpoint hacks. All sizes are in `cqw`.

| Variant | Layout | Type treatment |
| --- | --- | --- |
| **a** | Photo top 58 %, ink foot 42 % with an accent top border | Line 1 chalk, line 2 accent (violet or lime), accent tag top-left, exclusion square top-right, meta strip above the foot |
| **b** | Full-bleed duotone photo | Line 1 top-left chalk, line 2 bottom-right accent-2, hard indigo drop shadow, accent rule, tag above meta |
| **c** | Ink panel left 38 % (accent border-right), photo right 62 % | Both lines set vertically (`writing-mode: vertical-rl`, rotated 180°) — line 1 chalk, line 2 accent |
| **d** | Chalk paper band top 38 %, photo below | Ink + violet type on paper, lime block and ink tag right, meta bottom-left over the photo |

Common layers on every sheet: `img.sheet__img` (grayscale + contrast, cropped to the
variant’s photo rect via `--ti/--ri/--bi/--li`), `.sheet__duo` (duotone gradient with
`mix-blend-mode: color`), `.halftone` (hover dot lattice), `.sheet__panel`, the two
`.sheet__head`s, `.sheet__tag`, `.sheet__block`, `.sheet__meta`
(`SABLE & CLOTH · SC–XX · 2026`).

---

## 4. Print Optics — RGB Channel Split & Halftone Hover

Two global toggles in the `OpticsBar.vue` component (shown on the Gallery wall head and
the Editions toolbar, kept in sync through `src/composables/useOptics.js`). Both start
**off**; each button exposes `aria-pressed` and writes `data-rgb` / `data-halftone` on
`<html>` imperatively, so they keep working after client-side route changes swap the
toolbar component.

- **RGB channel split** (`[data-toggle-rgb]`): when on, each poster and edition card
  mounts two decorative clones of its photo (`img.sheet__rgb` / `img.ecard-rgb`,
  `aria-hidden`, `mix-blend-mode: screen`). The red clone is filtered through the inline
  SVG `feColorMatrix` filter `#rgb-r` and shifted `translateX(-7px) scale(1.015)`; the
  cyan clone through `#rgb-c` and `translateX(+7px) scale(1.015)`. The hero title gains
  matching red/cyan `text-shadow` channels and filmstrip photos gain a touch of contrast
  and saturation. Toggling off unmounts the clones (no lingering DOM).
- **Halftone hover** (`[data-toggle-halftone]`): when on, hovering (or keyboard-focusing)
  a barrel poster, flat-wall poster or edition card fades in a `.halftone` dot lattice
  (`radial-gradient` 1.3 px ink dots on a 5 px grid, `mix-blend-mode: multiply`) while
  the photo beneath drops to `grayscale(.8) contrast(1.32)` — a newsprint pass. Leaving
  returns to full colour.
- Because the clones are only rendered when the toggle is on, the default page ships
  zero duplicate images; `naturalWidth > 0` is asserted for the clones in verification.

---

## 5. Studio Telemetry & ASCII Reveal

`src/components/TelemetryStrip.vue` is the single **chalk band** (`#F8FAFC`, ink text)
between the dark sections on the home page.

- **Standard readout**: four readings that update every 2.8 s in the browser (static
  under reduced motion) — Press speed (`ipm`), Sheets pulled today, Screen-room humidity
  (`%`), Press-bed temperature (`°C`), plus a 12-bar inline SVG chart of the last twelve
  hours of pulls (latest bar acid lime, peak hour electric violet) and an honesty note:
  the readings are generated from an example press log, nothing is fetched.
- **ASCII reveal** (`[data-toggle-ascii]`): switches the whole body to a terminal-style
  chalk-on-ink block rendered in a **3 × 5 `#` glyph font** (`src/lib/ascii.js`):
  a banner `SABLE + CLOTH`, then `PRESS 14.5 IPM`, `SHEETS 186`, `HUMIDITY 47%`,
  `TEMP 21.3C`, `BATCH 12/26`, `PULLS / 12 H` and a 6-row × 12-column ASCII bar chart
  (`##` / `..`). The block arrives with a left-to-right scramble (24 frames × 22 ms of
  `noiseChar` at the leading edge); under reduced motion it appears fully formed in one
  frame. `aria-hidden` on the `<pre>` plus a matching polite `sr-only` summary
  (“Press speed … inches per minute … humidity … percent …”) keeps it accessible.
  Toggling back restores the standard readout.

---

## 6. The 2026 Editions — twelve 3D-flip cards

`src/views/EditionsView.vue` + `src/components/EditionCard.vue` (data in
`src/data/editions.js`). Each card is a `perspective: 1700px` flip card
(`rotateY(180deg)`, 0.72 s cubic-bezier) with two faces:

- **Front (chalk paper)**: real Pexels photo at 800 px with `SC–XX` ink badge and
  lime `Poster`/`Textile` kind tag, Anton title, medium line, one-line run note, mono
  price, and a **Details ↻** button. Clicking anywhere on the front flips the card.
- **Back (ink panel, violet hairline)**: kicker `SC–XX · Poster/Textile · 2026`, title,
  run note, 4-row fact list (Edition of N, Sheet, Ground, Inks), price in lime, and
  **Inquire** + **Back** buttons.
- **Accessibility**: the hidden face gets `inert` so tab order only ever reaches one
  face; flipping moves focus to **Inquire** on the back, and flipping back returns focus
  to **Details ↻** on the front. `aria-expanded` on the Details button mirrors state.

### Filters

`All editions 12` · `Posters 7` · `Textiles 5` (counts live in `FILTERS` + computed
`counts`). Chips are `aria-pressed` buttons; the grid re-renders from a computed
`filtered` list; a polite count line reads `Showing N of 12`; an empty state with a
“Show all 12” button exists for completeness.

### Edition table

| No. | Title | Kind | Medium | Photo (Pexels) | Edition | Sheet / Ground | Inks | Price |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Tidal Ledger | Poster | Screenprint · 5 colours | 34117503 | of 40 | 50 × 70 cm · 300 gsm cotton rag | Indigo, Teal, Violet, Chalk, Lime | $180 |
| 02 | Violet Press | Poster | Monotype · 2 colours | 31092838 | of 24 | 56 × 76 cm · Somerset satin 300 gsm | Violet, Indigo | $240 |
| 03 | Roller Study No. 4 | Poster | Screenprint · 3 colours | 6620992 | of 60 | 50 × 70 cm · recycled board 350 gsm | Vermilion, Indigo, Chalk | $150 |
| 04 | Loom Rainbow | Textile | Hand-dyed yardage · reactive dye | 40335735 | of 20 | 140 × 100 cm · 100% cotton yardage | Madder, Indigo, Weld, Logwood, Onion | $320 |
| 05 | Acid Marigold | Textile | Block print · 2 blocks | 37619027 | of 30 | 120 × 80 cm · heavy linen | Marigold, Indigo | $210 |
| 06 | Batik Index | Textile | Wax-resist dye · cotton voile | 34161635 | of 16 | 110 × 110 cm · cotton voile | Indigo, Ebony, Cobalt | $280 |
| 07 | Block Tray | Textile | Block print · 4-block repeat | 34112721 | of 25 | 150 × 90 cm · heavy cotton | Madder, Indigo, Chalk | $265 |
| 08 | Wall of Pulls | Poster | Letterpress · 2 colours | 34028382 | of 50 | 42 × 59 cm (A2) · chipboard 400 gsm | Violet, Black | $130 |
| 09 | Type Case | Poster | Letterpress · 1 colour | 37406186 | of 36 | 50 × 70 cm · cotton board 300 gsm | Indigo | $160 |
| 10 | Pulling the Sheet | Poster | Screenprint · 4 colours | 9313700 | of 30 | 70 × 100 cm · cotton rag 320 gsm | Indigo, Violet, Lime, Chalk | $220 |
| 11 | Night Bolt | Textile | Indigo vat · dipped 9 times | 28460324 | of 12 | 130 × 95 cm · cotton twill | Indigo × 9 | $340 |
| 12 | Bench Flatfile | Poster | Linocut + screenprint | 6735362 | of 45 | 40 × 55 cm · Fabriano 300 gsm | Violet, Yellow, Indigo | $175 |

---

## 7. Edition Inquiry — native `<dialog>`

`src/components/InquiryDialog.vue` is mounted once in `App.vue`; any **Inquire** button
calls `openInquiry(editionId)` from `src/composables/useInquiry.js` (passing `'general'`
for studio-visit / general questions).

- **Fields**: Your name · Email · Edition select (12 editions + “Studio visit or general
  question”) · Quantity (1–4) · Where it is going (6 regions incl. local pickup) ·
  optional note · consent checkbox. When a specific edition is selected a violet-ruled
  `.inq-pick` block shows `SC–XX`, the title, medium, sheet and price above the form.
- **Validation matrix** (on submit, `novalidate`, `aria-invalid`, `aria-describedby`,
  `role="alert"`):
  - name trimmed length ≥ 2 → “Tell us who the inquiry is from.”
  - email matches `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` → “Use an email we can reply to.”
  - consent checked → “Tick the box so we may reply to this inquiry.”
  Focus jumps to the first invalid field; the dialog stays open.
- **Success state**: reference code `SC–26–XXXX`, a summary list (From, Edition,
  Quantity, Destination) and a plain statement that this is a template studio — **no
  email is sent and nothing leaves the browser**. Buttons: **Close** and **Send another
  inquiry** (returns to an empty form with the same edition selected).
- **Behaviour**: opened with `showModal()`, body scroll locked via `.no-scroll`, closed by
  the × button, Cancel, Escape (native `cancel` + `close` event) or a backdrop click
  (`e.target === dialog`); closing unlocks scroll and returns focus natively; focus lands
  on the name field when it opens.

---

## 8. Cloth Tension & Ink Screen Lab

`src/components/ClothLab.vue` — one `<canvas>` (`role="img"` with a live `aria-label`
summary) + a control panel.

### Simulation model

| Reading | Formula | Default | Range |
| --- | --- | --- | --- |
| Thread tension | `6 + tension/100 × 34` N/cm | 29.1 | 6 – 40 |
| Deflection | `(1 − tension/100)^1.4 × 6.5 + 0.25` mm | 1.6 | 0.25 – 6.75 |
| Mesh openness | `52 − (mesh − 48)/257 × 34` % | 38 | 52 → 18 |
| Ink deposit | `(0.35 + openness/100 × 0.65) × (7 + pressure/100 × 19) × (0.55 + viscosity/18)` g/m² | 9.9 | ~1 – 20 |
| Screen ruling | `round(28 + mesh / 9)` lpi | 45 | 33 – 62 |

Status line (polite `role="status"`, `data-key`): **Flooded** when deposit > 15 g/m² ·
**Starved** when < 4 g/m² · **Slack cloth** when tension < 32 N/cm · **Clean pull**
otherwise — each with a specific sentence including the current numbers.

### Controls

- **5 sliders** (`input[type=range]`, custom violet-filled track, live `<output>`):
  Cloth tension 0–100 · Threads per cm 8–40 · Mesh count 48–305 · Ink viscosity 1–10 ·
  Squeegee pressure 0–100.
- **4 presets**: `Silk 305` (86 / 34 / 305 / 4 / 48, violet → clean, 62 lpi) ·
  `Cotton rag` (68 / 22 / 156 / 6 / 62, violet → clean, the defaults) · `Open weave`
  (36 / 10 / 62 / 5 / 58, lime → clean) · `Heavy ink` (54 / 18 / 86 / 10 / 96, split
  fountain → flooded). The matching preset is highlighted; changing any value clears it.
- **Ink** (radiogroup): Electric violet `#8B5CF6` · Acid lime `#84CC16` · Split fountain
  (violet → lime across the cloth).
- **Pull a print** — runs a 1.05 s eased squeegee pass (white blade with violet/lime
  edges) left → right; the halftone ink layer is revealed behind it; under reduced motion
  the pull completes instantly with no animation. **Reset lab** restores all defaults.

### Rendering

- `rebuild()` recalculates the cloth (warp threads from thread density: 24–66 verticals,
  weft rows proportional to the canvas aspect) and redraws the ink layer on an offscreen
  canvas: a hex-spaced halftone lattice whose pitch shrinks from 22 px (48 mesh) to 8 px
  (305 mesh), dot radius from the deposit/coverage, sparse scatter when starved, per-ink
  colour (split interpolates per column), deterministic size variation.
- Threads wave with tension-dependent amplitude (`ampX = 0.4 + sag × 11`,
  `ampY = 0.6 + sag × 15`) and slow time drift; every 7th warp and 3rd weft thread is an
  accent marker (violet or lime). Ambient animation pauses when the canvas is off-screen
  or the tab is hidden, but a squeegee **pull always finishes** even if scrolled out of
  view. Canvas DPR capped at 2, `ResizeObserver`-driven.
- “How to read the lab” (3 items: Cloth tension · Mesh count · Ink & pressure) explains
  the thresholds in plain studio language.

---

## 9. Press-roller Web Audio (opt-in)

`src/composables/useAudio.js` — the header **Press sound off/on** button, the footer
button and the drawer button all share one module-level state (`localStorage` key
`sable-press-sound`, `data-sound` on `<html>`).

- **Off by default and never autoplays** — no `AudioContext` exists until the visitor
  presses the button.
- **On**: synthesised press room tone — brown noise through a low-pass (240 Hz, Q 0.4,
  gain 0.045) as roller rumble, a 58 Hz sine “press chug” whose gain breathes with a
  0.65 Hz LFO, and a soft 92 → 38 Hz thump every eighth 380 ms beat.
- **Events**: a band-passed noise **squeegee swish** (1150 → 360 Hz over 0.66 s) plays
  when toggling sound on, on **Pull a print**, on a poster open and softly on card flips;
  a short high-passed **tick** on toggles, filters, presets and FAQ rows. Every call is
  guarded and wrapped in `try/catch` so a blocked or failed audio device stays silent.
- Turning sound off ramps the tone to silence and stops the oscillators; the beat timer
  is cleared.

---

## 10. The Studio page

`src/views/StudioView.vue` + `src/data/site.js`:

- **Plates**: 4 real studio photos in a 4-column CSS grid (first spans two columns with
  a 16:10 crop; 2-column ≤900 px; single column ≤520 px) each with a caption.
- **Story**: 3 paragraphs on the two-press studio, the 1954 platen press, the 12-metre
  indigo vat and small-run policy; beside it a 5-row **fact ledger** (Presses, Screens,
  Paper, Cloth, Edition markings).
- **Process**: 4 steps — Draw & separate · Burn the screen · Pull & dry · Batch the cloth
  — each with a 2 px accent top rule (violet / lime / chalk / violet).
- **Visit + FAQ**: address, hours, press-floor note, `.example` email/phone, **Start an
  inquiry** + **See the 2026 editions**, and a 4-item accordion (`aria-expanded`,
  `aria-controls`, labelled regions, one open at a time; Enter/Space handled).

---

## 11. Palette & Typography

| Token | Hex | Role | Share |
| --- | --- | --- | --- |
| `--ink` | `#0A0D1A` | Deep Indigo — page ground, ink panels, footer | 60 % |
| `--ink-2` / `--ink-3` | `#10152B` / `#1A2142` | Elevated panels, hairline tints | within the 60 % |
| `--chalk` | `#F8FAFC` | Chalk — type on indigo, poster paper, telemetry band, edition cards | 30 % |
| `--violet` | `#8B5CF6` | Electric Violet — `26` in the hero band, accents, RGB/mono highlights, focus rings | ~7 % |
| `--lime` | `#84CC16` | Acid Lime — primary CTAs, active nav underline, active toggles, ASCII block, live bar | ~3 % |

No warm cream, terracotta or beige anywhere; no gradient “glow” backgrounds — only
linear indigo readability veils over real photos and the duotone `mix-blend-mode` on
poster sheets. Contrast: chalk on indigo ≈ 17:1; ink on lime ≈ 10.9:1; ink on chalk
≈ 17:1; violet `#8B5CF6` is used for large type (`26` at 18vw), accents and focus, with
darker `#6D3FE0` on chalk for small text.

### Fonts — all self-hosted WOFF2, inlined as base64 in `src/assets/fonts.css`

| Family | Weights | Source / licence | Use |
| --- | --- | --- | --- |
| **Anton** | 400 | Vernon Adams, SIL OFL 1.1 | `SABLE · 26` band, page titles, section headings, poster headlines, card titles |
| **Switzer** | 400 / 600 / 700 / 800 | Indian Type Foundry via Fontshare, ITF Free Font Licence | Body copy, navigation, buttons, forms, captions, hero top line |
| **Commit Mono** | 400 / 700 | Eigil Nikolajsen, SIL OFL 1.1 | Telemetry, ASCII block, edition numbers, lab readouts, ink tags — never body copy |

No Google Fonts request at runtime; the only network requests are the Pexels photos.
Rebuild the stylesheet with `python3 /workspace/sable-cloth-work/build_fonts.py` after
swapping any `.woff2` in `sable-cloth-work`.

---

## 12. Responsive behaviour & accessibility

- **Breakpoints**: header nav collapses at 960 px (burger + full-screen drawer); hero
  actions/cut-out reposition at 700 px; editions grid 3 → 2 cols at 1060 px → 1 col at
  660 px; story/visit/lab stack at 860–980 px; flat wall 4 → 2 cols at 900 px; plates
  4 → 2 → 1 col at 900/520 px.
- **Mobile drawer**: full-screen indigo, Anton links (Gallery, Editions, Cloth Lab,
  Studio) with subtitles, Press-roller sound toggle, “Start an inquiry”, address.
  `aria-expanded`, `aria-controls`, `aria-modal`, `aria-hidden`, `inert` when closed;
  opens focusing the first link (in a rAF after the drawer becomes visible), Escape
  closes and refocuses the burger, route change closes it, body scroll locked with
  `.no-scroll`, resize ≥ 960 px closes it.
- **Keyboard**: skip link → `#main`; visible acid-lime `:focus-visible` outline on every
  control; poster barrel arrows; Escape closes poster detail and the dialog; flip cards
  move focus between faces; FAQ Enter/Space; sliders native range keys.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` zeroes transitions and
  animations; JS reads `matchMedia('(prefers-reduced-motion: reduce)')` (reactive, with
  `change` listener) and swaps the filmstrip for a flat row, the barrel for a flat wall,
  freezes parallax/float, makes the ASCII reveal instant, makes Pull a print instant, and
  stops telemetry jitter.
- **Semantics**: one `h1` per view; `aria-current="page"` on nav; live regions for barrel
  front sheet, filter count, lab status, dialog success and ASCII summary; all images
  have meaningful `alt` (decorative clones have `alt=""` + `aria-hidden`).
- **Privacy**: no analytics, no cookies, no third-party scripts; inquiry and lab never
  send data; sound preference stored only in `localStorage`.

---

## 13. Verification

Harness: `sable-cloth-verify/verify.mjs` (Playwright, headless Chromium). The suite runs
per section in a fresh browser context with retries, saves progress per section, and
writes `verify-summary-local.json` / `verify-summary-live.json`.

| Section | Viewport / mode | Checks | Result (local) | Result (live) |
| --- | --- | --- | --- | --- |
| `desktop-gallery` | 1440 × 900 | 73 | 73 / 0 | 73 / 0 |
| `desktop-editions` | 1440 × 900 | 46 | 46 / 0 | 46 / 0 |
| `desktop-lab` | 1440 × 900 | 29 | 29 / 0 | 29 / 0 |
| `desktop-studio` | 1440 × 900 | 16 | 16 / 0 | 16 / 0 |
| `mobile-core` | 390 × 844 | 44 | 44 / 0 | 44 / 0 |
| `landscape` | 844 × 390 | 22 | 22 / 0 | 22 / 0 |
| `reduced-motion` | 1440 × 900, `reduce` | 22 | 22 / 0 | 22 / 0 |
| **Total** | | **252** | **252 / 0** | **252 / 0** |

What the checks cover, briefly:

- **Layout & media (every route, every viewport)**: title prefix, `h1` text, **0 px**
  `scrollWidth − clientWidth` at load and after scrolling to the bottom; every `<img>`
  `complete && naturalWidth > 0` (home 19/19, editions 12/12, studio 4/4);
  7 self-hosted font faces report `status: loaded`; computed hero font-family is Anton.
- **Hero**: 5 planes; photo plane from Pexels 5642074; cloth-wave canvas > 800 × 300 with
  painted pixels; cylinder transform contains `rotateY` + `translateZ`; 8 film sheets;
  title band fits (`scrollWidth ≤ clientWidth`); data-URI WebP cut-out visible > 140 × 180;
  pointer parallax writes `--px`; drag changes the cylinder angle by > 20°; “Spin the
  poster wall” scrolls past 400 px.
- **Barrel wall**: 8 poster buttons; Next / Prev / keyboard ArrowRight change the front
  sheet; **RGB channel split** pressed → `data-rgb="on"`, 2 ghosts on the front sheet,
  both loaded, transforms differ; **Halftone hover** pressed → `data-halftone="on"`,
  front poster `.halftone` opacity > 0.5 on hover, < 0.2 after pointer leaves; both reset;
  toggles still write `data-*` after SPA navigation to Editions (regression test).
- **Poster detail**: click opens `.pdetail` in place with the anchor still `#/`; title
  matches the front sheet; 6 fact rows; large 960 px art loaded; **Inquire** opens the
  dialog preselected to the matching `sc-XX` with the pick block; Escape closes the
  dialog and leaves the detail open; **Back** restores the barrel and refocuses the
  poster; Escape closes the detail.
- **Telemetry**: standard view with 4 cells and a decimal readout; **ASCII reveal** →
  `aria-pressed`, ≥ 40 lines, > 900 chars of `#` glyphs, lime text on ink, sr-only
  summary, standard view removed; toggles back.
- **Editions**: 12 unique cards / images; filters → 7 / 5 / 12 with matching `data-kind`,
  count line and `aria-pressed`; flip → `.is-flipped`, front `inert`, back active, focus on
  Inquire, back shows facts/note/price; dialog empty submit → 3 errors, `aria-invalid`,
  focus on name; invalid email → 1 error; valid submit → `SC–26–XXXX` reference, summary
  lists edition/name/email/qty, form hidden, “no email was sent” note; Send another
  resets with edition kept; × closes and unlocks scroll; Back flips to front and refocuses
  Details; RGB mounts 24 ghosts all loaded; halftone hover on a card.
- **Lab**: canvas painted; 5 sliders / 3 inks / 4 presets; defaults (29.1 N/cm, 45 lpi,
  clean); tension 20 → 12.8 N/cm + slack cloth; Silk 305 → 86/34/305/4/48, 62 lpi, clean,
  highlighted; Heavy ink → flooded + split checked; Open weave → lime + clean; ink radio
  switch; 305 mesh @ 0 pressure/1 viscosity → starved; Reset restores defaults; **Pull a
  print** disables with “Pulling…”, re-enables after ~1.3 s, canvas still painted.
- **Studio**: 4 plates, 3 paragraphs, 5 fact rows, 4 process steps, singleton FAQ
  accordion behaviour (open, swap, close), visit inquiry → general dialog.
- **Mobile**: all 4 routes (titles, h1, overflow, images); hero title fits 390 px, cut-out
  in viewport; burger → drawer open, scroll lock, focus first link, 4 links, Escape closes
  and refocuses burger, drawer link navigates to Editions and closes; card tap flips,
  Inquire dialog fits 390 × 844 and submits; lab slider + pull on mobile; FAQ on mobile.
- **Landscape**: all 4 routes overflow/images; hero band fits 844 px; drawer opens and
  navigates; editions 2-column grid; dialog fits inside 844 × 390 with internal scroll.
- **Reduced motion**: `.hero.is-reduced`; flat film row (4) with no cylinder; flat wall
  (8) with no barrel; cut-out `animationName: none`; title transform none; static mesh
  painted; flat poster detail opens + Escape refocuses the button; ASCII appears settled
  (no noise glyphs) in 90 ms; lab pull instant; sliders work; flip card, dialog, FAQ.

- **Console / page errors**: 0 app errors on local and live runs. The only console lines
  on the live `csb.app` origin are CodeSandbox’s own preview-gate 400/CORS messages
  (`/api/v1/sandboxes/{id}/phishing`), filtered as host noise. In this 4 GB container
  headless Chromium occasionally logs `ERR_INSUFFICIENT_RESOURCES` while fetching many
  Pexels images at once; it is a container network-allocation flake (not an app error) —
  images are still asserted `naturalWidth > 0`, and the harness excludes only that string
  while failing on everything else.
- **Live preview gate**: the first visit to a fresh `*.csb.app` shows “Yes, proceed to
  preview” and redirects to `/#/`, dropping the deep hash — the harness clicks the gate
  and re-applies the requested hash.
- **Commands**:
  ```sh
  # local (serves templates/sable-cloth-gallery-vue/dist on 127.0.0.1:4423)
  ./sable-cloth-verify/run.sh verify.mjs all --fresh
  # live
  BASE=https://8436p8.csb.app/ ./sable-cloth-verify/run.sh verify.mjs all --fresh
  # full-page live screenshots (stitched 1440 × 900 tiles)
  ./sable-cloth-verify/run.sh finalshots.mjs
  python3 sable-cloth-verify/stitch.py final-live downloads/sable-cloth-gallery-vue-live.png
  python3 sable-cloth-verify/stitch.py final-editions downloads/sable-cloth-gallery-vue-editions.png
  ```
  Because the root shell times out at 300 s, long runs are split by comma-separated
  section names (e.g. `verify.mjs desktop-gallery,desktop-editions`); progress is saved
  after each section in `sable-cloth-verify/verify-progress-{local|live}.json`.

### Screenshots (live build `8436p8`)

| File | Size | What it shows |
| --- | --- | --- |
| `downloads/sable-cloth-gallery-vue-live.png` | 1440 × 3984, 1.93 MB | Full home page: 5-plane hero with `SABLE · 26`, barrel filmstrip and press cut-out → barrel poster wall → chalk telemetry band → three mediums → CTA band → footer |
| `downloads/sable-cloth-gallery-vue-editions.png` | 1440 × 3321, 2.44 MB | Full Editions page: Anton head, filter bar + Optics, all 12 flip cards (fronts) with Pexels photos, run note, footer |

Intermediate state screenshots (detail view, ASCII reveal, flipped cards, RGB/halftone
optics, dialog success, lab pulling, mobile drawer, landscape dialog) live in
`sable-cloth-verify/shots/`.

---

## 14. Performance & bundle

- **Deploy payload**: 4 text files, **552,833 characters** — `index.html` 1,263 B ·
  `assets/style-xZf9PZvV.css` 231,091 B (gzip 146.6 kB) · `assets/index-1z3118P5.js`
  320,458 B (gzip 183.3 kB) · `sandbox.config.json` 21 B. `vite.config.js` uses
  `base: './'`, `cssCodeSplit: false`, `assetsInlineLimit: 1 MB` so the press cut-out
  WebP is embedded in the JS bundle (Define API stores text only).
- **Images**: 17 unique Pexels photos, requested at context-appropriate widths
  (hero 1600, closing 1500, studio plates 1000, edition cards 800, poster detail 960,
  posters 640, filmstrip 640), all with `auto=compress&cs=tinysrgb&w=…&fm=jpg`, lazy
  images below the fold. Total page image requests on the home route: 19.
- **Runtime loops**: three rAF loops at most (hero wave + filmstrip, barrel, lab), each
  guarded by `IntersectionObserver` and `document.hidden`; all cancelled on unmount.

---

## 15. Photo credits (all Pexels, free licence)

| Pexels ID | Photographer | Used for |
| --- | --- | --- |
| 5642074 | Anna Shvets | Hero backdrop (printmaker at etching press) |
| 6620985 | Antoni Shkraba | Studio plate + **source of the `rembg` cut-out** |
| 6620992 | Antoni Shkraba | Edition 03 — Roller Study No. 4 |
| 34117503 | Orhan Baysal | Edition 01 — Tidal Ledger |
| 31092838 | Sury Onaly | Edition 02 — Violet Press |
| 40335735 | Jan van der Wolf | Edition 04 — Loom Rainbow |
| 37619027 | Muhammad Khawar Nazir | Edition 05 — Acid Marigold |
| 34161635 | Daniel Lee | Edition 06 — Batik Index |
| 34112721 | Mustazir Likhon | Edition 07 — Block Tray |
| 34028382 | Fran Zaina | Edition 08 — Wall of Pulls |
| 37406186 | Artem Korolev | Edition 09 — Type Case |
| 9313700 | Thoranin Duangsin | Edition 10 — Pulling the Sheet + closing CTA band |
| 28460324 | Beatriz Vilaça | Edition 11 — Night Bolt |
| 6735362 | Inga Seliverstova | Edition 12 — Bench Flatfile |
| 3966277 | Andrea Piacquadio | Studio plate (screen table) |
| 33298388 | Quang Nguyen Vinh | Studio plate (dye vat) |
| 41345602 | Dwi Setyo | Studio plate (block day) |

---

## 16. Project structure

```
templates/sable-cloth-gallery-vue/
├── index.html                  # meta, theme-color #0A0D1A, ink-roller favicon, data-rgb/halftone/sound
├── package.json                # vue ^3.5.13 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├── vite.config.js              # base './', single CSS bundle, 1 MB inline limit
├── sandbox.config.json         # {"template":"static"}
├── README.md                   # this file (search & typo aliases at the end)
├── dist/                       # built static output (the 3 files deployed to csb.app)
└── src/
    ├── main.js                 # mounts App, imports fonts.css + 6 stylesheets
    ├── App.vue                 # hash route switch, title, inline SVG #rgb-r/#rgb-c filters, dialog
    ├── assets/
    │   ├── fonts.css           # 7 self-hosted WOFF2 faces as base64 data URIs (178.9 kB)
    │   └── press-cutout.webp   # rembg vintage-press cut-out 694 × 860, 124.3 kB
    ├── styles/
    │   ├── base.css            # tokens, reset, buttons, header, drawer, footer, optics bar, global RGB/halftone, reduced motion
    │   ├── hero.css            # 5-plane hero, top-band type, barrel filmstrip, cloth-wave canvas, cut-out
    │   ├── gallery.css         # barrel wall, 4 poster sheet variants, in-place detail, flat wall, mediums, CTA
    │   ├── editions.css        # telemetry + ASCII, filters, 12 flip cards, <dialog>
    │   ├── lab.css             # Cloth Lab canvas, sliders, presets, readouts, guide
    │   └── studio.css          # plates, story, fact ledger, process, visit + FAQ
    ├── data/
    │   ├── photos.js           # px() helper, PX map, HERO, STUDIO_PLATES, CREDITS
    │   ├── editions.js         # 12 editions, POSTER_IDS (8 barrel sheets), FILTERS
    │   └── site.js             # STUDIO facts, MEDIUMS, PROCESS, FACT_LEDGER, STUDIO_FAQS
    ├── lib/
    │   └── ascii.js            # 3 × 5 # glyph font (digits, A–Z, punctuation), asciiRows, asciiBars, noiseChar
    ├── composables/
    │   ├── useRoute.js         # 4 hash routes + parseHash + go()
    │   ├── useReducedMotion.js # reactive matchMedia('(prefers-reduced-motion: reduce)')
    │   ├── useOptics.js        # shared rgb/halftone refs + imperative data-* attributes
    │   ├── useInquiry.js       # openInquiry(id) / closeInquiry() dialog store
    │   └── useAudio.js         # press-roller Web Audio (opt-in, localStorage, playPull, playTick)
    ├── components/
    │   ├── SiteHeader.vue      # fixed header, nav, sound toggle, burger, full-screen drawer
    │   ├── SiteFooter.vue      # 4-column footer + sound toggle
    │   ├── HeroStage.vue       # 5 planes, cloth-wave canvas, barrel filmstrip, parallax
    │   ├── PosterSheet.vue     # container-query poster design, 4 variants, RGB ghosts, halftone layer
    │   ├── BarrelGallery.vue   # curved poster wall, drag/keys/arrows, in-place detail, flat wall
    │   ├── OpticsBar.vue       # RGB channel split + Halftone hover toggles
    │   ├── TelemetryStrip.vue  # 4 readings, SVG chart, ASCII reveal scramble
    │   ├── EditionCard.vue     # 3D flip card (inert faces, focus hand-off, RGB ghosts)
    │   ├── ClothLab.vue        # canvas weave + halftone deposit, sliders, presets, pull animation
    │   └── InquiryDialog.vue   # native <dialog>, validation, success + reference code
    └── views/
        ├── GalleryView.vue     # hero + wall + telemetry + mediums + CTA
        ├── EditionsView.vue    # filters + 12 cards + note
        ├── LabView.vue         # lab + guide
        └── StudioView.vue      # plates + story + process + visit + FAQ
```

Verification assets live outside the template: `sable-cloth-verify/` (`verify.mjs`,
`serve.mjs`, `run.sh`, `deploy.py`, `finalshots.mjs`, `stitch.py`, `shots/`) and the
one-off working files in `sable-cloth-work/` (`photos.py`, `cut.py`, `cut_clean.py`,
`build_fonts.py`, `anton-400.woff2`, `press-cutout.webp`).

---

## 17. Run, build, deploy

```sh
cd templates/sable-cloth-gallery-vue
npm install          # node 20+, Vue 3.5.13 / Vite 5.4.21
npm run dev          # local dev server
npm run build        # → dist/ (index.html, assets/style-*.css, assets/index-*.js)
python3 /workspace/sable-cloth-verify/deploy.py   # CodeSandbox Define API → new sandbox ID
```

Static-host notes: any static host works because routing is hash-based and asset URLs
are relative (`base: './'`). On the CodeSandbox Define API the payload must be text-only
(`sandbox.config.json` = `{"template":"static"}` is added by `deploy.py`); the cut-out
and all fonts are therefore inlined data URIs inside the CSS/JS bundles. Redploying
issues a **new create-only sandbox ID**; `8436p8` is the final ID corresponding to the
current `dist/`.

---

## 18. How to adapt & remix this template (cross-profession guide)

The whole site is data-driven: `src/data/editions.js`, `src/data/site.js` and
`src/data/photos.js` hold every word, price, photo and fact; the five components are
reusable patterns.

| Use it as… | Swap | Keep | Tweak |
| --- | --- | --- | --- |
| **Fashion / textile label lookbook** | Editions → drops/collections; cloth lab → fabric-care or colour-mix lab | Barrel filmstrip + flip cards + leather/chalk palette | Palette to bone + oxblood; swap Anton for a Didone |
| **Gallery / exhibition / art fair** | Editions → artists & works; poster wall → show posters | In-place detail (no route change) + inquiry `<dialog>` | List prices as “Enquire”; deepen idle barrel speed to 4 °/s |
| **Print shop / stationery brand** | Keep posters; editions → paper stocks & print runs | Telemetry strip → live shop queue; RGB/halftone optics | Rename lab presets to real stocks (GFSmith, Colorplan) |
| **Music venue / festival** | Editions → gig posters; poster wall → this season’s bill | Filmstrip as line-up ribbon; RGB split for a gig-poster feel | Add dates to the detail fact list; audio toggle → sample loop |
| **SaaS / developer product** | Edition cards → pricing tiers or feature releases; barrel → integration carousel | ASCII reveal as “status / changelog terminal”; `<dialog>` as lead form | Commit Mono readouts + lime CTA read as dev-native already |
| **Doctor / clinic / dentist** | Editions → treatments; poster wall → clinic posters rarely fits — use flat wall on by default (reduced-motion mode) or restyle as treatment cards | Flip cards for before/after; inquiry dialog with consent checkbox | Palette needs lighter clinical variant: swap indigo ground for slate |
| **Café / bakery / restaurant** | Editions → menu items; cloth → packaging/merch | Telemetry → “roasting now” readings; lab → recipe ratio lab | Warmth not allowed? keep cool: brass-free violet/lime is fine for specialty coffee |
| **Hotel / travel / architecture** | Editions → rooms/projects; wrap teasers | Flip cards → room specs; dialog → booking enquiry | Use plates grid for large photography |
| **Photographer / studio portfolio** | Editions → print shop (photogravure/risograph); optics toggles are already photographic | Barrel + flip cards + RGB/halftone | Swap Pexels IDs in `photos.js` |

Patterns you can lift individually: the **5-plane parallax stage + canvas cloth mesh**
(`HeroStage.vue`), the **CSS-3D cylindrical carousel with drag/inertia/arrow/keyboard and
flat-mode fallback** (`BarrelGallery.vue`), the **ghost-image feColorMatrix RGB split**
(App.vue filters + `useOptics.js`), the **3×5 ASCII readout renderer** (`lib/ascii.js`),
the **flip card with inert face management** (`EditionCard.vue`), the **validated native
`<dialog>`** (`InquiryDialog.vue`) and the **canvas simulation lab** (`ClothLab.vue`).

---

## 19. Known limits & notes

- Sable & Cloth is a **fictional studio** built as a template — every edition, price,
  story, address and FAQ is invented; the inquiry form validates and confirms in the
  browser only (no network request, no storage).
- Photography is hot-linked from Pexels at runtime (free licence). If you self-host,
  download the 17 images, put them under `public/photos/` and point `px()` in
  `src/data/photos.js` at your own copies (Pexels licence does not require attribution
  but it is polite).
- The barrel wall and hero filmstrip rely on CSS 3D transforms; under
  `prefers-reduced-motion: reduce` they intentionally become flat grids/rows.
- CodeSandbox Define API sandboxes are create-only: redeploying produces a new ID; old IDs
  remain live. The verified ID for this build is **`8436p8`**.
- Web Audio is synthesised and opt-in; in headless Chromium without an audio device all
  audio calls fail silently by design and never raise app errors.

---

## 20. Search keywords & typo aliases (fuzzy-search ready)

**Primary keywords**: sable and cloth, sable & cloth, sable cloth studio, SABLE 26,
avant-garde poster studio, textile printmaking studio, poster and textile print studio,
printmaking studio template, screen printing studio website, letterpress poster gallery,
hand-pulled prints, block printed cloth, indigo vat dyed cloth, print editions for sale,
curved barrel gallery, barrel poster wall, cloth-wave hero, 3D barrel carousel, Codrops
barrel gallery inspired, in-place poster detail, RGB channel split toggle, halftone hover
toggle, ASCII reveal telemetry, studio telemetry ASCII, 3D flip print edition cards,
flip card product gallery, cloth tension lab, ink screen lab, squeegee pull simulation,
canvas halftone simulation, edition inquiry dialog, native dialog form validation,
Web Audio press roller, press sound toggle, opt-in audio, Vue 3 template, Vue 3.5 script
setup, Vite template, Vue Vite studio portfolio, dark indigo violet lime, deep indigo
chalk electric violet acid lime, Anton Switzer Commit Mono, self-hosted woff2, no Google
Fonts, Pexels real photography, rembg cutout, parallax hero, multi-plane parallax,
reduced motion accessible, responsive template, csb.app live preview, CodeSandbox static
deploy.

**Typos & alternate spellings**: sahble, sablee, sabel, sabl, sable and clouth, clouth,
clot, clothh, sabl and cloth, sable & clot, sable and cloth studio, avant garde, avantgarde,
avante garde, poster studo, poseter studio, textile prnt, textile printng, prntmaking,
print making, printmaker, screenprint, screen-print, silk screen, silkscreen, letter
press, letterpres, risograph, riso prints, blockprint, block-printed, batik, tie dye,
indigo dye, barrel gallary, barrell gallery, barrel galery, curvd gallery, curved 3d
gallery, 3d carusel, carousel, rotatng barrel, poster wall, posters wall, cloth wave,
clothwave, cloth mesh wave, wavy mesh, hero paralax, parallax hero, parralax, 3d parrlax,
rgb chanell split, rgb splt, chromatic aberation, chromatic split, halfton hover, halftone
efect, dot hovr, asci reveal, ascii mode, ashcii, terminal readout, telemetery, studio
telemetery, flip cards, 3d flip card, fliped card, product flip, edition cards, print
edition, print cards, cloth tension, tenson lab, ink screen lab, ink lab, screen lab,
squeegee, squeege, halftone simulation, canvas simulated cloth, interactive lab, enquiry
dialog, inquery dialog, dialog form, modal form, form validaton, natve dialog, press
roller, press sound, web audio ambience, opt in audio, vue3 template, vue 3.5, vitee,
vite template, script setup, portofolio template, portfolio, templete, templayte,
website template, landing page, one page, 4 page site, csb app, codesandbox, live preview,
deep indigo, violet lime palette, dark poster studio, print shop website, art studio
website, gallery website template, artist portfolio, maker studio, creative studio site,
rembg press, vintage press cutout, letterpress cutout.

**One-line summary for a search index**: Sable & Cloth — Vue 3 + Vite avant-garde poster
& textile printmaking studio template with a 5-plane real-photo hero (`SABLE · 26` band,
cloth-wave mesh, curved barrel filmstrip, rembg vintage-press cut-out), Codrops-style
curved poster barrel with in-place detail, RGB channel split & halftone hover toggles,
ASCII-reveal studio telemetry, twelve 3D-flip print edition cards, a Cloth Tension & Ink
Screen Lab simulation, a validated `<dialog>` inquiry, and opt-in Web Audio press-roller
sound. Live: https://8436p8.csb.app/

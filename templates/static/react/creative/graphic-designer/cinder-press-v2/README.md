# Cinder Press — Violet & Gunmetal Type Foundry (v2)

A **lean, visual-first redesign** of the early-December *Cinder Press* leftover (`templates/cinder-press/`, left untouched) — now a **violet & gunmetal type foundry and letterpress studio** on the second floor of Mabgate Mills, Leeds. Built with **React 18.3 + Vite 5.4**, ten real Pexels photographs, four self-hosted WOFF2 type families, an **asymmetric 5-tile bento mosaic hero with a 4-plane 3D parallax stage and a `rembg` brass letterpress block cutout**, a live violet type specimen tile, **six visual-first specimen plates** opened in a clean native `<dialog>` inspector, and a two-line studio footer. Zero info bloat.

> **Tagline:** Original typefaces cut in brass, set by hand and pressed in violet. *Cast in violet since 1968.*

| | |
|---|---|
| **Live preview** | **https://cn3qvk.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/cn3qvk |
| **Superseded first deploy** | https://d5fwq2.csb.app/ (same build before the hi-res 760 × 590 cutout was swapped in; create-only sandbox, kept live) |
| **Stack** | React 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7 · plain CSS (7 files, one bundled stylesheet) · zero runtime dependencies beyond React |
| **Routes** | Single lean page: `#top` hero → `#plates` specimen book → `#visit` (bento tile) → 2-line footer. Dialogs are native `<dialog>` top-layer modals (no router, no page bloat) |
| **Source folder** | `templates/cinder-press-v2/` |
| **Old v1 folder** | `templates/cinder-press/` — **not edited** (older master zips never break) |
| **Build** | `npm install && npm run build` → `dist/` (3 text files: `index.html`, one CSS, one JS; every photo, the cutout and all fonts are inlined as data URIs — deployed as `{"template":"static"}` via the CodeSandbox Define API) |
| **Verification harness** | `cinder-v2-verify/` — `verify.mjs` (311-check Playwright suite), `deploy.py`, `liveshot.mjs`, `stitch.py`, `serve.mjs`, `runv.sh` |
| **Final live check** | **311 / 311** checks across `1440×900`, `390×844`, `844×390`, and `prefers-reduced-motion` — **0 failed, 0 app errors, 0 px horizontal overflow, CLS = 0.000** |
| **Screenshots** | `downloads/cinder-press-v2-live.png` (1440 × 2476, full live page) · `downloads/cinder-press-v2-plates.png` (1440 × 1492, live specimen book) |
| **Archive** | No `.zip` created (per brief). `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` not edited (per brief) |

---

## 1. What was built (and what was deliberately left out)

**On the page — exactly four bands:**

1. **Fixed minimal header** — registration-circle mark + wordmark, two anchor links (`Specimens`, `Visit`), one violet CTA (`Commission a run`), and a working mobile/landscape slide-in drawer under 900 px.
2. **Asymmetric 5-tile Bento Mosaic Hero** — 12-column × 6-row grid at desktop:
   - **Tile 1 — Stage** (cols 1–8, rows 1–4): 4-plane 3D parallax stage with `CINDER PRESS` display lockup, italic *cast in violet.*, one-line lede, two CTAs, a 3-stat strip, and the floating brass **96** letterpress block cutout.
   - **Tile 2 — Sorts & spaces** (cols 9–12, rows 1–2): real photo tile of metal type sorts, hover zoom + arrow rotation, links to `#plates`.
   - **Tile 3 — Live Specimen** (cols 9–12, rows 3–4): Electric Violet tile with giant `Aa` and a **live type tester** — type up to 10 characters to cast them in Cinder Grotesk No. 96; clears back to `Aa`.
   - **Tile 4 — Pressroom** (cols 1–4, rows 5–6): photo tile of a hand-fed Heidelberg press.
   - **Tile 5 — Visit** (cols 5–12, rows 5–6, `id="visit"`): wide studio photo, address, opening hours and a `Plan a visit` button that opens the Visit-intent dialog.
3. **The Specimen Book — six visual-first plates** — 3 × 2 grid (3 cols → 2 at ≤980 px → 1 at ≤560 px) of full-bleed photo plates with only a plate number pill, a mono kicker and a one-line title. Clicking any plate opens a **native `<dialog>` plate inspector** (large photo + plate counter + title + one italic line + three spec chips + Prev/dots/Next).
4. **Two-line studio footer** — address line + credits/contact line. Nothing else.

**Deliberately excluded (zero info bloat):** multi-page routes, quote wizards, six-row spec tables, filter bars, pricing walls, audio players, WebGL/Three.js scenes, Google Fonts links, decorative marquees, and any section beyond hero + plates + footer. The only prose blocks are one 2-line hero lede, one 1-line italic plate description inside the inspector, and a one-line italic dialog strap.

---

## 2. Hero architecture — Asymmetric 5-tile Bento Mosaic + 4-plane 3D parallax

> One of the eight sanctioned non-split hero architectures: **bento mosaic**, with a 4-plane 3D depth stack inside the primary tile. It is **not** a left-text / right-image split.

### Bento geometry (desktop ≥ 901 px)

- Container: `max-width: 1440px`, side padding `clamp(14px, 1.65vw, 24px)`, top padding `calc(72px + 12px)`.
- Grid: `grid-template-columns: repeat(12, minmax(0, 1fr)); grid-template-rows: repeat(6, minmax(0, 1fr)); gap: clamp(9px, 0.9vw, 12px); height: clamp(640px, calc(100svh - 96px), 880px);`
- Tiles: `border-radius: 20px`, 1px `rgba(221,214,254,.14)` hairline, `overflow: hidden`.

| Tile | Grid placement | Desktop size (at 1440 × 900) | Contents |
|---|---|---|---|
| `.tile--stage` | cols 1–8, rows 1–4 | ≈ 924 × 526 px | 4-plane 3D stage (below) |
| `.tile--sorts` | cols 9–12, rows 1–2 | ≈ 456 × 260 px | Pexels 31211171 metal sorts photo + `FROM THE CASE` pill + hover arrow |
| `.tile--specimen` | cols 9–12, rows 3–4 | ≈ 456 × 260 px | Electric Violet tile: giant live glyphs + input + `Cinder Grotesk — 12 cuts / 6 weights` |
| `.tile--press` | cols 1–4, rows 5–6 | ≈ 456 × 260 px | Pexels 6620998 pressroom photo + `PL. 00 — PRESSROOM` |
| `.tile--visit` | cols 5–12, rows 5–6 | ≈ 924 × 260 px | Pexels 6621000 studio photo + `VISIT` + address + hours + `Plan a visit` |

### The 4 planes inside `.tile--stage`

Perspective `1200px` on the tile; `.stage__scene` is `transform-style: preserve-3d` and rotates with pointer tilt (`--rx/--ry`). Every plane is `position:absolute; inset:0`.

| Plane | Z-depth & transform (source) | Asset | Behaviour |
|---|---|---|---|
| **L1 — Photo** | `translateZ(-180px) scale(1.16) translate3d(...)` | `hero-roller.jpg` — Pexels **6620992**, hand inking a roller (`w=1600 → 1500×1000`, 171.2 kB) | Static graded photo (`saturate(.86) contrast(1.05) brightness(.82)`) with a 96° gunmetal veil + bottom gradient; pointer drift `-10px / -8px`, scroll `--sy`. |
| **L2 — Atmosphere** | `translateZ(-90px) scale(1.06)` | Pure CSS: 13 px halftone dot matrix (masked to the left), violet radial glow, two registration crosses | Halftone dots + `#7C3AED` glow sit behind the copy, giving print-shop depth without any raster overlay. |
| **L3 — Editorial copy** | `translateZ(40px)` | Live DOM: kicker `EST. 1968 · MABGATE MILLS, LEEDS` with pulsing violet status dot; `<h1>` `CINDER` / `PRESS` (Panchang 800, `clamp(52px, 6.35vw, 98px)`) + `<em>cast in violet.</em>` (Bodoni Moda italic, `clamp(28px, 3.3vw, 50px)`); one-line lede; CTAs `Open the specimen book ↓` (Electric Violet) and `Visit the pressroom →` (ghost); 3-stat strip `12 cuts · 6 plates · Ed. 60–200` | Real text for accessibility and crispness; rotates with the scene and scales forward ~3.5 % via `translateZ(40px)`. |
| **L4 — Cutout** | `translateZ(145px) translate3d(...)` | `hero-block-cut.webp` — **transparent `rembg` brass letterpress block “96”** (760 × 590, 44.7 kB) | Floats bottom-right in front of the photo with violet drop-shadow; pointer drift `+16px / +12px`, scroll parallax `×1.5`; sits on its own plane so it visibly separates from the press photo when the pointer moves. |

- **Pointer parallax** (`pointermove` on the stage tile, `pointer: fine` only): normalised `-1…1` cursor position drives CSS vars on the stage: `--mx/--my` (planes + cutout drift), `--ry = nx × 5°`, `--rx = -ny × 4°` on `.stage__scene` (`transition: transform .45s`). `pointerleave` resets to 0.
- **Scroll parallax**: rAF-throttled scroll listener computes the stage's viewport progress `p` and sets `--sy = (p − 0.5) × −34px`, applied to L1/L4 (cutout moves 1.5×).
- **Decorative labels**: `L4 · BRASS MASTER — NO. 96` mono tag pinned to the stage's top-right (scene-level so it is never clipped by the cutout plane).
- **Reduced motion**: `useReducedMotion()` sets `data-parallax="reduced"`, skips all pointer/scroll listeners, zeroes every var, and CSS pins `.stage__scene { transform: none }`; the 4 planes keep only their static Z offsets so the composition matches at rest.
- **Compositor guard**: while a native `<dialog>` is in the top layer, `html:has(dialog[open]) .stage__scene { transform-style: flat; }` flattens the stage behind the 86 % backdrop — invisible to the eye and it eliminates repeated top-layer renderer crashes in software-rendered Chromium at 1440 × 900 (see §12).

### Responsive bento

- **≤ 900 px (tablet, `390×844` phone, `844×390` landscape):** 2-column grid with explicit `order`: Stage (full width, `clamp(480px, 72svh, 640px)`) → Sorts + Press side-by-side (250 px) → Specimen (full width, 290 px) → Visit (full width, 290 px).
- **≤ 560 px:** single column, 10 px gap: Stage 640 px → Sorts 225 px → Specimen 280 px → Press 225 px → Visit 330 px. Hero copy switches to top-aligned with a 38 % cutout bottom-right; the cutout tag hides.
- **≤ 380 px:** stage 620 px, tighter stat strip.

---

## 3. Palette — Electric Violet & Gunmetal (never cream / bone / terracotta)

**60 / 30 / 10 colour system.** Warm neutrals are banned and none appear in any token, gradient, shadow or surface.

| Token | Hex | Role | Share |
|---|---|---|---|
| `--gun` **Gunmetal Void** | `#0B0A10` | page ground, hero stage base, tables, footer background, dark text on lilac | ~60 % |
| `--gun-2` / `--gun-3` | `#12101B` / `#191626` | derived elevated tile / dialog surfaces (same gunmetal-violet family) | — |
| `--ice` **Ice Slate** | `#F8FAFC` | primary type on dark, wordmark `CINDER PRESS`, plate titles, dialog text | ~30 % (with lilac) |
| `--lilac` **Lilac Mist** | `#DDD6FE` | italic accents, mono kickers, hover fills, focus rings, borders (`rgba(221,214,254,.14–.28)`) | — |
| `--violet` **Electric Violet** | `#7C3AED` | primary CTA, active dots, plate hover border + zoom badge, specimen tile, stage glow | ~10 % |
| `--violet-bright` / `--violet-deep` | `#8B5CF6` / `#5B21B6` | derived hover/glow + gradient end of the specimen tile | — |

- The **Specimen tile** is the single large violet moment: `radial-gradient(120% 140% at 86% 8%, rgba(221,214,254,.36), transparent 46%), linear-gradient(150deg, #8B5CF6 0%, #7C3AED 42%, #5B21B6 100%)`.
- **Hover pairs** (all measured, §12): primary button `#7C3AED` → Lilac Mist `#DDD6FE` with Gunmetal text; plate border `rgba(221,214,254,.14)` → `#7C3AED`; glass tags use solid `rgba(11,10,16,.78)` instead of `backdrop-filter` for low-memory stability.
- The real photographs bring their own natural ink-orange/warm-metal colours; the UI chrome never leaves the four-token palette.

---

## 4. Typography — self-hosted WOFF2, zero Google Fonts CDN

`src/fonts.css` (302.9 kB, 10 `@font-face` rules, 225.4 kB raw WOFF2) inlines every face as a **base64 data URI** — zero runtime font requests. Faces use `font-display: block` and `main.jsx` preloads all 10 faces via `document.fonts.load()` before the first React paint, so there is **no FOUT and no swap-induced layout shift (CLS = 0)**.

| Family | Weights / styles | Licence | Role |
|---|---|---|---|
| **Panchang** | 600 / 700 / 800 | Indian Type Foundry — Fontshare ITF Free Font Licence | `CINDER PRESS` wordmark, plate titles, `Six proofs…` heading, giant live specimen glyphs, tile titles, dialog headings |
| **Bodoni Moda** | variable italic 400–900 | Owen Earl / indestructible type* — SIL Open Font Licence 1.1 | *cast in violet.*, *pressed in violet.*, *Cinder Grotesk*, plate/dialog italic lines |
| **Switzer** | 400 / 500 / 600 / 700 | Indian Type Foundry — Fontshare ITF Free Font Licence | body lede, buttons, navigation, inputs, plate captions, Visit meta (`word-spacing: 0.09em` restores Switzer's narrow space glyph; mono/display/serif faces reset to `normal`) |
| **Commit Mono** | 400 / 700 | Eigil Nikolajsen — SIL Open Font Licence 1.1 | kickers, plate numbers, stat strip, tags, dialog spec labels, footer lines, form labels |

---

## 5. Live specimen tile — Cinder Grotesk No. 96

- Default display is mixed-case **`Aa`** (`.is-xl`, 104 px at desktop); the moment a word is typed it is uppercased and size-stepped: `≤ 4` chars → `is-lg` (74 px), `≤ 7` → `is-md` (50 px), `≤ 10` → `is-sm` (38 px), so a 10-letter word always fits the 420 px inner tile without overflow (`scrollWidth ≤ clientWidth` verified).
- An `<input maxlength="10">` styled as a single lilac underline sits in the tile with an arrow glyph; clearing returns to `Aa`. `aria-live="polite"` announces the cast word.
- Works on touch, keyboard and reduced-motion; the input's focus state thickens the underline to Ice Slate + 1 px shadow (no global outline clash).

---

## 6. The Specimen Book — six visual-first plates + `<dialog>` inspector

### Plates (3 × 2 at desktop, 4/5 portrait, gap = bento gap)

| Plate | Title | Pexels photo | Kicker | One-line italic (in inspector) | Spec chips (3 per plate) |
|---|---|---|---|---|---|
| **PL. 01** | The Sorting Tray | `tray-blocks` — 37406186 (Artem Korolev) | Letterpress · Wooden case | *Sixty-two sorts, kept in order by hand.* | 10 × 13 in · 350 gsm cotton · 120 sheets |
| **PL. 02** | Ink on Steel | `hand-inking-press` — 6620997 (Antoni Shkraba) | Pressroom · Roller | *Ink drawn across a hand-fed steel roller.* | Plate proof · Two-colour · 80 sheets |
| **PL. 03** | Ninety-Six | `type-96` — 31211181 (Eugenia Remark) | Foundry · Brass master | *The brass master for our ninety-sixth cut.* | Brass block · Cinder Grotesk No. 96 · 96 casts |
| **PL. 04** | Alphabet Sheets | `calligraphy-desk` — 4348203 (Antoni Shkraba) | Foundry · Draft | *A working alphabet, drafted before the first cut.* | A2 sheet · Pencil & ink · 60 copies |
| **PL. 05** | Heidelberg, 1962 | `heidelberg` — 4140941 (Erik Mclean) | Pressroom · Platen | *A windmill platen that still runs every Thursday.* | Platen press · Heidelberg Windmill · 1962 |
| **PL. 06** | Proof Stack | `leaflets-stack` — 10897656 (Mathilde Langevin) | Pressroom · First proofs | *First proofs, trimmed and stacked for approval.* | A5 leaflet · Uncoated 120 gsm · 200 sheets |

- Each plate is a real `<button class="plate">` (keyboard-focusable, `aria-label="Inspect plate 01 — The Sorting Tray"`), with a full-bleed `<img>` in a fixed `aspect-ratio: 4/5` box (zero layout shift), a bottom-gradient veil, a `PL. 0X` pill, a violet hover zoom badge, a mono kicker and a Panchang 600 title.
- Hover/focus-visible: image scales `1 → 1.05`, border turns Electric Violet, zoom badge fades `0 → 1`, soft violet glow. Plates reveal once via IntersectionObserver (`opacity/transform` only; skipped under reduced motion).

### Native `<dialog>` plate inspector

- A single `<dialog class="plate-dialog">` is opened with `showModal()` (true top-layer modal, `:modal`), `aria-labelledby` the plate title; content unmounts on close.
- **Desktop:** `min(1060px, 100vw − 28px)`; 2-column grid — photo (height `clamp(260px, 76vh, 720px)`, `object-fit: cover` with per-plate `object-position`) + vertically centred panel (kicker `PLATE 0X / 06`, title, italic line, 3 spec chips, Prev / 6-dot indicator / Next).
- **≤ 760 px:** stacks to one column (photo `min(42dvh, 360px)` top + panel), dialog scrolls inside `calc(100dvh − 24px)`.
- **Controls verified:** open from every plate, close button, `Escape` (`cancel`), backdrop click (`e.target === dialog`), `ArrowLeft`/`ArrowRight`, Prev/Next buttons with wrap-around (`06 → 01`, `01 → 06`), dots update, focus stays inside the modal and returns to the triggering plate button on close.
- Scrim uses solid `rgba(5,4,9,.86)` with **no `backdrop-filter`** (deliberate: saves compositor memory, see §12).

---

## 7. Commission & Visit dialogs (single lean form, two intents)

The header CTA and the Visit tile open the same native `<dialog class="commission-dialog">` (max width 560 px, `aria-labelledby`, top-layer modal):

| Trigger | `intent` | Kicker / Title | Strap | Textarea label / placeholder | Success |
|---|---|---|---|---|---|
| Header `Commission a run` | `commission` | `COMMISSION` / **Commission a press run.** | *Tell us what you're printing — we reply within two press days.* | `What are we pressing?` / “120 gig posters, two-colour violet on 350 gsm…” | **On the press schedule.** + `REF — CP-YYMM-NNNN` |
| Visit tile `Plan a visit` | `visit` | `VISIT` / **Book a press tour.** | *Tours run Thursday to Saturday, on the hour — tell us when suits.* | `When would you like to visit?` / “Saturday at 11:00, two of us…” | **We saved you a stool.** + `REF — CP-YYMM-NNNN` |

- Fields: Name, Email, note/textarea — 2-col grid (Name | Email) collapsing to 1 col ≤ 480 px.
- Validation (on submit, `noValidate`): name required; email against `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`; note ≥ 6 chars. Errors render as `role="alert"` mono messages (prefix `!`), set `aria-invalid="true"`, `aria-describedby`, and focus the first invalid field. All error styling stays in Lilac Mist — no red/terracotta.
- Valid submit shows a check badge, success title, strap, dashed reference box (`REF — CP-2612-4821` style, generated client-side) and a full-width “Back to the pressroom” button. Closing resets the form, so reopening is always fresh. Escape, close button and backdrop click close the dialog.
- Purely client-side (no network request) — standard template behaviour; wire `handleSubmit` to an endpoint to make it live.

---

## 8. Header, mobile drawer, footer

- **Header:** fixed 72 px, translucent Gunmetal gradient, becomes denser + adds a hairline after `scrollY > 20` (`class="is-scrolled"`, `data-scrolled`). Brand = registration mark (violet + lilac overlapping circles) + `Cinder Press` + mono `TYPE FOUNDRY · LEEDS` (hidden ≤ 480 px).
- **≥ 901 px:** nav links `Specimens` (`#plates`) and `Visit` (`#visit`) with lilac underline grow on hover/focus; `Commission a run` primary button. Clicking anchors scrolls to the section.
- **≤ 900 px:** desktop nav hides, 44 × 44 burger (`aria-expanded`, `aria-controls="mobile-drawer"`, `aria-label`) appears; **drawer is rendered as a sibling of `<header>`** (not inside the blurred/fixed header) so it truly covers the viewport:
  - Full-screen scrim button (closes on click) + right-hand panel `min(84vw, 340px)`, `role="dialog"`, `aria-modal="true"`, `overflow-y: auto`, compact paddings so it fits `844×390` landscape without overflow.
  - Opening locks page scroll (`html.is-locked`), moves focus to the first nav link; 26 px Panchang links `Specimens 01`, `Visit 02`; full-width `Commission a run`; small studio meta pinned bottom.
  - Closes via close button, scrim, `Escape`, any nav link (then smooth-scrolls), or CTA (opens Commission dialog). Focus returns to the burger; auto-closes if resized to ≥ 901 px; `aria-expanded` syncs.
- **Footer:** exactly two lines — `Cinder Press — Unit 4, Mabgate Mills, Leeds LS9 7DR` and `Cast in violet since 1968 · hello@cinderpress.studio · © 2026 Cinder Press` (mailto link with lilac underline hover).

---

## 9. Real photography manifest (Pexels, `&fm=jpg`, all verified)

Every source URL was requested with `&fm=jpg` (Pexels otherwise serves AVIF to Chromium, which can report `naturalWidth` yet fail to paint in headless-shell). All **10 / 10 returned HTTP 200 `image/jpeg`** (`cinder-v2-work/pexels-verify.json`), and all **11 / 11 `<img>` elements** (10 photos + cutout) load with `complete && naturalWidth > 0` in Chromium on the live site at every viewport.

| Key / use | Local file (inlined as data URI) | Local size | Pexels ID | Photographer | Source URL stem |
|---|---|---|---|---|---|
| Hero L1 — `heroRoller` | `hero-roller.jpg` 1500 × 1000, q72 | 171.2 kB | **6620992** | Antoni Shkraba | `https://images.pexels.com/photos/6620992/pexels-photo-6620992.jpeg?auto=compress&cs=tinysrgb&w=1200&fm=jpg` |
| Bento tile — `sortsLetters` | `sorts-letters.jpg` 900 × 1200, q74 | 122.7 kB | **31211171** | Eugenia Remark | `…/photos/31211171/pexels-photo-31211171.jpeg?…&fm=jpg` |
| Bento tile — `pressHands` | `press-hands.jpg` 1000 × 667, q72 | 108.2 kB | **6620998** | Antoni Shkraba | `…/photos/6620998/pexels-photo-6620998.jpeg?…&fm=jpg` |
| Bento tile — `studioManPress` | `studio-man-press.jpg` 1400 × 933, q70 | 129.8 kB | **6621000** | Antoni Shkraba | `…/photos/6621000/pexels-photo-6621000.jpeg?…&fm=jpg` |
| Plate 01 — `trayBlocks` | `tray-blocks.jpg` 1000 × 1333, q74 | 255.2 kB | **37406186** | Artem Korolev | `…/photos/37406186/pexels-photo-37406186.jpeg?…&fm=jpg` |
| Plate 02 — `handInkingPress` | `hand-inking-press.jpg` 1000 × 1500, q74 | 171.0 kB | **6620997** | Antoni Shkraba | `…/photos/6620997/pexels-photo-6620997.jpeg?…&fm=jpg` |
| Plate 03 — `type96` | `type-96.jpg` 1000 × 1333, q74 | 143.7 kB | **31211181** | Eugenia Remark | `…/photos/31211181/pexels-photo-31211181.jpeg?…&fm=jpg` |
| Plate 04 — `calligraphyDesk` | `calligraphy-desk.jpg` 1100 × 710, q74 | 108.2 kB | **4348203** | Antoni Shkraba | `…/photos/4348203/pexels-photo-4348203.jpeg?…&fm=jpg` |
| Plate 05 — `heidelberg` | `heidelberg.jpg` 1000 × 1500, q74 | 177.9 kB | **4140941** | Erik Mclean | `…/photos/4140941/pexels-photo-4140941.jpeg?…&fm=jpg` |
| Plate 06 — `leafletsStack` | `leaflets-stack.jpg` 900 × 1350, q74 | 94.5 kB | **10897656** | Mathilde Langevin | `…/photos/10897656/pexels-photo-10897656.jpeg?…&fm=jpg` |

- **Total local photos:** 1,482.4 kB → base64 ≈ 1,976.5 kB inside the single JS bundle. Photographer credits also live in `src/data/plates.js` (`PHOTOS` manifest).
- All 10 are free Pexels licence photos of real print/letterpress/typography studios — no generated scenes, no copyrighted Pinterest pins.

---

## 10. The `rembg` brass block cutout — provenance, alpha audit & crop

| Step | Detail |
|---|---|
| Source | Pexels **31211181** (“Vintage Metal Letterpress Type with Number 96”, Eugenia Remark), requested at `w=2000&fm=jpg` → 2000 × 2666 |
| Inference | `rembg` `isnet-general-use` (`post_process_mask=False`) on a 1275 × 1700 Lanczos downscale (`cinder-v2-work/cut.py` + hi-res pass) |
| Isolation | Two alpha components (two blocks) detected with OpenCV `connectedComponentsWithStats`; the **larger “96” brass block** is kept (7 px dilated component mask, +16 px pad), the small second block is discarded → 560 × 435 |
| Grade | Brightness ×1.32, Contrast ×1.08, Saturation ×1.22 on RGB with original alpha; Lanczos to **760 × 590** |
| Export | `src/assets/hero-block-cut.webp` — WebP q86, method 6, **44.7 kB**, RGBA |
| Alpha audit (final file) | **44.6 % fully transparent**, 52.9 % opaque, 4.5 % anti-aliased edge; all four corners alpha = **0**; exactly **1 opaque component**; **0 enclosed transparent holes / stray islands** — the block's interiors are the dark metal base itself, and the surrounding field is cleanly transparent (verified both locally with OpenCV and in Chromium by sampling an 80 × 62 canvas: corners `< 20`, transparent fraction > 0.2, opaque > 0.15) |

Alt text: *“Vintage brass letterpress block stamped with the numerals 96”*.

---

## 11. Architecture & file tree

```
templates/cinder-press-v2/
├── README.md                       ← this file (deep analytic + typo-tolerant keywords)
├── index.html                      ← meta/OG, theme-color #0B0A10, inline SVG registration favicon, #root
├── package.json / package-lock.json
├── vite.config.js                  ← base './', cssCodeSplit: false, assetsInlineLimit: 4 MB
├── sandbox.config.json             ← {"template":"static"}
├── dist/                           ← npm run build output (3 text files)
│   ├── index.html                  (1.48 kB)
│   └── assets/
│       ├── style-Cgnnt06X.css      (339.30 kB — 4 families WOFF2 data URIs + all styles)
│       └── index-ndcYZ6Qc.js       (2,252.88 kB — React app + 10 photos + cutout, all data URIs)
└── src/
    ├── main.jsx                    ← font-preload gate (10 faces via document.fonts.load → ready → render; 900 ms safety), root
    ├── App.jsx                     ← state: plateIndex, commissionOpen + intent; focus-return wiring; layout shell
    ├── fonts.css                   ← 302.9 kB — Panchang 600/700/800, Bodoni Moda italic 400–900, Switzer 400/500/600/700, Commit Mono 400/700 (font-display: block, base64 WOFF2)
    ├── hooks/
    │   └── useReducedMotion.js     ← matchMedia('(prefers-reduced-motion: reduce)') listener
    ├── data/
    │   └── plates.js               ← imports 10 photos as data URIs; PHOTOS manifest (IDs, credits); IMAGES; PLATES[6] (no, title, kicker, alt, line, specs, object-position)
    ├── components/
    │   ├── Icons.jsx               ← Mark (registration circles) + ArrowUpRight/Right/Down, Close, ChevronLeft/Right, Check (1.7-stroke inline SVG)
    │   ├── Header.jsx              ← fixed header, is-scrolled, desktop nav, burger + sibling-rendered drawer (focus, Escape, scrim, scroll lock, resize close)
    │   ├── HeroBento.jsx           ← 5-tile bento; 4-plane stage + pointer/scroll parallax; live specimen input; visit tile
    │   ├── PlatesSection.jsx       ← heading + 6 plate buttons + IntersectionObserver reveal
    │   ├── PlateDialog.jsx         ← native <dialog> inspector (Prev/Next/arrows/Escape/backdrop/dots)
    │   ├── CommissionDialog.jsx    ← native <dialog> form, commission | visit copy, validation, success ref
    │   └── Footer.jsx              ← exactly two lines
    ├── assets/
    │   ├── hero-block-cut.webp     ← 760 × 590 rembg brass “96” block (44.7 kB)
    │   └── photos/*.jpg            ← 10 processed Pexels photos (1,482.4 kB total)
    └── styles/
        ├── base.css                ← tokens, reset, .btn/.tag/.kicker, word-spacing fix, reduced-motion reset
        ├── header.css              ← header, nav, burger, drawer
        ├── hero.css                ← bento grid, 4-plane stage, tiles, specimen, visit, responsive, reduced-motion, dialog-flatten guard
        ├── plates.css              ← plates head/grid/cards/hover/reveal
        ├── dialog.css              ← plate inspector + commission form + responsive dialogs
        └── footer.css              ← 2-line footer
```

**Scripts:** `npm run dev` · `npm run build` · `npm run preview`. Node v20.18.1, Vite 5.4.21, React 18.3.1.

**Deployment:** `python3 cinder-v2-verify/deploy.py` (reads `dist/`, refuses any un-inlined binary, adds `sandbox.config.json`, POSTs to `https://codesandbox.io/api/v1/sandboxes/define?json=1`, writes `cinder-v2-verify/deploy.json`). Final sandbox: **`cn3qvk`**, 4 text files / 2,593,675 chars → https://cn3qvk.csb.app/.

---

## 12. Verification — 311 / 311 checks, 0 failures, on the live URL

Harness: `cinder-v2-verify/verify.mjs` (Playwright + headless Chromium 1148, software rendering), run against both `http://127.0.0.1:4477/` (dist) and **https://cn3qvk.csb.app/** (live) with identical results.

| Config | Viewport | Motion | Checks passed | Failed | CLS | Max horizontal overflow | App errors | Images loaded |
|---|---|---|---|---|---|---|---|---|
| `desktop` | 1440 × 900 | no-preference | **72 / 72** | 0 | **0.000** | **0 px** | 0 | 11 / 11 |
| `mobile` | 390 × 844 | no-preference | **82 / 82** | 0 | **0.000** | **0 px** | 0 | 11 / 11 |
| `landscape` | 844 × 390 | no-preference | **83 / 83** | 0 | **0.000** | **0 px** | 0 | 11 / 11 |
| `desktop-reduced` | 1440 × 900 | `reduce` | **74 / 74** | 0 | **0.000** | **0 px** | 0 | 11 / 11 |
| **Total** | — | — | **311 / 311** | **0** | **0.000** | **0 px** | **0** | **11 / 11 × 4** |

**What the suite asserts, per config:**

- **Document & fonts:** title contains `Cinder Press` + `Violet`, `lang="en"`, all 4 families report loaded (`document.fonts.check`), **0** Google Fonts/Fontshare/CDN links or resource entries.
- **Assets:** 11 `<img>` elements, all `complete && naturalWidth > 0` (photos proven `data:image/jpeg` data URIs, natural width ≥ 800); **Pexels source URLs 10/10 HTTP 200 `image/jpeg`**.
- **Overflow:** `scrollWidth − clientWidth = 0` at 4 scroll positions (top / 35 % / 70 % / bottom) in every config; plus drawer, dialogs and focus-reset states re-checked.
- **Bento & stage:** 5 tiles, 4 `.stage__plane` layers, computed `perspective: 1200px`, cutout loaded (760 px wide) with transparent corners & valid alpha, alt text present.
- **Parallax:** non-reduced — pointer move drives `--mx > 0.4`, `|--ry| > 2°`, scene transform changes; scrolling drives `--sy` off zero. Reduced — `data-parallax="reduced"`, vars stay at `0/0deg/0px`, scene transform `none`, scroll parallax stays `0px`, `data-reduced="true"`.
- **Live specimen:** default `Aa` → type `violet` → `VIOLET` fits; type `ABCDEFGHIJ` → `is-sm` class & fits; clear → `Aa`.
- **Hover-Delta measurements** (computed styles before/after hover, transition allowed to settle):

| Element | Property | Before → After | Measured delta |
|---|---|---|---|
| Plate 01 image | `transform` scale | `1` → `1.05` | **+0.05** |
| Plate 01 border | `border-top-color` | `rgba(221,214,254,0.14)` → `rgb(124,58,237)` (Electric Violet) | changed |
| Plate 01 zoom badge | `opacity` | `0` → `1` (desktop/landscape/reduced; always 1 on ≤560) | **+1.00** |
| Sorts tile image | `transform` scale | `1` → `1.045` | **+0.045** |
| Sorts tile arrow | `background-color` | `rgba(11,10,16,0.70)` → `rgb(124,58,237)` | changed |
| Primary button | `background-color` / `color` | `rgb(124,58,237)` → `rgb(221,214,254)` / `rgb(248,250,252)` → `rgb(11,10,16)` | changed |
| Nav link | `color` / `::after` transform | `rgba(248,250,252,0.7)` → `rgb(248,250,252)` / `matrix(0,0,0,1,0,0)` → `matrix(1,0,0,1,0,0)` | changed |
| Burger | `background-color` | `rgba(221,214,254,0.06)` → `rgba(221,214,254,0.12)` | changed |

- **Plate inspector:** every one of the 6 plates opens a true `:modal` dialog with the right title/plate number/image, focus lands inside; Escape closes and returns focus to the exact plate button; `Next` cycles `02→06→01`, `ArrowRight`/`ArrowLeft` navigate, `Prev` wraps to 06; backdrop click closes.
- **Header / nav / drawer:** `is-scrolled` toggles at `scrollY > 20`; desktop nav links scroll to `#plates` and `#visit`; narrow viewports — burger visible, desktop nav hidden, drawer covers full height (`≥ innerHeight − 1`), scrim equals viewport, `html.is-locked` set, focus moves to first drawer link, `aria-expanded="true"`; closes via Escape (focus back to burger), scrim, close button, nav link (scrolls to section) and CTA (opens commission dialog).
- **Commission / Visit dialogs:** empty submit → 3 errors, 3 `aria-invalid="true"`, focus on name; partial → 2 errors (email + note) focus on email; valid → success panel, title & `CP-YYMM-NNNN` ref regex; close → reopen fresh (empty); Escape & backdrop close; Visit CTA opens `intent="visit"` title **Book a press tour.** and submits to **We saved you a stool.**
- **Footer:** exactly 2 `.site-foot__line` lines with address and email.
- **Reduced-motion specifics:** plate `.is-in` immediately with `opacity: 1`, transform `none`; `.stage__scene` transition `1e-06s` (≤ 0.001 ms), primary button transition `1e-06s`, status dot `animation: none`.
- **Zero-CLS:** `PerformanceObserver('layout-shift')` from an init script sums **0.000** across load, full-page scroll, image decode, hover, specimen typing, plate inspector cycles, commission submission and drawer open/close in every config.
- **Console / network:** 0 app console errors, 0 page errors, 0 failed local requests (CodeSandbox host phishing/CORS messages excluded on the live run, as documented for `*.csb.app`).

**Engineering notes earned during this verification:**

1. **Zero CLS on landscape (844 × 390)** originally measured 0.0074 from font swap after first paint. Fix: `main.jsx` loads all 10 inline faces with `document.fonts.load()` before mounting React (`font-display: block`), so the first paint already uses the real metrics.
2. **Repeated top-layer dialogs crashed software-rendered Chromium at 1440 × 900** (renderer “Target crashed” on the 4th–5th `showModal()` cycle) while the 3D stage was live behind the scrim. Two fixes made it rock-solid: remove every `backdrop-filter` (dialog scrims, header, tags, ghost buttons) and flatten the stage only while a dialog is open (`html:has(dialog[open]) .stage__scene { transform-style: flat }`). Local + live 6-dialog cycles now complete with zero crashes.
3. **Switzer's space glyph is narrow (~0.19 em)** — body copy gets `word-spacing: 0.09em` (≈ 0.33 em word spaces), while mono, Panchang, Bodoni and display headings reset to `normal`.
4. **`scrollbar-gutter: stable`** keeps the layout width constant when modal dialogs lock scroll, preventing any scrollbar-removal shift.

---

## 13. Cross-profession remix guide (keep the structure, swap the world)

The layout is deliberately profession-agnostic: **5-tile bento + 4-plane stage + 6 plates + 2 dialogs + 2-line footer**. To adapt it:

1. **Pick the profession & object** (e.g. lacquer record press, perfumery organ, ceramic bath-house, observatory instrument shop, letterpress already used here → try *“nickel record press”*, *“cobalt glassworks”*, *“indigo dye house”*).
2. **Swap the 4 palette tokens** in `src/styles/base.css` (`--gun`, `--violet`, `--lilac`, `--ice`) — keep the 60/30/10 discipline and avoid warm cream/bone/terracotta families.
3. **Change the `rembg` hero cutout**: one transparent object on a clean ground, `isnet-general-use`, isolate the largest component, audit corners + holes, export WebP q86 ≤ 60 kB, update `width/height` and alt in `HeroBento.jsx`.
4. **Replace the 10 real Pexels photos** in `src/data/plates.js` and `src/assets/photos/` (pin `&fm=jpg`, verify HTTP 200 + `naturalWidth`), then update `PLATES[6]` titles, kickers, italic lines, specs, alts and `object-position` values.
5. **Rewrite the five short copy strings**: hero kicker (era/place), `CINDER PRESS` → new wordmark (two stacked words work best), italic accent line, one-sentence lede, stat strip; plus tile labels and the Visit address/hours.
6. **Re-theme the specimen tile**: glyphs default `Aa`, input still types your own word in the display face — rename `Cinder Grotesk` to the new flagship cut; keep the violet gradient or swap to the new accent.
7. **Rename intents/copy** in `CommissionDialog.jsx` `COPY` (`commission` / `visit`), and the footer's two lines.
8. Keep: parallax maths, `html:has(dialog[open])` flatten guard, font-preload gate, drawer-as-sibling pattern, native `<dialog>` inspector, zero-CLS aspect boxes, and the verification harness (update `PLATE_TITLES` + expected copy in `verify.mjs`).

---

## 14. Running it

```bash
cd templates/cinder-press-v2
npm install
npm run dev        # local dev server
npm run build      # → dist/ (index.html + assets/style-*.css + assets/index-*.js, all assets inlined)
npm run preview    # optional static preview
```

Verification & deploy (from the workspace root):

```bash
cd /workspace/cinder-v2-verify
./runv.sh verify.mjs                      # local dist on 127.0.0.1:4477 → shots/verify-summary.json
URL=https://cn3qvk.csb.app/ OUT_PREFIX=live-verify ./runv.sh verify.mjs   # live → shots/live-verify-summary.json
python3 /workspace/cinder-v2-verify/deploy.py                             # new sandbox id (create-only)
URL=https://cn3qvk.csb.app/ ./runv.sh liveshot.mjs && python3 /workspace/cinder-v2-verify/stitch.py
```

`cinder-v2-work/` keeps the asset pipeline: `photos.py` (candidate contact sheets), `download_hi.py`, `cut.py` (rembg), `build_assets.py` (resize + grade + cutout export), `build_fonts.py` (`fonts.css`), `pexels-verify.json` (HTTP 200 audit).

---

## 15. What changed from v1 (`templates/cinder-press/`, untouched)

| | v1 (`templates/cinder-press/`) | v2 (`templates/cinder-press-v2/`) |
|---|---|---|
| Nature | 4-page static HTML leftover (Dec 8): index, editions, pressroom, order | Lean 1-page React 18 + Vite 5.4 SPA with 2 native `<dialog>` inspectors |
| Concept | Risograph print studio + type foundry, Chalk Paper grey + vermilion/cobalt | Violet & gunmetal **type foundry + letterpress studio**, 4-token palette (`#0B0A10`, `#7C3AED`, `#DDD6FE`, `#F8FAFC`) |
| Hero | Canvas plates + ink-drop mascot + ASCII proof panel + stock meter + ribbon | Asymmetric **5-tile bento mosaic**, **4-plane 3D parallax** stage, real photo + **rembg brass “96” block** cutout, live specimen tile |
| Pages/sections | 4 pages, dense spec panels, catalogue filters, quote wizard, FAQ | Hero + 6 visual specimen plates + minimal 2-line footer — zero blur, minimal 1-line captions |
| Media | Procedural Canvas riso plates (art-generated) | 10 verified real Pexels photos (`&fm=jpg`, HTTP 200) + rembg cutout, all inlined as data URIs |
| Motion | Canvas hover dot-gain, carousels, loupe | Pointer + scroll 3D parallax, plate hover zoom, plate reveal, dialog transitions — all disabled under `prefers-reduced-motion` |
| Status | **Preserved as-is** for older master zips | New folder, new deploy `https://cn3qvk.csb.app/` |

Per the brief: `templates/cinder-press/` was not modified, `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not edited, and no `.zip` was created.

---

## 16. Search keywords & typo aliases (typo-tolerant index block)

**Identity & live links**
`Cinder Press v2` · `Cinder Press Violet & Gunmetal Type Foundry` · `cinder-press-v2` · `Cinder Press redesign` · `Cinder Press React` · `cinder press leeds` · `Mabgate Mills type foundry` · `Cinder Grotesk No. 96` · live `https://cn3qvk.csb.app/` · sandbox `cn3qvk` · superseded `https://d5fwq2.csb.app/` · source `templates/cinder-press-v2/` · screenshots `downloads/cinder-press-v2-live.png`, `downloads/cinder-press-v2-plates.png`

**Common typos & misspellings of the brand** (for search that forgives typing errors)
`cinder pres` · `cinder presss` · `cinderpres` · `cinder-press` · `cindr press` · `cindar press` · `cinnder press` · `cinder press v1` · `cinder press v3` · `sinder press` · `synder press` · `cynder press` · `kinder press` · `cinder print` · `cinder presses` · `cinderpress v2` · `cinder press redesign` · `cinder press violet bento` · `violet bento foundry`

**Design / era / format**
`violet bento` · `violet and gunmetal` · `electric violet palette` · `gunmetal void` · `lilac mist` · `ice slate` · `dark violet portfolio` · `type foundry portfolio template` · `letterpress studio website` · `print studio portfolio` · `brass letterpress block` · `hot metal type foundry` · `asymmetric bento mosaic hero` · `5-tile bento hero` · `five tile bento` · `bento grid hero` · `4-plane 3D parallax` · `four plane parallax hero` · `rembg cutout` · `transparent letterpress block cutout` · `specimen book` · `specimen plates` · `six specimen plates` · `native dialog inspector` · `lightbox alternative native dialog` · `minimal studio footer` · `visual-first portfolio` · `lean portfolio template` · `zero info bloat` · `no info bloat`

**Stack & engineering**
`React 18` · `React 18.3` · `Vite 5.4` · `Vite 5.4.21` · `@vitejs/plugin-react` · `single page React portfolio` · `plain CSS` · `design tokens CSS variables` · `data URI inline images` · `base64 WOFF2 fonts` · `self-hosted fonts no Google Fonts` · `zero CLS` · `zero layout shift` · `prefers-reduced-motion` · `parallax reduced motion` · `Playwright verification` · `zero horizontal overflow` · `hover delta` · `CodeSandbox Define API` · `csb.app static deploy` · `sandbox.config.json static`

**Component / interaction keywords**
`live type specimen` · `type tester input` · `type foundry type tester` · `giant glyphs Aa` · `Panchang` · `Bodoni Moda italic` · `Switzer` · `Commit Mono` · `hover image zoom card` · `plate dialog prev next arrows` · `keyboard arrow navigation modal` · `focus return dialog` · `Escape backdrop close dialog` · `mobile slide-in drawer` · `hamburger drawer landscape` · `commission a press run form` · `visit booking press tour` · `form validation aria-invalid` · `native dialog showModal`

**Profession / remix clusters** (for cross-profession search)
`letterpress` · `typography` · `type design` · `font foundry` · `printmaker` · `print studio` · `book arts` · `graphic design studio` · `risograph` · `Heidelberg press` · `wood type` · `metal type` · `sorts and spaces` · `editions` · `proof stack` · `foundry spec sheet` · `editorial portfolio` · `creative studio template` · `print catalogue`

**Things explicitly not in this build (so it isn't mis-filed)**
`no multi-page` · `no shop/checkout` · `no quote wizard` · `no pricing wall` · `no audio` · `no Three.js/WebGL` · `no external font CDN` · `no zip archive` · `no notes.md edit` · `does not modify cinder-press v1`

**Unique identifiers**
`d5fwq2` · `cn3qvk` · `Cinder Press — Violet & Gunmetal Type Foundry, Leeds` · `hero-block-cut.webp` · `index-ndcYZ6Qc.js` · `style-Cgnnt06X.css` · `cinder-press-v2-live.png` · `cinder-press-v2-plates.png` · `311/311`

# Maison Marlowe — 1920s Art Deco boutique grand hotel & conservatory lounge

A four-page static site for a fictional Riviera hotel, built as a portfolio template: **1926 Jazz-Age architecture**, a **stepped three-column staircase hero** over a **four-plane real-photo 3D stage**, a `rembg` cut-out brass telephone floating at Z +145px, and three interactive systems — filterable flip-card suites, a lighting-mood switcher with drink pairings, and a validated reservation flow.

| | |
|---|---|
| **Live** | https://shf9wm.csb.app/ |
| **Editor** | https://codesandbox.io/s/shf9wm |
| **Folder** | `templates/maison-marlowe-deco/` |
| **Stack** | Static HTML + hand-written CSS + vanilla ES5-safe JS. No build step, no framework, no dependencies. |
| **Deploy config** | `sandbox.config.json` → `{"template":"static"}` (omit `package.json` or CodeSandbox serves CSS as `text/html`) |
| **Pages** | `index.html` · `suites.html` · `conservatory.html` · `reserve.html` |
| **Files** | 15 deployed (4 HTML, 5 page/system CSS + `fonts.css`, 4 JS, 1 config) |

The house, its address (9 Quai des Emaux, Belrive), its staff and its guest book are invented. All photography is real, licence-free Pexels stock; all typefaces are SIL Open Font Licence and self-hosted.

---

## 1. Identity

- **Brand**: Maison Marlowe — *boutique grand hotel & conservatory lounge*
- **Era**: 1920s–1930s Art Deco: stepped ziggurat frames, hairline brass keylines, sunburst radii, fluted columns, geometric arch profiles
- **Voice**: dry, specific, number-led. Room counts, dates, prices and hours instead of adjectives. ("The lift stops at all of them, slowly.")
- **Story anchor**: opened May 1926 with 24 rooms and no bar; the bar arrived in 1931 as a counter salvaged from a Genoese liner; the conservatory was glazed the same year for a guest's fern collection; the registration ledger has been signed in ink since opening night.

### Palette (60–30–10, cool and dark by design)

| Role | Token | Hex | Where it lands |
|---|---|---|---|
| 60% | `--ink` Midnight Emerald | `#061E1A` | page ground, every dark band, header, footer |
| 60% (deep) | `--ink-900` | `#04140F` | hero stage, closing, modal backdrop |
| 60% (raised) | `--ink-800` | `#0A2A24` | panels, flip-card backs, music band |
| 30% | `--pearl` Pearl Mist | `#F4F5F0` | the house intro, the ledger caption, the suites grid, the bar list, the FAQ |
| 10% | `--brass` Burnished Brass | `#D4AF37` | keylines, eyebrows, display ascenders, prices, chips |
| 10% | `--cobalt` Cobalt | `#1E40AF` | active filter chips only — the one place blue is allowed to fill |
| text | `--text` | `#E9EDE5` | body on emerald |
| text on pearl | `--on-pearl` | `#0A2A24` | body on mist |

No warm cream, no terracotta, no pure black, no gradient-blob backgrounds. Brass is a hairline and a type accent, never a surface fill except on the primary button.

### Type

| Family | Weights | Use | Licence |
|---|---|---|---|
| **Limelight** | 400 | wordmark, `h1`/`h2`, card names, years, floor labels | SIL OFL |
| **Josefin Sans** | 200–600 variable | body, UI, chips, labels, tables | SIL OFL |

Both are downloaded from the Google Fonts CSS API at build time and **inlined as base64 WOFF2 inside `assets/fonts.css`** (Limelight 22.5 KB, Josefin Sans 27.9 KB, file total 69 KB). No CDN request at runtime, no `@import`, no FOUT cascade from a third-party host.

---

## 2. The four-plane 3D depth stage (hero)

`index.html` → `.stage` (`perspective: 1500px`, `perspective-origin: 50% 42%`). Every plane is `position:absolute` inside one perspective context, so the planes move at different rates on pointer tilt **and** on scroll.

| Layer | Z | Content | Asset | Motion |
|---|---|---|---|---|
| **L1** | `-180px` (`scale(1.14)` to compensate) | Grand hotel foyer: twin marble stairs, fluted columns, brass relief, chandelier | Pexels `14011664` (1900w, `&fm=jpg`), graded `saturate(.72) contrast(1.12) brightness(.62) sepia(.12) hue-rotate(120deg)` + emerald/cobalt multiply wash | `--mx`×7px, `--my`×5px pointer parallax |
| **L2** | `-90px` (`scale(1.06)`) | Three volumetric light shafts (SVG polygons, `feGaussianBlur stdDeviation=7`, brass→transparent gradient) + a stepped brass **crown** (nested ziggurat arch, masked to fade before it reaches the text) | inline SVG, no external file | `--mx`×3px, `--my`×2px |
| **L3** | `+40px` (`scale(.97)`) | `MAISON MARLOWE` in Limelight, `rotateX(7deg) rotateY(-6deg)`, six-layer text-shadow extrusion (brass → umber → black), 41ch standfirst, two CTAs | type only | `--mx`×−2px, `--my`×−1.4px (inverse, so type floats against the room) |
| **L4** | `+145px` (`scale` implied by perspective) | 1930s rotary telephone in brass and walnut, background removed | `assets/img/phone.webp` — 1100×703, 113 KB, alpha | `rotateX(--rx) rotateY(--ry)` from pointer (±5°/±7°), 9s float loop, scroll lift `--sy` = −0.13 × scrollY |

Behind the type sits a radial scrim (`radial-gradient` at 90% opacity, 10px blur) so the standfirst stays legible over the bright foyer floor. The whole stage is wrapped in stepped brass corner brackets (`46×46`–`86×86px`) — the "architectural drawing" frame motif reused throughout.

### Stepped diagonal three-column staircase (the hero architecture — explicitly **not** a 2-column split)

Directly under the stage, three `.stair` blocks sit on a **descending diagonal**: column 1 is lifted `clamp(3.4rem,7vw,6rem)`, column 2 `clamp(1.7rem,3.5vw,3rem)`, column 3 sits at the baseline. Each column carries a brass tread rule with a stepped corner notch, a two-digit index in Limelight, a name and two lines of copy:

1. **01 The house** — nine floors, forty-one rooms, the 1926 Otis lift
2. **02 The conservatory** — glazed in 1931, 46 fern species, piano trio
3. **03 The ledger** — signed in ink since 1926, page one framed by the desk

On <880px the staircase flattens into a single vertical run of treads over a blur scrim, so the diagonal never becomes three cramped columns on a phone.

---

## 3. Component inventory

### `index.html` — the house
1. **Fixed header** — transparent over the hero, solid `rgba(4,20,15,.92)` + 14px blur after 24px scroll; Limelight wordmark + stepped-pyramid monogram; 4-link nav with brass underline on `aria-current`.
2. **Full-screen drawer** — 4 numbered links in Limelight, brass grid wash, body scroll lock, focus trap, Escape and resize-to-desktop auto-close.
3. **Four-plane hero stage** (above) + **stepped staircase trio**.
4. **The house** (pearl) — 2-column editorial with a signature rule and a 3-stat ledger strip (41 rooms · 9 suites · 46 fern species).
5. **The hotel ledger** — a real `<table>` of 8 dated entries (1926→2024) with year in Limelight brass, hover row wash in cobalt at 7%, room tag column that drops below 640px.
6. **Conservatory highlights** — framed media (4:4.2) with an overhanging "1931" stamp card and a numbered 3-row list of the room's hours.
7. **Suites teaser** — three staggered (0 / 3rem / 5.4rem) mounted prints on pearl with rate rules.
8. **Guest book** — three block quotes in Limelight with brass rules.
9. **Closing** — CSS sunburst (`repeating-conic-gradient`, 0.42deg rays, radial mask) behind a centred CTA pair.
10. **Footer** — brand, four link columns, address, hours, fictional-house disclaimer.

### `suites.html` — rooms & salons
1. **Page hero** — graded foyer/landing photograph (Pexels `29616241`) under a 105° emerald→cobalt veil; four-figure meta rail (41 rooms · 9 suites · 3 salons · 1 lift, 1926).
2. **Sticky filter bar** — three `role="group"` chip sets (floor 7, view 5, sleeps 5), live result count, "Clear" affordance that appears only when a filter is active, `aria-live` status line for screen readers.
3. **Ten flip cards** — seven suites + three salons, `aspect-ratio: 3/4.05`, `perspective: 1600px`, faces on `rotateY(180deg)`:
   - *front*: photograph graded at `saturate(.84)`, brass corner tag (`SUITE`/`SALON`), plan-icon toggle, name in Limelight, facts rail, rate;
   - *back*: **floor-plan SVG** (three drawn variants: single suite, grand suite, salon), a 5–6 row `<dl>` specification (floor, size, bed, bath, note, rate) and a direct `reserve.html?suite=…` link.
4. **Flip behaviour** — click the plan icon; the hidden face is made `inert` + `aria-hidden`, so its "Reserve" link never catches a stray Tab; Escape unflips every open card; `prefers-reduced-motion` removes the rotation.
5. **Empty state** — "Nothing on that combination" with an inline clear button when floor+view+sleeps intersect at zero.
6. **The plan of the house** — six-floor list (Ground → Fifth) as a brass-ruled ledger.

### `conservatory.html` — the lounge
1. **Lighting-mood stage** — one photograph (Pexels `34672180`), three measured states driven by CSS custom properties:

   | Mood | Time | Grade | Veil / shafts / lamp |
   |---|---|---|---|
   | Volumetric | 17:40 | `saturate(.5) contrast(1.12) brightness(.58)` | emerald 105° veil, shaft stripes at 1.0 |
   | Golden hour | 19:10 | `saturate(.92) contrast(1.04) brightness(.66) sepia(.4)` | umber veil, shafts .42, lamp glow .55 |
   | Chiaroscuro | 22:30 | `saturate(.36) contrast(1.42) brightness(.32)` | radial brass pool + near-black corners, shafts .08, lamp 1.0 |

   Each button carries `aria-pressed`; the caption below (time + two sentences) is swapped behind a 220ms opacity dip and announced through `aria-live="polite"`.
2. **Hours strip** — bar, tea, quartet, walk-ins.
3. **Pairing system** — six drinks (3 cocktails, 3 teas) as `aria-pressed` menu rows against a single detail card: photograph, kind + price kicker, Limelight name, ingredients, and a "Pairs with" note written for the room rather than the palate. Cross-fade on change; the card never reflows.
4. **The full list** (pearl) — twelve dishes across two columns with tabular prices.
5. **The music** — framed nightclub photograph and the Quay Quartet's four-night programme.
6. **Before you come** — room, tables, dress.

### `reserve.html` — the desk
1. **Booking form** (pearl card with stepped corner brackets): arrival, departure, guests, room select (all 10 rooms/salons with rates inline), name, email, free-text note.
2. **Validation** — `min`/`max` recalculated from today, arrival ≥ today, arrival ≤ 365 days out, departure > arrival, ≤ 21 nights, guests required, name ≥ 2 characters, RFC-shaped email. Errors are per-field (`.err` + `aria-invalid` + `aria-describedby`), summarised in a `role="alert"` status bar, and focus jumps to the first invalid field.
3. **Confirmation modal** — `role="dialog" aria-modal`, focus moved to Close, Tab trapped, Escape and backdrop close, focus restored to the submit button; shows a generated reference (`MM-XXXX`), long-form dates, night count, room, guest count and reply address.
4. **The desk aside** — what-happens-next card, check-in/out/hold/cancel figures, and a hand-engraved **SVG plan** of the quarter (Quai des Emaux, Rue Corvane, Place Vaubert, harbour, the house marked with a crossed square) at 43.695° N, 7.271° E.
5. **Concierge FAQ** — six-item accordion, one open at a time, height animated from `scrollHeight`, `aria-expanded` + `aria-controls`, re-measured on resize.
6. **Getting here** — train, air, car, boat.

---

## 4. Asset register

Everything is fetched at runtime from Pexels (verified HTTP 200 with `&fm=jpg`, `naturalWidth > 0` on the live URL). Pexels licence: free for commercial use, no attribution required — credited anyway in the footer.

| # | Pexels ID | Subject | Used in |
|---|---|---|---|
| 1 | `14011664` | marble foyer, twin stairs, chandelier | home L1 hero (1900w) |
| 2 | `29616241` | marble columns and chandelier from the landing | suites page hero |
| 3 | `40495415` | grand stair with brass rail | spare — verified, not shipped (kept for remixes) |
| 4 | `34672180` | Victorian glasshouse, iron ribs, palms | home conservatory band, conservatory hero, Palm Court card |
| 5 | `36388114` | orangerie, palms under glass | suite 307 card |
| 6 | `40624582` | pale bedroom, glass cabinet of bottles | suite 101 card, home teaser |
| 7 | `7587476` | green tiled bathroom, brass tap | suite 108 card |
| 8 | `16655683` | olive wall, buttoned chairs, brass tray | suite 204 card, home teaser |
| 9 | `36767624` | harbour window, amber lamp | suite 303 card |
| 10 | `31387427` | walnut panelling, freestanding bath | suite 402 card, home teaser |
| 11 | `40756965` | teal velvet, reeded panelling | suite 501 card |
| 12 | `19533221` | cocktail in crystal, dark bar | Brass Bar card, pairing card |
| 13 | `16806517` | smoking cocktail on the counter | Quai Noir pairing |
| 14 | `8942297` | green cocktail in a coupe | Green Hour pairing |
| 15 | `30648993` | white porcelain tea service | Belrive Breakfast pairing |
| 16 | `6827327` | tea table, floral porcelain, green chairs | Fern & Verbena pairing |
| 17 | `27524946` | blue-and-white teapot | Smoked Lapsang pairing |
| 18 | `9002798` | singer at a 1930s microphone, saxophone behind | conservatory music band |
| 19 | `12341043` | vintage rotary telephone on white | **cut-out source only** (not referenced by any page) |

### The cut-out hero

`assets/img/phone.webp` — 1100×703, 113 KB, straight alpha.

```
source  : Pexels 12341043 (Paul Seling), 2000w JPEG
tool    : rembg 2.0.92, u2net session, no alpha-matting pass
          (alpha matting OOMs at 2000px in this container; plain u2net is cleaner on white)
cleanup : alpha < 40 zeroed (kills the studio shadow), crop to bbox, 0.5px Gaussian feather
output  : WebP quality 88 — 1100×703, 113 KB
```

It is inlined as a base64 `data:` URI at deploy time because the CodeSandbox Define API stores text only; locally it is a normal file in `assets/img/`.

---

## 5. Craft rules applied (and where they came from)

- **No left-text / right-image hero.** The hero is a stepped diagonal three-column staircase over a four-plane stage; the suites page is a stacked editorial hero with a meta rail; the conservatory is a full-bleed mood stage with a bottom control deck; the reserve page is a headline + desk rail above a two-column form. Four pages, four different shapes.
- **No warm cream, no terracotta, no repeated palette.** Midnight emerald dominates; pearl is the only light surface; brass is hairline-scale; cobalt appears only as the active-state fill.
- **No primitive-shape characters.** The only illustrated element is the real photographed telephone, cut out and floated.
- **Real photography, many layers, 3D depth.** Every plane above is a real photograph or vector linework over one; nothing is a procedural gradient standing in for a room.
- **Original names and copy.** Maison Marlowe, Belrive, the Quai des Emaux, the Quay Quartet, Claire Marlowe-Vaubert, the ledger entries — all written for this build.
- **Interaction honesty.** Every control in the brief is wired: 3 nav states + drawer, 17 filter chips, 10 flip cards, 3 mood buttons, 6 pairing rows, the form, the modal, 6 FAQ rows, 2 reset buttons.

### Accessibility

- Skip link, single `h1` per page, logical heading order.
- `:focus-visible` cobalt outline at 3px offset on every interactive element.
- `aria-pressed` on all toggle buttons (chips, moods, menu rows, flip toggles); `aria-current="page"` in nav.
- Hidden flip faces and the closed drawer are `inert`/`aria-hidden` so the Tab order matches what is on screen.
- Modal and drawer trap Tab, close on Escape, and restore focus to the trigger.
- `aria-live="polite"` regions for the filter result count and the lighting caption; `role="alert"` for form errors.
- `prefers-reduced-motion` disables reveals, the float loop, card flips, the segment swap and the smooth scroll.

---

## 6. Verification (live URL, `https://shf9wm.csb.app`)

Headless Chromium, fresh context per viewport, images allowed to settle, every page scrolled end to end, then a **sequential per-URL image audit** (each `src` loaded on its own and checked for `naturalWidth > 0`) so a lazy-load timing artifact can never be mistaken for a broken asset.

| Viewport | Page | Horizontal overflow | Images loaded / audited | App console errors |
|---|---|---|---|---|
| 1440×900 | home | 0 px | 6 / 6 | 0 |
| 1440×900 | suites | 0 px | 11 / 11 | 0 |
| 1440×900 | conservatory | 0 px | 3 / 3 | 0 |
| 1440×900 | reserve | 0 px | 0 (SVG map only) | 0 |
| 390×844 | home | 0 px | 6 / 6 | 0 |
| 390×844 | suites | 0 px | 11 / 11 | 0 |
| 390×844 | conservatory | 0 px | 3 / 3 | 0 |
| 390×844 | reserve | 0 px | 0 | 0 |
| 844×390 | home | 0 px | 6 / 6 | 0 |
| 844×390 | suites | 0 px | 11 / 11 | 0 |
| 844×390 | conservatory | 0 px | 3 / 3 | 0 |
| 844×390 | reserve | 0 px | 0 | 0 |

Console: the only messages on the live host are CodeSandbox's own preview-wrapper `phishing` CORS check and a 400 on that endpoint — they do not come from the app. (On a 4 GB container, very fast programmatic scrolling at 1440 can also produce `ERR_INSUFFICIENT_RESOURCES` while ten lazy images queue at once; the sequential audit re-requests every one and they all return 200 with real dimensions.)

Interaction matrix, all executed against the live URL:

| Control | Expected | Result |
|---|---|---|
| Hero pointer tilt | `--rx`/`--ry` change on the cut-out | `-1.64deg` / `3.94deg` observed |
| Staircase columns | 3 rendered | 3 |
| Hero cut-out | transparent WebP painted | loaded, `naturalWidth > 0` |
| Filter: floor 1st | 3 of 10 cards | 3 |
| Filter: + garden | 1 card, count "1" | 1 |
| Filter: floor 5 + sea | empty state, count "0" | shown |
| Clear filters | 10 cards | 10 |
| Flip card | flips, front `inert`, plan visible, link `reserve.html?suite=204` | all true |
| Escape on flipped card | unflips | yes |
| Mood: golden / chiaroscuro / volumetric | `data-mood` changes, caption time updates | 19:10 → 22:30 → 17:40 |
| Pairing row | name, price, image swap, `aria-pressed` | "Smoked Lapsang", €11, image loaded |
| Empty form submit | 5 invalid fields + status bar | 5 |
| Same-day departure | "Departure has to be after arrival." | shown |
| Valid submit | modal with reference, 4 nights, Suite 307 | `MM-MWFL`, 4 nights, correct room |
| Escape in modal | closes, focus restored | 0 open |
| FAQ row | expands, closes the previous row | `aria-expanded=true`, 93px panel |
| `reserve.html?suite=402` | select prefilled | "402" |
| Mobile drawer | opens, body locked, Escape closes | all three |

Reproduction scripts live in `maison-verify/` (`vp.mjs <viewport>`, `act1.mjs`, `act2.mjs`, `capture.mjs`, `deploy.py`).

---

## 7. Five-minute remix guide

Ten edits turn this house into another profession. The stage, the staircase, the ledger and the flip cards are the reusable bones; the copy is what you replace first.

### Global (2 minutes)

1. `assets/css/base.css` `:root` — swap the four brand tokens. Keep the 60/30/10 ratio: one ground, one light surface, one accent metal, one functional blue. Suggested sets below.
2. `<title>`, meta description, monogram `<symbol id="i-mark">`, `brand__name` / `brand__sub`, footer disclaimer on all four pages.
3. `assets/js/conservatory.js` → `DRINKS` object: six objects with `kind`, `price`, `name`, `notes`, `pairs`, `img`, `alt`.
4. `assets/js/reserve.js` → `NAMES` map + the `<option>` list in `reserve.html`.
5. `suites.html` — each `.room` is self-contained: `data-floor`, `data-view`, `data-capacity`, the photo, the `<dl>` and the plan `<use href="#plan-suite|plan-grand|plan-salon">`.

### By profession

| Profession | Ground / light / accent | Copy swap | Keep | Drop |
|---|---|---|---|---|
| **Law firm** | `#0B1420` Oxford ink · `#F3F1EA` parchment · `#9A7B3F` muted brass | "Maison Marlowe" → the practice name; "suites" → "chambers"; ledger → reported cases with citations in place of room tags | staircase hero, ledger table, floor plans (re-label as chamber plans), FAQ | mood switcher, drink pairings |
| **Fine dining** | `#101A14` cellar green · `#F5F2E9` linen · `#B8422E` seal red | suite grid → menu by course; conservatory → the dining room's light through service | mood switcher (rename to service: lunch / golden / candlelight), pairing system, hours strip | flip cards (replace with a menu list), rate table |
| **Jewelry** | `#0A0C10` jet · `#F7F6F2` ice · `#C8A24A` gold + `#12336B` sapphire | suites → collections; specs → carat, stone, setting, provenance | four-plane stage (put the cut-out ring at Z +145px), flip cards, engraved map (atelier map) | staircase copy, FAQ (rewrite for sizing) |
| **Theatre** | `#120A14` auditorium · `#F2EDE6` programme · `#D4AF37` gilt + `#7C1D3A` curtain | suites → seating tiers; mood switcher → act lighting plot; pairing → bar list | mood stage (perfect fit), accordion (production credits), hero staircase (as a raked stage) | rate table, group plans |
| **Architecture** | `#0E1418` graphite · `#F1F1ED` paper · `#B08D57` bronze | suites → projects; floor-plan backs → real plan drawings (swap the three `plan-*` symbols for your CAD exports) | everything structural: staircase, ledger (project chronology), plan SVGs, staged hero | drink pairings, FAQ |
| **Luxury real estate** | `#0B1A16` pewter green · `#F6F5F0` chalk · `#A9814A` bronze + `#1F3A93` | suites → listings; ledger → sold archive; reserve → viewing request (keep validation as-is) | filter bar (floor/view/sleeps → floor/beds/view), flip cards, booking flow, engraved map | quartet/music band, tea list |

### The three edits that change the feel most

1. **The hero photograph.** Everything else is neutrally coloured, so a new L1 image (marble → boardroom oak → orchid macro) rebrands the page instantly. Keep the `filter` line in `.l1 img` — it is what welds an unrelated photo into the palette.
2. **The cut-out.** Cut any object (`rembg` CLI: `rembg i in.jpg out.png`) and drop it in `assets/img/`, then point `.stage__cut img` at it. A chair, a ring box, a gramophone, a led lamp — anything with a clean silhouette works at Z +145px.
3. **The staircase copy.** Three columns × four lines set the tone of the whole site. Numbers beat adjectives.

---

## 8. Keywords & aliases

Art deco · artdeco · art-deco · 1920s · 1920's · 20s · twenties · jazz age · jazz-age · jazzage · gatsby · great gatsby · speakeasy · prohibition era · deco hotel · grand hotel · boutique hotel · hotl · hotal · hotel website · hospitality · hospitality template · hotel template · resort · guesthouse · conservatory · conservatory lounge · palm court · orangery · glasshouse · atrium · cocktail bar · bar menu · tea room · afternoon tea · jazz lounge · music programme · concierge · reservation · booking form · suite · suites · rooms · luxury travel · vintage luxury · old hollywood · riviera · côte d'azur · belrive · maison marlowe · marlowe · stepped arch · ziggurat · sunburst · brass · emerald · marble · fluted column · geometric ornament · gold keyline · high contrast · parallax · parralax · paralax · 3d · 3D · depth · multi layer · multilayered · cutout · cut-out · cut out · transparent png · rembg · photoshop cutout · hero · hero section · hero scene · landing page · landingpage · one page · onepage · multipage · 4 page · four page · static site · html css js · vanilla js · no framework · templete · template · tempalte · themplate · portofolio · portfolio · portifolio · showcase · scene · stage · cinematic · editorial · typography · display type · limelight · josefin · self hosted fonts · woff2 · filterable · filters · chips · flip card · flipcard · 3d flip · floor plan · floorplan · accordion · faq · modal · dialog · form validation · date picker · accessibility · a11y · reduced motation · reduced motion · responsive · mobile · landscape · codesandbox · csb.app · live preview

---

*Built for the December 2026 template wave. No build step, no dependencies, no zip archive.*

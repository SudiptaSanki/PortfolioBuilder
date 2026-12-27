# Kairo & Chrome — Y2K / Liquid-Chrome Footwear & Apparel Design Lab template

**A four-page industrial footwear and streetwear design-lab site set in the 2001–2005 "liquid chrome" era: graphite concrete, acid-lime and aero-blue HUD, a four-plane real-photo 3D hero with a `rembg` cut-out sneaker floating over a four-band horizontal accordion, and a hands-on prototype bench — colorway mixer, compare slider, flip spec sheets and a validated showroom booking dialog.**

| | |
|---|---|
| **Live site** | https://shy4xs.csb.app/ |
| **Editor** | https://codesandbox.io/s/shy4xs |
| **Template folder** | `templates/kairo-chrome-y2k/` |
| **Pages** | `index.html` · `archive.html` · `material-lab.html` · `showroom.html` |
| **Stack** | Hand-written HTML + CSS + ES modules. No framework, no build step, no dependency, no CDN request. |
| **Type** | Self-hosted WOFF2 as data URIs — Michroma (display), Space Grotesk (body), JetBrains Mono (HUD, codes, readings). No Google Fonts call. |
| **Photography** | 26 unique Pexels photos, licence-free, served from `images.pexels.com` and pinned with `&fm=jpg` so Chrome gets a JPEG, never an AVIF. |
| **Cut-out** | `assets/img/sneaker-cutout.webp` — a red, black and white high-top sneaker, background removed locally with `rembg` (`isnet-general-use`), 930 × 860, transparent, 169 KB. Inlined as a data URI at deploy time. |
| **Theme** | Y2K / Liquid Chrome · industrial footwear lab · streetwear · sneaker design · material prototyping |
| **Identity** | Kairo & Chrome, Foundry 04, Hackney Wick, London — a fictional footwear and apparel design lab "since 2001". |
| **Colour system** | 60 % Liquid Graphite `#0B0F17` · 30 % Silver Mist `#EEF2F6` · 10 % Acid Lime `#A3E635` + Aero Blue `#38BDF8`. |
| **Hero architecture** | Oversized top-band metallic type over a 4-band horizontal accordion, in front of a 4-plane real-photo 3D stage (no left-text / right-image split). |

---

## 1. What this template is

A complete site for a footwear and apparel design lab that works like a foundry: scan, slice, pour, cure. Drops stay under 400 pairs; every prototype is photographed in the same room it was made. The whole build follows a Y2K crystal-chrome grammar — cold concrete photography, chrome-gradient display type, mono HUD coordinates, acid-lime and aero-blue data accents, glassmorphism used sparingly — without falling back on the tired "dark gradient SaaS hero".

Every page is a real page, not a scroll demo: the drop ledger filters and expands its rows, the compare slider drags and answers to the keyboard, the archive filters on two axes and flips into spec sheets, the Material Lab recolours a live SVG sneaker across 6 × 6 colourways, 5 textures and 4 studio lighting presets, and the showroom booking dialog enforces five real date and slot rules before filing a reference. There are 4 pages, 12 prototypes, 8 ledger rows, 1 compare slider, 6 upper + 6 sole swatches, 5 textures, 4 lighting presets, 4 quick mixes, 7 FAQs, one `<dialog>`, and zero dead controls.

### Page map

| Page | File | What it does |
|---|---|---|
| **Index** | `index.html` | 4-plane 3D hero (concrete → caustic mesh + HUD → oversized `KAIRO // Y2K` type → cut-out sneaker) over a 4-band horizontal accordion, live London lab clock, lime ticker, the lab manifesto, the 8-row **material drop ledger** (state filters + expandable bench notes), the **prototype compare** slider (drag + keyboard + swap + reset), the scan/slice/pour/cure steps, and an "Pour your own" CTA. |
| **Archive** | `archive.html` | **12 filterable footwear/apparel prototypes** (8 footwear + 4 apparel, Drops 01–04) with category × drop filter chips, live count, an empty state with reset, and **3D flip spec-sheet cards** (6 spec rows + bench note + lab link per card). Below: a four-drop release calendar. |
| **Material Lab** | `material-lab.html` | **Interactive colorway & texture mixer**: a live inline-SVG K-04 Acid Hi-Top recoloured by 6 upper swatches, 6 sole swatches, 5 upper textures (Smooth, Liquid Chrome, Aero Knit, Carbon Weave, Caustic) and **4 studio lighting presets** (Softbox, Liquid Chrome, Acid Flash, Night Studio), plus 4 quick mixes, Remix, Reset and Copy spec (clipboard). Below: the material shelf (4 macro-photo cards) and a lighting spec table. |
| **Showroom** | `showroom.html` | The room gallery with visit facts, a reserve band, a **private buyer showroom booking `<dialog>`** with date validation (from tomorrow, 90-day horizon, closed Sun–Mon, Saturday's last slot 15:30) and a filed-reference view, and a 7-question single-open FAQ accordion. |

---

## 2. The four-plane hero, layer by layer

The hero is one `<section class="hero" data-hero>` with a `.hero__stage` that carries `perspective: 1500px; perspective-origin: 50% 40%; transform-style: preserve-3d` and rotates ±3.2° / ∓2.4° with the pointer. Four absolutely positioned planes sit at different `translateZ` values, so the parallax is real depth (rasterised at different scales), not a masked cut-out.

| Plane | Z | Element | What it is | Compensation |
|---|---|---|---|---|
| **L1** | `−180px` | `.hero__l1` | A real Pexels photograph of a **dark brutalist concrete wall** (4115537, Mitchell Luo), `object-fit: cover`, desaturated, with graphite scrims and a faint aero-blue radial wash behind the shoe. | `inset: -9%` + `scale(1.16)` — at 1500px perspective a −180px plane shrinks to 0.893, so 1.16 restores full bleed. |
| **L2** | `−90px` | `.hero__l2` | **Iridescent liquid-chrome caustic mesh & Y2K coordinate HUD**: an inline SVG of six chrome ribbon curves (white → aero blue → acid lime gradients) over a 36px mesh grid, a CSS caustic radial wash, and a separate `hero__hud` overlay with coordinates `51.5450° N · 0.0247° W`, `FOUNDRY 04 — HACKNEY WICK`, a live `Europe/London` lab clock, `PLANE L2 / −090 — CAUSTIC MESH` and `SCAN 04 / 240 PAIRS`. `mix-blend-mode: screen`; ribbons drift on a 17s loop. | `inset: -4%` + `scale(1.07)`; HUD lives outside the transformed plane so its type stays pixel-aligned; hidden under 860px. |
| **L3** | `+40px` | `.hero__l3` | The oversized top-band display line **KAIRO // Y2K** in Michroma at `clamp(40px, 8.5vw, 128px)`: each word is a chrome gradient clipped to the glyphs (white → slate → white → steel → white) with a 10s sheen and stacked `drop-shadow`s; the `//` is acid lime. Above it the eyebrow, below it a 400px sub line and the "Scroll to pour" cue. | `scale(.985)` — a +40px plane grows 1.027, so 0.985 tames it back. |
| **L4** | `+145px` | `.hero__l4` | The **rembg cut-out sneaker** (`assets/img/sneaker-cutout.webp`, a red/black/white high-top): a real Pexels photograph (13131618, Gustavo Gimenez) with the background removed locally, floating with a 7.5s bob, an elliptical floor pool, a pointer-driven translate (±34px / ±22px) + 2.4° rotate, and scroll parallax. | None needed — a +145px plane grows 1.107, which reads as "in front". |

**Pointer tilt & scroll depth.** `home.js` keeps four unitless CSS variables on the hero: `--nx`, `--ny` (pointer, lerped 8.5 % per frame), `--sy` (scrollY clamped to 1.2 × hero height, lerped 14 %) and `--sp` (0 → 1 progress). Every layer turns them into `translate3d(...)` offsets, so the planes slide at different rates; the stage fades to 55 % and the accordion drifts up as you scroll past the fold. Under 860px the stage becomes an in-flow flex column while keeping the same four Z planes (perspective 1200px).

**The 4-band horizontal accordion.** Where the top-band type ends, four glass-bordered bands sit across the bottom of the hero — **01 Chrome Shell**, **02 Aero Knit**, **03 Air Sole**, **04 Raw Edge** — each with its own Pexels photo, number, weight/material meta and a hidden bench note. The open band grows from `flex: 1` to `flex-grow: 2.35` (0.55s ease), its photo lifts from grayscale to colour, and its body opens with `grid-template-rows: 0fr → 1fr`. Bands open on click, on mouse hover (`pointerenter`, mouse only) and on keyboard focus; `←`/`→` rove between band buttons, and `aria-expanded` stays in sync. Under 860px the accordion stacks into four full-width rows that expand in place.

**Reduced motion.** `prefers-reduced-motion: reduce` stops the bob, ribbon drift, chrome sheen, ticker, cue and EQ; JS skips tilt/scroll updates and reveals resolve instantly.

---

## 3. Palette, type and surfaces

```
--graphite    #0B0F17   60 %  page, hero, dark bands, header glass
--graphite-2  #101623          raised dark surfaces
--graphite-3  #161E2E          panels, cards, drawer gradient base
--graphite-4  #1D2739          hover surfaces
--hair        #26324A          dark hairlines
--mist        #EEF2F6   30 %  light scope bands (ledger, archive, shelf, room, FAQ) + text on dark
--mist-2      #D5DDE8          secondary text on dark
--mist-3      #A9B6C7          tertiary / HUD text
--lime        #A3E635   10 %  primary accent: CTA fill, ticker band, live dots, open band border, focus accents
--lime-2      #C8F45F          CTA hover
--blue        #38BDF8   10 %  aero accent: HUD codes, links, caustic mesh, hover glows, compare tag B
--blue-2      #7DD3FC          light-scope blue ink, kicker text
```

Two semantic scopes do the colour work. `:root` carries the dark reading (`--text`, `--text-2`, `--text-3`, `--edge`, `--panel`, `--lime-ink`, `--blue-ink`); `.scope-light` swaps those tokens for ink-on-mist, so any band flips from graphite to Silver Mist by adding one class — header, footer, buttons, chips, tables, cards and inputs all follow. Accent *text* on mist uses the darker `--lime-ink #3F6212` / `--blue-ink #0369A1` so contrast holds, while accent *fills* stay `#A3E635` with graphite ink.

**Chrome gradient** (`--chrome-grad`): `linear-gradient(102deg, #FFFFFF 0%, #D9E3EE 22%, #8FA2B8 42%, #F8FBFE 54%, #C3D1E0 68%, #7E90A8 84%, #EEF2F6 100%)` — used on the hero title (vertical variant), `.btn--chrome`, `.pagehead h1 em`, `.openfile__title`, `.reserve h2`, the lab's Copy button and the texture swatch.

**Type roles:** Michroma 400 for every display line (wide industrial techno of the 2001–2005 era — hero wordmark, section titles, page titles, footer wordmark outline, prototype names, numerals); Space Grotesk 400/500/700 for body and UI copy; JetBrains Mono 400/500/700 for HUD coordinates, codes, chips, labels, ledger figures and form captions. Scale: hero title `clamp(40px, 8.5vw, 128px)` (stacked `clamp(46px, 14vw, 96px)` under 860px), page title `clamp(29px, 5.4vw, 74px)`, section title `clamp(23px, 3.3vw, 46px)`, footer wordmark `clamp(20px, 6.5vw, 96px)`.

**Surface grammar:** dark bands sit on a fixed 5 % SVG film-noise overlay; light bands are clean `#EEF2F6` with white panels and 1px `rgba(11,15,23,.16)` edges; the ledger and tables get a 1px border + deep soft shadow; corner "ticks" (lime L-brackets) mark key photo frames via `.ticks`; buttons are square-cornered (2px radius) mono-uppercase with a 2px hover lift; the fixed header becomes `rgba(11,15,23,.82)` + 16px backdrop blur past 18px of scroll.

---

## 4. Component inventory

| Component | Class / hook | Where | Notes |
|---|---|---|---|
| Header + stuck glass | `.site-head`, `[data-head]` | all | Dark glass after 18px scroll. Header CTA is a link on 3 pages and a `<button data-book-open>` on Showroom. |
| Mobile drawer | `[data-drawer]`, `[data-burger]` | all | Opens under 980px; focus trap, Escape, veil click, close button, resize close, scroll lock. |
| Lab sound toggle | `[data-audio]`, `window.KairoSite.sound` | all | Opt-in Web Audio, built on first press: 54 / 54.6 / 81 Hz saw + triangle **industrial hum** through a 150 Hz lowpass with a 0.09 Hz LFO, a band-passed noise bed, and a square **tactile click** (1180 → 420 Hz, 60 ms) on pointer-down over any control while sound is on. `stats()` exposes `running`, `context`, `level`, `clicks`. |
| London lab clock | `[data-clock]` | index | `Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London' })` — the lab's time, never the visitor's. |
| 4-plane hero stage | `[data-hero]`, `.hero__stage`, `.hero__l1/2/3/4` | index | See §2. `--nx/--ny/--sy/--sp` vars; pointer tilt, scroll parallax, stage fade. |
| Caustic mesh SVG | `.hero__mesh`, `.hero__ribbons` | index | 6 cubic ribbon paths on 3 gradients + radar grid + caustic radial; 17s drift. |
| Coordinate HUD | `.hero__hud`, `.hud--tl/tr/bl/br`, `.hud__cross` | index | Fixed overlay above the 3D stage; hidden < 860px. |
| 4-band accordion | `[data-accordion]`, `[data-band]`, `.band__btn` | index | 4 material bands; flex-grow + 0fr→1fr body; click / hover / focus open; ← → roving; stacks vertically < 860px. |
| Ticker | `.ticker`, `[data-ticker]`, `.ticker__track` | index | Acid-lime marquee, 2 cloned groups for a seamless −50% loop, pauses on hover/focus. |
| Lab manifesto | `.lab__grid`, `.lab__shot`, `.lab__points`, `.stats` | index | B&W studio photo + three numbered claims + 24 / 412 / 09 stats. |
| Material drop ledger | `[data-ledger]`, `[data-ledger-row]`, `[data-ledger-detail]`, `[data-ledger-toggle]`, `[data-ledger-filter]`, `[data-ledger-count]` | index | 8 drops × 6 columns; All / Live 4 / Queued 2 / Archived 2 filters; single-open expandable bench-note rows (6 spec chips each); filters close any open non-matching row; stacks into cards < 640px. |
| Prototype compare | `[data-cmp]`, `[data-cmp-frame]`, `[data-cmp-clip]`, `[data-cmp-handle]`, `[data-cmp-swap]`, `[data-cmp-reset]`, `[data-cmp-read]` | index | 16:10 frame; `--pos` 0–100 drives `clip-path` + seam + handle; pointer drag (frame or handle), `role="slider"` with ← → ±2 %, Shift ±10 %, PageUp/Down, Home/End; Swap sides swaps photos + labels; Reset to 50 %. |
| Pour steps | `.steps`, `.step` | index | Scan / Slice / Pour / Cure cards with outline numerals and hover top-rule. |
| CTA band | `.openfile` | all | Concrete photo bg + dual radial glow, chrome title with lime `<em>`, two actions. |
| Page head | `.pagehead`, `.pagehead__bg`, `.pagehead__meta` | archive, lab, showroom | Photo banner under a graphite scrim and 72px blueprint grid, chrome `<em>` word. |
| Filter chips | `.chips`, `.chip[aria-pressed]` | index ledger, archive | Shared in `base.css`. |
| Archive filters | `[data-arc-cat]`, `[data-arc-drop]`, `[data-arc-count]`, `[data-arc-empty]`, `[data-arc-reset]` | archive | Two chip groups combine with AND: category (All 12 / Footwear 8 / Apparel 4) × drop (All / 01: 2 / 02: 4 / 03: 4 / 04: 2). Apparel × Drop 01 = 0 → empty state with reset. Deep link `#footwear`, `#apparel`, `#drop-03`. |
| Flip spec card | `.flip`, `.flip__inner`, `.flip__face--front/--back`, `[data-flip]`, `[data-flip-close]` | archive | 12 cards; 0.8s `rotateY(180deg)` on a preserve-3d inner; front aria-hidden while flipped (and `pointer-events: none` so the back is clickable); exclusive — opening one closes the others; Escape closes and returns focus; reduced motion swaps visibility instead of rotating. |
| Release calendar | `.arc-notes`, `.dropnote` | archive | Four drop cards, colour-coded top rules, live/queued/archive counts. |
| Bench stage | `[data-bench]`, `[data-bench-stage]` | lab | `--upper`, `--sole`, `--lace` CSS vars + `data-tex` + `data-light` drive the SVG and the 3D stage lighting. |
| Live SVG prototype | `.bench__shoe svg`, `.s-upper`, `.s-sole`, `.tex--*`, path `#upperClip` | lab | 760 × 440 inline SVG: upper, textures clipped to the upper (chrome gradient, knit dot pattern, carbon twill, caustic pattern), heel counter, collar, tongue + label, eyestay, 4 laces + 8 eyelets, side wave stripe, toe cap, mudguard, midsole, air-chamber window, outsole with 13 tread ticks, floor pool. |
| Swatches | `[data-swatch="upper|sole"]` | lab | 6 + 6 round swatches with inset gloss and a difference-blend tick when pressed. |
| Texture options | `[data-texture]` | lab | Smooth / Liquid Chrome / Aero Knit / Carbon Weave / Caustic — cross-fades the clipped SVG overlay (0.35s). |
| Lighting presets | `[data-light-opt]` | lab | Softbox (L1), Liquid Chrome (L2), Acid Flash (L3), Night Studio (L4) — each re-lights the stage with a 0.6s gradient transition and raises/lowers the SVG highlight (`--st-hl`). |
| Quick mixes | `[data-recipe]` | lab | Acid Foundry, Aero Ice, Signal Black, Mist Softbox — one press sets upper, sole, texture and light. |
| Readouts & actions | `[data-code]`, `[data-summary]`, `[data-copy]`, `[data-remix]`, `[data-reset]`, `[data-bench-status]` | lab | Colorway code `KX-04 / CH-GR-CH-L2`; live summary line; Copy spec builds a plain-text spec and uses `navigator.clipboard` with an `execCommand` fallback; Remix never repeats the current value on any axis; Reset returns to Silver Mist / Liquid Graphite / Liquid Chrome / Liquid Chrome. |
| Material shelf | `.tex-grid`, `.tex-card`, `.light-table` | lab | 4 macro-photo material cards + 4-row lighting matrix (preset, Kelvin, key, rim, use). |
| Booking dialog | `<dialog data-book-dialog>`, `[data-book-open]`, `[data-book-form]`, `[data-book-filed]`, `[data-book-ref]`, `[data-book-error]`, `[data-err-for]` | showroom | Native `showModal()`; opens from header, reserve band, drawer and `showroom.html#book`; backdrop click, ×, Cancel, Done and Escape close it; body scroll lock. |
| Form validation | fields `#bk-name/#bk-email/#bk-date/#bk-slot/#bk-interest` | showroom | 11 rules: name ≥ 2 chars, email pattern, date required/valid/from tomorrow/≤ 90 days/no Sundays/no Mondays, slot required, Saturday 17:00 blocked (last slot 15:30), interest required. Errors write inline under the field, set `aria-invalid`, focus the first bad field, and print a `role="alert"` summary. Valid submit files a reference `KX-SHW-YYMMDD-NN` and a summary list. |
| FAQ accordion | `[data-faq]`, `.faq__item`, `.faq__q`, `.faq__a` | showroom | 7 questions, single-open, `grid-template-rows 0fr→1fr`, `aria-expanded`/`aria-hidden`. |
| Reveal on scroll | `.rv`, `.is-in` | all | IntersectionObserver with `--d` stagger; skipped under reduced motion. |

---

## 5. Interactions and rules the build enforces

- **Hero depth** — the four planes literally sit at Z −180 / −90 / +40 / +145 (verified in computed `matrix3d`); pointer movement rotates the stage and translates each layer by a different factor; scroll drives `--sy` / `--sp`.
- **Ledger** — filters count real rows (8 → 4 / 2 / 2), the count line is `aria-live`, expanding row B closes row A, filters close any open row that no longer matches.
- **Compare slider** — `aria-valuenow` tracks the seam at 0–100; pointer drag and keyboard share one `setPos`; Swap swaps both the images and the two tag names; Reset returns to 50.
- **Archive** — filters combine (category AND drop), the count updates live, the empty state appears only at zero, both reset buttons (bar and empty state) restore All × All; flip cards are exclusive and keyboard closable.
- **Material Lab** — every swatch, texture, lighting, recipe, remix and reset writes the same state; CSS variables repaint the SVG (verified via computed `--upper`/`--sole`, texture opacity and stage background); Copy spec writes 8 lines to the clipboard and confirms in the status line, restoring the button label after 1.8s.
- **Booking** — date bounds are recomputed from the visitor's *local* midnight on every open (`min` = tomorrow, `max` = +90 days); the rule set is enforced in JS regardless of the native picker; a filed request shows Name/Company, Email, Date + slot, Focus and Notes; "Make another request" resets the form; closing from the filed view resets it for the next visitor.
- **Nothing is stored or sent** — no localStorage, no cookies, no analytics, no network call from any interaction. The booking reference is generated in the browser and the form says so.
- **Sound is opt-in and quiet** — the AudioContext is only created after the first press; master gain 0.16; clicks only sound while sound is on.
- **Keyboard & focus** — visible `:focus-visible` rings in both scopes (aero blue; white on the compare handle), focus traps in drawer and dialog, Escape closes drawer / dialog / flipped cards, roving arrows in the hero accordion, real `<button>`s with pressed/expanded states everywhere.
- **Reduced motion** — all parallax, bob, drift, sheen, ticker, reveals and flip rotation stop; flip cards become a visibility swap.
- **Mobile & landscape** — drawer closes by button, veil and Escape and fits in 390 × 844 and 844 × 390; ledger becomes stacked cards; archive becomes one column; the lab console stacks stage over controls; the dialog becomes single-column and scrolls inside `100dvh − 24px`.

---

## 6. Files

```
kairo-chrome-y2k/
├── index.html                  hero stage + accordion + ledger + compare + steps + CTA + footer
├── archive.html                12 flip cards + filters + empty state + release calendar
├── material-lab.html           bench console + live SVG + material shelf + lighting table
├── showroom.html               room gallery + reserve band + FAQ + <dialog> booking form
├── sandbox.config.json         {"template":"static"}
├── README.md
└── assets/
    ├── fonts.css               7 @font-face blocks, WOFF2 as data URIs (~240 KB, 175 KB raw)
    ├── css/
    │   ├── base.css            tokens, scopes, type, buttons, chips, header, drawer, pagehead, openfile, footer, reveal
    │   ├── home.css            hero 4-plane stage, HUD, accordion, ticker, lab, ledger, compare, steps
    │   ├── archive.css         filter bar, flip cards (front + spec back), empty state, drop notes
    │   ├── lab.css             bench stage lighting vars, textures, panel, swatches, shelf, light table
    │   └── showroom.css        room gallery/facts, reserve band, FAQ, booking dialog, filed view
    ├── js/
    │   ├── site.js             header, drawer trap, Web Audio hum/clicks, London clock, reveals  (all pages)
    │   ├── home.js             pointer tilt + scroll depth, accordion, ledger, compare slider
    │   ├── archive.js          category × drop filters, count, empty state, flip cards
    │   ├── lab.js              colorway / texture / lighting state machine, SVG vars, recipes, copy
    │   └── showroom.js         booking dialog validation, filed view, FAQ accordion
    └── img/
        └── sneaker-cutout.webp rembg cut-out high-top, 930 × 860, transparent, 169 KB
```

Deploy note: the static CodeSandbox Define API stores text only, so `deploy.py` inlines `sneaker-cutout.webp` as a `data:image/webp;base64,…` URI inside `index.html` at upload time; the local file stays a normal `.webp`.

---

## 7. Remix in five minutes (6+ professions)

Everything profession-specific lives in **copy, photos, the cut-out and two accent tokens**. Do not rebuild the files.

1. **Swap the name and the promise.** `Kairo & Chrome` appears in four `<title>`s, four brand blocks, four footers and the drawer. Replace them all, then rewrite the hero eyebrow, the title line `KAIRO // Y2K` and the hero paragraph. The footer wordmark is a single element per page.
2. **Swap the cut-out.** Export a transparent PNG/WebP of your profession's signature object (about 900–1200px on the long side) and replace `assets/img/sneaker-cutout.webp` — keep the filename and nothing else in the hero changes. Subject tips: a helmet, a snowboard boot, a deck, a headphones pair, a chair, a perfume flacon.
3. **Swap the hero photograph.** Replace the L1 Pexels URL (`.hero__l1 img`) with a dark, textured environment at `w=1920&fm=jpg`, and the four accordion band photos (`.band__img`) with close-ups of your materials.
4. **Re-tune two tokens.** `--lime` and `--blue` (and their light-scope inks `--lime-ink` / `--blue-ink`) in `base.css` carry the accent identity; change those few values and the whole site re-lights. Keep the 60/30/10 split: dark base (60), light mist bands (30), two accents (10).
5. **Re-cast the copy.** Ledger rows, the 12 archive cards, the lab's material cards and the FAQ are plain HTML — rewrite each heading and paragraph in place. In the Material Lab, swap the SVG path colours via `--upper` / `--sole` only; if your product isn't a shoe, replace the inline `<svg>` body with your own silhouette and keep the `.s-upper`, `.s-sole`, `.tex--*` classes and `#upperClip` so all 6 × 6 × 5 × 4 presets keep working.

### Six ready-made recasts

| # | Profession / business | Name | Cut-out subject | Hero photo | Accent pair |
|---|---|---|---|---|---|
| 1 | **Motorcycle gear lab** | Torque & Tarmac | Full-face helmet | Dark workshop / tool wall | `#A3E635` + `#F97316` |
| 2 | **Snowboard & alpine gear room** | Edge & Echo | Snowboard boot in binding | Concrete cable-car station | `#38BDF8` + `#C084FC` |
| 3 | **Skateboard deck workshop** | Deck & Dust | Skateboard deck, side profile | Raw concrete skatepark bowl | `#A3E635` + `#38BDF8` |
| 4 | **Y2K eyewear brand** | Lens & Lash | Wrap-around sunglasses | Brushed chrome studio wall | `#38BDF8` + `#F472B6` |
| 5 | **Audio hardware / headphones** | Tone & Torque | Over-ear headphones | Dark acoustic studio | `#A3E635` + `#38BDF8` |
| 6 | **Industrial furniture studio** | Steel & Slab | Moulded chair | Brutalist concrete loft | `#F97316` + `#38BDF8` |
| 7 | **Fragrance packaging lab** | Vial & Vapour | Glass flacon | Iridescent dark studio | `#C084FC` + `#A3E635` |

Each recast keeps the same four pages: page 1 stays the 4-plane hero + ledger (renamed "drop / release ledger"); page 2 becomes the product archive with 12 flip spec sheets; page 3 stays a surface/category configurator (colourway + texture + lighting is generic to any physical product); page 4 stays a private-appointment booking dialog with the same date rules.

---

## 8. Verification

Headless Chromium (Playwright, `chromium-headless-shell`), local static server and the **live `csb.app` URL**, at **1440×900 · 390×844 · 844×390** on every page.

| Check | Result |
|---|---|
| Automated checks on live `https://shy4xs.csb.app/` | **493 passed, 0 failed** — index 55 / 47 / 47 · archive 35 / 31 / 31 · Material Lab 39 / 35 / 35 · Showroom 48 / 45 / 45 (desktop / mobile / landscape) |
| Horizontal overflow | 0 px on all 4 pages × 3 viewports |
| App console / page errors | 0 (host `phishing` / CORS noise from CodeSandbox excluded) |
| Images | every image `complete && naturalWidth > 0`: index 10 (8 photos + cut-out + CTA), archive 14, Material Lab 6, Showroom 4 — 26 unique Pexels photos, all HTTP 200 with `&fm=jpg` |
| Fonts | `document.fonts.check` true for Michroma, Space Grotesk, JetBrains Mono; zero requests outside `images.pexels.com` |
| Hero planes | computed `matrix3d` Z = −180 / −90 / +40 / +145; `--nx` moves on pointer move; `--sy`/`--sp` update on scroll; cut-out 930×860 loaded |
| Accordion | 4 bands, band 1 open on load, click / focus / ← → move the open band, body height > 0 and aria-expanded sync, band widens on desktop, stacks on mobile |
| Ticker | 2 cloned groups, CSS animation running |
| Ledger | filters → 4 / 2 / 2 / 8 rows, count text updates, row opens with 6 spec chips, single-open, filter closes stale detail row |
| Compare | initial 50, keyboard ±2 / Shift ±10 / Home / End, pointer drag lands on target %, Swap swaps photos + labels, Reset → 50 |
| Archive | 12 cards; filters 8 / 4 / 2(empty) / reset / drop 04 → 2 / footwear+drop 04 → 1 / reset → 12; flip opens with 6 spec rows & fits, Escape closes, exclusive, back button returns focus |
| Material Lab | default code `KX-04 / CH-GR-CH-L2`; upper / sole / texture / lighting change CSS vars, texture opacity, stage background and code; recipe, remix (always changes), reset, copy (clipboard contains the 8-line spec + feedback + button restores) |
| Showroom | dialog opens from band & header; 5-field empty submit; past date, bad email, Sunday, Monday, Saturday 17:00 each rejected with their own message; Saturday 15:30 and weekday 17:00 file `KX-SHW-YYMMDD-NN` with summary; make-another resets; Escape, ×, backdrop and Done close; FAQ 7 items single-open; `#book` deep link opens the dialog |
| Drawer | opens, fits 390 and 844, closes by button, veil and Escape on every page × mobile & landscape |
| Sound | toggles on (`AudioContext` running) and off on every page × viewport |
| Internal links | every relative link resolves (local 200; live pages 200) |
| Screenshots (live) | `downloads/kairo-chrome-y2k-live.png`, `downloads/kairo-chrome-y2k-archive.png` |

---

## 9. Search keywords (typo-tolerant)

Dense aliases so a catalogue search finds this template even when the query is misspelled. Deliberately repetitive.

**Era / style:** y2k, y2k design, y2k aesthetic, cyber y2k, chrome core, 2000s, 2000s website, noughties, early 2000, millennium, liquid chrome, chrome, chrome type, chrome text, chrome gradient, metallic, metallic gradient, iridescent, silver chrome, holographic, caustic, industrial, industrial design, techno, retro futuristic, retrofuturism, futuristic, cyber, HUD, coordinates, brutalist concrete, concrete, graphite, acid lime, aero blue, glassmorphism, glass panel, neon accent, streetwear, graphic, nostalgia, dotcom era, foundry, later 2000s.

**Profession / business:** footwear, footware, shoe, shoes, shoose, sneaker, sneakers, sniker, sneeker, trainers, kicks, high-top, high top, hi-top, mid-top, boots, sole, midsole, outsole, laces, colorway, colourway, color way, material lab, materials, texture, knit, leather, nubuck, suede, rubber, foam, pour-foam, EVA, chrome mesh, apparel, hoodie, streetwear brand, fashion, fashion lab, clothing, garment, capsule collection, drop, material drop, prototype, prototyping, design lab, industrial footwear lab, shoe design, sneaker design, product design, atelier, showroom, private showroom, buyer showroom, wholesale, stockist, lookbook, spec sheet, archive, catalog, catalogue, studio, lighting presets, color mixer, texture mixer, configurator, sneaker configurator, colorway configurator, product configurator.

**Site type / structure:** template, templete, tempalte, templat, themplate, theme, website, web site, site, landing page, landingpage, one page, multipage, four page, 4 page, portfolio, portofolio, portfoli, portfolio site, agency site, business site, brand site, shop site, store site, e-commerce, ecommerce, product showcase, catalogue site, static site, html template, html css, css template, vanilla, no framework, responsive, mobile friendly, retina, sandbox, csb, codesandbox.

**Components / effects:** hero, hero section, 3d hero, 3d stage, 4 plane hero, four plane hero, parallax, parralax, paralax, parrallax, depth, 3d depth, layered, multi layer, cutout, cut out, cut-out, transparent, webp, png cutout, floating object, pointer tilt, mouse parallax, scroll parallax, top-band type, oversized type, accordion, horizontal accordion, 4 band accordion, band accordion, flip card, 3d flip, card flip, flipcard, spec sheet card, compare slider, before after slider, image compare, drag slider, filter, filtering, filter chips, chips, ledger, table, expandable row, color picker, color swatches, swatches, colorway mixer, texture mixer, live preview, svg shoe, svg preview, lighting presets, studio lighting, faq, accordion faq, modal, dialog, booking modal, booking form, form validation, date validation, datepicker, ticker, marquee, sound toggle, audio toggle, web audio, ambient sound, industrial hum, hud overlay, clock, live clock, reveal on scroll, intersection observer, drawer, off canvas, mobile menu, hamburger, burger menu, empty state, clipboard copy.

**Feel / intent:** premium, editorial, boutique, high end, luxury, modern, fashion website template, sneaker store website template, footwear website template, shoe brand website, streetwear brand website, y2k website, y2k template, chrome website, liquid chrome website, industrial website, design lab website, product configurator website, sneaker configurator, colorway configurator, showroom booking website, wholesale buyer site, lookbook site, dark theme, dark website.

**Names / misspellings covered:** kairo, kairo and chrome, kairo chrome, cairo chrome, cairo & chrome, kiro and chrome, kyro chrome, kairo-chrome-y2k, y2k yk2, y2k23, templete, tempalte, templte, templaet, portofolio, portfollio, parralax, paralax, parrallax, parrallx, chorme, chrom, cromo, cronme, sniker, sneeker, snaker, shoose, shoez, footware, foot wear, street ware, streetwere, streetwearr, materila lab, materiall lab, collourway, collorway, colorway, color way, configurater, configurator, validaton, valdiation, datepicker, accordian, acordion, hambuger, hambergur, tickker, marqiue, cuttout, cutt out, glasmorphism, glasomorphism, showrom, show room, prototyps, prototipe, prototye, lookbok.

---

## 10. Credits and licence

- **Photography:** Pexels, licence-free. Contributors by photo id — 4115537 Mitchell Luo · 5710076 & 5710075 Ox Street · 32044923 Richard L · 7500610 Erik Mclean · 20247840 & 20247841 & 10112911 Terrance Barksdale · 13131618 Gustavo Gimenez · 14174469 Luis Quintero · 1461048 Ray Piedra · 27256450 José Martin Segura Benites · 26587834 Rohit Sharma · 16272623 Marlon Alves · 20434266 & 20434268 Yusuf Rendecioglu art · 18788656 Mhajr Invincible · 7383644 Hc Digital · 10180162 Nikita Grishin · 34003824 Dmitry Alexandrovich · 12262095 Deybson Mallony · 2119223 Lucas Pezeta · 5531711 Rachel Claire · 30332804 Israyosoy S. · 29066691 Varfa · 17293347 Pew Nguyen. Every URL is pinned with `&fm=jpg`.
- **Cut-out:** produced locally from Pexels photo 13131618 (Gustavo Gimenez) with `rembg` (`isnet-general-use`), trimmed and contrast-graded in PIL, exported as transparent WebP. No third-party cut-out asset.
- **Fonts:** Michroma (Vernon Adams), Space Grotesk (Florian Karsten), JetBrains Mono (JetBrains) — all SIL Open Font License 1.1, self-hosted as WOFF2 data URIs. No Google Fonts request leaves the page.
- **Template:** original layout, motion, SVG prototype illustration and copy. Kairo & Chrome, Foundry 04, the prototypes, prices, addresses and contacts are fictional; drop dates are invented for the demo. Product names in third-party photographs belong to their owners and are shown only as stock reference imagery.

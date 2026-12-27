# Komorebi Bakery & Mill — Ghibli Pastoral Storybook template

A four-page, zero-dependency static site for an artisan sourdough bakery that mills its own grain. Hand-painted storybook mood (watercolour sky washes, ink-line botanicals, dappled light), built on **real copyright-free photography** in a **four-plane 3D parallax stage** with a **transparent cut-out boule** floating in front of the field.

Use this file to find the template, to understand what it can do, or to re-skin it for another profession. Every searchable alias and common misspelling is collected at the bottom.

---

## 1. Identity & live links

| | |
|---|---|
| **Template name** | Komorebi Bakery & Mill |
| **Folder** | `templates/komorebi-bakery/` |
| **Live site (csb.app)** | https://j2lrm8.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/j2lrm8 |
| **Sandbox template** | static (`sandbox.config.json` = `{"template":"static"}`) |
| **Era / art direction** | Ghibli-inspired pastoral storybook · hand-painted · watercolour + ink-line |
| **Hero architecture** | **Flipped left-bleed panorama + 4-plane real-photo 3D cut-out stage** (no left-text / right-image split) |
| **Pages** | `index.html` · `loaves.html` · `mill.html` · `visit.html` |
| **Tech** | Semantic HTML5, hand-written CSS (no framework), vanilla ES2020 modules-free JS, inline SVG, Web Audio API |
| **Type** | Sentient (display serif) + Switzer (sans), self-hosted as inlined `woff2` data URIs (Fontshare free licence) |
| **Photography** | Pexels (free licence), remote CDN URLs — 20 distinct photographs, all verified `naturalWidth > 0` |
| **Cut-outs** | Python `rembg` (U²-Net) + white-background decontamination: `assets/img/boule.webp` (the hero plane) and `assets/img/wheat.webp` (an alternate sheaf for remixes, not placed by default) |

### Palette (exact hex)

| Role | Name | Hex | Where it lives |
|---|---|---|---|
| 60% | **Linen Mist** | `#F4F7F2` | page ground, rail, cards |
| 30% | **Forest Sage** | `#1E3A2F` | dark sections, header type, buttons |
| 10% | **Sunlit Gold** | `#F59E0B` | CTA fill, timeline thumb, seals, active rules |
| accent | **Morning Sky** | `#BAE6FD` | sky wash, "field note" panel, map water |
| support | Sage Deep / Mid / Soft | `#132018` `#2F5747` `#6F9384` | footer, hover states, icons |
| support | Gold Deep | `#9C5B04` | gold text on light (contrast-safe) |
| support | Ink / Ink Soft | `#17251F` `#4A5F55` | body text / secondary text |

Deliberately **not** warm cream + terracotta: the ground is a cool green-grey linen, the darks are forest green, and the only warm note is a single sunlit gold used for actions.

### Page map

1. **`index.html` — the bakery.** Flipped left-bleed panorama hero (four planes, bake schedule rail), mill story with overlapping arch plates, this week's shelf, field-to-crust process, full-bleed golden-hour quote, the bake week table, visit band, footer.
2. **`loaves.html` — the shelf.** Nine bakes filterable by type, flour and hydration, with a full detail drawer, keyboard stepping, deep links and a pre-order hand-off.
3. **`mill.html` — the mill.** Photo hero with an editorial bottom bar, a live **grain-to-loaf timeline scrubber** (8 stages across 26 hours, play/pause), and a **light-preset switcher** (dappled morning / golden hour / blue dusk) that re-tints the whole page.
4. **`visit.html` — visit & pre-order.** Village hero, interactive hand-drawn SVG map, **pre-order modal with real pickup-date validation**, FAQ accordion, closing band.

---

## 2. What can be done — and how to remix it for another profession

### What this build already does
- Tells a place-story in four pages instead of a one-pager: origin (mill), catalogue (shelf), method (timeline), transaction (pre-order).
- Sells a physical product with an honest, low-tech reservation flow — no cart, no payment, a pickup code and a name in pencil.
- Shows provenance as content: grain table, extraction percentages, stone-dressing rhythm, oven temperatures.
- Lets a visitor *set the light* on the method page — the same copy reads as morning, afternoon or dusk.

### Remix recipe (keep the skeleton, change the nouns)

| Layer to swap | What to change | Keep |
|---|---|---|
| Brand + place | name, village, founding year, "trusted hands" character | serif wordmark over a landscape, `est.` line |
| Hero photograph (L1) | the landscape that carries the promise (field → garden, ridge → coast) | full-bleed left stage + right editorial rail |
| Cut-out (L4) | one object with a clean silhouette, `rembg`-ed | floating at a different Z speed from the photo |
| Catalogue | 8–12 items with 3 filterable attributes | arch cards + detail drawer + deep-link hash |
| Timeline | 6–10 stages of the *process* with 3 numbers each | scrubber + play + light presets |
| Transaction | the thing being reserved (loaf, table, session, shoot) | modal, date/window validation, pickup code |
| Palette | rotate 60-30-10 to a cool or dark family; never warm cream | one gold accent for actions only |

### Cross-profession starting points (all fit this exact layout)

- **Café / tea house** — hero: a misty lane at opening time; cut-out: a pouring pot or cup; catalogue: leaves & brews with "strength / origin / steep" filters; timeline: leaf → wither → roll → roast; transaction: "hold a table" with seating windows.
- **Botanical florist / plant nursery** — hero: a glasshouse aisle; cut-out: a single stem or shears; catalogue: seasonal stems with "light / water / height" filters; timeline: cut → conditioning → arrangement; transaction: "reserve a bunch for Saturday".
- **Organic farm / CSA** — hero: a crop row at dawn; cut-out: a harvest crate; catalogue: weekly share items with "season / soil / storage"; timeline: sow → tend → harvest → box; transaction: "reserve a box for Thursday pickup".
- **Wellness / holistic clinic / doctor** — hero: a quiet treatment room window; cut-out: a mortar or a folded towel; catalogue: treatments with "duration / focus / intensity"; timeline: intake → assessment → session → aftercare; transaction: "request an appointment" (same date validation, no payment).
- **Children's book / illustration studio** — hero: a painted meadow plate; cut-out: the character; catalogue: titles with "age / theme / format"; timeline: thumbnails → sketches → colour → print; transaction: "reserve a signed copy".
- **Pottery / craft atelier** — hero: a kiln yard; cut-out: a thrown vessel; catalogue: glazes & forms with "clay / firing / size"; timeline: wedge → throw → bisque → glaze → fire; transaction: "reserve from the next firing" (date = firing date, window = collection).
- **Photographer / editorial studio** — hero: a location scouting frame; cut-out: the camera; catalogue: series with "format / usage / year"; timeline: brief → shoot → select → grade; transaction: "hold a shoot date".
- **Bakery variants** (closest reuse): patisserie, pizza/wood-fired, cheese dairy, chocolate maker, spice merchant — swap the catalogue attributes and the oven temperatures, keep everything else.

Every remix keeps: the left-bleed four-plane stage, the right story rail with a daily schedule, the sage/linen/gold logic, the arch-image catalogue, the scrubber page and the modal pre-order.

---

## 3. Components, effects & tech stack

### Hero — Flipped Left-Bleed Panorama (four planes)
| Plane | Z / depth | Content | Motion |
|---|---|---|---|
| **L1** background | Z −190px, depth `0.06` | Pexels wheat field below hills at first light (`17023587`, 2000px) | pointer + scroll parallax, slow scale |
| **L2** atmosphere | Z −95px, depth `0.14` | watercolour sky washes (3 blurred blobs), painted cloud SVG, dappled-light layer, animated sun shafts, drifting leaf/wheat silhouettes | 26–90s ambient loops, pointer parallax |
| **L3** type | Z +40px, depth `0.28` | `KOMOREBI` storybook serif wordmark + `Bakery & Mill · Fernhollow` letterspaced line | own parallax rate |
| **L4** cut-out | Z +145px, depth `0.52` | real sourdough boule, background removed with `rembg`, decontaminated against white | float loop (11s), fastest parallax |
| HUD | above L4 | village time, "Stone dressed 12 Nov", stone count | live clock |

Right rail: eyebrow, `h1`, lede, bake schedule with status chips, **"In the flour bin"** note, two CTAs, address/hours line.

### Interactive inventory (all tested)
| Page | Control | Behaviour |
|---|---|---|
| global | header | transparent → frosted linen on scroll; dark-scheme variant on photo heroes |
| global | hamburger drawer | full-screen sage overlay, staggered links, focus trap, `Esc`, resize auto-close |
| global | **sound toggle** | Web Audio ambience (filtered brown-noise breeze + randomised bird chirps + mill-wheel creak), off by default, non-blocking prompt, remembers dismissal |
| global | village clock | `Intl.DateTimeFormat` in `Europe/London`, live in header + HUD |
| global | scroll reveal | `IntersectionObserver`, staggered, disabled under `prefers-reduced-motion` |
| home | depth parallax | one rAF loop; pointer + scroll; smoothed per plane |
| home | panorama quote | scroll drift on the background band |
| loaves | **type chips** | Everything / Sourdough / Brioche & buns / Pastry |
| loaves | **flour select** | Any / Wheat / Rye / Spelt / Emmer |
| loaves | **hydration chips** | Any / 60–70 / 71–80 / 81%+ |
| loaves | live count + empty state + clear filters | count updates, reset appears only when dirty |
| loaves | **loaf drawer** | photo, price, 7-row spec table, pairing, allergens, pre-order link; `Esc`, scrim, ← → stepping, focus trap, `#slug` deep links |
| mill | **timeline scrubber** | 8 stages, 26 hours, range input + clickable ticks, figure cross-fade, live region |
| mill | run/pause | auto-advances every 2.1s, becomes "Run again" at the end |
| mill | **light presets** | dappled morning / golden hour / blue dusk re-tint hero + timeline via CSS custom properties, persisted visually across the page |
| mill | grain table | 4 grains × extraction / protein / use, row hover |
| visit | **pre-order modal** | loaf + quantity stepper + pickup day + window + name + contact |
| visit | **date validation** | no past dates, no same-day, three-week horizon, closed Mon/Tue with a human message, Sunday/Saturday-specific windows disabled, inline errors, `aria-invalid`, focus to first error |
| visit | confirmation | pickup code (`KB-DDMM-NNX`), full summary, no payment taken |
| visit | **village map** | 6 hand-drawn POIs, hover/focus tooltips, legend, "you are here" |
| visit | FAQ accordion | single-open, height-animated, `aria-expanded`/`aria-controls` |
| loaves → visit | **deep-link hand-off** | drawer "Pre-order this loaf" → `visit.html?loaf=slug#preorder`, modal opens with that loaf preselected |

### Files
```
templates/komorebi-bakery/
├── index.html            # panorama hero + story + shelf + process + quote + week
├── loaves.html           # filterable catalogue + detail drawer
├── mill.html             # photo hero + timeline scrubber + light presets + grain table
├── visit.html            # map + pre-order modal + FAQ
├── sandbox.config.json   # {"template":"static"}
└── assets/
    ├── fonts.css         # Sentient + Switzer, woff2 data URIs (~206 KB)
    ├── css/base.css      # tokens, type, header, drawer, footer, divider, reveal
    ├── css/home.css      # hero planes, rail, story plates, shelf, process, panorama
    ├── css/pages.css     # page heroes, filters, catalogue, drawer, timeline, map, modal, FAQ
    ├── js/app.js         # header, drawer, clock, ambience, reveal, parallax, modal helper
    ├── js/loaves.js      # filters + drawer + deep links
    ├── js/mill.js        # timeline + light presets
    ├── js/visit.js       # date validation, pre-order, map, accordion
    └── img/boule.webp · wheat.webp   # rembg cut-outs (boule inlined on deploy, wheat an alternate)
```

### Craft notes
- **No framework, no build step.** ~780 KB of text; the only third-party runtime is the Pexels CDN and the inlined fonts.
- **Deploy path:** CodeSandbox Define API, static template; the two local `webp` cut-outs are base64-inlined at deploy time because the API stores text only.
- **Accessibility:** skip link, semantic landmarks, visible gold focus ring, `aria-expanded`/`aria-pressed`/`aria-current`, focus traps in drawer + modal, live regions for filter count and timeline, `prefers-reduced-motion` kills all parallax/loops.
- **Performance:** `fetchpriority="high"` on the two LCP images, `loading="lazy"` + `decoding="async"` elsewhere, one rAF loop for all depth layers, CSS-only ambient loops (no JS timers for motion).
- **Anti-slop pass:** no pill-badge eyebrow on every heading, no `01 / 02 / 03` section numbering, no hairline rules between every row, no invented telemetry widgets (the numbers are bakery numbers), no Instrument Serif, no gradient mesh hero, no warm-cream palette.

### Photography credits (Pexels, free licence)
Hero field `17023587` · golden-hour band `15985736` · mill `31475708` · millstone `15045286` · flour `6287230` · kneading `35369570` · bouchon/proof `6594569` · stone oven `36891446` · display case `41609412` · wheat ears `19449759` · lane `36910252` · country levain `33988127` · harvest sheaf `38699000` · wholemeal `28354522` · rye `30895274` · spelt cross `30890570` · emmer `36938740` · brioche knots `38975617` · cardamom buns `19803485` · orchard galette `40555244` · cut-out boule source `30890570`.

---

## 4. Search keywords & typo-tolerant aliases

Copy the block below into a marketplace search index, tags field, or `keywords` meta. It is intentionally dense and repetitive: it contains the correct spellings, the art-movement aliases, every remix profession, and the misspellings people actually type.

```
komorebi bakery, komorebi bakery and mill, komorebi template, mill lane bakery, ghibli bakery template, ghibli inspired website, ghibli website template, studio ghibli style website, gibli, gibhli, gibly, ghibly, ghilbi, ghibili, ghiblii, ghibi, ghibl, ghiblli, studio gibli, studio gibhli, anime pastoral, anime bakery, anime website template, japanese pastoral, komorebi sunlight through leaves, storybook website, storybook template, story book website, childrens book style website, fairytale website, fairy tale template, whimsical website, whimsical bakery, cottagecore, cottage core, cottagecore website, cottagecore template, cozy website, cosy website, cozy bakery website, warm cozy bakery, pastoral, pastoral website, pastoral template, idyllic countryside website, english countryside website, village bakery website, watercolor website, watercolour website, watercolor template, watercolour template, water colour, water color style, hand painted website, hand-painted, hand drawn website, handdrawn, hand-drawn illustration website, ink line illustration, botanical illustration website, botanical line art, painted sky, painted clouds, dappled light, dappled sunlight, dappled canopy light, sun shafts, sunbeams, god rays, golden hour website, golden hour bakery, morning light website, artisanal bakery website, artisan bakery template, bakery website template, bakery templete, bakery templet, bakry, bakeryy, bakeshop website, bread website, bread template, bread website template, sourdough website, sourdough bakery website, sourdough starter story, stone mill bakery, stoneground flour, stone ground flour, mill website, watermill website, grain mill website, flour mill website, baker portfolio, baker website, pastry website, viennoiserie website, brioche website, croissant website, cafe website template, café website, coffee shop template, tea house website, tea room website, florist website template, botanical florist website, plant shop website, nursery website template, flower shop website, organic farm website, farm shop website, csa website, farmers market website, wellness website template, holistic clinic website, clinic website template, doctor website template, docter, doctir, wellness studio website, spa website template, therapist website template, childrens book studio, illustration studio website, illustrator portfolio, artist studio website, pottery website template, ceramics studio website, craft atelier website, atelier website, handmade shop website, maker website, small business website template, portfolio, portofolio, portfoli, portofolios, portfolio website, portfolio template, portofolio template, webflow alternative, static site template, four page website, 4 page website, multi page template, multi-page static site, responsive website template, mobile friendly template, parallax, parralax, paralax, parralex, parralex, parallex, parrallax, 3d parallax, 3d website, 3d website template, 3d layered website, multi layer parallax, multi-layer, depth parallax, scroll parallax, scroll driven website, mouse parallax, pointer parallax, cutout, cut out, cut-out, cutout hero, transparent png hero, transparent background hero, rembg, background removal, isolated product hero, product cutout, floating product, floating loaf, floating object website, hero image cutout, layered hero, hero layers, left bleed hero, left-bleed panorama, full bleed panorama, panorama hero, flipped hero, non split hero, no split hero, editorial hero, immersive hero, full screen hero, story rail, editorial rail, schedule rail, bake schedule, bakery schedule, opening hours section, preorder, pre-order, pre order, reservation form, reservation modal, pickup modal, pickup validation, date validation, booking modal, no payment booking, pickup code, faq accordion, accordion, tabs, filters, filterable catalogue, product filter, hydration filter, flour filter, sortable catalogue, product drawer, side drawer, detail drawer, quick view, modal, popup, map, hand drawn map, illustrated map, svg map, village map, interactive map, timeline, timeline scrubber, range slider, process timeline, fermentation timeline, grain timeline, play pause timeline, light switcher, theme switcher, atmosphere switcher, day night switcher, colour theme toggle, color preset, dark mode alternative, web audio, ambient sound, birdsong, sound toggle, mute toggle, svg illustration, inline svg, botanical divider, leaf divider, arch image frame, arched images, arch cards, serif display, sentient font, switzer font, fontshare, self hosted fonts, variable font, no framework, vanilla js, html css js, zero dependency, static html, static template, codesandbox, csb.app, live preview, responsive, mobile menu, hamburger menu, drawer menu, accessible, a11y, prefers reduced motion, focus trap, keyboard navigation, seo friendly, open graph, ghibli pastel, pastel green website, sage green website, forest green website, sky blue website, gold accent website, linen background, 60-30-10 color, colour palette, palette template
```

**Primary profession:** artisan sourdough bakery & stone mill.
**Secondary / remix professions:** café, tea house, florist, botanical nursery, organic farm, CSA, wellness clinic, holistic doctor, children's book studio, illustrator, pottery atelier, craft maker, photographer.

---

## 5. Verification record

Machine log: `komorebi-verify/verify-report.json` (raw JSON from the headless run).

**Build:** 13 files · 792,432 characters · deployed to `https://j2lrm8.csb.app/` (static template, `sandbox.config.json` = `{"template":"static"}`).

### Layout, images and console — 3 viewports × 4 pages on the live URL

| Viewport | home | loaves | mill | visit |
|---|---|---|---|---|
| **1440 × 900** | 0 px overflow · 9/9 images · 0 errors | 0 px · 10/10 · 0 | 0 px · 9/9 · 0 | 0 px · 1/1 · 0 |
| **390 × 844** | 0 px overflow · 9/9 images · 0 errors | 0 px · 10/10 · 0 | 0 px · 9/9 · 0 | 0 px · 1/1 · 0 |
| **844 × 390** | 0 px overflow · 9/9 images · 0 errors | 0 px · 10/10 · 0 | 0 px · 9/9 · 0 | 0 px · 1/1 · 0 |

Every `<img>` reports `naturalWidth > 0`. The only console messages are CodeSandbox's own preview-gate `phishing` CORS/400 pair, which belong to the host, not the site (filtered out by the harness; styled state re-checked separately: 3 stylesheets, `position: fixed` header, `#F4F7F2` ground on every page).

### Interactions exercised (all passing)

- **Depth parallax** — after scrolling 1000 px, L1 background moved −17.26 px and L4 cut-out moved −149.56 px: planes separate as designed.
- **Menu drawer** — hamburger opens (focus trapped, body locked, `visibility: visible`), `Esc` closes and restores scroll.
- **Catalogue filters** — 9 → 6 (sourdough) → 1 (rye) → 1 (rye + 81%+), counter reads "1 on the shelf", reset returns 9.
- **Loaf drawer** — opens on *Rindle rye* with £6.80, 84% hydration and `visit.html?loaf=rindle-rye#preorder`; `→` steps to *Spelt cross*; `Esc` and scrim close; `#emmer-field-loaf` deep link opens that loaf on load.
- **Timeline** — 8 stages, `00:00` "Grain in the loft" → `20:00` "The deck oven", exactly one figure active, play toggles `aria-pressed="true"`, ticks aligned to the thumb travel (0, 181, 365, 549, 733, 917, 1101, 1285 px).
- **Light presets** — Golden hour sets `body[data-atmos="golden"]`, `aria-pressed="true"`, tint `rgba(245,158,11,.2)`; Blue dusk `rgba(46,79,120,.3)`.
- **Map** — hovering *The mill* POI shows the tooltip with the right title.
- **FAQ** — opens to 96 px, closes; `aria-expanded` stays in sync.
- **Pre-order modal** — opens; empty submit returns summary + per-field errors ("Choose a pickup day.", "We need a name for the bag."); Monday 21/12 rejected with *"Mondays are closed — the stones get dressed. Try Wednesday to Sunday."*; Wednesday 16/12 accepted, hint "open 07:00 – 15:00", four windows enabled; 3 × Emmer = £22.20; confirmation shows code `KB-1612-03T`, loaf, quantity, date and window; closing returns to the page.
- **Mobile** — modal fits inside 844 px (12 → 832 px), no overflow; brioche filter returns 2 cards; catalogue still 0 px overflow.

### Screenshots

`downloads/komorebi-bakery-live.png` (hero, 1440 × 900) and `downloads/komorebi-bakery-loaves.png` (catalogue, 1440 × 900). Captured from the identical static build rather than through the `csb.app` host, because the host overlays its own "Open Sandbox" chip in the corner; the live URL renders the same pixels otherwise.

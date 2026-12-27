# Maison Verbena — 1900s Belle Époque / Art Nouveau Botanical Perfumery Template

> **A four-page, zero-dependency static site for a fictional 1904 Grasse botanical perfumery & distillation maison.** Real Pexels photography, a 4-plane 3D parallax hero with an index-first directory, a `rembg` cut-out flacon, self-hosted WOFF2 fonts, an opt-in Web Audio glass-chime / conservatory ambience, twelve filterable essences with 3D flip formula backs, an interactive Canvas 2D alembic lab, and a private blending salon with date validation.

---

## 1. Identity & live links

| Field | Value |
|---|---|
| **Template name** | Maison Verbena — Parfumerie botanique, Grasse · fondée en 1904 |
| **Folder** | `templates/verbena-nouveau-1900s/` |
| **Era / art direction** | 1900s Belle Époque · Art Nouveau (whiplash linework, gilded rim glow, arched plates, small-caps ledger labels, sculpted serif display) |
| **Profession** | Botanical perfumery & distillation maison (nez / perfumer, alambic atelier, private blending salon) |
| **Live preview** | https://q8vc96.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/q8vc96 |
| **Pages** | `index.html` · `essences.html` · `still-lab.html` · `salon.html` |
| **Stack** | Pure HTML5 + modern CSS + vanilla ES5-safe JavaScript. Zero dependencies, zero build step, no `package.json`. |
| **Hosting shape** | Static — deployed via CodeSandbox Define API with `sandbox.config.json` = `{"template":"static"}`. The rembg cut-out is inlined as a `data:` URI on deploy; fonts are embedded as `data:font/woff2` in `assets/fonts.css`. |
| **Screenshots** | `downloads/verbena-nouveau-1900s-live.png` · `downloads/verbena-nouveau-1900s-essences.png` |
| **Verification** | 258 / 258 live checks passed at 1440×900, 390×844 and 844×390 — see §9 |

### Page map

| # | Page | Role | Key moments |
|---|---|---|---|
| 01 | `index.html` | Index-first directory hero over a 4-plane real-photo 3D stage + harvest ledger | Sculpted `VERBENA · 04` (8 depth layers), floating rembg flacon with pointer tilt + scroll parallax, 01–06 directory that focuses the stage, filterable & sortable 12-lot harvest ledger, letter form |
| 02 | `essences.html` | Catalogue of the twelve essences | Filter chips (Toutes / Fleurs / Agrumes / Herbes / Résines / Bois), accent-insensitive search, 12 arched cards that 3D-flip to formula backs (notes, extraction, harvest, yield, origin, price), « carnet de dégustation » saved to `localStorage` |
| 03 | `still-lab.html` | L'Alambic — interactive distillation lab | Canvas 2D copper alembic (cucurbit, furnace, swan neck, coil condenser, Florentine essencier), 4 botanical charges, maceration 0–21 days, steam temperature 60–130 °C with 4 zone scale, 4 light presets (Aurore / Verrière / Bougie / Crépuscule), run / stop / reset, distillation journal (Première / Fleur / Seconde / Brûlée) |
| 04 | `salon.html` | Le Salon de composition — private booking modal + FAQ | Three formules (Découverte 60 min 85 €, Composition 90 min 140 €, Signature 3 h 260 €), tier buttons preselect the modal, full date validation (past, same-day, Sunday–Monday closing, 90-day window), success recap with `VS-YY-NNNN` reference, 7-question single-open FAQ accordion, deep link `#reserver` |

---

## 2. The 4-plane hero stage (Index-First Directory + Floating Cutout)

The hero is **not** a two-column split. It is a single full-bleed perspective stage (`perspective: 1300px`, `perspective-origin: 56% 46%`) holding four planes at real CSS `translateZ` depths, with the `01–06` directory rail floating above it on the left and the caption / depth register in a bottom editorial bar.

| Layer | Z | Content | Source / file | Motion |
|---|---|---|---|---|
| **L1 — Photograph** | `−180px` | Grand botanical glasshouse: palms, ferns and orchids under a glass roof, graded to deep botanical forest (`sepia .22 · saturate .78 · brightness .6 · hue-rotate −10deg` + forest tint, ochre radial glow at 73 % 48 %) | Pexels photo **6664546** (`w=1920&fm=jpg`) | Pointer tilt `±10 / 7px`, scroll parallax `+70px`, `scale(1.3)` to cover the Z recession |
| **L2 — Whiplash SVG** | `−90px` | Hand-authored Art Nouveau organic whiplash linework: flowing stems, curling tendrils, leaf buds, carmine accent berries, gilded halo rings around the flacon, double hairline frame, gold stroke glow filter | Inline `<svg viewBox="0 0 1440 900">` (`#goldStroke`, `#haloGold`, `#goldGlow`) | Pointer tilt `±20 / 13px`, scroll `+34px`, two vine groups drift on 16 s / 21 s loops; hue shifts when directory items 02 / 04 / 05 are hovered |
| **L3 — Sculpted type** | `+40px` | `VERBENA · 04` sculpted serif display in Cormorant Garamond 600: one hidden base line + **7 extruded depth layers** (`translateZ(−2.4px × i)`, hand-tuned bronze gradient `#241a0b → #a47a2c`) + one front layer with cream→ochre `background-clip: text` gradient at `translateZ(6px)` | Inline `<h1 aria-label="Verbena · 04">`; layers built by `home.js` (`buildTitle()`) | Pointer tilt `±12 / 8px` + `+4vw`, scroll `−46px` (moves slower → sinks as you scroll) |
| **L4 — Floating cutout** | `+145px` | Real photograph of an amber glass atomiser flacon with brass collar, background removed with `rembg` (`isnet-general-use`), trimmed & exported as 442×1100 WebP (`assets/img/flacon.webp`, 52,988 bytes; inlined as data URI on CodeSandbox) | Pexels photo **7796498** → local rembg cut-out | Inner float loop (7.5 s, `translateY ±14px`, rotate ±1.2°), pointer tilt `±26 / 18px` + `rotateY / rotateX` on `#flaconWrap`, scroll `−96px` (lifts faster); gilded halo + `N° IV` glass badge at `translateZ(30px)` |

**Index-first directory (`#heroIndex`)** — an `ol` of six links `01 La Maison · 02 Les Essences · 03 L'Alambic · 04 Le Salon · 05 La Récolte · 06 La Lettre`, each with a serial number, serif title, italic descriptor and arrow. Hover / focus:
- adds `.is-active` (italic title, ochre wash, arrow slides in),
- sets `data-focus="0X"` on the stage, which re-grades the L2 linework hue,
- rewrites the bottom caption (`#heroCaption`, `aria-live="polite"`) with the item's sentence; pointer-leave resets to `01`.

**Parallax engine (`home.js`)** — pointer position and scroll progress are lerped (`0.075` pointer, `0.14` scroll) in a `requestAnimationFrame` loop and written to `--px`, `--py`, `--scrolly` CSS variables on `#stage`. An `IntersectionObserver` pauses the loop when the hero leaves the viewport. Under `prefers-reduced-motion: reduce` the variables stay at 0 and no loop runs. The hero also responds to touch via pointer events, and the mobile / landscape layouts reposition the directory to a bottom sheet (2-column grid on portrait phones, horizontal scroll strip at ≤ 500 px height).

**Depth register** — the bottom bar carries `L1 −180 · L2 −90 · L3 +40 · L4 +145` as a plate register (hidden below 1180 px).

---

## 3. Design system

### Palette (60 / 30 / 10)

| Role | Token | Hex | Share & usage |
|---|---|---|---|
| Ground | `--forest` | `#0A1612` | **60 %** — page base, dark sections, cards, footer |
| Deep shade | `--forest-deep` | `#060F0C` | footer, hero base, lab stage |
| Raised forest | `--forest-2 / --forest-3` | `#0E1F19` / `#13291F` | panels, cards, toasts |
| Light ground | `--alabaster` | `#F1F5F2` | **30 %** — La Maison, harvest ledger, essences catalogue, FAQ, journal sections |
| Light shade | `--alabaster-2` | `#E4EBE6` | borders and quiet fills on light sections |
| Accent 1 | `--ochre` | `#D49B38` | **10 %** — gilded rules, borders, eyebrows, links, primary buttons, SVG linework |
| Accent 1 soft / deep | `--ochre-soft` / `--ochre-deep` | `#E8C57C` / `#9E6F21` | highlights / text on light grounds (contrast-safe) |
| Accent 2 | `--carmine` | `#BE185D` | **10 %** — seals, 「Première」 grade, live dot, featured tag, focus accents, error states |
| Ink on light | `--ink` / `--ink-soft` / `--ink-faint` | `#0A1612` / `#3A4B44` / `#6C7C75` | text hierarchy on alabaster |

Body text on forest is `#F1F5F2` at 0.76–0.82 opacity (≥ 7:1); on alabaster ink is `#0A1612` / `#3A4B44` (≥ 7:1). No pure black, no warm cream default; the two accents never fill large areas.

### Typography — self-hosted WOFF2, no Google CDN

`assets/fonts.css` (469,560 bytes) holds **11 latin faces** as base64 `data:font/woff2` (349,128 bytes raw):

| Family | Faces | Role |
|---|---|---|
| **Cormorant Garamond** | 400, 500, 600, 700 + italic 400, 500, 600 | Sculpted display `VERBENA · 04`, all headings, italic accents, prices, French quotes, card names, captions |
| **Tenor Sans** | 400 | Body copy, form fields value text, UI labels |
| **Cormorant SC** | 500, 600, 700 | Small-caps ledger labels, eyebrows, chips, buttons, navigation, serial numbers |

Font sizes use `clamp()` for fluid scales (`clamp(2.9rem, 7.4vw, 7.6rem)` hero title; `clamp(2.2rem, 4.6vw, 4.1rem)` section headings).

### Ornament kit (injected by `site.js` → `.orn[data-orn]`)

- `divider` — mirrored whiplash flourish with central lozenge (footer, section rules).
- `whiplash` — large curling stem art used as page-hero watermark (`opacity .22`).
- `stem` — vertical tendril (spare).
- Brand roundel — inline SVG monogram: double ring, whiplash « V », seed dot.
- Signature squiggle in La Maison (inline SVG stroke).

### Filigree details

Arched plate radii (`190px 190px 14px 14px` on essence cards; `160px` on tea cards & room figures; `999px` on the founder portrait); glass header (`backdrop-filter: blur(16px)` + hairline after 24 px scroll); gilded rim glows (radial ochre); dotted hairlines in formula backs; `✦` list bullets; serif drop cap in La Maison; giant ghost `1904` watermark.

---

## 4. Component inventory

### Shared chrome (`site.js`, `base.css`)
| Component | Behaviour | Accessibility |
|---|---|---|
| Fixed header `#siteHead` | Transparent over hero → dark glass `.is-scrolled` after 24 px | `nav aria-label`, `aria-current="page"` on the active link |
| Brand lockup | Roundel + wordmark linking to `index.html` | text label |
| Sound toggle `#soundToggle` | Opt-in Web Audio; `aria-pressed`, state text **Éteint / Éveillé**, title, active equalizer bars, toast feedback | `aria-label` describes both states; starts OFF |
| CTA `Réserver` | Navigates to `salon.html#reserver` (opens modal there) | `.btn-gold` |
| Burger `#navToggle` + drawer `#mobileNav` | Opens under 980 px; locks body scroll; closes on Escape, link click, resize > 980; focus moves to first link and returns to burger | `aria-controls`, `aria-expanded`, `aria-label` swap, `hidden` when closed |
| Mobile drawer | Six numbered links + address + CTA; portrait grid 2-col; short landscape 2-col grid with scrollable content | real links, visible focus |
| Skip link | « Aller au contenu » | appears on focus |
| Toast `.toast` | Bottom-centred feedback, `role="status"` | auto-dismiss 2.6 s |
| Reveal system | `[data-reveal]` fade/rise via IntersectionObserver; `.js` class added in head so content is visible without JS; disabled for reduced motion | content never hidden without JS |
| Footer | 4-column grid: brand, Sommaire (01–06), Atelier, address / hours / tel / mail; divider ornament; bottom credits with auto year | `<address>`, real `tel:` / `mailto:` links |

### `index.html`
- **Hero stage** — `#stage`, `.plane-l1…l4`, `#heroIndex`, `#heroCaption`, `#flaconWrap`.
- **La Maison** — drop-cap editorial copy, squiggle signature, arched portrait collage with offsets, carmine wax seal, 4-stat band (1904 · 12 · 72 h · 4).
- **Essences teaser** — 4 arched cards (Iris, Jasmin, Rose, Tubéreuse) with hover zoom, price + « Fiche → ».
- **L'Alambic teaser** — framed copper still photo with caption plaque, 72 h stamp, three numbered steps (Macération, Chauffage lent, Fleur de Florentine), CTA to `still-lab.html`.
- **Harvest ledger `#ledgerTable`** — 12 lot rows (`Lot, Récolte, Botanique, Origine, Altitude, Rendement, Qualité`), chips filter by family (Tous 12 · Fleurs 5 · Agrumes 2 · Herbes 1 · Résines 2 · Bois 2), sortable Rendement column (`aria-sort` ascending/descending; 0,03 % ↔ 1,10 %), live count `#ledgerCount`, mobile card reflow with `data-label` captions.
- **La Lettre `#lettreForm`** — inline validation (empty → error; regex-fail → « …ne semble pas complète »; valid → success line + reset + toast), `aria-invalid`, `role="status"` message.

### `essences.html`
- **Toolbar** — family chips `[data-ffilter]`, search `#essenceSearch` (normalises accents: « cedre » finds cèdre), carnet badge `#carnetBadge` / `#carnetCount`, live count `#essenceCount`, hint line.
- **Grid `#essenceGrid`** — rendered from `ESSENCES` data in `essences.js` (12 objects). Card front: Pexels photo, family pill, serial + origin, name, latin/subtitle, 2-line description, « Voir la formule ↻ ». Card back: `N° XX — Formule`, name, italic description, **Tête / Cœur / Fond** notes, 4 specs (Extraction, Récolte, Rendement, Origine), price (`Extrait 30 ml — xx €`), carnet button, « Retourner la carte ↺ ».
- **Flip mechanics** — `.flip` is `role="button" tabindex="0" aria-pressed`; click toggles; Enter/Space toggles; Escape unflips; hidden face gets `inert`; carnet click does not flip; flipping persists through filter.
- **Carnet** — `[data-carnet]` buttons toggle `aria-pressed` + label (Ajouter au carnet ↔ Au carnet ✓), badge count, `localStorage` key `verbena-carnet-v1` (namespaced, try/catch).
- **Empty state `#essenceEmpty`** — shown when filter+search yield 0; `#essenceClear` resets both.
- **Outro band** — two link cards to L'Alambic and Le Salon.

### `still-lab.html`
- **Canvas stage `#alembicCanvas`** (virtual 900×740 space, DPR-aware, `ResizeObserver`) — hand-drawn copper still: brick furnace with arch and animated flames, pear-shaped cucurbit with liquid, bubbles and copper shine, onion still head + swan neck, coil condenser tank with glass-water tint and flange rings, Florentine essencier with rising hydrolat and golden essential-oil layer, feed pipe with travelling droplets, steam wisps, gilded motes, Art Nouveau arcs. Narrow stages (< 520 px) scale to 0.76 so the still clears the caption overlay.
- **Stage overlays** — live plate with pulsing dot (`.is-running`), steam temperature readout `#stageTemp`, light caption `#lightName` / `#lightCaption`.
- **Light presets** `[data-light-btn]` — **Aurore** (rose dawn, head notes), **Verrière** (diffuse glasshouse daylight — reference), **Bougie** (candle — winter maceration), **Crépuscule** (amber dusk — base notes). Each swaps the CSS stage gradient, canvas palette (copper / flame / steam / accent / glow / brick) and caption; exclusive `aria-pressed`.
- **Charges** `[data-charge]` — Iris Pallida (96–106 °C, 18 j, 0,14 % base), Jasmin (92–102 °C, 12 j, 0,32 %), Rose Centifolia (86–96 °C, 8 j, 0,10 %), Lavande Fine (100–110 °C, 14 j, 0,48 %). Changing charge updates zone hint, maceration hint, metrics, status.
- **Macération range** `#maceraRange` 0–21 days with `--fill` track gradient, `<output id="maceraOut">`.
- **Température range** `#tempRange` 60–130 °C step 1, `<output id="tempOut">`, 4-zone bar (Tiède / Douce / Vapeur / Brûlé) with moving `#zoneMarker`; `aria-describedby="zoneDesc"`.
- **Metrics** — Débit (ml/h), Rendement prévu (%, `toFixed` French comma), Note dominante, Phase; alert styling above 112/115 °C.
- **Status line `#stillStatus`** (`role="status" aria-live="polite"`): rests / running / finished (Première / Fleur / Seconde / Brûlée) / interrupted / reset.
- **Actions** — `#runBtn` (Lancer → Relancer), `#stopBtn` (disabled unless running), `#resetBtn`. During a run: charge buttons, ranges and run are locked, stage gets `.is-running`, progress runs 6.5 s (reduced-motion: completes in 220 ms).
- **Journal `#journalBody`** — newest run prepended with time `HH:MM:SS`, charge, maceration, temperature, yield, grade pill (Première / Fleur / Seconde / Brûlée); interrupted runs are not journaled; `#journalCount`.

### `salon.html`
- **Hero** — breadcrumb, CTA `#openSalonTop` + anchor `#formules`.
- **Formule cards** — Découverte 60 min / 85 €, **Composition 90 min / 140 €** (featured forest card + carmine « La plus demandée » tag), Signature 3 h / 260 €. Buttons `data-tier="…" data-open-salon` preselect the tier in the modal.
- **Room triptych** — three Pexels photos with italic captions.
- **FAQ accordion `#accordion`** — 7 questions, single-open, `aria-expanded` + `aria-controls`, panels `role="region"` with `hidden`.
- **Info card** — address, hours, closing days, access, phone, email, CTA.
- **Modal `#salonModal`** — `role="dialog" aria-modal="true"`, labelled by title, described by intro; opens from any `[data-open-salon]`, from `salon.html#reserver` hash (load + hashchange) ; closes on ×, Annuler, Escape, backdrop mousedown, success Fermer; body scroll locked; focus moves to first field (or success button) and returns to the opener; Tab / Shift+Tab trapped inside; `getFocusable()` skips hidden/disabled nodes.
- **Form `#salonForm`** — Nom (required, ≥ 2 chars), Courriel (required, regex), Date (`type=date`, JS min = tomorrow, max = +90 days), Heure (select: 10:00, 11:30, 14:30, 16:30), Formule (Découverte / Composition / Signature), Invités 1–4, Notes olfactives (optional). Inline `role="alert"` errors with `aria-invalid`; focus to first invalid field.
- **Date validation rules** — empty → error; unparseable → error; **past date** → « Cette date est passée… » ; **today** → « …au moins la veille… » ; **Sunday or Monday** → « La maison est fermée le dimanche et le lundi… » (matches the opening hours shown in the footer) ; **beyond 90 days** → « …ouvertes 90 jours à l'avance… ». Valid dates (Tue–Sat, tomorrow → +90 days) clear the error.
- **Live summary `#formSummary`** — updates on date / heure / formule / invités change (« Créneau demandé : mardi 22 décembre 2026 à 14 h 30 — formule Composition, 1 personne. »).
- **Success view `#salonSuccess`** — check seal, headline, personalised sentence, recap `<dl>` (Nom, Courriel, Date longue, Heure, Formule, Invités, Notes), reference `VS-YY-NNNN` (`#successRef`), note about 24 h confirmation / 48 h free change, Fermer + Nouvelle demande. Last request saved to `localStorage` `verbena-derniere-demande`.

---

## 5. Real photography manifest (all Pexels, `&fm=jpg`, verified HTTP 200 and `naturalWidth > 0`)

| Pexels ID | Subject | Used on |
|---|---|---|
| 6664546 | Botanical glasshouse walkway with orchids | `index` hero L1 (w=1920) |
| 8450227 | Perfumer at rows of essence bottles | `index` La Maison (w=1200), `salon` triptych (w=900) |
| 29746445 | Vintage apothecary jars & brass scales | `index` La Maison (w=900), `salon` triptych (w=900) |
| 5902401 | Purple iris close-up | `index` teaser, `essences` N° 01 Iris Pallida |
| 37734736 | White jasmine on dark ground | `index` teaser, `essences` N° 02 Jasmin |
| 13075367 | White rose petals on black | `index` teaser, `essences` N° 03 Rose Centifolia |
| 16572537 | Pink orchid macro on black | `index` teaser, `essences` N° 04 Tubéreuse Nuit |
| 28792582 | Copper distillation equipment, brick wall | `index` L'Alambic (w=1400) |
| 27011168 | Frangipani / ylang flowers | `essences` N° 05 Ylang-Ylang |
| 7373480 | Dried lavender in glass jar | `essences` N° 06 Lavande Fine |
| 15430929 | Green citrus on branch | `essences` N° 07 Bergamote |
| 19549322 | Tangerine on branch, low light | `essences` N° 08 Mandarine Verte |
| 4963318 | Vanilla pods on white marble | `essences` N° 09 Vanille Bourbon |
| 10402255 | Glass & flowers with smoke | `essences` N° 10 Encens Blanc |
| 32973732 | Moss on tree bark | `essences` N° 11 Mousse de Chêne |
| 6468452 | Palo santo & white sage bundle | `essences` N° 12 Santal de Mysore |
| 8450521 | Mortar, dried petals, oil bottles | `salon` triptych (w=900) |
| 8450356 | Marble mortar & bottles with herbs | `salon` info card (w=900) |
| 7796498 | Amber atomiser flacon (source for cut-out) | `index` L4 — processed to `assets/img/flacon.webp` |

**Cut-out provenance**: Pexels 7796498 (2400 px source) → `rembg` 2.0.92 `isnet-general-use` session → alpha-trimmed (`alpha > 60`, 10 px pad) 529×1316 → resized to 442×1100 → WebP q88 (52,988 bytes, transparent). No copyrighted Pinterest or Envato assets.

Total per page: `index` 8 Pexels + 1 local cut-out (9 `<img>`) · `essences` 12 Pexels · `still-lab` 0 (Canvas) · `salon` 4 Pexels. 18 unique Pexels IDs.

---

## 6. Sound design — opt-in Web Audio (`site.js` → `Sound`)

Default **off**; nothing is created until the first click (browser gesture policy respected).

- **Conservatory air** — 3 s looping brown-noise buffer → bandpass 560 Hz Q 0.55 → gain 0.2, with a 0.07 Hz LFO (depth 0.08) for slow breeze movement.
- **Glasshouse drone** — three sine oscillators D3 (146.83 Hz), A3 (220 Hz), F#4 (369.99 Hz) at gains 0.05 / 0.036 / 0.02.
- **Glass chimes** — every 2.4–5.6 s a random note from the D major pentatonic glass register (D5, E5, F#5, A5, B5, D6) is struck as 3 partials (×1 sine, ×2.76 triangle, ×5.4 triangle) with exponential decay 3.2 / 1.4 / 0.7 s and random stereo pan ±0.6.
- Master gain ramps to 0.72 over 1.1 s on, fades to 0 over 0.45 s off; chime timer is cleared when muted; button paints `aria-pressed`, state label, title, and fires a toast.

---

## 7. File structure

```
templates/verbena-nouveau-1900s/
├── index.html                  # hero stage + maison + teaser + alambic + ledger + lettre
├── essences.html               # catalogue shell (cards rendered by essences.js)
├── still-lab.html              # canvas lab + journal
├── salon.html                  # formules + triptych + FAQ + modal
├── sandbox.config.json         # {"template":"static"}
├── README.md
└── assets/
    ├── fonts.css               # 11 self-hosted woff2 faces as data URIs (469 KB)
    ├── img/flacon.webp         # rembg cut-out flacon (442×1100, 53 KB)
    ├── css/base.css            # tokens, reset, type, buttons, header, drawer, footer, reveal, toast
    ├── css/home.css            # 4-plane hero, directory, maison, teaser, alambic, ledger, lettre
    ├── css/essences.css        # catalogue toolbar, flip cards, empty state, outro
    ├── css/lab.css             # stage, presets, panel, ranges, metrics, journal
    ├── css/salon.css           # formules, triptych, FAQ accordion, info card, modal
    └── js/
        ├── site.js             # ornaments, header, drawer, reveal, toast, Web Audio engine
        ├── home.js             # title layers, parallax, directory, ledger, lettre
        ├── essences.js         # 12-essence data, flip, filter/search, carnet
        ├── lab.js              # Canvas 2D still, state, calculations, journal
        └── salon.js            # accordion, modal focus trap, validation, success view
```

---

## 8. Editing recipes

- **Change the hero copy / title** — `index.html`: `data-text` + `.t-base` inside `#heroTitle` (keep the two `<span class="t-line">` blocks). `home.js` clones `.t-base.innerHTML` into 7 extruded layers + 1 gradient front layer; edit `depthColors` there to change extrusion bronze.
- **Swap the hero photograph** — replace the L1 `<img src>` (keep `&fm=jpg` on Pexels URLs, or use a local file). L1 is graded in `home.css` `.plane-l1 img { filter: … }` — soften the sepia/hue-rotate for non-green photos.
- **New cut-out hero object** — run `rembg` (`U2NET_HOME` models dir) on a plain-background object photo, trim alpha > 60 with padding, export WebP ≤ 1400 px tall, overwrite `assets/img/flacon.webp`; on deploy `deploy.py` inlines any `assets/img/flacon.webp` reference as a data URI.
- **Re-colour the house** — change `--ochre*`, `--carmine`, `--forest*`, `--alabaster*` in `base.css :root`. Canvas copper palettes live per light preset in `lab.js` (`LIGHTS[].c`), and star SVG gradients (`#goldStroke`, `#haloGold`) in `index.html`.
- **Add an essence** — append an object to `ESSENCES` in `essences.js` (id, num, name, latin, family, fkey, pid, alt, desc, notes{tete,coeur,fond}, extraction, recolte, rendement, origine, price, size) and add the matching chip count in `essences.html` if a new family is introduced. The grid, search, filter and carnet update automatically.
- **Add a harvest lot** — add a `<tr data-cat data-yield>` in `#ledgerBody` plus the matching count in the chip label and the `#ledgerCount` initial text.
- **Tune the still** — `lab.js`: `CHARGES` (optimal °C range, ideal maceration days, base yield, dominant note, liquid hue), `LIGHTS` (bg, glow, accent, steam, flame, bricks, copper stops), `DURATION` (ms run length), `qualityFor()` thresholds.
- **Change salon rules** — `salon.js` `validate()` (closed days are the `getDay() === 0 || 1` branch; 90-day window in `setBounds()` / `validate()`), and mirror the opening hours in the footer / info card.

---

## 9. Verification (live `https://q8vc96.csb.app/`, headless Chromium)

Environment: Playwright Chromium, viewports **1440×900**, **390×844**, **844×390**, plus `prefers-reduced-motion: reduce`. Live preview gate ("Yes, proceed to preview") is passed once and its cookie reused across contexts. CodeSandbox's host-origin artefacts (the 400 on `/api/v1/sandboxes/{id}/phishing` and its CORS console line) are filtered as host noise; every remaining console error / page error / failed request is a failure.

| Suite | Checks | Result |
|---|---|---|
| Responsive sweep: 4 pages × 3 viewports (overflow, all images `naturalWidth > 0`, 0 console/page errors, 0 failed requests, fonts loaded & self-hosted, no Google Fonts request, Pexels count, flacon loaded) | 96 | **96 / 96** |
| Home interactions: 4-plane Z values, 8 title layers, directory hover/focus + caption reset, pointer tilt `--px`, scroll `--scrolly`, ledger filters (12 → 2 → 5 → 12), sort asc 0,03 % / desc 1,10 %, count text, letter empty/invalid/valid, sound toggle on/off, anchors | 25 | **25 / 25** |
| Essences interactions: 12 cards, click flip, back active (`inert` swap), notes shown, carnet increment/decrement, Enter/Escape keyboard flip, filters 2/5/12, search bourbon/vanille/zzzz/cedre, empty state, clear, combined filter+search, count text | 22 | **22 / 22** |
| Still-lab interactions: initial 0,46 % / 104 °C / Entraînement, charge iris + zone hint + status, temp 125 → Feu trop vif + alert, 70 → Macération tiède, maceration 21 jours, 4 light presets, reset, run lock/unlock, completion → Première + journal row, stop mid-run, 125 °C run → Brûlée + journal row | 33 | **33 / 33** |
| Salon interactions: 7 FAQ, single-open accordion, modal open/focus, Escape close + focus return, tier preselect Signature, empty submit 4 errors, bad email, past date, Sunday, Monday, > 90 days, same-day, valid date + time summary, success view + recap + `VS-26-NNNN` ref, close/reopen fresh form, focus trap Shift+Tab, backdrop click, `#reserver` deep link | 32 | **32 / 32** |
| Mobile (390×844) & landscape (844×390): burger + drawer open/Escape/link navigation, drawer width fit, essences flip + carnet, lab charge/light/run complete, salon modal fits viewport + no horizontal overflow + vertical scroll + validation + Escape, ledger filter, hero directory visible & anchor jump | 46 | **46 / 46** |
| Reduced motion: no overflow, reveal content visible, lab run completes, 0 errors | 4 | **4 / 4** |
| **Total** | **258** | **258 / 258** |

Additional live evidence: every page reported `document.documentElement.scrollWidth === innerWidth` (0 px overflow) at all three viewports; images loaded `home 9/9` (8 Pexels + inlined flacon), `essences 12/12`, `salon 4/4`, `still-lab 0`; fonts status `loaded` for Cormorant Garamond, Tenor Sans and Cormorant SC with zero requests to `fonts.googleapis.com` / `fonts.gstatic.com`.

Screenshots captured from the live URL at 1440×900: `downloads/verbena-nouveau-1900s-live.png`, `downloads/verbena-nouveau-1900s-essences.png`.

**Notes / known limits**: the booking form is a front-end demonstration (no network request is sent; the reference is generated client-side and the last request is kept in `localStorage`). Pexels photography is loaded from `images.pexels.com` at runtime (`&fm=jpg` pinned) and the flacon is inlined because the Define API stores text files only. The elegant smooth-scroll + 3D effects are unchanged for users; the verification harness disables CSS smooth scrolling because the 4 GB headless container's SwiftShader rasterizer can crash when overlapping smooth-scroll animations run with a 128 MB `/tmp`.

---

## 10. 5-minute remix guide for other professions (same era, new maison)

The whole template is a named design system, not a single-topic site: swap the vocabulary, photos and a handful of data arrays and it becomes another 1900s Art Nouveau house. Keep the palette roles (60 % deep ground, 30 % light, 10 % gilded + one carmine accent), the 4-plane depth logic and the four-page rhythm (directory hero → catalogue → interactive lab → appointment + FAQ).

1. **Chocolatier / confiseur (1900s maison de cacao)** — rename to « Maison Cacao · Paris 1904 ». `essences.html` → `tablettes.html`: keep the 12-card flip grid; back becomes Origine (fève, % cacao, torréfaction, notes de dégustation). `still-lab.html` → `atelier.html`: swap Canvas drawing labels to a conching machine — charge = fèves (Criollo, Trinitario, Forastero, Nacional), macération → durée de conchage (0–72 h), vapeur → température de torréfaction (110–160 °C), light presets → Aurore/Comptoir/Bougie/Crépuscule. `salon.html` → « L'Atelier de moulage » (formules 60/90/180 min, date validation unchanged).
2. **Relieur d'art / imprimerie (Belle Époque bookbinder)** — « Atelier Reliure 1904 ». Catalogue = 12 papiers & cuirs (flip backs: grain, poids, origine, prix au feuillet). Lab = presse à bras (Canvas → press platen, pressure bar 0–120 t, macération → séchage 0–21 jours, 4 light presets = lampe à huile, jour de cour, bougie, crépuscule). Salon = « Rendez-vous de reliure » with date rules intact.
3. **Horloger-bijoutier (1900s watchmaker)** — « Maison Horlogère · Genève 1904 ». 12 complications as flip cards (back: calibre, réserve de marche, pierres, réglage). Lab = échappement animé (Canvas → balance wheel, amplitude 220–320°, light presets = vitrine, établi, bougie, crépuscule). Salon = prise de rendez-vous pour entretien (date validation reused verbatim).
4. **Apothicaire / herboristerie** — « Officine Botanique 1904 ». 12 simples (plantes, baumes, sirops) flip cards; Lab = alambic (already fits — change charges to Camomille, Thym, Sureau, Guimauve and thresholds); Salon = consultation de composition.
5. **Maison de champagne / caviste** — « Maison des Vins 1904 ». 12 cuvées/terroirs flip backs (cépage, millésime, élevage, prix); Lab = pressoir & fermentation (température 12–24 °C, durée 0–21 jours, 4 lumières = cellier, verrière, bougie, crépuscule); Salon = dégustation privée (date validation + 4 invités).
6. **Studio de porcelaine / céramiste** — « Manufacture Porcelaine 1904 ». 12 émaux (flip backs: cuisson, oxydes, origine); Lab = four à moufle (0–1300 °C zone scale — rewrite `phase` thresholds), macération → séchage; Salon = atelier de décor sur rendez-vous.
7. **Parfumeur indépendant réel / fleuriste-artisan / papeterie** — change only the text content & photo IDs: the structure, copy slots (hero overline, 6 directory lines, 12 essences, 12 ledger rows, 7 FAQ) and verification hooks stay intact.

**Step-by-step (≈ 5 minutes):**
1. **Name & meta** — find/replace `Maison Verbena` → your house name, `verbena` in `localStorage` keys (`verbena-carnet-v1`, `verbena-derniere-demande`), `<title>`/`<meta description>` on the four pages, footer address & tel.
2. **Palette** — edit `:root` in `base.css` (`--forest`, `--alabaster`, `--ochre`, `--carmine`, plus soft/deep variants). Update the two SVG gradient stops in `index.html` (`#EFD094/#D49B38/#9E6F21`) and `LIGHTS[].c` copper palette in `lab.js` if the hue family changes.
3. **Photos** — swap the 18 Pexels IDs listed in §5 (keep `?auto=compress&cs=tinysrgb&w=…&fm=jpg`), update `alt` text; run `rembg` on your hero object and overwrite `assets/img/flacon.webp`.
4. **Hero copy** — `index.html`: `#heroTitle` (`data-text` + `.t-base`), `.hero-overline`, `.hero-title-sub`, six directory items (`data-caption` + `.idx-t/.idx-s`), depth register labels if the Z values stay.
5. **Data** — `essences.js` `ESSENCES` (12 items), `index.html` ledger rows (`data-cat`, `data-yield` + chip counts), `lab.js` `CHARGES` / `LIGHTS` thresholds, `salon.js` `TIERS` + formules + FAQ + info card.
6. **Verify** — reload, run through: hero directory hover, ledger filter & sort, essence flip/filter/search/carnet, lab run & stop, salon invalid dates (past / Sunday / Monday / >90 d) and valid booking, drawer at 390 px & landscape.

---

## 11. Keywords, aliases & typo-tolerant search block

**Primary terms:** Maison Verbena, Verbena 04, 1900s, Art Nouveau perfumery, Belle Époque botanical perfume maison, Grasse perfume house, parfumerie botanique, distillation atelier, alambic, alembic, botanical essences, harvest ledger, private blending salon, perfume template, art nouveau website template, real-photo 3D parallax template, rembg cutout hero, four-plane depth stage, index-first directory hero.

**Misspellings & typo aliases (searchers really type these):** verbena nouveu, verbena nouveau 1900, art noveau, art nuveau, art-noveau, artnouveau, belle epoqe, belle-epoque, bellepoque, perffumery, perfumery, parfumery, perfum, parfum botanic, botannical, botanicla, botinacal, alambic lab, alembic lab, alambique, distillation lab, still lab, stillroom, essence catalog, essense, essencees, essances, harvest ledjer, ledgar, ledgre, salon reservaton, reservation modal, blanding salon, blending saloon, blendig, foumula, formule, rembg hero, rembg cutout, cut-out flacon, cutout perfume bottle, parralax, parallx, parralax hero, 4 plane hero, four-plane, 3d depth stage, hero stage z-index planes, index first hero, directory hero, filters and search, flip card formula, 3d flip card, canmvas alembic, web audio chime, glass chime, conservatory ambience, self hosted woff2, cormorant garamond, tenor sans, cormorant sc, static site no build, csb.app template, codesandbox static template, templete, templat, templayte, portofolio template, portfoli, portofolio, porfolio, websit template, landig page, one page site, 4 page site, four pages, zero dependency, vanila js, html css js template, p-not-google fonts, pexels photo template, real photography template.

**French search terms:** maison de parfum, parfumerie artisanale, parfumeur botanique, distillation à la vapeur, alambic de cuivre, fleur de florentine, essencier, macération, cuve de macération, température de vapeur, récolte, grand livre des lots, salon de composition, sur rendez-vous, formules de séance, questions fréquentes, actualités, lettre de la maison, Belle Époque, vague, arabesque, entrelacs, or et vert forêt, vert bouteille, ivoire, or vieilli, rose carmin, nouveau style 1900.

**Era / art-direction aliases:** art nouveau botanical, art nouveau perfume, 1900s perfume, 1904, turn of the century, Edwardian, Edwardian botanica, Jugendstil, Secession, organic whiplash, whiplash curve, gilded rim glow, floral conservatory, glasshouse, botanical garden, amber flacon, atomiser bottle, brass collar, apothecary jars, copper still, gilded age, antique perfumery.

**Component & engineering aliases:** CSS translateZ parallax, pointer tilt, requestAnimationFrame lerp, CSS variables parallax, IntersectionObserver reveal, reduced motion, accessible modal focus trap, aria-pressed, aria-live, inert, single-open accordion, date validation past date closed Sunday Monday 90 days, localStorage carnet, localStorage, Canvas 2D still, devicePixelRatio canvas, ResizeObserver canvas, Web Audio API opt-in ambience, StereoPanner glass chime, brown noise, bandpass, sticky glass header, mobile drawer, landscape drawer, horizontal chip scroller, accent-insensitive search, French Intl.DateTimeFormat.

**Cross-profession aliases:** chocolate maison, chocolatier template, bookbinder atelier, watchmaker horloger, apothecary officine, champagne wine merchant, porcelain manufacture, paper studio, 1900s bakery, Belle Époque café, vintage cosmetics, botanical illustrator, florist atelier.

**Related house styles:** art nouveau perfume website, belle epoque website template, botanical distillery website, heritage perfume brand site, art nouveau landing page, three-stack-free static template.

---

*Maison Verbena is a fictional maison created as a design template; addresses, people, prices and lot numbers are illustrative. Photography: Pexels (free license). Fonts: Cormorant Garamond, Tenor Sans, Cormorant SC (SIL Open Font License), self-hosted as WOFF2 data URIs.*

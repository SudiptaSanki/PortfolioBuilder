# Helix & Co. Diagnostics — Y2K / Frutiger Aero clinic template

**A four-page medical, longevity and diagnostics website set in the 2003–2009 "Frutiger Aero" era: glossy glass, water refraction, aqua-and-mint light over deep clinical cobalt, real photography and one genuinely cut-out object floating in front of the glass.**

| | |
|---|---|
| **Live site** | https://y6z8sr.csb.app/ |
| **Editor** | https://codesandbox.io/s/y6z8sr |
| **Template folder** | `templates/helix-y2k-clinic/` |
| **Pages** | `index.html` · `panels.html` · `biomarker-lab.html` · `appointments.html` |
| **Stack** | Hand-written HTML + CSS + ES modules. No framework, no build step, no dependency, no CDN request. |
| **Type** | Self-hosted WOFF2 as data URIs — Chakra Petch (display), Manrope (body), IBM Plex Mono (instrument labels). No Google Fonts call. |
| **Photography** | Pexels, licence-free, served from `images.pexels.com` and pinned with `&fm=jpg` so Chrome gets a JPEG, never an AVIF. |
| **Cut-out** | `assets/img/scope-cutout.webp` — a laboratory microscope, background removed locally with `rembg` (u2net), graded cooler, 832 × 1200, transparent. |
| **Theme** | Y2K / Frutiger Aero · medical · longevity · diagnostics · clinic |
| **Identity** | Helix & Co., Bayfront, Level 14 — a fictional diagnostics house "since 2003". |
| **Colour system** | 60 % Deep Clinical Cobalt `#06182C` · 30 % Aero Ice `#F0F9FF` · 10 % Frutiger Aqua `#06B6D4` + Bio-Mint `#10B981`. |

---

## 1. What this template is

A complete clinic site for a diagnostics house that reads the body as an instrument. Twelve panels, one sitting, one written file. The whole build follows the Frutiger Aero grammar — wet glass, refracted light, glossy gel controls, aerogel droplets, chrome type — without falling back on the tired "blue gradient hero" cliché. The hero is a **centred floating monolith over a four-plane 3D stage**: a real photograph locked behind glass, refraction rings and HUD scanlines at mid-depth, a chrome wordmark floating forward, and a cut-out microscope pushing out of the frame at the very front.

Every page is a real page, not a scroll demo: the panel index filters and flips, the bench computes, the booking form validates dates and files a reference. There are 4 pages, 12 protocol cards, 12 index rows, 6 filters groups, 5 bench inputs, 4 light presets, 7 questions, one modal, and zero dead controls.

### Page map

| Page | File | What it does |
|---|---|---|
| **House** | `index.html` | Four-plane hero stage, live house clock, reading ticker, today's clinic ledger (6 sittings), four featured panels, the four planes method, three readers, three ways to hold a file, reservation band. |
| **The twelve** | `panels.html` | Filterable index of 12 diagnostic panels across 8 systems. Each card flips in 3D to its protocol (duration, fasting rule, reading time, three steps, fee). Below: a one-sheet protocol table. |
| **The bench** | `biomarker-lab.html` | Live calculator: age, resting heart rate, mass, weekly training and sleep in; daily water target, VO₂ max estimate with a five-band scale, and a circadian day with four markers out. Four bench-light presets relight a real specimen photograph. Formulas printed below. |
| **Sittings** | `appointments.html` | Booking request with real date rules (from tomorrow, 90-day horizon, Sundays and house holidays blocked, Saturday afternoons off), a review modal with a consent gate, a filed reference, a 7-question FAQ accordion, and a schematic locator. |

---

## 2. The four-plane hero, layer by layer

The hero is one element, `.mono`, with `perspective: 1500px`. Its face (`.mono__face`) rotates a few degrees with the pointer; four planes sit at different `translateZ` values so the parallax is real depth, not a mask.

| Plane | Z | Element | What it is | Compensation |
|---|---|---|---|---|
| **L1** | `−180px` | `.mono__plane--l1` | A real Pexels photograph of a glass botanical atrium, `object-fit: cover`, with a cobalt radial scrim and a mint/aqua wash. | `scale(1.16)` — at 1500px perspective a −180px plane shrinks to 0.893, so 1.16 restores full bleed. |
| **L2** | `−90px` | `.mono__plane--l2` | Water-refraction rings (`repeating-radial-gradient`, blurred, 12s ripple), emerald counter-rings, HUD corner readings, ruler ticks, and a `.scan` line pattern at `mix-blend-mode: screen`. | `scale(1.07)`; `mix-blend-mode: screen` keeps it luminous over the photo. |
| **L3** | `+40px` | `.mono__word` | The chrome wordmark **HELIX · 02** — a gradient clipped to the glyphs (white → ice → aqua → deep cyan → white), with a mint dot between the words and a soft radial scrim behind for contrast. | `scale(0.985)`; two stacked `drop-shadow()`s give the letterpress-and-lift. |
| **L4** | `+145px` | `.mono__scope` | The cut-out microscope: a real photograph, background removed with `rembg`, cool-graded in PIL, floating with a 9s bob and a pointer-driven `translateY`. | None needed — a +145px plane grows 1.107, which reads as "in front". |

**Scroll behaviour:** past the first fold the whole stage drifts down, scales to 0.965 and the cut-out fades to 25 % — a depth cue, not a parallax gimmick. **Reduced motion:** every plane stops, the drops freeze, the ticker stops, and reveals resolve instantly.

**The monolith itself:** `.mono__glass` is a separate `+12px` plane carrying the specular sheet (a 158° white gradient), the cyan inner glow, the mint under-light and a 1px ice rim. `.mono__bezel` is a `−9px` outer chrome ring at `+6px`. The floor pool is a blurred radial ellipse under the slab.

---

## 3. Palette, type and surfaces

```
--cobalt    #06182C   60 %  page, deep bands, header glass
--cobalt-2  #08203A          raised surfaces, drawer
--cobalt-3  #0B2A47          ticker, cards
--cobalt-4  #103655          hairlines and edge light
--ice       #F0F9FF   30 %  the bench-light band, FAQ band, protocol table
--ice-2     #DCEFFB          ice shadows, chips
--aqua      #06B6D4   10 %  primary accent, fill, focus ring
--aqua-2    #67E8F9          hairline accents, readings, hover
--aqua-3    #A5F3FC          HUD text
--mint      #10B981   10 %  secondary accent, live dots, confirmation
--mint-2    #6EE7B7          ticker dots, filed ring
```

Two semantic scopes do all the colour work. `:root` carries the cobalt reading (`--text`, `--text-2`, `--edge`, `--panel`); `.scope--ice` swaps those tokens for ink-on-ice, so any band can flip light-to-dark by adding one class — including glass panels, chips, tables and inputs.

**Type roles:** `Chakra Petch` 600/700 for every display line (squared techno grotesque of the 2000s dashboard era), `Manrope` 400/500/700 for body, `IBM Plex Mono` 400/500 for readings, codes, labels and the UI's instrument voice. Scale: hero word `clamp(38px, 12.2vw, 124px)`, section titles `clamp(27px, 3.4vw, 52px)`, page titles `clamp(38px, 5.6vw, 82px)`.

**Surface grammar:** `.glass` = top-left specular gradient + translucent panel + `backdrop-filter: blur(14px) saturate(130%)` + inner light line + outer shadow. `.gel` = pill button with a 42 %-height white gloss cap, inner bottom shadow and an aqua cast shadow. Every card uses the same light from the same corner, which is what makes the gloss read as material rather than decoration.

---

## 4. Component inventory

| Component | Class / hook | Where | Notes |
|---|---|---|---|
| Header + glass on scroll | `.site-head`, `[data-head]` | all | Turns opaque after 18px. |
| Mobile drawer | `[data-drawer]`, `[data-burger]` | all | Focus trap, Escape, veil click, resize close at >960px. |
| Room-tone toggle | `[data-audio]`, `window.HelixSite.sound` | all | Web Audio built on first press: three detuned pad voices with slow LFOs, a band-passed noise bed, and a 1.3 kHz sonar ping every 9s through a 0.42s feedback delay. No autoplay, no fetch. |
| House clock | `[data-clock]` | index | Fixed UTC+8 — the house's time, never the visitor's locale. |
| Reading ticker | `.ticker`, `[data-ticker]` | index | Items cloned once in JS for a seamless −50% loop; pauses on hover and focus. |
| Clinic ledger | `.ledger`, `.ledger__row` | index | Six sittings, 5 columns, state dots (`filed` / `in room` blinking / `booked`); collapses to two-line rows under 640px. |
| Panel card | `.pcard` | index | Photo, code pill, name, one-line brief, duration and fee. |
| Four-plane list | `.plane` | index | Numbered 01–04: structure, chemistry, rhythm, load. |
| Reader card | `.person` | index | 4:5 portrait, grayscale-to-colour on hover, name over a gradient scrim. |
| Terms card | `.term`, `.term--lead` | index | Three ways to hold a file; the middle one carries the gloss ring and flag. |
| Reservation band | `.openfile` | all | Rings backdrop, big display line, primary gel. |
| Filter chips | `.chip[data-filter]`, `[data-count]`, `[data-empty]` | panels | 9 chips, `aria-pressed`, live count, empty state with a reset button, deep link via `panels.html#lab`. |
| Flip card | `.flip`, `[data-flip]`, `[data-flip-close]` | panels | 760ms `rotateY` on a 3D inner; front and back swap `aria-hidden`; Escape closes; reduced motion swaps visibility instead of rotating. |
| Protocol table | `.ptable` | panels | 12 rows × 7 columns; becomes a stacked list with a fee and reading on the right under 760px. |
| Bench console | `[data-bench]`, `[data-input]`, `[data-out]` | bench | 5 range sliders with glossy aqua thumbs, a native time input, Reset and Copy. |
| Water gauge | `[data-water]`, `[data-water-bar]` | bench | 33 ml/kg + 500 ml per trained hour per week + 250 ml under 7h sleep, rounded to 50 ml. |
| VO₂ gauge | `[data-vo2]`, `[data-band]` | bench | Tanaka HRmax `208 − 0.7·age`, then `15 × HRmax / HRrest`; five-band scale. |
| Circadian card | `.dayline`, `[data-mark]`, `[data-t]` | bench | Four markers on a 24h track plus a definition list; labels flip to edge-aligned near 00:00. |
| Light presets | `[data-preset]`, `[data-stage]` | bench | Four filter/tint recipes (6500K / 5600K / 3400K / 2400K) applied to one specimen photo. |
| Booking form | `[data-book]`, `[data-date]`, `[data-slot]` | sittings | Inline validation, fee follows the panel, Saturday afternoons disabled. |
| Review modal | `[data-modal]` | sittings | Focus trap, Escape, veil, consent gate, reference `HLX-YYMMDD-NN`, filed view. |
| FAQ accordion | `[data-faq]`, `.faq__a` | sittings | `grid-template-rows: 0fr → 1fr` height animation, one open at a time. |
| Locator | `.locator` | sittings | Pure CSS schematic: blueprint grid, water band, road, sonar pin, coordinates. |
| Reveal on scroll | `.rv`, `.is-in` | all | IntersectionObserver, staggered with `--d1/--d2/--d3`, skipped under reduced motion. |

---

## 5. Interactions and rules the build enforces

- **Booking dates** — from tomorrow (no same-day), 90-day horizon, no Sundays, house closed 24–26 Dec and 1 Jan, Saturday slots after 13:00 disabled. Each rule writes its own sentence under the field, and the field turns `aria-invalid`.
- **Consent before filing** — the modal's confirm button refuses until its checkbox is ticked, then issues a reference and switches to the filed view; Done resets the form.
- **Nothing is stored** — no localStorage, no cookies, no analytics, no network call from any interaction. The bench and the booking form are honest front-end demos.
- **Sound is opt-in and quiet** — level 0.12; the AudioContext is only created after the first press.
- **Keyboard** — visible `:focus-visible` rings in both scopes, focus traps in the drawer and modal, Escape closes both, cards flip from their own button, filters are real buttons with pressed states.
- **Reduced motion** — all parallax, bobbing, ripples, marquee and reveals stop; the flip becomes a visibility swap.

---

## 6. Files

```
helix-y2k-clinic/
├── index.html
├── panels.html
├── biomarker-lab.html
├── appointments.html
├── sandbox.config.json          {"template":"static"}
└── assets/
    ├── fonts.css                7 @font-face blocks, WOFF2 as data URIs (~167 KB)
    ├── css/
    │   ├── base.css             tokens, scopes, type, glass, gel, header, drawer, footer, page head
    │   ├── home.css             hero stage, ticker, ledger, panel preview, planes, readers, terms
    │   ├── panels.css           filters, flip cards, protocol table
    │   ├── lab.css              bench console, gauges, dayline, light presets, method cards
    │   └── appointments.css     form, slots, modal, filed view, FAQ, locator
    ├── js/
    │   ├── site.js              header, drawer, room tone, clock, reveals  (all pages)
    │   ├── home.js              pointer tilt, scroll depth, ticker cloning
    │   ├── panels.js            filters, flip state, counts
    │   ├── lab.js               water / VO₂ / circadian maths, presets, copy, reset
    │   └── appointments.js      date rules, validation, modal, reference, FAQ
    └── img/
        └── scope-cutout.webp    rembg cut-out microscope, 832×1200, alpha
```

---

## 7. Remix in five minutes (6 professions)

Everything profession-specific lives in **copy, photos and two tokens**. Do not rebuild the files.

1. **Swap the name and the promise.** `Helix & Co.` appears in four `<title>`s, four brand blocks, four footer brands and the drawer. Replace all 16 occurrences, then rewrite the hero kicker (`Est. 2003 · Bayfront`) and the hero paragraph.
2. **Swap the cut-out.** Export a transparent PNG/WebP of your profession's signature object at 2:3 portrait, ~1200px tall, and replace `assets/img/scope-cutout.webp`. Keep the file name and nothing else changes. Good subjects: a dental mirror, a stethoscope, a glass pipette, a needle-free syringe, a padded physio roll, a pair of running spikes.
3. **Swap the hero photograph.** Replace the L1 Pexels URL in `index.html` (`.mono__plane--l1 img`) with a bright interior or landscape at `w=1400&fm=jpg`. Keep it bright and busy at the edges, quiet in the middle — the wordmark sits there.
4. **Re-tune two tokens.** `--aqua` and `--mint` in `base.css` carry the accent identity; change those two and the whole site re-lights. Keep the 60/30/10 split.
5. **Re-cast the copy.** The twelve panels, the ledger rows and the four planes are plain HTML — rewrite each `<h3>` and `<p>` in place. The bench formulas are real; if your profession has no VO₂, swap the middle gauge's maths in `lab.js` (one function each).

### Six ready-made recasts

| # | Profession | Name | Cut-out | Hero photo | Accent pair |
|---|---|---|---|---|---|
| 1 | **Dental / orthodontic studio** | Molar & Main | Steel dental mirror + probe | Bright operatory with window light | `#06B6D4` + `#A3E635` |
| 2 | **Fertility & reproductive clinic** | Wren & Seed | Glass vial of medium | Greenhouse / soft lab corridor | `#38BDF8` + `#F472B6` |
| 3 | **Veterinary hospital** | Pawline & Co. | Veterinary otoscope | Light-filled exam room with plants | `#22D3EE` + `#34D399` |
| 4 | **Sports medicine & performance lab** | Kinetic North | Running spike / gait marker | Indoor track or pool lane | `#0EA5E9` + `#FB923C` |
| 5 | **Dermatology & aesthetic studio** | Lumen Skin House | Glass dropper bottle | Daylight treatment room, linen | `#06B6D4` + `#C084FC` |
| 6 | **Optometry / eye clinic** | Iris & Field | Trial-lens frame | Bright refraction room | `#0891B2` + `#FDE68A` |

Each recast keeps the same 4 pages; page 2 becomes "treatments" or "suites", page 3 becomes the clinic's own calculator (BMI/risk, hydration, cycle timing), page 4 stays a booking form with the same date rules.

---

## 8. Verification

Headless Chromium (Playwright, `chromium-headless-shell`), local static server, **1440×900 · 390×844 · 844×390** on every page, then again on the live `csb.app` URL.

| Check | Result |
|---|---|
| Horizontal overflow | 0px on all 4 pages × 3 viewports |
| App console errors | 0 (host `phishing`/CORS noise from CodeSandbox excluded) |
| Images | every photograph `complete && naturalWidth > 0` — 11 on the index (10 photos + cut-out), 13 on the panels index, 2 on the bench, 1 on sittings |
| Fonts | `document.fonts.check` true for Chakra Petch, Manrope, IBM Plex Mono |
| Drawer | opens, fits inside 390 and 844, closes by button, veil, Escape |
| Sound | toggles on/off, `AudioContext` running, gain ramps |
| Filters | 9 chips → 12/1/3/2/1/1/2/1/1 cards, pressed state, count text |
| Flip cards | open, content complete, no internal overflow, Escape closes |
| Bench | water/VO₂/day all respond to inputs, 4 presets, copy, reset to defaults |
| Booking | 6 validation paths (empty, past, Sunday, holiday, horizon, Saturday afternoons), modal, consent gate, reference format, reset, FAQ single-open |
| Internal links | every relative link resolves HTTP 200 |

---

## 9. Search keywords (typo-tolerant)

Dense aliases so a catalogue search finds this template even when the query is misspelled. Deliberately repetitive.

**Era / style:** y2k, y2k design, 2000s, 2000s website, noughties, early 2000, frutiger aero, frutiger, aero, aqua, aqua glass, web 2.0, glossy, gel buttons, glassmorphism, glass morphism, chrome type, chrome text, reflective, translucent, water droplets, bubbles, refraction, scanlines, hud, retro futuristic, retrofuturism, nostalgia, windows vista, windows 7 era, ipod era, millennium, dotcom, cyber clinic, techno.

**Profession:** doctor, doctors, physician, medic, medical, medicine, clinic, clinics, klinik, clinique, clinica, health, healthcare, health care, hospital, diagnostics, diagnostic, diagnosis, longevity, anti-aging, anti ageing, wellness, wellbeing, spa clinic, checkup, check-up, check up, screening, bloodwork, blood test, lab, laboratory, pathology, imaging, radiology, mri, ct scan, biomarkers, biohacking, functional medicine, concierge medicine, precision medicine, medspa, med spa, aesthetic clinic, dental, dentist, orthodontist, veterinary, vet, fertility, ivf, optometry, optician, dermatology, physiotherapy, physio, sports medicine, nutritionist, dietitian, psychiatrist, therapy, telehealth, telemedicine.

**Site type / structure:** template, templete, tempalte, templat, themplate, theme, website, web site, site, landing page, landingpage, one page, multipage, four page, 4 page, portfolio, portofolio, portfoli, portfolio site, agency site, business site, corporate site, marketing site, static site, html template, html css, css template, vanilla, no framework, responsive, mobile friendly, retina.

**Components / effects:** hero, hero section, 3d hero, parallax, parralax, paralax, parrallax, depth, 3d depth, layered, multi layer, cutout, cut out, cut-out, transparent, png cutout, floating object, pointer tilt, mouse parallax, scroll parallax, sticky, glass panel, glass card, glassmorphism card, gel button, pill button, chip, filter, filtering, flip card, 3d flip, card flip, accordion, faq, accordion faq, modal, dialog, booking modal, form, form validation, date picker, date validation, calculator, slider, range slider, gauge, meter, preset, theme switcher, lighting, ticker, marquee, ledger, table, pricing, tiers, testimonial, team, doctors grid, footer, navbar, navigation, drawer, off canvas, mobile menu, hamburger, sound toggle, audio toggle, web audio, ambient sound, clock, live clock, reveal on scroll, intersection observer, carousel, marquee ticker.

**Feel / intent:** premium, editorial, boutique, high end, luxury clinic, modern clinic website, clinic website template, medical website template, doctor website template, hospital website template, longevity clinic website, spa website template, y2k clinic, y2k medical, y2k doctor website, frutiger aero website, aero clinic, aqua clinic, retro clinic website, 2000s clinic, glossy medical, futuristic clinic, sci-fi clinic, cyber medical, biomedical website.

**Common misspellings covered:** templete, tempalte, templte, templaet, portofolio, portfollio, parralax, paralax, parrallax, frutiger arrow, frutiger aeroo, frutijer, y2k clinc, y2k clinicc, medicial, medcal, diagostics, diagmostics, biomerker, lifeongevity, longevety, appoinments, appointmets, apointments, biomarkr, cuttout, cutt out, glasmorphism, glasmorphism, glasomorphism, glassmorhpism.

---

## 10. Credits and licence

- **Photography:** Pexels, licence-free. Contributors by photo id — 35777158 Eterna Media · 7108284 Pavel Danilyuk · 7089017 MART PRODUCTION · 6129881 RDNE Stock project · 7222170 & 6940880 & 6191530 & 7578811 cottonbro studio · 37672480 Cara Denison · 4174743 Khwanchai Phanthong · 37548861 Tahir Xəlfəquliyev · 6622519 Charlie-Helen Robinson · 35355284 Misbaa eri · 31403887 Alexey Dulin · 8533045 Artem Podrez · 13176358 Donate · 8376277 & 9574337 Tima Miroshnichenko · 6749773 Antoni Shkraba · 39192382 Vitaly Gariev · 8539948 kaboompics. Each URL is pinned with `&fm=jpg`.
- **Cut-out:** produced locally from Pexels photo 5726698 with `rembg` u2net, then colour-graded. No third-party cut-out asset.
- **Fonts:** Chakra Petch (Cadson Demak), Manrope (Mikhail Sharanda), IBM Plex Mono (IBM) — all SIL Open Font License 1.1, self-hosted as WOFF2 data URIs.
- **Template:** original layout, motion and copy. The house is fictional; the doctors, address, phone and prices are invented. Nothing here is medical advice.

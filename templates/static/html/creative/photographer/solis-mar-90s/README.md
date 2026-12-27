# Solis & Mar — 1990s Print Zine, Xerox Halftone & Coastal Surf/Skate Photography Studio

A four-page template for a two-person print-and-picture studio on Ocean Beach, San Francisco, publishing zines and shooting surf and skate on 35mm **since 1994**. Xerox registration marks, film-sprocket edges, halftone screens, cut-and-paste typography and a real-photo cut-out floating over a four-plane 3D stage. Every control works; nothing is a screenshot.

| | |
|---|---|
| **Live** | https://4nlc63.csb.app/ |
| **Editor** | https://codesandbox.io/s/4nlc63 |
| **Source** | `templates/solis-mar-90s/` |
| **Pages** | `index.html` · `issues.html` · `contact-lab.html` · `shoot.html` |
| **Deploy** | CodeSandbox static — `sandbox.config.json` = `{"template":"static"}`, 16 text files, no build step |
| **Stack** | Hand-authored HTML + CSS + ES5-safe vanilla JS. No framework, no bundler, no CDN fonts |
| **Palette** | Deep Ink `#0B0F17` (60%) · Paper `#F3F4F6` (30%) · Acid Lime `#84CC16` + Electric Cyan `#06B6D4` (10%) |
| **Type** | Anton 400 · Archivo 400/600/700 · Courier Prime 400/700 — self-hosted latin WOFF2 inlined as data URIs (`assets/fonts.css`, 217 KB) |
| **Hero** | 4-column horizontal accordion over a 4-plane real-photo depth stage. No left-text / right-image split anywhere |
| **Verified** | 4 pages × 3 viewports live: 0 px horizontal overflow, 100/100 images loaded, 0 app console errors, every control exercised (see §12) |

---

## 1. What this is

Solis & Mar is a fictional studio, but the object is real: a zine that was photocopied until the ink bled, stapled by hand, and sold for $4.95 next to the register at a surf shop. The template carries that object onto the web without sanding it down:

- **One masthead, nine issues.** The display type `SOLIS & MAR · 94` is set three times — a cyan ghost, a lime ghost and a paper plate — so it reads like a copier that pulled the colour separations a few pixels apart.
- **Photographs are photographs.** Seventeen real, copyright-free Pexels images carry the page: cold-water surf, concrete bowls, film strips on a light table, a darkroom under red light. All pinned with `&fm=jpg` so Chrome never receives an AVIF that fails to paint in headless captures.
- **The cut-out is a cut-out.** A vintage Canon AE-1 SLR was background-removed with `rembg` (u2net), trimmed to its alpha bounds and exported as WebP with alpha (1100 × 936, 117 KB). It floats, tilts with the pointer and drifts with scroll.
- **Print artefacts are built, not pasted.** Halftone dot screens are CSS `radial-gradient` tiles; sprocket holes are `repeating-linear-gradient`; grain is an inline SVG `feTurbulence`; registration marks are inline SVG crosses; tape, stamps and torn edges are CSS.

Nothing in the page is a screenshot, a canvas painting or a generated illustration. The one generated artefact is the six-file *ghost separation* set described in §7 — edge maps derived from the actual photographs, used for the contact lab's misregistration.

---

## 2. Hero architecture — 4-band accordion over a 4-plane stage

The stage is `100svh` minus the sticky header. Four photographs sit behind four planes at different Z depths; the accordion sits in front and drives which photograph is lit. There is no two-column split: the type runs full-width, the camera breaks the right edge over the type, and the bands span the full measure underneath.

| Plane | Z | Layer | Contents | Implementation |
|---|---|---|---|---|
| **L1** | `−180px` | Photograph | Ocean Beach dawn patrol (plate 01), Third Street bowl (02), the press (03), the boards wall (04). Grayscale 0.70, contrast 1.16, brightness 0.66, under an ink veil | `.plate` × 4, crossfaded by `data-on`, `assets/css/home.css` |
| **L2** | `−90px` | Screen | Halftone dot screen (`4px` tile, `overlay` blend), 1px scanlines, film sprocket columns at both edges, four registration crosses, plate caption | `.screen`, `.sprocket-col`, `.reg-corner`, `.stage-caption` |
| **L3** | `+40px` | Display type | `SOLIS & MAR` in Anton at `clamp(50px, 9.6vw, 142px)` with cyan and lime ghosts at ±0.03em; `· 94` in cyan at 0.42em, raised 0.62em | `.hero-h1`, `.hh-ghost--cy`, `.hh-ghost--lime`, `.hh-year` |
| **L4** | `+145px` | Cut-out | Canon AE-1 on transparent WebP, rotated −7°, drop-shadow, pointer tilt (`rotateX/rotateY` from `--mx/--my`), scroll drift (`--sy`), 9s idle float | `.hero-cut > .cut-in`, `assets/img/cam.webp`, `assets/js/home.js` |
| **HUD** | `+70px` | Registration | `PLATE 01 · OCEAN BEACH, 06:12` caption that follows the active band; vertical `FILE UNDER: SURF / SKATE / PRINT` at the left edge; cover price and colophon line at the foot | `[data-plate-label]`, `.stage-side`, `.hero-foot` |

**The accordion** (`.hero-acc`) is a flex row of four bands at `flex-grow: 1`, the active band growing to `2.35`. Inactive bands are translucent ink with a vertical Anton title read bottom-to-top (`writing-mode: vertical-rl; transform: rotate(180deg)`); the active band flips to **Paper** with ink type, a 6px cyan offset shadow and its copy + link visible. Hover activates after a 120ms delay on fine pointers only; click, focus and arrow keys work everywhere. `aria-expanded` and `aria-hidden` follow the state, and links inside collapsed bands are `tabindex="-1"`.

On ≤760 px the accordion becomes a vertical stack of rows (grid areas `no / tag / arrow`, `title`, `body`), the camera drops into flow at 48vw, and the stage keeps working behind. Landscape ≤560 px height goes back to four columns with a shorter band and no `hero-sub`.

---

## 3. Page inventory

### `index.html` — Studio
- **Hero** as above: 4-band accordion, 4-plane stage, cut-out, price tag, live SF clock in the header.
- **Tape strip** — an infinite mono marquee (duplicated track, paused on hover, stopped under reduced motion) listing issue 09, the plates and the no-digital rule.
- **Issue ledger** — all nine issues 1994–1998 as a 7-column mono grid: number, 84 × 52 cover thumb (de-saturated, colour on hover), title + season + page count, print run, status chip (`Sold out`, `Few left`, `In print`, `Out now`), catalogue number, arrow. Rows are links to `issues.html`.
- **Manifesto** — the paper 30%: halftone paper texture, `PRINTED IN A GARAGE` stamp, a four-line Anton quote with a lime highlight, signature rule, and a 2 × 2 stats grid (09 issues / 1,200 covers / 35mm / 02 people).
- **The bench** — three services (editorial, zine production, archive prints) as hairline rows with tags and price. Equipment line closes the section.
- **Contact sheet** — a draggable, arrow-driven `scroll-snap` rail of eight frames, each with sprocket strips top and bottom, frame number and location. Nothing auto-scrolls.
- **CTA + footer** — booking band, registration-marked footer, barcode, ISSN, studio hours, back-to-top.

### `issues.html` — Issues & prints (12 items)
- **Plate header** with a background skate photograph at 0.34 opacity and a 148px outlined `02`.
- **Sticky filter bar** with six chips and a live count: `All 12 / Zines 6 / Prints 6 / Surf 5 / Skate 4 / Press 3`. Each card carries `data-type` and `data-tag`, so one filter matches either axis. The count updates, `aria-pressed` moves, and hidden flipped cards are unflipped.
- **Twelve 3D flip cards** — front: sprocketed cover, catalogue number, status flag, Anton title, season + pages, price, "flip for sheet". Back: a 2 × 2 contact sheet of the same photograph at four crops and filters, four spec rows (stock / lens / run / filing), a margin note, and three controls — copy the order line, email the desk, flip back. `rotateY(180deg)` on a `preserve-3d` container, 720ms; Escape closes the last flipped card and returns focus.
- **Featured archive band** — full-bleed red-light darkroom photograph, `Every cover came off one sheet`, and a 36 / 9 / 1 figure block.
- **Print notes** — three columns: sizes and prices, tone and signature, packing and post.

### `contact-lab.html` — Contact lab
- **Print preview** — a sprocketed sheet holding one photograph under five stacked layers: the grayscale plate (`contrast` from a CSS variable), a lime/cyan duotone gradient (`mix-blend-mode: color`), two coloured edge-ghost images (misregistration), a `radial-gradient` halftone screen (`multiply`) and an SVG turbulence grain (`overlay`).
- **Five recipes** — `Xerox 1200`, `Newsprint 65 lpi`, `Push +2`, `Acid duotone`, `Raw scan`. Each writes contrast, screen size, grain, misregistration and tint, and repaints the recipe block.
- **Four sliders** — contrast 0.90–2.00, halftone 0–14 px, grain 0–100%, misregistration 0–14 px. Any manual change flips the preset set to "Custom" (no chip stays pressed).
- **Three toggles** — Screen, Duotone, Show original. `Show original` removes every layer and the filter for an honest before/after.
- **Three plates** — OB-014 (surf), TS-031 (skate), LB-002 (film). Switching a plate swaps the photograph *and* the matching ghost pair.
- **Copy recipe** — writes the live CSS custom-property block to the clipboard (async API with a `textarea` fallback) and confirms with a toast.
- **Process and stock** — four steps with photographs (shoot / soup / screen / staple) and a six-row stock and chemistry table.

### `shoot.html` — Book a shoot
- **Four location cards** — Ocean Beach, Third Street Bowl, Bolinas Point, The Annex. Each has a photograph, best light, access, what to bring, and a button that opens the booking modal with that location and session preselected.
- **Rates** — half day $480, full day $860 (marked most booked), zine feature $1,400, each with inclusions and its own request button.
- **The week of** — four-step timeline from form to contact sheet.
- **FAQ** — six native `<details>` items (lead time, rain, digital, deliverables, licensing, meeting points) with a custom plus/minus marker. Keyboard and screen reader work without JS.
- **Booking modal** — native `<dialog>` + `showModal()`, focus trap and Escape handled by the platform, backdrop click closes, focus returns to the opener. Fields: name, email, location, date, session (three radios) and notes. Validation is custom and inline:

| Rule | Message |
|---|---|
| Name < 2 characters | `A name, so we know who to write to.` |
| Email fails `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` | `That email does not look finished.` |
| No location | `Pick a location, or let us choose.` |
| Date missing / unparseable | `Give us a date — the picker sets the format.` |
| Date sooner than 5 days | `The studio needs at least 5 days. Try … or later.` |
| Date beyond 180 days | `That is more than six months out.` |
| Monday (studio closed) | `Mondays are closed — the darkroom gets the day off. Try Tuesday …` |
| 25 December or 1 January | `We are closed that day.` |

  A live note under the date field confirms the weekday and open state before submit. A valid submit builds a **request ticket** — number `S&M-BK-YYMMDD-XX`, long-form date, session price — and states plainly that **nothing has been sent**: copy the request or open it in a mail app (`mailto:` with subject and body prefilled). `Edit request` returns to the form with values intact.

---

## 4. Component inventory

| Component | Where | Behaviour | Accessibility |
|---|---|---|---|
| Horizontal accordion | `index.html` | Flex-grow 1 → 2.35; drives stage plate + caption | `aria-expanded`, `aria-hidden`, arrow/Home/End keys, links removed from tab order when collapsed |
| 4-plane parallax stage | `index.html` | Pointer `--mx/--my`, scroll `--sy`, rAF-throttled | `aria-hidden` stage, disabled under reduced motion |
| Cut-out float | `index.html` | `rotateX/rotateY` tilt, scroll drift, 9s idle float | Decorative (`aria-hidden`), never intercepts pointer |
| Marquee tape | `index.html` | Duplicated track, 46s linear loop, pauses on hover | `aria-hidden`, stopped under reduced motion |
| Draggable contact rail | `index.html` | Pointer drag, arrow buttons, `scroll-snap`, disabled end states | `role="region"`, tabindex, buttons labelled |
| Issue ledger rows | `index.html` | Hover colourises the thumbnail and slides the arrow | Rows are `<a>` |
| Filter chips | `issues.html` | Single-select, live count, unflips hidden cards | `aria-pressed`, `role="group"`, `aria-live` count |
| Flip cards | `issues.html` | `rotateY` 720ms, front ↔ contact sheet | `aria-expanded`, focus moves to the back, Escape returns |
| Copy order line | `issues.html` | Clipboard + toast | `role="status"` toast |
| Recipe presets | `contact-lab.html` | Five recipes write six variables | `aria-pressed` per preset |
| Lab sliders | `contact-lab.html` | Native ranges, live output | `<label for>`, `<output for>`, cyan focus ring |
| Lab toggles | `contact-lab.html` | Screen / duotone / original | `aria-pressed` |
| Plate picker | `contact-lab.html` | Swaps photo + ghost pair | `aria-pressed`, group label |
| Booking dialog | `shoot.html` | Native modal, validation, ticket | `aria-labelledby`, inline `aria-live` errors, `aria-invalid`, focus management |
| Mobile drawer | all | Slide-in panel, Escape, backdrop, scroll lock, focus trap | `role="dialog"`, `aria-modal`, focus returns |
| Studio clock | all | `America/Los_Angeles`, 24h, updates every second | Plain text with a decorative dot |
| Shutter sound | all | Opt-in Web Audio click on band/flip/preset/submit | `aria-pressed` toggle, off by default, no autoplay |
| Toast | issues / lab / shoot | 2.4–2.6s confirmation | `role="status"`, `aria-live="polite"` |

---

## 5. Palette and type system

| Token | Hex | Role | Share |
|---|---|---|---|
| `--ink` | `#0B0F17` | Page ground, stage veil, footer | 60% |
| `--ink-2` / `--ink-3` | `#111725` / `#1A2230` | Raised panels, tape strip, lab cards | — |
| `--paper` | `#F3F4F6` | Manifesto section, active accordion band, card backs, type on ink | 30% |
| `--paper-2` | `#E4E7EB` | Hairlines on paper, aged stock | — |
| `--lime` | `#84CC16` | Primary accent: status, numbers, highlight block, CTA | ~6% |
| `--cyan` | `#06B6D4` | Secondary accent: misregistration ghost, selected states, lab fringes | ~4% |
| `--grey` | `#8B94A5` | Secondary type on ink | — |

The 60-30-10 split is structural, not decorative: ink holds the hero, ledger, rail and footer; paper owns exactly one full section plus every flipped card back and the active band; the two accents never fill a large area — they appear as 1px rules, 9px chips, a 96 × 26 tag, a highlighted phrase and offset shadows.

**Type.** Anton carries every headline (condensed poster face, no tracking, `line-height: .84`). Archivo carries body copy at 13–17px because a photocopied zine still has to be readable. Courier Prime handles every label, number, caption and price — the typewriter voice of the copy shop. All three are SIL Open Font License; `assets/fonts.css` holds six latin subsets as base64 WOFF2 (161 KB of font data, 217 KB of CSS) so the page never calls a font CDN.

---

## 6. Photography and the cut-out

All photographs are from Pexels under the Pexels license (free for commercial use, no attribution required — credited here anyway). The URL pattern is `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={width}&fm=jpg`. The `&fm=jpg` pin is deliberate: Pexels serves AVIF to Chrome, and large AVIF images can report a natural width in headless Chromium without ever painting.

Verified 2026-12-15 — **21/21 URLs returned HTTP 200 with an image body**. Eighteen are referenced by `<img src>` in the four pages, one (`39078962`, the Canon AE-1) is the source of the cut-out, and two remain as spares in the build manifest at `solis-mar-work/photos.json` (not shipped).

| Plate | Pexels ID | Use |
|---|---|---|
| Surf, dawn | `4906654` | Hero plate 01, print P-009, lab plate OB-014 |
| Surf, sunset | `1550355` | Contact sheet, print P-026 |
| Two surfers | `2972773` | Ledger 04, Bolinas location, print P-006 |
| Paddle out | `10578353` | Ledger 06, contact sheet, issue 06 |
| Waxing a board | `1409200` | Ledger 03, shoot header, print P-021 |
| Boards on a wall | `11906228` | Hero plate 04, contact sheet |
| Boards in a change room | `4330133` | The Annex location card |
| Skater airborne | `2020157` | Hero plate 02, issues header, print P-014, lab plate TS-031, step 01 |
| Skate bowl | `9940191` | Ledger 02, print P-017 |
| Skate bowl, third | `30342816` | Ledger 07, contact sheet, Third Street card, issue 07 |
| Skate wheels | `3371219` | Ledger 05, issue 05 |
| Skaters on a ramp | `5157782` | Contact sheet |
| Negatives in hand | `3585017` | Ledger 01, issue 09 cover |
| Light table | `10276253` | Hero plate 03, print P-003, lab step 03 |
| Film strips | `8113887` | Ledger 08, contact sheet, issue 08, lab plate LB-002, step 04 |
| Darkroom | `7206580` | Issues featured band, lab step 02 |
| Canon AE-1 | `39078962` | Source for the rembg cut-out |

Unused spares in the build manifest: `9523601`, `7936369`.

**Cut-out recipe** (local, not committed as a script dependency):

```bash
# 1600px JPEG → rembg u2net → trim alpha → WebP q86
python3 -c "from rembg import remove, new_session; from PIL import Image; \
im=Image.open('camera.jpg'); out=remove(im, session=new_session('u2net'), post_process_mask=True); \
box=out.getchannel('A').point(lambda a:255 if a>12 else 0).getbbox(); out.crop(box).save('camera-cut.png')"
# → crop 1022 × 870 → resize 1100 wide → assets/img/cam.webp (117 KB)
```

The six **ghost separations** (`assets/img/ghost-{surfer,skate,film}-{cy,lime}.webp`, 560px, 14–15 KB each) are edge maps made from the same photographs with a Laplacian `FIND_EDGES`, autocontrast, a soft threshold at 96 and a 0.4px blur, then tinted cyan `#06B6D4` or lime `#84CC16` in the alpha channel. On the page each ghost is `mix-blend-mode: screen` at `opacity: min(0.5, mis/16)` and translated `±mis` px, so the fringe appears on the *edges* and leaves the flat areas neutral — a real misregistration, not a colour wash.

---

## 7. Motion rules

- One easing family: `cubic-bezier(.16,1,.3,1)` for panels and 3D flips, `cubic-bezier(.22,.61,.24,1)` for micro-interactions.
- Hover-only activation is gated behind `matchMedia('(hover:hover) and (pointer:fine)')`; touch gets click.
- Parallax is rAF-throttled and driven by custom properties, so nothing reads layout inside the event.
- `prefers-reduced-motion: reduce` kills the marquee, the float, reveals, transitions and parallax, and forces every `[data-reveal]` element visible.
- Reveals are opt-in by class: the hidden state only applies when `html.js` exists, so a no-JS visitor sees the whole page.

---

## 8. Accessibility

- Skip link to `#main`; one `<h1>` per page; headings run in order.
- Focus ring: `2px solid var(--lime)` with a 3px offset, plus a cyan ring on range inputs.
- The mobile drawer is a labelled modal dialog: Escape closes, Tab cycles inside, body scroll locks, focus returns to the hamburger.
- The booking dialog uses the native `<dialog>` element, so the platform provides the top layer, inert background and Escape.
- Every icon-only control has an `aria-label`; every toggle uses `aria-pressed`; the filter count and errors use `aria-live="polite"`.
- Decorative layers (stage photographs, ghosts, grain, sprockets, barcode) are `aria-hidden`; photographs that carry meaning have descriptive alt text.
- Colour is never the only signal: status chips carry words, errors carry text, the active band changes background *and* type colour *and* size.

---

## 9. Performance and deployment

- 16 text files, no dependencies, no build. First paint is HTML + inlined CSS; fonts are base64 so there is no FOIT/FOUT round trip.
- The Define API stores strings, so local images are inlined at deploy time: the cut-out and six ghosts become `data:` URIs (≈140 KB), and photographs stay remote Pexels URLs. `deploy.py` skips `README.md` and every binary, then reports the character count (943,686 for this build).
- `sandbox.config.json` = `{"template":"static"}` and **no `package.json`** — the presence of a package manifest makes CodeSandbox treat the sandbox as a bundler project and serve CSS as `text/html`.
- CodeSandbox injects a one-time "Yes, proceed to preview" gate and a fixed "Open Sandbox" badge iframe; both are host chrome, not part of the template. The live preview also logs three host-origin CORS/403 messages against `/api/v1/sandboxes/{id}/phishing`; those are not app errors.

**Redeploy**

```bash
cd /workspace/solis-mar-work && python3 deploy.py   # prints sandbox_id, live and editor URLs
```

---

## 10. Five-minute remix guide

Change four things and this becomes a different studio without touching the architecture: the **name**, the **palette tokens**, the **photographs** and the **voice**. The layout, the accordion, the flip cards, the lab and the booking flow carry over.

### The four edits

1. **Name** — search `Solis & Mar` and `Solis &amp; Mar` (25 occurrences across the four pages) and the `SOLIS & MAR` split in `index.html` (`.hh-main` plus two `.hh-ghost` copies — update all three or the misregistration shows the old name). Update `brand-sub`, `<title>`, the two `meta` tags, the footer colophon and `ISSN 1078-4417`.
2. **Palette** — six tokens at the top of `assets/css/base.css`: `--ink`, `--paper`, `--lime`, `--cyan`, `--lime-deep`, `--cyan-deep`. Keep the 60/30/10 relationship; if you change the accent family, change `--lime-deep` and `--cyan-deep` too (they are the low-chroma versions used on paper for legibility).
3. **Photographs** — replace the Pexels IDs. Keep `&fm=jpg&w=1600` (or 800/400/300 by slot) and update `alt`. The hero plates are four `<div class="plate" data-plate="01…04">` blocks; each band's `data-label` should describe its plate.
4. **Voice** — the manifesto quote, the nine issue titles, the three bench services and the FAQ. Keep the rule: concrete nouns, numbers, no adjectives doing the work of facts.

### Six professions, same skeleton

| Profession | Name idea | Ink / Paper / Accents | Hero plates (4) | Flip-card content | Lab becomes | Booking becomes |
|---|---|---|---|---|---|---|
| **Barber shop** (1990s) | Cutter & Sons | Ink `#111014`, Paper `#F2EFE7`, Acid Orange `#F97316` + Teal `#0D9488` | shop front, hands with clippers, chair, cut hair on the floor | 12 cuts with price + duration on the back | "fade lab": guard length, taper, line-up, texture sliders | chair booking with barber + date rules |
| **Tattoo studio** | Iron & Ivy | Ink `#0E0B12`, Paper `#F1EDEF`, Crimson `#DC2626` + Violet `#8B5CF6` | flash wall, artist at work, healed piece, ink pots | 12 flash sheets, back = line drawing + size/placement | "stencil lab": line weight, stipple, bleed, offset | consultation booking with artist |
| **Record shop** | Needle & Groove | Ink `#0A0F0D`, Paper `#F4F1EA`, Acid Yellow `#EAB308` + Cobalt `#2563EB` | crates, turntable, gig photo, shop cat | 12 records: cover front, back = tracklist + pressing info | "sleeve lab": halftone, duotone, print offset | listening-session booking |
| **Bakery** | Crumb & Co. | Ink `#14100C`, Paper `#F6F1E7`, Burnt Orange `#EA580C` + Sage `#65A30D` | oven, hands shaping dough, display case, flour | 12 bakes with price on the back + allergens | "crumb lab": crust colour, flour dust, tray offset | cake tasting / order form |
| **Wedding photographer** | Field & Vow | Ink `#101418`, Paper `#F7F3EE`, Rose `#E11D48` + Slate `#475569` | couple in field, hands/rings, venue, portrait | 12 weddings, back = date, venue, roll count, film stock | "film lab": exposure, grain, contrast, scan tint | date-enquiry form with lead time |
| **Skate shop** | Deck & Bolt | Ink `#0B0F17`, Paper `#F3F4F6`, Lime `#84CC16` + Orange `#F97316` | shop wall, grip tape, bowl, truck detail | 12 decks, back = width, concave, graphic credit | "grip lab": grip texture, deck tint, wheel wear | board-build booking |
| **Music festival** | Static Field | Ink `#0B0A14`, Paper `#F2F2F7`, Magenta `#D946EF` + Cyan `#06B6D4` | crowd, stage lights, poster wall, backstage | 12 sets, back = lineup poster + times | "poster lab": riso misregistration, paper stock, ink | ticket/date selection |

Keep these invariants when remixing: four hero plates, one paper section, nine-to-twelve ledger items, one interactive lab, one modal flow with real validation, and at least one real cut-out image on the hero.

---

## 11. File map

```
templates/solis-mar-90s/
├── index.html                 4-band accordion + 4-plane stage, ledger, manifesto, contact rail
├── issues.html                12 filterable flip cards, featured band, print notes
├── contact-lab.html           print preview, 5 recipes, 4 sliders, 3 toggles, 3 plates
├── shoot.html                 4 locations, rates, FAQ, booking dialog
├── README.md                  this document
├── sandbox.config.json        {"template":"static"}
└── assets/
    ├── fonts.css              6 latin WOFF2 faces, base64 (217 KB)
    ├── css/
    │   ├── base.css           tokens, texture, header, drawer, footer, CTA, dialog, toast
    │   ├── home.css           stage, planes, accordion, ledger, manifesto, rail
    │   ├── issues.css         filter bar, flip cards, featured band, print notes
    │   ├── lab.css            print stack, presets, sliders, plates, recipe, steps, stock
    │   └── shoot.css          locations, rates, process, FAQ, booking form, ticket
    ├── js/
    │   ├── site.js            progress, clock, drawer, shutter sound, reveals, clipboard
    │   ├── home.js            accordion, stage parallax, contact rail
    │   ├── issues.js          filters, flip cards, copy order
    │   ├── lab.js             recipes, sliders, toggles, plates, recipe copy
    │   └── shoot.js           modal, date rules, ticket, mailto
    └── img/
        ├── cam.webp               rembg cut-out, 1100 × 936
        ├── ghost-surfer-cy.webp   edge separation, cyan
        ├── ghost-surfer-lime.webp edge separation, lime
        ├── ghost-skate-cy.webp    …
        ├── ghost-skate-lime.webp
        ├── ghost-film-cy.webp
        └── ghost-film-lime.webp
```

Reference material used while building (not shipped): `solis-mar-work/photos.json` (21 verified Pexels URLs, dimensions, byte counts) and the local 1600px caches under `solis-mar-work/img/`.

---

## 12. Verification log — 2026-12-15/16, live `https://4nlc63.csb.app`

Headless Chromium 131 at `1440×900`, `390×844` and `844×390`, all four pages, live URL with the CodeSandbox preview gate passed.

| Check | Result |
|---|---|
| Horizontal overflow (`scrollWidth − innerWidth`) | **0 px** on 12/12 page-viewport combinations |
| Images `naturalWidth > 0` | **100/100** `<img>` instances loaded (index 22, issues 62, lab 11, shoot 5) |
| App console errors / page errors | **0** on all 12 runs (3 host-origin CodeSandbox phishing/CORS messages per page excluded as host chrome) |
| Hero accordion | click 01→04 changed the active plate 4/4 times, the caption text matched each band, exactly one plate lit, `aria-expanded` moved with it |
| Contact rail | next scrolled 0 → 942 px, prev returned 0, end-state disabled flags correct |
| Mobile drawer | opened, body scroll locked, Escape closed, nav link navigated to `issues.html` |
| Filters | Zines 6, Prints 6, Surf 5, Skate 4, Press 3, All 12 — count and visible cards agree every time |
| Flip cards | front → back on click, Escape closed and returned focus, copy order line fired the toast |
| Lab | 5 recipes wrote distinct values, slider set 12 px, duotone toggle on, plate swap loaded the matching ghost pair as `data:` URIs, original toggle on/off, recipe copied, reset returned to 0 px |
| Booking | modal opened, empty submit produced 4 inline errors and focused the name field, Monday date blocked with the Monday message, valid date produced ticket `S&M-BK-…`, copy fired the toast, edit returned the form, Escape closed; the full-day rate button prefilled that session |
| Header & FAQ | SF clock advanced 10:55:42 → 10:55:44; sound toggle went off → on (label follows) → off; the first FAQ item opened on click |
| Visual captures | `downloads/solis-mar-90s-live.png`, `downloads/solis-mar-90s-issues.png` (1440 × 900, live, host badge removed) |

Known host behaviour, not defects: the "Yes, proceed to preview" interstitial on first visit, the fixed "Open Sandbox" badge iframe, and the three `/api/v1/sandboxes/{id}/phishing` console messages.

---

## 13. Search index

Dense keyword block for site search, with the misspellings people actually type. Everything below describes this template.

**Identity.** Solis and Mar, Solis & Mar, Solis and Mar studio, solisandmar, solis-mar-90s, solis mar 90s, Ocean Beach studio, Judah Street, San Francisco photo studio, two-person studio, independent print studio.

**Era.** 1990s, 1990's, 90s, 90's, nineties, ninties, early 90s, mid 90s, 1994, 1998, retro, vintage, grunge, riot grrrl, cut and paste, cut-and-paste, scrapbook, zine culture, xerox art, zerox, photocopy, photocopier, copy shop, risograph, riso, mimeograph, staple bound, hand stapled, DIY publishing, indie mag, fanzine, underground press.

**Zine and print.** zine, zin, zeen, zine template, zine website, print zine, magazine, indie magazine, editorial design, print design, halftone, halfton, halftones, dot screen, ben-day dots, newsprint, registration marks, crop marks, misregistration, off-register, overprint, duotone, tritone, film grain, sprocket holes, film edge, 35mm, contact sheet, contact strip, negative strip, light table, darkroom, selenium, fibre print, edition, print run, colophon, ISSN, barcode, paper stock, 80gsm.

**Surf and skate.** surf, surfing, surfer, surfers, surf photography, surf photographer, longboard, shortboard, wax, waxing, wetsuit, dawn patrol, swell, tide, break, point break, beach break, shore break, Bolinas, Ocean Beach, cold water surf, skate, skater, skating, skateboard, skatebord, sk8, skate park, skatepark, skate bowl, concrete bowl, bowl, ramp, flatbank, grip tape, trucks, wheels, deck, kickflip, ollie, Third Street, Potrero, street skate, skate culture, surf culture, coastal, coastline, salt water, Pacific.

**Photography.** photography, photograpy, photographie, photographer, photo studio, film photography, analog photography, analogue, 35mm film, HP5, Tri-X, FP4, ID-11, Canon AE-1, Mamiya RZ67, Nikon FM2, vintage camera, SLR, lens, light meter, exposure, push process, scan, Noritsu, editorial shoot, lookbook, portrait, still life, documentary, reportage, archive prints, hand print, fine art print.

**Web and template.** template, templete, tempalte, templat, themplate, portofolio, portfolio, portfolo, portfolio template, photographer portfolio, studio website, website template, HTML template, CSS template, static site, no build, vanilla JS, four page template, 4 page template, responsive, mobile friendly, dark mode, dark theme, parallax, parralax, paralax, 3D, 3d layers, depth stage, cutout, cut-out, cut out image, transparent PNG, WebP alpha, rembg, background removal, pointer tilt, scroll parallax, horizontal accordion, accordion, 3D flip card, flip card, contact sheet grid, filterable gallery, interactive lab, sliders, presets, booking form, date validation, modal, dialog, FAQ accordion, contact sheet rail, marquee, ticker, registration marks, grain overlay, halftone overlay.

**Colour and type.** deep ink, paper white, acid lime, electric cyan, lime green, cyan blue, dark background, high contrast, condensed type, poster type, Anton, Archivo, Courier Prime, typewriter, mono type, oversized type, misregistered type, chromatic offset, self-hosted fonts, no Google Fonts.

**Use cases.** surf brand site, skate brand site, streetwear label, street wear, fashion editorial, music zine, record label, gig poster, festival zine, tattoo studio, barber shop, record shop, bakery, coffee shop, wedding photographer, art director portfolio, creative studio, small press, print shop, publishing house, photo archive, art book, riso studio, design collective, creative agency, personal portfolio, landing page, one page site, multi page site, CodeSandbox template, csb.app, cloneable template.

**Common searches.** 90s zine website template, 1990s zine portfolio, grunge zine website, skate photography portfolio, surf photography website, zine studio website, xerox design website, halftone website template, retro print studio site, 90s skate brand website, surf skate photography template, dark editorial portfolio, parallax photo template, cutout hero image website, 3d layered hero website, photographer website with booking form, portfolio with flip cards, zine issue archive website, print lab interactive website, 1994 zine issue template, solis mar template.

---

*Copy, names, issue titles, prices and the studio address are original and fictional. Photographs are Pexels stock. Fonts are SIL OFL. Built 2026-12-15 as a 1990s print-zine era template; verified live 2026-12-16.*

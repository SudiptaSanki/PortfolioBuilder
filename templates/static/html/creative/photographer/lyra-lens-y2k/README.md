# Lyra & Lens — Y2K / Cyber-2000 editorial portrait studio & zine press

A four-page static template for a flash-first portrait studio and Risograph zine press, built in a Y2K
"Cyber-2000" design language: chrome display type, a viewfinder HUD, iridescent grid, holographic foil
contact sheets and one big asymmetric bento mosaic of a hero.

| | |
|---|---|
| **Brand** | Lyra & Lens — Studio 4B, Meridian Arcade, 12 Quay Walk, Kestrel Quay (fictional) |
| **Era** | Y2K / Cyber-2000 (2000–2003 web-and-camera aesthetic), not a seasonal theme |
| **Profession** | Portrait photography studio + print zine press |
| **Pages** | `index.html`, `folios.html`, `flash-lab.html`, `booking.html` |
| **Stack** | Plain HTML + CSS + vanilla JS, no build step, no dependencies, no CDN fonts |
| **Live** | https://fs95zw.csb.app/ (editor: https://codesandbox.io/s/fs95zw) |
| **Source** | `templates/lyra-lens-y2k/` |
| **Hero architecture** | Asymmetric bento mosaic over a 4-plane real-photo 3D depth stage (no 2-column split) |
| **Palette** | Midnight Studio `#0B0A16` (60%) · Flash Paper `#F8FAFC` (30%) · Electric Violet `#A855F7` + Cyan Flash `#22D3EE` (10%) |
| **Type** | Syncopate (chrome display) · Familjen Grotesk (body) · IBM Plex Mono (HUD) — all self-hosted WOFF2 |

---

## 1. The 4-plane hero stage

The hero is a real CSS 3D scene: a `perspective: 1800px` stage behind a bento grid, with four planes at
four depths. Pointer movement feeds `--px/--py` and scroll feeds `--sy`; every plane reads those variables
and multiplies them by its own factor, so the depth is felt rather than seen as one sliding image.

| Plane | Z | Content | Motion |
|---|---|---|---|
| **L1** background photograph | `-180px` | Pexels 34939488 — a portrait under violet/blue neon, `object-position: 52% 32%`, contrast and brightness tuned down | `--sy × .055` (slowest) |
| **L2** viewfinder HUD | `-90px` | Iridescent grid (violet + cyan 96px cells, radial mask), four corner brackets, centre reticle, `REC` clock updating every second, frame counter that climbs on scroll, lens spec line `ISO 400 · f/8 · 1/125 · 5600K` | `--sy × .1`, `--px × -7` |
| **L3** chrome display type | `+40px` | `LYRA · 2K` in Syncopate 700 with a 5-stop chrome gradient (`#FFFFFF → #D6DBE9 → #9C93C4 → #A855F7 → #22D3EE → #E7EBF5 → #F8FAFC`) clipped to the glyphs, swept by a 14s specular animation. Kicker, next-open-sittings block, sub-line, meta row | `--sy × -.035` (counter-moves) |
| **L4** camera cutout | `+145px` | Polaroid 2000 instant camera, background removed with `rembg` (u2net), trimmed to alpha bounds, shipped as a WebP data URI in `assets/css/cutout.css` | pointer tilt `±7°` Y / `±5°` X, parallax `--px × 22px`, idle float on a 7s loop |

The bento mosaic sits on the stage surface (Z 0) and is deliberately **not** a two-column split: twelve
columns, three rows, tiles spanning unevenly — `type 1–7 / photo 8–13`, then a bottom row of quote, stat,
photo strip and violet CTA at four different widths. The camera (L4) floats across the seam between the
type cell and the photo tile, which is what sells the depth.

At ≤900px the mosaic collapses to a six-column stack (type → camera → photo → quote → stat + CTA → strip)
and the camera becomes an in-flow element that overlaps the two neighbours on a −4° tilt. At ≤520px the
quote tile drops out and the stat and CTA share a row.

### Controls on `index.html`

- **Seam compare** (`role="slider"`, `aria-valuemin/max/now`): pointer drag anywhere on the frame, click
  to jump, `←/→` 2%, `PageUp/PageDown` 10%, `Home/End` to the ends. The seam is a
  **Voronoi-style crack**: nine angular segments with seeded jitter and two shard offsets, drawn twice —
  once as the ambient `clip-path`, once as a 0.22%-wide bright edge with a cyan drop-shadow. It is glass,
  not a straight slider line.
- **Sound toggle** (header + drawer): opt-in only. Builds one `AudioContext` on the click, fades in a 7.2 kHz
  capacitor whine (low-passed, 0.0075 gain) plus a 58 Hz hum with a 0.13 Hz LFO, and plays a 85 ms noise-burst
  shutter click on interactive elements. `aria-pressed` + visible label both track the state.
- **Shoot ledger**: seven rows, mono refs, status dots, collapses to a stacked definition list at ≤760px.
- Nav drawer, marquee strip, three-step "the sitting" band.

---

## 2. The other three pages

### `folios.html` — 12 filterable contact sheets
- Six filters (All / Portrait / Fashion / Music / Night / Print) with `aria-pressed`, a live
  `Showing N of 12 rolls` count and `aria-live="polite"`.
- Each sheet is a real 3D flip: `perspective: 1400px`, `preserve-3d`, `backface-visibility: hidden`, the back
  face pre-rotated `rotateY(180deg)`. Flip with the corner button (works on touch and keyboard), by clicking
  the front photo, or close with `Escape`.
- The back is **holographic foil**: a light paper base, a conic violet→cyan gradient blurred 16px and set to
  `multiply` at 0.62, two crossing hatch patterns at `screen`, a large multiply-blended roll numeral injected
  by JS, then client / stock / frames / light in mono.
- Every back links to `booking.html?type=…`, which pre-selects the sitting in the booking dialog.
- Card crops use `object-position: 50% 16%` so standing full-body frames read as portraits, not legs.

### `flash-lab.html` — working strobe simulator
Three real variables, no images swapping:

| Control | Range | What it drives |
|---|---|---|
| Strobe power | 1/64 → 1/1 (7 steps) | preview brightness/contrast, aperture readout (f/16 → f/2.8), flash burn (1/12000 → 1/300 s), reach (GN 32 ÷ f), recycle time, room fall-off |
| Gel tint | Clear / CTO / Steel / Violet / Lime | a `mix-blend-mode: color` layer over the photo, colour temperature (5600 K → 3200 K), 0.3–0.5 EV of exposure loss, saturation |
| ISO grain | 100 → 3200 | grain layer opacity (0.06 → 0.56) and scale, shadow lift, and the exposure meter |

The exposure meter is arithmetic, not decorative:
`score = (powerIndex − 3) − log2(ISO / 400) + gelLoss`, needle at `50 + score × 12`, label from
`Under by n EV` to `Blown +n EV`. Four presets (**Bulb 1998**, **Mall softbox**, **Cyan rave**,
**Paper daylight**) bake in power + gel + ISO, fire a 420 ms strobe flash across the preview, and stay
`aria-pressed` one at a time. **Reset** returns to 1/8 · Clear · ISO 400.

### `booking.html` — sitting request in a native `<dialog>`
- Three rate cards ($180 / $420 / $760) each open the dialog with that sitting pre-selected.
- Validation is real: name ≥ 2 chars, email regex, date required, **not in the past**, **not more than
  120 days out**, **not a Monday** (darkroom day), start time required. Errors print under each field,
  the field takes a rose border, focus jumps to the first bad field, and nothing submits.
- Success swaps the form for a receipt: reference `LL-2K-nnn`, sitting name, long date (`Tue 22 Dec 2026`),
  start time, frames, room. **Change something** returns to the form with the values intact.
- Closure: close button, `Escape`, backdrop click, `close` event — body scroll lock is added and removed with it.
- Six-item FAQ on native `<details>`, a hours table, and a studio contact block.

---

## 3. Design system

```
--ink            #0B0A16   Midnight Studio — page ground (60%)
--ink-2          #12101F   panels, footer
--panel          #171528   console, cards
--paper          #F8FAFC   Flash Paper — type, primary buttons (30%)
--muted          #B7B4C9   body copy on dark (a real value, not an opacity)
--muted-2        #8C88A4   labels and meta
--violet         #A855F7   Electric Violet — accent (10%)
--cyan           #22D3EE   Cyan Flash — accent (10%)
--hair           rgba(248,250,252,.13)   1px rules
```

Rules the build keeps: no pure black, no warm cream/terracotta, no gradient-mesh hero, no pill badges above
headings, no negative display tracking, no dividers between every row. Accent colours are rationed — violet
and cyan appear on the CTA tile, focus rings, the seam edge, status dots and the HUD, nowhere else.

Type scale: chrome display `clamp(3rem, 10.4vw, 8.2rem)` · section titles `clamp(1.6rem, 1.1rem + 1.9vw, 2.6rem)`
· body `clamp(1rem, .96rem + .2vw, 1.08rem)` · mono meta `.58–.82rem`.

Motion: one `--ease` and one `--ease-out`, 250–780 ms, and everything collapses under
`prefers-reduced-motion: reduce` (transitions to .001 ms, chrome sweep stopped, reveal shown immediately,
parallax listeners never attached).

---

## 4. Files

```
templates/lyra-lens-y2k/
├── index.html                 hero stage, marquee, crack compare, ledger, sitting steps, band
├── folios.html                12 flip contact sheets + filters
├── flash-lab.html             strobe simulator + 3 rules + band
├── booking.html               rates, hours, contact, FAQ, <dialog> form
├── README.md                  this file
├── sandbox.config.json        {"template":"static"} for CodeSandbox
└── assets/
    ├── css/fonts.css          5 latin WOFF2 subsets, base64 (182 KB → 132 KB after dedupe)
    ├── css/cutout.css         L4 camera WebP with alpha, base64 (112 KB)
    ├── css/main.css           tokens, type, header, drawer, buttons, footer, reveal
    ├── css/pages.css          hero stage + bento, compare, ledger, folios, lab, booking
    ├── img/cam-cutout.webp    source cutout for reference (the page uses the CSS data URI)
    └── js/
        ├── site.js            drawer, Web Audio, reveal, footer year, window.LL
        ├── home.js            parallax + tilt, HUD clock, Voronoi crack compare
        ├── folios.js          filters, flips, Escape handling, foil numerals
        ├── flash-lab.js       simulator maths, presets, strobe flash
        └── booking.js         dialog, validation, receipt
```

Nothing is fetched from a CDN. Fonts and the one local image are data URIs, so the folder deploys to any
static host as-is and works offline.

---

## 5. Remix it in five minutes (any profession)

The whole look is three dials and one structure. To move it to another profession:

1. **Swap the palette block** in `main.css` — keep three roles (ground 60 / paper 30 / accent 10). For a
   dental studio try `#0B0A16 / #F8FAFC / #22D3EE + #A3E635`; for a tattoo shop `#0A0A0A / #F5F5F0 / #EF4444 + #A855F7`.
2. **Swap `--font-display`** for a different chrome face (Michroma, Orbitron, Doto) and keep Familjen Grotesk
   for body copy.
3. **Replace the four Pexels IDs** — L1 background, compare photo (one image, two filter treatments), the lab
   preview, and the cutout source. Re-run `rembg` on the cutout and re-embed with `tools/ll_cutout.py`.
4. **Rewrite the copy** in the same voice: short sentences, concrete numbers, one opinion per section.

Worked examples (what changes, what stays):

| Profession | Brand idea | L4 cutout | Hero photo | Accent |
|---|---|---|---|---|
| **Dentist / orthodontics** | "Vane & Kite — 2K Smile Lab" | chrome dental mirror | a flash-lit smile portrait | cyan + mint |
| **Tattoo studio** | "Ferrous Ink — flash sheet 2K" | tattoo machine | a forearm portrait on black | crimson + violet |
| **Barbershop** | "Crew Cut 2000" | clipper | a skin-fade portrait under neon | violet + lime |
| **Indie record label** | "Static Arcade Records" | cassette / MD player | a band under a bare bulb | cyan + magenta |
| **Wedding photographer** | "Vow & Grain" | instant camera with a print | a couple in flash at night | violet + warm cyan |
| **Vintage car dealer** | "Quay Motors 2000" | flip phone / dash cam | a car under sodium light | cyan + amber |
| **Zine / print shop** | "Riso Club 2K" | Riso drum | a stacked-print still life | violet + cyan (as shipped) |

Also easy: turn `flash-lab.html` into a **product configurator** (power → material, gel → colourway,
ISO → finish) and `booking.html` into a **test-drive or fitting request** — the validation (closed days,
window, required fields) is already written.

---

## 6. Accessibility & verification

- Skip link, one `h1` per page, landmarks, `aria-current="page"` on nav.
- Slider, filters, flip buttons, gels, presets and the drawer all carry state in ARIA, not just in colour.
- Drawer: focus moves in on open, `Tab` wraps inside, `Escape` closes and returns focus to the burger,
  body scroll locks, and it self-closes if the viewport grows past 860px.
- Focus-visible ring is 2px Cyan Flash at 3px offset on every interactive element.
- Every image has meaningful `alt` (the duplicate compare layer is `alt=""` + `aria-hidden`).
- Verified in headless Chromium at **1440×900**, **390×844** and **844×390** on the live sandbox
  (`fs95zw`): 47/47 live checks and 71/71 local checks green — 0px horizontal overflow on all four pages,
  every document and app asset HTTP 200, every image `complete && naturalWidth > 0`, 5 WOFF2 faces loaded.
  Every control was clicked, keyed and asserted: filters, flips, drag/click/keyboard on the seam, sliders,
  gels, presets, reset, strobe flash, dialog open/validate (empty, past date, Monday, out-of-window)/
  submit/close, FAQ, drawer focus trap and Escape, sound toggle, `?type=` deep link.

## 7. Photo credits (all licence-free, Pexels, pinned with `&fm=jpg`)

| Use | Pexels ID | Note |
|---|---|---|
| Hero L1 background | 34939488 | neon portrait |
| Hero tile / marquee | 6405575 | dancer in violet |
| Hero strip | 4271624 | magazines (also booking contact) |
| Compare (flash vs ambient) | 9771819 | one frame, two treatments |
| L4 cutout source | 34642452 | Polaroid 2000, `rembg` u2net |
| Folios 01–12 | 16934461, 6835291, 28593662, 33604177, 31321350, 34695304, 32019569, 28581215, 8412405, 30808982, 20240845, 4271624 | |
| Flash lab preview | 6343589 | colour studio portrait |
| Booking contact | 4271624 | stacked prints |

---

## 8. Deploy

`sandbox.config.json` contains `{"template":"static"}` and there is **no** `package.json`, so CodeSandbox
serves the folder as plain static files. POST the file map to
`https://codesandbox.io/api/v1/sandboxes/define?json=1` and use the returned `https://{id}.csb.app/`.
The build is text-only (fonts and cutout are data URIs), so no binary upload is needed.
Modified redeploys create a **new** sandbox id — always share the final one.

---

## 9. Search keywords & typo aliases

Use this block verbatim in site search. It is written to be matched loosely: era + profession + format,
with the misspellings people actually type.

**Era:** Y2K, Y2K aesthetic, Cyber 2000, cyber2000, 2000s, 00s, noughties, millennium, retro futuristic,
retrofuturism, techno zen, chrome type, chrome typography, metallic text, iridescent, holographic, holo foil,
frutiger aero adjacent, gen z nostalgia, y2k revival, y2kcore, 90s to 2000s transition.

**Profession / niche:** photographer, photography studio, portrait studio, portrait photographer, editorial
photography, flash photography, direct flash, bare bulb, strobe lighting, studio lighting, contact sheet,
contact sheets, film photography, analog photography, 35mm, medium format, 6x7, 6x6, zine, zine press,
risograph, riso print, self published, magazine, print shop, art direction, lookbook, look book, fashion
editorial, band photos, musician portraits, night portraits, photo booth, photo lab, darkroom.

**Format:** portfolio template, photography template, photographer website, studio website, 4 page template,
four page site, static html template, html css js template, no framework, vanilla js, responsive template,
bento layout, bento grid, asymmetric grid, parallax hero, 3d parallax, multi layer parallax, depth layers,
cutout foreground, transparent cutout, hero cutout, dark theme, dark ui, y2k landing page, y2k website,
y2k template, cyber website template.

**Components:** 4-plane hero, viewfinder hud, crosshair reticle, timestamp hud, frame counter, chrome display
type, specular sweep, floating product cutout, pointer tilt, scroll parallax, bento mosaic, voronoi seam,
crack seam, glass crack, before after compare, compare slider, image comparison, filter chips, sortable
gallery, flip card, 3d flip card, contact sheet card, holographic card, foil card, shoot ledger, data table,
strobe simulator, flash simulator, sliders, gel tint, iso grain, exposure meter, presets, booking dialog,
date validation, native dialog, faq accordion, drawer menu, web audio toggle, sound toggle, marquee ticker.

**Common typos & aliases (match these literally):** y2k templete, y2k templte, y2k tempalte, y2k website
templete, photografy template, photography templte, photogrphy, portraiture, portrait portofolio, photo
portofolio, portofolio template, portfolo, portfoilo, parralax, paralax, parrallax, parallx, bento gride,
benot grid, cuttout, cut out hero, transparant png, contact sheat, contact-sheet, strobe sim, flash sim,
booking dialouge, dialag, calender validation, y2k pikcher, y2k camera, polaroid templete, chrome tyopgraphy,
irridecent, holo foile, voroni, voronoi crack, glass crck, compar slider, befor after slider, marque, marquee
ticker, hamburger drawer, mobile drawer, dark mode only, dark thme, freel free template, licence free photos,
pexels photos, rembg cutout.

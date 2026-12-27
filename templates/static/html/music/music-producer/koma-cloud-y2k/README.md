# Koma & Cloud — Y2K / Frutiger Aero portable synth lab

Four-page template for an independent hardware studio. Aqua glass, brushed chrome
bevels, pixel telemetry, real photography with a transparent cutout floating in a
4-plane 3D stage.

| | |
| --- | --- |
| **Template** | Koma & Cloud |
| **Folder** | `templates/koma-cloud-y2k/` |
| **Live** | https://qvcz3l.csb.app/ |
| **Editor** | https://codesandbox.io/s/qvcz3l |
| **Era** | Y2K / Frutiger Aero / early-2000s cyber (1999–2005) |
| **Hero** | Oversized edge-to-edge top-band wordmark `KOMA // 04` over a full-bleed 4-plane real-photo 3D cutout stage |
| **Grid** | Cobalt `#0284C7` chrome and acid lime `#84CC16` LEDs on ice `#E8F4F8` glass over deep slate `#0B132B` |

Palette: deep slate `#0B132B` (ground), `#060C1C` / `#0E1936` (wells), cool ice
`#E8F4F8` (type, glass), cobalt `#0284C7` + `#5FC8E8` (primary action, cable),
acid lime `#84CC16` (LEDs, meters, focus), muted `#9DB4C6`. No pure black, no warm
cream, no gradient-button home-page default.

## Pages

```
index.html      Studio     top-band wordmark + 4-plane depth stage, Winamp status strip,
                           bench-sheet spec matrix, pixel counters, the room, three picks,
                           patch-bay teaser, batch 04 meter
hardware.html   Hardware   two-axis filter (family × form), nine 3D flip cards with measured
                           sheets, live count, empty state, bench note
lab.html        Lab        patch bay (4 sources × 4 destinations, SVG cables, presets),
                           KX-7 voice card (waveform, cutoff/resonance/decay, canvas scope),
                           four Frutiger lighting presets
order.html      Batch      three batch cards, reservation modal with date/unit validation,
                           six-item FAQ, studio specs
```

## Files

```
assets/css/fonts.css    Michroma, Chakra Petch 400/500/600/700, Silkscreen 400/700
                        latin WOFF2, base64-embedded (no Google Fonts at runtime)
assets/css/cutout.css   L4 hero cutout (WebP alpha) as a data URI, single request-free file
assets/css/main.css     tokens, header, drawer, hero + depth stage, status strip, sections,
                        footer, motion rules
assets/css/pages.css    page heads, catalogue + flip cards, patch bay, lab panels, batches,
                        modal + form, FAQ
assets/js/site.js       masthead fit, drawer (focus trap, Escape, restore), opt-in Web Audio
                        engine, status strip clock/meter, reveal + counters, depth parallax
assets/js/home.js       batch meter + hero HUD read the locally held reservations
assets/js/hardware.js   filter, count, empty state, flip + Escape
assets/js/lab.js        cable geometry, patch state, presets, lighting, scope, sliders
assets/js/order.js      modal, validation, receipt, localStorage hold, FAQ accordion
assets/img/md-walkman-cutout.webp   source cutout kept for reference (page uses the data URI)
sandbox.config.json     {"template":"static"}
```

No build step, no package.json, no dependencies. Open `index.html` or serve the
folder; deploys to CodeSandbox as a static site.

## The 4-plane stage

One `perspective: 1200px` stage, four layers inside `transform-style: preserve-3d`.
`.stage__inner` tilts ±2.4° / ±3.4° with the pointer (rAF-lerped at 0.08); each layer
also travels on scroll, which is what makes the cutout pass in front of the headline.

| Layer | Z | Content | Scroll travel |
| --- | --- | --- | --- |
| L1 | −180 px | Pexels studio photograph (neon mixer) | +46 px |
| L2 | −90 px | grid, scanlines, aqua flares, three glass bubbles, scrim | +24 px |
| L3 | +40 px | display type `PORTABLE SYNTH LAB` | −58 px |
| L4 | +145 px | Sony MD Walkman, background removed with `rembg` u2net, trimmed to alpha bounds | −104 px |

The wordmark is auto-fitted: `site.js` measures the h1 at `width: max-content` and
solves the font size against the band's content width, so it stays edge-to-edge from
320 px to 2560 px. Under `prefers-reduced-motion: reduce` every transform is pinned.

Photography: Pexels, licence-free, served from the Pexels CDN (`&fm=jpg`). Images used:
11300427 (hero studio), 10827835 / 10827838 / 30962531 (synths), 17684566 / 12551359 /
12314008 (samplers), 37148212 / 28572551 / 17941531 (mini-disc and cassette decks),
14251576 (patch bay), 14359740 / 14303259 (studio), 27495244, 9871950, 4016631, 15396453.

## Interactions

- **Drawer** — opens from the burger, traps focus, closes on Escape, veil click, link
  click or resize past 1080 px, returns focus to the burger.
- **Opt-in audio** — nothing plays until the header or status-strip transport is pressed.
  An 8-step triangle arpeggio (A3, add9 pattern) with a delay bus; a 14-bar meter and an
  LCD clock run only while it is on.
- **Depth stage** — pointer tilt plus scroll parallax, paused when off-screen.
- **Bench sheet** — sticky first column, hover row state, horizontal scroll on phones.
- **Counters** — 412 / 24 / 09 / 27 count up once on reveal.
- **Batch meter** — reads `localStorage.koma.batch04.extra`, so a reservation made on
  `order.html` updates the hero HUD and the batch 04 panel.
- **Catalogue** — family (all / synths / samplers / mini-disc) × form (any / pocket /
  tabletop / rack), live `aria-live` count, empty state with reset.
- **3D flip cards** — `rotateY(180deg)` on hover, focus or the Specs button; Escape
  closes; back face carries the measured sheet and a reserve link.
- **Patch bay** — click a source, then a destination; each destination holds one cable.
  Cables are SVG cubic curves measured from the jack centres, redrawn on resize.
  Re-click a patched destination to pull the cable. Escape drops the held source.
  Presets: Aero chime, Chrome bass, Lime pulse. Sources glow when in use.
- **Voice card** — sine / triangle / saw / square, cutoff 200–8000 Hz, resonance 0–20,
  decay 80–1200 ms; the canvas scope redraws the waveform through a box filter whose
  width tracks cutoff. Sliders drive the same Web Audio voices as the arpeggio.
- **Frutiger lighting** — four presets re-grade the bay only (flare, grid, glass tint,
  cable glow) via `data-light` on `#bay`.
- **Reservation modal** — model must belong to the chosen batch, date must sit 2–21 days
  after dispatch and cannot be a Sunday, units 1–4 and never more than the batch has
  open; inline errors, focus to the first bad field, receipt with serial `KC-04-####`,
  focus trap, Escape, "reserve another".
- **FAQ** — single-open accordion with `aria-expanded`.

## Change it in five minutes

- **Colour** — edit the token block at the top of `assets/css/main.css` (`--slate`,
  `--ice`, `--cobalt`, `--lime`). Everything else references those variables.
- **Words** — copy lives in the four HTML files; the instrument names, prices and batch
  membership also appear in `MODELS` and `BATCHES` in `assets/js/order.js`, and the
  presets in `PRESETS` in `assets/js/lab.js`.
- **Photography** — swap the `images.pexels.com` URLs. Keep `&fm=jpg`; any 3:2 photo
  works in the cards and the hero.
- **Cutout** — replace `assets/img/md-walkman-cutout.webp`, then re-embed it: base64 the
  WebP into the `background-image` rule in `assets/css/cutout.css` (82 KB currently).
- **Fonts** — `assets/css/fonts.css` is plain `@font-face` data URIs; drop in any WOFF2.
- **Batches** — dates and capacity in `BATCHES` (months are zero-based) and the three
  cards in `order.html`.

### Remix by profession

The structure is a product house: a hero object, a spec matrix, a catalogue, a sandbox
and a reservation flow. Swap object and vocabulary, keep the chassis.

| Use it for | What to change |
| --- | --- |
| Y2K creative agency | Stage photo → studio/office; cutout → a display, phone or award; catalogue → case studies; lab → motion or type playground |
| Retro tech / SaaS landing | Keep the strip and matrix; catalogue → plans; lab → product demo; order → trial request |
| Cyber clinic / dentist / doctor portal | Cutout → a sterilised instrument or device; palette lime → mint; lab → treatment configurator; order → appointment request (date rules already exist) |
| DJ / producer | Hero → booth photo; catalogue → releases or sample packs; lab → mixer; order → booking |
| Gaming gear | Cutout → headset or controller; catalogue → peripherals with spec sheets; lab → sensitivity/rgb configurator |
| Industrial product showcase | Cutout → tool or pump; matrix → datasheet; order → quote request; keep the chrome bevels |
| Audio hardware brand | This build already is one: rename the nine instruments and the two founders |

## Verification

Live at `qvcz3l`, checked 2026-12-15:

- 1440×900, 390×844 and 844×390: no horizontal overflow on any of the four pages,
  every photograph `complete && naturalWidth > 0`, self-hosted fonts load, no app
  console errors (only CodeSandbox's host-origin phishing/CORS requests).
- Every control exercised on the live URL: drawer open/Escape/focus return, filters to
  the empty state and reset, card flip and Escape, patch cables and presets, lighting
  presets, waveform and sliders, reservation modal through errors to a serial, FAQ.

## Update log

- 2026-12-15 — built, verified, deployed (`qvcz3l`).

## Search keywords

y2k, y2k aesthetic, y2k website template, y2k web design, 2000s website, early 2000s,
2000s aesthetic, frutiger aero, frutger aero, frutiger aero website, aero glass, aqua
glass, windows longhorn, winamp, winamp skin, cyber y2k, cybercore, retro tech, retro
futurism, chrome, brushed chrome, chrome bevel, glossy buttons, gel buttons, translucent
ui, glassmorphism, liquid glass, bubbles, pixel font, pixel grid, lcd counter, vfd,
scanlines, crt, cyber, techno, futuristic, millennium, 1999, 2000, 2001, synth, synthesiser,
synthesizer, portable synth, pocket synth, sampler, drum machine, mini disc, minidisc,
md walkman, cassette, audio, audio gear, music, music studio, producer, dj, hardware,
hardware studio, gadget, electronics, product page, product showcase, shopping, pre-order,
reservation, batch drop, boutique brand, independent studio, small business, studio,
portfolio, portofolio, agency, creative agency, saas, startup, technology, startup landing,
clinic, doctor, docter, dentist, medical, dental clinic, health portal, patient portal,
booking, appointment, dark mode, dark ui, 4 page template, four page website, multi page,
parallax, parralax, paralax, 3d, 3d parallax, 3d depth, cutout, cut out, cut-out, transparent
png, background removed, rembg, floating object, layered hero, full bleed, oversized type,
wordmark, marquee, ticker, spec sheet, spec matrix, filter, filterable catalogue, flip card,
3d flip, patch bay, modular, oscillator, synth lab, interactive, web audio, arpeggiator,
sound toggle, oscilloscope, canvas, responsive, mobile, tablet, static site, html css js,
vanilla js, no framework, template, templete, templet, templat, themplate, theme, layout,
landing page, one page, homepage, hero section, ui kit, design system.

Typos and near-misses that should still find this page: y2k templete, y2k templet, y2k
themplate, frutiger aero templete, frutger aero, frutiger areo, frutiger arrow, aero
themplate, winamp templete, cyber y2k templet, retro tech templete, synth templete, synth
templet, synth landing page, portofolio, portfolo, portfoilo, parralax, paralax, parallax
template, parralax templete, 3d parralax, cutout hero, cut out image, background remover
hero, glossly buttons, transluscent, transparant, aqua glas, glassy, chrome bevels,
pixel grid counter, lcd display font, retro 2000s, early 2000s templete, doctor website
template, docter website, clinic templete, dental templete, agency portofolio, saas
templet, music hardware template, audio gear templete, dj templete, producer portofolio.

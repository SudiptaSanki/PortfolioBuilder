# Klangwerk 11 — Early-2010s Tactile Hardware & Skeuomorphic Audio Instrument Atelier

A four-page era website for a hand-wired Leipzig instrument atelier, built in the
**early-2010s skeuomorphic audio** language: brushed graphite chassis, anodised silver
faceplates, knurled knobs that catch a rim light, warm amber VU needles, emerald signal
LEDs and a `rembg` cut-out microphone floating on a four-plane real-photo depth stage.
No frameworks, no build step, no runtime font CDN.

| | |
| --- | --- |
| **Template** | Klangwerk 11 (Klangwerk · 11) |
| **Folder** | `templates/klangwerk-skeuomorph-10s/` |
| **Live** | https://4djrl3.csb.app/ |
| **Editor** | https://codesandbox.io/s/4djrl3 |
| **Era** | Early 2010s Tactile Hardware & Skeuomorphic Audio (2011–2014) |
| **Hero architecture** | 4-Band Horizontal Accordion + Floating Cutout over a 4-Plane Real-Photo 3D Depth Stage (no two-column split) |
| **Palette** | Brushed Graphite `#111317` (60%) · Anodised Silver `#E5E7EB` (30%) · LED Amber `#F59E0B` + Signal Emerald `#10B981` (10%) |
| **Type** | Chakra Petch 500/600/700 · Titillium Web 400/600/700 · IBM Plex Mono 400/500/600 — self-hosted WOFF2 as data URIs (9 faces, 111 KB of WOFF2 inside a 151 KB `fonts.css`) |
| **Audio** | Opt-in Web Audio polyphonic pad + cascaded 24 dB filter; nothing plays until a pad button is pressed |
| **Build** | Static HTML + CSS + vanilla JS; `sandbox.config.json` = `{"template":"static"}`; no `package.json`, no dependencies |
| **Pages** | `index.html` · `racks.html` · `patch-lab.html` · `studio.html` |

Brand fiction: **Klangwerk 11**, a workshop for tactile sound bodies in a former cotton
spinnery at Karl-Heine-Straße 84, Leipzig-Plagwitz, founded 2011. Every model, serial
number, price (EUR), address, opening hour and room is original fictional copy. The
photographs are licence-free Pexels stock; the fonts are OFL.

---

## The 4-plane real-photo 3D depth stage (home hero)

One `perspective: 1100px` stage, `perspective-origin: 50% 42%`, with a
`transform-style: preserve-3d` inner that tilts `±1.6° / ±2°` as the pointer moves.
Each plane is translated in Z and receives its own pointer drift (`--px`, `--py`) plus
scroll travel (`--sy`, set from `-hero.top / hero.height`), which is what makes the
cut-out microphone pass in front of the embossed headline.

| Layer | Z | Content | Source | Motion |
| --- | --- | --- | --- | --- |
| **L1** | −180 px | Four cross-fading real photographs, one per accordion band, dark-veiled to graphite | Pexels `27495244` (synth + mixer + keys), `34228406` (mixer knobs/faders), `10640625` (vintage modular synth), `34228390` (studio console) — all `&fm=jpg` | `translate3d(px·−12, sy·+46, −180) scale(1.19)`; plate `opacity` 0.8 s + `scale` 1.6 s |
| **L2** | −90 px | Brushed-metal VU tick scale along the bottom, recessed bezel grooves, four slotted screws, warm amber rim glow top-left and emerald glow bottom-right | Hand-authored inline SVG + CSS gradients | `translate3d(px·−22, sy·+24, −90) scale(1.09)` |
| **L3** | +40 px | Embossed `KLANGWERK · 11` display typography (real `<h1>`) | Chakra Petch 700, silver/amber gradient text clipped to glyphs, extruded with layered `drop-shadow()` filters | `translate3d(px·+10, sy·−34, +40)` + per-glyph `rotateX/rotateY` on the heading |
| **L4** | +145 px | Real photograph of a studio microphone with background removed via `rembg` | Pexels `13044705` → `rembg` `isnet-general-use` → alpha-bbox trimmed + 10 px pad → 873 × 893 WebP, 54 KB (`assets/img/mic-cut.webp`) | `translate3d(px·−30, sy·−82, +145)` + `rotateY(±8°) rotateX(∓7°)` + 7 s float |

**Cutout recipe** (reproducible):

1. Fetch `https://images.pexels.com/photos/13044705/pexels-photo-13044705.jpeg?auto=compress&cs=tinysrgb&w=2600&fm=jpg`.
2. `U2NET_HOME=/workspace/.rembg/models` → `rembg.remove(img, session=new_session('isnet-general-use'))`.
3. Crop to `alpha.getbbox()` with 10 px padding → 873 × 893 PNG.
4. Save as WebP `quality=86, method=6` → 54,162 bytes.
5. Reference it as `assets/img/mic-cut.webp`; the deploy script inlines that file as a
   `data:image/webp;base64,…` URI because the CodeSandbox Define API stores text only.

**Reduced motion:** under `prefers-reduced-motion: reduce`, pointer/scroll parallax is
not bound, the float animation and all transitions collapse to ~0 ms, the VU needle is
pinned at −28°, and the filter curve stops its ENV sweep.

---

## Design system

### Palette — 60 / 30 / 10

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| 60% ground | `--graphite` | `#111317` | Body, header, footer, modal, stage veil |
| | `--graphite-2` / `-3` / `-4` | `#161A20` / `#1B2027` / `#242A33` | Panels, band cards, room cards |
| | `--well` | `#090B0E` | Recessed wells, VU faces, LCD |
| 30% light material | `--silver` | `#E5E7EB` | Primary type, brushed faceplates |
| | `--silver-2` / `-3` | `#C7CDD5` / `#9AA2AE` | Secondary text, labels |
| | `--muted` / `--muted-2` | `#7C8592` / `#5B6470` | Captions, hints |
| 10% LED accents | `--amber` / `--amber-2` | `#F59E0B` / `#FBBF24` | Primary buttons, pointers, active states, VU redline, L3 numeral |
| | `--emerald` / `--emerald-2` | `#10B981` / `#34D399` | Status LEDs, schematic backs, cutoff marker, light preset |

No pure black (`#000`), no warm cream, no terracotta, no gradient-button homepage
default. Amber and emerald are used for state and signal, never as large fills.

### Typography

- **Display** — `Chakra Petch` 500/600/700: squared technical instrument lettering for
  h1/h2/h3, room names, model names, rack faceplate names. Numerals and the `· 11`
  suffix use a silver→graphite or amber gradient clipped to text.
- **Body** — `Titillium Web` 400/600/700: a 2010s UI grotesque that reads like a 2012
  hardware manual; 16 px base, 1.58 line height.
- **Mono / panel labels** — `IBM Plex Mono` 400/500/600: all caps, tracked `.07–.16em`,
  used for kickers, serial plates, units, LCD readouts, filter cutoffs and buttons.
- All three families are **self-hosted WOFF2 data URIs** in `assets/fonts.css`
  (151,498 bytes; 9 faces; 111,156 bytes of WOFF2). Zero requests to Google Fonts at
  runtime.

### Skeuomorphic primitives (reusable)

| Primitive | Class / selector | Technique |
| --- | --- | --- |
| Knurled rotary knob | `.knob` + `.knob__pointer` | Conic-gradient knurled rim, radial cap, inset shadows, pointer line driven by `--ang`; sizes `--sm` 42 px, `--md` 54 px, `--xl` 84–118 px (Patch-Lab sliders) |
| Brushed metal panel | `.metal-panel`, `.metal-panel--silver` | `--brush` repeating micro-line gradient + vertical metal gradient + 1 px inner top highlight + deep drop shadow |
| Slotted screw | `.screw` + `--tl/--tr/--bl/--br` | Radial steel gradient + rotated slot bar with bottom highlight |
| Status LED | `.led`, `.led--em`, `.led--off`, `.led--pulse` | Radial hot-spot + coloured outer glow; off state = dark dome |
| Recessed groove | `.groove` | 2 px dark-to-light bevel line |
| Backlit VU meter | `.vu` + SVG + `.vu-needle` | Amber-tinted face, tick arcs, redline amber ticks, glass sheen, needle rotated via `--needle` |
| Toggle switch | `.switch` | Track + sliding thumb (18 px travel), amber track when checked |
| LCD / readout strip | `.rack-readout`, `.lab-readouts` | Inset dark well, amber or emerald phosphor text with text-shadow bloom |
| Barcode | `.barcode` | CSS repeating-linear-gradient block on footer serial plate |
| Etched faceplate mark | `.rack-face__body::after` | Low-opacity mono caption pinned to the bottom of each module face |

### Motion

`--ease: cubic-bezier(.22,.61,.24,1)` for fades, `--snap: cubic-bezier(.16,1,.3,1)`
for accordion growth, card flips (0.72 s rotateY), dialog entry and the drawer.
All pointer work is rAF-throttled; the shared VU/LED loop is throttled to ~22 fps and
pauses when off-screen or when the tab is hidden; the ENV curve loop runs at ~30 fps.

---

## Page 1 — `index.html` (Werkstatt)

- **Header / drawer / footer** shared chrome on all four pages (see below).
- **Hero** — the 4-plane stage above, plus:
  - top bar: kicker + `Charge 11 · 110 Stück` and `Firmware 2.4.1` tags;
  - lede “Analogue manners for a digital decade.”;
  - **4-band horizontal accordion** (`data-accordion`, `[data-band="01–04"]`):
    `01 Elf / Synth`, `02 Drehbank / Mix`, `03 Rack / Module`, `04 Studio / Raum`.
    Active band grows (`flex-grow: 5.6`), collapsed bands show vertical titles; the
    active band reveals a lead line, copy and an arrow link. Each band switches the L1
    plate, updates the `[data-plate-label]` readout and `aria-expanded` / `aria-hidden` /
    `inert`; supports click, focus, hover preview on fine pointers and
    Arrow/Home/End keys. Keyboard use suspends the hover preview so it cannot steal the
    selection back.
  - hero footer readout with live LED and plate caption.
- **Status ticker** — paused-on-hover marquee: Charge 11, firmware, THD+N 0.002 %,
  24-bit/96 kHz, free EU shipping over € 400.
- **Hardware ledger** (`#register`) — 7 instrument rows (KW-11 Elf, KW-07 Drehbank,
  KM-01 Kante, KM-04 Puls, KW-03 Blech, KM-06 Schlag, KW-15 Halle) with thumbnail,
  type line, year, status LED, price and deep links into `racks.html#m-…`.
- **Werkstatt** — brand story, three principles with mini knobs, two figure plates with
  captions, four-count stat strip (2011 / 11 / 84 HP / 0).
- **Bench monitor** — a full brushed-silver faceplate with four screws, a live VU meter
  (responds to the pad when on, idles gently otherwise), three decorative knurled knobs
  (Cutoff 1.24 kHz, Reso Q 4.2, Drive +6.0 dB), spec lines and CTAs to Patch-Lab and
  Racks.
- **Raum 11 band** — full-bleed studio photo, four fact cells (42 m², 2.4 m, 3–120
  days, Di–Sa) and booking CTAs.

## Page 2 — `racks.html` (Racks & Module)

- **Plate head** with Pexels `33218563` tinted to graphite, title `Racks & Module`,
  meta chips (12 Module, 84 HP, 5 Jahre Garantie).
- **Filter bar** — category chips with counts: Alle 12, Synth 2, Percussion 2,
  Filter 2, Modulation 1, Sequencer 1, Utility 2, Mix 1, Effekt 1; live search field
  with clear button; live count line (`12 von 12 Modulen`); search is
  diacritic-insensitive (`normalize('NFD')`, `ß → ss`).
- **12 rack cards** in a 3/2/1-column grid (`#m-11` … `#m-12`):
  each front is a dark brushed faceplate with a category accent strip
  (amber for Synth/Mix/Sequencer/Effekt, emerald for Filter/Percussion/Utility),
  four knurled knobs, a phosphor readout strip, name, tagline, price, etched mark and a
  `Schema ansehen` button. The **3D flip back** (`rotateY(180deg)`, `preserve-3d`,
  `backface-visibility: hidden`) carries an animated-glow circuit schematic (inline
  SVG on a phosphor grid), six spec rows (`<dl>`), a bench note and an
  `Im Studio anfragen` link to `studio.html?ref=<code>#buchen`.
  - Only one card is open at a time; hidden faces are `inert`; focus moves to the back's
    `Zurück` button, Escape closes all flips and returns focus to the flip button;
    `#m-xx` deep links scroll to and flip that card.
- **Empty state** — knob illustration, title, dynamic message and
  `Filter zurücksetzen` button.
- **Rack notes** — patchbay photo, three numbered notes and CTAs.

## Page 3 — `patch-lab.html` (Patch-Lab)

- **Plate head** with Pexels `28930613`; meta chips 24 dB, 20 Hz–18 kHz, opt-in audio.
- **Lab stage** (`[data-lab]`, `data-light="amber|emerald|day|night"`) over the same
  photo at low opacity; the four **studio light presets** re-grade the background
  photo filter, the radial glow layer, the lab variables (`--l-1`, `--l-2`) and the
  silver panel's rim glow + drop shadow. Each preset is a radio-like button with
  swatch, name and description; a live region announces the active name.
- **Filter bench** (brushed silver panel):
  - recessed dark LCD screen with a **hand-drawn canvas response curve**: 200-point
    log sweep from 20 Hz to 20 kHz through a 2-pole resonant low-pass × 2-pole
    Butterworth stage (24 dB/oct), amber fill + glowing stroke, cutoff dot and dashed
    drop-line, frequency/dB grid, axis captions;
  - four readouts: Cutoff, Resonanz (Q), Drive (+dB), Ausgang (computed
    `−(drive·0.5 + Q·0.3 + 3.2)` dB);
  - **three rotary sliders** (`role="slider"`, `tabindex="0"`, full ARIA value
    attributes): Cutoff 20 Hz–18 kHz logarithmic (default 1,240 Hz), Resonanz
    0.5–14 linear (default 4.2), Drive 0–18 dB linear (default 6.0). Drag vertically
    (or horizontally at 0.45×) with pointer capture; ←→↑↓ = ±1 %, PageUp/PageDown =
    ±10 %, Home/End = stops. Values update the knob `--ang`, readouts, canvas and the
    live audio engine;
  - VU meter (shared loop), 10-segment LED ladder (8 amber + 2 emerald; lit from real
    RMS when the pad plays, gentle idle scan otherwise) and the `Pad spielen` /
    `Pad stoppen` button which drives the shared Web Audio engine;
  - `ENV → Cutoff` toggle switch (`role="switch"`): on = 0.14 Hz, ±0.45-octave cutoff
    sweep both in audio (LFO → both filter stages) and on the canvas (animated);
  - four patch presets — Glas-Pad, Sägen-Bass, Band-Säge, Sub-Drone — that write all
    three knobs + ENV at once; changing any knob or ENV clears the active preset;
  - `Patch kopieren` writes a plain-text patch recipe to the clipboard (with fallback)
    and shows a toast; `Zurücksetzen` restores Cutoff 1.24 kHz / Q 4.2 / Drive +6.0 dB
    / ENV on.
- **Side column** — light preset card, 4-stage signal path (Oszillatoren → Tiefpass →
  Drive → Master) and a control legend.
- **Bench notes** — three cards (“Warum 24 dB?”, “270 Grad, log”, “Vier Lichter”).

## Page 4 — `studio.html` (Studio & Sessions)

- **Plate head** with Pexels `14359740`, title `Studio & Sessions`, meta.
- **Rooms & rates** (`#preise`) — a segmented **Halbtag 4 h / Ganztag 8 h** toggle
  rewrites all three prices; three room cards (Kontrollraum A €240/420, Aufnahmeraum B
  €180/320, Werkbank C €120/210) with photos, feature bullets and `Raum buchen`
  buttons that open the dialog with that room pre-selected.
- **Next 14 days** (`#termine`) — generated from the real current date into 14 day
  cells: open days are buttons (`frei` emerald / `knapp` amber; clicking pre-fills the
  date and opens the dialog), closed days (Sun/Mon/holidays) and lead-time days
  (`Vorlauf`, first 2 days) are non-interactive; legend and “Heute: …” line.
- **Process** — four numbered steps on a single hairline grid.
- **FAQ** (`#faq`) — six single-open accordion questions (booking window, cancellation,
  equipment, auditioning catalogue modules, billing, parking/transit) with
  `aria-expanded` / `role="region"`; the intro repeats address/opening hours.
- **Booking dialog** — native `<dialog>` with `showModal()`, backdrop blur, body scroll
  lock, backdrop-click close and native Escape handling. Real date logic:
  - input `min` = today + 3 days, `max` = today + 120 days;
  - rejects earlier than 3 days, later than 120 days, Sundays, Mondays, and holidays
    (24–26 Dec, 31 Dec, 1 Jan) with specific German messages;
  - time slots follow the weekday: Tue–Fri 10:00/12:00/14:00/16:00, Sat 11:00/13:00;
    the select rebuilds when the date changes;
  - fields: Name (≥2 chars), E-Mail (format check), Raum, Einheit, Datum, Beginn,
    Notiz (optional), consent checkbox. Errors are shown inline with `aria-invalid`
    and an `aria-describedby` target plus a focused `role="alert"` summary list;
  - live total (`€ 240/420/180/320/120/210` by room × unit);
  - success view: green LED mark, explanation that the request is not yet a confirmed
    booking, ticket with reference `KW11-YYMMDD-NNN`, two-column summary, total,
    barcode, `Ticket kopieren`, `Angaben ändern` (returns to the filled form) and
    `Schließen` (closes; next open resets the form and clears any module reference);
  - `?ref=KW-11` / `#buchen` integration: a module link from `racks.html` opens the
    dialog automatically with a green chip “Modul-Anfrage: KW-11 · Elf vorgemerkt” and
    an auto note; the chip's × removes both.
  - Nothing is sent anywhere — no backend; the ticket is generated client-side. The
    wiring point for a real form endpoint is the `submit` listener in `assets/js/studio.js`.

---

## Shared chrome & engine

- **Header** — sticky graphite bar with a knurled-knob SVG brand mark, four numbered
  nav links (active underline in amber), Leipzig clock (`Europe/Berlin`, ticks every
  second), `Pad off/on` sound button (equaliser bars animate when on), amber
  `Studio buchen` CTA, and a hamburger at ≤1040 px.
- **Drawer** — right-hand slide-in panel (`role="dialog"`, `aria-modal`), focus moved
  to close, Tab trap, Escape, backdrop click, resize-close, link close, focus return;
  contains nav, sound toggle, CTA and address/hours. Body scroll locks while open.
- **Footer** — brand blurb, sitemap, address/hours/email, barcode plate, fictional
  copyright line and live “Werkstatt offen · Leipzig” status.
- **Toast** — bottom-left status pill used by Patch-Lab copy/reset and the Studio
  ticket copy.
- **Scroll progress** — 2 px amber→emerald bar fixed at the top.
- **Reveal on scroll** — IntersectionObserver adds `.is-in` once; disabled under
  reduced motion (everything visible).
- **Web Audio engine** (`window.KWaudio` in `site.js`):
  - lazy-built on the first press — nothing autoplays;
  - 6 voices × 2 oscillators (sawtooth detuned −6 ct + triangle +7 ct) → two cascaded
    low-pass biquads (Q = resonance, then Q 0.7071) → WaveShaper tanh drive curve
    (0–18 dB) → master gain (fade to 0.19 over 0.9 s) → analyser → destination;
  - chord progression Cmaj9 → Am9 → Fmaj9 → G9sus every 4.6 s with
    `setTargetAtTime` portamento; 0.13 Hz LFO modulates both filter cutoffs when
    ENV is on;
  - API: `toggle()`, `on()`, `off()`, `isOn()`, `setParams({cutoff,resonance,drive,env})`,
    `getParams()`, `level()` (RMS × 4.2 clamped 0–1), `onChange(fn)`;
  - guarded against missing AudioContext / audio-device errors; state is mirrored on
    every `[data-sound]` button and the Patch-Lab pad button.

---

## File map

```
templates/klangwerk-skeuomorph-10s/
├── index.html                 home: hero stage + accordion, ticker, ledger, werkstatt, bench, raum
├── racks.html                 12 flip cards, filters, search, empty state, notes
├── patch-lab.html             filter bench, canvas curve, rotary sliders, light presets
├── studio.html                rooms, rates toggle, 14-day strip, process, FAQ, booking dialog
├── sandbox.config.json        {"template":"static"}
├── README.md                  this file (kept out of the deployed sandbox)
└── assets/
    ├── fonts.css              9 self-hosted WOFF2 faces as base64 data URIs (no CDN)
    ├── css/
    │   ├── base.css           tokens, noise, type, skeuomorphic primitives, buttons, header, drawer, footer, toast
    │   ├── home.css           hero 4-plane stage, 4-band accordion, ticker, ledger, werkstatt, bench, raum
    │   ├── racks.css          filter bar, faceplate/flip cards, schematic back, empty state, notes
    │   ├── lab.css            light variables, bench panel, screen, rotary sliders, LED ladder, switch, side cards
    │   └── studio.css         room cards, unit toggle, availability strip, process, FAQ, <dialog>, ticket
    ├── js/
    │   ├── site.js            progress, clock, drawer, reveal, clipboard/toast, Web Audio engine, VU/LED loop
    │   ├── home.js            accordion (click/focus/hover/keys), pointer + scroll depth stage
    │   ├── racks.js           filters, search, count, empty state, 3D flips, Escape, deep-link hash
    │   ├── lab.js             rotary sliders, canvas response curve, presets, lights, copy/reset, pad sync
    │   └── studio.js          unit toggle, 14-day strip, FAQ, dialog validation + ticket, ?ref= prefill
    └── img/
        └── mic-cut.webp       rembg cut-out microphone, 873×893, 54 KB
```

Deployed payload: **16 text files, 590,242 chars** (index.html 178,529 chars after the
cut-out WebP is inlined as base64; `fonts.css` 151,498; the five CSS files 87,590 total;
five JS files 60,785 total). The README is intentionally not uploaded.

---

## Photography credits (all Pexels, licence-free, pinned `&fm=jpg`)

| Pexels ID | Local label | What it shows | Where used |
| --- | --- | --- | --- |
| 27495244 | synth-mixer-keys | Modular synthesizer, mixer and keyboard | index hero plate 01, ledger thumb 01 |
| 34228406 | mixer-knobs | Close-up of rotary mixer knobs and faders | index hero plate 02, ledger thumb 02 |
| 10640625 | synth-old | Vintage synthesizer with walnut cheeks on a table | index hero plate 03, ledger thumb 05, Werkstatt figure |
| 34228390 | studio-console | Mixing console with coloured lights in a dark control room | index hero plate 04, Kontrollraum A card |
| 10985348 | silver-black | Silver studio unit with illuminated VU meter and switches | ledger thumb 03, Werkstatt figure |
| 30962531 | synth-knobs | Knobs over a synthesizer keyboard | ledger thumb 04 |
| 14251575 | synth-syntakt | Drum synthesizer with coloured buttons | ledger thumb 06 |
| 4016631 | retro-shelf | Retro amplifier with knobs on a wooden shelf | ledger thumb 07, Werkbank C card |
| 14303259 | studio-b | Two musicians at a keyboard/synth in a studio room | index Raum band, Aufnahmeraum B card |
| 33218563 | mixer-studio | Dimmed studio mixing console | racks plate-head background |
| 14251576 | patchbay | Patchbay full of cables | racks notes figure |
| 28930613 | mixer-faders | Fader bank close-up | patch-lab plate-head + lab stage background |
| 14359740 | studio-a | Studio gear shelf / room | studio plate-head background |
| 13044705 | mic-hi | Dynamic studio microphone on a white surface | source for the `rembg` L4 cut-out (`mic-cut.webp`) |

13 unique photographs appear across the four pages, plus the locally derived cut-out.
All 13 URLs were verified HTTP 200 + image content-type with `&fm=jpg` pinned, and every
`<img>` instance reported `complete && naturalWidth > 0` in the live Chromium sweep
(23 instances per viewport — 15 on index, 2 on racks, 2 on patch-lab, 4 on studio).

---

## Change it in five minutes

Global moves:

1. **Colour** — edit the token block at the top of `assets/css/base.css` (`--graphite*`,
   `--silver*`, `--amber*`, `--emerald*`). Every component references those variables;
   the four studio-light presets live at the top of `assets/css/lab.css`.
2. **Words** — all copy sits in the four HTML files. Data that JS needs as well:
   rack filter names (`data-cat`, `data-name` on each `.rack-card`), the module ↔ code
   map and room prices in `assets/js/studio.js` (`ROOMS`, `MODULES`), patch presets in
   `assets/js/lab.js` (`PATCHES`, `LIGHTS`), chord numbers in `assets/js/site.js`
   (`CHORDS`).
3. **Photography** — swap the `images.pexels.com/photos/<id>/…` URLs and keep `&fm=jpg`.
   Any 3:2 or 4:3 photo works in the plates, ledger thumbs and room cards.
4. **Cut-out** — replace `assets/img/mic-cut.webp`; keep the aspect ratio in the
   `img` `width`/`height` attributes (873 × 893) or update them. Re-run the deploy
   script so the file is re-inlined.
5. **Fonts** — replace the base64 blocks in `assets/fonts.css` or drop in other WOFF2
   faces through the same `@font-face` pattern; update `--display`, `--sans`, `--mono`.
6. **Deploy** — see “Deploying” below; `sandbox.config.json` must stay
   `{"template":"static"}` and no `package.json` may be added.

### Remix guide by profession (structure stays, vocabulary and photos swap)

| Use it for | Hero / cut-out | Catalogue (racks) | Lab | Booking (studio) | Keep |
| --- | --- | --- | --- | --- | --- |
| **Audio hardware / synth brand** | As shipped: mic or synth cutout over console photo | 12 modules with schematic backs | Filter bench with response curve | Studio session request | Everything — this build is the reference |
| **Espresso / coffee roastery** | Cutout → chrome portafilter or grinder; plates → espresso bar | 12 blends / machines with roast-spec backs | “Roast-Lab”: brew ratio, grind, temperature + 4 café light presets | Cupping bar / roastery visit booking | Silver panel, knobs, VU as “pressure gauge” |
| **Watchmaker / horology atelier** | Cutout → open chronometer or loupe | 12 calibres with movement-spec backs | Beat rate, amplitude, rate + 4 bench lights | Service intake dialog with date rules | Skills: mono plates, jewel accents swap amber → radium |
| **Vinyl / record shop + DJ** | Cutout → turntable or headphones; plates → crate digging | 12 pressings / decks with pressing-spec backs | “Mix-Lab”: EQ, isolator, filter | DJ slot / listening room booking | Ticker as new-arrivals strip; VU as output meter |
| **Design / branding studio** | Cutout → a favourite tool (camera, typewriter, monitor) | 12 identity kits with colophon backs | “Type-Lab”: weight, tracking, contrast sliders + 4 studio lights | Project commission dialog | Grid rhythm, plate-head, FAQ/CTA pattern |
| **Barbershop / grooming club** | Cutout → clippers or razor; plates → barber chair | 12 services / product drops with spec backs | “Blend-Lab”: fade length, texture, shine presets | Chair booking with closed-day + lead-time validation | Warm amber lighting, mono numbers, tactile hardware feel |
| **Bike / motorcycle workshop** | Cutout → helmet, spanner or headlight | 12 builds / parts with torque-spec backs | “Dyno-Lab”: power curve on the same canvas | Workshop bay booking | Silver gauges, barcode serial plates |
| **Clinic / diagnostics (tactile)** | Cutout → stethoscope or microscope; keep graphite/silver, swap emerald → aqua | 12 panels with protocol backs | Biomarker sliders + 4 exam-light presets | Appointment dialog with date rules | Accessible dialog, ARIA sliders, opt-in audio only |

---

## Verification (live, final sandbox `4djrl3`)

Environment: headless Chromium 131 (`playwright`, multi-process), viewports
**1440 × 900**, **390 × 844**, **844 × 390**, live `https://4djrl3.csb.app/` after
passing CodeSandbox's one-time preview gate. The only console noise is CodeSandbox's
host-origin phishing-check CORS/400 (3 messages per page load); **0 app console errors
and 0 page errors**.

### Layout sweep — 12/12 page × viewport combinations

| Viewport | index.html | racks.html | patch-lab.html | studio.html |
| --- | --- | --- | --- | --- |
| 1440×900 | overflow 0 · 15/15 imgs · 1 h1 · fonts ✓ · 0 app errors | 0 · 2/2 · 1 · ✓ · 0 | 0 · 2/2 · 1 · ✓ · 0 | 0 · 4/4 · 1 · ✓ · 0 |
| 390×844 | 0 · 15/15 · 1 · ✓ · 0 · drawer ✓ | 0 · 2/2 · 1 · ✓ · 0 · drawer ✓ | 0 · 2/2 · 1 · ✓ · 0 · drawer ✓ | 0 · 4/4 · 1 · ✓ · 0 · drawer ✓ |
| 844×390 | 0 · 15/15 · 1 · ✓ · 0 · drawer ✓ | 0 · 2/2 · 1 · ✓ · 0 · drawer ✓ | 0 · 2/2 · 1 · ✓ · 0 · drawer ✓ | 0 · 4/4 · 1 · ✓ · 0 · drawer ✓ |

- **0 px horizontal overflow** on all 12 combinations (full-page scroll, lazy images settled).
- **69 / 69 `<img>` instances loaded** (`naturalWidth > 0`), 0 broken, 0 pending.
- Fonts loaded: `document.fonts.check` for Chakra Petch 600, Titillium Web 400, IBM Plex Mono 400.
- Drawer at 390 and 844: opens, body scroll locks (`overflow: hidden`), panel fits the
  viewport, Escape closes, `aria-expanded` mirrors — 8/8.

### Controls exercised on the live URL — 189 checks, 0 failed

| Script | Checks | What was exercised |
| --- | --- | --- |
| index (A) | **18/18** | Four accordion bands via click (active class, plate swap, plate label, aria-expanded), band link href, ArrowRight wrap, End, Home, band link → `racks.html#m-11` and the hash flip; 0 app errors |
| index (B) | **14/14** | Pad button on/off (aria-pressed, label, real `KWaudio.level() > 0`), pointer parallax `--px`, 390 px drawer open/fits/lock/Escape, drawer nav → racks, drawer sound toggle, 0 app errors |
| racks | **24/24** | Filter chips (Synth 2, Filter 2, All 12), search “kante” → 1, nonsense → empty state + `0 von 12`, reset → 12, flip m-11 (front inert / back live / aria), second flip closes first, Escape unflips + focus return, `#m-07` deep link flips on load, `Im Studio anfragen` → `studio.html?ref=KW-07` opens the dialog with chip + pre-filled note, chip clear, 0 app errors |
| patch-lab | **21/21** | Canvas has drawn pixels, Cutoff keyboard ArrowDown changes readout & aria-valuenow, drag on Resonance knob changes Q, Glas-Pad preset writes 1.80 kHz / Q 6.4 / pressed state, ENV switch off clears preset, ENV on, Reset restores 1.24 kHz / Q 4.2 / ENV on, Emerald & Night & Amber light presets update `data-light` + live text, Patch kopieren toast, Pad button starts/stops audio (label, LED, PAD LÄUFT), 0 app errors |
| studio | **41/41** | Unit toggle full ↔ half (€ 420/€ 240), 14 availability cells, room button opens dialog with room pre-selected + total € 180, empty submit → 5 inline errors (name, email, date, time, consent) + focused summary, Sunday / Monday / <3 days / >120 days / holiday messages, valid date rebuilds time slots (Sat = 2), time select, unit full → total € 320, consent, submit → ticket `KW11-YYMMDD-NNN` + summary + total, Ticket kopieren toast, Angaben ändern keeps values, close resets form on success, Escape closes, day card pre-fills date + opens dialog, FAQ open/close (single-open), `#buchen` hash opens the dialog, 0 app errors |
| supplemental | **71/71** | All 9 racks filter chips at their exact counts (12/2/2/2/1/1/2/1/1) with aria-pressed, search clear button, `Zurück` closes flip + focus return; all 4 Patch-Lab presets with exact readouts (Glas-Pad 1.80 kHz / Q 6.4 / +4.5 dB · Sägen-Bass 420 Hz / Q 8.6 / +12.0 dB / ENV off · Band-Säge 3.20 kHz / Q 11.5 / +9.0 dB / ENV on · Sub-Drone 180 Hz / Q 2.2 / +3.0 dB), all 4 light presets (attr, aria-pressed, live text), output readout format; all 6 FAQ panels single-open + toggle close, all 3 room buttons (prefill + total € 240/€ 180/€ 120 + Escape close), backdrop-click close, drawer CTA opens dialog and closes drawer behind it; 0 app errors |

**Local pre-deploy suite:** the same assertions ran against a local static server —
index 19/19, racks 24/24, lab 21/21, studio 41/41 (105/105).

### Screenshots

- `downloads/klangwerk-skeuomorph-10s-live.png` — live home hero, 1440×900.
- `downloads/klangwerk-skeuomorph-10s-racks.png` — live racks catalogue with filter bar
  and faceplate cards, 1440×900.
- Extra evidence in `klangwerk-work/shotsfinal/` (flipped schematic card, Patch-Lab,
  booking dialog) — not part of the deliverable folder.

The CodeSandbox “Open Sandbox” badge iframe was removed with script execution disabled
after load so the delivered screenshots show only the template.

---

## Deploying / redeploying

Create-only static sandbox via the CodeSandbox Define API:

```python
# klangwerk-work/deploy.py (workspace script used for this build)
# - inlines assets/img/mic-cut.webp as a base64 data URI everywhere it is referenced
# - skips binary files and README.md
# - POSTs {"files": {...}} to https://codesandbox.io/api/v1/sandboxes/define?json=1
# - writes sandbox_id / live / editor to klangwerk-work/deploy.json
```

`python3 /workspace/klangwerk-work/deploy.py` → prints the new `sandbox_id`.
Because the Define API is create-only without an account, every redeploy produces a
new ID and old ones stay live. **Share only `4djrl3`** (`https://4djrl3.csb.app/`,
editor `https://codesandbox.io/s/4djrl3`). Earlier probe deploys `l3fqcw` and `3vpw2v`
are superseded and should not be shared.

Rules that keep CodeSandbox serving the site correctly:
- keep `sandbox.config.json` = `{"template":"static"}`;
- never add `package.json`, `vite.config.js` or lockfiles (CodeSandbox would switch to
  bundler mode and serve `index.html` for CSS requests);
- any local raster or font asset must be a data URI (text-only storage), which
  `fonts.css` and the inline step already do.

---

## Search keywords

klangwerk 11, klangwerk, 10s, 2010s, 2010's, early 2010s, 2011, 2012, 2013, 2014,
skeuomorphic, skeuomorphism, skeuomorph, skeuomorphic audio, skeuomorphic ui, tactile
hardware, tactile audio, hardware audio, audio instrument, audio atelier, musical
instruments, synthesizer, synthesiser, synth, synthesizers, poly synth, modular synth,
modular, rotary mixer, mixer, mixing console, drum machine, rack modules, eurorack,
84 HP, knobs, rotary knob, knurled knob, VU meter, vu meter, analog meter, LED, amber
LED, emerald LED, brushed aluminium, brushed aluminum, anodised silver, graphite,
hardware faceplate, faceplate, instrument panel, signal path, low-pass filter, filter
cutoff, resonance, drive, filter curve, frequency response, light presets, patch lab,
sound design, music studio, recording studio, Leipzig, Plagwitz, Germany, werkstatt,
atelier, est. 2011, boutique brand, product showcase, hardware brand, 4 page template,
four page website, multi page, dark mode, dark ui, web audio, polyphonic pad, opt-in
audio, interactive, canvas, flip card, 3d flip, accordion, horizontal accordion,
4-band accordion, accordion hero, depth stage, 3d stage, 3d parallax, parallax,
parallax hero, layered hero, floating object, hero cutout, booking modal, dialog,
date validation, FAQ, responsive, mobile, tablet, static site, html css js, vanilla js,
no framework, template, layout, landing page, hero section, ui kit, design system.

**Typo-tolerant aliases and near-misses:** templete, templet, themplate, templat,
themeplate, portofolio, portfolo, portfoilo, parralax, paralax, paralax template,
parralax templete, cutout, cut out, cut-out, cuttout, cut-out hero, background removed
hero, rembg, skewomorphic, skeumorphic, skeumorphism, skeuomorphik, skeumorphik,
skeuomorphic templet, skeuomorphic templete, skeuomorphic website template, 2010s
templete, 2010s templet, 10s templete, 10s website template, synth templete, synth
templet, synthesizer templete, synthesizer templet, audio templete, audio templet,
music gear templete, hardware template, atelier templete, studio booking templete,
tactile templete, tactile templet, knob hero, vu meter hero, 3d flip card template,
parallax cutout template, audio portfolio, producer portfolio, producer portofolio,
audio hardware portofolio, 2010s aesthetic, early 2010s aesthetic, skeuomorphic audio
ui kit.

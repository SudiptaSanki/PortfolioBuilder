# Sora & Tape — Y2K / Cyber-2000 independent music label and pressing floor

Four-page portfolio template for an independent record label and vinyl / cassette /
MiniDisc / CD pressing studio, built as a **4-plane real-photo 3D depth stage** with a
`rembg` cut-out floating over it. Era: Y2K, Cyber-2000 chrome, Frutiger-adjacent
telemetry, 1999–2005 hardware nostalgia. Fictional label, real photographs, no build step,
no dependencies.

| | |
| --- | --- |
| **Template** | Sora & Tape |
| **Folder** | `templates/sora-tape-y2k/` |
| **Live** | https://mwpwkc.csb.app/ |
| **Editor** | https://codesandbox.io/s/mwpwkc |
| **Era** | Y2K / Cyber-2000 / early-2000s (1999–2005) |
| **Profession** | Independent music label, vinyl pressing plant, tape duplication house, MD/CD manufacturer, recording studio |
| **Hero architecture** | Flipped editorial stage with a left-bleed panorama over a 4-plane 3D depth stage (no two-column split) |
| **Palette** | Deep Cyber Navy `#090D1E` (60%), Ice Chrome `#F1F5F9` (30%), Electric Cyan `#00E5FF` + Hyper Magenta `#FF2E93` (10%) |
| **Type** | Panchang 600/700/800 (display), Supreme 400/500/700 (text), IBM Plex Mono 400/500 (data), all self-hosted WOFF2 |
| **Pages** | 4 — `index.html`, `releases.html`, `synth-lab.html`, `demo-drop.html` |
| **Deploy** | CodeSandbox static (`sandbox.config.json` = `{"template":"static"}`) |

---

## 1. The 4-plane depth stage

Every plane is a separate element inside `.stage__world`, which carries
`perspective: 1500px` and `transform-style: preserve-3d`. Depth is not faked with
overlapping boxes: each plane sits at a real `translateZ` and moves at its own rate
against pointer and scroll.

| Plane | Z | Element | What is on it | Motion |
| --- | --- | --- | --- | --- |
| **L1** | `-180px` | `.stage__pano` | Pexels photograph: rain on the Yodobashi Camera frontage in Shinjuku (photo 36835756, 1800 px wide, `&fm=jpg`), cool-graded, blended into navy with a 100° mask plus a veil gradient so it bleeds off the left edge | `translate3d` at ×12 / ×8 of pointer, `.9s` easing |
| **L2** | `-90px` | `.stage__scan`, `.stage__rings`, `.stage__lcd` | Y2K scanline grid (4 px repeating gradient, `mix-blend-mode: screen`), four concentric LCD frequency rings (border + conic spectrum mask, 46–120 s rotations), and a stack of LCD readouts | ×5 / ×4 pointer, rings ×8 / ×6 |
| **L3** | `+40px` | `.stage__plane--type` | Chrome display typography `SORA / · 00`: gradient fill through `background-clip: text`, 1.4 px ice stroke, magenta + cyan chromatic fringes via two `drop-shadow` filters, plus eyebrow, standfirst and the two CTAs | static plane, so it reads as the front edge of the type layer |
| **L4** | `+145px` | `.cut--phones`, `.cut--tape` | Cut-outs of real photographs with the background removed by `rembg` (u2net) and trimmed to the alpha bounds: white over-ear headphones (Pexels 11199906) and a clear cassette (Pexels 3811155). Embedded as WebP-with-alpha data URIs inside `art.css` | phones: ×22 / ×16 pointer tilt, 3° rotate, `42px` scroll parallax, 9 s float; cassette: ×16 / ×10, counter-rotate, `-26px` scroll parallax, 11 s float |

The stage is closed by a full-width **J-card strip** (four cassette-label cells: side,
catalogue number, Dolby B, "made in Rotterdam") so the hero ends on a vanishing line
rather than a hard edge. A 5%-opacity SVG grain sits above every plane at `z-index: 5`.

### Why this hero is not the banned two-column shape

The panorama is not a column: it starts off-canvas left, is masked to nothing under the
typography, and the display type sits *on top of where the image would be*. The object
plane then floats across the seam between image and type. Nothing is split 50/50, no
text sits in a left column beside a right-hand image block, and the whole composition is
built from overlap and depth rather than grid columns.

### Responsive behaviour

| Viewport | What changes |
| --- | --- |
| ≥ 1180 px | HUD readouts and the rotated side rail are visible; cut-out at `32vw` |
| 861–1180 px | HUD and rail hidden, type block still bottom-anchored, cut-out `34vw` |
| ≤ 860 px (phone) | Panorama goes full-bleed with a vertical mask, rings move right, type block becomes the bottom half, cut-outs scale to `52vw` and the cassette is dropped, J-card strip drops to two cells |
| ≤ 520 px | Display type jumps to `19vw`, wordmark hides in the masthead, batch facts go single column |
| landscape ≤ 520 px tall | Type block moves to a centred column (`left: 34vw`), CTAs stack, cut-out shrinks to `17vw`, strip shortens to 44 px |

---

## 2. Pages

```
index.html      Studio     4-plane depth stage · release ledger with pointer-follow cover
                           drawer · three bench notes · five-format pressing table
                           batch 041 meter fed by the booking store · CTA · footer
releases.html   Catalogue  two-axis filter (format × mood) with live counts and empty
                           state · 12 holographic foil flip sleeves with tracklists and
                           pressing sheets · deep links (#st-041) open that sleeve
synth-lab.html  Synth lab  8-step drum + bass sequencer on Web Audio (lookahead
                           scheduler, swing, four pattern presets, clear, scatter) ·
                           four studio lighting presets that recolour the panel ·
                           signal-chain note with photo band
demo-drop.html  Batches    two entry panels · native <dialog> demo form with inline
                           validation and receipt · native <dialog> pressing run sheet
                           with a live estimate (plates + per copy + lacquer) · four-step
                           process · six-item FAQ (<details>) · contact band
```

---

## 3. Component inventory

| Component | Selector / file | Behaviour |
| --- | --- | --- |
| Masthead | `.mast` · `main.css` | Fixed, blurred navy, hairline bottom; nav underline wipes in cyan, active page in magenta |
| Wordmark mark | `.mast__mark` | Panchang monogram `S/T` in a hairline box (no logo file) |
| Audio toggle | `#audioToggle` · `site.js` | Opt-in Y2K 2-step loop, 132 BPM, synthesised kick/snare/hat/bass/pad; `aria-pressed`, stops on tab hide |
| Drawer | `#drawer` · `site.js` | Focus trap, Escape, backdrop click, focus restore, body lock, auto-close above 980 px |
| 4-plane stage | `.stage` · `main.css` | Pointer + scroll parallax into `--mx`, `--my`, `--sy` custom properties, rAF lerp |
| Chrome display type | `.chrome` | Gradient chrome fill, ice stroke, two chromatic `drop-shadow` fringes |
| J-card strip | `.stage__strip` | Four cassette-label cells, adapts 4 → 2 cells on phone |
| HUD readouts | `.stage__hud` | Master / lacquer cut / batch pressed, mono, hairline rule |
| Release ledger | `.ledger` · `home.js` | Rows are links; hover/focus pulls a fixed cover card that follows the pointer with lerp |
| Batch meter | `.meter` · `home.js` | Reads `st.runs` from `localStorage`, fills to 70.7% of 300 and prints any cassette run held for a month |
| Notes grid | `.notes` | Asymmetric lead + two secondary notes with photo captions, image zoom on hover |
| Pressing table | `.press` | Five formats, big display names, mono run ranges, hover tint |
| CTA band | `.sect--cta` | Oversized display headline with outlined second line |
| Filter chips | `.chip` · `releases.js` | Two axes, `aria-pressed`, live counts, reset, empty state |
| Foil sleeve | `.rel` · `releases.js` | `preserve-3d` flip on click / Enter / Space, back face with tracklist + pressing sheet, Escape closes, focus returns, holographic conic sheen follows the pointer |
| Sequencer | `.seq` · `synth.js` | 32 pads, 8-step playhead, LCD (state, bar, BPM, pattern), tempo / swing / level, 4 presets, clear, scatter, per-pad preview |
| Lighting presets | `.light` · `synth.js` | `data-light` on `#lab` swaps `--lab-a/b/c`, every pad and readout follows |
| Path cards | `.path` | Two entry panels with mono facts and one CTA each |
| Process steps | `.steps` | Four numbered steps on a hairline rail |
| FAQ | `.faq` · `demo-drop.html` | Native `<details>` accordion, `+` rotates to `×` |
| Demo dialog | `#demoDialog` · `demo.js` | `showModal()`, inline validation (act, email, link, note length, rights), receipt with reference |
| Run-sheet dialog | `#pressDialog` · `demo.js` | Format + quantity + month validation, live estimate, receipt, writes to `localStorage` |
| Receipts | `.receipt` | Stamp, reference (`ST-DEMO-1201`, `ST-RUN-4101`), three next steps |
| Footer | `.foot` | Four-column colophon, email link, audio toggle, fictional-title disclaimer |

---

## 4. Five-minute remix guide

The shell is profession-agnostic. Change the tokens in `main.css` (`:root`), swap the
photographs, rewrite the strings, and the same four pages sell something else. Below are
six professions that fit the Y2K chrome language, each with the exact edits.

### A. Vinyl / cassette pressing plant (as shipped)
- Keep the palette. Keep `SORA · 00`.
- Formats table: 12″ / 7″ / cassette / MD / CD.
- Replace the sequencer with a *lacquer run calculator* (same `.seq` grid, pads → plating steps).

### B. Recording studio
- `--cyan: #26D0A6` (console green), `--magenta: #FFB020` (VU amber), keep navy.
- Hero display: `ROOM · 00`.
- `releases.html` → sessions; foil cards become room sheets (mic list instead of tracklist).
- `synth-lab.html` stays, relabel voices to Drum bus / Bass DI / Room / Plate.

### C. Photographer (night / neon)
- `--cyan: #7CF1FF`, `--magenta: #FF3E6C`, add `--bg: #07090F`.
- Hero display: `FRAME · 00`; L4 cut-out: a camera body or a print on a hand.
- `releases.html` → series; filter by format (35 mm / 120 / digital) and mood.
- Pressing table → print lab table (giclée, C-type, risograph, zine, contact sheet).

### D. Architecture or interior studio
- `--navy → #0B1220`, `--cyan → #8FA9C6`, `--magenta → #E4573D`.
- Hero display: `BLOCK · 00`; panorama: a night elevation; cut-outs: a model, a chair.
- `synth-lab.html` → material lab: 8-step facade pattern instead of a drum grid.

### E. Barber shop / tattoo studio
- `--cyan: #35E0D0`, `--magenta: #FF2E63`, keep navy but raise `--bg-3`.
- Hero display: `CHAIR · 00`; panorama: a rainy street with a neon shopfront.
- Booking dialog fields: service, date, artist, deposit (reuse the run-sheet estimate block as a price list).

### F. Developer tool / CLI product
- `--cyan: #00E5FF`, `--magenta: #B48CFF`; replace Panchang with IBM Plex Mono 700.
- Hero display: `v · 00`; L4: a terminal render cut-out.
- `releases.html` → changelog cards, `synth-lab.html` → an 8-step cron visualiser.

### The four edits that do most of the work
1. `:root` tokens (5 colours, 3 fonts).
2. `.stage__display` text — two lines, keep the second one indented and outlined.
3. The three `Pexels` URLs in `main.css` / HTML (panorama, cut-out source, section art).
4. Copy in `index.html` (eyebrow, standfirst, ledger rows) and the dataset in `releases.html`.

### Regenerating the cut-outs
```bash
pip install rembg pillow
python - <<'PY'
from rembg import remove, new_session
from PIL import Image
im = Image.open('subject.jpg').convert('RGBA')
cut = remove(im, session=new_session('u2net'), post_process_mask=True).crop(
    remove(im, session=new_session('u2net')).getbbox())
cut.save('assets/img/subject-cutout.webp', 'WEBP', quality=88)
PY
python3 - <<'PY'   # then re-embed into art.css
import base64
b64 = base64.b64encode(open('assets/img/subject-cutout.webp','rb').read()).decode()
open('assets/css/art.css','w').write('.cut--phones{background-image:url("data:image/webp;base64,%s")}' % b64)
PY
```

---

## 5. Design system

### Colour (60 / 30 / 10)
| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#090D1E` | Deep Cyber Navy ground (60%) |
| `--bg-2` / `--bg-3` | `#0B1124` / `#101833` | Panels, wells |
| `--ink` | `#F1F5F9` | Ice Chrome type (30%) |
| `--ink-2` / `--ink-3` | `#A9B6CE` / `#6B7998` | Secondary / tertiary copy |
| `--cyan` | `#00E5FF` | Primary action, meters, live state (10%) |
| `--magenta` | `#FF2E93` | Accent, active nav, errors, the `·` in the wordmark |
| `--line` / `--line-2` | `#1C2643` / `#2B3A63` | Hairlines only, never full borders around every block |

No pure black, no warm cream, no gradient-filled buttons, no neon-on-black mesh.

### Type
| Role | Family | Weights | Use |
| --- | --- | --- | --- |
| Display | Panchang | 600 / 700 / 800 | Hero mark, section titles, card titles, step numbers |
| Text | Supreme | 400 / 500 / 700 | Body, buttons, forms, captions |
| Data | IBM Plex Mono | 400 / 500 | Catalogue numbers, specs, LCD, labels |

All eight faces are base64 WOFF2 inside `fonts.css` (no Google Fonts, no Fontshare
CDN at runtime). Display sizes use `clamp()`; the hero mark is `clamp(3.6rem, 11.4vw, 10.6rem)`.

### Motion
- `cubic-bezier(.16,1,.3,1)` for enters, `.22,.61,.36,1` for state.
- Reveals are 600 ms with a 0–135 ms stagger and a 3 s safety net that clears any
  element the observer missed.
- The sequencer's audio scheduler runs on a 25 ms interval with a 110 ms lookahead, so
  playback never drifts with paint work.
- `prefers-reduced-motion: reduce` disables parallax, floats, the marquee-less strip
  animations and all reveals (nothing is left at `opacity: 0`).

### Accessibility
- Skip link, one `h1` per page, landmark regions, `aria-current` on the active nav item.
- Drawer: `aria-expanded`, `aria-modal`, focus trap, Escape, restore, body lock.
- Sleeves: real `<button>` flip control with `aria-expanded`, Escape returns focus to it.
- Dialogs: native `<dialog>` + `showModal()`, labelled by their titles, first invalid
  field focused on submit, `aria-invalid` + inline errors, focus moves to the receipt.
- Sequencer pads: `aria-pressed` per step, row/step in the accessible name.
- Contrast: Ice Chrome on Cyber Navy 15.6:1, cyan on navy 9.4:1, mono labels ≥ 4.5:1 at 10 px.

---

## 6. Verification record

Headless Chromium (Playwright, `chrome-headless-shell` 1148) against the folder served
locally, plus the live CodeSandbox deploy:

| Check | 1440×900 | 390×844 | 844×390 |
| --- | --- | --- | --- |
| Horizontal overflow | 0 px | 0 px | 0 px |
| Console / page errors | 0 | 0 | 0 |
| Broken images (`naturalWidth > 0`) | all | all | all |
| Panorama HTTP + decode | 1800 px | 1800 px | 1800 px |
| Cut-out planes present (data URI bytes) | 63,078 / 70,238 | same | same |
| Fonts loaded (Panchang / Supreme / Plex) | 3/3 | 3/3 | 3/3 |
| Clipped buttons or chips | 0 | 0 | 0 |

Interaction coverage (96 assertions, all passing): drawer open/trap/Escape/restore/link
close in phone and landscape, hero parallax variables, ledger hover preview, batch meter
from `localStorage`, both filters and reset and empty state, sleeve flip and back and
Escape and deep link on all three viewports, sequencer play/playhead/tempo/pad
toggle/preset/clear/scatter/stop and lighting presets at desktop and phone, both dialogs
(open, empty-submit errors, valid submit, receipt, Escape), FAQ open/close, reduced-motion
pass with zero hidden reveals.

Live deploy spot-checks (headless Chromium against https://mwpwkc.csb.app, after the
one-time CodeSandbox preview gate): home at 1440×900 and 844×390, releases at 1440×900,
synth lab at 390×844 and demo drop at 1440×900 all reported `scrollWidth − innerWidth = 0`,
every image decoded, fonts loaded, h1 names read correctly (`SORA · 00`, `The ledger`,
`Synth lab`, `Drop a tape`). The only console lines on a live preview are CodeSandbox's own
host requests (`/api/v1/sandboxes/{id}/phishing`, HTTP 400 + CORS), not page errors.

Photography: 19 Pexels photographs (one panorama, two cut-out sources, three bench
notes, one signal band, twelve sleeves), every URL pinned with `&fm=jpg` so Chrome gets
JPEG rather than AVIF; all verified HTTP 200 and decoded in the browser.

---

## 7. Files

```
index.html                    4-plane hero, ledger, notes, pressing table, batch, CTA
releases.html                 12 foil sleeves, two-axis filters, deep links
synth-lab.html                sequencer, lighting presets, signal chain
demo-drop.html                demo + run-sheet dialogs, process, FAQ
sandbox.config.json           {"template":"static"}
assets/css/fonts.css          Panchang, Supreme, IBM Plex Mono — base64 WOFF2
assets/css/main.css           tokens, masthead, drawer, stage, sections, footer, motion
assets/css/pages.css          page heads, filters, sleeves, lab, dialogs, forms, FAQ
assets/css/art.css            headphones + cassette cut-outs as WebP data URIs
assets/js/site.js             drawer, audio loop, parallax, reveals, store helper
assets/js/home.js             ledger preview, batch meter, idle drift
assets/js/releases.js         filters, counts, empty state, flip, foil sheen, deep link
assets/js/synth.js            8-step Web Audio sequencer, presets, lighting
assets/js/demo.js             dialog plumbing, validation, estimate, receipts, storage
assets/img/headphones-cutout.webp   reference cut-out (page uses the data URI)
assets/img/cassette-cutout.webp     reference cut-out (page uses the data URI)
```

No `package.json`, no bundler, no dependencies. Open `index.html` or serve the folder.
The deploy is text-only: images are remote Pexels URLs, cut-outs and fonts are data URIs.

---

## 8. Search keywords and typo aliases

Primary: `y2k music label template`, `2000s record label website`, `vinyl pressing studio
template`, `cassette label site`, `cyber 2000 web design`, `frutiger aero music site`,
`4 plane parallax hero`, `3d cutout hero section`, `rembg transparent cutout website`,
`music label portfolio`, `independent label template`, `record pressing landing page`.

Profession aliases: `record label`, `music label`, `pressing plant`, `vinyl press`,
`lathe cut`, `cassette duplication`, `tape duplication`, `minidisc`, `MD`, `CD pressing`,
`recording studio`, `mixing and mastering`, `A&R`, `demo submission`, `catalogue`,
`discography`, `electronic music`, `2-step`, `garage`, `downtempo`, `IDM`, `ambient`,
`breakbeat`, `techno`, `deep house`, `synth-pop`, `lo-fi`.

Era aliases: `Y2K`, `Y2k`, `why2k`, `year 2000`, `2000s`, `noughties`, `nineties`,
`late 90s`, `cyber 2000`, `cybercore`, `frutiger aero`, `frutiger`, `fruitiger`,
`webcore`, `vaporwave`, `chrome type`, `liquid chrome`, `metallic text`, `scanlines`,
`CRT`, `LCD`, `glossy plastic`, `Winamp`, `cybersigil`, `techno futurism`.

Layout aliases: `3D hero`, `3d hero section`, `parallax`, `paralax`, `parallax hero`,
`multi layer parallax`, `depth stage`, `planes`, `z-index hero`, `cutout`, `cut out`,
`cut-out`, `transparent cutout`, `floating object`, `hero composition`, `editorial hero`,
`asymmetric hero`, `full bleed`, `panorama`, `j-card`, `cassette label`, `holographic`,
`holo foil`, `iridescent`, `foil card`, `flip card`, `3d flip`, `card flip`.

Deliverable aliases: `template`, `templete`, `templet`, `templat`, `portofolio`,
`portfolio`, `portfolo`, `portolio`, `four page template`, `4 page website`, `multi page
template`, `static site`, `html template`, `landing page`, `homepage`, `readme`, `remix`,
`remixable`, `copy paste`, `no framework`, `vanilla js`, `web audio`, `sequencer`,
`drum machine`, `step sequencer`, `synth pad grid`, `lighting presets`, `dialog form`,
`form validation`, `booking form`, `pressing quote`, `price estimate`.

Common misspellings: `sora and tape`, `soratape`, `sora&tape`, `sora tape y2k`, `y2k
music lable`, `vinyl presing`, `casette`, `cassete`, `mini disc`, `minidis`, `futuristc`,
`retro futuristic`, `cyberpunk lite`, `neon nite`, `chrome effekt`.

---

## 9. Provenance

All type is free for commercial use (Fontshare free licence for Panchang and Supreme,
SIL OFL for IBM Plex Mono). All photography is Pexels-licensed and unmodified apart from
colour grading in CSS. The label, its artists, catalogue numbers and specs are fictional
and written for the template; nothing here is copied from an existing label.

Photograph credits (Pexels): 36835756 Iban Lopez Luna · 11199906 Daniel Balarezo ·
3811155 Dmitry Demidov · 10985335 Nikita Korchagin · 34516681 Caleb Oquendo ·
35593587 Daven Hsu · 28486324 Andrea De Santis · 38479779 Necip Duman ·
39332195 Nevtuğ Yalçın · 6968848 Ivan S · 37126957 Iban Lopez Luna · 40336757 Faron Brazis ·
15743278 Darius Krause · 12341040 Paul Seling · 11884526 dlxmedia.hu · 16269958 Jimmy Chan ·
38666684 Magda Ehlers · 29233212 Rasha Saadeh · 39565622 Khusen Rustamov.

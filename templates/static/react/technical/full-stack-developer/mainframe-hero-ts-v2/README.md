# Mainframe® · v2 — Midnight Studio

**Template #153 · v2 rebuild of Mainframe® (#149)** — a creative-studio portfolio built around a gel-lit studio cyclorama, an original character cutout, and a hero stage that actually moves when you scroll.

- **Live preview:** https://8cfkjx.csb.app/
- **CodeSandbox editor:** https://codesandbox.io/s/8cfkjx
- **Source folder:** `templates/mainframe-hero-ts-v2/` · **Build output:** `dist/` (3 text files: `index.html`, one CSS bundle, one JS bundle)
- **Previous version (untouched):** `templates/mainframe-hero-ts/` · https://9mgkzd.csb.app/ · https://codesandbox.io/s/9mgkzd
- **Stack:** React 18.3 · TypeScript 5.6 (strict) · Vite 5.4 · Tailwind CSS 3.4 · lucide-react 0.468 · raw WebGL 1 (no Three.js) · zero runtime network requests

---

## Why v2 exists — the two fixes

Muse's note on v1 (#149): *"Complete it is not responding or moving with scroll since we copied the exact person so now we need to edit the character and background little."*

| Issue in v1 | Fix in v2 |
|---|---|
| The hero used a CloudFront HEVC clip of the original reference person. Non-HEVC Chromium (most desktops, headless, some phones) could not decode it and showed a plain black screen; where it did play it showed the reference's person, not an original character. It also never responded to scroll (mouse-move scrubbing only). | The clip is gone. In its place: **(a)** a fresh, verified Pexels studio portrait (different person and mood), cut out locally with `rembg` and shipped as a 57 kB WebP; **(b)** a bespoke single-pass WebGL shader that paints a gel-lit cyclorama studio (tangerine + cobalt gels, horizon seam, drifting window slats, floor bounce, light sweep, vignette, film grain); **(c)** a 100% original copy deck and palette. Renders identically in Chrome, Firefox, Safari, mobile and headless Chromium — zero codec errors. |
| v1 was one locked `100vh` screen; nothing below it, no scroll response, every nav link pointed at a section that did not exist. | The hero is now a **175svh scroll-scrubbed stage** (sticky `100svh` viewport) driven by `requestAnimationFrame`: scroll progress `--p` (0→1) drives character lift/scale/tilt, hero-copy drift and fade, a foreground light bar, and the shader's gel sweep and slat drift. Pointer movement adds a subtle tilt on desktop. Below it sit five real connected sections — **Labs · Studio · Openings · Shop · Contact** — matching the navbar word for word. |

---

## What the page does

### 1 · Hero stage (`#top`, `175svh` → sticky `100svh` stage)
- **Backdrop** — `StudioBackdrop.tsx` compiles one full-screen WebGL 1 program (`FRAG`), draws a 3-vertex fullscreen triangle and renders a **Midnight Studio cyclorama**: deep indigo wall over a darker floor with an infinity-cove horizon seam; a tangerine gel from the left and a cobalt gel from the right whose centres, radius weighting and brightness track `uProgress`; soft diagonal window slats; a broad light sweep that crosses the wall as you scroll; floor bounce; vignette; animated film grain.
  - **Adaptive resolution** — if the frame rate stays below 24 fps for a second, the canvas steps its internal resolution down (×0.7 per step, floor 0.4) so weak GPUs and software rasterisers stay smooth; `canvas.dataset.quality` records the current scale.
  - **Fallback** — if WebGL is unavailable or the context is lost, the canvas stays transparent and a pure-CSS radial-gradient `.stage-fallback` takes over.
  - **`prefers-reduced-motion`** — one static frame at `uProgress = 0.2`, no animation loop.
- **Character (A.R.I.A)** — `src/assets/aria-cutout.webp` (444 × 1700, alpha) anchored bottom-right: `right: -6vw / 80svh` on mobile → `right: 4vw / 90svh` on desktop. Warm/cool rim glow via layered `drop-shadow`, a blurred tangerine–cobalt halo behind her, and a foreground light bar in front for depth.
- **Scroll signals** — `Hero.tsx` runs a single rAF loop: `p = clamp((scrollY − heroTop) / (heroHeight − innerHeight), 0, 1)`, smoothed with a time-based lerp, plus pointer `mx,my` (−1→1). It writes CSS variables `--p`, `--mx`, `--my` onto `.hero-stage` and mirrors `data-p="0.000"` for tests. CSS composes the transforms:
  - character: `translate3d(mx·−16px + p·−2.4vw, my·−9px + p·−5vh) scale(1 + p·0.06) rotate(p·−1.5° + mx·0.9°)`
  - hero copy: `translate3d(0, p·−10vh)`, `opacity: 1 − p·1.55` (fully faded by p≈0.65)
  - halo & foreground bar counter-drift; scroll cue fades out by p≈0.25
  - the stage ends on a built-in ink gradient so the release into *Selected work* is seamless.
- **Intro label** — two lines, starts at `filter: blur(4px)` / `opacity: .5` and sharpens to `blur(0)` at 560 ms, the moment A.R.I.A begins typing. A reserved `min-height` keeps the block from reflowing when the web font applies or the label wraps (Zero-CLS).
- **Typewriter** — `useTypewriter(text, 38, 600)`: types `"Glad you stopped in. Good taste tends to find us. Now, what are we building?"` at 38 ms/char after a 600 ms delay, with a tangerine block cursor; instant full text under reduced motion. Reserved line height prevents layout shift while typing.
- **Action pills** (fade + rise at 400 ms, 44 px min height): `Pitch us an idea` → contact + topic *New project pitch*; `Come work here` → Openings; `Send a brief hello` → contact + topic *General hello*; `See how we operate` → Studio; outline pill `Reach us: hello@mainframe.example` copies the address (Clipboard API + textarea fallback, check-icon swap, live-region announcement, reverts after 1.6 s).
- **Pointer tilt** — window `pointermove` (mouse/pen only; touch ignored) feeds the same rAF loop; the character and shader drift a few pixels/degrees toward the pointer and settle back.

### 2 · Navigation (`Navbar.tsx`)
- Fixed header: wordmark `Mainframe®` + original six-spoke SVG asterisk (tangerine) on the left; centre nav `Labs, Studio, Openings, Shop` (comma separated, 44 × 44 hit areas); underlined `Get in touch` on the right. Transparent over the hero; gains `bg-ink/72` + backdrop blur + hairline once scrolled past 24 px.
- **Scroll-spy** (`useScrollSpy`) marks the section under a probe line (35% of viewport, min 118 px so 844×390 landscape works) with a tangerine underline, `aria-current="location"` and `data-active="true"`.
- **Mobile (below 768px)** — three-bar hamburger morphs into an X; full-screen overlay (`bg-ink/95`, blur) with the four sections + `Get in touch` at 32 px, focus moves to the first link on open, background scroll locks (`body.style.overflow`), closes on Escape (focus returns to the toggle) or on any link tap (anchor scroll still runs).

### 3 · Selected work — Labs (`#labs`)
- Six original fictional case studies in a **12-column asymmetric editorial grid** (7/4, 5/6, 7/4 with staggered `md:mt-*` offsets) — not an even six-tile grid. Each plate has an explicit `aspect-ratio` (3/2, 4/5, 4/3, 3/2, 16/10, 4/3), `1px` white/10 hairline, 20 px radius, `object-cover` photo, a bottom scrim and a `View case` chip that only reveals under `@media (hover: hover)` (image scales 1.045 + saturates, tangerine rule scales in under the name).
- Clicking a card opens a native modal **`<dialog>`** case sheet: 16:9 cover, scope tag + year, title, headline, two-paragraph story, `What we made` list, `Scope`. Panel is `overscroll-behavior: contain`, `max-height: calc(100svh − 1.5rem)`, scrolls internally; opens with a 260 ms ease-out scale(0.985)→1 rise; closes on **Esc**, the X button, or a backdrop click; `documentElement.overflow` locks while open and focus returns to the triggering card.
- Case studies: **Solace Audio** (2026, identity/packaging/launch film), **Hearthline Coffee** (2025, identity/packaging/retail signage), **Aster & Fen** (2026, spatial identity/signage/digital storefront), **Sundry Quarterly** (2025, editorial design/art direction/print production), **The Hallwright Prize** (2026, campaign identity/exhibition graphics/motion), **Northlight Pictures** (2025, brand identity/title design/motion system).

### 4 · How we operate — Studio (`#studio`)
- Narrative (founded 2019, nine people, Lisbon and Bengaluru, six-to-twelve-week engagements, one project per team) + four grounded facts in a `<dl>` (no invented KPIs, no telemetry).
- Three working steps — Listen / Make / Hand over — and a six-row disciplines list (brand identity & systems, digital product design, motion & film, editorial & print, spatial & exhibition, type & lettering), paired with a 4:3 studio photograph.

### 5 · Openings (`#openings`)
- Three roles as minimal hairline rows (Senior Brand Designer, Motion Designer, Design Engineer) with place, contract type and a plus button. Each opens a narrow modal `<dialog>`: the work, what we look for, what we offer; **Apply for this role** closes the dialog, scrolls to Contact, sets topic *Careers* and pre-fills the message with the role name.

### 6 · Shop (`#shop`)
- Four items (A.R.I.A Study Print €48, Mainframe Type Sampler €18, Asterisk Enamel Pin €9, Studio Notebook €22) with spec, stock note, `tabular-nums` mono price and an **Enquire** button that scrolls to Contact with topic *Shop* and the item pre-filled in the message (no fake cart or checkout).

### 7 · Get in touch (`#contact`)
- Inline form: name, email, topic select (`New project pitch`, `General hello`, `Careers`, `Shop`, `Something else`) and message. Client-side validation on submit with inline errors, `aria-invalid`, `aria-describedby` and focus moved to the first bad field; errors clear while typing.
- A valid submit returns a confirmation reference **`MF-26-####`** (4 random digits) and builds a **`mailto:hello@mainframe.example` draft** containing the reference, name, email, topic and message. The confirmation offers *Open the draft in your mail app*, *Copy hello@mainframe.example*, and *Write another*. Nothing is sent from the page (stated plainly in the copy).
- Side card: mailto link + one-tap Copy, studio hours and response time. Hero pills, role sheets and shop items pre-fill the form through a window `CustomEvent('mf:prefill')`.

### 8 · Footer
- Wordmark, section links, `Back to top`, © 2026 Mainframe Studio, email and a one-line build note.

---

## Design tokens — Midnight Studio

| Role | Token | Value | Use |
|---|---|---|---|
| 60% surface | `ink` | `#070912` | page background (deep indigo-black, not pure black) |
| surface | `surface` / `surface-2` | `#0E1220` / `#151B2E` | dialog panels, inputs, side cards |
| 30% ink | `chalk` | `#F2F4F8` | headlines, body, white pills |
| muted | `muted` | `#98A2B8` | secondary copy, labels, metadata |
| 10% accent | `tangerine` | `#FF6A3D` | cursor, active nav underline, focus ring, warm gel, selection |
| secondary glow | `cobalt` | `#5B7BFF` | cool gel, "what we look for" bullets, section glow |

- **Type:** self-hosted **Geist** 400–700 (display, body, nav, buttons) and **Geist Mono** 400–500 (reference codes, years, prices) — both SIL OFL 1.1, inlined as WOFF2 data URIs in `src/fonts.css` (69 kB). Headings: `clamp(34px, 5.4vw, 68px)`, tracking −0.035em, `text-wrap: balance`. Body `text-wrap: pretty`.
- **Radii (concentric):** plates/cards 20 px, dialogs 24 px with inner media radius 23 px, pills fully rounded, inputs 12 px.
- **Spacing:** sections `py-24 sm:py-32`; `container-mf` = max 1440 px with `clamp(1.25rem, 4.5vw, 4.5rem)` gutters.
- **Motion:** dialog enter 260 ms `cubic-bezier(.22,.61,.36,1)` from scale 0.985 (never 0); card hover 700 ms ease-out; label sharpen 1.1 s; typewriter 38 ms/char · 600 ms delay; pills 400 ms; header colour 300 ms; menu overlay 300 ms; scroll lerp ≈ 0.5 s settle. No `ease-in`, no `scale(0)`.
- **Anti-slop:** zero fake telemetry, zero ALL-CAPS eyebrows, zero decorative 01/02/03, zero middle-dot chains, zero `→`/`↗` arrow spam, zero emoji, no glassmorphic HUD cards, no KPI strips.

## Craft checklist (all asserted in Playwright)

- `@media (hover: hover)` wraps every hover style — Tailwind `future.hoverOnlyWhenSupported` + hand-wrapped custom rules → CSSOM count of `:hover` outside the media query is **0**.
- `-webkit-tap-highlight-color: transparent`; `overscroll-behavior: contain` on dialogs and menu; `overscroll-behavior-x/overflow-x: clip` on body.
- `aspect-ratio` on every plate, dialog cover and studio photo → CLS 0.0001–0.0002 across all four profiles.
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs; `font-variant-numeric: tabular-nums` on prices, years and the confirmation reference.
- Touch targets ≥ 44 × 44 px on touch profiles (pills, nav links, row actions, footer links, inputs 48 px).
- Instant `:focus-visible` tangerine outline; skip link; `aria-expanded` / `aria-controls` on the hamburger; `aria-haspopup="dialog"`, `aria-labelledby`, focus return on dialogs; `role="status"` live regions for copy + confirmation.
- Reduced motion: static shader frame, instant text, no transforms, `scroll-behavior: auto`, transitions ~0 ms.
- Zero console/page errors, zero failed or external requests, zero horizontal overflow on all profiles.

---

## Assets & licences (all bundled — nothing hot-linked)

| Asset | Source | Licence |
|---|---|---|
| `aria-cutout.webp` (character) | Pexels photo **#8485550** ("Woman in White Suit Standing in Black Background", Nguyễn Văn Minh Vương), background removed locally with `rembg` (`u2net_human_seg`), trimmed and graded to 444 × 1700 WebP | Pexels Licence (free to use) |
| `photos/solace.jpg` | Pexels **#5249311** | Pexels Licence |
| `photos/hearthline.jpg` | Pexels **#13741245** | Pexels Licence |
| `photos/aster-fen.jpg` | Pexels **#32367382** | Pexels Licence |
| `photos/sundry.jpg` | Pexels **#4271615** | Pexels Licence |
| `photos/hallwright.jpg` | Pexels **#32388164** | Pexels Licence |
| `photos/northlight.jpg` | Pexels **#8089662** | Pexels Licence |
| `photos/desk.jpg` | Pexels **#30008706** | Pexels Licence |
| Fonts — Geist, Geist Mono | Google Fonts (Vercel / Basement Studio) latin subset WOFF2, base64 in `src/fonts.css` | SIL OFL 1.1 |
| Asterisk mark, favicon | hand-drawn inline SVG | original |

All photography is downloaded as JPEG (`&fm=jpg`), resized to 1200–1500 px and compressed (q76) to ~860 kB total; Vite's `assetsInlineLimit` (4 MB) embeds the eight images inside the JS bundle so the CodeSandbox Define API (text files only) can host the whole site. Build: `index-*.js` ≈ 1.46 MB (≈ 990 kB gzip), `style-*.css` ≈ 101 kB (≈ 61 kB gzip).

---

## File map

```
templates/mainframe-hero-ts-v2/
├── index.html                      # meta, OG, inline SVG favicon, #root
├── package.json                    # react, react-dom, lucide-react + vite/ts/tailwind devDeps
├── tsconfig.json                   # strict TS 5.6
├── vite.config.ts                  # base './', react plugin, assetsInlineLimit 4 MB
├── tailwind.config.js              # hoverOnlyWhenSupported, colour + font tokens
├── postcss.config.js
├── sandbox.config.json             # {"template":"static"} for the csb.app Define API
├── README.md
├── dist/                           # built output (deployed to https://8cfkjx.csb.app/)
└── src/
    ├── main.tsx                    # React 18 createRoot + StrictMode
    ├── App.tsx                     # Navbar + Hero + SelectedWork + Studio + Openings + Shop + Contact + Footer
    ├── index.css                   # tokens, hero stage transforms, dialog styles, hover/hover guards, reduced motion
    ├── fonts.css                   # Geist + Geist Mono WOFF2 data URIs (generated)
    ├── vite-env.d.ts
    ├── assets/
    │   ├── aria-cutout.webp        # A.R.I.A character cutout (444×1700)
    │   └── photos/                 # 7 bundled Pexels plates
    ├── data/
    │   ├── work.ts                 # 6 case studies (copy, plates, deliverables)
    │   └── site.ts                 # email, nav, disciplines, steps, facts, 3 openings, 4 shop items, topics
    ├── hooks/
    │   ├── useTypewriter.ts        # 38 ms/char, 600 ms delay, instant mode
    │   ├── usePrefersReducedMotion.ts
    │   ├── useScrollSpy.ts         # probe line 35% / min 118px → active section id
    │   └── useCopyEmail.ts         # clipboard copy + 1.6 s copied flag
    ├── lib/
    │   └── nav.ts                  # scrollToSection, goToContact (prefill event), copyText fallback
    └── components/
        ├── StudioBackdrop.tsx      # WebGL 1 cyclorama shader + adaptive quality + CSS fallback
        ├── Hero.tsx                # sticky stage, rAF scroll/pointer loop, typewriter, pills
        ├── Navbar.tsx              # header, scroll-spy, hamburger + overlay
        ├── SelectedWork.tsx        # asymmetric case grid + case <dialog>
        ├── Studio.tsx              # narrative, facts, steps, photo, disciplines
        ├── Openings.tsx            # role rows + role <dialog> → contact prefill
        ├── Shop.tsx                # 4 items → contact prefill
        ├── Contact.tsx             # validated form, MF-26-#### confirmation, mailto draft, copy email
        ├── Footer.tsx
        └── Asterisk.tsx            # six-spoke SVG mark
```

## Run locally

```bash
cd templates/mainframe-hero-ts-v2
npm install
npm run dev        # Vite dev server
npm run build      # tsc --noEmit && vite build → dist/
npm run preview
```

Deploy: `python3 mainframe-v2-verify/deploy.py` (POSTs the 3 text files of `dist/` + `sandbox.config.json` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`).

---

## Verification — `mainframe-v2-verify/verify.mjs` (Playwright, headless Chromium + SwiftShader)

| Profile | Viewport | Local | Live (`8cfkjx.csb.app`) |
|---|---|---|---|
| desktop | 1440 × 900 | **71 / 71** | **71 / 71** |
| mobile (touch) | 390 × 844 | **71 / 71** | **71 / 71** |
| landscape (touch) | 844 × 390 | **68 / 68** | **68 / 68** |
| reduced motion | 1440 × 900, `prefers-reduced-motion: reduce` | **58 / 58** | **58 / 58** |
| **Total** | | **268 / 268** | **268 / 268** |

Reports: `mainframe-v2-verify/verify-{local,live}-{desktop,mobile,landscape,reduced}.json`. Retry wrapper: `mainframe-v2-verify/runv.sh` (the shared container briefly hits its process limit while other builds run, so Chromium launches are retried).

**Scroll-linked motion asserted explicitly** (`window.scrollY` 0 → 400 → 900 → bottom):
- `data-p` progress: 0 → 0.593 (400 / (1575 − 900); clamped to 1 on 844×390 landscape) → 1.000 → 1.000
- character `getComputedStyle().transform` differs at every step (rest vs 400 vs 900)
- hero-copy transform moves and opacity drops 1 → ~0.45 at 400 → ≤ 0.03 at 900
- WebGL canvas `readPixels` sample hash changes at every step (light sweep + gels + slats follow `uProgress`)
- viewport screenshot SHA differs at 0 / 400 / 900 / bottom
- desktop pointer move changes the character transform (pointer tilt)

**Also verified:** label `blur(4px)` on first paint → `blur(0px)` after enter; typewriter ends with the exact 78-char sentence; copy-email pill writes `hello@mainframe.example` to the clipboard, shows the check state, reverts at 1.6 s; all four hero pills route correctly (+ prefills); every nav link scrolls its section into view and the scroll-spy marks it active (`aria-current="location"`); hamburger opens (scroll lock, focus to first link), closes on Escape and on link tap; six case cards with aspect-ratio plates and decoded images, hover-delta (image scale 1.045 + chip opacity 0 → 1), case dialog modal + `overscroll-behavior: contain` + Esc + X + backdrop close + focus return; role dialog + Apply → Careers prefill; shop Enquire → Shop prefill; invalid form → 3 inline errors + `aria-invalid` + focus to name; valid form → `MF-26-####`, `mailto:` draft containing the reference and body, confirmation copy button, *Write another*; footer *Back to top*; CSSOM: 0 `:hover` outside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`; `text-wrap: balance`, `tabular-nums`, tap-highlight transparent; touch targets ≥ 44×44; **CLS**: desktop 0.00010 · mobile 0.00019 · landscape 0.00003 · reduced 0.00004 (< 0.02); **0** console/page errors, **0** failed requests, **0** external requests, **0 px** horizontal overflow.

**Live host noise (documented, not app errors):** CodeSandbox injects `sse-hooks`, `banner.js` and `watermark-button.js` into every served static page; those host scripts pull the `Inter` font from Google Fonts and beacon a 400 to the sandbox root. The harness records them under `hostNoise` in the live JSON reports; the local run proves the bundle itself makes zero external requests.

**Screenshots:**
- `downloads/mainframe-v2-live.png` — desktop hero, live URL (1440 × 900)
- `downloads/mainframe-v2-scroll.png` — mid-scroll state on the live URL: scrubbed stage (p≈0.87, warm gel sweep, character lifted) with *Selected work* arriving
- `downloads/mainframe-v2-mobile.png` — mobile hero (390 × 844)
- extra evidence: `mainframe-v2-verify/shots/live-selected-work.png`, `live-dialog-case.png`, `live-reduced.png`, plus per-profile shots

---

## Remix guide

| To change | Edit |
|---|---|
| Email address | `src/data/site.ts` → `CONTACT_EMAIL` (also in `Navbar.tsx` overlay line) |
| Case studies | `src/data/work.ts` → `CASE_STUDIES` (name, headline, year, tags, cover import, ratio, intro, body, deliverables); grid slot by index in `SelectedWork.tsx` → `COLUMNS` |
| Roles / shop / studio copy | `src/data/site.ts` → `OPENINGS`, `SHOP_ITEMS`, `DISCIPLINES`, `STUDIO_STEPS`, `STUDIO_FACTS`, `TOPICS` |
| Hero copy & typewriter timing | `Hero.tsx` → `TYPEWRITER_TEXT`, `PILL_BUTTONS`; `useTypewriter(TYPEWRITER_TEXT, 38, 600)`; label in `Hero.tsx` |
| Palette | `src/index.css` `:root` variables + `tailwind.config.js` colours + `StudioBackdrop.tsx` gel colours (`vec3(1.00,0.38,0.18)` tangerine, `vec3(0.30,0.44,1.00)` cobalt) |
| Backdrop look | `StudioBackdrop.tsx` → `FRAG`: `horizon`, `g1`/`g2` gel centres, `sc` slat frequency, `sweep` width, `grain` strength, `vig` |
| Character | replace `src/assets/aria-cutout.webp` (transparent PNG/WebP, portrait crop); adjust `.hero-character` position/size classes in `Hero.tsx` |
| Scroll choreography | `Hero.tsx` rAF `measure()`/lerp constants; `index.css` `.hero-character`, `.hero-copy`, `.hero-halo`, `.hero-fore` transforms; `hero-shell` height (175svh) |
| Confirmation prefix | `Contact.tsx` → `` `MF-26-${digits}` `` |
| Fonts | regenerate `src/fonts.css` from Google Fonts latin WOFF2 (the `mainframe-v2-work` generator pattern) |

---

## Search keywords & typo aliases

Mainframe v2 · Mainframe 2 · Mainframe® v2 · Mainframe hero v2 · mainframe hero landing page · mainfrane · mainfrme · main frame · mainframe studio · Mainframe creative studio portfolio · mainframe agency template · mainframe react portfolio · mainframe typescript vite template · mainframe tailwind template · mainframe lucide react · A.R.I.A · ARIA agent · Aria character hero · adaptive response interface agent · creative agency portfolio react · design studio portfolio template · independent studio website · brand identity studio site · packaging design case studies · editorial design portfolio · motion and film studio · spatial identity · webgl cyclorama studio backdrop · gel-lit studio shader · webgl hero backdrop no three.js · raw webgl fragment shader hero · scroll scrubbed hero · scroll-linked hero motion react · sticky hero scroll parallax · requestAnimationFrame scroll progress · rAF scroll stage · scroll progress CSS variables · prefers-reduced-motion static hero · rembg cutout hero · cutout character hero · transparent character cutout portfolio · Pexels portrait cutout · real photo studio backdrop · dark indigo portfolio · midnight studio palette · tangerine accent dark site · cobalt and tangerine · Geist font portfolio · Geist Mono specimen · self-hosted fonts data URI · offline portfolio template · zero external requests template · CodeSandbox static define deploy · csb.app react template · native dialog case study sheet · validated contact form mailto draft · MF-26 reference · scroll spy navbar · hamburger overlay menu · hover only when supported · zero CLS template · anti-slop portfolio · no fake telemetry · editorial asymmetric case grid · studio openings list · studio shop list · Mainframe #153 · mainframe v2 rebuild · mainframe-hero-ts-v2 · mainframe scroll fix · mainframe new character · mainframe background shader · mainframe hero scroll motion · mainframe scroll responding · mainframe not moving with scroll fixed.

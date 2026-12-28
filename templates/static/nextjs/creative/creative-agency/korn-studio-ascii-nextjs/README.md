# KORN STUDIO — Scandinavian Design & E-Commerce Studio with a Live Morphing ASCII Hero (Next.js 15 + React 19)

**Template #160 — KORN STUDIO.** A calm, editorial portfolio for a fictional design and engineering studio in Copenhagen and Oslo. The hero is a **live, zero-dependency ASCII field** rendered on a lightweight `<canvas>` that **morphs continuously between three geometric presets — Diamond, Torus and Wave** — using the glyph ramp `N O A 8 6 + : .`, **parts and ripples around the pointer by real distance**, and freezes to a single crisp composition under `prefers-reduced-motion`. Below it, one connected scroll: **eight original fashion / object / homeware brands** (`k001`–`k008`) in an asymmetric editorial grid of real Pexels photography with native `<dialog>` case sheets, an **expand-in-place services directory**, **About & Principles**, and a **validated new-business form** that returns a `KS-26-####` receipt with a `mailto:` draft and one-tap Copy email.

Direction studied: the real-time morphing ASCII craft of `aino.agency` (Awwwards SOTD May 2026), rebuilt from scratch with 100% original brand name, client fiction, copy, palette, math and code. Nothing from the reference is reused — not its name, copy, clients, assets or font pairing.

- **Live (csb.app):** https://yq9fg6.csb.app/
- **Editor (CodeSandbox):** https://codesandbox.io/s/yq9fg6
- **Source:** `templates/korn-studio-ascii-nextjs/`
- **Sandbox id:** `yq9fg6`
- **Deliverable screenshots (live):** `downloads/korn-studio-live.png` · `downloads/korn-studio-work.png` · `downloads/korn-studio-mobile.png`

---

## 1. Quick facts

| Field | Value |
| --- | --- |
| Template number | #160 (Korn Studio) |
| Kind | Agency / studio portfolio, single connected vertical scroll (hero → Work → Services → About → Contact → Footer) |
| Brand fiction | Korn Studio — design & engineering studio for independent e-commerce brands, Copenhagen & Oslo, founded 2019, 11 people, 38 stores shipped |
| Headline | “A design and engineering studio building calm online stores for independent brands.” |
| Stack | Next.js 15.5.31 App Router (`output: 'export'`, `trailingSlash`, `images.unoptimized`), React 19.1.1, lucide-react 0.469.0 |
| Hero engine | Zero-dependency 2D `<canvas>` text renderer (`app/lib/asciiField.js` + `app/components/AsciiHero.jsx`), glyph atlas + `drawImage` |
| ASCII ramp | `' ' . : + 6 8 A O N` — ink density low → high |
| Presets | **Diamond** (L1 rhombus, rim + core + contour ridges) · **Torus** (shaded solid, orbiting light + specular) · **Wave** (six braided sine ridges) |
| Morph timing | Hold **5,600 ms** per preset · morph **1,700 ms** with `easeInOutCubic` · auto-advances Diamond → Torus → Wave → … (paused offscreen/hidden and under reduced motion) |
| Pointer | Fine pointers only (`(hover: hover) and (pointer: fine)`): radius `0.34 × canvas height`, radial push `0.62 × q² × R`, ripple `sin(d·0.09 − t·5.2) × q × 0.34`, damped at 0.2/frame |
| Photography | **16 copyright-free Pexels photos** (8 primary + 8 case details), re-encoded to WebP with a shared cool grade (saturation ×0.84, contrast ×1.04), **713,586 raw bytes**, inlined as `data:image/webp;base64` |
| Fonts | Self-hosted WOFF2 data URIs: **Schibsted Grotesk** variable (wght 400–900) + **Geist Mono** variable (wght 400–700). Zero Google Fonts / CDN requests from the app |
| Palette | Cool Architectural Paper `#EFEFE9` / `#E9ECEB` · Deep Ink `#141819` · Muted Slate `#535E61` · **Nordic Cobalt `#1F4E79`** (single hover/active accent; `#9BBCDD` tint on the ink footer) |
| Static output | `out/` — 20 files uploaded (19 exported + `sandbox.config.json`), 2.51 MB chars, **2,538,185-byte** Define API body |
| Verification | **163 checks passed, 0 failed** locally **and 163 / 0 live** on `csb.app` (desktop 106 · mobile 24 · landscape 19 · reduced-motion 14) |
| Measured live metrics | CLS **0.0016** desktop · **0.0002** mobile · **0.0006** landscape · **0.0012** reduced; horizontal overflow **0 px** everywhere; **0** app errors; frame-to-frame ASCII pixel diff **2.77%** / 160 ms (desktop) · **7.01%** (mobile); pointer-warp pixel diff **6.65%**; mid-morph pixel diff **4.27%**; reduced-motion frozen-frame diff **0** |

---

## 2. What makes this template distinctive

1. **Plain monospace text as a live canvas, at near-zero weight.** No WebGL, no Three.js, no shader — three deterministic scalar fields sampled per character cell and drawn from a pre-rendered glyph atlas. It feels alive at ~30 fps on a 1440×414 field (≈ 4,000 cells) and stays razor sharp at DPR 2 on phones.
2. **Three genuinely different geometric presets, not three textures.** Diamond is an L1 rhombus with a bright rim, a dense core and breathing contour ridges; Torus is a real shaded solid (front-tube normal, orbiting top-left light, specular crown); Wave is six stacked sine ridges whose amplitude, phase and width drift independently so the lines braid and separate.
3. **Continuous morph, not a swap.** Auto-advance every 5.6 s plus a quiet header toggle (`FORM · DIAMOND / TORUS / WAVE`); every transition is a 1.7 s `easeInOutCubic` crossfade between fields. Mid-morph frames are measurably distinct from both endpoints (4.27% pixel diff at t+600 ms).
4. **The pointer physically parts the field.** For fine pointers, sample coordinates are pushed radially away from the cursor (`0.62·q²·R`) and a travelling ripple modulates ink, so the shape opens around the cursor and settles as it leaves. Touch devices never latch hover or pointer states.
5. **Real photography with an editorial grid.** An asymmetric 12-column grid where each brand keeps its native aspect ratio (3/4, 2/3, 3/2), alternates flush-left / flush-right with deliberate offset `margin-top` values, and opens a right-side **native `<dialog>` case sheet** (full-screen on mobile) with scope, deliverables, outcome, a founder quote, both photos and Previous / Next stepping with wrap-around.
6. **Motion and feedback everywhere — but still restrained.** Card hover = image scale 1.045 + caption lift −4 px + clipped “Open case ↗” strip reveal + cobalt title underline; press = image 0.975; services animate `grid-template-rows` height with inner opacity/translate; the dialog slides in (`sheet-in`) and **slides out** (`sheet-out`) before unmounting; the header carries a **scroll-spy** cobalt underline; Copy email becomes a cobalt `is-copied` pill with a pop; the Send button pulses via WAAPI and inline errors fade in. All hover rules live inside `@media (hover: hover)`.
7. **A form that behaves like a real studio intake.** Five labelled controls, inline validation with `aria-invalid` + `role="alert"`, focus to first invalid field, then a receipt with `KS-26-####`, a prefilled `mailto:` draft (To / Subject / Project body), one-tap **Copy email** (full draft) + **Copy address**, and “Start a new inquiry”.

---

## 3. The ASCII hero engine

### 3.1 Field math (`app/lib/asciiField.js`)

Pure functions, zero DOM, deterministic — the same module runs in the browser and in the Node preview (`korn-work/preview.mjs`). Coordinates are pixels relative to the field centre; `t` is seconds.

| Preset | Definition | Key constants |
| --- | --- | --- |
| **Diamond** | `d = |x|/hw + |y|/hh` (L1). Ink = `edge·0.98 + core + ridge + inner`, where `edge = exp(−((d−0.952)/0.026)²)`, `core = (1−d)^1.35 · 0.7`, `ridge = |sin(12.5·d − 0.85·t)|⁷ · 0.26 · (1 − 0.35d)`, `inner = 0.1·max(0, 1 − 3.2d)` | `hw = min(0.47w, 1.12h)`, `hh = 0.45h`, cut at `d > 1.035` |
| **Torus** | Tube parameter `u = (rr − Rc)/r`, front surface `z = √(1−u²)`, normal `(u·cosθ, u·sinθ, z)`, light `L = (−0.5, −0.62, 0.6)` rotated ±0.42 rad around z by `sin(0.33t)`. Ink = `(0.05 + 0.68·shade^1.45 + 0.55·spec + bands) · mask`, specular `shade⁸ · 0.3`, bands `0.06·sin(6πu + 1.1t)` | `R = min(0.46h, 0.43w)`, `Rc = 0.63R`, `r = 0.37R` |
| **Wave** | Six ridges `yk = (k−2.5)·spacing + amp·sin(0.0074x + 1.05t + 0.86k) + 0.32amp·sin(0.0185x − 0.66t + 1.7·0.86k)`; width `wd = 0.0225h·(0.7 + 0.3·sin(0.0046x + 1.3k + 0.42t))`; ink = max over ridges of `exp(−Δy²/2wd²)`, faded at the horizontal margins | `spacing = 0.145h`, `amp = 0.075h`, edge fade over 5.5% of width |

`inkAt(px, py, w, h, t, from, to, ease, pointer)` blends `FIELDS[from] → FIELDS[to]` by `ease`, applying pointer displacement before sampling both fields, then adds the ripple on top of any ink (`+ sin(d·0.09 − t·5.2)·q·0.34`). `glyphFor(f)` picks the ramp index `floor(f·9)`.

### 3.2 Rendering (`app/components/AsciiHero.jsx`)

- **Grid:** font size 13 / 15 / 16 px by width (`<520`, `<900`, `≥900`), cell `cw = round(0.62·fs)`, `ch = round(1.05·fs)` → 144×25 cells at 1440×414; DPR capped at 2.
- **Glyph atlas:** one tiny offscreen canvas per ramp glyph (weight 500, centred), built once per resize and rebuilt after `document.fonts.ready`; a frame is `clearRect` + ≤ 4,000 `drawImage` calls (spaces skipped). Frames are throttled to ~30 fps (`32 ms` gate).
- **Animation state:** `anim = { from, to, start }`, `morphing` flag, `holdUntil` timestamp. Each frame: compute `ease = easeInOutCubic(min(1, (now − start)/1700))`; on completion set `holdUntil = now + 5600`; when the hold expires, call `setForm((form + 1) % 3)` (state lives in `Site.jsx`, so the header label and toggle share it).
- **Pointer:** `window.pointermove` (passive) maps the cursor into field coordinates when inside the canvas + 20% padding; target toggles `active`; the loop damps position (×0.2) and strength (×0.1); disabled for touch (`(hover: hover) and (pointer: fine)`) and reduced motion.
- **Lifecycle:** `ResizeObserver` + `window.resize` rebuild geometry and atlases; `IntersectionObserver` (`rootMargin: 40px`) and `document.hidden` pause the rAF loop when the hero leaves the viewport; auto-advance is skipped while not visible.
- **Reduced motion:** no rAF loop; one static frame is drawn at `t = 0.9` (`data-reduced="true"`), and toggling presets redraws instantly. If the OS setting changes at runtime, the loop stops/starts accordingly.
- **Toggle:** header button `FORM · {PRESETS[form]}` with `RefreshCw` icon (rotates 90° on hover), `aria-label="ASCII form: {current}. Switch to {next}."`, press = `scale(0.96)`, keyboard Enter/Space works.

### 3.3 Why it stays cheap

`asciiField.js` is 4.7 KB; `AsciiHero.jsx` is 9.8 KB uncompressed. No extra runtime dependency beyond React and lucide-react (three icons on the hero). The whole page's first-load JS is dominated by the 16 inlined WebP photos.

---

## 4. Selected Work grid & case sheet (`app/components/WorkSection.jsx`)

### 4.1 Grid (12 columns, desktop ≥ 1025 px)

| Slot | Brand (sector, city, year) | Columns | Aspect | Offset |
| --- | --- | --- | --- | --- |
| `k001` | **Vik & Vind** — Knitwear, Oslo, 2026 | 1–5 | 3/4 | — |
| `k002` | **Støbe** — Lighting & objects, Copenhagen, 2025 | 9–12 | 2/3 | `margin-top` up to 112 px |
| `k003` | **Opland** — Outerwear, Bergen, 2025 | 2–4 | 2/3 | 0–24 px |
| `k004` | **Lyng & Ler** — Ceramics, Aarhus, 2024 | 6–12 | 3/2 | — |
| `k005` | **Kvart** — Glassware, Copenhagen, 2026 | 1–4 | 2/3 | — |
| `k006` | **Søm Atelier** — Workwear, Oslo, 2024 | 6–8 | 2/3 | up to 150 px |
| `k007` | **Birkestuen** — Furniture & homeware, Copenhagen, 2025 | 2–7 | 3/2 | 0–30 px |
| `k008` | **Tofte Form** — Desk & paper objects, Oslo, 2026 | 9–12 | 2/3 | up to 80 px |

- 761–1024 px: two-column staggered grid (even cards offset 56 px), all media 4/5.
- ≤ 760 px: single column, 4/5 media, 36 px gap.
- Each card is a `<button aria-haspopup="dialog">`; images are `loading="lazy"`, with intrinsic `width`/`height` and a 1 px inset monochrome outline.
- **Hover (fine pointers):** image `scale(1.045)`; caption `.work-meta` lifts `translateY(−4px)`; the “Open case ↗” strip reveals from the bottom via `clip-path: inset(0 0 100% 0) → inset(0 0 0 0)` + opacity; the title turns cobalt and its underline sweeps in `scaleX(0 → 1)`; the `k00x` code turns cobalt.
- **Press:** image `scale(0.975)` in 180 ms, declared after the hover block so `:active` wins while pressed.
- **Keyboard:** `:focus-visible` reveals the same strip and shows a 2 px cobalt outline.

### 4.2 Native `<dialog>` case sheet

- Opens with `showModal()`; **desktop**: right-side sheet `width: min(640px, 100vw)`, `height: 100dvh`, hairline left border, `box-shadow −30px 0 70px`, backdrop `rgba(20,24,25,.38)` + blur; **≤ 760 px**: full-screen `100vw × 100dvh`.
- **Enter animation:** `sheet-in 0.42 s` (opacity + `translateX(28px) → none`); backdrop `fade-in 0.36 s`. **Exit animation:** `close()` adds `.is-closing` → `sheet-out 0.2 s` + `fade-out` on `::backdrop`, then unmounts after 200 ms. Escape is intercepted via the dialog `cancel` event (`preventDefault`) so it plays the same exit.
- **Content:** code `k001`, primary photo 16/10, sector kicker, brand title, one-line tagline, meta grid (Brand · City · Sector · Year), **Scope**, **Deliverables** (5 items with diamond bullets), **Outcome**, detail photo 16/10, founder quote (cobalt left rule), and **Previous / Next** buttons with the neighbouring brand names (wrap-around, 60 px tall).
- **Behaviour:** stepping resets sheet scroll to 0 and keeps focus; Escape / close button / backdrop click all animate out; `overscroll-behavior: contain`; the page scroll is locked (`html.modal-open` with `--sbw` scrollbar compensation to prevent layout shift); focus returns to the opening card on close.

---

## 5. Services directory (`app/components/ServicesSection.jsx`)

Six rows on the `#E9ECEB` band — *Brand & Identity · Storefront Design · Storefront Engineering · Art Direction · Motion & Typography · Care & Growth* — laid out as a two-column typographic directory (`name` 1.05fr | `summary` 1fr | 44 px `+` icon). One row is open at a time (first open by default).

- **Expand in place:** `.svc-panel` animates `grid-template-rows: 0fr → 1fr` (0.5 s `--ease`); the inner `.svc-panel-in` fades `opacity 0 → 1` and `translateY(−6px) → none`.
- **Expanded content:** description paragraph, 5-item “includes” list with diamond bullets, and “Typical engagement” (e.g. *4–6 weeks*).
- **Hover / press:** name slides `translateX(6px)` and turns cobalt on hover (`3px` on press); the `+` icon turns cobalt, gets a hairline ring, and rotates 45° to become × when open.
- `aria-expanded` + `aria-controls → #svc-{id}`; full keyboard support (Enter / Space toggles).

---

## 6. About, Contact & Footer

- **About (`AboutSection.jsx`):** two-column layout — studio statement, two paragraphs, and four numeric facts (Founded 2019 · Copenhagen, Oslo · 11 people · 38 stores shipped); right column lists the four **Principles** (*Calm is a feature · Type is architecture · Fewer pages, better made · Build for the next pair of hands*) as a hairline-separated definition grid.
- **Contact (`ContactSection.jsx`):** left column — intro, `hello@korn.studio` link, Copenhagen and Oslo addresses. Right column — form with **Name**, **Brand or company**, **Email**, **Budget** (select: €10k–25k / €25k–50k / €50k–100k / €100k+), **What are you building?** (textarea).
  - Validation on submit: name ≥ 2, brand ≥ 2, email regex, budget selected, brief ≥ 12 chars; errors are inline `<p role="alert">` (cobalt, `err-in` fade) referenced by `aria-describedby`, controls get `aria-invalid="true"`, focus moves to the first invalid field, and the submit button pulses (`scale 0.95 → 1.03 → 1` via WAAPI, skipped under reduced motion).
  - Valid submit → **receipt** (`role="status" aria-live="polite"`, `receipt-in` animation): `KS-26-####`, explanatory text, **Open mail draft** (`mailto:hello@korn.studio?subject=New inquiry — {brand} — {code}&body=…`), **Copy email** (copies `To: / Subject: / body` to clipboard; flips to a cobalt `is-copied` pill with a Check icon and `copy-pop` animation), **Copy address** (`hello@korn.studio`), and **Start a new inquiry** (resets the form).
  - Clipboard uses `navigator.clipboard.writeText` with a `textarea` + `execCommand('copy')` fallback.
- **Footer (`SiteFooter.jsx`):** ink `#141819` band with paper text — wordmark, strapline, Index links (44 px targets), New business email + addresses, legal line, template note and Back to top.

---

## 7. Header, scroll-spy & navigation (`SiteHeader.jsx`)

- Sticky glass header (`rgba(239,239,233,.93)` + blur; deepens to `.97` and gains a hairline once `scrollY > 16`).
- Desktop: wordmark `Korn` + mono `STUDIO` tag · nav `Work · Services · About · Contact` · quiet **FORM toggle** (`RefreshCw` + `Form` + current preset).
- Mobile ≤ 760 px: two-row header — row 1 wordmark + toggle, row 2 the four nav links (no hamburger, nothing hidden, 44 px targets). `scroll-padding-top` shifts from 86 px to 110 px to match.
- **Scroll-spy:** a rAF-throttled scroll listener marks the section whose top crosses the header + 90 px (`aria-current="location"`, `.is-active` → cobalt text + underline `scaleX(1)`); cleared in the hero and forced to *Contact* at the page bottom.
- All anchors respect `scroll-padding-top`; `prefers-reduced-motion` switches smooth scrolling to `auto`.

---

## 8. Motion, feedback & press-state matrix

| Element | Hover (inside `@media (hover: hover)`) | Press (`:active`) | Enter / exit / state animation | Reduced motion |
| --- | --- | --- | --- | --- |
| ASCII hero | pointer parting + ripple (6.65% pixel diff) | — | continuous field motion (2.77% diff / 160 ms); 1.7 s morph every 5.6 s; mid-morph diff 4.27% | static frame, toggle redraws instantly, frozen diff 0.0000 |
| Form toggle | cobalt text, hairline border, white 42% fill, icon rotate 90° | `scale(0.96)`, cobalt-soft fill | label swaps preset | transitions 0.01 ms |
| Nav links | cobalt + underline sweep `scaleX(0→1)` | cobalt | scroll-spy `.is-active` cobalt underline | instant |
| Hero links | cobalt + underline cobalt, arrow nudges +2 px | cobalt | — | instant |
| Work card | image `scale 1.045`; caption `translateY(−4px)`; “Open case ↗” strip `clip-path` reveal + fade; title cobalt + underline; code cobalt | image `scale 0.975` (180 ms) | image zoom 0.9 s `--ease` | instant |
| Case dialog | close button fill/ring/cobalt; Prev/Next cobalt ring + arrow nudge 3 px | close `scale(0.92)`; step `scale(0.985)` + cobalt fill | open `sheet-in` 0.42 s; close `sheet-out` 0.2 s + `fade-out` backdrop; content swap resets scroll | animations 0.01 ms, close immediately |
| Service row | name cobalt + `translateX(6px)`; icon cobalt + ring | name cobalt + `translateX(3px)` | height `0fr↔1fr` 0.5 s; inner opacity + translateY 0.32–0.45 s; icon rotate 45° | instant |
| Copy email | ghost pill cobalt ring/fill | `scale(0.97)` | `is-copied` cobalt pill + Check icon + `copy-pop` 0.32 s | instant |
| Submit button | cobalt fill | `scale(0.97)` + translateY 1 px; WAAPI pulse on click | receipt `receipt-in` 0.4 s; error `err-in` 0.26 s | pulse skipped, animations 0.01 ms |
| Footer / contact links | cobalt (tint `#9BBCDD` on ink) | cobalt | — | instant |

---

## 9. Palette, type & tokens

```css
--paper:#EFEFE9; --paper-2:#E9ECEB; --ink:#141819; --slate:#535E61;
--cobalt:#1F4E79; --cobalt-on-dark:#9BBCDD; --cobalt-soft:rgba(31,78,121,.08);
--line:rgba(20,24,25,.14); --line-soft:rgba(20,24,25,.08); --line-strong:rgba(20,24,25,.30);
--ease:cubic-bezier(.22,.8,.24,1); --pad:clamp(20px,3.2vw,48px); --maxw:1400px;
```

- **60-30-10:** paper fields (60), ink type + dark footer (30), slate secondary + a single cobalt accent (10). No warm cream, no terracotta, no pure black.
- **Type:** Schibsted Grotesk 500/600 for display + body (`letter-spacing −0.036em` on display, `text-wrap: balance`), Geist Mono 400/500 for the ASCII field, kickers, case codes, receipts and labels (`tabular-nums` on the receipt). Both fonts are latin-subset WOFF2 data URIs with a metric-adjusted `Schibsted Grotesk Fallback`.
- **Radii:** pill buttons (`999px`), 2 px frames/inputs, 4–6 px receipt and case steps; dialog and sheets are square-edged.

---

## 10. Anti-slop & craft-rules compliance

- **Radical restraint:** above the fold = wordmark, 4 plain links, one text toggle, ASCII field, one headline, two links. No HUD cards, no telemetry, no coordinates, no KPI strip, no pill walls, no `01 / 06` counters.
- **ui-skills:** all hover rules inside `@media (hover: hover)` (CSSOM audit: 0 outside); zero `ease-in`, zero `scale(0)`; `-webkit-tap-highlight-color: transparent`; `overscroll-behavior: contain` on the dialog; instant `:focus-visible` rings; `text-wrap: balance/pretty`; `font-variant-numeric: tabular-nums`; every interactive control ≥ 44 px tall; pure monochrome inset outline on photos (`rgba(20,24,25,.1)`); one icon library (`lucide-react`, 1.5–1.6 stroke, `currentColor`); no `→`/`↗` text glyphs, no middle-dot chains, no ALL-CAPS eyebrow spam.
- **Copy hygiene:** plain, specific, humanised studio copy; zero mention of the reference studio; all brands, people, quotes and addresses are fictional.
- **Reduced motion & keyboard:** every interaction reachable and fully usable with zero motion.

---

## 11. Zero-CLS & performance notes

- Every image has intrinsic `width`/`height` and an `aspect-ratio` frame → no shifts while photos decode; fonts are inline data URIs present in first paint; all sections render in static HTML.
- ASCII geometry is read from a fixed-height CSS box (`height: clamp(280px, 46vh, 470px)`) and written to the canvas attributes — never touching layout.
- Scroll locking compensates scrollbar width (`--sbw`), so opening the dialog does not reflow the page.
- Measured CLS (PerformanceObserver, live): **0.0016** desktop · **0.0002** mobile · **0.0006** landscape · **0.0012** reduced-motion (gate < 0.02). Horizontal overflow: **0 px** in every section, with dialog open, with receipt shown, in every profile.

---

## 12. Accessibility & keyboard map

- Landmarks: `header`, `nav[aria-label="Primary"]`, `main#main`, `footer`, `nav[aria-label="Footer"]`, `nav[aria-label="More case studies"]`; skip link → `#main`; single `h1`; `h2` per section; dialog `h2#case-title`; `h3` groups inside the case sheet.
- Canvas: `role="img"` with a live description that names the current preset and the three available forms. Decorative icons and the card CTA strip are `aria-hidden`.
- Toggle `aria-label` names current + next preset; nav links get `aria-current="location"` via scroll-spy; services use `aria-expanded` + `aria-controls` + `role="region" aria-labelledby`; cards use `aria-haspopup="dialog"`.
- Dialog: native focus trap, Escape triggers the animated close, backdrop click closes, focus returns to the opening card; `overscroll-behavior: contain`.
- Form: bound labels, `aria-invalid`, `aria-describedby` → `role="alert"` errors, focus to first error, `role="status" aria-live="polite"` receipt; copy buttons confirm their state by label + colour.
- Keyboard path: Tab (skip → wordmark → nav → toggle → hero links → 8 cards → 6 services → contact links → form → footer); Enter/Space activate; arrows/Enter inside the dialog’s Prev/Next.

---

## 13. Deployment to CodeSandbox (`csb.app`)

- **Build:** `PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH NEXT_TELEMETRY_DISABLED=1 npm run build` → `out/` (`output: 'export'`, `trailingSlash: true`, `images.unoptimized`).
- **Define API:** `korn-verify/deploy.py` collects every text file in `out/` (skipping `index.txt`), appends `sandbox.config.json = {"template":"static"}` and POSTs `{files:{path:{content}}}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. **20 files, 2,510,759 chars, 2,538,185-byte body** → sandbox `yq9fg6`.
- The sandbox is create-only without an account: any later rebuild needs a fresh deploy and a new id; only the final id (`yq9fg6`) is shared.
- First visits to `*.csb.app` can show CodeSandbox’s one-time “Yes, proceed to preview” gate; the preview wrapper injects its own Inter font and 2–3 host-origin CORS/400 messages. The harness filters those; the app itself makes **0 external requests**.

---

## 14. Verification & measured metrics

Harness: `korn-verify/verify.mjs` (+ `live-shots.mjs`, `metrics.mjs`, `run.sh`). Run per part: `PART=desktop ./run.sh verify.mjs`, `PART=mobile`, `PART=landscape`, `PART=reduced`; live: `BASE=https://yq9fg6.csb.app PART=… node verify.mjs`.

| Run | Desktop 1440×900 | Mobile 390×844 | Landscape 844×390 | Reduced motion 1440×900 | Total |
| --- | --- | --- | --- | --- | --- |
| Local static export (`out/`) | 106 / 0 | 24 / 0 | 19 / 0 | 14 / 0 | **163 passed, 0 failed** |
| Live `https://yq9fg6.csb.app/` | 106 / 0 | 24 / 0 | 19 / 0 | 14 / 0 | **163 passed, 0 failed** |

**Measured live metrics** (`korn-verify/metrics.json`, headless Chromium, live URL):

| Profile | CLS | Max horizontal overflow | ASCII animation diff / 160 ms | Pointer-warp diff | Mid-morph diff | Frozen diff | App errors |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Desktop 1440×900 | 0.0016 | 0 px | **0.0277** (2.77%) | **0.0665** | **0.0427** | — | 0 |
| Mobile 390×844 | 0.0002 | 0 px | **0.0701** (7.01%) | — (touch) | — | — | 0 |
| Landscape 844×390 | 0.0006 | 0 px | **0.0342** (3.42%) | — (touch) | — | — | 0 |
| Reduced motion | 0.0012 | 0 px | — | — | — | **0.0000** | 0 |

Pixel diffs are the fraction of sampled canvas alpha values (every 23rd pixel) that change by more than 24/255 between two captured frames.

**What the 163 checks assert (highlights):**

| Area | Assertions |
| --- | --- |
| Errors & network | 0 console errors, 0 page errors, 0 failed requests; 0 external requests from the app; all 16 images are WebP data URIs and `complete && naturalWidth > 0` |
| Hero ASCII | canvas ink present and DPR-aware; frame-to-frame pixel diff > 0.15 % over 160 ms; hash changes over 420 ms; pointer warp diff > 1 %; centre-vs-corner pointer delta > 0.4 %; morph mid-frame differs from both endpoints by > 1 %; 3 preset hashes pairwise distinct; toggle cycles via mouse **and** keyboard; toggle press `scale(0.96)`; auto-advance Diamond → Torus after the 5.6 s hold; reduced motion: frozen (diff 0), no auto-advance after 8 s |
| Work grid | 8 `k001`–`k008` buttons with `aria-haspopup="dialog"`; 8 distinct original brands; ≥ 3 media aspect ratios; hover-delta: image `matrix(1.045…)`, caption `translateY(−4 px)`, CTA strip opacity 0 → 1 + clip-path change, title `rgb(31,78,121)`; press: image `matrix(0.975…)` |
| Case sheet | opens as `:modal`, right-side 640 px × 900 px sheet (full 390 px width on mobile, 390 px height in landscape); `animationName = sheet-in`; `overscroll-behavior: contain`; scroll lock + release; title/scope/5 deliverables/outcome/quote; Next → Prev → wrap to Tofte Form (and k001 → k008 wrap); scroll resets on step; Escape / close button / backdrop all close; Escape & close first enter `.is-closing` with `sheet-out` then close; focus returns to the card |
| Services | first open by default, one open at a time; mid-transition height strictly between 0 and final; inner opacity mid < 1 → 1 when open, 0 when closed; text + includes + engagement present; keyboard toggle |
| Scroll-spy & nav | `aria-current="location"` + `.is-active` on Work at `#work`, Services at `#services` (cobalt `rgb(31,78,121)` + `::after` `matrix(1,0,0,1…)`), one marker only, none at top; anchors land below the sticky header; header hairline after scroll |
| Contact form | all controls labelled; empty submit → 5 errors, 5 `aria-invalid`, 5 `role="alert"`, focus `#f-name`; button pulse + error fade animations run; malformed email → single email error; valid → `KS-26-\d{4}` receipt; `mailto:` contains brand + code + name; Copy email clipboard = `To:/Subject:/body` + `is-copied` cobalt pill + “Copied”; Copy address = `hello@korn.studio`; reset restores empty form |
| Craft & a11y | CSSOM: 0 `:hover` outside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`, `overscroll-behavior: contain` present, tap-highlight transparent; every visible control ≥ 44 px in desktop, mobile and landscape; no `→`/`↗`/`·`/fake telemetry; no mention of the reference studio; one `h1`; skip link; `role="img"` canvas label |
| Stability | CLS < 0.02 in every profile; 0 px horizontal overflow at hero, every section, dialog open and receipt shown in every profile |

Screenshots: deliverables `downloads/korn-studio-live.png`, `downloads/korn-studio-work.png`, `downloads/korn-studio-mobile.png`; live evidence in `korn-verify/shots/live-*.png` (torus + pointer, wave, work grid, case foot, hover card, services, receipt, mobile work / case / services / contact); local look-dev shots in `korn-verify/shots/d-*.png`, `m-*.png`, `l-*.png`, `rm-*.png`.

---

## 15. Build & customize

```bash
cd templates/korn-studio-ascii-nextjs
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
npm run build                                   # static export -> out/
python3 -m http.server 8977 --directory out     # preview locally
cd ../../korn-verify && PART=desktop ./run.sh verify.mjs
```

- **Hero look:** `app/lib/asciiField.js` — preset math (`diamondField`, `torusField`, `waveField`), `RAMP` glyph order, `MORPH_MS` (1700) and `HOLD_MS` (5600). Preview any preset in the terminal with `korn-work/preview.mjs 1440 432 1 1.2` (preset 0/1/2, time, optional pointer x/y).
- **Hero rendering:** `app/components/AsciiHero.jsx` — font sizes and cell ratios in `buildGeometry()`, pointer radius (`0.34·h`), push (`0.62`), ripple (`0.34`), damping (`0.2` / `0.1`), frame gate (`32 ms`).
- **Copy, brands, services, principles:** `app/lib/content.js` — `SITE`, `NAV`, `PROJECTS` (8 objects: names, scope, deliverables, outcome, quote), `SERVICES`, `PRINCIPLES`, `BUDGETS`, `STUDIOS`.
- **Photos:** replace WebPs in `korn-work/final/`, edit the manifest in `korn-work/fetch_final.py` / `PHOTOS` in `korn-work/build_assets.py`, then run `python3 korn-work/fetch_final.py && python3 korn-work/build_assets.py` to regenerate `app/lib/photos.js` and `app/fonts.css`.
- **Fonts:** swap `korn-work/fonts/*.woff2` and re-run `korn-work/build_assets.py`.
- **Palette / tokens / header / footer:** `app/styles/base.css`; hero sizing: `app/styles/hero.css`; grid, dialog, services, about, contact: `app/styles/sections.css`.
- **Remix for another studio:** keep the `asciiField.js` + `AsciiHero.jsx` pair as a drop-in hero (it only needs a fixed-height wrapper), and swap the `PROJECTS` / `SERVICES` arrays for your own catalogue.

---

## 16. Source file map

```
templates/korn-studio-ascii-nextjs/
├─ package.json              next 15.5.31 · react 19.1.1 · lucide-react ^0.469.0
├─ next.config.mjs           output:'export', trailingSlash, unoptimized images
├─ sandbox.config.json       {"template":"static"}
├─ README.md                 this file
└─ app/
   ├─ layout.js              metadata (deep keywords), viewport, CSS imports
   ├─ page.js                renders <Site/>
   ├─ fonts.css              self-hosted Schibsted Grotesk + Geist Mono WOFF2 data URIs
   ├─ styles/base.css        tokens, reset, header, scroll-spy, buttons, footer, hover media, reduced motion
   ├─ styles/hero.css        hero stage, headline, links, press states
   ├─ styles/sections.css    work grid, hover/press, case dialog + animations, services, about, contact, form, receipt
   ├─ lib/asciiField.js      pure ASCII field math: 3 presets, blend, pointer warp, ripple, ramp, easing
   ├─ lib/content.js         site facts, 8 projects, 6 services, 4 principles, budgets, studios
   ├─ lib/photos.js          16 Pexels WebP photos as data URIs (generated)
   └─ components/
      ├─ Site.jsx            client root: shared preset state, reduced-motion watcher
      ├─ SiteHeader.jsx      sticky header, scroll-spy nav, quiet FORM toggle
      ├─ AsciiHero.jsx       canvas engine, glyph atlas, morph/hold, pointer parting, static reduced frame
      ├─ WorkSection.jsx     asymmetric grid, hover strip, press state, animated native <dialog> case sheet
      ├─ ServicesSection.jsx two-column directory, grid-rows + opacity accordion
      ├─ AboutSection.jsx    studio statement + facts + principles
      ├─ ContactSection.jsx  validated form, KS-26-#### receipt, mailto draft, copy buttons, submit pulse
      └─ SiteFooter.jsx      ink footer
```

Working files: `korn-work/` (candidate contact sheets, `fetch_final.py`, `final/` WebPs, `build_assets.py`, `preview.mjs`, fonts) and `korn-verify/` (`verify.mjs`, `live-shots.mjs`, `metrics.mjs`, `deploy.py`, `deploy.json`, `shots/`, JSON results).

---

## 17. Deep analytic, typo-tolerant search index

**Words and phrases that should find this template:** Korn Studio · Korn · Korn Studio template · Korn Studio Next.js · Scandinavian design studio · Scandinavian design agency · Copenhagen design studio · Copenhagen web design · Oslo design studio · Norway design agency · Nordic design studio · Nordic web agency · design and engineering studio · design & engineering · digital studio · independent brands · calm online store · quiet storefront · e-commerce studio · ecommerce agency · online store design · Shopify Hydrogen studio · Shopify Hydrogen agency · headless commerce · headless storefront · Next.js commerce · storefront engineering · storefront design · brand identity studio · brand refresh · art direction studio · photograph direction · motion and typography · typographic portfolio · editorial portfolio · agency portfolio template · design agency website · studio portfolio · portfolio website template · minimal agency template · restrained design · radical restraint · architect paper palette · cool architectural paper · deep ink · muted slate · Nordic cobalt · #EFEFE9 · #E9ECEB · #141819 · #535E61 · #1F4E79 · ASCII art hero · ASCII morph · morphing ASCII · live ASCII · ASCII field · ASCII animation · ASCII diamond · ASCII torus · ASCII wave · ASCII donut · monospace canvas · canvas ASCII · text canvas · monospace typography · generative typography · generative mark · real-time ASCII · character art · type art · kinetic type · pointer ripple · pointer parting · cursor warp · interactive hero · zero dependency canvas · requestAnimationFrame canvas · glyph atlas · reduced motion ASCII · static ASCII · selected work · case studies · case study sheet · case sheet dialog · native dialog · modal sheet · side sheet · next previous projects · fashion brand website · knitwear brand · homeware brand · ceramic studio · glassware brand · outerwear brand · workwear atelier · furniture brand · stationery brand · paper objects · independent label · Copenhagen fashion · Oslo knitwear · services directory · accordion services · expand in place · principles · about the studio · new business form · contact form · inquiry form · validated form · mailto draft · receipt code · KS-26 · copy email · copy address · clipboard · scroll-spy · active nav indicator · hover effect · press state · card hover reveal · caption lift · clip path reveal · sheet-in animation · sheet-out animation · Next.js 15 · Next.js 15 App Router · Next.js static export · React 19 · lucide-react · Schibsted Grotesk · Geist Mono · self-hosted fonts · WOFF2 data URI · inlined photos · Pexels photography · WebP data URI · zero CLS · CLS · prefers-reduced-motion · a11y · 44px touch targets · mobile two-row header · aino agency inspired · aino agency alternative · aino.agency style · Awwwards SOTD ASCII · Awwwards May 2026 · template 160 · #160.

**Live sandbox id and URL aliases:** `yq9fg6` · `yq9fg6.csb.app` · `https://yq9fg6.csb.app/` · `https://codesandbox.io/s/yq9fg6` · korn studio yq9fg6.

**Common typos and misspellings (aliases):** korn studio · kornstudio · korn-studio · korn studo · korn stduio · korn sudio · korn stuido · korn studoi · corn studio · korn stdio · korn studioo · korn studio nextjs · korn studio next.js · korn studio nexjs · korn studio react · korn studio template · korn-Studio-ascii · scandinavian design · scandanavian design · scandinavien studio · scandinavia studio · copehagen studio · copenhagan design · copenhagen desgn · oslo desgin · oslo studioo · nordic desgin studio · nordic webstud · desgin and engineering · design and enginering · digtal studio · e-comerce studio · ecommerce studioo · online store desgin · calm onlin store · quiet storefront · shopify hydrogn · hydrogn studio · headles commerce · store front design · storefront enginering · brand identty · art directionn · typograpy · typographic portfolo · editoral portfolio · agency portfoli · portfolo template · desgn agency website · minmal agency · restraind design · radical restaint · cool architectural paper · nordic cobalt · #1f4e79 · #efefe9 · ascci art · ascii art herro · asci morph · morphng ascii · live asci · ascii fild · ascii anmation · ascii diamong · ascii toros · ascii torus · ascii wav · ascii donut · ascii donug · monospaced canvas · canvass ascii · text canvs · type art · kinetik type · pointer riplle · pointer parting · cursor warp · interactve hero · zero-dependancy canvas · glyp atlas · reduced moton ascii · static asci · selectd work · case studys · case study shet · native dialog · modal shet · side shet · next previus · prev/next projects · fashion brand web · knitwear brand site · homeware brand · ceramic studio site · glassware brand · outerwear brand site · workwear atelier · furnitur brand · stationery brand · paper objcts · independant label · copenhagen fasion · oslo knitwear studio · services directoy · accordian services · expand in place · princples · about the studio · new busines form · contact from · enquiry form · inquiry form · validaded form · mailto draught · mailto draft · recipt code · KS26 · KS 26 · copy emial · copy adress · clipbord · scroll spy · active nav · hovr effect · press state · card hovr reveal · caption lift · clip-path reveal · sheet in animation · sheet out animation · nextjs 15 · next js 15 · nextjs app router · next js static export · react19 · lucide react · schibsted grotesk · schibsted · schibsted grotesk variable · geist mono · geist mono variable · self hosted font · woff2 data uri · inlined photos · pexels photograpy · pexels photos webp · webp data uri · zero cls · cummulative layout shift · prefers reduced motion · prefers-reduced-motion reduce · a11y · touch targets 44px · mobile 2 row header · aino inspired · aino alternative · aino.agency inspired template · awwwards ascii site of the day · may 2026 awwwards · fwa 2026 ascii · template #160 · template 160.

---

## 18. Credits, licenses & disclaimer

- **Typefaces:** Schibsted Grotesk (Schibsted Media Group / Playtype, SIL Open Font License 1.1) and Geist Mono (Vercel, SIL Open Font License 1.1), latin subsets, self-hosted as WOFF2 data URIs in `app/fonts.css` (built by `korn-work/build_assets.py`).
- **Icons:** `lucide-react` 0.469.0 (ISC License) — ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, RefreshCw, Plus, X, Check, Copy.
- **Libraries:** Next.js 15.5.31 (MIT), React 19.1.1 (MIT).
- **Photography:** sixteen copyright-free Pexels photos (Pexels License), re-encoded to WebP with a shared cool grade and inlined as data URIs; the raw 1600 px JPEGs remain in `korn-work/raw/` for provenance.

| Key | Source | Photographer | Output | WebP bytes | Subject |
| --- | --- | --- | --- | --- | --- |
| k001-vikvind-knit | Pexels 9603624 | Ron Lach | 1040×1358 | 91,638 | three knit cardigans flat lay on cool grey |
| k001-vikvind-portrait | Pexels 19119434 | Levent Simsek | 820×1230 | 30,634 | woman in white knit against tiled wall |
| k002-stobe-lamp | Pexels 7184401 | Nataliya Vaitkevich | 900×1350 | 29,834 | chrome architect desk lamp |
| k002-stobe-detail | Pexels 16004662 | Damir K | 820×1204 | 20,512 | monochrome table lamp |
| k003-opland-coat | Pexels 30682583 | Filip Rankovic Grobgaard | 900×1289 | 93,194 | grey wool coat, Copenhagen street |
| k003-opland-detail | Pexels 33401712 | Mert Coskun | 820×1230 | 98,788 | oversized coat, black and white wall |
| k004-lyngler-ceramic | Pexels 3847457 | ready made | 1040×694 | 27,998 | flat lay ceramic bowls and plates |
| k004-lyngler-detail | Pexels 3094042 | cottonbro studio | 820×1227 | 17,870 | white ceramic cups stacked |
| k005-kvart-glass | Pexels 34525376 | Valentin Ivantsov | 1040×1560 | 92,898 | glassware still life, muted tones |
| k005-kvart-detail | Pexels 8145860 | cottonbro studio | 820×1230 | 27,242 | glassware shadows on a pale table |
| k006-som-denim | Pexels 7776115 | Ron Lach | 860×1290 | 32,946 | tailor cutting denim with shears |
| k006-som-detail | Pexels 5894255 | Anna Shvets | 820×547 | 35,720 | workshop sewing machine in daylight |
| k007-birkestuen-chair | Pexels 7602882 | kaboompics | 860×574 | 6,408 | minimal beige chair, white wall, grey floor |
| k007-birkestuen-detail | Pexels 19991832 | Alex Tyson | 820×1230 | 50,834 | Scandinavian dining room, big window |
| k008-tofte-stationery | Pexels 7657387 | Cup of Couple | 900×1349 | 48,344 | pens, stamp, scissors flat lay on blue-grey |
| k008-tofte-detail | Pexels 8250882 | PNW Production | 820×547 | 8,726 | notebook and black pen on white |

- **Everything else is original:** the ASCII math, rendering engine, palette, grid, copy, brand fiction, client names, quotes, people and addresses were written for this template. “Korn Studio”, “Vik & Vind”, “Støbe”, “Opland”, “Lyng & Ler”, “Kvart”, “Søm Atelier”, “Birkestuen”, “Tofte Form” and every person quoted are fictional. `hello@korn.studio` is a placeholder address and no message is ever sent by the site itself.
- **Reference:** direction inspired by the live morphing ASCII craft of `aino.agency` (Awwwards SOTD May 2026); no assets, copy, code, logos, client names or media from that site (or any other) are included.

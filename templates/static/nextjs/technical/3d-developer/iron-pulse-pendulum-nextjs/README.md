# Iron & Pulse — Athletic & Strength Club · Pendulum Hero + Cord-Wipe

A lean, visual-first gym and strength-club template built around one interaction: a heavy obsidian **`IP` crest hangs from the top edge on a taut cord**, swings with real pendulum physics, and its live angle clips the full-bleed hero diagonally between **Acid Lime `#C6FF3D`** and **Obsidian `#0F1400`** — revealing **“WE GOT YOU.”** on one side and cycling kinetic prompts (**“NEED A PLAN?” · “NEED MOTIVATION?” · “SHORT ON TIME?” · “NEW TO LIFTING?”**) on the other. Grab it, throw it, switch the club palette, flip six program cards, run the load lab, or book a free week in a crisp `<dialog>`.

Built with **Next.js 15 App Router (static export)**. Copy is deliberately ultra-short and scannable: one hero statement, six programs, one calculator, one trial modal.

| Item | Value |
| --- | --- |
| **Live** | https://vd7psq.csb.app/ |
| **Programs** | https://vd7psq.csb.app/programs.html |
| **Training Lab** | https://vd7psq.csb.app/training-lab.html |
| **Free Week** | https://vd7psq.csb.app/trial.html |
| **Editor** | https://codesandbox.io/s/vd7psq |
| **Sandbox id** | `vd7psq` (CodeSandbox Define API, `{"template":"static"}`) |
| **Folder** | `templates/iron-pulse-pendulum-nextjs/` |
| **Stack** | Next.js `15.5.31` App Router · React `19.1.1` · plain CSS · zero UI libraries · zero runtime CDNs |
| **Build** | `npm run build` → static `out/` (25 deployed files, ~1.55 MB text) |
| **Hero architecture** | Full-bleed swinging-crest pendulum + diagonal cord-wipe stage (not a 2-column text/image split) |
| **Screenshots** | `downloads/iron-pulse-pendulum-nextjs-live.png` (1440×2035) · `downloads/iron-pulse-pendulum-nextjs-programs.png` (1440×1450) |

---

## 1. Lean pass — what stays and what was cut

The brief was tightened before build: **no heavy specs, no long paragraphs, no 12-card wall.**

- Hero carries the page: pendulum + cord wipe + one-line intro (“Six programs. Seven days free.”) + quick customiser.
- **Six** program cards (not twelve), two per visual rhythm: `Strength ×2 · Conditioning ×2 · Mobility ×1 · Recovery ×1`.
- Every card front is four short pieces: number, category pill, title, one-liner. The back face lists only `Days / Session / Focus` and one CTA.
- Home has exactly three post-hero movements: 4-plane depth photo showcase, a 3-card path strip, footer.
- Training Lab produces one primary number, two volume figures, a 6-point volume curve and a 3-line copyable brief.
- Trial page has four one-sentence FAQs, a compact rest timer, and a booking modal with name, email, date, slot — nothing else.
- No pricing tables, no coach bios, no long class descriptions, no blog blocks.

---

## 2. Hero mechanics — swinging-crest pendulum + cord-angle clip-path wipe

**Files:** `app/components/PendulumHero.jsx`, `app/styles/home.css`

### Pendulum physics

- State lives in a ref so the `requestAnimationFrame` loop never triggers React re-renders: `{ theta, omega, speed, wipe, reduced, cord, w, h }`.
- Each frame integrates a damped pendulum with two sub-steps for stability:
  - `alpha = -(7.4 · speed²) · sin(theta) − 0.18 · omega`
  - `omega += alpha · dt/2`, `theta += omega · dt/2`
  - `theta` is clamped to **±0.36 rad (~20.6°)** with a soft bounce (`omega *= -0.5`) and the crest rests naturally through damping.
- **Grab & throw:** `pointerdown` on the medallion captures the pointer and computes `theta = atan2(dx, dy)` from the pivot at the hero’s top-centre; each `pointermove` blends angular velocity (`vel = vel·0.55 + (dθ/dt)·0.45`); on release `omega = clamp(vel, ±5.2 rad/s)` lets it fly, swing back under gravity, and settle.
- **Keyboard parity:** `← / →` nudge or throw, `Space / Enter` adds an impulse, `Home` parks the crest vertical.
- **Initial swing adapts to stage width:** desktop opens at `0.24 rad`; narrow stages open at `0.09–0.16 rad` so both hero words are readable immediately, then a drag can throw it across the full range.
- **Dynamic drop shadow:** `--sx`, `--sy`, `--sb` are written every frame and consumed by the medallion’s layered `box-shadow` (inset gloss + moving cast shadow).
- **DOM arm:** `.pendulum__arm` sits at `top: 0; left: 50%` with `transform-origin: 0 0` at `rotate(-theta)` (CSS clockwise rotation moves a downward vector left, so `theta > 0` swings the crest right).

### Diagonal cord-angle clip-path wipe

- Two stacked full-bleed layers:
  - `.hero__layer--base` — Obsidian `var(--bg)`, huge **“WE GOT / YOU.”** in `var(--acc)` on the right, subtle grid + radial accent.
  - `.hero__layer--wipe` — Acid Lime `var(--acc)`, huge prompt in `var(--bg)` on the left, clipped every frame with `clip-path: polygon(...)`.
- Desktop boundary is the cord line extended to the bottom edge: `x(y) = W/2 + tan(theta) · y`.
- **Narrow-stage crease:** below 1000 px wide the boundary starts along the cord to the medallion’s centre, then bends to a gentler slope (`0.35 × tan(theta)`) hidden behind the crest — the wipe still tracks the cord visually, but the sweep across the words is ~65 % smaller, so both phrases stay legible on phones and in landscape.
- When **Cord wipe** is toggled off, the wipe layer clips to zero and fades (`is-plain`); the hero remains a full Obsidian stage with the lime statement.
- Prompt cycling: every 2.6 s (`NEED A PLAN? → NEED MOTIVATION? → SHORT ON TIME? → NEW TO LIFTING?`) with a 0.5 s `promptIn` entrance; stops under `prefers-reduced-motion`.
- Reduced motion: no rAF animation, crest parks at a fixed angle (`0.24 rad` desktop / `0.08 rad` narrow), prompt stays on the first phrase, drag still updates the angle directly without inertia.

### Quick-Customiser bar (floating glass dock)

| Control | Behaviour | Test hook |
| --- | --- | --- |
| **Cord wipe** toggle | Shows/hides the clipped lime layer live | `[data-testid="wipe-toggle"]` |
| **Swing** slider (`0.5×–2.0×`) | Scales `ω₀²` by `speed²`, changing pendulum period and wipe speed | `[data-testid="speed-range"]` |
| **4 club palettes** | Acid Lime · Electric Cyan · Signal Crimson · Solar Amber — CSS custom properties on `<html data-palette>` and persisted in `localStorage` (`ip-palette`) | `[data-testid="palette-acid|cyan|crimson|amber"]` |
| **CMS-ready actions** | “Start free week” → `/trial`, “See programs” → `/programs` | `hero-cta-trial`, `hero-cta-programs` |

The dock carries a dark glass surface (`color-mix(in srgb, var(--bg) 84%, transparent)` + backdrop blur) so its labels stay readable whichever colour the wipe is under it.

---

## 3. Routes

### `/` — Home (`app/page.js`)

1. **Pendulum hero** (100 svh) — described above.
2. **4-plane real-photo depth showcase** (`#floor`, `app/components/DepthShowcase.jsx`):
   - Plane 1 — real Pexels photo (`14252286`, kettlebell swing in a dark teal gym), `scale(1.08)` + scroll/pointer parallax.
   - Plane 2 — atmosphere: gradient scrim, accent glow, outlined ghost word “STRONG”.
   - Plane 3 — display type: “PICK IT / UP.” + “Real iron. Real coaching.” + two CTAs.
   - Plane 4 — **rembg cut-out** of a barbell + kettlebell floating in front with perspective tilt, drop shadow and accent rim glow.
   - Pointer (`--mx`, `--my`) and scroll (`--sp`) are lerped in a rAF loop; all transforms go static under reduced motion.
3. **Path strip** — three compact cards (`Programs`, `Load Lab`, `Free week`) with photo thumbs and one-line subs.

### `/programs` — Six ways in (`app/programs/page.js`, `app/components/ProgramsShowcase.jsx`)

- Full-bleed photo banner (`949126`, hands gripping a loaded barbell) + “SIX WAYS IN.” / “Pick a track. Flip it.”
- **Segmented control:** All / Strength / Conditioning / Mobility / Recovery (wraps cleanly on mobile, `aria-pressed`).
- **Search:** instant case-insensitive match across title, category, line and focus.
- **Result label:** `n of 6` (`aria-live="polite"`); empty state has a “Clear filters” reset.
- **3D-flip cards:** `perspective: 1400px`, `transform-style: preserve-3d`, `rotateY(180deg)`; click or `Enter`/`Space` flips; hover only lifts (never hijacks the flip). Back face is accent-coloured with `Days / Session / Focus` and a “Book free week →” link (focusable only when flipped). Each card includes a back title.
- Six tracks: Pendulum Barbell, Iron Foundation, Pulse Intervals, Kettlebell Engine, Hinge & Open, Downshift.

### `/training-lab` — Load Lab (`app/training-lab/page.js`, `app/components/LoadCalculator.jsx`)

- Full-bleed portrait banner (`32085336`) + “LOAD LAB.” / “Set your numbers. Get your week.”
- **Controls:** `kg / lb` unit segmented control, Bodyweight slider (`45–140 kg` / `100–310 lb`), Sessions/week slider (`2–6`), Focus segmented control (`Strength / Power / Endurance`).
- **Live maths:**
  - `loadKg = roundTo2.5(bodyweightKg × focusMult × (1 + (sessions − 3) × 0.015))`
  - `focusMult`: Strength `1.25` · Power `0.85` · Endurance `0.60`; sets × reps: `5×5` · `5×3` · `3×15`.
  - Weekly volume = `load × sets × reps × sessions`; 6-week progression multipliers `0.85, 0.91, 0.97, 1.00, 1.04, 1.08`.
- **Live SVG volume curve:** Catmull-Rom-smoothed line + area gradient, dashed grid, week labels, first/peak value labels; redraws on every control change.
- **Copyable brief:** three lines (block header, sessions · sets×reps · load, W1 → W6 volume) with `navigator.clipboard.writeText` + hidden-textarea fallback and “Copied ✓” confirmation.
- Dumbbell rembg cut-out (`ironpulse-dumbbell-cut.webp`) sits beside the readout as a compact visual anchor.

### `/trial` — Free Week (`app/trial/page.js`, `TrialPageClient.jsx`, `TrialDialog.jsx`, `FaqAccordion.jsx`, `GymTimer.jsx`)

- Full-bleed dark-gym banner (`1552252`) + “SEVEN DAYS. ON US.” + “Book free week” button.
- **FAQ accordion** — four one-sentence answers; single-open behaviour, `aria-expanded`, `aria-controls`, `role="region"`, hidden panels when closed.
- **Gym timer with opt-in Web Audio chime:**
  - No `AudioContext` is created on load (`window.__audio.created === 0` verified before opt-in).
  - `Chime off/on` switch (`role="switch"`) creates/resumes the context on first opt-in and closes it on opt-out.
  - Duration chips `45s / 60s / 90s`, Start / Restart, Reset, live `MM:SS` display, and a `Test` button.
  - Chime plays three short triangle-wave notes (`660 → 880 → 1320 Hz`) with exponential gain envelopes; failures are caught silently when no audio device exists.
- **Booking `<dialog>`** (`showModal()`):
  - Focus moves to Name on open; scroll locked via `html.is-locked`; closes on ×, Done, `Escape`, and backdrop click.
  - Fields: Name, Email, Start date (`min = today`, `max = +60 days`, default = next open day), Slot (`Morning / Evening` segmented).
  - Validation messages: “Tell us your name.” · “Enter a valid email.” · “Pick today or later.” · “Pick a date within 60 days.” · “Closed Sundays — pick Mon–Sat.” (inline `role="alert"`, `aria-invalid`, `aria-describedby`, first invalid field focused).
  - Valid submit replaces the form with a confirmation panel showing a reference like `IP-8Y56`, formatted date/slot, and “Demo build — nothing was sent.” Reopening resets to a fresh form.

---

## 4. Real photography & `rembg` cut-outs

All photographs are real, free-licence **Pexels** photos pinned with `&fm=jpg` so headless Chromium paints them consistently. Every URL shipped in the template was confirmed HTTP 200 and `complete && naturalWidth > 0` in live verification.

| Pexels ID | Role in template | URL pattern |
| --- | --- | --- |
| `14252286` | Home depth showcase back plate (kettlebell swing, dark teal gym) | `https://images.pexels.com/photos/14252286/pexels-photo-14252286.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg` |
| `949126` | Programs banner + “Programs” path thumb (hands gripping barbell) | `…/photos/949126/pexels-photo-949126.jpeg?…&w=1800&fm=jpg` |
| `32085336` | Load Lab banner + “Load Lab” path thumb (dumbbell curl, low light) | `…/photos/32085336/pexels-photo-32085336.jpeg?…&w=1400&fm=jpg` |
| `1552252` | Trial banner + “Free week” path thumb (empty dark gym floor, barbell) | `…/photos/1552252/pexels-photo-1552252.jpeg?…&w=1800&fm=jpg` |

**Locally extracted cut-outs (shipped in `public/`, base64-inlined on deploy):**

| File | Source Pexels photo | Extraction | Size |
| --- | --- | --- | --- |
| `ironpulse-barbell-kettlebell-cut.webp` | `6628962` (barbell + kettlebell on a black mat) | `rembg` `isnet-general-use`, auto-cropped with 6 px padding, WebP q88 | 1100×734 · 50 KB |
| `ironpulse-dumbbell-cut.webp` | `37887282` (black 5 kg dumbbells on dark background) | `rembg` `isnet-general-use`, auto-cropped, WebP q88 | 1000×419 · 42 KB |

Pexels licence: free to use, no attribution required; IDs are listed here for provenance and replacement. No copyrighted Pinterest pins, no AI-generated scenes.

---

## 5. Design system

### Club palettes (`html[data-palette]`) — 60 / 30 / 10

| Palette | Accent `--acc` | Ground `--bg` | Surface `--surface` | Text `--fg` | Muted `--muted` |
| --- | --- | --- | --- | --- | --- |
| **Acid Lime** (default) | `#C6FF3D` | `#0F1400` | `#151D03` | `#F2F6E7` | `#A7B48A` |
| **Electric Cyan** | `#3DE8FF` | `#041318` | `#09212A` | `#EDF9FC` | `#9EBAC2` |
| **Signal Crimson** | `#FF4356` | `#160406` | `#23090D` | `#FDF0F1` | `#C5A0A5` |
| **Solar Amber** | `#FFB627` | `#1A1000` | `#281B04` | `#FCF6E8` | `#C7B18C` |

Acid Lime’s 60 % dark ground, 30 % lime wipe/accents, 10 % off-white type gives high contrast (~15:1 for `--fg` on `--bg`; dark ink on lime is ~15:1). No warm cream, no pure black, no repeated terracotta family. Palette choice applies across every route through CSS variables (buttons, focus rings, chart line, timer digits, chiplights), not just the hero.

### Typography — self-hosted WOFF2, zero font CDN

| Family | Weights | Role | Source |
| --- | --- | --- | --- |
| **Unbounded** | variable `400–900` (latin subset, 50.9 KB) | Display headlines, crest “IP”, card titles, numbers | Google Fonts, embedded as data URI |
| **Switzer** | `400 / 500 / 600 / 700` (~17–19 KB each) | Body, UI, buttons, labels | Fontshare (local cache), embedded |
| **Commit Mono** | `400 / 700` (~21 KB each) | Kickers, telemetry, readouts, timer digits, briefs | SIL OFL (local cache), embedded |

All seven `@font-face` rules live in `app/fonts.css` as `data:font/woff2;base64,…` — the deployed sandbox makes **zero** Google Fonts or Fontshare requests (verified `document.fonts.check` for all three families).

### Motion & reduced motion

- Easing `cubic-bezier(0.22, 0.8, 0.2, 1)`; flips `0.62 s`, palette/press transitions `0.2 s`.
- `prefers-reduced-motion: reduce` → global near-zero animation/transition durations, smooth scroll off, pendulum frozen (no rAF motion, no prompt cycling), depth parallax transforms forced to `none` and JS ignores pointer/scroll updates; drag still sets the angle directly. All core functions (filters, flip, calculator, dialog, timer) remain usable.

---

## 6. Build & deployment architecture

```
templates/iron-pulse-pendulum-nextjs/
├─ app/
│  ├─ layout.js                 metadata, data URI favicon, providers, header/footer
│  ├─ fonts.css                 Unbounded + Switzer + Commit Mono (base64 data URIs)
│  ├─ page.js                   Home (hero + depth showcase + path strip)
│  ├─ programs/page.js          Programs banner + ProgramsShowcase
│  ├─ training-lab/page.js      Lab banner + LoadCalculator
│  ├─ trial/page.js             TrialPageClient
│  ├─ components/
│  │  ├─ ClubProvider.jsx       palette state + localStorage
│  │  ├─ SiteHeader.jsx         floating glass brand + nav pills
│  │  ├─ SiteFooter.jsx
│  │  ├─ PendulumHero.jsx       physics, dynamic clip-path, customiser, prompt cycling
│  │  ├─ DepthShowcase.jsx      4-plane parallax + rembg cut-out
│  │  ├─ ProgramsShowcase.jsx   6 flip cards, segmented filter, search, empty state
│  │  ├─ LoadCalculator.jsx     sliders, segments, SVG curve, copyable brief
│  │  ├─ TrialPageClient.jsx    banner + FAQ + timer + dialog launcher
│  │  ├─ TrialDialog.jsx        native <dialog>, validation, confirmation ref
│  │  ├─ FaqAccordion.jsx       single-open accessible accordion
│  │  └─ GymTimer.jsx           opt-in Web Audio chime + countdown
│  ├─ lib/data.js               Pexels URLs, prompts, palettes, 6 programs, 4 FAQs
│  └─ styles/                   globals.css · home.css · programs.css · lab.css · trial.css
├─ public/
│  ├─ ironpulse-barbell-kettlebell-cut.webp
│  └─ ironpulse-dumbbell-cut.webp
├─ next.config.mjs              output: 'export', trailingSlash: true, unoptimized images
├─ sandbox.config.json          {"template":"static"}
├─ package.json                 next 15.5.31 · react 19.1.1
└─ README.md
```

**CodeSandbox Define API hosting notes** (see `ironpulse-verify/deploy.py`):

- Static sandboxes have no directory-index routing, so routes are flattened: `programs/index.html → programs.html`, `training-lab/index.html → training-lab.html`, `trial/index.html → trial.html`; internal `/programs/` links are rewritten in HTML, CSS and JS chunks.
- **Plain `<a href="/programs/">` navigation** is used instead of `next/link` so clicks always perform a full page load to the flattened `.html` URL. (Next’s client router strips `.html` when pushing, which lands on the csb fallback.)
- The Define API stores text only, so both rembg WebP cut-outs are inlined as `data:image/webp;base64,…` in the exported HTML and JS chunks; Pexels photos remain remote `&fm=jpg` URLs; fonts are already data URIs inside the CSS bundle.
- CodeSandbox first visits show a one-time “Yes, proceed to preview” gate and the host emits its own `phishing` CORS/400 console noise (not app errors).

**Rebuild & redeploy**

```bash
cd templates/iron-pulse-pendulum-nextjs
npm run build                 # static export → out/
python3 /workspace/ironpulse-verify/deploy.py   # flattens, inlines cut-outs, returns new sandbox id
```

---

## 7. Verification

Full interaction harness: `ironpulse-verify/verify.mjs` (Playwright) with live results saved to `ironpulse-verify/verify-<vp>.json` and logs `ironpulse-verify/log-live-*.txt`.

| Mode | Viewport | Live result (https://vd7psq.csb.app) | Local result (`out/`) |
| --- | --- | --- | --- |
| Desktop | 1440×900 | **89 passed · 0 failed** | 89 / 0 |
| Mobile | 390×844 | **88 passed · 0 failed** | 88 / 0 |
| Landscape | 844×390 | **88 passed · 0 failed** | 88 / 0 |
| Reduced motion | 1440×900 (`prefers-reduced-motion: reduce`) | **90 passed · 0 failed** | 90 / 0 |

What the harness actually drives (not just screenshots):

- **Home:** zero horizontal overflow (`scrollWidth === clientWidth`), fonts loaded, word positions clear of centre, diagonal clip-path present, crest drag moves right and updates clip slope, release swings (or holds still under reduced motion), Home key parks crest, wipe toggle off/on, swing slider readout, all four palettes change computed colours + `aria-pressed`, prompt cycles (or stays static under reduced motion), depth photo + cut-out load as 4 layers, pointer/scroll parallax updates (or freezes), 4+ Pexels photos complete, nav/path hrefs resolve, **header Programs link navigates**.
- **Programs:** six cards, category filters (2/2/1/1/6) with `aria-pressed` and live count, search “kettle” finds one card, “zzz” shows empty state, Clear filters restores six, click flips card + back CTA href/tabindex, second click flips back, Space/Enter keyboard flips, hover does not hijack flip, foot CTA href.
- **Training Lab:** default 100 kg / 8,500→10,800 volume, bodyweight slider → 127.5 kg, sessions slider → 6 sessions, Power → 90 kg 5×3, Endurance → 62.5 kg 3×15, lb conversion → 285 lb and back, SVG curve path changes, Copy brief writes exact brief to clipboard and shows “Copied ✓”, banner + cut-out load.
- **Trial:** FAQ default/open/switch/collapse with `aria-expanded`, no AudioContext before opt-in, chime toggle creates context, Test spawns 3 oscillators, toggle off closes context, timer counts down and resets, duration chips, `<dialog>` opens with focus on Name and scroll lock, empty/invalid email validation, past date rejected, Sunday rejected, valid submit issues `IP-XXXX` ref with Evening slot, Done closes/unlocks, reopen resets form, × / Escape / backdrop click all close.
- **Console:** zero application console or page errors at all four modes. Live raw console contains only CodeSandbox host-origin `phishing` CORS/400 messages; the headless container also logs an `AudioContext … audio device` message because it has no output device (the chime path catches this and remains silent).

Screenshots captured from the live sandbox:
- `downloads/iron-pulse-pendulum-nextjs-live.png` — 1440×2035 full page (hero held at a gentle tilt so the diagonal wipe and both phrases are visible).
- `downloads/iron-pulse-pendulum-nextjs-programs.png` — 1440×1450 full page (first card flipped to show front + back).

---

## 8. Accessibility notes

- Skip link, single `<h1>` per page, heading hierarchy (`h1` banner → `h2` cards/sections → `h3` FAQ questions).
- Hero layers are `aria-hidden`; an `sr-only` `<h1>` reads the full message and all four prompts.
- Medallion is a real `<button>` with descriptive `aria-label` and keyboard controls; visible `:focus-visible` rings follow `--acc` in every palette.
- Segmented controls use `role="group"` + `aria-pressed`; search count and timer status are live regions; dialog uses `aria-labelledby`, `aria-invalid`, `aria-describedby`, `role="alert"` errors, and native focus trapping/return.
- Flip cards are keyboard operable (`role="button"`, `tabIndex=0`, Enter/Space) and the back link is removed from tab order while hidden.
- Inputs have labels; range sliders have accessible labels and visible values; touch targets ≥ 40 px; drag surface uses `touch-action: none` so grabbing the crest does not scroll the page.
- `prefers-reduced-motion` freezes non-essential motion without removing function.

---

## 9. Cross-profession remix guide

The swinging-crest pendulum + cord wipe works anywhere a hanging object can split two messages:

| Genre | Crest idea | Word pairs | Palette swap |
| --- | --- | --- | --- |
| Coffee roastery | Hanging copper tamper / jute sack tag | “FRESHLY / ROASTED.” vs “BEANS / TODAY?” | Espresso / Sage / Terracotta-free; try Cobalt + Cream? keep cool/dark: Charcoal + Copper |
| Law or notary | Brass seal on a ribbon | “WE GOT / YOU.” vs “NEED / COUNSEL?” | Deep Navy / Signal Gold |
| Barber / salon | Hanging barber pole square / scissor crest | “LOOK / SHARP.” vs “BOOK / TODAY?” | Charcoal / Electric Cyan |
| Music venue | Hanging laminate pass | “LIVE / TONIGHT.” vs “WHO’S / PLAYING?” | Violet / Acid Lime |
| Fitness (this build) | Obsidian `IP` crest | “WE GOT / YOU.” vs four rotating needs | Four switchable club palettes |
| Architecture studio | Concrete cube with grommet | “BUILT / RIGHT.” vs “HAVE A / SITE?” | Concrete Grey / Safety Orange |

How to remix: change `PROMPTS` and the two hero words in `PendulumHero.jsx`, replace the crest text/geometry, swap palette tokens in `globals.css`, then replace the content arrays in `app/lib/data.js` (programs, FAQs), and the `FOCUS` multipliers in `LoadCalculator.jsx` (e.g., roast batch yield, study-hour planner). The 4-plane depth showcase accepts any transparent cut-out in `public/`.

---

## 10. Keywords & typo-alias index

**Primary keywords:** Iron & Pulse, iron and pulse, athletic and strength club, gym template, fitness template, strength and conditioning template, pendulum hero, pendulum hero fitness, swinging logo, swinging crest, hanging logo, swinging medallion, 3D obsidian medallion, IP crest, grommet ring, drop shadow crest, cord wipe, cord-angle wipe, diagonal clip-path wipe, clip-path polygon wipe, swinging logo hero, grab and throw physics, pendulum physics, drag throw interaction, quick customiser hero, cord wipe toggle, swing speed slider, club palette switcher, Acid Lime, `#C6FF3D`, Obsidian, `#0F1400`, Electric Cyan, `#3DE8FF`, Signal Crimson, `#FF4356`, Solar Amber, `#FFB627`, lime and black hero, kinetic fitness prompts, “WE GOT YOU.”, “NEED A PLAN?”, “NEED MOTIVATION?”, “SHORT ON TIME?”, “NEW TO LIFTING?”, Next.js 15 template, Next.js App Router static export, React 19 template, 3D flip program cards, six program showcase, program filter segmented control, program search, flip card specs, strength program template, load calculator, strength and conditioning load calculator, Training Lab, volume curve SVG, six-week volume curve, copy training brief, free week trial modal, native dialog template, date validation, email validation, closed Sundays validation, confirmation reference, FAQ accordion, opt-in Web Audio, gym timer chime, rest timer, oscillator chime, prefers-reduced-motion, zero horizontal overflow, Pexels real photography, rembg cutout, barbell kettlebell cutout, dumbbell cutout, Unbounded font, Switzer font, Commit Mono, self-hosted WOFF2, no Google Fonts, CodeSandbox Define API, static sandbox, `csb.app`, lean template, short copy template, visual-first template.

**Common typos & aliases:** iron n pulse, ironpulse, ironandpulse, iron & pluse, iron & puls, iron & pulz, pendulam, pendulem, pendelum, pendullum, pendalum, pendalum hero, swingng logo, swining logo, swinger logo, swingin crest, swinging log, hangin logo, medallian, medalllion, medallion logo, gromit ring, cord wyip, cord wip, cord wipee, cord-wipe, cord wipee hero, diagnal wipe, diagonal wipe clip path, clip pth, clip-pth, clip path polygon, polygone clip, grab and thro, grab n throw, throw physics, customiser, customizer bar, quick customizer, quick customiser, swich palette, pallete switcher, acid limee, asid lime, acidlime, obsiden, obsidean, electric ciayn, electrik cyan, signal crimsom, crimsen, solar ambr, gym website, gym websit, gym tempalte, jim template, gim template, fitness websit, fitnes template, fitniss, fitnes, fittness, work out template, workout template, excercise template, excersize, excersise, strenght, strenghth, strenth, strenght club, condishuning, conditionning, condtioning, mobilty, mobillity, recovry, recoverry, traning lab, traiing lab, load calculater, load calculater template, volumn curve, volume calculater, training breif, copy breif, free week triel, trial modle, modal dialog, faq accordian, accordian, gym timer chime, gym chime, opt in audio, web audio timer, reduce motion, no horizntal scroll, pexles photos, rembg cut out, barbel cutout, kettelbell cutout, dumbell cutout, unbouded font, switcher font, commit mono font, nextjs 15 static exprot, codesandbox deploy, csb ap.

---

## 11. Credits & files

- Fictional club **Iron & Pulse** — all names, copy and program content are original.
- Photography: Pexels (IDs listed in §4), free licence.
- Cut-outs: generated locally with `rembg` (`isnet-general-use`).
- Fonts: Unbounded (SIL OFL, Google Fonts), Switzer (Fontshare free licence), Commit Mono (SIL OFL).
- Build & live verification artifacts: `ironpulse-work/` (source photo grabs, contact sheet, rembg script, cut previews), `ironpulse-verify/` (Playwright harness, logs, live JSON results, deploy script, tiles, live screenshots strips).
- No `.zip` archive was created for this task; `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not touched.

# Sable Meridian — Glass Shader Fintech & Design Systems Studio (Next.js 15)

**Sable Meridian · a fictional fintech and design systems studio for payment, trading and design-system teams**
Next.js 15.5.31 App Router (static export `out/`) · React 19.1.1 · Three.js 0.170.0 GLSL · Lucide icons · self-hosted WOFF2 data-URI fonts · zero runtime CDN requests

> A full-viewport **Refractive Glass Bars & Cathedral Light** shader sweeps behind tight display type: seven tall glass rods stand across a midnight emerald-slate stage, bending a field of window light with per-channel refraction so emerald, champagne and ice separate along every bevel. The hero holds one headline, one sentence and a single high-contrast **Prism Key** CTA with a rotating spectral rim. Below it, the whole page connects as one vertical scroll: six filterable case studies in clean unboxed editorial plates that open a native `<dialog>` deep dive, three live component micro-demos in an unboxed glass strip (Token Latency Switch, Accessible Focus Ring Stepper, Command Bar Palette Preview), a first-person studio story with a four-step engagement rhythm and roster, and a validated inline inquiry form that mints an `SM-26-####` receipt and a prefilled `mailto:` draft.

**Live demo:** https://2v9pdw.csb.app/
**Editor:** https://codesandbox.io/s/2v9pdw
**Source:** `templates/sable-meridian-glass-nextjs/`
**Screenshots (captured from the live URL, csb host chrome hidden):**
- `downloads/sable-meridian-live.png` — hero above the fold, 1440 × 900
- `downloads/sable-meridian-systems.png` — Architecture & Motion Lab with all three micro-demos mid-interaction, 1440 × 900
- `downloads/sable-meridian-mobile.png` — mobile hero contrast over the live shader, 390 × 844 at 2× (780 × 1688)
- extras: `downloads/sable-meridian-work.png` (Selected Work), `downloads/sable-meridian-case.png` (case-study dialog), `downloads/sable-meridian-mobile-work.png` (mobile Work), `downloads/sable-meridian-mobile-systems.png` (mobile Systems)

---

## 1. Quick facts

| | |
|---|---|
| **Archetype** | Fintech & design-systems studio site / agency portfolio template. Fits a design-engineering studio, a payments product consultancy, a trading-interface practice, or a design-systems team that also ships front-end code |
| **Persona** | **Sable Meridian**, a four-person fictional studio founded 2021 by **Ada Okonjo** (fictional). One project at a time, design and engineering in the same room. Case-study clients: Ledgerline, Bourse, Tessellate, Kitewire, Volta Rates and Fernpath, all invented |
| **Hero architecture** | Not a split hero, not a card grid. A 100svh full-bleed WebGL stage with the type stack anchored low-left over a radial-plus-linear scrim, the glass bars sweeping across the right and behind, a single Prism Key CTA, one quiet text link, and a thin vertical scroll cue bottom-right |
| **Stack** | Next.js 15.5.31 App Router (`output: 'export'`, `trailingSlash: true`, `images.unoptimized`) · React 19.1.1 · `three` 0.170.0 (one `ShaderMaterial` on a full-screen quad, no post-processing, no textures, no addons) · `lucide-react` 0.469.0 · plain CSS (7 stylesheets + generated `fonts.css`) · zero animation libraries |
| **Live URL** | **https://2v9pdw.csb.app/** (CodeSandbox static sandbox `2v9pdw`, editor https://codesandbox.io/s/2v9pdw) |
| **Creative direction** | Scrolltide Shaders families **Glass Bars** + **Cathedral Light** (recreated from scratch in our own GLSL, no source copied), **Prism Key** spectral-rim button from Scrolltide Components, CTA restraint from `cta.gallery`, and the 2026-12-24 `ui-skills-craft-rules.md` bar that shipped with the approved Oren Halvorsen and Kurokawa v2 templates |
| **Palette** | 60 % midnight emerald-slate canvas `#07110F` / elevated dark glass `#0E1D19` / insets `#0A1916` · 30 % ivory-ice ink `#F2F6F4`, muted sea-slate `#94A8A2` and `#A2B5AF`, cool mist `#DBE5E1` / `#D5E0DC` · 10 % electric mint-emerald `#2DD4BF` (accent, active states, primary buttons) and soft champagne `#E2C78E` (focus rings on dark controls, hairline highlights, Prism Key rim, secondary accent). No pure black, no warm cream, no terracotta |
| **Typography** | **Schibsted Grotesk** variable 400–900 + italic (display, headings, body) · **Geist Mono** variable 400–600 (receipts, timers, labels, kbd, metadata). Self-hosted WOFF2 data URIs inside `app/fonts.css` (117.4 kB raw → 157.5 kB CSS) plus a metric-matched **`Schibsted Fallback`** `@font-face` (`size-adjust: 108%`, `ascent-override: 97.66%`, `descent-override: 25.78%`, `line-gap-override: 0%`) so the first paint keeps its geometry when the real font swaps in |
| **Icons** | Lucide (`lucide-react`) at 1.5–2.5 px strokes, always `currentColor`, only where an icon earns its place: `Copy`, `Check`, `ChevronDown`, `ChevronLeft`, `ChevronRight`, `Mail`, `Search`, `X`, `Plus`, `Palette`, `List`, `Hash`, `RotateCcw` |
| **Size** | One static route. Page chunk 63.0 kB raw (page-specific JS) · three.js chunk 477.5 kB · Next first-load JS 241 kB · CSS 198.6 kB raw (157.1 kB is inlined font data) · export folder 1.7 MB · CodeSandbox deploy payload 19 files / 1,601,857 chars (1.57 MB JSON) |
| **Content** | Every name, studio, client, case study, metric, process step and contact detail is original fictional copy written for this template (`hello@sablemeridian.example`) |
| **Verification** | **643 / 643 checks pass** on the local `out/` build **and 643 / 643 on the live `csb.app` URL** — static 20, desktop 1440×900 159, mobile 390×844 153, landscape 844×390 156, reduced-motion 1440×900 155. Live load CLS 0.0006 (desktop), 0.00165 (mobile), 0.00248 (landscape), 0.0006 (reduced). 0 px overflow, 0 console / page / network errors, pixel-sampled text contrast over the live shader ≥ 12.6:1 on mobile and ≥ 13.0:1 on desktop |

---

## 2. What makes this template distinctive

1. **A real GLSL glass shader, not a gradient with a blur.** Seven refractive glass bars bend a procedural cathedral-light field with chromatic dispersion (R, G and B sampled at offset positions), frosted rims, an inner edge line and an outside halo, all in one 160-line fragment shader with no textures and no add-ons.
2. **A hero that respects the viewer.** No HUD, no telemetry, no KPI counters, no fake ticker, no eyebrow pills. One headline, one sentence, one Prism Key CTA and one quiet text link.
3. **Prism Key, the single bold move.** An ivory key on a slowly rotating conic spectral rim, with concentric radii (18 = 16 + 2), 2 px optical padding on the gem side, a sheen sweep on hover, and a champagne focus ring.
4. **Unboxed editorial work plates.** Six original case studies shown as editorial rows on hairline dividers, alternating plate side, with hand-drawn SVG product stills rather than stock photos or card chrome. Each opens a native modal `<dialog>` sheet with focus trap, Escape, backdrop click, focus return, scroll lock and `overscroll-behavior: contain`.
5. **Three live micro-demos that actually work.** Token Latency Switch (real 16 ms vs 240 ms apply timing with measured readout), Accessible Focus Ring Stepper (focus moves to each step heading, arrow keys navigate, Enter submits, rail buttons jump), Command Bar Palette Preview (filters as you type, arrow-key selection with `aria-activedescendant`, Enter runs, Escape closes, outside click closes, commands change the demo state).
6. **A contact form that behaves like a product.** Four-field validation, live 600-character counter with warning, first-invalid focus, `SM-26-####` receipt derived from a serial, a prefilled `mailto:` draft with the whole inquiry in the body, one-tap Copy email with clipboard fallback, and a reset that starts a fresh receipt sequence.
7. **Disciplined craft rules.** Zero `text-transform` anywhere, zero all-caps eyebrows, zero `01 / 02 / 03` decorative numbering, zero middle dots, zero em dashes, zero arrow glyphs, hover styles only inside `@media (hover: hover)`, concentric radii where surfaces nest, 2 px optical button padding, 44 px touch targets, `text-wrap: balance` / `pretty`, `tabular-nums`, `aspect-ratio` on canvas and plate containers, instant `:focus-visible` rings, and full reduced-motion handling.
8. **Static-export first.** Everything — including 117 kB of WOFF2 fonts — is embedded as data URIs in the Next.js CSS bundle and deployed through the CodeSandbox static Define API with no binary asset host.

---

## 3. Signature look — "Refractive Glass Bars & Cathedral Light"

### 3.1 The stage

- `.hero` is `min-height: 100svh`, flex end aligned, `isolation: isolate`, with a top padding that clears the fixed header.
- `.hero-canvas-wrap` sits absolute at `inset: 0` (z-index −2) with `aspect-ratio: 16 / 9` for zero layout reservation cost and an always-present CSS `.hero-fallback` beneath the canvas.
- `.hero-scrim` (z-index −1) is two layers:
  - desktop: a radial ellipse anchored left-low (`120% 105% at 0% 60%`) going 0.96 → 0.93 at 44% → 0.82 at 58% → 0.40 at 72% → 0.08 at 88%, plus a top/bottom linear veil (0.62 → 0.12 → transparent 42% → 0.34 → 0.78).
  - mobile (`max-width: 760px`): a clearing radial at top-right (`120% 44% at 88% 4%`, ending transparent so it never darkens the text zone) over a vertical veil (0.44 at top → 0.60 at 26% → 0.89 at 46% → 0.93 at 74% → 0.955 at bottom). Text begins around 48% of the viewport height, so the bars stay visible above the copy while every line sits over a near-opaque ground.
- `.hero-inner` is the standard 1240 px wrap; `.hero-title` uses `font-size: clamp(2.6rem, 6.2vw, 5.9rem)`, `line-height: 0.94`, `letter-spacing: -0.05em`, weight 680, `max-width: 14ch`, and two nowrap block lines ("Interfaces built" / "for speed and trust") so font load can never re-wrap the headline. On mobile it drops to `clamp(2.05rem, 10.2vw, 3.1rem)`. On short landscape (`max-height: 560px` and `orientation: landscape`) it shrinks again and the scroll cue hides.

### 3.2 The shader (`app/components/HeroShader.jsx`)

One full-screen quad (`PlaneGeometry(2, 2)` drawn in clip space by the vertex shader) and one `THREE.ShaderMaterial` with two uniforms: `uTime` and `uResolution`. No textures, no render targets, no post-processing, no Three addons.

1. **Bar field.** A loop over 7 bars computes each bar's drifting centre `c = 0.085 + i*0.138 + 0.006*sin(t*0.16 + i*1.9)` and breathing half-width `hw = (0.030 + 0.026*(0.5 + 0.5*sin(i*1.9 + 0.8))) * (1 + 0.04*sin(t*0.22 + i*1.3))`. The pixel records the bar that contains it (`bestDx`, `bestHw`, `bestI`) and the nearest edge distance (`glowDist`).
2. **Cathedral light field.** `cathedral(q, t)` sums three diagonal window shafts (`smoothstep` bands on `s = q.x*0.78 + q.y*0.62`), a mullion shading band (`cos(q.x*27 + ...)`), two sharp caustic ripples (`pow(0.5 + 0.5*sin(...), 6|9)`) and a slow sweeping highlight (`pow(..., 7)`). The field is colourised by an emerald → champagne → ice tint that shifts with height and time.
3. **Lens refraction with dispersion.** Inside a bar, the horizontal normal is `nx = sin(dx * 1.5708)` (a plano-convex profile). The sample coordinate shifts sideways by `(-nx*0.95 - sign(dx)*edge*0.45) * bestHw`, where `edge = smoothstep(0.68, 1.0, |dx|)` adds the bevel kick. Red and blue sample the light field at `±(0.0035 + 0.0075*edge)` while green samples the centre, producing real chromatic fringes along the bar edges with three `cathedral()` calls per pixel.
4. **Glass body.** Deep emerald with a cylindrical bulge term `0.018,0.060,0.055 * (0.6 - 0.6*dx*dx)`, soft top light, a frosted rim (`smoothstep(0.80, 1.0, |dx|)`) tinted emerald or champagne depending on bar index and angle, a crisp inner edge line (`smoothstep(0.955, 0.992, |dx|)`), and an outside halo `exp(-glowDist*65) * 0.13`.
5. **Tone cap and grain.** `col = col / (1 + 0.55*col); col = min(col, vec3(0.8));` keeps caustic peaks below 0.8 sRGB so ivory type keeps a ≥ 7:1 margin over the scrim (measured 12.6:1 on mobile, 13.7:1 on desktop). A 0.012 film grain dithers the dark gradients.

**Engineering around the shader**

- **Pixel budget:** pixel ratio is `min(devicePixelRatio, 2)` scaled by 0.75 on wide screens and 0.9 under 700 px, so the canvas buffer stays roughly 1.1 MP or less while the light stays smooth under CSS upscaling.
- **Pause when unseen:** an `IntersectionObserver` stops the RAF loop when the hero leaves the viewport; `visibilitychange` pauses in background tabs. `ResizeObserver` re-sizes the buffer and the `uResolution` uniform.
- **Reduced motion:** `matchMedia('(prefers-reduced-motion: reduce)')` draws a single fixed frame (`uTime = 14.0`) and never starts the loop. The verify suite asserts the frame stays pixel-identical over 1.4 s (diff ≤ 3 px).
- **WebGL failure:** if `new THREE.WebGLRenderer(...)` throws (or `webglcontextlost` fires), the hero gets `.is-fallback`, the canvas hides, and `.hero-fallback` — a layered CSS gradient with emerald radial glow, champagne corner and repeating vertical glass columns — takes over with the copy intact.
- **Motion evidence:** the verify suite screenshots the right-hand hero region twice 1.4 s apart and asserts the pixels change (diff > 120 px) while the image is non-blank (std-dev > 5, mean 4–190) and contains emerald/champagne pixels.

### 3.3 The Prism Key CTA

```html
<a class="prism-wrap" href="#contact">
  <span class="prism-rays" aria-hidden="true"></span>
  <span class="prism-key">
    <span>Start a project</span>
    <span class="prism-gem" aria-hidden="true"></span>
  </span>
</a>
```

- `.prism-wrap` is a 2 px padded, `overflow: hidden`, `isolation: isolate` shell with `border-radius: 18px`; `.prism-key` inside has `border-radius: 16px` → **18 = 16 + 2** (concentric pair verified from computed styles).
- `.prism-rays` is a 190 % conic-gradient disc (mint → champagne → ivory → mint → champagne) spinning at 7 s linear inside the shell — the spectral rim.
- `.prism-key` is an ivory key (`linear-gradient(#f7faf8, #e9f0ed)`) with ink `#07110F` text, 52 px tall, 22 px left padding and 20 px right padding (2 px optical difference on the gem side), radius 16 px, weight 650.
- `.prism-gem` is a 10 px rounded diamond with its own conic fill; on hover it rotates from 45° to 135°, the key background brightens to white, a diagonal sheen sweeps across the key via `::after` (0.7 s), and the outer shadow deepens into a mint-tinted ring.
- Press state scales the wrap to 0.985; focus-visible draws a 2 px champagne outline with 4 px offset. Under reduced motion the rays stop spinning and transitions collapse.

---

## 4. Selected Work (`#work`)

### 4.1 Filter and editorial plates

- Filter buttons: **All 6**, **Design Systems 2**, **Payments 2**, **Trading UI 2** — pill buttons (`aria-pressed`, live region announces "Showing 2 case studies in Payments."), 44 px tall, mint fill when pressed.
- Plates are unboxed editorial rows separated by hairlines; on desktop the layout alternates (`plate | info`, then `info | plate`) with a 340 px plate at `aspect-ratio: 16 / 10`; under 900 px each row stacks plate above info at 16 / 9.
- Each row is a single `<button class="work-row" aria-haspopup="dialog">` containing meta (client, year in tabular mono), a tight display headline, a one-sentence summary, a discipline tag and a "Read the case study" affordance. Hover (pointer devices only) lifts and scales the plate by 1.5 %, swaps its inset outline to mint, tints the link mint, and brightens the tag border.
- Plate visuals are six original inline SVGs (`WorkPlate.jsx`) with `aria-hidden="true"`, unique gradient ids and no text: payout timeline, order-book depth ladder, token swatches, invoice sheet, yield curve, onboarding flow. Each plate has an inset 1 px `oklch(1 0 0 / 0.1)` outline via `box-shadow` on the frame.

### 4.2 The six fictional case studies (`app/lib/data.js`)

| Client | Discipline | Sector | Year | Headline | Outcomes, in prose |
|---|---|---|---|---|---|
| **Ledgerline** | Payments | Marketplace payouts | 2026 | Payouts that land before the doubt does | Morning reconciliation under an hour (from nearly two), timing tickets down about two thirds |
| **Bourse** | Trading UI | Fixed-income desk | 2025 | An order book a trader can read in one glance | Median pricing time 90 s → under 40 s; juniors independent in two weeks rather than six |
| **Tessellate** | Design Systems | European neobank | 2025 | One token file, eleven product teams | 34 duplicate packages retired, interface bundle down 31 %, one-designer onboarding screens |
| **Kitewire** | Payments | Cross-border invoicing | 2024 | Invoicing that stops chasing its own tail | ~60 % of invoices sent without a manual reminder; invoice-to-cleared-funds down nine days |
| **Volta Rates** | Trading UI | Rates hedging platform | 2024 | Rate curves without the spreadsheet scars | First self-serve quote in ~12 minutes (from 40); over half of new customers hedge without calling support |
| **Fernpath** | Design Systems | Climate-focused bank | 2023 | A climate bank's first design system, built to be handed over | ~75 % of new screens start from the system; two internal engineers now lead the review sessions |

Every sheet carries two overview paragraphs, three architecture notes, a "What changed" prose outcome, five deliverable pills, and a team line. Numbers read as sentences — there are no KPI counters or stat boxes anywhere on the page.

### 4.3 Native `<dialog>` case-study sheet (`CaseDialog.jsx`)

- Built on the platform `<dialog>` element with `showModal()`, `aria-labelledby="case-title"`, `tabIndex="-1"`, and `dialog.focus()` on open so the dialog label is announced before content.
- **Closing:** `Escape` (`cancel` event prevented and routed through React state), backdrop click (`event.target === dialog`), the 44 px close button (`aria-label="Close case study"`), or the "Back to selected work" button.
- **Focus trap:** a keydown handler cycles Tab and Shift+Tab across every visible focusable inside the dialog (close button and footer button in this build) and pulls stray focus back if the dialog element itself is focused.
- **Focus return:** `WorkSection` returns focus to the exact work row that opened the sheet via an effect that runs after the dialog has unmounted, so the trigger is no longer inside an inert modal subtree.
- **Scroll handling:** `<dialog>` gets `overscroll-behavior: contain`, `overflow: auto`, `max-height: min(88svh, 880px)` (90svh and 22 px radius on mobile), and the page root is locked with `overflow: hidden` for the lifetime of the sheet and restored afterwards. `scrollbar-gutter: stable` on `<html>` keeps the page width steady.
- **Entrance:** a 0.32 s ease-out `translateY(16px) scale(0.98)` → settle with opacity — never from `scale(0)`; background is a deep glass gradient with a blurred dark backdrop.

---

## 5. Architecture & Motion Lab (`#systems`)

An unboxed glass strip (`border-radius: 28px`, 1 px hairline border, one hairline between plates, three equal columns on wide screens, stacked below 1020 px) holding three live components. Each demo sits on a nested surface with `border-radius: 26px` and `padding: 14px`; the first inner surface uses `border-radius: calc(26px - 14px - 1px)` = **11 px** (concentric pair verified in the suite).

### 5.1 Token Latency Switch (`TokenLatencySwitch.jsx`)

- A tiny payout preview ("Payout to Northbridge · $4,820.00, fee $2.40 · Ready") whose mark, badge, progress bar and track are driven by a single `--tok-accent` CSS variable (`data-pack` on the wrapper drives colour, `data-pending` drives the pending border/opacity).
- Token packs: **Emerald** `#2DD4BF`, **Champagne** `#E2C78E`, **Frost** `#9CC7BF` as 44 px `aria-pressed` swatch buttons.
- A real `role="switch"` "Batch token updates": off = apply after 16 ms (next frame), on = apply after 240 ms (batched flush). The commit time is captured with `performance.now()` and the readout (`aria-live="polite"`, tabular Geist Mono) reports "Token pack applied in N ms" — typically 16–20 ms unbatched and 240–245 ms batched. Re-selecting the active pack re-times it.
- Timers are cleared on re-click and on unmount; the preview keeps its old pack colour while pending and swaps when the timer lands.

### 5.2 Accessible Focus Ring Stepper (`FocusRingStepper.jsx`)

- Three named steps — **Card → Billing → Review** — with a rail of 44 px `aria-current="step"` buttons and check dots (no numerals). A live status line reads "Step 1 of 3: Card", "Step 2 of 3: Billing", "Step 3 of 3: Review".
- `Next` submits the form (Enter inside an input works too). After every step change, an effect focuses the new step heading (`tabIndex="-1"`); the heading carries a 2 px mint outline with 4 px offset whenever focused (`.step-focus-target:focus`), making the "focus ring" visible for mouse, keyboard and script alike.
- `ArrowLeft` / `ArrowRight` / `Home` / `End` on any non-input target move steps; `Back` is disabled on step 1; the rail buttons jump directly. Values carry through Review ("Treasury ops", "ops@studio.example"). Confirm setup reports "Card setup confirmed." in the live status.
- Inputs and buttons use `:focus-visible` 2 px mint/champagne outlines with instant appearance.

### 5.3 Command Bar Palette Preview (`CommandBarPalette.jsx`)

- A trigger button (`aria-haspopup="listbox"`, `aria-expanded`) opens a contained palette inside `.cmd-stage` (260 px tall so the open palette never clips). The input uses the combobox pattern: `role="combobox"`, `aria-controls="cmd-list"`, `aria-activedescendant`, `aria-autocomplete="list"`, `autoFocus`.
- Six commands: Create payout draft, Switch accent to emerald, Switch accent to champagne, Toggle compact rows, Show settlement reference, Reset demo state. Each has a Lucide icon, a label and a mono hint.
- Filtering is a live case-insensitive substring match. `ArrowDown` / `ArrowUp` move the active option (wrapping with functional state updates so fast key repeats never drop), the active option gets `aria-selected="true"` and a highlighted row, Enter runs it, Escape closes and returns focus to the trigger, and a pointerdown outside the demo closes it without stealing focus. An empty query state shows "No command matches “zzz”." and Enter is a no-op.
- Running a command updates the demo preview immediately: draft adds a fourth "Payout to Northbridge" row, accent switches the left rail + `--cmd-accent`, compact tightens rows, reference highlights `STL-4820-91` in champagne, reset restores everything. The result line (`role="status"`) reports each action.

---

## 6. Studio & Process (`#studio`)

- First-person story in Ada Okonjo's voice: three paragraphs and a "Start a conversation" link to `#contact`.
- **How an engagement runs:** four plain-titled steps in an `<ol>` with no visible numbers — *Listen first*, *Draw the system*, *Build beside you*, *Leave it maintainable* — each with a grounded paragraph. 4 columns on wide screens, 2 × 2 on tablet, single column on mobile, all separated by hairlines.
- **Who you will work with:** Ada Okonjo (Founder and design director), Milan Horvat (Principal engineer), Priya Raman (Design systems lead), Theo Lindqvist (Motion and interaction lead), each with a short bio.
- **Selected clients:** twelve names as plain glass pills, with a one-line note that names and engagements are invented for the template.

---

## 7. Contact & inline inquiry (`#contact`)

### 7.1 Form rules

| Field | Element | Validation | Error copy |
|---|---|---|---|
| Your name | `input#inq-name` | trimmed length ≥ 2 | "Tell us who you are, even just a first name." |
| Your email | `input#inq-email[type=email]` | non-empty and `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | "We need an address to reply to." / "That address looks incomplete. Check for typos." |
| Project scope | `select#inq-scope` | one of Design system, Payments interface, Trading UI, Something else | "Pick the closest scope so we can route your note." |
| What are you building? | `textarea#inq-message[maxlength=600]` | trimmed length ≥ 20, raw length ≤ 600 | "A couple of sentences helps. Twenty characters or more." |

- The form is `noValidate` with custom validation on submit, `aria-invalid` and `aria-describedby` wired per field, errors cleared as the user edits that field, and focus moved to the first invalid field.
- The live counter (`#inq-message-count`, tabular Geist Mono) shows `N / 600` and turns champagne (`.is-warn`) in the last 60 characters.

### 7.2 Receipt and mailto draft

- On a valid submit the form is replaced by a receipt card: "Inquiry ready" badge, "Thanks, {first name}. Your note is logged." (heading receives focus for screen readers), the receipt ID in champagne mono, scope, reply-to address, the echoed message, and two actions.
- **Receipt ID algorithm:** a serial starting at 4106 increments per submission, then `1000 + (((serial * 2654435761) >>> 0) % 9000)` produces four digits; the receipt is `SM-26-####`. Consecutive submissions always differ.
- **Prefilled draft:** "Open draft in mail app" is a `mailto:hello@sablemeridian.example` link with subject `Project inquiry {receipt}: {scope}` and a body carrying Receipt, Name, Email, Scope and the message, all `encodeURIComponent`-escaped. Nothing is sent by the page itself, and the form says so in plain words.
- **Copy email:** the address `hello@sablemeridian.example` is shown as a mailto link next to a 44 px Copy button (`navigator.clipboard.writeText`, with a hidden-textarea `execCommand('copy')` fallback). It flips to "Copied" with a check icon, updates `aria-label` and a visually hidden live region, and reverts after 2.2 s.
- "Start another inquiry" resets all fields, clears errors and returns focus to the name input with a fresh serial ready.

---

## 8. Header, scroll-spy and connected flow

- **Fixed glass header** (74 px desktop, 96 px two-row mobile: brand + CTA row then a full-width four-link nav row). Nav links are 44 px min-height targets; the active section gets `aria-current="location"`, a subtle glass pill and a glowing mint dot.
- **Scroll-spy** computes the active section synchronously on scroll against a band at 42 % of viewport height (cheap: four `getBoundingClientRect()` calls), so the active link never lags behind the scrollbar.
- **Scroll progress hairline:** a 2 px mint → champagne gradient bar pinned to the header's bottom edge, scaled with `transform: scaleX(progress)` via a ref (no React re-render per scroll frame).
- **Scrolled density:** `data-scrolled="true"` after 24 px deepens the header glass, adds a soft shadow and scales the brand mark to 0.88 — implemented purely with paint and transform so no header target changes size and no layout shift is recorded.
- **Concept reuse (read-only):** the "Scroll trace progress" hairline and "Sticky header compress" ideas were taken as concepts from `component-packs/2026-12-06-ghost-type-and-blueprint-pack` and `component-packs/2026-12-06-kinetic-tactile-ui-pack`. No files in `component-packs/` or `effects-shelf/` were modified; the implementation here is original React + CSS.
- **Connected footer:** brand mark and one-line tagline, the same four section links, `hello@sablemeridian.example`, and "© 2026 Sable Meridian. A fictional studio, written and built as a template."

---

## 9. Anti-slop & `ui-skills-craft-rules.md` compliance

Verified automatically in the built CSS bundle and in the live DOM across all four profiles.

| Rule | How it is met | Evidence |
|---|---|---|
| Zero `text-transform` | No `text-transform` declaration exists in CSS; every DOM element's computed `text-transform` is `none` | static CSS scan + per-profile DOM sweep |
| Zero ALL-CAPS eyebrows | Headings, labels, buttons and prose are sentence case; only standard acronyms (UI, CSS, SDK) and mono serial codes remain | visible-text scan excluding `.mono`, `.sr-only`, `aria-hidden` |
| Zero `01/02/03` numbering | Process headings are plain titles; step rail uses dots/checks; only "Step 1 of 3" appears in a live status string | heading scan |
| Zero `·` chains | No middle dot anywhere in source or built CSS | source + CSS + DOM scan |
| Zero em dashes | No `—` in visible copy or CSS content | source + CSS + DOM scan |
| Zero arrow glyphs | No `→` or `↗`; step buttons use Lucide chevrons, the form uses a Lucide mail icon | DOM scan |
| Humanizer prose | Grounded, specific sentences; no "seamless", "robust", "elevate", "unlock", "cutting-edge" or triads | copy review |
| Concentric radii | Prism wrap 18 = key 16 + 2 px; demo surface 26 = inner 11 + 14 px + 1 px border | computed-style assertions |
| 2 px optical button padding | `.btn-lead` left = right − 2; `.btn-trail` right = left − 2; Prism Key 22/20; step buttons 14/12 inside the demo | computed-style assertions |
| 1 px inset oklch photo outline | `--photo-outline: oklch(1 0 0 / 0.1)` inset on `.work-plate` | CSS scan + computed box-shadow |
| Hover only on hover-capable pointers | 17 `@media (hover: hover)` blocks; stripping them leaves zero bare `:hover` rules | custom CSS block-stripping audit |
| Tap highlight | `-webkit-tap-highlight-color: transparent` on body, buttons, Prism Key and links | CSS + computed style |
| Scroll containment | `overscroll-behavior: contain` on `.case-dialog`, `.cmd-list` | CSS scan + computed style |
| Instant focus rings | `:focus-visible` 2 px mint on fields, champagne on dark buttons, ivory-safe; never transitioned | computed style |
| No ease-in / no `scale(0)` | CSS contains neither | CSS scan |
| `aspect-ratio` | hero canvas container (16/9), prism rays (1), work plates (16/10 desktop, 16/9 mobile) | computed styles |
| `text-wrap` | `balance` on headings, `pretty` on body copy | computed styles |
| `tabular-nums` | `.mono` and explicit rules on years, counts, readouts, kbd, receipt ID, char counter | computed styles |
| 44 px touch targets | every visible interactive element (links, buttons, inputs, selects, textareas, switch, options) ≥ 44 × 44 px | per-profile sweep |
| Fonts | self-hosted WOFF2 data URIs, no external requests, metric-matched fallback face | network host audit + `document.fonts` checks |
| Reduced motion | shader static single frame, CSS transitions/animations collapsed, scroll-behavior auto, rays stop, scroll cue bead hidden | media emulation checks |

---

## 10. Zero-CLS engineering notes

Three real bugs found during verification and fixed in the build:

1. **Font-swap reflow (0.036 landscape, 0.136 mobile before the fix).** Data-URI fonts still decode after the first paint, so the fallback metrics set the first layout. `font-display: block` alone did not prevent it. Fix: a `Schibsted Fallback` `@font-face` built from `local('Liberation Sans'), local('Arial'), local('Helvetica Neue')` with `size-adjust: 108%`, `ascent-override: 97.66%`, `descent-override: 25.78%`, `line-gap-override: 0%` (computed from Schibsted Grotesk's `hhea`/`OS/2` metrics with fontTools and width probes in Chromium), plus `white-space: nowrap` on the two hero title lines. Result: live load CLS 0.0006 desktop / 0.00165 mobile / 0.00248 landscape / 0.0006 reduced.
2. **Header compress by height (session CLS 0.022 on live landscape).** Animating the fixed header from 74 px to 62 px moved brand, nav and CTA vertically and was counted as a shift on programmatic scrolls. Fix: keep the header height constant and compress only the brand mark via `transform: scale(0.88)`; any `scale` on interactive targets was rejected because it shrank 44 px targets to 42 px.
3. **Hero re-wrap on mobile.** `max-width: 13ch` plus `ch`-dependent wrapping made the title switch line counts when the webfont arrived. The nowrap block lines (scaled with `10.2vw`, minimum `2.05rem` so 320 px screens still fit) remove that class of shift entirely.

Other defensive details: `scrollbar-gutter: stable` on `<html>`, fixed header height tokens shared between hero padding and `scroll-padding-top`, no manual `<head>` children (metadata API only, so CodeSandbox-injected head scripts cannot cause a React 19 hydration mismatch), and a skip link as the first focusable element.

---

## 11. Accessibility & keyboard map

- Landmarks: `header`, `nav[aria-label="Section navigation"]`, `main#main`, five `section`s with `aria-labelledby`, `footer` with a second nav. One `h1`, no skipped heading levels, no duplicate ids, visible skip link.
- **Hero:** Prism Key is a normal link to `#contact`; `.hero-link` to `#work`. Canvas is `aria-hidden` with a decorative fallback.
- **Work:** filter buttons are toggle buttons (`aria-pressed`); rows are buttons opening the dialog; dialog handles Escape, backdrop, Tab/Shift+Tab trap and focus return.
- **Systems:** swatches are toggle buttons; latency control is `role="switch"`; stepper uses arrow keys, Home/End, Enter submit and rail buttons; command bar is an ARIA combobox with listbox, `aria-activedescendant`, arrow navigation, Enter, Escape and outside-click dismissal.
- **Studio:** plain ordered list and definition-style lists.
- **Contact:** every field has a `<label for>`; errors are tied with `aria-describedby`; live regions cover the counter-adjacent status, copy confirmation, receipt heading focus and receipt content; reset returns focus to the first field.
- **Focus appearance:** mint 2 px outline on fields and headings, champagne 2 px on dark buttons, filter buttons, swatches, copy button, footer links and the Prism Key; instant, never tweened.

---

## 12. Motion & reduced-motion matrix

| Motion | Default | Reduced motion |
|---|---|---|
| Hero GLSL shader | RAF loop, `uTime` advances at 0.55× real time; pauses off-screen / hidden tab | One static frame at `uTime = 14.0`, no loop (verified pixel-identical) |
| Prism Key rim | 7 s linear conic rotation | `animation: none` (the global reduced rule also collapses iterations) |
| Prism Key sheen / gem | 0.7 s sweep, 0.5 s gem rotation | Instant |
| Scroll cue bead | 2.6 s drop loop | Hidden |
| Header / card / button transitions | 0.16–0.4 s ease-out | 0.001 ms |
| Work plate hover lift | 0.4 s transform + shadow | Instant |
| Dialog / palette entrance | 0.32 s / 0.2 s ease-out | Instant |
| Token latency demo | Real 16 ms vs 240 ms timers (deliberate, testable) | Timers unchanged; colour transition instant |
| Smooth anchor scroll | `scroll-behavior: smooth` | `auto` |

---

## 13. Deployment to CodeSandbox (`csb.app`)

- Static export: `next build` with `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }` writes `out/index.html`, `out/_next/static/chunks/*.js` and two CSS files (fonts data URIs inside).
- `sable-verify/deploy.py` posts `{ "files": { ... } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1` with `index.html`, every `.js` and `.css` under `_next/static`, and `sandbox.config.json` = `{"template":"static"}`. `package.json` is deliberately omitted so CodeSandbox serves the sandbox as static files.
- Final deploy: sandbox **`2v9pdw`**, **19 files**, **1,601,857 chars**, payload **1.57 MB** (recorded in `sable-verify/deploy.json`). Create-only API: earlier IDs remain live but only `2v9pdw` is shared.
- Live quirks handled: first visit may show CodeSandbox's "Yes, proceed to preview" gate (the verify suite clicks it); csb emits host-origin console noise and injects an `Open Sandbox` iframe that is recreated when hidden. The verify suite filters host noise; the screenshot script hides the iframe with a persistent `iframe[id^="sb__"] { display:none !important }` style so deliverable images show only the template.

---

## 14. Verification

**Command:** `cd /workspace && ./sable-verify/run.sh verify.mjs` (local) or `URL=https://2v9pdw.csb.app/ TAG=live CFG_FILTER=desktop ./sable-verify/run.sh verify.mjs` (single profile on live; `CFG_FILTER` accepts `desktop,mobile,landscape,reduced`).

| Suite | Local `out/` | Live `csb.app` |
|---|---|---|
| Static CSS + export audit | 20 / 20 | 20 / 20 |
| Desktop 1440 × 900 | 159 / 159 | 159 / 159 |
| Mobile 390 × 844 | 153 / 153 | 153 / 153 |
| Landscape 844 × 390 | 156 / 156 | 156 / 156 |
| Reduced motion 1440 × 900 | 155 / 155 | 155 / 155 |
| **Total** | **643 / 643** | **643 / 643** |

**What the suite asserts (highlights):**

- **Document:** title, description, theme colour `#07110F`, `lang`, single exact `h1` ("Interfaces built for speed and trust"), heading order, four sections, unique ids, fonts loaded, zero third-party hosts, 0 px overflow, load CLS < 0.02.
- **Hero:** fixed header, nav labels/anchors, 44 px nav targets, 100svh hero, content inside hero, single Prism Key CTA ≥ 44 px, no arrow glyph, scroll cue rules per viewport, scroll-behavior per motion preference, tap-highlight transparent, shader non-blank + emerald/champagne pixels + animation delta (or static frame under reduced motion), pixel-sampled contrast over the live shader across three moments (worst 13.71 desktop, 12.63 mobile, 13.04 landscape, 13.85 reduced), WebGL failure fallback (forced by nulling `getContext` for WebGL in a separate context: `.is-fallback` set, canvas hidden, gradient fallback live, copy intact, zero page errors).
- **Scroll-spy & Hover-Delta:** all four sections become `aria-current="location"`, header `data-scrolled="true"`, progress `scaleX` advances; clicking Work scrolls and marks Work; Prism Key, a filter button and a work plate each change measurably on hover (computed style + pixel diff in the pointer profiles).
- **Work:** six plates, four filters with counts, each filter shows exactly the right two clients, live-region announcement, aria-pressed state, dialog modal semantics, Ledgerline sheet content (overview + outcomes + 3 notes + 5 deliverables), overscroll contain, scroll lock, focus in dialog, Tab × 6 / Shift+Tab × 3 trap, Escape closes and returns focus to the trigger row, Bourse opens and backdrop click closes with focus return, Volta Rates opens and the close button closes with focus return, no overflow while open.
- **Systems:** titles and 3/1 column behaviour, every token-latency state (initial, pending, ~16 ms unbatched apply with champagne colour, switch on with 240 ms hint, still pending at 70 ms, applied ≥ 235 ms with Frost colour reaching the preview), stepper (initial state, Next focuses step-2 heading with 2 px solid ring, Enter submits, ArrowLeft/ArrowRight, rail jump, input focus ring, keyboard Tab ring, confirm status), command bar (initial, open with 6 options and `aria-activedescendant`, filter, Enter run + accent var change, ArrowDown × 2 / ArrowUp movement, compact toggle, unmatched empty row, Escape closes and refocuses, mouse row run adds draft row, outside click closes, reference highlight, reset restores).
- **Studio:** first-person lead, four plain-titled steps, prose lengths, four roster names/roles, twelve clients, sub-heads.
- **Contact:** empty submit → 4 errors + focus to first field; invalid email/short message → 2 errors; live counter values and warning class at 560/600; error clears on edit; valid submit → `SM-26-####`, thanks heading focused, receipt list, echoed message, mailto subject/body contents, receipt foot; reset clears fields and focuses name; second submission yields a distinct receipt; copy email writes `hello@sablemeridian.example` to the clipboard, shows Copied and reverts (desktop).
- **Craft audits:** computed `text-transform` none on every element, forbidden glyph scan, ALL-CAPS word scan (excluding UI/CSS/SDK acronyms and mono codes), numbered heading scan, Lucide stroke `currentColor` and no hardcoded fills, tabular-nums, text-wrap, aspect-ratio, concentric radii math, optical padding math, inset outline, reduced-motion animation duration, 44 px target sweep, accessible names, form labels.
- **Session:** final overflow 0 px, full-session CLS < 0.02, zero console errors, zero page errors, zero failed requests, zero bad responses.

**Verification artefacts:** `sable-verify/verify.mjs` (suite), `lib.mjs`, `serve-lib.mjs`, `run.sh`, `deploy.py`, `live-shots.mjs`, `metrics.mjs`, `verify-local.json` + per-profile reports/logs, `verify-live.json` + per-profile reports/logs, `deploy.json`, `sandbox_id.txt`, `shots/` (development captures). The suite is also kept in `sable-verify/dbg-*.mjs` debug probes from the CLS and font-investigation steps.

---

## 15. Build & customize

```bash
cd templates/sable-meridian-glass-nextjs
npm install            # next 15.5.31, react 19.1.1, react-dom 19.1.1, three 0.170.0, lucide-react ^0.469.0
npm run dev            # local preview at http://localhost:3000
npm run build          # static export to out/
```

- **Copy & case studies:** everything textual lives in `app/lib/data.js` (six case studies with overview, architecture notes, outcomes, deliverables, team; filters; token packs; step titles; commands; process; roster; clients; scopes; `STUDIO_EMAIL`) or in the section components for short headings and labels.
- **Palette & radii:** edit the custom properties in `app/styles/base.css` (`--bg`, `--glass`, `--ink`, `--slate`, `--muted`, `--mint`, `--champagne`, `--hairline`, `--photo-outline`, `--r-*`, `--demo-*`, `--header-h`, `--section-y`).
- **Hero shader:** `HeroShader.jsx` exposes `DEEP`, `EMERALD`, `CHAMPAGNE`, `ICE` constants, the bar loop (7 iterations), `TIME_SPEED`, `STATIC_TIME` and all `cathedral()` parameters. Change bar count/size by editing the loop bounds and the `0.085 + fi * 0.138` spacing.
- **Fonts:** `sable-work/build_fonts.py` concatenates the WOFF2 files in `sable-work/fonts/` into `app/fonts.css` as data URIs and emits the `Schibsted Fallback` face. Re-run `python3 sable-work/build_fonts.py` after swapping fonts; adjust `size-adjust` if the fallback metrics change.
- **New icon:** `lucide-react` is already a dependency; import the icon in the relevant component (always `currentColor`).

---

## 16. Source file map

| Path | Lines | Role |
|---|---|---|
| `app/layout.js` | 91 | Metadata, viewport, favicon data URI, fonts + stylesheet imports, skip link |
| `app/page.js` | 5 | Renders `Site` |
| `app/lib/data.js` | 281 | Case studies, filters, token packs, commands, process, roster, clients, scopes, studio email |
| `app/fonts.css` | 8 (generated, 161 kB) | 3 WOFF2 data-URI faces + metric-matched fallback face |
| `app/components/Site.jsx` | 23 | Page composition |
| `app/components/SiteHeader.jsx` | 88 | Fixed header, scroll-spy, progress hairline, scrolled density |
| `app/components/Hero.jsx` | 42 | Hero markup, Prism Key, scroll cue |
| `app/components/HeroShader.jsx` | 289 | Three.js GLSL shader, resize/pause/reduced-motion/fallback lifecycle |
| `app/components/WorkSection.jsx` | 117 | Filters, live region, six work rows, dialog state + focus return |
| `app/components/WorkPlate.jsx` | 254 | Six original SVG plate illustrations |
| `app/components/CaseDialog.jsx` | 132 | Native dialog sheet, focus trap, Escape/backdrop, scroll lock |
| `app/components/SystemsSection.jsx` | 68 | Lab strip with three plates |
| `app/components/TokenLatencySwitch.jsx` | 96 | Token pack swatches, batching switch, measured readout |
| `app/components/FocusRingStepper.jsx` | 160 | Three-step form, focus management, rail, arrow keys |
| `app/components/CommandBarPalette.jsx` | 230 | Combobox palette, filtering, keyboard nav, demo state commands |
| `app/components/StudioSection.jsx` | 86 | Story, process, roster, clients |
| `app/components/ContactSection.jsx` | 350 | Validated form, counter, receipt, mailto, copy email |
| `app/components/SiteFooter.jsx` | 43 | Connected footer |
| `app/styles/base.css` | 398 | Tokens, reset, typography, buttons, focus, reduced motion |
| `app/styles/header.css` | 219 | Header, nav, progress hairline, mobile two-row layout |
| `app/styles/hero.css` | 399 | Hero stage, scrims, Prism Key, scroll cue, breakpoints |
| `app/styles/work.css` | 485 | Filters, editorial rows, plates, case dialog |
| `app/styles/systems.css` | 769 | Lab strip and all three micro-demo styles |
| `app/styles/studio.css` | 187 | Story, 4-step process, roster, client pills |
| `app/styles/contact.css` | 480 | Form, receipt, copy button, footer |
| `next.config.mjs` / `sandbox.config.json` | 10 | Static export configuration / csb static template |
| `README.md` | this file | Deep analytic catalogue document |

Working artefacts outside the template: `sable-work/` (`build_fonts.py`, `fonts/*.woff2`, Google Fonts CSS snapshots), `sable-verify/` (verification suite, probes, reports, logs, deploy script, live capture script, deploy record, screenshots) and the deliverable images in `downloads/sable-meridian-*.png`.

---

## 17. Deep analytic search index (typo-tolerant)

> Use this block for catalogue search. Queries below are matched against persona, archetype, palette, stack, mechanics, phrases and common misspellings. Language: English. Synonym and typo groups are deliberate.

**Primary identity**
Sable Meridian · Sable Meridian studio · Sable Meridian template · Sable Meridian Next.js · Sable Meridian glass shader · sablemeridian · sable-meridian-glass-nextjs · Sable Meridian fintech · Sable Meridian design systems studio · Sable Meridian portfolio · Sable Meridian website template · Sable Meridian 2026 · Ada Okonjo · Ada Okonjo studio · Milan Horvat · Priya Raman · Theo Lindqvist

**Common misspellings and typos**
sabel meridian · sable meridien · sable meridan · sable merdian · sable meridain · sable meridiann · sablee meridian · sable meridyan · sable miridian · sable merridian · sabl meridian · sable maridian · sabelmeridian · sablemeridian template · sable meridian glas shader · sable meridian glass shader nextjs · sable meridian next js · sable meridian nextjs 15 · sable meridian nexjs · sable meridian react 19 · sable meridian glass · sable meridian prism key · sable meridian fintech template · sable meridian agency template · sable meridian studio site · sable meridian dark template · sable meridian emerald · sable meridian mint · sable meridian hairlines · sable meridian threejs · sable meridian webgl · sable meridian shader hero

**Archetype and intent**
fintech studio website · fintech design agency template · design systems studio · design engineering studio template · payments product design studio · trading UI design studio · financial interface design template · agency portfolio template dark · studio site template nextjs · design and engineering studio · small senior studio website · one project at a time studio · case study portfolio template · studio work index template · fintech portfolio nextjs · dark agency template react · studio website with shader hero · studio contact form template

**Look and feel queries**
midnight emerald slate · deep emerald dark theme · dark glass fintech site · elevated dark glass card · emerald mint champagne palette · mint and champagne dark UI · ivory ice text on emerald · no pure black · no warm cream · no terracotta · tight display grotesque · Schibsted Grotesk website · Schibsted Grotesk template · Geist Mono labels · mono tabs and receipts · unboxed editorial plates · hairline editorial work list · alternating work rows · SVG product stills · dark glass gradient surfaces · concentric radii craft · indoor glass light aesthetic

**Hero, shader and Prism Key**
refractive glass bars · glass bars shader · glass rods shader · cathedral light shader · church light shafts glsl · caustic light streaks · chromatic dispersion glass shader · prism refraction shader · three.js glsl hero · threejs shader material full screen quad · webgl shader hero nextjs · r3f alternative plain three · shader without textures · glass lens refraction fragment shader · Prism Key button · Prism Key CTA · spectral rim button · conic gradient rim button · iridescent border button · rotating gradient border button · high contrast ivory CTA · single bold CTA hero · quiet scroll cue · no HUD hero · zero telemetry · zero KPI boxes · full viewport hero 100svh · reactive hero shader · reduced motion static shader frame · webgl fallback gradient

**Work section and case studies**
discipline filter · filterable case studies · payments filter · design systems filter · trading ui filter · six case studies template · case study dialog · native dialog case study · dialog focus trap · dialog escape close · dialog backdrop click · dialog focus return · overscroll contain dialog · editorial case study plate · Ledgerline · Ledgerline case study · Bourse order book · Bourse case study · Tessellate design system · Tessellate design tokens · Kitewire invoicing · Kitewire case study · Volta Rates yield curve · Volta Rates case study · Fernpath design system · Fernpath case study · payout lifecycle console · order book depth ladder · token swatch grid · invoice print sheet · monotone yield curve · onboarding flow nodes · case study outcomes in prose · deliverables pills · fictional case study template · marketplace payouts · fixed-income desk · neobank design system · cross-border invoicing · rates hedging platform · climate bank design system

**Architecture and Motion Lab micro-demos**
token latency switch · token pipeline demo · token apply latency · batched token updates · 240 ms batching · aria switch demo · design token theme demo · accessible focus ring stepper · focus ring stepper · focus management stepper · step heading focus · arrow key stepper · form stepper demo · command bar palette preview · command palette demo react · combobox listbox demo · aria-activedescendant demo · fuzzy filter palette · escape closes palette · outside click closes palette · keyboard command palette template · interactive component lab · live component preview strip · plain react css demo · no animation library demo

**Studio, contact and footer**
first person studio story · engagement rhythm four steps · listen first draw the system build beside you leave it maintainable · studio process template · leadership roster template · selected client list template · fictional studio roster · inline inquiry form · validated contact form template · 3 field contact form · project scope select · live character counter · 600 char counter · SM-26 receipt · SM-26-#### · inquiry receipt template · prefilled mailto draft · mailto inquiry template · copy email button · clipboard copy fallback · hello@sablemeridian.example · connected footer template · studio email copy

**Craft, accessibility and engineering queries**
ui-skills · ui-skills.com · ui-skills-craft-rules · overflow scroll hairline · scroll progress bar header · sticky header compress transform · scroll-spy nav · aria-current location · scroll trace progress concept · kinetic tactile sticky header concept · zero text-transform · no uppercase eyebrows · no 01 02 03 numbering · no middle dot · no em dash · no arrow glyphs · humanizer copy · aspect-ratio zero cls · text-wrap balance · text-wrap pretty · tabular-nums · 44px touch targets · 44x44 tap targets · concentric radius 26 14 11 · optical padding 2px button · inset oklch outline 1px · hover hover media query · tap highlight transparent · overscroll-behavior contain · lucide icons currentColor · lucide-react 0.469 · no ease-in · no scale(0) · reduced motion matrix · metric matched font fallback · size-adjust 108% · ascent-override fallback · font-display zero cls · self-hosted woff2 data uri · schibsted fallback · zero CLS font swap · LCP hero text · static export nextjs 15 · trailingSlash · unoptimized images · codesandbox define api static · sandbox.config static · csb.app deploy · one route static site

**Palette and stack aliases**
#07110F · #0E1D19 · #F2F6F4 · #94A8A2 · #A2B5AF · #2DD4BF · #E2C78E · #04201D · #DBE5E1 · #D5E0DC · #FFB4A6 · midnight emerald slate · elevated dark glass · ivory ice ink · sea slate · electric mint emerald · soft champagne · Next.js 15.5.31 · React 19.1.1 · three 0.170.0 · lucide-react 0.469.0 · Schibsted Grotesk · Geist Mono · Liberation Sans fallback · 2v9pdw · 2v9pdw.csb.app · https://2v9pdw.csb.app/ · https://codesandbox.io/s/2v9pdw

**Exclusion hints (what this template is NOT)**
not a SaaS landing page · not an e-commerce store · not a blog · not a portfolio of an individual looking for a job · not a photography template · not a warm cream or terracotta editorial site · not a pure black site · not a bento grid site · not a split hero with image on the right · not a KPI dashboard · not a fake trading terminal · not a multi-page site · no stock photos · no external font CDN · no analytics · no cookies · no backend · no database · no CMS · no auth · no WebGL addons or post-processing · distinct from the other Sable-named templates in this workspace (Sable Film sound house, Sable Cloth barrel, Sable Loom accordion): this one is the emerald glass-shader fintech studio

---

## 18. Credits, licenses & disclaimer

- **Fonts:** Schibsted Grotesk (© The Schibsted Grotesk Project Authors, SIL Open Font License 1.1, variable 400–900 + italic) and Geist Mono (© The Geist Project Authors, SIL OFL 1.1, variable 400–600), self-hosted as WOFF2 data URIs. The fallback face references locally installed Liberation Sans / Arial / Helvetica Neue and ships no font data of its own.
- **Icons:** Lucide (`lucide.dev` / `lucide-react`), ISC License.
- **Framework and libraries:** Next.js 15 and React 19 (MIT), Three.js 0.170.0 (MIT).
- **Creative direction references:** Scrolltide Shaders concept families "Glass Bars" and "Cathedral Light", Scrolltide Components "Prism Key", `cta.gallery` button restraint, and the workspace design notes `scrolltide-and-visual-direction.md`, `radical-restraint-anti-hud.md` and `ui-skills-craft-rules.md`. Concepts were recreated from scratch in original GLSL, CSS and React; no source code, copy or assets were copied. Component-pack concepts "Scroll trace progress" and "Sticky header compress" were read for reference only and the packs were not edited.
- **Fictional content:** Sable Meridian, Ada Okonjo, Milan Horvat, Priya Raman, Theo Lindqvist, Ledgerline, Bourse, Tessellate, Kitewire, Volta Rates, Fernpath, Aster Bank, Northfleet, Orchard Pay, Halden Capital, Ostrom Insurance, Quill and Co, all case-study copy, metrics, dates, receipts and `hello@sablemeridian.example` are invented for this template. Any resemblance to real companies, products or people is coincidental.
- **No external assets:** zero photographs, zero remote fonts, zero third-party scripts, zero tracking. The only network requests at runtime are the static page assets themselves.

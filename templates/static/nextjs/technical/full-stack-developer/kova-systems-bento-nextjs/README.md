# Kova Systems — Notched-Tab Dark Bento · Design Engineer Portfolio (Next.js 15)

**Kova Systems · the portfolio of fictional staff design engineer Mina Kova**
Next.js 15 App Router (static export `out/`) · React 19.1 · Lucide icons · self-hosted WOFF2 data-URI fonts · zero runtime CDN requests

> A dark notched-tab bento frame floating on a deep graphite ground, one confident hero line, and **four real, playable product micro-demos** embedded straight inside the bento cards: a swipe-to-send payment card that settles with a spring, a self-merging pull-request feed whose checks pass one by one, an 11 × 11 dot-matrix loader lab with four math patterns, and a geodesic wireframe token sphere that spins under your finger and flips to reveal design-system metrics. Three concise case-study sheets, a printable CV drawer, and a quiet Work / Play / CV notched tab bar tie it together. Everything below the hero is touchable — nothing is a static mockup.

**Live demo:** https://cm79gy.csb.app/
**Editor:** https://codesandbox.io/s/cm79gy
**Source:** `templates/kova-systems-bento-nextjs/`
**Screenshots (live):** `downloads/kova-systems-bento-live.png` (above the fold) · `downloads/kova-systems-bento-demos.png` (three playground demos mid-interaction) · `downloads/kova-systems-bento-payment.png` (swipe receipt) · `downloads/kova-systems-bento-mobile.png` (390 × 844)

---

## 1. Quick facts

| | |
|---|---|
| **Archetype** | Design engineering / job portfolio template — usable for a staff product designer who codes, a design engineer, a design-systems lead, a front-end product designer, or a developer-tools designer |
| **Persona** | **Mina Kova**, fictional Staff Design Engineer at **Halcyon Pay** (Lisbon, remote-first). Her practice sits between product design and front-end architecture: Settle (one-gesture payment link), Atlas (shared design system) and Rivet (self-clearing review queue) |
| **Hero architecture** | Not a split hero. A centred, notched-tab sheet rises from a rich graphite ground: the raised tab carries the wordmark and three quiet tabs, the sheet carries one headline, one sentence, one pill CTA + one text link, and a three-cell hairline context strip. The work bento peeks above the fold exactly like the reference frame |
| **Stack** | Next.js 15.5.31 App Router · React 19.1.1 · `lucide-react` 0.469.0 · plain CSS (5 stylesheets + generated fonts.css) · HTML Canvas 2D for the loader + token sphere · zero animation libraries, zero WebGL |
| **Live URL** | **https://cm79gy.csb.app/** (CodeSandbox static sandbox `cm79gy`, https://codesandbox.io/s/cm79gy) |
| **Reference direction** | `https://ysuriadesign.com/` — the 2026 Awwwards scout screenshot (`attachments/2026-12-23/target-yogisuria-2026-12-23-183559.png`): notched top tab with inverted fillets, centred dark panel, crisp neo-grotesk display type, white pill CTA, hairline context strip, highlighted-work bento starting with a glowing payment card |
| **Colour story** | 60 % Deep Graphite `#090A0D` ground / `#101216` sheet / `#15171D` cards · 30 % Porcelain `#F1F2F5` + slate greys `#C3C7D0` `#8E94A0` `#666C78` · 10 % **Signal Citron `#D6F75A`** (active dots, check marks, thumb armed state, loader peaks, token pole) with one iridescent mint→sky→violet→pink rim `#B7F7D8 → #8FB6FF → #C4A5FF → #FFB8D9` reserved for the Settle payment card |
| **Typography** | **Host Grotesk** variable 300–800 + italic (display, headings, body, buttons) · **DM Mono** 400/500 (labels, PR metadata, tabular numbers, hints, captions). Self-hosted WOFF2 data URIs (70.4 kB raw → 94.9 kB `fonts.css`) — zero Google Fonts / CDN requests |
| **Icons** | Lucide (`lucide-react`) at 1.5–2.5 px strokes, always `currentColor`, 20+ rendered instances (ArrowUpRight, Check, ChevronsRight, Nfc, RotateCcw, GitMerge, Rotate3d, FileText, Printer, X, ArrowRight) plus one inline Lucide arrow inside the guarded hero mailto anchor |
| **Size** | One static route. Page JS chunk 51.8 kB raw / 15.3 kB gzip; Next first-load JS 118 kB shared. CSS 136.1 kB raw (94.9 kB is inlined font data) / 81.8 kB gzip. Export folder 1.1 MB; CodeSandbox deploy payload 18 files / 977.9 kB |
| **Content** | All names, companies, case studies, metrics, CV entries and references are original fictional demo copy written for this template |
| **Verification** | **379 / 379 checks pass** across desktop 1440×900 (102), mobile 390×844 (91), landscape 844×390 (91) and reduced-motion 1440×900 (95) — on both the local `out/` build **and** the live `csb.app` URL. Load CLS ≤ 0.00098, 0 px overflow, 0 console/page/network errors |

---

## 2. What makes this template distinctive

1. **The notched-tab frame is real geometry, not a screenshot.** A raised tab (46 px tall on desktop, 56 px on mobile) sits flush with the sheet's right edge; its left edge drops through a 20 × 20 px concave fillet (`radial-gradient` on `::before`) into the sheet's top edge, with a matching 1 px hairline arc. When you scroll, the bar becomes a frosted sticky strip with rounded bottom corners (`backdrop-filter: blur(14px)`) and the tab compacts away its notch. See §3.
2. **Four product demos that actually work** — drag, click, keyboard, spring, timers, canvas math, 3D flip. No fake mockups, no dead controls, no lorem telemetry. See §4.
3. **Radical restraint above the fold.** Wordmark + 3 tabs, one mono identity line, one headline (two lines), one sentence, one pill CTA + one text link, one three-cell context strip, then the bento starts at y ≈ 544 px on a 1440 × 900 viewport. No KPI walls, no fake coordinates, no stacked HUD badges, no floating dashboards. See §8.
4. **Zero-CLS by construction.** Fonts are inlined data URIs (`font-display: block`), every canvas/art stage declares an explicit `aspect-ratio`, scroll reveals use the `translate` property (never layout properties), the PR feed uses FLIP transforms for its reflow and reserves its log slot, and opening a drawer compensates the classic scrollbar width so the page behind never shifts. See §9.
5. **A genuinely printable CV.** The CV lives in a native `<dialog>` drawer; `@media print` turns only the open CV into a clean, single-column white A4 document (chrome hidden, ink set to `#101010`, no images, page-break-safe sections). See §6.
6. **Dark surface, not pure black.** Ground `#090A0D`, sheet `#101216`, cards `#15171D` — three close graphite steps plus hairline `rgba(255,255,255,0.075)` structure lines, with one lime accent used sparingly.

---

## 3. Signature look — the dark notched-tab bento frame

### 3.1 Geometry

| Element | Desktop | Mobile (≤ 720 px) |
|---|---|---|
| Page ground | `#090A0D` with a faint top radial glow `rgba(255,255,255,0.05)` | same |
| Frame | `width: min(1180px, calc(100% − 40px))`, `padding-top: 14px` | `calc(100% − 16px)`, `padding-top: 10px` |
| Tab bar | `position: sticky; top: 0; height: 46px`, right-aligned | height 56px, full width, wordmark left + tabs right |
| Tab | `border-radius: 20px 28px 0 0`, `padding: 0 12px 0 18px`, sheet-coloured, `box-shadow` top/left hairline | `flex: 1; border-radius: 22px 22px 0 0`, no fillet |
| Concave fillet | `::before` at `left: −20px; bottom: 0; width: 20px; height: 20px`, `radial-gradient(circle at 0 0, transparent 0 19px, rgba(255,255,255,0.08) 19px 20px, var(--sheet) 20px 100%)` | hidden |
| Sheet | `#101216`, `border-radius: 28px 0 28px 28px` (top-right is square because the tab attaches there), 1 px hairline ring via layered `box-shadow`, `padding: 0 28px` | `border-radius: 0 0 24px 24px`, `padding: 0 16px` |
| Stuck bar | `background: rgba(16,18,22,0.9); backdrop-filter: blur(14px) saturate(1.2); border-radius: 0 0 18px 18px; box-shadow: 0 1px 0 var(--line)` — the tab loses its own fill/shadow/fillet | same, `16px` bottom radius |

Scroll spy: a rAF-throttled scroll listener switches the active tab between **Work** and **Play** when `#play`'s top passes `max(140px, 50 % of viewport height)`, and toggles the `.is-stuck` bar state past `scrollY > 34`.

### 3.2 Tabs

- **Work** — anchor to `#work` (Selected work heading, `scroll-margin-top: 66px`), smooth scroll (instant under reduced motion); active dot = 4 px citron below the label.
- **Play** — anchor to `#play` (Playground heading).
- **CV** — opens the CV `<dialog>` drawer (`aria-haspopup="dialog"`).
- **Wordmark** (`NotchMark` SVG + "Kova Systems") — back to top.
- All tabs are ≥ 44 × 44 px, 13.5 px / 500 Host Grotesk, muted `#8E94A0`, hover porcelain under `@media (hover: hover)`, focus-visible = instant 2 px citron ring.

### 3.3 Palette tokens (`app/styles/base.css`)

```css
--ground: #090a0d;  --sheet: #101216;  --card: #15171d;  --card-hi: #191c23;  --inset: #0d0f13;
--line: rgba(255,255,255,.075);  --line-strong: rgba(255,255,255,.14);
--ink: #f1f2f5;  --ink-2: #c3c7d0;  --ink-3: #8e94a0;  --ink-4: #666c78;
--accent: #d6f75a;  --accent-ink: #11140a;  --accent-soft: rgba(214,247,90,.12);
--mint: #b7f7d8;  --sky: #8fb6ff;  --violet: #c4a5ff;  --pink: #ffb8d9;   /* Settle rim only */
```

Contrast: porcelain on graphite ≈ 16:1; muted `#8E94A0` on `#15171D` ≈ 5.6:1; citron on graphite ≈ 15:1; dark text on citron pill/thumb `#11140A` on `#D6F75A` ≈ 14:1.

### 3.4 Type scale

- Hero H1: `clamp(2.15rem, 4.25vw, 3.5rem)` / 500 / 1.045 line-height / −0.035em tracking / `text-wrap: balance`; an explicit `<br>` holds the "I design the interface. / Then I build the system behind it." rhythm on desktop and hides ≤ 720 px.
- Mono identity line: DM Mono 11.5 px, 0.04em tracking, citron status dot with 4 px soft ring.
- Sub: 15.5 px / 1.55, `max-width: 52ch`, `text-wrap: pretty`.
- Card labels: DM Mono 10.5 px; card titles: Host Grotesk 17 px / 600 / −0.018em; case titles 19 px; section titles 15 px / 600; dialog titles 24 px / 600 / −0.025em.
- `font-variant-numeric: tabular-nums` on `body` plus explicit `.mono` utility on amounts, dates, counters, PR numbers and references.

---

## 4. The four playable micro-demos

### 4.1 Swipe-to-Send payment card — *Settle / Halcyon Pay* (`PaymentDemo.jsx`, card `#payment-demo`)

*Spans 7 of 12 columns and both top rows of the Work bento (min-height 588 px) — the hero object of the template, matching the reference's first bento card.*

- **Idle** — iridescent-rim virtual card (328 px max, `aspect-ratio: 1.586`, outer radius 22 px, inner face 20.5 px = concentric with the 1.5 px rim), brand "Settle", NFC icon (Lucide `Nfc`), `•••• •••• •••• 4912`, "Mina Kova", `09/29`, floating over a blurred halo. Under it: "Sending **$240.00** to Anya Sokolova", a live percentage, and a 58 px pill track with a 46 px white thumb (`ChevronsRight`).
- **Drag** — pointer drag on `[data-testid="swipe-slider"]` (`role="slider"`, `tabIndex=0`, `aria-valuemin/max/now/valuetext`). The thumb position is pure CSS: `left: calc(6px + (100% − 58px) * var(--p))`; the fill scales with `--p`; `touch-action: none` prevents page scroll while dragging. Clicking anywhere on the track pulls the thumb to that point first.
- **Arm** — at **p ≥ 0.8** the card gains a citron glow, the track border turns citron, the hint swaps to "Release to send", the thumb fills citron and `aria-valuetext` becomes "Release to send". Below 0.8, release springs the thumb back to 0 and stays idle.
- **Send** — release ≥ 0.8 → `sent`: the card plays `pay-pop` (scale 0.975 → 1.03 → 1 over 0.62 s `cubic-bezier(.34,1.56,.64,1)`), the default face cross-fades to the receipt (citron check, **$240.00**, "Paid to Anya Sokolova", live-stamped date via `Intl.DateTimeFormat` en-GB — e.g. `24 Dec 2026, 8:23 am`), the slider is replaced by "Sent in one gesture `ref SET-XXXX`" + a ghost **Send another** button. A polite live region announces `Payment sent. $240.00 to Anya Sokolova. Reference SET-XXXX.`
- **Reset** — "Send another" returns to idle at 0 %; the card remains fully opaque through every state change (the scroll-reveal marker is a `data-in` attribute, so React className updates never wipe it).
- **Keyboard** — `→`/`↑` +10 %, `←`/`↓` −10 %, `Home` → 0, `End` → 100 % (arms), `Enter`/`Space` → sends when armed (or arms to 80 % from idle).
- **Pointer tilt** — on fine pointers only (and never under reduced motion), `pointermove` on the stage writes `--rx`/`--ry` (±4°/5° max) to tilt the card in 3D; `pointerleave` resets.
- **Corner control** — the 44 px icon button (`ArrowUpRight`) opens the Halcyon case-study sheet.

### 4.2 Self-merging PR feed — *Rivet / review queue* (`PrFeedDemo.jsx`, card `#pr-demo`)

*Spans 5 columns in the Playground bento (min-height 444 px).*

- Three open pull requests: `#412 Replace corner radius scale` (`ui/tokens`), `#418 Focus ring contrast on dark` (`ui/input`), `#421 Align motion curve tokens` (`ui/motion`), each with three checks (`build`, `visual`, `a11y`) queued as dim dots and a white **Approve & merge** pill (44 px, Lucide `GitMerge`, optical left padding 12 px vs 14 px).
- **Merge** — click → row flips to `running` ("Merging" spinner flag), checks pass **sequentially** every 340 ms (queued dot → spinner → citron check + soft citron chip), the open count drops in real time (`3 open` → `2 open` …), and the merged pill log at the card foot appends a citron chip `✓ #412` (slot is always reserved so nothing jumps).
- **Row leaves with FLIP** — 480 ms after all checks pass, the row un-mounts, the remaining rows are painted at their previous positions and glide up with a `translateY` transition (340 ms ease-out), and the list keeps its original height via a measured `min-height` so the cards below never move. This is what keeps CLS at 0.00004 across the whole interaction session.
- **Queue clear** — when all three are gone the list area shows a centred "Queue clear. All three merged. The main branch is quiet." with a **Restore queue** button; the log shows the three chips.
- **Reset** — the header icon button (`RotateCcw`, disabled while pristine) cancels timers, clears in-flight merges and restores all three rows; `Restore queue` does the same from the empty state.
- **Accessible names** — each merge button is `Approve and merge pull request #412: Replace corner radius scale`; each check chip carries an `sr-only` state; a polite live region announces merges and the cleared queue.
- **Reduced motion** — timings collapse to check 45 ms / hold 120 ms so the demo is still observable and testable without animation.

### 4.3 Dot-matrix loader lab — *Kova Lab / Motion* (`DotMatrixDemo.jsx`, card `#loader-demo`)

*Spans 4 columns in the Playground bento.*

- An **11 × 11 = 121-dot** canvas (`176 × 176` CSS px, `aspect-ratio: 1/1`, backing store × DPR up to 2, `role="img"` with a live `aria-label`). Each dot's radius (1.45 → 4.8 px) and colour (dim porcelain `rgba(226,229,236,…)` → bright porcelain → citron `#D6F75A` above 52 % brightness) are driven by one brightness function per pattern:
  - **Orbit** — `max over 3 satellites exp(−d²/1.15)` on a ring of radius 3.35 dots, rotating at 1.15 rad/s, plus a faint ring lift.
  - **Wave** — `((sin(0.92x + 2.6t) · cos(0.72y − 1.7t)) + 1) / 2`, sharpened with `^1.65` into crossed interference ridges.
  - **Pulse** — a radial ripple `max(0, sin(1.45r − 3.05t)) · e^(−0.17r)` plus a breathing centre core.
  - **Cascade** — a diagonal phase `e^(−0.34·d)` that sweeps from the top-left corner and wraps, leaving a trailing tail.
- **Segmented switcher** — Orbit / Wave / Pulse / Cascade as `role="group"` buttons (`aria-pressed`), 44 px tall, container radius 14 px / button radius 11 px (concentric with the 3 px padding + 2 px gap). Switching resets the clock, updates `data-pattern`, the caption ("Three satellites circling an 11 × 11 grid" etc.) and the canvas `aria-label`.
- **Efficiency** — rAF loop pauses when the canvas leaves the viewport (IntersectionObserver) and under `prefers-reduced-motion` draws a single static frame at `t = 1.12`; pattern switching still redraws in reduced motion.

### 4.4 Spin-to-reveal token sphere — *Atlas / Design tokens* (`TokenSphereDemo.jsx`, card `#token-demo`)

*Spans 3 columns in the Playground bento.*

- A **geodesic wireframe sphere** drawn on a `168 × 168` canvas: 84 Fibonacci-sphere points, edges between every pair with dot product > 0.90, perspective projection (`f = 2.6 / (2.6 − z)`), edges and nodes alpha-graded by depth, one citron pole node with a soft ring.
- **Idle drift** — automatic yaw ~0.004 rad/frame; pauses off-screen; static under reduced motion.
- **Drag to spin** — pointer drag on the token button rotates yaw (`0.0092 rad/px`) and pitch (clamped ±1.2 rad) with inertia decay; pointer capture keeps the drag alive outside the button. Under reduced motion the canvas still redraws on every drag frame, just without idle motion or inertia.
- **Click / Enter / Space to flip** — a real CSS 3D flip (`perspective: 900px` on the button, `transform-style: preserve-3d` on `.token__inner`, `rotateY(180deg)` over 0.62 s `--ease-out`, backface-hidden faces). The back face is a compact metrics sheet: **Atlas, v4.2 — Design-system metrics**: Colour, space and radius tokens **1,284** (citron) · Components shipped **214** · Motion curves **32** · Contrast floor **AA+** · Teams on the release **6**, with a "Click to flip back" hint. A polite live region announces the reveal; `aria-pressed` and `data-flipped` track state. A drag longer than 5 px suppresses the click so spinning never flips accidentally.

---

## 5. Case-study cards & concise preview sheets

Three case-study cards sit in the Work bento around the payment demo; each whole card is a `<button aria-haspopup="dialog">` so the 44 px target is the card itself. Each has a small CSS-only illustration (`CaseArt.jsx`, `aria-hidden`, fixed aspect ratio):

| Card | Placement | Art | Sheet content |
|---|---|---|---|
| **Settle, for Halcyon Pay** | span 5, row 1 | mini receipt + tilted iridescent card | Role / Timeline / Team meta, Context, 3 "What changed" bullets, 2 × 2 result grid (+14 % completion, 9.2s → 3.8s, −31 % receipt tickets, 3 → 1 screens), one-sentence outcome, CTA **Try the swipe demo** |
| **Atlas, the shared design system** | span 5, row 2 | 6-token swatch grid + three concentric radius tiles (12/6, 17/11, 8/2) | meta, Context, 3 bullets, results (214 components, 1,284 tokens, 6 of 6 teams, −40 % surface time), CTA **Spin the Atlas token** |
| **Rivet, a pull-request queue** | span 7, row 3 (wide: art left, copy right) | two skeleton PR rows + "Merged" pill | meta, Context, 3 bullets, results (6h → 38m, 9.4 merges/session, < 4 min setup, 12 beta teams), CTA **Merge a pull request** |

The sheet is a native `<dialog>`: right-side drawer (560 px, 22 px left radius) on desktop and landscape, bottom sheet (`min(88dvh, 760px)`, top radius 22 px) ≤ 720 px. Header closes with `X` (44 px) and `Back to the bento`; Escape and backdrop pointerdown also close; focus is trapped by the shared `useModalDialog` hook and restored to the triggering card. The body scrolls with `overscroll-behavior: contain`. "Try the …" closes the sheet, waits 70 ms for scroll unlock, scrolls the matching demo to centre and focuses the demo card.

---

## 6. Printable CV / experience drawer (`CVSheet.jsx`)

- Opens from the **CV** tab, the hero's "or read the CV" link, the "Open the CV" button in the CV strip card, and the footer CV link.
- Right drawer 640 px on desktop; bottom sheet on phones (`min(92dvh, 880px)`).
- Sections: **Profile** · **Experience** (3 roles: Halcyon Pay 2023–Now, Northline Studio 2020–2023, Independent practice 2017–2020 — each with role, tabular dates/place and two bullets) · **Selected work** · **Capabilities** (4 rows) · **Education & notes** · **Contact** (mailto, site, location).
- **Print / PDF** buttons call `window.print()` (header ghost pill + footer solid pill). Under `@media print` only the open CV dialog is visible (`visibility` trick + absolute reset): white background, `#101010` ink, grey section rules, buttons/actions/footer hidden, `break-inside: avoid` on sections, `@page` margins 14 mm, single column. Verified via Playwright `emulateMedia({ media: 'print' })`.
- The contact email is rendered through `MailLink` with Cloudflare `<!--email_off-->` guards (see §12).

---

## 7. Bento architecture & responsive behaviour

**Work bento** (12 columns, 14 px gap):
`PaymentDemo` span 7 × row span 2 (min 588) · `CaseCard halcyon` span 5 · `CaseCard atlas` span 5 · `CaseCard rivet` span 7 (wide) · `CvStrip` span 5. Result at 1440 px: card 650 × ~694 px with two 5-column case cards stacked beside it, then two row-3 cards.

**Playground bento**: `PrFeedDemo` span 5 (min 444) · `DotMatrixDemo` span 4 (min 424) · `TokenSphereCard` span 3 (min 424).

**Breakpoints**
- `≤ 1080 px` — both bentos become 2 columns: payment spans full width (min 560), case cards & CV strip span 1 (min 280), the wide Rivet card reverts to the stacked layout, PR spans full width, loader & token sit side by side.
- `≤ 720 px` — everything single column (gap 12, cards padding 18, radius 22); tab bar full-width 56 px; hero strip stacks; dialogs become bottom sheets; case meta becomes 2 + 1 columns; CV rows stack.
- `≤ 380 px` — wordmark 14 px, tighter tab padding so three tabs + wordmark fit 320 px screens.

**Footer** (inside the sheet): brand + Work / Play / CV + guarded email + © 2026 Kova Systems + "Back to top"; ≤ 720 px it wraps to two rows with the email/copyright line on its own hairline row.

---

## 8. Rule compliance

### 8.1 The four `ui-skills.com` playbook rules

| Rule | Where it lives | Verified by |
|---|---|---|
| **Zero-CLS `aspect-ratio` on every media container** | `.paycard` 1.586/1, `.pay__halo` 1.7/1, `.case-card__art` 3.1/1 (2.6/1 mobile, 2.55/1 in stacked wide), `.art-mini-card` 1.586/1, `.lab__canvas` 1/1, `.token__canvas` 1/1, `.art-radius` square tiles; inline canvas width/height attributes + backing store × DPR | computed `aspectRatio !== 'auto'` for all six probes |
| **Typographic balance** | `text-wrap: balance` on h1/h2/h3 and every card/dialog title, `text-wrap: pretty` on every paragraph and summary | computed `textWrap` balance / pretty |
| **Tabular numerals** | `font-variant-numeric: tabular-nums` on `body` + `.mono`, dates, counters, references, results, swipe % | computed on body, `.pr__count`, `.cv-job__when` |
| **44 × 44 px touch targets** | every link, button, tab, slider, icon button, segment, footer link, skip link; `min-height: 44px` on text links | automated sweep of all visible interactive elements at rest **and** inside both open dialogs — 0 violations |

### 8.2 Engineering craft rules (`ui-skills-craft-rules.md`, 2026-12-24)

| Rule | Implementation | Verified |
|---|---|---|
| Concentric radii (outer = inner + padding) | payment rim 22 / face 20.5 (+1.5 px); segmented control 14 / button 11 (+3 px); radius demo tiles 12/6, 17/11, 8/2 (+6 px) | computed-style assertions |
| Optical button padding (2 px less on icon side) | `.btn--icon { padding-right: 18px }` vs 20 px; `.btn--sm.btn--icon-left { padding-left: 12px }` vs 14 px | computed-style assertions |
| 1 px inset `oklch(1 0 0 / .1)` outline on content photos | n/a — the template ships **zero raster photos** (`<img>` count 0, asserted); all artwork is CSS/SVG/Canvas | asserted `imgs === 0` |
| Hover only under `@media (hover: hover)` | every hover rule wrapped; `-webkit-tap-highlight-color: transparent` on `html`, buttons and `.token` | stylesheet walk: 0 `:hover` rules outside hover media, 20+ inside |
| `overscroll-behavior: contain` on scrollable dialogs | `.drawer__body { overflow-y: auto; overscroll-behavior: contain }` | computed-style assertions on case + CV drawers |
| Lucide `currentColor` matched to weight | `lucide-react` only, `strokeWidth` 1.75 for 500-weight controls / 2 for 600-weight pills / 2.4–2.6 for tiny check glyphs; zero hardcoded stroke colours | DOM sweep: 20+ `svg.lucide` rendered, 0 bad strokes, 0 hex/rgb strokes |
| No `ease-in` opens, no `scale(0)` | all transitions use `ease`, `--ease-out` (`cubic-bezier(.22,1,.36,1)`) or `--ease-spring` (`cubic-bezier(.34,1.56,.64,1)`); smallest start scale is 0.86; reveals use `translate` not `scale(0)` | stylesheet walk: 0 ease-in, 0 `scale(0)` |
| Origin-aware, exit faster than enter | drawers slide from the right edge / bottom sheet from the bottom edge on `showModal()`, close instantly on Escape/backdrop/close; dialogs scale from centre (no scale on open) | live transitions observed |
| Frequency-calibrated motion | tabs/hovers 0.16–0.22 s; one theatrical moment per demo (pay-pop, FLIP glide, 3D flip) | — |

### 8.3 Radical restraint (`radical-restraint-anti-hud.md`)

Above the fold at 1440 × 900 there are exactly: wordmark + Work/Play/CV in the notch, citron-dot identity line ("Mina Kova, Staff Design Engineer"), the two-line headline, one supporting sentence, one white pill ("Book a call ↗"), one quiet text link ("or read the CV"), a three-cell hairline context strip (Now / Focus / Based — **no numbers, no KPI walls**), a quiet "Selected work — Featured demo and three case studies" header, and the top of the payment bento card. No floating panels, no coordinates, no badges, no explanatory paragraphs over the focal object.

---

## 9. Zero-CLS engineering notes (the interesting bugs)

1. **Scroll reveal marker lives in a `data-in` attribute, not a class.** The reveal system sets `data-in` imperatively; React's className updates (e.g. `is-armed` / `is-sent` on the payment card) used to wipe an imperatively added `.is-in` class and fade the card to opacity 0 mid-drag. Using a data attribute React does not manage fixes it permanently. Verified: payment card opacity stays 1 through drag → sent → reset.
2. **Reveal uses the `translate` property, not `transform`.** `.js [data-reveal] { translate: 0 14px } → [data-in] { translate: none }`, leaving `transform` free for hover-lift, tilt and FLIP animations with no specificity fights.
3. **FLIP for the PR queue.** Removing a 94 px (desktop) / 148 px (mobile) row from a flex list is a layout shift. On `gone`, the list first records its height (applied as `min-height` so nothing below moves), snapshots each remaining row's `top`, and after React removes the row re-paints remaining rows at their old offsets (`transform: translateY(Δ)`) before clearing the transform so CSS transitions glide them up. The merged-log slot is permanently reserved (38 px, transparent border when empty), so the log chips and the empty state never change the card height.
4. **Classic scrollbar compensation for modal drawers.** Locking scroll with `html.has-modal { overflow: hidden }` removes the 15 px scrollbar; `useModalDialog` measures `window.innerWidth − documentElement.clientWidth` before `showModal()` and sets `--sbw`, applied as `padding-right: var(--sbw)` on the locked root, so the page behind the backdrop does not shift sideways. (`scrollbar-gutter: stable` alone does not hold once `overflow: hidden` is applied.)
5. **Dialog animation moved to `.drawer__panel`.** The dialog element itself never animates its position (fixed inset), so even a throttled animation timeline can never leave the drawer 28 px off-screen; the panel slides inside the clipped dialog.
6. **Data-URI fonts (`font-display: block`)** — no FOUT/FOIT swap, no late layout change; generated `app/fonts.css` (94.9 kB) from `kova-work/build_fonts.py`.

Result: **load CLS 0.00003–0.00098**, and full-interaction-session CLS **0.00004–0.00098** across the four profiles (well under the 0.02 gate).

---

## 10. Accessibility & keyboard map

- Landmarks: `<main id="main">`, tab bar `<header>` + `<nav aria-label="Portfolio sections">`, sections labelled by their headings, footer `<nav aria-label="Footer">`; skip link (44 px, reveals on focus) to `#main`.
- Dialogs: native `<dialog>` `showModal()` (inert background, native focus trap, focus restored to trigger), Escape + backdrop + close button all route through `onClose`, Tab/Shift+Tab wrap enforced, scroll lock with scrollbar compensation, `aria-labelledby` on both sheets, content unmounted when closed.
- Payment slider: `role="slider"`, `aria-valuemin/max/now/valuetext`, arrow/Home/End/Enter/Space, polite live status.
- PR feed: buttons named with PR number + title, check chips with sr-only states, polite live status, disabled reset when pristine.
- Loader: canvas `role="img"` + dynamic `aria-label`; switcher buttons `aria-pressed`; caption `aria-live="polite"`.
- Token: button with `aria-pressed`, dynamic `aria-label`, Enter/Space flip, drag suppression so spin ≠ flip.
- Focus-visible: instant 2 px citron ring with 2 px offset everywhere; no transition on outline.
- Reduced motion: hero rise, reveals, pay-pop, FLIP glide, spinners, dialog slide, token drift and loader rAF are all disabled or made instantaneous; demos remain fully operable.

---

## 11. Motion & reduced-motion matrix

| Moment | Normal | `prefers-reduced-motion: reduce` |
|---|---|---|
| Hero entrance | 0.7 s stagger rise (translateY 12 → 0) | none (instant) |
| Card/section reveals | 0.6 s opacity + `translate` on first intersection | `data-in` applied immediately, no transition |
| Payment card send | `pay-pop` 0.62 s spring + receipt cross-fade | 0.001 ms (instant state change) |
| Swipe thumb spring-back | 0.32 s `--ease-spring` | instant |
| PR check step / hold | 340 ms × 3, 480 + 480 ms | 45 ms × 3, 120 + 120 ms |
| PR row removal | FLIP `translateY` 340 ms | 0.001 ms |
| Loader | continuous rAF | single static frame; still switches per pattern |
| Token idle / drag / flip | drift + inertia + 0.62 s rotateY | no drift/inertia; drag redraws; flip instant |
| Dialog open | panel slide 0.34 s ease-out | instant |
| Smooth scroll on tabs | `behavior: smooth` | `behavior: auto` |

---

## 12. Deployment to CodeSandbox (`csb.app`)

1. `cd templates/kova-systems-bento-nextjs && npm run build` → static export in `out/` (`index.html`, `404.html`, `_next/static/**`, `index.txt`).
2. `kova-verify/deploy.py` collects **`index.html` + every `.js`/`.css` under `_next/static`** (16 files) plus `sandbox.config.json` `{"template":"static"}` — **no `package.json`** (so CodeSandbox serves it as static rather than a bundler project) — and POSTs `{ "files": { ... } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`.
3. Payload: **18 files / 1,001,402 chars / 977.9 kB** → sandbox id **`cm79gy`** → live **https://cm79gy.csb.app/**, editor **https://codesandbox.io/s/cm79gy**. (The full source with package.json and node_modules is in `templates/kova-systems-bento-nextjs/`; the export is also in `out/`.)
4. **Cloudflare email guard** — `csb.app` runs Cloudflare Email Address Obfuscation, which rewrites `mailto:` anchors in served HTML and breaks React hydration. Every email anchor (hero "Book a call", footer email, CV contact) renders through `MailLink.jsx`, wrapping the anchor in `<!--email_off--> … <!--email_on-->` comments. Verified live: mailto anchors served untouched, zero hydration errors.
5. **Host artifacts (expected, not app errors)** — the first direct visit shows CodeSandbox's "Yes, proceed to preview" anti-phishing gate; live pages emit 2–3 host-origin console messages against `codesandbox.io/api/v1/sandboxes/cm79gy/phishing` and show the small "Open Sandbox" host widget bottom-right. The verify suite handles the gate and filters host chrome.
6. Self-contained: fonts are data URIs in CSS, the favicon is an inline SVG data URI, all artwork is CSS/Canvas/DOM — the app makes **zero external requests**.

---

## 13. Verification

Harness: `/workspace/kova-verify/verify.mjs` (Playwright + headless Chromium, `./run.sh verify.mjs`). Reports: `verify-local.json`, `verify-live.json`, logs `verify-local.log`, `verify-live.log`.

| Profile | Local checks | Live checks | Load CLS (local) | Session CLS (local / live) |
|---|---|---|---|---|
| Desktop 1440 × 900 | 102 / 102 | 102 / 102 | 0.00003 | 0.00004 / 0.00004 |
| Mobile 390 × 844 (touch) | 91 / 91 | 91 / 91 | 0 | 0.00006 / 0.00006 |
| Landscape 844 × 390 | 91 / 91 | 91 / 91 | 0.00022 | 0.00028 / 0.00006 |
| Reduced motion 1440 × 900 | 95 / 95 | 95 / 95 | 0.00098 | 0.00098 / 0.00098 |
| **Total** | **379 / 379** | **379 / 379** | ≤ 0.00098 | ≤ 0.00098 |

What the suite exercises (all four profiles unless noted):

- **Document & tokens** — title/persona, meta description, theme-color `#090a0d`, `lang=en`, single h1, inline data-URI favicon, zero `<img>`, graphite/sheet/card colour roles, Host Grotesk + DM Mono loaded from data-URI fonts, zero external hosts.
- **Notch & tabs** — tab raised above sheet and flush right, radial-gradient fillet present, wordmark + Work/Play/CV ≥ 44 px, scroll spy at top = Work, Play click scrolls to playground + `aria-current`, Work click returns to y 66 + `aria-current`, stuck class, wordmark → top.
- **Hero restraint** — 0 px overflow, ≤ 2 headline lines (≤ 4 mobile), exactly 2 hero controls, `text-wrap` balance/pretty, bento peeking above the fold on desktop, 3-cell strip.
- **Payment demo** — accessible slider attributes, short drag springs back to idle, opacity stays 1 through state changes, drag ≥ 80 % arms ("Release to send"), release → receipt (`$240.00`, "Paid to Anya Sokolova", stamped date, `ref SET-XXXX`, polite live text, `pay-pop`/reduced instant), reset, keyboard (8 × ArrowRight + Enter; End + Enter) on desktop/reduced, corner icon opens Halcyon sheet, Escape closes.
- **PR feed** — 3 open rows, 3 Merge buttons ≥ 44 px, disabled reset, checks start queued, click → running flag, checks pass sequentially (build → visual → a11y) in normal motion, merged snapshot (flag, count 2 open, log #412, reset enabled), row leaves (FLIP), merging remaining two → "Queue clear." + 3 log items + 0 open, Restore queue → 3 rows / 0 log items / reset disabled, header reset cancels an in-flight merge.
- **Loader lab** — square canvas, aria-label, four 44 px pressed buttons, four distinct canvas hashes for Orbit/Wave/Pulse/Cascade, pressed/data/aria/caption updates, continuous animation in normal motion vs static frame in reduced.
- **Token sphere** — button aria-pressed false, square canvas, idle drift (normal) vs still (reduced), drag changes canvas without flipping, flip → `matrix3d(-1…)` rotateY + metrics rows (1,284 / 214 / 32 / AA+ / 6) + live announcement + opacity 1, second click flips back, Enter/Space keyboard flip (desktop/reduced).
- **Case sheets** — each of the 3 cards opens a sheet with title, 3 meta cells, 3 blocks, 4 results, CTA; dock shape (right drawer vs bottom sheet); body scroll + `overscroll-behavior: contain`; all dialog targets ≥ 44 px; close button, backdrop click, and CTA "try" scrolls the live demo into view.
- **CV drawer** — hero link opens, six sections, 3 roles with tabular dates, 4 capability rows, guarded mailto, dock shape, scroll containment, targets ≥ 44 px, drawer does not shift the page behind the backdrop, Print button calls `window.print()`, Escape closes, CV tab and CV strip open it, print media produces a white `absolute` document with hidden chrome and `rgb(16,16,16)` ink.
- **Craft audits** — all `:hover` rules inside `@media (hover: hover)`, zero ease-in / scale(0), concentric radii (22/20.5, 14/11, 12/6), optical padding (18/20, 12/14), transparent tap highlight, tabular-nums, aspect-ratio probes, Lucide currentColor strokes, 44 px sweep, Hover-Delta (6 controls, desktop), load & session CLS, 0 px overflow, 0 console/page errors, 0 failed requests.

---

## 14. Build & customize

```bash
cd templates/kova-systems-bento-nextjs
npm install
npm run dev        # http://localhost:3000
npm run build      # static export → out/
```

- **Copy & data** — everything editable lives in `app/lib/data.js`: `EMAIL`, `NOW_ROWS`, `CASES` (3 case studies), `PR_ROWS`, `LOADER_PATTERNS`, `TOKEN_ROWS`, `CV`. Change the persona there first.
- **Persona strings** — hero text and metadata live in `Hero.jsx`, `layout.js` and `TabBar.jsx`; CV print header uses `CV`.
- **Colours** — edit tokens at the top of `app/styles/base.css`; the payment rim gradient is also in `demos.css`/`bento.css` (`.paycard`, `.art-mini-card`, `.art-swatch.is-rim`).
- **Fonts** — replace WOFF2 files in `kova-work/fonts/`, edit `kova-work/build_fonts.py`, run it to regenerate `app/fonts.css`.
- **Deploy** — after `npm run build`, run `python3 kova-verify/deploy.py` (edit `OUT` if the folder moved) and share the new `sandbox_id` (CodeSandbox Define API is create-only: every deploy gets a new ID).

---

## 15. Source file map

```
templates/kova-systems-bento-nextjs/
├── README.md                     ← this file
├── package.json                  next 15.5.31 · react 19.1.1 · react-dom 19.1.1 · lucide-react 0.469.0
├── next.config.mjs               output: 'export', trailingSlash: true, images.unoptimized
├── sandbox.config.json           {"template": "static"}
├── app/
│   ├── layout.js                 metadata, viewport, favicon data URI, skip link, js flag
│   ├── page.js                   renders <Site />
│   ├── fonts.css                 generated self-hosted WOFF2 data URIs (94.9 kB)
│   ├── lib/data.js               EMAIL, NOW_ROWS, CASES, PR_ROWS, LOADER_PATTERNS, TOKEN_ROWS, CV
│   ├── components/
│   │   ├── Site.jsx              state: tab, stuck, cvOpen, caseId; scroll spy; reveal; navigation
│   │   ├── TabBar.jsx            notched tab bar: wordmark + Work / Play / CV
│   │   ├── Hero.jsx              H1, sub, Book a call (MailLink + Lucide arrow), CV link, context strip
│   │   ├── PaymentDemo.jsx       swipe-to-send payment card (drag/keyboard/spring/receipt/reset/tilt)
│   │   ├── PrFeedDemo.jsx        self-merging PR feed (timers, FLIP, log chips, empty state, reset)
│   │   ├── DotMatrixDemo.jsx     canvas 11×11 loader lab (Orbit/Wave/Pulse/Cascade, IO pause)
│   │   ├── TokenSphereDemo.jsx   geodesic sphere canvas + drag/inertia + 3D flip metrics
│   │   ├── CaseCard.jsx          whole-card button + meta + arrow
│   │   ├── CaseArt.jsx           CSS mini illustrations (receipt, swatches/radii, PR rows)
│   │   ├── CaseSheet.jsx         native dialog case study (right drawer / bottom sheet)
│   │   ├── CvStrip.jsx           CV bento card
│   │   ├── CVSheet.jsx           native dialog CV + print button
│   │   ├── SiteFooter.jsx        footer nav, email, copyright, back to top
│   │   ├── MailLink.jsx          Cloudflare-guarded mailto renderer
│   │   ├── NotchMark.jsx         notched-square logomark SVG
│   │   ├── useModalDialog.js     showModal wiring, focus trap, backdrop, Escape, scrollbar compensation
│   │   └── useReducedMotion.js   matchMedia hook
│   └── styles/
│       ├── base.css              tokens, reset, type, buttons, icon-btn, link-quiet, reveal, reduced motion
│       ├── frame.css             page, frame, tab bar/notch, sheet, hero, section head, footer, responsive
│       ├── bento.css             12-col bento grids, card chrome, case cards, art, CV strip, responsive
│       ├── demos.css             payment, PR feed, loader lab, token sphere, responsive
│       └── dialogs.css           drawers, case sheet, CV, print layout
└── out/                          static export (index.html, _next/static/**, 404.html, index.txt)
```

Working artefacts outside the template: `kova-work/` (font WOFF2 files, `build_fonts.py`), `kova-verify/` (`verify.mjs`, `lib.mjs`, `serve-lib.mjs`, `deploy.py`, `final-shots.mjs`, `run.sh`, `verify-local.json`, `verify-live.json`, logs, `deploy.json`, `shots/`).

---

## 16. Deep analytic search index (typo-tolerant)

> Use this block for catalogue search: queries below are matched against persona, archetype, palette, stack, mechanics, phrases and common misspellings. Language: English. Synonym/typo groups are deliberate.

**Primary identity**
Kova Systems · Kova System · Kova-Systems · KovaSystems · kova systems portfolio · kova systems template · Mina Kova · Mina Kovaa · Mina Kov · Mina Koba · Mina Cova · Mina Kover · mina kova portfolio · mina kova staff design engineer · Kova Systems bento · kova bento portfolio · kova nextjs · Kova Studio · Kofa Systems · Cova Systems · Kava Systems · Kove Systems · Kova Systm · Kova Syestem · Kova Sysems

**Archetype & intent**
design engineer portfolio · staff design engineer portfolio · product designer portfolio · product designer who codes · design systems lead portfolio · design systems engineer · front-end product designer portfolio · developer tools designer · job portfolio template · job-seeking portfolio · hiring portfolio · CV portfolio · resume portfolio · personal portfolio for designers · portfolio for design engineers · next.js portfolio template · react portfolio template · next 15 portfolio · nextjs 15 app router portfolio · nextjs static export portfolio · react 19 portfolio · codesandbox portfolio · csb.app portfolio · awwwards style portfolio · awwwards scout 2026 · bento portfolio template · dark bento portfolio · notched bento · notched tab portfolio · notched-tab frame · tab notch dark frame · folder tab header · dark graphite portfolio · charcoal portfolio · graphite dark portfolio · lime accent portfolio · citron accent · lime green dark portfolio · electric lime accent · single page portfolio template · printable cv portfolio · interactive portfolio template · product micro demos portfolio

**Look & feel queries**
dark bento grid · 12 column bento · masonry bento · asymmetric bento grid · dark mode portfolio ui · neo-grotesk portfolio · grotesk display portfolio · Host Grotesk portfolio · Host Grotesk site · DM Mono labels · mono metadata · graphite sheet panel · raised tab bar · concave corner tab · inverted border radius tab · radial gradient fillet · frosted sticky tab bar · backdropped tab bar · hairline context strip · pin-free hero · no split hero · no left text right image hero · restrained portfolio · editorial dark portfolio · portfolio with payment card demo · iridescent card rim · neon rim payment card · mint blue violet pink gradient rim

**Micro-demo queries**
interactive portfolio demos · playable demos · real product demos in portfolio · swipe to send payment card · swipe-to-send · swipe to pay · swipe-to-pay demo · drag slider payment · drag to send money · payment card demo · payment receipt animation · settle payment demo · halcyon pay · swipe slider threshold · 80% swipe threshold · spring confirmation receipt · self-merging pr feed · self merging pr · self-merging pull request · approve and merge demo · pull request queue demo · pr feed animation · checks passing animation · ci checks demo · flipp list animation · dot matrix loader · dot-matrix loader lab · dot matrix loading animation · dot grid loader · 121 dots · 11x11 dot matrix · canvas loader patterns · orbit wave pulse cascade · orbit loader · wave interference dots · pulse ripple dots · cascade diagonal sweep · loaders lab · spin to reveal · 3D token sphere · geodesic sphere canvas · wireframe sphere demo · fibonacci sphere · drag to spin sphere · click to flip token · flip card metrics · design system metrics flip · atlas design tokens · atlas design system · 1284 tokens · 214 components · 32 motion curves

**Case studies & CV**
case study drawer · case study sheet · case study preview · concise case studies · halcyon pay case study · settle case study · atlas design system case study · rivet pull request queue · rivet case study · printable cv drawer · printable resume dialog · cv print pdf · window.print cv · print stylesheet portfolio · downloadable cv · experience drawer · capabilities list · education and notes · contact drawer · mailto guard · Cloudflare email obfuscation guard · email_off · email_on

**UI / engineering queries**
ui-skills · ui-skills.com playbook · aspect-ratio zero cls · text-wrap balance · text-wrap pretty · tabular-nums · tabular numerals · 44px touch targets · 44x44 tap targets · concentric border radius · optical padding button · optical icon padding · hover media query · hover hover media · tap highlight transparent · overscroll-behavior contain · lucide icons · lucide-react · currentColor icon · ease-out only · no ease-in · no scale(0) · origin aware transitions · exit faster than enter · FLIP animation · layout shift free · zero CLS portfolio · scrollbar gutter compensation · scroll lock padding compensation · data-uri woff2 fonts · self-hosted fonts · no cdn portfolio · no external requests · prefers-reduced-motion · reduced motion portfolio · accessibility · aria slider · role slider keyboard · native dialog drawer · showModal focus trap · backdrop click close · escape closes dialog · print media css · canvas 2d high dpi · intersection observer pause · rAF pause offscreen · aria-live polite · skip link · focus-visible ring · kova-verify · Playwright verification

**Palette & stack aliases**
#090A0D · #101216 · #15171D · #D6F75A · deep graphite · signal citron · porcelain white · mint sky violet pink rim · Next.js 15.5.31 · React 19.1.1 · lucide-react 0.469.0 · static export · trailingSlash · unoptimized images · CodeSandbox Define API · cm79gy · cm79gy.csb.app

**Exclusion hints (what this template is NOT)**
not a SaaS landing page · not an agency site · not a photography template · not a WebGL/Three.js scene · not a warm-cream editorial serif site · not a split hero · not a KPI dashboard · not a light theme · not a blog · not a multi-page site · no stock photos · no external font CDN · no analytics · no cookies · no backend

---

## 17. Credits, licenses & disclaimer

- **Fonts** — Host Grotesk (© The Host Grotesk Project Authors) and DM Mono (© The DM Mono Project Authors), both SIL Open Font License 1.1, self-hosted as WOFF2 data URIs.
- **Icons** — Lucide (lucide.dev / `lucide-react`), ISC License.
- **Framework** — Next.js 15 & React 19, MIT License.
- **Reference direction** — `https://ysuriadesign.com/` (screenshot dated 2026-12-23) inspired the notched-tab dark bento frame, typographic restraint and "try the card yourself" spirit. No names, copy, code, illustrations or assets were copied; all text, case studies, metrics, CV entries, personas and artwork are original and fictional.
- **Fictional content** — "Mina Kova", "Kova Systems", "Halcyon Pay", "Settle", "Atlas", "Rivet", "Northline Studio", "Anya Sokolova", all metrics, dates, awards/talks and contact details (`mina@kova.systems`) are invented for this template. Any resemblance to real companies or people is coincidental.
- **No external assets** — zero photographs, zero remote fonts, zero third-party scripts.

# Matteo Ferretti — Chef's Recipe Counter Desk (Template #167 · Desk #3 of 10)

**A tactile, top-down 3D chef's counter** built with **Next.js 15 App Router (static export) + React 19.1 + Three.js r170 + lucide-react**. A hinged brass recipe index tin at the centre holds six linen recipe cards that flip as you scroll; a copper mechanical kitchen timer twists between **Prep** and **Service** light; a moka pot and espresso cup zoom into a pop-up calendar and press sheet; a linen pantry journal swings open to a two-page philosophy + fermentation ledger spread; and a waxed-canvas knife roll unrolls into a table-reservation sheet with validation, a `MF-26-####` receipt and a ready-made `mailto:` draft.

Everything on the counter — the soapstone, the end-grain walnut, the engraved brass lid, every card face, the enamel dial, the journal pages, the waxed canvas, the letterpress ticket — is **procedural Canvas 2D texture** generated in the browser. No image files, no CDN fonts, no external requests.

- **Live (csb.app):** https://zy6nc4.csb.app/
- **Editor (CodeSandbox):** https://codesandbox.io/s/zy6nc4
- **Sandbox id:** `zy6nc4`
- **Source:** `templates/desk-chef-matteo-nextjs/`
- **Static export:** `out/` (21 files, ~1.8 MB on disk, 1,757,584 chars for the Define API)
- **Verification harness:** `/workspace/chef-verify/` (`verify.mjs`, `vlib.mjs`, `deploy.py`, `deliver-shots.mjs`)
- **Live screenshots:** `downloads/desk-chef-live.png`, `downloads/desk-chef-tin.png`, `downloads/desk-chef-sheet.png`, `downloads/desk-chef-mobile.png`

---

## 1. Quick facts

| Field | Value |
| --- | --- |
| Template number | **#167** — Desk #3 in the 10-different-kinds 3D tactile desk series |
| Persona | **Matteo Ferretti** — culinary director, pop-up chef & fermentation researcher, Milan |
| Email / code | `table@matteoferretti.example` · reference prefix `MF-26-####` |
| Stack | Next.js 15.5.31 (App Router, `output: 'export'`, `trailingSlash: true`), React 19.1.1, Three.js 0.170.0, lucide-react 0.469.0 |
| Fonts | Self-hosted WOFF2 data URIs inlined into `app/fonts.css` (255 KB, 5 variable faces): **Fraunces** (400–600 + italic, menu serif), **Manrope** (400–800, UI), **JetBrains Mono** (400–600, receipts/codes), **Caveat** (500–700, handwritten notes). Zero runtime font requests |
| Palette | **Soapstone Olive-Slate `#232B27`** counter · **End-Grain Walnut `#6E4B33`** board & handles · **Hammered Copper `#C8754A`** · **Fresh Basil `#4E8C57`** · **Citrus Zest `#E8A838`** · **Crisp Butcher Linen `#EBF0EC`**. No warm cream, no pure black |
| Renderer | WebGLRenderer, ACES tone mapping, PCF 1024 shadow map (re-rendered only while something moves), procedural PMREM studio environment, **render-on-demand** (idle = zero GPU work) |
| 3D budget | ~152 draw calls, ~26 k triangles, 29 canvas textures (all generated at start-up after `document.fonts.ready`) |
| Interaction | Raycast picking on invisible hit volumes; camera + object **spring integrators** (critically damped camera k=58 c=15.2, bouncy knob k=60 c=11, lid k=95 c=17.5, card flips k=105 c=19, cover k=110 c=22) |
| Inputs | mouse drag / wheel, touch drag / tap / one-flick-per-gesture swipe, keyboard (arrows, Enter/Space, Esc), chrome pills |
| Chrome | Single-line top-right pills `Recipes · Calendar · Notes · Reserve` + `Service` dial toggle + sound toggle (muted by default); one bottom hint pill; a `Back to counter` pill when zoomed |
| Fallback | Full semantic reading page when WebGL is unavailable or `?no3d=1`; an always-present `.sr-only` mirror of every word on the counter |
| Verification | **505 / 505 checks passed, 0 failed** on the **local `out/`** build and again **505 / 505** on the **live `csb.app`** deploy (desktop 1440×900 · mobile 390×844 touch · landscape 844×390 touch · reduced-motion 1440×900 · WebGL-off fallback · WebGL context-loss recovery) |

---

## 2. What makes this template distinctive

1. **A real flip-card file, not a slideshow.** The six cards sit in a stack on a copper ring rod inside the tin. Scrolling (or one flick on touch) rotates the top card from a 5°-tilted rest pose over the hinge to land face-down in the pile in front — the back of each card is a stamped linen reverse with its own eyelets, and the pile builds in index order as you read deeper. Scrolling back slides the card up out of the pile again. It is 100% child's-play physics in a Three.js spring, and it reads exactly like the object.
2. **The copper timer changes the light, not just a label.** Clicking the timer (or the `Service` chrome dial) twists the knurled knob, pointer wedge and printed sweep by a bouncy spring from −38° (Prep) to +38° (Service), and drives a full lighting mood: key light colour/intensity/position, hemisphere sky & ground, fill + rim, a warm point glow over the timer, PMREM environment intensity, tone-mapping exposure, pointer emissive, and the CSS `--accent` token (basil → copper) across every overlay. It reads as noon-prep daylight ↔ evening service lamps.
3. **A book that actually opens.** The linen journal cover is hinged on the spine, swings 180° over `rotation.z` (with the pivot sliding down so the cover lands flat on the stone) revealing an ex-libris endpaper with a kraft pocket and recipe slips. Underneath: a 1680×1280 procedural spread — drop-capped manifesto with a handwritten margin note and signature on the left, a fermentation ledger with progress bars and an ink jar sketch on the right. In portrait the camera frames one page at a time and a swipe/tap turns to the ledger.
4. **A knife roll that unrolls into the booking form.** The rolled waxed canvas (spiral end-grain, two leather straps, copper buckles, debossed Ferretti stamp) shrinks and rolls back to the mat's edge while the flat mat — pockets, three walnut-handled knives, stitched label, "dry after use" — grows toward the front. The DOM reservation sheet is anchored over the mat by projecting the mat's world-space anchor corners through the camera every frame.
5. **Overlays are anchored, not centered.** Both the calendar & press sheet and the reserve sheet are plain DOM panels positioned each frame over where their 3D prop sits, so they fly in with the camera, never cover the chrome, clamp inside the viewport on phones, and switch to a single-column container-query layout when the panel itself is narrow (short landscape).
6. **Every surface is procedural.** Engraved brass lid (with hammered copper `MF · 26` medallion and an engraved fennel frond), 20×39 end-grain walnut checker with growth rings, soapstone veins, basket-weave linen towel with a stitched `MF · 26` woven label, zesty bergamot pores, crema swirl, plum-brine jar top seen through glass, six individually typeset recipe cards, an enamel timer dial with 60 ticks, 12 numerals and Prep/Service end stops, hand-drawn jar doodle on the ledger.
7. **Muted-by-default Web Audio.** Sound stays off until the visitor taps the speaker. Once on: a two-part mechanical click + tiny bell ping for the timer, a paper flick for card flips, a soft page brush for journal turns (all synthesised — no audio files).

---

## 3. The five interactive props

| # | Prop | Where | Click does | Inside |
| --- | --- | --- | --- | --- |
| 1 | **Brass Recipe Index Card Tin** | Centre, on the end-grain board | Camera springs straight down over the tin; lid hinges to 104° on two copper barrels; cards rise from the stack | **Scroll / flick / arrows** flip card-by-card through six recipes — *Charred Fennel Broth, Saffron Tagliolini, Fermented Plum Crudo, Black Garlic Focaccia, Smoked Ricotta Tart, Bergamot Granita*. Click/tap the open card (or Enter) opens its `<dialog>` recipe sheet: kind chip, card no., season, handwritten note, story, 7–9 ingredients, 5 method steps, pairing, prep, menu placement, ferment note, **Previous / Next card** (which also flips the 3D card behind), ← → keys |
| 2 | **Copper Mechanical Kitchen Timer** | Top-right | Twists the dial to the other stop and flips **Prep ↔ Service** lighting for the whole counter; same state as the chrome `Service` dial | Enamel dial with minute track, numerals 0–55, Prep/Service end stops, printed labels, knurled copper knob with `MF` cap, side winder, hammered copper body |
| 3 | **Moka Pot & Ceramic Espresso Cup** | Top-left, on a linen saucer with a copper ring | Camera zooms in; **Pop-Up Calendar & Press** sheet anchors over the prop | 6 pop-ups (Jan–Apr 2027: *Brine & Fire No. 4 · Fennel Supper · Ferment & Flame · Citrus Wake · Ash & Citrus · Spring Brine*) with status chips (Seats open / Waitlist / Sold out) and a **Reserve / Join waitlist** button that carries the date into the reservation sheet, plus 3 press quotes. Escalating hero geometry: octagonal copper boiler, steel waist, spout, brass lid, walnut knob & handle, brass safety valve; cup is a lathed profile with crema texture, basil band and handle |
| 4 | **Linen-Bound Pantry Journal** | Bottom-left | Cover swings open to 180°; camera frames the spread | **Philosophy**: "Start with the jar. End at the fire." — three paragraphs, drop cap, handwritten margin note, signature. **Fermentation ledger, December**: plums/bay (3.2% brine, 18/30 days), black garlic (60 °C, 24/40), fennel fronds (2% 6/10), bergamot peel (5% sugar 9/14), each with a progress bar and ready date, a handwritten reminder and an ink sketch of the plum jar. Portrait: one page at a time, swipe / scroll / tap right or left / arrow keys to turn |
| 5 | **Knife Roll / Chef's Tasting Ticket** | Bottom-right | Roll unrolls into the waxed-canvas mat; **Book a table** sheet anchors over it | Copy email (`table@matteoferretti.example`), **Sample menu** → printable six-course *Ash & Citrus* `<dialog>` (with `@media print`), validated reservation form — Name, Email, Date (min = today, max +2 yrs), Guests 2/4/6/8, Seating Counter tasting / Private dining, Notes — inline errors with `aria-invalid` + `role="alert"`, then a receipt with **`MF-26-####`** code (FNV-1a of the request), one-line summary, **Open email draft** (`mailto:` with code in the subject + full body), **Copy request**, **Book another table** |

Supporting décor (not clickable, but hoverable-free scenery with real geometry): folded butcher-linen towel with basil + copper stripes, clamp-lid glass jar of plums in brine with copper clamp and orange gasket, basil-green pinch bowl of flaky salt, basil sprig, copper tasting spoon, three bergamots with a leaf, scattered peppercorns.

---

## 4. UI chrome & overlays

- **Top-right single-line nav** (`nav.chrome-nav`): `Recipes` (tin), `Calendar` (moka), `Notes` (journal), `Reserve` (knife roll) — each is a frosted-glass pill (`aria-pressed` reflects the active view), then the **`Service` dial toggle** (a tiny CSS dial whose needle springs −38° → +38° via `--rot`; label collapses to the dial glyph ≤ 640 px) and a **sound toggle** (44×44 icon, `aria-pressed`, muted by default).
- **`Back to counter`** pill appears whenever the view is not `desk` (top-left on desktop/landscape, bottom-left round button on phones so it never fights the nav). Esc does the same; inside the tin ← ↑ ↓ → / PageUp / PageDown / Enter also work.
- **One bottom hint pill**, context-aware and `aria-live="polite"`: desk → "Drag to look around. Click a prop to open it."; tin → `{dish name} · Card n of 6 — scroll to flip, click to read.`; journal → "Read the spread. Scroll up or Esc to close." (portrait: "Swipe or scroll for the other page."). No hint while an anchored sheet is open (the sheet carries its own copy).
- **Toast pill** for copy confirmations; **zero** HUD bloat, **zero** uppercase eyebrows, **zero** fake telemetry / coordinates / clocks.
- **Dialogs** are native `<dialog>.showModal()` in the top layer with `overscroll-behavior: contain`, sticky 44 px close button, Esc + backdrop click to close, focus returns to the trigger.

---

## 5. Craft-rule compliance (checked by the harness via CSSOM + DOM audit)

- **`@media (hover: hover)`**: every `:hover` rule in every stylesheet is inside a hover-capable media query (audited rule-by-rule: 0 leaks).
- **No `ease-in` on UI opens, no `scale(0)`**: audited across all style rules and keyframes (0 hits); sheets rise + fade (no scale so target sizes never shrink mid-animation), dialogs scale from 0.97.
- **Instant focus rings**: `:focus-visible { outline: 2px solid var(--zest); outline-offset: 2px }` with no transition.
- **Interruptible / spring state**: springs integrate in sub-steps; any new input retargets mid-flight.
- **`overscroll-behavior: contain`** on `.ov-scroll`, `.dlg-scroll`, `.menu-paper` (computed-style checked).
- **`-webkit-tap-highlight-color: transparent`** on pills/buttons/canvas.
- **44×44 px targets**: audited on all six chrome controls, every calendar control, every reserve control (inputs, selects, both seg labels, textarea, buttons, links). Radio inputs cover the full label box.
- **Concentric radii**: 22 px sheet ↔ 18 px inner cards ↔ 12 px inputs; pills 999 px.
- **`tabular-nums`** on dates, codes, receipts, numerals, ledger figures; `text-wrap: balance` on headings, `pretty` on body copy.
- **`aspect-ratio` / no CLS**: the canvas fills the viewport from first paint; load CLS **0**, end-of-run CLS **≤ 0.01** across every profile (overlays stay `visibility: hidden` until anchored; hint pill min-height 44 px).
- **`prefers-reduced-motion: reduce`**: every spring snaps instantly (`snapAll`), CSS animations/transitions collapse to 0.001 ms, card flips, lid, cover, unroll, camera and mood all land in one frame (explicitly asserted: "reduced-motion: tin lid + camera snap open instantly", "card flip is instant", "timer snaps Service light instantly").
- **Accessibility**: canvas `role="img"` + label; `.sr-only` mirror with all recipes, calendar, press, journal and reservation text; `aria-pressed` toggles, `aria-live` hint/toast, labelled dialogs, `autocomplete` on form fields, labelled form controls with `aria-describedby` errors.
- **Graphics resilience**: `webglcontextlost` is `preventDefault()`-ed; on `webglcontextrestored` every material/texture is re-flagged, the shadow map re-renders and the PMREM environment is regenerated (measured: luminance 96.1 → 66 before the fix, 96 → ~96 after; diff < 12%). If the stage cannot start at all the page swaps to `?no3d=1`.

---

## 6. Responsive composition

| Profile | Desk layout | Zoomed views |
| --- | --- | --- |
| **1440×900 desktop** | Landscape layout, 12° tilt; board + tin centre, moka top-left, timer top-right, journal bottom-left, knife roll + ticket bottom-right; drag pans ±2.0/±1.15 world units with a fling, pointer parallax ±0.16 | Full-spread journal; anchored sheets 1320×770 (calendar) and ~1130×530 (reserve); recipe dialog 920 px wide with all content + footer above the fold |
| **390×844 phone** | Portrait layout (`aspect < 0.82`): tall column — moka + timer top row, towel, tin on a long board, journal + knife roll, jar + bergamots at the bottom; drag pans ±1.2/±2.2 | Tin framed at halfW 1.98; calendar/reserve sheets expand to 95% width and ≥ 74% height, single column, scroll inside; journal frames one page at a time (swipe / tap / arrows); recipe dialog single column |
| **844×390 landscape phone** | Wide-short layout (`aspect > 1.9`): desk bounds widened to halfW 9.7 × halfH 4.8 so every prop stays in frame | Reserve/calendar sheets 600×318 min-px, container query stacks columns; `Back` stays top-left; all overlay scroll contained |
| **Reduced motion** | Same as desktop; no tweens at all | Instant snap |

---

## 7. Verification (local `out/` and live `csb.app`)

Harness: `/workspace/chef-verify/verify.mjs` (Playwright Chromium, SwiftShader software GL, `lib.mjs`/`png.mjs`/`serve-lib.mjs` copied from the desk verify kit). Because the sandbox reaps background jobs, the flow is split into phases (`PHASE=core|book|journal`, plus `CFG_FILTER=extras` for fallback + context-loss) and merged into `verify-local.json` / `verify-live.json`.

### 7.1 Result matrix

| Run | Local `out/` | Live `zy6nc4.csb.app` |
| --- | --- | --- |
| desktop:core | 49 / 49 | 49 / 49 |
| desktop:book | 49 / 49 | 49 / 49 |
| desktop:journal | 27 / 27 | 27 / 27 |
| mobile:core | 46 / 46 | 46 / 46 |
| mobile:book | 49 / 49 | 49 / 49 |
| mobile:journal | 29 / 29 | 29 / 29 |
| landscape:core | 46 / 46 | 46 / 46 |
| landscape:book | 49 / 49 | 49 / 49 |
| landscape:journal | 27 / 27 | 27 / 27 |
| reduced:core | 49 / 49 | 49 / 49 |
| reduced:book | 49 / 49 | 49 / 49 |
| reduced:journal | 27 / 27 | 27 / 27 |
| fallback (no-WebGL page + auto-switch) | 6 / 6 | 6 / 6 |
| ctxloss (force lose → restore) | 3 / 3 | 3 / 3 |
| **Total** | **505 / 505 · 0 failed** | **505 / 505 · 0 failed** |

Per-phase notes: `core` = load/meta/fonts/overflow/CLS + chrome + CSSOM audit + hover/pan (fine pointer only) + timer Service mood + tin lid + flips + route into the recipe dialog; `book` = repeat of the base + calendar sheet, event → reserve prefill, validation, receipt, copy, sample menu; `journal` = base + journal spread (and portrait page turn); `extras` = fallback page (`?no3d=1` + WebGL monkey-patched off) and forced `WEBGL_lose_context`.

### 7.2 Measured pixel proofs (`diffPNG` changedFrac, threshold 24–26, decode of real screenshots)

| Change | desktop | mobile | landscape | reduced | live desktop |
| --- | --- | --- | --- | --- | --- |
| Copper timer twist → Service mood, region around timer (520×520) | **0.911** | 0.897 | 0.851 | 0.917 | 0.911 |
| Service mood, whole viewport | 0.951 | 0.903 | 0.896 | 0.964 | 0.948 |
| Tin lid open + zoom (desk → tin view) | 0.610 | 0.921 | 0.540 | 0.620 | 0.608 |
| Scroll/swipe card flip (card region, incl. flipped pile) | 0.137 | 0.283 | 0.100 | 0.604 | 0.136 |
| Recipe `<dialog>` open (overlay darkens + sheet) | 0.804 | 0.556 | 0.852 | 0.671 | 0.802 |
| Pop-up calendar sheet anchored | 0.772 | 0.803 | 0.744 | 0.772 | 0.771 |
| Receipt `MF-26-3379` replaces the form | 0.029 | 0.096 | 0.109 | 0.029 | 0.029 |
| Journal portrait page turn (philosophy → ledger) | — | 0.320 | — | — | — (mobile 0.320) |
| Second timer click back to Prep vs original hero | passes (< 0.06 required) on all 8 core runs | | | | |

Receipt determinism: the same request (Giulia Conti · giulia.conti@example.com · 2027-01-23 · 4 guests · Private dining) hashes to **`MF-26-3379`** on every profile, local and live.

Hero frame stats (whole viewport, step 2): local desktop `lumMean 96.1 · lumStd 52.8 · chromaFrac 0.329 · 1,495 colours`; live desktop `96.0 · 52.9 · 0.329 · 1,497`; mobile `101.7 · 57.6 · 0.392 · 1,209`; landscape `91.8 · 49.8 · 0.314 · 1,195`.

### 7.3 Other assertions worth knowing

- `0` console errors, `0` page errors, `0` failed requests, `0` external requests (local); on live, only the CodeSandbox preview-shell noise (its own Inter font + `sse-hooks` + `Open Sandbox` button) is filtered.
- `0px` horizontal overflow on load, in every zoomed view, in both overlays, in both dialogs and after returning to the desk.
- Chrome: 6 controls, all on one row, inside the viewport, all ≥ 44×44 px (also on 390-wide).
- Hover lift: hovering the tin sets `cursor: pointer` and raises it 0.045 world units; leaving settles it back.
- Drag pan: 160 px drag moves the camera within clamp; parallax is neutralised at centre for the Prep comparison.
- Hints: `Saffron Tagliolini · Card 2 of 6 …`, `Black Garlic Focaccia · Card 4 of 6 …`; ArrowUp/Down flip the stack both ways.
- Dialog: 8 ingredients, 5 steps, `Bread` kind chip; Next → Smoked Ricotta Tart (5/6) also flips the tin card to index 4; Previous ×2 → Fermented Plum Crudo (3/6) also sets card 2; Esc closes; Esc again returns to desk with lid shut.
- Calendar: 6 events, 5 reserve buttons (sold-out row has none), 3 press quotes; `Fennel Supper` carries `2027-01-23` + "Fennel Supper — Bologna (23 Jan)" into the reserve notes.
- Form: empty submit → 2 inline errors (`res-name`, `res-email` `aria-invalid=true`); past date `2026-12-01` → date error; `not-an-email` → email error; valid submit → receipt `MF-26-3379`, "Table for 4 · Private dining · Sat 23 Jan 2027", name line, mailto with code in the decoded subject, `Copy request` puts the full request on the clipboard (incl. `Giulia Conti`, code, `Private dining`), `Copy email` copies `table@matteoferretti.example`, Sample menu → `Ash & Citrus` with 6 courses + print button + price line, closes back to the sheet, overlay X rolls the knife roll back up.
- Fallback: `?no3d=1` renders `Chef's recipe counter desk` with 4 sections, 6 recipes, mailto link, > 6 000 chars of text, scrolls, no overflow, zero errors; with WebGL monkey-patched off (no query) the app auto-switches to the same fallback.
- Context loss: `loseContext()` → `ctxLost ≥ 1` → `restoreContext()` → `ctxRestored ≥ 1`, luminance within 18 of the original and < 12 % pixels changed.

### 7.4 Re-running the harness

```sh
cd /workspace/chef-verify
# one phase at a time (each run must finish inside ~5 min because background jobs are reaped)
PHASE=core    CFG_FILTER=desktop MERGE=0 SKIP_EXTRA=1 LOGFILE=/workspace/chef-verify/p.log ./run.sh verify.mjs
PHASE=book    CFG_FILTER=desktop MERGE=1 SKIP_EXTRA=1 ./run.sh verify.mjs
PHASE=journal CFG_FILTER=desktop MERGE=1 SKIP_EXTRA=1 ./run.sh verify.mjs
# … repeated for mobile / landscape / reduced, then:
CFG_FILTER=extras MERGE=1 SKIP_EXTRA=0 ./run.sh verify.mjs
# against the live deploy: prefix URL=https://zy6nc4.csb.app/ TAG=live
```

Notes for whoever re-runs this: headless Chromium here only advances `requestAnimationFrame` while something polls/paints, so the harness uses `waitForFunction(..., { polling: 'raf' })` as its frame pump, waits for `settled && !ctxIsLost` plus ≥ 2 frames, and retries screenshots if a frame was captured during one of the sandbox's periodic software-GL context losses. `preserveDrawingBuffer: true` plus render-on-demand (idle frames skip `renderer.render`) makes canvas captures cheap (~1 s instead of ~8 s).

---

## 8. Project structure

```
templates/desk-chef-matteo-nextjs/
├── README.md                     ← this file (search/typo aliases at the end)
├── package.json                  next 15.5.31 · react 19.1.1 · three 0.170.0 · lucide-react 0.469.0
├── next.config.mjs               output: 'export', trailingSlash, images.unoptimized
├── sandbox.config.json           {"template":"static"}
├── out/                          static export (21 files · index.html · 404 · _next chunks + 2 CSS)
└── app/
    ├── layout.js                 metadata (title/description/keywords/OG/icon data-URI) + viewport
    ├── page.js                   → <ChefDesk />
    ├── fonts.css                 self-hosted WOFF2 data URIs (generated by chef-work/fetch_fonts.py)
    ├── data/content.js           persona, PALETTE, 6 RECIPES, 6 EVENTS, 3 PRESS, JOURNAL, SAMPLE_MENU, RESERVE
    ├── lib/
    │   ├── canvas.js             canvas 2D helpers (rng, grain, fibres, blotches, wrapText, downscale, toTexture)
    │   ├── layout.js             world layout (landscape + portrait), tin/board/journal/knife dimensions, camera frames & overlay anchors
    │   ├── texCounter.js         soapstone, end-grain board, linen towel, hammer map, citrus, crema, jar top, brushed metal
    │   ├── texTin.js             engraved brass lid, felt cavity, 6 card fronts, card back
    │   ├── texTimer.js           enamel dial, knurl, knob cap
    │   ├── texJournal.js         cloth cover, ex-libris endpaper, two-page spread
    │   ├── texKnife.js           roll side, spiral roll end, unrolled mat with knives, tasting ticket
    │   ├── scene.js              builds the whole 3D counter, materials, PMREM environment, lights, hit volumes
    │   ├── stage.js              CounterStage: renderer, springs, picking, gestures, choreography, overlay placement, context-loss recovery
    │   ├── forms.js              fontsReady, copyText, FNV receipt code, isoToText, mailtoFor, requestText
    │   └── audio.js              opt-in Web Audio ticks (timer / card / page)
    ├── components/
    │   ├── ChefDesk.jsx          picks WebGL vs fallback after mount
    │   ├── CounterDesk.jsx       state, stage lifecycle, overlays wiring, window.__chefDebug
    │   ├── Chrome.jsx            pills, Service dial, sound, Back, hint, toast
    │   ├── CalendarPanel.jsx     anchored pop-up calendar & press sheet
    │   ├── ReservePanel.jsx      anchored booking sheet: copy email, sample menu, form validation, receipt, mailto, copy request
    │   ├── RecipeDialog.jsx      recipe <dialog> with prev/next
    │   ├── MenuDialog.jsx        printable sample menu <dialog>
    │   └── AccessibleContent.jsx SrContent (sr-only mirror) + FallbackPage
    └── styles/
        ├── desk.css              tokens, chrome, overlay sheets, calendar, reserve, receipt, container queries, reduced motion
        ├── dialogs.css           recipe + menu dialogs, print stylesheet
        └── fallback.css          .sr-only + the no-WebGL reading page
```

### Build, deploy, photos

```sh
export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"
cd templates/desk-chef-matteo-nextjs && npm run build          # → out/
python3 /workspace/chef-verify/deploy.py                        # → deploy.json (create-only Define API)
DELIVER=desktop /workspace/chef-verify/run.sh deliver-shots.mjs # downloads/desk-chef-live|tin|sheet.png
DELIVER=mobile  /workspace/chef-verify/run.sh deliver-shots.mjs # downloads/desk-chef-mobile.png
```

---

## 9. Content model (where to change things)

All copy lives in `app/data/content.js`:

- `PERSON` — name, role, `table@matteoferretti.example`, `MF-26`, venue.
- `PALETTE` — the six brand colours (also consumed by canvas textures).
- `RECIPES[]` — `id, no, name, kind, accent, season, seasonShort, note, story, prep, serves, course, pairing, ingredients[{q,t}], method[], ferment`. The first five ingredients and the note are printed on the 3D card; everything appears in the `<dialog>`.
- `EVENTS[]` — `iso, day, month, weekday, year, title, city, venue, note, status` (status ∈ `Seats open | Waitlist | Sold out`).
- `PRESS[]` — `quote, source, year`.
- `JOURNAL` — `coverTitle/coverSub/coverVol`, `left{kicker,title,paragraphs[],margin,sign}`, `right{kicker,title,rows[{name,detail,ready,pct}],note}`.
- `SAMPLE_MENU`, `RESERVE` (formats, guest options, blurb), `FALLBACK_NOTE`.

Position/tuning lives in `app/lib/layout.js` (`props.land` / `props.port`, `viewFrame('tin'|'moka'|'journal'|'reserve')`, anchor sizes) and `app/lib/stage.js` (`MOOD` light presets, spring constants, card stack geometry).

---

## 10. Provenance, rights & originality

- 100% original persona, brand, venue names, recipes, events, press quotes, copy and code. "Matteo Ferretti", "Cortile Salumi", "Ash & Citrus", the publications and all dishes are fiction written for this template.
- Designed as **Desk #3** of the 10-different-kinds 3D tactile desk series (after the Mina Park student desk and the Toma Kagawa architect desk) — the shared idea is a top-down tactile desk with anchored overlays; the profession, palette, props, interactions, lighting mood and code are unique to this template. No laptop, no pink folder, no matcha.
- Fonts: Fraunces, Manrope, JetBrains Mono, Caveat — all SIL Open Font License 1.1, subset to `latin` and inlined.
- Icons: lucide-react (ISC). No third-party images, audio, models or textures; everything visual is drawn on `<canvas>` at runtime.
- Did not touch `effects-shelf/`, `component-packs/` or any `scheduled-actions/.../notes.md`; no `.zip` was created.

---

## 11. Search index & typo-tolerant aliases

Primary terms: `Matteo Ferretti`, `chef recipe counter desk`, `template 167`, `desk 167`, `desk #3`, `3D chef desk`, `top-down 3D desk`, `tactile desk`, `recipe index tin`, `brass recipe tin`, `recipe cards that flip on scroll`, `flip card file`, `copper mechanical kitchen timer`, `Prep / Service lighting toggle`, `moka pot`, `espresso cup`, `pop-up calendar`, `press sheet`, `linen pantry journal`, `fermentation ledger`, `fermentation notes`, `knife roll`, `chef tasting ticket`, `private dining booking form`, `reservation form with receipt`, `MF-26`, `soapstone olive-slate`, `end-grain walnut`, `hammered copper`, `fresh basil`, `citrus zest`, `crisp butcher linen`, `Next.js 15 static export`, `React 19`, `Three.js r170`, `lucide-react`, `self-hosted WOFF2`, `procedural canvas textures`, `WebGL fallback`, `prefers-reduced-motion`, `culinary director portfolio`, `pop-up chef portfolio`, `fermentation researcher`, `restaurant pop-up site`, `supper club template`, `tasting menu template`, `recipe portfolio template`, `chef portfolio template`, `food designer portfolio`.

Common misspellings & alternate spellings (all should find this template): `Matteo Fereti`, `Matteo Ferratti`, `Matteo Ferreti`, `Matteo Ferrarri`, `Mattew Ferretti`, `Ferreti chef desk`, `chef recipie counter`, `recipe reciepe tin`, `reciepe cards`, `resturant desk`, `restaurant counter desk 3d`, `cheff desk`, `chef portfoloi`, `kichen timer`, `kitchen timer desk 3d`, `fermentaton journal`, `fermantation notes`, `brass recpie tin`, `copper kichen timer`, `moka pot 3d desk`, `knife role` / `knif roll`, `desck chef`, `3d desks chef`, `chef counter desk templat`, `desk 3d react nextjs`, `chefs recipe desk`, `chef receipe board`, `cooking desk 3D`, `culianry director desk`, `tastng menu cards`, `popup calendar press sheet`, `chef table reservation form`, `recipe card dialog`, `FM-26` (typo of MF-26), `MF26`, `MF 26 receipt`.

Series cross-references (same desk-series mechanics, different profession): `Mina Park 3D Tactile Desk` (#161, student portfolio), `Toma Kagawa Architect's Drafting Desk` (#165, architect), `Matteo Ferretti Chef's Recipe Counter Desk` (#167, chef).

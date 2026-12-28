# Kicks & Crate — Streetwear & Pop-Up Merch Collective

> **CATEGORY TAG: `Business / Streetwear Brand & Pop-Up Collective Portfolio`**
> (also indexed as: business portfolio, brand portfolio, streetwear brand site, merch collective portfolio, pop-up shop template, skate shop template, clothing brand landing page, interactive physics playground, drag-and-drop merch showcase, graffiti shutter site, Vue 3 portfolio template, matter.js demo site, creative agency pop-up portfolio, event collective portfolio)

A real, usable single-page **Business / Streetwear Brand & Pop-Up Collective** portfolio for **Kicks & Crate — Streetwear & Pop-Up Merch Collective** (Warsaw · Rotterdam, six one-night pop-ups and counting). Built with **Vue 3.5 + Vite 5.4 + matter-js 0.20**.

**THE HERO IS A LIVE PHYSICS PLAYGROUND BEHIND A SHUTTER.** A full-screen corrugated steel shutter carries an original hand-authored graffiti mural and a jagged torn peekhole. Through the tear you can see merch bags on the floor inside. Drag to tear the hole wider, scroll, tap the hole, or press **ROLL UP** — the shutter slides up and fourteen hand-drawn merch objects (sneaker box, skate deck, vinyl LP, tote, cap, enamel pin, screenprint zine, cassette, riso print, lookbook, ticket stub, woven patch, holo sticker pack, spray can) drop in and settle into a real rigid-body pile. Drag and throw them, flip **ZERO-G**, **SHAKE** the floor, **RESET** the drop, and tap any object to open its clean **Drop Spec Drawer**. There is **no background-photo + cutout + 6-plate-grid formula** anywhere: zero photographs, zero `<img>` tags, zero external image, font or CDN requests.

| | |
|---|---|
| **Live preview** | **https://zlktrs.csb.app/** (CodeSandbox sandbox id `zlktrs`, static template) |
| **Editor** | https://codesandbox.io/s/zlktrs |
| **Source path** | `templates/kicks-crate-physics-vue/` |
| **Category** | **Business / Streetwear Brand & Pop-Up Collective Portfolio** — a working collective site with a playable drop floor, not a generic landing page |
| **Subject** | Kicks & Crate — streetwear & pop-up merch collective; Stop 07 Lisbon, 13 Feb 2027; six past stops (Warsaw, Rotterdam, Berlin, Seoul, Taipei, Lagos) |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4 · matter-js 0.20 (2D rigid-body engine: mass, friction, restitution, constraints, sleeping, collision events) · hand-authored inline SVG art · zero runtime UI libraries |
| **Palette** | Asphalt `#1B1D21` → `#282B30` · Acid Yellow `#E5F236` · Spray Cyan `#22D3EE` · Stencil Orange `#FF5722` · Sticker White `#F6F6F2` · Ink `#14161A` |
| **Type** | Anton 400 (display) · Space Grotesk 300–700 variable (body/UI) · JetBrains Mono 400–800 variable (labels/telemetry) — self-hosted WOFF2 inlined as data URIs, **zero Google Fonts / CDN requests** |
| **Interactions** | Spray-stencil shutter preloader (~1.1 s, skipped under reduced motion) · corrugated graffiti shutter with torn-peekhole mask (drag to tear, wheel / swipe / tap-hole / ArrowDown / ROLL UP button) · live matter-js drop floor (14 bodies, drag + throw, ZERO-G, SHAKE, RESET) · tilt-angle badge cursor (desktop fine pointers only) · quiet header (wordmark + MENU) with sticker drawer menu · tap / Enter → Drop Spec Drawer with add-to-bag inquiry · pop-up archive + next-stop card · lookbook scroll-snap strip with arrows · wholesale tiers + stockists + ticker · native `<dialog>` Pop-Up Booking / Stockist Inquiry with validation, success receipt and bag flow · two-line footer |
| **Anti-bloat pass** | After the previous 3D wave was called “full of AI slop… too much information”, the hero was stripped to the shutter + floor only: **one tiny bottom strip (`ZERO-G` · `SHAKE` · `RESET`)**, one quiet wordmark top-left, one MENU button top-right. No HUD, no counters, no stats cards, no pill-tag spam, no paragraphs over the floor. Archive / lookbook / wholesale / inquiry sit below the fold. |
| **Verification** | **454 / 454 checks passed · 0 failed** on the **live csb.app URL** (`zlktrs.csb.app`) across `1440×900` desktop (118, incl. 5 gesture-pass checks), `390×844` mobile (106), `844×390` landscape (114) and `1440×900` `prefers-reduced-motion` (116); **454 / 454** on the local production build as well: 0 px horizontal overflow in every state, 0 app console/page errors, **CLS 0.0000** in all four configs, 9 Hover-Delta checks, every button, drag, throw, drawer, dialog field and scroll mechanism clicked and asserted |
| **Screenshots** | `downloads/kicks-crate-physics-live.png` (1440×900 live shutter peekhole showing the tote bag inside) · `downloads/kicks-crate-physics-drawer.png` (1440×900 live, shutter rolled up + `LIVE AT WAREHOUSE 03 — LP` Drop Spec Drawer open) |
| **Build** | `npm install && npm run build` → `dist/` (416 KB total: 269 KB JS incl. matter-js + 140 KB CSS incl. 3 inlined WOFF2 faces, 0 bitmap assets) |

> **Fictional sample content.** Kicks & Crate, every drop, edition count, price, pop-up, attendance figure, stockist shop, venue address and email (`hello@kicksandcrate.example`) is illustrative demo data written for this template. Nothing on the page is a real company, product record or person. Replace the data in `src/data/merch.js`. The booking form is a client-side demo: nothing is sent or stored.

---

## 1. What makes this a usable **Business / Streetwear Brand & Pop-Up Collective** portfolio

A merch collective site has to show the goods, let people pick them up (literally), prove the pop-ups happened, and open a conversation with stockists and hosts. Every section below exists for one of those jobs, and every control is wired and tested.

| # | Section (id) | Job | What is actually inside |
|---|---|---|---|
| 1 | **Shutter + Live Drop Floor** (`#floor`) | The shop window and the merch table | Full-viewport hero. **Closed:** fixed corrugated steel shutter (mural + ribs + grain, masked by a 30-vertex jagged torn hole), brand sticker top-left, `STOP 07 — LISBON · 13 FEB` top-right, one quiet hint line, one **ROLL UP ↑** button. **Open:** 14 SVG merch objects driven by matter-js on an asphalt stage with an acid floor line; bottom strip = `ZERO-G` · `SHAKE` · `RESET`. Nothing else floats over the floor. |
| 2 | **Drop Spec Drawer** | Pick up any object | Opens by tapping/clicking an object without dragging, or Enter/Space on a focused object. Category label, SVG art, item name, one short blurb, six spec rows (EDITION, MATERIALS, SIZING / FIT, AVAILABILITY, STOCKIST CITY, PRICE), `ADD TO BAG INQUIRY` / `RSVP · ADD STUB TO BAG` toggle, `ASK ABOUT THIS DROP →`, demo note. Focus moves to ×, Escape / backdrop / × close, scroll locks and restores. |
| 3 | **Pop-Up Archive** (`#pop-ups`) | Prove the collective exists | Next-stop card (acid yellow): `NEXT STOP · 07 — LISBON`, Cais Annex Warehouse 2, address, `SAT 13 FEB 2027 · 18:00 — 00:00 · Free entry · RSVP for the stub`, one plain facts line (28 stalls · live screenprint 19:00–21:00 · 1,200 cap · 240 stubs left), `RSVP FOR THE STUB →` (opens ticket-stub drawer) and `HOST STOP 08` (pre-filled host inquiry). Poster half with giant `07`, rotating circular `NEXT STOP · LISBON · 13 FEB 2027` ring and the night-only note. Below: six past stops — `06 Warsaw · 2,140`, `05 Rotterdam · 1,680`, `04 Berlin · 2,310`, `03 Seoul · 3,020`, `02 Taipei · 1,450`, `01 Lagos · 980` — dates, venues, attendance, note; total **11,580 through the door**. |
| 4 | **Lookbook Highlights** (`#lookbook`) | Show the looks | Horizontal scroll-snap strip of five original poster plates (`LK-01 Shutter Run · Warsaw`, `LK-02 Night Shift · Berlin`, `LK-03 Stop 06 · Warsaw`, `LK-04 Holo Trade · Taipei`, `LK-05 Dust & Denim · Seoul`), each with SVG art, a one-line caption, hover lift; counter `01 / 05` with previous/next arrows (disabled at the ends). |
| 5 | **Wholesale & Stockists** (`#wholesale`) | Recruit shops and hosts | Three plain tiers: **01 SAMPLE PACK** (`$60 · refunded on your first 24+ order`, 5 pieces, ships in 3 days), **02 STOCK ORDER** (`MOQ 24 units per style · 6 styles minimum`, 50% margin at SRP, 7–10 day lead, 3-day reorders), **03 HOST A DROP** (`Shared stock · no upfront fee`, sale-or-return ×20, we bring the shutter). Each CTA opens the inquiry dialog pre-filled for its job. Stockists: 8 cities (Berlin, Warsaw, Rotterdam, Seoul, Taipei, Lagos, Lisbon, Mexico City) with shop names; slim acid ticker band. |
| 6 | **Pop-Up Booking / Stockist Inquiry `<dialog>`** | Working transaction | Native `<dialog>` modal: 4 type pills (`HOST A POP-UP`, `STOCKIST ORDER`, `COLLAB / PRESS`, `BAG INQUIRY`), bag summary with remove buttons, NAME, EMAIL, CITY, context-aware SPACE field, preferred DATE (host only, min = tomorrow), MESSAGE (10–600 chars, live counter). Validation with `role="alert"` summary, inline errors, `aria-invalid`, focus to first invalid field. Success step: `LOGGED · DEMO` stamp, `KC-26-####` reference, receipt table, “Nothing was sent or stored — demo only”, `SEND ANOTHER INQUIRY` (resets) and `CLOSE`. Escape, backdrop and × all close. |
| 7 | **Footer** | Close cleanly | Exactly **two lines**: line 1 = brand mark + `© 2026 KICKS & CRATE — STREETWEAR & POP-UP COLLECTIVE` + six links (DROP FLOOR, POP-UPS, LOOKBOOK, WHOLESALE, EMAIL, BACK TO TOP ↑); line 2 = colophon (fictional demo · Business / Streetwear & Pop-Up Collective portfolio template · Vue 3.5 + matter-js · Self-hosted WOFF2 · Zero trackers · No CDN). |

Nothing is decorative-only: every button, swatch, arrow, chip pill, pager, drag target and CTA maps to a tested handler.

---

## 2. Hero architecture — corrugated graffiti shutter + live physics drop floor

### 2.1 The shutter intro (`src/components/ShutterIntro.vue`)

| Layer | What it is | Implementation |
|---|---|---|
| **Masked wall** `.shutter__wall` | Concrete shutter + mural + ribs + grain, with the torn hole cut out | CSS two-layer mask: `linear-gradient(#000,#000)` (full) XOR/excluded with `--hole-mask`, a data-URI SVG polygon generated from 30 fixed radii (`RADII`). `-webkit-mask-composite: xor` + standard `mask-composite: exclude`, `mask-size: 100% 100%, var(--hs) var(--hs)`, positioned at `calc(var(--hx) - var(--hs)/2)`. |
| **Corrugation** `.shutter__slats`, `.shutter__ribs`, `.shutter__streaks` | Roller-shutter slat shadows above the mural, rust/cyan spray streaks (screen blend) | `repeating-linear-gradient(180deg, …)` + radial gradients; zero images |
| **Grain** `.shutter__grain` | Concrete noise | Inline `feTurbulence` SVG data URI, `mix-blend-mode: overlay` |
| **Graffiti mural** `.shutter__mural` | Original 1440×900 SVG: giant scrubbed `K&C` ghost tag, sprayed `KICKS` (white with ink offset + paint drips), outlined `& CRATE` (cyan stroke), crown, `STREETWEAR & POP-UP MERCH COLLECTIVE` stencil, `EST. 2019 · K&C` acid sticker, orange crate-face sticker with X eyes, arrows, stars, bolt, `ONE NIGHT ONLY` stamp, `ROLL UP. SET UP. SELL OUT. ROLL OUT.`, checker tape | Hand-authored SVG using Anton / JetBrains Mono `<text>` + paths; `preserveAspectRatio="xMidYMid slice"` crops cleanly at any aspect |
| **Torn metal frame** `.shutter__torn` | Steel lip around the hole + 4 bent-metal petals | SVG ring path built from the same 30 radii (inner `r − 1.4`, outer `r + 7.5`) with `fill-rule: evenodd`, diagonal steel gradient, `drop-shadow`; four flap paths folded inward (`FLAPS` at vertices 3, 10, 17, 24) |
| **Hole depth** `.shutter__hole-shadow` | Inner shadow inside the tear | Inset `box-shadow` on a circle the size of the hole |
| **Chrome** | `K&C` sticker + wordmark (top-left), `STOP 07 — LISBON · 13 FEB` pill with pulse dot (top-right), one hint line `drag the hole · scroll · roll up`, `↑ ROLL UP` button | All decorative chrome is `aria-hidden`; only the button is focusable |

**Four ways to open it (nothing traps the user):**

1. **Drag the hole** — pointer-down anywhere on the shutter (except the button) starts a tear: hole size grows `0.62 × drag distance` clamped to `[max(168, 46% of min viewport), 90% of min viewport]`, centre follows the pointer. Dragging on touch also works; a touch swipe up (`dy < −44`) rolls the shutter up instead.
2. **Scroll** — non-passive `wheel` listener on `window`: `deltaY > 6` calls `preventDefault()` and rolls up; `deltaY < −6` is swallowed while closed so the page never scrolls under the shutter. After opening, `html.is-locked` (`overflow: hidden` with `scrollbar-gutter: stable` → no CLS) is removed.
3. **Tap the hole / press ROLL UP** — a tap inside the hole (no drag) rolls up; the acid **ROLL UP ↑** sticker button is always visible at bottom-centre (bottom-safe-area aware) and is a real `<button>`.
4. **Keyboard** — `ArrowDown` / `PageDown` roll up while closed; the button is in normal tab order.

**Roll-up:** `.shutter.is-rolling` transitions `translateY(-104%)` over 0.68 s with a steel roller tube travelling on its bottom edge; at the same time `DropFloor.drop()` re-seats all 14 bodies in tidy shelf rows and lets gravity pull them into the pile. After 700 ms (instant under reduced motion) the shutter is removed from the DOM, scroll unlocks, and focus moves to `#floor-zerog`. Under `prefers-reduced-motion` the preloader is never mounted, all transitions/animations collapse to ~0 s via a global rule, the badge cursor is disabled, and ticker/ring/jolt animations are neutralised.

### 2.2 Live physics drop floor (`src/physics/floor.js`, `src/components/DropFloor.vue`)

**Engine:** matter-js 0.20 — `Engine.create({ gravity: { y: 1, scale: 0.0016 }, enableSleeping: true })`, `positionIterations 8`, `velocityIterations 6`, `constraintIterations 3`. Fixed-step loop: `requestAnimationFrame` accumulates real `dt` and runs up to 3 × `Engine.update(engine, 1000/60)` per frame.

**Rendering model:** each of the 14 objects is a real DOM element (`.merch[data-merch]`, `role="button"`, `tabindex="0"`, `aria-label="<name> — <edition>. Open drop spec."`) containing a hand-authored inline SVG (`MerchArt.vue`). The physics loop writes one GPU-friendly property per frame: `transform: translate3d(x − w/2, y − h/2, 0) rotate(angle)`. Elements are `pointer-events: none`; the stage hit-tests bodies itself (topmost first, +7 px tolerance for touch).

**World:** scaled to the stage rectangle — `scale = clamp(W / 1150, 0.6, 1.24)` so the same 14 objects fit a 390 px phone (scale 0.6) and a 1440 desktop (scale 1.24). Static bodies: floor + left/right walls (600 px thick, restitution 0.42, friction 0.9) and a thin ceiling 50 px above the top edge that only has a collision mask in zero-G, so merch can be dropped in from above the stage under normal gravity. Spawn shelves (`slotPositions`) pack items into non-overlapping rows near the top of the stage (or above it on short stages), so the drop has no solver pop and settles in ~1–1.5 s.

**The 14 bodies (`src/data/merch.js`):**

| # | id | Name | Family | Shape | Base w×h (px) | Chamfer | Density | Restitution | Friction | FrictionAir | Edition · Price |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `sneaker-box` | CRATE HI-TOP BOX | drops | rect | 168×116 | 8 | 0.0016 | 0.22 | 0.62 | 0.008 | 300 pairs · $148 |
| 2 | `skate-deck` | SHUTTER DECK 8.25 | drops | rect | 80×206 | 36 | 0.0014 | 0.18 | 0.50 | 0.007 | 80 · $72 |
| 3 | `vinyl-lp` | LIVE AT WAREHOUSE 03 — LP | drops | circle | 158×158 | — | 0.0018 | 0.32 | 0.40 | 0.006 | 200 · $28 |
| 4 | `tote-bag` | NIGHT-SHIFT TOTE | drops | rect | 144×164 | 10 | 0.0010 | 0.10 | 0.70 | 0.012 | 150 · $34 |
| 5 | `cap-badge` | K&C 5-PANEL CAP | drops | rect | 140×112 | 22 | 0.0009 | 0.18 | 0.70 | 0.010 | 120 · $38 |
| 6 | `enamel-pin` | OPEN-SIGN PIN | drops | circle | 92×92 | — | 0.0012 | 0.34 | 0.45 | 0.006 | 100 · $12 |
| 7 | `screenprint-zine` | SHUTTER ZINE NO. 4 | zines | rect | 124×168 | 4 | 0.0008 | 0.10 | 0.72 | 0.016 | 400 · $9 |
| 8 | `cassette-tape` | HISS MIX VOL. 2 | zines | rect | 168×108 | 8 | 0.0011 | 0.20 | 0.60 | 0.012 | 60 · $11 |
| 9 | `riso-print` | ALLEY CATS — RISO A3 | zines | rect | 136×176 | 3 | 0.0007 | 0.08 | 0.75 | 0.020 | 50 signed · $24 |
| 10 | `lookbook-zine` | DUST & DENIM LOOKBOOK | zines | rect | 128×172 | 4 | 0.0009 | 0.10 | 0.72 | 0.016 | 250 · $18 |
| 11 | `ticket-stub` | POP-UP TICKET STUB | popups | rect | 196×86 | 6 | 0.0007 | 0.14 | 0.65 | 0.020 | 500 numbered · $0 RSVP |
| 12 | `woven-patch` | STOP 06 PATCH | popups | rect | 142×104 | 14 | 0.0007 | 0.10 | 0.78 | 0.020 | 200 · $7 |
| 13 | `sticker-pack` | HOLO STICKER PACK | popups | rect | 128×166 | 8 | 0.0005 | 0.10 | 0.66 | 0.024 | 12-pack · 500 · $8 |
| 14 | `spray-can` | CHALK LINE SPRAY | popups | rect | 68×178 | 12 | 0.0013 | 0.20 | 0.55 | 0.010 | 90 · $16 |

**Mechanics implemented:**

- **Drag** — pointer-down hit-tests the topmost non-muted body at the pointer; a `Constraint` (stiffness 0.16, damping 0.14, `length: 0`) attaches the grabbed local point to the pointer, so the object swings and tilts around your grip and collides while held (`setPointerCapture`, `touch-action: none` on the stage).
- **Throw** — pointer-up computes velocity from the tail of the pointer trail (last ~110 ms, `px/ms × 16.667 × 0.9`, capped at 34 px/step) and adds a little angular kick scaled by horizontal speed.
- **Tap = open** — a press that moves < 6 px and lasts < 600 ms never opens a drag; it calls `activate(id)` → Drop Spec Drawer. Dragging never opens the drawer (asserted).
- **ZERO-G** — toggles `engine.gravity.y` 1 ↔ 0, swaps `frictionAir` to 0.0035, switches the ceiling mask on, and gives every body a small upward drift + spin. Toggling back restores gravity and each item's own `frictionAir`.
- **SHAKE** — adds a random impulse to every body (`vx ±7, vy −4…−16`, spin ±0.18) and plays a 0.42 s stage jolt (transform keyframes; disabled under reduced motion).
- **RESET** — re-seats all 14 bodies in their spawn shelves and drops them again (and turns gravity back on if zero-G was active).
- **Family filter (API only)** — `collisionFilter` categories allow muting `drops` / `zines` / `popups` via `window.__kicksCrate` (`setFilter('zines')`), which dims non-matching bodies and disables their collisions with live items. **No filter chips are shown in the UI** — the chips from the first draft were cut in the anti-bloat pass (see §11 change log).
- **Collision telemetry** — `Events.on(engine, 'collisionStart')` counts pairs (exposed for verification; not shown on screen).
- **Sleeping** — `enableSleeping` lets settled bodies sleep; every interaction wakes them.
- **Resize** — `ResizeObserver` (debounced 140 ms) rebuilds the world, preserving normalised positions and the zero-G state.

**Runtime API — `window.__kicksCrate`** (used by the harness and handy for remixing):

```js
window.__kicksCrate.state            // { loading, shutterRolling, shutterGone, hole, floor, drawerOpen, drawerItem, bag, dialogOpen, dialogType, hoverId, dragging, reducedMotion }
window.__kicksCrate.rollUp()         // same as ROLL UP
window.__kicksCrate.toggleGravity()  // or setGravity(true|false) — returns gravityOn
window.__kicksCrate.shake()          // SHAKE
window.__kicksCrate.reset()          // RESET
window.__kicksCrate.drop()           // re-drop without counting a RESET click
window.__kicksCrate.getBodies()      // [{ id, category, x, y, vx, vy, speed, angle, w, h, sleeping, muted }]
window.__kicksCrate.getSummary()     // { count, visible, moving, gravityOn, gravityY, filter, shakeCount, dropCount, dragCount, tapCount, collisions, W, H, scale, … }
window.__kicksCrate.hitAt(x, y)      // id of the topmost body at stage-local (x, y)
window.__kicksCrate.growHole(px)     // tear the peekhole programmatically
window.__kicksCrate.openItem(id) / closeDrawer() / toggleBag(id) / removeBag(id)
window.__kicksCrate.openInquiry({ type }) / closeInquiry()
window.__kicksCrate.setFilter('all' | 'drops' | 'zines' | 'popups')
```

---

## 3. Ultra-lean chrome (anti-bloat pass)

The user's correction after the previous 3D wave (“Full of AI slops buttons, number too much informations lack of understanding:(”) was applied as a hard rule for the top of the page:

| Surface | What is on screen now | What was deliberately removed |
|---|---|---|
| **Shutter (closed hero)** | Brand sticker, one stop pill, a single hint line, the `↑ ROLL UP` pill | — |
| **Open hero** | Wordmark sticker (top-left), `MENU` pill (top-right), the 14 objects, a 6 px acid floor line, one tiny bottom strip: `ZERO-G · SHAKE · RESET` | The giant wordmark masthead, eyebrow lines, HUD telemetry (`G 1.00 · bodies · hits · moving`), the how-to tip, the filter chips + counts, the changing counter badges on buttons, decorative cards/paragraphs over the floor |
| **Header** | `K&C KICKS & CRATE` sticker + `MENU` pill (with a tiny bag count badge only when the bag is not empty) | The 4-link sticker-strip nav, the permanent BAG pill, the permanent BOOK A POP-UP button, the hamburger — all of that moved **inside** the menu drawer, which opens: 4 big links (`01 DROP FLOOR … 04 WHOLESALE`), `BOOK A POP-UP`, `BAG INQUIRY n`, `NEXT STOP — LISBON · 13 FEB 2027` |
| **Below the fold** | Archive → lookbook strip → wholesale → ticker → footer, each with one heading, one short lede, the real content and one primary action | Tier “facts” pill lists, stockist chips (now a quiet inline list), tag pills in the drawer (now only the six spec rows), the second drawer button (now a small underlined text link) |

The user asked to keep the playground “bold, tactile, and effortless — never crowded”. The live screenshot was inspected against that bar and the hero was stripped twice more: the hole now opens over the merch pile (centre at 63% viewport height) so the tear reveals the white tote bag, the cursor angle readout only appears while the badge is actually tilting, and the whole `stage__decal` wordmark is a 7%-opacity hairline outline.

**Tilt-angle badge cursor (`TiltCursor.vue`):** desktop fine-pointer only, disabled under reduced motion and on touch. A 60 px acid sticker badge follows the pointer with lerp (`0.26`) and a lagging ring (`0.12`); its rotation and skew follow smoothed pointer velocity (`±30°` rotate, `±14°` skew), and a tiny mono readout shows `TILT +14°` only while tilting. The label and colour switch by context: `K&C` at rest → cyan `GO` over any link/button → white `OPEN` over a merch object → orange `DROP` while dragging an object. Native cursor is hidden (`html.tilt-cursor-on`) only while the badge is active.

**Preloader (`Preloader.vue`):** full-screen shutter slats with the stencil **KICKS** (clip-path sweep) + acid **&** (pop) + outlined cyan **CRATE** (delayed sweep), `STENCIL 01 · SPRAYING` tag, 0→100% bar and `ROLLING UP THE SHUTTER` meta; finishes in ~0.9 s + 180 ms hold, then App removes it. Never mounted under `prefers-reduced-motion`.

---

## 4. Drop Spec Drawer & bag flow (`DropDrawer.vue`, `App.vue`, `InquiryDialog.vue`)

- Opens on tap/click of an object (no drag) or `Enter`/`Space` on a focused object. `role="dialog"`, `aria-modal="true"`, labelled by the item name; focus moves to the close button, `Escape`, backdrop click and × close it; scroll is locked while open and the previous focus is restored.
- Desktop: 440 px side sheet sliding from the right with a `box-shadow: -12px 0 0 var(--accent)` strip; mobile (≤ 560 px): bottom sheet (`min(90svh, 760px)`, rounded top) sliding up.
- Content: art panel on asphalt with the item's accent category stamp, name in Anton, one blurb, six spec rows, primary button (`ADD TO BAG INQUIRY` or `RSVP · ADD STUB TO BAG`, toggling to `IN BAG ✓ — TAP TO REMOVE`), `ASK ABOUT THIS DROP →` (closes the drawer, opens the inquiry dialog as `STOCKIST ORDER` with “Hi Kicks & Crate — a question about <item>: ” pre-filled), and the demo note.
- **Bag:** `bag` is an array of item ids held in `App.vue`. The header `MENU` pill shows a small count badge when the bag has items; the menu drawer and the inquiry dialog both list the bag (the dialog lets you remove items). Submitting a bag/any inquiry emits `sent`, which clears the bag after the receipt has been captured.
- **Inquiry `<dialog>` (`InquiryDialog.vue`):** see §1 row 6. Implementation notes: native `showModal()`, `@cancel.prevent` for Escape, backdrop click when `event.target === dialog`, stale native `close` events are ignored if the dialog was reopened (`el.open` guard), `min` date is computed locally as tomorrow, error summary `role="alert"`, first invalid field focused, receipt fields hidden when empty (space/date/bag).

---

## 5. Palette & typography tokens

```css
:root {
  --bg: #1b1d21;        /* asphalt 900 — page base (60%) */
  --bg-2: #22252a;      /* asphalt 800 — panels */
  --bg-3: #282b30;      /* asphalt 700 — cards/hover */
  --bg-4: #2e3238;
  --ink: #14161a;       /* keylines, text on acid/paper */
  --paper: #f6f6f2;     /* sticker white — type + panels (30%) */
  --acid: #e5f236;      /* acid yellow — primary CTA + floor line (10%) */
  --cyan: #22d3ee;      /* spray cyan — links, focus, accents */
  --orange: #ff5722;    /* stencil orange — stamps, alerts, hover */
  --muted: #a3a9b2;     /* secondary text */
  --line: rgba(246,246,242,.14);
  --line-2: rgba(246,246,242,.3);
  --font-display: 'Anton', 'Arial Narrow', Impact, sans-serif;
  --font-body: 'Space Grotesk', 'Segoe UI', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
  --gutter: clamp(18px, 4vw, 56px);
}
```

Colour story: a cool concrete neutral field (asphalt, slightly blue-grey — not pure black, not warm cream) carrying one acid-yellow 60-30-10 accent for primary actions and the floor line; cyan marks interactive/focus; orange is the stamp/alert/sticker colour; sticker white is the type and paper. Display type is Anton (tall condensed poster face) for wordmark, headings and object names; Space Grotesk for reading copy; JetBrains Mono for every label, spec row, edition stamp and telemetry string. All three faces are self-hosted WOFF2 (Anton 400, Space Grotesk wght 300–700 variable, JetBrains Mono wght 400–800 variable) inlined as data URIs in `src/assets/fonts.css` (95 KB, generated by `kicks-crate-verify/build_fonts.py`), `font-display: block`, pre-decoded via `document.fonts.load()` before mount → **CLS 0.0000**.

SVG art colours reuse only the palette (+ a few tints: `#f0fb61` acid hover, `#5be3f5` cyan hover, `#0b7285` cyan-on-paper, `#c2370c` error, `#fff5f1` error field, `#565c65/#2f3339` steel tube, `#b93f18` cassette wedge, `#3c424b/#606670/#6a707a` greys on paper).

---

## 6. Architecture & file map

```
templates/kicks-crate-physics-vue/
├── index.html                   meta, SVG favicon (data URI), noscript fallback
├── package.json                 vue 3.5.13 · matter-js 0.20.0 · vite 5.4.21 · @vitejs/plugin-vue 5.2.4
├── vite.config.js               base './' · cssCodeSplit false · assetsInlineLimit 4 MB (fonts inline)
├── sandbox.config.json          {"template":"static"}  ← required for the CodeSandbox Define API
├── src/
│   ├── main.js                  imports, v-reveal directive (IntersectionObserver, opacity/transform only), font-ready boot
│   ├── App.vue                  state orchestration: preloader, shutter, floor api, drawer, bag, inquiry, window.__kicksCrate
│   ├── assets/fonts.css         3 self-hosted WOFF2 faces as data URIs (generated)
│   ├── data/merch.js            BRAND, FILTERS, 14 ITEMS (+specs), NEXT_STOP, ARCHIVE, LOOKBOOK, WHOLESALE, STOCKISTS, TICKER
│   ├── physics/floor.js         matter-js world, bodies, drag/throw, zero-G, shake, drop/reset, filter API, getSummary/getBodies
│   ├── components/
│   │   ├── Preloader.vue        spray-stencil shutter preloader
│   │   ├── ShutterIntro.vue     masked shutter + 30-vertex torn peekhole + drag/wheel/tap/keyboard roll-up
│   │   ├── SiteHeader.vue       brand sticker + MENU pill + slide-in menu drawer
│   │   ├── DropFloor.vue        full-viewport stage, 14 merch buttons, ZERO-G · SHAKE · RESET strip
│   │   ├── MerchArt.vue         14 hand-drawn SVG merch illustrations
│   │   ├── DropDrawer.vue       Drop Spec Drawer (desktop side / mobile bottom sheet)
│   │   ├── PopUpArchive.vue     next-stop card (Stop 07 Lisbon) + 6-stop archive table
│   │   ├── LookArt.vue          5 original lookbook poster SVGs
│   │   ├── LookbookStrip.vue    scroll-snap strip + arrows + counter
│   │   ├── WholesaleSection.vue 3 tiers + 8 stockists + ticker
│   │   ├── InquiryDialog.vue    native <dialog> booking / stockist inquiry
│   │   ├── SiteFooter.vue       two-line footer
│   │   └── TiltCursor.vue       tilt-angle badge cursor (fine pointers, motion allowed)
│   └── styles/                  base.css (tokens/reset/buttons/reveal/cursor) · header.css · preloader.css · shutter.css · floor.css · sections.css · overlays.css
├── dist/                        production build (index.html + assets/index-*.js + assets/style-*.css)
└── README.md
```

**Design tokens:** border radii 10–22 px; buttons 999 px pills with 2–3 px ink keylines and hard offset shadows (`0 5px 0 rgba(0,0,0,.55)`); focus-visible = 3 px cyan outline offset 3 px; section rhythm `clamp(64px, 9vw, 132px)`; card gutter `var(--gutter)`; every section max-width 1400 px.

**Accessibility:** skip link (“Skip to the drop floor”), landmarks (`header`, `main`, `footer`, `nav`, `section` with `aria-labelledby`), `role="toolbar"` on the control strip, `aria-roledescription="physics playground"` on the stage, each object is a keyboard-focusable `role="button"` with `aria-pressed`, drawer/dialog/menu are modal with focus management, Escape closes all three, `aria-live` on the lookbook counter, form labels + `aria-describedby` + `role="alert"`, `prefers-reduced-motion` respected globally, `prefers-reduced-motion` users can still use every control (physics still responds to their clicks; animations are neutralised).

---

## 7. Verification

**Harness:** `kicks-crate-verify/verify.mjs` (Playwright, headless Chromium). Chunked per config to survive the 4 GB container; merged with `merge.mjs`.

```sh
cd /workspace/kicks-crate-verify
CFG_FILTER=desktop   ./run.sh verify.mjs                       # local dist → verify-local-desktop.json  (+ gesture pass)
CFG_FILTER=mobile    ./run.sh verify.mjs
CFG_FILTER=landscape ./run.sh verify.mjs
CFG_FILTER=reduced   ./run.sh verify.mjs
TAG=local node merge.mjs                                       # → verify-local.json

URL=https://zlktrs.csb.app/ TAG=live CFG_FILTER=desktop ./run.sh verify.mjs   # same four against the live URL
URL=https://zlktrs.csb.app/ TAG=live CFG_FILTER=mobile ./run.sh verify.mjs
URL=https://zlktrs.csb.app/ TAG=live CFG_FILTER=landscape ./run.sh verify.mjs
URL=https://zlktrs.csb.app/ TAG=live CFG_FILTER=reduced ./run.sh verify.mjs
TAG=live node merge.mjs
python3 deploy.py && ./run.sh live-shots.mjs                   # redeploy + the two deliverable screenshots
```

**Results — live `https://zlktrs.csb.app/` (final build, 2026-12-23):**

| Config | Checks | Passed | Failed | 0 px overflow states | Errors |
|---|---|---|---|---|---|
| desktop 1440×900 (incl. 5 gesture-pass checks) | 118 | 118 | 0 | 7 | 0 |
| mobile 390×844 (touch) | 106 | 106 | 0 | 7 | 0 |
| landscape 844×390 | 114 | 114 | 0 | 7 | 0 |
| reduced-motion 1440×900 | 116 | 116 | 0 | 7 | 0 |
| **Total** | **454** | **454** | **0** | — | **0** |

The same harness passes **454 / 454** on the local production build (`verify-local.json`). CLS measured on the live URL through a full interaction + scroll flow (`kicks-crate-verify/clsprobe.mjs`): **desktop 0.0000 · mobile 0.0000 · landscape 0.0000 · reduced 0.0000** (max single entry 0.0000).

**What the 454 checks cover (per config unless noted):**

- Boot: HTTP 200 (csb preview gate 400 tolerated once passed), 14 bodies live, floor scale in range, fonts loaded, preloader shown→removed (never shown under reduced motion), reduced-motion transition neutralised, no badge cursor under reduced motion.
- Shutter: covers viewport, exactly one button (`ROLL UP`), mural + torn frame SVGs, 2-layer mask composite (`xor`/`exclude` + data-URI polygon), header is exactly brand + MENU (no nav strip / bag / book / burger), peekhole starts centred over the pile within clamps, 0 px overflow.
- Tear: drag widens hole (`hs` grows > 24 px, centre follows, `tearCount` 1), stays clamped, does not roll up.
- Roll-up paths: wheel triggers rolling & does not scroll page (desktop, reduced); button click triggers rolling (mobile, landscape); reduced-motion removes shutter within 140 ms; shutter removed from DOM, scroll unlocked, `dropCount ≥ 1`, focus lands on `#floor-zerog`. Gesture pass (fresh desktop pages): wheel-up ignored, tap-the-hole rolls up, `ArrowDown` rolls up.
- Floor: full viewport, 14 merch elements each with SVG and > 24 px size, inside stage bounds, physics transform applied, families 6/4/4, strip is exactly `ZERO-G|SHAKE|RESET`, zero HUD/chips/counters/copy in stage or section, collisions registered, ≥ 9 bodies resting low.
- Physics: ZERO-G toggles gravity 0.00 and floats ≥ 5 bodies upward, keeps them inside the stage; toggling back gives 1.00 g and everything falls; SHAKE increments state, raises total speed, stage jolt class toggles (not under reduced motion); RESET increments drop count, relocates bodies (sum of deltas > 120 px) and they resettle; drag moves a topmost body with real inertia (dragCount +1, tapCount unchanged, drawer stays closed, moved > 46 px, keeps flying/moving after release).
- Drop Spec Drawer: tap opens the right item, 6 spec rows in exact order, modal semantics, paper background, inside viewport, focus moved in, 0 px overflow; add-to-bag toggles and updates label; Escape closes & unlocks scroll; MENU badge shows `1`; `Enter` on a focused object opens it; close button works; ASK ABOUT THIS DROP opens a pre-filled stockist inquiry and Escape closes it.
- Menu: 4 links (`01 DROP FLOOR ↘` … `04 WHOLESALE ↘`), panel fits viewport, actions present (`BOOK A POP-UP`, `BAG INQUIRY 1`), first link focused, scroll locked, 0 px overflow; Escape closes and returns focus; clicking WHOLESALE scrolls the section to the top and closes the menu.
- Sections: 3 wholesale tiers in order, 8 stockists, ≥ 12 ticker items; tier 03 → host dialog, tier 01 → stockist dialog pre-filled “sample pack”; lookbook 5 plates with SVGs, counter `01 / 05`, prev disabled at start, next → `02 / 05` with `scrollLeft > 100`, prev back to `01 / 05`; archive next stop `LISBON` + `13 FEB 2027`, 6 rows, attendance sum 11,580, heading carries 11,580; RSVP → ticket-stub drawer; HOST STOP 08 → pre-filled host dialog; footer exactly two children with 6 links and `Fictional demo` colophon.
- Inquiry dialog: opens natively with 4 radios; empty submit → 5 inline errors, `role="alert"`, `aria-invalid`, focus NAME; invalid email + short message → 2 errors, focus EMAIL; COLLAB / PRESS hides date, makes space optional; HOST A POP-UP shows date with `min` = tomorrow; valid submit → `KC-26-####` reference, `LOGGED · DEMO`, receipt rows (type, name, city, date, reply-to), demo-only note, focus on the first success button; SEND ANOTHER resets; backdrop click closes; bag inquiry lists the item, removes it via ×, valid bag submit shows the bag on the receipt and clears the bag; CLOSE closes; Escape closes.
- Hover-Delta (desktop, landscape, reduced — 9 per non-touch config): `ROLL UP` background, `#floor-shake` colour, `.brand` transform, `.menu-btn` colour, `.menu__link` padding-left, `.look` → `.look__plate` transform, `.archive__row` background, `.tier` transform.
- Zero-CLS (< 0.05), 0 app console/page errors, zero external asset requests (only the page host; `codesandbox.io` allowed for the static host's own preview chrome on live).

**Screenshots (captured from the live URL, host chrome hidden, cursor parked off-canvas):**
- `downloads/kicks-crate-physics-live.png` — 1440×900, shutter closed, torn peekhole revealing the white Night-Shift Tote through the tear, `↑ ROLL UP` ready.
- `downloads/kicks-crate-physics-drawer.png` — 1440×900, shutter rolled up, merch pile settled on the floor behind a frosted backdrop, `LIVE AT WAREHOUSE 03 — LP` Drop Spec Drawer open with all six spec rows and the `ADD TO BAG INQUIRY` action.

---

## 8. 5-minute cross-profession remix guide

Everything that is “Kicks & Crate” lives in `src/data/merch.js` + two SVG components (`MerchArt.vue`, `LookArt.vue`) + the shutter mural in `ShutterIntro.vue` + section copy in `PopUpArchive.vue` / `WholesaleSection.vue`. The physics, shutter mechanism, drawer, dialog and menu are generic.

| Remix | Swap in `merch.js` | Swap art | Rename / copy |
|---|---|---|---|
| **Skate shop** | Decks (3 shapes), wheels, bearings, wax, shop tee, griptape roll, VHS part, zine | `skate-deck` becomes the hero object; add a wheel (circle) and bearing (small circle) | “DROP FLOOR” → “THE DECK WALL”; archive → “CONTESTS & DEMO DAYS” |
| **Indie record label** | 12"s (circles), 7" (circle), cassette, CD, screenprint poster, tote, slipmat | `vinyl-lp`, `cassette-tape`, `riso-print` already fit; add a slipmat circle | “drops” → “RELEASES”; wholesale → “DISTRO / ONE-STOP”; archive → “SHOWCASES” |
| **Ceramics pop-up** | Mugs (rect chamfer 30), plates (circle), bowl, vase (tall rect), trinket, glaze card, studio zine | Recolour to clay/ash palette; mugs at higher density (0.0025) and lower restitution (0.05) feel right | “STOCK IT OR HOST IT” → “WHOLESALE & MARKETS”; ticket stub → “MARKET MAP” |
| **Zine fair / bookstore** | 5 zines (rect), tote (soft, friction 0.8), enamel pin, bookmark (thin rect), print (A3), sticker pack | `screenprint-zine`, `riso-print`, `lookbook-zine`, `tote-bag`, `enamel-pin` already in place | Archive → “FAIRS”; Lookbook → “COVERS”; Wholesale → “CONSIGNMENT TERMS” |
| **Tattoo flash collective** | Flash sheets (rect), sticker sheet, enamel pin, printed book, aftercare balm (small rect), cap, ticket stub | Reuse `riso-print`, `sticker-pack`, `ticket-stub`; draw flash sheets as 2-colour sheets | “POP-UP” → “FLASH NIGHT”; “HOST A DROP” → “GUEST SPOT”; drawer action → “BOOK THIS FLASH” |
| **Coffee roaster drops** | 250 g bags (rect), 1 kg (tall rect), tin (circle-ish), brew zine, sticker, enamel pin, cap, ticket to cupping | Swap art to pouches/tins; raise restitution to 0.15 for pouches | “drops” → “ROASTS”; archive → “MARKET STALLS”; wholesale → “CAFÉ WHOLESALE” |
| **Photography print shop** | Prints A4/A3 (rect), photo book, zine, tote, sticker, cassette mixtape, ticket | `riso-print`/`lookbook-zine` shapes fit prints | “LOOKBOOK” stays; wholesale → “GALLERY & STOCKISTS”; drawer → “PRINT SPEC” |

Fast checklist for any remix: (1) edit `BRAND`, `ITEMS` (14 entries keeps the grid & tests happy), `NEXT_STOP`, `ARCHIVE` (6 rows), `LOOKBOOK` (5), `WHOLESALE` (3), `STOCKISTS` (8), `TICKER`; (2) redraw `MerchArt.vue` SVGs at each item's aspect ratio; (3) re-letter the mural `<text>` in `ShutterIntro.vue` and the footer/colophon; (4) `npm run build`; (5) re-run `CFG_FILTER=desktop ./run.sh verify.mjs` and fix the handful of copy-specific assertions (the 11,580 total, “LISBON”, tier names) in `verify.mjs`.

---

## 9. Search keywords & typo aliases

**Primary keywords:** Kicks and Crate, Kicks & Crate, streetwear brand portfolio, streetwear and pop-up merch collective, pop-up shop portfolio, business portfolio template, brand collective website, merch drop floor, interactive physics playground, matter.js playground, rigid-body physics website, drag and drop merch showcase, draggable objects website, throwable objects page, corrugated roller shutter intro, graffiti shutter, shutter peekhole, torn hole reveal, spray paint stencil preloader, drop spec drawer, product spec drawer, add to bag inquiry, pop-up booking form, stockist wholesale inquiry, vendor inquiry dialog, lookbook highlights strip, pop-up archive, event archive list, sticker-pack hero cursor, tilt badge cursor, sticker navbar, Vue 3 portfolio, Vue 3.5 + Vite template, matter-js demo, custom physics engine, zero-g gravity toggle, shake floor, reshuffle physics, accessible dialog, zero CLS template, no CDN self-hosted fonts, anti-slop minimalist hero, full-screen interactive hero.

**Era / genre:** modern streetwear, urban street culture, graffiti / spray-paint zine aesthetic, sticker-bomb, Y2K-adjacent print poster, indie brand drop culture, DTC merch brand, festival collective.

**Stack:** Vue 3.5 SFC `<script setup>`, Vite 5.4, matter-js 0.20, Matter.Engine, Matter.Bodies, Matter.Constraint, Matter.Events collisionStart, enableSleeping, Allen-style gravity scale, GSAP-free animation (CSS + rAF), IntersectionObserver reveal, ResizeObserver, Pointer Events + setPointerCapture, CSS mask-composite exclude/xor, inline SVG art, `dialog.showModal()`, Teleport + Vue Transition, self-hosted WOFF2 data URIs, CodeSandbox Define API static deploy, Playwright verification.

**Typo aliases (so site search still finds this):** tiltoootilt, tiltootilt, tilto tilt, tote.co.jp, graffiti shuttter, shuttter graffiti, graveeti shutter, shuttre shutter, peephole shutter, peek hole, torn peek hole, physiscs playground, fisics playground, physics playgound, matterjs, matter js, mater-js, mater.js, vue3 portfolio, vue js templete, vue template, vue3 template, vite vue templete, streetwear portofolio, street wear portofolio, streetwear templete, merch colective, popup collective, pop up collective, popup portofolio, drag and drop, drag-drop, dragable objects, draggable merch, throw objects, rigid body physics, 2d physics engine, zero g toggle, zero-g, zerog, gravity toggle, shake floor, reshuffle objects, drop drawer, spec drawer, spce drawer, sticker cursor, tilt cursor, custom cursur, stendom preloader, spray paint loader, stencil loader, shutter loader, sticker navbar, sticker nav bar, sticker header, vue dialog, native dialog form, book a popup form, host a pop up, wholesale inquiry form, stockist inquiry, add to bag, add to cart demo, rsvp ticket stub, lookbook strip, pop up archive, event archive, zero cls, zero clS, 0px overflow, hover delta, prefers reduced motion.

---

## 10. Credits, licences & demo disclaimer

- **Fonts:** Anton (Vernon Adams, SIL OFL 1.1) · Space Grotesk (Florian Karsten, SIL OFL 1.1) · JetBrains Mono (JetBrains, SIL OFL 1.1) — self-hosted WOFF2 subsets inlined as data URIs.
- **Physics:** matter-js 0.20.0 (MIT, Liam Brummitt).
- **Framework:** Vue 3.5.13 (MIT) · Vite 5.4.21 (MIT) · @vitejs/plugin-vue (MIT).
- **Artwork:** all SVG murals, merch illustrations and lookbook plates are original and authored for this template; no third-party imagery, no reference-site names/logos/text (the `tiltoootilt` reference was used only as inspiration for the “graffiti shutter + peekhole + playful physics” interaction pattern).
- **Copy:** written for this template in plain streetwear voice following the workspace `tools/design-skills/humanizer/SKILL.md` standard.
- **Demo data:** Kicks & Crate, every product, edition count, price, pop-up date, venue, attendance number, stockist shop, email and the booking form receipt are fictional. Nothing is sent, stored, charged or reserved anywhere.
- **Change log:** 2026-12-23 — initial build (Vue 3.5 + matter-js); anti-bloat steering pass applied before delivery: hero stripped to shutter + floor + `ZERO-G · SHAKE · RESET` strip, header reduced to wordmark + `MENU`, filter chips/counters/HUD/tips removed from the hero (family filter kept API-only), archive/lookbook/wholesale/inquiry moved clearly below the fold, tier facts pills and drawer tag pills removed, peekhole centred over the merch pile, stale native-dialog `close` race fixed, drawer tightened to fit 1440×900 without internal scroll.

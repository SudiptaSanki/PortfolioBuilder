# Kurokawa Noodle House v2 · 麺処 黒川 — Business / Culinary Studio Portfolio (Svelte 5, anti-slop rebuild)

> **CATEGORY TAG: `Business / Culinary Studio Portfolio`**
> (also indexed as: restaurant portfolio, ramen shop website, noodle house site, culinary studio portfolio, café & eatery template, food & beverage business site, hospitality one-pager, Japanese restaurant template, menu showcase site, reservation template, small-business restaurant site, cinematic food website, anti-slop v2 template)

**v2 supersedes `templates/kurokawa-ramen-svelte/`.** This is the 2026-12-24 zero-AI-slop, humanized polish rebuild of Kurokawa Noodle House. The v1 folder remains untouched for reference. Everything that already worked in v1 is kept: the 60-frame scroll-scrubbed WebP hero, the hover-expanding accordion menu (vertical tap accordion on mobile), the 3D flip craft cards, the story with word-by-word statement, the visit / hours / inline SVG map section and the validated Reservation `<dialog>` with a `KR-####` receipt. What changed: every subtle AI tell is gone, every line of copy is rewritten in a real ramen counter's voice, and two restrained modules from the component packs were adapted for the scroll rail and magnetic CTAs.

| | |
|---|---|
| **Live preview (v2)** | **https://yhd7mh.csb.app/** (CodeSandbox sandbox id `yhd7mh`, static template) |
| **Editor (v2)** | https://codesandbox.io/s/yhd7mh |
| **Supersedes** | `templates/kurokawa-ramen-svelte/` (v1, live https://yfrm7s.csb.app/, left untouched) |
| **Category** | **Business / Culinary Studio Portfolio**: a working restaurant site with a full menu, craft story, hours, location and a validated reservation flow |
| **Subject** | Kurokawa Noodle House (麺処 黒川): 14-hour tonkotsu, house tare, daily-cut noodles; 8 seats, Surry Hills, Sydney (fictional) |
| **Stack** | **Svelte 5.19** (runes: `$state`, `$derived`, `$effect`, `$props`, `{@attach}`) · **Vite 5.4** · **lucide-svelte 0.468** (1.75px stroke, `currentColor`) · zero runtime CSS frameworks · zero remote CDN |
| **Palette** | Sumi ink `#0B1216` (60%) · Cedar steel `#101C22` (30%) · Rice paper `#EDE9DF` + River stone `#9AA8A7` (ink) · Vermilion 朱 `#E4502D` (10% accent/CTA/scroll rail/active nav) · Brushed brass `#C7A063` (detail) |
| **Type** | **Fraunces** variable 300–700 + italic (display) · **Instrument Sans** variable 400–700 + italic (body/UI) · **Shippori Mincho** 500/700 subset to 56 glyphs (Japanese accents). All self-hosted WOFF2 inlined as `data:` URIs, zero Google Fonts / CDN requests at runtime |
| **Hero film** | Copied from v1: 1 generated still → 6.0 s locked-off push-in video → **60 WebP frames** (10 fps, 1152×648, q58, 2.62 MB) → scroll-scrubbed `<canvas>` |
| **Imagery** | 9 original AI-generated WebP food & interior photos + 60 hero frames, all inlined, zero external image hosts |
| **Interactions (v2)** | 60-frame scroll scrub (reversible, dt-eased) · hero copy dissolve 24%→42% · hover-expanding accordion (hover / click / Arrow-keys / Home / End / mobile tap-toggle) · 3D flip cards (click / Enter / Space, `aria-pressed`) · scroll reveal + 6-word statement · header glass-on-scroll · **active nav scroll-spy** (`is-active` + `aria-current`) · **2px scroll progress hairline** · **magnetic CTAs and nav links** · origin-aware `<dialog>` reservation (inline validation → `KR-####` receipt → reset / Esc / backdrop) · full-screen mobile drawer with staggered links |
| **Verification (v2)** | **468 / 468 checks passed · 0 failed** on the **live csb.app URL** across `1440×900` desktop (121), `390×844` mobile (119), `844×390` landscape (118) and `prefers-reduced-motion` (110), and **468 / 468** on local `dist/` with identical profiles. 0 console/page/network errors, 0px overflow, **CLS 0.00483 / 0.00003 / 0.00003 / 0.00483** (load + full scroll tour), all 15 images loaded, Hover-Delta on every interactive surface, 44px targets, plus a dedicated anti-slop audit (zero uppercase transforms, zero em dashes, zero `→`, zero arrow-padded buttons, zero v1 slop strings) |
| **Screenshots** | `downloads/kurokawa-ramen-v2-live.png` (1440×900 live hero above the fold) · `downloads/kurokawa-ramen-v2-accordion.png` (1440×900 hover-expanding accordion, Ebi Miso expanded) |
| **Build** | `npm install && npm run build` → `dist/` (**4.76 MB text-only**: `index.html` 1.19 kB · CSS 343.9 kB incl. 6 inlined WOFF2 faces · app JS 808.4 kB incl. 9 inlined photos + poster · async `frames` chunk 3.60 MB incl. 60 inlined WebP frames) |
| **Brand Card** | [`brand-card.html`](./brand-card.html) (self-contained, 426 kB: fonts + 3 storyboard thumbnails embedded; updated for v2 with an "Anti-slop v2 pass" section) |

> **Fictional sample content.** Kurokawa Noodle House, chef Ren Kurokawa, every dish, price (AUD), hour, address (`Shop 3, 42 Lantern Lane, Surry Hills NSW 2010`), phone (`(02) 5550 0142`) and email (`counter@kurokawa.example`) are illustrative demo data written for this template. Nothing here records a real restaurant, person or booking. Edit `src/data/site.js` to replace the content.

---

## 1. What changed in v2 (the anti-slop, humanized rebuild)

Read alongside `tools/design-skills/unslop-design-indicators.md` (Charles Liu's 20 slop indicators), `tools/design-skills/humanizer/SKILL.md` (v4.0.0) and `tools/design-skills/ui-skills-craft-rules.md`.

### 1.1 Slop tells removed from v1

| v1 tell | v2 change | Where |
|---|---|---|
| ALL-CAPS tracked eyebrows (`FROM THE SEA`, `HOUSE SIGNATURE`, `Smoked & dark`, `Side · for two`) | Dish notes rewritten as plain sentence-case phrases (`House bowl`, `Prawn and miso`, `Charred garlic`, `Properly hot`, `Side for two`); `.dish__note` loses `text-transform: uppercase` and heavy tracking | `src/data/site.js`, `src/styles/main.css` |
| ALL-CAPS micro-labels (`BROTH / NOODLE / HEAT`, `LUNCH / DINNER`, `PHONE / EMAIL`, `DATE / SEATING / SEATS`, flip specs, `SCROLL`) | All labels are sentence case with normal tracking; zero `text-transform: uppercase` remains in the stylesheet or the visible DOM | `src/styles/main.css` |
| `→` arrow appended to `Reserve a seat`, `Request a seat`, `Back to the counter` and drawer links | Removed every `ArrowRight` icon; buttons are text-only pills (`padding: 0 24px`). Icons stay only where they carry meaning (map pin, phone, mail, clock, chevron, flip cue, dialog close) | `Header.svelte`, `HeroStage.svelte`, `Visit.svelte`, `ReserveDialog.svelte` |
| Word-fragment labels and spaced em dashes (`Tasting notes — …`, `Demo address — …`, `That date has passed — …`, `一杯の物語 — …`, `Fourteen-hour tonkotsu … — eight seats …`) | Rewritten as plain sentences; zero em dashes (U+2014) in visible copy; tasting notes are standalone sentences in brass | `site.js`, all `.svelte` files |
| Decorative eyebrow rule before the hero JP accent (`一杯の物語` + 32px line at 0.4em tracking) | Rule removed; accent sits at calmer 0.26em tracking in vermilion, with a soft text shadow over bright photo areas | `HeroStage.svelte`, `main.css` |
| Display-headline periods and aphorism titles (`A story in every bowl.`, `Three things we refuse to rush.`, `Come sit at the counter.`, `Eight seats, one pot, a river of steam.`) | New H1 `Fourteen hours, eight seats` with no full stop; section titles `Broth, tare and noodles`, `The river behind the stall`, `Come sit at the counter`; brand tagline 一杯の物語 lives on quietly in the footer | `site.js`, `Header/Hero/Craft/Story/Visit` |
| Over-tracked display kerning (`-0.03em` / `-0.028em` / `-0.025em`) and tracked 0.14–0.32em Latin labels | Tracking eased to `-0.015em` / `-0.02em`; Latin labels use 0.01em or 0.05em (JP accents keep their own tracking) | `main.css` |
| Exclamation-free but dramatic guest-note closers (`Someone did.`) and clipped fragments | Guest notes rewritten as specific, grounded anecdotes; craft leads rewritten from fragments into plain sentences | `site.js` |
| Dark photo shade dimming the mobile accordion body copy | `.dish__shade` is hidden below 880px; a soft text shadow keeps the open panel's copy legible over bright photo areas on desktop | `main.css` |

### 1.2 Humanized copy (every headline, dish, story line and tasting note)

Run through the humanizer skill and checked against its final-rewrite rules (no em dashes, no "not X but Y", no one-line closers, no forced triads, no inflated significance, no stock AI words):

- **Hero.** H1: `Fourteen hours, eight seats`. Lede: "Tonkotsu simmered overnight, house tare, noodles cut this morning. A small ramen counter on Lantern Lane in Surry Hills."
- **Menu.** Five dishes keep their names, JP and prices (`Kurokawa Tonkotsu $24`, `Ebi Miso $26`, `Kuro-mayu $23`, `Tantan $25`, `Karaage $11`). Notes: House bowl · Prawn and miso · Charred garlic · Properly hot · Side for two. Each description and tasting line is a plain sentence: "Sweet pork fat, charred scallion, a clean soy finish." etc. Section lede: "Five bowls and a side, made fresh each morning. The list changes with what the market has."
- **Craft.** Title `Broth, tare and noodles`, lede "The whole bowl rests on these three. Flip a card to see how each one is made." Leads: "Pork bones and trotters, simmered for fourteen hours." · "A soy tare aged three weeks in cedar." · "Milled, rolled and cut every morning." Bodies keep the method specifics (14 hours at 88 °C, 21 days, 38 mL, 38% hydration, three cuts, 06:00) without dashes.
- **Story.** Title `The river behind the stall`. Paragraph 1: the black river behind Ren Kurokawa's grandmother's noodle stall in Kumamoto, one pot and a plank bench, and the rule she never wrote down: make the bowl you would want to eat. Paragraph 2: Surry Hills since 2014, eight stools, one cedar bench, a pot that goes on at four each morning. Statement (6 words): `Every bowl starts the night before`. Guest notes: Mei L., Daniel O., Priya N.
- **Visit.** "Come sit at the counter" / "Eight seats and three seatings a night. Walk in whenever a stool is free." Demo line: "Demo address. Kurokawa is a fictional restaurant template." Map caption: "Two blocks from the tram stop. Look for the dark cedar door." Hours table and `(02) 5550 0142` / `counter@kurokawa.example` unchanged.
- **Reservation.** Errors: "Please tell us who the seat is for." · "We need a valid email to confirm the seat." · "Pick a date." · "That date has passed. Pick today or later." Demo note: "This is a demo form, so no booking is sent." Receipt note: "We'll email aiko@example.com to confirm, Aiko Tanaka. This is a demo form, so no message is sent and no table is reserved."
- **Footer.** 一杯の物語 sits next to "A story in every bowl" without a dash. Fine print keeps the fictional-template disclaimer.

### 1.3 New in v2: component-pack modules (packs read-only and untouched)

`component-packs/` and `effects-shelf/` were treated as read-only. Two restrained ideas were adapted:

1. **Scroll progress hairline** (`src/lib/ScrollRail.svelte`) adapted from `chapter-spine-scrubber` in `component-packs/2026-12-06-kinetic-tactile-ui-pack`: the spine rail's fill becomes a fixed 2px vermilion hairline at the top edge whose `scaleX` tracks page scroll progress (rAF-throttled, CSSOM verified: `scaleX 0.5001` matches `scrollProgress 0.5001` at mid-page). No ticks, no chapter labels, no HUD.
2. **Magnetic CTAs and nav links** (`src/lib/magnetic.js`, Svelte attachment) adapted from the pointer-spring idea in `follow-text` (`component-packs/2026-12-05-portfolio-motion-effects`, effect 08): the hero button and View button pull up to 6px toward a fine pointer (`strength 0.22`), the Visit button 5px (`0.2`) and nav links 3px (`0.16`), settling back on `pointerleave`. No per-letter DOM, no ribbon. Off for touch pointers and under `prefers-reduced-motion`.

### 1.4 Also fixed in v2

- **Active nav scroll-spy** in `Header.svelte`: rAF-throttled scroll listener marks whichever of `#menu #craft #story #visit` crosses the 42%-viewport line with `.is-active` + `aria-current="true"` and a vermilion underline; none is active above the fold. Debug state exposed as `snapshot().activeSection`.
- **Mobile accordion legibility** (see 1.1) and a soft `text-shadow` on `.dish__body` for desktop copy over bright food photos.
- `field__opt` spacing ("Notes optional" no longer runs together), softer `.field label` tracking, calmer `.reserve__jp` tracking.
- `index.html` title/description rewritten without the em dash or tagline period.
- `brand-card.html` regenerated for v2 with an "Anti-slop v2 pass" section, updated tokens copy, live links and no uppercase chrome labels.

### 1.5 Files kept byte-identical (or untouched) from v1

- All 60 hero frames (`src/assets/frames/frame_001…060.webp`), `src/data/frames.js`, the 9 photos under `src/assets/img/`, the 6 WOFF2 faces and `src/styles/fonts.css`.
- `HeroStage.svelte`'s canvas scrub engine (only imports/copy/CTA changed), `MenuAccordion.svelte`'s flex-grow + keyboard logic, `CraftCards.svelte`'s flip logic, `Story.svelte`'s word scrub, `reveal.js`, `debug.js`, `ui.svelte.js`, `vite.config.js`.

---

## 2. What makes this a usable **Business / Culinary Studio Portfolio**

A restaurant site has to make a hungry visitor want the bowl, tell them what it is and what it costs, explain why it is worth waiting for, and then get them a seat. Every section has one job, and every control works.

| # | Section (id) | Job | What is inside (v2 copy) |
|---|---|---|---|
| 1 | **Hero** (`#top`) | Make the bowl the star | Full-bleed 60-frame scroll-scrubbed canvas; quiet header (wordmark `Kurokawa 麺処 黒川` left, 4 plain links `Menu Craft Story Visit` right, active underline when a section is in view); bottom-left copy: JP accent `一杯の物語`, H1 `Fourteen hours, eight seats`, one two-sentence lede, one CTA `Reserve a seat`; hairline `Scroll` cue in sentence case. No floating HUD, no badges, no counters. |
| 2 | **The counter menu** (`#menu`) | Sell five dishes with real appetite | Hover-expanding accordion slider: **Kurokawa Tonkotsu $24 · Ebi Miso $26 · Kuro-mayu $23 · Tantan $25 · Karaage $11**. Desktop: horizontal flex panels grow `flex-grow 1 → 4.4` on hover / focus / click / arrow keys; collapsed rails carry vertical JP + name + price. Mobile (<880px): vertical tap accordion using `grid-template-rows: 0fr → 1fr`. Expanded panel: photo, sentence-case note, dish name + JP, description, tasting sentence in brass, 3 meta specs (Broth / Noodle / Heat or Portion / Fry / Dip), `tabular-nums` price. Footnote: add-ons ($3 egg, $5 chashu, $4 kaedama). |
| 3 | **Broth, tare and noodles** (`#craft`) | Prove the craft | Three 3D flip cards, `aspect-ratio 4/5`: **Broth 出汁**, **Tare タレ**, **Noodles 麺**. Front: Lucide icon (`Soup`, `Droplets`, `Wheat`), JP, pillar name, one-line lead in plain English, `Flip for the method` cue with `RotateCw`. Back: full-bleed photo, method paragraph, three spec rows with `tabular-nums`. Click / Enter / Space flips; `aria-pressed` + `aria-hidden` swap faces. |
| 4 | **Story** (`#story`) | Give the name a reason | Title `The river behind the stall`, two short paragraphs, the counter-at-night photo with caption, a scroll-linked word-by-word statement `Every bowl starts the night before` (6 words), and three guest notes in italic Fraunces. |
| 5 | **Visit / Hours** (`#visit`) | Answer "when and where" | Address + explicit **Demo address** line, hand-drawn inline SVG map (hairline blocks/streets, brass Lantern Lane, pulsing vermilion pin, `role="img"` + label), phone / email links, hours table (Mon closed · Tue–Thu · Fri–Sat · Sun, lunch + dinner, `tabular-nums`), `Reserve a seat` button, kitchen-closing note. |
| 6 | **Reservation `<dialog>`** | Take a real booking request | Native modal dialog: Name, Email, Date (`min` = today), Seating (17:30–20:00), Seats (1–6), Notes. Client-side validation with inline errors + `aria-invalid` + focus on first error; success receipt **`KR-####`** summarising weekday date, time, seats, guest email and the demo notice; closes via button / × / Escape / backdrop; reopening resets the form. |
| 7 | **Mobile drawer `<dialog>`** | Navigation on phones | Full-screen `<dialog>` with staggered links (献立 Menu · 技 Craft · 物語 Story · 席 Visit), Reserve CTA, demo address; `overscroll-behavior: contain`; closes on link, ×, Escape, or Reserve. |
| 8 | **Footer** | Close quietly | Wordmark + 麺処 黒川, `一杯の物語  A story in every bowl`, 4 nav links, fictional-template disclaimer. |
| 9 | **ScrollRail** | Quiet position cue | Fixed 2px vermilion hairline at the top edge; `transform: scaleX(progress)` driven by rAF; `aria-hidden`, `pointer-events: none`. |

---

## 3. Hero architecture: Step 2 of the 4-Step Cinematic Sites Pipeline

### 3.1 Three physical concepts (proposed before generating anything)

| Concept | What happens | Verdict |
|---|---|---|
| **A · Steam & slow push-in** | A moody studio still of a steaming tonkotsu–shrimp bowl on a dark cedar counter, animated into a 6.0 s locked-off dolly push-in. Steam rises; garnishes stay put. | **Chosen**: the whole dish reads at frame 1, the push-in has real depth to travel, and rising steam gives continuous motion with zero camera movement. |
| B · Tare poured into an empty bowl | A ladle of dark tare hitting a bare bowl, broth following. | Rejected: needs a hand/ladle in frame; frame 1 (empty bowl) is a weaker above-the-fold still. |
| C · Noodles lifted from the pot | Chopsticks lifting fresh noodles from boiling water, steam. | Rejected: rapid motion is where video models warp hands and chopsticks, and the dish is unreadable at frame 1. |

### 3.2 Still → video → frames → canvas (unchanged from v1)

| Stage | Spec | Notes |
|---|---|---|
| **Still** | 1344×756 PNG, 16:9 | `media-generation` image: moody cinematic studio food photograph, matte indigo-black ceramic bowl, tonkotsu broth, chashu, seared head-on shrimp, jammy soft egg, bamboo, nori, scallion, chili oil, dark seasoned cedar counter, vermilion lantern glow. Inspected visually before animating. |
| **Video** | 6.0 s · 1280×720 · 24 fps · h264 | `media-generation` video from the still: locked-off tripod, very slow steady dolly push-in, steam rises gently, zero camera shake, no panning, no cuts, no morphing, no text. |
| **QA** | 8-frame contact sheet + start/mid/end keyframes | Checked for warp glitches, topping consistency, cut-off subject and camera shake. Clean, steady push-in (bowl grows ~1.35× from frame 1 to 60). |
| **Frames** | **60 WebP** · 10 fps · 1152×648 · q58 · **2.62 MB** (avg 44.7 kB) | `ffmpeg -vf "fps=10,scale=1152:648:flags=lanczos" -c:v libwebp -quality 58 -compression_level 6 -preset picture`. Files: `src/assets/frames/frame_001.webp … frame_060.webp`. |
| **Manifest** | `src/data/frames.js` | Generated import list (`FRAME_COUNT`, `FRAMES[]`) so Vite inlines each frame as a data URI; loaded by **dynamic import** inside `HeroStage.svelte` → separate async chunk (`frames-*.js`). |
| **Scrub** | 340vh track · sticky 100svh stage · full-bleed `<canvas>` | `progress = clamp(-track.top / (track.height − innerHeight), 0, 1)`; eased with a frame-rate-independent lerp `k = 1 − e^(−dt·9)`; `frame = round(progress × 59)`. Canvas draws with `object-fit: cover` math, DPR-aware (max 2×), nearest-loaded fallback. |
| **Copy dissolve** | 24% → 42% of the scrub | Hero copy fades + lifts 26px and releases pointer-events so the close-up bowl is unobstructed; `Scroll` cue fades 2%→14%; scrolling back restores everything. |
| **Poster fallback** | `frame_001.webp` (1152×648) `<img>` under the canvas | Always painted beneath the canvas (instant LCP); under **`prefers-reduced-motion: reduce`** the canvas is never mounted, the frames chunk is never requested, the track collapses to `100svh`, and the hero is a static photograph. |
| **Header** | Transparent over the hero → `is-solid` glass after 32px | Top gradient scrim above the fold; blur + hairline once scrolled. Scroll-spy adds `.is-active` + `aria-current` to the nav link for the section in view. |
| **Probe** | `window.__kurokawa.heroProbe()` | Returns canvas w/h, mean RGB, lit fraction, and a 12×8 luminance signature used to prove pixels change with scroll. |
| **Snapshot** | `window.__kurokawa.snapshot()` | 60 frames loaded, frameIndex/targetIndex, progress/targetProgress, reduced, ready, chunkLoaded, plus `menuActive`, `craftFlipped[]`, `activeSection`, `scrolled`, `scrollProgress`. |

Measured on the live URL: frame index 12 → 30 → 51 at 20% / 50% / 85% (desktop: 12/30/51; mobile 13/31/51; landscape 13/31/51), monotonic and reversible to frame 1 at scroll 0.

---

## 4. Anti-AI-slop audit (the 20 Charles Liu indicators)

| # | Indicator | v2 verdict |
|---|---|---|
| 1 | Tags & pills above headings | None. Dish notes are plain text; no pill badges. |
| 2 | Excessive italics | Italic Fraunces appears only in the three guest-note quotes. Tasting notes are upright brass text now. |
| 3 | Instrument Serif | Not used. Fraunces (display) + Instrument Sans (body) + Shippori Mincho (JP accents). |
| 4 | Negative kerning everywhere | Eased to -0.015em / -0.02em; no crushed display tracking. |
| 5 | Over-the-top detailed UI | No HUD, no telemetry, no counters, no fake coordinates, no badges; the only chrome is the 2px hairline. |
| 6 | Overusing dividers | Hairlines only on the hours table, note tops, drawer links, map frame; card groups use whitespace. |
| 7 | Washed-out shades & opacities | Deliberate solid tokens; opacity only for scrims over photography and the statement's dim words. |
| 8 | Containers with borders | Borders only where structure requires (flip faces, hours panel, map frame, dialog, inputs). |
| 9 | Overly detailed diagrams | None; the map is a quiet stylised sketch. |
| 10 | Verbose, redundant text | Every headline followed by one short grounded sentence; copy cut to 1–2 lines. |
| 11 | Code breadcrumbs | None. |
| 12 | Section numbering | None in the site (brand card section prefixes removed except plain names). |
| 13 | Eyebrows above headings | Zero. Section heads are just an `<h2>` and a lede; hero JP accent has no rule and no eyebrow class. |
| 14 | Dithering | None. |
| 15 | ASCII images | None. |
| 16 | Squiggles | None. |
| 17 | Excessive mono fonts | No mono font on the site at all. |
| 18 | ALL CAPS subtitles | Zero uppercase text-transform anywhere visible (harness-enforced). |
| 19 | Gradient backgrounds | Only subtle dark scrims/linear surface gradients over dark; no glowing mesh/radial gradients behind heroes or cards (the dialog carries one whisper of vermilion tint from v1). |
| 20 | Periods in titles | None on display headlines (`Fourteen hours, eight seats`, `Broth, tare and noodles`, `The river behind the stall`, `Come sit at the counter`, `The counter menu`). |

Harness-enforced checks per profile: `zero ALL-CAPS (uppercase text-transform) labels anywhere visible`, `zero em dashes (—) in visible copy`, `zero → arrows anywhere in visible copy`, `zero SVG arrows appended inside any .btn button`, `hero JP accent carries no eyebrow rule line or eyebrow class`, `v1 slop copy removed`, `hero headline has no dramatic full stop`.

---

## 5. Distinct effects vocabulary

1. **Scroll-scrubbed film on canvas**: 60 frames over a 340vh track, dt-eased, reversible, poster fallback.
2. **Hero copy dissolve**: copy exits between 24% and 42% of the scrub, re-enters on scroll up.
3. **Hover-expanding accordion slider**: `flex-grow 1 → 4.4` (640 ms `cubic-bezier(.22,1,.36,1)`), vertical JP/name spines, body revealed with `grid-template-rows 0fr → 1fr`; measured 134px → 591px on 1440, transition 637ms.
4. **Vertical tap accordion (mobile)**: the same five dishes become stacked cards; tap toggles, chevron rotates, `grid-template-rows` expands the 16:9 photo + body on a clean cedar surface.
5. **3D flip craft cards**: `perspective 1500px`, `preserve-3d`, `rotateY(180deg)` over 760 ms ease-out, faces swap `aria-hidden`, hover lift −6px (hover-capable pointers only).
6. **Scroll-reveal story + word scrub**: IntersectionObserver reveal (`translateY 22px → 0`, opacity) with delays; the statement's 6 words ramp from 16% → 100% opacity driven by the section's viewport position.
7. **Origin-aware dialogs**: native `<dialog>` + `@starting-style` + `transition-behavior: allow-discrete`; reservation scales up from `0.97` + 12px drop in 240/280 ms and exits in 150 ms; drawer drops from the top in 300 ms, exits in 150 ms, with staggered links.
8. **Header glass on scroll + scroll-spy**: transparent + top scrim over the hero; blurred ink glass with hairline once scrolled past 32px; active section underline with `aria-current`.
9. **Scroll progress hairline** (new): fixed 2px vermilion rail at the top edge, `scaleX` tracks page progress; measured 0.5001 vs 0.5001 at mid-page.
10. **Magnetic CTAs** (new): fine-pointer pull of ±6px on the hero button, ±5px on the Visit button, ±3px on nav links; resets on leave; disabled for touch and reduced motion.
11. **SVG map pin pulse**: one quiet vermilion ring (disabled under reduced motion).

---

## 6. Palette, typography & design tokens

### 6.1 60-30-10 palette + WCAG 2.1 contrast

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--ink` | `#0B1216` | 60%: sumi river-black ground (never `#000`) | — |
| `--ink-2` | `#101C22` | 30%: cedar/steel surface (cards, dialog, hours) | rice on it 14.30:1 · stone 7.04:1 |
| `--ink-3` | `#16262D` | hover surface | stone 6.32:1 |
| `--rice` | `#EDE9DF` | primary ink: rice paper | on ink **15.57:1** |
| `--stone` | `#9AA8A7` | muted ink: ledes, labels, captions | on ink **7.67:1** |
| `--shu` | `#E4502D` | 10%: vermilion 朱 for CTA, focus ring, active dish/nav marker, scroll hairline, map pin | on ink **4.93:1** · ink on it **4.93:1** |
| `--shu-hi` | `#F0633F` | CTA hover | ink on it 5.90:1 |
| `--brass` | `#C7A063` | fine detail: tasting-note sentences, Lantern Lane, タレ accents | on ink **7.76:1** |
| `--line` / `--line-strong` | `rgba(237,233,223,.14/.3)` | hairlines, inputs | — |
| `--photo-line` | `oklch(1 0 0 / 0.1)` | 1px inset outline on every content photo | — |

The palette is fully dark: no warm cream background, no terracotta; sumi ink + cedar + rice ink with one vermilion accent.

### 6.2 Typography (all self-hosted, zero CDN)

| Face | File | Axes / weights | Size | Used for |
|---|---|---|---|---|
| **Fraunces** (Undercase Type, SIL OFL 1.1) | `fraunces-normal-300_700.woff2` · `fraunces-italic-300_700.woff2` | variable `wght 300–700`, `opsz 9–144`, normal + italic | 65.8 + 79.6 kB | wordmark, hero H1, section titles, dish names, prices, flip titles, note quotes (italic), statement |
| **Instrument Sans** (SIL OFL 1.1) | `instrumentsans-normal-400_700.woff2` · `instrumentsans-italic-400_600.woff2` | variable `wght 400–700`, italic | 29.4 + 31.1 kB | body, nav, labels, tables, forms, buttons; every number uses `tabular-nums` |
| **Shippori Mincho** (FONTDASU, SIL OFL 1.1) | `shippori-mincho-500.woff2` · `shippori-mincho-700.woff2` | static 500 / 700, **subset to 56 glyphs** with `pyftsubset` | 11.7 + 12.0 kB | JP accents: `麺処 黒川`, `一杯の物語`, dish names, `出汁 タレ 麺`, drawer labels, dialog accent |

Generated into `src/styles/fonts.css` by `kurokawa-verify/build_fonts.py` (`@font-face … src: url(data:font/woff2;base64,…)`, `font-display: block`). The v2 build reuses the same self-hosted subsets unchanged.

**Verified Japanese (sources: Kotobank, JapanDict, RomajiDesu):**
- `一杯の物語` (いっぱいのものがたり, *ippai no monogatari*): 一杯 = one bowl/cupful, 物語 = tale → "the tale of one bowl", rendered for the brand as "A story in every bowl". Used as the quiet hero accent and footer tag.
- `麺処` (めんどころ, *mendokoro*): noodle / ramen restaurant; `黒川` (くろかわ, *Kurokawa*): "black river" (黒 black + 川 river).
- `黒川豚骨` · `海老味噌` · `黒マー油` · `担々麺` · `唐揚げ` · `出汁` · `タレ` · `麺` · `席のご予約`: dish and craft-pillar names.

### 6.3 Tokens (`:root`)

```css
--ink:#0B1216; --ink-2:#101C22; --ink-3:#16262D; --rice:#EDE9DF; --stone:#9AA8A7;
--shu:#E4502D; --shu-hi:#F0633F; --shu-deep:#C8411F; --brass:#C7A063;
--line:rgba(237,233,223,.14); --line-strong:rgba(237,233,223,.3); --photo-line:oklch(1 0 0 / .1);
--r-sm:10px; --r-md:12px; --r-lg:20px; --r-xl:22px; --r-pill:999px;
--gutter:clamp(20px,4.2vw,56px); --maxw:1280px; --header-h:72px;
--font-display:'Fraunces','Shippori Mincho',Georgia,serif;
--font-body:'Instrument Sans','Helvetica Neue',Arial,sans-serif;
--font-jp:'Shippori Mincho','Hiragino Mincho ProN',serif;
--ease-out:cubic-bezier(.22,1,.36,1);
```

### 6.4 ui-skills.com craft rules applied

- **Concentric radii** (`outer = inner + padding`): dish panel `20px` → mobile figure `10px` with 10px inset; flip cards `20px`; hours card `20px`; dialog `22px`; inputs `12px`.
- **Optical button padding**: v2 buttons carry no icons, so pills use symmetric `padding: 0 24px`; icon buttons stay 44×44px. Lucide icons stay at `strokeWidth={1.75}` in `currentColor`.
- **Photo outlines**: `outline: 1px solid oklch(1 0 0 / 0.1); outline-offset: -1px` on hero poster/canvas, dish photos, mobile figures, flip backs, story figure.
- **Hover only where hover exists**: every `:hover` rule sits inside `@media (hover: hover)`; JavaScript hover expansion and the magnetic attachment check `matchMedia('(hover: hover)')`; `-webkit-tap-highlight-color: transparent` on `:root` and custom controls.
- **Overlay scroll containment**: `overscroll-behavior: contain` on `.reserve` and `.drawer` dialogs.
- **Origin-aware, exit-faster motion**: opens use ease-out only (no `ease-in`, no `scale(0)`); dialog 280 ms open / 150 ms close; drawer drops from the top edge 300 ms / exits 150 ms; focus rings are instant (no transition on `outline`).
- **Playbook rules**: `aspect-ratio` on every media box (15/15 `<img>` + canvas + map SVG + flip cards); `text-wrap: balance` on headings and `pretty` on body; `tabular-nums` on every price, hour, spec and booking reference; ≥44×44px touch targets on every visible interactive element (measured in the harness).

---

## 7. Source map

```
templates/kurokawa-ramen-svelte-v2/
├─ index.html                   document shell, title, description, data-URI favicon
├─ package.json                 Svelte 5 + Vite 5 + lucide-svelte
├─ vite.config.js               base './', cssCodeSplit false, assetsInlineLimit 64 MB
├─ sandbox.config.json          {"template":"static"} for CodeSandbox
├─ brand-card.html              self-contained v2 brand card (426 kB, fonts + storyboard thumbs embedded)
├─ README.md                    this file
├─ dist/                        text-only production build deployed to csb.app
└─ src/
   ├─ main.js                   mounts App + fonts.css + main.css
   ├─ App.svelte                ScrollRail → Header → HeroStage → MenuAccordion → CraftCards → Story → Visit → Footer → ReserveDialog
   ├─ data/
   │  ├─ site.js                all v2 copy, dishes, pillars, story, notes, hours, booking options, imagery imports
   │  └─ frames.js              60-frame webp import manifest
   ├─ lib/
   │  ├─ Header.svelte          fixed header, glass-on-scroll, active nav scroll-spy, drawer <dialog>, nav magnetic
   │  ├─ HeroStage.svelte       canvas scrub engine, copy dissolve, poster fallback, heroProbe, CTA
   │  ├─ MenuAccordion.svelte   hover-expanding accordion (desktop) + tap accordion (mobile), keyboard roving
   │  ├─ CraftCards.svelte      3D flip cards Broth · Tare · Noodles
   │  ├─ Story.svelte           story grid, word-by-word statement, guest notes
   │  ├─ Visit.svelte           address, inline SVG map, hours table, contact, Reserve button
   │  ├─ Footer.svelte          wordmark, JP + EN tagline, links, fine print
   │  ├─ ReserveDialog.svelte   validated reservation <dialog> → KR-#### receipt
   │  ├─ ScrollRail.svelte      (new) 2px scroll progress hairline (chapter-spine-scrubber idea)
   │  ├─ magnetic.js            (new) Svelte attachment: pointer pull for CTAs and nav links (follow-text idea)
   │  ├─ reveal.js              {@attach} IntersectionObserver reveal
   │  ├─ ui.svelte.js           shared rune state for the reservation dialog
   │  └─ debug.js               window.__kurokawa.snapshot() registry
   ├─ styles/
   │  ├─ fonts.css              6 WOFF2 faces as data URIs
   │  └─ main.css               design system, components, responsive, reduced motion (~1.9k lines)
   └─ assets/
      ├─ frames/frame_001…060.webp   hero WebP sequence (copied from v1)
      ├─ img/*.webp                  5 dishes + 3 craft + counter-room
      └─ fonts/*.woff2               source faces (inlined into fonts.css)
```

Verification lives outside the template: `kurokawa-v2-verify/` (`verify.mjs`, `deploy.py`, `live-shots.mjs`, `build_brand_card.py`, `verify-local.json`, `verify-live.json`, `shots/`). The v1 harness and brand-card builder in `kurokawa-verify/` were copied and adapted, never modified in place.

---

## 8. Content data model (`src/data/site.js`)

| Export | Shape | Notes |
|---|---|---|
| `BRAND` | `{ name, full, jp, tagline, taglineEn, headline, address[2], phone, email, since }` | `headline` is the H1; `tagline` is 一杯の物語; `taglineEn` is used in the footer without a dash. |
| `NAV` | `[{ label, href }]` × 4 | `#menu #craft #story #visit`; also feeds the scroll-spy ids. |
| `DISHES` | `[{ id, name, jp, railJp, price, note, photo, alt, desc, tasting, meta[[k,v]×3] }]` × 5 | `note` is sentence case; `tasting` is a plain sentence; `meta` keys are `Broth/Noodle/Heat` or `Portion/Fry/Dip`. |
| `MENU_FOOTNOTE` | string | "The broth goes on at six each morning. Add a soft egg for $3, extra chashu for $5, or kaedama noodles for $4. The kitchen closes thirty minutes before the room." |
| `PILLARS` | `[{ id, jp, title, icon, lead, body, photo, alt, specs[[k,v]×3] }]` × 3 | icon keys `soup | droplets | wheat`; leads are plain sentences. |
| `STORY` | `{ title, paragraphs[2], statement, figureCaption, figureAlt }` | `statement` splits on spaces into 6 word spans. |
| `NOTES` | `[{ quote, who, since }]` × 3 | Rendered in italic Fraunces. |
| `HOURS` | `[{ day, lunch, dinner, closed? }]` × 4 | Monday closed; times use en-dash ranges and `tabular-nums`. |
| `BOOKING_TIMES`, `BOOKING_PARTIES` | arrays | `17:30…20:00` × 6; `'1'…'6'`. |

To remix: edit `site.js` only. No component hardcodes copy except short UI/aria strings (skip link, drawer JP glyphs, form labels, error messages, receipt title `Your seat is held.`, footer disclaimer).

---

## 9. Interaction & state map

| Control / surface | Trigger | State | Verified behaviour |
|---|---|---|---|
| Hero scrub | scroll | `progress`, `frameIndex` | 12/30/51 at 20/50/85% desktop; reversible to frame 1; copy opacity < 0.05 + `pointer-events: none` at 85% |
| Hero CTA / Visit CTA / drawer CTA | click | `ui.reserveOpen` | opens native `<dialog>` with focus on Name |
| Accordion (desktop) | hover / click / Arrow keys / Home / End | `active` dish index | hover 134→591px in 637ms; keyboard moves active + focus; click picks Karaage |
| Accordion (mobile) | tap | `active` (−1 collapses) | tap Ebi expands 0fr→1fr and collapses Tonkotsu; tap again collapses; tap Tantan re-opens |
| Flip cards | click / Enter / Space | `flipped[3]` | Tare flips to rotateY 180°, `aria-pressed=true`, faces swap; Tare flips back; Enter flips Broth; reduced motion skips the mid-state |
| Story statement | scroll | word opacities | 6 words, progressive left→right; all 1.0 near the top; reduced motion shows all lit |
| Reservation form | submit | `form`, `errors`, `booking` | empty submit blocks with two inline errors + focus Name; bad email + past date raise their own messages; valid submit issues `KR-####` receipt; Back / × / Esc / backdrop close; reopen resets |
| Mobile drawer | menu button / link / Reserve / Esc | `drawerOpen` | 4 links ≥44px, overscroll contain, stagger in; link closes + scrolls; Reserve closes drawer and opens dialog |
| Nav scroll-spy | scroll / anchor | `activeSection` | none above the fold; `Story` active after nav jump; `Craft` active after drawer jump; `is-active` + `aria-current="true"` |
| Scroll hairline | scroll | `scrollProgress` | fixed 2px, `scaleX(0.5001)` matches `scrollProgress 0.5001` mid-page |
| Magnetic CTA | pointer move (fine pointers) | inline `transform` | off-centre pointer pulls button (`translate3d(6px, 0, 0)`); leave resets `style.transform` to `''`; not written under reduced motion |

`window.__kurokawa.snapshot()` example on the live site at the accordion position:
`{ scrollProgress: 0.452, activeSection: "menu", scrolled: true, mode: "canvas", frames: 60, loaded: 60, frameIndex: 60, menuActive: "ebi", menuDesktop: true, craftFlipped: [false,false,false] }`.

---

## 10. Responsive behaviour

| Breakpoint | Behaviour |
|---|---|
| `≥ 880px` (desktop / landscape tablet) | Horizontal flex-grow accordion slider with vertical JP/name spines and photo backgrounds; 3-column craft grid; 2-column story and visit grids; 3-column notes; inline nav with scroll-spy; scroll cue visible. |
| `< 880px` (mobile) | 64px header, wordmark + 44px menu trigger; nav in full-screen drawer; vertical accordion cards (bg photo and shade hidden; 16:9 figure inside panel; 68px tap rows); single-column craft/story/notes/visit; footer stacks. |
| `≤ 520px` | Hours table becomes label rows; reservation field row wraps Date full-width then Seating + Seats. |
| `max-height: 560px` (short landscape) | Hero copy tightened; lede hidden; cue hidden; H1 clamp 32–54px; hero copy sits 18px from bottom. Verified at `844×390`: 0px overflow, 118 checks pass. |

---

## 11. Accessibility & reduced motion

- One `<h1>` (`Fourteen hours, eight seats`), labelled sections via `aria-labelledby`, skip link to `#menu`.
- Every button has an accessible name; every form control has a `<label for>`; inline errors wired with `aria-invalid` + `aria-describedby` and focus moves to the first error.
- Accordion buttons expose `aria-expanded` + `aria-controls`; focusable hit areas cover the full panel; keyboard roving with Arrow keys / Home / End.
- Flip buttons expose `aria-pressed`; faces swap `aria-hidden`; full-card hit area.
- Native `<dialog>` for reservation and mobile drawer: `showModal()` focus trap, Escape close, backdrop click close, `overscroll-behavior: contain` on both.
- Map SVG is `role="img"` with a descriptive `aria-label`; decorative thumbnails carry `alt=""` and `aria-hidden`.
- Focus rings are instant `2px solid var(--shu)` with 3px offset.
- `prefers-reduced-motion: reduce`: hero is a single static 100svh poster (canvas not mounted, frames chunk never requested, `frames === 0`, `reduced === true`, `ready === true`); smooth scrolling disabled; reveal blocks visible immediately; statement words fully lit; flip/lock transitions reduced to ~0ms; map pulse hidden; magnetic attachment skipped; scroll rail still tracks state without smooth animation.

---

## 12. Performance & Zero-CLS engineering

- **Text-only dist.** Every asset (60 frames, 9 photos, 6 fonts) is inlined as data URIs via `assetsInlineLimit: 64 MB`; `base: './'`; zero binary files in `dist/`, so the text-only CodeSandbox Define API hosts all of it. The frames manifest is a dynamic import (`frames-*.js`, 3.60 MB, loaded after first paint).
- **Zero-CLS.** Every `<img>`, the canvas, the map SVG and the flip cards declare `aspect-ratio`; hero copy dissolves with transform/opacity only; scroll rail and magnetic CTA use transform only; reveals are transform+opacity only. Measured CLS: **0.00483 desktop, 0.00003 mobile, 0.00003 landscape, 0.00483 reduced** across load + full scroll tour. (The small desktop shift at ~216ms is the Fraunces headline re-wrapping from fallback metrics on the two-line H1; well below the 0.02 gate.)
- **No external requests.** Performance timeline shows zero third-party hosts; the only external requests on the live URL are the CodeSandbox preview shell itself. No Google Fonts, no CDN, no analytics.
- **rAF discipline.** Scrub loop uses dt-eased lerp (`k = 1 − e^(−dt·9)`); scroll-spy and scroll-rail share rAF-throttled listeners; hero probe samples a 160px center crop.
- **Reduced-motion shortcut.** Frames chunk is never requested and the 340vh track collapses to 100svh.

---

## 13. Verification summary (v2)

**Result: 468 / 468 live (0 failed) and 468 / 468 local (0 failed).**

| Profile | Viewport | Checks | Passed | CLS (load + scroll tour) | Overflow |
|---|---|---|---|---|---|
| desktop | 1440×900 | 121 | 121 | 0.00483 | 0px |
| mobile | 390×844 | 119 | 119 | 0.00003 | 0px |
| landscape | 844×390 | 118 | 118 | 0.00003 | 0px |
| reduced | 1440×900, `prefers-reduced-motion: reduce` | 110 | 110 | 0.00483 | 0px |
| **total** | | **468** | **468** | | |

Highlights in the suite:

- **Anti-slop audit (per profile):** zero uppercase `text-transform`, zero em dashes, zero `→`, zero `.btn svg`, no eyebrow rule on the hero JP accent, zero v1 slop strings, humanized headline with no full stop, dish notes in sentence case, plain-sentence tasting lines, sentence-case meta labels.
- **Hero:** 60 frames loaded, frame 1 at scroll 0, lit-bowl probe (mean RGB ≈ 146/103/67, lit 0.917), monotonic frames at 20/50/85%, pixels change, copy dissolves, reversible, header transparent at top → glass scrolled.
- **Component modules:** scroll hairline fixed 2px with `scaleX == scrollProgress` at mid-page; magnetic CTA pulls and resets (skipped under reduced motion).
- **Accordion:** five dishes in order with prices `$24|$26|$23|$25|$11`, tabular-nums, desktop hover expansion 637ms with mid-frames, keyboard Arrow/End/Home, mobile tap collapse/reopen, 44px tap rows.
- **Craft:** 3 cards `Broth|Tare|Noodles` with `出汁|タレ|麺`, 4/5 aspect-ratio, preserve-3d, flip mid-state, faces swap, keyboard flip, hover lift −6px.
- **Story:** story reveal, 6-word progressive statement, 3 italic guest notes.
- **Visit:** demo address, 4-row hours table with exact times, `role=img` map label, tel/mailto links.
- **Reservation:** dialog opens with focus on Name, demo disclaimer, inline validation, `KR-####` receipt (`Sunday 14 February · 19:30 · 3 seats`), close faster than open, reopen resets, Escape and backdrop close.
- **Navigation:** nav link scrolls to `#story`, wordmark returns to top, scroll-spy active states, mobile drawer 4 links + Reserve flow.
- **Design tokens & craft rules:** palette tokens, self-hosted data-URI fonts, 15 images loaded, Hover-Delta sweep (nav underline, CTA, contact link, footer link), 44px targets, tabular-nums sweep, text-wrap balance/pretty, zero console/page/network errors, zero non-2xx.

Reports: `kurokawa-v2-verify/verify-local.json` and `kurokawa-v2-verify/verify-live.json`; full logs `verify-local.log`, `verify-live.log`.

### Commands

```bash
# 1. build
cd templates/kurokawa-ramen-svelte-v2 && npm install && npm run build

# 2. local verification (in-process server on 127.0.0.1:4498; chunk by profile)
cd /workspace/kurokawa-v2-verify
./run.sh verify.mjs                                   # all 4 profiles (~5 min)
CFG_FILTER=desktop ./run.sh verify.mjs                # then MERGE=1 for the next profiles

# 3. live verification against csb.app
URL=https://yhd7mh.csb.app/ TAG=live CFG_FILTER=desktop ./run.sh verify.mjs
URL=https://yhd7mh.csb.app/ TAG=live CFG_FILTER=mobile MERGE=1 ./run.sh verify.mjs
URL=https://yhd7mh.csb.app/ TAG=live CFG_FILTER=landscape MERGE=1 ./run.sh verify.mjs
URL=https://yhd7mh.csb.app/ TAG=live CFG_FILTER=reduced MERGE=1 ./run.sh verify.mjs

# 4. deploy dist/ to CodeSandbox (text-only Define API, static template)
python3 deploy.py        # writes deploy.json → sandbox id + live/editor URLs

# 5. capture delivery screenshots from the live URL
./run.sh live-shots.mjs  # downloads/kurokawa-ramen-v2-live.png + downloads/kurokawa-ramen-v2-accordion.png

# 6. regenerate the v2 brand card after a copy change
python3 build_brand_card.py
```

Delivery screenshots: `downloads/kurokawa-ramen-v2-live.png` (1440×900 live hero) and `downloads/kurokawa-ramen-v2-accordion.png` (1440×900 live hover-expanding accordion, Ebi Miso expanded).

---

## 14. 5-minute cross-profession remix guide

1. Edit `src/data/site.js`: `BRAND` (name, JP, tagline, headline, address, phone, email), `NAV`, `DISHES` (rename ids/names/prices/notes/tasting/meta), `PILLARS`, `STORY`, `NOTES`, `HOURS`, `BOOKING_TIMES/PARTIES`.
2. Keep the field shapes; the components read only from these exports. `STORY.statement` is split on spaces, so keep it at 5–8 words.
3. Replace imagery in `src/assets/img/*.webp` (same filenames, same aspect) and the frames in `src/assets/frames/` + `src/data/frames.js` if you have new motion film.
4. Swap the Lucide icon keys in `PILLARS[].icon` (`soup | droplets | wheat`) or edit `ICONS` in `CraftCards.svelte`.
5. Update `index.html` title/description and the brand card via `build_brand_card.py`.
6. Run `npm run build`, then the verification suite (copy `kurokawa-v2-verify` and point `serve-lib.mjs`/`deploy.py` at your folder).
7. Keep the copy rules: sentence-case labels, no em dashes, no arrow-padded buttons, plain-sentence tasting notes, one period-free display headline.

---

## 15. Local development, build & deployment

```bash
cd templates/kurokawa-ramen-svelte-v2
npm install        # Svelte 5.19, Vite 5.4, @sveltejs/vite-plugin-svelte 4, lucide-svelte 0.468
npm run dev        # local dev server
npm run build      # dist/ = index.html + assets/style-*.css + assets/index-*.js + assets/frames-*.js
npm run preview    # preview dist/
```

Deployment uses the text-only CodeSandbox Define API (`https://codesandbox.io/api/v1/sandboxes/define?json=1`) with `sandbox.config.json = {"template":"static"}`. Because every asset is inlined as data URIs, `dist/` contains only 4 text files (index.html + 3 assets), all accepted by the Define API. Final v2 deployment: **sandbox `yhd7mh` → https://yhd7mh.csb.app/** (editor https://codesandbox.io/s/yhd7mh). An earlier v2 sandbox `k3zdnj` was superseded by a CSS legibility tweak (dish body text shadow) and should not be used.

---

## 16. Credits & licences

- **Framework:** Svelte 5 (MIT) · Vite 5 (MIT) · `@sveltejs/vite-plugin-svelte` (MIT).
- **Icons:** Lucide via `lucide-svelte` 0.468 (ISC): `Soup`, `Droplets`, `Wheat`, `RotateCw`, `ChevronDown`, `Menu`, `X`, `MapPin`, `Clock`, `Phone`, `Mail`, `CalendarDays`, `Users`, `Check`. v2 dropped `ArrowRight` everywhere.
- **Fonts (self-hosted subsets, SIL Open Font License 1.1):** Fraunces (Undercase Type) · Instrument Sans (Instrument) · Shippori Mincho (FONTDASU), subset with fontTools to the 56 glyphs used.
- **Imagery:** 100% original, generated with the workspace `media-generation` skill (image still → 6 s video → 60 frames): 9 WebP photos + 60 hero frames. No third-party photography; no Naruto / Ichiraku references; all names, copy and visuals are original.
- **Component pack ideas (read-only sources, packs not edited):**
  - `component-packs/2026-12-06-kinetic-tactile-ui-pack/src/components/chapter-spine-scrubber.js` → the scroll-rail fill mechanic re-implemented as a 2px top hairline.
  - `component-packs/2026-12-05-portfolio-motion-effects/src/effects/follow-text.js` → the pointer-spring attraction re-implemented as a 40-line Svelte attachment.
- **Design guidance:** `tools/design-skills/unslop-design-indicators.md` (20 AI design slop indicators), `tools/design-skills/humanizer/SKILL.md` v4.0.0, `tools/design-skills/ui-skills-craft-rules.md`, `tools/design-skills/cinematic-sites-2027-folder.md`, `tools/design-skills/radical-restraint-anti-hud.md`.
- **Original v1:** `templates/kurokawa-ramen-svelte/` (brand card, 60 frames, fonts, scrub engine, accordion, flip cards, story, map, dialog) remains in the workspace unchanged.

---

## 17. Dense typo-tolerant keyword block (for main-site search)

**Primary:** kurokawa noodle house, kurokawa ramen v2, kurokawa v2, kurokawa ramen svelte v2, kurokawa, 麺処黒川, mendokoro kurokawa, 黒川, 一杯の物語, ramen shop template, ramen restaurant website, noodle house website, noodle shop template, japanese restaurant template, culinary studio portfolio, restaurant portfolio template, food business website, sydney ramen, surry hills restaurant, ramen bar website, business portfolio restaurant, hospitality template, menu accordion template, reservation dialog template, anti-slop ramen template, humanized restaurant template, zero ai slop template, unslop v2 template, rebuilt v2 template.

**v2 / anti-slop keywords:** anti-ai-slop, anti ai slop, unslop, humanized copy, humanizer pass, no all caps eyebrows, no uppercase labels, no arrow buttons, no arrow pill, no em dash copy, no word fragment labels, sentence case labels, plain sentence tasting notes, grounded copy, no ai prose, charles liu slop indicators, ui skills craft rules, playbook rules, scroll progress hairline, top scroll bar, reading progress bar, scroll rail, scroll spy nav, active nav link, aria-current active section, magnetic button, magnetic cta, magnetic nav link, pointer pull, follow text idea, chapter spine scrubber idea, component pack integration, kinetic tactile ui pack, portfolio motion effects pack, supersedes kurokawa-ramen-svelte, rebuilt v2, v2 pass.

**Category / type:** business portfolio, culinary studio portfolio, restaurant one-pager, café website template, eatery landing page, food & drink website, small business website, local restaurant site, menu showcase, booking website template, svelte restaurant template, svelte 5 template, svelte kit style, vite template, svelte runes template, svelte attachment, svelte 5 attachment.

**Food & menu terms:** tonkotsu, tonkotsu ramen, tonkotsu-shrimp, shrimp ramen, ebi miso, ebi miso ramen, prawn ramen, kuro-mayu, black garlic ramen, black garlic oil, mayu, tantanmen, tantan, spicy ramen, karaage, karaage chicken, yuzu mayo, chashu, soft-boiled egg, ajitama, nori, bamboo shoots, menma, scallion, chili crisp, rich broth, creamy broth, ramen bowl, ramen counter, eight seats, chef's counter, ramen menu, tasting notes, broth, tare, noodles, dashi, house tare, 14-hour broth, kaedama, house bowl, prawn and miso, charred garlic, properly hot, side for two, fourteen hours eight seats.

**Hero / motion / effects:** scroll-scrubbed hero, scroll scrub, scroll-scrubbed canvas, scroll-driven frames, cinematic scroll frames, frame sequence, 60 webp frames, webp frame sequence, still to video to frames, push-in, slow push-in, steam, food cinematography, moody food photography, dark cedar counter, vermilion lantern, hover-expanding accordion, expanding accordion menu, accordion slider, horizontal accordion, vertical accordion mobile, flex-grow hover, 3d flip cards, flip card, craft cards, reveal on scroll, scroll reveal story, word-by-word reveal, kinetic typography, svg map, pulsing pin, native dialog, modal reservation, glass header, sticky header, smooth scroll, cubic-bezier(0.22, 1, 0.36, 1), reduced motion poster, zero cls, aspect-ratio, text-wrap balance, text-wrap pretty, tabular-nums, 44px touch targets, lucide icons, currentColor, concentric radius, oklch inset outline, oklch(1 0 0 / 0.1), overscroll-behavior contain, hover hover media, code sandbox static define api, csb.app, single-page build, data uri fonts, inlined webp, inlined woff2.

**Stack keywords:** svelte 5, svelte5, svelte 5.19, sveltejs, runes, $state, $derived, $effect, $props, @attach, attachment, vite 5, vite 5.4, lucide-svelte, javascript, esm, static site, text-only dist, csb.app deploy, codesandbox, playwright verify, ffmpeg webp, fonttools pyftsubset, self-hosted fonts, woff2, fraunces, instrument sans, shippori mincho.

**Common misspellings / typos (typo-tolerant aliases):** kurokawa raman, kurukawa, kurokwa, kurokawa noodle hous, kurokawa noodel house, kurokawa v1 vs v2, kurokawa reubild, kurokawa rebuid, kurokawav2, kurokwa v2, noodle hous, noodel, nodle, raman shop, rammen, raman, raman resturant, ramen resturant, ramen restraunt, ramen restorant, ramen restarent, ramen resturent, resturant template, restraunt website, restorant, restarent, resturent, restuarant, resturant menu, restutant, restarant, japanesse restaurant, japaneese ramen, japanease, japenese, culinary portofolio, cullinary, culinery, cyclinary, portfolo, portofolio, portfoilio, portfolio templete, templete, tempalte, templeate, templatee, resturant templete, noodle templete, food websit, resturant websit, one pager resturent, accordian menu, accordeon menu, accordian slider, accoridan, hover expand accordian, 3d flip card templete, flipcard, flip-cards, scroll scrubed, scrubbed scroll, scrollscubbed, scrol scrub, frame scruber, cinamatic hero, cinemtic website, cinamatc, webp frames sequence, webp frames web, tablear nums, tabular nums, tabularnum, zero cls, zero clc, cumilative layout shift, cummulative layout shift, scroll spy, scrollspy, scroll-spie, skroll spy, magentic button, magnetik, magenetic cta, progres bar, progrss hairline, anti slpo, anti-slop, anti sloop, unslpo, unsloped, huminized copy, humanzied, all caps eye brow, allcaps eyebrow, emdash, em dash copy, arrow clutter, arrow buton, svlete, svelt, slevte, sveltejs template, vitejs, vite 5 template, lucide icons svlete, csb app deploy, codesanbox, codesandbx, dunesandbox, resveration, reservation form dialog, reservaton, book a seat, reserve a seet, seat reserver, dialoge modal, modal dialog native, over scroll contain, overscrol behavior.

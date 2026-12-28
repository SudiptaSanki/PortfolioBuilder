# Kurokawa Noodle House · 麺処 黒川 — Business / Culinary Studio Portfolio (Svelte 5)

> **CATEGORY TAG: `Business / Culinary Studio Portfolio`**
> (also indexed as: restaurant portfolio, ramen shop website, noodle house site, culinary studio portfolio, café & eatery template, food & beverage business site, hospitality one-pager, Japanese restaurant template, menu showcase site, reservation template, small-business restaurant site, cinematic food website)
>
> A real, usable single-page **Business / Culinary Studio** website for **Kurokawa Noodle House** (fictional eight-seat ramen counter, Surry Hills, Sydney), built with **Svelte 5 (runes) + Vite 5.4** — 100% original brand name, copy, and AI-generated studio photography.
>
> **THE HERO IS A SCROLL-SCRUBBED 60-FRAME CANVAS FILM.** One moody studio still of a steaming tonkotsu–shrimp ramen bowl is animated into a locked-off 6.0-second push-in, split into **60 WebP frames**, and bound 1:1 to vertical scroll on a full-bleed `<canvas>` (340vh track, sticky 100svh stage). Scroll down and the bowl pushes in frame by frame while the hero copy dissolves; scroll back up and it reverses. A static poster `<img>` replaces the canvas entirely under `prefers-reduced-motion` — the frames chunk is never even requested.
>
> Below the fold: a **hover-expanding accordion menu** (five dishes — horizontal flex panels on desktop, vertical tap accordion on mobile), **3D flip craft cards** (Broth · Tare · Noodles), a **scroll-reveal story** with a word-by-word statement, guest notes, a **visit / hours / inline SVG map** section, and a validated **Reservation `<dialog>`** with a held-seat receipt (`KR-####`).
>
> **Brand Card:** [`brand-card.html`](./brand-card.html) — self-contained Step-1 visual brand card (palette + WCAG ratios, typography specimens, verified Japanese phrases, three hero concepts, motion direction, tokens).

| | |
|---|---|
| **Live preview** | **https://yfrm7s.csb.app/** (CodeSandbox sandbox id `yfrm7s`, static template) |
| **Editor** | https://codesandbox.io/s/yfrm7s |
| **Category** | **Business / Culinary Studio Portfolio**: a working restaurant site with a full menu, craft story, hours, location and a validated reservation flow |
| **Subject** | Kurokawa Noodle House (麺処 黒川) — 14-hour tonkotsu, house tare, daily-cut noodles; 8 seats, Surry Hills, Sydney (fictional) |
| **Stack** | **Svelte 5.19** (runes: `$state`, `$derived`, `$effect`, `$props`, `{@attach}`) · **Vite 5.4** · **lucide-svelte 0.468** (1.75px stroke, `currentColor`) · zero runtime CSS frameworks · zero remote CDN |
| **Palette** | Sumi ink `#0B1216` (60%) · Cedar steel `#101C22` (30%) · Rice paper `#EDE9DF` + River stone `#9AA8A7` (ink) · Vermilion 朱 `#E4502D` (10% accent/CTA) · Brushed brass `#C7A063` (detail) |
| **Type** | **Fraunces** variable 300–700 + italic (display) · **Instrument Sans** variable 400–700 + italic (body/UI) · **Shippori Mincho** 500/700 subset to 56 glyphs (Japanese accents). All self-hosted WOFF2 inlined as `data:` URIs — zero Google Fonts / CDN requests from the app |
| **Hero film** | 1 generated still (1344×756 PNG) → 6.0 s locked-off push-in video (1280×720, 24 fps) → **60 WebP frames** (10 fps, 1152×648, q58, **2.62 MB** total) → scroll-scrubbed `<canvas>` |
| **Imagery** | 9 AI-generated WebP food & interior photos (5 menu 1280×720 · 3 craft 900×506 · 1 counter-room 1280×720) + 60 hero frames — all original, inlined, zero external image hosts |
| **Interactions** | 60-frame scroll scrub (reversible, dt-eased) · hero copy dissolve 24%→42% · hover-expanding accordion (hover / click / Arrow-keys / Home / End / mobile tap-toggle) · 3D flip cards (click / Enter / Space, `aria-pressed`) · scroll reveal + word-by-word statement · header glass-on-scroll · origin-aware `<dialog>` reservation (inline validation → `KR-####` receipt → reset / Esc / backdrop) · full-screen mobile drawer with staggered links · sticky-free anchor nav |
| **Verification** | **412 / 412 checks passed · 0 failed** on the **live csb.app URL** across `1440×900` desktop (106), `390×844` mobile (105), `844×390` landscape (105) and `prefers-reduced-motion` (96) — 0 console/page/network errors, 0px overflow, **CLS 0.00011 / 0.01093 / 0.00003 / 0.00011** (load + full scroll tour), all 15 images loaded, Hover-Delta on every interactive surface, 44px targets. Local `dist/` run: 408 / 408. |
| **Screenshots** | `downloads/kurokawa-ramen-live.png` (1440×900 live hero above the fold) · `downloads/kurokawa-ramen-accordion.png` (1440×900 hover-expanding accordion, Ebi Miso expanded) |
| **Build** | `npm install && npm run build` → `dist/` (**4.66 MB text-only**: `index.html` 1.2 kB · CSS 343.9 kB incl. 6 inlined WOFF2 faces · app JS 806.4 kB incl. 9 inlined photos + poster · async `frames` chunk 3.60 MB incl. 60 inlined WebP frames) |
| **Brand Card** | [`brand-card.html`](./brand-card.html) (self-contained, 412 kB, fonts + 3 storyboard thumbnails embedded) |

> **Fictional sample content.** Kurokawa Noodle House, chef Ren Kurokawa, every dish, price (AUD), hour, address (`Shop 3, 42 Lantern Lane, Surry Hills NSW 2010`), phone (`(02) 5550 0142`) and email (`counter@kurokawa.example`) are illustrative demo data written for this template. Nothing here records a real restaurant, person or booking. Edit `src/data/site.js` to replace the content.

---

## 1. What makes this a usable **Business / Culinary Studio Portfolio**

A restaurant site has to make a hungry visitor want the bowl, tell them what it is and what it costs, explain why it is worth waiting for, and then get them a seat. Every section has one job, and every control works.

| # | Section (id) | Job | What is inside |
|---|---|---|---|
| 1 | **Hero — 一杯の物語** (`#top`) | Make the bowl the star | Full-bleed 60-frame scroll-scrubbed canvas; quiet header (wordmark `Kurokawa 麺処 黒川` left, 4 plain links `Menu Craft Story Visit` right); bottom-left copy: JP accent `一杯の物語`, H1 `A story in every bowl.`, one sentence, one CTA `Reserve a seat`; hairline `Scroll` cue. No floating HUD, no badges, no counters. |
| 2 | **The counter menu** (`#menu`) | Sell five dishes with real appetite | Hover-expanding accordion slider: **Kurokawa Tonkotsu $24 · Ebi Miso $26 · Kuro-mayu $23 · Tantan $25 · Karaage $11**. Desktop: horizontal flex panels grow `flex-grow 1 → 4.4` on hover / focus / click / arrow keys; collapsed rails carry vertical JP + name + price. Mobile (<880px): vertical tap accordion using `grid-template-rows: 0fr → 1fr`. Expanded panel: photo, note, dish name + JP, 1–2 line description, tasting notes, 3 meta specs (Broth / Noodle / Heat or Fry / Dip), `tabular-nums` price. Footnote: add-ons ($3 egg, $5 chashu, $4 kaedama). |
| 3 | **Three things we refuse to rush** (`#craft`) | Prove the craft | Three 3D flip cards, `aspect-ratio 4/5`: **Broth 出汁**, **Tare タレ**, **Noodles 麺**. Front: Lucide icon (`Soup`, `Droplets`, `Wheat`), JP, pillar name, one-line lead, `Flip for the method`. Back: full-bleed photo, method paragraph, three spec rows (14 hours / 88 °C / 1 pot a day · 21 days / 38 mL / base · 38% / three cuts / 06:00) with `tabular-nums`. Click / Enter / Space flips; `aria-pressed` + `aria-hidden` swap faces. |
| 4 | **Story** (`#story`) | Give the name a reason | Heading `Eight seats, one pot, a river of steam.`, two short paragraphs (the black river behind the Kumamoto stall; Surry Hills since 2014), the counter-at-night photo with caption, a scroll-linked word-by-word statement `Every bowl begins the night before.` (6 words), and three guest notes in italic Fraunces. |
| 5 | **Visit / Hours** (`#visit`) | Answer "when and where" | Address + explicit **Demo address** line, hand-drawn inline SVG map (hairline blocks/streets, brass Lantern Lane, pulsing vermilion pin, `role="img"` + label), phone / email links, hours table (Mon closed · Tue–Thu · Fri–Sat · Sun, lunch + dinner, `tabular-nums`), `Reserve a seat` button, kitchen-closing note. |
| 6 | **Reservation `<dialog>`** | Take a real booking request | Native modal dialog: Name, Email, Date (`min` = today), Seating (17:30–20:00), Seats (1–6), Notes. Client-side validation with inline errors + `aria-invalid` + focus on first error; success receipt **`KR-####`** summarising weekday date, time, seats, guest email and the demo notice; closes via button / × / Escape / backdrop; reopening resets the form. |
| 7 | **Mobile drawer `<dialog>`** | Navigation on phones | Full-screen `<dialog>` with staggered links (献立 Menu · 技 Craft · 物語 Story · 席 Visit), Reserve CTA, demo address; `overscroll-behavior: contain`; closes on link, ×, Escape, or Reserve. |
| 8 | **Footer** | Close quietly | Wordmark + 麺処 黒川, `一杯の物語 — a story in every bowl.`, 4 nav links, fictional-template disclaimer. |

---

## 2. Hero architecture — Step 2 of the 4-Step Cinematic Sites Pipeline

### 2.1 Three physical concepts (proposed before generating anything)

| Concept | What happens | Verdict |
|---|---|---|
| **A · Steam & slow push-in** | A moody studio still of a steaming tonkotsu–shrimp bowl on a dark cedar counter, animated into a 6.0 s locked-off dolly push-in. Steam rises; garnishes stay put. | **Chosen** — the whole dish reads at frame 1, the push-in has real depth to travel, and rising steam gives continuous motion with zero camera movement. |
| B · Tare poured into an empty bowl | A ladle of dark tare hitting a bare bowl, broth following. | Rejected — needs a hand/ladle in frame; frame 1 (empty bowl) is a weaker above-the-fold still. |
| C · Noodles lifted from the pot | Chopsticks lifting fresh noodles from boiling water, steam. | Rejected — rapid motion is where video models warp hands and chopsticks, and the dish is unreadable at frame 1. |

### 2.2 Still → video → frames → canvas

| Stage | Spec | Notes |
|---|---|---|
| **Still** | 1344×756 PNG, 16:9 | `media-generation` image: "moody cinematic studio food photograph … matte indigo-black ceramic bowl … tonkotsu broth, chashu, seared head-on shrimp, jammy soft egg, bamboo, nori, scallion, chili oil … dark seasoned cedar counter … vermilion lantern glow". Inspected visually before animating. |
| **Video** | 6.0 s · 1280×720 · 24 fps · h264 · 3.87 MB | `media-generation` video from the still: "Locked-off tripod … very slow, smooth, steady dolly push-in … steam rises gently … zero camera shake, no panning, no cuts, no morphing, no text". |
| **QA** | 8-frame contact sheet + start/mid/end full-res keyframes | Checked for warp glitches, topping consistency, cut-off subject and camera shake — clean, steady push-in (bowl grows ~1.35× from frame 1 to 60). |
| **Frames** | **60 WebP** · 10 fps · 1152×648 · q58 · **2.62 MB** (avg 44.7 kB) | `ffmpeg -vf "fps=10,scale=1152:648:flags=lanczos" -c:v libwebp -quality 58 -compression_level 6 -preset picture`. Files: `src/assets/frames/frame_001.webp … frame_060.webp`. |
| **Manifest** | `src/data/frames.js` | Generated import list (`FRAME_COUNT`, `FRAMES[]`) so Vite inlines each frame as a data URI; loaded by **dynamic import** inside `HeroStage.svelte` → separate async chunk (`frames-*.js`). |
| **Scrub** | 340vh track · sticky 100svh stage · full-bleed `<canvas>` | `progress = clamp(-track.top / (track.height − innerHeight), 0, 1)`; eased with a frame-rate-independent lerp `k = 1 − e^(−dt·9)`; `frame = round(progress × 59)`. Canvas draws with `object-fit: cover` math, DPR-aware (max 2×), nearest-loaded fallback. |
| **Copy dissolve** | 24% → 42% of the scrub | Hero copy fades + lifts 26px and releases pointer-events so the close-up bowl is unobstructed; `Scroll` cue fades 2%→14%; scrolling back restores everything. |
| **Poster fallback** | `frame_001.webp` (1152×648) `<img>` under the canvas | Always painted beneath the canvas (instant LCP); under **`prefers-reduced-motion: reduce`** the canvas is never mounted, the frames chunk is never requested, the track collapses to `100svh`, and the hero is a static photograph. |
| **Header** | Transparent over the hero → `is-solid` glass after 32px | Top gradient scrim above the fold; blur + hairline once scrolled. |
| **Probe** | `window.__kurokawa.heroProbe()` | Returns canvas w/h, mean RGB, lit fraction, and a 12×8 luminance signature used to prove pixels change with scroll. |

`window.__kurokawa.snapshot()` reports `{ mode, frames, loaded, frameIndex, targetIndex, progress, targetProgress, reduced, ready, chunkLoaded }` — the harness verifies frames advance monotonically (≈13 → 30 → 51 at 20% / 50% / 85%) and pixels change.

---

## 3. Radical restraint & anti-AI-slop-HUD checklist

| Rule (2026-12-23) | This build |
|---|---|
| Top bar: 1 quiet wordmark + 2–4 plain text links | `Kurokawa 麺処 黒川` (left) + `Menu · Craft · Story · Visit` (right). On <880px: wordmark + one 44px menu trigger. |
| Hero copy: 1 short headline + ≤1 sentence + tiny scroll cue | `一杯の物語` (JP accent) · `A story in every bowl.` · one sentence · `Scroll` cue. Plus the one allowed CTA (`Reserve a seat`). |
| 0 floating dashboard cards | Zero. No glass panels, no badges, no pills, no KPI rows, no counters, no fake telemetry. |
| No fake coordinates / `FIG.` / `AZ 045°` / `01 / 06` | None anywhere (harness regex-audits the first viewport). The inline SVG map is a stylised street sketch, not a coordinate grid. |
| Interactive controls above the fold | Exactly 6 on desktop (brand + 4 links + CTA) / 3 on mobile (brand + trigger + CTA). |
| Deep usable content lives below the fold | Menu, craft method, story, hours, map, reservation form, phone/email. |

Visual gate passed on the live 1440×900 hero screenshot: a stranger reads "ramen counter, reserve a seat" in under 2 seconds, and deleting any remaining element would weaken the scene.

---

## 4. Distinct effects vocabulary (this template's own signature)

1. **Scroll-scrubbed film on canvas** — 60 frames scrubbed over a 340vh track, dt-eased, reversible, poster fallback.
2. **Hero copy dissolve** — copy exits between 24% and 42% of the scrub, re-enters on scroll up.
3. **Hover-expanding accordion slider** — the #1 replay module: `flex-grow 1 → 4.4` (640 ms `cubic-bezier(.22,1,.36,1)`), vertical JP/name spines, body revealed with `grid-template-rows 0fr → 1fr`, 2×-scale-different hover state (134px → 591px on 1440).
4. **Vertical tap accordion (mobile)** — the same five dishes become stacked cards; tap toggles, chevron rotates, `grid-template-rows` expands the 16:9 photo + body.
5. **3D flip craft cards** — `perspective 1500px`, `preserve-3d`, `rotateY(180deg)` over 760 ms ease-out, faces swap `aria-hidden`, hover lift −6px (hover-capable pointers only).
6. **Scroll-reveal story + word scrub** — IntersectionObserver reveal (`translateY 22px → 0`, opacity) with delays; the statement's 6 words ramp from 16% → 100% opacity driven by the section's viewport position.
7. **Origin-aware dialogs** — native `<dialog>` + `@starting-style` + `transition-behavior: allow-discrete`; reservation scales up from `0.97` + 12px drop in 240/280 ms and exits in 150 ms; drawer drops from the top in 260 ms with staggered links.
8. **Header glass on scroll** — transparent + top scrim over the hero; blurred ink glass with hairline once scrolled past 32px.
9. **SVG map pin pulse** — one quiet vermilion ring (disabled under reduced motion).

---

## 5. Palette, typography & design tokens

### 5.1 60-30-10 palette + WCAG 2.1 contrast

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--ink` | `#0B1216` | 60% — sumi river-black ground (never `#000`) | — |
| `--ink-2` | `#101C22` | 30% — cedar/steel surface (cards, dialog, hours) | rice on it 14.30:1 · stone 7.04:1 |
| `--ink-3` | `#16262D` | hover surface | stone 6.32:1 |
| `--rice` | `#EDE9DF` | primary ink — rice paper | on ink **15.57:1** |
| `--stone` | `#9AA8A7` | muted ink — ledes, labels, captions | on ink **7.67:1** |
| `--shu` | `#E4502D` | 10% — vermilion 朱: CTA, focus ring, active marker, map pin | on ink **4.93:1** · ink on it **4.93:1** |
| `--shu-hi` | `#F0633F` | CTA hover | ink on it 5.90:1 |
| `--brass` | `#C7A063` | fine detail — tasting-note italic, Lantern Lane, タレ accents | on ink **7.76:1** |
| `--line` / `--line-strong` | `rgba(237,233,223,.14/.3)` | hairlines, inputs | — |
| `--photo-line` | `oklch(1 0 0 / 0.1)` | 1px inset outline on every content photo | — |

The palette is fully dark: no warm cream background, no terracotta — sumi ink + cedar + rice ink with one vermilion accent.

### 5.2 Typography (all self-hosted, zero CDN)

| Face | File | Axes / weights | Size | Used for |
|---|---|---|---|---|
| **Fraunces** (Undercase Type, SIL OFL 1.1) | `fraunces-normal-300_700.woff2` · `fraunces-italic-300_700.woff2` | variable `wght 300–700`, `opsz 9–144`, normal + italic | 65.8 + 79.6 kB | wordmark, hero H1, section titles, dish names, prices, flip titles, note quotes (italic), statement |
| **Instrument Sans** (SIL OFL 1.1) | `instrumentsans-normal-400_700.woff2` · `instrumentsans-italic-400_600.woff2` | variable `wght 400–700`, italic | 29.4 + 31.1 kB | body, nav, labels, tables, forms, buttons — every number `tabular-nums` |
| **Shippori Mincho** (FONTDASU, SIL OFL 1.1) | `shippori-mincho-500.woff2` · `shippori-mincho-700.woff2` | static 500 / 700, **subset to 56 glyphs** with `pyftsubset` | 11.7 + 12.0 kB | JP accents: `麺処 黒川`, `一杯の物語`, dish names, `出汁 タレ 麺`, drawer labels, dialog eyebrow |

Generated into `src/styles/fonts.css` by `kurokawa-verify/build_fonts.py` (`@font-face … src: url(data:font/woff2;base64,…)`, `font-display: block`).

**Verified Japanese (sources: Kotobank, JapanDict, RomajiDesu):**
- `一杯の物語` (いっぱいのものがたり, *ippai no monogatari*) — 一杯 = one bowl/cupful, 物語 = tale → "the tale of one bowl" → rendered **"A story in every bowl."**
- `麺処` (めんどころ, *mendokoro*) — noodle / ramen restaurant, "usually in restaurant names"; `黒川` (くろかわ, *Kurokawa*) — "black river" (黒 black + 川 river).
- `黒川豚骨` · `海老味噌` · `黒マー油` · `担々麺` · `唐揚げ` · `出汁` · `タレ` · `麺` · `席のご予約` — dish and craft-pillar names.

### 5.3 Tokens (`:root`)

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

### 5.4 ui-skills.com craft rules applied

- **Concentric radii** (`outer = inner + padding`): dish panel `20px` → mobile figure `10px` with 10px inset; flip cards `20px`; hours card `20px`; dialog `22px`; inputs `12px`.
- **Optical button padding** — `padding: 0 18px 0 22px` (2px less on the icon side); every icon is Lucide at `strokeWidth={1.75}` in `currentColor`.
- **Photo outlines** — `outline: 1px solid oklch(1 0 0 / 0.1); outline-offset: -1px` on hero poster/canvas, dish photos, mobile figures, flip backs, story figure.
- **Hover only where hover exists** — every `:hover` rule sits inside `@media (hover: hover)`; JavaScript hover expansion checks `matchMedia('(hover: hover)')`; `-webkit-tap-highlight-color: transparent` on `:root` and custom controls.
- **Overlay scroll containment** — `overscroll-behavior: contain` on `.reserve` and `.drawer` dialogs.
- **Origin-aware, exit-faster motion** — opens use ease-out only (no `ease-in`, no `scale(0)`); dialog 280 ms open / 150 ms close; drawer slides down from the top edge 300 ms / exits 150 ms; focus rings are instant (no transition on `outline`).
- **Playbook rules** — `aspect-ratio` on every media box (15/15 `<img>` + canvas + map SVG + flip cards); `text-wrap: balance` on headings and `pretty` on body; `tabular-nums` on every price, hour, spec and booking reference; ≥44×44px touch targets on every visible interactive element (measured in the harness).

---

## 6. Source map

```
templates/kurokawa-ramen-svelte/
├── brand-card.html             ← Step 1 brand card (self-contained; generated by kurokawa-verify/build_brand_card.py)
├── README.md
├── index.html                  ← Vite entry, meta, inline SVG favicon (ramen bowl)
├── package.json                ← svelte ^5.19 · @sveltejs/vite-plugin-svelte ^4.0.4 · vite ^5.4.21 · lucide-svelte ^0.468
├── vite.config.js              ← base './' · assetsInlineLimit 64 MB (text-only dist) · cssCodeSplit false
├── sandbox.config.json         ← {"template":"static"}
├── dist/                       ← production build (text-only, 4.66 MB)
└── src/
    ├── main.js                 ← mount(App) + fonts.css + main.css
    ├── App.svelte              ← skip-link · Header · HeroStage · MenuAccordion · CraftCards · Story · Visit · Footer · ReserveDialog
    ├── assets/
    │   ├── frames/frame_001…060.webp   ← 60 hero frames (1152×648, q58, 2.62 MB)
    │   ├── img/                        ← menu-tonkotsu/ebi/kuro/tantan/karaage · craft-broth/tare/noodles · counter-room (.webp, 466 kB)
    │   └── fonts/                      ← 6 WOFF2 faces (229.6 kB raw)
    ├── data/
    │   ├── site.js             ← ALL copy + imagery imports: BRAND, NAV, DISHES, MENU_FOOTNOTE, PILLARS, STORY, NOTES, HOURS, BOOKING_TIMES, BOOKING_PARTIES
    │   └── frames.js           ← generated: imports 60 frame webps → FRAME_COUNT, FRAMES[]
    ├── lib/
    │   ├── Header.svelte       ← fixed header, scroll glass state, mobile drawer <dialog>
    │   ├── HeroStage.svelte    ← poster + canvas, dynamic frames chunk, rAF scrub, copy dissolve, heroProbe
    │   ├── MenuAccordion.svelte← 5-dish hover/tap accordion, keyboard roving, a11y button overlay
    │   ├── CraftCards.svelte   ← 3D flip cards (Broth · Tare · Noodles)
    │   ├── Story.svelte        ← story grid, word-by-word statement, guest notes
    │   ├── Visit.svelte        ← address, inline SVG map, contact, hours table, Reserve CTA
    │   ├── ReserveDialog.svelte← native <dialog> validation + KR-#### receipt + reset
    │   ├── Footer.svelte
    │   ├── ui.svelte.js        ← rune state: ui.reserveOpen · openReserve() · closeReserve()
    │   ├── debug.js            ← registerDebug(key, fn) → window.__kurokawa.snapshot()
    │   └── reveal.js           ← Svelte 5 attachment: scroll-reveal ({@attach reveal({ delay })})
    └── styles/
        ├── fonts.css           ← generated @font-face data URIs (307.6 kB)
        └── main.css            ← tokens, reset, utilities, header, hero, menu, craft, story, visit, footer, dialog, responsive, reduced-motion
```

Verification harness lives at `/workspace/kurokawa-verify/` (not shipped inside `dist/`): `verify.mjs`, `deploy.py`, `live-shots.mjs`, `build_fonts.py`, `build_brand_card.py`, `serve-lib.mjs`, `lib.mjs`, `run.sh`.

---

## 7. Content data model (`src/data/site.js`)

| Export | Shape | Where it renders |
|---|---|---|
| `BRAND` | `{ name, full, jp, tagline, taglineEn, address[2], phone, email, since }` | header, drawer, hero, visit, dialog, footer |
| `NAV` | `[{ label, href }]` × 4 | header nav, mobile drawer, footer |
| `DISHES` | 5 × `{ id, name, jp, railJp, price, note, photo, alt, desc, tasting, meta[3][k,v] }` | hover-expanding accordion (desktop rail/body + mobile head/figure/body) |
| `MENU_FOOTNOTE` | string | add-ons line under the menu |
| `PILLARS` | 3 × `{ id, jp, title, icon, lead, body, photo, alt, specs[3] }` | 3D flip craft cards |
| `STORY` | `{ title, paragraphs[2], statement, figureCaption, figureAlt }` | story grid + word reveal |
| `NOTES` | 3 × `{ quote, who, since }` | guest notes |
| `HOURS` | 4 × `{ day, lunch, dinner, closed? }` | hours table |
| `BOOKING_TIMES` / `BOOKING_PARTIES` | `['17:30'…'20:00']` / `['1'…'6']` | reservation selects |

Every image is imported at the top of `site.js` (`import imgTonkotsu from '../assets/img/menu-tonkotsu.webp'`) so Vite inlines it — remixing means swapping copy + images in one file.

---

## 8. Interaction & state map

| Trigger | Behaviour | Observable state |
|---|---|---|
| Vertical scroll through hero (0→100%) | Canvas frame `round(progress×59)+1`, dt-eased; copy dissolves 24%→42%; cue fades 2%→14%; header turns solid >32px | `snapshot().frameIndex / progress / targetProgress`; `heroProbe().sig` |
| Scroll 20 / 50 / 85% | Frames ≈ 13 / 30 / 51; back to top → frame 1 | monotonic + reversible (verified) |
| `prefers-reduced-motion: reduce` | Poster only, no canvas, no frames chunk, 100svh hero; reveals/statement instant | `snapshot().mode === 'poster'`, `frames === 0` |
| Hover a dish panel (hover-capable desktop) | `active = i` → panel grows `flex-grow 4.4` (~640 ms), rail fades, body reveals | `snapshot().menuActive`, `aria-expanded`, `transitionstart/end` flex-grow |
| Click a dish (desktop) / tap (mobile) | Desktop: select; mobile: toggle open/closed | `snapshot().menuActive` (null when all closed on mobile) |
| ArrowRight/Left/Up/Down · Home · End | Roving selection across dishes, focus follows | `snapshot().menuIndex`, `document.activeElement` |
| Click / Enter / Space a flip card | `rotateY(180°)`, faces swap | `snapshot().craftFlipped[]`, `aria-pressed` |
| Scroll to story | Reveal blocks (`is-in`), statement words ramp by section position | computed opacity array of `.statement__w` |
| Open reservation (hero / visit / drawer) | `ui.reserveOpen = true` → `showModal()`, focus `#rsv-name` | `dialog.open`, `aria-labelledby="reserve-title"` |
| Submit invalid | Inline `.field__err`, `aria-invalid`, focus first error | error ids |
| Submit valid | Receipt `Your seat is held.` + `KR-####` + summary | `.reserve__done`, `.reserve__ref` |
| Close (button / × / Esc / backdrop) | `ui.reserveOpen = false` → `close()`; reopen resets | `dialog.open === false` |
| Mobile menu trigger | Drawer `<dialog>` with staggered links | `.drawer[open]`, `aria-expanded` |
| Nav / drawer / footer / brand anchors | Smooth scroll (auto under reduced motion), `scroll-margin-top: 56px` | `window.scrollY` |

Inspection hooks: `window.__kurokawa.snapshot()` and `window.__kurokawa.heroProbe()`.

---

## 9. Responsive behaviour

| Breakpoint | Changes |
|---|---|
| **≥ 880px (desktop)** | Horizontal accordion (height `clamp(460px, 62vh, 580px)`), 3-column craft grid, 2-column story (5:7) and visit (1.1:0.9), 3-column notes, 4 nav links, `--header-h: 72px`. |
| **< 880px (mobile / tablet portrait)** | Nav hidden → 44px menu trigger + full-screen drawer (`--header-h: 64px`); accordion becomes vertical tap cards with 16:9 figure and head row; craft cards single column (max 460px); story, notes, visit single column; footer single column. |
| **≤ 520px** | Hours table restacks: each day header spans both columns, Lunch/Dinner side by side; dialog date row wraps onto its own line. |
| **max-height 560px (landscape phones)** | Hero copy bottom-aligned 18px, H1 `clamp(32px, 5.4vh+1.6vw, 54px)`, lede hidden, cue hidden, CTA 44px — keeps copy clear of the header on 844×390. |
| **`prefers-reduced-motion`** | Hero = static 100svh poster; reveal blocks & statement fully visible; transitions/animations → 0.001 ms; `scroll-behavior: auto`; map pulse hidden; cue nudge off; dialog/accordion/flip switch instantly. |

---

## 10. Accessibility & reduced motion

- Semantic landmarks: `<header>`, `<main id="main">`, `<footer>`, `<section aria-labelledby>`; skip link `Skip to the menu`.
- Exactly one `<h1>` (`A story in every bowl.`); `h2` per section; `h3` for dishes, pillars, hours sub-heading, dialog title.
- Dish panels: one full-panel `<button aria-expanded aria-controls>` with an `sr-only` label (`Kurokawa Tonkotsu — $24. House signature`); collapsed bodies `aria-hidden`; roving arrow-key navigation; visible `:focus-visible` ring.
- Flip cards: `<button aria-pressed>` covering the card; front/back `aria-hidden` swap; works with Enter/Space.
- Native `<dialog>` for both overlays → focus trap, Esc to close, backdrop click, focus restoration; `overscroll-behavior: contain`; form controls all labelled with `<label for>`, errors linked via `aria-describedby` and `aria-invalid`.
- Canvas is `aria-hidden`; the poster `<img>` carries descriptive alt text; the map SVG is `role="img"` with a label; decorative glyphs (`flip__ghost`, rails, figures) are hidden from AT.
- Decorative icons are Lucide (`aria-hidden` by default) at 1.75px stroke in `currentColor` matched to text weight.
- Contrast: all text pairs pass WCAG AA (see §5.1).
- Reduced motion: see §9.

---

## 11. Performance & Zero-CLS engineering

| Asset | Bytes | Delivery |
|---|---|---|
| `index.html` | 1.2 kB | inline favicon (SVG data URI) |
| `assets/style-*.css` | 343.9 kB (gzip 243.5 kB) | includes 6 WOFF2 faces as base64 (`fonts.css` 307.6 kB raw) |
| `assets/index-*.js` | 806.4 kB (gzip 568.9 kB) | Svelte 5 runtime + app + Lucide icons + **9 photos + poster inlined as data URIs** (~622 kB base64) |
| `assets/frames-*.js` | 3,603.7 kB (gzip 2,714.8 kB) | **async chunk** — 60 WebP frames as data URIs, dynamically imported in `onMount`, never requested under reduced motion |
| Total dist | 4.66 MB (5 text files) | text-only → hostable by the CodeSandbox Define API; zero binary files, zero external hosts |

- **Zero-CLS:** every `<img>` has `width`/`height` + CSS `aspect-ratio` (15/15), the canvas/poster stage is viewport-fixed, the reveal animation is `transform` + `opacity` only, fonts are data URIs with `font-display: block`. **CLS measured over page load + a full scroll tour (to bottom and back):** desktop **0.00011**, mobile **0.01093**, landscape **0.00003**, reduced **0.00011** — all from one tiny font-settle shift on first paint; everything below 0.02.
- **Note on hover-driven layout:** expanding an accordion panel on **hover** moves sibling panels by design; LayoutShift entries from that are user-driven (they never occur on load or scroll, and click-driven expansion is excluded by `hadRecentInput`). The harness records post-interaction shift only as an informational metric (0.00–0.22), and gates CLS on load + scroll.
- Canvas draw is on-demand (only when the frame index changes), DPR-capped at 2×, with `imageSmoothingQuality: 'high'`.
- rAF scrub uses dt-based easing (`1 − e^(−dt·9)`) so it converges in ~0.3 s regardless of 60/120 Hz.

---

## 12. Verification summary

**Live run on https://yfrm7s.csb.app/ — 412 / 412 checks passed, 0 failed** (`kurokawa-verify/verify-live.json`, log `verify-live.log`):

| Profile | Viewport | Checks | Failed | CLS (load + tour) | Images |
|---|---|---|---|---|---|
| Desktop | 1440×900 | **106** | 0 | 0.00011 | 15 / 15 |
| Mobile | 390×844 | **105** | 0 | 0.01093 | 15 / 15 |
| Landscape | 844×390 | **105** | 0 | 0.00003 | 15 / 15 |
| Reduced motion | 1440×900 · `reduce` | **96** | 0 | 0.00011 | 15 / 15 |

Local `dist/` run: **408 / 408** (105 / 104 / 104 / 95 — the live run has one extra host-connection check per config).

What the suite asserts (per profile unless noted):
- **Document & tokens:** HTTP 2xx (or CodeSandbox gate handled), title/description/theme-color/lang, single H1, exact tokens `#0B1216 · #EDE9DF · #E4502D`, body paint, 6 data-URI fonts loaded, Fraunces on H1, zero Google-Fonts refs in HTML, **zero external host connections besides the CodeSandbox preview shell**, zero external resource entries in the app's own performance timeline, 15 `<img>` present, 2 `<dialog>`, all buttons named, all anchors resolve, all form controls labelled.
- **Hero restraint:** 6 interactive elements above the fold on desktop (brand + 4 links + CTA) / 3 on mobile, exact hero text budget, zero telemetry/coordinate/HUD nodes, large unclipped H1, wordmark 44px hit area, CTA ≥44px in viewport, scroll cue, 0px overflow.
- **Canvas scrub:** engine mounted, canvas fills stage, 60/60 frames loaded from the async chunk, frame 1 at scroll 0, lit framebuffer probe, 20/50/85% → frames in ranges 9–16 / 26–34 / 46–56, strictly monotonic, pixel signature change > 3, copy dissolved (opacity < .05, pointer-events none), header glass on, reversible back to frame 1 + copy restored.
- **Reduced motion:** single-viewport hero (not 340vh), poster 1152×648 loaded, no canvas, `mode: poster`, frames chunk never requested, smooth scroll off, reveal blocks & statement shown immediately, 0 frames drawn.
- **Accordion menu:** 5 dishes & prices, `tabular-nums` on every price surface, first dish expanded, desktop: open > 380px / closed < 170px, hover expands Tantan 134 → 591 px via a real `flex-grow` `transitionstart → transitionend` (~640 ms; measured 752 ms live) with intermediate frames, previous panel collapses, body visible & rail faded, click selects, ArrowRight / End / Home roving; mobile: stacked full-width cards, 16:9 figure, tap rows ≥44px, tap expands Ebi / collapses Tonkotsu, re-tap closes, tap re-opens Tantan.
- **Flip cards:** 3 pillars (`Broth 出汁 · Tare タレ · Noodles 麺`), 4/5 ratio, preserve-3d, hidden backface, click flips (rotateY mid-state on motion profiles), ARIA swap, second click flips back, Enter flips, hover lift −6px (desktop).
- **Story:** reveal blocks start hidden then reveal on entering viewport (desktop/mobile/landscape), 6-word statement ramps progressively then completes, guest notes italic Fraunces in view.
- **Visit:** demo address + disclaimers, hours rows + exact times + tabular-nums, labelled SVG map, tel/mailto links.
- **Reservation dialog:** opens modal with focus on name, 22px concentric radius, `overscroll-behavior: contain`, open 240/280ms & close 150ms, empty-submit inline errors + aria-invalid + focus first error, invalid email + past date messages, valid submit → `KR-####` receipt (tabular-nums) with “Sunday 14 February · 19:30 · 3 seats” + guest email, button close, reopen resets, Escape closes, backdrop closes.
- **Navigation:** desktop nav link scrolls to `#story`, wordmark returns to top; mobile drawer opens (overscroll contained, 4 links ≥44px, CTA + address), Escape closes, link closes drawer + scrolls to `#craft`, drawer CTA opens the reservation dialog.
- **Craft sweep:** Hover-Delta on nav (colour + vermilion underline), CTA (bg, lift, shadow), contact link underline, footer link, flip card lift, accordion; 44×44px minimum on every visible interactive element; `tabular-nums` sweep; `text-wrap: balance/pretty`; 0px overflow (document + body); 0 console/page errors, 0 failed requests, 0 non-2xx responses; all 15 images loaded & aspect-ratio'd.

Commands:

```sh
# local dist preview (in-process server on 127.0.0.1:4498)
cd /workspace/kurokawa-verify && ./run.sh verify.mjs

# live csb.app URL
URL=https://yfrm7s.csb.app/ TAG=live ./run.sh verify.mjs

# capture delivery screenshots from the live URL
./run.sh live-shots.mjs
```

---

## 13. 5-minute cross-profession remix guide

Keep the architecture (scroll-scrub hero → accordion → flip pillars → story → visit/dialog) and swap the content layer. All copy lives in `src/data/site.js`; imagery in `src/assets/img/` + `src/assets/frames/`.

| Remix | Brand / JP accent | Dishes (accordion) | Pillars (flip cards) | Story / Visit swap |
|---|---|---|---|---|
| **Izakaya / Sake Bar** | 灯屋 *Akariya* · 「一杯の夜」 ("a night in one glass") | 5 small plates + highball (yakitori, karaage, dashimaki, edamame, oden) | Charcoal · Dashi · Sake | Late-night counter, 18:00–00:00; same reservation dialog → "Reserve a stool" |
| **Specialty Coffee Roaster** | 焙煎所 *Baisen-sho* · 「一杯の朝」 ("a morning in one cup") | 5 brews/pastries (pour-over, cortado, drip, matcha, canelé) | Roast · Water · Grind | Sourcing story; Visit → roastery + cupping hours; CTA "Book a tasting" |
| **Bakery** | 麦の家 *Mugi no Ie* ("house of wheat") · 「焼きたて」 ("fresh from the oven") | 5 loaves/pastries with prices | Levain · Lamination · Stone-mill | Morning bake timeline; pre-order pickup dialog |
| **Omakase Sushi** | 鮨 *Sushi* [name] · 「旬の一貫」 ("a seasonal piece") | 5 courses + pairing (instead of bowls) | Shari · Neta · Shoyu | 8-seat counter, two seatings; dialog → "Request a counter seat" |
| **Tea House** | 茶房 *Sabō* · 「一碗の静けさ」 ("a bowl of quiet") | 5 teas + wagashi | Leaf · Water · Vessel | Tea-garden story; hours + tasting flight dialog |
| **Pizzeria** | Forno [name] · 「一枚の物語」 ("a story in one slice") | 5 pizzas/sides with prices | Dough · Sauce · Fire | 48-hour fermentation story; counter + takeaway hours dialog |
| **Cocktail Bar** | [name] Bar · 「一杯の物語」 stays | 5 signature drinks + snacks | Spirit · Bitters · Ice | Night story; "Reserve a table" with dress-code note |

Steps: (1) edit `BRAND`, `DISHES`, `PILLARS`, `STORY`, `NOTES`, `HOURS`; (2) replace the 9 WebP photos (same filenames) and regenerate/replace the 60 hero frames (`ffmpeg` command in §2.2); (3) swap the JP subset glyphs in `kurokawa-verify/build_fonts.py` if you add new kanji and re-run `build_brand_card.py`; (4) adjust tokens in `main.css` (`:root`) if changing palette; (5) `npm run build` + `python3 kurokawa-verify/deploy.py`.

---

## 14. Local development, build & deployment

```sh
cd templates/kurokawa-ramen-svelte
npm install
npm run dev        # Vite dev server
npm run build      # → dist/ (text-only: index.html + 1 CSS + 1 JS + 1 async frames chunk)
npm run preview
```

**Deploy to CodeSandbox (`csb.app`) via the static Define API** (create-only without an account; modified redeploys issue a new id — always share the latest):

```sh
cd /workspace/kurokawa-verify
python3 deploy.py            # POSTs dist/ + sandbox.config.json {"template":"static"} → prints sandbox_id / live / editor → deploy.json
```

Why it works on the static API: Vite is configured with `base: './'`, `assetsInlineLimit: 64 MB` and `cssCodeSplit: false`, so **every asset is inlined** (fonts, 9 photos, poster, 60 frames) and `dist/` contains text files only. The frame manifest is a dynamic import, so the 3.6 MB frames chunk is fetched after first paint as `assets/frames-*.js` — the Define API serves JS modules with the right MIME, verified live.

Rebuild helpers:

```sh
python3 kurokawa-verify/build_fonts.py       # → src/styles/fonts.css (6 WOFF2 data URIs)
python3 kurokawa-verify/build_brand_card.py  # → brand-card.html (embeds fonts + 3 storyboard thumbs)
```

Current deployment: **sandbox `yfrm7s`** · live **https://yfrm7s.csb.app/** · editor **https://codesandbox.io/s/yfrm7s**.

---

## 15. Credits & licences

- **Framework:** Svelte 5 (MIT) · Vite 5 (MIT) · `@sveltejs/vite-plugin-svelte` (MIT).
- **Icons:** Lucide via `lucide-svelte` 0.468 (ISC) — `Soup`, `Droplets`, `Wheat`, `RotateCw`, `ChevronDown`, `ArrowRight`, `Menu`, `X`, `MapPin`, `Clock`, `Phone`, `Mail`, `CalendarDays`, `Users`, `Check`.
- **Fonts (self-hosted subsets, SIL Open Font License 1.1):** Fraunces — Undercase Type · Instrument Sans — Instrument · Shippori Mincho — FONTDASU. Shippori Mincho subset with fontTools to the 56 glyphs used.
- **Imagery:** 100% original, generated with the workspace `media-generation` skill (image still → 6 s video → 60 frames): 9 WebP photos + 1 hero still. No Pexels, Unsplash, Pinterest or other third-party photography; no Naruto / Ichiraku references — all names, copy and visuals are original.
- **Design guidance:** `tools/design-skills/cinematic-sites-2027-folder.md` (4-Step Cinematic Sites Pipeline), `tools/design-skills/radical-restraint-anti-hud.md`, `tools/design-skills/ui-skills-craft-rules.md`.

---

## 16. Dense typo-tolerant keyword block (for main-site search)

**Primary:** kurokawa noodle house, kurokawa ramen, kurokawa, 麺処黒川, mendokoro kurokawa, 黒川, 一杯の物語, a story in every bowl, ramen shop template, ramen restaurant website, noodle house website, noodle shop template, japanese restaurant template, culinary studio portfolio, restaurant portfolio template, food business website, sydney ramen, surry hills restaurant, ramen bar website, business portfolio restaurant, hospitality template, menu accordion template, reservation dialog template.

**Category / type:** business portfolio, culinary studio portfolio, restaurant one-pager, café website template, eatery landing page, food & drink website, small business website, local restaurant site, menu showcase, booking website template, svelte restaurant template, svelte 5 template, svelte kit style, vite template, svelte runes template.

**Food & menu terms:** tonkotsu, tonkotsu ramen, tonkotsu-shrimp, shrimp ramen, ebi miso, ebi miso ramen, prawn ramen, kuro-mayu, black garlic ramen, black garlic oil, mayu, tantanmen, tantan, spicy ramen, karaage, karaage chicken, yuzu mayo, chashu, soft-boiled egg, ajitama, nori, bamboo shoots, menma, scallion, chili crisp, rich broth, creamy broth, ramen bowl, ramen counter, eight seats, chef's counter, ramen menu, tasting notes, broth, tare, noodles, dashi, house tare, 14-hour broth, kaedama.

**Hero / motion / effects:** scroll-scrubbed hero, scroll scrub, scroll-scrubbed canvas, scroll-driven frames, cinematic scroll frames, frame sequence, 60 webp frames, webp frame sequence, still to video to frames, ai video hero, push-in, slow push-in, steam, food cinematography, moody food photography, dark cedar counter, vermilion lantern, hover-expanding accordion, expanding accordion menu, accordion slider, horizontal accordion, vertical accordion mobile, flex-grow hover, 3d flip cards, flip card, craft cards, reveal on scroll, scroll reveal story, word-by-word reveal, kinetic typography, svg map, pulsing pin, native dialog, modal reservation, glass header, sticky header, smooth scroll, cubic-bezier(0.22, 1, 0.36, 1), reduced motion poster, zero cls, aspect-ratio, text-wrap balance, tabular-nums, 44px touch targets, lucide icons, currentColor, concentric radius, oklch inset outline, overscroll-behavior contain, hover hover media, code sandbox static define api, csb.app, single-file build, data uri fonts, inlined webp.

**Stack keywords:** svelte 5, svelte5, svelte 5.19, sveltejs, runes, $state, $derived, $effect, $props, @attach, attachment, vite 5, vite 5.4, lucide-svelte, javascript, esm, static site, text-only dist, csb.app deploy, codesandbox, playwright verify, ffmpeg webp, fonttools pyftsubset, self-hosted fonts, woof2, woff2, fraunces, instrument sans, shippori mincho.

**Common misspellings / typos (typo-tolerant aliases):** kurokawa raman, kurukawa, kurokwa, kurokawa noodle hous, kurokawa noodel house, noodle hous, noodel, nodle, raman shop, rammen, raman, raman resturant, ramen resturant, ramen restraunt, ramen restorant, ramen restarent, ramen resturent, resturant template, restraunt website, restorant, restarent, resturent, restuarant, resturant menu, restutant, restarant, japanesse restaurant, japaneese ramen, japanease, japenese, culinary portofolio, cullinary, culinery, cyclinary, portfolo, portofolio, portfoilio, portfolio templete, templete, tempalte, templeate, templatee, resturant templete, noodle templete, food websit, resturant websit, one pager resturent, accordian menu, accordeon menu, accordian slider, accoridan, hover expand accordian, 3d flip card templete, flipcard, flip-cards, scroll scrubed, scrubbed scroll, scrollscubbed, scrol scrub, frame scruber, cinamatic hero, cinemtic website, cinamatc, webp frames sequence, webp frames web, tablear nums, tabular nums, tabularnum, zero cls, zero clc, cumilative layout shift, cummulative layout shift, svlete, svelt, slevte, sveltejs template, vitejs, vite 5 template, lucide icons svlete, csb app deploy, codesanbox, codesandbx, dunesandbox, resveration, reservation form dialog, reservaton, book a seat, reserve a seet, seat reserver, dialoge modal, modal dialog native, over scroll contain, overscrol behavior.

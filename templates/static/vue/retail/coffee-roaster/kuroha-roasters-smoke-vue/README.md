# Kuroha Roasters · 黒羽焙煎所 — Business / Hospitality Portfolio (Vue 3.5 + Three.js Smoke & Embers shader)

> **CATEGORY TAG: `Business / Hospitality Portfolio`**
> (also indexed as: coffee roastery website, specialty coffee shop site, café & tasting bar template, restaurant & bar one-pager, hospitality business site, small-business café template, menu showcase site, roast list site, booking template, Three.js shader hero, WebGL smoke & embers hero, Vue 3.5 template, anti-slop v2-grade template)

**Kuroha Roasters** is a complete, working single-page site for a fictional nine-seat specialty coffee roastery and tasting bar in Fitzroy, Melbourne. It takes the calm, zero-slop craft of **Kurokawa Noodle House v2** (the 2026-12-24 build) and carries that standard into a different trade and a different stack: **Vue 3.5 + Vite 5.4 + Three.js**. Over a real, copyright-free espresso photograph it runs a **genuine GPU fragment shader** — domain-warped value-noise FBM smoke rising through the frame with three layers of hashed, flickering ember flecks — live-probed pixel by pixel in the verification harness. Below the hero: a six-coffee hover-expanding roast accordion (vertical tap accordion on phones), three 3D flip craft cards, a scroll word-scrub story with three guest notes, a live Open/Closed tasting-bar panel computed on the Melbourne clock, a validated native `<dialog>` booking sheet that issues a `KH-####` receipt and a prefilled `mailto:` draft, a 2px copper scroll progress rail, and magnetic CTAs.

| | |
|---|---|
| **Live preview** | **https://3wd2l2.csb.app/** (CodeSandbox sandbox id `3wd2l2`, static template) |
| **Editor** | https://codesandbox.io/s/3wd2l2 |
| **Category** | **Business / Hospitality Portfolio**: a working roastery site with a roast list, craft story, live hours, tasting-bar location and a validated booking flow |
| **Subject** | Kuroha Roasters (黒羽焙煎所): five single origins + house blend, 12 kg drum roasted Tue/Fri, 9-seat tasting bar, Fitzroy, Melbourne (fictional) |
| **Stack** | **Vue 3.5.13** (`<script setup>`, `ref`, `reactive`, `computed`, `watch`, custom directives) · **Vite 5.4.21** · **Three.js 0.170.0** (one full-screen `ShaderMaterial` quad) · **lucide-vue-next 0.468.0** (1.75px stroke, `currentColor`) · zero runtime CSS frameworks · zero remote CDN |
| **Palette** | Deep espresso-charcoal `#0D0A08` (60%) · roasted slate `#17120F` (30%) · crisp warm-white ink `#F5F1EB` + muted stone `#A99E93` (ink) · burnt copper-amber `#D96B27` (10% accent / CTA / scroll rail / active nav) · matcha-sage `#6B9080` (subtle second accent on tasting lines and open status) |
| **Type** | **Newsreader** variable (opsz 6–72, wght 300–700, normal + italic) · **Hanken Grotesk** variable (wght 400–700, normal + italic) · **Shippori Mincho** 500/700 subset to 18 Japanese glyphs (`黒羽焙煎所 豆 焙 物語 店 仕入 抽出 珈琲 一杯 火`). All self-hosted WOFF2 inlined as `data:` URIs, zero Google Fonts / CDN requests at runtime |
| **Hero** | Real 2400×1350 WebP espresso photograph (Pexels 38895658, Mike C) + **Three.js FBM smoke & warm-ember WebGL overlay** (GPU-light 1.05 MP budget, paused off-screen, one static frame under reduced motion, CSS fallback without WebGL) + 100svh stage |
| **Imagery** | 11 real copyright-free Pexels photographs, downloaded at 2400 px, cropped and exported to WebP (q 66–74, 0.82 MB total), all inlined — zero external image hosts at runtime. Full credits in §9 |
| **Interactions** | WebGL smoke/ember shader (live, pause, resume, static, fallback) · 2px copper scroll progress rail · glass header on scroll + **active nav scroll-spy** (`is-active` + `aria-current`) · hover-expanding roast accordion (hover / click / Arrow keys / Home / End / mobile tap-toggle) · 3D flip craft cards (click / Enter / hover flip with click-lock, `aria-pressed`) · scroll reveal + 8-word statement scrub · **live Open/Closed status** on the Melbourne clock (refreshes every 30 s) · validated booking `<dialog>` (inline errors → `KH-####` receipt → prefilled `mailto:` draft → reset / Esc / backdrop / close) · full-screen mobile drawer with staggered links · magnetic CTAs and nav links |
| **Verification** | **596 / 596 checks passed · 0 failed** on the **live csb.app URL** across `1440×900` desktop (154), `390×844` mobile (144), `844×390` landscape (144) and `prefers-reduced-motion` (154), and **596 / 596** on local `dist/` with identical profiles. 0 console/page/network errors, 0px overflow, **CLS 0.00001 / 0 / 0 / 0.00001** (load) and **0** on the full scroll tour, 17/17 `<img>` painted, smoke pixel probes (warm mean RGB ≈ [228, 199, 155], signature changes over time), worst-case copy contrast **≥ 7.16:1** over photos, Hover-Delta on every interactive surface, 44px targets, zero anti-slop tells |
| **Screenshots** | `downloads/kuroha-roasters-live.png` (1440×900 live hero) · `downloads/kuroha-roasters-accordion.png` (1440×900 hover accordion, Ethiopia Guji expanded) · `downloads/kuroha-roasters-mobile.png` (390×844 mobile hero) · extras: `kuroha-roasters-mobile-accordion.png`, `kuroha-roasters-craft.png`, `kuroha-roasters-visit.png`, `kuroha-roasters-receipt.png` |
| **Build** | `npm install && npm run build` → `dist/` (**2.2 MB text-only**: `index.html` 1.19 kB · CSS 508.6 kB incl. 6 inlined WOFF2 faces · app JS 1,724.4 kB incl. Vue, Three.js, Lucide, 11 inlined WebP photos). 4 files, 2,234,199 chars on CodeSandbox |
| **Repo paths** | Template: `templates/kuroha-roasters-smoke-vue/` · Work assets: `kuroha-work/` · Verify harness: `kuroha-verify/` |

> **Fictional sample content.** Kuroha Roasters, Aiko Kuroha, every coffee, price (AUD), hour, address (`11 Wattle Lane, Fitzroy VIC 3065, Melbourne`), phone (`(03) 5550 0182`), email (`bar@kuroha.example`) and booking reference are illustrative demo data written for this template. Nothing here records a real roastery, person or booking. The booking form sends no message; the email draft opens in the visitor's own mail client. Edit `src/data/site.js` to replace the content.

---

## 1. What this build is (and how it relates to Kurokawa v2)

Kurokawa Noodle House v2 set the bar on 2026-12-24: a working hospitality site, rewritten in a real counter's voice, with every subtle AI tell removed. Kuroha Roasters is the next trade over — a specialty roastery — and the brief was specifically to bring "that exact level of visual calm, zero-slop craft, and tactile hospitality" while upgrading the hero with a **real Three.js Smoke & Warm Embers WebGL overlay** gently rising through dark roasted photography.

What carries over from the Kurokawa v2 standard:
- The zero-AI-slop copy rules (plain sentences, no em dashes, no middle-dot chains, no ALL-CAPS eyebrows, no `→` arrows in buttons, no `01/02/03` decorative numbers, no period-slogan headlines).
- The craft rulebook (`ui-skills-craft-rules.md`): concentric radii, 2px optical button padding, `oklch(1 0 0 / 0.1)` inset photo outlines, `@media (hover: hover)` around hover styles, `-webkit-tap-highlight-color: transparent`, `overscroll-behavior: contain` on overlays, ≥44 px touch targets, `tabular-nums`, `aspect-ratio`, `text-wrap: balance/pretty`, self-hosted WOFF2 fonts, `prefers-reduced-motion` static fallback.
- The connected vertical scroll flow: sticky scroll-spy header → hero → hover-expanding accordion → 3D flip craft cards → scroll word-scrub story + notes → visit/hours/map/booking → footer.
- Two restrained modules adapted read-only from `component-packs/`: `chapter-spine-scrubber` → the 2px scroll progress rail; `follow-text`'s pointer-spring → the magnetic CTA pull. `component-packs/` and `effects-shelf/` were **never edited**.

What is genuinely new here:
1. **Vue 3.5** (`<script setup>`) instead of Svelte 5 — refs, reactive stores, custom directives (`v-reveal`, `v-magnet`).
2. **A real Three.js smoke & embers shader** on the hero, with lifecycle management (IntersectionObserver pause, tab-hidden pause, static reduced-motion frame, WebGL fallback) and a `readPixels` probe so verification can prove it paints.
3. **A live Open/Closed note** for the tasting bar, computed in `Australia/Melbourne` with `Intl.DateTimeFormat` and refreshed every 30 seconds.
4. **A prefilled `mailto:` draft** attached to the `KH-####` booking receipt (subject + body seeded with reference, name, date, seating, seats and notes).
5. **New type pairing and palette**: Newsreader / Hanken Grotesk / Shippori Mincho on espresso-charcoal, roasted slate, rice ink, burnt copper and a quiet matcha-sage.

---

## 2. Anti-AI-slop audit (the 20 Charles Liu indicators)

| # | Indicator | Kuroha verdict |
|---|---|---|
| 1 | Tags & pills above headings | None. Roast notes are plain copper text; no pill badges. Only two pills exist, both for content: the copper CTA and the small "Today" marker in the hours table. |
| 2 | Excessive italics | Italic Newsreader appears only in the three guest-note quotes. |
| 3 | Instrument Serif | Not used. Newsreader (display) + Hanken Grotesk (body) + Shippori Mincho (JP accents). |
| 4 | Negative kerning everywhere | Eased to -0.015em / -0.02em; no crushed display tracking. |
| 5 | Over-the-top detailed UI | No HUD, no telemetry, no counters, no coordinates. The only chrome is the 2px progress hairline, the header and the booking dialog. |
| 6 | Overusing dividers | Hairlines only on the hours table, note tops, drawer links, map frame and dialog summary. Card groups breathe with whitespace. |
| 7 | Washed-out shades & opacities | Solid tokens; opacity only for photo scrims and the statement's dim words. |
| 8 | Containers with borders | Borders only where structure requires (flip faces, hours card, map frame, dialog, inputs, status note). |
| 9 | Overly detailed diagrams | None. The map is a quiet stylised sketch of Wattle Lane. |
| 10 | Verbose, redundant text | Every heading is followed by one short grounded sentence; copy is cut to 1–2 lines. |
| 11 | Code breadcrumbs | None. |
| 12 | Section numbering | None on the site. |
| 13 | Eyebrows above headings | Zero. Section heads are an `<h2>` and a lede; the hero's JP accent (`黒羽焙煎所`) is a quiet glyph line with no rule and no eyebrow class. |
| 14 | Dithering | None. |
| 15 | ASCII images | None. |
| 16 | Squiggles | None. |
| 17 | Excessive mono fonts | No mono font on the site at all. Numbers use Hanken Grotesk with `tabular-nums`. |
| 18 | ALL CAPS subtitles | Zero `text-transform: uppercase` in the stylesheet or computed DOM (harness-enforced on every visible element). |
| 19 | Gradient backgrounds | Only dark photographic scrims and quiet surface gradients over near-black; no glowing mesh or pastel gradient behind heroes or cards. |
| 20 | Periods in titles | None: `Roasted small, poured hot`, `The roast list`, `Sourced, roasted, poured`, `From a single drum in Fitzroy`, `Come by the bar`, `Notes from the bar`. |

Harness-enforced anti-slop checks (every profile, local and live): zero uppercase text-transform anywhere, zero em dashes (—) in visible text, zero `→`/`↗` glyphs in visible text, zero `·` middle dots, zero ALL-CAPS headings/eyebrows, zero decorative `01/02/03` numbers, zero arrow glyphs in buttons or links, and no `text-transform: uppercase` anywhere in the built stylesheet.

---

## 3. Distinct effects vocabulary

1. **Three.js Smoke & Warm Embers shader** (the centrepiece): a single full-screen quad (no camera rig, no geometry beyond a 2×2 plane) running a domain-warped 4-octave value-noise FBM plume plus three layers of hashed, flickering ember cells. Straight-alpha output composited over the photograph (`NoBlending`, `premultipliedAlpha: false`). Internal resolution is capped at a ~1.05 MP budget (DPR ≤ 1.5) because the effect is soft; measured 1296×810 on desktop, 585×1266 on mobile, 1266×585 on landscape. See §8.
2. **Round embers on every aspect**: ember cells are squared in screen space and their count adapts to aspect (15 on phones → 8 on wide screens), so flecks stay circular at any viewport. They rise through the lower 60% of the hero with per-cell sway and flicker, masked to a soft column above the espresso pour.
3. **Scroll progress hairline**: a fixed 2px copper rail along the top edge whose `scaleX` tracks page progress (adapted read-only from `chapter-spine-scrubber`); harness-verified to match `scrollProgress` within 0.002 at mid-page and reset to 0.
4. **Hover-expanding roast accordion (desktop)**: six cards, `flex-grow 1 → 4.4` over 640 ms `cubic-bezier(.22,1,.36,1)`, vertical name spines, body revealed with `grid-template-rows 0fr → 1fr` over 560 ms; open width > 380 px vs closed ~120–130 px at 1440. Hover only on hover-capable pointers; click also selects.
5. **Vertical tap accordion (mobile / landscape)**: the same six roasts become stacked cards; tap toggles, the chevron rotates 180°, `grid-template-rows` expands a 16:9 photo + body + meta + price; tapping again collapses the panel to 0 px.
6. **3D flip craft cards**: `perspective 1500px`, `preserve-3d`, `rotateY(180deg)` over 760 ms ease-out. Flip on click / Enter / Space (locked, `aria-pressed`), and **hover flip on fine pointers** that reverts on leave unless the card is locked. Hover lift −6 px (hover-capable pointers only).
7. **Scroll-reveal story + word scrub**: IntersectionObserver reveal (`translateY 22px → 0`, opacity) with staggered delays; the 8-word statement ("Roasted on Tuesday, in your cup by Friday") ramps from 16% → 100% opacity from the section's viewport position.
8. **Live Open/Closed note**: computed in Melbourne time via `Intl.DateTimeFormat` with an hour/minute parse fallback; text forms are `Open now, until 4pm` / `Closed, opens today at 7am` / `Closed, opens Friday at 8am` (with `tomorrow` for the next day). The current weekday row is highlighted with a small "Today" marker. Refreshes every 30 s.
9. **Origin-aware dialogs**: native `<dialog>` + `@starting-style` + `transition-behavior: allow-discrete`. Booking opens in 240/280 ms (scale `0.97` → 1, 12 px rise) and exits in 150 ms; the mobile drawer drops from the top in 300 ms and exits in 150 ms, with links staggering at 45 ms intervals.
10. **Header glass + scroll-spy**: transparent with a top scrim over the hero; blurred espresso glass with a hairline once `scrollY > 32`; the active nav link gets `is-active` + `aria-current="true"` and a copper underline. A 150 ms signature poll (`scrollY | innerHeight | scrollHeight`) backs up the scroll listener so programmatic jumps and coalesced scroll events still update the spy and rail.
11. **Magnetic CTAs**: fine-pointer pull of ±6 px on the hero button, ±5 px on the Visit button and ±3 px on nav links; resets on leave; disabled for touch and reduced motion (`v-magnet` directive, adapted from `follow-text` in `component-packs/2026-12-05-portfolio-motion-effects`, read-only).
12. **SVG map pin pulse**: one quiet copper ring on Wattle Lane (animation disabled under reduced motion).
13. **Booking receipt → mailto draft**: valid submit generates `KH-####`, shows date / seating / seats, a demo notice, a copper "Open the email draft" link (`mailto:bookings@kuroha.example?subject=…&body=…`) and a ghost "Back to the roastery" button.
14. **WebGL fallback**: when `getContext('webgl')` returns null, the canvas reports `data-state="fallback"` and a CSS radiance layer (two soft radial glows with a slow drift) takes over — harness-tested in a separate desktop context with WebGL disabled.

---

## 4. Palette, typography & design tokens

### 4.1 60-30-10 palette + WCAG 2.1 contrast

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--ink` | `#0D0A08` | 60%: deep espresso-charcoal ground (never pure black, never cream) | — |
| `--ink-2` | `#17120F` | 30%: roasted slate surfaces (cards, hours panel, dialog) | rice 16.5:1 · stone **7.08:1** |
| `--ink-3` | `#211913` | hover surface | — |
| `--rice` | `#F5F1EB` | primary ink: crisp warm white | on ink **17.54:1** |
| `--stone` | `#A99E93` | muted ink: ledes, captions, non-photo labels | on ink **7.52:1** |
| `--stone-hi` | `#C2B8AD` | muted ink over photos (roast meta labels, price units) | on a 0.9 ink scrim over white **8.05:1** |
| `--copper` | `#D96B27` | 10%: burnt copper-amber for CTA, focus ring, active nav underline, scroll rail, map pin | ink on it **5.72:1** · on ink 5.72:1 |
| `--copper-hi` | `#EC7C36` | CTA hover | ink on it ~6.5:1 |
| `--copper-text` | `#F29A5E` | copper that clears 7:1 as small text (roast note, JP accent, flip back JP, dialog JP) | on ink **8.98:1** · on 0.9 scrim **7.16:1** |
| `--sage` | `#6B9080` | subtle matcha-sage accent (open status dot, ring) | decorative; on ink 5.57:1 |
| `--sage-text` | `#9CC0AF` | sage as text (tasting lines, craft JP) | on 0.9 scrim **7.92:1** |
| `--line` / `--line-strong` | `rgba(245,241,235,.13/.28)` | hairlines, inputs | — |
| `--photo-line` | `oklch(1 0 0 / 0.1)` | 1px inset outline on every content photo | — |

**Measured copy contrast over photography** (harness, worst case = scrim at 0.9 alpha composited over a pure white photo): roast note 7.16, roast name 13.97, description 12.01, tasting line 7.92, meta labels 8.05, meta values 13.97, price 13.97, price unit / bag 8.05; flip back JP 7.39, body 13.13, spec labels 8.32, spec values 14.44. Everything clears the 7:1 bar.

The canvas stays dark end to end: no warm cream or bone background anywhere.

### 4.2 Typography (all self-hosted, zero CDN)

| Face | Files | Axes / weights | Size | Used for |
|---|---|---|---|---|
| **Newsreader** (Production Type, SIL OFL 1.1) | `newsreader-normal-300_700.woff2` · `newsreader-italic-300_700.woff2` | variable `opsz 6–72`, `wght 300–700`, normal + italic | 128.9 + 143.4 kB | wordmark, hero H1, section titles, roast names, flip titles, note quotes (italic), statement, dialog title |
| **Hanken Grotesk** (Hanken Design Co., SIL OFL 1.1) | `hankengrotesk-normal-400_700.woff2` · `hankengrotesk-italic-400_700.woff2` | variable `wght 400–700`, normal + italic | 33.9 + 34.8 kB | body copy, nav, labels, tables, forms, buttons; every number uses `tabular-nums` |
| **Shippori Mincho** (FONTDASU, SIL OFL 1.1) | `shippori-kuroha-500.woff2` · `shippori-kuroha-700.woff2` | static 500 / 700, **subset to 18 glyphs** with fontTools | 4.1 + 4.2 kB | JP accents only: `黒羽焙煎所` (brand, hero, drawer, dialog, footer), `豆 焙 物語 店` (drawer), `仕入 焙煎 抽出` (craft cards), `一杯 珈琲 火` (reserved) |

Generated into `src/styles/fonts.css` by `kuroha-work/fetch_fonts.py` (`@font-face … src: url(data:font/woff2;base64,…)`, `font-display: block` so the swap never shifts layout).

**Verified Japanese:**
- `黒羽焙煎所` (くろは ばいせんじょ, *Kuroha Baisenjo*): 黒羽 "black feather" (the brand) + 焙煎所 "roastery".
- `仕入` (しいれ, *shiire*): sourcing / procurement · `焙煎` (ばいせん, *baisen*): roasting · `抽出` (ちゅうしゅつ, *chūshutsu*): extraction / brewing.
- `豆` bean · `焙` roast · `物語` story · `店` shop (mobile drawer accents).

### 4.3 Tokens (`:root`)

```css
--ink:#0D0A08; --ink-2:#17120F; --ink-3:#211913; --rice:#F5F1EB; --stone:#A99E93;
--stone-hi:#C2B8AD; --copper:#D96B27; --copper-hi:#EC7C36; --copper-deep:#B8551C;
--copper-text:#F29A5E; --sage:#6B9080; --sage-text:#9CC0AF;
--line:rgba(245,241,235,.13); --line-strong:rgba(245,241,235,.28);
--photo-line:oklch(1 0 0 / .1);
--r-sm:10px; --r-md:12px; --r-lg:20px; --r-xl:22px; --r-pill:999px;
--gutter:clamp(20px,4.2vw,56px); --maxw:1280px; --header-h:72px;
--font-display:'Newsreader','Shippori Mincho',Georgia,serif;
--font-body:'Hanken Grotesk','Helvetica Neue',Arial,sans-serif;
--font-jp:'Shippori Mincho','Hiragino Mincho ProN',serif;
--ease-out:cubic-bezier(.22,1,.36,1);
```

### 4.4 ui-skills.com craft rules applied

- **Concentric radii** (`outer = inner + padding`): roast panel 20 px → mobile figure 10 px with a 10 px inset; flip cards 20 px; hours card 20 px; dialog 22 px; inputs 12 px; map frame 12 px.
- **Optical buttons**: text-only pills `padding: 0 24px`, min-height 48 px; icon buttons 44×44 px; Lucide icons at `strokeWidth={1.75}` in `currentColor`; buttons carry no arrow glyphs.
- **Photo outlines**: `outline: 1px solid oklch(1 0 0 / 0.1); outline-offset: -1px` on roast photos, mobile roast figures, flip backs and the story figure.
- **Hover only where hover exists**: every `:hover` rule lives inside `@media (hover: hover)`; JS hover expansion and `v-magnet` check `matchMedia('(hover: hover)')`; `-webkit-tap-highlight-color: transparent` on `:root` and controls.
- **Overlay scroll containment**: `overscroll-behavior: contain` on `.booking` and `.drawer`.
- **Origin-aware, exit-faster motion**: ease-out opens only; no `ease-in` curve, no `scale(0)`; dialog 280 ms open / 150 ms close; drawer 300 ms open / 150 ms close.
- **Playbook rules**: `aspect-ratio` on every media box (hero 16/9, roasts 16/9, flip backs 4/5, story 16/9, map 2/1); `text-wrap: balance` on headings, `pretty` on paragraphs; `tabular-nums` on prices, hours, meta values, rail prices and receipt values; ≥44 px touch targets on every visible interactive element (harness-measured).

---

## 5. Source map

```
templates/kuroha-roasters-smoke-vue/
├─ index.html                    meta, theme-color #0D0A08, SVG coffee-bean favicon, #app mount
├─ package.json                  vue 3.5.13 · three 0.170.0 · lucide-vue-next 0.468.0 · vite 5.4.21 · @vitejs/plugin-vue 5.2.4
├─ vite.config.js                base './', assetsInlineLimit 16 MB, cssCodeSplit false, target es2020
├─ sandbox.config.json           {"template":"static"} (CodeSandbox Define API static hosting)
├─ README.md                     this file
├─ src/
│  ├─ main.js                    createApp + v-reveal / v-magnet directives + fonts.css + main.css
│  ├─ App.vue                    skip link · ScrollRail · SiteHeader · HeroStage · RoastAccordion · CraftCards · StorySection · VisitSection · SiteFooter · BookingDialog
│  ├─ data/site.js               ALL copy + image imports + HOURS + getOpenStatus() + clock()
│  ├─ lib/ui.js                  reactive { bookingOpen } store + openBooking / closeBooking
│  ├─ lib/debug.js               window.__kuroha.snapshot() aggregator (registerDebug)
│  ├─ directives/reveal.js       v-reveal: IntersectionObserver reveal (delay number or {delay})
│  ├─ directives/magnet.js       v-magnet: fine-pointer magnetic pull, touch/reduced-motion off
│  ├─ three/smoke.js             Three.js FBM smoke & ember shader: mountSmoke(canvas) → { snapshot, probe, destroy }
│  ├─ components/
│  │  ├─ ScrollRail.vue          2px copper scroll progress hairline (scaleX) + scroll debug part
│  │  ├─ SiteHeader.vue          glass-on-scroll header, scroll-spy, mobile drawer <dialog>, debug nav part
│  │  ├─ HeroStage.vue           100svh hero: photo + scrim + smoke canvas + copy + CTA + scroll cue
│  │  ├─ RoastAccordion.vue      6-coffee hover/tap accordion, keyboard, ARIA, debug roast part
│  │  ├─ CraftCards.vue          3 flip cards: click/Enter lock + hover flip on fine pointers, debug craft part
│  │  ├─ StorySection.vue        2 paragraphs + 16:9 figure + 8-word statement scrub + 3 guest notes
│  │  ├─ VisitSection.vue        address, demo note, SVG map, contacts, live status + 7-day hours, CTA, debug visit part
│  │  ├─ SiteFooter.vue          brand, JP, tagline, footer nav, fictional-template fine print
│  │  └─ BookingDialog.vue       native <dialog>: validation, KH-#### receipt, mailto draft, reset, focus, debug booking part
│  ├─ styles/fonts.css           6 self-hosted @font-face data URIs (Newsreader, Hanken Grotesk, Shippori Mincho)
│  ├─ styles/main.css            full design system (~1,900 lines, see §4)
│  └─ assets/img/                11 WebP photos (hero 2400×1350; roasts 1400×900; craft 900×1125; story 1400×788)
└─ dist/                         built output: index.html + assets/index-*.js + assets/style-*.css (text-only)
```

Work + verify folders (not part of the template): `kuroha-work/` holds the raw Pexels downloads, candidate contact sheets, fonts and `prep_assets.py`, `fetch_fonts.py`, `fetch_candidates.py`; `kuroha-verify/` holds the Playwright harness (`verify.mjs`, `lib.mjs`, `serve-lib.mjs`, `run.sh`, `verify-run.sh`, `deploy.py`, `live-shots.mjs`, `shots-long.mjs`, `shots/`, `verify-local.json`, `verify-live.json`).

---

## 6. Content data model (`src/data/site.js`)

Everything a remix needs lives in one file:

| Export | Shape | Used by |
|---|---|---|
| `BRAND` | `{ name, full, jp, headline, address[2], phone, email, bookings, since, timezone }` | header, hero, visit, footer, booking dialog |
| `NAV` | 4 `{ label, href }` — Roasts, Craft, Story, Visit | header, drawer, footer, scroll-spy |
| `DRAWER_JP` | `['豆','焙','物語','店']` | mobile drawer accents |
| `ROASTS` | 6 items: `{ id, name, note, price, bag, photo, alt, desc, tasting, meta: [[k,v],[k,v],[k,v]] }` | roast accordion (house + Ethiopia Guji, Colombia Huila, Kenya Nyeri, Panama Boquete, Brazil Cerrado raw) |
| `ROASTS_FOOTNOTE` | string | under the roast list |
| `PILLARS` | 3 items: `{ id, jp, title, icon, lead, body, photo, alt, specs: [[k,v]×3] }` | craft flip cards (Sourcing `仕入`, Roasting `焙煎`, Brewing `抽出`) |
| `STORY` | `{ title, paragraphs[2], statement, figureCaption, figureAlt }` | story section (statement = 8 words) |
| `NOTES` | 3 `{ quote, who, since }` | guest notes |
| `HOURS` | 7 `{ day, open, close }` (24h strings, Mon–Sun) | hours table + `getOpenStatus()` |
| `BOOKING_TIMES` | `['10:00','11:30','13:00','14:30']` | booking Seating select |
| `BOOKING_PARTIES` | `['1'…'6']` | booking Seats select |
| `getOpenStatus(now)` | `{ open, weekday, dayName, state: 'open'\|'closed', text }` | visit status note + debug snapshot |
| `clock(hhmm)` | `'7am'`, `'4pm'`, `'11:30am'` | hours table + status text |

`getOpenStatus` formats `now` in `BRAND.timezone` (`Australia/Melbourne`) with `Intl.DateTimeFormat` and falls back to the local clock if the runtime lacks timezone data. To move the roastery, change `BRAND.timezone`, `HOURS` and the address in one edit.

---

## 7. Interaction & state map

| Surface | Trigger | State | ARIA | Debug key (`window.__kuroha.snapshot()`) |
|---|---|---|---|---|
| Scroll rail | scroll / resize / 150 ms signature poll | `scaleX(progress)` | `aria-hidden` | `scrollProgress` |
| Header | scroll > 32 px | `.is-solid` glass + hairline | — | `scrolled` |
| Scroll-spy | section crossing 42% viewport line | active link `.is-active` | `aria-current="true"` | `activeSection` (null above the fold) |
| Mobile drawer | menu button / link / Esc / ✕ | native `<dialog>` open | `aria-haspopup`, `aria-expanded` | `drawerOpen` |
| Roast accordion | hover (fine desktop) / click / Arrow keys / Home / End / tap (≤879 px) | `active` index (0..5, `-1` on mobile closed) | `aria-expanded`, `aria-controls`, panel `aria-hidden`, `sr-only` label | `roastIndex`, `roastActive`, `roastDesktop`, `roastCount` |
| Craft flip cards | click / Enter / Space (lock) · hover (fine pointers, reverts on leave) | `locked[3]`, `hovering[3]` | `aria-pressed`, face `aria-hidden` | `craftFlipped`, `craftLocked` |
| Story statement | scroll position | word opacities 0.16 → 1 | static text | (DOM) |
| Visit status | load + 30 s interval | `data-state="open"\|"closed"` | text | `status`, `statusText`, `statusWeekday`, `open` |
| Booking dialog | Hero / Visit / Drawer CTA · submit · Esc · backdrop · ✕ | `ui.bookingOpen`, `form`, `errors`, `booking` | `aria-labelledby`, `aria-invalid`, `aria-describedby`, focus moves to first invalid field or Name | `bookingOpen`, `bookingRef`, `mailto` |
| Smoke shader | mount / scroll / visibility / reduced-motion change / resize | `mode: webgl\|static\|fallback`, `playing`, `paused`, `frames`, `time`, `w`, `h` | `aria-hidden` canvas | `smoke` (+ `window.__kuroha.smokeProbe()`) |

**Validation rules (booking):** Name ≥ 2 chars ("Please tell us who the tasting is for."); Email must match a simple `x@y.z` pattern ("We need a valid email to send the booking through."); Date required and not before today ("That date has passed. Pick today or later."); Seating must be one of the four sittings; Seats must be 1–6. Valid submit builds `KH-` + 4 digits, a long date label (`en-AU`), and the mailto draft:

```
mailto:bookings@kuroha.example?subject=Tasting booking KH-1234 for Thursday 24 December at 13:00&body=Reference: KH-1234 …
```

**Debug contract for QA:**

```js
window.__kuroha.snapshot() // { scrollProgress, activeSection, scrolled, drawerOpen, smoke:{...},
                          //   roastIndex, roastActive, roastDesktop, roastCount,
                          //   craftFlipped, craftLocked, status, statusText, statusWeekday, open,
                          //   bookingOpen, bookingRef, mailto }
window.__kuroha.smokeProbe() // { lit, mean:[r,g,b], sig, frames, time } — renders the current frame
                            //   and reads the buffer back with gl.readPixels
window.__kuroha.app          // { mounted, version:'1.0.0', built:'2026-12-24' }
```

---

## 8. Three.js Smoke & Warm Embers shader (`src/three/smoke.js`)

**Scene.** One `PlaneGeometry(2,2)` + `new THREE.Camera()` + a vertex shader that writes clip space directly (`gl_Position = vec4(position.xy, 0.0, 1.0)`). No lights, no textures, no post-processing, no loaders. `frustumCulled = false`.

**Fragment shader (`FRAG`)** — 4-octave value-noise FBM (`vnoise` + rotation between octaves):
- **Smoke:** `q = vec2((uv.x - 0.5) * aspect, uv.y)`; two warp fields (`warpA = fbm(q*1.4 - t)`, `warpB = fbm(q*2.2 - t*2)`) drive a domain-warped flow (`flow = q + vec2((warpA-0.5)*1.05, -t*1.1)`); `n = fbm(flow*1.3 + …)`, `n2 = fbm(flow*2.7 + …)`; `density = 0.68n + 0.32n2`. A soft column centred on the espresso pour (`plumeX = uv.x - 0.53 - (uv.y-0.3)*0.08`, gaussian `exp(-plumeX²·6)`) × vertical fade (`smoothstep(0,0.24,uv.y) · (1 - smoothstep(0.66,1.02,uv.y))`) × `smoothstep(0.38, 0.84, density) × 0.84`. Colour is warm grey `uSmoke (0.82,0.72,0.62)` mixed toward copper near dense pockets.
- **Embers:** `emberLayer(uv, cells, speed, seed)` builds screen-space-square cells (`p = vec2(uv.x*aspect*cells, (uv.y + time*speed)*cells)`), hashes each cell id for existence (`step(0.73, r1)` → ~27 % alive), offset, sway, size and flicker, and returns a crisp core (`smoothstep(size,0,d)`) plus a wide halo (`size*5.2`, weight 0.28). Three layers at base ×1.0, ×1.37 and ×1.9 with speeds 0.030 / 0.048 / 0.070; `baseCells = mix(15, 8, clamp((aspect-0.5)/1.1, 0, 1))` keeps phone and desktop densities similar. Masked to `smoothstep(0,0.10,uv.y) · (1 - smoothstep(0.46,0.90,uv.y))` and the same plume column.
- **Composite:** `alpha = clamp(smoke*0.94 + ember*0.9, 0, 0.94)`, `col = clamp((smokeColor*smoke + uEmber*1.45*ember) / max(alpha, 1e-4), 0, 1.6)`, soft edge fade at left/right. `gl_FragColor = vec4(col, alpha)` with `NoBlending` and `premultipliedAlpha: false`, so the browser composites the canvas over the photograph as `col*alpha + photo*(1-alpha)` — a true warm light haze, not a grey box.

**Lifecycle:**
- `mountSmoke(canvas)` → `{ snapshot(), probe(), destroy() }`.
- Render budget: `pixel budget 1,050,000` (DPR capped at 1.5; if `cssW*dpr × cssH*dpr` exceeds the budget it scales down proportionally because the effect is soft).
- **Pause:** `IntersectionObserver` on the canvas with thresholds `[0, 0.12, 0.3, 1]` pauses when less than ~12% of the hero remains on screen, so the shader never competes with the next section while scrolling. `visibilitychange` pauses when the tab is hidden. `sync()` starts/stops `requestAnimationFrame`.
- **Reduced motion:** `prefers-reduced-motion: reduce` renders exactly one fixed frame (`uTime = 6.5`), `mode: 'static'`, `frames: 1`, no loop. A live `change` listener switches modes if the OS preference flips.
- **Resize:** rAF-debounced; re-sizes the buffer and re-renders one frame in static mode (or the current frame if paused).
- **Fallback:** if `new THREE.WebGLRenderer(...)` throws (no WebGL), the canvas gets `data-state="fallback"`, `mode: 'fallback'`, and CSS shows `.hero__fallback` (radial warm glow + slow drift). `webglcontextlost` also drops to fallback.
- **Probe:** `probe()` renders the current frame and calls `gl.readPixels` over a 3-px stride to return `{ lit, mean:[r,g,b], sig, frames, time }` — `lit` is the fraction of sampled pixels with `alpha > 8`, `mean` is the mean straight-alpha colour of lit pixels, and `sig` is an 8×8 bucket signature used to prove the image changes over time.

**What the harness proved (final build, local + live):**
- WebGL mode on desktop / mobile / landscape; `frames` advance (~1.6–2.0 s between probes → 30–40 rendered frames in that window under software SwiftShader); probe signature changes between samples; lit fraction 0.20–0.36 and warm mean ≈ `[226, 198, 155]` (r > g > b).
- Paused when scrolled to `#visit` (`paused: true`, `playing: false`), resumed at top.
- Reduced motion: `mode: static`, `frames: 1`, `time: 6.5`, probe lit ≈ 0.20, warm mean ≈ `[225, 196, 154]`, frame count does not advance over 0.9 s.
- WebGL-disabled context: `mode: fallback`, `data-state="fallback"`, fallback layer opacity > 0.5 with the drift animation, zero page errors.
- Internal buffers: 1296×810 desktop (1.05 MP), 585×1266 mobile, 1266×585 landscape.

---

## 9. Imagery credits & licences

All 11 photographs are free Pexels stock used under the **Pexels License** (free for commercial and personal use, no attribution required; credited here for provenance). Each was downloaded at `w=2400` (`auto=compress&cs=tinysrgb&fm=jpg`), cropped around its focus point and exported to WebP; no generative imagery is used anywhere on the site.

| File (src/assets/img/) | Size | Pexels photo | Photographer | Source |
|---|---|---|---|---|
| `hero.webp` | 2400×1350 | 38895658 — Barista crafting a perfect espresso shot in a café | Mike C | https://www.pexels.com/photo/barista-crafting-perfect-espresso-shot-in-cafe-38895658/ |
| `roast-house.webp` | 1400×900 | 9899785 — A cup of coffee with foam (espresso crema over beans) | Engin Akyurt | https://www.pexels.com/photo/a-cup-of-coffee-with-foam-9899785/ |
| `roast-ethiopia.webp` | 1400×900 | 31986822 — Pour-over coffee brewing in a Tokyo café | Gu Ko | https://www.pexels.com/photo/pour-over-coffee-brewing-in-tokyo-cafe-31986822/ |
| `roast-colombia.webp` | 1400×900 | 12165304 — Close-up of brown coffee beans spilling from a burlap sack | Boryslav Shoot | https://www.pexels.com/photo/close-up-of-brown-coffee-beans-12165304/ |
| `roast-kenya.webp` | 1400×900 | 14110998 — Cold brew coffee with ice in a glass on a dark table | Amar Preciado | https://www.pexels.com/photo/clear-drinking-glass-with-brown-liquid-14110998/ |
| `roast-panama.webp` | 1400×900 | 36613513 — Glass coffee dripper on a mug by the window | Vegetus Liang | https://www.pexels.com/photo/glass-coffee-dripper-on-a-mug-by-the-window-36613513/ |
| `roast-brazil.webp` | 1400×900 | 6007654 — Close-up of raw green coffee beans | Jimmy Ramírez | https://www.pexels.com/photo/close-up-shot-of-coffee-beans-6007654/ |
| `craft-sourcing.webp` | 900×1125 | 35994483 — Green coffee beans in a burlap sack | Yasin Onuş | https://www.pexels.com/photo/green-coffee-beans-in-burlap-sack-rustic-texture-35994483/ |
| `craft-roasting.webp` | 900×1125 | 6280319 — A person roasting coffee beans with smoke rising | Olha Ruskykh | https://www.pexels.com/photo/a-person-roasting-coffee-beans-6280319/ |
| `craft-brewing.webp` | 900×1125 | 30226597 — Espresso pouring from machine in café setting | Cemrecan Yurtman | https://www.pexels.com/photo/espresso-pouring-from-machine-in-cafe-setting-30226597/ |
| `story-roastery.webp` | 1400×788 | 4947415 — Coffee roasting machine in a café with bar seating | Maria Orlova | https://www.pexels.com/photo/coffee-roasting-machine-in-cafe-with-anonymous-barista-and-girlfriend-4947415/ |

Web export quality: hero q74, roasts q68, craft q68, story q68 — **0.82 MB total** before base64 inlining.

**Code & font licences:** Vue 3.5 (MIT) · Three.js 0.170 (MIT) · Lucide (ISC) · Vite (MIT) · Newsreader, Hanken Grotesk, Shippori Mincho (SIL OFL 1.1). All fonts are self-hosted WOFF2 data URIs; the template makes zero third-party requests at runtime apart from CodeSandbox's own preview wrapper when viewed on `csb.app`.

---

## 10. Responsive behaviour

| Breakpoint / query | What changes |
|---|---|
| ≥ 880 px | Desktop header nav; 6-column flex roast accordion with vertical spines and hover expansion; 3-column craft grid; 2-column story (5fr / 7fr); 2-column visit (1.1fr / 0.9fr); footer 2-column. |
| ≤ 1024 px | Hero copy max-width eases to 560 px. |
| ≤ 879 px (tablet portrait, phone, phone landscape) | Header height 64 px; nav hidden, menu button shown, drawer `<dialog>`; hero photo `object-position: 54% 50%` and stronger bottom scrim; roasts become a vertical tap accordion (photo hidden on the card, 16:9 figure inside the panel, chevron rotation, head row with price); craft 1 column (max 460 px); story, notes, visit and footer stack to 1 column; hero title widens to 14ch so "Roasted small," holds one line. |
| ≤ 520 px | Booking field row becomes 2 columns with Date spanning both; hours stay a two-cell table row (day + "7am to 4pm"). |
| `max-height: 560px` (phone landscape) | Hero copy sits 18 px from the bottom, title scales with `clamp(32px, 5.4vh + 1.6vw, 54px)`, lede and scroll cue hide, CTA keeps 44 px height. |
| `prefers-reduced-motion: reduce` | `scroll-behavior: auto`; all transitions/animations collapse to 0.001 ms; reveals and statement words are fully visible; smoke renders one static frame; cue arrow, map pulse and fallback drift stop. |

Verified at `1440×900`, `390×844`, `844×390` and `1440×900` reduced motion with **0 px** horizontal overflow before and after every interaction.

---

## 11. Accessibility & reduced motion

- Semantic landmarks (`header`, `main`, `section` with `aria-labelledby`, `footer`), a skip link to `#roasts`, one `h1` and ordered `h2`/`h3`.
- Roast accordion: each card is a full-size `<button>` with `aria-expanded`, `aria-controls` and an `sr-only` "name, price, note" label; the visual panel is `aria-hidden` when closed; keyboard `ArrowRight/Left/Up/Down`, `Home`, `End` move selection and focus.
- Flip cards: `<button aria-pressed>` controls the 3D flip; front/back faces swap `aria-hidden`; Enter/Space work natively.
- Drawer and booking are native modal `<dialog>`s: focus is trapped by the browser, Esc closes, backdrop click closes, focus returns to the opener. Booking moves focus to Name on open (twice — rAF + 70 ms — so `showModal()`'s own autofocus cannot win), to the first invalid field on error, and never leaves focus on a removed node.
- Form fields have visible labels, `autocomplete`, `aria-invalid` and `aria-describedby` error wiring; errors are plain sentences in a high-contrast salmon (`#F6A98F`).
- `:focus-visible` is a 2 px copper outline with 3 px offset (instant, no transition).
- Contrast: body ink 17.5:1 on ground; muted stone 7.52:1; every piece of copy over photography clears 7:1 against a worst-case 0.9 scrim over white (§4.1).
- Reduced motion: static smoke frame, no reveal motion, no statement scrub, no pulse, no cue nudge, no fallback drift, instant transitions; verified in the reduced profile's 154 checks.

---

## 12. Performance & Zero-CLS engineering

- **Text-only dist**: 3 files (`index.html`, one CSS bundle, one JS bundle) + `sandbox.config.json` on CodeSandbox; all photos and fonts are inlined as data URIs so the text-only Define API can host the site and there are no binary asset requests.
- **CLS**: every image has explicit `width`/`height` + `aspect-ratio` or absolute positioning; fonts use `font-display: block`; reveals animate only `opacity` and `transform`. Measured CLS: **load 0.00001 / 0 / 0 / 0.00001**, **full scroll tour 0 / 0 / 0 / 0** (desktop / mobile / landscape / reduced).
- **GPU-light shader**: 1.05 MP budget, 4-octave FBM (no 6–8 octave loops), three ember layers, no textures, `powerPreference: 'low-power'`, paused whenever <12% of the hero is visible or the tab is hidden. Under software SwiftShader in headless Chromium it still rendered 30–40 frames per sample window.
- **No blocking assets**: zero remote fonts, zero CDN scripts, zero image hosts, zero analytics. Only Vue + Three.js + Lucide bundled.
- **Bundle**: app JS 1,724.4 kB (Vue 3.5 + Three.js 0.170 + Lucide icons used + 11 embedded WebP) · CSS 508.6 kB (6 WOFF2 faces + full design system, 366.8 kB gzip). `chunkSizeWarningLimit` raised to 8000 for the single inline bundle.

---

## 13. Verification summary

**Harness:** `kuroha-verify/verify.mjs` (Playwright, Chromium with SwiftShader WebGL). Profiles: `desktop` 1440×900 · `mobile` 390×844 (touch, DPR 2) · `landscape` 844×390 (touch, DPR 2) · `reduced` 1440×900 `prefers-reduced-motion: reduce`. Live runs accept the CodeSandbox "proceed to preview" gate and ignore CodeSandbox host-origin noise (filtered by message text **and** location URL), counting every app error.

| Profile | Local (dist) | Live (csb.app) |
|---|---|---|
| desktop 1440×900 | **154 / 154** | **154 / 154** |
| mobile 390×844 | **144 / 144** | **144 / 144** |
| landscape 844×390 | **144 / 144** | **144 / 144** |
| reduced motion 1440×900 | **154 / 154** | **154 / 154** |
| **Total** | **596 / 596 · 0 failed** | **596 / 596 · 0 failed** |

Reports: `kuroha-verify/verify-local.json` and `kuroha-verify/verify-live.json` (per-check logs: `verify-local-*.log`, `verify-live-*.log`).

**What the 596 checks cover:**
- Load & assets: title, lang, meta description, theme-color, mounted app, three font families loaded, 17/17 images painted, palette tokens, body ground/ink, header mode, 0 px overflow.
- Hero: 100svh stage, H1 "Roasted small, poured hot", single-sentence lede, one copper "Book a tasting" pill, 44 px CTA and cue, copy inside viewport and clear of the header, no arrow glyphs.
- Smoke shader: ready flags, canvas covers hero, WebGL mode, lit pixels, warm colour (r > b), frames advance, pixel signature changes, 1.05 MP budget, pause off-screen, resume at top, static single frame under reduced motion, CSS fallback when WebGL is disabled.
- Scroll rail & scroll-spy: 2 px hairline, scaleX matches scrollProgress at mid-page, resets to 0, every section activates its nav link with `aria-current`, header solid state.
- Roast accordion: 6 coffees with expected ids, house open on load, ARIA wiring, hover expansion + measured flex width and panel height, Ethiopia meta/price text, closed panels `aria-hidden`, Arrow / End / Home / click, touch tap open + close + collapse to 0 px + 16:9 mobile figure, worst-case photo contrast ≥ 7.16:1.
- Craft cards: 3 cards unflipped, click flip + ARIA + back copy + matrix rotation + custom photo, click back, click again, keyboard Enter, hover flip + pointer-leave revert, Hover-Delta lift, back-face contrast ≥ 7.39:1, aspect-ratio and oklch outlines.
- Story: 2 paragraphs, 3 notes, 8-word statement, dim before scrub → fully lit after scroll (static under reduced motion).
- Visit: 7 hour rows, live status matches the independently computed Melbourne clock text, one "Today" row, demo address note, tel/mailto links, SVG map, tabular-nums, contrast.
- Booking dialog: opens from visit CTA with focus on Name, 6 fields, 4 sittings, seats 1–6, overscroll containment; empty submit → name + email errors + focus + no ref; invalid email; past date; valid submit → `KH-####` receipt, summary, demo note, prefilled `mailto:` (ref, name, seating, notes) matching snapshot; Esc closes; reopen resets and refocuses Name; close button; backdrop click closes.
- Mobile drawer (touch profiles): opens, 4 links + JP accents, Book a tasting, scrollable, link navigates to `#visit` and closes, Esc closes, drawer CTA opens booking.
- Desktop nav: link scrolls to `#craft` and sets `aria-current`.
- Hover-Delta: nav link, hero CTA, flip lift (computed style before/after hover).
- Anti-slop + craft audit: zero uppercase transform (DOM + CSS), zero em dashes, zero arrow glyphs, zero middle dots, zero ALL-CAPS headings, zero decorative numbers, zero arrow buttons, hover media, tap-highlight, overscroll, reduced-motion block, oklch outlines, no `scale(0)`.
- Touch targets ≥ 44 px on every visible interactive element; CLS load & scroll tour; zero console/page/network/HTTP errors.

### Commands

```sh
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH

# 1. build (text-only dist)
cd /workspace/templates/kuroha-roasters-smoke-vue && node node_modules/vite/bin/vite.js build

# 2. local verification (serves dist on 127.0.0.1:4499; one profile per process, merge results)
cd /workspace/kuroha-verify
CFG_FILTER=desktop   MERGE=0 ./run.sh verify.mjs > verify-local-desktop.log 2>&1
CFG_FILTER=mobile    MERGE=1 ./run.sh verify.mjs > verify-local-mobile.log 2>&1
CFG_FILTER=landscape MERGE=1 ./run.sh verify.mjs > verify-local-landscape.log 2>&1
CFG_FILTER=reduced   MERGE=1 ./run.sh verify.mjs > verify-local-reduced.log 2>&1

# 3. live verification against csb.app
URL=https://3wd2l2.csb.app/ TAG=live CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs
URL=https://3wd2l2.csb.app/ TAG=live CFG_FILTER=mobile,landscape,reduced MERGE=1 ./run.sh verify.mjs

# 4. deploy dist/ to CodeSandbox (text-only Define API, static template → new create-only sandbox id)
cd /workspace/kuroha-verify && python3 deploy.py

# 5. capture delivery screenshots from the live URL into downloads/
cd /workspace/kuroha-verify && ./run.sh live-shots.mjs

# 6. regenerate photos / fonts from source scripts
cd /workspace/kuroha-work && python3 prep_assets.py && python3 fetch_fonts.py
```

---

## 14. 5-minute cross-profession remix guide

1. **Copy** `templates/kuroha-roasters-smoke-vue/` to a new folder (never edit in place if the original is being kept as a reference).
2. **Swap the content** in `src/data/site.js`: `BRAND` (name, JP, headline, address, phone, email, timezone), `NAV`, `ROASTS` (6 entries; each needs `id, name, note, price, bag, photo, alt, desc, tasting, meta`), `PILLARS` (3 entries with `jp, icon, specs`), `STORY`, `NOTES`, `HOURS`, `BOOKING_TIMES`, `BOOKING_PARTIES`. Keep the copy rules: plain sentences, no em dashes, no ALL-CAPS, no middle-dot chains, no period slogans.
3. **Drop 11 photos** into `src/assets/img/` (names in §9) and import them at the top of `site.js`; keep `alt` text descriptive.
4. **Retune for a different trade**: swap the JP accents (update `JP_TEXT` in `kuroha-work/fetch_fonts.py`), change `--copper` / `--sage` / radii in `:root`, rename the section ids only if you also update `NAV` (the scroll-spy reads `NAV`). The smoke shader works unchanged for a fireplace, a tea house, a bakery or a whisky bar; raise `smoke *=` for a heavier plume or lower it for a whisper.
5. **Change the hero headline & lede** in `BRAND.headline` and `HeroStage.vue`; the H1 stays two lines at `max-width: 12ch` (14ch on phones).
6. **Rebuild** (`vite build`), run the harness in §13, deploy with `deploy.py`, capture live screenshots with `live-shots.mjs`. Update the live link, editor link and verification counts in this README.

---

## 15. Local development, build & deployment

- **Dev:** `npm install` then `npm run dev` (Vite 5.4, default port 5173). No environment variables, no API keys.
- **Build:** `npm run build` → `dist/index.html`, `dist/assets/style-*.css`, `dist/assets/index-*.js` (all text, 2.2 MB total). `base: './'` keeps the build portable to any sub-path.
- **Deploy:** `python3 kuroha-verify/deploy.py` reads `dist/`, adds `sandbox.config.json = {"template":"static"}` and POSTs a JSON `files` map to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. The response's `sandbox_id` is written to `kuroha-verify/deploy.json`; sandboxes are create-only without an account, so always share the newest id (currently `3wd2l2` → https://3wd2l2.csb.app/, editor https://codesandbox.io/s/3wd2l2). First direct visits can show CodeSandbox's "Yes, proceed to preview" anti-phishing gate; the harness and screenshot scripts click through it automatically.
- **CodeSandbox host chrome**: the live `index.html` is wrapped with CodeSandbox's banner/sse scripts; the delivery screenshots hide the host watermark chip via an injected style (`iframe[id^="sb__open-sandbox"], a[href*="codesandbox.io"][target="_blank"], …`), nothing in the template itself.

---

## 16. Credits & licences

- **Design standard:** built on the Kurokawa Noodle House v2 anti-slop bar (`templates/kurokawa-ramen-svelte-v2/`), `tools/design-skills/ui-skills-craft-rules.md`, `tools/design-skills/unslop-design-indicators.md` (Charles Liu's 20 indicators) and the `humanizer` v4.0.0 skill.
- **Read-only component inspiration:** `component-packs/2026-12-06-kinetic-tactile-ui-pack/src/components/chapter-spine-scrubber.js` (scroll progress hairline) and `component-packs/2026-12-05-portfolio-motion-effects` effect 08 `follow-text` (magnetic pull). Neither pack was modified.
- **Photography:** 11 Pexels photos under the Pexels License (table in §9).
- **Fonts:** Newsreader (Production Type, SIL OFL 1.1) · Hanken Grotesk (Hanken Design Co., SIL OFL 1.1) · Shippori Mincho (FONTDASU, SIL OFL 1.1) — self-hosted WOFF2 subsets.
- **Libraries:** Vue 3.5.13 (MIT) · Three.js 0.170.0 (MIT) · lucide-vue-next 0.468.0 (ISC) · Vite 5.4.21 + @vitejs/plugin-vue 5.2.4 (MIT).
- **Template licence:** MIT, free to remix; all brand names, copy, prices, hours and addresses are fictional demo content.

---

## 17. Dense typo-tolerant keyword block (for main-site search)

**Primary keywords:** Kuroha Roasters, Kuroha, 黒羽焙煎所, specialty coffee roastery, coffee roastery website, coffee roaster template, micro roastery site, specialty coffee shop website, café website template, coffee tasting bar, tasting bar website, coffee menu website, roast list, single origin coffee site, house blend espresso, pour-over coffee site, cold brew, green coffee beans, coffee beans online, coffee subscription style landing page, Fitzroy coffee, Melbourne coffee roaster, hospitality business website, restaurant café one-pager, food and beverage business portfolio, small business coffee shop template, booking form template, table booking dialog, tasting booking, coffee shop hours and location, live open closed status, business portfolio template, Vue 3 template, Vue 3.5 template, Vue 3.5 Vite 5.4 template, vue composition API template, script setup template, Three.js hero, Three.js shader hero, WebGL overlay, GLSL smoke shader, FBM smoke shader, value noise shader, domain warping, warm embers shader, ember particles shader, steam shader, coffee steam effect, GPU light shader, shader pause offscreen, IntersectionObserver pause, prefers-reduced-motion static frame, WebGL fallback, CSS fallback, pixel probe, readPixels verification, Playwright verification, lucide-vue-next, self-hosted WOFF2, data URI fonts, Newsreader font, Hanken Grotesk font, Shippori Mincho subset, espresso charcoal palette, burnt copper accent, matcha sage accent, oklch inset photo outline, @media (hover: hover), -webkit-tap-highlight-color transparent, overscroll-behavior contain, 44px touch targets, tabular-nums, aspect-ratio, text-wrap balance, text-wrap pretty, scroll progress rail, scroll progress hairline, scroll spy header, sticky nav, glass header on scroll, magnetic CTA, magnetic button, hover-expanding accordion, expanding accordion menu, accordion slider, horizontal accordion, vertical mobile accordion, flex-grow hover accordion, tap accordion, 3d flip cards, flip card, craft cards, hover flip, click lock flip, scroll reveal, reveal on scroll, word-by-word reveal, word scrub statement, scroll word scrub, kinetic typography, svg map, pulsing map pin, native dialog, modal booking, modal reservation, origin-aware dialog, starting-style, allow-discrete, mailto draft, prefilled email, booking reference, KH-#### receipt, form validation, ARIA accordion, aria-expanded, aria-pressed, aria-current, skip link, focus visible, reduced motion fallback, zero CLS, no layout shift, text-only dist, codesandbox define api, csb.app, static template, single-page build, anti-slop template, zero AI slop, humanized copy, no all caps, no em dash, no arrow buttons.

**Common misspellings / typo aliases:** kuroha roasters, kuroha roster, kuroha rostery, kuroha roastery websit, kuroha coffee, kuroha cofee, kuroha coffe, kuroha kofi, kuroha roasters vue, kuroha roasters vue3, kuroha vue template, kuroha threejs, kuroha shader, kuroha smoke hero, kurroha, kurhoa, kuroh, kurhoa roasters, kuroha rostars, kuroha roaser, kuroha roastry, kuroha roasterry, kuroha baisenjo, 黒羽, 焙煎所, kuroha specialty cofee, specialty coffe roastery, speacialty coffee, specality coffee, roastery websit, rostery website, rosterry, roastery templete, coffee shop websit, cofee shop template, coffe shop site, café websit, caffe website, cafe shop template, coffee house website, coffe house, cofee house, espre sso, espresso hero, esspresso, espresso crema photo, pourover, pour over coffee, por over, coldbrew, cold-brew, cold brew coffe, grean coffee, green cofee beans, single-origin, single origen, single origion, roasts menu, rost menu, accordian menu, accordeon, accoridan, accordian slider, hover expand accordian, expandible accordion, flipcard, flip-cards, 3d flip card templete, craft card flip, scroll scrubed, scrubbed scroll, scrollscubbed, scrol scrub, word scrub, word reveal scroll, progres bar, progrss hairline, scroll rail, skroll spy, scrollspy, scroll-spie, scroll spy nav, magentic button, magnetik, magenetic cta, native dialog modal, dialoge modal, booking dialoge, resveration, reservaton, booking form validation, booking ref KH, mailto link draft, email draft prefilled, open closed status note, opening hours website, 7 day hours, hours table template, svg map pin, inline svg map, smoke shader threejs, smoke shader glsl, fbm shader, glsl noise shader, domain warp shader, embers shader, particles ember, steam overlay, webgl hero overlay, three.js hero shader, threejs vue, vue threejs template, vue 3.5 vite template, vue 3.5 composition api, vue script setup, vite 5.4 template, vite 5 template, lucide vue icons, lucide-vue-next, newsreader fontface, hanken grotesk, shippori mincho subset, fonttools subset woff2, self hosted fonts data uri, webp photos inlined, data uri webp, oklch outline, hover hover media query, tap highlight transparent, over scroll contain, overscrol behavior, touch target 44px, tabetular nums, tabular nums, tabularnum, aspect ratio images, text wrap balance, zero cls, zero clc, cumilative layout shift, cummulative layout shift, codesanbox, codesandbx, dunesandbox, csb app deploy, define api codesandbox, static sandbox, anti slpo, anti-slop, anti sloop, unslpo, unsloped, huminized copy, humanzied, all caps eye brow, allcaps eyebrow, emdash, em dash copy, arrow clutter, arrow buton, arrow buttons in cta, no arrow icons, zero ai slop, zeor ai slop, 20 slop indicators, charles liu unslop, ui skills craft rules, kurokawa v2 style, kurokawa standard, kurokawa roasters style, hospitality portfolio, hostpitality, hospitallity, buisness portfolio, business portfolo, portfolo templete, portofolio, portfoilio, portfolio templete.

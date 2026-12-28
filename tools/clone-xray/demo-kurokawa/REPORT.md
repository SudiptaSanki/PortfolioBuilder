# Clone X-Ray Report — Kurokawa Noodle House · 麺処 黒川

> **Target:** https://yhd7mh.csb.app/ · **Extracted:** 2026-12-25T00:29:17.934Z · **Viewport:** desktop 1440×900, mobile 390×844, landscape 844×390 · **Page:** 7641px tall, 599 DOM nodes · **Tool:** clone-xray 1.0.0
>
> Study reference only. Rebuild under 100% original branding, copy, and licensed/generated media — see the rebuild prompt at the end.

## At a glance

| Metric | Value |
| --- | --- |
| Screenshots | 41 (5 scroll steps, hover crops 32) |
| Unique colours | 15 · palette tokens 8 |
| Typography roles | 11 across 3 families (Shippori Mincho, Fraunces, Instrument Sans) |
| Hover effects | 16 captured (11 on hover, 5 on focus-visible) of 16 tested / 22 candidates |
| @keyframes | 2 — `cue-nudge`, `map-pulse` |
| Runtime animations | 2 from document.getAnimations() |
| Scroll choreography | 12 of 44 tracked elements change with scroll — scrollLinkedTransform 10, parallax 2, opacityReveal 8, clipReveal 0, sticky 1, fixed 1 |
| Sections | 12 regions · 16 headings · 15 images · 15 buttons · 16 links |
| Anti-slop audit | **8/8 passed** (100%) |
| Stack signatures | Svelte (svelte class hashes); Vite bundle (assets/index-[hash].js); Vite-style build (assets/*.js + assets/*.css) |

## 1. Screenshots (`shots/`)

| File | Size | Caption |
| --- | --- | --- |
| `shots/desktop-hero.png` | 1440×900 | Desktop hero at 1440×900 — Kurokawa Noodle House · 麺処 黒川 |
| `shots/desktop-scroll-1.png` | 1440×900 | Scroll step 1/5 — y=1348px (20%) |
| `shots/desktop-scroll-2.png` | 1440×900 | Scroll step 2/5 — y=2696px (40%) — The counter menu |
| `shots/desktop-scroll-3.png` | 1440×900 | Scroll step 3/5 — y=4045px (60%) — Broth, tare and noodles |
| `shots/desktop-scroll-4.png` | 1440×900 | Scroll step 4/5 — y=5393px (80%) — The river behind the stall |
| `shots/desktop-scroll-5.png` | 1440×900 | Scroll step 5/5 — y=6741px (100%) — Come sit at the counter |
| `shots/desktop-full.png` | 1440×5200 | Full desktop page (1440×5200, capped from 7641) |
| `shots/hover-1-rest.png` | 300×120 | Focus-visible #1 — a.skip-link "Skip to the menu" · rest |
| `shots/hover-1-focus.png` | 300×120 | Focus-visible #1 — a.skip-link "Skip to the menu" · focus-visible |
| `shots/hover-2-rest.png` | 300×120 | Focus-visible #2 — a.brand "Kurokawa 麺処 黒川" · rest |
| `shots/hover-2-focus.png` | 300×120 | Focus-visible #2 — a.brand "Kurokawa 麺処 黒川" · focus-visible |
| `shots/hover-3-rest.png` | 300×120 | Hover #3 — a.nav__link "Menu" · rest |
| `shots/hover-3-hover.png` | 300×120 | Hover #3 — a.nav__link "Menu" · hover |
| `shots/hover-4-rest.png` | 300×120 | Hover #4 — a.nav__link "Craft" · rest |
| `shots/hover-4-hover.png` | 300×120 | Hover #4 — a.nav__link "Craft" · hover |
| `shots/hover-5-rest.png` | 300×120 | Hover #5 — a.nav__link "Story" · rest |
| `shots/hover-5-hover.png` | 300×120 | Hover #5 — a.nav__link "Story" · hover |
| `shots/hover-6-rest.png` | 300×120 | Hover #6 — button.btn.btn--shu "Reserve a seat" · rest |
| `shots/hover-6-hover.png` | 300×120 | Hover #6 — button.btn.btn--shu "Reserve a seat" · hover |
| `shots/hover-7-rest.png` | 300×618 | Hover #7 — button.dish__hit "Kurokawa Tonkotsu, $24. House " · rest |
| `shots/hover-7-hover.png` | 300×618 | Hover #7 — button.dish__hit "Kurokawa Tonkotsu, $24. House " · hover |
| `shots/hover-8-rest.png` | 300×618 | Hover #8 — button.dish__hit "Ebi Miso, $26. Prawn and miso." · rest |
| `shots/hover-8-hover.png` | 300×618 | Hover #8 — button.dish__hit "Ebi Miso, $26. Prawn and miso." · hover |
| `shots/hover-9-rest.png` | 300×618 | Hover #9 — button.dish__hit "Kuro-mayu, $23. Charred garlic" · rest |
| `shots/hover-9-hover.png` | 300×618 | Hover #9 — button.dish__hit "Kuro-mayu, $23. Charred garlic" · hover |
| `shots/hover-10-rest.png` | 435×528 | Focus-visible #10 — button.flip__btn "Broth, flip the card for the m" · rest |
| `shots/hover-10-focus.png` | 435×528 | Focus-visible #10 — button.flip__btn "Broth, flip the card for the m" · focus-visible |
| `shots/hover-11-rest.png` | 435×528 | Focus-visible #11 — button.flip__btn "Tare, flip the card for the me" · rest |
| `shots/hover-11-focus.png` | 435×528 | Focus-visible #11 — button.flip__btn "Tare, flip the card for the me" · focus-visible |
| `shots/hover-12-rest.png` | 435×528 | Focus-visible #12 — button.flip__btn "Noodles, flip the card for the" · rest |
| `shots/hover-12-focus.png` | 435×528 | Focus-visible #12 — button.flip__btn "Noodles, flip the card for the" · focus-visible |
| `shots/hover-13-rest.png` | 300×120 | Hover #13 — a "(02) 5550 0142" · rest |
| `shots/hover-13-hover.png` | 300×120 | Hover #13 — a "(02) 5550 0142" · hover |
| `shots/hover-14-rest.png` | 300×120 | Hover #14 — a "counter@kurokawa.example" · rest |
| `shots/hover-14-hover.png` | 300×120 | Hover #14 — a "counter@kurokawa.example" · hover |
| `shots/hover-15-rest.png` | 487×120 | Hover #15 — button.btn.btn--shu "Reserve a seat" · rest |
| `shots/hover-15-hover.png` | 487×120 | Hover #15 — button.btn.btn--shu "Reserve a seat" · hover |
| `shots/hover-16-rest.png` | 300×120 | Hover #16 — a "Menu" · rest |
| `shots/hover-16-hover.png` | 300×120 | Hover #16 — a "Menu" · hover |
| `shots/mobile-hero.png` | 780×1688 | Mobile hero at 390×844 |
| `shots/landscape-hero.png` | 1688×780 | Landscape hero at 844×390 |

## 2. Design tokens — colour

Ranked by usage. Click a swatch in `viewer.html` to copy its hex; `tokens.css` ships every role as a `--xray-*` custom property.

| Token | Role | Hex | OKLCH | Chroma | Uses | Where |
| --- | --- | --- | --- | --- | --- | --- |
| `--xray-bg` | bg | `#0b1216` | `oklch(17.7% 0.014 234)` | 0.014 | 12 | section#top.hero, div.hero__stage, section#craft.section.craft, section#visit.section.visit |
| `--xray-surface-1` | surface | `#101c22` | `oklch(21.8% 0.021 231)` | 0.021 | 9 | li.dish, div.flip__face.flip__back, div.visit__hours.reveal |
| `--xray-surface-2` | surface | `#0d171c` | `oklch(19.7% 0.018 230)` | 0.018 | 3 | figure.visit__map, section#story.section.story, section#menu.section.menu |
| `--xray-accent` | accent | `#e4502d` | `oklch(62.9% 0.190 34)` | 0.19 | 17 | a.skip-link, button.btn.btn--shu, span.flip__icon, p.hero__jp |
| `--xray-ink` | ink | `#ede9df` | `oklch(93.4% 0.014 89)` | 0.014 | 178 | div.scroll-rail, span.brand__name, h1.hero__title, h2#menu-title.section__title |
| `--xray-ink-muted` | ink | `#9aa8a7` | `oklch(72.0% 0.016 192)` | 0.016 | 65 | span.brand__jp, p.section__lede, span.dish__jp, dt |
| `--xray-border` | border | `rgba(255, 255, 255, 0.1)` | `oklch(100.0% 0.000 90)` | 0 | 9 | div.dish__bg, img.flip__img, img |
| `--xray-accent-2` | accent | `#c7a063` | `oklch(72.8% 0.091 78)` | 0.091 | 8 | p.dish__tasting, span.flip__jp |

Other observed neutrals: `#060b0e` (6×), `#070c0f` (24×), `#000000` (6×), `#14252c` (3×), `#0f1b20` (3×), `#0c1519` (3×), `#0c161a` (1×)

**Text contrast vs `--xray-bg`:** `--xray-ink` 15.57:1 AA ✓ · `--xray-ink-muted` 7.67:1 AA ✓

**Accents:** `--xray-accent` `#e4502d` `oklch(62.9% 0.190 34)` · `--xray-accent-2` `#c7a063` `oklch(72.8% 0.091 78)`
**Borders:** `--xray-border` `#ffffff`

**Page-defined custom properties (`:root`):** `--ink`, `--ink-2`, `--ink-3`, `--rice`, `--stone`, `--shu`, `--shu-hi`, `--shu-deep`, `--brass`, `--line`, `--line-strong`, `--photo-line`, `--r-sm`, `--r-md`, `--r-lg`, `--r-xl`, `--r-pill`, `--gutter`, `--maxw`, `--content-x`, `--header-h`, `--font-display`, `--font-body`, `--font-jp`

## 3. Typography

| Role | Specimen | Family (stack) | Size / weight | Line-height · tracking | Colour |
| --- | --- | --- | --- | --- | --- |
| `display` | 出汁 | Shippori Mincho — `'Shippori Mincho', 'Hiragino Mincho ProN', 'Yu Mincho', serif` | 150px / 700 | 150px · normal | `#ede9df` α0.055 |
| `h1` | Fourteen hours, eight seats | Fraunces — `Fraunces, 'Shippori Mincho', 'Iowan Old Style', Georgia, serif` | 92.16px / 380 | 90.3168px · -1.8432px | `#ede9df` |
| `h2` | The counter menu | Fraunces — `Fraunces, 'Shippori Mincho', 'Iowan Old Style', Georgia, serif` | 56px / 400 | 58.24px · -0.84px | `#ede9df` |
| `h3` | Kurokawa Tonkotsu | Fraunces — `Fraunces, 'Shippori Mincho', 'Iowan Old Style', Georgia, serif` | 36px / 450 | 37.8px · -0.72px | `#ede9df` |
| `lead` | Every bowl starts the night before | Fraunces — `Fraunces, 'Shippori Mincho', 'Iowan Old Style', Georgia, serif` | 80.64px / 380 | 82.2528px · -1.2096px | `#ede9df` |
| `body` | Kurokawa Tonkotsu, $24. House bowl. 豚骨 Ku… | Instrument Sans — `'Instrument Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif` | 16px / 400 | 25.6px · normal | `#ede9df` |
| `button` | Reserve a seat | Instrument Sans — `'Instrument Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif` | 15px / 600 | 24px · 0.15px | `#0b1216` |
| `nav` | Menu | Instrument Sans — `'Instrument Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif` | 14.5px / 500 | 23.2px · 0.29px | `#ede9df` α0.86 |
| `caption` | The counter at 21:10, after the last seat… | Instrument Sans — `'Instrument Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif` | 12.5px / 400 | 20px · 0.25px | `#9aa8a7` |
| `small` | Lantern Lane | Instrument Sans — `'Instrument Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif` | 11px / 400 | 17.6px · 0.22px | `#ede9df` |
| `quote` | “I came in for the tonkotsu on a wet Tues… | Fraunces — `Fraunces, 'Shippori Mincho', 'Iowan Old Style', Georgia, serif` | 23px / 380 | 30.82px · -0.23px | `#ede9df` |

**Family pairing:** display `Shippori Mincho` + body `Instrument Sans`

**document.fonts:** `Fraunces` 300 700 (loaded) · `Fraunces` 300 700 (loaded) · `Instrument Sans` 400 700 (loaded) · `Instrument Sans` 400 600 (unloaded) · `Shippori Mincho` 500 (loaded) · `Shippori Mincho` 700 (loaded)

**@font-face:** `Fraunces` 300 700 (block) ← data:data:font/woff2…(88KB) · `Fraunces` 300 700 (block) ← data:data:font/woff2…(106KB) · `Instrument Sans` 400 700 (block) ← data:data:font/woff2…(39KB) · `Instrument Sans` 400 600 (block) ← data:data:font/woff2…(41KB) · `Shippori Mincho` 500 (block) ← data:data:font/woff2…(16KB) · `Shippori Mincho` 700 (block) ← data:data:font/woff2…(16KB)

## 4. Shape, spacing & elevation

- **Radii (by frequency):** `20px` ×26, `999px` ×5, `12px` ×2
- **Spacing values:** `12px` ×54, `1px` ×30, `6px` ×21, `10px` ×16, `14px` ×16, `2px` ×13, `24px` ×12, `9px` ×12, `11px` ×9, `28px` ×8, `22px` ×8, `5px` ×8
- **Spacing step:** 1px grid detected from the values above.
- **Concentric radii check:** no rounded parent/child pairs with ≤24px padding found
- **Box / text shadows:** `text-shadow: rgba(7, 12, 15, 0.85) 0px 1px 10px, rgba(7, 12, 15, 0.55) 0px 0px 24px` ×100; `text-shadow: rgba(0, 0, 0, 0.65) 0px 1px 14px` ×15; `rgba(0, 0, 0, 0.85) 0px 24px 60px -34px` ×6; `rgba(228, 80, 45, 0.55) 0px 10px 30px -12px` ×2
- **Grid column patterns (at 1440):** `324.656px  [1 tracks]` ×4; `316.656px  [1 tracks]` ×2; `324.672px  [1 tracks]` ×2; `590.859px  [1 tracks]` ×1; `repeat(3, ~375px @1440)  [3 tracks]` ×1
- **Container max-widths:** `100%` ×23, `1280px` ×7, `560px` ×5, `440px` ×5, `506px` ×3, `572px` ×3
- **Declared grid-template-columns (CSSOM):** `repeat(3, minmax(0px, 1fr))`, `minmax(0px, 5fr) minmax(0px, 7fr)`, `minmax(0px, 1.1fr) minmax(0px, 0.9fr)`, `1fr auto`, `1.25fr 1fr 0.72fr`, `minmax(0px, 1fr)`, `1fr`, `1fr 1fr`
- **CSS custom properties in stylesheets:** `--ink: #0b1216`, `--ink-2: #101c22`, `--ink-3: #16262d`, `--rice: #ede9df`, `--stone: #9aa8a7`, `--shu: #e4502d`, `--shu-hi: #f0633f`, `--shu-deep: #c8411f`, `--brass: #c7a063`, `--line: rgba(237, 233, 223, .14)`, `--line-strong: rgba(237, 233, 223, .3)`, `--photo-line: oklch(1 0 0 / .1)`, `--r-sm: 10px`, `--r-md: 12px`, `--r-lg: 20px`, `--r-xl: 22px`, `--r-pill: 999px`, `--gutter: clamp(20px, 4.2vw, 56px)`, `--maxw: 1280px`, `--content-x: max(var(--gutter), calc((100v…`

## 5. Hover effects & recipes

Methodology: Computed styles snapshotted at rest and after a real mouse move (page.mouse.move to element centre, transition-settle wait), plus ::before/::after pseudo-element snapshots. Cropped screenshots before/after are pixel-diffed. Elements with zero hover delta were retried with keyboard Tab focus (:focus-visible).

- Headless media check: `(hover: hover)` = **true**, `(pointer: fine)` = **true**. Headless Chromium on this host reports (hover: hover) = true, so hover-only @media rules apply. Real touch devices will not run these effects.
- Candidates discovered: 22 · tested: 16 · changed: 16 (hover 11, focus-visible 5) · unchanged: 0
- Classification counts: `outline-ring` ×5, `layout-shift` ×1, `radius` ×1, `color-shift` ×4, `pointer-micro-shift` ×5, `pseudo-sweep` ×3, `bg-fill` ×2, `shadow-glow` ×2, `layout-expand` ×3, `underline` ×2

### Hover #1 — "Skip to the menu" · `a.skip-link`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` + `layout-shift` · **Pixel diff:** 3.003% of crop (mean Δ 10.85) · **Transition:** `top` 180ms `cubic-bezier(0.22, 1, 0.36, 1)` · **Section:** (page)
- **Crops:** `shots/hover-1-rest.png` → `shots/hover-1-focus.png`

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `outlineColor` | `rgb(11, 18, 22)` | `rgb(228, 80, 45)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `3px` |
| element | `top` | `-90px` | `12px` |

```css
/* Hover #1 — "Skip to the menu" · a.skip-link · outline-ring + layout-shift · 180ms cubic-bezier(0.22, 1, 0.36, 1) */
@media (hover: hover) {
  .xray-hover-1 {
    transition: top 180ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xray-hover-1:focus-visible {
    outline-color: rgb(228, 80, 45);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 3px;
    top: 12px;
  }
}
/* note: this effect also changes layout properties (width/height/padding/position) — prefer transform-based equivalents in a rebuild. */
```

### Hover #2 — "Kurokawa 麺処 黒川" · `a.brand`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` + `radius` · **Pixel diff:** 2.833% of crop (mean Δ 2.79) · **Transition:** none declared · **Section:** header.site-header
- **Crops:** `shots/hover-2-rest.png` → `shots/hover-2-focus.png`

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `borderRadius` | `0px` | `4px` |
| element | `outlineColor` | `rgb(237, 233, 223)` | `rgb(228, 80, 45)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `3px` |

```css
/* Hover #2 — "Kurokawa 麺処 黒川" · a.brand · outline-ring + radius · no transition */
@media (hover: hover) {
  .xray-hover-2 {
    transition: border-radius 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-color 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-width 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-style 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-offset 200ms cubic-bezier(0.2, 0.7, 0.2, 1); /* synthesised — no transition was declared on the target */
  }
  .xray-hover-2:focus-visible {
    border-radius: 4px;
    outline-color: rgb(228, 80, 45);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 3px;
  }
}
```

### Hover #3 — "Menu" · `a.nav__link`

- **State tested:** hover · **Effect:** `color-shift` + `pointer-micro-shift` + `pseudo-sweep` · **Pixel diff:** 0.619% of crop (mean Δ 0.24) · **Transition:** `color` 180ms `ease` · **Section:** nav.nav
- **Crops:** `shots/hover-3-rest.png` → `shots/hover-3-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgba(237, 233, 223, 0.86)` | `rgb(237, 233, 223)` |
| element | `transform` | `none` | `matrix(1, 0, 0, 1, -0.09, 0.08)` |
| ::after | `transform` | `matrix(0, 0, 0, 1, 0, 0)` | `matrix(1, 0, 0, 1, 0, 0)` |

```css
/* Hover #3 — "Menu" · a.nav__link · color-shift + pointer-micro-shift + pseudo-sweep · 180ms ease */
@media (hover: hover) {
  .xray-hover-3 {
    transition: color 180ms ease;
  }
  .xray-hover-3:hover {
    color: rgb(237, 233, 223);
  }
  .xray-hover-3::after { content: ""; position: absolute; transform: scaleX(0); transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1); }
  .xray-hover-3:hover::after {
    transform: scaleX(1);
  }
}
/* note: the live target also applies a sub-pixel transform here from a pointer-follow (magnetic) script — ignored in this recipe. */
```

### Hover #4 — "Craft" · `a.nav__link`

- **State tested:** hover · **Effect:** `color-shift` + `pointer-micro-shift` + `pseudo-sweep` · **Pixel diff:** 0.542% of crop (mean Δ 0.22) · **Transition:** `color` 180ms `ease` · **Section:** nav.nav
- **Crops:** `shots/hover-4-rest.png` → `shots/hover-4-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgba(237, 233, 223, 0.86)` | `rgb(237, 233, 223)` |
| element | `transform` | `none` | `matrix(1, 0, 0, 1, 0.1, 0.08)` |
| ::after | `transform` | `matrix(0, 0, 0, 1, 0, 0)` | `matrix(1, 0, 0, 1, 0, 0)` |

```css
/* Hover #4 — "Craft" · a.nav__link · color-shift + pointer-micro-shift + pseudo-sweep · 180ms ease */
@media (hover: hover) {
  .xray-hover-4 {
    transition: color 180ms ease;
  }
  .xray-hover-4:hover {
    color: rgb(237, 233, 223);
  }
  .xray-hover-4::after { content: ""; position: absolute; transform: scaleX(0); transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1); }
  .xray-hover-4:hover::after {
    transform: scaleX(1);
  }
}
/* note: the live target also applies a sub-pixel transform here from a pointer-follow (magnetic) script — ignored in this recipe. */
```

### Hover #5 — "Story" · `a.nav__link`

- **State tested:** hover · **Effect:** `color-shift` + `pointer-micro-shift` + `pseudo-sweep` · **Pixel diff:** 0.558% of crop (mean Δ 0.23) · **Transition:** `color` 180ms `ease` · **Section:** nav.nav
- **Crops:** `shots/hover-5-rest.png` → `shots/hover-5-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgba(237, 233, 223, 0.86)` | `rgb(237, 233, 223)` |
| element | `transform` | `none` | `matrix(1, 0, 0, 1, 0.03, 0.08)` |
| ::after | `transform` | `matrix(0, 0, 0, 1, 0, 0)` | `matrix(1, 0, 0, 1, 0, 0)` |

```css
/* Hover #5 — "Story" · a.nav__link · color-shift + pointer-micro-shift + pseudo-sweep · 180ms ease */
@media (hover: hover) {
  .xray-hover-5 {
    transition: color 180ms ease;
  }
  .xray-hover-5:hover {
    color: rgb(237, 233, 223);
  }
  .xray-hover-5::after { content: ""; position: absolute; transform: scaleX(0); transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1); }
  .xray-hover-5:hover::after {
    transform: scaleX(1);
  }
}
/* note: the live target also applies a sub-pixel transform here from a pointer-follow (magnetic) script — ignored in this recipe. */
```

### Hover #6 — "Reserve a seat" · `button.btn.btn--shu`

- **State tested:** hover · **Effect:** `bg-fill` + `shadow-glow` + `pointer-micro-shift` · **Pixel diff:** 21.892% of crop (mean Δ 4) · **Transition:** `background-color` 200ms `cubic-bezier(0.22, 1, 0.36, 1)`, `transform` 200ms `cubic-bezier(0.22, 1, 0.36, 1)`, `box-shadow` 200ms `cubic-bezier(0.22, 1, 0.36, 1)`, `color` 200ms `ease` · **Section:** #top — Fourteen hours, eight seats
- **Crops:** `shots/hover-6-rest.png` → `shots/hover-6-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgb(228, 80, 45)` | `rgb(240, 99, 63)` |
| element | `transform` | `none` | `matrix(1, 0, 0, 1, -0.01, 0)` |
| element | `boxShadow` | `rgba(228, 80, 45, 0.55) 0px 10px 30px -12px` | `rgba(228, 80, 45, 0.68) 0px 16px 34px -12px` |

```css
/* Hover #6 — "Reserve a seat" · button.btn.btn--shu · bg-fill + shadow-glow + pointer-micro-shift · 200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms ease */
@media (hover: hover) {
  .xray-hover-6 {
    transition: background-color 200ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xray-hover-6:hover {
    background-color: rgb(240, 99, 63);
    box-shadow: rgba(228, 80, 45, 0.68) 0px 16px 34px -12px;
  }
}
/* note: the live target also applies a sub-pixel transform here from a pointer-follow (magnetic) script — ignored in this recipe. */
```

### Hover #7 — "Kurokawa Tonkotsu, $24. House bowl." · `button.dish__hit`

- **State tested:** hover · **Effect:** `layout-expand` · **Pixel diff:** 46.44% of crop (mean Δ 21.05) · **Transition:** none declared · **Section:** #menu — The counter menu
- **Crops:** `shots/hover-7-rest.png` → `shots/hover-7-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `width` | `134.281px` | `581.312px` |

```css
/* Hover #7 — "Kurokawa Tonkotsu, $24. House bowl." · button.dish__hit · layout-expand · no transition */
@media (hover: hover) {
  .xray-hover-7 {
    transition: width 200ms cubic-bezier(0.2, 0.7, 0.2, 1); /* synthesised — no transition was declared on the target */
  }
  .xray-hover-7:hover {
    width: 581.312px;
  }
}
/* note: this effect also changes layout properties (width/height/padding/position) — prefer transform-based equivalents in a rebuild. */
```

### Hover #8 — "Ebi Miso, $26. Prawn and miso." · `button.dish__hit`

- **State tested:** hover · **Effect:** `layout-expand` · **Pixel diff:** 35.252% of crop (mean Δ 17.16) · **Transition:** none declared · **Section:** #menu — The counter menu
- **Crops:** `shots/hover-8-rest.png` → `shots/hover-8-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `width` | `134.281px` | `581.328px` |

```css
/* Hover #8 — "Ebi Miso, $26. Prawn and miso." · button.dish__hit · layout-expand · no transition */
@media (hover: hover) {
  .xray-hover-8 {
    transition: width 200ms cubic-bezier(0.2, 0.7, 0.2, 1); /* synthesised — no transition was declared on the target */
  }
  .xray-hover-8:hover {
    width: 581.328px;
  }
}
/* note: this effect also changes layout properties (width/height/padding/position) — prefer transform-based equivalents in a rebuild. */
```

### Hover #9 — "Kuro-mayu, $23. Charred garlic." · `button.dish__hit`

- **State tested:** hover · **Effect:** `layout-expand` · **Pixel diff:** 37.04% of crop (mean Δ 15.88) · **Transition:** none declared · **Section:** #menu — The counter menu
- **Crops:** `shots/hover-9-rest.png` → `shots/hover-9-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `width` | `134.281px` | `578.891px` |

```css
/* Hover #9 — "Kuro-mayu, $23. Charred garlic." · button.dish__hit · layout-expand · no transition */
@media (hover: hover) {
  .xray-hover-9 {
    transition: width 200ms cubic-bezier(0.2, 0.7, 0.2, 1); /* synthesised — no transition was declared on the target */
  }
  .xray-hover-9:hover {
    width: 578.891px;
  }
}
/* note: this effect also changes layout properties (width/height/padding/position) — prefer transform-based equivalents in a rebuild. */
```

### Hover #10 — "Broth, flip the card for the method" · `button.flip__btn`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` · **Pixel diff:** 44.159% of crop (mean Δ 10.15) · **Transition:** none declared · **Section:** #craft — Broth, tare and noodles
- **Crops:** `shots/hover-10-rest.png` → `shots/hover-10-focus.png`
- **Note:** Large pixel delta — this state also changes surrounding content (ancestor or JS-driven state) beyond the element's own computed styles.

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `outlineColor` | `rgb(237, 233, 223)` | `rgb(228, 80, 45)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `3px` |

```css
/* Hover #10 — "Broth, flip the card for the method" · button.flip__btn · outline-ring · no transition */
@media (hover: hover) {
  .xray-hover-10 {
    transition: outline-color 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-width 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-style 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-offset 200ms cubic-bezier(0.2, 0.7, 0.2, 1); /* synthesised — no transition was declared on the target */
  }
  .xray-hover-10:focus-visible {
    outline-color: rgb(228, 80, 45);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 3px;
  }
}
```

### Hover #11 — "Tare, flip the card for the method" · `button.flip__btn`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` · **Pixel diff:** 1.517% of crop (mean Δ 1.48) · **Transition:** none declared · **Section:** #craft — Broth, tare and noodles
- **Crops:** `shots/hover-11-rest.png` → `shots/hover-11-focus.png`

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `outlineColor` | `rgb(237, 233, 223)` | `rgb(228, 80, 45)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `3px` |

```css
/* Hover #11 — "Tare, flip the card for the method" · button.flip__btn · outline-ring · no transition */
@media (hover: hover) {
  .xray-hover-11 {
    transition: outline-color 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-width 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-style 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-offset 200ms cubic-bezier(0.2, 0.7, 0.2, 1); /* synthesised — no transition was declared on the target */
  }
  .xray-hover-11:focus-visible {
    outline-color: rgb(228, 80, 45);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 3px;
  }
}
```

### Hover #12 — "Noodles, flip the card for the method" · `button.flip__btn`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` · **Pixel diff:** 1.519% of crop (mean Δ 1.5) · **Transition:** none declared · **Section:** #craft — Broth, tare and noodles
- **Crops:** `shots/hover-12-rest.png` → `shots/hover-12-focus.png`

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `outlineColor` | `rgb(237, 233, 223)` | `rgb(228, 80, 45)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `3px` |

```css
/* Hover #12 — "Noodles, flip the card for the method" · button.flip__btn · outline-ring · no transition */
@media (hover: hover) {
  .xray-hover-12 {
    transition: outline-color 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-width 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-style 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-offset 200ms cubic-bezier(0.2, 0.7, 0.2, 1); /* synthesised — no transition was declared on the target */
  }
  .xray-hover-12:focus-visible {
    outline-color: rgb(228, 80, 45);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 3px;
  }
}
```

### Hover #13 — "(02) 5550 0142" · `a`

- **State tested:** hover · **Effect:** `underline` · **Pixel diff:** 0.3% of crop (mean Δ 0.19) · **Transition:** `text-decoration-color` 180ms `ease` · **Section:** #visit — Come sit at the counter
- **Crops:** `shots/hover-13-rest.png` → `shots/hover-13-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `textDecorationColor` | `rgba(237, 233, 223, 0.3)` | `rgb(228, 80, 45)` |

```css
/* Hover #13 — "(02) 5550 0142" · a · underline · 180ms ease */
@media (hover: hover) {
  .xray-hover-13 {
    transition: text-decoration-color 180ms ease;
  }
  .xray-hover-13:hover {
    text-decoration-color: rgb(228, 80, 45);
  }
}
```

### Hover #14 — "counter@kurokawa.example" · `a`

- **State tested:** hover · **Effect:** `underline` · **Pixel diff:** 0.556% of crop (mean Δ 0.35) · **Transition:** `text-decoration-color` 180ms `ease` · **Section:** #visit — Come sit at the counter
- **Crops:** `shots/hover-14-rest.png` → `shots/hover-14-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `textDecorationColor` | `rgba(237, 233, 223, 0.3)` | `rgb(228, 80, 45)` |

```css
/* Hover #14 — "counter@kurokawa.example" · a · underline · 180ms ease */
@media (hover: hover) {
  .xray-hover-14 {
    transition: text-decoration-color 180ms ease;
  }
  .xray-hover-14:hover {
    text-decoration-color: rgb(228, 80, 45);
  }
}
```

### Hover #15 — "Reserve a seat" · `button.btn.btn--shu`

- **State tested:** hover · **Effect:** `bg-fill` + `shadow-glow` + `pointer-micro-shift` · **Pixel diff:** 43.97% of crop (mean Δ 7.4) · **Transition:** `background-color` 200ms `cubic-bezier(0.22, 1, 0.36, 1)`, `transform` 200ms `cubic-bezier(0.22, 1, 0.36, 1)`, `box-shadow` 200ms `cubic-bezier(0.22, 1, 0.36, 1)`, `color` 200ms `ease` · **Section:** #visit — Come sit at the counter
- **Crops:** `shots/hover-15-rest.png` → `shots/hover-15-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgb(228, 80, 45)` | `rgb(240, 99, 63)` |
| element | `transform` | `none` | `matrix(1, 0, 0, 1, 0.12, 0.09)` |
| element | `boxShadow` | `rgba(228, 80, 45, 0.55) 0px 10px 30px -12px` | `rgba(228, 80, 45, 0.68) 0px 16px 34px -12px` |

```css
/* Hover #15 — "Reserve a seat" · button.btn.btn--shu · bg-fill + shadow-glow + pointer-micro-shift · 200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms ease */
@media (hover: hover) {
  .xray-hover-15 {
    transition: background-color 200ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xray-hover-15:hover {
    background-color: rgb(240, 99, 63);
    box-shadow: rgba(228, 80, 45, 0.68) 0px 16px 34px -12px;
  }
}
/* note: the live target also applies a sub-pixel transform here from a pointer-follow (magnetic) script — ignored in this recipe. */
```

### Hover #16 — "Menu" · `a`

- **State tested:** hover · **Effect:** `color-shift` · **Pixel diff:** 0.469% of crop (mean Δ 0.2) · **Transition:** `color` 180ms `ease` · **Section:** nav.site-footer__nav
- **Crops:** `shots/hover-16-rest.png` → `shots/hover-16-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgb(154, 168, 167)` | `rgb(237, 233, 223)` |

```css
/* Hover #16 — "Menu" · a · color-shift · 180ms ease */
@media (hover: hover) {
  .xray-hover-16 {
    transition: color 180ms ease;
  }
  .xray-hover-16:hover {
    color: rgb(237, 233, 223);
  }
}
```

## 6. Animations & runtime motion

**Keyframes (CSSOM, verbatim):**

**`@keyframes cue-nudge`** — source: `style-Wb-OAO2n.css`
```css
@keyframes cue-nudge { 
  0%, 100% { transform: translateY(-2px); opacity: 0.5; }
  50% { transform: translateY(3px); opacity: 1; }
}
```

**`@keyframes map-pulse`** — source: `style-Wb-OAO2n.css`
```css
@keyframes map-pulse { 
  0% { transform: scale(0.6); opacity: 0.55; }
  80%, 100% { transform: scale(1.5); opacity: 0; }
}
```


**document.getAnimations() at rest (top 14):**

| Type | Name | Target | Duration | Delay | Iterations | Easing | State |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CSSAnimation | `cue-nudge` | `svg.lucide-icon.lucide` | 2400ms | 0ms | infinite | `linear` | running |
| CSSAnimation | `map-pulse` | `circle.map__pulse` | 2800ms | 0ms | infinite | `linear` | running |

**Inventory:** 36 transitioned elements (sampled), 2 animated, 7 will-change, 0 backdrop-filter, 0 mix-blend-mode, 5 filter, 0 clip-path, 5 sticky/fixed.

| Transitioned element | text | property | duration | easing | delay |
| --- | --- | --- | --- | --- | --- |
| `a.skip-link` | Skip to the menu | `top` | 0.18s | `cubic-bezier(0.22, 1, 0.36, 1)` | 0s |
| `header.site-header` | Kurokawa 麺処 黒川 Menu Craft… | `background-color, border-color` | 0.32s, 0.32s | `ease, ease` | 0s, 0s |
| `a.nav__link` | Menu | `color` | 0.18s | `ease` | 0s |
| `a.nav__link` | Craft | `color` | 0.18s | `ease` | 0s |
| `a.nav__link` | Story | `color` | 0.18s | `ease` | 0s |
| `a.nav__link` | Visit | `color` | 0.18s | `ease` | 0s |
| `button.icon-btn` |  | `background-color, border-color` | 0.18s, 0.18s | `ease, ease` | 0s, 0s |
| `a.drawer__link` | 献立 Menu | `opacity, transform, color` | 0.3s, 0.34s, 0.16s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0.05s |
| `a.drawer__link` | 技 Craft | `opacity, transform, color` | 0.3s, 0.34s, 0.16s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0.095s |
| `a.drawer__link` | 物語 Story | `opacity, transform, color` | 0.3s, 0.34s, 0.16s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0.14s |
| `a.drawer__link` | 席 Visit | `opacity, transform, color` | 0.3s, 0.34s, 0.16s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0.185s |
| `button.btn.btn--shu` | Reserve a seat | `background-color, transform, box-shadow, color` | 0.2s, 0.2s, 0.2s, 0.2s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0s, 0s, 0s, 0s |
| `canvas.hero__canvas` |  | `opacity` | 0.48s | `ease-out` | 0s |
| `button.btn.btn--shu` | Reserve a seat | `background-color, transform, box-shadow, color` | 0.2s, 0.2s, 0.2s, 0.2s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0s, 0s, 0s, 0s |

**Sticky / fixed layers:** `a.skip-link` (fixed, top -90px) · `div.scroll-rail` (fixed, top 0px) · `header.site-header` (fixed, top 0px) · `div.hero__stage` (sticky, top 0px) · `iframe#sb__open-sandbox24` (fixed, top 848px)

## 7. Scroll choreography

Scroll positions sampled (px): 0, 843, 1685, 2528, 3371, 4213, 5056, 5898, 6741. Tracked 44 elements out of 54 motion candidates; **12 change with scroll**.

Summary: `scrollLinkedTransform` 10 · `parallax` 2 · `opacityReveal` 8 · `clipReveal` 0 · `sticky` 1 · `fixed` 1

Scroll behaviour: html `smooth`, body `auto`, snap `none`, html overflow-y `visible`.

| Element | Classes | Opacity range | top range | Speed vs scroll | Sample transform start → end |
| --- | --- | --- | --- | --- | --- |
| `div.hero__copy` "一杯の物語 Fourteen hours,…" | `scroll-linked-transform` `opacity-reveal` `parallax(×0.68 speed)` | 0 → 1 | -4182 → 425 | -0.68 | `matrix(1, 0, 0, 1, 0, 0)` → `matrix(1, 0, 0, 1, 0, -26)` |
| `svg.lucide-icon.lucide` | `scroll-linked-transform` `opacity-shift` `parallax(×0.68 speed)` | 0.502 → 1 | -3719 → 867 | -0.68 | `matrix(1, 0, 0, 1, 0, 2.70213)` → `matrix(1, 0, 0, 1, 0, -1.97771)` |
| `p.menu__foot.reveal` "The broth goes on at …" | `scroll-linked-transform` `opacity-reveal` | 0 → 1 | -2793 → 3970 | -1 | `matrix(1, 0, 0, 1, 0, 22)` → `none` |
| `span.statement__w` "Every" | `scroll-linked-transform` `opacity-reveal` | 0.16 → 1 | -1061 → 5688 | -1 | `matrix(1, 0, 0, 1, 0, 8.064)` → `matrix(1, 0, 0, 1, 0, 0)` |
| `span.statement__w` "bowl" | `scroll-linked-transform` `opacity-reveal` | 0.16 → 1 | -1061 → 5688 | -1 | `matrix(1, 0, 0, 1, 0, 8.064)` → `matrix(1, 0, 0, 1, 0, 0)` |
| `span.statement__w` "starts" | `scroll-linked-transform` `opacity-reveal` | 0.16 → 1 | -1061 → 5688 | -1 | `matrix(1, 0, 0, 1, 0, 8.064)` → `matrix(1, 0, 0, 1, 0, 0)` |
| `span.statement__w` "the" | `scroll-linked-transform` `opacity-reveal` | 0.16 → 1 | -1061 → 5688 | -1 | `matrix(1, 0, 0, 1, 0, 8.064)` → `matrix(1, 0, 0, 1, 0, 0)` |
| `span.statement__w` "night" | `scroll-linked-transform` `opacity-reveal` | 0.16 → 1 | -1061 → 5688 | -1 | `matrix(1, 0, 0, 1, 0, 8.064)` → `matrix(1, 0, 0, 1, 0, 0)` |
| `span.statement__w` "before" | `scroll-linked-transform` `opacity-reveal` | 0.16 → 1 | -979 → 5770 | -1 | `matrix(1, 0, 0, 1, 0, 8.064)` → `matrix(1, 0, 0, 1, 0, 0)` |
| `div.hero__stage` "一杯の物語 Fourteen hours,…" | `sticky-pin` | 1 → 1 | -4581 → 0 | -0.68 | `none` → `none` |
| `header.site-header` "Kurokawa 麺処 黒川 Menu C…" | `fixed-layer` | 1 → 1 | 0 → 0 | 0 | `none` → `none` |
| `div.flip` "Tare, flip the card f…" | `scroll-linked-transform` | 1 → 1 | -2320 → 4421 | -1 | `none` → `none` |

Static tracks (motion properties present but did not change across scroll samples): `img`, `img`, `img`, `img`, `img`, `canvas.hero__canvas`, `header.section__head.reveal`, `ul.menu__list.reveal`, `div.dish__rail`, `div.dish__shade`, `div.dish__shade`, `div.dish__shade`, `div.dish__shade`, `header.section__head.reveal`, `li.craft__cell.reveal`, `li.craft__cell.reveal`

## 8. Special surfaces — canvas, video, SVG, preloaders, libraries

- **Canvas:** `canvas.hero__canvas` 1440×900 buffer (1440×900 css) `2d` at y=0
- **Video:** none
- **SVG:** 21 svgs · 0 SMIL elements · 1 CSS-animated svg nodes
- **Preloader / overlay candidates in DOM (post-load):** none found
- **Library / framework signatures:** **Svelte** — svelte class hashes (high); **Vite bundle** — assets/index-[hash].js (high); **Vite-style build** — assets/*.js + assets/*.css (high)
- **Scripts:** index-eSjCu7Hk.js
- **Stylesheets:** `style-Wb-OAO2n.css` 257 rules
- **Media queries seen:** `(hover: hover)`, `(max-width: 1024px)`, `(max-width: 879px)`, `(max-width: 520px)`, `(max-height: 560px)`, `(prefers-reduced-motion: reduce)`

## 9. Section blueprint

| Kind | Label | Top (px) | Height (px) | CTAs | Headings | Media | Background | Layout |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| header | header.site-header | 0 | 72 | 0 |  | 0 | `rgba(0, 0, 0, 0)` | block |
| nav | Primary | 14 | 44 | 0 |  | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| main | Fourteen hours, eight seats | 0 | 7342 | 5 | h1: Fourteen hours, eight sea… / h2: The counter menu / h3: Kurokawa Tonkotsu | 11 | `rgba(0, 0, 0, 0)` | block |
| section | Fourteen hours, eight seats | 0 | 3060 | 1 | h1: Fourteen hours, eight sea… | 2 | `rgb(11, 18, 22)` | block |
| section | The counter menu | 3060 | 1057 | 0 | h2: The counter menu / h3: Kurokawa Tonkotsu / h3: Ebi Miso | 5 | `rgba(0, 0, 0, 0)` | block |
| header | The counter menu | 3188 | 130 | 0 | h2: The counter menu | 0 | `rgba(0, 0, 0, 0)` | block |
| section | Broth, tare and noodles | 4117 | 900 | 3 | h2: Broth, tare and noodles / h3: Broth / h3: Tare | 3 | `rgb(11, 18, 22)` | block |
| header | Broth, tare and noodles | 4245 | 130 | 0 | h2: Broth, tare and noodles | 0 | `rgba(0, 0, 0, 0)` | block |
| section | The river behind the stall | 5018 | 1374 | 0 | h2: The river behind the stall / h2: Notes from the counter | 1 | `rgba(0, 0, 0, 0)` | block |
| section | Come sit at the counter | 6392 | 950 | 1 | h2: Come sit at the counter / h3: Hours | 0 | `rgb(11, 18, 22)` | block |
| footer | footer.site-footer | 7342 | 299 | 0 |  | 0 | `rgb(11, 18, 22)` | block |
| nav | Footer | 7415 | 44 | 0 |  | 0 | `rgba(0, 0, 0, 0)` | flex / row |

**Heading hierarchy:** h1 Fourteen hours, eight seats (92.16px) · h2 The counter menu (56px) · h3 Kurokawa Tonkotsu (36px) · h3 Ebi Miso (36px) · h3 Kuro-mayu (36px) · h3 Tantan (36px) · h3 Karaage (36px) · h2 Broth, tare and noodles (56px) · h3 Broth (43.2px) · h3 Tare (43.2px) · h3 Noodles (43.2px) · h2 The river behind the stall (56px) · h2 Notes from the counter (30px) · h2 Come sit at the counter (56px) · h3 Hours (22px) · h2 Reserve a seat (38px)

## 10. Anti-slop & craft audit

**8 of 8 checks passed (100%).**

| Check | Result | Count | Evidence |
| --- | --- | --- | --- |
| Scroll-trap check (`scroll-trap`) | PASS ✓ | 0 | Page height 7641px = 8.49× viewport (900px); html overflow-y: visible; body overflow-y: visible; scroll-behavior: smooth |
| ALL-CAPS eyebrows (`allcaps-eyebrows`) | PASS ✓ | 0 | Small uppercase labels above headings (text-transform: uppercase, ≤15px, outside links/buttons). The playbook bans mechanical ALL-CAPS eyebrows. |
| Decorative 01 / 02 / 03 numbering (`decorative-numbering`) | PASS ✓ | 0 | Numbered labels detected (pure 2-digit markers or "01 — Label" patterns). Legitimate for sequential indexes; decorative on non-sequential lists. |
| → / ↗ arrow spam (`arrow-spam`) | PASS ✓ | 0 | Arrow glyphs in link/button labels: 0 across 0 controls; arrows anywhere in visible text: 0. |
| :hover outside @media (hover: hover) (`hover-outside-hover-media`) | PASS ✓ | 0 | 9 :hover rules parsed — 9 wrapped in @media (hover: hover), 0 unwrapped. Full coverage: all 1 stylesheets readable. |
| Images missing aspect-ratio (`images-missing-aspect-ratio`) | PASS ✓ | 0 | 0 of 15 img/video elements have neither a CSS aspect-ratio nor width/height attributes (CLS risk). |
| ease-in opens (`ease-in-opens`) | PASS ✓ | 0 | 0 rule(s) use an ease-in or ease-in-like cubic-bezier (y1≈0, x2≈1) on transitions/animations. The craft rules ban ease-in on UI opens — use ease-out or a spring. |
| scale(0) starts (`scale-zero`) | PASS ✓ | 0 | 0 rule/keyframe/inline style uses scale(0) — banned for opens; start from scale(0.95)+opacity instead. |

**Info metrics:** prefers-reduced-motion rules: **5** (Motion fallback present.) · :focus-visible rules: **5** (Keyboard focus styling present.) · -webkit-tap-highlight-color rules: **3** · Controls under 44px: **0** (0 of 22 interactive elements are smaller than 44×44px.) · text-wrap declarations: **3** · tabular-nums declarations: **11**

## 11. Caveats & coverage

- Headless Chromium. `matchMedia('(hover: hover)')` = true; `(pointer: fine)` = true. On a desktop engine the hover-only @media rules apply, so hover captures are faithful; touch devices will not run them.
- CSSOM coverage: 257 rules read from 1 stylesheet(s); 0 blocked by CORS (cross-origin stylesheets cannot be parsed, so keyframes/hover-rule audit may be partial for them).
- Hover capture is a single rest→settled snapshot after a real pointer move; multi-stage choreography (chained transitions, pointer-tracked tilt, JS-driven animation) is only partially visible. Elements hidden behind menus/hover-only drawers are not discovered.
- Scroll choreography is sampled at 9 positions; smooth-scroll libraries (Lenis etc.) may interpolate between samples.
- Console errors: 3 raw, 2 non-host kept: Failed to load resource: the server responded with a status of 400 () | Failed to load resource: net::ERR_FAILED. Page errors: 0.
- mobile-hero: 390×844, page height 8923px, horizontal overflow 0px, hover media false, pointer coarse true.
- landscape-hero: 844×390, page height 8170px, horizontal overflow 0px, hover media false, pointer coarse true.

## 12. Copy-ready original-rebrand rebuild prompt

Paste this into any build agent together with `tokens.css` and the hover recipes above:

~~~~text
You are rebuilding Kurokawa Noodle House · 麺処 黒川 (https://yhd7mh.csb.app/) as a 100% original website. Study the extracted Clone X-Ray report below and re-create its design system, layout grammar, interaction physics and motion choreography under a completely new identity.

## Extracted system (study reference — do NOT reuse names, copy, logos, photos or video)
- Palette: bg #0b1216 (oklch(17.7% 0.014 234)); surfaces surface-1 #101c22, surface-2 #0d171c; ink ink #ede9df, ink-muted #9aa8a7; accents accent #e4502d, accent-2 #c7a063; borders border #ffffff.
- Typography: display: Shippori Mincho 150px/150px w700, tracking normal, #ede9df · h1: Fraunces 92.16px/90.3168px w380, tracking -1.8432px, #ede9df · body: Instrument Sans 16px/25.6px w400, tracking normal, #ede9df · button: Instrument Sans 15px/24px w600, tracking 0.15px, #0b1216.
- Shape: radii 20px, 999px, 12px; spacing values by frequency 12px, 1px, 6px, 10px, 14px, 2px, 24px, 9px; shadows 6 distinct; backdrop filters 0; grid patterns 324.656px | 316.656px | 324.672px.
- Page architecture (1440×900, 7641px tall):
  header — header.site-header (72px tall)
  main — Fourteen hours, eight seats (7342px tall)
  section — Fourteen hours, eight seats (3060px tall)
  section — The counter menu (1057px tall)
  header — The counter menu (130px tall)
  section — Broth, tare and noodles (900px tall)
  header — Broth, tare and noodles (130px tall)
  section — The river behind the stall (1374px tall)
  section — Come sit at the counter (950px tall)
  footer — footer.site-footer (299px tall)
- Motion: @keyframes [cue-nudge, map-pulse]; scroll-linked elements 10, parallax 2, opacity reveals 8, sticky pins 1; libraries observed: Svelte, Vite bundle, Vite-style build.
- Hover recipes (top): 
  - #1 a "Skip to the menu": outline-ring + layout-shift (180ms cubic-bezier(0.22, 1, 0.36, 1))
  - #2 a "Kurokawa 麺処 黒川": outline-ring + radius (no transition)
  - #3 a "Menu": color-shift + pointer-micro-shift + pseudo-sweep (180ms ease)
  - #4 a "Craft": color-shift + pointer-micro-shift + pseudo-sweep (180ms ease)
  - #5 a "Story": color-shift + pointer-micro-shift + pseudo-sweep (180ms ease)
  - #6 button "Reserve a seat": bg-fill + shadow-glow + pointer-micro-shift (200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms cubic-bezier(0.22, 1, 0.36, 1), 200ms ease)
- Audit flags raised on the reference: none.

## Hard rules for the rebuild
1. ORIGINALITY: 100% original brand name, logo, copy, project/client names, menu items, addresses, emails (.example or the user's own domain), illustrations, photography and video. Never reuse the reference's name, text, images, fonts' licensed files, logos, or trademark. Verified copyright-free media only (Pexels/Unsplash with &fm=jpg, Wikimedia Commons, or newly generated assets).
2. Translate the structure, not the skin: keep the section rhythm, type-role hierarchy (display / body / accent), 60-30-10 colour balance, radii/spacing logic, hover physics and scroll choreography — then fix every audit flag the reference failed (apply the full ui-skills craft checklist).
3. Craft invariants: every :hover wrapped in @media (hover: hover); no ease-in opens; no scale(0) starts; aspect-ratio on every image/video; text-wrap: balance/pretty; tabular-nums on numbers; ≥44×44px touch targets; instant :focus-visible rings; prefers-reduced-motion fallback; zero horizontal overflow at 1440×900, 390×844 and 844×390.
4. Build a real, connected, scrollable site — normal vertical wheel scrolling must always carry the visitor down the page; zero scroll traps; inline contact/inquiry form with validation; clean footer.
5. Stack-flexible: React 18 + Vite, Vue 3.5 + Vite, Next.js 15 static export, Svelte 5, or vanilla HTML/CSS/JS — pick what serves the design best. Self-host fonts and assets (no CDN leaks).
6. Verify in Playwright at 1440×900, 390×844, 844×390 and prefers-reduced-motion: 0 console/page errors, 0px overflow, CLS < 0.02, Hover-Delta on every interactive control, CSSOM checks clean.
~~~~

## Appendix — generated `tokens.css`

```css
/* Clone X-Ray — extracted design tokens
   Target: https://yhd7mh.csb.app/
   Title:  Kurokawa Noodle House · 麺処 黒川
   Run:    2026-12-25T00:29:17.934Z · desktop 1440×900
   Note:   values are computed-style extracts for study; rebuild under original branding, copy and media. */
:root {
  /* Surfaces */
  --xray-bg: #0b1216; /* oklch(17.7% 0.014 234) · 12 uses */
  --xray-surface-1: #101c22; /* oklch(21.8% 0.021 231) · 9 uses */
  --xray-surface-2: #0d171c; /* oklch(19.7% 0.018 230) · 3 uses */
  /* Text */
  --xray-ink: #ede9df; /* oklch(93.4% 0.014 89) · includes alpha variants · 178 uses */
  --xray-ink-muted: #9aa8a7; /* oklch(72.0% 0.016 192) · 65 uses */
  /* Accents */
  --xray-accent: #e4502d; /* oklch(62.9% 0.190 34) · chroma 0.19 · 17 uses */
  --xray-accent-2: #c7a063; /* oklch(72.8% 0.091 78) · chroma 0.091 · 8 uses */
  /* Borders & hairlines */
  --xray-border: rgba(255, 255, 255, 0.1); /* oklch(100.0% 0.000 90) · 9 uses */
  /* Typography — families */
  --xray-font-shippori-mincho: "Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif; /* roles: display */
  --xray-font-fraunces: Fraunces, "Shippori Mincho", "Iowan Old Style", Georgia, serif; /* roles: h1, h2, h3, lead, quote */
  --xray-font-instrument-sans: "Instrument Sans", "Helvetica Neue", Helvetica, Arial, sans-serif; /* roles: body, button, nav, caption, small */
  /* Typography — roles (size / line-height / weight / tracking) */
  --xray-type-display: 700 150px/150px "Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif;
  --xray-type-display-tracking: normal;
  --xray-type-h1: 380 92.16px/90.3168px Fraunces, "Shippori Mincho", "Iowan Old Style", Georgia, serif;
  --xray-type-h1-tracking: -1.8432px;
  --xray-type-h2: 400 56px/58.24px Fraunces, "Shippori Mincho", "Iowan Old Style", Georgia, serif;
  --xray-type-h2-tracking: -0.84px;
  --xray-type-h3: 450 36px/37.8px Fraunces, "Shippori Mincho", "Iowan Old Style", Georgia, serif;
  --xray-type-h3-tracking: -0.72px;
  --xray-type-lead: 380 80.64px/82.2528px Fraunces, "Shippori Mincho", "Iowan Old Style", Georgia, serif;
  --xray-type-lead-tracking: -1.2096px;
  --xray-type-body: 400 16px/25.6px "Instrument Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --xray-type-body-tracking: normal;
  --xray-type-button: 600 15px/24px "Instrument Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --xray-type-button-tracking: 0.15px;
  --xray-type-nav: 500 14.5px/23.2px "Instrument Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --xray-type-nav-tracking: 0.29px;
  --xray-type-caption: 400 12.5px/20px "Instrument Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --xray-type-caption-tracking: 0.25px;
  --xray-type-small: 400 11px/17.6px "Instrument Sans", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --xray-type-small-tracking: 0.22px;
  --xray-type-quote: 380 23px/30.82px Fraunces, "Shippori Mincho", "Iowan Old Style", Georgia, serif;
  --xray-type-quote-tracking: -0.23px;
  /* Radii */
  --xray-radius-1: 20px; /* 26 uses */
  --xray-radius-2: 999px; /* 5 uses */
  --xray-radius-3: 12px; /* 2 uses */
  /* Spacing (padding / gap values by frequency) */
  --xray-space-1: 12px; /* 54 uses */
  --xray-space-2: 1px; /* 30 uses */
  --xray-space-3: 6px; /* 21 uses */
  --xray-space-4: 10px; /* 16 uses */
  --xray-space-5: 14px; /* 16 uses */
  --xray-space-6: 2px; /* 13 uses */
  --xray-space-7: 24px; /* 12 uses */
  --xray-space-8: 9px; /* 12 uses */
  --xray-space-9: 11px; /* 9 uses */
  --xray-space-10: 28px; /* 8 uses */
  --xray-space-11: 22px; /* 8 uses */
  --xray-space-12: 5px; /* 8 uses */
  /* Shadows */
  --xray-shadow-1: text-shadow: rgba(7, 12, 15, 0.85) 0px 1px 10px, rgba(7, 12, 15, 0.55) 0px 0px 24px; /* 100 uses */
  --xray-shadow-2: text-shadow: rgba(0, 0, 0, 0.65) 0px 1px 14px; /* 15 uses */
  --xray-shadow-3: rgba(0, 0, 0, 0.85) 0px 24px 60px -34px; /* 6 uses */
  --xray-shadow-4: rgba(228, 80, 45, 0.55) 0px 10px 30px -12px; /* 2 uses */
  --xray-shadow-5: text-shadow: rgba(6, 11, 14, 0.72) 0px 1px 12px; /* 1 uses */
  --xray-shadow-6: text-shadow: rgba(0, 0, 0, 0.35) 0px 2px 30px; /* 1 uses */
  /* Motion — easing & duration vocabulary observed in computed transitions */
  --xray-ease-1: cubic-bezier(0.22, 1, 0.36, 1); /* 31 uses */
  --xray-ease-2: ease-out; /* 1 uses */
  --xray-dur-1: 0.2s; /* 8 uses */
  --xray-dur-2: 0.18s; /* 7 uses */
  --xray-dur-3: 0.3s; /* 4 uses */
  --xray-dur-4: 0.34s; /* 4 uses */
  --xray-dur-5: 0.16s; /* 4 uses */
  --xray-dur-6: 0.64s; /* 4 uses */
  /* Keyframe animation names (definitions appended below) */
  --xray-anim-1: cue-nudge; /* style-Wb-OAO2n.css */
  --xray-anim-2: map-pulse; /* style-Wb-OAO2n.css */
}

/* ── Extracted @keyframes (verbatim CSSOM) ───────────────────────────── */

/* source: style-Wb-OAO2n.css */
@keyframes cue-nudge { 
  0%, 100% { transform: translateY(-2px); opacity: 0.5; }
  50% { transform: translateY(3px); opacity: 1; }
}

/* source: style-Wb-OAO2n.css */
@keyframes map-pulse { 
  0% { transform: scale(0.6); opacity: 0.55; }
  80%, 100% { transform: scale(1.5); opacity: 0; }
}
```

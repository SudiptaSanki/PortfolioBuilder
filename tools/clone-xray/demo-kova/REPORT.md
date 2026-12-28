# Clone X-Ray Report — Kova Systems v2: Mina Kova, Staff Design Engineer

> **Target:** https://fs5lcf.csb.app/ · **Extracted:** 2026-12-25T00:31:07.503Z · **Viewport:** desktop 1440×900, mobile 390×844, landscape 844×390 · **Page:** 3996px tall, 548 DOM nodes · **Tool:** clone-xray 1.0.0
>
> Study reference only. Rebuild under 100% original branding, copy, and licensed/generated media — see the rebuild prompt at the end.

## At a glance

| Metric | Value |
| --- | --- |
| Screenshots | 45 (5 scroll steps, hover crops 36) |
| Unique colours | 33 · palette tokens 13 |
| Typography roles | 11 across 2 families (Host Grotesk, DM Mono) |
| Hover effects | 18 captured (14 on hover, 4 on focus-visible) of 20 tested / 44 candidates |
| @keyframes | 7 — `hero-rise`, `pay-pop`, `spin`, `flag-pop`, `drawer-in`, `sheet-up`, `receipt-in` |
| Runtime animations | 5 from document.getAnimations() |
| Scroll choreography | 6 of 44 tracked elements change with scroll — scrollLinkedTransform 4, parallax 3, opacityReveal 3, clipReveal 0, sticky 1, fixed 1 |
| Sections | 22 regions · 16 headings · 0 images · 21 buttons · 16 links |
| Anti-slop audit | **8/8 passed** (100%) |
| Stack signatures | Next.js (__NEXT_DATA__ / /_next/ bundles) |

## 1. Screenshots (`shots/`)

| File | Size | Caption |
| --- | --- | --- |
| `shots/desktop-hero.png` | 1440×900 | Desktop hero at 1440×900 — Kova Systems v2: Mina Kova, Staff Design Engineer |
| `shots/desktop-scroll-1.png` | 1440×900 | Scroll step 1/5 — y=619px (20%) — Selected work |
| `shots/desktop-scroll-2.png` | 1440×900 | Scroll step 2/5 — y=1238px (40%) — Playground |
| `shots/desktop-scroll-3.png` | 1440×900 | Scroll step 3/5 — y=1858px (60%) — Experience |
| `shots/desktop-scroll-4.png` | 1440×900 | Scroll step 4/5 — y=2477px (80%) — Experience |
| `shots/desktop-scroll-5.png` | 1440×900 | Scroll step 5/5 — y=3096px (100%) — Contact |
| `shots/desktop-full.png` | 1440×3996 | Full desktop page (1440×3996) |
| `shots/hover-1-rest.png` | 300×120 | Focus-visible #1 — a.skip-link "Skip to content" · rest |
| `shots/hover-1-focus.png` | 300×120 | Focus-visible #1 — a.skip-link "Skip to content" · focus-visible |
| `shots/hover-2-rest.png` | 300×120 | Focus-visible #2 — a.wordmark "Kova Systems" · rest |
| `shots/hover-2-focus.png` | 300×120 | Focus-visible #2 — a.wordmark "Kova Systems" · focus-visible |
| `shots/hover-3-rest.png` | 300×120 | Focus-visible #3 — a.tab "Work" · rest |
| `shots/hover-3-focus.png` | 300×120 | Focus-visible #3 — a.tab "Work" · focus-visible |
| `shots/hover-4-rest.png` | 300×120 | Hover #4 — a.tab "Play" · rest |
| `shots/hover-4-hover.png` | 300×120 | Hover #4 — a.tab "Play" · hover |
| `shots/hover-5-rest.png` | 300×120 | Hover #5 — a.tab "Experience" · rest |
| `shots/hover-5-hover.png` | 300×120 | Hover #5 — a.tab "Experience" · hover |
| `shots/hover-6-rest.png` | 300×120 | Hover #6 — a.tab "Contact" · rest |
| `shots/hover-6-hover.png` | 300×120 | Hover #6 — a.tab "Contact" · hover |
| `shots/hover-7-rest.png` | 300×120 | Hover #7 — a.btn.btn--solid "Book a call" · rest |
| `shots/hover-7-hover.png` | 300×120 | Hover #7 — a.btn.btn--solid "Book a call" · hover |
| `shots/hover-8-rest.png` | 300×120 | Hover #8 — button.link-quiet "or read the CV" · rest |
| `shots/hover-8-hover.png` | 300×120 | Hover #8 — button.link-quiet "or read the CV" · hover |
| `shots/hover-9-rest.png` | 710×731 | Focus-visible #9 — article#payment-demo.bento-card.pay "Swipe to send Settle, Halcyon " · rest |
| `shots/hover-9-focus.png` | 710×731 | Focus-visible #9 — article#payment-demo.bento-card.pay "Swipe to send Settle, Halcyon " · focus-visible |
| `shots/hover-10-rest.png` | 300×120 | Hover #10 — button.card-link "Read the case" · rest |
| `shots/hover-10-hover.png` | 300×120 | Hover #10 — button.card-link "Read the case" · hover |
| `shots/hover-11-rest.png` | 520×389 | Hover #11 — button.bento-card.case-card "$240.00 Paid to Anya Sokolova " · rest |
| `shots/hover-11-hover.png` | 520×389 | Hover #11 — button.bento-card.case-card "$240.00 Paid to Anya Sokolova " · hover |
| `shots/hover-12-rest.png` | 520×389 | Hover #12 — button.bento-card.case-card "Atlas, the shared design syste" · rest |
| `shots/hover-12-hover.png` | 520×389 | Hover #12 — button.bento-card.case-card "Atlas, the shared design syste" · hover |
| `shots/hover-13-rest.png` | 710×312 | Hover #13 — button.bento-card.case-card "#412 #418 Merged Rivet, a pull" · rest |
| `shots/hover-13-hover.png` | 710×312 | Hover #13 — button.bento-card.case-card "#412 #418 Merged Rivet, a pull" · hover |
| `shots/hover-14-rest.png` | 300×120 | Hover #14 — button.btn.btn--solid "Read the experience" · rest |
| `shots/hover-14-hover.png` | 300×120 | Hover #14 — button.btn.btn--solid "Read the experience" · hover |
| `shots/hover-15-rest.png` | 300×120 | Hover #15 — button.link-quiet.cv-strip__print "Print CV" · rest |
| `shots/hover-15-hover.png` | 300×120 | Hover #15 — button.link-quiet.cv-strip__print "Print CV" · hover |
| `shots/hover-16-rest.png` | 300×120 | Hover #16 — button.btn.btn--solid "Approve & merge" · rest |
| `shots/hover-16-hover.png` | 300×120 | Hover #16 — button.btn.btn--solid "Approve & merge" · hover |
| `shots/hover-17-rest.png` | 300×120 | Hover #17 — button.btn.btn--solid "Approve & merge" · rest |
| `shots/hover-17-hover.png` | 300×120 | Hover #17 — button.btn.btn--solid "Approve & merge" · hover |
| `shots/hover-18-rest.png` | 300×120 | Hover #18 — button.btn.btn--ghost "Print or save A4 CV" · rest |
| `shots/hover-18-hover.png` | 300×120 | Hover #18 — button.btn.btn--ghost "Print or save A4 CV" · hover |
| `shots/mobile-hero.png` | 780×1688 | Mobile hero at 390×844 |
| `shots/landscape-hero.png` | 1688×780 | Landscape hero at 844×390 |

## 2. Design tokens — colour

Ranked by usage. Click a swatch in `viewer.html` to copy its hex; `tokens.css` ships every role as a `--xray-*` custom property.

| Token | Role | Hex | OKLCH | Chroma | Uses | Where |
| --- | --- | --- | --- | --- | --- | --- |
| `--xray-bg` | bg | `#090a0d` | `oklch(14.5% 0.007 270)` | 0.007 | 1 | main#main.page |
| `--xray-surface-1` | surface | `#101216` | `oklch(18.2% 0.009 264)` | 0.009 | 4 | div.tabbar__tab, div.sheet, span.art-pr-row, span.art-pr-row.art-pr-row--b |
| `--xray-border` | border | `rgba(255, 255, 255, 0.14)` | `oklch(100.0% 0.000 90)` | 0 | 78 | li.check.check--queued, dl.now, div.now__cell, span.token__row |
| `--xray-surface-2` | surface | `#0d0f13` | `oklch(16.8% 0.009 264)` | 0.009 | 12 | span.case-card__art, span.art.art--receipt, span.art.art--tokens, span.art.art--checks |
| `--xray-surface-3` | surface | `#1b1e25` | `oklch(23.5% 0.014 267)` | 0.014 | 7 | div.swipe, span.pr__count.mono, div.pr__row, div.seg |
| `--xray-surface-4` | surface | `#12141a` | `oklch(19.2% 0.013 271)` | 0.013 | 1 | span.token__face.token__back |
| `--xray-ink-muted` | ink | `#f1f2f5` | `oklch(96.1% 0.004 271)` | 0.004 | 54 | a.btn.btn--solid, span.swipe__thumb, button.btn.btn--solid, span.wordmark__text |
| `--xray-accent` | accent | `#d6f75a` | `oklch(92.3% 0.183 120)` | 0.183 | 20 | a.skip-link, i.tab__dot, i.hero__id-dot, span.paycard__check |
| `--xray-accent-2` | accent | `#8fb6ff` | `oklch(77.6% 0.113 262)` | 0.113 | 5 | span.art-mini-card, div.pay__halo, div.paycard, span.art.art--checks |
| `--xray-accent-3` | accent | `#c4a5ff` | `oklch(78.3% 0.129 299)` | 0.129 | 3 | div.pay__halo, div.paycard, span.art.art--receipt |
| `--xray-ink-subtle` | ink | `#c3c7d0` | `oklch(82.9% 0.013 267)` | 0.013 | 21 | dd, button.card-link, span, p.paycard__paid |
| `--xray-border-strong` | border | `#6a7284` | `oklch(55.2% 0.030 266)` | 0.03 | 16 | input#cf-name, input#cf-email, select#cf-topic, textarea#cf-message |
| `--xray-ink` | ink | `#f3f4f6` | `oklch(96.7% 0.003 265)` | 0.003 | 1 | h1#hero-title.hero__title |

Other observed neutrals: `#000000` (14×), `#16191f` (9×), `#14161b` (9×), `#101217` (1×), `#1a1d24` (3×), `#2a2e38` (1×), `#151821` (1×), `#2a2e37` (2×)

**Text contrast vs `--xray-bg`:** `--xray-ink` 17.99:1 AA ✓ · `--xray-ink-muted` 17.68:1 AA ✓ · `--xray-ink-subtle` 11.69:1 AA ✓

**Accents:** `--xray-accent` `#d6f75a` `oklch(92.3% 0.183 120)` · `--xray-accent-2` `#8fb6ff` `oklch(77.6% 0.113 262)` · `--xray-accent-3` `#c4a5ff` `oklch(78.3% 0.129 299)`
**Borders:** `--xray-border` `#ffffff` · `--xray-border-strong` `#6a7284`

**Page-defined custom properties (`:root`):** `--ground`, `--sheet`, `--card`, `--card-hi`, `--inset`, `--line`, `--line-strong`, `--ink`, `--ink-2`, `--ink-3`, `--ink-4`, `--accent`, `--accent-ink`, `--accent-soft`, `--accent-line`, `--mint`, `--sky`, `--violet`, `--pink`, `--r-frame`, `--r-card`, `--r-inner`, `--r-sm`, `--font-sans`

## 3. Typography

| Role | Specimen | Family (stack) | Size / weight | Line-height · tracking | Colour |
| --- | --- | --- | --- | --- | --- |
| `display` | I design the interface, then build the sy… | Host Grotesk — `'Host Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', …` | 56px / 500 | 58.52px · -1.96px | `#f3f4f6` |
| `h1` | I design the interface, then build the sy… | Host Grotesk — `'Host Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', …` | 56px / 500 | 58.52px · -1.96px | `#f3f4f6` |
| `h2` | Selected work | Host Grotesk — `'Host Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', …` | 28.8px / 500 | 33.12px · -0.576px | `#f1f2f5` |
| `h3` | Swipe to send | Host Grotesk — `'Host Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', …` | 17px / 600 | 20.74px · -0.306px | `#f1f2f5` |
| `lead` | Nine years of product design and front-en… | Host Grotesk — `'Host Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', …` | 15.5px / 400 | 24.025px · normal | `#8e94a0` |
| `body` | A payment flow, a design system and a rev… | Host Grotesk — `'Host Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', …` | 15px / 400 | 23.25px · normal | `#8e94a0` |
| `button` | Book a call | Host Grotesk — `'Host Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', …` | 14px / 600 | 14px · -0.07px | `#0c0d10` |
| `nav` | Work | Host Grotesk — `'Host Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', …` | 13.5px / 500 | 20.925px · -0.0675px | `#f1f2f5` |
| `caption` | Three satellites circling an 11 by 11 grid | DM Mono — `'DM Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | 10.5px / 400 | 16.275px · 0.105px | `#666c78` |
| `small` | •••• 4912 | DM Mono — `'DM Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | 7px / 400 | 10.85px · 0.56px | `#8e94a0` |
| `mono` | Mina Kova, Staff Design Engineer | DM Mono — `'DM Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | 11.5px / 400 | 17.825px · 0.46px | `#8e94a0` |

**Family pairing:** display `Host Grotesk` + body `Host Grotesk`

**document.fonts:** `Host Grotesk` 300 800 (loaded) · `Host Grotesk` 300 800 (unloaded) · `DM Mono` 400 (loaded) · `DM Mono` 500 (loaded)

**@font-face:** `Host Grotesk` 300 800 (block) ← data:data:font/woff2…(26KB) · `Host Grotesk` 300 800 (block) ← data:data:font/woff2…(29KB) · `DM Mono` 400 (block) ← data:data:font/woff2…(19KB) · `DM Mono` 500 (block) ← data:data:font/woff2…(20KB)

## 4. Shape, spacing & elevation

- **Radii (by frequency):** `50%` ×24, `6px` ×13, `999px` ×11, `12px` ×10, `24px` ×9, `16px` ×9, `8px` ×7, `10px` ×7
- **Spacing values:** `2px` ×49, `14px` ×43, `12px` ×42, `8px` ×42, `10px` ×34, `6px` ×32, `7px` ×29, `5px` ×24, `4px` ×23, `18px` ×18, `16px` ×12, `3px` ×12
- **Spacing step:** 1px grid detected from the values above.
- **Concentric radii check:** 8 of 18 rounded parent→child pairs satisfy outer ≈ inner + padding + border (e.g. outer 22px, inner 20.5px, pad 1.5px)
- **Box / text shadows:** `rgba(255, 255, 255, 0.075) 0px 0px 0px 1px inset` ×24; `rgba(255, 255, 255, 0.075) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.043) 0px 1px 0px 0px inset, rgba(0, 0…` ×9; `rgba(255, 255, 255, 0.09) 0px 0px 0px 1px inset` ×6; `rgba(214, 247, 90, 0.5) 0px 0px 0px 1px inset` ×6
- **Grid column patterns (at 1440):** `22px  [1 tracks]` ×3; `repeat(12, ~81px @1440)  [12 tracks]` ×2; `repeat(3, ~373px @1440)  [3 tracks]` ×1; `32px  [1 tracks]` ×1; `551.828px  [1 tracks]` ×1
- **Container max-widths:** `620px` ×7, `336px` ×6, `414px` ×3, `360px` ×2, `100%` ×2, `864px` ×1
- **Declared grid-template-columns (CSSOM):** `repeat(3, minmax(0px, 1fr))`, `1fr`, `repeat(12, minmax(0px, 1fr))`, `minmax(0px, 0.94fr) minmax(0px, 1.06fr)`, `repeat(3, 22px)`, `repeat(2, minmax(0px, 1fr))`, `minmax(0px, 1fr)`, `repeat(4, minmax(0px, 1fr))`
- **CSS custom properties in stylesheets:** `--ground: #090a0d`, `--sheet: #101216`, `--card: #15171d`, `--card-hi: #191c23`, `--inset: #0d0f13`, `--line: rgba(255,255,255,0.075)`, `--line-strong: rgba(255,255,255,0.14)`, `--ink: #f1f2f5`, `--ink-2: #c3c7d0`, `--ink-3: #8e94a0`, `--ink-4: #666c78`, `--accent: #d6f75a`, `--accent-ink: #11140a`, `--accent-soft: rgba(214,247,90,0.12)`, `--accent-line: rgba(214,247,90,0.32)`, `--mint: #b7f7d8`, `--sky: #8fb6ff`, `--violet: #c4a5ff`, `--pink: #ffb8d9`, `--r-frame: 28px`

## 5. Hover effects & recipes

Methodology: Computed styles snapshotted at rest and after a real mouse move (page.mouse.move to element centre, transition-settle wait), plus ::before/::after pseudo-element snapshots. Cropped screenshots before/after are pixel-diffed. Elements with zero hover delta were retried with keyboard Tab focus (:focus-visible).

- Headless media check: `(hover: hover)` = **true**, `(pointer: fine)` = **true**. Headless Chromium on this host reports (hover: hover) = true, so hover-only @media rules apply. Real touch devices will not run these effects.
- Candidates discovered: 44 · tested: 20 · changed: 18 (hover 14, focus-visible 4) · unchanged: 1
- Classification counts: `outline-ring` ×4, `color-shift` ×6, `bg-fill` ×7, `shadow-glow` ×7, `underline` ×3, `bg-shift` ×3, `lift` ×3, `border-shift` ×1

### Hover #1 — "Skip to content" · `a.skip-link`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` · **Pixel diff:** 18.144% of crop (mean Δ 28.7) · **Transition:** `transform` 200ms `cubic-bezier(0.22, 1, 0.36, 1)` · **Section:** (page)
- **Crops:** `shots/hover-1-rest.png` → `shots/hover-1-focus.png`
- **Note:** Large pixel delta — this state also changes surrounding content (ancestor or JS-driven state) beyond the element's own computed styles.

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `transform` | `matrix(1, 0, 0, 1, 0, -88)` | `none` |
| element | `outlineColor` | `rgb(17, 20, 10)` | `rgb(214, 247, 90)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `3px` |

```css
/* Hover #1 — "Skip to content" · a.skip-link · outline-ring · 200ms cubic-bezier(0.22, 1, 0.36, 1) */
@media (hover: hover) {
  .xray-hover-1 {
    transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xray-hover-1:focus-visible {
    transform: none;
    outline-color: rgb(214, 247, 90);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 3px;
  }
}
```

### Hover #2 — "Kova Systems" · `a.wordmark`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` · **Pixel diff:** 8.4% of crop (mean Δ 9.43) · **Transition:** none declared · **Section:** header.tabbar
- **Crops:** `shots/hover-2-rest.png` → `shots/hover-2-focus.png`
- **Note:** Large pixel delta — this state also changes surrounding content (ancestor or JS-driven state) beyond the element's own computed styles.

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `outlineColor` | `rgb(241, 242, 245)` | `rgb(214, 247, 90)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `2px` |

```css
/* Hover #2 — "Kova Systems" · a.wordmark · outline-ring · no transition */
@media (hover: hover) {
  .xray-hover-2 {
    transition: outline-color 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-width 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-style 200ms cubic-bezier(0.2, 0.7, 0.2, 1), outline-offset 200ms cubic-bezier(0.2, 0.7, 0.2, 1); /* synthesised — no transition was declared on the target */
  }
  .xray-hover-2:focus-visible {
    outline-color: rgb(214, 247, 90);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 2px;
  }
}
```

### Hover #3 — "Work" · `a.tab`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` · **Pixel diff:** 1.3% of crop (mean Δ 1.87) · **Transition:** `color` 160ms `ease` · **Section:** nav.tabs
- **Crops:** `shots/hover-3-rest.png` → `shots/hover-3-focus.png`

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `outlineColor` | `rgb(241, 242, 245)` | `rgb(214, 247, 90)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `2px` |

```css
/* Hover #3 — "Work" · a.tab · outline-ring · 160ms ease */
@media (hover: hover) {
  .xray-hover-3 {
    transition: color 160ms ease;
  }
  .xray-hover-3:focus-visible {
    outline-color: rgb(214, 247, 90);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 2px;
  }
}
```

### Hover #4 — "Play" · `a.tab`

- **State tested:** hover · **Effect:** `color-shift` · **Pixel diff:** 0.5% of crop (mean Δ 0.27) · **Transition:** `color` 160ms `ease` · **Section:** nav.tabs
- **Crops:** `shots/hover-4-rest.png` → `shots/hover-4-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgb(142, 148, 160)` | `rgb(241, 242, 245)` |

```css
/* Hover #4 — "Play" · a.tab · color-shift · 160ms ease */
@media (hover: hover) {
  .xray-hover-4 {
    transition: color 160ms ease;
  }
  .xray-hover-4:hover {
    color: rgb(241, 242, 245);
  }
}
```

### Hover #5 — "Experience" · `a.tab`

- **State tested:** hover · **Effect:** `color-shift` · **Pixel diff:** 1.086% of crop (mean Δ 0.62) · **Transition:** `color` 160ms `ease` · **Section:** nav.tabs
- **Crops:** `shots/hover-5-rest.png` → `shots/hover-5-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgb(142, 148, 160)` | `rgb(241, 242, 245)` |

```css
/* Hover #5 — "Experience" · a.tab · color-shift · 160ms ease */
@media (hover: hover) {
  .xray-hover-5 {
    transition: color 160ms ease;
  }
  .xray-hover-5:hover {
    color: rgb(241, 242, 245);
  }
}
```

### Hover #6 — "Contact" · `a.tab`

- **State tested:** hover · **Effect:** `color-shift` · **Pixel diff:** 0.767% of crop (mean Δ 0.45) · **Transition:** `color` 160ms `ease` · **Section:** nav.tabs
- **Crops:** `shots/hover-6-rest.png` → `shots/hover-6-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgb(142, 148, 160)` | `rgb(241, 242, 245)` |

```css
/* Hover #6 — "Contact" · a.tab · color-shift · 160ms ease */
@media (hover: hover) {
  .xray-hover-6 {
    transition: color 160ms ease;
  }
  .xray-hover-6:hover {
    color: rgb(241, 242, 245);
  }
}
```

### Hover #7 — "Book a call" · `a.btn.btn--solid`

- **State tested:** hover · **Effect:** `bg-fill` + `shadow-glow` · **Pixel diff:** 16.131% of crop (mean Δ 2.66) · **Transition:** `background-color` 180ms `ease`, `color` 180ms `ease`, `border-color` 180ms `ease`, `transform` 180ms `cubic-bezier(0.22, 1, 0.36, 1)`, `box-shadow` 180ms `ease` · **Section:** #top — I design the interface, then build the s
- **Crops:** `shots/hover-7-rest.png` → `shots/hover-7-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgb(241, 242, 245)` | `rgb(255, 255, 255)` |
| element | `boxShadow` | `none` | `rgba(255, 255, 255, 0.5) 0px 10px 26px -14px` |

```css
/* Hover #7 — "Book a call" · a.btn.btn--solid · bg-fill + shadow-glow · 180ms ease, 180ms ease, 180ms ease, 180ms cubic-bezier(0.22, 1, 0.36, 1), 180ms ease */
@media (hover: hover) {
  .xray-hover-7 {
    transition: background-color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
  }
  .xray-hover-7:hover {
    background-color: rgb(255, 255, 255);
    box-shadow: rgba(255, 255, 255, 0.5) 0px 10px 26px -14px;
  }
}
```

### Hover #8 — "or read the CV" · `button.link-quiet`

- **State tested:** hover · **Effect:** `color-shift` + `underline` · **Pixel diff:** 1.314% of crop (mean Δ 0.67) · **Transition:** `color` 180ms `ease`, `text-decoration-color` 180ms `ease`, `-webkit-text-decoration-color` 180ms `ease` · **Section:** #top — I design the interface, then build the s
- **Crops:** `shots/hover-8-rest.png` → `shots/hover-8-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgb(142, 148, 160)` | `rgb(241, 242, 245)` |
| element | `textDecorationColor` | `rgba(0, 0, 0, 0)` | `rgba(255, 255, 255, 0.14)` |

```css
/* Hover #8 — "or read the CV" · button.link-quiet · color-shift + underline · 180ms ease, 180ms ease, 180ms ease */
@media (hover: hover) {
  .xray-hover-8 {
    transition: color 180ms ease, text-decoration-color 180ms ease;
  }
  .xray-hover-8:hover {
    color: rgb(241, 242, 245);
    text-decoration-color: rgba(255, 255, 255, 0.14);
  }
}
```

### Hover #9 — "Swipe to send Settle, Halcyon Pay. Drag p…" · `article#payment-demo.bento-card.pay`

- **State tested:** focus-visible (mouse hover produced zero delta) · **Effect:** `outline-ring` · **Pixel diff:** 17.829% of crop (mean Δ 18.61) · **Transition:** `opacity` 600ms `cubic-bezier(0.22, 1, 0.36, 1)`, `translate` 600ms `cubic-bezier(0.22, 1, 0.36, 1)` · **Section:** #payment-demo — Swipe to send
- **Crops:** `shots/hover-9-rest.png` → `shots/hover-9-focus.png`
- **Note:** Large pixel delta — this state also changes surrounding content (ancestor or JS-driven state) beyond the element's own computed styles.

| Part | Property | Rest | On focus-visible |
| --- | --- | --- | --- |
| element | `outlineColor` | `rgb(241, 242, 245)` | `rgb(214, 247, 90)` |
| element | `outlineWidth` | `0px` | `2px` |
| element | `outlineStyle` | `none` | `solid` |
| element | `outlineOffset` | `0px` | `2px` |

```css
/* Hover #9 — "Swipe to send Settle, Halcyon Pay. Drag " · article#payment-demo.bento-card.pay · outline-ring · 600ms cubic-bezier(0.22, 1, 0.36, 1), 600ms cubic-bezier(0.22, 1, 0.36, 1) */
@media (hover: hover) {
  .xray-hover-9 {
    transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), translate 600ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xray-hover-9:focus-visible {
    outline-color: rgb(214, 247, 90);
    outline-width: 2px;
    outline-style: solid;
    outline-offset: 2px;
  }
}
```

### Hover #10 — "Read the case" · `button.card-link`

- **State tested:** hover · **Effect:** `color-shift` + `underline` · **Pixel diff:** 1.219% of crop (mean Δ 0.71) · **Transition:** `color` 180ms `ease`, `text-decoration-color` 180ms `ease`, `-webkit-text-decoration-color` 180ms `ease` · **Section:** header.card-head — Swipe to send
- **Crops:** `shots/hover-10-rest.png` → `shots/hover-10-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgb(195, 199, 208)` | `rgb(241, 242, 245)` |
| element | `textDecorationColor` | `rgba(255, 255, 255, 0.14)` | `rgb(241, 242, 245)` |

```css
/* Hover #10 — "Read the case" · button.card-link · color-shift + underline · 180ms ease, 180ms ease, 180ms ease */
@media (hover: hover) {
  .xray-hover-10 {
    transition: color 180ms ease, text-decoration-color 180ms ease;
  }
  .xray-hover-10:hover {
    color: rgb(241, 242, 245);
    text-decoration-color: rgb(241, 242, 245);
  }
}
```

### Hover #11 — "$240.00 Paid to Anya Sokolova Settle ••••…" · `button.bento-card.case-card`

- **State tested:** hover · **Effect:** `bg-fill` + `bg-shift` + `shadow-glow` + `lift` · **Pixel diff:** 5.476% of crop (mean Δ 5.06) · **Transition:** `opacity` 600ms `cubic-bezier(0.22, 1, 0.36, 1)`, `translate` 600ms `cubic-bezier(0.22, 1, 0.36, 1)` · **Section:** #work — Selected work
- **Crops:** `shots/hover-11-rest.png` → `shots/hover-11-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgba(0, 0, 0, 0)` | `rgb(25, 28, 35)` |
| element | `backgroundImage` | `linear-gradient(rgb(22, 25, 31), rgb(20, 22, 27))` | `none` |
| element | `transform` | `none` | `matrix(1, 0, 0, 1, 0, -2)` |
| element | `boxShadow` | `rgba(255, 255, 255, 0.075) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.043) 0px 1px 0px …` | `rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.07) 0px 1px 0px 0p…` |

```css
/* Hover #11 — "$240.00 Paid to Anya Sokolova Settle •••" · button.bento-card.case-card · bg-fill + bg-shift + shadow-glow + lift · 600ms cubic-bezier(0.22, 1, 0.36, 1), 600ms cubic-bezier(0.22, 1, 0.36, 1) */
@media (hover: hover) {
  .xray-hover-11 {
    transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), translate 600ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xray-hover-11:hover {
    background-color: rgb(25, 28, 35);
    background-image: none;
    transform: translate(0px, -2px);
    box-shadow: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.07) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.95) 0px 28px 50px -30px;
  }
}
```

### Hover #12 — "Atlas, the shared design system Five over…" · `button.bento-card.case-card`

- **State tested:** hover · **Effect:** `bg-fill` + `bg-shift` + `shadow-glow` + `lift` · **Pixel diff:** 6.925% of crop (mean Δ 6.45) · **Transition:** `opacity` 600ms `cubic-bezier(0.22, 1, 0.36, 1)`, `translate` 600ms `cubic-bezier(0.22, 1, 0.36, 1)` · **Section:** #work — Selected work
- **Crops:** `shots/hover-12-rest.png` → `shots/hover-12-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgba(0, 0, 0, 0)` | `rgb(25, 28, 35)` |
| element | `backgroundImage` | `linear-gradient(rgb(22, 25, 31), rgb(20, 22, 27))` | `none` |
| element | `transform` | `none` | `matrix(1, 0, 0, 1, 0, -2)` |
| element | `boxShadow` | `rgba(255, 255, 255, 0.075) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.043) 0px 1px 0px …` | `rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.07) 0px 1px 0px 0p…` |

```css
/* Hover #12 — "Atlas, the shared design system Five ove" · button.bento-card.case-card · bg-fill + bg-shift + shadow-glow + lift · 600ms cubic-bezier(0.22, 1, 0.36, 1), 600ms cubic-bezier(0.22, 1, 0.36, 1) */
@media (hover: hover) {
  .xray-hover-12 {
    transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), translate 600ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xray-hover-12:hover {
    background-color: rgb(25, 28, 35);
    background-image: none;
    transform: translate(0px, -2px);
    box-shadow: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.07) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.95) 0px 28px 50px -30px;
  }
}
```

### Hover #13 — "#412 #418 Merged Rivet, a pull-request qu…" · `button.bento-card.case-card`

- **State tested:** hover · **Effect:** `bg-fill` + `bg-shift` + `shadow-glow` + `lift` · **Pixel diff:** 7.375% of crop (mean Δ 5.86) · **Transition:** `opacity` 600ms `cubic-bezier(0.22, 1, 0.36, 1)`, `translate` 600ms `cubic-bezier(0.22, 1, 0.36, 1)` · **Section:** #work — Selected work
- **Crops:** `shots/hover-13-rest.png` → `shots/hover-13-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgba(0, 0, 0, 0)` | `rgb(25, 28, 35)` |
| element | `backgroundImage` | `linear-gradient(rgb(22, 25, 31), rgb(20, 22, 27))` | `none` |
| element | `transform` | `none` | `matrix(1, 0, 0, 1, 0, -2)` |
| element | `boxShadow` | `rgba(255, 255, 255, 0.075) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.043) 0px 1px 0px …` | `rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.07) 0px 1px 0px 0p…` |

```css
/* Hover #13 — "#412 #418 Merged Rivet, a pull-request q" · button.bento-card.case-card · bg-fill + bg-shift + shadow-glow + lift · 600ms cubic-bezier(0.22, 1, 0.36, 1), 600ms cubic-bezier(0.22, 1, 0.36, 1) */
@media (hover: hover) {
  .xray-hover-13 {
    transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), translate 600ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .xray-hover-13:hover {
    background-color: rgb(25, 28, 35);
    background-image: none;
    transform: translate(0px, -2px);
    box-shadow: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.07) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.95) 0px 28px 50px -30px;
  }
}
```

### Hover #14 — "Read the experience" · `button.btn.btn--solid`

- **State tested:** hover · **Effect:** `bg-fill` + `shadow-glow` · **Pixel diff:** 26.464% of crop (mean Δ 4.25) · **Transition:** `background-color` 180ms `ease`, `color` 180ms `ease`, `border-color` 180ms `ease`, `transform` 180ms `cubic-bezier(0.22, 1, 0.36, 1)`, `box-shadow` 180ms `ease` · **Section:** article.bento-card.cv-strip — Nine years, three roles
- **Crops:** `shots/hover-14-rest.png` → `shots/hover-14-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgb(241, 242, 245)` | `rgb(255, 255, 255)` |
| element | `boxShadow` | `none` | `rgba(255, 255, 255, 0.5) 0px 10px 26px -14px` |

```css
/* Hover #14 — "Read the experience" · button.btn.btn--solid · bg-fill + shadow-glow · 180ms ease, 180ms ease, 180ms ease, 180ms cubic-bezier(0.22, 1, 0.36, 1), 180ms ease */
@media (hover: hover) {
  .xray-hover-14 {
    transition: background-color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
  }
  .xray-hover-14:hover {
    background-color: rgb(255, 255, 255);
    box-shadow: rgba(255, 255, 255, 0.5) 0px 10px 26px -14px;
  }
}
```

### Hover #15 — "Print CV" · `button.link-quiet.cv-strip__print`

- **State tested:** hover · **Effect:** `color-shift` + `underline` · **Pixel diff:** 0.764% of crop (mean Δ 0.38) · **Transition:** `color` 180ms `ease`, `text-decoration-color` 180ms `ease`, `-webkit-text-decoration-color` 180ms `ease` · **Section:** article.bento-card.cv-strip — Nine years, three roles
- **Crops:** `shots/hover-15-rest.png` → `shots/hover-15-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `color` | `rgb(142, 148, 160)` | `rgb(241, 242, 245)` |
| element | `textDecorationColor` | `rgba(0, 0, 0, 0)` | `rgba(255, 255, 255, 0.14)` |

```css
/* Hover #15 — "Print CV" · button.link-quiet.cv-strip__print · color-shift + underline · 180ms ease, 180ms ease, 180ms ease */
@media (hover: hover) {
  .xray-hover-15 {
    transition: color 180ms ease, text-decoration-color 180ms ease;
  }
  .xray-hover-15:hover {
    color: rgb(241, 242, 245);
    text-decoration-color: rgba(255, 255, 255, 0.14);
  }
}
```

### Hover #16 — "Approve & merge" · `button.btn.btn--solid`

- **State tested:** hover · **Effect:** `shadow-glow` · **Pixel diff:** 25.983% of crop (mean Δ 5.73) · **Transition:** `background-color` 180ms `ease`, `color` 180ms `ease`, `border-color` 180ms `ease`, `transform` 180ms `cubic-bezier(0.22, 1, 0.36, 1)`, `box-shadow` 180ms `ease` · **Section:** #pr-demo — Self-merging PR feed
- **Crops:** `shots/hover-16-rest.png` → `shots/hover-16-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `boxShadow` | `none` | `rgba(0, 0, 0, 0) 0px 0px 0px 0px` |

```css
/* Hover #16 — "Approve & merge" · button.btn.btn--solid · shadow-glow · 180ms ease, 180ms ease, 180ms ease, 180ms cubic-bezier(0.22, 1, 0.36, 1), 180ms ease */
@media (hover: hover) {
  .xray-hover-16 {
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
  }
  .xray-hover-16:hover {
    box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px;
  }
}
```

### Hover #17 — "Approve & merge" · `button.btn.btn--solid`

- **State tested:** hover · **Effect:** `bg-fill` + `shadow-glow` · **Pixel diff:** 25.986% of crop (mean Δ 5.77) · **Transition:** `background-color` 180ms `ease`, `color` 180ms `ease`, `border-color` 180ms `ease`, `transform` 180ms `cubic-bezier(0.22, 1, 0.36, 1)`, `box-shadow` 180ms `ease` · **Section:** #pr-demo — Self-merging PR feed
- **Crops:** `shots/hover-17-rest.png` → `shots/hover-17-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgb(241, 242, 245)` | `rgb(255, 255, 255)` |
| element | `boxShadow` | `none` | `rgba(255, 255, 255, 0.5) 0px 10px 26px -14px` |

```css
/* Hover #17 — "Approve & merge" · button.btn.btn--solid · bg-fill + shadow-glow · 180ms ease, 180ms ease, 180ms ease, 180ms cubic-bezier(0.22, 1, 0.36, 1), 180ms ease */
@media (hover: hover) {
  .xray-hover-17 {
    transition: background-color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
  }
  .xray-hover-17:hover {
    background-color: rgb(255, 255, 255);
    box-shadow: rgba(255, 255, 255, 0.5) 0px 10px 26px -14px;
  }
}
```

### Hover #18 — "Print or save A4 CV" · `button.btn.btn--ghost`

- **State tested:** hover · **Effect:** `bg-fill` + `border-shift` · **Pixel diff:** 17.553% of crop (mean Δ 2.64) · **Transition:** `background-color` 180ms `ease`, `color` 180ms `ease`, `border-color` 180ms `ease`, `transform` 180ms `cubic-bezier(0.22, 1, 0.36, 1)`, `box-shadow` 180ms `ease` · **Section:** #contact — Contact
- **Crops:** `shots/hover-18-rest.png` → `shots/hover-18-hover.png`

| Part | Property | Rest | On hover |
| --- | --- | --- | --- |
| element | `backgroundColor` | `rgba(0, 0, 0, 0)` | `rgba(255, 255, 255, 0.06)` |
| element | `borderTopColor` | `rgba(255, 255, 255, 0.14)` | `rgba(255, 255, 255, 0.22)` |
| element | `borderRightColor` | `rgba(255, 255, 255, 0.14)` | `rgba(255, 255, 255, 0.22)` |
| element | `borderBottomColor` | `rgba(255, 255, 255, 0.14)` | `rgba(255, 255, 255, 0.22)` |
| element | `borderLeftColor` | `rgba(255, 255, 255, 0.14)` | `rgba(255, 255, 255, 0.22)` |

```css
/* Hover #18 — "Print or save A4 CV" · button.btn.btn--ghost · bg-fill + border-shift · 180ms ease, 180ms ease, 180ms ease, 180ms cubic-bezier(0.22, 1, 0.36, 1), 180ms ease */
@media (hover: hover) {
  .xray-hover-18 {
    transition: background-color 180ms ease, transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease;
  }
  .xray-hover-18:hover {
    border-color: rgba(255, 255, 255, 0.22);
    background-color: rgba(255, 255, 255, 0.06);
  }
}
```

**Tested but unchanged (no hover or focus-visible delta):** `header.tabbar` "Kova Systems Work Pla…"

## 6. Animations & runtime motion

**Keyframes (CSSOM, verbatim):**

**`@keyframes hero-rise`** — source: `809263bed3d3c507.css`
```css
@keyframes hero-rise { 
  0% { opacity: 0; transform: translateY(12px); }
  100% { opacity: 1; transform: none; }
}
```

**`@keyframes pay-pop`** — source: `809263bed3d3c507.css`
```css
@keyframes pay-pop { 
  0% { transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry)) scale(.975); }
  55% { transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry)) scale(1.03); }
  100% { transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry)) scale(1); }
}
```

**`@keyframes spin`** — source: `809263bed3d3c507.css`
```css
@keyframes spin { 
  100% { transform: rotate(1turn); }
}
```

**`@keyframes flag-pop`** — source: `809263bed3d3c507.css`
```css
@keyframes flag-pop { 
  0% { opacity: 0; transform: scale(0.86); }
  100% { opacity: 1; transform: none; }
}
```

**`@keyframes drawer-in`** — source: `809263bed3d3c507.css`
```css
@keyframes drawer-in { 
  0% { opacity: 0; transform: translateX(28px); }
  100% { opacity: 1; transform: none; }
}
```

**`@keyframes sheet-up`** — source: `809263bed3d3c507.css`
```css
@keyframes sheet-up { 
  0% { opacity: 0; transform: translateY(28px); }
  100% { opacity: 1; transform: none; }
}
```

**`@keyframes receipt-in`** — source: `809263bed3d3c507.css`
```css
@keyframes receipt-in { 
  0% { opacity: 0; translate: 0px 8px; }
  100% { opacity: 1; translate: none; }
}
```


**document.getAnimations() at rest (top 14):**

| Type | Name | Target | Duration | Delay | Iterations | Easing | State |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CSSAnimation | `hero-rise` | `p.hero__id` "Mina Kova, Staff Design…" | 700ms | 50ms | 1 | `linear` | finished |
| CSSAnimation | `hero-rise` | `h1#hero-title.hero__title` "I design the interface,…" | 700ms | 110ms | 1 | `linear` | finished |
| CSSAnimation | `hero-rise` | `p.hero__sub` "Nine years of product d…" | 700ms | 180ms | 1 | `linear` | finished |
| CSSAnimation | `hero-rise` | `div.hero__cta` "Book a call or read the…" | 700ms | 250ms | 1 | `linear` | finished |
| CSSAnimation | `hero-rise` | `dl.now` "Currently Staff design …" | 700ms | 320ms | 1 | `linear` | finished |

**Inventory:** 36 transitioned elements (sampled), 5 animated, 1 will-change, 0 backdrop-filter, 0 mix-blend-mode, 1 filter, 13 clip-path, 3 sticky/fixed.

| Transitioned element | text | property | duration | easing | delay |
| --- | --- | --- | --- | --- | --- |
| `a.skip-link` | Skip to content | `transform` | 0.2s | `cubic-bezier(0.22, 1, 0.36, 1)` | 0s |
| `header.tabbar` | Kova Systems Work Play Ex… | `background-color, box-shadow, border-radius` | 0.22s, 0.22s, 0.22s | `ease, ease, ease` | 0s, 0s, 0s |
| `svg.wordmark__mark` |  | `transform` | 0.35s | `cubic-bezier(0.34, 1.56, 0.64, 1)` | 0s |
| `a.tab` | Work | `color` | 0.16s | `ease` | 0s |
| `i.tab__dot` |  | `opacity, transform` | 0.2s, 0.2s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0s, 0s |
| `a.tab` | Play | `color` | 0.16s | `ease` | 0s |
| `i.tab__dot` |  | `opacity, transform` | 0.2s, 0.2s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0s, 0s |
| `a.tab` | Experience | `color` | 0.16s | `ease` | 0s |
| `i.tab__dot` |  | `opacity, transform` | 0.2s, 0.2s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0s, 0s |
| `a.tab` | Contact | `color` | 0.16s | `ease` | 0s |
| `i.tab__dot` |  | `opacity, transform` | 0.2s, 0.2s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0s, 0s |
| `a.btn.btn--solid` | Book a call | `background-color, color, border-color, transform,…` | 0.18s, 0.18s, 0.18s, 0.18s, 0.18s | `ease, ease, ease, cubic-bezier(0.22, 1, 0.36, 1), ease` | 0s, 0s, 0s, 0s, 0s |
| `button.link-quiet` | or read the CV | `color, text-decoration-color, -webkit-text-decora…` | 0.18s, 0.18s, 0.18s | `ease, ease, ease` | 0s, 0s, 0s |
| `div.sec-head` | Selected work Three proje… | `opacity, translate` | 0.6s, 0.6s | `cubic-bezier(0.22, 1, 0.36, 1), cubic-bezier(0.22, 1, 0.36,…` | 0s, 0s |

**Sticky / fixed layers:** `a.skip-link` (fixed, top 10px) · `header.tabbar` (sticky, top 0px) · `iframe#sb__open-sandbox29` (fixed, top 848px)
**Cursor:** html `auto`, body `auto`; 158 pointer-cursor elements

## 7. Scroll choreography

Scroll positions sampled (px): 0, 387, 774, 1161, 1548, 1935, 2322, 2709, 3096. Tracked 44 elements out of 84 motion candidates; **6 change with scroll**.

Summary: `scrollLinkedTransform` 4 · `parallax` 3 · `opacityReveal` 3 · `clipReveal` 0 · `sticky` 1 · `fixed` 1

Scroll behaviour: html `auto`, body `auto`, snap `none`, html overflow-y `visible`.

| Element | Classes | Opacity range | top range | Speed vs scroll | Sample transform start → end |
| --- | --- | --- | --- | --- | --- |
| `i.tab__dot` | `scroll-linked-transform` `opacity-reveal` `parallax(×0.00 speed)` | 0 → 1 | 36 → 51 | 0 | `matrix(0.6, 0, 0, 0.6, 0, 0)` → `matrix(0.6, 0, 0, 0.6, 0, 0)` |
| `i.tab__dot` | `scroll-linked-transform` `opacity-reveal` `parallax(×0.00 speed)` | 0 → 1 | 36 → 51 | 0 | `matrix(0.6, 0, 0, 0.6, 0, 0)` → `matrix(0.6, 0, 0, 0.6, 0, 0)` |
| `i.tab__dot` | `scroll-linked-transform` `opacity-reveal` `parallax(×0.00 speed)` | 0 → 1 | 36 → 51 | 0 | `matrix(0.6, 0, 0, 0.6, 0, 0)` → `none` |
| `header.tabbar` "Kova Systems Work Pla…" | `sticky-pin` | 1 → 1 | 0 → 14 | 0 | `none` → `none` |
| `a.skip-link` "Skip to content" | `fixed-layer` | 1 → 1 | -78 → -78 | 0 | `matrix(1, 0, 0, 1, 0, -88)` → `matrix(1, 0, 0, 1, 0, -88)` |
| `button.bento-card.case-card` "#412 #418 Merged Rive…" | `scroll-linked-transform` | 1 → 1 | -1779 → 1317 | -1 | `none` → `none` |

Static tracks (motion properties present but did not change across scroll samples): `div.paycard`, `div.pay__halo`, `div.paycard__receipt`, `h1#hero-title.hero__title`, `p.hero__sub`, `div.hero__cta`, `dl.now`, `span.token__halo`, `p.hero__id`, `button.icon-btn`, `div.sec-head`, `article#payment-demo.bento-card.pay`, `div.paycard__default`, `button.bento-card.case-card`, `button.bento-card.case-card`, `article.bento-card.cv-strip`

## 8. Special surfaces — canvas, video, SVG, preloaders, libraries

- **Canvas:** `canvas.lab__canvas` 176×176 buffer (176×176 css) `2d` at y=1875; `canvas.token__canvas` 168×168 buffer (168×168 css) `2d` at y=1958
- **Video:** none
- **SVG:** 19 svgs · 0 SMIL elements · 0 CSS-animated svg nodes
- **Preloader / overlay candidates in DOM (post-load):** none found
- **Library / framework signatures:** **Next.js** — __NEXT_DATA__ / /_next/ bundles (high)
- **Scripts:** f55dba03-47278af46eb9113b.js, 528-53219843a3929a79.js, main-app-2849890d2d968081.js, page-3fb8176cf6ceef2d.js, polyfills-42372ed130431b0a.js, webpack-ad8701fa1c63fe85.js
- **Stylesheets:** `4e7a349be5cebc49.css` 4 rules; `809263bed3d3c507.css` 401 rules
- **Media queries seen:** `(hover: hover)`, `(prefers-reduced-motion: reduce)`, `(max-width: 1080px)`, `(max-width: 720px)`, `(max-width: 560px)`, `(max-width: 380px)`, `print`

## 9. Section blueprint

| Kind | Label | Top (px) | Height (px) | CTAs | Headings | Media | Background | Layout |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| main | I design the interface, then build the system… | 0 | 3996 | 14 | h1: I design the interface, t… / h2: Selected work / h3: Swipe to send | 2 | `rgb(9, 10, 13)` | block |
| header | header.tabbar | 14 | 46 | 0 |  | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| nav | Portfolio sections | 15 | 44 | 0 |  | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| section | I design the interface, then build the system… | 60 | 416 | 1 | h1: I design the interface, t… | 0 | `rgba(0, 0, 0, 0)` | block |
| section | Selected work | 476 | 1155 | 1 | h2: Selected work / h3: Swipe to send / h3: Nine years, three roles | 0 | `rgba(0, 0, 0, 0)` | block |
| article | Swipe to send | 632 | 671 | 0 | h3: Swipe to send | 0 | `rgba(0, 0, 0, 0)` | flex / column |
| header | Swipe to send | 654 | 45 | 0 | h3: Swipe to send | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| article | Nine years, three roles | 1317 | 252 | 1 | h3: Nine years, three roles | 0 | `rgba(0, 0, 0, 0)` | flex / column |
| header | Nine years, three roles | 1339 | 45 | 0 | h3: Nine years, three roles | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| section | Playground | 1631 | 671 | 8 | h2: Playground / h3: Self-merging PR feed / h3: Dot-matrix loader | 2 | `rgba(0, 0, 0, 0)` | block |
| article | Self-merging PR feed | 1787 | 453 | 4 | h3: Self-merging PR feed | 0 | `rgba(0, 0, 0, 0)` | flex / column |
| header | Self-merging PR feed | 1809 | 45 | 1 | h3: Self-merging PR feed | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| article | Dot-matrix loader | 1787 | 453 | 4 | h3: Dot-matrix loader | 1 | `rgba(0, 0, 0, 0)` | flex / column |
| header | Dot-matrix loader | 1809 | 45 | 0 | h3: Dot-matrix loader | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| article | Spin to reveal | 1787 | 453 | 0 | h3: Spin to reveal | 1 | `rgba(0, 0, 0, 0)` | flex / column |
| header | Spin to reveal | 1809 | 63 | 0 | h3: Spin to reveal | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| section | Experience | 2302 | 876 | 1 | h2: Experience / h3: Halcyon Pay / h3: Northline Studio | 0 | `rgba(0, 0, 0, 0)` | block |
| aside | Capabilities | 2481 | 635 | 1 | h3: Capabilities / h3: Education and notes | 0 | `rgba(0, 0, 0, 0)` | flex / column |
| section | Contact | 3177 | 663 | 3 | h2: Contact / h3: Send a message | 0 | `rgba(0, 0, 0, 0)` | block |
| header | Send a message | 3357 | 63 | 0 | h3: Send a message | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| footer | footer.site-foot | 3877 | 83 | 0 |  | 0 | `rgba(0, 0, 0, 0)` | flex / row |
| nav | Footer | 3892 | 44 | 0 |  | 0 | `rgba(0, 0, 0, 0)` | flex / row |

**Heading hierarchy:** h1 I design the interface, then build the syst… (56px) · h2 Selected work (28.8px) · h3 Swipe to send (17px) · h3 Nine years, three roles (17px) · h2 Playground (28.8px) · h3 Self-merging PR feed (17px) · h3 Dot-matrix loader (17px) · h3 Spin to reveal (17px) · h2 Experience (28.8px) · h3 Halcyon Pay (19px) · h3 Northline Studio (19px) · h3 Independent practice (19px) · h3 Capabilities (15px) · h3 Education and notes (15px) · h2 Contact (28.8px) · h3 Send a message (17px)

## 10. Anti-slop & craft audit

**8 of 8 checks passed (100%).**

| Check | Result | Count | Evidence |
| --- | --- | --- | --- |
| Scroll-trap check (`scroll-trap`) | PASS ✓ | 0 | Page height 3996px = 4.44× viewport (900px); html overflow-y: visible; body overflow-y: visible; scroll-behavior: auto |
| ALL-CAPS eyebrows (`allcaps-eyebrows`) | PASS ✓ | 0 | Small uppercase labels above headings (text-transform: uppercase, ≤15px, outside links/buttons). The playbook bans mechanical ALL-CAPS eyebrows. |
| Decorative 01 / 02 / 03 numbering (`decorative-numbering`) | PASS ✓ | 0 | Numbered labels detected (pure 2-digit markers or "01 — Label" patterns). Legitimate for sequential indexes; decorative on non-sequential lists. |
| → / ↗ arrow spam (`arrow-spam`) | PASS ✓ | 0 | Arrow glyphs in link/button labels: 0 across 0 controls; arrows anywhere in visible text: 0. |
| :hover outside @media (hover: hover) (`hover-outside-hover-media`) | PASS ✓ | 0 | 25 :hover rules parsed — 25 wrapped in @media (hover: hover), 0 unwrapped. Full coverage: all 2 stylesheets readable. |
| Images missing aspect-ratio (`images-missing-aspect-ratio`) | PASS ✓ | 0 | 0 of 0 img/video elements have neither a CSS aspect-ratio nor width/height attributes (CLS risk). |
| ease-in opens (`ease-in-opens`) | PASS ✓ | 0 | 0 rule(s) use an ease-in or ease-in-like cubic-bezier (y1≈0, x2≈1) on transitions/animations. The craft rules ban ease-in on UI opens — use ease-out or a spring. |
| scale(0) starts (`scale-zero`) | PASS ✓ | 0 | 0 rule/keyframe/inline style uses scale(0) — banned for opens; start from scale(0.95)+opacity instead. |

**Info metrics:** prefers-reduced-motion rules: **3** (Motion fallback present.) · :focus-visible rules: **4** (Keyboard focus styling present.) · -webkit-tap-highlight-color rules: **2** · Controls under 44px: **0** (0 of 40 interactive elements are smaller than 44×44px.) · text-wrap declarations: **27** · tabular-nums declarations: **4**

## 11. Caveats & coverage

- Headless Chromium. `matchMedia('(hover: hover)')` = true; `(pointer: fine)` = true. On a desktop engine the hover-only @media rules apply, so hover captures are faithful; touch devices will not run them.
- CSSOM coverage: 405 rules read from 2 stylesheet(s); 0 blocked by CORS (cross-origin stylesheets cannot be parsed, so keyframes/hover-rule audit may be partial for them).
- Hover capture is a single rest→settled snapshot after a real pointer move; multi-stage choreography (chained transitions, pointer-tracked tilt, JS-driven animation) is only partially visible. Elements hidden behind menus/hover-only drawers are not discovered.
- Scroll choreography is sampled at 9 positions; smooth-scroll libraries (Lenis etc.) may interpolate between samples.
- Console errors: 3 raw, 2 non-host kept: Failed to load resource: the server responded with a status of 400 () | Failed to load resource: net::ERR_FAILED. Page errors: 0.
- mobile-hero: 390×844, page height 7123px, horizontal overflow 0px, hover media false, pointer coarse true.
- landscape-hero: 844×390, page height 5376px, horizontal overflow 0px, hover media false, pointer coarse true.

## 12. Copy-ready original-rebrand rebuild prompt

Paste this into any build agent together with `tokens.css` and the hover recipes above:

~~~~text
You are rebuilding Kova Systems v2: Mina Kova, Staff Design Engineer (https://fs5lcf.csb.app/) as a 100% original website. Study the extracted Clone X-Ray report below and re-create its design system, layout grammar, interaction physics and motion choreography under a completely new identity.

## Extracted system (study reference — do NOT reuse names, copy, logos, photos or video)
- Palette: bg #090a0d (oklch(14.5% 0.007 270)); surfaces surface-1 #101216, surface-2 #0d0f13, surface-3 #1b1e25, surface-4 #12141a; ink ink #f3f4f6, ink-muted #f1f2f5, ink-subtle #c3c7d0; accents accent #d6f75a, accent-2 #8fb6ff, accent-3 #c4a5ff; borders border #ffffff, border-strong #6a7284.
- Typography: display: Host Grotesk 56px/58.52px w500, tracking -1.96px, #f3f4f6 · h1: Host Grotesk 56px/58.52px w500, tracking -1.96px, #f3f4f6 · body: Host Grotesk 15px/23.25px w400, tracking normal, #8e94a0 · button: Host Grotesk 14px/14px w600, tracking -0.07px, #0c0d10 · mono: DM Mono 11.5px/17.825px w400, tracking 0.46px, #8e94a0.
- Shape: radii 50%, 6px, 999px, 12px, 24px; spacing values by frequency 2px, 14px, 12px, 8px, 10px, 6px, 7px, 5px; shadows 12 distinct; backdrop filters 0; grid patterns 22px | repeat(12, ~81px @1440) | repeat(3, ~373px @1440).
- Page architecture (1440×900, 3996px tall):
  main — I design the interface, then build the … (3996px tall)
  header — header.tabbar (46px tall)
  section — I design the interface, then build the … (416px tall)
  section — Selected work (1155px tall)
  header — Swipe to send (45px tall)
  header — Nine years, three roles (45px tall)
  section — Playground (671px tall)
  header — Self-merging PR feed (45px tall)
  header — Dot-matrix loader (45px tall)
  header — Spin to reveal (63px tall)
- Motion: @keyframes [hero-rise, pay-pop, spin, flag-pop, drawer-in, sheet-up]; scroll-linked elements 4, parallax 3, opacity reveals 3, sticky pins 1; libraries observed: Next.js.
- Hover recipes (top): 
  - #1 a "Skip to content": outline-ring (200ms cubic-bezier(0.22, 1, 0.36, 1))
  - #2 a "Kova Systems": outline-ring (no transition)
  - #3 a "Work": outline-ring (160ms ease)
  - #4 a "Play": color-shift (160ms ease)
  - #5 a "Experience": color-shift (160ms ease)
  - #6 a "Contact": color-shift (160ms ease)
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
   Target: https://fs5lcf.csb.app/
   Title:  Kova Systems v2: Mina Kova, Staff Design Engineer
   Run:    2026-12-25T00:31:07.503Z · desktop 1440×900
   Note:   values are computed-style extracts for study; rebuild under original branding, copy and media. */
:root {
  /* Surfaces */
  --xray-bg: #090a0d; /* oklch(14.5% 0.007 270) · 1 uses */
  --xray-surface-1: #101216; /* oklch(18.2% 0.009 264) · 4 uses */
  --xray-surface-2: #0d0f13; /* oklch(16.8% 0.009 264) · 12 uses */
  --xray-surface-3: #1b1e25; /* oklch(23.5% 0.014 267) · 7 uses */
  --xray-surface-4: #12141a; /* oklch(19.2% 0.013 271) · 1 uses */
  /* Text */
  --xray-ink: #f3f4f6; /* oklch(96.7% 0.003 265) · 1 uses */
  --xray-ink-muted: #f1f2f5; /* oklch(96.1% 0.004 271) · 54 uses */
  --xray-ink-subtle: #c3c7d0; /* oklch(82.9% 0.013 267) · 21 uses */
  /* Accents */
  --xray-accent: #d6f75a; /* oklch(92.3% 0.183 120) · chroma 0.183 · 20 uses */
  --xray-accent-2: #8fb6ff; /* oklch(77.6% 0.113 262) · chroma 0.113 · 5 uses */
  --xray-accent-3: #c4a5ff; /* oklch(78.3% 0.129 299) · chroma 0.129 · 3 uses */
  /* Borders & hairlines */
  --xray-border: rgba(255, 255, 255, 0.14); /* oklch(100.0% 0.000 90) · 78 uses */
  --xray-border-strong: #6a7284; /* oklch(55.2% 0.030 266) · 16 uses */
  /* Typography — families */
  --xray-font-host-grotesk: "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; /* roles: display, h1, h2, h3, lead, body, button, nav */
  --xray-font-dm-mono: "DM Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; /* roles: caption, small, mono */
  /* Typography — roles (size / line-height / weight / tracking) */
  --xray-type-display: 500 56px/58.52px "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --xray-type-display-tracking: -1.96px;
  --xray-type-h1: 500 56px/58.52px "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --xray-type-h1-tracking: -1.96px;
  --xray-type-h2: 500 28.8px/33.12px "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --xray-type-h2-tracking: -0.576px;
  --xray-type-h3: 600 17px/20.74px "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --xray-type-h3-tracking: -0.306px;
  --xray-type-lead: 400 15.5px/24.025px "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --xray-type-lead-tracking: normal;
  --xray-type-body: 400 15px/23.25px "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --xray-type-body-tracking: normal;
  --xray-type-button: 600 14px/14px "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --xray-type-button-tracking: -0.07px;
  --xray-type-nav: 500 13.5px/20.925px "Host Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --xray-type-nav-tracking: -0.0675px;
  --xray-type-caption: 400 10.5px/16.275px "DM Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --xray-type-caption-tracking: 0.105px;
  --xray-type-small: 400 7px/10.85px "DM Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --xray-type-small-tracking: 0.56px;
  --xray-type-mono: 400 11.5px/17.825px "DM Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --xray-type-mono-tracking: 0.46px;
  /* Radii */
  --xray-radius-1: 50%; /* 24 uses */
  --xray-radius-2: 6px; /* 13 uses */
  --xray-radius-3: 999px; /* 11 uses */
  --xray-radius-4: 12px; /* 10 uses */
  --xray-radius-5: 24px; /* 9 uses */
  --xray-radius-6: 16px; /* 9 uses */
  --xray-radius-7: 8px; /* 7 uses */
  --xray-radius-8: 10px; /* 7 uses */
  /* Spacing (padding / gap values by frequency) */
  --xray-space-1: 2px; /* 49 uses */
  --xray-space-2: 14px; /* 43 uses */
  --xray-space-3: 12px; /* 42 uses */
  --xray-space-4: 8px; /* 42 uses */
  --xray-space-5: 10px; /* 34 uses */
  --xray-space-6: 6px; /* 32 uses */
  --xray-space-7: 7px; /* 29 uses */
  --xray-space-8: 5px; /* 24 uses */
  --xray-space-9: 4px; /* 23 uses */
  --xray-space-10: 18px; /* 18 uses */
  --xray-space-11: 16px; /* 12 uses */
  --xray-space-12: 3px; /* 12 uses */
  /* Shadows */
  --xray-shadow-1: rgba(255, 255, 255, 0.075) 0px 0px 0px 1px inset; /* 24 uses */
  --xray-shadow-2: rgba(255, 255, 255, 0.075) 0px 0px 0px 1px inset, rgba(255, 255, 255, 0.043) 0px 1px 0px 0px inset, rgba(0, 0, 0, 0.9) 0px 24px 44px -34px; /* 9 uses */
  --xray-shadow-3: rgba(255, 255, 255, 0.09) 0px 0px 0px 1px inset; /* 6 uses */
  --xray-shadow-4: rgba(214, 247, 90, 0.5) 0px 0px 0px 1px inset; /* 6 uses */
  --xray-shadow-5: rgba(255, 255, 255, 0.14) 0px 0px 0px 1px inset; /* 3 uses */
  --xray-shadow-6: rgba(255, 255, 255, 0.08) 0px -1px 0px 0px, rgba(255, 255, 255, 0.07) -1px 0px 0px 0px; /* 1 uses */
  /* Motion — easing & duration vocabulary observed in computed transitions */
  --xray-ease-1: cubic-bezier(0.22, 1, 0.36, 1); /* 30 uses */
  --xray-ease-2: cubic-bezier(0.34, 1.56, 0.64, 1); /* 4 uses */
  --xray-dur-1: 0.2s; /* 23 uses */
  --xray-dur-2: 0.18s; /* 20 uses */
  --xray-dur-3: 0.6s; /* 16 uses */
  --xray-dur-4: 0.22s; /* 4 uses */
  --xray-dur-5: 0.16s; /* 4 uses */
  --xray-dur-6: 0.35s; /* 2 uses */
  /* Keyframe animation names (definitions appended below) */
  --xray-anim-1: hero-rise; /* 809263bed3d3c507.css */
  --xray-anim-2: pay-pop; /* 809263bed3d3c507.css */
  --xray-anim-3: spin; /* 809263bed3d3c507.css */
  --xray-anim-4: flag-pop; /* 809263bed3d3c507.css */
  --xray-anim-5: drawer-in; /* 809263bed3d3c507.css */
  --xray-anim-6: sheet-up; /* 809263bed3d3c507.css */
  --xray-anim-7: receipt-in; /* 809263bed3d3c507.css */
}

/* ── Extracted @keyframes (verbatim CSSOM) ───────────────────────────── */

/* source: 809263bed3d3c507.css */
@keyframes hero-rise { 
  0% { opacity: 0; transform: translateY(12px); }
  100% { opacity: 1; transform: none; }
}

/* source: 809263bed3d3c507.css */
@keyframes pay-pop { 
  0% { transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry)) scale(.975); }
  55% { transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry)) scale(1.03); }
  100% { transform: perspective(900px) rotateX(var(--rx)) rotateY(var(--ry)) scale(1); }
}

/* source: 809263bed3d3c507.css */
@keyframes spin { 
  100% { transform: rotate(1turn); }
}

/* source: 809263bed3d3c507.css */
@keyframes flag-pop { 
  0% { opacity: 0; transform: scale(0.86); }
  100% { opacity: 1; transform: none; }
}

/* source: 809263bed3d3c507.css */
@keyframes drawer-in { 
  0% { opacity: 0; transform: translateX(28px); }
  100% { opacity: 1; transform: none; }
}

/* source: 809263bed3d3c507.css */
@keyframes sheet-up { 
  0% { opacity: 0; transform: translateY(28px); }
  100% { opacity: 1; transform: none; }
}

/* source: 809263bed3d3c507.css */
@keyframes receipt-in { 
  0% { opacity: 0; translate: 0px 8px; }
  100% { opacity: 1; translate: none; }
}
```

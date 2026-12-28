# Clone X-Ray

**A real CLI that puts any live website under an X-ray and hands back the blueprints to rebuild it as an original site.** One command launches headless Chromium (Playwright), walks the page, and writes a full UI / hover / motion extraction kit: screenshots, ranked colour tokens with hex + OKLCH, typography roles, hover-effect recipes (with `::before` / `::after` pseudo-element diffs and copy-ready CSS), `@keyframes`, scroll choreography, a section blueprint with an anti-slop audit, a `REPORT.md`, and a **self-contained offline `viewer.html`** you can open by double-click or deploy to `csb.app`.

Built for Muse's studio on 2026-12-25. Output follows `tools/design-skills/site-cloning-extraction-playbook.md` + `tools/design-skills/ui-skills-craft-rules.md`.

> **Legal & originality boundary** — Clone X-Ray extracts the *design system, layout grammar, motion mechanics and interaction physics for study*. A rebuild must replace **every** name, logo, line of copy, photograph, video, font file and trademark with original or verified copyright-free media. The report ships a copy-ready rebuild prompt that enforces exactly that; see § Legal boundary below.

---

## Quick start

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH      # Node 20 lives here in this workspace

node tools/clone-xray/extract.mjs https://yhd7mh.csb.app/ \
  --out tools/clone-xray/demo-kurokawa --name kurokawa-v2
```

That is the whole interface. Everything else (playwright package, Chromium binary, shared libs, sharp) is auto-resolved from the workspace; see § Environment.

### Flags

| Flag | Default | What it does |
| --- | --- | --- |
| `<url>` | — (required) | Target URL (`https://` added when missing). Handles CodeSandbox's `Yes, proceed to preview` anti-phishing gate automatically. |
| `--out <dir>` | `./clone-xray-<slug>` | Output directory (created if missing). |
| `--name <slug>` | hostname | Report slug / title suffix written into `meta` + `spec.json`. |
| `--max-hover <n>` | `20` | How many discovered interactive controls to hover-test (ranked: in-viewport, semantic `a`/`button`, text, area; diversity-capped 3 per selector signature). `0` skips hover testing. |
| `--max-scroll-steps <n>` | `5` | Desktop scroll-step screenshots (`desktop-scroll-1..N.png`), evenly spaced to the page bottom. |
| `--skip-mobile` | off | Skip the mobile (390×844 @2x) and landscape (844×390 @2x) hero captures. |
| `--full-max <px>` | `5200` | Height cap for `desktop-full.png` (never lets an infinite-scroller explode the capture). |
| `--quiet` | off | Less console chatter. |
| `-h, --help` | — | Usage. |

Environment variables (all optional): `CLONE_XRAY_DEBUG=1` (per-candidate hover debug lines: scrollY, rect, hit-test, rest/hover colour), `CLONE_XRAY_PLAYWRIGHT=/path/to/playwright` (explicit Playwright package), `CLONE_XRAY_NO_SHARP=1` (skip sharp → PNG embeds instead of resized JPEG), `PLAYWRIGHT_BROWSERS_PATH`, `LD_LIBRARY_PATH` (set automatically when `tools/pw-browsers` / `tools/atklibs` exist).

### Companion commands

```bash
# Re-verify a viewer.html locally or live (0 console/page errors, 0px overflow at 1440×900 & 390×844, CLS<0.02, copy + hover-preview interactions)
node tools/clone-xray/verify-viewer.mjs tools/clone-xray/demo-kurokawa/viewer.html \
  --shots tmp/viewer-shots --prefix kuro

# Rebuild viewer.html from an extraction folder's JSON (after editing lib/viewer.mjs) — no re-crawl needed
node tools/clone-xray/rebuild-viewer.mjs tools/clone-xray/demo-kurokawa

# Deploy a viewer.html (single self-contained file) to CodeSandbox as a static sandbox → prints live + editor URLs and writes deploy.json
python3 tools/clone-xray/deploy_viewer.py tools/clone-xray/demo-kurokawa/viewer.html

# Screenshot a LIVE csb.app viewer (passes the preview gate; top shot + hover-recipes shot)
node tools/clone-xray/live-shots.mjs https://pwfh6p.csb.app/ --out-dir downloads --prefix clone-xray-viewer
```

---

## What one run produces

```
<out>/
├── shots/
│   ├── desktop-hero.png            1440×900 viewport at top
│   ├── desktop-scroll-1..N.png     step-by-step down the page (1440×900, 720ms settle each)
│   ├── desktop-full.png            full page, capped at --full-max (CDP captureBeyondViewport)
│   ├── mobile-hero.png             390×844 @2x, touch context
│   ├── landscape-hero.png          844×390 @2x, touch context
│   ├── hover-<n>-rest.png          cropped before-state (min 300×120, 30px pad)
│   └── hover-<n>-hover.png / -focus.png   cropped after-state for every effect with real change
├── tokens.json          ranked palette (hex, css, OKLCH, chroma, use count, painted area, samples), contrast table,
│                        typography roles (display/h1/h2/h3/lead/body/button/nav/eyebrow/caption/small/mono/quote),
│                        loaded fonts, spacing / radii / concentric-radius check, shadows, backdrop-filters, grid patterns,
│                        container max-widths, custom properties, raw frequency tables
├── tokens.css           :root custom properties (--xray-bg / surface-N / ink / ink-muted / accent-N / border / font-* /
│                        type-* / radius-N / space-N / shadow-N / backdrop-N / ease-N / dur-N / anim-N) + extracted @keyframes
├── hover-effects.json   meta (method counts, hover media query state) + effects[] (selector, text, state, effectTypes,
│                        pixel diff %, clip rect, transitions, deltas rest→hover for element + ::before + ::after,
│                        recipe CSS, crop paths) + unchanged[] with reasons
├── animations.json      @keyframes (verbatim CSSOM), document.getAnimations() rows + keyframes, motion inventory
│                        (transitions / will-change / backdrop / mix-blend / filter / clip-path / sticky-fixed),
│                        scrollChoreography (per-element series across 9 scroll positions + classes + speed),
│                        canvas (2d/webgl), video (+playing/scrub hint), svg SMIL/CSS, preloader candidates, custom
│                        cursor, library/framework signatures, resources, stylesheets (accessible vs CORS-blocked),
│                        @font-face, media queries, CSS signals (hover-rule wrapping, ease-in, scale(0), reduced-motion…)
├── blueprint.json       semantic regions (kind, selector, label, top, height, headings, CTA count/labels, media count,
│                        background, layout), heading hierarchy, media inventory, counts, layout widths,
│                        audit { flags[8], info[], summary } + domAuditRaw
├── spec.json            combined manifest (meta + tokens + hoverEffects + animations + blueprint + rebuildPrompt)
├── REPORT.md            concise actionable report: at-a-glance table, screenshots, palette, typography, shape/space,
│                        hover recipes (copy-ready CSS), keyframes tables, scroll choreography, special surfaces,
│                        blueprint, audit, caveats, and the copy-ready original-rebrand rebuild prompt + tokens.css appendix
├── REBUILD-PROMPT.txt   just the rebuild prompt
├── viewer.html          self-contained offline visual report (screenshots embedded as resized JPEG data URIs, zero
│                        external requests): swatches with copy hex / copy oklch, type specimens, keyframes + scroll
│                        sparklines, hover cards with hover/tap before→after preview at the captured timing, audit grid
└── run-summary.json     one-glance counts + audit result + output path (also printed to stdout as JSON)
```

### What gets measured (and how)

- **Tokens** — computed styles of every visible element (up to 9k nodes): background/text/border/shadow/gradient colours, spacing (padding/gap), radii (+ concentric check: `outer ≈ inner + padding + border` for parent→child pairs with ≤24px padding), shadows, backdrop-filter, grid column patterns, max-widths, font sizes, `document.fonts`, `@font-face` rules, `:root` custom properties (CSSOM + computed). Palette roles are ranked by *painted opaque area* and use count: `bg` (largest opaque ground), `surface-N` (neutral backgrounds, not text colours in disguise), `ink / ink-muted / ink-subtle` (text colours ranked by contrast against the bg), `accent-N` (chromatic colours, chroma ≥ 0.065), `border-N`; a WCAG contrast table vs `bg` is computed for every ink/accent token. Hex **and** `oklch(...)` are emitted for every colour.
- **Hover effects** — discovers visible interactive controls (`a[href]`, `button`, `[role=button|link|tab|menuitem]`, `summary`, `input[type=submit|button]`, plus `[class*=btn|card|tile|chip|pill|tab]` containers; non-semantic descendants of an already-chosen container are skipped so the outer card owns its hover state). For each chosen control: pointer parked, page jumped to top, target scrolled into a **hit-testable** position (`elementFromPoint` verified, including the visible band of tall cards), rest snapshot of computed style for the element **and its `::before`/`::after` pseudos** → real `page.mouse.move` to the element centre → wait for the declared transition (`max(duration+delay)+140ms`, floor 380ms) → hover snapshot → cropped before/after screenshots → pure-Node PNG pixel diff (`lib/png.mjs`, zlib inflate + unfilter; no native deps) → classification. `currentColor` propagation is filtered out (a border/outline/decoration "colour change" only counts when that border/outline/decoration is actually painted). Effect types: `color-shift`, `bg-fill`, `bg-shift`, `lift`, `press`, `scale`, `shrink`, `rotate`, `slide`, `underline`, `shadow-glow`, `pseudo-sweep`, `filter-blur`, `filter`, `clip-wipe`, `tracking`, `fade`, `outline-ring`, `border-shift`, `radius`, `layout-expand`, `layout-shift`, `pointer-micro-shift`. Elements whose mouse hover yields zero delta are retried with real keyboard **Tab traversal** to capture the `:focus-visible` state (fallback: programmatic focus). The recipe CSS is generated from the captured deltas + declared transition, wrapped in `@media (hover: hover)`, with `matrix(...)` converted back to `translate/scaleX/scale` and pseudo sweeps written as `::after { content:""; transform: scaleX(0); transition: … } :hover::after { transform: scaleX(1) }`.
- **Animations** — CSSOM walk recursively through `@media`, `@supports`, `@layer`, `@container`, nested rules and `@import`; collects `@keyframes` verbatim, `@font-face`, media queries, hover-rule wrapping (`:hover` inside `@media (hover: hover)`), ease-in / ease-in-like cubic-beziers, `scale(0)` starts (axis-only `scaleX(0)` reveals are NOT flagged — that's a legitimate underline), reduced-motion / focus-visible / tap-highlight / text-wrap / tabular-nums rule counts. `document.getAnimations()` gives live animations (name, duration, delay, iterations, easing, state, keyframes). Element inventory covers computed `transition`, `animation`, `will-change`, `backdrop-filter`, `mix-blend-mode`, `filter`, `clip-path`, `position: sticky/fixed`. **Scroll choreography** samples up to 44 motion-candidate elements at 9 scroll positions (0 → 100%) and compares `transform`, `opacity`, `clip-path`, `filter`, viewport top: flags `scroll-linked-transform`, `opacity-reveal`, `clip-reveal`, `filter-shift`, `sticky-pin` / `fixed-layer`, and `parallax(×0.68 speed)` when a non-pinned element moves at a different speed than the document. Also detects `<canvas>` (2d/webgl/webgl2), `<video>` (autoplay/loop/muted/paused + playing check → scrub hint), animated SVG (SMIL count + CSS-animated nodes), custom cursors (`url()`, `none`, `grab`), preloader candidates (full-cover / fixed / sticky only), and libraries/frameworks from globals + DOM markers + resource URLs (GSAP/ScrollTrigger, Lenis, Three.js, Lottie, anime.js, Swiper, AOS, barba, Framer, React, Vue, Svelte, Next.js, Astro, Angular, Tailwind, Vite, Webflow, WordPress…).
- **Blueprint & anti-slop audit** — regions from `header, nav, main, footer, section, article, aside` + ARIA roles (kind, selector, label, document top, height, heading list, CTA count/labels, link count, media list with rendered ratio + intrinsic ratio + computed `aspect-ratio` + alt, background, padding, layout, text sample). Audit flags (8): `scroll-trap` (page height < 1.15× viewport or html overflow hidden/clip), `allcaps-eyebrows` (uppercase ≤15px labels outside links/buttons), `decorative-numbering` (pure `01`/`(02)`/`1.` markers or zero-padded `01 — Label` prefixes; times like `06:00`, ranges and `14-hr` are excluded), `arrow-spam` (`→ ↗ ↘ ⇒ ➔ ➜ ⟶ ⇢ ↑ ←` in link/button labels + anywhere in visible text), `hover-outside-hover-media`, `images-missing-aspect-ratio`, `ease-in-opens`, `scale-zero`. Plus info metrics: reduced-motion rules, `:focus-visible` rules, tap-highlight, controls under 44×44px, text-wrap, tabular-nums.

---

## Environment (workspace specifics)

- **Node 20** lives at `tools/node-v20.18.1-linux-x64/bin` — prepend to `PATH`. `extract.mjs` itself only needs Node ≥ 20 built-ins + Playwright (+ optional sharp).
- **Playwright** is resolved automatically: local `node_modules/playwright` → `CLONE_XRAY_PLAYWRIGHT` → `<workspace>/vellum-verify/node_modules/playwright` → any `<workspace>/*-verify/node_modules/playwright`. `PLAYWRIGHT_BROWSERS_PATH` defaults to `<workspace>/tools/pw-browsers` and `LD_LIBRARY_PATH` gets `<workspace>/tools/atklibs/root/usr/lib/x86_64-linux-gnu:<workspace>/tools/atklibs/extra` when those folders exist — nothing is re-downloaded.
- **sharp** (optional) is resolved the same way from a `templates/*/node_modules/sharp` install; it only resizes/re-encodes the screenshots embedded in `viewer.html` (PNG survives without it, at a larger file size).
- **Fresh machine**: `cd tools/clone-xray && npm i playwright sharp && npx playwright install chromium`.
- **Launch robustness** — the browser is health-checked at launch and retried up to 8× (this 4 GB container occasionally refuses a first 1440×900 context); `newPage` is retried 4×. One run ≈ 80–110 s for a 7,000px page with 16 hover tests.
- **CodeSandbox targets** — first visits to `*.csb.app` show a "Yes, proceed to preview" gate; the CLI waits for it, clicks it, and filters the host's `/api/v1/sandboxes/<id>/phishing` 400/CORS noise from its error report.

## Known limitations & honest caveats

1. **`(hover: hover)` in headless Chromium** — desktop headless on this host reports `(hover: hover)` = **true** and `(pointer: fine)` = **true**, so hover-only `@media (hover: hover)` rules apply during captures (each run records the measured values in `hover-effects.json → meta.hoverMediaQuery` and echoes them in `REPORT.md`). The touch-context mobile/landscape captures report `hover: false` / coarse pointer, so those effects genuinely will not run on phones. If a future headless build reports `hover: false`, the run notes it loudly and hover-only rules will be missed.
2. **Cross-origin stylesheets are unreadable** (CORS) — the CSSOM walk counts them as `accessible: false` and reports partial coverage; tokens/hover snapshots still work (computed styles are readable), only keyframes / hover-rule audit for those sheets is blind.
3. **One snapshot per state** — hover is captured as rest → settled state after a real pointer move. Multi-stage choreography (chained transitions, JS pointer-tracked tilt, canvas-drawn hover) is only partially visible; hover-only drawers/menus are not opened (no clicks).
4. **Pointer-follow ("magnetic") scripts** leave sub-pixel `transform` deltas (e.g. `matrix(1,0,0,1,0.07,0.08)`) — classified `pointer-micro-shift`, excluded from counting as an effect on their own, skipped in recipes with a note.
5. **Focus fallback** — when mouse hover yields nothing, the tool Tab-walks (≤45 presses) to reach real `:focus-visible`. A large pixel delta with only an outline delta is annotated: the state likely also changes surrounding content (e.g. a card flip) beyond the element's own computed styles.
6. **Scroll choreography is sampled** — 9 positions, `instant` scroll jumps + ~480 ms settle. Smooth-scroll libraries (Lenis etc.) interpolate between samples; scrub progress is inferred from computed deltas.
7. **Pre-loaders** are reported from the post-load DOM (full-cover / fixed / sticky candidates only) — a preloader that has already unmounted is not visible to a single post-load inspection.
8. **Screenshots** use `Page.captureScreenshot` with `captureBeyondViewport` (height capped by `--full-max`). Do **not** `detach()` that CDP session right after the capture — in this headless Chromium build, detaching leaves the renderer's hover state stuck and CSS `:hover` rules silently stop applying for the rest of the session (verified and worked around in `extract.mjs`).
9. **Heuristic detectors** (eyebrows, decorative numbering, arrow spam, preloaders, library signatures) are evidence lists with counts + samples, not verdicts — read the samples in `REPORT.md` / the viewer before acting.
10. **Colour tokens** merge alpha variants per hex (representative = fullest alpha; `css` field emits `rgba()` when the whole colour is translucent, e.g. `rgba(255, 255, 255, 0.1)` hairlines). Gradient/shadow stops get a tiny area weight so a low-alpha white sheen never outranks the real page ground.
11. **OS/browser fonts** — font inventories come from `document.fonts` + `@font-face`; if a target uses a licensed font, the viewer only names it. Rebuilds must use open-licensed equivalents.
12. **No auth, no clicks, no form fills** — the tool reads public pages only.

---

## Demo runs (both live, verified)

| Demo | Target | Report folder | Live viewer | Editor | Result |
| --- | --- | --- | --- | --- | --- |
| **Kurokawa v2** (approved bar site) | `https://yhd7mh.csb.app/` | `tools/clone-xray/demo-kurokawa/` | **https://pwfh6p.csb.app/** | https://codesandbox.io/s/pwfh6p | 41 shots · 15 colours / 8 role tokens (`bg #0b1216`, `ink #ede9df`, accents `#e4502d` + `#c7a063`) · 11 type roles (Fraunces + Instrument Sans + Shippori Mincho) · **16 hover/focus effects captured of 16 tested** (11 hover, 5 focus-visible) · 2 `@keyframes` (`cue-nudge`, `map-pulse`) + 2 live animations · scroll: 12/44 elements move (`scrollLinkedTransform 10`, `parallax 2`, `opacityReveal 8`, `sticky 1`, `fixed 1`) · 12 regions / 16 headings · audit **8/8** · stack: Svelte + Vite · 1 canvas · viewer verified live: 0 errors, 0px overflow desktop+mobile, CLS 0 |
| **Kova Systems v2** | `https://fs5lcf.csb.app/` | `tools/clone-xray/demo-kova/` | **https://mvr8np.csb.app/** | https://codesandbox.io/s/mvr8np | 45 shots · 33 colours / 13 role tokens (`bg #090a0d`, `ink #f3f4f6`, accent `#d6f75a` + `#8fb6ff` + `#c4a5ff`) · 11 type roles (Host Grotesk + DM Mono) · **18 hover/focus effects of 19 tested** (14 hover, 4 focus-visible; 1 unchanged) · 7 `@keyframes` (`hero-rise`, `pay-pop`, `spin`, `flag-pop`, `drawer-in`, `sheet-up`, `receipt-in`) + 5 live animations · scroll: 6/44 move (`parallax 3`, `opacityReveal 3`, `sticky 1`, `fixed 1`) · 22 regions / 16 headings · audit **8/8** · stack: Next.js · 2 canvases · viewer verified live: 0 errors, 0px overflow desktop+mobile, CLS 0 |

Each demo folder also keeps its evidence: `verify-local.json` (1440×900 + 390×844), `verify-live.json`, `deploy.json`, `run-summary.json`. Live screenshots: `downloads/clone-xray-viewer-live.png` and `downloads/clone-xray-viewer-recipes.png` (Kurokawa viewer).

Viewer verification (`verify-viewer.mjs`) asserts per profile: **0 console/page errors, 0px horizontal overflow, CLS < 0.02 (load + full scroll), 0 broken images**, plus real interaction checks — clicking a swatch copies its hex and shows the toast (`Copied — #0b1216`), clicking/hovering a compare card flips rest→hover (and Enter toggles it by keyboard), and "Copy" on a recipe block copies the CSS.

---

## Legal & originality boundary (what a rebuild may and may not keep)

**May keep (mechanics — re-implemented in your own code):** layout grammar and section rhythm, colour *roles* and 60-30-10 balance, type-role hierarchy, radii/spacing logic, hover physics (lift, sweep, glow, underline timing/easing), scroll choreography, keyframe timing curves, interaction states.

**Must replace (identity):** brand name, wordmark/logo, all headings, body copy, menu items, names, client stories, numbers/telemetry, addresses, emails (use `@…example`), photographs, video, illustrations, icons, font *files* (use open-licensed equivalents), and any trademark or recognizable asset from the target. Use verified copyright-free media (Pexels/Unsplash with `&fm=jpg`, Wikimedia Commons, CC0 scans) or newly generated assets.

Every `REPORT.md`, `REBUILD-PROMPT.txt` and the viewer's **Rebuild kit** section carries the same rule-set as a copy-ready prompt for the next build agent.

---

## Search keywords & typo aliases (for the studio's internal search)

Primary: `clone x-ray`, `clone-xray`, `clonexray`, `clone x ray`, `clonex ray`, `clone exray`, `clone-x-ray`, `clon xray`, `clown xray`, `kloon x-ray`, `x-ray`, `xray`, `x-ray cli`, `ui x-ray`, `ui xray`, `ui-xray`, `ux xray`, `site x-ray`, `website x-ray`, `web x-ray`, `page x-ray`, `design x-ray`, `style x-ray`
Function: `ui extractor`, `ui extraction`, `hover extractor`, `hover effect extractor`, `hover-effects json`, `animation extractor`, `motion extractor`, `motion extraction`, `scroll choreography extractor`, `keyframes extractor`, `design token extractor`, `design tokens`, `tokens.css`, `tokens.json`, `palette extractor`, `oklch extractor`, `typography extractor`, `font inventory`, `blueprint extractor`, `section blueprint`, `anti-slop audit`, `audit flags`, `recreation kit`, `rebuild prompt`, `rebrand prompt`, `clone report`, `extraction report`, `viewer.html`, `offline viewer`, `playwright extractor`, `playwright cli`, `headless chromium`, `computed style snapshot`, `pixel diff`, `pseudo-element diff`, `::before ::after`, `hover recipe`, `css recipe`, `website recon`, `live recon`, `site cloning`, `style extraction`, `clone analyser`, `clone analyzer`, `clone-analyser`, `clone-analyser cli`, `clone-xray viewer`, `clone xray report`, `clone xray demo`, `kurokawa x-ray`, `kova x-ray`, `tools/clone-xray`, `extract.mjs`, `verify-viewer`, `rebuild-viewer`, `deploy_viewer`, `live-shots`, `csb.app viewer`, `codesandbox viewer`
Typo variants also indexed: `extact.mjs`, `extracter`, `extration`, `hover efects`, `hove effects`, `animatons`, `keyframe extracter`, `tokns.css`, `viewer.htm`, `clone-xray-lite`, `clonexray-cli`.

---

## File map

```
tools/clone-xray/
├── README.md               this file
├── package.json            bin entries + optional deps (playwright, sharp)
├── extract.mjs             the CLI (orchestrator: browser lifecycle, shots, hover loop, assembly)
├── lib/
│   ├── collect.mjs         page-side scripts run via page.evaluate (tokens, CSSOM, animations, blueprint, hover snapshots, scroll tracking, interactives discovery)
│   ├── analysis.mjs        Node-side analysis (palette roles, typography summary, hover diff/classify/recipe, scroll choreography, audit merge, tokens.css)
│   ├── colors.mjs          hex/rgb/oklch/hsl/color(srgb) parsing, OKLCH conversion, WCAG contrast
│   ├── png.mjs             pure-Node PNG decoder + pixel diff (zlib only)
│   ├── report.mjs          REPORT.md + copy-ready rebuild prompt
│   └── viewer.mjs          self-contained offline viewer.html generator (static server-side HTML, inline JS for copy + compare toggle)
├── verify-viewer.mjs       Playwright verifier (errors, overflow, CLS, interactions)
├── rebuild-viewer.mjs      re-embed / regenerate viewer.html from an extraction folder
├── deploy_viewer.py        CodeSandbox Define API static deploy
├── live-shots.mjs          screenshot a live csb.app viewer (passes the preview gate)
├── demo-kurokawa/          full extraction of https://yhd7mh.csb.app/  (viewer live at https://pwfh6p.csb.app/)
└── demo-kova/              full extraction of https://fs5lcf.csb.app/  (viewer live at https://mvr8np.csb.app/)
```

# Site Cloning & Style Extraction Skill

A practical, end-to-end engineering playbook for faithfully studying any live reference website and rebuilding its **layout architecture, motion physics, visual rhythm, and interaction craft** under 100% original branding, copy, and assets — zero AI slop, zero copy-paste theft.

> **Legal & originality boundary**: Extract the *design system, layout grammar, scroll choreography, shader/motion mechanics, and component patterns*. Never reuse the target's brand name, logos, proprietary copy, personal photos, or copyrighted media. Replace every name, project, line of prose, and photograph with original fiction and verified copyright-free/open-licensed media (Pexels, Unsplash, Wikimedia Commons, CC BY/CC0 3D scans, or newly generated assets).

---

## Phase 1 — Live Reconnaissance (Never Guess From Screenshots Alone)
1. **Check motion-spec & reference libraries first** (e.g. `motionsites.ai` / `motion.sites`, `scrolltide.co`, `cta.gallery`, `3d.site.recordmee.com`, `recent.design`, Awwwards/Codrops) — study concrete choreography specs (video scrub curves, typewriter timings, blur-to-sharp reveals, pill choreography, easing, font pairings) before inventing layouts from scratch.
2. **Open the live site in a real browser** and inspect across:
   - Desktop (`1440×900`) — hero, scroll mid-sections, footer
   - Mobile (`390×844`) & Landscape (`844×390`)
   - Interaction states: hover, focus, drag/wheel, open drawer/modal, view toggles
2. **Capture a complete reference sheet**:
   - Screenshot every distinct section and interactive state.
   - Note **exact scroll behavior**: is the hero pinned/sticky? Does scroll scrub a video/frame sequence, drive a 3D camera, or glide normally?
   - Watch **how elements enter/exit**: ease curves, spring damping, stagger delays, exit-faster-than-enter timing, cursor mechanics, navbar morphs, preloader style.
3. **Inspect the real structure (read-only)**:
   - Measure **spacing rhythm**, grid columns, aspect ratios, corner radii (and concentric nesting), border hairlines vs layered shadows.
   - Identify **type roles** (display serif/grotesk/mono, optical weights, line-height, tracking) and map them to clean self-hosted open-source WOFF2 equivalents (zero CDN leaks).
   - Extract the **60-30-10 color tokens** (surface, secondary surface, ink, muted ink, single deliberate accent) and verify ≥4.5:1 text contrast on every surface.
   - Inventory **real interactive components** (accordion slider, concave 3D carousel, CRT shader, notched bento micro-demos, physics drop floor, hold-to-switch dial) — check our existing `component-packs/` read-only first so we reuse battle-tested modules where they fit.

---

## Phase 2 — De-Slop & Usability Translation (Make It a Real Portfolio)
A raw award-site clone often fails as a usable portfolio if it copies a locked single-screen stunt verbatim. Before writing code, translate the reference into a **real, connected, scrollable site**:
1. **Zero scroll-traps**: Normal vertical mouse-wheel scrolling MUST always carry visitors cleanly down the page. Horizontal carousels or 3D stages use drag, swipe, arrow keys, buttons, or `Shift+Wheel` — never hijack vertical scroll forever.
2. **Connected multi-section flow** with smooth anchor scrolling + active header scroll-spy:
   - **Hero** (the reference's signature stage, quiet chrome only)
   - **Selected Work / Index** (linked directly to the same projects; previews never overlap text labels)
   - **About / Story / Experience** (real narrative, roles, capabilities, or studio process)
   - **Services / Specs / CV** (what a real visitor/client/recruiter can actually act on)
   - **Inline Contact / Inquiry** (validated form directly on the page + one-tap Copy email + `mailto:` draft + clean footer)
3. **Strict Anti-AI-Slop Gate** (`unslop-design-indicators.md` + `humanizer/SKILL.md`):
   - Zero fake telemetry, fake coordinates, or invented KPI strips.
   - Zero mechanical `ALL-CAPS` eyebrows stacked above every heading.
   - Zero decorative `01 / 02 / 03` numbering on non-sequential lists.
   - Zero repetitive `A · B · C` middle-dot chains, `WORD / sub` slash labels, or `→`/`↗` arrows on every button.
   - Run every headline, caption, and case-study paragraph through `humanizer` — grounded, specific, human voice.
4. **Original Rebrand**: New studio/person name, fictional client list, reserved `.example` or clearly demo emails/addresses, verified cultural phrases when using non-English script accents.

---

## Phase 3 — Stack-Flexible Rebuild & Engineering Polish
Pick the stack that best fits the work (React 18 + Vite, Vue 3.5 + Vite, Next.js 15 static export, Svelte 5 + Vite, or vanilla HTML/CSS/JS) and enforce **every `ui-skills-craft-rules.md` invariant**:
- **Concentric radii**: `outer = inner + padding + borderWidth` (≤24px inset).
- **Optical alignment**: `2px` less padding on a button's icon side.
- **Pure monochrome photo outlines**: `1px` inset `oklch(0 0 0 / 0.1)` (light) or `oklch(1 0 0 / 0.1)` (dark).
- **Touch hygiene**: wrap all `:hover` styles in `@media (hover: hover)` + `-webkit-tap-highlight-color: transparent`.
- **Overlay scroll containment**: `overscroll-behavior: contain` on every scrollable `<dialog>`, sheet, drawer, or menu.
- **Icon consistency**: single library (`lucide.dev`), `currentColor`, stroke matched to text weight (`1.5px`–`2.5px`).
- **Motion discipline**: no `ease-in` opens, no `scale(0)`, exit faster than enter, instant `:focus-visible` rings, static fallback for `prefers-reduced-motion`.
- **4 Playbook Rules**: `aspect-ratio` on all media (Zero-CLS), `text-wrap: balance` / `pretty`, `tabular-nums`, minimum `44×44px` touch targets.
- **Self-hosted assets**: inline/local WOFF2 fonts & verified WebP images — zero third-party runtime dependencies that break offline or trigger errors.

---

## Phase 4 — Deep Verification & Delivery
1. **Build cleanly** (`npm run build` → `dist/` or `out/`).
2. **Playwright verification across 4 profiles**:
   - Desktop `1440×900`, Mobile `390×844` (touch), Landscape `844×390` (touch), `prefers-reduced-motion` `1440×900`.
   - Assert: `0` console/page/network errors, `0px` horizontal overflow, `CLS < 0.02` (load + full scroll), all images loaded, **real vertical scrolling works past the hero**, active scroll-spy updates, interactive controls actually mutate state, dialogs trap focus & close on `Esc`, Hover-Delta passes, CSSOM checks pass (0 `:hover` outside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`).
3. **Visual screenshot inspection**: Always open real screenshots of the **live deployed `csb.app` URL** (hero, mid-scroll/interactive state, mobile) before calling anything done. Check contrast behind text (add subtle dark/light scrims where moving shaders or photos pass behind labels).
4. **Never delete originals**: When rebuilding or improving an existing template, ship in a new `-v2` folder while leaving the original untouched.
5. **Deep analytic, typo-tolerant `README.md`**: Document source inspiration, stack, tokens, anti-slop changes, component-pack adaptations, remix guide, verification results, and keyword/typo aliases for marketplace search.

---

## Quick Checklist Before Shipping a Clone Rebuild
- [ ] Live target inspected in real browser (not just a screenshot)
- [ ] 100% original names, copy, projects, and licensed/generated media
- [ ] Smooth vertical scroll from Hero → Work → About → Services/CV → Inline Contact (zero scroll-trap)
- [ ] Zero fake telemetry, `ALL-CAPS` eyebrows, `01/02/03`, slash labels, or `→` button spam
- [ ] Mobile contrast verified against moving shaders/photos (scrim added if needed)
- [ ] All `ui-skills-craft-rules.md` + 4 playbook rules asserted in Playwright
- [ ] Live `csb.app` screenshots visually inspected + typo-tolerant `README.md` written

---

## Tooling — Clone X-Ray (`tools/clone-xray/`)

The automated version of Phase 1 lives at **`tools/clone-xray/`**: run `node tools/clone-xray/extract.mjs <url> --out <dir> --name <slug>` and it walks the live page in headless Chromium and writes the recon kit this playbook asks for — `shots/` (desktop hero, scroll steps, capped full page, mobile + landscape heroes, cropped rest/hover/focus states), `tokens.json` + `tokens.css` (hex + OKLCH palette roles, typography roles, radii/concentric check, spacing, shadows, grid patterns, custom properties, `@keyframes`), `hover-effects.json` (computed rest→hover deltas incl. `::before`/`::after`, pixel-diff %, transitions, copy-ready CSS recipes, focus-visible fallback), `animations.json` (keyframes, `document.getAnimations()`, scroll choreography, canvas/video/SVG/library signatures), `blueprint.json` (section map + the 8-flag anti-slop audit), `REPORT.md` with a copy-ready original-rebrand rebuild prompt, and a self-contained offline `viewer.html`. Verify it with `verify-viewer.mjs`, deploy with `deploy_viewer.py` (see `tools/clone-xray/README.md`, flags, caves and the live Kurokawa/Kova demos). Use its output as Phase 1 evidence, then apply Phase 2–4 unchanged: 100% original names, copy and media.

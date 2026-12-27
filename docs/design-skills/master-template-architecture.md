# Master Template Architecture — Multi-Era, Cinematic Real-Photo 3D & Multi-Framework Skill

> A complete, framework-agnostic design-engineering specification for building production-grade, non-slop websites and interactive portfolios across **Static HTML/CSS/ES Modules**, **React + Vite**, **Vue 3 + Vite**, and **Next.js**.

---

## 1. Visual & Genre Matrix (Cinematic Shots + Multi-Era Rotation)

Never lock into a single aesthetic. Rotate across **cinematic photography-led genres** and **historical design eras**, pairing each with an unexpected profession or subject:

| Genre / Era | Signature Visuals & Lighting | Typography Pairing | Typical Cutout Hero (L4) |
|---|---|---|---|
| **Cinematic Anamorphic Film** | 2.39:1 letterbox plates, tungsten-vs-cyan split grading, halation bloom, film grain | `Syne` / `Instrument Serif` alt `Cormorant` + `IBM Plex Mono` | Brass cinema prime lens, 35mm film camera, clapperboard |
| **Y2K Pop / Cyber-2000** | Iridescent chrome gradients, holographic foil backs, viewfinder HUDs, LCD clocks | `Michroma` / `Syncopate` + `Familjen Grotesk` | Polaroid 2000, MiniDisc Walkman, steel watch, camcorder |
| **Frutiger Aero** | Translucent aqua glass monoliths, caustic water rings, floating bubbles | `Unbounded` / `Michroma` + `Hanken Grotesk` | Clear glass flask, iced matcha glass (inner alpha clean) |
| **1990s Print Zine & Surf** | Xerox halftone screens, sprocket holes, misregistration ghosts, neon stickers | `Archivo Black` + `Space Mono` | 35mm SLR camera, skateboard deck, riso drum |
| **1980s Synthwave & Memphis** | Horizon laser grids, CRT phosphor scanlines, terrazzo & squiggle vectors | `Orbitron` / `Outfit` + `JetBrains Mono` | JVC camcorder, 1983 boombox, geometric lamp |
| **1970s Analog Darkroom / Kissa** | Silver-halide grain, brutalist concrete, VU meters, warm amber safelight | `Archivo` + `IBM Plex Mono` | Canon AE-1, horn speaker, vinyl turntable |
| **1960s Swiss / Space-Age** | 12-col orthographic grids, orbital telemetry arcs, bold primary ink blocks | `Archivo` / `Michroma` + `Commit Mono` | Drafting compass, typewriter, brass refractor |
| **1950s Mid-Century Espresso** | Orbit lattice, chrome lever reflections, warm terrazzo & teal/coral accents | `Fraunces` + `Plus Jakarta Sans` | Steaming moka pot, chrome lever grouphead |
| **1940s Field Horology** | Horological reticles, luminous radium-amber dials, brushed olive/obsidian | `Familjen Grotesk` + `IBM Plex Mono` | Open pocket chronometer, field compass |
| **1930s Streamline Moderne** | Chrome speedlines, aeronautical rivets, hangar volumetric shafts | `Syncopate` + `Jost` | Propeller spinner, brass compass |
| **1920s Art Deco & Bauhaus** | Stepped gold/brass geometry, volumetric light shafts, primary-color rasters | `Cinzel` / `Archivo` + `IBM Plex Mono` | Rotary brass phone, tubular-steel armchair |
| **1900s Art Nouveau / 1890s Herbarium** | Whiplash botanical SVG curves, engraved glasshouse plates, copper alembics | `Bodoni Moda` / `Cormorant` | Amber perfume flacon, brass microscope |
| **Ghibli Pastoral Storybook** | Sunlit meadow washes, hand-crafted ink borders, warm golden-hour photography | `Fraunces` + `Nunito` | Artisan sourdough boule, ceramic teapot |

---

## 2. The 4-Plane Real-Photo 3D Depth Stack

Every template leads with **real, copyright-free photography** (Unsplash, Pexels with `&fm=jpg`, or Wikimedia Commons — never copyrighted pins or procedural canvas-only heroes):

1. **Plane 1 (`Z: -180px`, `scale(1.18)`) — Real Cinematic Background Plate**: Full-bleed high-res photograph (`w=1600`, HTTP 200 verified) that establishes the physical room, landscape, or bench.
2. **Plane 2 (`Z: -90px`) — Atmospheric / Optical / HUD Layer**: Subtle canvas particles, caustic rings, oscilloscope/viewfinder reticles, or volumetric light shafts (`pointer-events: none`).
3. **Plane 3 (`Z: +40px`) — Display Typography & Hero Architecture**: Chrome-bevel, letterpress, or extruded display title + editorial copy.
4. **Plane 4 (`Z: +145px`) — Transparent `rembg` Cutout Hero**: Real product/object photograph with background (and any enclosed inner glass/handle holes) cleanly alpha-extracted to transparent WebP, floating with smooth pointer tilt (`±7°`) and scroll parallax.

---

## 3. Eight Non-Split Hero Architectures (2-Column Split Banned)

Never use a 50/50 left-text / right-image split hero. Rotate across:
1. **Full-Bleed Stage + Bottom Editorial Bar**
2. **Oversized Top-Band Edge-to-Edge Wordmark** over 4-plane stage
3. **Asymmetric 5–6 Tile Bento Mosaic**
4. **Centered Floating Frosted Glass Monolith**
5. **Flipped Right-Aligned Editorial + Left-Bleed Vertical Panorama**
6. **Stepped Diagonal 3-Column Staircase**
7. **Index-First Numbered Directory (`01`–`06`)**
8. **4-Band Full-Width Horizontal Accordion**

---

## 4. Multi-Framework Engineering Playbook

| Stack | Setup & Build Target | Key Craft Rules |
|---|---|---|
| **Static HTML/CSS/ES Modules** | `sandbox.config.json` = `{"template":"static"}`, zero `package.json` | Native `<dialog>`, ES modules, self-hosted WOFF2 data URIs, zero runtime CDN |
| **React + Vite** | `vite` + `@vitejs/plugin-react`, `npm run build` verified | `useReducedMotion` hook, `Suspense` fallbacks with fixed `min-height` (Zero-CLS), clean `AudioContext` teardown on unmount |
| **Vue 3 + Vite** | `vite` + `@vitejs/plugin-vue`, `<script setup>` | Reactive `<Transition>` respecting `prefers-reduced-motion`, teleported `<dialog>` modals, scoped tokens |
| **Next.js (App Router)** | `next build` / static export or Node sandbox | `'use client'` isolated to interactive 3D/audio/lab islands, server-rendered metadata & semantic HTML, self-hosted `next/font/local` |

---

## 5. Mandatory Craft, Motion, Audio & Quality Gates

- **Color System**: Deliberate 60-30-10 + color-wheel harmonies (never default to pure `#000` + warm cream/terracotta). Distinct primary CTA color.
- **Self-Hosted Fonts**: Always embed WOFF2 (`@font-face` data URIs or local `/fonts/`). Zero Google Fonts CDN requests (privacy + offline reliability).
- **Hover-Delta Gate**: Every interactive card, pill, and button must produce a measurable visual delta on hover/focus (`transform`, `box-shadow`, `border-color`, or `clip-path`).
- **Zero-CLS & Reduced Motion**: Reserve explicit dimensions for images and dynamic counters (`CLS < 0.01`). Honor `@media (prefers-reduced-motion: reduce)`.
- **Opt-In Web Audio**: One `AudioContext` created *only* after explicit header/drawer toggle click; never auto-play on load.
- **34 Lighting Presets & Non-Slop Effects**: Include an interactive **Lab** page (e.g. Flash Lab, Optics Lab, Kinetics Lab, Acoustics Lab) with real mathematical models, 4+ lighting presets, and a **Voronoi crack-seam compare slider** on the home page.
- **Headless Chromium Verification**: Test every page across `1440×900`, `390×844`, and `844×390` on the **live deployed URL**: `0px` horizontal overflow, `0` console/page errors, all images `naturalWidth > 0`, and every interactive control clicked and asserted.

---

## 6. Deep Analytic, Typo-Tolerant `README.md` Standard

Every template must ship a rich `README.md` for main-site search indexing:
1. **Architecture & 4-Plane Table** (Z-depths, assets, cutout specs)
2. **Palette & Typography Tokens** (exact hexes + font families)
3. **Per-Page Component Inventory**
4. **5-Minute Cross-Profession Remix Guide** (6–7 professions showing how to swap copy, cutout, and lab variables)
5. **Dense Typo-Tolerant Keyword Block** (era, genre, profession, stack, effects, and common misspellings like `templete`, `portofolio`, `parralax`, `frutiger`, `react`, `vue`, `nextjs`).

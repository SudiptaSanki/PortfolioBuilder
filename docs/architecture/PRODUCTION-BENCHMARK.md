# Production Benchmark and Optimization Architecture

This document records how Portfolio Builder measures performance on `https://portfoliobuilders.pages.dev`, what caused mobile and low-end PC hangs in the initial release, the optimizations applied, and how contributors can reproduce benchmarks or propose improvements.

---

## 1. Benchmark Methodology

Measurements use headless Chrome via the Chrome DevTools Protocol (CDP) with browser cache disabled across three profiles:

1. **Desktop Fast (`/`):** `1440x900`, 10 Mbps download, 20 ms RTT, 1x CPU.
2. **Mobile Slow 4G + 4x CPU (`/`):** `390x844`, 1.6 Mbps download, 150 ms RTT, 4x CPU slowdown (simulates entry-level smartphones and congested mobile networks).
3. **Components Workbench (`/components/`):** `1440x900`, 10 Mbps download, 20 ms RTT, 1x CPU.

Note on transport encoding: the baseline run was captured against live Cloudflare Pages (Brotli encoding). The post-optimization verification run was captured against the production static build (`showcase/out/`) over a local gzip HTTP server (`127.0.0.1`), where Brotli on Cloudflare Pages typically reduces wire sizes by an additional 10 to 15%.

---

## 2. Measured Results (Before vs After)

### Initial Page Load & Runtime Metrics

| Profile & Metric | Baseline (Live Pages) | Post-Optimization (`showcase/out` gzip) | Change |
| --- | --- | --- | --- |
| **Desktop `/` (`1440x900`, 10 Mbps)** | | | |
| FCP / LCP | 976 ms / 976 ms | 224 ms / 224 ms | -77% (local) |
| CLS | 0.0001 | 0.0001 | Stable at 0 |
| JS wire transfer | 800.3 KB | 177.8 KB | -77.8% |
| Total page transfer | 1,206.5 KB | 405.8 KB | -66.4% |
| **Mobile Slow 4G + 4x CPU (`390x844`)** | | | |
| FCP / LCP | 1,852 ms / 1,852 ms | 1,152 ms / 1,152 ms | -37.8% |
| Document Load | 3,347 ms | 1,627 ms | -51.4% |
| CLS | 0.0000 | 0.0000 | Zero shift |
| Longest main-thread task | 240 ms | 119 ms | -50.4% |
| JS wire transfer | 654.0 KB | 177.8 KB | -72.8% |
| Total page transfer | 1,055.8 KB | 385.0 KB | -63.5% |
| **Components `/components/` (`1440x900`)** | | | |
| Initial DOM nodes | > 2,000 (eager iframe) | 462 (lazy iframe + skeleton) | Lower DOM weight |
| Initial script execution | 70 ms+ eager startup | 46 ms | Reduced startup block |

### Build & Storage Footprint

| Artifact | Before | After | Reduction |
| --- | --- | --- | --- |
| `templates.json` duplicated inside Next.js JS chunks | 3 x 1,219.6 KB (3.66 MB) | 0 KB in JS bundles | -3.66 MB |
| Total JS chunks in `showcase/out/_next/static/chunks/` | ~4,700 KB across chunks | 1,522.9 KB total (560.9 KB Firebase chunk lazy-only) | -67.6% |
| Async full catalog payload (`data/templates-catalog.json`) | Bundled synchronously 3 times | 753.3 KB raw (104.2 KB gzip) loaded on idle/search | Deferred off critical path |
| Favicon assets (`icon.png` + `favicon.ico` + `favicon.png`) | 4 copies of 293.7 KB JPEG (1.17 MB) | 16.84 KB PNG + 2.36 KB ICO (19.2 KB combined) | -98.4% |
| Lossless PNG compression across `templates/` | 61 PNGs | 12/61 strictly pixel-identical PNGs shrunk | -561.0 KB lossless |
| MP4 faststart remux (`ffmpeg -c copy -movflags +faststart`) | 4 of 5 missing leading `moov` | 5/5 streaming-ready without re-encoding | Instant video start |
| Staged GitHub Pages vendor scripts (`_site/_shared/vendor/`) | 466 duplicate files copied per template | Deduplicated 4 shared files (`gsap`, `ScrollTrigger`, 2x `three`) | -30.66 MB staged |

---

## 3. Root Causes of Low-End Device and Mobile Lag

1. **Triplicate Catalog Bundling in Next.js:** Importing `showcase/src/data/templates.json` (`1.54 MB` raw / `1.21 MB` minified) inside `SiteHeader.tsx`, `page.tsx`, and `info/page.tsx` compiled three separate copies of the entire 834-template array into client JS chunks, forcing mobile CPUs to parse 2.56 MB of JavaScript before hydration completed.
2. **Eager Firebase SDK Download for Anonymous Visitors:** Static imports of `firebase/auth` and `firebase/firestore` in `AuthContext.tsx` and `firebase.ts` added roughly 668 KB raw JS to the root layout for every visitor, even when unauthenticated.
3. **Unconditional 60 fps `requestAnimationFrame` Loops:** Both `FilmRollShowcase.tsx` and `SmoothScroll.tsx` ran infinite `rAF` loops at all times, calling `getBoundingClientRect()` on scroll frames and repainting CSS `filter: brightness()` across 10 rotated 3D cards even when the showcase was stationary or scrolled off-screen.
4. **Heavy Initial Showcase Frame & Uncapped Mobile Iframes:** Frame 01 defaulted to `aether-reach-3d-world` (`1.24 MB` Three.js WebGL scene), and `LivePreviewQueue` used desktop caps (`MAX_MOUNTED = 12`, `MAX_HEAVY_3D = 6`, initial `displayCount = 24`) on mobile devices and low-RAM laptops without evicting scrolled-past iframes.
5. **Missing Shimmer Feedback During Async Streaming:** Active preview frames in the film roll, catalog cards, and `/components/` showed static empty or monochrome containers while external iframes loaded over network links.
6. **Missing Cache Headers on Static Chunks:** Without `showcase/public/_headers`, Cloudflare Pages served hashed `/_next/static/*` assets with `max-age=0, must-revalidate`, forcing revalidation checks on repeat navigation.
7. **Oversized Misnamed Favicons & Duplicate Vendor Libraries:** Four byte-identical 1024x1024 JPEG files named `.png`/`.ico` wasted 1.17 MB, while 466 identical copies of `gsap.min.js`, `ScrollTrigger.min.js`, and `three.min.js` bloated staged provider deployments by 30.66 MB.

---

## 4. Applied Optimization Architecture

### 4.1 Progressive Catalog Hydration (`scripts/generate-catalog.js`, `src/`)
- `showcase/src/data/templates.json` remains intact for CLI validation and CI workflows (`validate-templates.js`, `generate-preview-hub.js`, community health checks).
- The frontend imports only:
  - `showcase/src/data/catalog-stats.json` (`3.1 KB`): counts (`834` templates, `18` industries) and pre-aggregated category/stack tables used by `SiteHeader.tsx`, `page.tsx`, and `/info/page.tsx`.
  - `showcase/src/data/featured-templates.json` (`21.7 KB`): compacted metadata for the 10 Film Roll items and initial catalog cards.
- The full 834-item compact index (`showcase/public/data/templates-catalog.json`, `104.2 KB` gzip) loads asynchronously via `requestIdleCallback` or immediately when the user focuses search or selects a filter.
- Unused `framer-motion` was uninstalled from `showcase/package.json`.
- `AuthContext.tsx` and `firebase.ts` dynamically import Firebase modules only when `pb_auth_hint` exists in `localStorage` or when the user clicks `Sign in`.

### 4.2 Pure-CSS AI Horizontal Shimmer (`globals.css`, `FilmRollShowcase.tsx`, `page.tsx`, `components/page.tsx`)
- `.pb-shimmer` uses a single GPU-composited `::after` pseudo-element translating `transform: translate3d(-100%, 0, 0)` to `translate3d(100%, 0, 0)` with automatic removal on `prefers-reduced-motion: reduce`.
- Structured 16:10, 16:9, and `/components/` workbench skeletons reserve exact pixel boxes before mount (`CLS = 0.0000`) and unmount immediately when each iframe `onLoad` fires.
- At most one catalog card (`qState.loading`) runs a shimmer animation at a time because `LivePreviewQueue` concurrency is fixed at 1.

### 4.3 Low-End PC & Mobile Runtime Protection
- **`SmoothScroll.tsx`:** Instantiates Lenis only on fine-pointer desktops (`>= 1024px`, `hardwareConcurrency >= 4`, `deviceMemory >= 4`, no reduced-motion preference) and pauses `rAF` when the tab is hidden.
- **`FilmRollShowcase.tsx`:**
  - Switched Frame 01 to lightweight `vektor-telemetry-infrastructure` and moved heavy 3D `aether-reach-3d-world` to Frame 04.
  - Renders a native horizontal snap-scroll strip on mobile (`< 768px`) using responsive CSS from initial HTML so hydration produces `0` layout shift (`CLS = 0`).
  - Desktop 3D mode gates updates via `IntersectionObserver`, schedules `rAF` strictly on `scroll`/`resize`, stops `rAF` as soon as lerp converges, and replaces CSS `filter: brightness()` with an opacity scrim.
- **`LivePreviewQueue` (`page.tsx`):**
  - Capable desktop: `maxMounted = 8`, `maxHeavy3d = 3`, initial `displayCount = 18`.
  - Mobile or low-end (`< 768px`, coarse pointer, `<= 4` cores, or `<= 4 GB` RAM): `maxMounted = 2`, `maxHeavy3d = 1`, `evictOffscreenImmediately = true`, initial `displayCount = 12`. When cards scroll out of view, their iframes unmount immediately to cap memory usage.
  - Constrained network (`saveData`, `2g`, `3g`): manual 1-tap `Preview live` buttons avoid unsolicited background downloads.
- **`/components/` (`components/page.tsx`):** Defers mounting the `/effects-shelf/index.html` iframe behind `IntersectionObserver` while rendering a structured workbench skeleton.

### 4.4 Edge Cache Headers, Lossless Media & Staged Vendor Deduplication
- `showcase/public/_headers` configures `Cache-Control: public, max-age=31536000, immutable` on `/_next/static/*` and `stale-while-revalidate` caching on `/data/templates-catalog.json` and `/effects-shelf/*`, plus `preconnect` hints to `https://sudiptasanki.github.io` in `layout.tsx`.
- `scripts/optimize-assets-lossless.js` checks pixel-exact RGBA parity before keeping smaller lossless PNG files and stream-copies `.mp4` files with `ffmpeg -c copy -movflags +faststart` without re-encoding.
- `scripts/stage-provider.js` deduplicates identical staged vendor files (`gsap.min.js`, `ScrollTrigger.min.js`, `three.min.js`, `lenis.min.js` >= 25 KB) into `/_shared/vendor/<sha8>-<name>` while rewriting `<script src>` paths only on staged output, keeping every source folder under `templates/` standalone for local `run.bat` execution.

---

## 5. Reproducing & Proposing Improvements

Run the verification suite locally before opening a pull request:

```bash
# Validate all 834 templates and architecture contracts
npm run validate
npm run test:phase3

# Build split catalog artifacts and static export
npm run lint --prefix showcase
npm run build

# Stage GitHub Pages output locally and inspect vendor dedup savings
node scripts/generate-redirects.js _site_test

# Preview static output locally and measure Web Vitals against localhost
npx serve showcase/out -l 4173
```

Open areas where contributors can push performance further without over-complicating the build:
- Rebalance `>= 1 MB` / WebGL templates from GitHub Pages onto dedicated Cloudflare Pages shards (`npm run lb:plan`).
- Add a lossless `jpegtran -copy none -optimize -progressive` CI pass if JPEG tooling is standardized across contributors.
- Self-host fonts inside `showcase/public/effects-shelf/index.html` to trim third-party stylesheet requests inside `/components/`.

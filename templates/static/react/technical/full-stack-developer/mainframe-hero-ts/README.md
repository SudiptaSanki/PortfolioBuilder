# Mainframe® — A.R.I.A Hero Landing Page

A full-screen hero landing page for **Mainframe®**, built with **React 18 + TypeScript + Vite 5 + Tailwind CSS 3** — no UI libraries, no icon packages, no lucide-react. Only `react`, `react-dom`, Vite tooling and Tailwind are installed.

- **Live preview:** https://9mgkzd.csb.app/
- **CodeSandbox editor:** https://codesandbox.io/s/9mgkzd
- **Stack:** React 18.3 · TypeScript 5.6 (strict) · Vite 5.4 · Tailwind CSS 3.4 · PostCSS + Autoprefixer
- **Source folder:** `templates/mainframe-hero-ts/` · **Build output:** `dist/` (3 text files: `index.html`, one CSS bundle, one JS bundle)

---

## What the page does

1. **Fonts** — two OnlineWebFonts stylesheets are linked in `index.html`:
   - Heading: `HelveticaNowDisplay-Medium` (`https://db.onlinewebfonts.com/c/5ac3fe7c6abd2f62067f266d89671492?family=HelveticaNowDisplay-Medium`)
   - Body: `HelveticaNowDisplayW01-Rg` (`https://db.onlinewebfonts.com/c/1aa3377e489837a26d019bba501e779d?family=HelveticaNowDisplayW01-Rg`)
   - `src/index.css` defines `--font-heading` and `--font-body` on `:root` and sets `body { font-family: var(--font-body) }`. Everything on the page uses the body face except the `Mainframe®` logo text, which uses `var(--font-heading)`. The decorative `✳︎` (U+2733 U+FE0E) sits beside the logo at `25/30px`, `letter-spacing: -0.02em`, `select-none`.

2. **Mouse-scrubbed background video** (`src/components/BackgroundVideo.tsx`)
   - Fixed full-screen `<video>`: `fixed inset-0 z-0 h-full w-full object-cover`, `object-position: 70% center`, `#000` fallback background.
   - Source: `https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4`
   - `muted`, `playsInline`, `preload="auto"` — **never autoplays** (`paused === true` at rest).
   - `window` `mousemove` tracks `prevX`; `delta = currentX - prevX`; `timeOffset = (delta / window.innerWidth) * 0.8 * video.duration`; `targetTime` is clamped to `[0, duration]`.
   - Seeks are serialised: `video.currentTime = targetTime`, and the `onSeeked` handler releases the in-flight flag and flushes one queued seek if `targetTime` moved in the meantime (prevents seek-flooding on fast pointer movement). The first `mousemove` only seeds `prevX`.

3. **Navbar** (`src/components/Navbar.tsx`) — fixed `z-10`, `px-5 sm:px-8 py-4 sm:py-5`, flex `justify-between items-center`.
   - Logo left: `Mainframe®` at `text-[21px] sm:text-[26px] tracking-tight` in the heading face + the `✳︎` asterisk.
   - Desktop centre nav (hidden below `md`): `Labs, Studio, Openings, Shop` at `text-[23px]`, commas rendered as `, ` separators, each link `hover:opacity-60 transition-opacity`. The nav block is centred in the header.
   - Desktop right CTA (hidden below `md`): `Get in touch`, `text-[23px]`, underlined (`underline underline-offset-2`), `hover:opacity-60`.
   - Mobile hamburger (below `md`): 3 bars `w-6 h-[2px] bg-white` in a `gap-[5px]` column; open state = top bar `translate-y-[7px] rotate-45`, middle `opacity-0`, bottom `-translate-y-[7px] -rotate-45`, all `transition-all duration-300`. Accessible `aria-label`, `aria-expanded`, `aria-controls`.
   - Mobile overlay (`z-[9]`, hidden at `md+`): `fixed inset-0 bg-black/90 backdrop-blur-md`, flex column, vertically centred, left-aligned, `px-8 gap-8`; links at `text-[32px] font-medium` + underlined `Get in touch`; fades via `opacity` + `pointerEvents`. Closes on link tap, hamburger toggle, or `Escape`.

4. **Hero** (`src/components/Hero.tsx`, `src/hooks/useTypewriter.ts`) — `h-screen` flex column, `relative z-[1]`, `justify-end pb-12` on mobile, `md:justify-center md:pb-0`, `px-5 sm:px-8 md:px-10`, `overflow-hidden`; content `max-w-xl relative z-10`.
   - **Blurred intro label:** `filter: blur(4px)`, `clamp(18px, 4vw, 26px)`, line-height 1.3, weight 400, white, `pointer-events-none select-none`, `mb-5 sm:mb-6`:
     `Hey there, meet A.R.I.A,` `<br />` `Mainframe's Adaptive Response Interface Agent`
   - **Typewriter:** `useTypewriter(text, speed = 38, startDelay = 600)` returns `{ displayed, done }`. Types `"Glad you stopped in. Good taste tends to find us. Now, what are we building?"` (78 chars incl. quotes) one char at a time after 600 ms. Blinking cursor (`inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px]`, `blink 1s step-end infinite`, keyframes 0%/100% opacity 1, 50% opacity 0) is shown only while `!done`.
   - **Action pills** fade + slide in (`opacity 0→1`, `translateY(8px)→0`, `0.4s ease`) exactly **400 ms after mount**, independent of the typewriter. Four white pills: `Pitch us an idea`, `Come work here`, `Send a brief hello`, `See how we operate`. Outline pill: `Reach us: hello@mainframe.co` (email underlined `underline-offset-1`) + 12×12 inline SVG copy icon (two overlapping rectangles). Clicking copies `hello@mainframe.co` via `navigator.clipboard.writeText` (textarea fallback if the API is blocked) and shows a brief, subtle check-icon + `aria-label` + live-region confirmation for 1.6 s.

---

## File map

```
templates/mainframe-hero-ts/
├── index.html                     # font stylesheets, meta, #root
├── package.json                   # react, react-dom + vite/ts/tailwind devDeps only
├── tsconfig.json                  # strict TS
├── vite.config.ts                 # base './', react plugin
├── tailwind.config.js             # content: index.html + src/**/*.{ts,tsx}
├── postcss.config.js
├── sandbox.config.json            # {"template":"static"} for csb.app Define API
└── src/
    ├── main.tsx                   # React 18 createRoot + StrictMode
    ├── App.tsx                    # BackgroundVideo + Navbar + Hero
    ├── index.css                  # Tailwind layers, font vars, blink keyframes, landscape guard
    ├── vite-env.d.ts
    ├── hooks/useTypewriter.ts     # useTypewriter(text, speed=38, startDelay=600) → { displayed, done }
    └── components/
        ├── BackgroundVideo.tsx    # mouse-scrub video + seek queue
        ├── Navbar.tsx             # logo, desktop nav/CTA, hamburger, mobile overlay
        └── Hero.tsx               # blurred label, typewriter, pills, copy-email button
```

## Run locally

```bash
cd templates/mainframe-hero-ts
npm install
npm run dev        # Vite dev server
npm run build      # tsc --noEmit && vite build → dist/
npm run preview
```

Deploy: the text-only `dist/` (plus `sandbox.config.json` = `{"template":"static"}`) is POSTed to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. No binaries are bundled; the video and fonts load from their original URLs at runtime.

---

## Verification (Playwright, local `dist/` and live `9mgkzd.csb.app`)

Harness: `mainframe-verify/verify.mjs`, reports in `mainframe-verify/verify-{local,live}-*.json`.

| Run | Viewport | Checks | Failed |
|---|---|---|---|
| local / live desktop | 1440 × 900 | 71 | 0 |
| local / live mobile | 390 × 844 (touch) | 73 | 0 |
| local / live landscape | 844 × 390 (touch) | 67 | 0 |
| scrub shim (local / live) | 1440 × 900 | 9 | 0 |

Covered: both CSS vars + computed font families per element, font stylesheet URLs, both WOFF files HTTP 200 and `document.fonts` loaded; video src/attrs (`muted` attr + property, `playsinline`, `preload=auto`, no `autoplay`, `paused`), fixed/inset/z-0/70% center/cover/#000; nav padding, logo type sizes, asterisk code points, `Labs, Studio, Openings, Shop` separator text, centred nav block, CTA underline offset, hover deltas (opacity 0.6 / pill inversion); hamburger bars, transforms (45° / 7 px), overlay z-9 under z-10 header, opacity/pointer-events toggle, Escape + link-tap closing; hero flex/padding/justify, `blur(4px)`, clamp font size at each width; typewriter start delay, per-char cadence, exact final text, cursor style + disappearance; pill pre-400 ms hidden state (`opacity 0`, `translateY(8px)`), first visibility at ~430–510 ms after mount with typewriter still empty, full opacity ~800–880 ms, pill styling/hover, 12×12 SVG with 2 rects; clipboard write call + clipboard contents + feedback + revert; 0 px horizontal overflow, all elements inside viewport, hero clears the fixed navbar; 0 page errors / console errors / failed app requests.

Measured timings (live desktop): first typed char ≈ 674 ms after mount, 78 char steps, avg gap ≈ 39.6 ms, typing complete + cursor removed ≈ 3.72 s; pills first fade in ≈ 446 ms, fully visible ≈ 796 ms.

### Honest browser / media notes

- **Video codec:** the CloudFront clip is **HEVC Main 10 (H.265), 1920×1080, 24 fps, 97 frames, 4.041667 s** (verified with `ffprobe`), not H.264. The container's Playwright Chromium (headless shell and full build, Chrome 131) has no HEVC/H.264 decoders (`canPlayType` returns `""`), so in every container run the `<video>` fails with `MediaError` code 4 (`MEDIA_ERR_SRC_NOT_SUPPORTED`) and the page shows its `#000` fallback background. This is a container codec limit, not an app error — the page logs 0 console/page errors. Chromium then aborts the remaining range request (`net::ERR_ABORTED`); those aborts are recorded separately in the reports.
- **Scrub logic** was therefore exercised with a thin `HTMLMediaElement` shim (`SCRUB=1`) that exposes the clip's real 4.041667 s duration and an async `seeked` event: first move seeds `prevX`, forward/backward deltas match `(delta / innerWidth) * 0.8 * duration`, rapid moves collapse into ≤ 2 seeks via `onSeeked`, and `targetTime` clamps at `duration` and `0`.
- **Real-browser confirmation:** the live page opened in the remote Chrome 158 session (`https://9mgkzd.csb.app/`) where HEVC decodes: `readyState 4`, `videoWidth 1920`, `videoHeight 1080`, `duration 4.041667`, `error null`, `paused true`. Moving the pointer from the logo to `Get in touch` scrubbed `currentTime` from `0` to `2.884739 s`; a first hover on the logo left it at `0`. Clicking the outline pill showed `Email address copied` + live-region text.
- **Fonts in container:** both OnlineWebFonts stylesheets returned HTTP 200 and both WOFF files loaded (`document.fonts` shows `HelveticaNowDisplay-Medium: loaded` and `HelveticaNowDisplayW01-Rg: loaded`), identical behaviour to a normal browser.
- **Landscape guard:** at 844×390 the spec's `md:justify-center` hero content would sit under the fixed navbar, so `index.css` adds `padding-top: 5rem` to `.hero-shell` only for `(min-width: 768px) and (max-height: 600px)`. Desktop 1440×900 is untouched.

### Delivery screenshots

- `downloads/mainframe-hero-live.png` — live csb.app, 1440 × 900 (headless Chromium: real live UI, `#000` video fallback because the container cannot decode HEVC).
- `downloads/mainframe-hero-mobile.png` — live csb.app, 390 × 844 (same fallback background).
- `downloads/mainframe-hero-menu.png` — live csb.app, 390 × 844, mobile overlay open.
- `downloads/mainframe-hero-live-realchrome-1920.png` — live csb.app in the remote Chrome 158 (HEVC video frame rendered, full typewriter text; 1920 × 993; the small `Open Sandbox` chip is CodeSandbox host chrome).
- `downloads/mainframe-hero-live-scrubbed-1920.png` — same real-browser session after a mouse scrub to `currentTime ≈ 2.88 s`.
- Inspection-only composites (an `ffmpeg`-extracted frame of the reference clip painted behind the local UI because headless Chromium cannot decode HEVC — not live captures): `mainframe-verify/shots/local-*-preview.png`.

---

## Search keywords & typo aliases

mainframe, main frame, mainframe hero, mainframe landing page, mainframe® hero, mainframe studio hero, mainframe aria, A.R.I.A, ARIA, aria agent, adaptive response interface agent, "Glad you stopped in", "Good taste tends to find us", "Now, what are we building?", mouse scrub video, mouse-scrub hero video, scrub video background, mousemove video scrub, scroll-video alternative, helvetica now display, HelveticaNowDisplay-Medium, HelveticaNowDisplayW01-Rg, typewriter hero, typewriter effect react hook, useTypewriter hook, blinking cursor, action pills, pill buttons, copy email pill, clipboard copy button, hello@mainframe.co, full screen hero, fixed navbar, comma nav links, mobile hamburger overlay, backdrop blur menu, react typescript tailwind hero, react ts vite tailwind landing page, tailwind arbitrary values, csb.app hero template, 9mgkzd.

Common misspellings: mainfrane, mainfreame, mainfraim, mainfrme, mainfamre, main frame hero, heropage, hero landing paeg, lading page, landig page, landin page, typeriter, typewritter, typewriter efect, helvetia now, helvetica now disply, tainlwind, tailwin, tailwindcss react ts, hambuger menu, hanburger, overlay menu moblie, clipbord copy, calppboard, mousemove scrub, vidio background, backround video, aría agent, a r i a, ARIA hero, adaptve response.

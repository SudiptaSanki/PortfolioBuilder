# Loom & Meridian — Podcaster & Cultural Essays · Plum & Silver-Lavender Editorial Cutout Portfolio

**Loom & Meridian · A podcast and essay series about people who make things slowly**
Next.js 15 App Router (static export) · React 19 · self-hosted WOFF2 · zero runtime CDN requests

> One outlined human cutout, one script word tucked behind curls, one tight condensed display stack, one hairline frame with corner ticks. An ultra-minimal editorial portfolio for a podcaster and cultural essayist, built in Matte Deep Plum-Charcoal, Soft Pearl Chalk and Muted Silver-Lavender. Everything denser than the hero opens in a click-to-open sheet: a six-episode show index with a working 20-second Web Audio preview tone, chapters and transcript excerpts, a typographic guest book, a format and recording-notes sheet, and a validated guest / sponsor inquiry form that issues an `LM-26-XXXX` reference.

Live demo: **https://fv52m9.csb.app/** · Editor: **https://codesandbox.io/s/fv52m9**
Source: `templates/loom-meridian-podcaster-nextjs/` · Screenshots: `downloads/loom-meridian-podcast-live.png`, `downloads/loom-meridian-podcast-episodes.png`

---

## 1. What this template is

| | |
|---|---|
| **Archetype** | Podcaster / interview host / cultural essays portfolio. Usable for a podcast host, radio essayist, interview show, audio documentarian, author and newsletter writer, keynote interviewer, oral historian, cultural critic, or any editorial creator who publishes long conversations |
| **Persona** | **Loom & Meridian**, hosted by fictional writer and former radio producer **Mara Okafor**, recorded in a converted fabric store in Garnethill, Glasgow. Season 3 has six episodes, one guest per episode, and a closing question asked of everyone: *"What have you kept?"* |
| **Hero architecture** | Tucked editorial collage: bottom-left stacked condensed caps, an airy script accent sliding behind the cutout's curls, portrait anchored bottom-right, a single hairline frame and corner ticks threaded behind both. It is deliberately **not** the banned left-text / right-image split: the type and the human overlap in z-space (frame 1 < type 2 < portrait 3) and the frame crosses behind both |
| **Reference direction** | The editorial outlined-cutout collage language: a crisp sticker-contour human cutout, tight bold condensed grotesk caps tucked beside the shoulder, one flowing script accent word in the signature accent colour, and a whisper-thin hairline tracking frame with subtle corner ticks and node marks |
| **Colour story** | Matte Deep Plum-Charcoal `#14101A` (60%) · Soft Pearl Chalk `#F4F2F7` (30%) · Muted Silver-Lavender `#C4B5FD` (10%) |
| **Type** | **Oswald** variable 400–700 (tight condensed grotesk display caps, episode titles, section headings) · **Italianno** 400 (flowing script accents: `Stories`, `index`, `guest`, `made`, `hear`, `slowly`) · **Instrument Sans** variable 400–700 + italic (body copy, forms, quiet UI) · **IBM Plex Mono** 400/500 (kickers, indices, timestamps, labels, references). All self-hosted as WOFF2 data URIs in `app/fonts.css` |
| **Size** | One static route. Page chunk 44.2 kB raw / 13.8 kB gzip; Next reports 117 kB first-load JS across shared chunks. CSS 233.9 kB raw / 159.1 kB gzip, most of it the inlined fonts. Export folder 1.3 MB; deployed payload 18 files / 1,684,036 text chars including the inlined cutout data URI |
| **Content** | All names, episodes, guests, chapters, transcripts, recording notes and references are fictional demo copy written for this template |
| **Anti-slop contract** | Above the fold there are exactly six things: wordmark, `INDEX`, outlined portrait, tucked type (`Stories` + `SHAPED / BY / SILENCE`), hairline frame with corner ticks, and one scroll cue. Zero hero buttons, zero stat bars, zero pill badges, zero floating boxes, zero coordinate readouts |

---

## 2. Signature experience

### 2.1 Above the fold: radical restraint

At 1440×900 the first viewport contains:

1. Wordmark `LOOM & MERIDIAN` top-left, Oswald 600 uppercase 15 px at 0.17em tracking, with the ampersand set in Italianno script in Silver-Lavender.
2. `INDEX` top-right, IBM Plex Mono 11 px, letter-spacing 0.24em, with a short lavender rule that widens on hover and an underline that scales in.
3. The outlined portrait: 620 × 819 px, anchored to the bottom edge at x 742 to 1362, a crisp pearl sticker contour (≈3.4 CSS px on screen) and a soft drop shadow.
4. Tucked display type: `Stories` in Italianno Silver-Lavender, 207 px, its final letters slipping behind the curls (script box x 570 to 955, portrait left edge at 742); `SHAPED / BY / SILENCE` in Oswald 700 uppercase, 173 px, line-height 0.84, letter-spacing -0.028em, left-aligned from x 81.
5. The hairline frame: a 1 px silver-lavender rectangle (340,120 to 1368,820 in the 1440×900 viewBox) with four corner tick paths (two strokes each), a midpoint tick path, two node squares (one filled, one hollow), one edge node dot and one slow pulse ring. No text labels, no coordinates, no telemetry.
6. One scroll cue: `SCROLL` + 54 px hairline + traveling lavender dot, bottom-left on desktop; a vertical version tucked in the left margin on narrow phones.

The hero is `100svh` tall (min 600 px on ≤900 px widths, 540 px otherwise) and `overflow: hidden`, so nothing from the next section leaks into the first viewport. Hero copy totals well under 120 characters.

### 2.2 The outlined cutout

- **Source**: Pexels photo 14857245, "A Woman in Black Shirt with Her Arms Crossed" by Daniel Rocha, Pexels License (free to use, no attribution required). Verified HTTP 200, original 3456×5184, downloaded at 2400×3600.
  `https://www.pexels.com/photo/a-woman-in-black-shirt-with-her-arms-crossed-14857245/`
- **Framing gate (checked before and after `rembg`)**: the raw photo carries generous headroom above the curls, both shoulders and both crossed arms and hands fully inside the frame, and a clean plain backdrop. After segmentation the alpha is checked again: top row, left column and right column contain **zero** opaque pixels (nothing is cropped at the frame edge), and the only open edge is the intentional flat bottom cut below the crossed arms (67.7% of the bottom row is opaque).
- **Segmentation**: `rembg` with the `u2net_human_seg` model on the full-resolution photo, then a soft alpha threshold, largest-connected-component keep (a single opaque silhouette, 1 component), a 1.6 px Gaussian silhouette smoothing pass and a crisp edge ramp.
- **Grade**: desaturated to 60% (with an extra −30% pull on yellow hues so the script print on the tee drops to a muted champagne), channel balance R ×0.975 / G ×0.965 / B ×1.035 for a cool lavender-leaning editorial grade, gentle 1.06 S-curve, shadows lifted 3%, highlights pulled 15% toward Soft Pearl `#F4F2F7`.
- **Crop**: head-to-below-the-crossed-arms bust, cut flat at the bottom (219,130 to 2252,2860 in source pixels), resized to 894×1200, trimmed to **882×1165**.
- **Contour**: a distance-transform ring of radius 5 px at 1200 px export height, filled `#F4F2F7`, composited under the antialiased portrait. Displayed at 819 px tall on desktop that lands at about 3.4 CSS px; at 437 px on a 390 px phone it reads about 1.8 CSS px. Every scanned edge row (20%, 34%, 50%, 70% height) measures the first opaque pixel as (244, 242, 247), the exact pearl value.
- **Export**: transparent WebP, quality 88, method 6, **146.0 kB** (149,522 B). Alpha audit: four corners alpha 0, centre alpha 255, opaque 63.2%, transparent 36.6%, semi-transparent edge pixels 0.3% (crisp, not feathered).
- **Hosting**: the CodeSandbox Define API stores text only, so the WebP is inlined as a `data:image/webp;base64,…` URI (199,387 chars) into `index.html` and the client page chunk at deploy time. Locally it is served from `public/loom-meridian-cutout.webp`.

### 2.3 Tucked typography layering

The hero uses three z-layers inside the collage: `.hero__frame` (1), `.hero__type` (2), `.hero__portrait` (3), with the scroll cue at 5 and the top bar at 6.

- **Desktop 1440×900**: the script `Stories` spans x 570 to 955 at 207 px; the portrait's curls reach x ≈ 945–960 at that height, so the tail of the word slips behind the hair while the word stays readable. The three caps lines (`SHAPED`, `BY`, `SILENCE`) run from x 81 to about x 618, riding just short of the shoulder.
- **Phone 390×844**: the type block sits at the top (script 84 px ending at x 368; caps 56 px, three lines ending at y 305), the portrait starts at y 407 and fills to the bottom edge, and the scroll cue rotates to a vertical mark in the left margin. Nothing important is ever hidden behind the cutout.
- **Short landscape 844×390**: the type block compresses to 76 px script + 51 px caps at bottom-left, the portrait is 260×343 at right, and the script sits diagonally between headline and portrait as a stacked composition rather than forcing an overlap.
- **Tablet 768×1024**: type block top-left (script 119 px, caps 109 px), portrait 457 px wide and fully inside the frame at `right: 1.6vw`, never clipped by the viewport.

### 2.4 The hairline frame that answers the pointer

`HairlineFrame.jsx` renders one SVG with a 1440×900 viewBox and two groups carrying `data-depth` values (1 for the frame line and ticks, 2.4 for nodes and pulse). `Hero.jsx` attaches a `pointermove` listener on fine pointers only and lerps towards a target offset (0.085 per frame), translating each layer by `x · 6.5 · depth` and `y · 4.2 · depth`, which tops out around ±8 px on the nodes.

- All strokes use `vector-effect: non-scaling-stroke`, so hairlines stay exactly 1 px at any viewport.
- One pulse ring scales 0.5 → 3.6 over 4.2 s and fades, nothing else animates on the frame.
- On coarse pointers, and under `prefers-reduced-motion`, the effect never attaches: transforms stay empty strings and the static composition remains.
- On viewports ≤720 px in portrait orientation the SVG switches `preserveAspectRatio` to `xMinYMid slice` so the frame's left edge, its corner ticks and its node stay visible instead of cropping to the middle.

### 2.5 Below the fold, still restrained

Every section repeats the hero's type system: a mono kicker with a lavender rule and two-digit section number, an Oswald 600 uppercase headline with one Italianno script word woven in, a short note on the right, then content separated by 1 px hairlines. No cards, no rounded boxes, no shadows except the portrait.

| Section | Content | Interaction |
|---|---|---|
| `The show` | Lead line in Oswald 500 (63 px at 1440) with `slowly` in script, two paragraphs, three fact rows (Host, Recorded, New episodes) | Scroll reveal only |
| `01 · The show index` | Six episode rows: `EP 01`–`EP 06`, condensed uppercase title, guest + role, minutes · tag · date, plus sign | Hover: lavender sweep across the row, title shifts 10 px and turns lavender, plus rotates 90°, 2 px inset bar. Click / Enter opens the episode drawer |
| `02 · The guest book` | Six editorial guest cards in a hairline 3×2 grid (2×3 on tablet, 1 column on phones): EP label, Oswald uppercase name, role + place | Hover: card lifts, name turns lavender and rises 3 px, a 2 px lavender rule draws across the bottom |
| `03 · How the show is made` | Format & Recording Notes sheet: a framed two-column sheet with 5 format rows and 6 recording-note rows, press mail link, and `Open the inquiry` | Mail link is a guarded `mailto:`; button opens the inquiry dialog |
| Inquire band | `WHO SHOULD WE hear NEXT?` in 92 px Oswald (clamp max 104 px) with `hear` in script, aside copy, CTA button, email | `Guest / sponsor inquiry` opens the inquiry dialog |
| Footer | Wordmark, one-line description, section nav, email, next-season line, copyright, back-to-top | Anchor links, mail link, inquiry dialog |

### 2.6 Click-to-open sheets

All overlays are native `<dialog>` elements opened with `showModal()`.

- **Episode drawer** (right-side drawer above 720 px, bottom sheet at and below 720 px): `EPISODE 01 / 06` eyebrow + `Close ×`; the **preview player** strip; Oswald title; date · minutes · tag meta line; guest line with role; the episode note; a 4-row **Chapters** list with timestamps; a 6-line **Transcript excerpt** with host/guest labels (host in lavender); the excerpt note; `Nominate a guest` and `Back to the index`. `Nominate a guest` closes the drawer, opens the inquiry dialog 40 ms later and preselects the type `Pitch a guest` plus that episode in `Related episode`.
- **Index overlay** (full viewport): wordmark + Close, `Index` in 128 px Italianno, four large links — `01 Episodes`, `02 Guests`, `03 Format`, `04 Inquiry` — each with a right-aligned note, plus an email and `Glasgow · Every other Thursday` foot. Clicking a section link closes the overlay, waits 70 ms for the scroll lock to release, scrolls smoothly (instantly under reduced motion), focuses the target section, and clears the pending navigation. `Inquiry` closes the overlay and opens the inquiry dialog.
- **Guest & sponsor inquiry dialog** (centred modal, bottom sheet on phones, `height: fit-content` so the success state shrinks back): see below.

`useModalDialog(open, onClose)` owns the wiring: `showModal()` on open, scroll lock via `html.has-modal`, Escape handled through the `cancel` event so React state stays in sync, backdrop pointerdown closing when the click lands outside the dialog box, a Tab / Shift+Tab wrap so focus can never escape to browser chrome, and native focus restoration to the trigger on close. Dialogs render their content only while open, so a closed dialog is empty and cheap.

### 2.7 The 20-second Web Audio preview tone

No audio files ship with the template. `app/lib/audio.js` exports `PreviewTone`, a small generative engine that builds a warm low drone inside the browser the moment a visitor presses play in the episode drawer:

- **Voice**: four oscillators (65.41, 98, 130.81 and 196 Hz; sine/sine/triangle/sine, slight detune) through a 420 Hz low-pass filter (Q 0.6) into a master gain.
- **Air**: a 2-second looping brown-noise buffer through a 520 Hz band-pass (Q 0.8).
- **Shimmer**: a 523.25 Hz sine at 0.012 gain for a faint high edge.
- **Breath**: a 0.08 Hz sine LFO (±0.07) on the master gain.
- **Envelope**: master fades in over 0.9 s to 0.36, holds, fades out over the final 0.8 s of the 20-second preview. A `requestAnimationFrame` loop emits `onTick(elapsed, 20)` and the dialog throttles re-renders to 12 ticks per second, advancing the `0:00 / 0:20` clock and lighting the 48 deterministic waveform bars in lavender as playback progresses.
- **Lifecycle**: a fresh `AudioContext` is created lazily on the first play (browsers require a gesture); pausing or closing the drawer fades the gain to near-zero, stops every node and disposes the context. The toggle exposes `aria-pressed` and swaps between `Play preview tone` and `Pause preview tone`.
- The hint line is honest about what it is: *"A 20-second ambient tone generated in your browser with Web Audio. The full episode lives in your podcast app."*

The harness proves the engine actually ran: it wraps `AudioContext` and `createOscillator` in an init script, then asserts a context was constructed, at least four oscillators started, the clock advanced past `0:00`, the bars lit up, and the toggle returned to idle at `0:00` on stop.

### 2.8 Validated guest & sponsor inquiry form

Fields: Full name\*, Email\*, Inquiry type\* (select: Pitch a guest / Sponsor an episode / Press & syndication / Something else), Related episode (select of all six episodes + "Not episode-specific", optional), Guest, brand or link\*, Earliest start date\* (date picker, min today), Message\*.

- **Six required fields**: name, email, type, subject, date, message.
- **Validation on submit**: name ≥ 2 chars; email against `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`; a valid inquiry type chosen; subject ≥ 2 chars; date present, parseable and not in the past; message ≥ 20 chars.
- Each error renders under its field with `role="alert"`, `aria-invalid="true"` and `aria-describedby`, and the field wrapper gets `.is-invalid` (soft rose `#F4A4B8` underline + 1 px shadow). Focus jumps to the first invalid field.
- A valid submit shows a success panel that echoes the name, email, type and subject, lists the **Reference**, earliest start date and (when chosen) the related episode, focuses the heading (`tabindex="-1"`), and carries the line `Template demo: nothing is sent. Connect the form to your inbox or a form service.`
- **Reference format `LM-26-XXXX`**: `referenceFor()` in `app/lib/reference.js` hashes `name|email|type|episode|subject` with FNV-1a and djb2 and maps four bytes onto a 32-character unambiguous alphabet (`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`, no I, O, 0 or 1). The same inputs always produce the same code, so a visitor who jots it down can quote it.
- Reopening resets values, errors, selections and success state, and the name field receives focus 70 ms after opening once `showModal()` has placed the dialog. `Cancel`, `Close`, Escape and backdrop click all dismiss.

### 2.9 Copy discipline

Every visible sentence was written against the Humanizer rules: no em or en dashes in page copy (the `<title>` uses `·`), no "not X but Y" contrasts, no forced triads, no one-line closer paragraphs, no bold-label lists, no stock AI vocabulary, sentence-case headings, straight double quotes only. Facts are specific and plausible (a 1962 Swedish floor loom woven for thirty-one years, a 1911 Bechstein pulled from a cellar, a vat fed daily for eleven years, a 19-second piano-loop theme recorded by EP 02's guest), so the page reads like a working show's site rather than a placeholder. A rendered-text scan of the final build confirmed 0 em dashes, 0 en dashes, 0 curly double quotes and 0 flagged AI vocabulary across the page and all dialogs.

---

## 3. Colour system (60-30-10)

| Token | Hex / value | Role | Notes |
|---|---|---|---|
| `--plum` | `#14101A` | 60% base: page canvas, hero, index overlay, footer depth | Matte Deep Plum-Charcoal |
| `--plum-2` | `#18131F` | Episode drawer & inquiry surface | pearl contrast 16.40:1 |
| `--plum-3` | `#1D1726` | Reserved raised tone (tokens) | |
| `--plum-4` | `#251D32` | Reserved raised tone (tokens) | |
| `--pearl` | `#F4F2F7` | 30%: display type, contour, body headings, button fills | 16.88:1 on plum; 16.40:1 on plum-2; 17.28:1 on footer `#110D16` |
| `--lav` | `#C4B5FD` | 10%: script words, hairlines, indices, node marks, hovers, focus | 10.17:1 on plum; 9.88:1 on plum-2; 10.41:1 on footer |
| `--pearl-86` / `--pearl-74` | pearl @ 86% / 74% | Lead paragraphs, sheet body copy | blended `#D5D3D9` 12.28:1 / `#BBB8BF` 9.31:1 on plum-2 |
| `--pearl-52` | pearl @ 52% | Meta lines, captions, hints | blended `#88868D`, 5.22:1 on plum (AA for normal text) |
| `--pearl-34` | pearl @ 34% | Decorative waveform bars, placeholders | not used for essential copy |
| `--lav-72` / `--lav-46` | lavender @ 72% / 46% | Kickers, indices, frame line, ticks | 5.76:1 / 3.04:1 on plum |
| `--line` | pearl @ 12% | Hairline row dividers, section tops, sheet edges | |
| `--line-strong` | pearl @ 28% | Input underlines, inactive button borders | |
| `--line-lav` | lavender @ 36% | Drawer edge, inquiry border, player frame | |
| `--danger` | `#F4A4B8` | Validation messages & invalid underline | 9.42:1 on plum-2 |

The palette deliberately avoids both the warm cream / terracotta family and the pure-black defaults of the earlier portrait wave: the base is a cool-leaning deep plum-charcoal, the paper tone is a chalky pearl, and the single accent is a muted silver-lavender.

---

## 4. Typography

| Family | Source file | Weight / style | Used for | Raw WOFF2 |
|---|---|---|---|---|
| Oswald | `loom-work/fonts/oswald-normal-400_700.woff2` | variable 400–700, normal | Hero caps (700), section titles (600), episode titles (500), inquire line, guest names, format titles | 21,472 B |
| Italianno | `loom-work/fonts/italianno-normal-400.woff2` | 400 normal | Hero `Stories`, section script words (`index`, `guest`, `made`, `hear`, `slowly`), the ampersand in the wordmark, the overlay title `Index` | 36,948 B |
| Instrument Sans | `loom-work/fonts/instrumentsans-normal-400_700.woff2` / `instrumentsans-italic-400_700.woff2` | variable 400–700 normal + italic | Body copy, guest lines, forms, footer, small UI | 30,092 / 31,828 B |
| IBM Plex Mono | `loom-work/fonts/plexmono-normal-400.woff2` / `plexmono-normal-500.woff2` | 400 / 500 | Kickers, indices, meta lines, timestamps, labels, buttons, references | 14,648 / 14,904 B |

All six faces are embedded as base64 WOFF2 inside `app/fonts.css` (201.3 kB, built by `loom-work/build_fonts.py`; 149.9 kB raw). `font-display: block` plus data-URI delivery means text paints once, in the final face, with no swap shift. There are no Google Fonts or CDN requests at runtime.

Scale highlights: hero caps `clamp(72px, 12vw, 186px)` desktop (172.8 px at 1440), `clamp(56px, 14.2vw, 116px)` ≤900 px, `min(8.6vw, 13svh)` short landscape; hero script `clamp(112px, 14.4vw, 214px)` desktop (207.4 px at 1440), `clamp(84px, 15.5vw, 140px)` ≤900 px; section title `clamp(40px, 5.6vw, 86px)`; show lead `clamp(34px, 4.4vw, 68px)`; episode title `clamp(24px, 2.5vw, 38px)`; inquire line `clamp(44px, 6.4vw, 104px)`; kickers 11 px mono at 0.22em tracking.

---

## 5. Hero composition numbers (measured on the final build)

| Element | 1440×900 | 390×844 | 844×390 |
|---|---|---|---|
| Script word box (x, y, w, h) | 570, 208, 385, 129 | 142, 114, 226, 52 | 247, 201, 142, 47 |
| Caps block box (text runs to ≈ x 618) | 81, 340, 875, 435 | 22, 164, 346, 141 | 47, 248, 342, 128 |
| Portrait box | 742, 81, 620, 819 (bottom 900) | 59, 407, 331, 437 | 537, 47, 260, 343 |
| Scroll cue box | 81, 837, 118, 32 | 12, 715, 24, 113 (vertical) | 376, 348, 93, 32 |
| INDEX hit area | 86 × 44 at 1273, 29 | 86 × 44 at 282, 27 | 86 × 44 at 711, 10 |
| Hero height | 900 | 844 | 390 |
| Document height | 5,260 px | 7,200 px | 4,942 px |
| Section heights | hero 900 · show 601 · episodes 1231 · guests 738 · format 1055 · inquire 465 · footer 270 | show 873 · episodes 1488 · guests 1149 · format 1815 · inquire 564 · footer 468 | show 659 · episodes 1146 · guests 706 · format 1214 · inquire 470 · footer 358 |

Frame: viewBox 1440×900, rect at 340,120, 1028×700; corner ticks extend 18 px outward; node squares 5×5 px at (337.5, 117.5) filled and (1365.5, 817.5) hollow; edge dot at (340, 470); pulse ring at (1368, 120).

---

## 6. File map & data flow

```
templates/loom-meridian-podcaster-nextjs/
├─ app/
│  ├─ layout.js                 metadata, viewport, favicon data URI, skip link, JS flag; NO manual <head> (see §10)
│  ├─ page.js                   renders <Site />
│  ├─ fonts.css                 self-hosted WOFF2 data URIs (generated by loom-work/build_fonts.py)
│  ├─ lib/
│  │  ├─ data.js                all copy: SHOW, HERO, EPISODES (6), GUESTS (6), FORMAT (2 columns / 11 rows), INQUIRY
│  │  ├─ audio.js               PreviewTone (20 s Web Audio ambient preview) + formatClock
│  │  └─ reference.js           referenceFor(): deterministic LM-26-XXXX inquiry reference
│  ├─ components/
│  │  ├─ Site.jsx               'use client' root: index, episode, inquiry, pending nav state; scroll reveal observer
│  │  ├─ Hero.jsx               wordmark, INDEX, tucked title, portrait, scroll cue, pointer parallax
│  │  ├─ HairlineFrame.jsx      SVG frame + corner ticks + nodes + pulse; xMinYMid crop on tall phones
│  │  ├─ ShowIntro.jsx          lead line, two paragraphs, three facts
│  │  ├─ SectionHead.jsx        numbered kicker + title + note
│  │  ├─ Episodes.jsx           show index, 6 episode rows with hover sweep
│  │  ├─ EpisodeDialog.jsx      episode drawer: player, title, guest, note, chapters, transcript, Nominate a guest
│  │  ├─ Guests.jsx             guest book, 6 editorial cards
│  │  ├─ Format.jsx             format & recording notes sheet + press mail + Open the inquiry
│  │  ├─ InquiryDialog.jsx      validated guest / sponsor inquiry + success panel with reference
│  │  ├─ IndexDialog.jsx        full-screen Index overlay (4 links)
│  │  ├─ Inquire.jsx            closing CTA band
│  │  ├─ SiteFooter.jsx         footer
│  │  ├─ MailLink.jsx           email anchors wrapped in Cloudflare <!--email_off--> comments (see §10)
│  │  ├─ useModalDialog.js      <dialog> open/close, Escape, backdrop, Tab wrap, scroll lock
│  │  └─ useReducedMotion.js    matchMedia hook
│  └─ styles/
│     ├─ base.css               tokens, reset, buttons, kicker, shared layout, reveal rules, reduced-motion
│     ├─ hero.css               hero background, grain, frame, portrait, script + caps, top bar, scroll cue, breakpoints
│     ├─ sections.css           show intro, episodes, guests, format sheet, inquire, footer + responsive
│     └─ dialogs.css            episode drawer, player, index overlay, inquiry dialog + responsive
├─ public/loom-meridian-cutout.webp   transparent outlined cutout (882×1165, 146.0 kB)
├─ next.config.mjs              output: 'export', trailingSlash: true, images.unoptimized
├─ package.json / package-lock.json   next 15.5.31, react 19.1.1, react-dom 19.1.1
├─ sandbox.config.json          {"template": "static"}
└─ README.md
```

Working files (outside the template, kept in the workspace): `loom-work/` holds the Pexels source (`portrait-hi.jpg`), candidate contact sheet (`candidates/`), the rembg cutout pipeline (`cutout.py`), the alpha master and previews/edge crops (`cutout/`), the fetched WOFF2 files (`fonts/`) and `fetch_fonts.py`, `build_fonts.py`. `loom-verify/` holds `verify.mjs`, `deploy.py`, `deliver-shots.mjs`, `serve.mjs`, `run.sh`, the per-viewport JSON reports and the raw screenshots.

State flow is deliberately flat: `Site.jsx` owns `indexOpen`, `episodeId`, `inquiry` (`{ episodeId?, type?, source, at } | null`) and `pendingNav`. Dialogs receive `open` and an `onClose` callback; `openInquiry` closes every other overlay first and sets the inquiry 40 ms later so focus restoration from the previous dialog cannot steal focus from the inquiry's name field. `nominateFromEpisode` closes the episode drawer, then opens the inquiry 40 ms later with `{ episodeId, type: 'Pitch a guest' }`.

---

## 7. Responsive behaviour

| Breakpoint | What changes |
|---|---|
| `> 1100 px` | Full desktop composition; episode row meta on one line with dot separators; guest grid 3 columns; format sheet 2 columns |
| `≤ 1100 px` | Hero script margin pulls in slightly (`clamp(150px, 30vw, 340px)`) |
| `≤ 1080 px` | Episode rows collapse to index / title / plus, meta wraps under the title without separator dots |
| `≤ 960 px` | Section heads stack: heading above the note |
| `≤ 900 px` | Phone/tablet hero: type block moves to top (`clamp(92px, 13.5svh, 128px)`), portrait height `min(59svh, 112vw, calc(100svh - 318px))` and sits fully inside the frame (`right: clamp(0px, 1.6vw, 18px)`); guest grid 2 columns; format sheet 1 column; inquire band stacks; footer 2 columns with brand spanning |
| `≤ 720 px` | Episode drawer becomes a bottom sheet (`max-height: 90dvh`, slide-up animation); inquiry dialog docks to the bottom; inquiry form becomes 1 column; frame switches to `xMinYMid slice` on tall phones |
| `≤ 560 px` | Scroll cue rotates to a vertical left-margin mark; portrait right edge at 0 (no clipping); episode list bleeds 10 px to the edges; guest grid 1 column; format rows single column; sheet title 31 px; footer single column; transcript labels narrow to 72 px |
| `orientation: landscape and max-height: 520 px` | Compact hero (script 76 px, caps `min(8.6vw, 13svh)`, portrait 88svh, scroll cue centred bottom); index links tighten to 28 px with 7 px padding |
| `prefers-reduced-motion: reduce` | Smooth scroll off, every animation and transition clamped to 0.001 ms, reveal elements forced visible (opacity 1, no transform), pointer parallax never attaches, pulse and scroll-dot freeze |

No section uses horizontal scrolling. The hero is `overflow: hidden`, and the portrait never bleeds past the viewport edge at any tested width (desktop right inset 78 px, tablet 12 px, phone 0 px). Document-level horizontal overflow is 0 px at every tested viewport and after every interaction.

---

## 8. Accessibility

- `lang="en"`, one `<h1>` with `aria-label="Stories shaped by silence"` while the styled spans are `aria-hidden`, section `h2`s, dialog titles wired via `aria-labelledby`.
- Skip link `Skip to content` appears on first Tab.
- Every control is a real `<button>` or `<a>`; episode rows are buttons with `aria-haspopup="dialog"` and a descriptive `aria-label` (`Episode 01: The Loom Doesn't Hurry, with Marguerite Osei, 54 minutes. Open show notes.`).
- Native modal `<dialog>` gives inert background and Escape handling; `useModalDialog` adds the Tab wrap, backdrop click, scroll lock and focus return. The episode drawer and index overlay return focus to their trigger on close; the inquiry focuses the name field on open; the success heading receives focus after submit.
- Visible `:focus-visible` outline: 1 px lavender with 4 px offset; form fields show a lavender underline + 1 px shadow on focus.
- The preview toggle exposes `aria-pressed`, swaps its `aria-label` between Play and Pause, and prints the clock as text (`0:01 / 0:20`) next to the decorative waveform (`aria-hidden`).
- Form: every field has a `<label for>`, required fields marked with a decorative asterisk (`aria-hidden`), errors use `role="alert"` and `aria-describedby`, invalid fields set `aria-invalid="true"`.
- Motion: all pointer effects and continuous animation are removed under `prefers-reduced-motion` (verified in the reduced run). Content stays visible without JavaScript (reveal hiding is gated behind `html.js`, which the inline flag adds).
- Contrast, measured: pearl on plum 16.88:1, lavender on plum 10.17:1, pearl-74 9.48:1, pearl-52 5.22:1 (AA), pearl on drawer surface 16.40:1, lavender on drawer surface 9.88:1, error rose on drawer surface 9.42:1. Decorative frame strokes and placeholders use lower contrast by design and carry no essential meaning.
- Touch targets: `INDEX` 86×44, episode rows 110–130 px tall, guest cards 150 px tall, primary buttons ≥ 46 px, dialog close buttons ≥ 44 px, preview play button 46×46.

---

## 9. Motion inventory

| Motion | Implementation | Reduced motion |
|---|---|---|
| Scroll reveal | `IntersectionObserver` adds `.is-in`; elements transition opacity 0→1 and translateY 16 px→0 over 0.9 s with 45–50 ms stagger via `--d` | All reveal targets forced visible; observer short-circuits |
| Hairline frame pointer parallax | rAF lerp on two `data-depth` groups (1, 2.4), ±8 px max | Not attached; transforms stay empty |
| Frame pulse ring | CSS `frPulse` 4.2 s scale 0.5→3.6 + fade | Animation duration clamped to 0.001 ms |
| Scroll cue dot | 2.8 s horizontal travel 49 px (vertical 37 px on phones; landscape 35 px) | Clamped; dot rests at origin |
| Episode row hover | Lavender gradient sweep scales X 0→1 over 0.55 s; title translates 10 px and turns lavender; plus rotates 90°; 2 px inset bar | Transitions clamped to near-zero; states still apply |
| Guest card hover | Name turns lavender and rises 3 px; 2 px lavender bottom rule scales in; card tint | Clamped |
| Waveform preview | 48 bars light progressively as the 20 s clock advances (lavender on pearl-34) | Bars still advance with the audio clock (driven by rAF, not CSS animation) |
| Dialog entrance | `sheetIn` 0.48 s (x 28 px), `sheetUp` 0.42 s (y 26 px), `modalIn` 0.42 s, `indexIn` 0.4 s fade | Clamped |
| Close × glyph | Rotates 90° on hover of the close button | Clamped |

---

## 10. Performance, hosting & platform notes

- **Build**: `npx next build` with `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true` writes a single route into `out/` (`index.html`, `_next/static/**`, `404.html`, `index.txt`, `loom-meridian-cutout.webp`). Export size 1.3 MB.
- **Deploy**: `loom-verify/deploy.py` collects `index.html` and every `.js`/`.css` under `_next/static` into the CodeSandbox Define API payload, adds `sandbox.config.json` `{"template":"static"}`, and replaces every occurrence of `/loom-meridian-cutout.webp` with the base64 data URI (one in `index.html`, one in the page chunk). Final payload: 18 files, 1,684,036 chars. No route flattening is needed because there is one page. Deployed sandbox: `fv52m9`.
- **Self-hosted everything**: fonts are data URIs inside the CSS bundle; the cutout is inlined at deploy time; the favicon is an inline SVG data URI. The app makes zero external-origin requests at runtime.
- **Zero layout shift by construction**: the hero portrait has explicit width/height (882×1165), every section reserves its own space, reveals use only opacity and transform, fonts are `font-display: block` data URIs. Measured CLS: 0 on every local and live run (all four profiles).
- **Host quirks solved, and why they matter to anyone forking this**:
  1. **CodeSandbox injects scripts and whitespace into `<head>`.** A manual `<head>` element in the App Router root layout makes React 19 hydrate those injected nodes and throw a recoverable hydration error (`Minified React error #418`). `layout.js` therefore renders only `<html><body>…</body></html>`; metadata, favicon and fonts are handled by Next's metadata API and the CSS bundle.
  2. **Cloudflare Email Address Obfuscation rewrites `mailto:` anchors on `csb.app`.** The rewritten markup (`/cdn-cgi/l/email-protection#…` plus a `<span class="__cf_email__">`) is a different DOM from React's props, again causing a hydration mismatch. Every email link is rendered through `MailLink.jsx`, which wraps the anchor in `<!--email_off--> … <!--email_on-->` comments. Verified on the live deploy: 0 `email-protection` occurrences and the `mailto:hello@loomandmeridian.fm` anchors served untouched.
  3. The CodeSandbox "Yes, proceed to preview" gate and its phishing-check console messages are host UI, not part of the app. The verification harness passes the gate, filters those host-origin messages, hides the `sb__open-sandbox` banner iframe, and resets its request/error logs after the gate so only the sandbox document is measured.
- **Audio in headless Chromium**: `AudioContext` runs without an audio device under Playwright's headless shell; the harness additionally instruments `AudioContext` and `createOscillator` to prove playback started rather than trusting the UI alone.

---

## 11. Verification summary

Harness: `loom-verify/verify.mjs` (Playwright, Chromium headless), run locally against `http://127.0.0.1:4432` and live against `https://fv52m9.csb.app` at four profiles: desktop 1440×900, mobile 390×844 (touch), landscape 844×390 (touch), reduced motion 1440×900 (`prefers-reduced-motion: reduce`).

| Run | Checks passed | Failed | CLS | Overflow | Console / page errors | External requests |
|---|---|---|---|---|---|---|
| Local · desktop 1440×900 | 155 / 155 | 0 | 0 | 0 px | 0 | 0 |
| Local · mobile 390×844 | 147 / 147 | 0 | 0 | 0 px | 0 | 0 |
| Local · landscape 844×390 | 147 / 147 | 0 | 0 | 0 px | 0 | 0 |
| Local · reduced motion | 156 / 156 | 0 | 0 | 0 px | 0 | 0 |
| Live · desktop 1440×900 | 155 / 155 | 0 | 0 | 0 px | 0 | 0 |
| Live · mobile 390×844 | 147 / 147 | 0 | 0 | 0 px | 0 | 0 |
| Live · landscape 844×390 | 147 / 147 | 0 | 0 | 0 px | 0 | 0 |
| Live · reduced motion | 156 / 156 | 0 | 0 | 0 px | 0 | 0 |
| **Total** | **1,210** | **0** | **0** | **0 px** | **0** | **0** |

Extra sanity screenshots at 1280×800, 768×1024 and 360×780 render with 0 px horizontal overflow.

What the 147–156 checks per viewport cover:

- **Above the fold**: title, description, lang; hero fills the first viewport exactly and nothing from the next section is visible; wordmark top-left reads Loom & Meridian; `INDEX` top-right (≥44 px tall); h1 accessible name `Stories shaped by silence`; `Stories` script and `SHAPED BY SILENCE` caps copy; exactly one scroll cue inside the viewport; exactly 1 button and 2 links inside the hero; zero card/pill/badge/chip/KPI/stat/counter elements; hero copy under 320 chars (in fact under 120).
- **Cutout**: image complete at 882×1165, WebP or data URI source, descriptive alt, anchored to the bottom edge, sized ≥72% viewport height on desktop / ≥50% on smaller screens, z-index above the type, tuck relationship between script right edge and portrait left edge. Canvas pixel audit: all four corners alpha 0, centre alpha 255, transparent 36.6%, opaque 63.2%, semi-transparent < 2%, pearl `#F4F2F7` contour found on four scanned edge rows, zero opaque pixels on the top row and the left/right columns (hair, shoulders and arms intact inside the frame), flat bottom cut 40–85% opaque.
- **Hairline frame**: SVG present, 1 frame rect, ≥4 corner tick paths, ≥2 depth layers, ≥3 node dots, 1 pulse ring, zero text labels, SVG fills the hero, crop switches to `xMinYMid` on tall phones, pointer movement produces non-zero transforms on both layers (desktop), reduced motion leaves transforms empty.
- **Motion & fonts**: self-hosted fonts report loaded (Oswald 700, Italianno 400, Instrument Sans 400, IBM Plex Mono 400); scroll dot animates normally and is clamped under reduced motion; pulse clamped under reduced motion; below-fold rows start hidden normally and are forced visible under reduced motion; scroll reveal reaches opacity 1 after scrolling.
- **Episodes**: heading, 6 rows, title/guest/role/meta copy, row height ≥ 64 px, section overflow 0; open by click and by Enter; drawer visible; scroll lock; title, date, duration, guest, note, chapters (4), transcript lines (6), Web Audio hint present; right-docked full-height drawer on desktop & landscape, bottom sheet on phones; aria-labelledby resolves; no inner horizontal overflow; scrollable to `Nominate a guest`; Tab trap holds for 12 Tabs; Escape closes and returns focus to the row; close button and backdrop click close; `Nominate a guest` opens the inquiry with type `Pitch a guest` and episode `what-paper-remembers` preselected and focuses Full name.
- **Preview tone**: idle state `aria-pressed=false` and `0:00 / 0:20`; play flips pressed + label + button aria-label, creates an `AudioContext` and starts ≥4 oscillators, advances the clock to 0:01–0:19, lights a progressive subset of the 48 bars, sets the player's playing state; stop returns to idle at `0:00`.
- **Guests, format, inquire, footer**: 6 unique guest names with roles and EP labels; format sheet has 2 titled columns and 11 rows with the key facts; guarded mailto present; press mail link; section overflow 0; closing band visible; copyright line.
- **Inquiry**: dialog fits viewport, inner scroll behaviour, heading + note, no inner overflow; empty submit shows 6 errors (6 alerts, 6 aria-invalid, dialog stays open, focus on name); invalid email error; past date rejected; second submit leaves exactly email + date errors; valid submit shows the success panel echoing name, email, type and subject, issues a `/^LM-26-[A-Z0-9]{4}$/` reference, marks the template demo, focuses the success heading, shrinks to content and stays in viewport; `Back to the show` closes; reopening from the format sheet resets fields, errors and selections; `Cancel` closes.
- **Index & footer**: full-viewport overlay, 4 links, no inner overflow, last link reachable by scroll on short viewports, Escape closes with focus back on INDEX; link closes overlay, scrolls to the section (within 6 px) and focuses it; `Inquiry` link closes overlay and opens the inquiry; inquiry Close button works; footer inquiry button opens it.
- **Hover deltas** (fine pointers): INDEX underline transform, episode title translate, sweep scale, plus rotate, guest name transform + colour, format button background, inquire button background, each measured before and after hover.
- **End state**: no section overflow, document overflow 0 px, console/page errors 0, failed same-origin responses 0, external requests 0, CLS < 0.02, primary tap targets ≥ 24 px minimum height.

Raw reports: `loom-verify/verify-{desktop,mobile,landscape,reduced}{,-live}.json`.

---

## 12. Customising

1. **Copy & data**: everything editable lives in `app/lib/data.js` (show identity, hero words, 6 episodes with notes/chapters/transcripts, 6 guests, format sheet columns, inquiry types and notes). Section kickers and dialog labels live in their components.
2. **Palette**: change the custom properties at the top of `app/styles/base.css` (`--plum*`, `--pearl*`, `--lav*`, `--line*`, `--danger`). The hero also has two literal values in `app/styles/hero.css`: the radial highlight `rgba(42, 30, 62, …)` gradient and the inline SVG noise grain. Error colour is `--danger`.
3. **Portrait**: replace `public/loom-meridian-cutout.webp` with any transparent 3:4-ish bust cutout. The pipeline used here is reproducible: `rembg` (`u2net_human_seg`) on the source photo, desaturate and cool-grade, crop to a flat-bottomed bust, bake a pearl ring of about 5 px at 1200 px export height with a distance transform, export WebP quality 88. Keep the width/height attributes in `Hero.jsx` and `HERO.width/height` in `data.js` in sync with the new file.
4. **Hero word**: change `HERO.script` and `HERO.caps` in `data.js`; tune `.hero__script { margin-left }` and the caps size in `hero.css` if the new script word is wider or narrower, so the tail still slips behind the hair. Keep the `aria-label` on the h1 in `Hero.jsx` in step with the words.
5. **Frame**: tick paths, node rects and the pulse ring live in `HairlineFrame.jsx`. All strokes use `vector-effect: non-scaling-stroke`, so widths stay 1 px at any viewport.
6. **Fonts**: drop new WOFF2 files into `loom-work/fonts/`, edit the `SRC` list in `loom-work/build_fonts.py`, run it, rebuild.
7. **Episodes / guests**: add objects to `EPISODES` or `GUESTS` in `data.js`; layouts are data-driven and grid/flex based. The drawer, inquiry episode select and `EP NN / total` eyebrow follow automatically.
8. **Preview tone**: tweak the voice table, filter frequency or envelope in `app/lib/audio.js` (`_build`, `play`). `PREVIEW_SECONDS` controls the countdown.
9. **Inquiry form**: field list, validation rules and the success copy live in `InquiryDialog.jsx` (`EMPTY`, `ORDER`, `validate`) and `INQUIRY` in `data.js`; the reference alphabet lives in `app/lib/reference.js`.
10. **Deploy to csb.app**: run `python3 loom-verify/deploy.py` after `npx next build`; it writes the new sandbox id, live URL and editor URL to `loom-verify/deploy.json`. Adjust `ROOT` / `OUT` paths at the top of the script for other checkouts.

---

## 13. Search keywords & typo aliases (for template search)

Use any of these terms to find this template. Spellings include common typos on purpose.

**Names and persona**: Loom & Meridian, Loom and Meridian, Loom Meridian, loomandmeridian, loom-meridian, Loom & Meridian podcast, Loom & Meridian template, Loom & Meridian portfolio, Mara Okafor, mara okafor, loom & meridain, loom & merdian, loom & meridiann, loom and merdian, loom and merdian podcast, lom and meridian, loom & meredian, loom meridian site, loom meridian fm, loomandmeridian.fm, lume & meridian, loom & maridian.

**Profession / archetype**: podcaster portfolio, podcaster website, podcaster template, podcast portfolio, podcast host portfolio, podcast host website, podcast host template, podcast website template, podcast show website, interview podcast website, podcast press kit, podcast episode index, podcast show notes, podcast transcript website, audio essayist portfolio, radio host portfolio, radio essayist website, interviewer portfolio, talk show website, cultural essays portfolio, cultural critic website, oral history podcast, documentary audio portfolio, creator portfolio, editorial creator portfolio, personal portfolio, personal website, professional portfolio, writer podcaster website, media portfolio, content creator portfolio, storyteller portfolio, podcast landing page, podcast one page site, podcaster site, podcster portfolio, podcaster portfolo, podcastr website, podcas portfolio, podcast host site, podcast template, podcaster template, podcast website, podcaster portfoli.

**Hero & visual signature**: outlined cutout, outlined cutout hero, cutout portrait, cut out portrait, sticker outline portrait, sticker contour, white outline portrait, pearl contour, human cutout hero, cutout against dark background, editorial cutout collage, editorial outlined collage, tucked typography, type behind hair, type behind shoulder, type on human, script word behind portrait, script accent word, script over caps, italic script accent, bold tight condensed caps, condensed grotesk caps, condensed grotesque, tight condensed display, Oswald caps, Italianno script, hairline frame, hairline tracking frame, corner ticks, crop marks, registration marks, node dots, edge ticks, frame reticle, purple hairline frame, silver lavender frame, scroll cue, editorial poster hero, magazine cover hero, cutout collage hero, cutting outline hero, cuttout, cutoutt, outlinne, outlne, silloette, silhouette outline, portriat cutout, portait cutout, porrtrait, cut out hero, hero cutout, stuck-out portrait.

**Colour & era**: plum and lavender, deep plum, plum charcoal, plum-charcoal, deep purple editorial, muted plum, silver lavender, muted lavender, pearl chalk, soft pearl, plum lavender palette, 14101A, 14101a, C4B5FD, c4b5fd, F4F2F7, f4f2f7, dark purple portfolio, purple editorial portfolio, lavender accent, cool editorial grade, desaturated portrait, muted luxury, quiet luxury, ultra minimal, radical restraint, dark minimal portfolio, premium dark portfolio, contemporary editorial, modern editorial, minimalist editorial, plumb and lavendar, plum & lavendar, plum lavandar, lavander accent, purple portfolo.

**Sections & features**: show index, episode index, episode list, episode drawer, episode sheet, podcast episodes template, show notes sheet, episode notes, chapters list, chapter timestamps, transcript excerpt, transcript snippet, web audio preview, preview tone, ambient preview tone, 20 second preview, generative audio, AudioContext, waveform bars, play button, podcast player stub, notable guests, guest book, guest strip, guest roster, editorial guest names, show format sheet, recording notes, studio notes, mic notes, format sheet, press mail, guest inquiry form, sponsor inquiry form, sponsorship inquiry, pitch a guest form, inquiry reference, LM-26, LM-26-XXXX, booking reference, validated form, dialog form, native dialog, click to open sheet, side drawer, bottom sheet, index overlay, full screen index, full screen menu, episode index template, episode sheet template, podcast episode page, podcast show notes template, episod index, show ndex, podcst episodes, tran script excerpt, guesst book, sponser form, enquete form, inquery, inquirey.

**Stack & delivery**: Next.js 15, Next.js 15 App Router, Next.js static export, React 19, output export, static site, single page site, one page template, self-hosted fonts, WOFF2 data URI, zero CDN, no external requests, CodeSandbox define API, csb.app, codesandbox template, Next.js portfolio template, react portfolio template, react podcaster template, next podcast template, nextjs portfolio, landing page template, one page portfolio, static HTML export, tailwind-free CSS, hand-written CSS, CSS custom properties, prefers-reduced-motion, reduced motion, accessible portfolio, WCAG, CLS, zero layout shift, Playwright verification, portfolio template, website template, podcast website template, podcaster website template, podcating site, podcst template, nextjs 15 template, next 15 static export, portfolio template 2026, templat, tempalte, tempate, websight, websit, website desighn, portfoloi, portfoilo, portfolia, portfolo, portfoli.

**Use-case phrases**: podcaster portfolio template dark, editorial podcaster website template, podcast host portfolio template, cultural essays podcast template, podcast site with show notes, podcast site with transcript, podcast site with audio preview, podcast site with guest inquiry form, podcast site with sponsor inquiry form, outlined portrait hero template, plum lavender portfolio template, deep purple podcast template, dark editorial podcast website, minimal podcast website template, premium podcaster website template, podcast one page template, loom and meridian, podcast website design, podcast website inspiration.

---

## 14. Credits & licences

- **Portrait**: Pexels photo 14857245, "A Woman in Black Shirt with Her Arms Crossed" by Daniel Rocha, used under the Pexels License (free to use, no attribution required). Source: `https://www.pexels.com/photo/a-woman-in-black-shirt-with-her-arms-crossed-14857245/`. Background removed locally with `rembg` (`u2net_human_seg`), graded and outlined in `loom-work/cutout.py`.
- **Fonts**: Oswald (SIL Open Font License 1.1), Italianno (SIL Open Font License 1.1), Instrument Sans (SIL Open Font License 1.1), IBM Plex Mono (SIL Open Font License 1.1). Subset WOFF2 files embedded as data URIs.
- **Copy, names, episodes, guests, chapters, transcripts, recording notes, references**: original fictional demo content written for this template (Humanizer-passed). No real person, show, brand or organisation is referenced. "Loom & Meridian", "Mara Okafor", the six guests and their practices are invented.
- **Audio**: the preview tone is synthesised at runtime with the Web Audio API; no recording or sample is shipped.
- **Code**: original template code for `templates/loom-meridian-podcaster-nextjs/`. No third-party runtime libraries beyond Next.js and React.
- **References**: composition follows the editorial outlined-cutout collage brief and the supplied reference frames; every word, name, colour value and line of code is original.

---

## 15. Changelog

- **v1.0.0 (2026-12-23)** · Initial build. Next.js 15 static export, complete hero collage (Pexels 14857245 cutout with rembg + pearl contour, `Stories` script tucked behind the curls over `SHAPED / BY / SILENCE` condensed caps, two-layer pointer-reactive hairline frame with corner ticks, scroll cue), show intro, six-episode show index, episode drawer with 20-second Web Audio ambient preview tone + chapters + transcript excerpt + Nominate a guest, guest book, format & recording notes sheet, full-screen Index overlay, validated guest & sponsor inquiry dialog issuing `LM-26-XXXX` references, footer. Focused 1,210-check Playwright harness passed locally and live on `https://fv52m9.csb.app` (0 failures, CLS 0, 0 px overflow, 0 errors, 0 external requests). Live screenshots saved to `downloads/loom-meridian-podcast-live.png` and `downloads/loom-meridian-podcast-episodes.png`. Included platform hardening: head-free root layout for host-injected head nodes, `MailLink` email guards for Cloudflare obfuscation on `csb.app`, and JS-gated scroll reveal so content survives without JavaScript.

# Nadia Lind — Keynote Speaker & Brand Strategist · Forest & Gold Editorial Cutout Portfolio

**Nadia Lind · Keynote Speaker & Brand Strategist**
Next.js 15 App Router (static export) · React 19 · self-hosted WOFF2 · zero runtime CDN requests

> One outlined human cutout, one tucked editorial headline, one hairline tracking frame. An ultra-minimal portfolio for a keynote speaker and brand strategist, reimagined in Deep Forest Slate and Warm Champagne Gold. Everything denser than the hero opens in a click-to-open sheet: talk abstracts and stage riders, a press kit with copy-ready bios, and a validated speaking inquiry form.

Live demo: **https://fn38rc.csb.app/** · Editor: **https://codesandbox.io/s/fn38rc**
Source: `templates/nadia-lind-speaker-nextjs/` · Screenshots: `downloads/nadia-lind-speaker-live.png`, `downloads/nadia-lind-speaker-talks.png`

---

## 1. What this template is

| | |
|---|---|
| **Archetype** | Professional / keynote speaker portfolio. Usable for a keynote speaker, conference or event speaker, brand strategist, brand consultant, leadership speaker, author and thought leader, agency founder or executive coach |
| **Hero architecture** | Tucked editorial collage: bottom-left stacked display type, a script accent word sliding behind the cutout's shoulder, portrait anchored bottom-right, hairline frame and coordinate threads threaded through both. It is deliberately **not** the banned left-text / right-image split: the type and the human overlap in z-space (threads 1 < type 2 < portrait 3) and the frame crosses behind both |
| **Reference direction** | The editorial outlined-cutout collage from the supplied reference frames: a sticker-contour human cutout, bold tight uppercase grotesque caps tucked beside the shoulder, one calligraphic italic accent word, a hairline gold tracking frame with crop marks, dotted threads, node dots and tiny `x: … y: …` coordinate labels |
| **Colour story** | Deep Forest Slate `#0B1F1B` (60%) · Warm Bone `#F3F0E6` (30%) · Champagne Gold `#D4AF37` (10%) |
| **Type** | **Archivo** variable 100–900 (tight uppercase caps, UI, body) · **Instrument Serif** 400 + italic (script accent words, talk titles, pull lines) · **IBM Plex Mono** 400/500 (coordinates, indices, labels, status). All self-hosted as WOFF2 data URIs in `app/fonts.css` |
| **Size** | One static route. Page chunk 44.4 kB raw / 12.7 kB gzip; first-load JS 113 kB gzip across the five modern-browser chunks (151.6 kB gzip with polyfills, Next reports 116 kB first load). CSS 172.5 kB raw / 113.5 kB gzip, most of it the inlined fonts. Export folder 1.3 MB; deployed payload 18 files / 1,520,722 text chars including the inlined cutout |
| **Content** | All names, clients, stages, dates, quotes and statistics are fictional demo copy written for this template |
| **Anti-slop contract** | Above the fold there are exactly six things: wordmark, `MENU`, outlined portrait, tucked display type (script + 3 caps lines + one role line), hairline tracking threads, and one scroll cue. Zero floating cards, zero pill buttons, zero KPI counters, zero crowded HUDs |

---

## 2. Signature experience

### 2.1 Above the fold: radical restraint

At 1440×900 the first viewport contains:

1. Wordmark `Nadia Lind.` top-left, Instrument Serif 27 px, gold full stop.
2. `MENU` top-right, IBM Plex Mono 11 px, letter-spacing 0.24em, with a short gold rule that widens on hover and an underline that scales in.
3. The outlined portrait: 606 × 819 px, anchored to the bottom edge at x 756 to 1362, a crisp 3 px bone sticker contour and a soft drop shadow.
4. Tucked display type: `Clarity` in Instrument Serif italic gold, 132 px, sliding +35 px behind the braid; `BUILDS / WHAT / LASTS` in Archivo 900 uppercase, 161 px, line-height 0.80, letter-spacing -0.04em; one quiet mono role line `KEYNOTE SPEAKER & BRAND STRATEGIST` underneath.
5. The hairline tracking system: a 1 px gold frame (352,126 to 1360,810) with corner crop marks and edge registration ticks, three dotted bone threads, six node dots (two hollow), two pulsing rings, a crosshair, and five 10 px mono coordinate labels (`x: 356 y: 300`, `x: 764 y: 244`, `x: 444 y: 810`, `x: 684 y: 868`, `x: 1236 y: 148`).
6. One scroll cue: `SCROLL` + 54 px hairline + traveling gold dot, bottom-left on desktop; a vertical version tucked in the left margin on narrow phones.

The hero is `100svh` tall (min 600 px on ≤900 px widths, 540 px otherwise) and `overflow: hidden`, so nothing from the next section leaks into the first viewport and the portrait's 26 px bleed on phones never becomes document overflow.

### 2.2 The outlined cutout

- **Source**: Pexels photo 36819478, "Confident Businesswoman Posing in Black Suit" by Speak Media Uganda, Pexels License (free to use, no attribution required). Downloaded at 2400×3389.
  `https://www.pexels.com/photo/confident-businesswoman-posing-in-black-suit-36819478/`
- **Segmentation**: `rembg` 2.0.92 with the `u2net_human_seg` model, run on the full-resolution photo, then a soft alpha threshold, largest-connected-component keep, and a 1.6 px Gaussian silhouette smoothing pass.
- **Grade**: desaturated to 74%, red channel ×1.03, green ×0.985, blue ×0.925, gentle 1.05 S-curve, shadows lifted by 3%, highlights pulled 16% toward Warm Bone. The cold blue turtleneck reads as warm bone and the blazer stays ink-dark against the forest background.
- **Crop**: head-to-below-the-crossed-arms bust, cut flat at the bottom (230,255 to 2052,2679 in source pixels), resized to 902×1200, trimmed to 888×1200.
- **Contour**: a distance-transform ring of radius 6 px at 1200 px export height, filled `#F3F0E6`, composited under the antialiased portrait. Displayed at 819 px tall on desktop that lands at about 3.3 CSS px; at 437 px on a 390 px phone it reads about 2.2 CSS px. Every scanned edge row (20%, 34%, 50%, 70% height) measures the first opaque pixel as (243, 240, 230), the exact bone value.
- **Export**: transparent WebP, quality 88, method 6, 118.8 kB. Alpha audit: four corners alpha 0, centre alpha 255, opaque 62.1%, transparent 37.8%, semi-transparent edge pixels 0.15% (crisp, not feathered).
- **Hosting**: the CodeSandbox Define API stores text only, so the WebP is inlined as a `data:image/webp;base64,…` URI (162,235 chars) into `index.html` and the client page chunk at deploy time. Locally it is served from `public/nadia-lind-cutout.webp`.

### 2.3 Tucked typography layering

The hero uses three z-layers: `.hero__threads` (1), `.hero__type` (2), `.hero__portrait` (3), with the top bar at 6 and the scroll cue at 5.

- Desktop: the script word starts at x 467 and ends at 793, while the portrait's braid edge sits at about 800 at that height, so the final `y` tail slips behind the hair. The three caps lines end at 793 and ride just short of the shoulder.
- `BUILDS` spans 86 to ~716 px; the portrait covers the frame's right edge and part of the script, so the collage reads as one composition rather than three blocks.
- Phone (390×844): the type block sits at the top (script 49 px, caps 56 px, all ends by y 284), the portrait starts at y 407 and fills to the bottom, so nothing important is ever hidden behind the cutout.
- Short landscape (844×390): the type block compresses to 39 px script + 49 px caps at bottom-left, the portrait is 254×343 at right, and a stacked composition is kept rather than forcing an overlap.

### 2.4 Hairline tracking threads that answer the pointer

The `HairlineThreads` SVG uses a 1440×900 viewBox. Four groups carry `data-depth` values (1, 2.2, 2.6, 3.2). `Hero.jsx` attaches a `pointermove` listener on fine pointers only and lerps towards a target offset (0.085 per frame), translating each layer by `x · 7 · depth` and `y · 4.6 · depth`, which tops out at about ±11 px on the labels.

- Dotted threads (`stroke-dasharray: 1 6`) and node dots drift further than the frame, so the frame looks anchored while the threads feel loose.
- Two node rings pulse on a 3.8 s loop with a 1.9 s stagger.
- On coarse pointers, and under `prefers-reduced-motion`, the effect never attaches: transforms stay empty strings and the static composition remains.
- On viewports ≤720 px in portrait orientation the SVG switches `preserveAspectRatio` to `xMinYMid slice` so the frame's left edge, its crop marks and its two node dots stay visible instead of cropping to the middle; the coordinate labels are hidden below 560 px where they would be unreadable.

### 2.5 Below the fold, still restrained

Every section repeats the hero's type system: a mono kicker with a gold rule, an Instrument Serif italic phrase tucked over an Archivo 900 uppercase headline, a short note on the right, then content separated by 1 px hairlines. No cards, no rounded boxes, no shadows except the portrait.

| Section | Content | Interaction |
|---|---|---|
| `01 Practice` | Lead line in serif 66 px, three paragraphs, four fact rows (based in, languages, speaking since, formats) | Scroll reveal only |
| `02 Talks & keynotes` | Six talk rows: index, serif title, one-line blurb, format / minutes / category, plus sign | Click opens the talk sheet |
| `03 Calendar` | Six confirmed 2027 dates: day, month + year + weekday, event, city + country code, format + talk, status square | `Invite Nadia to speak` opens the inquiry |
| `04 Clients & stages` | Eight fictional client wordmarks set in five type styles, in a hairline 4×2 grid (2×4 on mobile) | Wordmark warms to gold and lifts 3 px on hover |
| `05 Press kit` | Page bio, four fact rows, one client quote, `Open press kit` + press email | Opens the press kit sheet |
| Inquire band | `Have a room in mind?` in 108 px serif with a gold italic phrase, CTA, email | Opens the inquiry dialog |
| Footer | Wordmark, role, base, section nav, speaking-inquiry button, two emails, bureau line, copyright, back-to-top | Anchor links, mail links, inquiry dialog |

### 2.6 Click-to-open sheets

All overlays are native `<dialog>` elements opened with `showModal()`.

- **Talk sheet** (right-side sheet above 720 px, bottom sheet at and below 720 px): `Talk 01 / 06`, serif title, meta line, abstract, Details grid (Format, Length, Audience, Travel), numbered takeaways, Stage rider paragraph, `Request this talk` and `Back to talks`. The `Request this talk` button closes the sheet, opens the inquiry dialog 40 ms later and preselects the talk in `Talk of interest`.
- **Press kit sheet** (same sheet chrome): One line, Short bio (50 words), Long bio (150 words) each with a `Copy` button that flips to `Copied` for 2.4 s and announces `Copied to clipboard.` in a polite live region; Fast facts (6 rows); Past stages (6 lines); Photography note; `Email the press office` and `Back to the site`.
- **Menu overlay** (full viewport): 01 Practice, 02 Talks & keynotes, 03 Calendar, 04 Clients, 05 Press kit, 06 Speaking inquiry, each as a serif link with a mono index; hover indents 14 px and turns italic gold. Clicking a section link closes the overlay, waits 70 ms for the scroll lock to release, scrolls smoothly (instantly under reduced motion), focuses the target section, and clears the pending navigation. `Speaking inquiry` closes the menu and opens the inquiry dialog.
- **Speaking inquiry dialog** (centred modal, bottom sheet on phones, `height: fit-content` so the success state shrinks back): see below.

`useModalDialog(open, onClose)` owns the wiring: `showModal()` on open, scroll lock via `html.has-modal`, Escape handled through the `cancel` event so React state stays in sync, backdrop pointerdown closing when the click lands outside the dialog box, a Tab / Shift+Tab wrap so focus can never escape to browser chrome, and focus restoration to the trigger on close. Dialogs render their content only while open, so a closed dialog is empty and cheap.

### 2.7 Validated speaking inquiry form

Fields: Full name, Email, Organisation, Event name, Format (select), Event date (date picker, optional, min today), City or timezone, Budget range (select, optional, € bands), Talk of interest (select of all six talks, optional), Message.

- Five required fields: Full name, Email, Event name, Format, Message.
- Validation on submit: name ≥ 2 chars; email against `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`; event ≥ 2 chars; format chosen; if a date is given it must parse and not be in the past; message ≥ 20 chars.
- Each error renders under its field with `role="alert"`, `aria-invalid="true"` and `aria-describedby`, and the field wrapper gets `.is-invalid` (warm coral `#F0967A` underline + shadow). Focus jumps to the first invalid field.
- A valid submit shows a success panel that echoes the name, email, event and chosen talk, focuses the heading (`tabindex="-1"`), and carries the line `Template demo: nothing was sent or stored.`
- Reopening resets values, errors and the talk selection. `Cancel`, `Close`, Escape and backdrop click all dismiss.
- The name field receives focus 70 ms after opening, once `showModal()` has placed the dialog.

### 2.8 Copy discipline

Every visible sentence was written against the Humanizer rules: no em or en dashes in page copy, no "not X but Y" contrasts, no forced triads, no one-line closer paragraphs, no bold-label lists, no stock AI vocabulary, sentence-case headings. Facts are specific and plausible (nine years in-house, practice since 2018, eleven countries, forty workshop teams), so the page reads like a working speaker's site rather than a placeholder.

---

## 3. Colour system (60-30-10)

| Token | Hex / value | Role | Notes |
|---|---|---|---|
| `--forest` | `#0B1F1B` | 60% base: page canvas, hero, menu, footer depth | Deep Forest Slate |
| `--forest-2` | `#0D241F` | Sheets & inquiry dialog surface | bone contrast 14.29:1 |
| `--forest-3` | `#10302A` | Radial hero highlight stop | |
| `--bone` | `#F3F0E6` | 30%: display type, contour, body headings | 15.02:1 on forest; 15.97:1 on footer `#091815` |
| `--gold` | `#D4AF37` | 10%: script words, hairlines, indices, status squares, hovers | 8.15:1 on forest; 7.75:1 on forest-2 |
| `--bone-72` | bone @ 72% | Secondary paragraphs | blended `#B2B5AD`, 8.24:1 |
| `--bone-50` | bone @ 50% | Meta lines, captions | blended `#7F8880`, 4.68:1 (AA for normal text) |
| `--bone-32` | bone @ 32% | Decorative threads, placeholders | not used for essential copy |
| `--line` | bone @ 13% | Hairline row dividers, section tops | |
| `--line-strong` | bone @ 28% | Input underlines, inactive button borders | |
| `--line-gold` | gold @ 34% | Sheet edge, inquiry border | |
| `--danger` | `#F0967A` | Validation messages & invalid underline | 7.25:1 on forest-2 |

Warm off-white and terracotta are avoided as a palette family: the base is a cool-leaning deep green slate, the accent is metallic gold rather than terracotta, and the only warm coral appears inside form errors.

---

## 4. Typography

| Family | Source file | Weight / style | Used for | Raw WOFF2 |
|---|---|---|---|---|
| Archivo | `nadia-work/fonts/archivo-var.woff2` | variable 100–900, normal | Hero caps (900), section caps (900), client wordmarks (500–900), body copy, form inputs | 34,928 B |
| Instrument Serif | `instrument-serif-regular.woff2` / `instrument-serif-italic.woff2` | 400 normal / italic | Script accents (`Clarity`, `On stage`, `In the press`…), talk titles, lead and quote lines, wordmark, day numerals | 21,032 / 22,128 B |
| IBM Plex Mono | `IBMPlexMono-400.woff2` / `IBMPlexMono-500.woff2` | 400 / 500 | Kickers, coordinates, indices, meta, status labels, buttons | 14,648 / 14,904 B |

All five faces are embedded as base64 WOFF2 inside `app/fonts.css` (141.4 kB total, built by `nadia-work/build_fonts.py`). `font-display: block` plus data-URI delivery means text paints once, in the final face, with no swap shift. There are no Google Fonts or CDN requests at runtime.

Scale highlights: hero caps `clamp(68px, 11.2vw, 176px)` desktop, `clamp(48px, 14.4vw, 108px)` ≤900 px, `min(8.2vw, 12.6svh)` short landscape; hero script `clamp(64px, 9.2vw, 148px)` desktop, `clamp(46px, 12.6vw, 92px)` ≤900 px; section caps `clamp(36px, 5.1vw, 80px)`; lead `clamp(32px, 4.4vw, 66px)`; talk titles `clamp(24px, 2.5vw, 38px)`; kickers 11 px mono at 0.22em tracking.

---

## 5. Hero composition numbers (measured on the final build)

| Element | 1440×900 | 390×844 | 844×390 |
|---|---|---|---|
| Script word box (x, y, w, h) | 467, 259, 327, 109 | 117, 114, 250, 40 | 177, 205, 120, 32 |
| Caps block box | 86, 352, 707, 387 | 23, 149, 343, 135 | 51, 234, 247, 118 |
| Portrait box | 756, 81, 606, 819 (bottom 900) | 93, 407, 323, 437 (right 416, clipped 26 px) | 539, 47, 254, 343 |
| Scroll cue box | 86, 837, 118, 32 | 12, 715, 24, 113 (vertical) | 376, 348, 93, 32 |
| Hero height | 900 | 844 | 390 |
| Document height | 6,686 px | 8,279 px | 6,306 px |

Frame: viewBox 1440×900, rect at 352,126, 1008×684; crop marks 16 px; labels IBM Plex Mono 10 px at 0.06em.

---

## 6. File map & data flow

```
templates/nadia-lind-speaker-nextjs/
├─ app/
│  ├─ layout.js                 metadata, viewport, favicon data URI, skip link, JS flag; NO manual <head> (see §10)
│  ├─ page.js                   renders <Site />
│  ├─ fonts.css                 self-hosted WOFF2 data URIs (generated by nadia-work/build_fonts.py)
│  ├─ lib/
│  │  ├─ data.js                all copy: SITE, NAV, HERO, PRACTICE, TALKS (6), CALENDAR (6), CLIENTS (8), PRESS, INQUIRY, FOOTER
│  │  └─ clipboard.js           navigator.clipboard with textarea/execCommand fallback
│  ├─ components/
│  │  ├─ Site.jsx               'use client' root: state for menu, talk, press, inquiry, pending nav; scroll reveal observer
│  │  ├─ Hero.jsx               top bar, tucked title, portrait, scroll cue, pointer parallax
│  │  ├─ HairlineThreads.jsx    SVG frame, threads, nodes, labels; xMinYMid crop on tall phones
│  │  ├─ SectionHead.jsx        kicker + script/caps heading + note
│  │  ├─ Practice.jsx           lead, 3 paragraphs, 4 facts
│  │  ├─ Talks.jsx              talks list, 6 rows
│  │  ├─ TalkDialog.jsx         talk sheet: abstract, details, takeaways, rider, Request this talk
│  │  ├─ Calendar.jsx           2027 dates list + invite link
│  │  ├─ Clients.jsx            wordmark grid
│  │  ├─ Press.jsx              bio, facts, quote, CTA
│  │  ├─ PressDialog.jsx        press kit sheet with 3 copy blocks + fast facts + stages
│  │  ├─ InquiryDialog.jsx      validated speaking inquiry + success panel
│  │  ├─ MenuDialog.jsx         full-screen menu overlay
│  │  ├─ Inquire.jsx            closing CTA band
│  │  ├─ SiteFooter.jsx         footer
│  │  ├─ MailLink.jsx           email anchors wrapped in Cloudflare <!--email_off--> comments (see §10)
│  │  ├─ useModalDialog.js      <dialog> open/close, Escape, backdrop, Tab wrap, scroll lock
│  │  └─ useReducedMotion.js    matchMedia hook
│  └─ styles/
│     ├─ base.css               tokens, reset, buttons, kicker, shared layout, reveal rules, reduced-motion
│     ├─ hero.css               hero background, grain, threads, portrait, type, top bar, scroll cue, breakpoints
│     ├─ sections.css           practice, talks, calendar, clients, press, inquire, footer + responsive
│     └─ dialogs.css             sheets, press kit, menu overlay, inquiry dialog + responsive
├─ public/nadia-lind-cutout.webp   transparent outlined cutout (888×1200, 118.8 kB)
├─ next.config.mjs              output: 'export', trailingSlash: true, images.unoptimized
├─ package.json / package-lock.json   next 15.5.31, react 19.1.1, react-dom 19.1.1
├─ sandbox.config.json          {"template": "static"}
└─ README.md
```

Working files (outside the template, kept in the workspace): `nadia-work/` holds the Pexels source, candidates, the rembg cutout pipeline (`cutout.py`), the alpha master and previews, and `build_fonts.py`. `nadia-verify/` holds `verify.mjs`, `deploy.py`, `deliver-shots.mjs`, the per-viewport JSON reports and the raw screenshots.

State flow is deliberately flat: `Site.jsx` owns `menuOpen`, `talkId`, `pressOpen`, `inquiry` (`{ talkId?, source, at } | null`) and `pendingNav`. Dialogs receive `open` and an `onClose` callback; `openInquiry` closes every other overlay first and sets the inquiry 40 ms later so focus restoration from the previous dialog cannot steal focus from the inquiry's name field.

---

## 7. Responsive behaviour

| Breakpoint | What changes |
|---|---|
| `> 1100 px` | Full desktop composition; talk row meta on one line with dot separators; 5-column calendar row (176 / 1.25fr / 0.62fr / 1.05fr / 142 px) |
| `≤ 1100 px` | Hero script margin pulls in slightly |
| `≤ 1080 px` | Talk rows collapse to index / title / plus, meta wraps under the title without separator dots; calendar date column narrows to 172 px |
| `≤ 960 px` | Section heads stack: heading above the note |
| `≤ 900 px` | Phone/tablet hero: type block moves to top (`clamp(92px, 13.5svh, 128px)`), portrait height `min(59svh, 112vw, calc(100svh - 318px))` so short phones (375×667) never collide with the role line |
| `≤ 860 px` | Practice, press, footer collapse to one column (footer keeps two until 560); calendar becomes a two-column date gutter layout with weekday hidden; clients become 2 columns; inquire stacks |
| `≤ 720 px` | Side sheets become bottom sheets (`max-height: 90dvh`, slide-up animation); inquiry dialog docks to the bottom; inquiry form becomes one column; sheet Details grid single column |
| `≤ 560 px` | Scroll cue rotates to a vertical left-margin mark; coordinate labels hidden; talk list and calendar bleed 10 px to the edges; press facts and footer single column |
| `orientation: landscape and max-height: 520 px` | Compact hero (script 39 px, caps `min(8.2vw, 12.6svh)`, portrait 88svh, scroll cue centred bottom); menu links tighten to 30 px with 7 px padding |
| `prefers-reduced-motion: reduce` | Smooth scroll off, every animation and transition clamped to 0.001 ms, reveal elements forced visible (opacity 1, no transform), pointer parallax never attaches, pulse and scroll-dot freeze |

No section uses horizontal scrolling; the only element wider than its container is the hero portrait's intentional 26 px right bleed, clipped by the hero's `overflow: hidden`. Document-level horizontal overflow is 0 px at every tested viewport and after every interaction.

---

## 8. Accessibility

- `lang="en"`, one `<h1>` with `aria-label="Clarity builds what lasts"` while the styled spans are `aria-hidden`, section `h2`s, dialog titles wired via `aria-labelledby`.
- Skip link `Skip to content` appears on first Tab.
- Every control is a real `<button>` or `<a>`; talk rows are buttons with `aria-haspopup="dialog"` and a descriptive `aria-label` (title, format, minutes, "Open abstract and stage rider").
- Native modal `<dialog>` gives inert background and Escape handling; `useModalDialog` adds the Tab wrap, backdrop click, scroll lock and focus return. The talk, press and menu dialogs return focus to their trigger on close; the inquiry focuses the name field on open.
- Visible `:focus-visible` outline: 1 px gold with 4 px offset; form fields show a gold underline + 1 px shadow on focus.
- Form: every field has a `<label for>`, required fields marked with a decorative asterisk (`aria-hidden`), errors use `role="alert"` and `aria-describedby`, invalid fields set `aria-invalid="true"`, and the success heading receives focus.
- Copy buttons announce results through `role="status" aria-live="polite"`.
- Motion: all pointer effects and continuous animation are removed under `prefers-reduced-motion` (verified in the reduced run). Content stays visible without JavaScript (reveal hiding is gated behind `html.js`, which the inline flag adds).
- Contrast, measured: bone on forest 15.02:1, gold on forest 8.15:1, bone-72 8.24:1, bone-50 4.68:1, error coral on forest-2 7.25:1. Decorative threads and placeholders use lower contrast by design and carry no essential meaning.
- Touch targets: menu button 77×44, talk rows 100–150 px tall, primary buttons ≥ 46 px, dialog close buttons ≥ 44 px, copy buttons 40 px. Inline text links rely on surrounding sentence context.

---

## 9. Motion inventory

| Motion | Implementation | Reduced motion |
|---|---|---|
| Scroll reveal | `IntersectionObserver` adds `.is-in`; elements transition opacity 0→1 and translateY 16 px→0 over 0.9 s with 40–45 ms stagger via `--d` | All reveal targets forced visible; observer short-circuits |
| Hairline pointer parallax | rAF lerp on four `data-depth` groups, max ±11 px | Not attached; transforms stay empty |
| Node pulse rings | CSS `thPulse` 3.8 s scale 0.5→3.4 + fade, staggered 1.9 s | Animation duration clamped to 0.001 ms |
| Scroll cue dot | 2.8 s horizontal travel 49 px (vertical 37 px; landscape 35 px) | Clamped; dot rests at origin |
| Hover deltas | Menu rule widens + underline scales; talk title shifts 10 px and turns gold, plus rotates 90°, gold inset bar; calendar row inset bar; client wordmark gold + 3 px lift; button fills bone/gold; link colour | Transitions clamped to near-zero; states still apply |
| Dialog entrance | `sheetIn` 0.48 s (x 28 px), `sheetUp` 0.42 s (y 26 px), `modalIn` 0.42 s, `menuIn` 0.4 s fade | Clamped |
| Close × glyph | Rotates 90° on hover of close button | Clamped |

---

## 10. Performance, hosting & platform notes

- **Build**: `npx next build` with `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true` writes a single route into `out/` (`index.html`, `_next/static/**`, `404.html`, `index.txt`, `nadia-lind-cutout.webp`). Export size 1.3 MB.
- **Deploy**: `nadia-verify/deploy.py` collects `index.html` and every `.js`/`.css` under `_next/static` into the CodeSandbox Define API payload, adds `sandbox.config.json` `{"template":"static"}`, and replaces every occurrence of `/nadia-lind-cutout.webp` with the base64 data URI (one in `index.html`, one in the page chunk). Final payload: 18 files, 1,520,722 chars. No route flattening is needed because there is one page. Deployed sandbox: `fn38rc`.
- **Self-hosted everything**: fonts are data URIs inside the CSS bundle; the cutout is inlined at deploy time; the favicon is an inline SVG data URI. The app makes zero external-origin requests at runtime.
- **Zero layout shift by construction**: hero portrait has explicit width/height (888×1200), every section reserves its own space, reveals use only opacity and transform, fonts are `font-display: block` data URIs. Measured CLS: 0 on desktop, 0.0002 on mobile and landscape, 0.0001 under reduced motion.
- **Two host quirks that were solved, and why they matter to anyone forking this**:
  1. **CodeSandbox injects scripts and whitespace into `<head>`.** A manual `<head>` element in the App Router root layout makes React 19 hydrate those injected nodes and throw a recoverable hydration error (`Minified React error #418`). `layout.js` therefore renders only `<html><body>…</body></html>`; metadata, favicon and fonts are handled by Next's metadata API and the CSS bundle. This was verified by locally reproducing the injected DOM before and after the fix.
  2. **Cloudflare Email Address Obfuscation rewrites `mailto:` anchors on `csb.app`.** The rewritten markup (`/cdn-cgi/l/email-protection#…` plus a `<span class="__cf_email__">`) is a different DOM from React's props, again causing a hydration mismatch. Every email link is rendered through `MailLink.jsx`, which wraps the anchor in `<!--email_off--> … <!--email_on-->` comments. Cloudflare strips the comments and leaves the address untouched, so the live HTML matches the build exactly. On any other host the comments are simply inert.
  3. The CodeSandbox "Yes, proceed to preview" gate and its phishing-check console messages are host UI, not part of the app. The verification harness passes the gate, filters those host-origin messages, hides the `sb__open-sandbox` banner iframe, and resets its request/error logs after the gate so only the sandbox document is measured.

---

## 11. Verification summary

Harness: `nadia-verify/verify.mjs` (Playwright, Chromium headless), run locally against `http://127.0.0.1:4431` and live against `https://fn38rc.csb.app` at four profiles: desktop 1440×900, mobile 390×844 (touch), landscape 844×390 (touch), reduced motion 1440×900 (`prefers-reduced-motion: reduce`).

| Run | Checks passed | Failed | CLS | Overflow | Console / page errors | External requests |
|---|---|---|---|---|---|---|
| Local · desktop 1440×900 | 140 / 140 | 0 | 0 | 0 px | 0 | 0 |
| Local · mobile 390×844 | 134 / 134 | 0 | 0.0002 | 0 px | 0 | 0 |
| Local · landscape 844×390 | 134 / 134 | 0 | 0.0002 | 0 px | 0 | 0 |
| Local · reduced motion | 141 / 141 | 0 | 0.0001 | 0 px | 0 | 0 |
| Live · desktop 1440×900 | 140 / 140 | 0 | 0 | 0 px | 0 | 0 |
| Live · mobile 390×844 | 134 / 134 | 0 | 0.0002 | 0 px | 0 | 0 |
| Live · landscape 844×390 | 134 / 134 | 0 | 0.0002 | 0 px | 0 | 0 |
| Live · reduced motion | 141 / 141 | 0 | 0.0001 | 0 px | 0 | 0 |
| **Total** | **1,098** | **0** | max 0.0002 | 0 px | 0 | 0 |

What the 134–141 checks per viewport cover:

- **Above the fold**: title, description, lang; hero fills the first viewport exactly and nothing from the next section is visible; wordmark top-left; `MENU` top-right (≥44 px tall); h1 accessible name; `Clarity` and `BUILDS WHAT LASTS` copy; role line inside viewport; exactly one scroll cue inside the viewport; exactly 1 button and 2 links inside the hero; zero card/pill/badge/chip/KPI/stat/counter elements; hero copy under 320 characters.
- **Cutout**: image complete at 888×1200, WebP or data URI source, alt text, anchored to the bottom edge, sized ≥72% viewport height on desktop / ≥50% on smaller screens, z-index above the type, tucked relationship between script and portrait. Canvas pixel audit: all four corners alpha 0, centre alpha 255, transparent 37.8%, opaque 62.1%, semi-transparent < 2%, bone contour found on four scanned edge rows.
- **Threads**: SVG present, frame rect, ≥4 depth layers, ≥3 dotted threads, ≥6 node dots, 5 coordinate labels (hidden only ≤560 px), SVG fills the hero, crop switches to `xMinYMid` on tall phones, pointer movement produces non-zero transforms on ≥3 layers (desktop), reduced motion leaves transforms empty.
- **Motion & fonts**: self-hosted fonts report loaded (Archivo 900, Instrument Serif italic, IBM Plex Mono 400); scroll dot animates normally and is clamped under reduced motion; pulse clamped under reduced motion; below-fold rows start hidden normally and are forced visible under reduced motion; scroll reveal reaches opacity 1 after scrolling.
- **Talks**: 6 rows, titles/meta, row height, open via click and via Enter, dialog visible, scroll lock, title/abstract/duration/rider/details/takeaways present, right-docked sheet on desktop & landscape, bottom sheet on phones, no inner horizontal overflow, scrollable to `Request this talk`, aria-labelledby resolves, Tab trap holds for 10 Tabs, Escape closes and returns focus to the row, close button closes, backdrop click closes, `Request this talk` opens the inquiry with the talk preselected and focuses Full name.
- **Calendar, clients, press**: 6 dated rows with statuses and no date/title collision, 8 unique client wordmarks, press sheet content, clipboard write verified against the short bio text, status line and `Copied` flip, Escape close.
- **Inquiry**: dialog fits viewport, no inner overflow, empty submit shows 5 errors (5 alerts, 5 aria-invalid, focus on name), bad email error, past date error, valid submit success panel echoing name/email/event, success heading focused, success dialog shrinks to content, close and reset on reopen, Cancel closes.
- **Menu & footer**: full-viewport overlay, 6 links, last link reachable by scroll on short viewports, Escape closes with focus back on MENU, link closes the overlay, scrolls to the section (within 6 px) and focuses it, inquiry link opens the inquiry, footer inquiry button opens it.
- **Hover deltas** (fine pointers): MENU underline transform, talk title translate, plus rotate, client colour, button background, inline link colour — each measured before and after hover.
- **End state**: no section overflow (clipped hero bleed noted), document overflow 0 px, console/page errors 0, external requests 0, CLS < 0.05, primary tap targets ≥ 24 px minimum height.

Raw reports: `nadia-verify/verify-{desktop,mobile,landscape,reduced}{,-live}.json`.

---

## 12. Customising

1. **Copy & data**: everything editable lives in `app/lib/data.js` (site identity, nav, hero words and coordinate labels, practice copy, talks, calendar, clients, press kit, inquiry options, footer). No copy is hard-coded in components other than section kickers and dialog labels.
2. **Palette**: change the custom properties at the top of `app/styles/base.css` (`--forest*`, `--bone*`, `--gold*`, `--line*`, `--danger`). The hero also has two literal values in `app/styles/hero.css`: the radial highlight `#113029` / `#0c221e` gradient and the inline SVG noise grain.
3. **Portrait**: replace `public/nadia-lind-cutout.webp` with any transparent 2:3-ish bust cutout. The pipeline used here is reproducible: `rembg` (`u2net_human_seg`) on the source photo, desaturate and warm-grade, crop to a flat-bottomed bust, bake a bone ring of about 6 px at 1200 px export height with a distance transform, export WebP quality 88. Keep the width/height attributes in `Hero.jsx` in sync with the new file.
4. **Hero word**: change `HERO.script` and `HERO.caps` in `data.js`; tune `.hero__script { margin-left }` and the caps sizes in `hero.css` if the new script word is much wider or narrower. Keep `aria-label` on the h1 in `Hero.jsx` in step with the words.
5. **Threads**: coordinates live in `HairlineThreads.jsx` (SVG paths and node rects) and the label strings in `HERO.coords`. All strokes use `vector-effect: non-scaling-stroke`, so widths stay 1 px at any viewport.
6. **Fonts**: drop new WOFF2 files into `nadia-work/fonts/`, edit the `SRC` list in `nadia-work/build_fonts.py`, run it, rebuild.
7. **Calendar / talks**: add objects to `TALKS` or `CALENDAR` in `data.js`; layouts are data-driven and grid/flex based. Update `TALK of interest` automatically from `TALKS`.
8. **Inquiry form**: field list, validation rules and the success copy live in `InquiryDialog.jsx` (`EMPTY`, `ORDER`, `validate`) and `INQUIRY` in `data.js`.
9. **Deploy to csb.app**: run `python3 nadia-verify/deploy.py` after `npx next build`; it writes the new sandbox id, live URL and editor URL to `nadia-verify/deploy.json`. Adjust `ROOT` / `OUT` paths at the top of the script for other checkouts.

---

## 13. Search keywords & typo aliases (for template search)

Use any of these terms to find this template. Spellings include common typos on purpose.

**Names and persona**: Nadia Lind, Nadia, Lind, nadialind, Nadia Lind portfolio, Nadia Lind keynote, Nadia Lind speaker, Nadia Lind site, Nadia Lind template, nadai lind, ndia lind, nadia lindd, nadialnd, nadia lynd, nadia linn, nadia speaker template.

**Profession / archetype**: keynote speaker portfolio, keynote speaker website, keynote speaker template, key note speaker, keynote speeker, keynot speaker, keynoet speaker, keyntoe speaker, keynote spekar, keynote speecher, keynoter, public speaker portfolio, public speaking website, conference speaker website, event speaker template, motivational speaker website, motivational speaker portfolio, professional speaker site, professional speaker portfolio, leadership speaker, speaker bio website, speaker press kit, speaker booking site, brand strategist portfolio, brand strategist website, brand stratagist, brand stratagy, brand strategy consultant, brand consultant portfolio, brand consultant website, thought leader portfolio, author speaker website, executive coach website, consultant portfolio, business portfolio, professional portfolio, personal portfolio, personal website, personal site, speaking portfolio, speaker profile, conference speaker, keynote portfolio, speaking agency page, speaker one sheet, speaker media kit.

**Hero & visual signature**: outlined cutout, outlined cutout hero, cutout portrait, cut out portrait, sticker outline portrait, sticker contour, white contour portrait, white outline portrait, bone contour, warm bone outline, human cutout hero, cutout against dark background, editorial cutout collage, editorial outlined collage, tucked typography, type behind shoulder, type on human, script word behind portrait, script over caps, italic serif accent word, bold tight uppercase caps, condensed grotesque caps, grotesque caps, hairline tracking frame, tracking frame, crop marks, registration marks, tracking threads, coordinate labels, node dots, x y coordinate labels, dotted threads, letterbox frame, gold hairline frame, scroll cue, editorial poster hero, magazine cover hero, cutout collage hero, cutting outline hero, cuttout, cutoutt, outlinne, outlne, silloette, silhouette outline, portriat cutout, portait cutout, porrtrait.

**Colour & era**: deep forest slate, deep forest green, forest green and gold, dark green and champagne gold, champagne gold, warm bone, bone white, gold accent, luxury dark green, premium dark green, scandi editorial, Nordic editorial, modern editorial, contemporary editorial, minimal editorial, ultra minimal, ultra-minmal, radical restraint, dark minimal portfolio, muted luxury, quiet luxury, forest slate 0B1F1B, 0b1f1b, D4AF37, d4af37, F3F0E6, f3f0e6, warm editorial portrait grade, desaturated portrait, forestgol, forrest gold, forest gold, goldd, forestt, campagine gold, shampane gold, champaign gold.

**Sections & features**: talks and keynotes index, talks index, keynote abstracts, talk abstract sheet, stage rider, speaker rider, upcoming speaking calendar, speaking calendar template, 2027 speaker calendar, events calendar, client wordmarks, wordmark strip, logo strip, client logos, typographic wordmarks, press kit sheet, speaker press kit, short bio, long bio, copy bio button, fast facts, past stages, press office, speaking inquiry form, speaking enquiry form, speaker inquiry form, booking inquiry form, speaking request form, validated form, dialog form, native dialog, click to open sheet, side sheet, bottom sheet, full screen menu, menu overlay, editorial menu, speaking inquirey, speakng inquiry, enquiry form, enquery, inquirey, inquery, press kit template, pres kit, presskit, talkes index, calender template, claendar, event calender, client strip.

**Stack & delivery**: Next.js 15, Next.js 15 App Router, Next.js static export, React 19, output export, static site, single page site, one page template, self-hosted fonts, WOFF2 data URI, zero CDN, no external requests, CodeSandbox define API, csb.app, codesandbox template, Next.js portfolio template, react portfolio template, react speaker template, next speaker template, nextjs portfolio, landing page template, one page portfolio, static HTML export, tailwind-free CSS, hand-written CSS, CSS custom properties, prefers-reduced-motion, reduced motion, accessible portfolio, WCAG, CLS, zero layout shift, Playwright verification, portfolio template, website template, speaker website template, speeking website, speker template, portfoloi, portfoilo, portfolia, portfolo, portfoli, templat, tempalte, tempate, websight, websit, website desighn.

**Use-case phrases**: keynote speaker portfolio template dark, editorial speaker website template, brand strategist portfolio template, speaker site with press kit, speaker site with inquiry form, speaker site with talk abstracts, speaker site with speaking calendar, outlined portrait hero template, forest gold portfolio template, deep green gold speaker site, editorial cutout portfolio template, minimal speaker portfolio template, premium speaker website template.

---

## 14. Credits & licences

- **Portrait**: Pexels photo 36819478, "Confident Businesswoman Posing in Black Suit" by Speak Media Uganda, used under the Pexels License (free to use, no attribution required). Source: `https://www.pexels.com/photo/confident-businesswoman-posing-in-black-suit-36819478/`. Background removed locally with `rembg` 2.0.92 (`u2net_human_seg`), graded and outlined in `nadia-work/cutout.py`.
- **Fonts**: Archivo (SIL Open Font License 1.1), Instrument Serif (SIL Open Font License 1.1), IBM Plex Mono (SIL Open Font License 1.1). Subset WOFF2 files embedded as data URIs.
- **Copy, names, clients, events, quotes, statistics**: original fictional demo content written for this template (Humanizer-passed). No real organisation is referenced.
- **Code**: original template code for `templates/nadia-lind-speaker-nextjs/`. No third-party runtime libraries beyond Next.js and React.
- **References**: composition follows the editorial outlined-cutout collage brief and the two supplied reference frames; every word, name, colour value and line of code is original.

---

## 15. Changelog

- **v1.0.0 (2026-12-23)** · Initial build. Next.js 15 static export, complete hero collage (Pexels cutout with rembg + bone contour, tucked script/caps type, four-layer pointer-reactive tracking threads, scroll cue), six sections, talk sheet, press kit sheet, full-screen menu, validated speaking inquiry dialog, 549-check Playwright harness run locally and live, live screenshots saved to `downloads/nadia-lind-speaker-live.png` and `downloads/nadia-lind-speaker-talks.png`. Included platform hardening: head-free root layout for host-injected head nodes, `MailLink` email guards for Cloudflare obfuscation on `csb.app`, JS-gated scroll reveal so content survives without JavaScript.

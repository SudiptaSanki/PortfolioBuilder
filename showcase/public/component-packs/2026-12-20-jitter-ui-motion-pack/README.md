# Lilt — Jitter-Style Animated UI Elements

Twenty-four standalone UI motion components in four families of six: liquid glass and navigation,
prompt / glow / trace buttons, iOS blur stacks and notifications, and counters, vault pieces and
loaders. Every module ships three ways — **HTML + CSS + vanilla JS**, **Tailwind**, and
**React / JSX** — generated from the same source the live preview mounts. Zero dependencies, no build
step, no `package.json`.

```
Palette   Ink #090C15 · Panel #111827 · Snow #F6F8FD · Mint #7EF2C6 · Sky #67D4FF · Lilac #B7A4FF · Coral #FFB28F
Stacks    3 per module (72 drop-in snippets)   Dependencies 0
Type      Switzer 400/500/600/700 · Commit Mono 400/700 — self-hosted WOFF2 data URIs, no font CDN
Live      https://y2687h.csb.app/   ·   editor https://codesandbox.io/s/y2687h
```

The previewer is a clean dark studio: a centred hero monolith with a live CSS motion diorama, a
sticky family filter bar, a two-column card grid with 420 px live stages, a search field, and a
copy-code drawer carrying all 24 × 3 stacks.

## Family 01 — Liquid Glass & Navigation

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 01 | Animated search bar reveal | `animated-search-bar-reveal` | A compact glass pill springs open into a full search field with a typewriter prompt, clear key and Esc close. Typing instant-filters six preset chips; clicking a chip selects it and announces the pick. `/` or ⌘K opens. |
| 02 | Liquid glass toggle | `liquid-glass-toggle` | A frosted pill switch with a lens thumb driven by a real spring (position + velocity stretch/squash), an overshoot pulse, and a pointer-tracked specular glare. Real `role="switch"`, Space / Enter toggles Clear ↔ Frosted. |
| 03 | Liquid glass menu — horizontal | `liquid-glass-menu-horizontal` | A four-tab glass nav whose indicator glides with elastic overshoot on the same spring physics. Full tablist semantics: click, ArrowLeft / ArrowRight, Home / End, and a blurred text panel swap. |
| 04 | Floating action menu | `floating-action-menu` | A gradient glass FAB rotates its plus into a close mark and fans four labelled actions upward with spring-staggered blur-to-sharp reveals. Menu roles, ArrowUp / ArrowDown / Home / End, Escape; choosing an action updates the brief and copy. |
| 05 | Side rail menu | `side-rail-menu` | A glass navigation rail that collapses from icon + label to icon-only width on a spring curve. Tight mode reveals `::after` tooltips on hover and focus; clicking a row swaps the workspace panel, arrow keys walk items, Escape collapses. |
| 06 | Back / Next pill buttons | `back-next-pill-buttons` | Directional glass pills with arrows whose shafts stretch toward the pointer and a magnetic ±5 px pull. They drive a clamped four-step card with direction-aware slide-and-blur transitions and dots. |

## Family 02 — Prompt, Glow & Trace Buttons

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 07 | Prompt generate button | `prompt-generate-button` | An AI prompt card and mint gradient button with a shimmer sweep, rotating sparkle glyph and full **Idle → Generating → Done** cycle: a live rAF progress percentage, spinner, preview scan, glass-lamp reveal, then automatic reset. |
| 08 | Interactive button glow | `interactive-button-glow` | A dark glass button whose masked SVG-free border, aura and inner sheen all follow the pointer as a radial specular glow. Real pointerdown press depth (`.is-pressed`) and a click toggle between locked and unlocked studio states. |
| 09 | Interactive button trace | `interactive-button-trace` | A quiet glass button with an SVG rounded-rect perimeter traced by `pathLength="100"` and `stroke-dashoffset`. Hover or keyboard focus draws the gradient stroke; click locks it held, click again releases. |
| 10 | View cart split button | `view-cart-button-split` | A single glass cart pill that splits cleanly into a quantity stepper and gradient checkout pill on spring pop-in. − / + recalculates $43-per-item totals live, disables at 1 and 9, and Checkout plays a paid ring before folding back. |
| 11 | Animated emoji button | `animated-emoji-button` | A glass reaction disc with a three-emoji picker (heart, fire, star-struck). Clicking pops the disc, fires nine particles on deterministic trajectories, increments the count and shows `+1`; clicking again undoes. |
| 12 | Continue button interaction | `continue-button-interaction` | A tilted-pill Continue button with stacked label swap on hover, sliding arrow and a 1.3 s eased progress fill. Completing lands a checkmark, `All set` and 100%, then clicks or auto-resets back to Idle. |

## Family 03 — iOS Blur, Stacks & Notifications

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 13 | iOS simple notification | `ios-simple-notification` | A frosted iOS banner that drops in with a spring. Pointer drag tilts and fades it; past 86 px or 0.55 px/ms it flies out and swaps to a dashed dismissed state. × also dismisses, Send again replays the drop. |
| 14 | Blur news stack — iOS | `blur-news-stack-ios` | A three-card news deck: the front story is sharp, stories behind sit scaled back at 4 px and 9 px blur. Clicking the front card, Next, Prev or ArrowLeft / ArrowRight cycles the stack with a blur-to-sharp focus pull. |
| 15 | Blur text scroller | `blur-text-scroller` | A vertical kinetic type wheel with five lines. The centred line is sharp while neighbours blur and dim; the track glides on auto-play, tap, Next, Pause / Play and arrow keys, with wrap-around reset. |
| 16 | Push notifications list | `push-notifications-list` | A fixed-height frosted notification centre. Expand all unfolds four detail rows with per-row delay (no panel height change); tapping a row clears its pulsing unread dot and updates the count. Arrows walk rows, Escape collapses. |
| 17 | Blur article gallery | `blur-article-gallery` | Four CSS-art editorial poster cards in a row. Hover or focus one and it lifts sharp while siblings drop into 3.2 px focal blur; click pins the focus, Escape releases, arrow keys walk focus, and the caption reflects the active story. |
| 18 | Animated app list | `animated-app-list` | Five frosted app rows stagger in on mount and on Replay with blur-to-sharp. Hover lifts a row 4 px and reveals an Open arrow; clicking pulses its badge, decrements the unread count and flashes the row. |

## Family 04 — Counters, Vault & Loaders

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 19 | Counter progress ring | `counter-progress-ring` | A gradient SVG progress ring and tabular counter animate together from 0 to 68% on mount. Presets 25 / 68 / 100 ease both on a cubic ramp and update the spots-filled and weekly-step stats. |
| 20 | Frosted glass counter | `frosted-glass-counter` | A frosted glass badge holding a five-column rolling odometer built from repeated digit reels. Clicking the badge or Roll +1,284 moves every column to its next stop with per-column 28 ms delay; Reset returns to 12,840. |
| 21 | Vault contactless payment | `vault-contactless-payment` | A 3D metal card tilts under the pointer with a pointer-tracked sheen. Tap to pay fires three NFC wave arcs, pushes the card forward, and draws a spring checkmark seal with an Approved receipt; Pay again resets. |
| 22 | Banking app cards | `banking-app-cards` | Three fanned gradient cards. Hovering the deck spreads the fan ±19%, hovering a card lifts it 48 px forward, and clicking or using ArrowLeft / ArrowRight selects it and animates the balance panel. |
| 23 | Morph animated icon | `morph-animated-icon` | A glass icon disc with three modes. Media morphs two SVG strokes between a play triangle / chevron and pause bars with coordinate interpolation; Theme slides a mask to cut a sun into a moon; Weather switches a cloud to falling drops. |
| 24 | Loading spinner → success | `loading-spinner-success` | A persistent dual-arc gradient spinner. Complete spins and fades the arcs out, pops a mint gradient disc in on a spring, draws a stroked checkmark, and lights three sparks; Run again resets the loop. |

## Files

```
index.html              previewer (search, four family filters, code drawer)
preview.css             previewer theme — deep ink studio, mint / sky / lilac accents
preview.js              mounts cards as they approach the viewport, opens the drawer
index.json              manifest: 24 components, 4 families, every code string
modules/{slug}.json     one record per component (html_css_js / tailwind / react_jsx)
src/_kit.js             mount() + code-string builder used by every module
src/registry.js         the pack's single source of truth in the browser
src/modules/{slug}.js   one module: meta, html, css, twHtml, twCss, setup(root)
styles/fonts.css        Switzer 400/500/600/700 + Commit Mono 400/700 — WOFF2 data URIs
build/build-index.mjs   rebuilds index.json + modules/*.json from the registry
verify/                 Chromium passes: verify, interact, hover-delta, snippets, tailwind,
                        live-full, live-shots, deploy, dev.html, launch.mjs
sandbox.config.json     {"template":"static"}
```

## Using a module

```js
import { mount } from './src/modules/liquid-glass-toggle.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root · inst.meta · inst.destroy()
```

Or copy a whole stack out of the drawer in the previewer:

```js
import { code } from './src/modules/liquid-glass-toggle.js';

code.htmlCssJs; // wrapper + scoped CSS + script, one paste
code.tailwind;  // utilities for layout / colour / type + state CSS + the same setup
code.react;     // functional component, cleanup returned from useEffect
```

Every `setup(root)` returns a cleanup function; `mount()` calls it on `destroy()` along with node and
style removal. Every module honours `prefers-reduced-motion`, keeps its CSS scoped to its own root
class, and keeps all data inside `setup` so the serialised snippets run without the module around
them. All visuals are CSS and inline SVG — no external photography, icon fonts or CDN requests.

## Design & type

- **Ink studio base**: `#090C15` root, `#111827` panel, `#F6F8FD` snow type, with a three-accent
  system — mint `#7EF2C6`, sky `#67D4FF`, lilac `#B7A4FF` — plus coral `#FFB28F` for reactions and
  highlights. Each module keeps its own gradient identity while sharing the same border language,
  glass speculars and spring curves.
- **Motion vocabulary**: spring overshoot (`cubic-bezier(.18,1.3,.32,1)` and rAF spring loops),
  blur-to-sharp (`filter: blur()` + translate + scale), SVG `pathLength="100"` trace/draw, coordinate
  interpolation for icon morphs, masked borders for pointer glow, and tabular numerals for counters.
- **Type**: **Switzer** (UI + headings) and **Commit Mono** (labels, telemetry, code), embedded in
  `styles/fonts.css` as latin WOFF2 data URIs under the SIL Open Font License 1.1 — the page makes
  no font request to Google or anyone else.

## Search aliases & common typos

The manifest, module names and this README are written so a search for any of the following finds the
right module even when words are misspelled, split or run together:

- **Animated search bar reveal**: animated search bar, expanding search, search bar reveal, search pill,
  typewriter prompt, instant filter chips, animated-search-bar-reveal, "serch bar", "searchbar reveel",
  "expanding serch pill".
- **Liquid glass toggle**: liquid glass toggle, glass toggle, frosted toggle, refractive switch,
  specular toggle, spring thumb toggle, liquid-glass-toggle, "liquid glas toggel", "frosted glass
  switch", "refractiv toggle".
- **Liquid glass menu — horizontal**: liquid glass menu, horizontal glass nav, sliding glass indicator,
  glass tab bar, elastic tab indicator, liquid-glass-menu-horizontal, "glass menu horizontal",
  "horizantal glass nav", "sliding glass indcator".
- **Floating action menu**: floating action menu, FAB menu, radial fab, staggered fab, floating
  button menu, floating-action-menu, "floting action menu", "fab buton menu", "staggard fab".
- **Side rail menu**: side rail, collapsible rail, icon rail, vertical nav rail, tooltip rail,
  side-rail-menu, "side bar menu", "colapsible rail", "icon-to-label menu".
- **Back / Next pill buttons**: back next buttons, pill stepper, directional arrow buttons, magnetic
  button, arrow morph button, back-next-pill-buttons, "back and next buttons", "magnectic pill
  buttons", "arrow butons".
- **Prompt generate button**: prompt generate, AI generate button, generate button, prompt button,
  sparkle button, shimmer generate, prompt-generate-button, "promt generate button", "ai generat
  buton", "sparkel button".
- **Interactive button glow**: interactive glow button, pointer glow, radial glow border, glow button,
  specular border button, interactive-button-glow, "interactive buton glow", "pointer traking glow",
  "glow buton".
- **Interactive button trace**: interactive trace button, SVG trace button, perimeter trace, border
  trace, stroke draw button, interactive-button-trace, "interactive buton trace", "svg perimiter
  trace", "border trac button".
- **View cart split button**: view cart button, split cart, cart split button, quantity stepper,
  checkout pill, view-cart-button-split, "view cart splt", "split chekout button", "cart buton split".
- **Animated emoji button**: emoji button, reaction burst, emoji burst, spring emoji, reaction picker,
  animated-emoji-button, "animeted emoji buton", "emogi reaction", "emoji brust".
- **Continue button interaction**: continue button, label swap button, progress fill button,
  sliding arrow button, continue-button-interaction, "continu buton", "label swop button", "progress
  fil button".
- **iOS simple notification**: iOS notification, simple notification, frosted notification, swipe
  dismiss banner, notification swipe, ios-simple-notification, "ios notifcation", "swype dismiss
  notification", "froster notification".
- **Blur news stack — iOS**: blur news stack, iOS news deck, news stack, blur-to-sharp cards, stacked
  news cards, blur-news-stack-ios, "blur news stak", "ios news stack", "news deck blur".
- **Blur text scroller**: blur text scroller, kinetic text, text scroller, vertical blur text,
  line-by-line blur, blur-text-scroller, "blur text scroler", "kinetik text", "vertcal text
  scroller".
- **Push notifications list**: push notifications list, notification centre, notification center,
  expand all notifications, collapse notifications, push-notifications-list, "push notifcations
  list", "notification centr", "expand all notification".
- **Blur article gallery**: blur article gallery, editorial gallery, focal blur cards, poster gallery,
  blur-article-gallery, "blur articel gallery", "editiorial cards", "focal blure gallery".
- **Animated app list**: animated app list, app list reveal, staggered app rows, app list badge,
  ios app list, animated-app-list, "animted app list", "staggard app list", "aplication list".
- **Counter progress ring**: progress ring, counter ring, animated ring counter, SVG progress ring,
  counter-progress-ring, "progres ring", "progress rign", "animated cownter ring".
- **Frosted glass counter**: frosted glass counter, glass counter, rolling odometer, odometer counter,
  digit reel counter, frosted-glass-counter, "frosted glas cownter", "rolling odometor", "digit
  reels counter".
- **Vault contactless payment**: contactless payment, tap to pay, NFC payment, vault pay, 3D card
  tilt, payment checkmark, vault-contactless-payment, "contacless payment", "tap to pa", "nfc
  paymnt", "vault pay card".
- **Banking app cards**: banking app cards, banking cards, fanned cards, wallet cards, debit credit
  cards, banking-app-cards, "banking aplication cards", "faned cards", "wallet card deck".
- **Morph animated icon**: morph icon, animated icon, SVG morph, play pause morph, sun moon morph,
  weather icon morph, morph-animated-icon, "morph animated ikon", "play paus icon", "sun moon
  icon morph", "weather icon animaton".
- **Loading spinner → success**: loading spinner success, spinner to checkmark, loader success,
  infinite spinner, success check animation, loading-spinner-success, "loadin spinner succes",
  "spiner to checkmark", "loader sucess".
- **Family aliases**: "liquid glass", "glass nav", "glass navigation", "navigation" → Family 01;
  "prompt button", "glow button", "trace button", "buttons", "motion buttons" → Family 02; "ios",
  "blur", "notification", "news stack", "app list", "article gallery" → Family 03; "counter",
  "odometer", "vault", "banking", "loader", "spinner", "morph icon" → Family 04.
- **Whole-pack aliases**: Jitter-style UI pack, Jitter UI motion, animated UI elements, 24 UI motion
  components, spring UI pack, glass UI pack, iOS blur pack.

## What was verified

Local, headless Chromium (1440 × 900, 390 × 844 and 844 × 390):

- `verify/verify.mjs` — **63/63**: manifest 24 modules / 4 families of 6, `modules/` has 24 files,
  static sandbox config, no `package.json`, previewer boots with 24 cards and 4 groups, every module
  mounted with a real box and style sheet, family pills filter 6 each, All restores 24, search
  narrows to `liquid-glass-toggle`, 24 × 3 drawer stacks, clipboard copy, Escape close, reduced-motion
  remount, zero console/page errors, and 0 px horizontal overflow at all three viewports.
- `verify/interact.mjs` — **113/113**: every module's own controls driven with state assertions —
  search open/type/filter/pick/Escape, glass toggle spring + return, menu click/arrows/Home,
  FAB open/choose/keyboard/Escape, rail collapse/tooltip/swap/expand, Back/Next magnetism, clamp and
  direction, prompt Idle → Generating → Done → Idle, glow pointer/press/toggle, trace hover/clip/lock,
  cart split/plus/minus/checkout, emoji pick/burst/undo, Continue fill/check/reset, iOS swipe/replay/×,
  news stack cycle/prev/blur, text scroller pause/next/key/resume, push list expand/read/arrows/Escape,
  gallery hover/pin/Escape/arrow, app list stagger/replay/badges, ring presets, odometer add/badge/reset,
  vault tilt/pay/approved/reset, banking spread/select/wrap, morph Play↔Pause + Sun↔Moon + Cloud↔Rain,
  and loader success/check draw/reset.
- `verify/hover-delta.mjs` — **24/24**: each module captured at rest, under the pointer and with
  keyboard focus; every module shows a visible pixel delta for hover and focus (lowest hover pass:
  counter ring 0.54%; lowest focus pass: animated app list 0.18%).
- `verify/snippets.mjs` — **49/49**: every HTML/CSS/JS snippet mounted in an empty page, checked and
  destroyed; every React snippet parsed with Babel's JSX preset.
- `verify/tailwind.mjs` — **24/24**: each Tailwind snippet mounted on the Play CDN with utilities
  applied and a real root box.
- `verify/deploy.mjs` — CodeSandbox Define API upload, 56 files, 3.37 MB.

Live on `csb.app` (`verify/live-full.mjs https://y2687h.csb.app/`):

- **21/21 at 1440 × 900** — no horizontal overflow, 24 cards, all five filters, every module mounted in
  family batches with real boxes, 24 × 3 drawer stacks, clipboard copy, Escape close, zero app errors.
- **9/9 at 390 × 844** and **9/9 at 844 × 390** — no horizontal overflow, every family mounts on a
  small screen, 24 × 3 stacks in the drawer, drawer fits the viewport, search
  `liquid-glass-toggle` narrows to one, zero app errors.
- Delivery screenshots: `downloads/component-pack-jitter-ui-live.png` (hero, filters, live motion
  diorama) and `downloads/component-pack-jitter-ui-modules.png` (Family 01 cards). No zip archive was
  created for this pack.

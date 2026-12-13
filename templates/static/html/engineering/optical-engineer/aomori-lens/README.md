# Aomori Lens

A four-page template for a fictional optical workshop in Hirosaki, Aomori: an
apochromatic 55 mm taken apart on the page, a catalogue of cutouts, the
measurement bench, and the service desk.

**Palette** optical dark slate `#0D1117` · cool studio grey `#F4F6F8` · anodised
orange `#F97316` · coating cyan `#38BDF8` · brass `#C9A961` as a material only.
No warm cream, no terracotta.
**Type** Switzer (display and body) and Commit Mono (labels), both self-hosted as
base64 WOFF2, so the build travels as plain text with no external CDN.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Oversized top-band wordmark over a full-bleed cutout lens, then a scroll-driven exploded assembly of seven transparent layers with clickable callouts and a live f-stop scrubber, a focal-length depth gauge, and three bench checks that write toasts |
| `optics.html` | Sixteen cutouts floating on hairline registration marks with no card behind them, class chips, focal and aperture sliders, a skeleton on every filter change, an empty state, pagination, and an optical formula sheet in a dialog (bottom sheet on phones) |
| `bench.html` | MTF sharpness field, an ASCII ray trace that draws itself on scroll, a twin-lens badge whose pupils follow the pointer, glass notes in a popover, and a coating-run carousel |
| `service.html` | Three-step CLA and mount-conversion request with a live docket, brass-ring and infinity-lock switches, validated fields, a success reference, and a shipping FAQ accordion |

## Architecture

- **Background-less cutouts.** Every product, every layer and every coating disc
  is drawn in Canvas 2D on a transparent canvas: no image files, no rectangular
  background, no card. `assets/js/art.js` holds the whole engine
  (`StackRenderer` for the exploded assembly, `drawSideLens` for the catalogue,
  `drawBody` for the two rangefinders, `drawCrossSection` for the formula sheet,
  `drawHeat` for the MTF field, `drawCoatDisc` for the coating slides).
- **The hero is not a split.** A single word, `AOMORI`, spans the full width of
  the viewport (25–26 vw, clamped), the telemetry sits in the four corners of the
  stage, and the CTAs sit in one slim bar underneath. There is no left column of
  text beside a right-hand picture anywhere in the four pages.
- **The explode is scroll-driven and cheap.** Each of the seven layers is
  pre-rendered once to an offscreen canvas at the device pixel ratio, so the
  scroll handler only composites seven `drawImage` calls. Progress maps to the
  separation along the optical axis; the layer labels are HTML buttons positioned
  from the same geometry, which keeps them keyboard operable.
- **Reveal, motion and access.** `prefers-reduced-motion` stops the idle float,
  the trace animation, the parallax and the smooth scrolling. Dialogs, the menu
  drawer and the popover trap focus, close on Escape and restore focus. Every
  slider, switch, chip, pager and accordion is a real control with an accessible
  name.

## Run it

Open `index.html` from any static server, or deploy the folder with
`sandbox.config.json` set to `{"template":"static"}`. All assets are relative
and text-only, so there is no build step.

## Verification

`tools/jstest/aomori-verify.mjs --shots` loads the four pages at 1440×900,
390×844 and 844×390 and checks scroll width against client width at four scroll
depths; `tools/jstest/aomori-interact.mjs` clicks all 55 controls and asserts
each result. Both run in headless Chromium.

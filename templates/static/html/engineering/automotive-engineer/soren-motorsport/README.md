# Soren Motorsport

A four-page portfolio template for an alpine rally preparation workshop and carbon
composites shop. Real photography, a multi-plane 3D parallax stage with a transparent
vehicle cut-out, and a 4-band horizontal accordion hero.

Live: https://qlsjlw.csb.app/
Editor: https://codesandbox.io/s/qlsjlw

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | 4-band accordion hero over a 3D parallax stage, season rounds, carbon works plate deck, service strip |
| `machines.html` | Chassis docket with three expandable cars, plus a two-car specification comparator with metric/imperial units |
| `telemetry.html` | Lap archive with surface and driver filters, SVG speed trace with channel toggles, sector splits |
| `paddock.html` | Crew roster, service timeline, 2026 calendar, build enquiry form with validation |

## Stack

Plain HTML, CSS and vanilla ES modules. No build step, no dependencies, no framework.
`sandbox.config.json` is set to `{"template": "static"}` so CodeSandbox serves the files
as a static site.

```
index.html · machines.html · telemetry.html · paddock.html
assets/
  fonts.css            Archivo (variable), Switzer, Commit Mono — all inlined as data URIs
  css/base.css         design tokens, header, drawer, buttons, footer, reveal
  css/home.css         hero stage, parallax planes, accordion rail, section layouts
  css/machines.css     page head, docket, comparator
  css/telemetry.css    desk controls, lap list, trace chart
  css/paddock.css      crew, timeline, calendar, form
  js/site.js           header, drawer, audio toggle, clock, reveal, band accordion
  js/home.js           multi-plane parallax (transform only, one rAF per frame)
  js/machines.js       docket disclosures + comparator engine
  js/telemetry.js      lap data, filters, SVG chart, sector rendering
  js/paddock.js        form validation + copy to clipboard
  img/s7-car.webp      transparent cut-out used as the foreground hero plane
```

## Design rules this build follows

- **Palette** — charcoal titanium `#111318` (60%), steel mist `#E2E8F0` (30%),
  signal crimson `#DC2626` (10% calls to action), ice cyan `#38BDF8` for telemetry
  accents. No pure black, no warm cream.
- **Hero** — no two-column text/photo split. Four vertical bands form a horizontal
  accordion; behind them a stage holds five planes at different Z depths
  (photograph −150px, atmospheric haze −90px, type +25px, cut-out car +70px), moving at
  different scroll rates with a pointer tilt on fine pointers.
- **Photography** — every image is a real Unsplash photograph, loaded from the Unsplash
  CDN with fixed sizing parameters. The foreground car is a cut-out derived from the
  same photograph set with `rembg` (U²-Net), feathered and saved as a 177 kB WebP with
  alpha; it is inlined at deploy time so the sandbox stays self-contained.
- **Motion** — transform/opacity only; parallax runs on one `requestAnimationFrame` per
  frame, and everything above is switched off under `prefers-reduced-motion`.
- **Audio** — opt-in only. The Web Audio engine note and wind are built on the first
  press of the sound button and never autoplay.

## Interaction inventory

Tested at 1440×900, 390×844 and 844×390.

- Hero bands: hover/focus expands on desktop; on touch the `+` button opens the photo
  panel with `aria-expanded` kept in sync.
- Drawer: opens from the menu button, closes on Escape, on outside click and on link
  click; focus moves into the panel and returns to the menu button; Tab is trapped.
- Machines: three disclosures (one open on load), "Load into compare" buttons, two
  selects, metric/imperial toggle — the table, bars, best-value marks and delta all
  recompute.
- Telemetry: surface chips, driver select, lap rows, four channel toggles; filtering
  re-renders the list, keeps a valid selection, and shows an empty state when nothing
  matches.
- Paddock: enquiry form validates name, email, message and consent, then swaps to a
  reference-number acknowledgement; "Write another" resets it; the desk address copies
  to the clipboard with feedback.

## Verification

Headless Chromium, three viewports (1440×900, 390×844, 844×390), every page:
**127 checks, 0 failures** — no horizontal overflow, every image decoded (`naturalWidth > 0`),
no console errors, drawer open/Escape/focus return, band expansion, parallax planes moving,
docket disclosures, comparator re-render and unit conversion, surface/driver filtering, empty
state, lap selection redraw, channel toggles, form rejection and acknowledgement, reset, sound
toggle.

Live check on `qlsjlw.csb.app`: 13/13 home images decoded, 4/4 machines images decoded, no
horizontal overflow; all 16 Unsplash URLs answer HTTP 200.

## Notes

- The enquiry form is a demonstration: it validates locally and never transmits data.
- Photography: Unsplash contributors (Unsplash licence). Type: Archivo, Switzer and
  Commit Mono, all under open licences and self-hosted.
- Content is fictional: Soren Motorsport, its crew, cars and results do not exist.

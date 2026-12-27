# UnslopMe Verify Harness

Headless browser verification for pages built with **UnslopMe** — or any page you care about.

One command loads your page in headless Chromium at **desktop, mobile and landscape** sizes and checks the things that make a build feel broken: horizontal scroll, console errors, dead buttons, clipped pills, modals that ignore Escape, images that never load, skipped heading levels, invisible focus rings, unreadable contrast, motion that ignores `prefers-reduced-motion`, controls that look identical under the pointer, and streamed content that shifts the page.

It prints a readable summary for humans and `--json` for agents, IDEs and CI bots.

```
UnslopMe Verify · http://127.0.0.1:36851/broken.html
engine puppeteer@24.43.1 · node v20.18.1 · 1 viewport · 10.7s
──────────────────────────────────────────────────────────────────────────────
mobile 390×844  .................... FAIL 10
  ✖ horizontal-overflow    document is 1220px wide in a 390px viewport (830px overflow)
      · html > body > div.wrap:nth-of-type(1) > div.hero-art:nth-of-type(1) — 1200px wide, 830px past the edge
  ✖ broken-images          1 image failed to load
      · http://127.0.0.1:36851/missing-trail-map.png — body > div.wrap > div.grid > img
  ✖ dead-controls          2 of 3 exercised controls did nothing
      · button “Download guide” — clicking changed nothing on the page
  ✖ modal-escape           1 overlay ignored the Escape key
      · dialog #brokenBackdrop > div.broken-dialog — Escape did not close it
  …
Result: FAIL — 10 errors, 3 warnings, 17 checks
```

## What it checks

| Check | Severity | What fails |
| --- | --- | --- |
| `horizontal-overflow` | error | `document.documentElement.scrollWidth > window.innerWidth` at any viewport; names the offending elements |
| `console-errors` | error | any `console.error` (favicon and React DevTools noise ignored by default) |
| `page-errors` | error | uncaught exceptions and unhandled promise rejections |
| `broken-images` | error | `<img>` with `naturalWidth === 0` (missing file, bad path, dead CDN) |
| `empty-svg` | error | visible `<svg>` with no geometry and no text |
| `clipped-controls` | error | buttons, pills and links whose label is cut off by `overflow: hidden` or a too-small fixed width |
| `dead-controls` | error | buttons, tabs, toggles, disclosures, sliders and links that do nothing when clicked/dragged |
| `modal-escape` | error/warn | a dialog or drawer that stays open after `Escape` (menus/drawers are warnings, dialogs are errors) |
| `reduced-motion` | error | animations still running while `prefers-reduced-motion: reduce` is emulated |
| `document-structure` | error/warn | no `<h1>`, several `<h1>`s, skipped heading levels, no `<main>`, missing `<title>` or `lang` |
| `focus-visible` | warn | Tab stops with no visible focus ring, or no focusable elements at all |
| `contrast` | error | text below WCAG AA (4.5:1 normal, 3:1 large), computed from real rendered colours |
| `failed-requests` | warn | same-origin assets or API calls returning 4xx/5xx |
| `hover-delta` | error | a button, link or card with no visible computed-style change on hover and none on focus (ns-ui's gate, measured with a real pointer) |
| `layout-shift` | error/warn | cumulative layout shift at or above 0.1 (error) or 0.05 (warning), read from `PerformanceObserver` layout-shift entries |
| `streaming-container` | error | an in-flow `aria-live` / `role=log\|status\|feed` or stream-classed container with no reserved height, aspect ratio or containment |
| `canvas-motion` | error | a visible canvas still drawing more than 18 frames per 600ms with reduced motion emulated |

**Errors** fail the run (exit `1`). **Warnings** are listed but do not fail unless you pass `--strict`.

## Install

The harness has **no runtime dependencies**. It uses whichever browser automation library you already have — Playwright or Puppeteer — and auto-detects it locally, in a monorepo, or globally.

```bash
# inside your project
npm i -D playwright && npx playwright install chromium
# or
npm i -D puppeteer
```

Then:

```bash
# if published / linked
npx unslopme-verify --dir ./dist

# straight from this folder
node plugins/unslopme/packages/verify-harness/bin/unslopme-verify.js --dir ./dist
```

Already installed somewhere else? Point the resolver at it:

```bash
UNSLOPME_MODULE_PATHS=/path/to/node_modules unslopme-verify --dir ./dist
```

## Quick start

```bash
# Serve a build directory, verify it, shut the server down
unslopme-verify --dir ./dist

# Verify a live URL and save screenshots
unslopme-verify --url https://example.com --screenshots .verify

# Machine-readable report for an agent or CI
unslopme-verify --url https://example.com --json --output report.json

# Only one viewport while iterating
unslopme-verify --dir . --entry index.html --viewports 390x844 --max-controls 6
```

Exit codes: `0` pass · `1` verification failures · `2` usage or environment error.

## CLI reference

```
Target
  --url <url>            Page to verify (http/https).
  --dir <path>           Serve a local directory with the built-in static server.
  --entry <file>         File to open inside --dir (default: index.html).
  --port <n>             Static server port (default: random free port).

Checks
  --viewports <list>     WxH list, comma separated (default: 1440x900,390x844,844x390).
  --max-controls <n>     Interactive controls tested per viewport (default: 12).
  --allow-destructive    Also click controls labelled delete/pay/unsubscribe/…
                         (off by default: a verification run must not spend data).
  --ignore-console <re>  Ignore console errors matching this regex (repeatable).
  --cookie <name=value>  Set a cookie on the target origin before the first load
                         (repeatable; for trust or consent gates).
  --strict               Treat warnings as failures.
  --timeout <ms>         Navigation timeout (default: 30000).
  --wait <ms>            Wait after each control click (default: 420).

Output
  --json                 Print one structured JSON report, nothing else.
  --output <file>        Also write the JSON report to a file.
  --screenshots <dir>    Save desktop.png, mobile.png, landscape.png.
  --full-page            Full-page screenshots instead of the viewport.
  --quiet                Print only the final result line.

Browser
  --engine <name>        auto | playwright | puppeteer (default: auto).
  --executable <path>    Chromium executable to launch (CI containers).
```

A host that puts a trust or consent gate in front of every new browser session (a CodeSandbox preview does) otherwise hides the page from the run: set the cookie that gate writes, for example `--cookie "csb_is_trusted=true"` for a `*.csb.app` preview.

## What counts as a “dead” control

Each control is clicked (sliders are dragged) on a freshly loaded page. The page counts as responding when any of these change:

- the URL (navigation, hash change, redirect),
- the scroll position (anchor links, “back to top”),
- the DOM outside the control itself (panels, menus, counters, classes on parents),
- the control’s own `aria-*` state or value (toggles, tabs, sliders),
- a new overlay appears (dialog, drawer, menu), or `window.open` is called.

A control is only reported dead if **two** attempts produce none of those. Continuous animations and clocks are compensated with a baseline mutation rate measured just before the click. Submit buttons, cross-origin links and controls whose label looks destructive (`delete`, `pay`, `unsubscribe`, `sign out`, …) are never clicked by default — pass `--allow-destructive` to include them. A link that points at the current page is skipped instead of being called dead. Anything that opens a dialog is then tested with `Escape`.

## JSON report

Every viewport is a list of checks with a stable id, status and evidence, so an agent can map failures to fixes:

```json
{
  "tool": "unslopme-verify",
  "version": "0.1.0",
  "passed": false,
  "target": { "input": "dir", "url": "http://127.0.0.1:45283/clean.html", "served": true },
  "engine": { "name": "puppeteer", "kind": "puppeteer", "version": "24.43.1" },
  "summary":         { "errors": 8, "warnings": 3, "passes": 28, "checks": 39, "viewports": 3 },
  "viewports": [
    {
      "name": "mobile",
      "width": 390,
      "height": 844,
      "checks": [
        {
          "id": "horizontal-overflow",
          "title": "no horizontal overflow",
          "status": "fail",
          "severity": "error",
          "message": "document is 1220px wide in a 390px viewport (830px overflow)",
          "details": {
            "viewportWidth": 390,
            "docWidth": 1220,
            "offenders": [
              { "selector": "div.hero-art", "width": 1200, "over": 830 }
            ]
          }
        }
      ],
      "screenshots": []
    }
  ],
  "failures": [ { "viewport": "mobile", "id": "horizontal-overflow", "message": "…" } ],
  "warnings": [],
  "fixHints": [ { "check": "horizontal-overflow", "hint": "Remove fixed widths wider than the viewport…" } ]
}
```

Statuses: `pass`, `fail`, `warn`, `skip`.

## Use as a module

```js
import { runVerify } from '@unslopme/verify-harness';

const report = await runVerify({
  dir: './dist',
  screenshots: './.verify',
  maxControls: 10,
  strict: false
});

if (!report.passed) {
  for (const failure of report.failures) {
    console.error(failure.viewport, failure.id, failure.message);
  }
  process.exitCode = 1;
}
```

`runVerify` accepts the same options as the CLI (`url`, `dir`, `entry`, `port`, `viewports`, `screenshots`, `fullPage`, `engine`, `executablePath`, `maxControls`, `strict`, `ignoreConsole`, `timeout`, `interactionWait`) plus `onCheck(viewportName, check)` for live progress.

## CI

```yaml
name: verify
on: [push, pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci && npm run build
      - run: npm i -D playwright && npx playwright install --with-deps chromium
      - run: npx unslopme-verify --dir ./dist --json --output verify-report.json
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: verify-report
          path: verify-report.json
```

In a minimal container where Chromium needs system libraries, point at an existing binary or a library path:

```bash
LD_LIBRARY_PATH=/path/to/libs unslopme-verify --dir ./dist --executable /path/to/chrome
```

## How the engine is resolved

1. `--engine playwright|puppeteer` forces one (fails if missing).
2. Otherwise: `playwright` → `playwright-core` → `puppeteer` → `puppeteer-core`.
3. Each name is resolved from this package, the current project (`cwd`), `UNSLOPME_MODULE_PATHS`, `NODE_PATH`, and the global npm root.
4. Playwright honours `PLAYWRIGHT_BROWSERS_PATH`, Puppeteer honours `PUPPETEER_EXECUTABLE_PATH`; `--executable` overrides both.

If nothing is found the CLI exits `2` with copy-paste install instructions.

## Self-test

Two sample pages ship with the harness:

- `src/samples/clean.html` — a responsive page with a menu, tabs, slider, toggle, details and a dialog. Must pass every check at all three viewports.
- `src/samples/broken.html` — deliberate defects: a 1200px artwork, a missing image, an empty SVG, a dead button, a clipped pill, a dialog that ignores Escape, low contrast, two `<h1>`s, a skipped heading, no `<main>`, an infinite animation and a thrown exception.

```bash
node --test test/            # unit + integration (uses a real headless Chromium)
UNSLOPME_SECOND_ENGINE=puppeteer node --test test/   # cross-check the other engine
```

The integration test asserts the clean page exits `0` with zero errors and zero warnings, that the broken page fails every intended check (including overflow at mobile and landscape but not desktop), that warnings stay warnings, and that `--strict` turns them into exit `1`.

## Point it at a build, not at production

The harness really clicks things. Submit buttons and destructive-looking labels are skipped by default, but a button that changes server state without those words can still be pressed. Run it against a local build, a preview deployment or staging, never against live customer data. `window.open`, `alert`, `confirm` and `prompt` are stubbed during the run so popups cannot steal focus; calls are recorded as interaction evidence.

## Limits worth knowing

- Chromium only. Firefox/WebKit quirks are out of scope.
- Contrast is computed from rendered `color` and the nearest opaque ancestor `background-color`; text over photos or gradients is skipped, not guessed.
- The focus check looks for an outline or box-shadow on `:focus-visible`. A focus style that only changes background colour is reported as a warning, not an error.
- Controls are limited to `--max-controls` per viewport (highest-value kinds first: buttons, disclosures, tabs, toggles, sliders, links).
- The harness reloads the page before each control so one click cannot mask the next; this trades a few seconds for reliable, independent results.

## License

MIT © UnslopMe Contributors. See [LICENSE](./LICENSE).

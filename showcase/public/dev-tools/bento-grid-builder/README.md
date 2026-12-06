# Bento Blueprint

A zero-dependency CSS grid, subgrid and container-query layout composer. Build irregular bento layouts on a live track canvas, then copy production HTML + CSS, CSS grid alone, or Tailwind v4 classes.

## Run

No build step and no npm packages. Serve the folder over HTTP (the module script and the embedded fonts need an origin):

```bash
python3 -m http.server 8000
# open http://localhost:8000/dev-tools/bento-grid-builder/
```

Any static host works: Netlify, GitHub Pages, CodeSandbox with `sandbox.config.json` set to `{"template": "static"}`.

## What it does

- **Canvas** — 2–12 columns, 2–8 rows, 0–48px gap, 0–32px radius, 72–220px row height. Click an empty track to place a slot.
- **Six presets** — Asymmetric Bento, Editorial Broadsheet, Dashboard 12-Col, Masonry-Style Grid, Split Hero + Rail, Holy Grail Subgrid.
- **Slot inspector** — column/row start and span steppers with a track visual, rename, subgrid toggle, move in source order, delete. Arrow keys nudge the selected slot, `⌘/Ctrl+Z` undoes.
- **Breakpoint preview** — Desktop, Tablet (≤1023px, up to 6 tracks) and Mobile (≤639px, 2 tracks). Both breakpoints re-flow the layout, matching the generated CSS exactly.
- **Export** — HTML + CSS, CSS grid only, and Tailwind v4 classes. Container query mode swaps the media queries for `@container bento` and adds the `container-type` wrapper. Copy writes the active tab to the clipboard.
- **Persistence** — the layout is saved in `localStorage` as you work.

## Files

```
index.html               markup and controls
assets/app.css           UI, canvas, drawer
assets/app.js            state model, renderer, export generator
assets/fonts.css         Switzer + Commit Mono embedded as WOFF2 data URIs
sandbox.config.json      {"template": "static"}
```

## Keyboard

| Key | Action |
| --- | --- |
| `←` `→` `↑` `↓` | Nudge the selected slot |
| `⌫` / `Delete` | Delete the selected slot |
| `Esc` | Close the export drawer, then deselect |
| `⌘Z` / `Ctrl+Z` | Undo |
| `⇧⌘Z` / `Ctrl+Shift+Z` | Redo |

## Notes on the generated CSS

- Cells are placed with `grid-column` / `grid-row` shorthand in the desktop layout.
- Tablet and mobile switch to auto flow with clamped spans, so nothing can spill outside the declared tracks.
- Subgrid slots emit `display: grid; grid-template-columns: subgrid` and are filled with `.bento__item` children.
- Container query mode uses a named container: `container-name: bento`.

Fonts: Switzer (Fontshare, ITF) and Commit Mono (open source), both embedded for offline use.

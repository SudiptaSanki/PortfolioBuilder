# Tabstop — accessible patterns & keybindings

A small, copy-ready kit of six headless, keyboard-first UI patterns. Each one is a
vanilla ES module, a scoped stylesheet and an HTML fragment — no framework, no
dependencies, no build step at runtime.

The page itself is the documentation: every pattern runs in a live sandbox next to
a **Keyboard & ARIA audit** that reads the mounted DOM (focus, attributes, active
option, inert background, paused timers) and updates as you interact. A copy drawer
opens with **Full / HTML / CSS / JS** views.

## Patterns

| # | Pattern | What it covers |
|---|---------|----------------|
| 01 | Command palette | `⌘K` / `Ctrl+K`, fuzzy filter with match highlighting, one roving option via `aria-activedescendant`, Enter runs, Esc closes, focus returns to the opener |
| 02 | Modal & drawer | Focus trap with Tab wrap, background `inert`, Esc and backdrop dismissal, scroll lock, focus restoration; dialog and right-hand sheet |
| 03 | Tabs & toolbar | Automatic activation, roving `tabindex`, `aria-selected`, `aria-controls`, panel `aria-labelledby`, Home/End, measured indicator; toolbar with one tab stop and `aria-pressed` toggles |
| 04 | Combobox | Input keeps focus, `aria-expanded`, `aria-controls`, `aria-activedescendant`, polite match count, Esc/Enter/Tab handling |
| 05 | Toast stack | Live region present before the first toast, `aria-live="polite"`, hover/focus timer pause, labelled dismiss buttons, Esc dismisses the focused toast |
| 06 | Chord registry | `g h`-style sequences with an 800 ms window, input-focus guard, optional `allowInInput`, live buffer/result log |

## Run it

Static files only:

```sh
python3 -m http.server 8080
# open http://localhost:8080
```

Or deploy the folder to any static host (it ships with `sandbox.config.json`
set to `{"template": "static"}` for CodeSandbox).

Rebuild the embedded snippets after editing a pattern:

```sh
node tools/build.mjs
```

That reads `src/patterns/*` and writes `src/snippets.js`, which both the sandbox
injection and the copy drawer use, so the code you copy is the code you tried.

## Layout

```
index.html
sandbox.config.json
src/
  app.js              page wiring: mounts, audits, code drawer
  audit.js            live checks, one function per pattern
  snippets.js         generated from src/patterns/*
  styles.css          page shell only
  fonts.css           Switzer + Commit Mono as WOFF2 data URIs
  patterns/
    palette.{html,css,js}
    modal.{html,css,js}
    tabs.{html,css,js}
    combobox.{html,css,js}
    toast.{html,css,js}
    chords.{html,css,js}
tools/build.mjs
```

The pattern CSS files are self-contained: local custom properties, class names
prefixed (`pp-`, `pm-`, `pt-`, `pc-`, `to-`, `ch-`), no page tokens required.
Overlays are portalled to `<body>` by their modules, so rules are keyed to the
layer classes rather than a page ancestor.

## Notes

- Verification: 90 interaction checks at 1440×900, 390×844 and 844×390 (overflow, console,
  palette, focus trap, roving tabs/toolbar, combobox, toast pause/dismiss, chord guard,
  code drawer and clipboard) plus 13 checks that each **Full** file runs on its own with no errors.
- Tested in Chromium with zero page errors and zero horizontal overflow.
- `inert` on background content requires Chrome 102+, Firefox 112+, Safari 15.5+.
- Reduced-motion is respected: overlay and indicator animations are disabled.
- Fonts are embedded as data URIs (Switzer and Commit Mono, both free to self-host),
  so the page makes no network requests.

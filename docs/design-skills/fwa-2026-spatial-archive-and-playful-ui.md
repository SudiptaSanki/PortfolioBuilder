# 33 — FWA 2026 Spatial Archive, ASCII Morph & Playful UI

Distilled from four verified live December 2026 FWA / Awwwards Site of the Day inspections (`2026-12-25`):

| Reference | Core Pattern | Reusable Rule |
| --- | --- | --- |
| **DISC™** (`discarchive.art`, FWA Dec 2026) | Fanned 3D clear-acrylic CD jewel cases, **Wave ↔ Shelf** layout toggle, curved optical timeline axis, light/dark toggle | Keep HUD whisper-quiet around 3D collections: one tiny layout toggle top-right, one curved timeline below, bottom-left editorial title + summary. Let objects rotate and open for inspection rather than cluttering them with pills. |
| **2026.zip** (`rewind-2026.makemepulse.com`, FWA Dec 2026) | Frosted-glass iridescent zip folder on a pastel dot-grid desktop that physically unzips as you scroll, with `"Unzip it for me"` auto-tour | Carry a single physical metaphor (unzipping a folder) through **every** card and milestone rather than spending it only on the hero. Keep audio strictly opt-in (muted on load). |
| **Aino** (`aino.agency`, Awwwards SOTD May 2026) | Real-time morphing geometric ASCII art field, ultra-lean JS footprint, Scandinavian editorial restraint | Treat plain monospace text as a live canvas (`<pre>` or lightweight canvas) driven by deterministic math / pointer distance so pages feel alive at near-zero bundle weight and pass `prefers-reduced-motion` cleanly. |
| **Neutomni** (`neutomni.com`, Awwwards SOTD Oct 2026) | Monumental custom crimson wordmark on crisp white, tear-off perforated ticket pricing cards, retro desktop file icons | Pair bold display scale with tactile print metaphors (perforated dashed tear lines, file-icon shortcuts) — **and strip fake local-clock/telemetry corners** when adapting so Radical Restraint holds. |

## Mandatory Gates When Using These Patterns

1. **Original identity & assets only** — never copy source names, album art, client lists, or brand copy.
2. **Radical Restraint** — no stacked status badges, no fake telemetry clocks, no `01/02/03` spam, no `→` clutter.
3. **`ui-skills.com` polish** — concentric radii, `@media (hover: hover)`, `-webkit-tap-highlight-color: transparent`, `overscroll-behavior: contain` on `<dialog>` sheets, `CLS < 0.02`, `0px` horizontal overflow across desktop (`1440×900`), mobile (`390×844`), landscape (`844×390`), and `prefers-reduced-motion`.
4. **Full connected scroll & usefulness** — every showcase leads cleanly into inspectable work, clear capabilities/pricing or liner notes, and a validated contact/inquiry flow with `mailto:` + copy-email fallback.
5. **Real UI animation, feedback & effects — never static images** — every interactive control must respond with tactile hover/press feedback (`@media (hover: hover)`), smooth stateful transitions, live scroll/pointer response, and measured pixel/motion-delta checks in headless Chromium.

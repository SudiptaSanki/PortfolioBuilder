# Unslop Design Skill — 20 AI Design Slop Indicators (Charles Liu)

Source: Charles Liu (`https://www.facebook.com/reel/2004792910191599`, shared 2026-12-04).

## How to Unslop Every Build
1. **Start from real references**: Screenshot 1–2 real studio/brand sites you admire and match or combine their actual visual styling rather than generating generic UI from memory.
2. **Audit against the 20 AI Design Slop Indicators below** before shipping.
3. **Choose fonts and colors deliberately**: Pick specific typefaces and palettes, generate variants, and mix-and-match into an intentional design system rather than defaulting to AI clichés.

## The 20 AI Design Slop Indicators to Avoid (or Strip)
1. **Tags & pills** — Floating pill badges (`<span class="pill">`) slapped above every heading or inside every card.
2. **Excessive italics** — Overusing *italicized* display words for fake editorial "taste."
3. **Instrument Serif** — Defaulting to Instrument Serif as the automatic "tasteful" serif font.
4. **Negative kerning** — Crushing every display headline with `-0.04em` / `-0.05em` tracking regardless of typeface.
5. **Over-the-top detailed UI** — Cramming fake micro-widgets, telemetry readouts, and decorative chrome into simple sections.
6. **Overusing dividers** — Hairline `1px` rules between every single row, block, and band.
7. **Color shades & opacities** — Washed-out `rgba(..., 0.08)` / `opacity: 0.6` everywhere instead of crisp, deliberate color values.
8. **Containers with borders** — Wrapping every element in a `1px solid` rounded box.
9. **Overly detailed diagrams** — Busy, unreadable wireframe/node diagrams used as filler art.
10. **Verbose, redundant text** — Filler subtitles and multi-line explanations saying what the headline already said.
11. **Code breadcrumbs** — Fake `~/projects / 2026 / index` or `// SECTION` code-comment breadcrumbs on non-code sites.
12. **Section numbering** — Reflexive `01 / 02 / 03` or `01.` prefixes on every section header.
13. **Eyebrows** — Tiny tracked-out label lines above every single heading.
14. **Dithering** — Gratuitous retro dither shaders/textures used as a shortcut for craft.
15. **ASCII images** — Decorative ASCII art blocks in place of real visuals or typography.
16. **Squiggles** — Wavy SVG underlines and hand-drawn squiggle accents everywhere.
17. **Excessive mono fonts** — Putting monospace labels, specs, and metadata on every non-technical site.
18. **ALL CAPS subtitles** — `TEXT-TRANSFORM: UPPERCASE; LETTER-SPACING: 0.14EM` on every small label.
19. **Gradient backgrounds** — Muddy or glowing mesh/radial gradients behind heroes and cards.
20. **Periods in titles** — Ending every hero headline with a dramatic period ("Design that matters.").

## Fonts That Don't Look AI-Made (Charles Liu, Part 2)
Source: Charles Liu (`https://www.facebook.com/reel/1447866206849935`, shared 2026-12-04).

### Use These Typefaces Instead (Open-Source / Fontshare / Foundry References)
- **Clean Swiss look**: `Switzer` (free/Fontshare), `ABC Diatype`, `TWK Lausanne`, `Saans`, `Areal`, `Strichpunkt Sans`
- **Something friendly**: `Studio Feixen Sans`, `PP Mori`, `Aeonik`, `Degular`, `GT Walsheim`, `Circular`
- **A bit of personality**: `Apfel Grotezk` (open-source), `Familjen Grotesk` (open-source), `Aktiv Grotesk`, `ABC Favorit`, `ABC Monument Grotesk`, `ABC Oracle`
- **Techy feel**: `IBM Plex Mono` (open-source), `Commit Mono` (open-source), `Departure Mono` (open-source), `ABC Diatype Mono`, `Söhne Mono`, `GT America Mono`

### AI-Looking Fonts to Skip
`Geist`, `Space Grotesk`, `Bricolage Grotesque`, `Instrument Sans`, `Instrument Serif`, `JetBrains Mono`, `Space Mono`

## Human Psychology Behind Every Design Decision
Before choosing a layout, font, or color, design for how human eyes and brains actually process a page:
1. **Visual Hierarchy & Scanning (Not Reading)**: Visitors scan in F/Z patterns first. One unmistakable focal anchor beats five competing cards, pills, and eyebrows fighting for attention.
2. **Cognitive Load & Hick's Law**: Every extra border, divider, pill, or telemetry widget forces the brain to classify another object. Strip decorative chrome so only decisions that matter remain.
3. **Gestalt Proximity Over Boxes**: Group related items through whitespace, alignment, and scale rather than wrapping every item in a `1px` bordered container.
4. **Von Restorff Effect (Isolation for CTAs)**: A primary action only feels clickable when it breaks the surrounding calm palette (temperature shift or saturation jump, never five glowing buttons on one screen).
5. **Typography Sets Emotional Trust**: Clean Swiss grotesques (`Switzer`, `ABC Diatype`) signal precision; warm grotesques (`PP Mori`, `Aeonik`) feel approachable; expressive grotesques (`Apfel Grotezk`, `Familjen Grotesk`) signal editorial personality—whereas overused AI defaults (`Instrument Serif`, `Space Grotesk`, `Geist`) trigger immediate "template fatigue."
6. **Natural Eye Flow & Pacing**: Alternate dense proof with open breathing room and directional motion so the scroll feels like a guided story rather than a repetitive grid.

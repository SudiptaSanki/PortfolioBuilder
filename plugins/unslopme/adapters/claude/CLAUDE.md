# Project instructions — UnslopMe

This project is held to the UnslopMe craft standard. It applies to every page,
component and string you add.

## Before you write markup

Decide three things and write them down in the change description:

1. **Which hero architecture** you are using, from the eight non-split options.
2. **Which palette** and where its 60 / 30 / 10 split lands.
3. **Which typeface** carries the page, and why it is not one of the defaults.

If you cannot answer one of them, you are about to produce a template.

## Rules that are checked in review

### Colour
- **60 / 30 / 10** roles named as variables: canvas, surface, accent, ink, muted.
- **No pure black canvas** (`#000`, `#09090b`) and **no warm cream canvas**
  (`#faf6ee` and relatives). Tinted near-black or a cool tinted neutral.
- **No indigo/violet accent** (H 228-292) and no purple→indigo gradient.
- Contrast measured on the real surface: body ≥ 4.5:1, large text ≥ 3:1.

### Layout and type
- **No two-column split hero.** Headline left, mockup right is rejected.
- **No default AI font stack**: Inter, Geist, Space Grotesk, Instrument Serif,
  JetBrains Mono, Space Mono, Bricolage Grotesque.
- **No uniform three-card row** with image above text; break the rhythm.
- **One pill badge maximum** per page, for real status only.
- **No lorem ipsum**, no placeholder logos, no invented customer names.
- **Every animation** has a `prefers-reduced-motion` guard.
- **Every control** has a visible focus state and a working state change.

## Copy

Write like a person who knows the subject. Start with the fact. Cut inflated
verbs (`elevate`, `leverage`, `unlock`, `seamless`, `empower`) and stock AI nouns
(`tapestry`, `testament`, `realm`, `myriad`, `holistic`). No "not just X, but Y".
No one-line closers. CTAs name the action: "Book a table", not "Learn more".

## Commands

```bash
# audit the working tree
npx @unslopme/cli audit .

# check one file as JSON for CI
npx @unslopme/cli audit src/pages/index.html --json

# check copy
npx @unslopme/cli copy src/content/*.md

# generate a palette and a hero
npx @unslopme/cli palette --harmony split-complementary
npx @unslopme/cli hero --pick
```

With the MCP server configured, use `audit_unslop`, `audit_security`,
`suggest_palette`, `suggest_hero_architecture`, `check_copy_humanizer`,
`get_craft_checklist`, `generate_verify_config` and `recommend_stack` directly.

Before inventing motion, a component library, a face or a mockup, run
`npx @unslopme/cli stack <shelf>` (shelves: motion, ui, fonts, mockups, visuals,
reference) or call `recommend_stack` with the brief. React Bits and Animate UI
ship MIT with a Commons Clause — usable inside a product, not resellable as a
component pack. Fontshare families are free for commercial use but may not be
redistributed inside a template: each project downloads and self-hosts its own
WOFF2.

## Definition of done

- Audit score ≥ 85 (grade B) with no high-severity findings.
- 0px horizontal overflow at 1440×900, 390×844 and 844×390.
- Zero console errors, zero broken images.
- Keyboard tab order tested, focus visible on every stop.
- Screenshots reviewed at all three viewports.
## v1.4.0 Restraint & Runtime Gates

Run `list_gates` before shipping to verify all three runtime gates:

- **`hover-delta`**: interactive controls must show visible hover or focus-visible delta.
- **`zero-cls-streaming`**: keep load CLS under 0.1 with reserved container space.
- **`restraint-cssom`**: enforce 44px minimum touch targets, guard hover styles behind `@media (hover: hover)`, avoid `ease-in` on UI transitions, and set `overscroll-behavior: contain` on scrollable overlays and drawers.

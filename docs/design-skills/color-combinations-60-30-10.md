# Premium Color Combinations & 60-30-10 System Guide

Distilled from **Happy Hues** (`happyhues.co`), **Realtime Colors** (`realtimecolors.com`), **Huemint**, **Radix Colors** (`radix-ui.com/colors`), **Stripe Accessible Color Systems**, **Refactoring UI**, **Sanzo Wada** (*A Dictionary of Color Combinations*), **Josef Albers** (*Interaction of Color*), and **OKLCH** (Bjorn Ottosson).

## Core Rule: No Default Black or Warm Cream
- Never default to pure `#09090b` black or `#f4f1ea` / `#f6f4ef` warm cream.
- Pick a deliberate **60-30-10** split for every template or UI system:
  - **60% Dominant Canvas**: Tinted neutral or rich atmospheric hue (e.g. maritime cobalt `#0d2444`, botanical sage `#d9ecdc`, royal aubergine `#261336`, slate mist `#e9edf2`, terracotta clay `#f3e6df`).
  - **30% Secondary Surfaces**: Elevated cards, editorial bands, sidebars, and hue-tinted neutrals (`slate`, `sage`, `mauve`, `sand` from Radix rather than flat gray).
  - **10% Primary Action & Button Accent**: High-chroma Step 9/10 fill for primary buttons, active pills, badges, and focus rings (never drowned out by decorative accents).

## Role Mapping (Happy Hues + Radix 12-Step Discipline)
1. **Canvas & Surface (Steps 1–2)**: Page background vs. card surface must stay clearly separated.
2. **Interactive Component States (Steps 3–5)**: Rest (`3`), hover (`4`), active/selected (`5`) for secondary buttons and filter pills.
3. **Borders & Focus Rings (Steps 6–8)**: Hairlines (`6`), input borders & focus rings (`7`), hovered borders (`8`).
4. **Primary Buttons (Steps 9–10)**: Purest chroma (`9`) at rest, shifted step (`10`) on hover.
   - Use **white ink** on deep Step 9 fills (cobalt, plum, forest, persimmon, crimson, indigo).
   - Use **dark ink** on bright Step 9 fills (`sky`, `mint`, `lime`, `citron`, `yellow`, `amber`).
5. **Typography (Steps 11–12)**: Muted/secondary copy (`11`), headlines & body (`12`), verified >= 4.5:1 WCAG AA (3:1 large text) and APCA `Lc >= 60` on the exact surface they sit on.

## Proven Ready-to-Use 60-30-10 Combinations
- **Split-Complementary Maritime**: 60% `#0d2444` cobalt · 30% `#1b3e70` / `#e8f1fa` ice-blue · 10% `#ff5a26` persimmon buttons.
- **Triadic Botanical**: 60% `#d9ecdc` sage-mint · 30% `#163829` forest pine · 10% `#8e2458` plum-berry buttons.
- **Albers Simultaneous Contrast**: 60% `#261336` aubergine · 30% `#381d4f` / `#efe6fa` lilac · 10% `#d9ff3f` citron buttons (`#1c0d29` ink).
- **Wada Sakura & Indigo**: 60% `#f6ede9` sakura blush · 30% `#fdf8f5` / `#22364f` deep indigo · 10% `#2f4a6b` indigo / `#c84b31` vermilion buttons.
- **OKLCH Perceptual Teal**: 60% `#edf9f7` ice-teal · 30% `#0c3b38` deep teal · 10% `#00837e` teal / `#e06d3b` coral buttons.
- **Stripe Lapis & Amber**: 60% `#eef2f9` cool lapis-tint · 30% `#16233b` navy panels · 10% `#d97706` amber / `#3c6ad3` cobalt buttons.

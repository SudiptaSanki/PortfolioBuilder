# Color Harmony Rules & Curated Theme Library

Beyond the **60-30-10 proportion rule**, this skill collects the **7 color-wheel harmony systems** and curated palette themes by **taste, mood, and industry** (from **Coolors**, **Color Hunt**, **Adobe Color**, **Muzli Colors**, **Paletton**, **NN/G**, **Figma**, **IxDF**, **Looka**, **Happy Hues**, **Radix Colors**, and **Stripe**).

## The 7 Color Harmony Rules (How Hues Relate)
1. **Monochromatic** — Tints, tones, and shades of a single hue (`15%–95%` lightness). Best for calm editorial, luxury packaging, or ultra-focused tools (e.g. deep emerald + mint mist + jade buttons).
2. **Analogous** — 3 adjacent hues on the wheel (e.g. blue + teal + seafoam, or amber + terracotta + rust). Low tension, natural flow; pick one dominant, one surface, one button accent.
3. **Complementary** — Opposites on the wheel (cobalt + tangerine, plum + citron, pine + crimson). Maximum energy for buttons and calls to action; keep one muted so they don't vibrate.
4. **Split-Complementary** — Base hue + the two neighbors of its opposite (e.g. royal blue + coral + mustard). High contrast like complementary, but easier to balance across large UI layouts.
5. **Triadic** — 3 hues 120° apart (e.g. Prussian blue + persimmon + mustard, or periwinkle + rose + lime). Playful, expressive, great for creative studios, SaaS, and bento portfolios.
6. **Tetradic / Double-Complementary** — 2 complementary pairs (4 hues forming a rectangle/square on the wheel). Rich and bold; requires one clear dominant 60% ground and strict hierarchy so cards don't compete.
7. **Achromatic + Single Pop (Brutalist / Swiss)** — Crisp cool-slate or warm-stone neutrals paired with one unapologetic primary pop (vermilion `#dc3e26`, electric cobalt `#2563eb`, or acid lime `#bbc850`).

## Curated Theme Bank by Taste & Industry (Never Default to Plain Black or Warm Cream)

### 1. Vibrant Retro & Creative Studios (Triadic / Split-Complementary)
- **Prussian, Persimmon & Mustard**: `#3b5ba5` canvas/headers · `#eef2fa` cards · `#e87a5d` primary buttons · `#f3b941` badges.
- **Teal, Blush & Tangerine**: `#edc8d2` soft blush · `#80c4b7` teal surfaces · `#e3856b` tangerine CTAs · `#1f2e2b` ink.
- **Periwinkle, Rose & Lime**: `#678cec` periwinkle · `#eef2fd` cards · `#d49bae` rose tags · `#bbcb50` lime buttons (`#182033` ink).
- **Primary Twist (Swiss Bold)**: `#81cad6` sky-teal · `#f4fafb` cards · `#dc3e26` vermilion buttons · `#edcd44` citrus highlights.

### 2. Nature, Wellness & Botanical (Analogous / Monochrome)
- **Sage & Pine**: `#edf4f2` mist · `#7c8363` olive-sage · `#31473a` deep pine surfaces & buttons.
- **Glacier, Teal & Emerald**: `#d9dad9` river-stone · `#68a4a5` glacier teal · `#4c8055` emerald buttons & accents.
- **Botanical Sage & Plum**: `#d9ecdc` sage-mint · `#163829` forest pine · `#8e2458` plum-berry buttons.

### 3. Editorial, Fashion & Luxury (Jewel / High-Contrast)
- **Canary, Lilac & Charcoal**: `#d3cae2` lilac · `#f6ede3` soft shell · `#e6c17a` canary-gold · `#404041` ink/buttons.
- **Fuchsia, Lilac & Saffron**: `#ded4e8` lavender · `#c7395f` berry-fuchsia buttons · `#e8ba40` saffron highlights.
- **Baby Blue, Peach & Ruby**: `#cee6f2` powder blue · `#e9b796` peach · `#e3867d` coral · `#962e2a` ruby buttons.

### 4. Tech, Architecture & Audio-Visual (Deep Hue-Keyed, Not Flat Black)
- **Maritime Cobalt & Persimmon**: `#0d2444` cobalt · `#1b3e70` / `#e8f1fa` cards · `#ff5a26` persimmon buttons.
- **Royal Aubergine & Citron**: `#261336` aubergine · `#381d4f` / `#efe6fa` lilac · `#d9ff3f` citron buttons (`#1c0d29` ink).
- **Ice-Blue & Deep Navy**: `#cadcfc` ice-blue · `#8ab6f9` mid-sky · `#00246b` deep navy surfaces & buttons.
- **Sky, Rose, Fuchsia & Sun**: `#6fc7e1` sky · `#eabdc9` rose · `#efd557` yellow · `#ce6ea3` fuchsia buttons.

## Execution Checklist for Every Build
1. Pick **one harmony rule** + **one named theme** suited to the brand's industry and mood (never repeat the previous build's palette).
2. Map roles explicitly: **Canvas**, **Elevated Card**, **Muted Surface**, **Primary Button + Hover**, **Secondary Button**, **Border/Ring**, **High-Contrast Ink**, **Muted Ink**.
3. Verify **WCAG 2.2** (>= 4.5:1 normal text, >= 3:1 large text) on *every* button label, badge, and card surface.

## Modern UI Color Rules Beyond 60-30-10
1. **Material 3 HCT Tone Distance**: Contrast is governed by **Tone** (luminance) gap, not hue — keep >= 40 tone steps between text and surface (50+ for 7:1 AAA), freeing you to rotate hues without breaking legibility.
2. **OKLCH Perceptual Ramps + Chroma Tapering**: Build ramps in `oklch(L C H)` instead of HSL; taper chroma (`C`) down at high lightness (`85%+`) and deep darkness (`20%-`) so tints stay airy and darks stay rich.
3. **Tinted Neutrals ("Pure Gray Is Dead")**: Give every neutral `0.01` chroma in the brand hue (`mauve`, `olive`, `mist`, `taupe`, `slate`, `sage`) so backgrounds and hairlines feel unified.
4. **Chromatic Shadows (Never Muddy Black)**: Tint `box-shadow` toward the background hue or complement (`color-mix(in oklch, var(--bg-ink) 14%, transparent)`) so elevation reads as real light rather than gray dirt.
5. **Perceptual Gradients (`in oklch` / `in oklab`)**: Always specify `linear-gradient(in oklab, ...)` or `in oklch` to eliminate muddy gray midpoints, and dither large low-contrast gradients to avoid banding.
6. **Temperature Anchoring**: Cool hues recede and stabilize structure (headers, rails, panels); warm hues advance and grab attention (primary buttons, badges, live indicators).
7. **Display-P3 Wide-Gamut Accents**: Use `@supports (color: color(display-p3 1 0 0))` for vivid modern-screen CTA accents with safe sRGB fallbacks.
8. **90/8/2 App Discipline vs 60/30/10 Editorial**: Use 60-30-10 for expressive portfolios and marketing pages; use 90/8/2 (4 surface steps + 2 stroke steps + 3 ink levels + 1–2% crisp accent) for dense developer tools.

## UIUXMaestro / Charles Liu Accent-System Rules (Saved 2026-12-04)
From `UIUXMaestro` (reposting `charles.unemplyoed` / Landing-Craft color system):
- **A calm 2-color base is not enough—one deliberate high-energy accent makes the action clickable and worth paying for:**
  1. **Dusk Blue + Midnight Navy + Sunset Orange** (calm cool base → urgent clickable CTA)
  2. **Oxblood Red + Apricot Glow + Electric Cyan** (warm sleepy base → high-voltage scroll-stopper accent)
  3. **Chalk White (`#F3F2EE`) + Ink Black (`#0B0B0C`) + Acid Green (`#B6FF2E`)** (sharp monochrome base → electric lime-acid product accent)
- **Dark-Mode Elevation & Ink Rule (from UIUXMaestro)**: Never use flat `#000000` behind everything; start around `#121212` and step each elevated layer lighter (`#272727` bar, `#383838` dialog) because on dark surfaces, lighter = higher. Dim pure white ink (`87%` / `60%` / `38%`) so text doesn't halo, and tune light-mode accents specifically for dark surfaces.
- **"Your Headline Makes a Promise, the Accent Keeps It" (Charles Liu, 2026-12-04)**:
  1. **Citrus Beverage / Soda**: Orange (`#FF5E00`) + Cream (`#FFF0CC`) + **Lime (`#C4F042`)** — the lime accent delivers the *refreshing* promise.
  2. **Hair Salon / Colour Studio**: Deep Teal (`#004D40`) + Bone White (`#F9F6F2`) + **Fuchsia (`#E91E63`)** — the fuchsia accent sells *vivid colour*.
  3. **Planetarium / Poster**: Warm Umber (`#5D4037`) + Cream + **Galaxy Cyan (`#00BCD4`)** — the cyan accent delivers the *cosmic* promise.
- **"When Two Colors Fight, Lower the Chroma of One" (Charles Liu, 2026-12-04)**:
  Never let two high-chroma colors compete equally on the same screen:
  1. Neon purple + cyan → drop purple to **Night Blue** so **Cyan** pops.
  2. Bright blue + orange → deepen blue to **Navy** so **Sun-Orange** stands out.
  3. Loud orange + blue → mute orange to **Soft Peach** so **Cobalt Blue** becomes the focal point.

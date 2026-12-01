/* ============================================================
   Page Lab palettes.

   Each row is [name, mode, tone, 60% canvas, 30% surface, 10% accent]
   and, from the research sets on, [tradition, note] as well.
   Text, muted, line, accent-soft, accent-glow and accent-ink are
   derived at run time from the three colours, with contrast floors,
   so every palette stays readable whatever the tone.
   ============================================================ */
export const LAB_PALETTES = [
  /* ---- Editorial / Print - light ---- */
  ["Paper & Ink", "light", "Editorial / Print", "#F7F3EA", "#FFFDF8", "#B42318"],
  ["Broadsheet", "light", "Editorial / Print", "#F4EFE4", "#FFFCF5", "#1F2937"],
  ["Letterpress", "light", "Editorial / Print", "#EFE9DC", "#FBF7EE", "#7C2D12"],
  ["Magazine Sable", "light", "Editorial / Print", "#F6F1E7", "#FFFCF6", "#8B1E3F"],
  ["Newsprint", "light", "Editorial / Print", "#F2F0EB", "#FAF8F3", "#0F766E"],
  ["Vellum Olive", "light", "Editorial / Print", "#F3F0E2", "#FCFAEF", "#4D5D2A"],
  ["Manuscript", "light", "Editorial / Print", "#F8F4EA", "#FFFDF7", "#A16207"],
  ["Ink & Vermilion", "light", "Editorial / Print", "#F5F1E8", "#FFFDF9", "#C2410C"],
  /* ---- Editorial / Print - dark ---- */
  ["Midnight Press", "dark", "Editorial / Print", "#12120F", "#1B1B16", "#E2C285"],
  ["Carbon Print", "dark", "Editorial / Print", "#0F1113", "#191C1F", "#F2E9D8"],
  ["Night Broadsheet", "dark", "Editorial / Print", "#141310", "#1E1C17", "#D9A05B"],
  ["Oxblood Desk", "dark", "Editorial / Print", "#150E10", "#20161A", "#E36A5C"],
  ["Slate Press", "dark", "Editorial / Print", "#101318", "#191E25", "#8FB3E8"],
  ["Pine Editorial", "dark", "Editorial / Print", "#0F1411", "#181F1A", "#A8D08D"],
  ["Sepia Night", "dark", "Editorial / Print", "#141210", "#1E1A15", "#E0B070"],
  ["Ink Well", "dark", "Editorial / Print", "#0E0F12", "#181A1F", "#C7D2E5"],

  /* ---- SaaS / Crisp - light ---- */
  ["Crisp White", "light", "SaaS / Crisp", "#F8FAFC", "#FFFFFF", "#2563EB"],
  ["Slate Studio", "light", "SaaS / Crisp", "#F1F5F9", "#FFFFFF", "#4F46E5"],
  ["Signal Blue", "light", "SaaS / Crisp", "#F4F8FF", "#FFFFFF", "#0B5FFF"],
  ["Mint Dashboard", "light", "SaaS / Crisp", "#F4FBF8", "#FFFFFF", "#0E9F6E"],
  ["Graphite Cloud", "light", "SaaS / Crisp", "#F3F4F6", "#FFFFFF", "#111827"],
  ["Sky Product", "light", "SaaS / Crisp", "#F5FAFE", "#FFFFFF", "#0284C7"],
  ["Indigo Desk", "light", "SaaS / Crisp", "#F6F6FD", "#FFFFFF", "#4338CA"],
  ["Violet Ship", "light", "SaaS / Crisp", "#F9F7FE", "#FFFFFF", "#7C3AED"],
  /* ---- SaaS / Crisp - dark ---- */
  ["Crisp Night", "dark", "SaaS / Crisp", "#0B1220", "#121A2A", "#3B82F6"],
  ["Slate Console", "dark", "SaaS / Crisp", "#0F141B", "#171E27", "#6366F1"],
  ["Midnight Product", "dark", "SaaS / Crisp", "#0A1120", "#101A2E", "#2D8CFF"],
  ["Mint Terminal", "dark", "SaaS / Crisp", "#0A1412", "#101E1B", "#10B981"],
  ["Graphite Ops", "dark", "SaaS / Crisp", "#101114", "#191B20", "#E5E7EB"],
  ["Sky Ops", "dark", "SaaS / Crisp", "#0A1420", "#111E2C", "#38BDF8"],
  ["Indigo Night", "dark", "SaaS / Crisp", "#0E0F1E", "#171A2E", "#818CF8"],
  ["Violet Lab", "dark", "SaaS / Crisp", "#120E1E", "#1B1630", "#A78BFA"],

  /* ---- Cyber / Neon - light ---- */
  ["HUD White", "light", "Cyber / Neon", "#F5F7FA", "#FFFFFF", "#00B3A4"],
  ["Chrome Light", "light", "Cyber / Neon", "#EFF2F6", "#FFFFFF", "#FF2D87"],
  ["Circuit", "light", "Cyber / Neon", "#F2F5F2", "#FFFFFF", "#16A34A"],
  ["Laser Paper", "light", "Cyber / Neon", "#F7F4FB", "#FFFFFF", "#7C3AED"],
  ["Acid Sheet", "light", "Cyber / Neon", "#F7F9F0", "#FFFFFF", "#65A30D"],
  ["Neon Sign", "light", "Cyber / Neon", "#FFF5FA", "#FFFFFF", "#DB2777"],
  ["Blueprint", "light", "Cyber / Neon", "#F1F6FF", "#FFFFFF", "#1D4ED8"],
  ["Ember Print", "light", "Cyber / Neon", "#FFF7F2", "#FFFFFF", "#F97316"],
  /* ---- Cyber / Neon - dark ---- */
  ["Neon Grid", "dark", "Cyber / Neon", "#07090F", "#0E131C", "#22D3EE"],
  ["Synthwave", "dark", "Cyber / Neon", "#0A0714", "#150E27", "#F472B6"],
  ["Terminal", "dark", "Cyber / Neon", "#05080A", "#0B1210", "#22C55E"],
  ["Ultraviolet", "dark", "Cyber / Neon", "#0B0818", "#171033", "#A855F7"],
  ["Acid HUD", "dark", "Cyber / Neon", "#080B07", "#121A10", "#A3E635"],
  ["Magenta Void", "dark", "Cyber / Neon", "#0C060F", "#1A0F1C", "#EC4899"],
  ["Laser Blue", "dark", "Cyber / Neon", "#06090F", "#101A2B", "#3B82F6"],
  ["Ember Code", "dark", "Cyber / Neon", "#0B0805", "#171009", "#FB923C"],

  /* ---- Warm Earth / Organic - light ---- */
  ["Clay & Linen", "light", "Warm Earth / Organic", "#FAF3EA", "#FFFBF4", "#B45309"],
  ["Terracotta", "light", "Warm Earth / Organic", "#FBF1E9", "#FFF9F3", "#C2410C"],
  ["Moss", "light", "Warm Earth / Organic", "#F4F6EC", "#FBFCF4", "#4D7C0F"],
  ["Sand Dune", "light", "Warm Earth / Organic", "#F8F1E3", "#FFFCF3", "#92600C"],
  ["Coffee Roast", "light", "Warm Earth / Organic", "#F6EFE7", "#FFFAF4", "#78350F"],
  ["Olive Grove", "light", "Warm Earth / Organic", "#F3F4E9", "#FAFBF2", "#3F6212"],
  ["Honey Wheat", "light", "Warm Earth / Organic", "#FAF4E4", "#FFFCF2", "#A16207"],
  ["River Stone", "light", "Warm Earth / Organic", "#F2F1EC", "#FBFAF5", "#0F766E"],
  /* ---- Warm Earth / Organic - dark ---- */
  ["Dusk Soil", "dark", "Warm Earth / Organic", "#12100C", "#1C1913", "#D97706"],
  ["Night Clay", "dark", "Warm Earth / Organic", "#14100E", "#1F1915", "#E8834A"],
  ["Deep Moss", "dark", "Warm Earth / Organic", "#0E130E", "#171F17", "#86A347"],
  ["Umber", "dark", "Warm Earth / Organic", "#12100B", "#1D1912", "#C99A3F"],
  ["Roast", "dark", "Warm Earth / Organic", "#100D0A", "#1A1510", "#D2A06A"],
  ["Forest Floor", "dark", "Warm Earth / Organic", "#0D120D", "#151D15", "#7FA36B"],
  ["Amber Night", "dark", "Warm Earth / Organic", "#130F09", "#1E1811", "#E3A008"],
  ["Cold Stone", "dark", "Warm Earth / Organic", "#111312", "#1A1D1C", "#5EC9B5"],

  /* ---- Luxury / Gold - light ---- */
  ["Champagne", "light", "Luxury / Gold", "#F7F3E9", "#FFFCF4", "#8A6A1F"],
  ["Ivory Plaza", "light", "Luxury / Gold", "#F9F5EC", "#FFFDF7", "#9A7B2F"],
  ["Sable Cream", "light", "Luxury / Gold", "#F6F0E4", "#FFFBF1", "#6B4E16"],
  ["Pearl Grey", "light", "Luxury / Gold", "#F5F4F1", "#FFFFFF", "#1F2937"],
  ["Rose Gold", "light", "Luxury / Gold", "#FBF2EE", "#FFFAF7", "#B76E4F"],
  ["Deep Emerald", "light", "Luxury / Gold", "#EFF5F1", "#FFFFFF", "#0B6E4F"],
  ["Royal Plum", "light", "Luxury / Gold", "#F7F0F6", "#FFFBFE", "#6B214F"],
  ["Antique Silver", "light", "Luxury / Gold", "#F2F2F0", "#FFFFFF", "#4B5563"],
  /* ---- Luxury / Gold - dark ---- */
  ["Obsidian Gold", "dark", "Luxury / Gold", "#0B0B0C", "#151517", "#D4AF37"],
  ["Midnight Velvet", "dark", "Luxury / Gold", "#0C0A12", "#16121E", "#C9A227"],
  ["Noir Pearl", "dark", "Luxury / Gold", "#0A0B0D", "#141519", "#C8B27A"],
  ["Emerald Club", "dark", "Luxury / Gold", "#08120E", "#0F1F18", "#C7A94B"],
  ["Bronze Atelier", "dark", "Luxury / Gold", "#151009", "#211809", "#E0B872"],
  ["Plum Royale", "dark", "Luxury / Gold", "#100A12", "#1A111F", "#D48FC0"],
  ["Graphite Gold", "dark", "Luxury / Gold", "#101112", "#1A1C1E", "#BFA36A"],
  ["Ink & Brass", "dark", "Luxury / Gold", "#0D0C0A", "#171512", "#C9A15E"],

  /* ---- Pastel / Soft - light ---- */
  ["Blush", "light", "Pastel / Soft", "#FDF4F5", "#FFFAFB", "#DB2777"],
  ["Lavender Mist", "light", "Pastel / Soft", "#F8F5FD", "#FEFCFF", "#7C3AED"],
  ["Mint Cream", "light", "Pastel / Soft", "#F4FBF7", "#FCFFFD", "#059669"],
  ["Powder Blue", "light", "Pastel / Soft", "#F4F8FD", "#FCFDFF", "#2563EB"],
  ["Peach Fuzz", "light", "Pastel / Soft", "#FFF7F1", "#FFFCF8", "#EA580C"],
  ["Butter", "light", "Pastel / Soft", "#FFFBEF", "#FFFEF9", "#CA8A04"],
  ["Seafoam", "light", "Pastel / Soft", "#F3FAF9", "#FCFFFF", "#0D9488"],
  ["Lilac Fog", "light", "Pastel / Soft", "#F9F7FE", "#FFFEFF", "#8B5CF6"],
  /* ---- Pastel / Soft - dark ---- */
  ["Dusk Blush", "dark", "Pastel / Soft", "#1A1216", "#241A1F", "#F9A8D4"],
  ["Dusky Lilac", "dark", "Pastel / Soft", "#16131F", "#201B2B", "#C4B5FD"],
  ["Night Mint", "dark", "Pastel / Soft", "#101A16", "#18241F", "#6EE7B7"],
  ["Deep Powder", "dark", "Pastel / Soft", "#111725", "#1A2131", "#93C5FD"],
  ["Ember Peach", "dark", "Pastel / Soft", "#1C1410", "#261A14", "#FDBA74"],
  ["Candle", "dark", "Pastel / Soft", "#1B170E", "#251F14", "#FDE68A"],
  ["Deep Seafoam", "dark", "Pastel / Soft", "#0E1917", "#17241F", "#5EEAD4"],
  ["Violet Dusk", "dark", "Pastel / Soft", "#161221", "#201A2E", "#D8B4FE"],

  /* ---- Brutalist / High-Contrast - light ---- */
  ["Concrete", "light", "Brutalist / High-Contrast", "#EDEDEA", "#FFFFFF", "#111111"],
  ["Acid Yellow", "light", "Brutalist / High-Contrast", "#F5F500", "#FFFFFF", "#111111"],
  ["Cobalt Block", "light", "Brutalist / High-Contrast", "#F0F0F0", "#FFFFFF", "#1D4ED8"],
  ["Red Alert", "light", "Brutalist / High-Contrast", "#F4F4F2", "#FFFFFF", "#DC2626"],
  ["Mono Grid", "light", "Brutalist / High-Contrast", "#F7F7F7", "#FFFFFF", "#000000"],
  ["Hot Pink Brut", "light", "Brutalist / High-Contrast", "#F2F2F0", "#FFFFFF", "#DB2777"],
  ["Signal Orange", "light", "Brutalist / High-Contrast", "#F2F1ED", "#FFFFFF", "#F97316"],
  ["Green Screen", "light", "Brutalist / High-Contrast", "#EFF2EE", "#FFFFFF", "#15803D"],
  /* ---- Brutalist / High-Contrast - dark ---- */
  ["Acid on Black", "dark", "Brutalist / High-Contrast", "#0A0A0A", "#161616", "#E5FF00"],
  ["Cobalt Void", "dark", "Brutalist / High-Contrast", "#0A0A0C", "#141418", "#3B82F6"],
  ["Red Room", "dark", "Brutalist / High-Contrast", "#0C0909", "#161010", "#EF4444"],
  ["Mono Black", "dark", "Brutalist / High-Contrast", "#060606", "#111111", "#FFFFFF"],
  ["Pink Void", "dark", "Brutalist / High-Contrast", "#0B070A", "#150F13", "#EC4899"],
  ["Orange Grid", "dark", "Brutalist / High-Contrast", "#0D0A07", "#17120C", "#FB923C"],
  ["Lime Bomb", "dark", "Brutalist / High-Contrast", "#080A06", "#11140D", "#A3E635"],
  ["Steel Brut", "dark", "Brutalist / High-Contrast", "#0E0F10", "#181A1C", "#E2E8F0"],

  /* ---- Oceanic / Cool - light ---- */
  ["Sea Glass", "light", "Oceanic / Cool", "#F2F9FA", "#FCFFFF", "#0E7490"],
  ["Arctic", "light", "Oceanic / Cool", "#F6FAFC", "#FFFFFF", "#0369A1"],
  ["Tide Pool", "light", "Oceanic / Cool", "#F3F8F8", "#FDFFFF", "#0F766E"],
  ["Coastal Fog", "light", "Oceanic / Cool", "#F4F7F9", "#FFFFFF", "#155E75"],
  ["Deep Lagoon", "light", "Oceanic / Cool", "#EFF7F8", "#FBFFFF", "#0891B2"],
  ["Salt Flat", "light", "Oceanic / Cool", "#F5F9FB", "#FFFFFF", "#1D4ED8"],
  ["Reef", "light", "Oceanic / Cool", "#F2FAF7", "#FCFFFE", "#0D9488"],
  ["Harbour", "light", "Oceanic / Cool", "#F3F6F8", "#FFFFFF", "#334155"],
  /* ---- Oceanic / Cool - dark ---- */
  ["Deep Current", "dark", "Oceanic / Cool", "#06121A", "#0B1D28", "#22D3EE"],
  ["Abyss", "dark", "Oceanic / Cool", "#050B12", "#0A1520", "#38BDF8"],
  ["Kelp Forest", "dark", "Oceanic / Cool", "#07130F", "#0C1F18", "#34D399"],
  ["Midnight Tide", "dark", "Oceanic / Cool", "#081018", "#0D1A24", "#2DD4BF"],
  ["Cold Harbour", "dark", "Oceanic / Cool", "#0A0F14", "#121A22", "#7DD3FC"],
  ["Bioluminescence", "dark", "Oceanic / Cool", "#060E14", "#0B1822", "#67E8F9"],
  ["Steel Water", "dark", "Oceanic / Cool", "#0B0F13", "#141A21", "#94A3B8"],
  ["Dusk Reef", "dark", "Oceanic / Cool", "#07131A", "#0A1D26", "#5EEAD4"],

  /* ============================================================
     RESEARCH SETS
     Each row below carries a source tradition and a note, and the
     Page Lab reports the WCAG and APCA scores of the palette you pick.
       Sanzo Wada, A Dictionary of Color Combinations (1930s): three-colour
         pages adapted to 60-30-10 tokens. Hexes are screen approximations
         of the printed swatches, not reproductions.
       Josef Albers, Interaction of Color (1963): simultaneous contrast,
         shipped as pairs that share one accent on two grounds.
       Johannes Itten, The Art of Color: the seven contrasts, each named.
       OKLCH (Bjorn Ottosson, 2020): one lightness per set, shared chroma,
         converted to sRGB with gamut clipping.
       APCA (Andrew Somers, W3C silver draft): luminance-first pairs.
     ============================================================ */

  /* ---- OKLCH Perceptual ---- */
  ["Perceptual Cobalt", "light", "Perceptual / Even", "#F2F6FE", "#FBFCFF", "#3C6AD3", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 264. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Cobalt", "dark", "Perceptual / Even", "#11151C", "#1B202B", "#9BBCFE", "OKLCH Perceptual", "Night twin of Perceptual Cobalt: ground L .195, accent L .795 at H 264. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Indigo", "light", "Perceptual / Even", "#F5F5FE", "#FCFCFF", "#6B5DCF", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 285. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Indigo", "dark", "Perceptual / Even", "#14141C", "#1F1F2B", "#B5B3FD", "OKLCH Perceptual", "Night twin of Perceptual Indigo: ground L .195, accent L .795 at H 285. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Violet", "light", "Perceptual / Even", "#F7F4FC", "#FDFCFF", "#8951BF", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 305. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Violet", "dark", "Perceptual / Even", "#17131B", "#231E29", "#CDA9F8", "OKLCH Perceptual", "Night twin of Perceptual Violet: ground L .195, accent L .795 at H 305. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Magenta", "light", "Perceptual / Even", "#FCF3F8", "#FFFBFD", "#AE4090", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 340. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Magenta", "dark", "Perceptual / Even", "#1A1217", "#281C24", "#EE9FD3", "OKLCH Perceptual", "Night twin of Perceptual Magenta: ground L .195, accent L .795 at H 340. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Crimson", "light", "Perceptual / Even", "#FEF3F2", "#FFFBFB", "#C13B42", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 22. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Crimson", "dark", "Perceptual / Even", "#1C1212", "#2A1C1C", "#FE9E9B", "OKLCH Perceptual", "Night twin of Perceptual Crimson: ground L .195, accent L .795 at H 22. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Amber", "light", "Perceptual / Even", "#FCF4EE", "#FFFCF9", "#A16006", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 65. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Amber", "dark", "Perceptual / Even", "#1A130D", "#281E15", "#EFAC69", "OKLCH Perceptual", "Night twin of Perceptual Amber: ground L .195, accent L .795 at H 65. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Lime", "light", "Perceptual / Even", "#F4F7EF", "#FBFDF9", "#5F7E03", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 125. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Lime", "dark", "Perceptual / Even", "#13160E", "#1E2217", "#ABC975", "OKLCH Perceptual", "Night twin of Perceptual Lime: ground L .195, accent L .795 at H 125. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Emerald", "light", "Perceptual / Even", "#F0F8F2", "#FAFEFA", "#0B8845", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 152. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Emerald", "dark", "Perceptual / Even", "#101711", "#19241B", "#81D297", "OKLCH Perceptual", "Night twin of Perceptual Emerald: ground L .195, accent L .795 at H 152. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Teal", "light", "Perceptual / Even", "#EDF9F7", "#F8FEFD", "#00837E", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 190. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Teal", "dark", "Perceptual / Even", "#0C1716", "#142423", "#4FD4CC", "OKLCH Perceptual", "Night twin of Perceptual Teal: ground L .195, accent L .795 at H 190. Same chroma discipline as the light set (Ottosson, 2020)."],
  ["Perceptual Cyan", "light", "Perceptual / Even", "#EEF8FC", "#F9FDFF", "#027E9C", "OKLCH Perceptual", "Ground L .972 / C .012, accent L .55 / C .17 at H 222. Every hue in this set keeps the same lightness, so a blue and a yellow carry equal weight (Ottosson, 2020)."],
  ["Night Cyan", "dark", "Perceptual / Even", "#0D171A", "#142328", "#59CDF1", "OKLCH Perceptual", "Night twin of Perceptual Cyan: ground L .195, accent L .795 at H 222. Same chroma discipline as the light set (Ottosson, 2020)."],

  /* ---- Sanzo Wada ---- */
  ["Wada Asagi", "light", "Editorial / Print", "#EEE7D6", "#FBF7EC", "#B4553A", "Sanzo Wada", "Asagi blue-grey with burnt sienna, after a Wada three-colour page. Values lifted so body text holds on screen."],
  ["Wada Sumi", "light", "Editorial / Print", "#EFEADB", "#FAF6EA", "#8A6A2F", "Sanzo Wada", "Sumi ink grey with old gold. Wada uses this pairing for foil-stamped print, and it survives as a light UI ground."],
  ["Wada Sakura", "light", "Warm Earth / Organic", "#F6EDE9", "#FDF8F5", "#2F4A6B", "Sanzo Wada", "Sakura pink under indigo, Wada's soft-and-deep pairing, kept at a 60-30-10 split."],
  ["Wada Matcha", "light", "Warm Earth / Organic", "#EEF0E1", "#F9FAF0", "#7B6A3B", "Sanzo Wada", "Matcha green with clay brown, one of the earthy combinations Wada collected for stationery and packaging."],
  ["Wada Ai", "light", "Oceanic / Cool", "#E9EDF2", "#F6F9FC", "#A94F2E", "Sanzo Wada", "Ai indigo with persimmon, the blue-orange pair that runs through Wada's blue family."],
  ["Wada Kihada", "light", "Editorial / Print", "#F5F0DA", "#FDFAEA", "#2B2B26", "Sanzo Wada", "Kihada yellow with soft charcoal. The accent carries all the weight here, which is the point of a 10% colour."],
  ["Wada Fuji", "light", "Pastel / Soft", "#F0EEF5", "#FAF9FE", "#5A6B3E", "Sanzo Wada", "Fuji violet-grey with moss, a quiet triad that suits long-form pages."],
  ["Wada Akane", "light", "Luxury / Gold", "#F3EDEC", "#FCF9F8", "#7A3B4E", "Sanzo Wada", "Akane madder red on warm grey, the restrained end of Wada's red pages."],
  ["Wada Koke", "light", "Warm Earth / Organic", "#EFEDE2", "#FAF8EF", "#6B5334", "Sanzo Wada", "Koke moss with umber at low chroma, an autumn combination from the dictionary."],
  ["Wada Ruri", "light", "Oceanic / Cool", "#EDF1F7", "#F9FBFE", "#9A6E1E", "Sanzo Wada", "Ruri lapis under a saffron accent, a cool ground carrying a warm 10%."],
  ["Wada Cha", "light", "Editorial / Print", "#F2EEE4", "#FCF9F1", "#3E5C4B", "Sanzo Wada", "Cha tea brown with deep green, a pairing Wada takes from ceramics and print packaging."],
  ["Wada Beni", "light", "Brutalist / High-Contrast", "#F7F0EB", "#FEFAF7", "#8C2F39", "Sanzo Wada", "Beni safflower red with sumi, the sharpest of the light Wada sets."],
  ["Wada Night Ai", "dark", "Oceanic / Cool", "#10151B", "#1A212A", "#C8B27A", "Sanzo Wada", "Ai indigo at night with brass, the blue family inverted for a dark screen."],
  ["Wada Night Beni", "dark", "Luxury / Gold", "#161013", "#221A1E", "#D98B7A", "Sanzo Wada", "Beni red moved into a warm dark key, after Wada's red and ink plates."],
  ["Wada Night Matcha", "dark", "Warm Earth / Organic", "#101410", "#1A2018", "#A9BE7D", "Sanzo Wada", "Matcha green on near-black, keeping the low chroma of the original swatch."],
  ["Wada Night Ruri", "dark", "Oceanic / Cool", "#0E1218", "#171D26", "#8FB0D8", "Sanzo Wada", "Ruri lapis in a night key. The accent stays desaturated, like the printed page."],
  ["Wada Night Kihada", "dark", "Editorial / Print", "#14120C", "#1F1B12", "#D8B24E", "Sanzo Wada", "Kihada yellow as the 10% accent on a warm black, for dark editorial pages."],
  ["Wada Night Fuji", "dark", "Pastel / Soft", "#12111A", "#1C1A26", "#B9A9D6", "Sanzo Wada", "Fuji violet at night, a muted triad for reading in low light."],
  ["Wada Night Koke", "dark", "Warm Earth / Organic", "#101411", "#1A1F1A", "#93A87A", "Sanzo Wada", "Koke moss at night, the same earthy triad with its values shifted for a dark ground."],
  ["Wada Night Akane", "dark", "Luxury / Gold", "#150F12", "#201820", "#C98A9B", "Sanzo Wada", "Akane red softened for dark use, from Wada's muted red combinations."],
  ["Wada Night Ruri Ember", "dark", "Cyber / Neon", "#0D1216", "#161C22", "#E08A5A", "Sanzo Wada", "Lapis ground with an ember accent, a Wada pair pushed to screen brightness."],
  ["Wada Night Sumi Gold", "dark", "Luxury / Gold", "#0D0D0E", "#17171A", "#C9A45C", "Sanzo Wada", "Sumi black and gold, the darkest of the Wada night sets."],
  ["Wada Night Cha", "dark", "Editorial / Print", "#131110", "#1E1A17", "#B9906A", "Sanzo Wada", "Tea brown and clay on black, taken from Wada's warm neutrals."],
  ["Wada Night Sakura", "dark", "Pastel / Soft", "#16100F", "#211917", "#E2A192", "Sanzo Wada", "Sakura pink held pale against a warm black, the gentlest of the night sets."],

  /* ---- Albers & Itten ---- */
  ["Albers Teal, Warm Ground", "light", "Editorial / Print", "#F1E7D2", "#FBF4E6", "#2A6F66", "Albers & Itten", "Simultaneous contrast, warm half: the teal sits on a warm ground. Put it on the cool ground and the same hex reads bluer."],
  ["Albers Teal, Cool Ground", "light", "Oceanic / Cool", "#E4EDF1", "#F3F8FA", "#2A6F66", "Albers & Itten", "The same teal on a cool ground. Albers' point is that the accent has not changed, only its neighbour (Interaction of Color, 1963)."],
  ["Albers Coral, Buff Ground", "light", "Warm Earth / Organic", "#FAF0E4", "#FFF9F1", "#B8543C", "Albers & Itten", "Coral on buff, the first half of a figure-ground pair."],
  ["Albers Coral, Grey Ground", "light", "Brutalist / High-Contrast", "#E9E9E7", "#F7F7F6", "#B8543C", "Albers & Itten", "Coral on neutral grey. Same accent, warmer reading than on buff."],
  ["Albers Violet, Cream Ground", "light", "Editorial / Print", "#F6F1E4", "#FDFAF2", "#6B4C9A", "Albers & Itten", "Violet on cream, from Albers' studies of a colour shifting under its neighbour."],
  ["Albers Violet, Slate Ground", "light", "Oceanic / Cool", "#ECF0F4", "#F8FAFC", "#6B4C9A", "Albers & Itten", "Violet on cool slate. The accent holds while the ground moves its apparent temperature."],
  ["Albers Ochre, Buff Ground", "light", "Editorial / Print", "#F7F0DE", "#FDF8EC", "#8F5F1C", "Albers & Itten", "Ochre on buff, the light half of a pair."],
  ["Albers Ochre, Night Ground", "dark", "Luxury / Gold", "#141210", "#1F1B15", "#D9A552", "Albers & Itten", "The ochre family in a dark key, where the same hue reads brighter than it does on buff."],
  ["Itten Light-Dark", "light", "Brutalist / High-Contrast", "#F7F7F5", "#FFFFFF", "#111111", "Albers & Itten", "Contrast of light and dark, Itten's first contrast, with the accent doing the work at 10%."],
  ["Itten Cold-Warm", "light", "Oceanic / Cool", "#F3F7FA", "#FBFDFF", "#C2410C", "Albers & Itten", "Contrast of cold and warm: a cool 60% ground under a warm 10% accent."],
  ["Itten Complement", "light", "Editorial / Print", "#F8F6E9", "#FEFCF4", "#4B3F9E", "Albers & Itten", "Contrast of complementaries, yellow ground with a violet accent."],
  ["Itten Simultaneous", "light", "Warm Earth / Organic", "#EDE9E4", "#F9F6F2", "#66772C", "Albers & Itten", "Simultaneous contrast: the olive accent pulls a violet cast out of the neutral ground."],
  ["Itten Saturation", "light", "Pastel / Soft", "#F2F2F0", "#FCFCFB", "#0B6B4F", "Albers & Itten", "Contrast of saturation, a dull ground against one saturated accent."],
  ["Itten Extension", "light", "Editorial / Print", "#F4F0E7", "#FDFAF3", "#B4342E", "Albers & Itten", "Contrast of extension, Itten's proportion study. It is the reason a 60-30-10 split reads as balanced."],
  ["Itten Hue", "light", "SaaS / Crisp", "#F5F6F8", "#FFFFFF", "#1F6FB2", "Albers & Itten", "Contrast of hue alone, one blue accent on a near-neutral ground."],
  ["Itten Night Light-Dark", "dark", "Brutalist / High-Contrast", "#121212", "#1C1C1C", "#F2F2EE", "Albers & Itten", "Itten's light-dark contrast inverted: a pale accent on a near-black ground."],

  /* ---- APCA High-Contrast ---- */
  ["APCA Ink", "light", "Brutalist / High-Contrast", "#FFFFFF", "#F1F3F6", "#111111", "APCA High-Contrast", "Body text near Lc 106 and the accent near Lc 105. This is the pair APCA was built to describe."],
  ["APCA Slate", "light", "SaaS / Crisp", "#FFFFFF", "#F4F6F9", "#123E7C", "APCA High-Contrast", "Dark navy accent on white for 14px UI text, above Lc 75."],
  ["APCA Crimson", "light", "Editorial / Print", "#FFFFFF", "#FFF7F6", "#8F1D24", "APCA High-Contrast", "Deep crimson chosen for luminance rather than saturation, so it clears Lc 75 as text."],
  ["APCA Forest", "light", "Warm Earth / Organic", "#FBFDFA", "#FFFFFF", "#14532D", "APCA High-Contrast", "Forest green at a lightness that holds for small text on warm white."],
  ["APCA Plum", "light", "Luxury / Gold", "#FFFFFF", "#FAF7FB", "#5B2160", "APCA High-Contrast", "A dark plum that keeps its hue while meeting the high-contrast floor."],
  ["APCA Graphite", "light", "Brutalist / High-Contrast", "#F2F2F2", "#FFFFFF", "#1F1F1F", "APCA High-Contrast", "Near-black on light grey, aimed at borders and controls rather than body copy."],
  ["APCA Night Ink", "dark", "Brutalist / High-Contrast", "#0B0B0C", "#141416", "#FAFAF7", "APCA High-Contrast", "The dark counterpart: pale ink on near-black, Lc 100 and above."],
  ["APCA Night Cyan", "dark", "Cyber / Neon", "#080C10", "#10161C", "#7DE7F5", "APCA High-Contrast", "Cyan lifted in lightness so it clears Lc 75 as body text on a dark panel."],
  ["APCA Night Lime", "dark", "Cyber / Neon", "#0A0D08", "#12170E", "#C6F26B", "APCA High-Contrast", "A lime accent at a lightness that survives a dark ground."],
  ["APCA Night Rose", "dark", "Pastel / Soft", "#100C0F", "#1A1418", "#FFB3C8", "APCA High-Contrast", "Pale rose for dark UI text and links, Lc 75 and above on the panel."],
  ["APCA Night Amber", "dark", "Luxury / Gold", "#0D0B07", "#17130C", "#F5C97B", "APCA High-Contrast", "Amber at a light value that keeps numerals legible on black."],
  ["APCA Night Indigo", "dark", "SaaS / Crisp", "#0A0D14", "#121722", "#A9B8FF", "APCA High-Contrast", "An indigo tuned for dark dashboards, where a mid-blue would fail."],
  ["APCA Night Stone", "dark", "Editorial / Print", "#0E0F10", "#181A1C", "#E8E6DF", "APCA High-Contrast", "Warm stone white on near-black for long reading in the dark."],
  ["APCA Night Teal", "dark", "Oceanic / Cool", "#08110F", "#101B18", "#6FE3CE", "APCA High-Contrast", "Teal above Lc 76, for dark-mode charts and inline links."],
  ["APCA Mixed, Light", "light", "SaaS / Crisp", "#F8FAFC", "#FFFFFF", "#0B3D91", "APCA High-Contrast", "A default product pair: near-white ground, dark blue accent, Lc 90 and above."],
  ["APCA Mixed, Dark", "dark", "SaaS / Crisp", "#0C1017", "#151A23", "#93C5FD", "APCA High-Contrast", "The dark twin of the product pair, accent lifted for inverse polarity."],
];

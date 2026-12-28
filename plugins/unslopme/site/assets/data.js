/* UnslopMe — one dataset shared by the playground, adapters and rulebook.
   Copy is written plain: no hype words, no staged openers, no em-dash runs. */

window.UNSLOP = (function () {
  const indicators = [
    {
      n: 1, name: "Pill badges above headings", cat: "Chrome", sev: "blocker",
      tell: "A rounded label floats above every heading or inside every card, carrying no information the heading lacks.",
      fix: "Delete the pill. If the state matters, write it as a quiet line beside the title."
    },
    {
      n: 2, name: "Italics as decoration", cat: "Type", sev: "warning",
      tell: "Display words are italicized for editorial flavor, often in the middle of a sentence that did not need emphasis.",
      fix: "Keep roman type. Let size and spacing carry the emphasis."
    },
    {
      n: 3, name: "Instrument Serif by default", cat: "Type", sev: "warning",
      tell: "The same serif shows up on every generated landing page, so it reads as a template rather than a choice.",
      fix: "Pick a face the product earns: Switzer, Apfel Grotezk, or the brand's own."
    },
    {
      n: 4, name: "Crushed negative tracking", cat: "Type", sev: "warning",
      tell: "Every headline gets -0.04em or tighter, closing counters until letters touch.",
      fix: "Set tracking once at display sizes, around -0.02em, and leave body text at 0."
    },
    {
      n: 5, name: "Fake telemetry widgets", cat: "Chrome", sev: "warning",
      tell: "Small charts, gauges and uptime numbers decorate a page that has no data behind them.",
      fix: "Remove the readout or connect it to a real number. Decorative data is worse than none."
    },
    {
      n: 6, name: "Dividers between every row", cat: "Layout", sev: "warning",
      tell: "A hairline separates every list item, card and band until the page is a stack of boxes.",
      fix: "Use spacing to group rows. Keep one hairline where a real boundary exists."
    },
    {
      n: 7, name: "Washed shades and opacities", cat: "Color", sev: "warning",
      tell: "rgba(..., 0.08) and opacity 0.6 replace real color steps, so everything sits in fog.",
      fix: "Use three deliberate text roles and a small neutral ramp with crisp values."
    },
    {
      n: 8, name: "A border on every container", cat: "Chrome", sev: "warning",
      tell: "Every element is wrapped in a 1px rounded box, including things that are not cards.",
      fix: "Let related content share a surface. Reserve borders for inputs and true dividers."
    },
    {
      n: 9, name: "Unreadable node diagrams", cat: "Visuals", sev: "note",
      tell: "A busy network of circles and dashed connectors fills a section as art, not as explanation.",
      fix: "Draw four nodes at most, each with a label you can read at a glance."
    },
    {
      n: 10, name: "Subtitle that repeats the headline", cat: "Copy", sev: "blocker",
      tell: "The subheading restates the heading in longer words, adding length instead of information.",
      fix: "Make the subhead carry a fact the headline could not: who it is for, what it costs, what it replaces."
    },
    {
      n: 11, name: "Code breadcrumbs on a non-code page", cat: "Copy", sev: "warning",
      tell: "Paths like ~/projects / 2026 / index or // SECTION decorate a marketing page.",
      fix: "Remove them. Use a real label if the section needs orientation."
    },
    {
      n: 12, name: "Reflexive section numbering", cat: "Layout", sev: "warning",
      tell: "01 / 02 / 03 appears above every section header whether or not order matters.",
      fix: "Number only steps a reader must follow in sequence. Otherwise drop the numbers."
    },
    {
      n: 13, name: "Tiny tracked-out eyebrows", cat: "Type", sev: "warning",
      tell: "A small uppercase label sits above each heading, adding a layer of chrome to every block.",
      fix: "Write a plain heading and let the space above it do the separating."
    },
    {
      n: 14, name: "Gratuitous dither shaders", cat: "Visuals", sev: "note",
      tell: "A retro grain or dither effect covers the page as a shortcut to texture.",
      fix: "Choose a material that belongs to the product and render it once, properly."
    },
    {
      n: 15, name: "ASCII art in place of a visual", cat: "Visuals", sev: "note",
      tell: "A block of characters stands where a real image, object or chart should be.",
      fix: "Show the product. If there is no product image, use type alone."
    },
    {
      n: 16, name: "Squiggle underlines", cat: "Visuals", sev: "note",
      tell: "Hand-drawn wavy strokes underline headings and buttons as a decorative reflex.",
      fix: "Use one underline, aligned to the text, only where the link needs to be found."
    },
    {
      n: 17, name: "Monospace on everything", cat: "Type", sev: "warning",
      tell: "Labels, specs and metadata are set in mono on a site that has no code to show.",
      fix: "Reserve mono for code, file paths and figures. Set labels in the text face."
    },
    {
      n: 18, name: "All-caps tracked subtitles", cat: "Type", sev: "warning",
      tell: "text-transform: uppercase with 0.14em tracking turns every small label into a shout.",
      fix: "Use sentence case at label size. Caps only for initialisms the reader knows."
    },
    {
      n: 19, name: "Glowing mesh gradients", cat: "Color", sev: "blocker",
      tell: "A radial violet-to-indigo wash sits behind the hero and cards, lighting nothing.",
      fix: "Remove the wash. Put one bright surface or object where the reader should look."
    },
    {
      n: 20, name: "A period on every headline", cat: "Copy", sev: "note",
      tell: "Each title ends with a full stop to borrow gravity it has not earned.",
      fix: "Drop the stop on headings and buttons. Keep punctuation for sentences."
    }
  ];

  const bpFrame = '<rect x="10" y="10" width="280" height="148" rx="4" class="bp-dash"/>';

  const blueprints = [
    {
      id: "index-console",
      name: "Index-first console",
      summary: "A centered statement over a full-width instrument panel. The index rail lists what the product is checking and the panel streams the result.",
      structure: "Headline centered, 2 lines max. Console spans the container at 880 to 1020px. Rows carry a number, a label and a state; the readout sits in a fixed right column.",
      best: "Developer tools, audits, anything with a live run to show.",
      grid: "Centered head · full-width console · 1fr + 232px body",
      svg: `${bpFrame}
        <rect x="96" y="24" width="108" height="10" rx="2" class="bp-s"/>
        <rect x="112" y="40" width="76" height="5" rx="2" class="bp-f"/>
        <rect x="26" y="56" width="248" height="86" rx="4" class="bp-line"/>
        <rect x="26" y="56" width="64" height="86" class="bp-f"/>
        <rect x="26" y="56" width="3" height="20" class="bp-accent"/>
        <rect x="36" y="66" width="40" height="4" class="bp-s"/>
        <rect x="36" y="76" width="46" height="4" class="bp-f"/>
        <rect x="36" y="86" width="34" height="4" class="bp-f"/>
        <rect x="36" y="96" width="42" height="4" class="bp-f"/>
        <rect x="36" y="106" width="30" height="4" class="bp-f"/>
        <rect x="102" y="66" width="104" height="4" class="bp-f"/>
        <rect x="102" y="76" width="82" height="4" class="bp-f"/>
        <rect x="102" y="86" width="118" height="4" class="bp-f"/>
        <rect x="102" y="96" width="74" height="4" class="bp-f"/>
        <rect x="102" y="106" width="96" height="4" class="bp-f"/>
        <rect x="232" y="64" width="34" height="34" rx="17" class="bp-accent"/>
        <rect x="238" y="106" width="22" height="4" class="bp-f"/>
        <text x="26" y="152" class="bp-t">HEADLINE / INDEX / STREAM</text>`
    },
    {
      id: "floating-monolith",
      name: "Centered floating monolith",
      summary: "One product surface floats in a dark field with the headline above it and two actions below. No image column, no split.",
      structure: "Centered head at 760px, product card at 720 to 900px with a soft neutral shadow, actions centered under the card.",
      best: "Apps, editors, devices and any product with one screen worth showing.",
      grid: "Single column · max 900px · centered actions",
      svg: `${bpFrame}
        <rect x="92" y="26" width="116" height="9" rx="2" class="bp-s"/>
        <rect x="112" y="41" width="76" height="4" class="bp-f"/>
        <rect x="70" y="58" width="160" height="68" rx="6" class="bp-line"/>
        <rect x="70" y="58" width="160" height="14" rx="6" class="bp-f"/>
        <rect x="80" y="80" width="18" height="38" class="bp-f"/>
        <rect x="106" y="82" width="76" height="4" class="bp-f"/>
        <rect x="106" y="92" width="56" height="4" class="bp-f"/>
        <rect x="106" y="102" width="68" height="4" class="bp-f"/>
        <rect x="196" y="80" width="25" height="16" class="bp-accent"/>
        <rect x="120" y="136" width="28" height="10" rx="2" class="bp-accent"/>
        <rect x="154" y="136" width="28" height="10" rx="2" class="bp-f"/>
        <text x="70" y="156" class="bp-t">HEAD / ONE SURFACE / TWO ACTIONS</text>`
    },
    {
      id: "bleed-canvas",
      name: "Full-bleed canvas with edge legend",
      summary: "The product world fills the viewport. Copy sits in a corner-anchored legend instead of a column, so nothing competes with the scene.",
      structure: "Full-bleed visual layer. Legend block anchored bottom-left at 360px, headline top-left at 540px. Actions inside the legend.",
      best: "3D scenes, maps, simulations, tours and visual tools.",
      grid: "Absolute layers · legend 360px bottom-left · headline top-left",
      svg: `${bpFrame}
        <rect x="10" y="10" width="280" height="148" rx="4" class="bp-f"/>
        <rect x="64" y="34" width="150" height="78" rx="39" class="bp-s"/>
        <rect x="96" y="20" width="86" height="106" rx="43" class="bp-line"/>
        <rect x="10" y="10" width="280" height="148" rx="4" class="bp-line"/>
        <rect x="144" y="66" width="7" height="7" class="bp-accent"/>
        <rect x="24" y="24" width="86" height="8" rx="2" class="bp-s"/>
        <rect x="24" y="38" width="64" height="4" class="bp-f"/>
        <rect x="24" y="94" width="96" height="44" rx="4" class="bp-line"/>
        <rect x="24" y="94" width="96" height="44" rx="4" class="bp-f"/>
        <rect x="34" y="104" width="52" height="4" class="bp-s"/>
        <rect x="34" y="114" width="68" height="4" class="bp-f"/>
        <rect x="34" y="124" width="36" height="8" rx="2" class="bp-accent"/>
        <text x="24" y="152" class="bp-t">CANVAS / LEGEND / HEADLINE</text>`
    },
    {
      id: "horizontal-pin",
      name: "Horizontal scroll pin",
      summary: "The hero holds the viewport while three panels travel sideways: the claim, the proof and the product. The reader scrolls down, the story moves across.",
      structure: "Pinned section 100vh. Track 300vw with three 100vw panels. Progress line fixed at the bottom, one accent per panel.",
      best: "Multi-step stories, before and after, feature tours.",
      grid: "100vh pinned · 300vw track · 3 panels",
      svg: `${bpFrame}
        <rect x="18" y="28" width="94" height="96" rx="4" class="bp-f"/>
        <rect x="26" y="38" width="56" height="8" rx="2" class="bp-s"/>
        <rect x="26" y="52" width="70" height="4" class="bp-f"/>
        <rect x="26" y="62" width="44" height="4" class="bp-f"/>
        <rect x="26" y="104" width="30" height="8" rx="2" class="bp-accent"/>
        <rect x="120" y="28" width="94" height="96" rx="4" class="bp-line"/>
        <rect x="128" y="38" width="66" height="34" class="bp-s"/>
        <rect x="128" y="80" width="74" height="4" class="bp-f"/>
        <rect x="128" y="90" width="52" height="4" class="bp-f"/>
        <rect x="128" y="100" width="62" height="4" class="bp-f"/>
        <rect x="222" y="28" width="60" height="96" rx="4" class="bp-f"/>
        <rect x="230" y="38" width="40" height="56" class="bp-accent"/>
        <rect x="230" y="100" width="34" height="4" class="bp-f"/>
        <rect x="18" y="136" width="264" height="2" class="bp-line"/>
        <rect x="18" y="136" width="88" height="2" class="bp-accent"/>
        <text x="18" y="152" class="bp-t">PINNED / THREE PANELS / PROGRESS</text>`
    },
    {
      id: "sticky-deck",
      name: "Sticky plate deck",
      summary: "Three plates stack as the reader scrolls, each carrying one claim and a fragment of the product. The last plate holds the action.",
      structure: "Sticky container 100vh. Three cards 80vh, offset 24px x and y, one accent edge each. Cards stack in order with scroll-linked transforms.",
      best: "Product tours, pricing logic, three-step arguments.",
      grid: "100vh sticky · 3 plates · 24px offset",
      svg: `${bpFrame}
        <rect x="58" y="22" width="184" height="56" rx="5" class="bp-dash"/>
        <rect x="44" y="38" width="184" height="56" rx="5" class="bp-dash"/>
        <rect x="30" y="54" width="184" height="56" rx="5" class="bp-line"/>
        <rect x="30" y="54" width="184" height="56" rx="5" class="bp-f"/>
        <rect x="42" y="66" width="60" height="7" rx="2" class="bp-s"/>
        <rect x="42" y="80" width="96" height="4" class="bp-f"/>
        <rect x="42" y="90" width="72" height="4" class="bp-f"/>
        <rect x="30" y="54" width="4" height="56" class="bp-accent"/>
        <rect x="238" y="66" width="20" height="20" class="bp-accent"/>
        <rect x="30" y="124" width="62" height="8" rx="2" class="bp-accent"/>
        <rect x="30" y="138" width="88" height="4" class="bp-f"/>
        <text x="150" y="150" class="bp-t">STACK / THREE CLAIMS</text>`
    },
    {
      id: "offset-grid",
      name: "Offset asymmetric grid",
      summary: "A 12-column grid where type sits low left and the visual runs high right. The blocks overlap deliberately, so the eye crosses the page instead of splitting it.",
      structure: "Type spans columns 1 to 7, starting at 40vh. Visual spans 5 to 12, starting at 8vh. Overlap 2 columns. One accent rule marks the join.",
      best: "Editorial products, studios, launches with one strong image.",
      grid: "12 columns · type 1-7 low · visual 5-12 high",
      svg: `${bpFrame}
        <line x1="10" y1="10" x2="10" y2="158" class="bp-dash"/>
        <line x1="80" y1="10" x2="80" y2="158" class="bp-dash"/>
        <line x1="150" y1="10" x2="150" y2="158" class="bp-dash"/>
        <line x1="220" y1="10" x2="220" y2="158" class="bp-dash"/>
        <rect x="120" y="24" width="152" height="70" rx="4" class="bp-s"/>
        <rect x="138" y="40" width="66" height="38" class="bp-line"/>
        <rect x="138" y="40" width="8" height="38" class="bp-accent"/>
        <rect x="26" y="76" width="120" height="10" rx="2" class="bp-s"/>
        <rect x="26" y="94" width="96" height="5" class="bp-f"/>
        <rect x="26" y="106" width="70" height="5" class="bp-f"/>
        <rect x="26" y="122" width="42" height="8" rx="2" class="bp-accent"/>
        <rect x="26" y="66" width="86" height="1" class="bp-accent-line"/>
        <text x="26" y="150" class="bp-t">TYPE LOW LEFT / VISUAL HIGH RIGHT</text>`
    },
    {
      id: "statement-band",
      name: "Stacked statement band",
      summary: "Type only. One huge sentence across the full width, a thin scrubber, and three facts bottom-aligned. The product appears in the next band, at full size.",
      structure: "Three horizontal bands of 30vh each. Sentence at 7vw, one accent word. Facts row pinned to the bottom with 3 columns.",
      best: "Brands with a point of view and no screenshot worth leading with.",
      grid: "Full width · 3 bands · facts row bottom",
      svg: `${bpFrame}
        <rect x="22" y="26" width="240" height="16" rx="2" class="bp-s"/>
        <rect x="22" y="50" width="196" height="16" rx="2" class="bp-s"/>
        <rect x="22" y="74" width="120" height="16" rx="2" class="bp-accent"/>
        <rect x="22" y="102" width="256" height="2" class="bp-line"/>
        <rect x="22" y="102" width="64" height="2" class="bp-accent"/>
        <rect x="22" y="118" width="52" height="4" class="bp-f"/>
        <rect x="22" y="128" width="34" height="4" class="bp-f"/>
        <rect x="110" y="118" width="52" height="4" class="bp-f"/>
        <rect x="110" y="128" width="34" height="4" class="bp-f"/>
        <rect x="198" y="118" width="52" height="4" class="bp-f"/>
        <rect x="198" y="128" width="34" height="4" class="bp-f"/>
        <text x="22" y="152" class="bp-t">SENTENCE / SCRUBBER / FACTS</text>`
    },
    {
      id: "motion-split",
      name: "Split by motion, not by image",
      summary: "The headline sits dead center. Two motion layers enter from opposite edges and settle behind it. There is no left text column and no right image column.",
      structure: "Centered head at 800px. Two layers at 45vw each, bleeding off opposite edges, 40px behind the type. Actions centered at 64vh.",
      best: "launch pages with motion craft but no single hero image.",
      grid: "Centered head · two edge layers · no columns",
      svg: `${bpFrame}
        <rect x="10" y="10" width="120" height="148" class="bp-f"/>
        <rect x="170" y="10" width="120" height="148" class="bp-f"/>
        <path d="M10 46 L118 46 L140 74 L118 102 L10 102 Z" class="bp-s"/>
        <path d="M290 66 L188 66 L166 92 L188 118 L290 118 Z" class="bp-s"/>
        <rect x="94" y="52" width="112" height="10" rx="2" class="bp-s"/>
        <rect x="110" y="68" width="80" height="5" class="bp-f"/>
        <rect x="102" y="80" width="96" height="5" class="bp-f"/>
        <rect x="130" y="96" width="40" height="9" rx="2" class="bp-accent"/>
        <line x1="150" y1="10" x2="150" y2="158" class="bp-dash"/>
        <text x="24" y="152" class="bp-t">LAYERS ENTER / TYPE HOLDS CENTER</text>`
    }
  ];

  const harmonies = [
    {
      id: "obsidian", name: "Obsidian, teal, amber", harmony: "Split-complementary",
      note: "The house system. A blue-black neutral carries the page, teal marks the one action, amber marks a number worth checking. Teal sits opposite the warm accent without washing the surfaces.",
      best: "Developer tools, audits, dashboards that run all day.",
      bg: "#0D1117", surface: "#121821", text: "#F1F5F9", muted: "#94A3B8",
      accent: "#14B8A6", on: "#04211E", support: "#F59E0B",
      headline: "Every tell, scored and fixed",
      sub: "Paste a file. Get the findings and the patch in one pass."
    },
    {
      id: "cobalt", name: "Cobalt night", harmony: "Monochromatic",
      note: "One hue from background to accent, separated by lightness only. The result reads as a single material, which suits long reference pages and quiet tools.",
      best: "Docs, reference tables, settings screens.",
      bg: "#081120", surface: "#0E1A2C", text: "#E9F1FB", muted: "#8FA3BC",
      accent: "#60A5FA", on: "#071426", support: "#BFDBFE",
      headline: "Reference that reads like one material",
      sub: "The same hue at seven lightness steps, nothing else."
    },
    {
      id: "emerald", name: "Emerald and mint", harmony: "Analogous",
      note: "Neighboring hues on the wheel. Depth comes from the dark green field; the mint accent marks progress. Warm color stays out so the calm holds.",
      best: "Wellness, finance, sustainability, long-running processes.",
      bg: "#051310", surface: "#0A1D18", text: "#E6F5F0", muted: "#8FB3AA",
      accent: "#34D399", on: "#04231A", support: "#A7F3D0",
      headline: "Progress you can read at a glance",
      sub: "Three years of data, one calm green field."
    },
    {
      id: "crimson", name: "Oxblood and cyan", harmony: "Complementary",
      note: "Opposite hues at full separation. The red is reserved for the finding that blocks a release; cyan marks the fix. Neutral surfaces keep the pair from vibrating.",
      best: "Security, error review, anything that flags a problem.",
      bg: "#120E12", surface: "#1A131A", text: "#F6EDF2", muted: "#B3A0AB",
      accent: "#F43F5E", on: "#2A0710", support: "#22D3EE",
      headline: "Three blockers before you ship",
      sub: "One red for the fault, one cyan for the repair."
    },
    {
      id: "triad", name: "Crimson, emerald, azure", harmony: "Triadic",
      note: "Three hues evenly spaced. Use one as the action, one as the state and one as a data series. The neutral ramp keeps all three from competing.",
      best: "Multi-series charts, comparison tools, status boards.",
      bg: "#0B1013", surface: "#121A1E", text: "#EAF4F5", muted: "#93A8AC",
      accent: "#F43F5E", on: "#2A0710", support: "#34D399",
      headline: "Three states, three hues",
      sub: "Pass, warn and fail each own a color and nothing else."
    },
    {
      id: "tetrad", name: "Graphite tetrad", harmony: "Tetradic",
      note: "Two pairs of opposites. One pair does the work and the other appears once, in a chart or a single statistic. Used sparingly, a tetrad feels planned rather than busy.",
      best: "Analytics, editorial dashboards, reporting.",
      bg: "#0F1115", surface: "#161A21", text: "#E5E7EB", muted: "#9CA3AF",
      accent: "#E11D48", on: "#26060C", support: "#0891B2",
      headline: "A report that says what changed",
      sub: "Two pairs of hues, one pair doing the talking."
    },
    {
      id: "achromatic", name: "Charcoal and vermilion", harmony: "Achromatic plus one accent",
      note: "A neutral ramp with a single warm accent. Everything structural stays grey, so the one colored element reads as an instruction rather than decoration.",
      best: "Portfolios, studios, products with one strong action.",
      bg: "#131313", surface: "#1C1C1C", text: "#F4F4F5", muted: "#A1A1AA",
      accent: "#FF5A36", on: "#1A0A05", support: "#D4D4D8",
      headline: "One action, no competition",
      sub: "Grey does the structure. Color marks the next step."
    }
  ];

  const copyRules = [
    {
      id: "contrast", name: "The not-X-but-Y contrast", group: "Staging",
      before: "It isn't just fast. It's fast.",
      after: "It runs the audit in 400ms.",
      note: "A contrast that adds weight but no fact. State the measurement."
    },
    {
      id: "closer", name: "One-line closer that repeats", group: "Staging",
      before: "We rebuilt the audit. Every check, rethought.",
      after: "We rewrote all 34 checks and cut the false positives.",
      note: "Cut the echoing line, keep the specific change."
    },
    {
      id: "opener", name: "Staged opener", group: "Staging",
      before: "In today's fast-moving design landscape, teams need a better way.",
      after: "Design teams ship more screens than they can review.",
      note: "Start with the fact the reader came for. Delete the runway."
    },
    {
      id: "triad", name: "Forced triad", group: "Rhythm",
      before: "Fast, reliable, and scalable.",
      after: "Returns in 400ms on a 2,000-line file.",
      note: "Three adjectives exist to fill a rhythm. Keep the two you can prove, or replace all three with one number."
    },
    {
      id: "dashes", name: "Em-dash pileup", group: "Rhythm",
      before: "The report — which runs locally — is instant — no upload.",
      after: "The report runs in the browser and returns in under a second.",
      note: "One dash per page at most. Sentences carry the aside better."
    },
    {
      id: "inflation", name: "Inflated claim", group: "Inflation",
      before: "A revolutionary approach to interface review.",
      after: "Cuts a review pass from 20 minutes to 3.",
      note: "Replace the adjective with the before and after."
    },
    {
      id: "sales", name: "Sales language", group: "Inflation",
      before: "Supercharge your workflow and unlock your team's potential.",
      after: "Run the audit before you commit.",
      note: "Name the action the reader takes. Drop the promise."
    },
    {
      id: "stock", name: "Stock AI words", group: "Word habits",
      before: "Delve into a robust, seamless experience.",
      after: "Check the page in one pass.",
      note: "delve, robust, seamless, elevate, leverage and tapestry are filler in most sentences."
    },
    {
      id: "boldlabels", name: "Bold-label bullets", group: "Formatting",
      before: "**Speed:** fast",
      after: "Returns in 400ms",
      note: "Labels repeat what the value says. Write the value as the sentence."
    },
    {
      id: "chat", name: "Chatbot residue", group: "Leftovers",
      before: "Great question! Here's how it works.",
      after: "The audit runs in three passes.",
      note: "Praise, offers to help and recaps belong in a chat window, not a page."
    },
    {
      id: "filler", name: "Filler transition", group: "Leftovers",
      before: "It's worth noting that the scan is local.",
      after: "The scan stays in your browser.",
      note: "Delete the frame and keep the fact."
    },
    {
      id: "exclaim", name: "Exclamation stacking", group: "Formatting",
      before: "Try it now!! It's amazing!",
      after: "Try it on one page.",
      note: "Stop marks add volume. A plain instruction travels further."
    },
    {
      id: "vague", name: "Vague quantifier", group: "Inflation",
      before: "Many teams use various tools.",
      after: "Six editors and one CLI read the same file.",
      note: "Use the count you know. If you do not know it, drop the claim."
    },
    {
      id: "echo", name: "Heading echo", group: "Leftovers",
      before: "Auditing your pages is easy. / Auditing your pages /",
      after: "Paste a file and run the scan.",
      note: "A first line that repeats the heading delays the reader. Add the next fact instead."
    }
  ];

  const checklist = [
    {
      group: "Layout", items: [
        "documentElement.scrollWidth equals innerWidth at 1440, 390 and 844 wide",
        "No clipped text, pills or buttons at any of the three widths",
        "Landscape phone shows the same content with no horizontal scrollbar"
      ]
    },
    {
      group: "Interaction", items: [
        "Mobile drawer opens, closes on Escape and on backdrop, focus returns to the trigger",
        "Tabs switch with click and with arrow keys, and the panel matches aria-controls",
        "Every copy button writes the visible text and shows a toast",
        "Modal opens from each card, traps focus, closes on Escape and from the scrim",
        "Filters and search return the right count, and an empty query shows every row",
        "Every button, link and card changes visibly on hover and on keyboard focus (hover-delta gate)"
      ]
    },
    {
      group: "Content and access", items: [
        "Headline, buttons and labels are sentence case, with no stop on headings",
        "Text and background reach 4.5:1 at every role, accent buttons included",
        "Every control has a visible focus ring and an accessible name",
        "Inputs have real labels, and live results announce through aria-live"
      ]
    },
    {
      group: "Delivery", items: [
        "Console has zero errors and zero failed requests from the app",
        "Fonts are served from the same origin, with no font request outside the sandbox",
        "Reduced motion removes every auto-run animation and reveal, including canvas loops",
        "Streamed or late-loaded panels reserve their space, so nothing jumps after paint",
        "All four pages link to each other and the header marks the current page"
      ]
    }
  ];

  const adapters = [
    {
      id: "cursor", name: "Cursor", cat: "editor", kind: "Editor rule", file: ".cursor/rules/unslop.mdc", glyph: "MDC",
      blurb: "A project rule that loads when you touch markup or styles. Cursor applies it before it proposes a change.",
      needs: "Cursor 0.45 or later",
      lang: "mdc",
      code: `---
description: Audit UI against the UnslopMe rule set before shipping
globs: ["**/*.tsx", "**/*.jsx", "**/*.html", "**/*.css"]
alwaysApply: false
---

# Unslop pass

Before you call a UI task done:

- Score the screen against the 20 tells in UNSLOP.md.
- Keep one bright surface per screen. Everything else stays quiet.
- Use the project palette. Do not add a hue.
- Sentence case labels. No pills, eyebrows or section numbers unless the content needs them.
- Run \`npx unslopme audit <changed files>\` and fix every blocker.`
    },
    {
      id: "claude", name: "Claude Code", cat: "skill", kind: "Agent skill", file: ".claude/skills/unslop/SKILL.md", glyph: "SKL",
      blurb: "A skill with the audit steps and the fix order, so Claude runs the passes in sequence instead of guessing.",
      needs: "Claude Code with skills enabled",
      lang: "md",
      code: `---
name: unslop
description: Audit and fix generated-looking UI. Use before shipping any screen.
---

# Unslop

1. Read the screen and list every sign against UNSLOP.md.
2. Fix in this order: spacing, color, icons, copy, type, layout, details, visuals, motion.
3. Keep one bright element per screen. Quiet the chrome.
4. Re-render at 1440, 390 and 844 wide and compare with the audit list.
5. Report the score, the fixes and anything left.

Run \`npx unslopme audit .\` for a machine score before and after.`
    },
    {
      id: "windsurf", name: "Windsurf", cat: "editor", kind: "Workspace rule", file: ".windsurf/rules/unslop.md", glyph: "WSD",
      blurb: "A workspace rule with a short checklist. Windsurf reads it on every request that touches the UI.",
      needs: "Windsurf cascade rules",
      lang: "md",
      code: `# Unslop rules

Trigger: model_decision
Description: applied when editing UI, styles or marketing copy.

- Run the audit before proposing a redesign.
- One accent per screen. Accent marks the action, not the decoration.
- No gradient washes, glows, pill badges or tracked uppercase labels.
- Text roles: primary, secondary, muted. Nothing else.
- Every claim needs a number or a name behind it.
- Finish with the verification checklist: overflow, console, drawer, modal, copy.`
    },
    {
      id: "vscode", name: "VS Code Copilot", cat: "editor", kind: "Instructions file", file: ".github/instructions/unslop.instructions.md", glyph: "VSC",
      blurb: "Scoped instructions that attach to the file types you name, so the rules stay out of unrelated work.",
      needs: "Copilot instructions support",
      lang: "md",
      code: `---
applyTo: "**/*.{tsx,jsx,html,css,md}"
---

# UI review rules

- Audit against the 20 tells before you finish a UI change.
- Keep the palette to one neutral ramp and one accent.
- No gradient backgrounds, glow shadows, pill labels or eyebrow text.
- Use sentence case. No trailing stop on headings.
- Report the score from \`npx unslopme audit\` in your summary.`
    },
    {
      id: "agents", name: "Universal AGENTS.md", cat: "contract", kind: "Agent contract", file: "AGENTS.md", glyph: "AGT",
      blurb: "One file at the repository root. Codex, Amp, Jules, Cursor and most agents read it before planning.",
      needs: "Any agent that reads AGENTS.md",
      lang: "md",
      code: `# AGENTS.md

## UI work

1. Read UNSLOP.md before changing a screen.
2. Run \`npx unslopme audit .\` and keep the score above 85.
3. Fix in order: spacing, color, copy, type, layout, motion.
4. Test at 1440, 390 and 844 wide. Zero horizontal overflow.
5. Do not add dependencies for a visual effect that CSS can carry.

## Done means

- No blocker findings.
- Copy passes the humanizer rules.
- The verification checklist in the rulebook is green.`
    },
    {
      id: "mcp", name: "MCP server", cat: "protocol", kind: "stdio server", file: "mcp.json", glyph: "MCP",
      blurb: "Three tools over stdio: audit a path, score a snippet, and list the rule set. Works in Claude Desktop, Cursor and any MCP client.",
      needs: "Node 20 or later",
      lang: "json",
      code: `{
  "mcpServers": {
    "unslopme": {
      "command": "npx",
      "args": ["-y", "unslopme-mcp", "--stdio"]
    }
  }
}`
    },
    {
      id: "api", name: "HTTP Bot API", cat: "protocol", kind: "REST endpoint", file: "POST /v1/audit", glyph: "API",
      blurb: "Send a file and a language tag, get findings, a score and rewrite suggestions as JSON. No key while the beta is open.",
      needs: "Any HTTP client",
      lang: "bash",
      code: `curl -s https://api.unslopme.dev/v1/audit \\
  -H "Content-Type: application/json" \\
  -d '{
    "lang": "html",
    "code": "<section class=\\"hero\\">...</section>"
  }'

# 200 OK
# {
#   "score": 34,
#   "verdict": "heavy slop",
#   "findings": [
#     { "line": 14, "rule": "glow-gradient", "severity": "blocker",
#       "fix": "Remove the wash. Put one bright surface in the product shot." }
#   ],
#   "rewrites": [
#     { "before": "Supercharge your workflow!",
#       "after": "Run the audit before you commit." }
#   ]
# }`
    },
    {
      id: "actions", name: "GitHub Actions", cat: "ci", kind: "CI check", file: ".github/workflows/unslop.yml", glyph: "CI",
      blurb: "Fails the pull request when a blocker finding lands. Posts the score and the findings as a comment.",
      needs: "GitHub Actions, Node 20",
      lang: "yaml",
      code: `name: unslop
on: [pull_request]

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - name: Audit changed UI
        run: npx unslopme audit . --fail-on blocker --report unslop.json
      - name: Comment the score
        if: always()
        uses: actions/github-script@v7
        with:
          script: |
            const r = require('./unslop.json')
            github.rest.issues.createComment({
              ...context.repo,
              issue_number: context.issue.number,
              body: \`Unslop score: \${r.score}/100, \${r.blockers} blockers\`
            })`
    }
  ];


  /* ---------- 10-point security & privacy audit ---------- */
  const security = [
    {
      n: 1, id: "missing-privacy-policy", name: "No privacy policy where data is collected",
      area: "Privacy notice", cat: "Privacy", sev: "high",
      surface: "A page with a form, an account, analytics or a payment link.",
      exposure: "CCPA statutory damages run to $2,500 per violation.",
      tell: "The page collects an email, a password, a phone number or a payment, or it loads analytics, and no privacy policy is reachable from it.",
      fix: "Publish a privacy policy page and link it in the footer of every page and beside every form. Name what is collected, why, who it is shared with, how long it is kept, and how a person asks for deletion."
    },
    {
      n: 2, id: "frontend-api-key-leak", name: "Provider key exposed in the front end",
      area: "Secrets", cat: "Secrets", sev: "critical",
      surface: "Markup, components, styles and scripts that ship to the browser.",
      exposure: "A leaked key is billed to the owner within minutes.",
      tell: "A Gemini, OpenAI, Stripe, GitHub, Slack or AWS key sits in code that ships to the browser, or a secret is read through NEXT_PUBLIC_ or VITE_.",
      fix: "Move the call behind a server route, keep the key in a server-only variable, revoke the exposed key now, and restrict the new one where the provider allows it."
    },
    {
      n: 3, id: "third-party-font-cdn", name: "Fonts loaded from a third-party CDN",
      area: "Third-party requests", cat: "Privacy", sev: "medium",
      surface: "A document or stylesheet that loads a web font.",
      exposure: "A German court held that shipping a visitor's IP to Google Fonts without consent is unlawful.",
      tell: "A link or @import pulls fonts from fonts.googleapis.com, fonts.gstatic.com or Adobe Fonts, so every visitor's IP address leaves your domain before the page renders.",
      fix: "Download the WOFF2 files you use, subset them, serve them from your own domain with font-display: swap, and remove the third-party link."
    },
    {
      n: 4, id: "sms-missing-consent", name: "Phone field without SMS consent language",
      area: "Messaging consent", cat: "Consent", sev: "high",
      surface: "A form with a phone or SMS field.",
      exposure: "TCPA damages run from $500 to $1,500 per text, per person.",
      tell: "A phone field, OTP form or SMS opt-in collects a number with no disclosure of what will be sent, how often, that message and data rates apply, and how to stop.",
      fix: "Add an unchecked consent checkbox with the full disclosure, note that consent is not a condition of purchase, and keep a timestamped record of each opt-in."
    },
    {
      n: 5, id: "supabase-open-rls", name: "Supabase client with no row-level security",
      area: "Data access", cat: "Data", sev: "high",
      surface: "A project that talks to Supabase from the browser.",
      exposure: "An anon key plus a table with no RLS policy is a public read/write API for every row.",
      tell: "The client queries Supabase, but nothing enables row-level security or creates a policy. The anon key is public by design, so the database is only as private as its policies.",
      fix: "Run alter table <name> enable row level security on every table, add a policy per operation scoped to auth.uid(), and test each table with the anon key."
    },
    {
      n: 6, id: "coppa-age-gate", name: "Children's product with no age gate",
      area: "Children's data", cat: "Consent", sev: "high",
      surface: "A product written for children, families, classrooms or games.",
      exposure: "COPPA penalties run to $51,744 per violation, per child, per day.",
      tell: "The page is clearly for children and it collects data with no age gate, no parental consent and no notice about what is collected from a child.",
      fix: "Ask for a birth year before collecting anything, block the flow under 13, and for that path collect verifiable parental consent plus a guardian email."
    },
    {
      n: 7, id: "unthrottled-auth-sms", name: "OTP or SMS endpoint with no rate limit",
      area: "Endpoint abuse", cat: "Spend", sev: "high",
      surface: "A server route that sends an OTP or SMS, or verifies a code.",
      exposure: "SMS pumping turns an unthrottled code endpoint into a five-figure bill in an afternoon.",
      tell: "The project defines its own route for sending or verifying codes, and nothing limits how often a single number, IP or session can call it.",
      fix: "Rate limit per phone number, per IP and per session, return 429 with a retry-after, require a server-side challenge before dispatch, and alert on a spend spike."
    },
    {
      n: 8, id: "missing-spend-cap-hint", name: "Deploy config with no spend cap or DDoS note",
      area: "Cloud spend", cat: "Spend", sev: "low",
      surface: "A project that ships with a hosting or serverless config.",
      exposure: "A traffic spike on metered functions is billed with no ceiling.",
      tell: "The project carries a deploy config and nothing records a budget, a usage cap, a concurrency limit, rate limiting or a WAF. This one is a reminder: the control usually lives in the provider dashboard.",
      fix: "Set a hard spending limit and an alert in the host's billing settings, cap concurrency and max duration, put the CDN or WAF in front of the API, and write the limits into the config."
    },
    {
      n: 9, id: "biometric-consent", name: "Camera or face scan with no written consent",
      area: "Biometrics", cat: "Consent", sev: "high",
      surface: "A flow that opens the camera for a face scan, identity check or gesture control.",
      exposure: "BIPA allows $1,000 per negligent and $5,000 per intentional violation.",
      tell: "The interface starts a camera for a face scan or biometric match with no consent notice, no retention statement and no written release.",
      fix: "Show a consent screen before the camera starts: what is captured, what is measured, whether it is stored or processed on device, how long it is kept and how it is deleted."
    },
    {
      n: 10, id: "chatbot-policy-disclaimer", name: "AI chat widget with no policy disclaimer",
      area: "AI disclosure", cat: "Data", sev: "medium",
      surface: "A chat widget backed by a language model.",
      exposure: "A model that invents a refund or a legal term is a statement the business has to honour.",
      tell: "An AI-backed chat widget is on the page with no visible note that answers are automated, may be wrong, and are not the contract.",
      fix: "Put a persistent line under the composer saying the assistant is automated, answers may be inaccurate, and the published policies apply, then link the policy page."
    }
  ];

  const installs = [
    { id: "claude", label: "Claude Code", adapter: "claude", note: "Copy the skill into the project, then ask for an unslop pass before a release." },
    { id: "cursor", label: "Cursor", adapter: "cursor", note: "Save the rule in .cursor/rules. Cursor loads it on files that match the globs." },
    { id: "windsurf", label: "Windsurf", adapter: "windsurf", note: "Drop the rule into .windsurf/rules and restart the cascade index." },
    { id: "vscode", label: "VS Code", adapter: "vscode", note: "Scoped to markup, styles and copy files. Copilot reads it before suggesting edits." },
    { id: "mcp", label: "MCP", adapter: "mcp", note: "Add the server block to your client config. It exposes three tools over stdio." },
    {
      id: "cli", label: "CLI", adapter: null, note: "Run a local audit from the project root. Add --fail-on blocker in CI.",
      lang: "bash",
      code: `# one file, human readable
npx unslopme audit src/hero.html

# the whole project, fail on blockers
npx unslopme audit . --fail-on blocker

# machine output for a report or a bot
npx unslopme audit . --json --report unslop.json

# before / after a rewrite pass
npx unslopme audit . --baseline .unslop-baseline.json`
    },
    {
      id: "api", label: "Bot API", adapter: "api", note: "Send code, get findings and rewrites. The same engine the playground runs, with a server behind it."
    }
  ];

  /* The curated non-slop stack, mirrored from packages/core/rules/stack-skills.js. */
  /* The v1.4.0 gates: static rule ids plus the runtime checks each gate runs. */
  const gates = [
    {
      "id": "hover-delta",
      "name": "Hover-Delta Gate",
      "inspiredBy": "ns-ui (github.com/nikolas-sapa/ns-ui)",
      "summary": "A control that looks identical at rest and under the pointer is a picture of a control. The gate hovers each button, link and card, then focuses it, and compares the visible computed properties against the resting state.",
      "static": [
        "flat-hover-state"
      ],
      "runtime": [
        "hover-delta"
      ],
      "threshold": "Every measured control changes at least one of transform, background, colour, border, shadow, opacity, outline, underline, tracking or clip-path.",
      "fails": "A control reports no visible delta on hover and none on focus, or its only hover declaration is `cursor: pointer`.",
      "fix": "Add one visible change on `:hover` and one on `:focus-visible` — fill, border, a 1 to 2% scale, a small translate, an underline or a shadow — under 200ms, and keep the focus ring.",
      "measure": "Playwright moves a real pointer to the control, waits for the transition, and reads `getComputedStyle` on the element and up to three children."
    },
    {
      "id": "zero-cls-streaming",
      "name": "Zero-CLS Streaming & Reduced-Motion Gate",
      "inspiredBy": "affectUI (affectui.com) and easy-3dkit (github.com/Agrim-Sigdel/easy-3dkit)",
      "summary": "A streamed answer, feed or result list that grows after paint moves everything below it, and a canvas loop that ignores the motion preference keeps drawing for someone who asked it to stop. The gate reads layout-shift entries, inspects live containers for reserved space, and counts animation frames under emulated reduced motion.",
      "static": [
        "uncontained-stream",
        "reduced-motion",
        "motion-library-reduced-motion"
      ],
      "runtime": [
        "layout-shift",
        "streaming-container",
        "canvas-motion"
      ],
      "threshold": "Cumulative layout shift under 0.1, every live container reserving height or containment, and under 18 canvas frames per 600ms with reduced motion on.",
      "fails": "CLS reaches 0.1, a live or streaming container reserves no height, or a visible canvas keeps drawing more than 18 frames in 600ms with `prefers-reduced-motion: reduce`.",
      "fix": "Reserve the streaming region with `min-height`, `aspect-ratio` or `contain-intrinsic-size`; insert rows at the end of the reserved block; gate the render loop on `matchMedia(\"(prefers-reduced-motion: reduce)\")` and draw one static frame instead.",
      "measure": "A PerformanceObserver records layout-shift entries from first paint, a probe reads computed min-height, aspect-ratio and containment on live containers, and a wrapped requestAnimationFrame counts frames under emulated reduced motion."
    },
    {
      "id": "restraint-cssom",
      "name": "Radical Restraint & CSSOM Craft Gate",
      "inspiredBy": "Radical Restraint (2026-12-23) and ui-skills.com craft rules (2026-12-24)",
      "summary": "A hero buried under fake telemetry, KPI strips, pill walls and ALL-CAPS eyebrows spends its attention on interface noise instead of the work. And three quiet CSS habits break real devices: :hover rules that latch after a tap, ease-in and scale(0) opens, dialogs that chain-scroll the page behind them, and tap targets under 44px. The gate counts the HUD clutter at the source, reads the live CSSOM for hover wrapping, timing curves, overscroll containment and target size, and presses each sampled control with a real pointer to confirm it answers.",
      "static": [
        "fake-hud-telemetry",
        "hud-stat-strip",
        "pill-wall-cluster",
        "allcaps-eyebrow",
        "hover-outside-hover-media",
        "ease-in-motion",
        "dialog-missing-overscroll",
        "touch-target-undersized"
      ],
      "runtime": [
        "touch-targets",
        "hover-media-query",
        "ease-in-transition",
        "dialog-overscroll",
        "transition-timing",
        "active-feedback"
      ],
      "threshold": "No fake telemetry, hero KPI strip, 5+ pill wall or ALL-CAPS eyebrow; every :hover rule sits inside @media (hover: hover); no ease-in open or scale(0); every dialog or drawer carries overscroll-behavior: contain; every interactive target is at least 44×44px.",
      "fails": "A coordinate, bearing, clock or figure label appears as chrome; 4+ stat tiles or 5+ pills stack in the hero; an eyebrow is ALL CAPS; :hover leaks outside (hover: hover); ease-in or scale(0) opens an element; a dialog lacks overscroll-behavior: contain; a tap target measures under 44px.",
      "fix": "Cut the HUD: one wordmark, one headline and one control (the scene itself). Wrap every :hover block in @media (hover: hover). Use ease-out or a spring and never scale(0). Add overscroll-behavior: contain to dialogs and drawers. Give every button, tab, icon link and input a 44×44px minimum hit area.",
      "measure": "Static rules read the markup and stylesheets; the runtime half walks document.styleSheets (CSSOM) for :hover outside hover media queries, ease-in or scale(0) timing and dialog overscroll rules, and measures getBoundingClientRect() on every interactive control."
    }
  ];

  const stackCategories = [
  {
    "id": "motion",
    "name": "Motion and dynamic UI",
    "blurb": "Engines and tools that make a page move with intent: springs, timelines, scroll, canvas and video."
  },
  {
    "id": "ui",
    "name": "UI sections and component libraries",
    "blurb": "Components and sections you copy into the project, with the licence each one arrives under."
  },
  {
    "id": "fonts",
    "name": "Typefaces",
    "blurb": "Where to get a face worth setting, and how to serve it without shipping a visitor’s IP to a third party."
  },
  {
    "id": "mockups",
    "name": "Mockups and product shots",
    "blurb": "Frames, screenshots and looping product video, so a hero shows the product instead of a grey box."
  },
  {
    "id": "visuals",
    "name": "Backgrounds, icons and imagery",
    "blurb": "Gradients, dither, ASCII, isometric icons, illustration and art-directed imagery."
  },
  {
    "id": "reference",
    "name": "Reference and inspiration",
    "blurb": "Searchable galleries of real interfaces, so the layout comes from evidence rather than memory."
  }
];

  const stack = [
    {
      "id": "motion",
      "name": "Motion",
      "cat": "motion",
      "kind": "engine",
      "summary": "Spring physics, layout animation, gestures and scroll-linked values for React and plain JavaScript.",
      "use": "A React page needs motion that follows a value: drag, a layout change, or a panel that tracks the scroll.",
      "install": "npm i motion",
      "url": "https://motion.dev",
      "repo": "https://github.com/motiondivision/motion",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "spring",
        "gesture",
        "layout",
        "scroll",
        "timeline",
        "framer-motion",
        "react"
      ]
    },
    {
      "id": "anime",
      "name": "Anime.js",
      "cat": "motion",
      "kind": "engine",
      "summary": "A small timeline engine for CSS properties, SVG attributes and DOM targets, with staggering built in.",
      "use": "You want a precise sequence or a stagger across many elements without a framework.",
      "install": "npm i animejs",
      "url": "https://animejs.com",
      "repo": "https://github.com/juliangarnier/anime",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "timeline",
        "stagger",
        "svg",
        "css",
        "vanilla"
      ]
    },
    {
      "id": "lottie-web",
      "name": "Lottie Web",
      "cat": "motion",
      "kind": "engine",
      "summary": "Plays After Effects animations exported as JSON, on SVG, canvas or HTML renderers.",
      "use": "A designer hands you an exported vector animation and you need it to play in the browser at any size.",
      "install": "npm i lottie-web",
      "url": "https://airbnb.io/lottie/",
      "repo": "https://github.com/airbnb/lottie-web",
      "license": "MIT",
      "caveat": "The JSON is often hundreds of kilobytes. Load it on intent or when the section intersects, and stop the loop when the tab is hidden.",
      "tags": [
        "vector",
        "after-effects",
        "json",
        "illustration",
        "animation"
      ]
    },
    {
      "id": "motion-canvas",
      "name": "Motion Canvas",
      "cat": "motion",
      "kind": "engine",
      "summary": "Programmatic animation with a live timeline editor, aimed at explainers and technical video.",
      "use": "You are producing a diagram-led explainer or a launch video and want the frames in code.",
      "install": "npm i @motion-canvas/core",
      "url": "https://motioncanvas.io",
      "repo": "https://github.com/motion-canvas/motion-canvas",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "video",
        "explainer",
        "timeline",
        "diagram",
        "render"
      ]
    },
    {
      "id": "remotion-skills",
      "name": "Remotion agent skills",
      "cat": "motion",
      "kind": "skill",
      "summary": "Agent skills for Remotion, the React video renderer: compositions, timing and render commands an assistant can follow.",
      "use": "A coding agent has to produce a real video file from React, not a CSS animation that only exists on screen.",
      "install": null,
      "url": "https://github.com/remotion-dev/skills",
      "repo": "https://github.com/remotion-dev/skills",
      "license": "No licence file in the repository — read the terms before redistributing",
      "caveat": "Remotion the renderer has its own company licence. The skills repository is separate from that licence, so check both before a commercial render.",
      "tags": [
        "video",
        "agent-skill",
        "render",
        "react",
        "composition"
      ]
    },
    {
      "id": "two",
      "name": "Two.js",
      "cat": "motion",
      "kind": "library",
      "summary": "A renderer-agnostic 2D drawing API: one scene, drawn to SVG, canvas or WebGL.",
      "use": "You need vector shapes that can switch renderer, or a generated diagram rather than a raster image.",
      "install": "npm i two.js",
      "url": "https://two.js.org",
      "repo": "https://github.com/jonobr1/two.js",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "svg",
        "canvas",
        "webgl",
        "drawing",
        "shapes",
        "generative"
      ]
    },
    {
      "id": "konva",
      "name": "Konva",
      "cat": "motion",
      "kind": "library",
      "summary": "A canvas scene graph for interactive 2D: design editors, whiteboards, diagrams and draggable objects.",
      "use": "The page needs objects a person can select, drag and resize on a canvas.",
      "install": "npm i konva",
      "url": "https://konvajs.org",
      "repo": "https://github.com/konvajs/konva",
      "license": "MIT",
      "caveat": "A canvas is one element to a screen reader. Pair it with a text list of the same content and keyboard controls.",
      "tags": [
        "canvas",
        "editor",
        "drag",
        "whiteboard",
        "diagram",
        "scene-graph"
      ]
    },
    {
      "id": "lume",
      "name": "Lume",
      "cat": "motion",
      "kind": "library",
      "summary": "GPU-powered 3D HTML: `<lume-box>`, `<lume-plane>` and lit materials as real DOM elements.",
      "use": "You want depth and lighting in the document flow without a full Three.js scene manager.",
      "install": "npm i lume",
      "url": "https://lume.io",
      "repo": "https://github.com/lume/lume",
      "license": "MIT",
      "caveat": "Published on the 0.3 alpha line. Pin an exact version, and ship a static poster frame for reduced-motion visitors.",
      "tags": [
        "3d",
        "webgl",
        "html-elements",
        "lighting",
        "depth"
      ]
    },
    {
      "id": "manim",
      "name": "Manim",
      "cat": "motion",
      "kind": "engine",
      "summary": "The Python framework for mathematical animation, with camera work, transforms and LaTeX typesetting.",
      "use": "The subject is a proof, a curve or a transformation, and the motion has to be mathematically exact.",
      "install": "pip install manim",
      "url": "https://www.manim.community",
      "repo": "https://github.com/ManimCommunity/manim",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "math",
        "latex",
        "explainer",
        "video",
        "python",
        "science"
      ]
    },
    {
      "id": "ola",
      "name": "Ola",
      "cat": "motion",
      "kind": "library",
      "summary": "A tiny interpolator that smooths numbers in real time, without a full animation engine.",
      "use": "A custom loop needs a value to catch up smoothly: a cursor, a gauge, a parallax offset.",
      "install": "npm i ola",
      "url": "https://github.com/franciscop/ola",
      "repo": "https://github.com/franciscop/ola",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "interpolation",
        "smooth",
        "numbers",
        "lightweight",
        "parallax"
      ]
    },
    {
      "id": "shifty",
      "name": "Shifty",
      "cat": "motion",
      "kind": "engine",
      "summary": "A small TypeScript tweening engine with precise timing control, built for custom render loops.",
      "use": "You already own the render loop and only need timing tokens and easing curves.",
      "install": "npm i shifty",
      "url": "https://github.com/jeremyckahn/shifty",
      "repo": "https://github.com/jeremyckahn/shifty",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "tween",
        "easing",
        "timing",
        "typescript",
        "lightweight"
      ]
    },
    {
      "id": "tweenjs",
      "name": "TweenJS",
      "cat": "motion",
      "kind": "engine",
      "summary": "The CreateJS tweening and timeline library, the usual companion to canvas and SVG sequences.",
      "use": "You are building a sprite or timeline sequence on canvas and want the CreateJS pipeline.",
      "install": "npm i @createjs/tweenjs",
      "url": "https://www.createjs.com/tweenjs",
      "repo": "https://github.com/CreateJS/TweenJS",
      "license": "MIT",
      "caveat": "The scoped package is on 2.0.0-beta while 1.x is the stable line. Pin whichever you test.",
      "tags": [
        "tween",
        "timeline",
        "createjs",
        "canvas",
        "sprite"
      ]
    },
    {
      "id": "gifenc",
      "name": "Gifenc",
      "cat": "motion",
      "kind": "library",
      "summary": "A fast GIF encoder for the browser and Node, for turning a canvas sequence into a shareable file.",
      "use": "A canvas animation has to leave the page as a GIF for a README, a social post or a chat reply.",
      "install": "npm i gifenc",
      "url": "https://github.com/mattdesl/gifenc",
      "repo": "https://github.com/mattdesl/gifenc",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "gif",
        "encoder",
        "canvas",
        "export",
        "palette"
      ]
    },
    {
      "id": "html-in-canvas",
      "name": "HTML-in-Canvas demos",
      "cat": "motion",
      "kind": "demos",
      "summary": "Google Chrome Labs demos that draw DOM into a canvas and back: Liquid DOM, PageFlip, Spirit Portals, 3D objects inside prose and Underglass, on WebGPU where available.",
      "use": "The effect needs real HTML type and layout inside a 3D or shader scene, and a screenshot of the technique is not enough.",
      "install": null,
      "url": "https://github.com/GoogleChromeLabs/css-web-ui-demos/blob/main/html-in-canvas/awesome-html-in-canvas.md",
      "repo": "https://github.com/GoogleChromeLabs/css-web-ui-demos",
      "license": "Apache-2.0 for the repository; each linked demo stays with its own author and licence",
      "caveat": "These are experiments on Chrome-only APIs. Treat them as a technique reference, ship a still or video fallback, and check each demo’s own licence before copying code.",
      "tags": [
        "html-in-canvas",
        "webgpu",
        "dom",
        "shader",
        "experimental",
        "chrome"
      ]
    },
    {
      "id": "jitter",
      "name": "Jitter",
      "cat": "motion",
      "kind": "tool",
      "summary": "A browser motion-design tool: animate layers on a timeline and export video or Lottie without After Effects.",
      "use": "A short product animation is needed and nobody on the team opens a desktop motion app.",
      "install": null,
      "url": "https://jitter.video",
      "repo": null,
      "license": "Hosted product — free tier, paid plans",
      "caveat": null,
      "tags": [
        "motion-design",
        "video",
        "lottie",
        "timeline",
        "export"
      ]
    },
    {
      "id": "dialkit",
      "name": "DialKit",
      "cat": "motion",
      "kind": "tool",
      "summary": "Live controls for React, Solid, Svelte, Vue, Lit and plain JavaScript: tune motion, layout, colour and timing in the running page.",
      "use": "You are dialling in spring stiffness or a colour ramp by feel and want the values in the page, not in a rebuild.",
      "install": null,
      "url": "https://dialkit.dev",
      "repo": null,
      "license": "Hosted product — check the current plan",
      "caveat": null,
      "tags": [
        "tuning",
        "controls",
        "spring",
        "timing",
        "debug"
      ]
    },
    {
      "id": "motionsites-skill",
      "name": "MotionSites Claude skill",
      "cat": "motion",
      "kind": "skill",
      "summary": "A free agent skill for building luxury, cinematic landing pages: scroll choreography, section rhythm and motion references.",
      "use": "An agent is briefed on a high-end marketing page and needs a motion structure, not a component list.",
      "install": null,
      "url": "https://github.com/Motionsites-AI/claude-skill",
      "repo": "https://github.com/Motionsites-AI/claude-skill",
      "license": "MIT for the instructions, references and scripts; the examples/ and media/ folders are excluded",
      "caveat": "The example sites and media are outside the MIT grant, so build your own scenes from the instructions rather than copying the demos.",
      "tags": [
        "agent-skill",
        "cinematic",
        "luxury",
        "scroll",
        "landing-page"
      ]
    },
    {
      "id": "shadcn-ui",
      "name": "shadcn/ui",
      "cat": "ui",
      "kind": "components",
      "summary": "Accessible components copied into your repository, built on Radix primitives and Tailwind.",
      "use": "You need a dialog, a select, a table or a form control that behaves correctly and can be edited in place.",
      "install": "npx shadcn@latest init",
      "url": "https://ui.shadcn.com",
      "repo": "https://github.com/shadcn-ui/ui",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "components",
        "radix",
        "tailwind",
        "accessible",
        "form",
        "dialog"
      ]
    },
    {
      "id": "cult-ui",
      "name": "Cult UI",
      "cat": "ui",
      "kind": "components",
      "summary": "150+ free shadcn/ui components with animation, texture and layout primitives the base set leaves out.",
      "use": "The page needs a distinctive section: a texture card, a dock, a marquee, a drawer with character.",
      "install": null,
      "url": "https://cult-ui.com",
      "repo": "https://github.com/nolly-studio/cult-ui",
      "license": "MIT",
      "caveat": "Installed through the shadcn registry, so the code lands in your repo and you own its upkeep.",
      "tags": [
        "components",
        "shadcn",
        "animated",
        "sections",
        "tailwind"
      ]
    },
    {
      "id": "magic-ui",
      "name": "Magic UI",
      "cat": "ui",
      "kind": "components",
      "summary": "Animated components for design engineers: marquees, beams, bento grids, particle effects, all copy-paste.",
      "use": "A landing page needs one animated moment and you want it as editable source, not a dependency.",
      "install": null,
      "url": "https://magicui.design",
      "repo": "https://github.com/magicuidesign/magicui",
      "license": "MIT",
      "caveat": null,
      "tags": [
        "components",
        "animated",
        "bento",
        "marquee",
        "landing-page"
      ]
    },
    {
      "id": "animate-ui",
      "name": "Animate UI",
      "cat": "ui",
      "kind": "components",
      "summary": "A fully animated open-source component distribution built with React, TypeScript, Tailwind, Motion and shadcn/ui.",
      "use": "The components have to move as part of their behaviour, and you want the motion in the source you own.",
      "install": null,
      "url": "https://animate-ui.com",
      "repo": "https://github.com/imskyleen/animate-ui",
      "license": "MIT with a Commons Clause: use inside products, do not resell the components themselves",
      "caveat": "Copied components still need a reduced-motion path. Read each primitive before it lands on a client page.",
      "tags": [
        "components",
        "animated",
        "shadcn",
        "motion",
        "tailwind"
      ]
    },
    {
      "id": "react-bits",
      "name": "React Bits",
      "cat": "ui",
      "kind": "components",
      "summary": "A large open-source catalogue of animated React components and text effects, with live previews and source.",
      "use": "You want one specific effect — a text reveal, a card hover, a background — and a clean starting implementation.",
      "install": null,
      "url": "https://reactbits.dev",
      "repo": "https://github.com/DavidHDev/react-bits",
      "license": "MIT with a Commons Clause: use inside products, do not resell the components themselves",
      "caveat": "The Commons Clause is the part teams miss: the components may power a product, they may not be the product.",
      "tags": [
        "components",
        "animated",
        "text-effects",
        "hover",
        "background"
      ]
    },
    {
      "id": "21st-dev",
      "name": "21st.dev",
      "cat": "ui",
      "kind": "components",
      "summary": "A registry of hand-built React and Tailwind components, templates and shadcn themes, previewable and installable from a command.",
      "use": "You need a component in a specific style and want to compare several real implementations first.",
      "install": null,
      "url": "https://21st.dev",
      "repo": null,
      "license": "Mixed: each component carries its own licence, and some are paid",
      "caveat": "Community submissions are not licence-uniform. Check the component’s own terms before it goes into a product.",
      "tags": [
        "components",
        "registry",
        "templates",
        "themes",
        "shadcn"
      ]
    },
    {
      "id": "oversight-templates",
      "name": "Oversight Supply templates",
      "cat": "ui",
      "kind": "templates",
      "summary": "Website templates that open in Webflow or Framer, download as HTML/CSS, or copy straight into an agent.",
      "use": "You need a finished page structure to adapt, and the design has to survive being edited by a client.",
      "install": null,
      "url": "https://supply.madebyoversight.com/?collection=all",
      "repo": null,
      "license": "Paid product with free samples",
      "caveat": null,
      "tags": [
        "templates",
        "webflow",
        "framer",
        "html",
        "landing-page",
        "sections"
      ]
    },
    {
      "id": "oversight-sections",
      "name": "Oversight Supply sections",
      "cat": "ui",
      "kind": "sections",
      "summary": "70+ interactive web sections that paste into a page: pricing, proof, process, feature bands.",
      "use": "One band of the page is weak and a proven structure beats inventing a new one.",
      "install": null,
      "url": "https://supply.madebyoversight.com/sections",
      "repo": null,
      "license": "Paid product with free samples",
      "caveat": null,
      "tags": [
        "sections",
        "pricing",
        "proof",
        "process",
        "interactive"
      ]
    },
    {
      "id": "oversight-components",
      "name": "Oversight Supply components",
      "cat": "ui",
      "kind": "components",
      "summary": "300 React components built for agent-assisted builds, with the markup kept plain enough to edit.",
      "use": "A React page needs a component with the edge cases already handled.",
      "install": null,
      "url": "https://supply.madebyoversight.com/components",
      "repo": null,
      "license": "Paid product with free samples",
      "caveat": null,
      "tags": [
        "components",
        "react",
        "agent",
        "html"
      ]
    },
    {
      "id": "recordmee-sections-3d",
      "name": "Recordmee 3D sections",
      "cat": "ui",
      "kind": "sections",
      "summary": "3D website sections that move, published as recreatable designs with the prompt and attribution attached.",
      "use": "A section has to carry real depth — a rotating product, a layered scene — and you want a reference build.",
      "install": null,
      "url": "https://recordmee.com/sections/3d",
      "repo": null,
      "license": "Creator-attributed: check each section before reuse",
      "caveat": null,
      "tags": [
        "3d",
        "sections",
        "webgl",
        "scroll",
        "product"
      ]
    },
    {
      "id": "lounchpad",
      "name": "Lounchpad",
      "cat": "ui",
      "kind": "design-system",
      "summary": "Pick a design, get the matching prompt or DESIGN.md: 300+ design systems, 1,200+ prompts and 120+ agent skills.",
      "use": "You need the design language written down as instructions before an agent starts building.",
      "install": null,
      "url": "https://lounchpad.com",
      "repo": null,
      "license": "Hosted product — check the current plan",
      "caveat": null,
      "tags": [
        "design-system",
        "prompts",
        "design-md",
        "agent-skill",
        "reference"
      ]
    },
    {
      "id": "toolcraft",
      "name": "Toolcraft",
      "cat": "ui",
      "kind": "kit",
      "summary": "An open-source starter kit and UI library for building your own design apps with AI.",
      "use": "The product is itself a design tool: canvas, layers, inspector panels, export.",
      "install": null,
      "url": "https://toolcraft.sh",
      "repo": null,
      "license": "Open source — confirm the repository licence before shipping",
      "caveat": null,
      "tags": [
        "design-app",
        "starter-kit",
        "ui",
        "canvas",
        "open-source"
      ]
    },
    {
      "id": "readymag",
      "name": "Readymag",
      "cat": "ui",
      "kind": "builder",
      "summary": "A browser design tool for editorial websites: grids, type control and page-by-page composition.",
      "use": "An editorial or portfolio site needs art direction beyond a template, with the page still publishable in a day.",
      "install": null,
      "url": "https://readymag.com",
      "repo": null,
      "license": "Hosted product — paid plans",
      "caveat": null,
      "tags": [
        "editorial",
        "builder",
        "portfolio",
        "publishing",
        "type"
      ]
    },
    {
      "id": "ns-ui",
      "name": "ns-ui",
      "cat": "ui",
      "kind": "components",
      "summary": "542 shadcn-compatible React components installed by URL: 416 restrained core pieces and 126 loud showcase pieces, on Tailwind v4 and Motion, with React Three Fiber where depth is needed.",
      "use": "You need a component whose interaction is the point, and you want the hover state proven rather than assumed.",
      "install": "npx shadcn add https://design.helpmarq.com/r/<name>.json",
      "url": "https://design.helpmarq.com",
      "repo": "https://github.com/nikolas-sapa/ns-ui",
      "license": "MIT",
      "caveat": "Every component is gated by a Playwright suite that fails a component whose hover looks identical to its resting state. Copy that test with the component, not just the source.",
      "tags": [
        "components",
        "shadcn",
        "registry",
        "hover",
        "motion",
        "three",
        "playwright"
      ]
    },
    {
      "id": "easy-3dkit",
      "name": "easy-3dkit",
      "cat": "ui",
      "kind": "components",
      "summary": "50+ interactive 3D effects for React in six families, built on three.js, React Three Fiber and GSAP, with a live gallery, editable controls and copy-paste snippets.",
      "use": "A section needs a real 3D surface, particle field or post-processed scene without hand-assembling a renderer.",
      "install": "npm i easy-3dkit three @react-three/fiber @react-three/drei gsap",
      "url": "https://3d-kit.netlify.app",
      "repo": "https://github.com/Agrim-Sigdel/easy-3dkit",
      "license": "MIT",
      "caveat": "The 3D stack is a peer dependency, so install one copy of three and R3F. Ship a poster frame and stop the loop under reduced motion.",
      "tags": [
        "3d",
        "react",
        "three",
        "r3f",
        "gsap",
        "shaders",
        "post-processing",
        "gallery"
      ]
    },
    {
      "id": "volt-ui",
      "name": "Volt UI",
      "cat": "ui",
      "kind": "components",
      "summary": "100+ animated React components across text, buttons, cards, cursors, loaders and backgrounds, on Framer Motion, GSAP and Three.js, published as an npm package.",
      "use": "You want one catalogued effect with real variants — sixteen text animations, ten button behaviours — instead of inventing the motion.",
      "install": "npm i @volt-ui/react",
      "url": "https://volt-ui-two.vercel.app",
      "repo": "https://github.com/Mahmoud-ctrl/volt-ui",
      "license": "MIT per the repository README badge; no LICENSE file is present in the repository, so confirm before redistributing",
      "caveat": "The repository ships no licence file. The README badge says MIT and the npm package states a licence, but a redistribution audit needs the file itself.",
      "tags": [
        "components",
        "animated",
        "text",
        "buttons",
        "cards",
        "cursors",
        "loaders",
        "background"
      ]
    },
    {
      "id": "depthui",
      "name": "Depth UI",
      "cat": "ui",
      "kind": "components",
      "summary": "Copy-paste 3D React components built on plain CSS perspective and translateZ, with Framer Motion for pointer response and no WebGL or Three.js anywhere.",
      "use": "A card stack or a cover flow needs depth on a low-powered phone, and a WebGL scene would cost more than the effect is worth.",
      "install": null,
      "url": "https://depthui.vercel.app",
      "repo": "https://github.com/depthui/depthui",
      "license": "MIT",
      "caveat": "CSS 3D still costs paint on large surfaces. Keep the perspective on small cards, and give reduced-motion visitors the flat state.",
      "tags": [
        "3d",
        "css",
        "components",
        "copy-paste",
        "no-webgl",
        "motion",
        "cards"
      ]
    },
    {
      "id": "viberdy-ui",
      "name": "viberdy-dev/ui",
      "cat": "ui",
      "kind": "components",
      "summary": "181 animated React components across 18 design styles — Dither and ASCII, Spatial 3D, Liquid Chrome, Kinetic Type, Broken Grid — installed one at a time through the shadcn CLI.",
      "use": "The page has to commit to one strong style, and you want the components of that style to already agree with each other.",
      "install": "npx shadcn@latest add viberdy-dev/ui/<component>",
      "url": "https://viberdy.dev",
      "repo": "https://github.com/viberdy-dev/ui",
      "license": "MIT with a Commons Clause: use in personal, commercial and client work, do not resell the components as a library",
      "caveat": "168 files need nothing beyond React; the rest import Framer Motion. Read the export name in each file, which can differ from the file name.",
      "tags": [
        "components",
        "animated",
        "styles",
        "dither",
        "ascii",
        "kinetic-type",
        "liquid-chrome",
        "spatial-3d"
      ]
    },
    {
      "id": "affectui",
      "name": "affectUI",
      "cat": "ui",
      "kind": "components",
      "summary": "Agent-ready React UI for AI products: 313 single-file components, screens and blocks, 75 free under MIT and 238 in a one-time-purchase Pro tier, each with its styles inline and reduced motion built in.",
      "use": "The product is an AI interface — chat, agent runs, approvals, tool calls, context windows — and the components should be finished rather than assembled.",
      "install": "npx shadcn@latest add https://www.affectui.com/r/<name>.json",
      "url": "https://www.affectui.com",
      "repo": null,
      "license": "75 free items under MIT; 238 Pro items require a one-time purchase and an access key",
      "caveat": "Pro items answer 401 without the buyer’s access key. Its streaming guide is the reference for zero-CLS answers: stable container, reserved space, actions in place.",
      "tags": [
        "components",
        "ai",
        "chat",
        "agents",
        "streaming",
        "shadcn",
        "mit",
        "pro"
      ]
    },
    {
      "id": "recordmee-design",
      "name": "Recordmee Design",
      "cat": "ui",
      "kind": "design-system",
      "summary": "Premium prompts and design notes for building 3D websites, from the studio behind the Recordmee section gallery.",
      "use": "You want a written art direction for a 3D site to hand an agent, rather than a gallery to copy by eye.",
      "install": null,
      "url": "https://design.recordmee.com",
      "repo": null,
      "license": "Paid subscription: the site answers HTTP 402 without a plan (checked 2026-12-16)",
      "caveat": "Paywalled, so no licence or prompt text could be verified from outside. Budget for it, or use the free section gallery as the reference.",
      "tags": [
        "design-system",
        "prompts",
        "3d",
        "agent",
        "paid",
        "art-direction"
      ]
    },
    {
      "id": "fontshare",
      "name": "Fontshare",
      "cat": "fonts",
      "kind": "fonts",
      "summary": "Free, commercial-grade typefaces from the Indian Type Foundry, in WOFF2, with an OFL set and a closed-source set.",
      "use": "You need a face that is not Inter, Instrument Serif or Satoshi, and it has to be free to ship commercially.",
      "install": null,
      "url": "https://fontshare.com",
      "repo": null,
      "license": "Free for personal and commercial use: SIL OFL for open-source families, ITF Free Font License for closed-source families",
      "caveat": "Self-hosting is allowed and recommended. A closed-source family may not be redistributed, so a downloadable template must not bundle the WOFF2: each user downloads it from Fontshare.",
      "tags": [
        "fonts",
        "woff2",
        "self-host",
        "ofl",
        "typeface",
        "free"
      ]
    },
    {
      "id": "fontinlogo",
      "name": "Font In Logo",
      "cat": "fonts",
      "kind": "tool",
      "summary": "A lookup of the typefaces used in famous brand, film, game and title logos, with the face named and a specimen to compare against.",
      "use": "A brand is being built or rebuilt and you need to know what a remembered wordmark actually uses before proposing a face.",
      "install": null,
      "url": "https://www.fontinlogo.com",
      "repo": null,
      "license": "Hosted free reference — the fonts themselves are commercial and are not distributed",
      "caveat": "Naming a face is not a licence to use it. A commercial display face still has to be bought for the brand that ships it.",
      "tags": [
        "fonts",
        "logo",
        "brand",
        "identification",
        "reference",
        "typeface"
      ]
    },
    {
      "id": "shots",
      "name": "Shots",
      "cat": "mockups",
      "kind": "mockup",
      "summary": "A free browser mockup tool: screenshots into iPhone, Android, MacBook and browser frames, plus animated mockups.",
      "use": "The product needs to be shown inside a real device frame with a shadow that matches the page.",
      "install": null,
      "url": "https://shots.so",
      "repo": null,
      "license": "Free to use in the browser",
      "caveat": null,
      "tags": [
        "mockup",
        "device-frame",
        "browser-frame",
        "screenshot",
        "promo-video"
      ]
    },
    {
      "id": "shipframe",
      "name": "Shipframe",
      "cat": "mockups",
      "kind": "mockup",
      "summary": "An App Store and Google Play screenshot generator that exports every required size from one layout.",
      "use": "A mobile app needs store screenshots and you would rather not resize five images by hand.",
      "install": null,
      "url": "https://getshipframe.com",
      "repo": null,
      "license": "Free to try, $19 once",
      "caveat": null,
      "tags": [
        "app-store",
        "play-store",
        "screenshots",
        "mobile",
        "export"
      ]
    },
    {
      "id": "shotbase",
      "name": "Shotbase",
      "cat": "mockups",
      "kind": "tool",
      "summary": "A macOS screen-capture workspace: capture, edit, organise and share screenshots and recordings in one flow.",
      "use": "You are collecting real screenshots of your own product all day and the desktop folder has stopped working.",
      "install": null,
      "url": "https://shotbase.com",
      "repo": null,
      "license": "macOS app — check the current plan",
      "caveat": null,
      "tags": [
        "screenshot",
        "recording",
        "macos",
        "capture",
        "organise"
      ]
    },
    {
      "id": "shotreel",
      "name": "Shotreel",
      "cat": "mockups",
      "kind": "video",
      "summary": "Turns images and short clips into looping showcase videos in the browser, with device and text templates.",
      "use": "A product page wants a small looping demo video and there is no editor in the pipeline.",
      "install": null,
      "url": "https://shotreel.app",
      "repo": null,
      "license": "Free account: 20 templates at up to 720p, no watermark",
      "caveat": null,
      "tags": [
        "video",
        "loop",
        "showcase",
        "product",
        "export"
      ]
    },
    {
      "id": "premotio",
      "name": "premotio",
      "cat": "mockups",
      "kind": "video",
      "summary": "Turns a finished design into polished motion with presets, then exports a looping video.",
      "use": "A static hero should move for a launch page, and the motion has to come from the existing design.",
      "install": null,
      "url": "https://premotio.com",
      "repo": null,
      "license": "Hosted product — check the current plan",
      "caveat": null,
      "tags": [
        "motion",
        "video",
        "hero",
        "loop",
        "design-to-motion"
      ]
    },
    {
      "id": "backgrounds-supply",
      "name": "backgrounds.supply",
      "cat": "visuals",
      "kind": "backgrounds",
      "summary": "A background toolkit and library: gradients, animated backgrounds, grain, halftone, patterns, wallpapers.",
      "use": "A section needs a real background system rather than one flat fill or a CSS blob.",
      "install": null,
      "url": "https://backgrounds.supply",
      "repo": null,
      "license": "Hosted product: free tools and freebies, paid collections. Check the licence agreement for each asset",
      "caveat": null,
      "tags": [
        "backgrounds",
        "gradients",
        "patterns",
        "grain",
        "wallpapers"
      ]
    },
    {
      "id": "gradient-lab",
      "name": "Gradient Lab",
      "cat": "visuals",
      "kind": "backgrounds",
      "summary": "A gradient playground inside backgrounds.supply: build the ramp, then export it.",
      "use": "The page needs one gradient that is deliberate, and the CSS you have is two stops of muddy grey.",
      "install": null,
      "url": "https://backgrounds.supply/gradient-lab",
      "repo": null,
      "license": "Free tool inside backgrounds.supply",
      "caveat": null,
      "tags": [
        "gradient",
        "colour",
        "export",
        "css",
        "background"
      ]
    },
    {
      "id": "animated-background",
      "name": "Animated Background generator",
      "cat": "visuals",
      "kind": "backgrounds",
      "summary": "Generates moving backgrounds — aura, galaxy, pattern, grain — for a hero or an empty state.",
      "use": "A hero needs depth behind the type, and a static image would look pasted on.",
      "install": null,
      "url": "https://backgrounds.supply/tools/animated-background",
      "repo": null,
      "license": "Free tool inside backgrounds.supply",
      "caveat": "An animated background is decoration: pause it off-screen, and replace it with a still frame under reduced motion.",
      "tags": [
        "animated",
        "background",
        "aura",
        "galaxy",
        "hero"
      ]
    },
    {
      "id": "backgrounds-freebies",
      "name": "backgrounds.supply freebies",
      "cat": "visuals",
      "kind": "backgrounds",
      "summary": "Free background packs and generators collected in one place.",
      "use": "The budget is zero and the page still needs a textured surface.",
      "install": null,
      "url": "https://backgrounds.supply/freebies",
      "repo": null,
      "license": "Free downloads: read each asset’s terms",
      "caveat": null,
      "tags": [
        "free",
        "background",
        "texture",
        "pattern",
        "pack"
      ]
    },
    {
      "id": "ascii-magic",
      "name": "ASCII Magic",
      "cat": "visuals",
      "kind": "animation",
      "summary": "734 animated ASCII art pieces in 24 categories, embeddable with one tag, playable in a terminal, exportable as GIF.",
      "use": "The design language is terminal, brutalist or Y2K, and a real animated glyph field beats a fake one.",
      "install": null,
      "url": "https://ascii-magic.com/ascii",
      "repo": null,
      "license": "Hosted library — check the terms per piece",
      "caveat": null,
      "tags": [
        "ascii",
        "terminal",
        "animation",
        "y2k",
        "brutalist",
        "gif"
      ]
    },
    {
      "id": "dotforge",
      "name": "DotForge",
      "cat": "visuals",
      "kind": "backgrounds",
      "summary": "A real-time dither animation builder with 50+ effects, post-processing and presets.",
      "use": "The page wants a dithered, printed or retro-computing surface that is more than a noise overlay.",
      "install": null,
      "url": "https://dotforge.vercel.app",
      "repo": null,
      "license": "Free web tool — check the terms",
      "caveat": null,
      "tags": [
        "dither",
        "animation",
        "retro",
        "grain",
        "background",
        "export"
      ]
    },
    {
      "id": "isocons",
      "name": "Isocons",
      "cat": "visuals",
      "kind": "icons",
      "summary": "1,000+ crafted isometric SVG icons with a direction and edge style you choose before download.",
      "use": "A feature grid needs dimension and the line icons are already on every other page.",
      "install": null,
      "url": "https://isocons.app",
      "repo": null,
      "license": "Free SVGs",
      "caveat": null,
      "tags": [
        "icons",
        "isometric",
        "svg",
        "free",
        "features"
      ]
    },
    {
      "id": "hugeicons",
      "name": "Hugeicons",
      "cat": "visuals",
      "kind": "icons",
      "summary": "66,000+ icons in 11 styles; 6,000+ are free in Stroke Rounded under the MIT licence.",
      "use": "The icon set has to be complete enough that nobody hunts for a missing glyph halfway through the build.",
      "install": null,
      "url": "https://hugeicons.com",
      "repo": null,
      "license": "Stroke Rounded free set: MIT. Other styles and the full library are paid",
      "caveat": null,
      "tags": [
        "icons",
        "svg",
        "mit",
        "react",
        "library"
      ]
    },
    {
      "id": "neaticons",
      "name": "Neat Icons",
      "cat": "visuals",
      "kind": "icons",
      "summary": "8,676 icons in six styles on one 24px grid, with RTL and non-Latin currency symbols, as SVG, Figma and React.",
      "use": "The product ships in the Middle East or needs one grid across line, solid, duotone and twotone.",
      "install": null,
      "url": "https://neaticons.com",
      "repo": null,
      "license": "Mix of free and paid styles — check the licence page",
      "caveat": null,
      "tags": [
        "icons",
        "rtl",
        "24px-grid",
        "duotone",
        "svg"
      ]
    },
    {
      "id": "whirrls",
      "name": "Whirrls",
      "cat": "visuals",
      "kind": "illustration",
      "summary": "Hand-drawn decorative illustrations and graphic elements for pages that need a human mark.",
      "use": "The layout is clean and reads cold; one drawn element would carry personality the type cannot.",
      "install": null,
      "url": "https://whirrls.com",
      "repo": null,
      "license": "Paid asset library — check the terms",
      "caveat": null,
      "tags": [
        "illustration",
        "hand-drawn",
        "decorative",
        "svg",
        "editorial"
      ]
    },
    {
      "id": "sceneries",
      "name": "Sceneries",
      "cat": "visuals",
      "kind": "imagery",
      "summary": "Curated, art-directed AI imagery where every visual ships with the prompt that produced it.",
      "use": "Photography is the right layer but the scene does not exist yet, and you need the prompt to reproduce it.",
      "install": null,
      "url": "https://sceneries.ai",
      "repo": null,
      "license": "Hosted library — check the terms per collection",
      "caveat": null,
      "tags": [
        "imagery",
        "ai",
        "prompts",
        "photography",
        "art-direction"
      ]
    },
    {
      "id": "ideogram",
      "name": "Ideogram",
      "cat": "visuals",
      "kind": "imagery",
      "summary": "A generative image and editing platform with a usable API, including reliable text inside images.",
      "use": "A poster, a wordmark study or a typographic image is needed and a designer is not available.",
      "install": null,
      "url": "https://ideogram.ai",
      "repo": null,
      "license": "Hosted product with an API — paid plans",
      "caveat": "Check the licence for commercial use of a generated image before it becomes a brand asset.",
      "tags": [
        "imagery",
        "ai",
        "poster",
        "typography",
        "api"
      ]
    },
    {
      "id": "refero",
      "name": "Refero",
      "cat": "reference",
      "kind": "inspiration",
      "summary": "Tens of thousands of web and iOS screenshots with search, so a layout decision can cite a real product.",
      "use": "The brief says “like a fintech dashboard” and you need ten real examples before touching the grid.",
      "install": null,
      "url": "https://refero.design",
      "repo": null,
      "license": "Hosted gallery — reference only, do not copy the screens",
      "caveat": null,
      "tags": [
        "inspiration",
        "screenshots",
        "ios",
        "web",
        "search",
        "dashboard"
      ]
    },
    {
      "id": "designbookmark",
      "name": "DesignBookmark",
      "cat": "reference",
      "kind": "inspiration",
      "summary": "A searchable index of 2,900+ design, development and AI tools, plus animated buttons, menus and inputs you can try.",
      "use": "You need to see how a micro-interaction is done, or find the one tool the stack is missing.",
      "install": null,
      "url": "https://designbookmark.com",
      "repo": null,
      "license": "Hosted index — reference only",
      "caveat": null,
      "tags": [
        "inspiration",
        "tools",
        "animated",
        "micro-interaction",
        "index"
      ]
    },
    {
      "id": "profiles-gallery",
      "name": "profiles.gallery",
      "cat": "reference",
      "kind": "inspiration",
      "summary": "857 startups and tech companies with their X and LinkedIn banners, logos, launch videos and OG images side by side.",
      "use": "The brand needs a social kit and you want to see what actually survives a small banner crop.",
      "install": null,
      "url": "https://profiles.gallery",
      "repo": null,
      "license": "Hosted gallery — reference only",
      "caveat": null,
      "tags": [
        "branding",
        "social",
        "banner",
        "logo",
        "og-image",
        "launch"
      ]
    },
    {
      "id": "vibrant",
      "name": "Vibrant Design",
      "cat": "reference",
      "kind": "inspiration",
      "summary": "Curated website, section and UI inspiration with moodboards that turn into build notes for a coding agent.",
      "use": "You are collecting direction for an agent and want the references to become an instruction, not a folder.",
      "install": null,
      "url": "https://vibrant.design",
      "repo": null,
      "license": "Hosted product — check the current plan",
      "caveat": null,
      "tags": [
        "inspiration",
        "moodboard",
        "build-notes",
        "agent",
        "sections"
      ]
    },
    {
      "id": "inspicado",
      "name": "Inspicado",
      "cat": "reference",
      "kind": "inspiration",
      "summary": "Inspiration from real products: app screens, user flows, websites and creator ads.",
      "use": "The design is an app, and the hard part is the flow between screens rather than one screen.",
      "install": null,
      "url": "https://inspicado.com",
      "repo": null,
      "license": "Hosted gallery — reference only",
      "caveat": null,
      "tags": [
        "inspiration",
        "app",
        "flows",
        "screens",
        "ads"
      ]
    },
    {
      "id": "awesome-design-stack",
      "name": "awesome-design-stack",
      "cat": "reference",
      "kind": "index",
      "summary": "427 link-checked web design resources across 19 categories, from landing and pricing patterns to Paper Shaders, Fontsource, Utopia and Fancy Components.",
      "use": "You are stocking the toolbox for a new project and want one verified list instead of six stale bookmarks folders.",
      "install": null,
      "url": "https://github.com/fluyeporlaweb/awesome-design-stack",
      "repo": "https://github.com/fluyeporlaweb/awesome-design-stack",
      "license": "CC0-1.0: public domain dedication, no attribution required",
      "caveat": "It is a list, not a licence grant. Each linked project keeps its own terms, so check the entry you actually use.",
      "tags": [
        "index",
        "resources",
        "shaders",
        "fonts",
        "components",
        "link-checked",
        "cc0"
      ]
    },
    {
      "id": "awesome-3d-ai-websites",
      "name": "awesome-3d-ai-websites",
      "cat": "reference",
      "kind": "index",
      "summary": "A curated 3D and WebGPU stack: live 60fps sites, engines (Three.js, R3F, TresJS, OGL), shader libraries (Theatre.js, Lygia, Lamina, Three.js Shading Language) and WGSL references.",
      "use": "The brief is a 3D site and you need to choose the engine and the shading approach before any scene code is written.",
      "install": null,
      "url": "https://github.com/maomyu/awesome-3d-ai-websites",
      "repo": "https://github.com/maomyu/awesome-3d-ai-websites",
      "license": "MIT for the list itself; every linked engine and demo keeps its own licence",
      "caveat": "A small list with little curation history. Use it to find candidates, then read each project’s own documentation and licence.",
      "tags": [
        "index",
        "3d",
        "webgl",
        "webgpu",
        "wgsl",
        "shaders",
        "engines",
        "three"
      ]
    },
    {
      "id": "recent-design",
      "name": "Recent",
      "cat": "reference",
      "kind": "inspiration",
      "summary": "A design inspiration gallery of recent site and interface work, browsable as a feed rather than a searchable index.",
      "use": "You want to see what shipped this month, not the canon of 2023 that every other gallery repeats.",
      "install": null,
      "url": "https://recent.design",
      "repo": null,
      "license": "Hosted gallery — reference only, do not copy the screens",
      "caveat": "Reference, not an asset source. Take the layout idea and build it in your own palette and type.",
      "tags": [
        "inspiration",
        "gallery",
        "recent",
        "web",
        "design",
        "reference"
      ]
    },
    {
      "id": "slidshift",
      "name": "Slidshift",
      "cat": "reference",
      "kind": "templates",
      "summary": "1,180 designed presentation slides in 45 categories, copyable into Figma or an agent, downloadable for PowerPoint and Keynote.",
      "use": "A pitch deck or a launch deck is due and the layout should not be the thing that takes the time.",
      "install": null,
      "url": "https://slidshift.com",
      "repo": null,
      "license": "135 slides free with an account; the rest are paid",
      "caveat": null,
      "tags": [
        "slides",
        "deck",
        "pitch",
        "templates",
        "figma"
      ]
    }
  ];
  const stackPractices = [
    {
      "id": "one-motion-engine",
      "title": "One motion engine per page",
      "detail": "Pick a single engine (Motion, GSAP, Anime or a canvas library) and let CSS handle the rest. Two engines on one page means two loops, two cleanup paths and a doubled bundle."
    },
    {
      "id": "motion-reduced",
      "title": "Every entrance has a still frame",
      "detail": "Gate decorative motion behind `prefers-reduced-motion: no-preference`. In JavaScript use `useReducedMotion()` or `matchMedia(\"(prefers-reduced-motion: reduce)\")` and render the final state directly."
    },
    {
      "id": "one-animated-library",
      "title": "One animated component library, read its licence",
      "detail": "shadcn/ui plus one animated library is the working pair. React Bits and Animate UI ship MIT with a Commons Clause: fine inside a product, not fine to resell as a component pack."
    },
    {
      "id": "self-host-fonts",
      "title": "Self-host the typeface",
      "detail": "Download the WOFF2, subset it, serve it from your own domain with `font-display: swap`. A third-party font CDN sends every visitor’s IP to someone else before the page paints."
    },
    {
      "id": "real-product-shots",
      "title": "Frame a real screenshot, not a drawn browser",
      "detail": "A div with three dots and a gradient is not a product shot. Put a real capture in a device or browser frame, and keep the frame’s shadow and radius consistent across the page."
    },
    {
      "id": "depth-from-layers",
      "title": "Depth comes from layers",
      "detail": "Real photography across three or four depth planes, plus one cut-out foreground element, reads as 3D. A single flat hero illustration at 40% opacity reads as a template."
    },
    {
      "id": "hover-is-a-state",
      "title": "A resting control is half a control",
      "detail": "Every button, link and card changes on hover and on keyboard focus: a transform, a shift in fill, an underline, a shadow. A control that looks identical at rest and under the pointer reads as an image of a control. Test it: hover each one and compare computed styles, do not trust the presence of a `:hover` rule."
    },
    {
      "id": "reserve-the-stream",
      "title": "Reserve the space before the text arrives",
      "detail": "A streamed answer, a live feed or a result list that grows after paint shifts everything below it. Give the container a `min-height`, `aspect-ratio` or `contain-intrinsic-size`, and keep the growing region out of the reading column. Cumulative layout shift stays under 0.1."
    }
  ];

  return { indicators, blueprints, harmonies, copyRules, checklist, security, adapters, installs, gates, stack, stackCategories, stackPractices };
})();

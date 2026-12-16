export interface ComponentSubcategory {
  shelfCat: string;
  label: string;
}

export interface ComponentGroup {
  id: string;
  label: string;
  description: string;
  subcategories: ComponentSubcategory[];
}

export interface ComponentCategoryMeta {
  name: string;
  count: number;
  families: number;
  cssCount: number;
  jsCount: number;
  samples: string[];
}

export interface EnrichedSubcategory extends ComponentSubcategory {
  count: number;
  families: number;
  cssCount: number;
  jsCount: number;
  samples: string[];
}

export interface EnrichedGroup {
  id: string;
  label: string;
  description: string;
  totalCount: number;
  totalFamilies: number;
  subcategories: EnrichedSubcategory[];
}

export interface MissingComponentAuditItem {
  id: string;
  name: string;
  targetGroup: string;
  templateOccurrences: number;
  evidenceSummary: string;
  recommendedModules: string[];
}

export const COMPONENT_GROUPS: ComponentGroup[] = [
  {
    id: 'text',
    label: 'Text',
    description: 'Reveals, kinetic display type, editorial layouts, and text physics.',
    subcategories: [
      { shelfCat: 'Text Effects & Animations', label: 'Reveals & Kinetic Type' },
      { shelfCat: 'Editorial & Type', label: 'Editorial & Typography' },
    ],
  },
  {
    id: 'backgrounds',
    label: 'Backgrounds',
    description: 'WebGL shaders, canvas fields, mesh gradients, and ambient surfaces.',
    subcategories: [
      { shelfCat: 'Canvas & Shaders', label: 'Canvas & WebGL Shaders' },
      { shelfCat: 'Backgrounds & Meshes', label: 'Gradients, Beams & Meshes' },
      { shelfCat: 'Glow & Shades', label: 'Ambient Glow & Elevation' },
    ],
  },
  {
    id: 'galleries',
    label: 'Images & Galleries',
    description: 'Carousels, comparison sliders, scroll stories, and parallax showcases.',
    subcategories: [
      { shelfCat: 'Sliders', label: 'Carousels & Comparison Sliders' },
      { shelfCat: 'Scroll & Parallax', label: 'Scroll Stories & Parallax' },
      { shelfCat: 'Hover effects', label: 'Image & Hover Transitions' },
    ],
  },
  {
    id: 'interface',
    label: 'Interface',
    description: 'Navigation, buttons, interactive cards, forms, overlays, and developer widgets.',
    subcategories: [
      { shelfCat: 'Nav bars', label: 'Navigation Bars' },
      { shelfCat: 'Mobile menus', label: 'Mobile Menus & Drawers' },
      { shelfCat: 'Bottom bars', label: 'Bottom Bars & Docks' },
      { shelfCat: 'Buttons', label: 'Buttons & Actions' },
      { shelfCat: 'Card effects', label: 'Interactive Cards' },
      { shelfCat: 'Forms', label: 'Forms & Controls' },
      { shelfCat: 'Tabs & popups', label: 'Tabs, Modals & Tooltips' },
      { shelfCat: 'Overlays & Command', label: 'Command Palettes & Toasts' },
      { shelfCat: 'Badges & Chips', label: 'Badges, Chips & Avatars' },
      { shelfCat: 'Loaders & Spinners', label: 'Loaders & Skeletons' },
      { shelfCat: 'Interactive Tools', label: 'Interactive Widgets' },
      { shelfCat: 'More pieces', label: 'Switches, Accordions & Marquees' },
    ],
  },
  {
    id: 'sections',
    label: 'Page Sections',
    description: 'Bento layouts, pricing tables, process timelines, and social proof blocks.',
    subcategories: [
      { shelfCat: 'Bento & Pricing', label: 'Bento Grids & Pricing' },
      { shelfCat: 'Timelines & How It Works', label: 'Timelines & Process' },
      { shelfCat: 'Customer Designs', label: 'Testimonials & Proof' },
      { shelfCat: 'Page pieces', label: 'Headers, Footers & Steps' },
    ],
  },
  {
    id: '3d-cursors',
    label: '3D, Tactile & Cursors',
    description: '3D perspective depth scenes, tactile stacks, and pointer trails.',
    subcategories: [
      { shelfCat: '3D & Perspective', label: '3D Depth & Perspective' },
      { shelfCat: 'Cursor & Trails', label: 'Custom Cursors & Trails' },
    ],
  },
];

export function getEnrichedTaxonomy(categories: ComponentCategoryMeta[]): EnrichedGroup[] {
  const byName = new Map<string, ComponentCategoryMeta>();
  for (const cat of categories) {
    byName.set(cat.name, cat);
  }

  const seen = new Set<string>();
  const groups: EnrichedGroup[] = COMPONENT_GROUPS.map((group) => {
    const subcategories: EnrichedSubcategory[] = group.subcategories.map((sub) => {
      seen.add(sub.shelfCat);
      const found = byName.get(sub.shelfCat);
      return {
        ...sub,
        count: found?.count ?? 0,
        families: found?.families ?? 0,
        cssCount: found?.cssCount ?? 0,
        jsCount: found?.jsCount ?? 0,
        samples: found?.samples ?? [],
      };
    });

    const totalCount = subcategories.reduce((sum, s) => sum + s.count, 0);
    const totalFamilies = subcategories.reduce((sum, s) => sum + s.families, 0);

    return {
      id: group.id,
      label: group.label,
      description: group.description,
      totalCount,
      totalFamilies,
      subcategories,
    };
  });

  // Safety fallback if any new Effects Shelf category is added in the future
  const unmapped = categories.filter((c) => !seen.has(c.name));
  if (unmapped.length > 0) {
    groups.push({
      id: 'other',
      label: 'Additional Components',
      description: 'Newly registered component categories.',
      totalCount: unmapped.reduce((sum, c) => sum + c.count, 0),
      totalFamilies: unmapped.reduce((sum, c) => sum + c.families, 0),
      subcategories: unmapped.map((c) => ({
        shelfCat: c.name,
        label: c.name,
        count: c.count,
        families: c.families,
        cssCount: c.cssCount,
        jsCount: c.jsCount,
        samples: c.samples,
      })),
    });
  }

  return groups;
}

export const MISSING_COMPONENT_AUDIT: MissingComponentAuditItem[] = [
  {
    id: 'audio-waveform-players',
    name: 'Audio & Waveform / Vinyl Players',
    targetGroup: 'Interface / Data & Media',
    templateOccurrences: 131,
    evidenceSummary: '106 audio/visualizer templates and 25 vinyl/turntable templates in our catalog lack matching standalone Shelf families.',
    recommendedModules: ['Waveform Scrubber Player', 'Spinning Vinyl Deck Card', 'Equalizer Track Switcher', 'Minimal Synth Pad Strip'],
  },
  {
    id: 'telemetry-hud-instruments',
    name: 'Telemetry HUD, Radar & Instruments',
    targetGroup: 'Page Sections / Data & Media',
    templateOccurrences: 134,
    evidenceSummary: '97 blueprint/HUD/oscilloscope templates and 37 skill radar/ring meter templates use custom telemetry components not yet extracted to Labs.',
    recommendedModules: ['Instrument Dial Gauge', 'Radar Skill Polygon', 'Live Telemetry Status Panel', 'Flight & Rail Route Strip'],
  },
  {
    id: 'tactile-tickets-passes',
    name: 'Tactile Passes, Receipts & Tickets',
    targetGroup: '3D, Tactile & Cursors',
    templateOccurrences: 66,
    evidenceSummary: '66 templates include conference passes, boarding passes, thermal receipts, and press credentials that align with React Bits Tactile components.',
    recommendedModules: ['Interactive Lanyard Badge', 'Perforated Ticket Stub', 'Thermal Receipt Printer', 'Scratch-Reveal Card'],
  },
  {
    id: 'filterable-masonry-lightbox',
    name: 'Filterable Galleries & Masonry Lightbox',
    targetGroup: 'Images & Galleries',
    templateOccurrences: 191,
    evidenceSummary: '155 filterable project tabs and 36 masonry/lightbox portfolio viewers appear in live templates without dedicated gallery presets.',
    recommendedModules: ['Filterable Work Grid', 'Keyboard Lightbox Modal', 'Contact Sheet Scrub', 'Inverted Dome Gallery'],
  },
  {
    id: 'product-mockups-terminals',
    name: 'Product Mockups, Terminals & Code Blocks',
    targetGroup: 'Interface',
    templateOccurrences: 23,
    evidenceSummary: '17 syntax code blocks, 5 interactive terminals, and browser/device frames are under-represented compared to developer portfolio demand.',
    recommendedModules: ['Interactive CLI Replay Terminal', 'Browser Window Mockup', 'Tabbed Code Block with Copy', 'Device Frame Switcher'],
  },
  {
    id: 'orbs-preloaders-countdowns',
    name: '3D Orbs, Global Arcs & Kinetic Preloaders',
    targetGroup: 'Backgrounds / 3D, Tactile & Cursors',
    templateOccurrences: 37,
    evidenceSummary: '13 curtain preloaders, 12 3D globes/maps, and 12 countdown timers exist across templates and showcase modules.',
    recommendedModules: ['Wireframe 3D Globe', 'Curtain Splash Preloader', 'ASCII Shader Stream', 'Event Countdown Grid'],
  },
];

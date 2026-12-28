/* --------------------------------------------------------------------------
   Solenne Atelier v2 — Cyan & Deep Navy Glasswork Studio — single content source.
   Every photograph is a real, licence-free Pexels image, pinned to JPEG with
   &fm=jpg (Pexels otherwise serves AVIF to Chrome, which can fail to paint
   in headless Chromium). Six pieces, three photographs each.
   -------------------------------------------------------------------------- */

export const photo = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const STUDIO = {
  name: 'Solenne Atelier',
  role: 'Glasswork Studio',
  place: 'Biot · Marseille',
  since: '2014',
  email: 'bonjour@solenne-atelier.fr',
  tagline: 'Vessels, crystal and architectural glass, blown by hand in cyan light.',
  footerA: '© 2026 Solenne Atelier — Glasswork Studio, Biot · Marseille',
  footerB: ['bonjour@solenne-atelier.fr', 'Instagram', 'Behance']
};

/* Hero stage — L1 background furnace, L2 stepped 3-column staircase, L4 cut-out. */
export const HERO = {
  bg: {
    id: 29893062,
    w: 2200,
    alt: 'A glowing gather of molten glass turning on a blowpipe in front of a stone furnace'
  },
  stair: [
    {
      id: 38037227,
      w: 760,
      label: '01 · Gather',
      meta: '1180 °C',
      alt: 'Glassblower turning a glowing blowpipe before a stone furnace'
    },
    {
      id: 36428390,
      w: 760,
      label: '02 · Shape',
      meta: 'Biot bench',
      alt: 'Hands shaping a molten glass vessel with steel tools on a workshop bench'
    },
    {
      id: 7519897,
      w: 760,
      label: '03 · Flame',
      meta: 'Torch work',
      alt: 'Hands turning a small glowing glass form in a dark torch-lit workshop'
    }
  ]
};

/* Six pieces. `shape` drives the editorial plate rhythm on desktop:
   tall = portrait plate, wide = landscape plate. */
export const PROJECTS = [
  {
    no: '01',
    title: 'Tide Decanter',
    program: 'Hand-blown vessel',
    place: 'Biot',
    year: '2025',
    size: '34 cm',
    edition: 'Series of 12',
    shape: 'tall',
    brief: 'A cold-worked carafe with an off-axis neck and one clear pulled handle.',
    note: 'Three gathers of low-iron glass blown and turned by one pair of hands, then ground flat on a diamond wheel.',
    photos: [
      { id: 2956956, alt: 'Clear glass carafe and a tumbler of water on a wooden table in soft side light', cap: 'Carafe and tumbler, morning light' },
      { id: 6715989, alt: 'Clear glass bottle with a cork stopper beside a tall drinking glass in cool daylight', cap: 'Bottle and tall glass, cool daylight' },
      { id: 10556861, alt: 'Round glass pitcher and tumbler on a woven table in window light', cap: 'Pitcher and tumbler on woven cloth' }
    ]
  },
  {
    no: '02',
    title: 'Prism No. 4',
    program: 'Cut crystal',
    place: 'Marseille',
    year: '2024',
    size: '22 cm',
    edition: 'Edition of 8',
    shape: 'tall',
    brief: 'A four-sided prism cut to fan daylight into a cyan spectrum across the bench.',
    note: 'Forty-one cold-cut faces on a lead-free optical block, lapped and polished by hand over two days.',
    photos: [
      { id: 4258556, alt: 'Vibrant faceted glass pyramid throwing golden and blue reflections on a blue surface', cap: 'Prism No. 4 on the blue bench' },
      { id: 41089790, alt: 'Close-up of a cut crystal glass surface holding small reflections of light', cap: 'Facets holding the window light' },
      { id: 4258560, alt: 'Tall blue and teal blown-glass sculpture with pointed fins on a pale background', cap: 'Frozen Tide — studio study' }
    ]
  },
  {
    no: '03',
    title: 'Frozen Tide',
    program: 'Cast sculpture',
    place: 'Marseille',
    year: '2024',
    size: '61 cm',
    edition: 'Unique',
    shape: 'tall',
    brief: 'A cast-glass sculpture that holds the colour of deep water in ten blue fins.',
    note: 'Kiln-cast from cullet, annealed for nine days, then sandblasted to a sea-glass frost.',
    photos: [
      { id: 31197303, alt: 'Abstract blue and gold glass sculpture with intricate fins on a dark background', cap: 'Frozen Tide, lit from the side' },
      { id: 40133375, alt: 'Abstract glass object under blue and purple light with a glowing halo', cap: 'Halo study under blue light' },
      { id: 40118619, alt: 'Looped glass form bending a rainbow of light across a pale surface', cap: 'Looped study in refracted light' }
    ]
  },
  {
    no: '04',
    title: 'Sillage Set',
    program: 'Glassware series',
    place: 'Lyon',
    year: '2023',
    size: '5 vessels',
    edition: 'Edition of 20',
    shape: 'tall',
    brief: 'Five bottle forms in smoke, sea and clear glass for one long table.',
    note: 'Every vase starts in the same blow mould and is finished by hand at the lip and foot.',
    photos: [
      { id: 8903328, alt: 'A row of clear glass bottles and vases holding dried flowers on a teal background', cap: 'Five vessels for one long table' },
      { id: 8287246, alt: 'Minimal glass bottles and tumblers reflected on a dark glass surface', cap: 'Bottles on the dark mirror' },
      { id: 6387840, alt: 'Tall clear glass vase filled with clear water beads on a white surface', cap: 'Tall vase with water beads' }
    ]
  },
  {
    no: '05',
    title: 'Nuit Service',
    program: 'Hand-cut stemware',
    place: 'Paris',
    year: '2023',
    size: '6 pieces',
    edition: 'Edition of 24',
    shape: 'wide',
    brief: 'A cut-crystal pitcher and tumblers for the last table of the evening.',
    note: 'Blown clear, wheel-cut in a diamond pattern, then fire-polished at the rim.',
    photos: [
      { id: 8425182, alt: 'Cut crystal pitcher and glasses of water on a round tray in a dark room', cap: 'Pitcher and glasses on the tray' },
      { id: 41304300, alt: 'Stacked glassware pyramid lit by pink and blue light with vivid reflections', cap: 'Stacked service under show lights' },
      { id: 30539346, alt: 'Fluted glass tumblers casting long patterned shadows on a warm surface', cap: 'Fluting and long shadows' }
    ]
  },
  {
    no: '06',
    title: 'Lumen Wall',
    program: 'Architectural glass',
    place: 'Lille',
    year: '2022',
    size: '36 m²',
    edition: 'Commission',
    shape: 'wide',
    brief: 'A cast-glass wall that bends daylight into moving water lines.',
    note: 'Two hundred hand-pressed planks of recycled glass set in a stainless channel.',
    photos: [
      { id: 20856379, alt: 'Textured glass sculpture with waves of blue and teal light', cap: 'Water lines across the wall' },
      { id: 68724, alt: 'A row of vertical clear glass panels standing on a white surface', cap: 'Glass planks before install' },
      { id: 29893060, alt: 'Close-up of glassblowing in a furnace with a vivid orange glow', cap: 'Gather at the furnace, Venice' }
    ]
  }
];

/* Vespera Atelier v2 — single content source.
   Fictional atelier: Vespera Atelier, Trieste, Italy — sculptural monoliths in ceramic, glass and cast stone.
   All photography is real, from Pexels (Pexels licence); every URL is pinned with &fm=jpg. */

export const STUDIO = {
  name: 'Vespera Atelier',
  short: 'VESPERA',
  role: 'Sculptural monoliths in ceramic, glass & cast stone',
  place: 'Trieste, Italy',
  since: '2016',
  coords: '45°39′N — 13°46′E',
  tagline:
    'Sculptural monoliths in ceramic, glass and cast stone — carved, cast and fired on the Karst edge of Trieste.',
  email: 'studio@vespera-atelier.it',
  meta: 'Six works · 2024—2026',
};

export const photo = (id, w) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const HERO = {
  kicker: 'Vespera Atelier — Trieste, Italy',
  title: 'VESPERA',
  titleSub: 'Atelier',
  lede:
    'Sculptural monoliths in ceramic, glass and cast stone — carved, cast and fired on the Karst edge of Trieste.',
  cta: 'View the works',
  cta2: 'Commission a piece',
  /* L1 far plane — brutalist ribbed concrete facade (Pexels #17501617, Darya Sannikova) */
  backdrop: {
    id: 17501617,
    w: 2400,
    alt: 'Monochrome brutalist concrete facade with deep vertical ribs above a wide staircase',
  },
  /* L2 mid plane — ribbed glass-block panel (Pexels #5512664, zhmkhv) */
  portal: {
    id: 5512664,
    w: 1200,
    alt: 'Symmetrical panel of translucent ribbed glass blocks catching the light',
  },
  /* L4 nearest plane — rembg sculptural ceramic monolith (Pexels #28486231, Onur Kaya) */
  cutout: { id: 28486231, credit: 'Onur Kaya' },
};

export const PROJECTS = [
  {
    no: '01',
    title: 'Marea',
    program: 'Cast-glass monolith',
    place: 'Venice',
    year: '2026',
    shape: 'tall',
    brief: 'A tidal slab of cast glass that holds the lagoon’s light.',
    note:
      'Cast in three pours at a furnace in Murano, then ground flat on both faces until the horizon line appears.',
    photos: [
      {
        id: 15679397,
        cap: 'Glass-block field, raking light',
        alt: 'Abstract vertical grid of luminous glass blocks glowing in soft daylight',
      },
      {
        id: 10558467,
        cap: 'Blue internal reflections',
        alt: 'Close-up of a glass-block wall with deep blue reflections in each cell',
      },
      {
        id: 9158960,
        cap: 'Light through stacked glass',
        alt: 'Sunlight refracting through a stack of glass blocks in a dark room',
      },
    ],
  },
  {
    no: '02',
    title: 'Soglia',
    program: 'Cast-concrete portal',
    place: 'Trieste',
    year: '2025',
    shape: 'wide',
    brief: 'A concrete threshold that turns shadow into a room.',
    note:
      'Poured against rough-sawn boards in a single day; the arch reveals the same curve from every step you take through it.',
    photos: [
      {
        id: 1261415,
        cap: 'Arch sequence, Málaga',
        alt: 'Repeating concrete arches casting long diagonal shadows across a stone floor',
      },
      {
        id: 18331829,
        cap: 'Arched underpass, black and white',
        alt: 'Arched concrete tunnel receding into light in black and white',
      },
      {
        id: 34629972,
        cap: 'Underpass with a single sunbeam',
        alt: 'Symmetrical concrete underpass cut by one beam of sunlight',
      },
    ],
  },
  {
    no: '03',
    title: 'Nodo',
    program: 'Stoneware monolith',
    place: 'Udine',
    year: '2025',
    shape: 'tall',
    brief: 'A coiled stoneware form, glazed the colour of the Karst.',
    note:
      'Hand-built from 40 kg of iron-rich clay and fired twice to 1,280 °C, so every surface keeps a trace of the maker’s palm.',
    photos: [
      {
        id: 14563977,
        cap: 'Dark glaze, gallery light',
        alt: 'Dark glazed abstract ceramic sculpture standing against a pale cloth backdrop',
      },
      {
        id: 28486229,
        cap: 'Karst glaze, full form',
        alt: 'Tall handcrafted ceramic monolith with a green-grey volcanic glaze',
      },
      {
        id: 28486142,
        cap: 'Hollow study, interior',
        alt: 'Hollow organic ceramic sculpture with an open, dark interior',
      },
    ],
  },
  {
    no: '04',
    title: 'Lastra',
    program: 'Terrazzo & light',
    place: 'Milan',
    year: '2025',
    shape: 'wide',
    brief: 'Two white planes and a ring cut straight through the light.',
    note:
      'A study in three volumes — block, ring, block — assembled dry so every joint reads as a hairline.',
    photos: [
      {
        id: 7307217,
        cap: 'Block, ring, block',
        alt: 'White geometric shapes with an open ring arranged on a pale surface',
      },
      {
        id: 7307275,
        cap: 'Cone, arch and cylinder',
        alt: 'Minimal white architectural shapes arranged on a marble surface',
      },
      {
        id: 40212145,
        cap: 'Oval ring, gallery floor',
        alt: 'White oval ring sculpture resting on a timber plinth in a gallery',
      },
    ],
  },
  {
    no: '05',
    title: 'Velo',
    program: 'Cast glass & bronze',
    place: 'Ljubljana',
    year: '2024',
    shape: 'tall',
    brief: 'A translucent fin of glass rising through a stairwell of light.',
    note:
      'Six glass leaves set in a bronze spine; the piece holds a different colour at every hour of the day.',
    photos: [
      {
        id: 4258560,
        cap: 'Glass leaves, full elevation',
        alt: 'Tall abstract glass sculpture with blue and orange blades against a white ground',
      },
      {
        id: 68724,
        cap: 'Green glass panels, edge on',
        alt: 'Row of translucent green glass panels standing against a pale wall',
      },
      {
        id: 29833481,
        cap: 'Glass curve, monochrome',
        alt: 'Sleek black and white abstract glass sculpture with sweeping curves',
      },
    ],
  },
  {
    no: '06',
    title: 'Cuba',
    program: 'Travertine & steel',
    place: 'Rome',
    year: '2024',
    shape: 'wide',
    brief: 'A cubic volume scored by three stair-shadow lines.',
    note:
      'Travertine cut in Tivoli and braced with folded blackened steel; a stair wraps the quietest corner.',
    photos: [
      {
        id: 31344071,
        cap: 'Diagonal stair, shadow line',
        alt: 'Diagonal white staircase with a red handrail casting geometric shadows',
      },
      {
        id: 37537238,
        cap: 'Concrete stair, abstract cut',
        alt: 'Abstract view of a minimalist white staircase casting long shadows',
      },
      {
        id: 40535771,
        cap: 'Stair seam, afternoon sun',
        alt: 'Simple concrete staircase with sunlight casting shadows on a white wall',
      },
    ],
  },
];

/* --------------------------------------------------------------------------
   Tallow & Stone v2 — Indigo & Coral Architectural Hearth Studio — content source.
   Every photograph is a real, licence-free Pexels image, pinned to JPEG with
   &fm=jpg (Pexels otherwise serves AVIF to Chrome, which can fail to paint in
   headless Chromium). Six works, three photographs each.
   -------------------------------------------------------------------------- */

export const photo = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const STUDIO = {
  name: 'Tallow & Stone',
  role: 'Architectural Hearth Studio',
  place: 'Lisbon',
  since: '2016',
  email: 'studio@tallowandstone.pt',
  coords: '38.7223° N — 9.1393° W',
  tagline: 'Hearths, fire vessels and lime-plaster rooms in stone and light.',
  footerA: '© 2026 Tallow & Stone — Architectural Hearth Studio, Lisbon',
  footerB: ['studio@tallowandstone.pt', 'Instagram', 'Behance']
};

export const HERO = {
  bg: {
    id: 10180162, w: 2000,
    alt: 'Grayscale concrete columns seen from below with sharp diagonal shadows'
  },
  cutout: {
    source: 4203100,
    w: 1165, h: 1229
  }
};

/* Six works. `shape` drives the editorial plate rhythm on desktop:
   tall = 4:5 portrait plate, wide = 16:10 / 4:3 landscape plate. */
export const PROJECTS = [
  {
    no: '01',
    title: 'Brasa Hall',
    program: 'Monolithic hearth',
    place: 'Sintra',
    year: '2025',
    area: '62 m²',
    status: 'Built',
    shape: 'tall',
    brief: 'A fifteen-tonne limestone hearth cut to a single ember slot.',
    note: 'One block of Portuguese limestone, split and honed on site, holds a 1.2 m flame slot. The stone keeps the day’s heat and gives it back after dark.',
    photos: [
      { id: 28345539, alt: 'Stone fireplace with burning logs framed by lime-washed shelves', cap: 'Stone firebox under lime-washed shelves' },
      { id: 5472333, alt: 'Stacked-stone hearth wall lit by a wall lamp in a dark lounge interior', cap: 'Stacked-stone hearth wall' },
      { id: 33750916, alt: 'Close view of burning logs and flames inside a stone hearth', cap: 'Embers in the hearth' }
    ]
  },
  {
    no: '02',
    title: 'Coral Niche',
    program: 'Linear fireplace',
    place: 'Lisbon',
    year: '2025',
    area: '4.2 m',
    status: 'Built',
    shape: 'wide',
    brief: 'A lime-plaster niche holding one long line of flame.',
    note: 'A 4.2 m ribbon of fire set into a hand-trowelled niche. No mantel, no surround — only a chalk-white wall and a coral line of gas flame.',
    photos: [
      { id: 13207063, alt: 'Long linear fire burning across a dark fireplace opening', cap: 'Ribbon flame in the niche' },
      { id: 29584556, alt: 'Glowing embers and flames against deep darkness', cap: 'Embers at low burn' },
      { id: 8730747, alt: 'Orange flames curling against a black backdrop', cap: 'Flame study, black backdrop' }
    ]
  },
  {
    no: '03',
    title: 'Lintel House',
    program: 'Hearth room',
    place: 'Alentejo',
    year: '2024',
    area: '140 m²',
    status: 'Built',
    shape: 'wide',
    brief: 'A chalk-white room folded around a deep stone hearth and one long window.',
    note: 'Two lime-plaster walls meet a low stone bench beside the firebox. Morning sun draws a hard square across the floor; by evening the room is lit only by the hearth.',
    photos: [
      { id: 35982110, alt: 'Sunlit geometric square of light cast on a pale limestone wall', cap: 'Morning light on the hearth wall' },
      { id: 38251364, alt: 'White-framed arched window set in a stone wall with soft shadows', cap: 'Arched window in stone' },
      { id: 20773072, alt: 'Empty white living room with a stone fireplace mantel and tall windows', cap: 'The hearth room before dusk' }
    ]
  },
  {
    no: '04',
    title: 'Tallowed Vessel',
    program: 'Fire vessel',
    place: 'Porto',
    year: '2024',
    area: '38 cm',
    status: 'Object',
    shape: 'tall',
    brief: 'A hand-thrown ring vessel that holds a single flame.',
    note: 'Stacked coils of white stoneware, burnished and fired twice. The open ring is the ember window; the small neck takes one wick or one tea-light.',
    photos: [
      { id: 10705509, alt: 'White sculptural ceramic vessel with stacked wavy rings and dried stems', cap: 'Stacked-ring stoneware vessel' },
      { id: 14563977, alt: 'Dark organic ceramic sculpture with a flowing, folded silhouette', cap: 'Folded clay study' },
      { id: 28486148, alt: 'Hand-built ceramic vessel with a mottled green-brown glaze', cap: 'Glazed vessel, second firing' }
    ]
  },
  {
    no: '05',
    title: 'Ash Colonnade',
    program: 'Heated walk',
    place: 'Évora',
    year: '2023',
    area: '24 m',
    status: 'Built',
    shape: 'tall',
    brief: 'A sun-cut stone walk that stores the day’s heat for the evening.',
    note: 'A run of limestone piers throws a hard shadow at noon and releases stored warmth at night. The flue runs beneath the paving, so the bench stays warm until midnight.',
    photos: [
      { id: 31711525, alt: 'Brutalist concrete colonnade with deep diagonal shadows along a corridor', cap: 'Colonnade in afternoon shadow' },
      { id: 10180162, alt: 'Grayscale concrete columns seen from below with sharp diagonal shadows', cap: 'Piers against the sky' },
      { id: 38237513, alt: 'Moody historic stone archway with a cast shadow across the wall', cap: 'Stone arch, late light' }
    ]
  },
  {
    no: '06',
    title: 'Signal Mantel',
    program: 'Brass fire tools',
    place: 'Lisbon',
    year: '2023',
    area: '3 pieces',
    status: 'Object',
    shape: 'wide',
    brief: 'Cast-brass fire tools and a candelabra for the mantel.',
    note: 'Three pieces cast in one pour: a poker, a rake and a candelabra. Left unlacquered so the brass darkens with smoke and the hand.',
    photos: [
      { id: 6873894, alt: 'Brass candelabra rack with candles beside a white plaster torso and bowls on a white table', cap: 'Candelabra rail in brass' },
      { id: 38800613, alt: 'Polished brass candle holders on a marble surface against a pale wall', cap: 'Cast-brass holders on marble' },
      { id: 5858233, alt: 'Slender brass candlestick with white candles on a wooden table', cap: 'Mantel candlestick, lit' }
    ]
  }
];

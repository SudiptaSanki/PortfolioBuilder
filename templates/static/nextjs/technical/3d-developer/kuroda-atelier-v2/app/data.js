/* --------------------------------------------------------------------------
   Kuroda Atelier v2 — Crimson & Titanium Spatial Studio — single content source.
   Every photograph is a real, licence-free Pexels image pinned to JPEG with
   &fm=jpg (Pexels otherwise serves AVIF to Chrome, which can fail to paint in
   headless Chromium). Six plates, three photographs each, plus one panorama.
   -------------------------------------------------------------------------- */

export const photo = (id, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const STUDIO = {
  name: 'Kuroda Atelier',
  short: 'KURODA',
  role: 'Architecture & Light',
  place: 'Otaru, Hokkaido',
  coords: '43°11′N — 141°00′E',
  since: '2009',
  email: 'studio@kuroda-atelier.jp',
  tagline: 'Rooms shaped by light, poured in concrete and cut in larch.',
  meta: 'Six spaces · 2023—2026',
};

export const HERO = {
  panorama: {
    id: 28589265,
    w: 2400,
    alt: 'Curved glass facade of a modern building sweeping against a deep blue dusk sky',
    credit: 'Francesco Ungaro',
  },
  kicker: 'Spatial Studio — Otaru, Hokkaido',
  titleTop: 'KURODA',
  titleEm: 'Atelier',
  cta: 'See the work',
};

/* Six plates. `shape` drives the asymmetric editorial rhythm on desktop:
   wide = landscape plate, tall = portrait plate. */
export const PROJECTS = [
  {
    no: '01',
    title: 'Hikari Light Hall',
    program: 'Exhibition hall',
    place: 'Otaru',
    year: '2026',
    shape: 'wide',
    brief: 'A timber-roofed hall where every pendant is the only wall.',
    note: 'A dark larch truss roof hangs over one long concrete room. Light stays low and close to the floor, so the ceiling is almost invisible.',
    photos: [
      {
        id: 38281828,
        alt: 'Dark timber arches of a long hall lit by small warm pendant lamps',
        cap: 'Timber truss hall',
      },
      {
        id: 13034007,
        alt: 'Pendant lamps hanging over a polished concrete interior with a steel wall',
        cap: 'Pendants over concrete',
      },
      {
        id: 13476967,
        alt: 'Dim concrete corridor with light falling through square openings',
        cap: 'Corridor light',
      },
    ],
  },
  {
    no: '02',
    title: 'Aoi Glass Pavilion',
    program: 'Pavilion',
    place: 'Sapporo',
    year: '2025',
    shape: 'tall',
    brief: 'A glass room folded around a steel curve, open to the snow.',
    note: 'Low-iron glass wraps a single curved steel frame. In winter the pavilion disappears and only the outline stays.',
    photos: [
      {
        id: 30850426,
        alt: 'Long glass pavilion beside a snowy park with bare trees under a clear sky',
        cap: 'Pavilion in snow',
      },
      {
        id: 29644165,
        alt: 'Dark glass facade reflecting swirling clouds and sky',
        cap: 'Glass against cloud',
      },
      {
        id: 33389163,
        alt: 'Curved concrete and glass interior with daylight sweeping across the walls',
        cap: 'Daylight curve',
      },
    ],
  },
  {
    no: '03',
    title: 'Kanda Stair Hall',
    program: 'Cultural',
    place: 'Hakodate',
    year: '2025',
    shape: 'tall',
    brief: 'One concrete stair, cut to catch the afternoon.',
    note: 'A single stair rises through the building. Its oak treads line up with the sun for twenty minutes each afternoon.',
    photos: [
      {
        id: 18891783,
        alt: 'Sunlight falling along oak treads against a board-formed concrete stair wall',
        cap: 'Oak treads in sunlight',
      },
      {
        id: 8761851,
        alt: 'Symmetrical concrete skylight corridor with a bright vertical slot at the end',
        cap: 'Skylight corridor',
      },
      {
        id: 4328661,
        alt: 'Brutalist concrete civic building with a deep grid of balconies',
        cap: 'Civic block',
      },
    ],
  },
  {
    no: '04',
    title: 'Larch Weave House',
    program: 'Residence',
    place: 'Niseko',
    year: '2024',
    shape: 'wide',
    brief: 'Laminated larch screens that turn a small house into a long one.',
    note: 'Three layers of larch slats filter the view from the road. Behind them, rooms open toward the mountain.',
    photos: [
      {
        id: 34472791,
        alt: 'Corner of a building wrapped in horizontal laminated larch slats against a teal sky',
        cap: 'Larch corner',
      },
      {
        id: 24603645,
        alt: 'Larch balconies with white vertical screens above a yellow ceiling and blue sky',
        cap: 'Balcony screens',
      },
      {
        id: 39467795,
        alt: 'Timber slat screen and concrete balcony with a trailing plant',
        cap: 'Slat screen and concrete',
      },
    ],
  },
  {
    no: '05',
    title: 'Kita Timber Canopy',
    program: 'Market hall',
    place: 'Asahikawa',
    year: '2024',
    shape: 'wide',
    brief: 'A market roof built like a forest floor — timber trusses, one long light.',
    note: 'Thirty-six larch trusses span the market in a single folded roof. Pendant lamps hang in a line down the centre aisle.',
    photos: [
      {
        id: 41433791,
        alt: 'Grid of warm timber roof trusses seen from below through glass',
        cap: 'Truss grid',
      },
      {
        id: 997606,
        alt: 'Dark timber arches of a wide roof lined with small lights',
        cap: 'Arches at dusk',
      },
      {
        id: 37753207,
        alt: 'Timber slat facade above glass entrance doors of a modern building',
        cap: 'Larch facade',
      },
    ],
  },
  {
    no: '06',
    title: 'Furano Snow Pavilion',
    program: 'Pavilion',
    place: 'Furano',
    year: '2023',
    shape: 'tall',
    brief: 'An A-frame shelter for winter walkers, in steel, timber and snow.',
    note: 'Two sloped roof planes land on a concrete base. The gable stays open on both sides to shelter from snow.',
    photos: [
      {
        id: 2438678,
        alt: 'A-frame timber and steel shelter standing in a snowy forest clearing',
        cap: 'A-frame in the forest',
      },
      {
        id: 27866831,
        alt: 'Concrete interior with a large window and a single pendant light above',
        cap: 'Concrete window wall',
      },
      {
        id: 3964575,
        alt: 'Close-up of grey board-formed concrete with visible grain and seams',
        cap: 'Board-formed concrete',
      },
    ],
  },
];

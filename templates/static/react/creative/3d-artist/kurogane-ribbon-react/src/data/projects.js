/* --------------------------------------------------------------------------
   Kurogane Studio — single content source.
   Every photograph is a real, licence-free Pexels image pinned with &fm=jpg
   (Pexels serves AVIF to Chrome unless fm=jpg is forced). 18 works, each with
   a cover plus three full-bleed sheet photographs.
   -------------------------------------------------------------------------- */

export const photo = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const STUDIO = {
  name: 'Kurogane Studio',
  email: 'studio@kurogane.studio',
  founded: '2016',
  awards: 24,
  countries: 11,
  bio:
    'Kurogane is an independent design studio working where architecture, image and identity meet. Since 2016 we have made spatial, editorial and digital work for clients who care how a thing feels in the hand and on the screen.',
  links: [
    { label: 'INSTAGRAM', href: 'https://www.instagram.com/' },
    { label: 'BEHANCE', href: 'https://www.behance.net/' },
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/' },
    { label: 'EMAIL', href: 'mailto:studio@kurogane.studio' }
  ]
};

/* Twenty-seven discipline labels collapse to nine quietly — the index shows the discipline only. */

export const PROJECTS = [
  {
    no: '01',
    slug: 'obsidian-house',
    title: 'Obsidian House',
    discipline: 'Architecture',
    year: '2025',
    place: 'Mexico City',
    featured: true,
    brief: 'A cantilevered concrete house that borrows its only light from a single slot in the sky.',
    tags: ['Concrete', 'Residence', 'Light'],
    gallery: [
      { id: 21415155, alt: 'Angular concrete and glass architecture under a pale sky', cap: 'Exterior — north facade' },
      { id: 4328661, alt: 'Brutalist concrete building facade against a blue sky', cap: 'Facade study — cast concrete' },
      { id: 17330516, alt: 'Concrete facades of the Barbican Centre in London', cap: 'Detail — ribbed concrete bays' },
      { id: 32863065, alt: 'Minimalist concrete building against a sunset sky', cap: 'Terrace — dusk elevation' }
    ]
  },
  {
    no: '02',
    slug: 'chromatic-bloom',
    title: 'Chromatic Bloom',
    discipline: 'Fashion',
    year: '2025',
    place: 'Lagos',
    featured: true,
    brief: 'A season of cloth dyed with crushed pigment, shot in a single red afternoon.',
    tags: ['Editorial', 'Dye', 'Campaign'],
    gallery: [
      { id: 38130821, alt: 'Editorial fashion portrait against a bold red backdrop', cap: 'Campaign — look 01, crimson' },
      { id: 38130815, alt: 'Bold attire on a red studio backdrop', cap: 'Campaign — look 04, movement' },
      { id: 31651941, alt: 'Model in a yellow dress for a Mexico City fashion editorial', cap: 'Editorial — ochre spread' },
      { id: 34695305, alt: 'Fashion model in a colourful dress in a studio', cap: 'Studio — pigment test' }
    ]
  },
  {
    no: '03',
    slug: 'redline-01',
    title: 'Redline 01',
    discipline: 'Automotive',
    year: '2024',
    place: 'Modena',
    featured: true,
    brief: 'A concept coupe sculpted in clay, lit like a night race and filmed at speed.',
    tags: ['Concept', 'Clay model', 'Film'],
    gallery: [
      { id: 11205815, alt: 'Red sports car headlights at night in the city', cap: 'Launch film — frame 114' },
      { id: 24589327, alt: 'Red Corvette on a city street at night', cap: 'Street study — chrome and rain' },
      { id: 9661417, alt: 'Side view of a red sports car at night', cap: 'Clay scan — profile' },
      { id: 37277133, alt: 'Red sports car parked at dusk', cap: 'Paint booth — rosso 312' }
    ]
  },
  {
    no: '04',
    slug: 'vessel-no-9',
    title: 'Vessel No. 9',
    discipline: 'Objects',
    year: '2025',
    place: 'Kanazawa',
    featured: true,
    brief: 'Hand-blown glass vessels that hold light the way still water does.',
    tags: ['Glass', 'Edition of 40', 'Craft'],
    gallery: [
      { id: 31197303, alt: 'Abstract blue and gold glass sculpture on display', cap: 'Vessel No. 9 — cobalt and gold leaf' },
      { id: 220987, alt: 'Blue glass vase in a bright museum setting', cap: 'Trial pour — sapphire' },
      { id: 4258560, alt: 'Colourful abstract glass sculpture with tall forms', cap: 'Edition series — tall forms' },
      { id: 10705509, alt: 'White sculptural vase in interior natural light', cap: 'Studio still — morning light' }
    ]
  },
  {
    no: '05',
    slug: 'night-market-radio',
    title: 'Night Market Radio',
    discipline: 'Motion',
    year: '2024',
    place: 'Tokyo',
    featured: true,
    brief: 'A 90-second title sequence and sound identity for a late-night food broadcast.',
    tags: ['Title sequence', 'Sound', 'Broadcast'],
    gallery: [
      { id: 36835756, alt: 'Neon-lit Shinjuku street on a rainy night', cap: 'Title sequence — opening frame' },
      { id: 30970419, alt: 'Rainy Tokyo alleyway glowing at night', cap: 'Location recce — alley 3' },
      { id: 3048516, alt: 'Wet neon alley in Tokyo at night', cap: 'Grade test — magenta and cyan' },
      { id: 38212557, alt: 'Rainy Tokyo street with neon signs', cap: 'End card — last orders' }
    ]
  },
  {
    no: '06',
    slug: 'tidewater-pavilion',
    title: 'Tidewater Pavilion',
    discipline: 'Architecture',
    year: '2023',
    place: 'Jeju',
    featured: true,
    brief: 'A timber pavilion that lifts, floods and returns with the estuary tide.',
    tags: ['Timber', 'Tidal site', 'Pavilion'],
    gallery: [
      { id: 29867241, alt: 'Modern cliffside building overlooking the ocean', cap: 'Pavilion — sea approach' },
      { id: 37727310, alt: 'Modern homes perched on misty coastal cliffs', cap: 'Site — coastal fog' },
      { id: 20196001, alt: 'Black cabin perched on a rugged cliff by the sea', cap: 'Upper deck — blackened cedar' },
      { id: 8807023, alt: 'Aerial view of a house on a coastal cliff', cap: 'Aerial survey — high tide' }
    ]
  },
  {
    no: '07',
    slug: 'paper-moon-records',
    title: 'Paper Moon Records',
    discipline: 'Brand',
    year: '2024',
    place: 'Lisbon',
    featured: true,
    brief: 'An identity pressed in fluorescent ink for an independent record label.',
    tags: ['Identity', 'Vinyl', 'Print'],
    gallery: [
      { id: 7605678, alt: 'Orange vinyl record spinning in close-up', cap: 'Label sleeve — side A, orange' },
      { id: 7605675, alt: 'Pink vinyl record spinning on a turntable', cap: 'Label sleeve — side B, pink' },
      { id: 38666684, alt: 'Stack of colourful vintage vinyl records', cap: 'Catalogue wall — first ten releases' },
      { id: 40909453, alt: 'Neon gradient abstract in rainbow colours', cap: 'Poster series — gradient' }
    ]
  },
  {
    no: '08',
    slug: 'casa-lumen',
    title: 'Casa Lumen',
    discipline: 'Interiors',
    year: '2025',
    place: 'Puglia',
    featured: true,
    brief: 'A hilltop villa stripped back to stone, linen and afternoon light.',
    tags: ['Residence', 'Stone', 'Furniture'],
    gallery: [
      { id: 31594912, alt: 'Minimalist sunlit Scandinavian living room', cap: 'Living room — four o\u2019clock' },
      { id: 8571666, alt: 'Sunlit table and couch with blind shadows', cap: 'Dining — linen and shadow' },
      { id: 32734920, alt: 'Sunlit shadows across a minimalist wooden floor', cap: 'Corridor — light slot' },
      { id: 6044705, alt: 'Thin translucent cloth filtering sunlight in a room', cap: 'Bedroom — sheer curtain' }
    ]
  },
  {
    no: '09',
    slug: 'aeriform-chair',
    title: 'Aeriform Chair',
    discipline: 'Objects',
    year: '2024',
    place: 'Copenhagen',
    featured: false,
    brief: 'A single bent-steel chair drawn in the air and landed on three points.',
    tags: ['Furniture', 'Steel', 'Prototype'],
    gallery: [
      { id: 16531702, alt: 'Sculptural green chair on a beige floor', cap: 'Prototype 03 — sage' },
      { id: 14391918, alt: 'Wooden chair with a green leather seat', cap: 'Frame study — oak and leather' },
      { id: 7602918, alt: 'White modern chair beside a colourful canvas', cap: 'Studio — colour test' },
      { id: 36123562, alt: 'Mid-century wooden chair in a sunlit room', cap: 'Edition 01 — sunlight' }
    ]
  },
  {
    no: '10',
    slug: 'salt-and-cedar',
    title: 'Salt & Cedar',
    discipline: 'Hospitality',
    year: '2023',
    place: 'Kyoto',
    featured: false,
    brief: 'A twelve-seat counter restaurant built around smoke, salt and one long cedar board.',
    tags: ['Restaurant', 'Interior', 'Identity'],
    gallery: [
      { id: 20104485, alt: 'Restaurant interior in darkness with warm light', cap: 'Counter — night service' },
      { id: 15626998, alt: 'Dark modern restaurant interior with pendant lights', cap: 'Room — pendant row' },
      { id: 8894884, alt: 'Fine dining table setting at night', cap: 'Table setting — twelve seats' },
      { id: 37307284, alt: 'Upscale restaurant with glassware under warm light', cap: 'Dining room — last sitting' }
    ]
  },
  {
    no: '11',
    slug: 'mono-no-4',
    title: 'Mono No. 4',
    discipline: 'Brand',
    year: '2025',
    place: 'Seoul',
    featured: false,
    brief: 'A modular poster system for a quarterly print devoted to single ideas.',
    tags: ['Poster', 'Type', 'Editorial'],
    gallery: [
      { id: 34063100, alt: 'Typographic artwork balancing letters on a green grid', cap: 'Issue 04 — cover study' },
      { id: 3091203, alt: 'Assorted vivid posters laid out together', cap: 'Editorial sheet — six colours' },
      { id: 3964837, alt: 'Posters pinned on a black wall', cap: 'Launch wall — Seoul' },
      { id: 3964649, alt: 'Colourful poster collage on a city wall', cap: 'Street paste-up' }
    ]
  },
  {
    no: '12',
    slug: 'glasshouse-sessions',
    title: 'Glasshouse Sessions',
    discipline: 'Film',
    year: '2024',
    place: 'Rotterdam',
    featured: false,
    brief: 'Six live sessions filmed through a glass roof, graded in cobalt and ember.',
    tags: ['Live film', 'Music', 'Grade'],
    gallery: [
      { id: 38485789, alt: 'Concert crowd washed in blue stage light', cap: 'Session 02 — cobalt wash' },
      { id: 13884872, alt: 'Silhouetted audience at a concert with raised arms', cap: 'Session 03 — crowd silhouette' },
      { id: 13230724, alt: 'Crowd silhouettes under violet stage light', cap: 'Session 04 — violet hour' },
      { id: 28288046, alt: 'Concert stage lit in deep red', cap: 'Session 06 — ember finale' }
    ]
  },
  {
    no: '13',
    slug: 'atelier-kaze',
    title: 'Atelier Kaze',
    discipline: 'Fashion',
    year: '2023',
    place: 'Antwerp',
    featured: false,
    brief: 'A workwear atelier where every pattern begins as a piece of draped cloth.',
    tags: ['Atelier', 'Workwear', 'Identity'],
    gallery: [
      { id: 3965556, alt: 'Interior of a modern tailor atelier with racks and supplies', cap: 'Atelier — cutting room' },
      { id: 8516199, alt: 'Designer draping fabric over a dress form', cap: 'Draping — first toile' },
      { id: 36731191, alt: 'Two designers shaping a dress on a mannequin', cap: 'Fitting — two pairs of hands' },
      { id: 8030149, alt: 'White cloth draped on a mannequin in a studio', cap: 'Pattern study — unbleached' }
    ]
  },
  {
    no: '14',
    slug: 'blackwater-bathhouse',
    title: 'Blackwater Bathhouse',
    discipline: 'Interiors',
    year: '2024',
    place: 'Helsinki',
    featured: false,
    brief: 'A stone bathhouse where the pool is dark, the steam is thick and the silence is designed.',
    tags: ['Spa', 'Stone', 'Acoustics'],
    gallery: [
      { id: 6667423, alt: 'Indoor spa pool with minimalist stone design', cap: 'Main pool — basalt edge' },
      { id: 35355284, alt: 'Indoor pool in a modern spa with ambient light', cap: 'Plunge pool — north light' },
      { id: 15528970, alt: 'Marble spa room with warm light and columns', cap: 'Hot room — carved marble' },
      { id: 7598373, alt: 'Mosaic bathhouse interior with marble seats', cap: 'Rest room — mosaic bench' }
    ]
  },
  {
    no: '15',
    slug: 'drift-study',
    title: 'Drift Study',
    discipline: 'Motion',
    year: '2025',
    place: 'Online',
    featured: false,
    brief: 'A generative light study that turns a single gesture into forty seconds of motion.',
    tags: ['Generative', 'Light', 'WebGL'],
    gallery: [
      { id: 39368428, alt: 'Colourful abstract light trails on a dark ground', cap: 'Loop 01 — gesture one' },
      { id: 30506569, alt: 'Blue and orange light trails in motion', cap: 'Loop 02 — counterflow' },
      { id: 19579937, alt: 'Abstract long-exposure light trails at night', cap: 'Still 07 — velocity map' },
      { id: 30669135, alt: 'Colourful long-exposure light streaks', cap: 'Still 12 — ember tail' }
    ]
  },
  {
    no: '16',
    slug: 'the-iron-garden',
    title: 'The Iron Garden',
    discipline: 'Architecture',
    year: '2023',
    place: 'Osaka',
    featured: false,
    brief: 'A steel stair and garden wall that fold a narrow lot into three outdoor rooms.',
    tags: ['Steel', 'Courtyard', 'Residence'],
    gallery: [
      { id: 2225322, alt: 'Industrial blue metal spiral staircase against ribbed walls', cap: 'Spiral stair — blue enamel' },
      { id: 31486503, alt: 'Spiral metal stairs casting shadows on an industrial silo', cap: 'Tower stair — noon shadow' },
      { id: 31786212, alt: 'Spiral staircase shadows in an industrial yard', cap: 'Yard — shadow study' },
      { id: 20637213, alt: 'Black and white steel spiral staircase', cap: 'Tread detail — steel plate' }
    ]
  },
  {
    no: '17',
    slug: 'cobalt-apartments',
    title: 'Cobalt Apartments',
    discipline: 'Architecture',
    year: '2024',
    place: 'Madrid',
    featured: false,
    brief: 'Fourteen apartments wrapped in a cobalt facade that changes tone with the hour.',
    tags: ['Housing', 'Facade', 'Colour'],
    gallery: [
      { id: 15053773, alt: 'Blue apartment building with colourful windows', cap: 'Street elevation — cobalt' },
      { id: 31693076, alt: 'Vibrant blue apartment facade in a European city', cap: 'Corner view — morning' },
      { id: 36537092, alt: 'Dramatic upward angle of a blue apartment building in Madrid', cap: 'Balcony rhythm — upward' },
      { id: 35399994, alt: 'Modern building facade with blue windows', cap: 'Window bay — close study' }
    ]
  },
  {
    no: '18',
    slug: 'scent-object-02',
    title: 'Scent Object 02',
    discipline: 'Objects',
    year: '2025',
    place: 'Grasse',
    featured: false,
    brief: 'A perfume flacon and cap in blackened aluminium, photographed like a small monument.',
    tags: ['Packaging', 'Aluminium', 'Fragrance'],
    gallery: [
      { id: 35237609, alt: 'Perfume bottle in dramatic light with deep shadow', cap: 'Flacon 02 — hero shadow' },
      { id: 30981935, alt: 'Perfume bottle on an aromatic wood base in warm light', cap: 'Cap study — blackened aluminium' },
      { id: 36779952, alt: 'Glass perfume bottle on dark textured fabric', cap: 'Box — charcoal linen' },
      { id: 30990131, alt: 'Perfume bottle with hard natural shadow', cap: 'Still life — single source' }
    ]
  }
];

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const TOTAL_LABEL = String(PROJECTS.length).padStart(2, '0');

export const pad2 = (n) => String(n).padStart(2, '0');

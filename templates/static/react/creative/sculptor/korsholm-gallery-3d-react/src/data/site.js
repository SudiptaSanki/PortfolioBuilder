// Korsholm Sculpture Hall — every line of copy and every work record lives here.
// Korsholm is a fictional sculpture museum in Aarhus; all artists, works, dates,
// accession numbers and addresses below are original fiction written for this
// template. No real institution, artist or person is represented.

export const BRAND = {
  name: 'Korsholm Sculpture Hall',
  short: 'Korsholm',
  tagline: 'Contemporary sculpture in a single limestone hall',
  email: 'hello@korsholmsculpturehall.example',
  privateViewEmail: 'privateview@korsholmsculpturehall.example',
  address: ['Havnegade 21', '8000 Aarhus C', 'Denmark'],
  founded: 2019
};

export const NAV = [
  { id: 'collection', label: 'Collection' },
  { id: 'exhibitions', label: 'Exhibitions' },
  { id: 'hall-notes', label: 'The hall' },
  { id: 'visit', label: 'Visit' }
];

// ---------------------------------------------------------------------------
// The collection — 10 works by six artists. The four `hero` works stand in
// Hall I under the skylight and are built as procedural sculptures in the 3D
// stage (see src/lib/hallStage.js). `form` selects the catalogue-plate drawing
// in WorkPlate.jsx. `hero.pedestal` is the plinth slot in the 3D hall (0..3).
// ---------------------------------------------------------------------------
export const WORKS = [
  {
    id: 'tide-fold',
    title: 'Tide Fold',
    artist: 'Maren Lind',
    year: 2024,
    category: 'Wood',
    materials: 'Lime-washed oak, steel core',
    materialsShort: 'Lime-washed oak',
    dimensions: '212 × 58 × 54 cm',
    room: 'Hall I, first plinth',
    status: 'On view',
    accession: 'KS-2024-014',
    edition: 'Unique',
    form: 'monolith',
    tone: '#D9CCB7',
    hero: { pedestal: 0, x: -1.05, z: -2.3, plinthH: 0.92, plinthW: 0.96, rot: 0.32 },
    note:
      'Lind steamed the oak in a long press and turned it a little more each day for six weeks. The wash is thin enough that the grain only shows when the skylight comes in low.'
  },
  {
    id: 'ring-quiet-room',
    title: 'Ring for a Quiet Room',
    artist: 'Tomasz Kowal',
    year: 2023,
    category: 'Bronze',
    materials: 'Cast bronze, verdigris patina',
    materialsShort: 'Cast bronze, verdigris',
    dimensions: '164 × 152 × 38 cm',
    room: 'Hall I, second plinth',
    status: 'On view',
    accession: 'KS-2023-006',
    edition: 'Edition of 3, plus 1 artist’s proof',
    form: 'ring',
    tone: '#6E8A7C',
    hero: { pedestal: 1, x: 1.35, z: -2.75, plinthH: 0.94, plinthW: 1.12, rot: -0.28 },
    note:
      'Kowal cast the ring in two halves at a foundry outside Kraków and left both out in the yard for a winter to let the patina settle before they were joined.'
  },
  {
    id: 'seven-stones',
    title: 'Seven Stones for the Harbour',
    artist: 'Nora Al-Mansoor',
    year: 2025,
    category: 'Stone',
    materials: 'Travertine, seven pieces',
    materialsShort: 'Travertine, seven pieces',
    dimensions: '186 × 52 × 48 cm',
    room: 'Hall I, third plinth',
    status: 'On view',
    accession: 'KS-2025-021',
    edition: 'Unique',
    form: 'totem',
    tone: '#CDBFA9',
    hero: { pedestal: 2, x: 0.25, z: -4.85, plinthH: 0.52, plinthW: 0.9, rot: 0.42 },
    note:
      'Each stone is a little smaller and a little further off balance than the one beneath it. The stack is held by weight alone: no armature, no pin. Al-Mansoor assembles it afresh each time it travels.'
  },
  {
    id: 'undertow',
    title: 'Undertow',
    artist: 'Soraia Neves',
    year: 2024,
    category: 'Stone',
    materials: 'Carved alabaster',
    materialsShort: 'Carved alabaster',
    dimensions: '174 × 61 × 30 cm',
    room: 'Hall I, fourth plinth',
    status: 'On view',
    accession: 'KS-2024-019',
    edition: 'Unique',
    form: 'wave',
    tone: '#E8E1D4',
    hero: { pedestal: 3, x: 2.95, z: -1.15, plinthH: 0.86, plinthW: 0.86, rot: -0.42 },
    note:
      'Neves worked the block from both sides until the middle thins to a hand’s width. In the late afternoon the whole ridge glows, and visitors often ask whether the stone has been lit from inside.'
  },
  {
    id: 'hollow-form-ii',
    title: 'Hollow Form II',
    artist: 'Maren Lind',
    year: 2023,
    category: 'Wood',
    materials: 'Lime-washed ash',
    materialsShort: 'Lime-washed ash',
    dimensions: '148 × 66 × 58 cm',
    room: 'Hall II',
    status: 'In the collection',
    accession: 'KS-2023-002',
    edition: 'Unique',
    form: 'bowl',
    tone: '#D4C8B4',
    note:
      'The second of three hollows Lind carved from a single ash trunk that came down in a storm in Mols Bjerge in 2022. The three were never shown together until this winter.'
  },
  {
    id: 'long-rain',
    title: 'The Long Rain',
    artist: 'Hector Solis',
    year: 2025,
    category: 'Plaster',
    materials: 'Cast plaster, graphite wash',
    materialsShort: 'Plaster, graphite wash',
    dimensions: '120 × 74 × 74 cm',
    room: 'Hall II',
    status: 'In the collection',
    accession: 'KS-2025-009',
    edition: 'Unique',
    form: 'orb',
    tone: '#B9B6B0',
    note:
      'Solis brushes graphite into the plaster while it is still damp. The surface keeps a faint sheen that turns from cool grey to warm as the room brightens. That is why it hangs in the room without a skylight.'
  },
  {
    id: 'standing-arch',
    title: 'Standing Arch',
    artist: 'Tomasz Kowal',
    year: 2026,
    category: 'Bronze',
    materials: 'Cast bronze, waxed',
    materialsShort: 'Cast bronze, waxed',
    dimensions: '196 × 88 × 40 cm',
    room: 'Hall II, west',
    status: 'In the collection',
    accession: 'KS-2026-004',
    edition: 'Edition of 2',
    form: 'arch',
    tone: '#7B776E',
    note:
      'A single pour, tilted once in the mould so that one side set heavier than the other. Kowal likes that the arch looks borrowed from a doorway and refuses to hold anything up.'
  },
  {
    id: 'plinth-for-nothing',
    title: 'A Plinth for Nothing',
    artist: 'Henrik Dalgaard',
    year: 2025,
    category: 'Stone',
    materials: 'Larvikite, split and polished',
    materialsShort: 'Larvikite',
    dimensions: '96 × 44 × 44 cm',
    room: 'Hall II, window bay',
    status: 'In the collection',
    accession: 'KS-2025-017',
    edition: 'Unique',
    form: 'slab',
    tone: '#77787A',
    note:
      'Dalgaard quarried the block himself in Larvik and polished only the face that meets the window. The other three sides are left exactly as they split.'
  },
  {
    id: 'morning-fold',
    title: 'Morning Fold',
    artist: 'Soraia Neves',
    year: 2026,
    category: 'Stone',
    materials: 'Carved alabaster, bronze leaf',
    materialsShort: 'Alabaster, bronze leaf',
    dimensions: '132 × 48 × 26 cm',
    room: 'Hall II, east',
    status: 'In the collection',
    accession: 'KS-2026-011',
    edition: 'Unique',
    form: 'fold',
    tone: '#E4DCCB',
    note:
      'A smaller, quieter counterpart to Undertow. The fold opens toward the east window, so it is brightest before noon and almost disappears from the room by four o’clock.'
  },
  {
    id: 'harbour-weight',
    title: 'Harbour Weight',
    artist: 'Nora Al-Mansoor',
    year: 2026,
    category: 'Bronze',
    materials: 'Cast bronze, sand mould',
    materialsShort: 'Cast bronze',
    dimensions: '64 × 40 × 40 cm',
    room: 'Hall II',
    status: 'In the collection',
    accession: 'KS-2026-018',
    edition: 'Edition of 4',
    form: 'weight',
    tone: '#5E6F66',
    note:
      'Al-Mansoor pressed lengths of mooring rope into the sand mould before the pour, so the seam runs around the object like a line tied off at a quay.'
  }
];

export const HERO_WORKS = WORKS.filter((w) => w.hero).sort((a, b) => a.hero.pedestal - b.hero.pedestal);
export const CATEGORIES = ['All works', 'Stone', 'Bronze', 'Wood', 'Plaster'];

export const COLLECTION_COPY = {
  title: 'The collection',
  lede:
    'Ten works by six sculptors, in stone, bronze, wood and plaster. Four stand under the skylight in Hall I today; the rest are shown in Hall II or wait in the store for the next change.',
  empty: 'Nothing in this material yet. Try another filter.',
  countLabel: (shown, total) => `${shown} of ${total} works shown`
};

// ---------------------------------------------------------------------------
// Exhibitions
// ---------------------------------------------------------------------------
export const EXHIBITIONS = {
  now: [
    {
      id: 'held-by-daylight',
      title: 'Held by Daylight',
      kind: 'Group exhibition',
      dates: '14 November 2026 to 21 February 2027',
      rooms: 'Hall I and Hall II',
      artists: 'Maren Lind, Tomasz Kowal, Nora Al-Mansoor, Soraia Neves, Hector Solis, Henrik Dalgaard',
      note:
        'Six sculptors on weight, light and what a room does to a surface. The four works in Hall I stand directly beneath the skylight and change through the day; Hall II holds the quieter, paler pieces.'
    }
  ],
  upcoming: [
    {
      id: 'al-mansoor-seven-stones',
      title: 'Nora Al-Mansoor: Seven Stones',
      kind: 'Solo exhibition',
      dates: '13 March to 27 June 2027',
      rooms: 'Hall I',
      artists: 'Nora Al-Mansoor',
      note:
        'New travertine and bronze work made during a two-month residency in the hall, including a harbour series shown here for the first time.'
    },
    {
      id: 'neves-the-thinning',
      title: 'Soraia Neves: The Thinning',
      kind: 'Solo exhibition',
      dates: '11 September 2027 to 9 January 2028',
      rooms: 'Hall I and Hall II',
      artists: 'Soraia Neves',
      note:
        'A full-room survey of Neves’s alabaster carvings: fifteen years of taking stone down until it reads as light.'
    }
  ],
  archive: [
    {
      title: 'Tomasz Kowal: Rings for Rooms',
      kind: 'Solo exhibition',
      dates: '7 March to 28 June 2026',
      rooms: 'Hall I'
    },
    {
      title: 'Maren Lind: Hollow Form',
      kind: 'Solo exhibition',
      dates: '13 September 2025 to 11 January 2026',
      rooms: 'Hall I and Hall II'
    },
    {
      title: 'Plaster and Salt',
      kind: 'Group exhibition',
      dates: '15 March to 29 June 2025',
      rooms: 'Hall II'
    },
    {
      title: 'Henrik Dalgaard: Quarry Face',
      kind: 'Solo exhibition',
      dates: '14 September 2024 to 12 January 2025',
      rooms: 'Hall II'
    },
    {
      title: 'First Pour',
      kind: 'Opening exhibition',
      dates: '16 November 2019 to 23 February 2020',
      rooms: 'Hall I'
    }
  ]
};

// ---------------------------------------------------------------------------
// Curatorial & architecture notes
// ---------------------------------------------------------------------------
export const HALL_NOTES = {
  title: 'A grain warehouse, emptied out',
  paragraphs: [
    'Korsholm opened in 2019 in a grain warehouse on Havnegade, a hundred metres from the water. The building had stored feed barley since 1911. When we took it on, the first job was to take things away: the mezzanine came out, the north wall was opened to the street, and the roof was cut back to a single long slot.',
    'What is left is one room, eleven metres wide and five metres high, with lime-washed limestone walls and a poured concrete floor. There are no spotlights and nothing is written on the walls. The only light is the skylight, which runs above the four plinths, crossed by concrete fins that break the sun into bands.',
    'Every work in the collection is shown in that light or not shown at all. It means the hall looks different at nine in the morning and at four in the afternoon, and on a dark December day you may want to come back.'
  ],
  notes: [
    {
      title: 'The walls',
      body:
        'The walls are limestone block from a quarry near Mariager, lime-washed twice a year by the conservation team. The wash is thin enough to show the joints and soft enough that a fixing pin leaves no mark.'
    },
    {
      title: 'The skylight',
      body:
        'One slot, 3.2 metres wide and 4.4 metres long, sits directly over the plinths. Eight concrete fins cast bands of sun across the floor and the back wall. Midday light in June is close to 5600 K and in December nearer 4600 K, so wood, bronze and stone all read true.'
    },
    {
      title: 'Conservation',
      body:
        'Relative humidity is held between 45 and 55 per cent, and no surface takes direct sun for more than two hours a day. Bronze is waxed each spring. Plaster and alabaster are dusted by hand and never washed.'
    }
  ]
};

// ---------------------------------------------------------------------------
// Visit
// ---------------------------------------------------------------------------
export const HOURS = [
  { day: 'Monday', open: null, close: null },
  { day: 'Tuesday', open: '11:00', close: '17:00' },
  { day: 'Wednesday', open: '11:00', close: '17:00' },
  { day: 'Thursday', open: '11:00', close: '20:00' },
  { day: 'Friday', open: '11:00', close: '17:00' },
  { day: 'Saturday', open: '10:00', close: '17:00' },
  { day: 'Sunday', open: '10:00', close: '17:00' }
];

export const VISIT = {
  title: 'Visit the hall',
  lede:
    'Korsholm is free to enter and open six days a week. Hall I, where the skylight is, is the first room past reception; Hall II is through the arch at the back.',
  admission: 'Free entry, no ticket needed',
  gettingThere:
    'Havnegade 21 is a ten-minute walk from Aarhus Central Station along the water. Bus 11 and 15 stop at Havnegade, two minutes from the door, and bicycle racks stand in the courtyard.',
  accessibility: [
    'Step-free entrance from Havnegade and level floors throughout',
    'Accessible WC on the ground floor, with a baby-changing table',
    'Induction loop at the reception desk',
    'One wheelchair available to borrow, ask at reception',
    'Quiet hour on the first Wednesday of each month, 17:00 to 18:00, with the sound off and the lights lowered'
  ]
};

export const PRIVATE_VIEW = {
  title: 'Private view',
  lede:
    'Before opening, Tuesday to Sunday, a curator takes up to six visitors through the current exhibition. It lasts about 45 minutes and there is no charge. Tell us when you would like to come and we will reply by email within two working days.',
  slots: ['09:00', '10:00'],
  guestOptions: [1, 2, 3, 4, 5, 6],
  errorCopy: {
    name: 'Please tell us your name.',
    emailRequired: 'We need an email address to confirm the time.',
    emailInvalid: 'That email address does not look right. Please check it.',
    dateRequired: 'Choose a date for your visit.',
    datePast: 'Please choose a date from today onward.',
    dateMonday: 'The hall is closed on Mondays. Please pick another day.',
    dateFar: 'We only take private-view requests up to twelve months ahead.',
    slot: 'Choose one of the two times.',
    guests: 'Tell us how many people are coming.',
    work: 'Please choose a work from the list, or leave it as No particular work.'
  }
};

export const FOOTER = {
  note: 'Korsholm Sculpture Hall is a free, privately funded museum. Registered charity 41 25 88 30.',
  credit: 'Site and collection photography made in Aarhus.'
};

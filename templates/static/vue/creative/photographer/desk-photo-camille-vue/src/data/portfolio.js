// Camille Beauregard — Photographer's Light-Table Desk (Template #166)
// All people, studios, clients, publications, film stocks and cameras are original and fictional.
// Photography: 9 Pexels-licensed photographs (Pexels License, free for commercial use, credited in README §9).

import photoLowCountry from '../assets/photos/slide-low-country.webp'
import photoLastCrossing from '../assets/photos/slide-last-crossing.webp'
import photoSaltlight from '../assets/photos/slide-saltlight.webp'
import photoHighFog from '../assets/photos/slide-high-fog.webp'
import photoOrchardHours from '../assets/photos/slide-orchard-hours.webp'
import photoPrinters from '../assets/photos/slide-printers.webp'
import photoRainline from '../assets/photos/slide-rainline.webp'
import photoStoneSteps from '../assets/photos/slide-stone-steps.webp'
import photoContactPrint from '../assets/photos/print-bicycle.webp'

export const PERSON = {
  name: 'Camille Beauregard',
  role: 'Editorial & medium-format documentary photographer',
  email: 'studio@camillebeauregard.example',
  handle: '@camille.beauregard',
  refPrefix: 'CB-26-',
  studio: 'Atelier Beauregard · 14 rue des Teinturiers, Lyon 4e',
  availability: 'Taking bookings for mid-January to late March 2026 — two editorial slots a month.',
  shortBio:
    'Camille Beauregard is a documentary photographer working between Lyon and wherever the light is doing something worth waiting for. She photographs on a 1961 Halden rangefinder and a 1968 Orvane 7, prints black-and-white in a cellar darkroom, and has kept the same eight slides on her light table for years.',
}

// Grid order is the order the slides sit on the light table (left → right, top row then bottom row).
export const SLIDES = [
  {
    id: 'low-country',
    n: '01',
    title: 'Low Country',
    place: 'Jutland, Denmark',
    year: 2020,
    format: '35mm',
    square: false,
    mount: 'white',
    mark: 'tick',
    photo: photoLowCountry,
    camera: 'Halden R·1',
    lens: '50mm f/2',
    film: 'Halide 125',
    exposure: '1/125 s · f/8',
    note:
      'One field, one tree, three rolls of nothing. I kept the first frame and never printed the other 107. The mist did all the work; I only held the camera still long enough not to argue with it.',
    print: 'Silver gelatin print, 30 × 45 cm, edition of 7',
  },
  {
    id: 'last-crossing',
    n: '02',
    title: 'Last Crossing',
    place: 'Puget Sound, Washington',
    year: 2019,
    format: '35mm',
    square: false,
    mount: 'graphite',
    mark: 'circle',
    photo: photoLastCrossing,
    camera: 'Halden R·1',
    lens: '35mm f/2',
    film: 'Onyx 800',
    exposure: '1/30 s · f/2',
    note:
      'The 21:40 ferry held for a freight train, which gave me four minutes of lit windows against a sky that had already given up. Handheld, braced against a piling, pushed a stop in the wash.',
    print: 'Archival pigment print, 40 × 60 cm, edition of 10',
  },
  {
    id: 'saltlight',
    n: '03',
    title: 'Saltlight',
    place: 'Salar de Coipasa, Bolivia',
    year: 2021,
    format: '6 × 6',
    square: true,
    mount: 'white',
    mark: 'PRINT',
    photo: photoSaltlight,
    camera: 'Orvane 7',
    lens: '80mm f/4',
    film: 'Ambre 160',
    exposure: '1/250 s · f/5.6',
    note:
      'Day four of waiting for the wind to stop. It stopped for about ninety seconds after sunset — long enough for one frame and one reflection. She stood so still the salt forgot she was there.',
    print: 'Archival pigment print, 50 × 50 cm, edition of 7',
  },
  {
    id: 'high-fog',
    n: '04',
    title: 'High Fog',
    place: 'Cortina, Dolomites',
    year: 2024,
    format: '35mm',
    square: false,
    mount: 'white',
    mark: null,
    photo: photoHighFog,
    camera: 'Halden R·1',
    lens: '90mm f/4',
    film: 'Halide 125',
    exposure: '1/60 s · f/11',
    note:
      'Six in the morning, minus three, waiting for the fog to lift off the valley floor. It never lifts, exactly — it just thins until the far ridge looks like it is floating. Frame nine of eleven.',
    print: 'Silver gelatin print, 30 × 45 cm, edition of 7',
  },
  {
    id: 'orchard-hours',
    n: '05',
    title: 'Orchard Hours',
    place: 'Altes Land, Germany',
    year: 2020,
    format: '35mm',
    square: false,
    mount: 'white',
    mark: 'tick',
    photo: photoOrchardHours,
    camera: 'Halden R·1',
    lens: '50mm f/1.4',
    film: 'Ambre 400',
    exposure: '1/500 s · f/4',
    note:
      'Second week of picking. The foreman said I could follow the crew for a morning only if I carried something, so I carried the bucket between frames. The apples made a sound I still hear every October.',
    print: 'Archival pigment print, 40 × 60 cm, edition of 10',
  },
  {
    id: 'printers',
    n: '06',
    title: 'The Printers',
    place: 'Lyon, 3e',
    year: 2022,
    format: '6 × 6',
    square: true,
    mount: 'amber',
    mark: 'circle',
    photo: photoPrinters,
    camera: 'Orvane 7',
    lens: '65mm f/4',
    film: 'Ambre 160',
    exposure: '1/60 s · f/8',
    note:
      'Atelier Vasseur is the last foundry in the city still casting type by hand. This block had been set for an almanac cancelled in 1974. The compositor picked it up, held it to the window and told me its name.',
    print: 'Split-toned gelatin print, 50 × 50 cm, edition of 7',
  },
  {
    id: 'rainline',
    n: '07',
    title: 'Rainline',
    place: 'Prague, Holešovice',
    year: 2023,
    format: '35mm',
    square: false,
    mount: 'graphite',
    mark: null,
    photo: photoRainline,
    camera: 'Halden R·1',
    lens: '35mm f/2',
    film: 'Onyx 800',
    exposure: '1/15 s · f/2',
    note:
      'Ten minutes after the rain stopped, the street became a second city upside down. One red signal at the end of the block did all the colour work. Five frames braced on a bollard; this is the one where the tram was late.',
    print: 'Archival pigment print, 40 × 60 cm, edition of 10',
  },
  {
    id: 'stone-steps',
    n: '08',
    title: 'Stone Steps',
    place: 'Symi, Dodecanese',
    year: 2022,
    format: '6 × 6',
    square: true,
    mount: 'white',
    mark: null,
    photo: photoStoneSteps,
    camera: 'Orvane 7',
    lens: '43mm f/4.5',
    film: 'Ambre 160',
    exposure: '1/125 s · f/8',
    note:
      'Noon, when the alleys empty out. These steps have been repaired so many times that the new marble is brighter than the old. I sat at the bottom until the shadow moved in and drew its line across the third tread.',
    print: 'Archival pigment print, 50 × 50 cm, edition of 7',
  },
]

export const CONTACT_PRINT = {
  photo: photoContactPrint,
  caption: 'Dijon, rue Berbisey · 2024 · 1/250 · f/8',
}

export const GEAR = {
  bodies: [
    {
      name: 'Orvane 7',
      kind: '6 × 6 medium-format rangefinder · 1968',
      note: 'Serviced in 2025. 80mm f/4 and 43mm f/4.5. Twelve frames a roll — it teaches patience whether you asked for the lesson or not.',
    },
    {
      name: 'Halden R·1',
      kind: '35mm rangefinder · 1961',
      note: 'My grandfather’s. 35mm f/2 and 50mm f/1.4, both a little soft wide open, which suits the way I photograph people.',
    },
  ],
  film: [
    { name: 'Ambre 160', note: '120 & 135 · portraits, still life, anything that holds still' },
    { name: 'Ambre 400', note: '135 · available light, reportage' },
    { name: 'Halide 125', note: '135 · fog and low contrast, pulled to 80' },
    { name: 'Onyx 800', note: '135 · dusk, trams, the last ferry' },
    { name: 'Crimson 3200', note: '135 · night interiors, pushed one stop' },
  ],
  kit: [
    'Solvik L-408 spot meter',
    'Arveau T2 carbon tripod, 1.1 kg',
    'Two collapsible silver reflectors, one corner taped',
    'Home C-41 bath and a silver-gelatin enlarger in the cellar',
    'Flatbed scans at 2400 dpi — dust left where it suits',
  ],
  bag: 'One grey canvas satchel, 9 kg loaded. Eleven countries, never checked.',
}

export const CLIENTS = [
  { name: 'Le Carreau', kind: 'Editorial portraits & reportage', years: '2023 — 26' },
  { name: 'Revue Vingt', kind: 'Cover series and long-form essays', years: '2021 — 25' },
  { name: 'Théâtre des Célestins', kind: 'Season photography, three productions', years: '2023 — 25' },
  { name: 'Musée Gadagne', kind: 'Catalogue essay, La Fabrique', years: '2024' },
  { name: 'Atelier Vasseur', kind: 'Monograph, The Printers', years: '2022' },
  { name: 'Cafés Bonnard', kind: 'Campaign photography', years: '2023' },
  { name: 'Les Nuits Claires', kind: 'Artist portraits, three editions', years: '2022 — 25' },
  { name: 'Ambre Films', kind: 'Field testing, four stocks', years: '2020 — 24' },
  { name: 'Radio Lacustre', kind: 'Studio series, twelve portraits', years: '2021' },
  { name: 'Ville de Lyon', kind: 'Heritage commission, river port', years: '2023' },
]

export const EXHIBITIONS = {
  solo: [
    { year: '2026', title: 'Saltlight & Other Patiences', venue: 'Galerie L’Écarlate', city: 'Lyon', note: '32 prints, 6 × 6 and 35mm' },
    { year: '2024', title: 'High Fog', venue: 'Les Nuits Claires', city: 'Annecy', note: 'Projected sequence, 9 minutes' },
    { year: '2023', title: 'Rainline', venue: 'Halles Saint-Pierre', city: 'Lyon', note: '18 prints, 60 × 90 cm' },
    { year: '2021', title: 'Low Country', venue: 'Galerie du Pont', city: 'Arles', note: 'Off-programme, 24 prints' },
    { year: '2019', title: 'First Crossings', venue: 'Atelier Beauregard', city: 'Lyon', note: 'Self-published first show' },
  ],
  group: [
    { year: '2025', title: 'La Fabrique', venue: 'Musée Gadagne', city: 'Lyon' },
    { year: '2024', title: 'Northern Light', venue: 'Galleri Norr', city: 'Malmö' },
    { year: '2022', title: 'Terre Ferme', venue: 'Domaine de Vizille', city: 'Isère' },
  ],
}

export const PRESS = [
  { quote: 'Beauregard waits longer than the light deserves — and it repays her every time.', source: 'Revue Vingt, No. 48', year: '2025' },
  { quote: 'Her pictures feel found rather than taken.', source: 'Le Carreau, atelier series', year: '2024' },
  { quote: 'A documentary eye that knows when to put the camera down.', source: 'Les Nuits Claires, programme note', year: '2024' },
  { quote: 'The quietest monograph of the year, and the one you keep picking up.', source: 'Papier Libre', year: '2025' },
  { quote: 'Rainline is the best argument yet for not tidying a street before photographing it.', source: 'Ciel Gris', year: '2023' },
]

export const RATES = [
  { name: 'Editorial day', price: 'from €1,450', note: 'Eight-hour day, 40 selects, web and one print run. Travel at cost outside the Lyon region.' },
  { name: 'Portrait sitting', price: 'from €480', note: 'Ninety minutes, studio or location, 12 retouched selects, one 6 × 6 roll scanned.' },
  { name: 'Commission & campaign', price: 'on request', note: 'Estimate within 48 hours. Usage licensed by media, term and territory.' },
  { name: 'Print & archive licence', price: '€120 — €900', note: 'Per image, by use. Editorial, book and exhibition rates on the tearsheet.' },
]

export const BOOKING_TYPES = ['Editorial day', 'Portrait sitting', 'Commission & campaign', 'Print or archive licence', 'Something else']
export const BOOKING_BUDGETS = ['Under €1,000', '€1,000 — €2,500', '€2,500 — €5,000', '€5,000 and up', 'Not sure yet']

export const CV = {
  headline: 'Camille Beauregard',
  sub: 'Editorial & medium-format documentary photographer',
  contact: 'studio@camillebeauregard.example · +33 4 78 00 21 66 · Lyon, France',
  rows: [
    ['Based', 'Lyon, France — works across Europe'],
    ['Practice', 'Documentary reportage, editorial portraiture, long-form personal series, silver-gelatin printing'],
    ['Formats', '35mm and 6 × 6 · colour and black-and-white negative · hand-printed in a home darkroom'],
    ['Languages', 'French (native), English (fluent), German (working)'],
    ['Represented by', 'Galerie L’Écarlate, Lyon — prints and licensing'],
  ],
  clients: CLIENTS.slice(0, 7).map((c) => `${c.name} (${c.years})`),
  exhibitions: EXHIBITIONS.solo.map((e) => `${e.year} — ${e.title}, ${e.venue}, ${e.city}`),
  group: EXHIBITIONS.group.map((e) => `${e.year} — ${e.title}, ${e.venue}, ${e.city}`),
  press: PRESS.slice(0, 3).map((p) => `“${p.quote}” — ${p.source}, ${p.year}`),
  teaching: [
    '2024 — Workshop, “Patience and the Single Frame”, Les Nuits Claires, Annecy',
    '2022 — Visiting tutor, photography elective, ENSBA Lyon',
  ],
}

export const SLIDE_TOTAL = SLIDES.length

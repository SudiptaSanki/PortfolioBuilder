import heroHamburg from '../assets/photos/hero-hamburg.jpg';
import accBridges from '../assets/photos/acc-bridges.jpg';
import accTowers from '../assets/photos/acc-towers.jpg';
import accHalls from '../assets/photos/acc-halls.jpg';
import accIndustry from '../assets/photos/acc-industry.jpg';
import plateMeridian from '../assets/photos/plate-meridian.jpg';
import plateHarrow from '../assets/photos/plate-harrow.jpg';
import plateEiger from '../assets/photos/plate-eiger.jpg';
import plateOldenburg from '../assets/photos/plate-oldenburg.jpg';
import plateYard from '../assets/photos/plate-yard.jpg';
import plateLumen from '../assets/photos/plate-lumen.jpg';

// Every photograph is a real, license-free Pexels image, fetched with `&fm=jpg`
// (HTTP 200 verified), colour-graded locally to the steel palette and inlined
// into the bundle as a data URI so the static deploy is fully self-contained.
export const PHOTOS = [
  { key: 'heroHamburg', id: 30899971, by: 'Wolfgang Weiser', use: 'Hero stage — L1 photo plane' },
  { key: 'accBridges', id: 6081354, by: 'Petar Avramoski', use: 'Accordion 01 — Bridges' },
  { key: 'accTowers', id: 10837295, by: 'Jimmy Liao', use: 'Accordion 02 — Towers' },
  { key: 'accHalls', id: 7819214, by: 'fatih ozkan', use: 'Accordion 03 — Public Halls' },
  { key: 'accIndustry', id: 41525460, by: 'Wolfgang Weiser', use: 'Accordion 04 — Industry' },
  { key: 'plateMeridian', id: 33530499, by: 'Việt Anh Nguyễn', use: 'Plate 01 — Meridian Crossing' },
  { key: 'plateHarrow', id: 14998257, by: 'Nino Sanger', use: 'Plate 02 — Harrow Point' },
  { key: 'plateEiger', id: 32577705, by: 'Sergio Fdez', use: 'Plate 03 — Eiger Spire' },
  { key: 'plateOldenburg', id: 34025858, by: 'Andre', use: 'Plate 04 — Quayside Hall' },
  { key: 'plateYard', id: 34024846, by: 'Georg Wietschorke', use: 'Plate 05 — Kestrel Yard' },
  { key: 'plateLumen', id: 12799247, by: 'Magda Ehlers', use: 'Plate 06 — Lumen Frame' }
];

export const CUTOUT = {
  id: 33679104,
  by: 'Leon Hellegers',
  use: 'Hero stage — L4 transparent steel truss cutout (rembg isnet-general-use)'
};

export const IMAGES = {
  heroHamburg,
  accBridges,
  accTowers,
  accHalls,
  accIndustry
};

// Four-column interactive horizontal accordion — the studio's four disciplines.
export const PRACTICE = [
  {
    id: 'bridges',
    no: '01',
    title: 'Bridges',
    kicker: 'Long-span · Arch & truss',
    line: 'Steel arches, trusses and moveable spans, engineered to hold their line over moving water.',
    meta: '21 spans · longest 168 m',
    img: accBridges,
    w: 1000,
    h: 1250,
    pos: '50% 46%',
    alt: 'Looking along the riveted steel truss walkway of a bridge under a clear blue sky',
    plate: 0
  },
  {
    id: 'towers',
    no: '02',
    title: 'Towers',
    kicker: 'Frames · Braced & composite',
    line: 'High-rise steel frames detailed for wind, sway and an eight-day floor cycle.',
    meta: '14 towers · tallest 132 m',
    img: accTowers,
    w: 1000,
    h: 1250,
    pos: '50% 42%',
    alt: 'Steel frame of a high-rise tower under construction against a blue sky, a worker on the beams',
    plate: 2
  },
  {
    id: 'halls',
    no: '03',
    title: 'Public Halls',
    kicker: 'Roof trusses · Clear-span',
    line: 'Clear-span truss roofs for stations, markets and civic halls.',
    meta: '17 halls · widest 54 m',
    img: accHalls,
    w: 1000,
    h: 1334,
    pos: '50% 50%',
    alt: 'Steel trusses across the glazed ceiling of a modern atrium',
    plate: 3
  },
  {
    id: 'industry',
    no: '04',
    title: 'Industry',
    kicker: 'Gantries · Heavy steel',
    line: 'Gantry cranes, quay frames and heavy industrial structures built for load.',
    meta: '9 yards · heaviest 65 t',
    img: accIndustry,
    w: 1200,
    h: 675,
    pos: '50% 52%',
    alt: 'Container gantry cranes and stacked freight at a port terminal',
    plate: 4
  }
];

// Six crisp visual-first structural engineering plates.
export const PLATES = [
  {
    id: 'meridian-crossing',
    no: '01',
    title: 'Meridian Crossing',
    kicker: 'Bridge · Steel arch',
    place: 'North Shields',
    year: '2024',
    img: plateMeridian,
    w: 1300,
    h: 866,
    pos: '50% 55%',
    alt: 'Twin steel arch bridges spanning a wide calm river under a bright blue sky',
    line: 'A 168-metre tied arch carried over the river on two temporary piers.',
    facts: [
      ['Main span', '168 m'],
      ['Steel', '4,200 t'],
      ['Opened', '2024']
    ]
  },
  {
    id: 'harrow-point',
    no: '02',
    title: 'Harrow Point',
    kicker: 'Bridge · Riveted truss',
    place: 'Wear Valley',
    year: '2022',
    img: plateHarrow,
    w: 1000,
    h: 1500,
    pos: '50% 48%',
    alt: 'Looking up through the riveted steel lattice girders of a historic truss bridge',
    line: 'Refurbishment of a 1908 riveted truss — 1,240 members surveyed and re-plated.',
    facts: [
      ['Length', '96 m'],
      ['Members', '1,240'],
      ['Re-plated', '2022']
    ]
  },
  {
    id: 'eiger-spire',
    no: '03',
    title: 'Eiger Spire',
    kicker: 'Tower · Composite frame',
    place: 'Leeds',
    year: '2025',
    img: plateEiger,
    w: 1000,
    h: 1500,
    pos: '50% 45%',
    alt: 'A multistorey steel and concrete frame under construction against a clear blue sky',
    line: 'A 28-storey steel frame erected on an eight-day floor cycle.',
    facts: [
      ['Storeys', '28'],
      ['Steel', '6,800 t'],
      ['Cycle', '8 days']
    ]
  },
  {
    id: 'quayside-hall',
    no: '04',
    title: 'Quayside Hall',
    kicker: 'Civic · Roof truss',
    place: 'Newcastle',
    year: '2023',
    img: plateOldenburg,
    w: 1300,
    h: 732,
    pos: '50% 48%',
    alt: 'Curved steel truss roof structure with fine lattice beams over a public hall',
    line: 'A 54-metre clear-span truss roof over a public market hall.',
    facts: [
      ['Clear span', '54 m'],
      ['Roof steel', '340 t'],
      ['Bays', '18']
    ]
  },
  {
    id: 'kestrel-yard',
    no: '05',
    title: 'Kestrel Yard',
    kicker: 'Industry · Gantry',
    place: 'Port of Shields',
    year: '2021',
    img: plateYard,
    w: 1300,
    h: 866,
    pos: '50% 55%',
    alt: 'Large ship-to-shore gantry cranes on a container terminal under a pale sky',
    line: 'Four ship-to-shore gantries braced into a new quay deck.',
    facts: [
      ['Gantries', '4'],
      ['Quay rail', '420 m'],
      ['Lift', '65 t']
    ]
  },
  {
    id: 'lumen-frame',
    no: '06',
    title: 'Lumen Frame',
    kicker: 'Envelope · Diagrid',
    place: 'Newcastle',
    year: '2026',
    img: plateLumen,
    w: 1000,
    h: 1608,
    pos: '50% 40%',
    alt: 'White steel exoskeleton columns wrapping a modern glass skyscraper facade',
    line: 'A white steel diagrid weathered around a 34-storey glass tower.',
    facts: [
      ['Height', '132 m'],
      ['Diagrid nodes', '1,120'],
      ['Completed', '2026']
    ]
  }
];

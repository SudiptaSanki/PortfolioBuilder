import vesperArch from '../assets/vesper-arch.jpg';
import stillPalm from '../assets/still-palm.jpg';
import eclipseRing from '../assets/eclipse-ring.jpg';
import gildedOrbit from '../assets/gilded-orbit.jpg';
import lanternSpire from '../assets/lantern-spire.jpg';
import nocturneArches from '../assets/nocturne-arches.jpg';
import tideTable from '../assets/tide-table.jpg';
import perforatedVeil from '../assets/perforated-veil.jpg';

// Studio editions, open-call availability and collaborators for the Foundry Index.
export const EDITIONS = [
  {
    code: 'CF-E01',
    title: 'Vesper Arch, maquette',
    category: 'Steel',
    year: '2024',
    status: 'Available',
    detail: 'Edition of 8, 3 remaining. 42 cm tall, waxed weathering steel on a basalt base.',
    image: vesperArch,
    focal: '50% 42%',
  },
  {
    code: 'CF-E02',
    title: 'Still Palm, table edition',
    category: 'Bronze',
    year: '2025',
    status: 'Available',
    detail: 'Edition of 12, 2 remaining. 31 cm tall, patinated bronze with three brass discs.',
    image: stillPalm,
    focal: '50% 45%',
  },
  {
    code: 'CF-E03',
    title: 'Eclipse Ring, study',
    category: 'Steel',
    year: '2023',
    status: 'Archive',
    detail: 'Edition of 5, all placed. 38 cm, mirror-polished stainless with a walnut plinth.',
    image: eclipseRing,
    focal: '50% 50%',
  },
  {
    code: 'CF-E04',
    title: 'Lantern Spire, prototype',
    category: 'Kinetic',
    year: '2026',
    status: 'Open call',
    detail: 'Open call for 6 editioned prototypes. 68 cm, patinated steel, glass and warm LED board.',
    image: lanternSpire,
    focal: '50% 40%',
  },
  {
    code: 'CF-E05',
    title: 'Gilded Orbit, maquette',
    category: 'Bronze',
    year: '2022',
    status: 'Available',
    detail: 'Edition of 6, 5 remaining. 26 cm diameter, twelve gilt bronze bowls on a steel ring.',
    image: gildedOrbit,
    focal: '50% 48%',
  },
  {
    code: 'CF-E06',
    title: 'Nocturne Arches, section',
    category: 'Kinetic',
    year: '2025',
    status: 'Open call',
    detail: 'Open call for 4 editioned sections. 55 cm span, bent steel tube with a dimmable LED strip.',
    image: nocturneArches,
    focal: '50% 55%',
  },
  {
    code: 'CF-E07',
    title: 'Tide Table',
    category: 'Bronze',
    year: '2021',
    status: 'Waitlist',
    detail: 'Edition of 9, 1 remaining and one on waitlist. 48 cm, seven cast bronze figures on a steel table.',
    image: tideTable,
    focal: '50% 50%',
  },
  {
    code: 'CF-E08',
    title: 'Perforated Veil, panel study',
    category: 'Steel',
    year: '2020',
    status: 'Archive',
    detail: 'Edition of 10, all placed. 60 by 90 cm, laser-cut corten panel with riveted frame.',
    image: perforatedVeil,
    focal: '50% 60%',
  },
];

export const COLLABORATORS = [
  { name: 'Halden Institute', role: 'Architecture and curation' },
  { name: 'Northline Lighting', role: 'LED systems and controls' },
  { name: 'Kestrel Civic Trust', role: 'Public realm commissioning' },
  { name: 'Studio Oyu', role: 'Landscape and planting' },
];

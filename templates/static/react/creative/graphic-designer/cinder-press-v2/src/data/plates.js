import heroRoller from '../assets/photos/hero-roller.jpg';
import sortsLetters from '../assets/photos/sorts-letters.jpg';
import pressHands from '../assets/photos/press-hands.jpg';
import studioManPress from '../assets/photos/studio-man-press.jpg';
import trayBlocks from '../assets/photos/tray-blocks.jpg';
import handInkingPress from '../assets/photos/hand-inking-press.jpg';
import type96 from '../assets/photos/type-96.jpg';
import calligraphyDesk from '../assets/photos/calligraphy-desk.jpg';
import heidelberg from '../assets/photos/heidelberg.jpg';
import leafletsStack from '../assets/photos/leaflets-stack.jpg';

// Every photograph is a real, license-free Pexels image, fetched with `&fm=jpg`
// (verified HTTP 200), downscaled locally and inlined into the bundle as a data
// URI so the CodeSandbox static deploy is fully self-contained at runtime.
export const PHOTOS = [
  { key: 'heroRoller', id: 6620992, by: 'Antoni Shkraba', use: 'Hero stage — L1 photo plane' },
  { key: 'sortsLetters', id: 31211171, by: 'Eugenia Remark', use: 'Bento tile — Sorts & spaces' },
  { key: 'pressHands', id: 6620998, by: 'Antoni Shkraba', use: 'Bento tile — Pressroom' },
  { key: 'studioManPress', id: 6621000, by: 'Antoni Shkraba', use: 'Bento tile — Visit' },
  { key: 'trayBlocks', id: 37406186, by: 'Artem Korolev', use: 'Plate 01 — The Sorting Tray' },
  { key: 'handInkingPress', id: 6620997, by: 'Antoni Shkraba', use: 'Plate 02 — Ink on Steel' },
  { key: 'type96', id: 31211181, by: 'Eugenia Remark', use: 'Plate 03 — Ninety-Six' },
  { key: 'calligraphyDesk', id: 4348203, by: 'Antoni Shkraba', use: 'Plate 04 — Alphabet Sheets' },
  { key: 'heidelberg', id: 4140941, by: 'Erik Mclean', use: 'Plate 05 — Heidelberg, 1962' },
  { key: 'leafletsStack', id: 10897656, by: 'Mathilde Langevin', use: 'Plate 06 — Proof Stack' }
];

export const IMAGES = {
  heroRoller,
  sortsLetters,
  pressHands,
  studioManPress
};

export const PLATES = [
  {
    id: 'sorting-tray',
    no: '01',
    title: 'The Sorting Tray',
    kicker: 'Letterpress · Wooden case',
    img: trayBlocks,
    w: 1000,
    h: 1333,
    pos: '50% 52%',
    alt: 'A wooden typecase tray divided into compartments and filled with vintage letterpress blocks',
    line: 'Sixty-two sorts, kept in order by hand.',
    specs: [
      ['Format', '10 × 13 in'],
      ['Stock', '350 gsm cotton'],
      ['Edition', '120 sheets']
    ]
  },
  {
    id: 'ink-on-steel',
    no: '02',
    title: 'Ink on Steel',
    kicker: 'Pressroom · Roller',
    img: handInkingPress,
    w: 1000,
    h: 1500,
    pos: '50% 46%',
    alt: "A printer's hand drawing ink across the roller of a hand-fed letterpress machine",
    line: 'Ink drawn across a hand-fed steel roller.',
    specs: [
      ['Format', 'Plate proof'],
      ['Inks', 'Two-colour'],
      ['Edition', '80 sheets']
    ]
  },
  {
    id: 'ninety-six',
    no: '03',
    title: 'Ninety-Six',
    kicker: 'Foundry · Brass master',
    img: type96,
    w: 1000,
    h: 1333,
    pos: '50% 42%',
    alt: 'Two brass letterpress blocks stamped with the numerals 96 on grey paper',
    line: 'The brass master for our ninety-sixth cut.',
    specs: [
      ['Format', 'Brass block'],
      ['Cut', 'Cinder Grotesk No. 96'],
      ['Edition', '96 casts']
    ]
  },
  {
    id: 'alphabet-sheets',
    no: '04',
    title: 'Alphabet Sheets',
    kicker: 'Foundry · Draft',
    img: calligraphyDesk,
    w: 1100,
    h: 710,
    pos: '48% 55%',
    alt: 'Foundry alphabet sheets, pencils and a brush laid out on a studio desk',
    line: 'A working alphabet, drafted before the first cut.',
    specs: [
      ['Format', 'A2 sheet'],
      ['Medium', 'Pencil & ink'],
      ['Edition', '60 copies']
    ]
  },
  {
    id: 'heidelberg-1962',
    no: '05',
    title: 'Heidelberg, 1962',
    kicker: 'Pressroom · Platen',
    img: heidelberg,
    w: 1000,
    h: 1500,
    pos: '50% 45%',
    alt: 'A vintage Heidelberg platen press standing in the workshop',
    line: 'A windmill platen that still runs every Thursday.',
    specs: [
      ['Format', 'Platen press'],
      ['Make', 'Heidelberg Windmill'],
      ['Since', '1962']
    ]
  },
  {
    id: 'proof-stack',
    no: '06',
    title: 'Proof Stack',
    kicker: 'Pressroom · First proofs',
    img: leafletsStack,
    w: 900,
    h: 1350,
    pos: '50% 50%',
    alt: 'Stacks of freshly printed leaflets with an elegant serif typeface',
    line: 'First proofs, trimmed and stacked for approval.',
    specs: [
      ['Format', 'A5 leaflet'],
      ['Stock', 'Uncoated 120 gsm'],
      ['Edition', '200 sheets']
    ]
  }
];

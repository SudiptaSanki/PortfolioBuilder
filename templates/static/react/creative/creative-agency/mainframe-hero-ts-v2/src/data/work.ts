import solace from '../assets/photos/solace.jpg';
import hearthline from '../assets/photos/hearthline.jpg';
import asterFen from '../assets/photos/aster-fen.jpg';
import sundry from '../assets/photos/sundry.jpg';
import hallwright from '../assets/photos/hallwright.jpg';
import northlight from '../assets/photos/northlight.jpg';

export interface CaseStudy {
  id: string;
  name: string;
  headline: string;
  year: string;
  tags: string[];
  cover: string;
  coverAlt: string;
  /** CSS aspect-ratio used on the card plate (keeps layout zero-CLS). */
  ratio: string;
  intro: string;
  body: string;
  deliverables: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'solace-audio',
    name: 'Solace Audio',
    headline: 'A headphone label that lets the silence do the talking',
    year: '2026',
    tags: ['Brand identity', 'Packaging', 'Launch film'],
    cover: solace,
    coverAlt: 'A pair of black over-ear headphones resting on their carrying case in low studio light',
    ratio: '3 / 2',
    intro:
      'Solace builds one pair of headphones at a time, tuned by hand on a workbench in Lisbon. The product was ready; the brand still looked like a generic electronics shop. We were brought in eight weeks before the first shipment.',
    body:
      'The identity hangs on one line the founders kept repeating: the best part of a good headphone is what it takes away. The wordmark runs in a tight grotesk with a single warm orange asterisk lifted from the driver coil, and every box opens with the words "Nothing extra." The launch film follows one pair from the bench to the packing table with no voice-over at all.',
    deliverables: [
      'Wordmark and full identity system',
      'Packaging suite for three finishes',
      'Forty-second launch film and cutdowns',
      'Retail counter display for two stockists'
    ]
  },
  {
    id: 'hearthline-coffee',
    name: 'Hearthline Coffee',
    headline: 'A roastery that reads like a record sleeve',
    year: '2025',
    tags: ['Identity', 'Packaging', 'Retail signage'],
    cover: hearthline,
    coverAlt: 'Three coffee bags with bold teal labels arranged in a mint-coloured drawer',
    ratio: '4 / 5',
    intro:
      'Hearthline had roasted out of a basement in Copenhagen for six years, selling beans in plain white bags with a sticker on top. Moving into wholesale meant the bags had to hold their own on a shelf in someone else\u2019s café, next to coffee a third of the price.',
    body:
      'We treated each single origin like a record sleeve: a bold title block, one strong colour per origin, and a back panel that lists the farm, altitude and roast date in plain language. The shopfront lettering was redrawn from a bakery sign on the same street. A wholesale order sheet and tasting cards for the bar came with it.',
    deliverables: [
      'Packaging system for nine single origins',
      'Shopfront and counter signage',
      'Wholesale lookbook and order sheet',
      'Tasting cards for the bar'
    ]
  },
  {
    id: 'aster-fen',
    name: 'Aster & Fen',
    headline: 'A flagship that opens like a gallery',
    year: '2026',
    tags: ['Spatial identity', 'Signage', 'Digital storefront'],
    cover: asterFen,
    coverAlt: 'A modern street-level shopfront with wide frosted windows and a dark frame',
    ratio: '4 / 3',
    intro:
      'Aster & Fen makes about forty garments a month and refuses to make more. Their first shop needed to feel the same way: calm, a little severe, and honest about what was actually in the room.',
    body:
      'We designed the facade around one wide curtained window and a reversible sign the shop flips by hand when the day\u2019s batch is gone. Inside, garments hang from a thin steel rail with the price and the maker\u2019s name printed on the same card. The type carries through to a spare web shop that lists stock by batch rather than by season.',
    deliverables: [
      'Shopfront, window and interior signage',
      'Reversible daily sign',
      'Garment and price cards',
      'Batch-based web shop'
    ]
  },
  {
    id: 'sundry-quarterly',
    name: 'Sundry Quarterly',
    headline: 'An editorial system built to be broken',
    year: '2025',
    tags: ['Editorial design', 'Art direction', 'Print production'],
    cover: sundry,
    coverAlt: 'Open magazines laid out across a table showing portrait photography and editorial spreads',
    ratio: '3 / 2',
    intro:
      'Sundry is written by eleven people in five cities and printed twice a year, each issue with a different editor at the helm. The old design was rebuilt from scratch every time, which is charming once and exhausting by issue twelve.',
    body:
      'Instead of a fixed template we wrote a short list of rules: a six-column grid, three type sizes, one spot colour the editor picks for each issue, and an opener the team calls "the loud page" that can be filled any way they like. The system is loose enough that issue thirteen and issue sixteen look like relatives, not twins. We stay on to check press proofs twice a year.',
    deliverables: [
      'Modular grid and type system',
      'Issue-opening templates',
      'Cover system with a per-issue spot colour',
      'Prepress supervision twice a year'
    ]
  },
  {
    id: 'hallwright-prize',
    name: 'The Hallwright Prize',
    headline: 'A prize that does not need to shout',
    year: '2026',
    tags: ['Campaign identity', 'Exhibition graphics', 'Motion'],
    cover: hallwright,
    coverAlt: 'A grey-toned museum wall covered in an installation of stacked, offset vertical slats',
    ratio: '16 / 10',
    intro:
      'The Hallwright Prize honours one building a year and mounts a three-month public exhibition about how it was made. The board wanted the show to feel open to builders and school groups alike without flattening the work.',
    body:
      'The identity is built from the grid of the exhibition wall itself: stacked, offset slats that only spell out the building\u2019s name when seen from one spot in the room. Posters print in one colour on grey stock; wayfinding sits at floor height so children can follow it. A thirty-second title sequence borrows the same slats sliding into place.',
    deliverables: [
      'Campaign identity and poster series',
      'Exhibition wall graphics and wayfinding',
      'Exhibition catalogue cover',
      'Thirty-second title sequence'
    ]
  },
  {
    id: 'northlight-pictures',
    name: 'Northlight Pictures',
    headline: 'Titles for people who stay for the credits',
    year: '2025',
    tags: ['Brand identity', 'Title design', 'Motion system'],
    cover: northlight,
    coverAlt: 'A camera operator and director working on a film set lit with deep red light',
    ratio: '4 / 3',
    intro:
      'Northlight makes documentary films about work: fishermen, sound engineers, night-shift nurses. Their films were getting into festivals while the studio identity was a logo in three different fonts and an outdated showreel.',
    body:
      'We gave the company a credit-first identity: a wordmark that sits comfortably beside a crew list, set in a tight grotesk with one orange asterisk marking each new film. The end-title system uses the film\u2019s own stills as quiet background texture and sets the credits in a single standing column. A motion kit handed to their editors keeps it consistent from features down to two-minute shorts.',
    deliverables: [
      'Wordmark and studio identity',
      'End-title system and motion kit',
      'Festival press kit',
      'Website art direction'
    ]
  }
];

export const TIERS = [
  {
    id: 'runway',
    no: '01',
    name: 'Runway Piece',
    price: '$4,800',
    priceNote: 'from · one look',
    lead: '6–8 weeks',
    tagline: 'One unforgettable garment, drafted from a blank sheet for a stage or an image.',
    includes: [
      'One exclusive pattern block, drafted to your measurements',
      'Two private fittings — Lisbon atelier or Paris video room',
      'House Archive cloth or a textile sourced to your brief',
      'Hand-finished seams, care sheet & signed edition card'
    ],
    fittings: '2 fittings',
    edition: '1 of 1',
    featured: false
  },
  {
    id: 'custom',
    no: '02',
    name: 'Custom Tailoring',
    price: '$9,600',
    priceNote: 'from · up to 3 pieces',
    lead: '10–14 weeks',
    tagline: 'A complete bespoke build — an occasion wardrobe or a small capsule cut to your life.',
    includes: [
      'Full 22-point measurement study and calico toile',
      'Three fittings with Soraia Vale in person or on video',
      'Up to three pieces sharing one signature textile',
      'Private wardrobe archive & lifetime refit allowance'
    ],
    fittings: '3 fittings',
    edition: '1 of 1',
    featured: true,
    badge: 'Most commissioned'
  },
  {
    id: 'rnd',
    no: '03',
    name: 'Textile R&D',
    price: '$18,000',
    priceNote: 'from · studio collaboration',
    lead: '8–12 weeks',
    tagline: 'Grow a new cloth with the studio — a digital drape twin plus a physical loom edition.',
    includes: [
      'Loom-coded jacquard or knit engineered with our team',
      'Live GLSL drape twin for look-dev and virtual try-on',
      'Two physical sample rounds plus a 40-metre production run',
      'Joint textile licence and technical spec dossier'
    ],
    fittings: '2 lab reviews',
    edition: 'Capsule 1 / 40',
    featured: false
  }
];

export const PROCESS = [
  { no: '01', title: 'Conversation', text: 'A 30-minute call to read the occasion, the body and the light.' },
  { no: '02', title: 'Pattern & Cloth', text: 'Measurements, toile and cloth selection from the House Archive.' },
  { no: '03', title: 'Drape & Fitting', text: 'The cloth meets the body; seams and weight are tuned by hand.' },
  { no: '04', title: 'Hand-Off', text: 'Final press, care dossier, signed edition card and refit pass.' }
];

export const FITTING_INTERESTS = [
  'Runway Piece',
  'Custom Tailoring',
  'Textile R&D',
  'Private Fitting',
  'Press & Editorial'
];

export const FITTING_LOCATIONS = [
  'Lisbon Atelier — Príncipe Real',
  'Paris Salon — Le Marais',
  'Milan Salon — Brera',
  'Private video fitting'
];

export const FITTING_SLOTS = ['10:00', '12:00', '14:30', '16:30', '18:00'];

export const PRESS = ['Vogue Portugal', 'Dazed', 'Metal Magazine', 'Wallpaper* City Index'];

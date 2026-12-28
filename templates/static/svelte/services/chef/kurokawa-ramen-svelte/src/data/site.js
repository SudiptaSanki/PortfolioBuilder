// Kurokawa Noodle House — all site copy and imagery live here so a remix is a one-file edit.
import imgTonkotsu from '../assets/img/menu-tonkotsu.webp';
import imgEbi from '../assets/img/menu-ebi.webp';
import imgKuro from '../assets/img/menu-kuro.webp';
import imgTantan from '../assets/img/menu-tantan.webp';
import imgKaraage from '../assets/img/menu-karaage.webp';
import imgBroth from '../assets/img/craft-broth.webp';
import imgTare from '../assets/img/craft-tare.webp';
import imgNoodles from '../assets/img/craft-noodles.webp';
import imgRoom from '../assets/img/counter-room.webp';

export const BRAND = {
  name: 'Kurokawa',
  full: 'Kurokawa Noodle House',
  jp: '麺処 黒川',
  tagline: '一杯の物語',
  taglineEn: 'A story in every bowl.',
  address: ['Shop 3, 42 Lantern Lane', 'Surry Hills NSW 2010, Sydney'],
  phone: '(02) 5550 0142',
  email: 'counter@kurokawa.example',
  since: 2014,
};

export const NAV = [
  { label: 'Menu', href: '#menu' },
  { label: 'Craft', href: '#craft' },
  { label: 'Story', href: '#story' },
  { label: 'Visit', href: '#visit' },
];

// Five signature dishes for the hover-expanding accordion slider.
export const DISHES = [
  {
    id: 'tonkotsu',
    name: 'Kurokawa Tonkotsu',
    jp: '黒川豚骨',
    railJp: '豚骨',
    price: 24,
    note: 'House signature',
    photo: imgTonkotsu,
    alt: 'A matte charcoal bowl of creamy tonkotsu ramen with chashu pork, a soft egg, scallions and nori on a dark cedar counter.',
    desc: 'Fourteen hours of pork bone and trotter, whipped to ivory. Thin noodles, chashu folded warm, a spoon of black garlic oil and scallion cut to order.',
    tasting: 'Sweet pork fat, charred scallion, clean soy finish',
    meta: [
      ['Broth', '14-hr tonkotsu'],
      ['Noodle', 'Thin, firm'],
      ['Heat', 'None'],
    ],
  },
  {
    id: 'ebi',
    name: 'Ebi Miso',
    jp: '海老味噌',
    railJp: '海老味噌',
    price: 26,
    note: 'From the sea',
    photo: imgEbi,
    alt: 'A dark indigo bowl of shrimp miso ramen topped with seared head-on prawns, sweet corn, chili crisp and a soft egg.',
    desc: 'Three seared head-on prawns over white miso and a golden shrimp-head broth. Sweet corn, chili crisp, a soft egg that gives way at the first lift.',
    tasting: 'Roasted shellfish, sweet corn, slow chili warmth',
    meta: [
      ['Broth', 'Prawn-head & white miso'],
      ['Noodle', 'Medium wave'],
      ['Heat', 'Mild'],
    ],
  },
  {
    id: 'kuro-mayu',
    name: 'Kuro-mayu',
    jp: '黒マー油',
    railJp: '黒マー油',
    price: 23,
    note: 'Smoked & dark',
    photo: imgKuro,
    alt: 'A matte black bowl of black garlic ramen with glossy dark mayu oil, pork chashu, wood ear mushrooms and bamboo shoots.',
    desc: 'Charred garlic oil poured black over chicken dashi and pork chashu. Wood ear mushrooms for snap, bamboo shoots for earth, a dark, smoky finish.',
    tasting: 'Toasted garlic, wood ear snap, deep chicken dashi',
    meta: [
      ['Broth', 'Chicken dashi'],
      ['Noodle', 'Wavy, springy'],
      ['Heat', 'None'],
    ],
  },
  {
    id: 'tantan',
    name: 'Tantan',
    jp: '担々麺',
    railJp: '担々麺',
    price: 25,
    note: 'A little fierce',
    photo: imgTantan,
    alt: 'A stoneware bowl of spicy tantanmen with red chili oil swirl, crumbled pork, bok choy, chili threads and a soft egg.',
    desc: 'Sesame, Sichuan pepper and a slow red chili oil. Crumbled pork, bok choy, chili threads — warm, numbing, and not shy about it.',
    tasting: 'Toasted sesame, Sichuan tingle, round chili heat',
    meta: [
      ['Broth', 'Sesame & chili oil'],
      ['Noodle', 'Straight, medium'],
      ['Heat', 'Medium'],
    ],
  },
  {
    id: 'karaage',
    name: 'Karaage',
    jp: '唐揚げ',
    railJp: '唐揚げ',
    price: 11,
    note: 'Side · for two',
    photo: imgKaraage,
    alt: 'Golden twice-fried karaage chicken pieces on a dark slate plate with a cup of yuzu mayo, lemon wedge and pickled chili.',
    desc: 'Five craggy pieces of twice-fried chicken thigh, shiso leaf, pickled chili and a cup of yuzu mayo. The side people order twice.',
    tasting: 'Crackling crust, ginger-soy juice, bright yuzu mayo',
    meta: [
      ['Portion', '5 pieces'],
      ['Fry', 'Twice-fried'],
      ['Dip', 'Yuzu mayo'],
    ],
  },
];

export const MENU_FOOTNOTE =
  'Broth is built each morning from six. Add a soft egg $3, extra chashu $5, kaedama noodles $4. Kitchen closes thirty minutes before the room.';

// Three 3D flip cards — the craft pillars.
export const PILLARS = [
  {
    id: 'broth',
    jp: '出汁',
    title: 'Broth',
    icon: 'soup',
    lead: 'The pot starts the night before.',
    body: 'Pork bones and trotters, blanched clean and scrubbed, then held at a lazy bubble so the fat turns silky instead of heavy. Skimmed every twenty minutes.',
    photo: imgBroth,
    alt: 'A deep steel stockpot of creamy ivory tonkotsu broth at a rolling simmer with a wooden ladle resting on the rim.',
    specs: [
      ['Simmer', '14 hours'],
      ['Held at', '88 °C'],
      ['Batch', '1 pot a day'],
    ],
  },
  {
    id: 'tare',
    jp: 'タレ',
    title: 'Tare',
    icon: 'droplets',
    lead: 'One spoon decides the seasoning.',
    body: 'A soy-forward tare rested in cedar with kombu, dried shiitake and a whisper of smoked bonito. It goes in first — at the bottom of the bowl — and the broth poured over the top.',
    photo: imgTare,
    alt: 'Small dark ceramic jars of tare sauce on a weathered cedar shelf, one open with a small wooden spoon lifting glossy dark tare.',
    specs: [
      ['Aged', '21 days'],
      ['Per bowl', '38 mL'],
      ['Base', 'Soy, kombu, shiitake'],
    ],
  },
  {
    id: 'noodles',
    jp: '麺',
    title: 'Noodles',
    icon: 'wheat',
    lead: 'Cut at six, served by noon.',
    body: 'Stone-milled Hokkaido wheat, rolled into long sheets and cut to three widths every morning. Kansui gives the snap; the flour drinks the weather, so hydration moves by a percent or two each week.',
    photo: imgNoodles,
    alt: 'Fresh raw ramen noodles coiled in a wooden noodle box on a dark cedar workbench with a hand-cranked cutter and flour dusting.',
    specs: [
      ['Hydration', '38%'],
      ['Widths', 'Three cuts'],
      ['Cut daily', '06:00'],
    ],
  },
];

export const STORY = {
  title: 'Eight seats, one pot, a river of steam.',
  paragraphs: [
    'Kurokawa takes its name from the black river that ran behind Ren Kurokawa’s grandmother’s noodle stall in Kumamoto. The stall was one pot and a plank bench, and a promise that every bowl would carry a story.',
    'In 2014, Ren moved that promise to a narrow counter in Surry Hills: eight stools, one cedar bench, and a pot that goes on the fire at four each morning.',
  ],
  statement: 'Every bowl begins the night before.',
  figureCaption: 'The counter at 21:10, after the last seating.',
  figureAlt: 'The empty eight-seat wooden counter of a tiny Japanese ramen shop at night, lit by warm pendant lamps.',
};

export const NOTES = [
  {
    quote: 'I came for the tonkotsu and stayed for the quiet. Eight seats is exactly enough.',
    who: 'Mei L.',
    since: 'Regular since 2017',
  },
  {
    quote: 'The broth tastes like someone stayed up all night for it. Someone did.',
    who: 'Daniel O.',
    since: 'Surry Hills',
  },
  {
    quote: 'I came for one bowl and left having booked the counter for four.',
    who: 'Priya N.',
    since: 'First visit',
  },
];

export const HOURS = [
  { day: 'Monday', lunch: null, dinner: null, closed: true },
  { day: 'Tuesday – Thursday', lunch: '11:30 – 14:30', dinner: '17:30 – 21:30' },
  { day: 'Friday – Saturday', lunch: '11:30 – 15:00', dinner: '17:30 – 22:30' },
  { day: 'Sunday', lunch: '11:30 – 15:00', dinner: '17:30 – 21:00' },
];

export const BOOKING_TIMES = ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00'];
export const BOOKING_PARTIES = ['1', '2', '3', '4', '5', '6'];

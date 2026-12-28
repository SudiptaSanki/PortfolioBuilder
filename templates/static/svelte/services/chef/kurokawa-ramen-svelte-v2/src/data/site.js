// Kurokawa Noodle House v2: all site copy and imagery live here, so a remix is a one-file edit.
// Every line below has been rewritten for the 2026-12-24 anti-slop pass: plain sentences,
// no em dashes, no word-fragment labels, no all-caps eyebrows, no aphorism closers.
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
  taglineEn: 'A story in every bowl',
  headline: 'Fourteen hours, eight seats',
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

// Five dishes for the hover-expanding accordion slider.
export const DISHES = [
  {
    id: 'tonkotsu',
    name: 'Kurokawa Tonkotsu',
    jp: '黒川豚骨',
    railJp: '豚骨',
    price: 24,
    note: 'House bowl',
    photo: imgTonkotsu,
    alt: 'A matte charcoal bowl of creamy tonkotsu ramen with chashu pork, a soft egg, scallions and nori on a dark cedar counter.',
    desc: 'Pork bones and trotters simmered fourteen hours until the broth turns ivory. Thin noodles, warm chashu, a spoon of black garlic oil and scallions cut to order.',
    tasting: 'Sweet pork fat, charred scallion, a clean soy finish.',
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
    note: 'Prawn and miso',
    photo: imgEbi,
    alt: 'A dark indigo bowl of shrimp miso ramen topped with seared head-on prawns, sweet corn, chili crisp and a soft egg.',
    desc: 'Three seared head-on prawns over white miso and a golden shrimp broth. Sweet corn, chili crisp and a soft egg that gives way at the first lift.',
    tasting: 'Roasted shellfish, sweet corn, gentle chili warmth.',
    meta: [
      ['Broth', 'Prawn and white miso'],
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
    note: 'Charred garlic',
    photo: imgKuro,
    alt: 'A matte black bowl of black garlic ramen with glossy dark mayu oil, pork chashu, wood ear mushrooms and bamboo shoots.',
    desc: 'Black garlic oil poured over chicken dashi and pork chashu. Wood ear for snap, bamboo for earth, a dark smoky finish.',
    tasting: 'Toasted garlic, wood ear snap, deep chicken dashi.',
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
    note: 'Properly hot',
    photo: imgTantan,
    alt: 'A stoneware bowl of spicy tantanmen with red chili oil swirl, crumbled pork, bok choy, chili threads and a soft egg.',
    desc: 'Sesame, Sichuan pepper and slow red chili oil with crumbled pork, bok choy and chili threads. Warm and numbing, and hot enough to notice.',
    tasting: 'Toasted sesame, Sichuan tingle, round chili heat.',
    meta: [
      ['Broth', 'Sesame and chili oil'],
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
    note: 'Side for two',
    photo: imgKaraage,
    alt: 'Golden twice-fried karaage chicken pieces on a dark slate plate with a cup of yuzu mayo, lemon wedge and pickled chili.',
    desc: 'Five craggy pieces of twice-fried chicken thigh with shiso, pickled chili and a cup of yuzu mayo. Most tables end up ordering it twice.',
    tasting: 'Crackling crust, ginger-soy juice, bright yuzu mayo.',
    meta: [
      ['Portion', '5 pieces'],
      ['Fry', 'Twice-fried'],
      ['Dip', 'Yuzu mayo'],
    ],
  },
];

export const MENU_FOOTNOTE =
  'The broth goes on at six each morning. Add a soft egg for $3, extra chashu for $5, or kaedama noodles for $4. The kitchen closes thirty minutes before the room.';

// Three 3D flip cards for the craft section.
export const PILLARS = [
  {
    id: 'broth',
    jp: '出汁',
    title: 'Broth',
    icon: 'soup',
    lead: 'Pork bones and trotters, simmered for fourteen hours.',
    body: 'Bones and trotters are blanched clean and scrubbed, then held at a lazy bubble so the fat turns silky instead of heavy. Skimmed every twenty minutes.',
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
    lead: 'A soy tare aged three weeks in cedar.',
    body: 'Soy, kombu, dried shiitake and a little smoked bonito, rested in cedar for three weeks. It goes in first, at the bottom of the bowl, and the broth is poured over the top.',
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
    lead: 'Milled, rolled and cut every morning.',
    body: 'Stone-milled Hokkaido wheat, rolled into long sheets and cut to three widths each morning. Kansui gives the noodles their bite. Flour drinks the weather, so the water moves by a percent or two some weeks.',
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
  title: 'The river behind the stall',
  paragraphs: [
    'Kurokawa takes its name from the black river that ran behind Ren Kurokawa’s grandmother’s noodle stall in Kumamoto. One pot, a plank bench, and a rule she never wrote down: make the bowl you would want to eat.',
    'Ren moved that rule to a narrow counter in Surry Hills in 2014. Eight stools, one cedar bench, and a pot that goes on at four each morning.',
  ],
  statement: 'Every bowl starts the night before',
  figureCaption: 'The counter at 21:10, after the last seating.',
  figureAlt: 'The empty eight-seat wooden counter of a tiny Japanese ramen shop at night, lit by warm pendant lamps.',
};

export const NOTES = [
  {
    quote: 'I came in for the tonkotsu on a wet Tuesday and have eaten here most weeks since.',
    who: 'Mei L.',
    since: 'Regular since 2017',
  },
  {
    quote: 'You can taste the fourteen hours in the broth. I stopped ordering ramen anywhere else in the neighbourhood.',
    who: 'Daniel O.',
    since: 'Surry Hills',
  },
  {
    quote: 'Brought my parents here for their anniversary. The counter felt like a night out on its own.',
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

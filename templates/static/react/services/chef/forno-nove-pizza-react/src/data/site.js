// Forno Nove — site content. All names, copy and prices are original placeholders.
// Every photograph is a real, free-to-use Pexels image pinned to JPEG with &fm=jpg.

export const photo = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const BASE_PRICE = 12; // dough, fire and the stone
export const BASE_BAKE = 90; // seconds at 485°C

export const TOPPINGS = [
  {
    id: 'sanmarzano',
    name: 'San Marzano DOP',
    origin: 'Sarno valley, Campania',
    note: 'Crushed by hand, never cooked twice',
    price: 3,
    seconds: 4,
    color: '#B3381C'
  },
  {
    id: 'fiordilatte',
    name: 'Fior di Latte',
    origin: 'Agerola, Campania',
    note: 'Torn by hand, melts into pools',
    price: 4,
    seconds: 6,
    color: '#EFDDBB'
  },
  {
    id: 'burrata',
    name: 'Burrata',
    origin: 'Andria, Puglia',
    note: 'Torn over the pie after the bake',
    price: 6,
    seconds: 0,
    color: '#FFFDF5'
  },
  {
    id: 'nduja',
    name: 'Calabrian Nduja',
    origin: 'Spilinga, Calabria',
    note: 'Spreadable, fiery, spooned in dots',
    price: 5,
    seconds: 12,
    color: '#C2410C'
  },
  {
    id: 'basil',
    name: 'Charred Basil',
    origin: 'Our window boxes',
    note: 'Added in the last ten seconds of fire',
    price: 2,
    seconds: 3,
    color: '#16A34A'
  },
  {
    id: 'honey',
    name: 'Black Truffle Honey',
    origin: 'Umbria',
    note: 'A thin thread of honey and truffle',
    price: 6,
    seconds: 0,
    color: '#C2761B'
  },
  {
    id: 'parmigiano',
    name: 'Aged Parmigiano',
    origin: 'Reggio Emilia, 24 months',
    note: 'Shaved thin over the hot crust',
    price: 3,
    seconds: 8,
    color: '#F2E0AE'
  }
];

export const PRESETS = [
  { id: 'margherita', name: 'Margherita Nove', toppings: ['sanmarzano', 'fiordilatte', 'basil'] },
  { id: 'diavola', name: 'Diavola Calabrese', toppings: ['sanmarzano', 'fiordilatte', 'nduja'] },
  { id: 'tartufo', name: 'Bianca Tartufo', toppings: ['fiordilatte', 'burrata', 'honey', 'parmigiano'] },
  { id: 'nduja-honey', name: 'Nduja e Miele', toppings: ['sanmarzano', 'nduja', 'honey'] }
];

export const NAV_LINKS = [
  { href: '#build', label: 'Build' },
  { href: '#menu', label: 'Menu' },
  { href: '#catering', label: 'Catering' },
  { href: '#story', label: 'Story' },
  { href: '#reviews', label: 'Reviews' }
];

export const MENU_TABS = [
  {
    id: 'pies',
    label: 'Wood-Fired Pies',
    note: 'Every pie is 12 inches, stretched to order and fired on the stone for about ninety seconds. Prices match the builder above.',
    rows: [
      {
        name: 'Margherita Nove',
        desc: 'San Marzano DOP, fior di latte, charred basil, 72-hour dough',
        meta: 'The house classic',
        price: '$21',
        photo: photo('15215605', 900)
      },
      {
        name: 'Diavola Calabrese',
        desc: 'San Marzano, fior di latte, Calabrian nduja, a thread of oil',
        meta: 'With a proper hit of chili',
        price: '$24',
        photo: photo('38671997', 900)
      },
      {
        name: 'Bianca Tartufo',
        desc: 'No tomato. Fior di latte, torn burrata, black truffle honey, aged parmigiano',
        meta: 'Finished after the bake',
        price: '$31',
        photo: photo('2295285', 900)
      },
      {
        name: 'Burrata & Charred Basil',
        desc: 'San Marzano, torn burrata, basil blackened in the fire, aged parmigiano',
        meta: 'Soft in the middle, crisp at the edge',
        price: '$26',
        photo: photo('32872596', 900)
      },
      {
        name: "Marinara d'Inverno",
        desc: 'San Marzano, winter garlic, oregano, aged parmigiano, no cheese stretch',
        meta: 'The oldest pie on the menu',
        price: '$18',
        photo: photo('10802332', 900)
      },
      {
        name: 'Nduja e Miele',
        desc: 'San Marzano, Calabrian nduja, black truffle honey, no cheese',
        meta: 'Hot, sweet, worth the mess',
        price: '$26',
        photo: photo('35759991', 900)
      }
    ]
  },
  {
    id: 'wines',
    label: 'Natural Wines',
    note: 'Low-intervention bottles from small Italian growers. Poured by the glass, or the bottle with a whisper of ice on warm nights.',
    rows: [
      {
        name: 'Falanghina del Sannio “Vento”',
        desc: 'Campania · 2024 — sea air, white peach, a bitter almond finish',
        meta: 'Falanghina · glass / bottle',
        price: '$11 / $46',
        photo: photo('30417796', 900)
      },
      {
        name: 'Aglianico Irpinia Rosso',
        desc: 'Campania · 2022 — black cherry, volcanic soil, fine chalky tannin',
        meta: 'Aglianico · glass / bottle',
        price: '$13 / $54',
        photo: photo('5086618', 900)
      },
      {
        name: 'Nero d’Avola “Notte”',
        desc: 'Sicilia · 2023 — plum, cocoa nib, sunny and generous',
        meta: 'Nero d’Avola · glass / bottle',
        price: '$12 / $48',
        photo: photo('7339315', 900)
      },
      {
        name: 'Greco di Tufo “Pietra”',
        desc: 'Campania · 2023 — lemon oil, flint, mineral and dry',
        meta: 'Greco · glass / bottle',
        price: '$12 / $50',
        photo: photo('5083908', 900)
      },
      {
        name: 'Lambrusco Secco Frizzante',
        desc: 'Emilia-Romagna · 2024 — wild strawberry, dry, frizzante',
        meta: 'Lambrusco · glass / bottle',
        price: '$10 / $42',
        photo: photo('8856580', 900)
      }
    ]
  },
  {
    id: 'catering',
    label: 'Private Catering',
    note: 'Fired on site, wherever the table is. Per-guest pricing for events of 20 to 70.',
    rows: [
      {
        name: 'Aperitivo Hour',
        desc: 'Whipped ricotta, olives, warm focaccia and a glass of something cold',
        meta: 'Per guest',
        price: '$14',
        photo: photo('5083908', 900)
      },
      {
        name: 'Wood-Fired Pie Flight',
        desc: 'Three pies per table fired in front of your guests, unlimited until dessert',
        meta: 'Per guest',
        price: '$38',
        photo: photo('37907759', 900)
      },
      {
        name: 'Il Dolce',
        desc: 'Tiramisu, espresso, and a small glass of limoncello',
        meta: 'Per guest',
        price: '$12',
        photo: photo('941861', 900)
      },
      {
        name: 'Natural Wine Pairing',
        desc: 'Three glasses chosen by our somm, poured from the cart',
        meta: 'Per guest',
        price: '$24',
        photo: photo('5086618', 900)
      }
    ]
  }
];

export const TIERS = [
  {
    id: 'cortile',
    name: 'Il Cortile',
    cap: 'Up to 20 guests',
    price: '$1,450',
    photo: photo('27559006', 1000),
    blurb:
      'Our ivy-walled courtyard, the long table under the fig tree, and ninety minutes of unlimited pies fired to order.',
    features: [
      '90-minute mobile wood oven service',
      'Two antipasti boards and garden salad',
      'Unlimited Margherita, Diavola and marinara',
      'Served in our courtyard or your garden'
    ]
  },
  {
    id: 'festa',
    name: 'La Festa',
    cap: 'Up to 50 guests',
    price: '$3,200',
    featured: true,
    badge: 'Most booked',
    photo: photo('37907759', 1000),
    blurb:
      'We roll two ovens to your venue, build the fire, and feed the room until everyone slows down.',
    features: [
      'Two ovens and two pizzaioli on site',
      'Pie flight of six, fired through the evening',
      'Focaccia, burrata board and seasonal salad',
      'Glassware, plates and clean-up included'
    ]
  },
  {
    id: 'nove',
    name: 'La Nove',
    cap: 'Up to 70 guests',
    price: '$6,800',
    photo: photo('38635229', 1000),
    blurb:
      'The whole restaurant, the counter, the cellar. One night, your name above the door.',
    features: [
      'Full buyout of Forno Nove and the courtyard',
      'Chef’s tasting of eight pies and crudo',
      'Natural wine pairing for up to 70 guests',
      'A dedicated host and closing toast'
    ]
  }
];

export const STORY = {
  photos: {
    chef: photo('5056624', 1300),
    oven: photo('1878346', 1200),
    sourcing: photo('5386721', 900)
  },
  sourcing: [
    ['Flour', '00, milled in Naples'],
    ['Tomato', 'San Marzano DOP, Sarno valley'],
    ['Latte', 'Fior di latte from Agerola'],
    ['Nduja', 'Spilinga, Calabria — 40% chili'],
    ['Fire', 'Oak and beech, 485°C stone floor']
  ]
};

export const REVIEWS = [
  {
    quote:
      'The crust shatters, then goes soft where the fior di latte pooled. I have eaten a lot of pizza this year; this is the one I keep thinking about.',
    name: 'Mara Conti',
    role: 'The Hearth Letter',
    initials: 'MC'
  },
  {
    quote:
      'Book the counter, order the Bianca Tartufo, and let Nico choose the wine. You will stay for the second bottle.',
    name: 'Tomas Lindqvist',
    role: 'Weekend Table',
    initials: 'TL'
  },
  {
    quote:
      'They fired 180 pies in our courtyard for my mother’s birthday and the last one tasted as good as the first.',
    name: 'Priya Raman',
    role: 'Catering guest, October 2026',
    initials: 'PR'
  },
  {
    quote:
      'Ninety seconds in the fire and a crust with real structure. The nduja has a proper hit of chili, not a polite one.',
    name: 'Elias Marchetti',
    role: 'Regular since opening',
    initials: 'EM'
  }
];

export const VENUE = {
  address: '14 Via del Forno, Old Quarter',
  phone: '+1 (555) 013-4859',
  phoneHref: 'tel:+15550134859',
  hours: 'Dinner Tue–Sun, 17:00–23:00'
};

/* --------------------------------------------------------------------------
   Ember & Kaiseki — Chef Kenji Takahashi · Kyoto, est. 1974
   All editorial copy, photo credits and interactive datasets live here.
   Photography: Pexels (free licence). Every URL is pinned with &fm=jpg so
   Chromium receives a stable JPEG and naturalWidth > 0 on every viewport.
   -------------------------------------------------------------------------- */

export const PHOTOS = {
  hero: { id: 36073022, w: 1600, h: 1067, alt: 'A chef in a dark kitchen tending a tall open flame at the hearth.' },
  kitchen: { id: 29511216, w: 1400, h: 933, alt: 'Chefs in white coats working the line of a dim Osaka kitchen.' },
  hare: { id: 31416920, w: 1000, h: 1500, alt: 'A chef grilling skewers over a traditional robata hearth in Sendai.' },
  chef: { id: 34627600, w: 1000, h: 1779, alt: 'A Japanese chef preparing noodles in a narrow, warmly lit kitchen.' },
  counter: { id: 9424910, w: 1400, h: 933, alt: 'A long hinoki omakase counter lit by spotlights, chefs at work behind it.' },
  plating: { id: 15814372, w: 1000, h: 1250, alt: 'A chef arranging grilled skewers with tweezers on a dark ceramic plate.' },
  counterRoom: { id: 32722834, w: 1000, h: 1500, alt: 'A traditional Japanese restaurant interior with a timber sushi bar.' },
  charcoal: { id: 36936380, w: 1400, h: 933, alt: 'A steak sizzling over glowing binchōtan charcoal on a grill grate.' },
  induction: { id: 4253311, w: 1400, h: 933, alt: 'A chef searing a steak in a black skillet on a clean induction cooktop.' },
  embers: { id: 14887408, w: 1400, h: 933, alt: 'Glowing charcoal embers and small flames in darkness.' },
  binchotan: { id: 18128285, w: 1200, h: 800, alt: 'Close-up of cracked burning binchōtan charcoal with glowing seams.' },
  fermentJars: { id: 35105416, w: 1200, h: 800, alt: 'Rows of traditional earthenware fermentation jars under the sun.' },
  broth: { id: 8982387, w: 1200, h: 800, alt: 'A bowl of pale Japanese miso broth with tofu and greens.' },
  dashiSoba: { id: 24186433, w: 1200, h: 675, alt: 'Buckwheat soba in a clear dashi broth with spring onion.' },
  courseSakizuke: { id: 32027921, w: 1000, h: 760, alt: 'A spring appetiser in a pale pink ceramic bowl with a green leaf and wasabi.' },
  courseHassun: { id: 37058525, w: 1000, h: 750, alt: 'An assortment of traditional Japanese dishes arranged in copper bowls on an ornate tray.' },
  courseTempura: { id: 3622477, w: 1000, h: 667, alt: 'Golden crispy tempura prawns plated on a ceramic dish.' },
  courseMukozuke: { id: 32083434, w: 900, h: 1350, alt: 'Salmon sashimi with roe and egg yolk presented on a stone plate.' },
  courseSuimono: { id: 8982387, w: 1000, h: 662, alt: 'A pale bowl of Japanese broth with tofu and fresh greens.' },
  courseYakimono: { id: 32027915, w: 1000, h: 760, alt: 'Elegant grilled fish with chopsticks in a Japanese restaurant in Kamogawa.' },
  courseTakiawase: { id: 34536865, w: 900, h: 1200, alt: 'A traditional Japanese oden simmering in a clay pot, seen from above.' },
  courseFutamono: { id: 40496141, w: 900, h: 1600, alt: 'A Japanese hotpot dinner of marbled wagyu beef with side dishes.' },
  courseGohan: { id: 39692061, w: 1000, h: 667, alt: 'A traditional Japanese breakfast tray with rice, fish and pickles in Tokyo.' },
  courseKonomono: { id: 32027926, w: 1000, h: 626, alt: 'A pickled leaf and wasabi served in a pale ceramic bowl.' },
  courseMizumono: { id: 39692081, w: 1000, h: 667, alt: 'A minimalist Japanese wagashi sweet on a dark wooden plate in Tokyo.' },
  courseMatcha: { id: 6249717, w: 1000, h: 667, alt: 'A cup of frothy matcha tea with a traditional wagashi sweet.' }
};

export function photo(key, w) {
  const p = PHOTOS[key];
  const width = w || p.w;
  return `https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&w=${width}&fm=jpg`;
}

export const NAV = [
  { id: 'hearth', no: '01', label: 'Hearth', route: '#/' },
  { id: 'courses', no: '02', label: 'Courses', route: '#/courses' },
  { id: 'lab', no: '03', label: 'Fermentation Lab', route: '#/fermentation-lab' },
  { id: 'bookings', no: '04', label: 'Bookings', route: '#/bookings' }
];

export const SEASONS = ['All Seasons', 'Spring', 'Summer', 'Autumn', 'Winter'];
export const CRAFTS = ['All Crafts', 'Hearth', 'Knife', 'Fermentation', 'Plating'];

export const COURSES = [
  {
    id: 'sakizuke',
    no: '01',
    name: 'Sakizuke',
    en: 'The First Bite',
    season: 'Spring',
    craft: 'Knife',
    technique: 'Knife & Seasoning',
    hours: '2.5 hrs',
    seats: '8 seats',
    price: '¥16,500',
    image: 'courseSakizuke',
    detail:
      'Hone the blade, then compose a single bite that opens the menu: kinome, sweet vinegar and the morning catch cut in fine hairlines. Learn the three-finger grip, katsura-muki and how a first course sets the key of the season.'
  },
  {
    id: 'hassun',
    no: '02',
    name: 'Hassun',
    en: 'The Seasonal Platter',
    season: 'Spring',
    craft: 'Plating',
    technique: 'Plating & Colour',
    hours: '3 hrs',
    seats: '8 seats',
    price: '¥21,000',
    image: 'courseHassun',
    detail:
      'Arrange the season on one tray: eight small bites chosen for colour, texture and memory. Balance five flavours and five colours across lacquer and ceramic, and learn why the platter is the map of the whole menu.'
  },
  {
    id: 'tempura',
    no: '03',
    name: 'Hearth Tempura',
    en: 'Oil, Glaze & Flame',
    season: 'Spring',
    craft: 'Hearth',
    technique: 'Hearth & Oil',
    hours: '3 hrs',
    seats: '6 seats',
    price: '¥19,500',
    image: 'courseTempura',
    detail:
      'Batter, oil and timing. Mix a feather-light rice-flour batter, read the sesame-oil swell and fry spring vegetables and prawns over the open hearth until the glaze sings.'
  },
  {
    id: 'mukozuke',
    no: '04',
    name: 'Mukozuke',
    en: 'Sashimi & Slicing',
    season: 'Summer',
    craft: 'Knife',
    technique: 'Knife & Raw Fish',
    hours: '3.5 hrs',
    seats: '6 seats',
    price: '¥24,000',
    image: 'courseMukozuke',
    detail:
      'Break down a whole fish with a yanagiba: skin, bone, trim and slice against the grain. Plate sashimi with roe, shiso and a pool of aged soy, then finish your blade on a 6000-grit stone.'
  },
  {
    id: 'suimono',
    no: '05',
    name: 'Suimono',
    en: 'Dashi, Salt & Clarity',
    season: 'Summer',
    craft: 'Fermentation',
    technique: 'Broth & Dashi',
    hours: '2.5 hrs',
    seats: '8 seats',
    price: '¥17,500',
    image: 'courseSuimono',
    detail:
      'A clear soup has nowhere to hide. Layer kombu dashi, katsuobushi and a single pinch of salt into a limpid broth, then poach tofu, greens and one seasonal fish until it just turns tender.'
  },
  {
    id: 'yakimono',
    no: '06',
    name: 'Yakimono',
    en: 'Charcoal-Grilled Fish',
    season: 'Summer',
    craft: 'Hearth',
    technique: 'Hearth & Salt',
    hours: '3 hrs',
    seats: '6 seats',
    price: '¥22,000',
    image: 'courseYakimono',
    detail:
      'Salt the fish, dry the skin and roast it over white binchōtan until the scales blister. Learn the distance of a hand, the sound of a ready grill and the exact minute to turn.'
  },
  {
    id: 'takiawase',
    no: '07',
    name: 'Takiawase',
    en: 'Slow-Simmered Vegetables',
    season: 'Autumn',
    craft: 'Fermentation',
    technique: 'Simmer & Broth',
    hours: '3 hrs',
    seats: '8 seats',
    price: '¥18,500',
    image: 'courseTakiawase',
    detail:
      'Simmer radish, taro and autumn mushrooms in a dashi so clear it looks never cooked. Understand the drop-lid, the holding temperature and the patience behind a soft, seasoned centre.'
  },
  {
    id: 'futamono',
    no: '08',
    name: 'Futamono',
    en: 'Lidded Hotpot',
    season: 'Autumn',
    craft: 'Hearth',
    technique: 'Steam & Hearth',
    hours: '3.5 hrs',
    seats: '6 seats',
    price: '¥26,000',
    image: 'courseFutamono',
    detail:
      'Lay wagyu, tofu and seasonal vegetables into a clay donabe, seal the lid and steam over charcoal. Lift the lid at the table and finish the broth with ponzu and a raw egg.'
  },
  {
    id: 'gohan',
    no: '09',
    name: 'Gohan',
    en: 'Rice & Pickles',
    season: 'Autumn',
    craft: 'Fermentation',
    technique: 'Rice & Pickling',
    hours: '2.5 hrs',
    seats: '8 seats',
    price: '¥15,500',
    image: 'courseGohan',
    detail:
      'Wash, soak and char the rice in a clay pot; cure morning pickles with rice bran and salt; balance a bowl with seaweed and sesame. The quiet course that anchors the whole meal.'
  },
  {
    id: 'konomono',
    no: '10',
    name: 'Kō-no-mono',
    en: 'Pickling & Preservation',
    season: 'Winter',
    craft: 'Fermentation',
    technique: 'Pickling & Koji',
    hours: '3 hrs',
    seats: '8 seats',
    price: '¥17,000',
    image: 'courseKonomono',
    detail:
      'Build a nukadoko bran bed, pickle greens and citrus in vinegars and salt, and taste a year-old tsukemono from the studio cellar. Learn how winter sourness sharpens the next course.'
  },
  {
    id: 'mizumono',
    no: '11',
    name: 'Mizumono',
    en: 'Wagashi & Sweets',
    season: 'Winter',
    craft: 'Plating',
    technique: 'Plating & Sweets',
    hours: '2.5 hrs',
    seats: '8 seats',
    price: '¥18,000',
    image: 'courseMizumono',
    detail:
      'Shape a seasonal wagashi: red-bean paste, glutinous rice and a memory of frost. Learn the tea-house sweets that close a kaiseki meal and plate one against hand-thrown ceramic.'
  },
  {
    id: 'matcha',
    no: '12',
    name: 'Matcha',
    en: 'The Final Bowl',
    season: 'Winter',
    craft: 'Plating',
    technique: 'Whisk & Tea',
    hours: '2 hrs',
    seats: '8 seats',
    price: '¥14,500',
    image: 'courseMatcha',
    detail:
      'Sift and whisk ceremonial matcha into a fine foam. Bowl, season and silence: the last gesture of the counter, guided by the studio’s tea master.'
  }
];

export const CRAFTS_META = [
  { id: 'Hearth', label: 'Hearth', note: 'Binchōtan, oil & steam' },
  { id: 'Knife', label: 'Knife', note: 'Blade & butchery' },
  { id: 'Fermentation', label: 'Fermentation', note: 'Koji, dashi & pickles' },
  { id: 'Plating', label: 'Plating', note: 'Tray, sweet & tea' }
];

export const LEDGER = [
  {
    no: '01',
    title: 'Binchōtan & the hearth',
    meta: 'Wakayama · lit 04:30',
    summary: 'Kishu white charcoal is lit in the sunken hearth at 04:30 and burns clean for five hours at 800–900°C.',
    body:
      'We buy binchōtan by the case from Kishu and keep two hearths — the counter grill and the clay hearth oven. Embers are fed three times a service; the ash is sieved and returned to the garden. The hearth is never gas-assisted.',
    stats: [
      ['Fuel', 'Kishu binchōtan'],
      ['Radiant heat', '842°C'],
      ['Burn', '5 hours']
    ]
  },
  {
    no: '02',
    title: 'Dashi & the fermentation pantry',
    meta: 'Rausu kombu · 48-hour cold infusion',
    summary: 'Kombu from Rausu is steeped cold for 48 hours; the house koji has been fed daily since 1974.',
    body:
      'Two-year barrel-aged shoyu, katsuobushi from Makurazaki and rice koji cultured in the studio’s cedar room. Nothing in the pantry is bought pre-made — dashi, ponzu, pickles and miso are all rotated on a three-week calendar.',
    stats: [
      ['Cold infusion', '48 hrs'],
      ['Koji culture', 'since 1974'],
      ['Barrels', '11 cedar casks']
    ]
  },
  {
    no: '03',
    title: 'Kaiseki seasons',
    meta: '12 micro-seasons · rewritten every 14 days',
    summary: 'The nine-course menu is rewritten every fortnight to follow Kyoto’s twelve seasonal divisions.',
    body:
      'Cherry blossom gives way to young bamboo, then ayu, matsutake, lotus root and frost. Sixty-eight percent of the produce we serve comes from within forty kilometres of the counter. The menu is printed each morning on washi.',
    stats: [
      ['Menu cycle', 'every 14 days'],
      ['Local produce', '68%'],
      ['Courses', '9 per evening']
    ]
  },
  {
    no: '04',
    title: 'The counter & seating',
    meta: '12 seats · hinoki · two seatings',
    summary: 'A single L-shaped hinoki cypress counter seats twelve; there are two seatings each open evening.',
    body:
      'Seatings begin at 18:00 and 20:30, Tuesday to Saturday. The private counter room at the back seats six to twelve guests behind one sliding cedar door. No walk-ins: every seat is cooked for by name.',
    stats: [
      ['Counter', '12 seats'],
      ['Private room', '6–12 guests'],
      ['Seatings', '18:00 & 20:30']
    ]
  },
  {
    no: '05',
    title: 'Sourcing & growers',
    meta: '11 farms · 4 fishmongers',
    summary: 'Eleven partner farms, four fishmongers and one rice paddy in Kameoka supply the whole kitchen.',
    body:
      'Fish is bought whole each morning at the market and broken down in-house; rice comes from a single Kameoka family who has milled for the studio since 1981. We list the grower of every vegetable course on the menu.',
    stats: [
      ['Farms', '11 partners'],
      ['Fishmongers', '4'],
      ['Rice', 'Kameoka single-paddy']
    ]
  },
  {
    no: '06',
    title: 'Technique & apprenticeship',
    meta: '4-year apprenticeship · 3-month rotation',
    summary: 'Apprentices spend four years at the studio, rotating through knife, broth, grill and fermentation.',
    body:
      'Each apprentice sharpens every knife in the kitchen daily and keeps a written seasoning log. Eight former apprentices now run counters of their own across Kansai. Chef Kenji still tastes every dashi before service.',
    stats: [
      ['Apprenticeship', '4 years'],
      ['Rotation', '3 months per station'],
      ['Alumni counters', '8 in Kansai']
    ]
  },
  {
    no: '07',
    title: 'Vessels, waste & return',
    meta: 'Kiyomizu-yaki · 92% kitchen reuse',
    summary: 'Hand-thrown Kiyomizu-yaki and antique lacquer are paired with a 92% reuse kitchen.',
    body:
      'Every bowl is chosen for the dish it carries — a darker tenmoku for winter, a pale celadon for summer. Trim, bones and vegetable ends become stock and compost; used frying oil goes to soap; ceramics are repaired by a kintsugi studio two streets away.',
    stats: [
      ['Kitchen reuse', '92%'],
      ['Kiln', 'Kiyomizu-yaki, Kyoto'],
      ['Repair', 'Kintsugi, local']
    ]
  }
];

export const FAQ = [
  {
    q: 'What does a seat at the counter include?',
    a: 'A nine-course seasonal kaiseki menu cooked and served in front of you over the binchōtan hearth, a welcome bowl of house-pressed tea and the final matcha. The seat is ¥28,000 per guest; sake, shochu and tea pairings are offered separately on the evening.'
  },
  {
    q: 'Can you accommodate allergies or a vegetarian menu?',
    a: 'Yes. Tell us in the booking notes at least 72 hours before your visit. We rewrite the nine courses around a vegetarian or pescatarian menu without losing the dashi and koji base, and flag nuts, shellfish, gluten and alcohol in the kitchen sheet.'
  },
  {
    q: 'How does the private counter room work?',
    a: 'The cedar room behind the main counter seats six to twelve guests with its own chef and hearth. It is offered as a single booking from ¥168,000 (six guests, nine courses) — choose six guests in the reservation form or write to hello@emberkaiseki.studio.'
  },
  {
    q: 'What is the cancellation policy?',
    a: 'Bookings may be changed or cancelled up to seven days before the seating without charge. Inside seven days the seat is non-refundable, but you are welcome to send another guest in your place — just let us know their name and allergies by noon on the day.'
  },
  {
    q: 'Do you offer sake or tea pairings?',
    a: 'A five-pour Kyoto sake pairing is ¥9,500 and a non-alcoholic tea and koji pairing is ¥6,500. Both are poured to follow the menu’s season; you can add either on arrival at the counter.'
  },
  {
    q: 'Where are you, and is the counter accessible?',
    a: 'Ember & Kaiseki sits on Sanjō-dōri in Nakagyō-ku, Kyoto, a six-minute walk from Nijō-Kiyamachi. The front counter has step-free entry and two removable counter stools; the private room is reached by one low step. Children over ten are welcome.'
  }
];

export const LIGHTING_PRESETS = [
  {
    id: 'firelight',
    name: 'Firelight',
    meta: 'Low key · ember underglow',
    temp: '2400K',
    key: '18%',
    rim: '0%'
  },
  {
    id: 'chiaroscuro',
    name: 'Chiaroscuro',
    meta: 'Hard key · 55% shadow',
    temp: '3200K',
    key: '74%',
    rim: '4%'
  },
  {
    id: 'rim',
    name: 'Celadon Rim',
    meta: 'Teal rim · dark body',
    temp: '5600K',
    key: '12%',
    rim: '66%'
  },
  {
    id: 'window',
    name: 'North Window',
    meta: 'Soft diffuse · low contrast',
    temp: '5200K',
    key: '46%',
    rim: '10%'
  }
];

export const LAB_DEFAULTS = {
  broth: { temp: 65, time: 120, ratio: 20 },
  koji: { temp: 32, humidity: 78, days: 3 },
  sear: { temp: 220, time: 90, moisture: 8 }
};

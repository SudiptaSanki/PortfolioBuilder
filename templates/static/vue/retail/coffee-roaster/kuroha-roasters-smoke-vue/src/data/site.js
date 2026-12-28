// Kuroha Roasters · 黒羽焙煎所 — every line of site copy and every image lives here,
// so a remix is a one-file edit. Written for the 2026-12-24 build: plain sentences,
// no em dashes, no middle-dot chains, no all-caps eyebrows, no aphorism closers.
import imgHouse from '../assets/img/roast-house.webp'
import imgEthiopia from '../assets/img/roast-ethiopia.webp'
import imgColombia from '../assets/img/roast-colombia.webp'
import imgKenya from '../assets/img/roast-kenya.webp'
import imgPanama from '../assets/img/roast-panama.webp'
import imgBrazil from '../assets/img/roast-brazil.webp'
import imgSourcing from '../assets/img/craft-sourcing.webp'
import imgRoasting from '../assets/img/craft-roasting.webp'
import imgBrewing from '../assets/img/craft-brewing.webp'
import imgStory from '../assets/img/story-roastery.webp'

export const BRAND = {
  name: 'Kuroha',
  full: 'Kuroha Roasters',
  jp: '黒羽焙煎所',
  headline: 'Roasted small, poured hot',
  address: ['11 Wattle Lane', 'Fitzroy VIC 3065, Melbourne'],
  phone: '(03) 5550 0182',
  email: 'bar@kuroha.example',
  bookings: 'bookings@kuroha.example',
  since: 2018,
  timezone: 'Australia/Melbourne',
}

export const NAV = [
  { label: 'Roasts', href: '#roasts' },
  { label: 'Craft', href: '#craft' },
  { label: 'Story', href: '#story' },
  { label: 'Visit', href: '#visit' },
]

export const DRAWER_JP = ['豆', '焙', '物語', '店']

// Six coffees for the hover-expanding roast accordion.
export const ROASTS = [
  {
    id: 'house',
    name: 'No. 1 House Blend',
    note: 'House espresso',
    price: 19,
    bag: '250g',
    photo: imgHouse,
    alt: 'A glossy cup of espresso with tiger-striped crema resting on a bed of roasted coffee beans.',
    desc: 'Colombia and Ethiopia in a 70/30 split, roasted to a soft medium so it pulls sweet and holds its own in milk. We taste every batch the morning after it is roasted.',
    tasting: 'Brown sugar, toasted almond, a clean cocoa finish.',
    meta: [
      ['Origin', 'Colombia and Ethiopia'],
      ['Process', 'Washed and natural'],
      ['Elevation', '1,500 to 1,950 m'],
    ],
  },
  {
    id: 'ethiopia',
    name: 'Ethiopia Guji',
    note: 'Stone fruit and jasmine',
    price: 24,
    bag: '250g',
    photo: imgEthiopia,
    alt: 'A pour-over dripper on a glass carafe, bloomed coffee grounds glistening in warm light.',
    desc: 'Smallholder lots from the Guji highlands, dried whole on raised beds for twenty-one days. Light and floral, and at its best as a slow filter.',
    tasting: 'White peach, jasmine, a syrupy stone-fruit finish.',
    meta: [
      ['Origin', 'Guji Zone, Ethiopia'],
      ['Process', 'Natural, 21 days on raised beds'],
      ['Elevation', '1,950 to 2,100 m'],
    ],
  },
  {
    id: 'colombia',
    name: 'Colombia Huila',
    note: 'Caramel and red apple',
    price: 21,
    bag: '250g',
    photo: imgColombia,
    alt: 'Roasted coffee beans spilling from a hessian sack across a dark timber bench, with a metal scoop resting on top.',
    desc: 'Washed on small farms around Pitalito, then roasted to a gentle medium. Sweet enough for espresso and easy as a morning filter.',
    tasting: 'Caramel, red apple, a soft milk-chocolate finish.',
    meta: [
      ['Origin', 'Huila, Colombia'],
      ['Process', 'Washed, 18-hour ferment'],
      ['Elevation', '1,700 to 1,850 m'],
    ],
  },
  {
    id: 'kenya',
    name: 'Kenya Nyeri',
    note: 'Blackcurrant and cane sugar',
    price: 25,
    bag: '250g',
    photo: imgKenya,
    alt: 'A tall glass of dark cold brew over ice on a pale counter, with soft morning light behind it.',
    desc: 'Double-washed SL28 from a washing station on the slopes of Mount Kenya. Bright and dark-fruited, and it makes a cold brew we struggle to keep in the fridge.',
    tasting: 'Blackcurrant, grapefruit peel, a cane-sugar finish.',
    meta: [
      ['Origin', 'Nyeri County, Kenya'],
      ['Process', 'Double washed, sun-dried'],
      ['Elevation', '1,750 to 1,900 m'],
    ],
  },
  {
    id: 'panama',
    name: 'Panama Boquete',
    note: 'Bergamot and honey',
    price: 28,
    bag: '250g',
    photo: imgPanama,
    alt: 'A glass pour-over dripper sitting on a dark mug beside a sunlit window.',
    desc: 'A small Geisha lot from the hills above Boquete, picked ripe and washed the same evening. We roast it light and brew it slowly.',
    tasting: 'Bergamot, white honey, a long tea-like finish.',
    meta: [
      ['Origin', 'Boquete, Panama'],
      ['Process', 'Washed, hand-picked'],
      ['Elevation', '1,600 to 1,800 m'],
    ],
  },
  {
    id: 'brazil',
    name: 'Brazil Cerrado, raw',
    note: 'For home roasters',
    price: 16,
    bag: '1 kg',
    photo: imgBrazil,
    alt: 'A close-up of raw green coffee beans, pale and unroasted, filling the frame.',
    desc: 'Unroasted Cerrado beans in a one-kilo bag, natural process and patio-dried. A forgiving bean for a first run in a pan or a small drum.',
    tasting: 'Toasted hazelnut, brown sugar, low acidity once roasted.',
    meta: [
      ['Origin', 'Cerrado Mineiro, Brazil'],
      ['Process', 'Natural, patio-dried'],
      ['Elevation', '1,000 to 1,200 m'],
    ],
  },
]

export const ROASTS_FOOTNOTE =
  'We roast every Tuesday and Friday in 12 kg batches. Bags are ground to order, or leave a note and we will pack them whole. Local delivery in Fitzroy is free over $40.'

// Three 3D flip craft cards.
export const PILLARS = [
  {
    id: 'sourcing',
    jp: '仕入',
    title: 'Sourcing',
    icon: 'sprout',
    lead: 'We buy small lots direct from twelve farms.',
    body: 'Twelve producing partners across Ethiopia, Colombia, Kenya and Brazil. We pay above the Fairtrade floor, return to the same lots each harvest, and visit at least four origins a year.',
    photo: imgSourcing,
    alt: 'Raw green coffee beans piled in a hessian sack, lit from the side.',
    specs: [
      ['Partners', '12 farms'],
      ['Altitude', '1,000 to 2,100 m'],
      ['Buy', 'Direct, harvest lot'],
    ],
  },
  {
    id: 'roasting',
    jp: '焙煎',
    title: 'Roasting',
    icon: 'flame',
    lead: 'Every batch is logged to the second.',
    body: 'A 12 kg drum runs on Tuesday and Friday mornings. Each batch is followed on the probe, cupped the next day, and tasted again by the whole bar before it reaches the shelf.',
    photo: imgRoasting,
    alt: 'A hand turning coffee beans over a small roaster drum while warm smoke curls up into the dark.',
    specs: [
      ['Batch', '12 kg'],
      ['Charge', '198 °C'],
      ['First crack', '9 to 11 min'],
    ],
  },
  {
    id: 'brewing',
    jp: '抽出',
    title: 'Brewing',
    icon: 'coffee',
    lead: 'One recipe, dialled in every morning.',
    body: 'Espresso is pulled at one to two in 28 seconds. Filter sits at 60 grams per litre across three pours. We move the grind twice a day as the weather shifts.',
    photo: imgBrewing,
    alt: 'A bottomless portafilter pulling a stream of espresso into a glass on a polished steel bar.',
    specs: [
      ['Espresso', '1:2 in 28 s'],
      ['Filter', '60 g / L'],
      ['Water', '92 to 94 °C'],
    ],
  },
]

export const STORY = {
  title: 'From a single drum in Fitzroy',
  paragraphs: [
    'Kuroha began in 2018 with a secondhand 5 kg roaster in a Collingwood garage and one rule from Aiko Kuroha: buy less, buy better, and roast it in the week it is sold.',
    'The roastery moved to Wattle Lane in 2021. The drum now holds 12 kg, the bar has nine seats, and every bag is still dated by hand the morning it is packed.',
  ],
  statement: 'Roasted on Tuesday, in your cup by Friday',
  figureCaption: 'The roastery bar on a Tuesday morning, first batch cooling.',
  figureAlt: 'A green roasting machine beside a timber bar and pendant lights in a warm cafe, with a guest seated at the far end.',
}

export const NOTES = [
  {
    quote: 'I keep coming back for the Guji pour-over. It tastes like the peach tea my grandmother made in summer.',
    who: 'Hannah W.',
    since: 'Regular since 2022',
  },
  {
    quote: 'The tasting flight is the best twenty minutes you can spend in Fitzroy on a Saturday.',
    who: 'Tariq A.',
    since: 'Lives around the corner',
  },
  {
    quote: 'I buy the house blend for the office machine and nobody has complained once.',
    who: 'Lucy M.',
    since: 'Fitzroy North',
  },
]

// Daily hours, 24h for easy maths. All seven days, one row each.
export const HOURS = [
  { day: 'Monday', open: '07:00', close: '16:00' },
  { day: 'Tuesday', open: '07:00', close: '16:00' },
  { day: 'Wednesday', open: '07:00', close: '16:00' },
  { day: 'Thursday', open: '07:00', close: '16:00' },
  { day: 'Friday', open: '07:00', close: '16:00' },
  { day: 'Saturday', open: '08:00', close: '17:00' },
  { day: 'Sunday', open: '08:00', close: '15:00' },
]

export const BOOKING_TIMES = ['10:00', '11:30', '13:00', '14:30']
export const BOOKING_PARTIES = ['1', '2', '3', '4', '5', '6']

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function mins(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

function clock(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'pm' : 'am'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return m === 0 ? `${h12}${suffix}` : `${h12}:${String(m).padStart(2, '0')}${suffix}`
}

// Live Open / Closed note computed in the roastery's Melbourne timezone.
// Returns { open, weekday, dayName, text, state } and never throws.
export function getOpenStatus(now = new Date()) {
  let weekday = now.getDay()
  let hh = now.getHours()
  let mm = now.getMinutes()
  try {
    const parts = new Intl.DateTimeFormat('en-AU', {
      timeZone: BRAND.timezone,
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(now)
    const get = (t) => parts.find((p) => p.type === t)?.value
    const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
    if (get('weekday') in map) weekday = map[get('weekday')]
    hh = parseInt(get('hour'), 10)
    mm = parseInt(get('minute'), 10)
  } catch (err) {
    /* fall back to local clock */
  }
  const minsNow = hh * 60 + mm
  const today = HOURS.find((h) => DAY_NAMES.indexOf(h.day) === weekday) || HOURS[weekday]
  let open = false
  let text = ''
  if (today && minsNow >= mins(today.open) && minsNow < mins(today.close)) {
    open = true
    text = `Open now, until ${clock(today.close)}`
  } else if (today && minsNow < mins(today.open)) {
    text = `Closed, opens today at ${clock(today.open)}`
  } else {
    for (let step = 1; step <= 7; step += 1) {
      const idx = (weekday + step) % 7
      const next = HOURS.find((h) => DAY_NAMES.indexOf(h.day) === idx)
      if (next) {
        const when = step === 1 ? 'tomorrow' : next.day
        text = `Closed, opens ${when} at ${clock(next.open)}`
        break
      }
    }
  }
  return {
    open,
    weekday,
    dayName: DAY_NAMES[weekday],
    state: open ? 'open' : 'closed',
    text,
  }
}

export { clock }

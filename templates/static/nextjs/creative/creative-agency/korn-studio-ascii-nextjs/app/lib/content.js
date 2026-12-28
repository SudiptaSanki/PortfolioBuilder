// KORN STUDIO — all copy, projects, services and studio facts in one place.
// Everything here is original fiction written for this template.

export const SITE = {
  name: 'Korn Studio',
  wordmark: 'Korn',
  email: 'hello@korn.studio',
  cities: ['Copenhagen', 'Oslo'],
  founded: 2019,
  people: 11,
  stores: 38,
  tagline: 'A design and engineering studio building calm online stores for independent brands.',
  description:
    'Korn Studio is a Scandinavian design and engineering studio in Copenhagen and Oslo. We design and build calm, fast online stores for independent fashion, object and homeware brands.',
};

export const NAV = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

// ---------------------------------------------------------------------------
// Selected work — eight original brands (k001–k008)
// ---------------------------------------------------------------------------
export const PROJECTS = [
  {
    id: 'k001',
    name: 'Vik & Vind',
    sector: 'Knitwear',
    city: 'Oslo',
    year: '2026',
    tagline: 'A knitwear label rebuilt around one wool, three gauges and a calmer fitting room.',
    photoKey: 'vikvindKnit',
    detailKey: 'vikvindPortrait',
    alt: 'Three folded knit cardigans in cream, pale lilac and warm grey on a cool studio surface.',
    detailAlt: 'A model in a white ribbed knit sweater standing against a dark tiled wall.',
    scope:
      'Brand identity, art direction, storefront design and engineering for a family knitwear mill opening its first direct store after forty years of wholesale.',
    deliverables: [
      'Identity, wordmark and garment labels',
      'Type system and tone of voice',
      'Storefront design system',
      'Shopify Hydrogen storefront build',
      'Two-question size and fit guide',
    ],
    outcome:
      'The store launched in eleven weeks. The fitting room became a two-question guide instead of a size chart, and full-price orders overtook outlet sales in the first winter season.',
    quote: {
      text: 'They asked what we actually make before they drew anything. That changed the whole project.',
      by: 'Ingrid Vassbotn',
      role: 'Founder, Vik & Vind',
    },
  },
  {
    id: 'k002',
    name: 'Støbe',
    sector: 'Lighting & objects',
    city: 'Copenhagen',
    year: '2025',
    tagline: 'Cast aluminium lamps sold one at a time, without the showroom price tag.',
    photoKey: 'stobeLamp',
    detailKey: 'stobeDetail',
    alt: 'A polished chrome architect lamp on a slender arm, photographed against pale linen.',
    detailAlt: 'A monochrome table lamp with a patterned shade in a dark interior.',
    scope:
      'E-commerce strategy, photography direction, storefront design and build, plus a trade ordering portal for a small Copenhagen foundry.',
    deliverables: [
      'Catalogue naming and numbering',
      'Product page system',
      'Photography art direction',
      'Headless storefront on Next.js',
      'Trade ordering portal',
    ],
    outcome:
      'The foundry now sells directly in four currencies and handles trade orders in the same back office, retiring two spreadsheets and a phone line.',
    quote: {
      text: 'For the first time the shop looks like the objects do in our hands.',
      by: 'Mads Krog',
      role: 'Co-founder, Støbe',
    },
  },
  {
    id: 'k003',
    name: 'Opland',
    sector: 'Outerwear',
    city: 'Bergen',
    year: '2025',
    tagline: 'Rain-ready outerwear with a wardrobe that reads like a weather map.',
    photoKey: 'oplandCoat',
    detailKey: 'oplandDetail',
    alt: 'A model in a grey double-breasted wool coat standing on a Copenhagen street.',
    detailAlt: 'Black and white photograph of a model in an oversized coat against a concrete wall.',
    scope:
      'Brand refresh, editorial art direction, storefront engineering and a garment library that explains how each coat is built and repaired.',
    deliverables: [
      'Identity refresh and labelling',
      'Lookbook art direction',
      'Storefront build',
      'Layered sizing and weather guide',
      'Care and repair library',
    ],
    outcome:
      'Twenty-four outerwear styles now live in a single structured catalogue, and the care library became the most-read page in the first month.',
    quote: {
      text: 'Once people could see how a coat is cut, the returns emails went quiet.',
      by: 'Fride Hauge',
      role: 'Head of product, Opland',
    },
  },
  {
    id: 'k004',
    name: 'Lyng & Ler',
    sector: 'Ceramics',
    city: 'Aarhus',
    year: '2024',
    tagline: 'Thrown stoneware from a two-kiln studio, sold in glaze families rather than single pieces.',
    photoKey: 'lynglerCeramic',
    detailKey: 'lynglerDetail',
    alt: 'Overhead flat lay of ceramic bowls and plates in cream, black and pale green on grey.',
    detailAlt: 'A stack of white ceramic cups and small bowls catching soft daylight.',
    scope:
      'Identity, product taxonomy, storefront design and a kiln drop calendar for a two-person ceramics studio.',
    deliverables: [
      'Identity and potter’s mark',
      'Glaze taxonomy and naming',
      'Product page system',
      'Kiln drop calendar and early access',
      'Shopify storefront',
    ],
    outcome:
      'Each kiln drop now opens from a single page thirty minutes early for subscribers, and every piece lists its glaze, firing and maker before it is added to a cart.',
    quote: {
      text: 'They gave our glazes names we can finally say out loud.',
      by: 'Ane Lerbak',
      role: 'Potter, Lyng & Ler',
    },
  },
  {
    id: 'k005',
    name: 'Kvart',
    sector: 'Glassware',
    city: 'Copenhagen',
    year: '2026',
    tagline: 'Mouth-blown glassware for the table, catalogued around light and thickness.',
    photoKey: 'kvartGlass',
    detailKey: 'kvartDetail',
    alt: 'Still life of a glass bottle, wine glass and coupe on a dark reflective surface.',
    detailAlt: 'Clear drinking glasses casting elegant shadows on a pale tabletop.',
    scope:
      'Storefront design and engineering, product photography direction, an editorial series on glassmaking and a gift set flow.',
    deliverables: [
      'Storefront design',
      'Photography art direction',
      'Product and gift set pages',
      'Gift note at checkout',
      'Newsletter template',
    ],
    outcome:
      'Gift sets are assembled from any product page in one flow, and the new photographic library carries the catalogue without extra weight or clutter.',
    quote: {
      text: 'The shop finally catches the light the way the glass does.',
      by: 'Jonas Møller',
      role: 'Founder, Kvart',
    },
  },
  {
    id: 'k006',
    name: 'Søm Atelier',
    sector: 'Workwear',
    city: 'Oslo',
    year: '2024',
    tagline: 'Cut-and-sew workwear with repair built into every order.',
    photoKey: 'somDenim',
    detailKey: 'somDetail',
    alt: 'Hands cutting a length of indigo denim with shears on a pattern table.',
    detailAlt: 'A tailor working at a sewing machine in a sunlit workshop.',
    scope:
      'Brand identity, storefront engineering, a repair programme and a workshop film series for a six-person workwear atelier.',
    deliverables: [
      'Identity, woven labels and swing tags',
      'Storefront build',
      'Repair record and booking flow',
      'Size and fabric guide',
      'Workshop film series',
    ],
    outcome:
      'Every order now opens a repair record tied to its garment. The workshop series replaced paid advertising in the first year and still brings in most new visitors.',
    quote: {
      text: 'The site feels like our bench: quiet, heavy, in the right order.',
      by: 'Nils Bakken',
      role: 'Cut-master, Søm Atelier',
    },
  },
  {
    id: 'k007',
    name: 'Birkestuen',
    sector: 'Furniture & homeware',
    city: 'Copenhagen',
    year: '2025',
    tagline: 'Flat-packed oak furniture with the joinery explained before the price.',
    photoKey: 'birkestuenChair',
    detailKey: 'birkestuenDetail',
    alt: 'A pale beige upholstered chair against a white wall and grey floor.',
    detailAlt: 'A bright Scandinavian dining room with wooden chairs and a large window.',
    scope:
      'Art direction, storefront design, a material library and an assembly-first product page for a Copenhagen furniture workshop.',
    deliverables: [
      'Art direction and set styling',
      'Storefront design',
      'Material and finish library',
      'Assembly and care pages',
      'Shopify storefront build',
    ],
    outcome:
      'Assembly notes sit above the fold on every product page. Questions about missing parts and fixings fell away through the first two collections.',
    quote: {
      text: 'They understood that our customers care how something is joined, not just how it looks.',
      by: 'Sofie Damgaard',
      role: 'Founder, Birkestuen',
    },
  },
  {
    id: 'k008',
    name: 'Tofte Form',
    sector: 'Desk & paper objects',
    city: 'Oslo',
    year: '2026',
    tagline: 'Paper, brass and ink objects for people who still write things down.',
    photoKey: 'tofteStationery',
    detailKey: 'tofteDetail',
    alt: 'Flat lay of pens, a wooden stamp, scissors and paper offcuts on a blue-grey surface.',
    detailAlt: 'An open notebook beside a black pen on a plain white desk.',
    scope:
      'Identity system, packaging suite, storefront build, a refill subscription and a wholesale catalogue generated from shop data.',
    deliverables: [
      'Identity and packaging system',
      'Storefront build',
      'Refill subscription',
      'Wholesale catalogue',
      'Printed lookbook',
    ],
    outcome:
      'Refills arrive on a six-month rhythm, and the wholesale catalogue is generated from the same product data as the shop — one set of facts, three surfaces.',
    quote: {
      text: 'One system for the box, the book and the website. Nothing looks borrowed.',
      by: 'Live Aasen',
      role: 'Founder, Tofte Form',
    },
  },
];

// ---------------------------------------------------------------------------
// Services — six entries, expanded in place
// ---------------------------------------------------------------------------
export const SERVICES = [
  {
    id: 'brand',
    name: 'Brand & Identity',
    summary: 'Names, marks and type systems that survive contact with real products.',
    text: 'We start with a short workshop and a lot of looking: your archive, your shelf, your competitors. The result is a small identity system — wordmark, typefaces, colour, voice — documented so anyone on your team can use it without asking us.',
    includes: ['Positioning workshop', 'Wordmark and monogram', 'Type and colour system', 'Brand guidelines', 'Labels and packaging'],
    time: '4–6 weeks',
  },
  {
    id: 'design',
    name: 'Storefront Design',
    summary: 'Product pages, navigation and checkout drawn around how people decide.',
    text: 'We map the questions a buyer asks before they spend — fit, material, delivery, care — then design pages that answer them in order. Every layout is built on a small set of reusable patterns rather than one-off screens.',
    includes: ['UX and content architecture', 'Wireframes and UI design', 'Component library', 'Interactive prototype', 'Design handover'],
    time: '4–8 weeks',
  },
  {
    id: 'engineering',
    name: 'Storefront Engineering',
    summary: 'Shopify Hydrogen and Next.js stores that stay fast as catalogues grow.',
    text: 'Our engineers build in the same room as the designers. We ship headless storefronts with real performance budgets, clean content models and a handover pack, so your next developer does not have to reverse-engineer anything.',
    includes: ['Shopify Hydrogen or Next.js build', 'CMS and product modelling', 'Checkout and payments', 'Performance budget', 'Handover documentation'],
    time: '6–12 weeks',
  },
  {
    id: 'art',
    name: 'Art Direction',
    summary: 'Photography, still life and editorial direction that keeps a catalogue calm.',
    text: 'We direct shoots for garments, objects and interiors, write shot lists and edit every frame to a single standard. If you already have a photographer, we work alongside them; if not, we bring the people we trust.',
    includes: ['Photography direction', 'Shot lists and set styling', 'Lookbooks and campaign pages', 'Image library plan', 'Retouch guide'],
    time: '2–5 weeks',
  },
  {
    id: 'motion',
    name: 'Motion & Typography',
    summary: 'Type-led motion for launches, product stories and campaign pages.',
    text: 'Motion is used sparingly and only where it explains something. That can mean a kinetic wordmark for a launch, a page that reveals a product in two steps, or a live generative mark like the ASCII field at the top of this site.',
    includes: ['Kinetic typography', 'Launch films and loops', 'Page transitions', 'Micro-interactions', 'Generative and ASCII marks'],
    time: '2–4 weeks',
  },
  {
    id: 'care',
    name: 'Care & Growth',
    summary: 'Small, steady releases after launch: new drops, seasonal pages and performance work.',
    text: 'Most clients stay on a monthly window after launch. We plan one release a month — a new drop, a seasonal page, a checkout improvement — measure it, and keep the storefront tidy as your catalogue changes.',
    includes: ['Monthly release window', 'New drop and campaign pages', 'Checkout experiments', 'Performance and accessibility audits', 'Analytics review'],
    time: 'Monthly retainer',
  },
];

export const PRINCIPLES = [
  {
    title: 'Calm is a feature.',
    text: 'A storefront should feel like a well-lit room. We remove until only the useful parts remain — then make those parts very good.',
  },
  {
    title: 'Type is architecture.',
    text: 'Two typefaces, chosen carefully and given enough room to do the work. Headlines carry the brand; text carries the product.',
  },
  {
    title: 'Fewer pages, better made.',
    text: 'One product page that answers everything beats ten that circle it. We would rather ship eight strong pages than thirty weak ones.',
  },
  {
    title: 'Build for the next pair of hands.',
    text: 'Clear components, honest names and handover notes are part of the deliverable. Your team should not need us to change a price.',
  },
];

export const BUDGETS = ['€10k – 25k', '€25k – 50k', '€50k – 100k', '€100k+'];

export const STUDIOS = [
  { city: 'Copenhagen', address: 'Bredgade 24, 1260 København' },
  { city: 'Oslo', address: 'Rådhusgata 7, 0151 Oslo' },
];

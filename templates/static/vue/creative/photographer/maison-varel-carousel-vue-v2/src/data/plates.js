// Maison Varel — the eight plates of the carousel.
//
// Each record drives:
//   • the 3D carousel plate (format, aspect, image, object-position)
//   • the caption under the carousel
//   • the Index Ledger row, its discipline filter and the preview column
//   • the full-bleed Editorial Case Study Sheet
//
// Photography: all eight images are real, free-to-use Pexels photographs
// (Pexels license), downloaded at 1800 px and re-encoded to WebP locally.
// Photographer credits and source URLs are kept in `source`.
//
// To remix: replace the image imports in src/assets/photos and edit the copy
// fields below. Keep `format` set to 'landscape' (3:2) or 'portrait' (4:5) so
// the depth arc keeps its alternating rhythm.

import shadowLine from '../assets/photos/shadow-line.webp'
import vesselNo4 from '../assets/photos/vessel-no-4.webp'
import plasterFold from '../assets/photos/plaster-fold.webp'
import nineGlassSpheres from '../assets/photos/nine-glass-spheres.webp'
import concreteCorridor from '../assets/photos/concrete-corridor.webp'
import hallSeven from '../assets/photos/hall-seven.webp'
import prismAndTumbler from '../assets/photos/prism-and-tumbler.webp'
import loadPath from '../assets/photos/load-path.webp'

const LANDSCAPE = { format: 'landscape', aspect: '3 / 2', widthRatio: 1.5 }
const PORTRAIT = { format: 'portrait', aspect: '4 / 5', widthRatio: 0.8 }

export const PLATES = [
  {
    no: '01',
    slug: 'shadow-line',
    title: 'Shadow Line',
    ...LANDSCAPE,
    image: shadowLine,
    alt: 'A white spiral staircase throwing a long blue-grey shadow down a pale plastered wall',
    cardPosition: '50% 50%',
    heroPosition: '58% 56%',
    discipline: 'Architecture',
    group: 'architecture',
    client: 'Huis Verbeke',
    location: 'Antwerp',
    year: 2025,
    role: 'Photography & art direction',
    edition: 'Edition of 5 + 2 AP',
    print: '70 × 100 cm',
    summary: 'A spiral stair, photographed at the hour the landing turns to graphite.',
    lede:
      'Bram Verhoeven asked for one image of the stairwell in Huis Verbeke that did not show the stair. He wanted the weather it makes inside the house.',
    body: [
      'We spent three afternoons on the second-floor landing with a tripod and a light meter, waiting for the sun to clear the roof across the street. At twenty minutes to four the balustrade throws a column of shadow down the plaster that reads like a second staircase, drawn in blue-grey. The photograph is that minute.',
      'No lighting was added. The wall was left as the plasterer finished it, trowel marks and all, because a shadow needs a surface with a little doubt in it.',
    ],
    approach: [
      'One afternoon of scouting; one hour of waiting on the landing',
      'Sun and white plaster only, no artificial fill',
      'Colour kept close to the cool bias of the afternoon',
      'Ten frames made, one kept',
    ],
    credits: [
      { label: 'Architect', value: 'Bram Verhoeven' },
      { label: 'Commission', value: 'Huis Verbeke renovation, 2025' },
      { label: 'Print', value: '70 × 100 cm, pigment on cotton rag' },
    ],
    source: {
      photographer: 'Jan van der Wolf',
      url: 'https://www.pexels.com/photo/stairs-and-shadow-on-white-wall-20548064/',
    },
  },
  {
    no: '02',
    slug: 'vessel-no-4',
    title: 'Vessel No. 4',
    ...PORTRAIT,
    image: vesselNo4,
    alt: 'A hand-built ceramic vessel with a folded, uneven rim resting on a pale plaster surface',
    cardPosition: '50% 50%',
    heroPosition: '50% 58%',
    discipline: 'Sculpture, still life',
    group: 'still-life',
    client: 'Atelier Dormer',
    location: 'Ghent',
    year: 2024,
    role: 'Campaign still life & art direction',
    edition: 'Edition of 8',
    print: '50 × 62.5 cm',
    summary: "Lies Dormer's fourth fired vessel, set against plaster the same tone as its shadow.",
    lede:
      "The fourth piece in Lies Dormer's series is a hand-built stoneware form with an uneven, folded rim. It weighs a little over three kilos and holds one long shadow in its hollow.",
    body: [
      "We photographed the series in Dormer's studio in Ghent over two overcast mornings, using one north window and a sheet of grey plaster board. Nothing was retouched out of the frame. The wall behind the vessel is that same board, tilted until it caught the backlight.",
      'The fold in the rim had cracked in the kiln and Dormer had decided to keep it. It became the reason to choose this plate as the campaign image: the one flaw is where the light settles.',
    ],
    approach: [
      'North window only, no fill card, no reflector',
      'Plaster board backdrop, swept rather than painted',
      'One vessel per frame, no props',
      'Archival pigment print on uncoated cotton rag',
    ],
    credits: [
      { label: 'Ceramicist', value: 'Lies Dormer' },
      { label: 'Commission', value: 'Atelier Dormer fired series, 2024' },
      { label: 'Print', value: '50 × 62.5 cm, edition of 8' },
    ],
    source: {
      photographer: 'Onur Kaya',
      url: 'https://www.pexels.com/photo/handcrafted-ceramic-sculpture-with-organic-form-28486142/',
    },
  },
  {
    no: '03',
    slug: 'plaster-fold',
    title: 'Plaster Fold',
    ...LANDSCAPE,
    image: plasterFold,
    alt: 'Two pale white architectural planes meeting in a sharp fold with a wedge of shadow between them',
    cardPosition: '50% 50%',
    heroPosition: '50% 50%',
    discipline: 'Architecture',
    group: 'architecture',
    client: 'Bureau Van Dijk',
    location: 'Ghent',
    year: 2026,
    role: 'Commissioned series & art direction',
    edition: 'Edition of 5 + 2 AP',
    print: '70 × 100 cm',
    summary: 'Two roof planes meet at a seam, and the wall does the rest.',
    lede:
      'A close study of the stair head at Woning Van Dijk, where two white volumes fold into each other and the sun decides which one is real.',
    body: [
      'Architect Anke Van Dijk gave a short brief: make a photograph that explains the building without showing the building. The fold between the two volumes creates a wedge of darkness at noon that narrows to a line by four.',
      'We returned on three clear days to follow it. The keeper of the house, which is what she calls the only frame that shows both planes at equal weight, was made on the second day at ten past one.',
    ],
    approach: [
      'Three visits, one fixed viewpoint',
      'Available sun; the sky at the left edge left in',
      'No perspective correction in post',
      'Series of six plates for the housing monograph',
    ],
    credits: [
      { label: 'Architect', value: 'Anke Van Dijk, Bureau Van Dijk' },
      { label: 'Commission', value: 'Housing monograph series, 2026' },
      { label: 'Print', value: '70 × 100 cm, edition of 5 + 2 AP' },
    ],
    source: {
      photographer: 'Jan van der Wolf',
      url: 'https://www.pexels.com/photo/minimalist-architectural-shadow-play-wall-28449815/',
    },
  },
  {
    no: '04',
    slug: 'nine-glass-spheres',
    title: 'Nine Glass Spheres',
    ...PORTRAIT,
    image: nineGlassSpheres,
    alt: 'A loose cluster of clear glass spheres resting on a white tabletop, each casting a soft grey shadow',
    cardPosition: '55% 45%',
    heroPosition: '58% 48%',
    discipline: 'Still life',
    group: 'still-life',
    client: 'Glasblazerij Aerts',
    location: 'Antwerp',
    year: 2024,
    role: 'Product still life & art direction',
    edition: 'Edition of 8',
    print: '50 × 62.5 cm',
    summary: 'Nine weights of clear glass, and one window to say everything else.',
    lede:
      'Glasblazerij Aerts blew nine solid spheres in a single morning. Each catches the same window in a slightly different mood.',
    body: [
      'Product photography usually wants an object to look expensive. This collection is about weight and clarity, so we put the spheres on a white table at the edge of a south window and let the shadows do the describing.',
      'The cluster is how they landed when we rolled them out of the crate. We moved two, then put them back. The catalogue used this frame across the cover and the opening spread.',
    ],
    approach: [
      'Daylight from a single south window, no reflector',
      'Objects arranged by hand and left slightly off-grid',
      'Shadow detail held open in the highlights',
      'Catalogue cover and six interior plates',
    ],
    credits: [
      { label: 'Glassblower', value: 'Glasblazerij Aerts' },
      { label: 'Commission', value: 'Collection catalogue, 2024' },
      { label: 'Print', value: '50 × 62.5 cm, edition of 8' },
    ],
    source: {
      photographer: 'Jill Burrow',
      url: 'https://www.pexels.com/photo/small-fragile-glass-balls-with-shadows-on-white-table-in-daylight-6387850/',
    },
  },
  {
    no: '05',
    slug: 'concrete-corridor',
    title: 'Concrete Corridor',
    ...LANDSCAPE,
    image: concreteCorridor,
    alt: 'A quiet concrete stairwell with a pale landing, a steel handrail and one fluorescent tube overhead',
    cardPosition: '50% 50%',
    heroPosition: '50% 55%',
    discipline: 'Architecture, reportage',
    group: 'architecture',
    client: 'Bureau Noord',
    location: 'Rotterdam',
    year: 2022,
    role: 'Photography',
    edition: 'Edition of 5 + 2 AP',
    print: '70 × 100 cm',
    summary: 'The back stair of a converted port depot, photographed before anyone arrived.',
    lede:
      'Bureau Noord turned a 1950s harbour depot in Rotterdam into workshops. The back stair is the only room they asked me not to make beautiful.',
    body: [
      "I arrived at six on a Sunday morning with the caretaker's key. The concrete was still cold from the night. One fluorescent tube over the landing had been left on, and the daylight through the high window did the rest.",
      'I waited for the line of light to reach the handrail, made eleven frames, and left before the first of the tenants came in to open their studios. The photograph opens the conversion monograph.',
    ],
    approach: [
      'Available light, one fluorescent tube left on',
      '35 mm, handheld at f/4',
      'No people, no tidying',
      'Colour graded toward the grey-green of the concrete',
    ],
    credits: [
      { label: 'Architect', value: 'Bureau Noord' },
      { label: 'Commission', value: 'Port depot conversion monograph, 2022' },
      { label: 'Print', value: '70 × 100 cm, edition of 5 + 2 AP' },
    ],
    source: {
      photographer: 'Jakub Zerdzicki',
      url: 'https://www.pexels.com/photo/minimalist-industrial-stairwell-interior-design-33335187/',
    },
  },
  {
    no: '06',
    slug: 'hall-seven',
    title: 'Hall Seven',
    ...PORTRAIT,
    image: hallSeven,
    alt: 'A working production hall with a long row of orange steel columns receding under a white roof',
    cardPosition: '50% 42%',
    heroPosition: '50% 45%',
    discipline: 'Industry',
    group: 'industry',
    client: 'Metaalwerken Vos',
    location: 'Genk',
    year: 2023,
    role: 'Reportage & art direction',
    edition: 'Report essay, 8 pages',
    print: 'Offset, 230 × 300 mm',
    summary: 'The orange colonnade of a working production hall, kept exactly as the floor manager sees it.',
    lede:
      'Metaalwerken Vos has run Hall Seven in Genk since 1974. For their annual report they asked for the factory as it is on a Tuesday.',
    body: [
      'Factories photograph badly when you clean them. The orange steel columns are the only saturated colour on the floor, and they repeat every eleven metres as far as the far wall.',
      'We walked the hall at shift change, kept the machines running, and shot straight down the aisle. The floor manager said it looked like the hall, which is the best review an industrial photograph can get.',
    ],
    approach: [
      'Shot at shift change with production running',
      'One lens, 50 mm, available light',
      'Orange left exactly as painted, no grade push',
      'Eight-page report essay, printed offset',
    ],
    credits: [
      { label: 'Client', value: 'Metaalwerken Vos' },
      { label: 'Commission', value: 'Annual report essay, 2023' },
      { label: 'Location', value: 'Hall Seven, Genk' },
    ],
    source: {
      photographer: 'Alex Urezkov',
      url: 'https://www.pexels.com/photo/orange-colonnade-of-the-production-hall-structure-12951627/',
    },
  },
  {
    no: '07',
    slug: 'prism-and-tumbler',
    title: 'Prism & Tumbler',
    ...LANDSCAPE,
    image: prismAndTumbler,
    alt: 'A glass tumbler, a clear prism and a small striped block casting layered shadows on pale paper',
    cardPosition: '50% 50%',
    heroPosition: '50% 50%',
    discipline: 'Still life, editorial',
    group: 'still-life',
    client: 'Uitgeverij Hal',
    location: 'Antwerp',
    year: 2023,
    role: 'Cover image & interior plates',
    edition: 'Book cover + 5 plates',
    print: 'Offset, 140 × 210 mm',
    summary: 'A tumbler, a glass block, and an afternoon spent moving the table two centimetres at a time.',
    lede:
      'Uitgeverij Hal asked for a cover image for a book of essays about light. The brief allowed one glass, one block, and no sky.',
    body: [
      "The setup lived on a card table by a west window for a week. What looks like a single refraction is four exposures: the glass block splits the window, and the tumbler bends the block's shadow back toward the middle.",
      'We chose the frame where both shadows agree. The publisher ran it on uncoated stock and sent back a proof with the ink reduced by four percent. They were right.',
    ],
    approach: [
      'Single west window; card table raised on blocks',
      'No compositing, refractions straight from glass',
      'Warm-cool split kept quiet in the grade',
      'Book cover and five interior plates',
    ],
    credits: [
      { label: 'Publisher', value: 'Uitgeverij Hal' },
      { label: 'Commission', value: 'Cover and interior plates, 2023' },
      { label: 'Print', value: 'Offset, 140 × 210 mm' },
    ],
    source: {
      photographer: 'Mr Dr3igeteilt',
      url: 'https://www.pexels.com/photo/artistic-still-life-with-glass-and-prism-shadows-36166392/',
    },
  },
  {
    no: '08',
    slug: 'load-path',
    title: 'Load Path',
    ...PORTRAIT,
    image: loadPath,
    alt: 'A network of black steel roof trusses and cables crossing a flat white sky in a precise pattern',
    cardPosition: '50% 46%',
    heroPosition: '50% 46%',
    discipline: 'Industry, structure',
    group: 'industry',
    client: 'Studiebureau Verhaeghe',
    location: 'Antwerp',
    year: 2026,
    role: 'Photography & art direction',
    edition: 'Edition of 5 + 2 AP',
    print: '70 × 100 cm',
    summary: 'A steel roof truss reduced to its own drawing.',
    lede:
      'Structural engineers Studiebureau Verhaeghe wanted a cover that made a load path feel visible. We pointed a long lens at the new sports hall roof and let the trusses do the drawing.',
    body: [
      'The roof is a series of warren trusses spanning forty metres. From below, against a flat white sky, the members overlap into something close to a diagram that has been scratched out and redrawn.',
      'We shot at the moment the cloud cover went even, which gave the steel its black line and took the sky out of the picture. The engineers asked for the negative, too. It became the opening plate of the book.',
    ],
    approach: [
      '300 mm lens from ground level',
      'Flat white sky used as the paper',
      'Contrast established in camera, not in post',
      'Cover and eleven chapter openers',
    ],
    credits: [
      { label: 'Client', value: 'Studiebureau Verhaeghe' },
      { label: 'Commission', value: 'Practice monograph, 2026' },
      { label: 'Print', value: '70 × 100 cm, edition of 5 + 2 AP' },
    ],
    source: {
      photographer: 'David Underland',
      url: 'https://www.pexels.com/photo/intricate-black-and-white-steel-structure-pattern-33910942/',
    },
  },
]

export const PLATE_GROUPS = [
  { id: 'all', label: 'All' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'still-life', label: 'Still Life' },
  { id: 'industry', label: 'Industry' },
]

export const PLATE_COUNT = PLATES.length

export function platesInGroup(group) {
  if (!group || group === 'all') return PLATES
  return PLATES.filter((p) => p.group === group)
}

export function plateBySlug(slug) {
  return PLATES.find((p) => p.slug === slug) || null
}

export function plateIndexBySlug(slug) {
  return PLATES.findIndex((p) => p.slug === slug)
}

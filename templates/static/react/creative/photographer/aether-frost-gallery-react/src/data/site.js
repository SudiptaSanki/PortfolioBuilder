// Aether & Frost — all editorial copy and plate metadata live here.
// Plate titles, locations and camera notes are original fiction written for this
// template; the six photographs themselves are real Pexels images (see PHOTOS in
// ./photos.js and the attribution table in README.md).

export const BRAND = {
  name: 'Aether & Frost',
  title: 'Winter Light',
  email: 'studio@aetherandfrost.studio',
  years: '2024 / 2026'
};

export const NAV = [
  { id: 'winter-light', no: '01', label: 'Winter Light' },
  { id: 'series', no: '02', label: 'Selected Series' },
  { id: 'exhibitions', no: '03', label: 'Exhibitions & Prints' },
  { id: 'about', no: '04', label: 'About' }
];

export const PLATES = [
  {
    id: 'blue-hour',
    no: '01',
    title: 'Blue Hour, Lake Sils',
    location: 'Engadin, Switzerland',
    year: '2024',
    photo: 'blue-hour',
    aspect: 1.5,
    alt: 'Snow-covered mountains reflected in a calm alpine lake under a deep blue twilight sky.',
    camera: 'Hasselblad X2D 100C',
    lens: '55 mm',
    exposure: 'f/8 · 1/125 s · ISO 64',
    note: 'Forty minutes after sunset the lake went flat and the far ridge turned the colour of slate. I made three frames. The wind came back on the fourth.',
    edition: 'Edition of 12 + 2 AP · Archival pigment print · 60 × 90 cm',
    sizes: ['30 × 45 cm', '60 × 90 cm', '90 × 135 cm'],
    mood: { bg: '#142636', blob1: '#24465F', blob2: '#0F2426' },
    layout: { x: 0.11, y: 0.015, rot: -0.012 }
  },
  {
    id: 'crown-snow',
    no: '02',
    title: 'Crown Snow, Kuusamo',
    location: 'Northern Ostrobothnia, Finland',
    year: '2025',
    photo: 'crown-snow',
    aspect: 0.6667,
    alt: 'Snow-laden spruce trees standing under a soft violet dusk sky.',
    camera: 'Fujifilm GFX 100 II',
    lens: '110 mm',
    exposure: 'f/4 · 1/250 s · ISO 125',
    note: 'Heavy snow had bent every spruce into a hood. At dusk the sky held a strip of violet long enough for one exposure.',
    edition: 'Edition of 12 + 2 AP · Archival pigment print · 45 × 68 cm',
    sizes: ['30 × 45 cm', '45 × 68 cm', '60 × 90 cm'],
    mood: { bg: '#1A1728', blob1: '#3A3159', blob2: '#142636' },
    layout: { x: -0.10, y: 0.01, rot: 0.014 }
  },
  {
    id: 'first-light',
    no: '03',
    title: 'First Light, Mayrhofen',
    location: 'Tirol, Austria',
    year: '2025',
    photo: 'first-light',
    aspect: 0.6667,
    alt: 'A single alpine summit catching the first sun above a blue shadowed valley and forest.',
    camera: 'Hasselblad X2D 100C',
    lens: '90 mm',
    exposure: 'f/8 · 1/500 s · ISO 64',
    note: 'The summit takes the first sun while the valley stays blue, sometimes for a full hour. I waited on the slope for the shadow line to reach the lower trees.',
    edition: 'Edition of 12 + 2 AP · Archival pigment print · 45 × 68 cm',
    sizes: ['30 × 45 cm', '45 × 68 cm', '60 × 90 cm'],
    mood: { bg: '#111626', blob1: '#223A55', blob2: '#1A1728' },
    layout: { x: 0.09, y: -0.012, rot: -0.016 }
  },
  {
    id: 'frost-line',
    no: '04',
    title: 'Frost Line, Syöte',
    location: 'Lapland, Finland',
    year: '2024',
    photo: 'frost-line',
    aspect: 1.5,
    alt: 'Rime-covered pines and snow-laden branches in a clearing under a clear twilight sky.',
    camera: 'Phase One XF IQ4',
    lens: '80 mm',
    exposure: 'f/9 · 1/160 s · ISO 100',
    note: 'Rime had grown on every branch overnight. By ten the sun touched the tops of the pines and the clearing looked lit from below.',
    edition: 'Edition of 12 + 2 AP · Archival pigment print · 60 × 90 cm',
    sizes: ['30 × 45 cm', '60 × 90 cm', '90 × 135 cm'],
    mood: { bg: '#0F2426', blob1: '#1B4247', blob2: '#142636' },
    layout: { x: -0.08, y: 0.014, rot: 0.012 }
  },
  {
    id: 'long-road',
    no: '05',
    title: 'The Long Road',
    location: 'Hardangervidda, Norway',
    year: '2026',
    photo: 'long-road',
    aspect: 1.7775,
    alt: 'A snow-covered road curving along a frozen lake toward distant mountains under a pale sky.',
    camera: 'Hasselblad X2D 100C',
    lens: '38 mm',
    exposure: 'f/11 · 1/320 s · ISO 64',
    note: 'The road runs along the ice for eight kilometres before it bends toward the plateau. I stood on the shoulder until the wind dropped and the snow lifted from the lake.',
    edition: 'Edition of 12 + 2 AP · Archival pigment print · 50 × 90 cm',
    sizes: ['33 × 60 cm', '50 × 90 cm', '75 × 135 cm'],
    mood: { bg: '#122333', blob1: '#23415C', blob2: '#0F2426' },
    layout: { x: 0.07, y: 0.008, rot: -0.010 }
  },
  {
    id: 'after-snow',
    no: '06',
    title: 'After Snow, Tromsø',
    location: 'Tromsø, Norway',
    year: '2026',
    photo: 'after-snow',
    aspect: 1.5,
    alt: 'A small red cabin and wooden fence below a snow-covered mountain in Tromsø after fresh snowfall.',
    camera: 'Fujifilm GFX 100 II',
    lens: '63 mm',
    exposure: 'f/5.6 · 1/200 s · ISO 100',
    note: 'The cabin had been without power since morning. Snow sat on the roof and the fence rails in one unbroken line, and the mountain behind disappeared into cloud.',
    edition: 'Edition of 12 + 2 AP · Archival pigment print · 60 × 90 cm',
    sizes: ['30 × 45 cm', '60 × 90 cm', '90 × 135 cm'],
    mood: { bg: '#121826', blob1: '#1E2D44', blob2: '#1A1728' },
    layout: { x: -0.07, y: -0.01, rot: 0.014 }
  }
];

export const SERIES = {
  eyebrow: 'Selected Series',
  title: 'Six photographs from the long winter.',
  lede:
    'Every frame is printed in an edition of twelve, proofed and signed by hand. Select a photograph to read its notes, location and edition.'
};

export const EXHIBITIONS = [
  {
    year: '2026',
    title: 'Winter Light',
    venue: 'Galerie Nord, Oslo',
    kind: 'Solo exhibition',
    dates: '21 Nov 2026 to 17 Jan 2027'
  },
  {
    year: '2025',
    title: 'Crown Snow',
    venue: 'Kunsthall Arctic, Tromsø',
    kind: 'Two-person exhibition',
    dates: '8 Feb to 30 Mar 2025'
  },
  {
    year: '2025',
    title: 'Frost Line',
    venue: 'Printed Matter Fair, Basel',
    kind: 'Portfolio launch',
    dates: '13 to 15 Jun 2025'
  },
  {
    year: '2024',
    title: 'Blue Hour',
    venue: 'Fotografie Forum, Frankfurt',
    kind: 'Group exhibition',
    dates: '3 Oct to 24 Nov 2024'
  },
  {
    year: '2024',
    title: 'Editions, Winter',
    venue: 'Kunstdruck, Zürich',
    kind: 'Print room',
    dates: '12 Dec 2024 to 9 Feb 2025'
  }
];

export const PRINTS = {
  eyebrow: 'Editions',
  note:
    'All six photographs are available as archival pigment prints on cotton rag, in editions of twelve with two artist proofs. Three sizes: 30 × 45 cm, 60 × 90 cm and 90 × 135 cm. Worldwide shipping is quoted with each inquiry.',
  cta: 'Inquire about a print'
};

export const ABOUT = {
  eyebrow: 'About',
  title: 'Working in winter light.',
  paragraphs: [
    'I photograph winter light between November and March, mostly in the Alps and the far north of Scandinavia. I work with a medium-format camera on a tripod, and most of the frames here were made in the first hour after sunrise, before the wind picks up.',
    'The prints are made in a small atelier in Oslo. Each one is proofed by hand, signed on the verso and numbered inside an edition of twelve.',
    'For commissions, exhibition loans or press, write to studio@aetherandfrost.studio.'
  ],
  facts: [
    ['Based', 'Oslo, Norway'],
    ['Working', 'Alps and northern Scandinavia'],
    ['Print sizes', '30 × 45, 60 × 90, 90 × 135 cm'],
    ['Editions', '12 + 2 artist proofs']
  ],
  italic: 'All photographs were made on medium format between 2024 and 2026.'
};

export const INQUIRY_SIZES = ['30 × 45 cm', '60 × 90 cm', '90 × 135 cm', 'Not sure yet'];

export const FORM_COPY = {
  title: 'Ask about a print',
  lede: 'Tell me which photograph you have in mind and where it is going. I answer within two working days.',
  errors: {
    name: 'Please tell me your name.',
    emailRequired: 'An email address lets me reply.',
    emailInvalid: 'That email does not look right. Please check it.',
    print: 'Choose a photograph, or pick Not sure yet.'
  }
};

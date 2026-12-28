/* --------------------------------------------------------------------------
   Sora Kurosawa · Score Portfolio — single content source.
   All eight projects, titles, copy and credits are 100% original.
   Every photograph is a real, licence-free Pexels image pinned with &fm=jpg
   (Pexels serves AVIF to Chrome unless fm=jpg is forced).
   Each project carries four verified photographs: the cover that rests on the
   middle staff line, plus three that pop out above and below on hover.
   -------------------------------------------------------------------------- */

export const photo = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const STUDIO = {
  name: 'Sora Kurosawa',
  short: 'SK',
  role: 'Visual & Sound Designer',
  origin: 'Kyoto',
  email: 'hello@sorakurosawa.studio',
  location: 'Kyoto · Working worldwide',
  availability: 'Booking select commissions — Spring 2026',
  disciplines: ['Identity', 'Editorial', 'Motion', 'Sound', 'Installation'],
  bio: [
    'Sora Kurosawa is a visual and sound designer composing identities, interfaces and listening rooms from Kyoto.',
    'Each project begins as a score — a fixed set of notes, tempos and silences that carries a brand across screens, rooms and speakers.',
    'Sora works with independent labels, publishers and studios that treat restraint as a form of volume.'
  ],
  links: [
    { label: 'INSTAGRAM', href: 'https://www.instagram.com/' },
    { label: 'BEHANCE', href: 'https://www.behance.net/' },
    { label: 'EMAIL', href: 'mailto:hello@sorakurosawa.studio' }
  ]
};

export const PROJECTS = [
  {
    no: '01',
    slug: 'vespera-synth',
    title: 'Vespera Synth',
    discipline: 'Sound Identity · Product',
    client: 'Vespera Instruments',
    year: '2025',
    accent: '#3A46FF',
    chord: 'Dmaj9',
    bpm: 72,
    box: { w: 0.6, h: 0.4 },
    brief:
      'A hardware synth identity tuned like an instrument — knobs, keys and a waveform language cut in cobalt and ink.',
    credit: '2025 · Sound identity & product design · Vespera Instruments',
    gallery: [
      { id: 15396453, alt: 'Synthesizer keyboard illuminated in deep blue light', cap: 'Launch film — frame 042' },
      { id: 14251577, alt: 'Electronic synthesizers arranged across a studio desk', cap: 'Studio system — polyphonic desk' },
      { id: 10495210, alt: 'Headphones resting beside a synthesizer keyboard in a studio', cap: 'Campaign still — late session' },
      { id: 10827835, alt: 'Close-up of a synthesizer control panel with knobs and sliders', cap: 'Product portrait — control surface' }
    ]
  },
  {
    no: '02',
    slug: 'kanso-press',
    title: 'Kanso Press',
    discipline: 'Editorial · Book Design',
    client: 'Kanso Editions',
    year: '2025',
    accent: '#C4372C',
    chord: 'Bm7',
    bpm: 84,
    box: { w: 0.43, h: 0.53 },
    brief:
      'A quiet book programme for an independent press — margin notes, running heads and one red thread per volume.',
    credit: '2025 · Editorial system & book design · Kanso Editions',
    gallery: [
      { id: 3525384, alt: 'Monochrome stacked open books in rhythmic layers', cap: 'Monograph — spread rhythm' },
      { id: 14463891, alt: 'Open books arranged vertically in warm light', cap: 'Series 01 — paper sequence' },
      { id: 14152831, alt: 'Open books laid out as a typographic pattern', cap: 'Cover system — repeating grid' },
      { id: 5003190, alt: 'The word Bold printed in a serif face on a book page', cap: 'Type specimen — bold italic' }
    ]
  },
  {
    no: '03',
    slug: 'nocturne-fm',
    title: 'Nocturne FM',
    discipline: 'Broadcast · Motion',
    client: 'Nocturne Radio 98.4',
    year: '2024',
    accent: '#7A5CFF',
    chord: 'Gmaj7',
    bpm: 60,
    box: { w: 0.49, h: 0.49 },
    brief:
      'A late-night radio identity that hums between a warm microphone, violet signal bars and a smoke-lit sign-off.',
    credit: '2024 · Broadcast identity & title motion · Nocturne Radio 98.4',
    gallery: [
      { id: 41555625, alt: 'Studio microphone hanging in dim warm light', cap: 'Ident — opening still' },
      { id: 12564432, alt: 'Studio microphone against a dramatic smoke background', cap: 'Title card — signal smoke' },
      { id: 164755, alt: 'Microphone in a recording studio with an engineer blurred behind', cap: 'Studio — booth 2' },
      { id: 7383471, alt: 'Podcast mixing console with microphones in a studio', cap: 'Desk — midnight mix' }
    ]
  },
  {
    no: '04',
    slug: 'tidepool',
    title: 'Tidepool',
    discipline: 'Generative · Installation',
    client: 'Tidepool Listening Room',
    year: '2024',
    accent: '#0E7C86',
    chord: 'A6/9',
    bpm: 66,
    box: { w: 0.62, h: 0.38 },
    brief:
      'A tidal audiovisual room where slow water footage drives a four-channel drone.',
    credit: '2024 · Generative visuals & four-channel sound · Tidepool Listening Room',
    gallery: [
      { id: 18415767, alt: 'Close-up of the dark ocean surface with dramatic waves and foam', cap: 'Room 01 — north swell' },
      { id: 34155537, alt: 'Dark blue ocean waves with vivid highlights', cap: 'Generative layer — highlight pass' },
      { id: 13514671, alt: 'Top view of ocean waves crashing against a dark shoreline', cap: 'Projection — shoreline study' },
      { id: 14746489, alt: 'Dark rippled ocean surface at twilight', cap: 'Drone bed — low tide' }
    ]
  },
  {
    no: '05',
    slug: 'monolith-04',
    title: 'Monolith 04',
    discipline: 'Exhibition · Spatial Sound',
    client: 'Monolith Biennale',
    year: '2023',
    accent: '#3D4451',
    chord: 'F#m9',
    bpm: 78,
    box: { w: 0.43, h: 0.55 },
    brief:
      'A concrete listening pavilion with four monolithic speakers tuned to one standing chord.',
    credit: '2023 · Exhibition design & spatial sound · Monolith Biennale',
    gallery: [
      { id: 21415155, alt: 'Angular concrete and glass architecture under a pale sky', cap: 'Pavilion — north elevation' },
      { id: 4328661, alt: 'Brutalist concrete building facade against a blue sky', cap: 'Facade — cast concrete' },
      { id: 17330516, alt: 'Concrete bays of the Barbican Centre in London', cap: 'Detail — ribbed bays' },
      { id: 32863065, alt: 'Minimalist concrete canopy against a sunset sky', cap: 'Terrace — dusk tuning' }
    ]
  },
  {
    no: '06',
    slug: 'loom-studio',
    title: 'Loom Studio',
    discipline: 'Craft Identity · Pattern',
    client: 'Loom Weaving Atelier',
    year: '2023',
    accent: '#B23A5B',
    chord: 'Em9',
    bpm: 68,
    box: { w: 0.49, h: 0.46 },
    brief:
      'A woven identity for a weaving atelier — every mark interlaced from the same warp and weft.',
    credit: '2023 · Craft identity & pattern system · Loom Weaving Atelier',
    gallery: [
      { id: 6634601, alt: 'Detailed close-up of a wooden loom strung with white threads', cap: 'Warp — signature pattern' },
      { id: 6634689, alt: 'Hands weaving colourful threads on a traditional wooden loom', cap: 'Atelier — hand weft' },
      { id: 6634219, alt: 'A woman weaving colourful yarn on a loom in a workshop', cap: 'Process — studio seat' },
      { id: 4219611, alt: 'Yarn being woven on a wooden loom', cap: 'Material — undyed cotton' }
    ]
  },
  {
    no: '07',
    slug: 'opaline',
    title: 'Opaline',
    discipline: 'Light Installation · Art Direction',
    client: 'Opaline Glass House',
    year: '2024',
    accent: '#0AA3B8',
    chord: 'D6/9',
    bpm: 74,
    box: { w: 0.41, h: 0.53 },
    brief:
      'A glass and light identity that refracts one white beam into eight shifting hues.',
    credit: '2024 · Light installation & art direction · Opaline Glass House',
    gallery: [
      { id: 12602048, alt: 'Colourful crystals refracting light into vibrant hues', cap: 'Room — spectrum study' },
      { id: 34695692, alt: 'A tall glass prism casting colourful reflections', cap: 'Optic — prism test' },
      { id: 38781823, alt: 'Overlapping iridescent glass panels in an abstract pattern', cap: 'Panel system — sample 04' },
      { id: 7335686, alt: 'Blue glass vase with a mirror reflection in cool light', cap: 'Still life — opaline blue' }
    ]
  },
  {
    no: '08',
    slug: 'drift',
    title: 'Drift',
    discipline: 'Title Sequence · Sound Design',
    client: 'Drift Independent Film',
    year: '2022',
    accent: '#F25F3A',
    chord: 'Asus4',
    bpm: 90,
    box: { w: 0.58, h: 0.38 },
    brief:
      'An end-title sequence built from long-exposure light trails and a slow tape-decay pad.',
    credit: '2022 · Title sequence & sound design · Drift Independent Film',
    gallery: [
      { id: 39368428, alt: 'Colourful light trails sweeping across a dark ground', cap: 'End titles — frame 180' },
      { id: 30506569, alt: 'Blue and orange light-trail loops in motion', cap: 'Motion study — loop pass' },
      { id: 19579937, alt: 'Long-exposure light trails on a dark night road', cap: 'Location — night drive' },
      { id: 30669135, alt: 'Warm swirling light streaks on black', cap: 'Pad session — tape decay' }
    ]
  }
];

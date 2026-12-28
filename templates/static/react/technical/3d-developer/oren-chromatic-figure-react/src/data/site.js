// Oren Halvorsen · Kinetic Figure — site copy and project ledger.
// Every name, client, credit and line of copy is original to this template.

export const PROFILE = {
  name: 'Oren Halvorsen',
  role: 'Creative Director & Motion Architect',
  base: 'Bergen, Norway',
  email: 'hello@orenhalvorsen.no',
  availability: 'Taking briefs for spring 2027',
  since: 2014
};

export const CHAPTERS = [
  {
    id: 'stillness',
    title: 'It starts as one frame',
    body:
      'Before anything moves, I look for the still that can carry the whole idea. A tilt of the head, a clean silhouette, one tone breaking into three. If the still holds, the motion has somewhere to build from.'
  },
  {
    id: 'break',
    title: 'Colour arrives when it moves',
    body:
      'Motion works best where the eye is already looking. A cut, a slow drift, a dot that splits into red, green and blue and settles back into register. One or two of those moments per piece usually beat a screen full of effects.'
  },
  {
    id: 'craft',
    title: 'Built to hold at full size',
    body:
      'I write the shaders and set the type myself, then bring in a few people I trust for sound, production and finishing. What looked right on my screen has to survive a forty-foot cinema print or a phone at arm\u2019s length.'
  }
];

export const PROJECTS = [
  {
    id: 'tide-table',
    title: 'Tide Table',
    discipline: 'Film title sequence',
    client: 'Nordkyst Film',
    year: '2026',
    role: 'Creative direction, title design, shader development',
    deliverables: '90-second main title, end crawl, festival cutdowns',
    recognition: 'Nordic Title Design, nominee 2026',
    summary: 'Opening titles for a feature shot along the Nordkyst coast, where the sea keeps the time.',
    body: [
      'Tide Table opens on a single halftone dot drifting like a buoy marker, then multiplies into a field of red, green and blue that resolves into the film title. The sequence was built as a real-time shader so the director could scrub it on set and settle the final rhythm in the grade.',
      'Every frame is generated from the film\u2019s footage of tidal charts, reduced to luminance and rebuilt as dot screens. Nothing new was shot for the titles. The sea supplied the timing.',
      'Across the sequence the dot grid disperses as the tide rises, then snaps back into register on the final beat.'
    ],
    plate: { mx: '28%', my: '58%', dot: '8px' }
  },
  {
    id: 'halden-listening-rooms',
    title: 'Halden Listening Rooms',
    discipline: 'Moving identity',
    client: 'Halden Festival',
    year: '2025',
    role: 'Art direction, identity system, motion toolkit',
    deliverables: 'Wordmark, responsive marks, poster system, stage titles, 40-asset animation toolkit',
    recognition: 'Best Identity, Bergen Design Week 2025',
    summary: 'A generative identity for a chamber music festival, tuned to each venue\u2019s room tone.',
    body: [
      'The festival programmes in small wooden rooms with very different acoustics, so the identity listens before it speaks. Eight venues were recorded, and their room tones became the seed for eight animated marks drawn by one rule, none of them identical.',
      'The mark settles into a dot matrix in print and comes alive on stage screens, where it breathes at the measured frequency of the room it is hanging in. Organisers run the whole system from a single browser tool.',
      'Each venue\u2019s mark breathes at its room\u2019s average frequency, from a low pulse in the chapel to a quick shimmer in the foyer.'
    ],
    plate: { mx: '72%', my: '40%', dot: '7px' }
  },
  {
    id: 'soft-machine',
    title: 'Soft Machine',
    discipline: 'Launch film and WebGL configurator',
    client: 'Vette Furniture',
    year: '2025',
    role: 'Direction, interactive design, WebGL build',
    deliverables: '45-second launch film, real-time configurator, art direction for product stills',
    recognition: 'Shortlisted, Nordic Digital Craft 2025',
    summary: 'Launch film and browser configurator for a modular sofa with forty possible arrangements.',
    body: [
      'Soft Machine is a sofa built from modules, which is a hard thing to show in a static catalogue. The launch film moves between arrangements with one continuous camera, never cutting, so the viewer always knows where the pieces came from.',
      'The companion WebGL configurator lets buyers pull the modules apart under their own hands. A cloth shader carries the weight of the seam and the give of the foam, so reassembly reads as physical instead of snapped together.',
      'The fabric ripples through the vertex shader as each module docks, then settles like linen dropped on a table.'
    ],
    plate: { mx: '50%', my: '70%', dot: '9px' }
  },
  {
    id: 'night-shift',
    title: 'Night Shift',
    discipline: 'Broadcast package',
    client: 'R\u00f8st Radio',
    year: '2024',
    role: 'Motion direction, broadcast design, tooling',
    deliverables: 'Channel ident, programme stings, studio screen loops, weather break templates',
    recognition: 'Nordic Broadcast Design, gold 2024',
    summary: 'A late-night radio package that turns the station\u2019s voice into light.',
    body: [
      'R\u00f8st Radio broadcasts from a converted boathouse and needed an on-screen language as loose and warm as its hosts. The idents take the studio\u2019s audio levels and draw them as thin halftone columns that swell when a caller speaks and fall quiet between records.',
      'Presenters get a small template tool built for the studio screens. They type a track title and the column field responds to the live desk feed, which means the package keeps changing long after the handover.',
      'Audio level drives dot size in real time, so no two breaks between records look alike.'
    ],
    plate: { mx: '34%', my: '36%', dot: '7px' }
  },
  {
    id: 'cold-open',
    title: 'Cold Open',
    discipline: 'Series titles',
    client: 'Vestland Streaming',
    year: '2024',
    role: 'Title design, direction, compositing',
    deliverables: '50-second main title, episode cards, end slates',
    recognition: 'Best Main Title, Bergen Motion Awards 2024',
    summary: 'Main titles for a drama series set between shifts in an Arctic hospital.',
    body: [
      'Cold Open strips the drama to a single face and a single light source, rebuilt in the title sequence as a screen of thick dots that can hold expression and still feel like ink on paper. Type is set in two weights with plenty of air around it.',
      'The face is a photogrammetry scan of the lead actor, lit only by the shader. Designers animated the dot separation by hand against the score, so the colour splits land on the string accents rather than on a fixed loop.',
      'The hospital lights flicker in the story, and the dot screen tightens and loosens with the mains hum.'
    ],
    plate: { mx: '64%', my: '55%', dot: '10px' }
  },
  {
    id: 'paper-weather',
    title: 'Paper Weather',
    discipline: 'Interactive documentary',
    client: 'Nordfjord Museum',
    year: '2023',
    role: 'Creative direction, concept, interactive build',
    deliverables: 'Six-screen wall installation, touch table, online edition',
    recognition: 'Nominated, European Museum Interaction Prize 2023',
    summary: 'An interactive documentary that lets visitors turn fifty years of a coastal town\u2019s climate records.',
    body: [
      'The town archive keeps its rainfall records on paper, bound by year. Paper Weather turns those ledgers into a field of halftone dots where each dot stands for one day: dry days stay small, wet days swell and split into colour.',
      'Visitors drag a year ring to move through five decades, and the field answers like weather rather than a chart. School groups used it for a full term, and the museum still runs the online edition alongside the gallery wall.',
      'Dragging the year ring scrubs through decades while the dot field grows, thins and recolours like a passing front.'
    ],
    plate: { mx: '45%', my: '30%', dot: '8px' }
  }
];

export const CAPABILITIES = [
  {
    name: 'Film titles and opening sequences',
    note: 'Concept, type and animation for features, series and festival prints.'
  },
  {
    name: 'Identity that moves',
    note: 'Wordmarks, type systems and motion toolkits for festivals, studios and brands.'
  },
  {
    name: 'Real-time graphics',
    note: 'Shader and WebGL work for websites, product configurators and gallery installations.'
  },
  {
    name: 'Direction and art direction',
    note: 'Running a project end to end, from first sketch to final master, with the crew it needs.'
  }
];

export const FACTS = [
  ['Based in', 'Bergen, Norway'],
  ['Practising since', '2014'],
  ['Availability', 'Taking briefs for spring 2027']
];

export const BRIEF_TYPES = [
  'Film titles or opening sequence',
  'Identity that moves',
  'Real-time graphics or WebGL',
  'Direction and art direction',
  'Something else'
];

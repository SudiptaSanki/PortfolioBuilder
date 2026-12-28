// Sorel Optics — every word and number on the site lives here.
// Fictional studio, fictional clients, fictional film names. 100% original.

export const BRAND = {
  name: 'Sorel Optics',
  director: 'Émile Sorel',
  email: 'hello@soreloptics.example',
  role: 'Director & optical artist',
};

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'craft', label: 'Craft' },
  { id: 'services', label: 'Services' },
  { id: 'book', label: 'Book' },
];

export const HERO = {
  lineA: 'Light, given',
  lineB: 'a story',
  sub: 'Émile Sorel directs title sequences, films and real-time 3D — with a cinema lens, and the glass inside it, as part of the story.',
  cta: 'See selected work',
  scrollCue: 'Scroll — open the barrel',
  clickCue: 'Click the glass to breathe the iris',
};

export const WORKS = [
  {
    id: 'halide',
    index: '01',
    title: 'Halide',
    kind: 'Title sequence',
    subtitle: 'Opening titles for a photochemical ghost story',
    year: '2026',
    role: 'Director · Title Design',
    client: 'Northlight Pictures',
    format: '2.39 : 1',
    camera: 'Arri Alexa 35',
    lens: 'Sorel 40mm T2.2 Anamorphic',
    runtime: '3 min 40 s',
    art: 'halide',
    deliverables: ['Direction', 'Title sequence', 'Colour grade', 'Print master'],
    note: 'A chemist who cannot stop photographs from fading. We shot every plate through one 40mm anamorphic and let a single amber sun burn out into silver-halide crystals — no CG sun, only real glass, dust and a slow iris leave.',
  },
  {
    id: 'low-orbit',
    index: '02',
    title: 'Low Orbit',
    kind: 'Brand film',
    subtitle: 'A real-time study of sound leaving the room',
    year: '2025',
    role: 'Director · Look development',
    client: 'Kestrel Audio',
    format: '2.39 : 1',
    camera: 'Sony Venice 2',
    lens: 'Sorel 65mm T2.0 Anamorphic',
    runtime: '90 s',
    art: 'orbit',
    deliverables: ['Concept', 'Direction', 'Glass shaders', 'Grade & LUT'],
    note: 'Kestrel wanted their flagship monitor to feel like an instrument, not a product. We built coated-glass shaders that bend cyan light around a dark body and rendered the whole spot in engine at 48 fps, then finished it with a photographed flare pass.',
  },
  {
    id: 'second-exposure',
    index: '03',
    title: 'Second Exposure',
    kind: 'Commercial campaign',
    subtitle: 'One frame, printed twice — for a camera maker',
    year: '2025',
    role: 'Director · Motion design',
    client: 'Ardent Camera Co.',
    format: '16 : 9',
    camera: 'Arri Alexa Mini LF',
    lens: 'Sorel 50mm T1.8 Anamorphic',
    runtime: '4 × 20 s',
    art: 'exposure',
    deliverables: ['Treatment', 'Film & cutdowns', 'Title cards', 'Social masters'],
    note: 'Four cutdowns about the moment a photograph becomes a memory. Each spot stacks a warm exposure over a cool one, held apart by a hairline frame so the viewer feels the double print rather than being told about it.',
  },
  {
    id: 'aperture-studies',
    index: '04',
    title: 'Aperture Studies',
    kind: 'Experimental series',
    subtitle: 'Nine blades, twelve movements, no dialogue',
    year: '2025',
    role: 'Director · Real-time 3D',
    client: 'Self-initiated',
    format: '1 : 1',
    camera: 'In-engine (Three.js r170)',
    lens: 'Sorel 40mm T2.2 Anamorphic',
    runtime: '12 × 30 s',
    art: 'aperture',
    deliverables: ['Concept', 'Procedural rig', 'Sound-open plates', 'Loop masters'],
    note: 'A study of what an iris does to a face, a flame and a falling coin. Each movement stops the lens down one full stop and holds: the geometry of the nine blades does the acting. Made entirely in real time as a warm-up for the studio rig.',
  },
  {
    id: 'tidewater',
    index: '05',
    title: 'Tidewater',
    kind: 'Music film',
    subtitle: 'A slow song shot at the edge of the North Sea',
    year: '2024',
    role: 'Director · Cinematography',
    client: 'Fathom Records',
    format: '2.39 : 1',
    camera: 'Arri 435 · 35mm',
    lens: 'Sorel 35mm T2.2 Anamorphic',
    runtime: '4 min 05 s',
    art: 'tidewater',
    deliverables: ['Direction', 'Cinematography', 'Title design', '35mm grade'],
    note: 'Shot over two mornings on 35mm at the tideline, with the horizon held deliberately low so the sky reads as one enormous softbox. The grade keeps the cyan in the water and lets a single amber hour survive on the horizon.',
  },
  {
    id: 'silverprint',
    index: '06',
    title: 'Silverprint',
    kind: 'Title design',
    subtitle: 'Ident and titles for a repertory cinema season',
    year: '2024',
    role: 'Title design · Art direction',
    client: 'Lantern Theatre',
    format: '1.85 : 1',
    camera: 'Still plates · 4 × 5 in',
    lens: 'Sorel 80mm T2.8',
    runtime: '6 × 25 s',
    art: 'silverprint',
    deliverables: ['Idents', 'Title system', 'Poster suite', 'Motion toolkit'],
    note: 'An engraved oval, a hairline cross and a single amber tick — a title system for a season of restored prints. Every card is composed like a contact sheet margin so the cinema can set its own programme in an afternoon.',
  },
];

export const CRAFT = [
  {
    index: '01',
    title: 'Light first',
    body: 'Every sequence starts on the bench: a real lens, real glass, a real falloff. I light in camera as far as the shot allows and carry that grade into the engine, so the 3D never looks pasted on.',
  },
  {
    index: '02',
    title: 'The lens tells the story',
    body: 'Anamorphic breathing, a flare crossing a face, an iris closing on the right beat — optics are punctuation. I build rigs and shaders around a chosen lens, never around a preset.',
  },
  {
    index: '03',
    title: 'Frame to final',
    body: 'From treatment to print master one pair of hands keeps the look intact. Direction, title design, look development and the grade never have to argue with each other.',
  },
];

export const TOOLKIT = ['Three.js', 'Houdini', 'Nuke', 'DaVinci Resolve', 'Alexa 35', '35mm', 'GLSL'];

export const SERVICES = [
  {
    index: '01',
    name: 'Film & Commercial Direction',
    body: 'Concept, treatment, shot design and on-set direction for narrative titles, brand films and commercials.',
    includes: ['Treatment & boards', 'Shot design', 'On-set direction', 'Post supervision'],
    run: '6–10 weeks',
  },
  {
    index: '02',
    name: 'Title Design & Motion Identity',
    body: 'Opening sequences, idents and motion systems built typographically, with an optical signature that survives every format.',
    includes: ['Style frames', 'Title sequence', 'Motion system', 'Delivery toolkit'],
    run: '4–8 weeks',
  },
  {
    index: '03',
    name: 'Look Development & Real-time 3D',
    body: 'Lens tests, glass and coating shaders, LUTs and in-engine optics for teams who want a photographed feel in real time.',
    includes: ['Lens tests', 'Glass & shader library', 'LUT pack', 'Engine integration'],
    run: '3–6 weeks',
  },
];

export const BOOK = {
  heading: 'Tell me what you are making.',
  body: 'Send a short brief with the shape of the piece, where it will be seen and when you need it. I reply to every serious inquiry within two working days.',
  types: ['Title sequence', 'Film / commercial', 'Music film', 'Real-time 3D / look dev', 'Something else'],
  timelines: ['Within a month', 'One to three months', 'Later this year', 'Still exploring'],
};

export function makeReference(seed = 0) {
  const n = 1000 + (Math.abs(Math.floor(seed)) % 9000);
  return `SO-26-${n}`;
}

export function mailtoHref(ref, form) {
  const subject = `Project inquiry — ${ref}`;
  const lines = [
    `Reference: ${ref}`,
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Project: ${form.type}`,
    `Timeline: ${form.timeline}`,
    '',
    form.brief,
  ];
  return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

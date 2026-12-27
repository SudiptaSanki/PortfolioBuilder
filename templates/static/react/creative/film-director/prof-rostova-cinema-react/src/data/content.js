/* --------------------------------------------------------------------------
   Prof. Elena Rostova — content & data.
   Every name, room, date, film title and screening note is original fictional copy.
   Photography: free-licence Pexels photographs, pinned to JPEG (&fm=jpg).
   -------------------------------------------------------------------------- */

export const px = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const PHOTOS = {
  setCine: { id: 38058999, w: 1600, h: 900, alt: 'A cinematographer lining up a shot on a cinema camera on an indoor film set', credit: 'Cemrecan Yurtman / Pexels' },
  neonPlenio: { id: 18867525, w: 1600, h: 900, alt: 'Neon signs reflected in a rain-soaked city street at night', credit: 'Johannes Plenio / Pexels' },
  gradePair: { id: 8102691, w: 1600, h: 1067, alt: 'Two colourists reviewing a grade on dual monitors in a studio', credit: 'Ron Lach / Pexels' },
  cinemaHall: { id: 7991486, w: 1600, h: 1067, alt: 'Rows of red velvet seats in a dimly lit cinema facing the screen', credit: 'Tima Miroshnichenko / Pexels' },
  cinemaAudience: { id: 7991380, w: 1600, h: 1067, alt: 'An audience watching a film in a red-seated cinema', credit: 'Tima Miroshnichenko / Pexels' },
  filmSet: { id: 32439173, w: 1400, h: 934, alt: 'A cinema camera on a tripod rig on an outdoor film set', credit: 'Kyle Loftus / Pexels' },
  lectureHall: { id: 8197534, w: 1400, h: 934, alt: 'Students in a tiered wooden lecture hall listening to a professor', credit: 'Yan Krukau / Pexels' },
  lectureProf: { id: 8199142, w: 1000, h: 1500, alt: 'A student in conversation with a professor in a university lecture hall', credit: 'Yan Krukau / Pexels' },
  lectureStudents: { id: 8199151, w: 1600, h: 1067, alt: 'Students around tables in a wood-panelled seminar room', credit: 'Yan Krukau / Pexels' },
  reel: { id: 3921045, w: 1400, h: 934, alt: 'A vintage metal film reel and spool on a dark surface', credit: 'Dmitry Demidov / Pexels' },
  neonBerlin: { id: 11290329, w: 1000, h: 1500, alt: 'A wet Berlin street at night reflecting streetlights', credit: 'Mahmoud Nawawy / Pexels' },
  neonTokyo: { id: 38212557, w: 1200, h: 1500, alt: 'A rainy Tokyo street at night glowing with shop signs', credit: 'Iban Lopez Luna / Pexels' },
  windowPortrait: { id: 29376608, w: 1000, h: 1500, alt: 'A woman lit by a window at dusk, holding the collar of her coat', credit: 'TBD Tuyên / Pexels' },
  portBw: { id: 20159983, w: 1400, h: 934, alt: 'A high-contrast black and white profile portrait of a woman by a window', credit: 'Muhammad-Taha Ibrahim / Pexels' },
  clapper: { id: 19224454, w: 1400, h: 934, alt: 'Hands holding a film clapperboard on location under a pale sky', credit: 'Erik Uruci / Pexels' },
  lensAnamorphic: { id: 40399676, w: 1400, h: 934, alt: 'A 2x anamorphic 26–45 cinema lens mounted on a camera rig', credit: 'Sinan KRIYA / Pexels' },
  lensBokeh: { id: 40399681, w: 1000, h: 1500, alt: 'A cinema lens with engraved focus and T-stop scales against warm bokeh', credit: 'Sinan KRIYA / Pexels' },
  gradeStudio: { id: 39694504, w: 1600, h: 1067, alt: 'A video editing workspace with dual monitors showing colour grading tools', credit: 'Jakub Zerdzicki / Pexels' },
  editDark: { id: 8774464, w: 1400, h: 934, alt: 'An editing timeline on a monitor in a dark grading room', credit: 'Wallace Chuck / Pexels' },
  camMinolta: { id: 14264413, w: 1400, h: 934, alt: 'A classic Minolta film camera with a vintage lens resting on a wooden table', credit: 'Jason Morrison / Pexels' }
};

export const photo = (key, w) => px(PHOTOS[key].id, w || PHOTOS[key].w);

/* ------------------------------------------------------------------ hero */

export const CHAPTERS = [
  {
    id: '01',
    tag: 'Stage',
    title: 'The 2.39 Frame',
    plate: 'setCine',
    plateLabel: 'Plate 01 · Night interior, Lumen Stage B',
    lead: 'CN-201 · The Anamorphic Frame — Autumn 2026',
    body: 'A full-bleed anamorphic stage: four real plates, a 35mm T1.4 cut-out and the semester screening ledger below.',
    cta: { label: 'Read the screening ledger', kind: 'scroll', target: 'ledger' }
  },
  {
    id: '02',
    tag: 'Seminars',
    title: 'Twelve Modules',
    plate: 'clapper',
    plateLabel: 'Plate 02 · Location shoot, Kalamaja rooftops',
    lead: 'Cinematography · Lighting · Editing · Documentary',
    body: 'Twelve seminars across four crafts — filter by track, search by code, then flip any card for its five-unit syllabus.',
    cta: { label: 'Browse the 12 seminars', kind: 'route', to: '#/seminars' }
  },
  {
    id: '03',
    tag: 'Grade Lab',
    title: 'Expose & Grade',
    plate: 'gradePair',
    plateLabel: 'Plate 03 · Grading Theatre B2, after hours',
    lead: 'Shutter angle · T-stop · stock · grain',
    body: 'Turn the shutter, open the T-stop, pick an emulsion and push the grain — a live anamorphic exposure and colour-grade bench.',
    cta: { label: 'Open the Grade Lab', kind: 'route', to: '#/grade-lab' }
  },
  {
    id: '04',
    tag: 'Screenings',
    title: 'Critique & Thesis',
    plate: 'cinemaHall',
    plateLabel: 'Plate 04 · Screening Room 1, Thursday 18:30',
    lead: 'Tue & Thu 14:00–16:00 · Room F3.08',
    body: 'Bring a rough cut, a treatment or a question you have carried all term. Book a critique or a 45-minute thesis review in the Cutting Room.',
    cta: { label: 'Book a critique', kind: 'route', to: '#/screenings' }
  }
];

/* --------------------------------------------------------------- ledger */

export const SCREENINGS = [
  { week: 'W01', date: '03 Sep', topic: 'Opening night: “Tram No. 9” — a night film in tungsten', format: '35mm',
    abstract: 'A fictional night-tram drama shot almost entirely under sodium-vapour practicals. We watch the first reel on a 35mm print, then read the tungsten balance off the walls, the faces and the wet rails.',
    tags: ['35mm print · 94 min', 'Notes · 4 pp'] },
  { week: 'W02', date: '10 Sep', topic: 'Halation & the hard key: four noir set-pieces', format: 'Lecture',
    abstract: 'Windows, blades and one bare bulb: how hard sources carve a room — and how halation around a bright edge does half the storytelling.',
    tags: ['Slides · 42 pp', 'Clip reel · 11 min'] },
  { week: 'W03', date: '17 Sep', topic: '“Salt Works” — the long take on 16mm', format: '16mm',
    abstract: 'A 71-minute observational film about a coastal salt cooperative, screened from a 16mm print. Bring one question about where the camera chooses to stand.',
    tags: ['16mm print · 71 min', 'Q&A · 20 min'] },
  { week: 'W04', date: '24 Sep', topic: 'Documentary ethics: who holds the camera?', format: 'Lecture',
    abstract: 'Consent, access and staying in the room: the conversations that must happen before the first slate — with two case studies from the Lumen archive.',
    tags: ['Slides · 36 pp', 'Reading · two essays'] },
  { week: 'W05', date: '01 Oct', topic: '“Four Rooms of Winter” — natural light, no fill', format: 'DCP',
    abstract: 'One house, four rooms, four windows and no artificial fill anywhere in the film. We trace each room’s key back to a single window and a bounce card.',
    tags: ['DCP · 58 min', 'Breakdown · 6 pp'] },
  { week: 'W06', date: '08 Oct', topic: 'Guest screening: Mira Kovač on anamorphic colour', format: 'Guest screening',
    abstract: 'Guest: Mira Kovač (cinematographer, Baltic Doc Days). A session on oval bokeh, cyan halation and grading an anamorphic negative without losing the skin.',
    tags: ['Guest · 90 min', 'Clips · 7 sequences'] },
  { week: 'W07', date: '15 Oct', topic: 'Reading week — no screening', format: 'Recess',
    abstract: 'No session. Draft the 1,200-word shot analysis and bring one frame you cannot stop looking at to the Week 08 workshop.',
    tags: ['Reading · three essays', 'Cutting Room open as usual'] },
  { week: 'W08', date: '22 Oct', topic: 'Colour grade night: tungsten → cyan, live regrade', format: 'Workshop',
    abstract: 'We regrade one scene from “Tram No. 9” on the theatre projector — from 3200K tungsten to 5600K anamorphic cyan — and argue about the last ten percent.',
    tags: ['Workshop · 3 hrs', 'Bring a laptop'] },
  { week: 'W09', date: '29 Oct', topic: '“Notes on a Quarry” — sound and image in observation', format: '16mm',
    abstract: 'A patient quarry film where the edit follows the sound of stone rather than the picture. On 16mm, followed by a short seminar on the sound-led cut.',
    tags: ['16mm print · 63 min', 'Seminar · 30 min'] },
  { week: 'W10', date: '05 Nov', topic: 'The interview frame: eyes, key and negative fill', format: 'Seminar',
    abstract: 'Why the eyes must sit where they sit, how a window key carries an interview, and what a black flag on the fill side really buys you.',
    tags: ['Slides · 31 pp', 'Demo · one window'] },
  { week: 'W11', date: '12 Nov', topic: '“A Map of Small Rooms” — 35mm, 112 minutes', format: '35mm',
    abstract: 'A portrait of three seamstresses and one street of workshops. Our last full-length screening of term, on a 35mm print borrowed from the national archive.',
    tags: ['35mm print · 112 min', 'Notes · 6 pp'] },
  { week: 'W12', date: '19 Nov', topic: 'Student reel screening & critique', format: 'Seminar',
    abstract: 'Every seminar group screens a three-minute reel. Critique is structured: one question of light, one of lens, one of cut — and one thing to keep.',
    tags: ['Screening · 100 min', 'Sign-up · pairs'] },
  { week: 'W13', date: '26 Nov', topic: 'Exam clinic & festival submission workshop', format: 'Clinic',
    abstract: 'The eight questions that carry 80% of the exam, plus a practical run through festival submission formats, stills and a 2.39 delivery master.',
    tags: ['Slides · 28 pp', 'Past paper · 2024/25'] }
];

/* -------------------------------------------------------------- seminars */

export const SEMINAR_CATS = ['All', 'Cinematography', 'Lighting', 'Editing', 'Documentary'];

export const SEMINARS = [
  {
    id: 'cn-201', code: 'CN-201', title: 'The Anamorphic Frame', cat: 'Cinematography', level: 'BSc', ects: '7.5', term: 'Autumn',
    blurb: 'Lenses, squeeze factors and the 2.39:1 canvas: why anamorphic glass bends the edge of the frame — and the eye — and how to compose for it.',
    units: ['Anamorphic optics: squeeze, oval bokeh, flares', 'Aspect ratios and composition for 2.39:1', 'Choosing a prime set: 24 · 35 · 50 · 75', 'Focus pulling and the focus mark', 'Shoot a three-minute anamorphic sequence'],
    assessment: '50% practical reel · 50% written exam',
    prereq: 'None — open to all Lumen students',
    reading: 'Rostova, Notes on the Anamorphic Frame (course reader)'
  },
  {
    id: 'cn-310', code: 'CN-310', title: 'Camera Movement & Operating', cat: 'Cinematography', level: 'BSc', ects: '5', term: 'Spring',
    blurb: 'Dolly, gimbal, handheld and the grammar of when a camera should move — or refuse to — and how to operate an interview without losing the room.',
    units: ['Dolly and track: motivating movement', 'Handheld and the long take', 'Gimbal and Steadicam grammar', 'Operating the interview: small moves', 'Workshop: one continuous shot'],
    assessment: '40% exercises · 60% operating reel',
    prereq: 'CN-201 or permission of the lecturer',
    reading: 'Alton, Painting with Light (selected chapters)'
  },
  {
    id: 'cn-405', code: 'CN-405', title: 'Large Format & Sensor Latitude', cat: 'Cinematography', level: 'MSc', ects: '7.5', term: 'Spring',
    blurb: 'Sensors, 35mm and large format: exposure index, latitude and what is actually recorded in the highlights when the metre says it is fine.',
    units: ['Format, depth of field and perspective', 'Exposure index and latitude tests', 'RAW, log encoding and highlight recovery', 'LUTs, monitors and the on-set grade', 'Latitude lab: ISO tests on Stage B'],
    assessment: '45% latitude lab · 55% written exam',
    prereq: 'CN-201',
    reading: 'Course notes, Latitude & the Sensor'
  },
  {
    id: 'lt-210', code: 'LT-210', title: 'Tungsten Nocturne', cat: 'Lighting', level: 'BSc', ects: '7.5', term: 'Autumn',
    blurb: 'Practicals, sodium-vapour streets and the 3200K night exterior: how to make a city at night feel lit rather than merely exposed.',
    units: ['Tungsten balance and the 3200K palette', 'Practicals: lamps, signs and reflections', 'Hard key on a night exterior', 'Negative fill and shadow as material', 'Nocturne shoot: one scene, three keys'],
    assessment: '55% night shoot · 45% lighting dossier',
    prereq: 'None — open to all Lumen students',
    reading: 'Reader, Lighting the Night Exterior'
  },
  {
    id: 'lt-318', code: 'LT-318', title: 'Hard Light & Halation', cat: 'Lighting', level: 'BSc', ects: '5', term: 'Spring',
    blurb: 'Hard sources, smoke, bounce and the optics of halation: how a bright edge becomes a story and one lamp can give you ten different looks.',
    units: ['Hard versus soft: reading the falloff curve', 'Haze, smoke and visible beams', 'Halation and optical diffusion', 'Flares, streaks and anamorphic bloom', 'Workshop: one light, ten looks'],
    assessment: '50% lighting book · 50% practical workshop',
    prereq: 'LT-210 helpful',
    reading: 'Course notes, Halation & Diffusion'
  },
  {
    id: 'lt-422', code: 'LT-422', title: 'Location Lighting for Documentary', cat: 'Lighting', level: 'MSc', ects: '5', term: 'Autumn',
    blurb: 'A crew of two, available windows and the ethics of shaping real rooms: how to light an interview that still tells the truth of the place.',
    units: ['Reading the room: windows and practicals', 'The two-point portrait kit', 'Negative fill on location', 'Lighting around the subject’s day', 'Location interview: a 20-minute setup'],
    assessment: '60% location portfolio · 40% critique',
    prereq: 'LT-318 or DC-208',
    reading: 'Chapter pack, Documentary Interview Light'
  },
  {
    id: 'ed-204', code: 'ED-204', title: 'The Cut & the Match', cat: 'Editing', level: 'BSc', ects: '7.5', term: 'Autumn',
    blurb: 'Continuity, match cuts and the rhythm of a scene: why one cut breathes and the next one trips, and how to feel it in the timeline.',
    units: ['Continuity: the 180° line and eyeline', 'Match cuts: shape, motion, colour', 'Shot length and the pulse of a scene', 'Cutting dialogue and the pause', 'Edit a 90-second scene from rushes'],
    assessment: '40% exercises · 60% edit project',
    prereq: 'None — open to all Lumen students',
    reading: 'Dancyger, The Technique of Film and Video Editing'
  },
  {
    id: 'ed-330', code: 'ED-330', title: 'Colour Grading: Film Emulation', cat: 'Editing', level: 'MSc', ects: '7.5', term: 'Spring',
    blurb: 'Curves, halation, grain and print film: rebuilding the look of a 35mm release print inside a digital grade suite, from tungsten nights to cyan halation.',
    units: ['Log, LUTs, CDL and the grading chain', 'The colour warper: tungsten ↔ cyan', 'Halation, bloom and optical diffusion', 'Grain, gate weave and print emulation', 'Final grade: a two-minute scene'],
    assessment: '50% grading exercises · 50% final grade',
    prereq: 'ED-204',
    reading: 'Reader: Film Emulation in the Grade Suite'
  },
  {
    id: 'ed-415', code: 'ED-415', title: 'Sound & Picture Rhythm', cat: 'Editing', level: 'BSc', ects: '5', term: 'Autumn',
    blurb: 'Diegetic sound, cut points and silence: editing image to sound rather than cutting picture first and hoping the track keeps up.',
    units: ['Sound as a cut motivator', 'Room tone, foley and the pause', 'L-cuts, J-cuts and overlapping breath', 'Silence as punctuation', 'Sound-led edit: a documentary scene'],
    assessment: '50% edit study · 50% seminar presentation',
    prereq: 'ED-204',
    reading: 'Ondaatje, The Conversations (selected chapters)'
  },
  {
    id: 'dc-208', code: 'DC-208', title: 'Observational & Direct Cinema', cat: 'Documentary', level: 'BSc', ects: '7.5', term: 'Autumn',
    blurb: 'Long takes, patience and the ethics of the unscripted: how to film people without asking them to perform, and when to put the camera down.',
    units: ['Direct cinema: history and method', 'Waiting: the long take and the camera as witness', 'Consent, access and the ethics of staying', 'Sound on the run: one mic, one body', 'Field study: one unscripted scene'],
    assessment: '30% field notes · 70% short film',
    prereq: 'None — open to all Lumen students',
    reading: 'Course pack, Observational Practice'
  },
  {
    id: 'dc-344', code: 'DC-344', title: 'The Interview Portrait', cat: 'Documentary', level: 'BSc', ects: '5', term: 'Spring',
    blurb: 'Eyes, framing and the key light: the visual language of the documentary interview, from window-lit portraits to a background that carries a biography.',
    units: ['Framing the interview: eyes and lens choice', 'The window key and negative fill', 'Backgrounds as biography', 'Interviewing: questions that hold a frame', 'Portrait study: three subjects'],
    assessment: '40% portrait reel · 60% portfolio',
    prereq: 'DC-208 or LT-422',
    reading: 'Reader, The Interview Portrait'
  },
  {
    id: 'dc-460', code: 'DC-460', title: 'Documentary Thesis Studio', cat: 'Documentary', level: 'MSc', ects: '7.5', term: 'Spring',
    blurb: 'The final film: develop, pitch, shoot and finish a short documentary with the cinematographer as co-author of the story.',
    units: ['Thesis development: a question that can be filmed', 'Research, access and the treatment', 'Production schedule and budget', 'Rough cut workshop', 'Finish: grade, sound and premiere'],
    assessment: '70% thesis film · 30% pitch and defence',
    prereq: 'DC-208 · ED-330 (concurrent allowed)',
    reading: 'Course notes, Thesis Studio'
  }
];

/* ---------------------------------------------------------- selected work */

export const FILMS = [
  {
    venue: 'Baltic Doc Days ’25', badge: 'Best cinematography nominee', photo: 'neonBerlin',
    title: 'Tram No. 9', authors: 'Dir. E. Rostova · DP E. Rostova · 94 min · 35mm',
    abstract: 'A night-tram drama lit entirely with sodium practicals, tungsten lamps and wet cobbles. Shot on 35mm in 31 nights across a Tallinn winter and graded to hold amber skin against cyan rain.'
  },
  {
    venue: 'Nordic Frame Festival ’24', badge: 'Audience choice', photo: 'portBw',
    title: 'Salt & Signal', authors: 'Dir. M. Vester · DP E. Rostova · 71 min · 16mm',
    abstract: 'An observational portrait of a coastal salt cooperative, filmed over two summers on 16mm. One window, one metre of bounce card and a rule against artificial fill — the whole film lives in the faces.'
  },
  {
    venue: 'Lumen Faculty Prize ’26', badge: 'Essay film', photo: 'clapper',
    title: 'Four Rooms of Winter', authors: 'Dir. E. Rostova · DP E. Rostova · 58 min · DCP',
    abstract: 'Four rooms, four windows, four seasons of one house. A study in available light where each room’s key traces back to a single pane of glass — and the camera never leaves the floor.'
  }
];

/* --------------------------------------------------------------------- FAQ */

export const FAQS = [
  {
    q: 'How do I book a film critique?',
    a: 'Open the booking form on this page, choose “Film critique · 30 min” and pick a weekday at least one day ahead. Bring a link or a drive with your cut — and the two minutes you trust least.'
  },
  {
    q: 'Do you supervise final-film theses this spring?',
    a: 'Yes — four places across the four tracks listed above. Send a short paragraph through the booking form’s topic box and we will meet for a 20-minute scoping chat before you pitch.'
  },
  {
    q: 'What should I bring to a critique?',
    a: 'Your cut or reel, the exact frame or edit you are stuck on, and anything you have already tried. A still of the shot you mean beats a description of it every time.'
  },
  {
    q: 'Can I get a reference letter?',
    a: 'For any seminar you have passed at grade B or above, yes. Book a critique slot and add the role, the deadline and the address the letter must go to in the topic box.'
  },
  {
    q: 'Can I sit in on a screening?',
    a: 'Screenings in Screening Room 1 are open to all Lumen students while seats last. The Thursday 35mm and 16mm prints are first come, first seated — the Grade Lab on this site is open to everyone.'
  },
  {
    q: 'Your office hours clash with my seminar — what now?',
    a: 'Pick any open slot in the booking form and write “clash” plus your seminar day in the topic box. I keep four early-morning slots each week for exactly this case.'
  },
  {
    q: 'Is there a waitlist for thesis supervision?',
    a: 'There is a standing list for the following term. Book a 20-minute festival & exam consult to join it; placement follows the order of that conversation, not of the email.'
  }
];

export const THESIS_TRACKS = [
  { id: 'T1', title: 'The Night Exterior', desc: 'A 10-minute documentary shot between 22:00 and 04:00, lit only with practicals and one hard key.', tag: 'Documentary · DC-208 prerequisite' },
  { id: 'T2', title: 'Anamorphic Portrait', desc: 'A short portrait film in 2.39:1 exploring the interview frame with window light and negative fill.', tag: 'Cinematography · CN-201 helpful' },
  { id: 'T3', title: 'Print Emulation', desc: 'A research-led grade: rebuild a 1970s tungsten release print from a modern digital negative.', tag: 'Editing & colour · ED-330 preferred' },
  { id: 'T4', title: 'The Long Take', desc: 'A single-take observational film of one workplace — a market, a kitchen or a workshop.', tag: 'Documentary · MSc level' }
];

export const SESSION_TYPES = [
  { value: 'critique', label: 'Film critique · 30 min', desc: 'A rough cut, a three-minute reel or a grade — bring the timeline.', mins: 30 },
  { value: 'thesis', label: 'Thesis review · 45 min', desc: 'A chapter, a treatment, a shooting plan or a budget.', mins: 45 },
  { value: 'consult', label: 'Festival & exam consult · 20 min', desc: 'Course choices, festival submissions, exam feedback.', mins: 20 }
];

export const TIME_SLOTS = ['09:00', '09:30', '10:00', '11:00', '13:00', '14:00', '14:30', '15:00', '15:30'];

export const NAV = [
  { id: 'stage', route: '#/', label: 'Stage', no: '01' },
  { id: 'seminars', route: '#/seminars', label: 'Seminars', no: '02' },
  { id: 'lab', route: '#/grade-lab', label: 'Grade Lab', no: '03' },
  { id: 'screenings', route: '#/screenings', label: 'Screenings', no: '04' }
];

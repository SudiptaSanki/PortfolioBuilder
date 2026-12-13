// Sable Film & Sound House — the slate. One list feeds the reel, the ledger,
// the screening room and the grade comparator so every page tells the same story.

export const FILMS = [
  {
    slug: 'salt-hours',
    title: 'Salt Hours',
    director: 'Ines Duarte',
    form: 'Documentary',
    year: 2025,
    runtime: '24:00',
    ratio: '2.39:1',
    scene: 'coast',
    grade: 'cool',
    blurb: 'Four winters of dawn shifts with the tide crews at Nazaré, shot on an old Aaton and finished in the grade suite upstairs.',
    crew: { camera: 'Ines Duarte', edit: 'Marta Queirós', sound: 'Rui Baptista', grade: 'Sable grade 2' }
  },
  {
    slug: 'night-ferry',
    title: 'Night Ferry',
    director: 'Malik Osei',
    form: 'Music video',
    year: 2025,
    runtime: '03:48',
    ratio: '1.66:1',
    scene: 'ferry',
    grade: 'crimson',
    blurb: 'One take across the Tagus, six dancers and a hand-held lamp. Cut to the track, not to the beat.',
    crew: { camera: 'Tomás Bel', edit: 'Malik Osei', sound: 'Sable sound 1', grade: 'Sable grade 1' }
  },
  {
    slug: 'third-rail',
    title: 'Third Rail',
    director: 'Ines Duarte',
    form: 'Commercial',
    year: 2026,
    runtime: '00:45',
    ratio: '2.39:1',
    scene: 'rail',
    grade: 'steel',
    blurb: 'A night spot for the Linha A sleeper service. No trains were harmed; two were borrowed between 01:00 and 04:00.',
    crew: { camera: 'Ines Duarte', edit: 'Duarte Pinto', sound: 'Rui Baptista', grade: 'Sable grade 1' }
  },
  {
    slug: 'hollow-tin',
    title: 'Hollow Tin',
    director: 'Renata Voss',
    form: 'Fiction',
    year: 2024,
    runtime: '18:00',
    ratio: '1.85:1',
    scene: 'room',
    grade: 'silver',
    blurb: 'Two sisters empty their mother\'s flat in one afternoon. Shot in a real apartment in Graça over nine days.',
    crew: { camera: 'Renata Voss', edit: 'Joana Alves', sound: 'Sable sound 2', grade: 'Sable grade 1' }
  },
  {
    slug: 'the-long-count',
    title: 'The Long Count',
    director: 'Ji-woo Han',
    form: 'Documentary',
    year: 2026,
    runtime: '32:00',
    ratio: '1.85:1',
    scene: 'ring',
    grade: 'cool',
    blurb: 'A boxing gym in Setúbal, three fighters past their last headline bout, and a coach who still counts out loud.',
    crew: { camera: 'Ji-woo Han', edit: 'Marta Queirós', sound: 'Inês Ferrão', grade: 'Sable grade 2' }
  },
  {
    slug: 'cold-open',
    title: 'Cold Open',
    director: 'Tomás Bel',
    form: 'Titles',
    year: 2024,
    runtime: '02:10',
    ratio: '2.00:1',
    scene: 'titles',
    grade: 'steel',
    blurb: 'Title sequence for a six-part series about a night radio station. Set entirely in the type, no footage.',
    crew: { camera: 'none', edit: 'Tomás Bel', sound: 'Sable sound 1', grade: 'Sable grade 1' }
  },
  {
    slug: 'terrazzo',
    title: 'Terrazzo',
    director: 'Ines Duarte',
    form: 'Commercial',
    year: 2026,
    runtime: '01:00',
    ratio: '2.39:1',
    scene: 'studio',
    grade: 'silver',
    blurb: 'A table, a window and eleven minutes of morning light for Ferro Studio. We waited three weeks for the overcast.',
    crew: { camera: 'Ines Duarte', edit: 'Duarte Pinto', sound: 'Sable sound 2', grade: 'Sable grade 1' }
  },
  {
    slug: 'bone-season',
    title: 'Bone Season',
    director: 'Renata Voss',
    form: 'Music video',
    year: 2024,
    runtime: '04:12',
    ratio: '1.66:1',
    scene: 'street',
    grade: 'crimson',
    blurb: 'Rain machines on a closed street in Intendente, one long lens, and a chorus that arrives late on purpose.',
    crew: { camera: 'Renata Voss', edit: 'Renata Voss', sound: 'Sable sound 1', grade: 'Sable grade 2' }
  },
  {
    slug: 'stage-six',
    title: 'Stage Six',
    director: 'Ji-woo Han',
    form: 'Documentary',
    year: 2023,
    runtime: '27:00',
    ratio: '1.85:1',
    scene: 'stage',
    grade: 'cool',
    blurb: 'The foley room downstairs: gravel trays, a box of shoes, and the two people who make a quiet street audible.',
    crew: { camera: 'Ji-woo Han', edit: 'Joana Alves', sound: 'Inês Ferrão', grade: 'Sable grade 1' }
  }
];

export const DIRECTORS = [
  {
    name: 'Ines Duarte',
    role: 'Documentary',
    since: 2013,
    portrait: 11,
    bio: 'Shoots alone, usually at first light, and cuts her own rushes for a week before anyone else sees them. Came to Sable from a newspaper photo desk in Porto.',
    credits: ['Salt Hours (2025)', 'Third Rail (2026)', 'Terrazzo (2026)'],
    email: 'ines@sablefilm.house'
  },
  {
    name: 'Malik Osei',
    role: 'Music and performance',
    since: 2016,
    portrait: 23,
    bio: 'Trained as a dancer in Accra and Lisbon. Builds videos around a single physical rule, then takes it away halfway through the song.',
    credits: ['Night Ferry (2025)', 'Low Ceiling (2023)', 'Bone Season, second unit (2024)'],
    email: 'malik@sablefilm.house'
  },
  {
    name: 'Renata Voss',
    role: 'Fiction',
    since: 2015,
    portrait: 37,
    bio: 'Writes in rooms and shoots at night. Her short Hollow Tin won the national short competition in 2024 and has paid for the coffee machine since.',
    credits: ['Hollow Tin (2024)', 'Bone Season (2024)', 'The Neighbours (2022)'],
    email: 'renata@sablefilm.house'
  },
  {
    name: 'Ji-woo Han',
    role: 'Documentary',
    since: 2019,
    portrait: 52,
    bio: 'Films people while they work, which means long silences and very few questions. Keeps a notebook of sounds he wants to record later.',
    credits: ['The Long Count (2026)', 'Stage Six (2023)', 'Two Kilometres of River (2021)'],
    email: 'jiwoo@sablefilm.house'
  },
  {
    name: 'Tomás Bel',
    role: 'Titles and design',
    since: 2017,
    portrait: 68,
    bio: 'Runs the type side of the house. Builds title sequences in code first, then shoots whatever the code cannot fake.',
    credits: ['Cold Open (2024)', 'Night Ferry, camera (2025)', 'Sable identity (2021)'],
    email: 'tomas@sablefilm.house'
  }
];

export const FORMS = ['All', 'Documentary', 'Fiction', 'Commercial', 'Music video', 'Titles'];

export const getFilm = (slug) => FILMS.find((f) => f.slug === slug);

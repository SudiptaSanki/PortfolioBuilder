// Nyx & Voxel — central content model.
// Every title, person, metric and email below is original fictional studio placeholder copy.
// Swap this file (and the Pexels IDs in team) when remixing for a real studio.

export const STUDIO = {
  name: 'Nyx & Voxel',
  legal: 'Nyx & Voxel Studio',
  tagline: 'Indie Game & Interactive Worlds Studio',
  email: 'hello@nyxvoxel.studio',
  locations: 'Kyoto · Lisbon · Remote',
  coords: '35.0116° N, 135.7681° E',
  founded: 2019,
  season: 'Open for Q3 2026 — Q1 2027 partnerships'
};

export const NAV_LINKS = [
  { id: 'hero', index: '01', label: 'Diorama', href: '#hero' },
  { id: 'worlds', index: '02', label: 'Worlds', href: '#worlds' },
  { id: 'capabilities', index: '03', label: 'Capabilities', href: '#capabilities' },
  { id: 'devlog', index: '04', label: 'Devlog', href: '#devlog' },
  { id: 'studio', index: '05', label: 'Studio', href: '#studio' },
  { id: 'inquiry', index: '06', label: 'Inquiry', href: '#inquiry' }
];

export const HERO_STATS = [
  { v: '04', l: 'Shipped worlds' },
  { v: '4.8M', l: 'Players reached' },
  { v: '09', l: 'Craftspeople' },
  { v: '60', l: 'FPS on handheld' }
];

export const WORLDS = [
  {
    id: 'tidewalker',
    index: '01',
    title: 'Tidewalker',
    genre: 'Co-op exploration',
    year: '2024',
    status: 'Shipped',
    platforms: ['PC', 'Nintendo Switch', 'PS5'],
    accent: 'mint',
    tagline: 'A lighthouse, a drowning moon, and two tiny lantern-bearers.',
    summary:
      'Two players share one orbit of light. One carries the lantern that grows the island back under their feet; the other reads the tide and calls the next jump. Built so a nine-minute crossing feels like a bedtime story and a heist at once.',
    metrics: [
      { k: '1.4M', v: 'players' },
      { k: '94%', v: 'Steam positive' },
      { k: 'IGF', v: 'Honorable mention' }
    ],
    highlights: [
      'Fluid tide solver with 60 Hz rollback co-op',
      'Voxel island streaming in 256-block chunks',
      'Dynamic split-screen orbit camera'
    ],
    art: 'tide',
    stack: ['Unity DOTS', 'HLSL', 'FMOD', 'Rollback'],
    devlog: [
      {
        date: '2024-03-18',
        title: 'Why the sea only moves when you are not looking',
        body:
          'Early playtests died on one problem: players could not tell whose wave was about to swell. We slowed the tide clock to 60 Hz ticks, gave every swell a 0.4-second readable crest glow, and let one player call it while the other only had to jump. Callouts became conversation instead of homework.'
      },
      {
        date: '2023-11-02',
        title: 'Replacing 48 lightmaps with one 6-tap lookup',
        body:
          'Tidewalker has 48 time-of-day states and a handheld GPU target. We sampled baked island lighting into one 3D lookup texture and blended it per voxel vertex color — 6 taps total. Once the switch flipped, the Switch build held 60 fps and the art team could relight an island in minutes.'
      },
      {
        date: '2023-06-21',
        title: 'The jump that had to forgive you',
        body:
          'When a parent plays with a nine-year-old, the person who misses the jump is rarely the one holding the controller first. We added per-player coyote time and a shared magnet ledge, then tuned it until both players felt like they had done the jumping.'
      }
    ],
    engine: {
      summary:
        'A deterministic underwater solver sits beside a pooled chunk streamer; the renderer is one tri-planar voxel pass with baked tide lighting and a single additive beam pass for the lighthouse.',
      modules: [
        { name: 'TideSolver', desc: '60 Hz fixed-step wave state shared over rollback input frames.' },
        { name: 'ChunkVoxelStreamer', desc: 'Streams 256-block islands with pooled instance buffers.' },
        { name: 'LanternLight', desc: 'Cone-culled additive light field with shoreline bounce.' },
        { name: 'PebbleNet', desc: 'Deterministic lockstep layer with 8-frame rollback budget.' }
      ],
      budget: [
        ['Frame budget', '16.6 ms · handheld 60 fps'],
        ['Island draw calls', '19 per visible chunk'],
        ['Build time', '8 months · team of 5']
      ]
    }
  },
  {
    id: 'hollow-circuit',
    index: '02',
    title: 'Hollow Circuit',
    genre: 'Systems roguelite',
    year: '2025',
    status: 'Shipped',
    platforms: ['PC', 'Steam Deck', 'iOS'],
    accent: 'coral',
    tagline: 'A living circuit board where every card you play redraws the maze.',
    summary:
      'A deckbuilder played directly on the board. Cards are copper traces; placing them reroutes enemies, powers capacitors and changes the path ahead. Runs last twenty minutes and reward reading the wiring, not memorising a tier list.',
    metrics: [
      { k: '1.1M', v: 'demo players' },
      { k: '93%', v: 'Steam positive' },
      { k: '2025', v: 'Devcom Indie Award' }
    ],
    highlights: [
      'Deterministic lockstep card simulation',
      'Compute-shader signal propagation pulses',
      '400-card typed effect DSL with instant mods'
    ],
    art: 'circuit',
    stack: ['Custom C++ ECS', 'GLSL', 'Wwise', 'Steam Deck'],
    devlog: [
      {
        date: '2025-02-14',
        title: 'How we made signal propagation readable at a glance',
        body:
          'A board full of copper can look like confetti. We capped the pulse luminance budget, staggered arrivals by 40 ms per tile, and banned red/green as the only contrast pair. New players now read the next three tiles correctly 91% of the time in our blind test.'
      },
      {
        date: '2024-09-30',
        title: '400 cards, one interpreter',
        body:
          'Designers needed to ship a card before lunch, not file a code ticket. We wrote a 700-line typed effect interpreter: every card is a small list of verbs over a fixed board graph. It runs the same way in the editor, the test suite and the rollback replay.'
      },
      {
        date: '2024-05-12',
        title: 'The case for 20-minute runs',
        body:
          'Telemetry from the first playtest showed players dropping at the 34-minute mark — right after the second boss. We cut the third act, doubled the side-board variety, and kept every run under twenty-two minutes. Completion rate rose from 31% to 74%.'
      }
    ],
    engine: {
      summary:
        'One graph drives rules, rendering and audio cues. Signal pulses are evaluated on the CPU for determinism and replayed to a compute-shader visual pass that never feeds back into gameplay state.',
      modules: [
        { name: 'CircuitGraph', desc: 'Mutable board graph with deterministic edge ordering.' },
        { name: 'TraceSim', desc: 'Lockstep rule step, 0.07 ms average per tile.' },
        { name: 'PulseRenderer', desc: 'Compute propagation buffer for glow, arcs and audio cues.' },
        { name: 'RunLedger', desc: 'Seed-addressed replay log and run telemetry.' }
      ],
      budget: [
        ['Frame budget', '16.6 ms · Deck Verified'],
        ['Cards at launch', '400 + 120 mods'],
        ['Build time', '14 months · team of 4']
      ]
    }
  },
  {
    id: 'moss-and-meteor',
    index: '03',
    title: 'Moss & Meteor',
    genre: 'Cozy physics sandbox',
    year: '2026',
    status: 'In development',
    platforms: ['PC', 'Console', 'Playtest'],
    accent: 'mint',
    tagline: 'Grow a floating garden while the sky keeps throwing rocks at it.',
    summary:
      'A four-player physics sandbox about tending a wobbly moss-covered planetoid. Catch meteors to remix your biome, graft flora that should not coexist, and keep the little moon garden tilted just right. Entering first public playtest.',
    metrics: [
      { k: '62k', v: 'wishlists' },
      { k: '4.8/5', v: 'playtest score' },
      { k: '2026', v: 'Playtest open' }
    ],
    highlights: [
      'Soft-body voxel soil that crumbles under weather',
      'Procedural meteor composer: 8 biomes, 140 flora genes',
      'Drop-in share-play co-op for four gardeners'
    ],
    art: 'moss',
    stack: ['Unreal 5.5', 'HLSL', 'FMOD', 'Houdini'],
    devlog: [
      {
        date: '2026-11-08',
        title: 'Making soil feel like a cushion, not a spreadsheet',
        body:
          'Voxel soil at first behaved like dry gravel — satisfying to dig, miserable to plant. We rebuilt the top two layers as mass-spring columns with a shared pressure solve, then tuned dampening until feet left soft craters. It cost three days and saved the whole gardening loop.'
      },
      {
        date: '2026-07-19',
        title: '62k wishlists and what playtesters changed',
        body:
          'Three friction points showed up in every session: meteor warning arrows were too quiet, the seed wheel had too many tabs, and nobody understood why a graft failed. We fixed all three in one sprint; playtest scores moved from 4.1 to 4.8.'
      },
      {
        date: '2026-04-03',
        title: 'A meteor should not just be a bomb',
        body:
          'Destruction is cheap; surprise is better. Every meteor now carries a seed payload and leaves a biome crater whose soil chemistry reacts with your garden. Players started aiming meteors instead of running from them — that was the game.'
      }
    ],
    engine: {
      summary:
        'A voxel soil simulation runs on worker threads while the renderer rebuilds only dirty 8×8 soil bricks. Weather, meteors and flora genes are authored through a shared Houdini-to-engine pipeline.',
      modules: [
        { name: 'SoilVoxel', desc: 'Chunked 8×8 brick grid with worker-side spring solve.' },
        { name: 'MeteorComposer', desc: 'Seeded reward / crater / biome-payload generator.' },
        { name: 'FloraGene', desc: '140-gene procedural plant assembler with graft rules.' },
        { name: 'GravityWell', desc: 'Orbit camera and planetoid tilt solver for 4 players.' }
      ],
      budget: [
        ['Target frame rate', '60 fps · mid-range GPU'],
        ['Playtest window', 'Q1 2027 · 4,000 keys'],
        ['Build time', 'In production · team of 6']
      ]
    }
  },
  {
    id: 'paper-moon',
    index: '04',
    title: 'Paper Moon',
    genre: 'Narrative puzzle-platformer',
    year: '2023',
    status: 'Shipped',
    platforms: ['iOS', 'Nintendo Switch', 'PC'],
    accent: 'coral',
    tagline: 'Fold the night sky to get one small fox home.',
    summary:
      'A quiet folding game in seven paper tableaux. Pull corners of the world to rebuild bridges, align constellations and let a paper fox carry the last ember back across the dark. Our first release — still the one kids write to us about.',
    metrics: [
      { k: '2.3M', v: 'players' },
      { k: 'Apple', v: 'Design runner-up' },
      { k: '4.8/5', v: 'iOS rating' }
    ],
    highlights: [
      '2.5D paper-folding mesh runtime',
      '4,200 hand-drawn frames packed into 18 MB',
      'Wordless onboarding: 42 icons, 9 languages'
    ],
    art: 'paper',
    stack: ['Unity URP', 'C# Tools', 'Custom Crease Solver', 'Wwise'],
    devlog: [
      {
        date: '2023-12-05',
        title: 'Why Paper Moon has no words',
        body:
          'We tried a narrator first. Every line explained the joke before the art could land. We stripped the script to 42 universal icons, tested with players who did not share a language, and watched them finish the first tableau without a single prompt.'
      },
      {
        date: '2023-08-22',
        title: 'The fold that broke physics',
        body:
          'Rigid-body folding tore the artwork at every crease. We wrote a 200-line crease solver that sweeps vertices along paper memory axes rather than colliders. It is not physically accurate; it is dramatically accurate — the fold always goes where the drawing wants.'
      },
      {
        date: '2023-02-09',
        title: 'Shipping a five-person game on three platforms',
        body:
          'Our first console submission missed one thing: 4096 atlases made loading hitch on Switch. We split the atlas into four 2048 pages, moved decoding to a worker, and shipped the same build to iOS, Switch and PC with an 18 MB install.'
      }
    ],
    engine: {
      summary:
        'A tiny custom fold solver and an icon-scripted interaction runner sit on top of Unity URP. Every tableau is authored as layered SVG-like paper panels compiled to a single procedural mesh.',
      modules: [
        { name: 'CreaseSolver', desc: 'Vertex sweep along authored paper-memory axes.' },
        { name: 'PaperDepth', desc: '2.5D layered depth-sort with ink-edge shader.' },
        { name: 'IconScript', desc: 'Wordless interaction prompts driven by 42 icons.' },
        { name: 'EmberTrail', desc: 'Pathfinding hint ribbon for the fox and light.' }
      ],
      budget: [
        ['Install size', '18 MB · three platforms'],
        ['Tableaux', '7 chapters · ~2.5 hours'],
        ['Build time', '11 months · team of 3']
      ]
    }
  }
];

export const CAPABILITIES = [
  {
    id: 'systems',
    index: '01',
    title: 'Gameplay Systems',
    kicker: 'Loops that feel right in the hands before they look right on paper.',
    body:
      'We prototype the feel first — movement, hit-stop, netcode, AI budgets — then build systems that stay readable at 60 fps on Steam Deck. Deterministic simulation, rollback-friendly state and tooling designers actually open on a Tuesday.',
    deliverables: [
      'Mechanics & combat prototyping',
      'Deterministic co-op / rollback netcode',
      'ECS architecture & performance passes',
      'Accessibility & difficulty tuning'
    ],
    stack: ['Unreal 5', 'Unity DOTS', 'Custom C++ ECS', 'GGPO Rollback'],
    timeline: '2–4 week prototype · 6–12 week vertical slice',
    visual: 'systems'
  },
  {
    id: 'shaders',
    index: '02',
    title: 'Custom Shaders',
    kicker: 'Stylised rendering with bones: voxel light, weather, ink and material firsts.',
    body:
      'Our render team writes GLSL and HLSL for the exact look — tri-planar voxel lighting, soft volumetric weather, inked outlines, compute-driven GI and post stacks that hold up on handheld GPUs without melting the battery.',
    deliverables: [
      'Stylised lighting & voxel shaders',
      'Weather, water & atmospheric FX',
      'Compute GI & post-processing stacks',
      'GPU profiling & Switch / Deck ports'
    ],
    stack: ['HLSL', 'GLSL', 'RenderGraph', 'Compute Voxel GI', 'Houdini'],
    timeline: '1–3 week look-dev sprint · 4–8 week shader pack',
    visual: 'shaders'
  },
  {
    id: 'worlds',
    index: '03',
    title: 'Worldbuilding & Audio',
    kicker: 'Dioramas with a pulse: art direction, modular worlds and scores that react.',
    body:
      'Illustration, voxel and 3D modelling, level composition and adaptive audio under one roof. We design places that reward lingering — lantern paths, readable landmarks, tiny sounds you remember after the credits.',
    deliverables: [
      'Art direction & world style bibles',
      'Modular diorama & environment kits',
      'Adaptive scores & interactive sound',
      'Launch key art & storefront trailers'
    ],
    stack: ['Blender', 'Substance 3D', 'FMOD', 'Wwise', 'Pro Tools'],
    timeline: '2-week visual direction · 6–10 week world kit',
    visual: 'worlds'
  }
];

export const PROCESS = [
  { n: '01', t: 'Prototype', d: 'Two weeks to prove the verb feels good.' },
  { n: '02', t: 'Vertical Slice', d: 'Six weeks to prove the world holds.' },
  { n: '03', t: 'Production', d: '12–24 weeks of systems, level and audio blocks.' },
  { n: '04', t: 'Launch & Live-Ops', d: 'Cert, storefronts, patches and seasonal boards.' }
];

export const TIMELINE = [
  {
    id: 'tl-1',
    date: '2026-11-12',
    year: '2026',
    type: 'devlog',
    tag: 'Devlog',
    title: 'Moss & Meteor crosses 62k wishlists',
    summary:
      'What changed after playtest #4: softer soil, louder meteor warnings, and a new gravity-well tool that lets gardeners tilt the whole planetoid.',
    bullets: [
      'Playtest score moved from 4.1 to 4.8 after one focus sprint.',
      'Soil now craters under footsteps instead of behaving like gravel.',
      'First public playtest opens Q1 2027 with 4,000 keys.',
      'Trailer #2 was cut in-house from in-engine captures.'
    ]
  },
  {
    id: 'tl-2',
    date: '2026-09-24',
    year: '2026',
    type: 'milestone',
    tag: 'Milestone',
    title: 'Nyx & Voxel opens a Lisbon audio room',
    summary:
      'Four composers, one treated room and a wall of modular synths. Meet the European half of the studio and how we record rain on six kinds of roof.',
    bullets: [
      'Treated room built for 5.1 scoring and field-recording edits.',
      'Modular wall now drives the adaptive beds in Hollow Circuit.',
      'Team reaches nine across Kyoto, Lisbon and two remote time zones.',
      'Open studio sessions every first Friday, by appointment.'
    ]
  },
  {
    id: 'tl-3',
    date: '2025-10-08',
    year: '2025',
    type: 'release',
    tag: 'Release',
    title: 'Hollow Circuit 1.0 is live on Steam & Deck',
    summary:
      '400 cards, 20-minute runs and three seasonal boards at launch. Steam Deck Verified at 60 fps on the first pass.',
    bullets: [
      '1.1 million players had already played the demo.',
      '400 launch cards and 120 mods, all authored in our effect DSL.',
      'Three seasonal boards rotate every ten weeks.',
      'First patch landed 48 hours later without breaking existing runs.'
    ]
  },
  {
    id: 'tl-4',
    date: '2025-04-17',
    year: '2025',
    type: 'milestone',
    tag: 'Milestone',
    title: 'Hollow Circuit demo hits 1.1M players',
    summary:
      'What 1.1 million demo players taught us about the first ten minutes of a system game, and the two cards we cut before launch.',
    bullets: [
      'Median session length: 26 minutes; 74% finished a full run.',
      'Funnel showed players bouncing on the third tutorial card.',
      'We rebuilt the opening board around a single copper trace.',
      'Demo wishlist conversion reached 19% — our best to date.'
    ]
  },
  {
    id: 'tl-5',
    date: '2024-06-11',
    year: '2024',
    type: 'release',
    tag: 'Release',
    title: 'Tidewalker ships on PC, Switch & PS5',
    summary:
      'Our co-op lighthouse story goes live in 14 languages with cross-play between both players on any platform.',
    bullets: [
      'Cross-platform co-op via deterministic rollback netcode.',
      'Switch version locked at 60 fps from the first submission.',
      '94% positive Steam reviews across 4,200 reviews.',
      'IGF 2025 Honorable Mention for Excellence in Design.'
    ]
  },
  {
    id: 'tl-6',
    date: '2023-03-02',
    year: '2023',
    type: 'release',
    tag: 'Release',
    title: 'Paper Moon launches on iOS & Switch',
    summary:
      'A seven-tableau folding story, an Apple Design Runner-Up nod, and 2.3 million players who wrote to the fox.',
    bullets: [
      'Wordless story told with 42 icons across 9 languages.',
      '18 MB install with 4,200 hand-drawn frames.',
      'Apple Design Award runner-up, 2023.',
      'Still our most-played title in classrooms and libraries.'
    ]
  }
];

export const TEAM = [
  {
    id: 'aiko',
    name: 'Aiko Tanaka',
    role: 'Co-founder & Creative Director',
    city: 'Kyoto',
    img: 'https://images.pexels.com/photos/15756409/pexels-photo-15756409.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    imgAlt: 'Aiko Tanaka, Creative Director at Nyx & Voxel',
    bio:
      'Ex-Kyoto arcade cabinet artist turned game director. Aiko draws the first diorama of every project on graph paper before anyone opens an engine, and leads the feel of every jump.',
    tags: ['Direction', 'Diorama Art', 'Level Flow'],
    now: 'Building the Moss & Meteor moon garden.',
    quote: 'If it reads in silhouette on a train window, it ships.'
  },
  {
    id: 'rafael',
    name: 'Rafael Mendes',
    role: 'Co-founder & Technical Director',
    city: 'Lisbon',
    img: 'https://images.pexels.com/photos/33261966/pexels-photo-33261966.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    imgAlt: 'Rafael Mendes, Technical Director at Nyx & Voxel',
    bio:
      'Engine programmer who likes small binaries and honest frame graphs. Wrote Tidewalker’s voxel streamer and Hollow Circuit’s deterministic card interpreter. Keeps us at 60 fps on handhelds.',
    tags: ['Engine', 'Netcode', 'Custom Shaders'],
    now: 'Profiling compute voxel GI for handheld ports.',
    quote: 'A frame budget is a design document.'
  },
  {
    id: 'maya',
    name: 'Maya Okafor',
    role: 'Art Director & Worldbuilder',
    city: 'Lisbon',
    img: 'https://images.pexels.com/photos/37178230/pexels-photo-37178230.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    imgAlt: 'Maya Okafor, Art Director at Nyx & Voxel',
    bio:
      'Sculpts modular diorama kits and the tiny props nobody notices until they are gone. Maya’s rule: if a landmark does not read in silhouette at thumbnail size, it is not finished.',
    tags: ['Voxels', 'Lighting', 'Prop Kits'],
    now: 'Grafting 140 flora genes for playtest #5.',
    quote: 'A good landmark is a promise you keep from far away.'
  },
  {
    id: 'sora',
    name: 'Sora Lindqvist',
    role: 'Audio Director & Composer',
    city: 'Kyoto',
    img: 'https://images.pexels.com/photos/21967308/pexels-photo-21967308.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg',
    imgAlt: 'Sora Lindqvist, Audio Director at Nyx & Voxel',
    bio:
      'Turns weather into melody. Built adaptive FMOD beds that respond to wind, tide and how close teammates stand. Collects field recordings of rain on different roofs.',
    tags: ['Adaptive Score', 'FMOD', 'Field Audio'],
    now: 'Scoring Hollow Circuit’s fourth seasonal board.',
    quote: 'Silence is just a rest with better lighting.'
  }
];

export const STUDIO_PHOTO = {
  src: 'https://images.pexels.com/photos/28550000/pexels-photo-28550000.jpeg?auto=compress&cs=tinysrgb&w=1400&fm=jpg',
  alt: 'Nyx & Voxel studio desk with tablet, monitors and neon ambient light'
};

export const CLOSING_PHOTO = {
  src: 'https://images.pexels.com/photos/33050960/pexels-photo-33050960.jpeg?auto=compress&cs=tinysrgb&w=1400&fm=jpg',
  alt: 'Neon-lit playtest corner with controllers and monitors'
};

export const INQUIRY_TYPES = [
  'Publishing pitch',
  'Co-development / work-for-hire',
  'Interactive installation',
  'Brand world / playable campaign',
  'Something else'
];

export const BUDGET_BANDS = [
  '$25k – $60k',
  '$60k – $150k',
  '$150k – $500k',
  '$500k+',
  'Not sure yet'
];

export const TIMELINES = ['Next 4–8 weeks', 'This quarter', '6–12 months out', 'Flexible'];

export const PLATFORM_OPTIONS = ['PC / Steam', 'Console', 'Switch / Mobile', 'Web / Installation'];

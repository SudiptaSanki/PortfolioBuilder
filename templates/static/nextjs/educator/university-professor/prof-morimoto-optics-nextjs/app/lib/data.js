// Prof. Kenji Morimoto — Quantum Optics & Photonics Lab
// All copy, people, grants, publications, courses and openings are original fictional content
// written for this Academic / Faculty portfolio template.

export const BRAND = {
  name: 'Prof. Kenji Morimoto',
  short: 'K. Morimoto',
  lab: 'Quantum Optics & Photonics Laboratory',
  labShort: 'Morimoto Photonics Lab',
  institution: 'Kyoto Institute of Photonic Sciences',
  institutionShort: 'KIPS',
  department: 'Department of Applied Physics',
  tagline: 'Chair of Experimental Photonics · KIPS Kyoto',
  email: 'k.morimoto@kips-photonics.example',
  phone: '+81 774 00 1180',
  address: 'Research Wing B, Room 4-118, 17 Habikino Science Park, Seika, Kyoto 619-0237',
};

export const NAV = [
  { id: 'bench', label: 'The Bench' },
  { id: 'appointments', label: 'Appointments' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'visit', label: 'Visit' },
];

export const HERO = {
  lede:
    'Chair of Experimental Photonics at the Kyoto Institute of Photonic Sciences. I study how light slows, bends and splits inside engineered glass and silicon — one boundary at a time.',
  benchHint: 'Drag the glass to rotate the prism, or switch the source. Every beam below is traced with Snell’s law in real time.',
  stats: [
    { k: 'Appointment', v: 'Professor, KIPS Applied Physics' },
    { k: 'Lab', v: '15 researchers · Wing B, 4-118' },
    { k: 'Active grants', v: '4 awards · ¥183.1M' },
    { k: 'Publications', v: '64 papers · h-index 31' },
  ],
};

export const APPOINTMENTS = [
  {
    period: '2022 — present',
    role: 'Professor (Chair), Experimental Photonics',
    org: 'Department of Applied Physics, Kyoto Institute of Photonic Sciences (KIPS)',
    note: 'Holds the KIPS Chair in Quantum Optics and leads the 15-person Morimoto Photonics Laboratory.',
    current: true,
  },
  {
    period: '2021 — present',
    role: 'Principal Investigator, Photonics Initiative',
    org: 'KIPS Research Wing B — Rooms 4-118 (lab) and 4-412 (office)',
    note: 'Founded the laboratory in 2021 with a KIPS Frontier start-up award and two optical tables.',
    current: true,
  },
  {
    period: '2025 — present',
    role: 'Visiting Fellow',
    org: 'Institute of Quantum Optics, Zürich',
    note: 'Sabbatical-year collaboration on cryogenic photonic interconnects (8 weeks per year).',
    current: true,
  },
  {
    period: '2017 — 2022',
    role: 'Associate Professor, Electronic Science',
    org: 'Kyoto Prefectural University',
    note: 'Built the dispersion metrology programme and supervised 11 MSc theses.',
    current: false,
  },
  {
    period: '2015 — 2017',
    role: 'Postdoctoral Fellow',
    org: 'Centre for Photonic Systems, Delft',
    note: 'Topological waveguides and slow-light photonic crystals.',
    current: false,
  },
];

export const EDUCATION = [
  { period: '2011 — 2015', title: 'Ph.D., Applied Physics', org: 'Kansai Institute of Science & Technology — thesis on slow-light photonic crystals' },
  { period: '2007 — 2011', title: 'B.Sc., Physics', org: 'Kyoto Municipal University — graduated with the Ogawa Optics Prize' },
];

export const CREDENTIALS = [
  'Member, Japan Society of Applied Physics (JSAP)',
  'Senior Member, Optica (formerly OSA)',
  'Associate Editor, Photonics Letters (2024–present)',
  'Reviewer for Nature Photonics, PRL and Optica',
];

export const LAB = {
  name: 'Morimoto Photonics Laboratory',
  subtitle: 'Quantum Optics & Photonics Lab — KIPS Research Wing B, 4th floor',
  people: [
    { n: '4', l: 'Postdocs' },
    { n: '6', l: 'PhD students' },
    { n: '4', l: 'MSc students' },
    { n: '1', l: 'Lab engineer' },
  ],
  facilities: [
    'Ultrafast laser suite — 80 fs Ti:sapphire + optical parametric amplifier',
    'Cryogenic micro-photoluminescence station, 4 K to 300 K',
    'Cleanroom access for silicon-nitride nanofabrication',
    'Prism & grating spectrometer arc (4.72 m optical track)',
    'Inverse-design compute node — 12 GPU workstations',
  ],
  culture:
    'Group meeting Tuesdays at 09:30 in Room 4-120. First-authorship is decided by contribution, not seniority. Every student runs their own bench session by their second semester.',
};

export const GRANTS = [
  {
    role: 'PI',
    title: 'Dispersion-Engineered Quantum Light in Photonic Crystals',
    funder: 'MEXT Quantum Photonics Flagship — KAKENHI (S)',
    period: '2024 — 2029',
    amount: 92000000,
    remaining: 62,
    status: 'Active',
  },
  {
    role: 'Co-PI',
    title: 'Topologically Protected Waveguides for Cryogenic Photonic Interconnects',
    funder: 'KIPS–MEXT Joint Frontier Fund',
    period: '2025 — 2028',
    amount: 48600000,
    remaining: 74,
    status: 'Active',
  },
  {
    role: 'PI',
    title: 'Strain-Engineered 2D Single-Photon Sources for Quantum Networks',
    funder: 'Japan Science & Photonics Foundation',
    period: '2023 — 2027',
    amount: 24000000,
    remaining: 41,
    status: 'Active',
  },
  {
    role: 'PI',
    title: 'Ultrafast Broadband Dispersion Tomography',
    funder: 'Photonics Industry Consortium — PIC-12',
    period: '2026 — 2028',
    amount: 18500000,
    remaining: 88,
    status: 'Active',
  },
];

export const RESEARCH = [
  {
    key: 'dispersion',
    index: 'A',
    tab: 'Dispersion & Slow Light',
    title: 'Bending light on purpose',
    dek: 'We shape the refractive-index dispersion of glass and silicon nitride so pulses slow down, compress and arrive on time — without losing energy to the lattice.',
    body: [
      'A prism is the simplest dispersion engineer in physics: every wavelength leaves at a slightly different angle. Our work pushes that idea onto a chip. Chirped photonic-crystal waveguides and prism-coupled gratings give us a group index we can dial from 2.4 to 4.3 while holding loss under 2 dB/cm.',
      'That control is what makes a 9-fs pulse possible on a centimetre-scale device, and it is why our broadband dispersion tomography method can read n(λ) across 400 nm of bandwidth in a single shot. The same physics underpins the bench simulator at the top of this page.',
    ],
    questions: [
      'How flat can a slow-light band be before disorder closes the gap?',
      'Can dispersion be measured fast enough to watch a chip anneal?',
      'What is the lowest-loss geometry that still supports a group index above 4?',
    ],
    methods: ['Chirped SiN photonic crystals', 'Prism-coupled gratings', 'Fano resonances', 'Fourier-transform spectroscopy', 'Adjoint optimisation'],
    outcomes: [
      { v: '1.8×', l: 'group-index enhancement in chirped SiN crystals' },
      { v: '9 fs', l: 'on-chip pulse compression at 1550 nm' },
      { v: '0.02 nm', l: 'dispersion repeatability across 40 dies' },
    ],
    figure: 'prism',
  },
  {
    key: 'emitters',
    index: 'B',
    tab: 'Quantum Emitters & Entanglement',
    title: 'One photon at a time, on demand',
    dek: 'Solid-state emitters in hexagonal boron nitride and epitaxial quantum dots are tuned into nanocavities so that each emission is indistinguishable and each pair is entangled.',
    body: [
      'A quantum network needs sources, not just photons. We strain-localise colour centres in hBN to place emitters at telecom-adjacent wavelengths, then couple them to photonic-crystal cavities with a Purcell factor above 12. At 4 K, our best devices reach 94.2% single-photon purity at an 18 MHz count rate.',
      'Two of those sources on one chip allow Hong–Ou–Mandel interference with 91% visibility and on-chip Bell-state projection. The next milestone is an emitter–cavity interface that stays aligned through a thermal cycle from 300 K to 4 K.',
    ],
    questions: [
      'Can a cavity lock two emitters into the same spectral window without tuning dyes?',
      'Which strain geometry gives the highest yield per fabricated device?',
      'How long can photon indistinguishability survive on-chip routing?',
    ],
    methods: ['hBN colour centres', 'Cryogenic micro-PL', 'Photonic-crystal cavities', 'Hanbury Brown–Twiss', 'Resonant two-photon excitation'],
    outcomes: [
      { v: '94.2%', l: 'single-photon purity (g⁽²⁾(0) = 0.058)' },
      { v: '18 MHz', l: 'saturated count rate per emitter' },
      { v: '0.92', l: 'on-chip Bell-state fidelity' },
    ],
    figure: 'emitters',
  },
  {
    key: 'metasurfaces',
    index: 'C',
    tab: 'Metasurfaces & Photonic Chips',
    title: 'Flat optics, inverse-designed',
    dek: 'Adjoint optimisation turns a thousand nanoscale pillars into spectrometers, lenses and topological waveguides that fit on a fingertip.',
    body: [
      'Rather than hand-drawing a device, we let Maxwell’s equations pick the geometry. Our adjoint solver optimises 1,024 scatterer pillars at once across a 300 nm bandwidth; the best silica-nitride spectrometers separate 12 wavelength channels in a footprint of 60 × 90 µm with 0.45 nm resolution.',
      'The same platform carries topologically protected edge states: robust waveguides that keep transmitting through a 30° bend even when a fabrication defect removes three resonators. We are now coupling those waveguides to quantum emitters for cryogenic interconnects.',
    ],
    questions: [
      'How many channels can one inverse-designed footprint separate before crosstalk wins?',
      'Can topological protection survive packaging and thermal cycling?',
      'What minimum feature size does a foundry need for 70% efficiency?',
    ],
    methods: ['Adjoint inverse design', 'SiN foundry process', 'Topological photonic lattices', 'FDTD simulation', 'Electron-beam lithography'],
    outcomes: [
      { v: '12', l: 'channels in a 60 × 90 µm spectrometer' },
      { v: '1.8 dB/cm', l: 'propagation loss in SiN waveguides' },
      { v: '71%', l: 'measured coupling efficiency of optimised gratings' },
    ],
    figure: 'metasurface',
  },
];

export const TOPICS = ['All topics', 'Dispersion', 'Quantum Emitters', 'Metasurfaces', 'Quantum Optics'];

export const PUBLICATIONS = [
  {
    id: 'p1', year: 2026, topic: 'Dispersion',
    title: 'Dispersion-engineered slow light in chirped silicon-nitride photonic crystals',
    authors: 'K. Morimoto, H. Fujisawa, R. Nakano, E. Lindqvist',
    venue: 'Nature Photonics', vol: '20', pages: '214–222',
    doi: '10.5555/kips.2026.0142',
    abstract:
      'We demonstrate a chirped silicon-nitride photonic-crystal waveguide whose group index is tuned continuously from 2.4 to 4.3 by lithographic chirp alone. At the band edge, a 120-fs pulse compresses to 9 fs over a 2.1 mm device while total insertion loss stays below 3.2 dB. The measured dispersion agrees with Bloch-mode calculations to within 0.4% across 180 nm of bandwidth.',
  },
  {
    id: 'p2', year: 2026, topic: 'Quantum Emitters',
    title: 'Single-photon emission from strain-localized hBN colour centres at telecom-adjacent wavelengths',
    authors: 'A. Sato, K. Morimoto, M. Ishikawa, L. Brandt',
    venue: 'Physical Review Letters', vol: '136', pages: '083601',
    doi: '10.5555/kips.2026.0318',
    abstract:
      'Strain-localized colour centres in hexagonal boron nitride are positioned deterministically at 1,285 nm with a 71% yield per invented site. Under resonant two-photon excitation at 4 K we measure g⁽²⁾(0) = 0.058 and a saturated count rate of 18 MHz, with linewidths below 140 MHz across a 40-emitter ensemble.',
  },
  {
    id: 'p3', year: 2026, topic: 'Metasurfaces',
    title: 'Inverse-designed multi-channel metasurface spectrometer with sub-nanometre resolution',
    authors: 'Y. Kobayashi, K. Morimoto, T. Maurer',
    venue: 'Optica', vol: '13', pages: '88–95',
    doi: '10.5555/kips.2026.0401',
    abstract:
      'An adjoint-optimised silicon-nitride metasurface separates 12 spectral channels in a 60 × 90 µm footprint. Reconstructed spectra match a commercial grating spectrometer to 0.45 nm resolution between 760 and 800 nm, enabling a fingertip instrument for lab-on-chip absorption spectroscopy.',
  },
  {
    id: 'p4', year: 2025, topic: 'Metasurfaces',
    title: 'Topologically protected edge states in coupled-resonator optical waveguides on silicon nitride',
    authors: 'K. Morimoto, S. Harada, F. De Angelis',
    venue: 'Science Advances', vol: '11', pages: 'eadq7741',
    doi: '10.5555/kips.2025.0088',
    abstract:
      'We realise a valley-Hall photonic insulator in a foundry silicon-nitride platform and couple it to a single-mode bus waveguide. Edge states survive a 30° sharp bend and three missing resonators with less than 0.6 dB additional loss, and remain single-mode over a 22 nm window.',
  },
  {
    id: 'p5', year: 2025, topic: 'Dispersion',
    title: 'Minimum-deviation tomography: a prism-based method for broadband dispersion metrology',
    authors: 'K. Morimoto, N. Aoki, C. Vogel',
    venue: 'Light: Science & Applications', vol: '14', pages: '112',
    doi: '10.5555/kips.2025.0112',
    abstract:
      'A single rotation of a calibrated prism measures the refractive index of a thin-film sample across 400 nm of bandwidth. We derive the minimum-deviation condition for an arbitrary incident angle, report 2 × 10⁻⁵ index precision, and verify the method against Sellmeier dispersion of N-BK7 glass.',
  },
  {
    id: 'p6', year: 2025, topic: 'Quantum Emitters',
    title: 'Hong–Ou–Mandel interference from two electrically driven hBN single-photon sources',
    authors: 'A. Sato, K. Morimoto, D. Oka',
    venue: 'npj Quantum Information', vol: '11', pages: '45',
    doi: '10.5555/kips.2025.0045',
    abstract:
      'Two strain-localized hBN emitters driven by a shared pulsed contact are brought to spectral overlap using local strain electrodes. The measured coalescence visibility of 78% without narrow-band filtering represents a practical route to integrated quantum photonic circuits operating above liquid-nitrogen temperatures.',
  },
  {
    id: 'p7', year: 2024, topic: 'Dispersion',
    title: 'Fano resonances and group-index enhancement in a tunable prism-coupled grating',
    authors: 'H. Fujisawa, K. Morimoto, P. Rivière',
    venue: 'Physical Review A', vol: '110', pages: '023512',
    doi: '10.5555/kips.2024.0235',
    abstract:
      'Coupling a prism to a high-contrast sub-wavelength grating produces sharp Fano lines whose group index reaches 11.6 at the minimum of the resonance. We map the resonance with angle-resolved spectroscopy and show that a 4° change in prism orientation shifts the band edge by 14 nm.',
  },
  {
    id: 'p8', year: 2024, topic: 'Quantum Emitters',
    title: 'Cryogenic photoluminescence of waveguide-coupled quantum dots with 94% single-photon purity',
    authors: 'K. Morimoto, A. Sato, M. Ishikawa',
    venue: 'Applied Physics Letters', vol: '124', pages: '141102',
    doi: '10.5555/kips.2024.1411',
    abstract:
      'We report the lowest-noise on-chip coupling of epitaxial quantum dots to a silicon-nitride waveguide at 4 K. Collection efficiency improves by a factor of 9 over free-space objectives, with a single-photon purity of 94.2% at a 9.5 MHz emission rate.',
  },
  {
    id: 'p9', year: 2024, topic: 'Metasurfaces',
    title: 'Adjoint-optimised silicon nitride gratings for on-chip Fourier-transform spectroscopy',
    authors: 'Y. Kobayashi, T. Maurer, K. Morimoto',
    venue: 'ACS Photonics', vol: '11', pages: '902–910',
    doi: '10.5555/kips.2024.0902',
    abstract:
      'A 180-µm-long apodised grating fabricated in a single silicon-nitride etch step yields a 71% coupling efficiency with −22 dB sidelobes. When paired with a thermal interferometer, the device resolves 10 spectral lines between 1,520 and 1,580 nm in under 50 ms.',
  },
  {
    id: 'p10', year: 2023, topic: 'Quantum Optics',
    title: 'Slow-light-enhanced second-harmonic generation in a dispersion-flattened photonic-crystal waveguide',
    authors: 'K. Morimoto, H. Fujisawa, S. Harada',
    venue: 'Optics Express', vol: '31', pages: '22014–22026',
    doi: '10.5555/kips.2023.2201',
    abstract:
      'Engineering a flat group-index plateau across 40 nm doubles the effective interaction length for second-harmonic generation in silicon nitride. We observe a 5.4 dB conversion improvement over a strip waveguide of identical footprint without thermal tuning.',
  },
  {
    id: 'p11', year: 2023, topic: 'Quantum Emitters',
    title: 'Deterministic coupling of a single quantum emitter to a photonic crystal nanocavity via strain tuning',
    authors: 'A. Sato, K. Morimoto, R. Nakano',
    venue: 'Nano Letters', vol: '23', pages: '5140–5147',
    doi: '10.5555/kips.2023.5140',
    abstract:
      'A micromachined strain actuator aligns a single hBN colour centre to the fundamental mode of a silicon-nitride nanocavity at 4 K with sub-nanometre precision. The Purcell factor reaches 12.4 and the emission lifetime shortens from 4.1 ns to 0.33 ns.',
  },
  {
    id: 'p12', year: 2022, topic: 'Quantum Optics',
    title: 'Observation of quantum interference between two solid-state emitters in a prism-coupled cavity',
    authors: 'K. Morimoto, A. Sato, E. Lindqvist, M. Ishikawa',
    venue: 'Physical Review Letters', vol: '129', pages: '143602',
    doi: '10.5555/kips.2022.1436',
    abstract:
      'Two independent quantum dots coupled to a common prism-based microcavity show two-photon interference with 86% visibility. The open-cavity geometry allows the emitter–cavity detuning to be tuned mechanically, providing a reusable platform for entanglement swapping.',
  },
];

export function toBibtex(p) {
  const first = p.authors.split(',')[0].trim().split(' ').pop().toLowerCase().replace(/[^a-z]/g, '');
  const key = `${first}${p.year}${p.title.split(' ').slice(0, 2).join('').toLowerCase().replace(/[^a-z]/g, '')}`;
  const authorList = p.authors
    .split(',')
    .map((a) => a.trim())
    .map((a) => {
      const parts = a.replace('*', '').split(' ');
      const last = parts.pop();
      return `${last}, ${parts.join(' ')}`;
    })
    .join(' and ');
  return `@article{${key},
  author  = {${authorList}},
  title   = {${p.title}},
  journal = {${p.venue}},
  volume  = {${p.vol}},
  pages   = {${p.pages}},
  year    = {${p.year}},
  doi     = {${p.doi}}
}`;
}

export const COURSES = [
  {
    code: 'PHYS 302', title: 'Classical Optics & Wave Phenomena', level: 'Undergraduate',
    term: 'Fall 2026', credits: '3', enrolled: '54', role: 'Lecturer',
    blurb: 'Interference, diffraction and polarisation from Huygens to Fourier optics, with a weekly prism-bench session in Room 4-118.',
    modules: [
      'Geometric optics, Fermat’s principle and matrix ray tracing',
      'Wave equation, superposition and coherence',
      'Fresnel and Fraunhofer diffraction — the single-slit sinc² pattern',
      'Polarisation, Jones calculus and birefringent prisms',
      'Dispersion, group velocity and pulse propagation',
    ],
    assessment: '40% bench reports · 30% problem sets · 30% final exam',
  },
  {
    code: 'PHYS 341', title: 'Modern Photonics Laboratory', level: 'Undergraduate',
    term: 'Spring 2026', credits: '2', enrolled: '38', role: 'Lab lead',
    blurb: 'Eight two-week experiments spanning interferometry, laser diode characterisation, fibre coupling and single-photon counting.',
    modules: [
      'Michelson and Mach–Zehnder interferometry',
      'Laser diode threshold, beam profile and coherence',
      'Fibre launch, connector care and coupling loss budget',
      'Spectrometer calibration with known emission lines',
      'Hanbury Brown–Twiss coincidence counting',
    ],
    assessment: '70% lab notebooks · 20% oral defence · 10% safety sign-off',
  },
  {
    code: 'PHYS 421', title: 'Laser Physics & Quantum Electronics', level: 'Graduate',
    term: 'Fall 2026', credits: '3', enrolled: '41', role: 'Lecturer',
    blurb: 'From gain media and resonator stability to mode-locking, nonlinear conversion and frequency combs.',
    modules: [
      'Einstein coefficients, gain and saturation',
      'Optical resonators — stability, modes and cavity lifetime',
      'Q-switching and active/passive mode-locking',
      'Second-order and third-order nonlinear optics',
      'Ultrafast pulses, chirp and frequency combs',
    ],
    assessment: '30% problem sets · 30% design project · 40% final exam',
  },
  {
    code: 'PHYS 514', title: 'Dispersion Engineering for Photonic Systems', level: 'Graduate',
    term: 'Spring 2026', credits: '3', enrolled: '19', role: 'Lecturer',
    blurb: 'A project-based course on designing, measuring and inverting dispersion in waveguides, gratings and metamaterials.',
    modules: [
      'Sellmeier relations, Kramers–Kronig and group index',
      'Waveguide and photonic-crystal dispersion diagrams',
      'Slow light, band-edge folding and disorder',
      'Chirped gratings and pulse compression',
      'Inverse design of dispersive elements with adjoint methods',
    ],
    assessment: '50% design project · 25% seminar critique · 25% final report',
  },
  {
    code: 'PHOT 690', title: 'Frontier Seminar in Photonics', level: 'Seminar',
    term: 'Year-round · Wed 16:00', credits: '1', enrolled: 'Open to all', role: 'Convenor',
    blurb: 'Weekly seminar with visiting speakers and student-led paper critiques. Each enrolled student presents once per semester.',
    modules: [
      'Weeks 1–4: quantum emitters and single-photon sources',
      'Weeks 5–8: metasurfaces and inverse design',
      'Weeks 9–12: ultrafast optics and frequency combs',
      'Weeks 13–15: student presentations and lab-open poster session',
    ],
    assessment: '50% seminar presentation · 50% written critiques',
  },
  {
    code: 'KIPS SUMMER', title: 'From Snell to Spectra — Optics at the Bench', level: 'Summer school',
    term: 'August 2026 · 5 days', credits: 'Workshop', enrolled: '32 participants', role: 'Director',
    blurb: 'A hands-on school for undergraduates across Japan: build a prism spectrometer, measure n(λ) of three glasses and present the dispersion curve.',
    modules: [
      'Day 1: Snell’s law, minimum deviation and prism alignment',
      'Day 2: building a 3D-printed spectrometer around a phone sensor',
      'Day 3: spectral line calibration and resolution budget',
      'Day 4: fitting Sellmeier coefficients from your own data',
      'Day 5: group presentation and tour of the KIPS laser suite',
    ],
    assessment: 'No grades — certificate for all who complete the bench notebook',
  },
];

export const OPENINGS = [
  {
    type: 'PhD',
    title: 'Dispersion-Engineered Quantum Light',
    term: 'Fall 2027 intake',
    status: 'Open',
    funding: 'Fully funded — MEXT tuition waiver, ¥220,000/month stipend, conference travel',
    deadline: '15 January 2027',
    reqs: [
      'MSc (or equivalent) in physics, photonics or electrical engineering',
      'Python plus one numerical toolsuite (COMSOL, Lumerical, Meep or similar)',
      'A hands-on optics course or lab project you can describe in detail',
      'A first-author paper or preprint is welcome, not required',
    ],
  },
  {
    type: 'Postdoc',
    title: 'Topological Photonic Interconnects',
    term: '2 years, renewable to 4',
    status: 'Rolling',
    funding: '¥6.4M per year plus ¥0.8M housing and relocation support',
    deadline: 'Reviewing on a rolling basis until filled',
    reqs: [
      'PhD awarded within the last four years in physics or a related field',
      'Nanofabrication experience (e-beam lithography or dry etching) or cryogenic optical measurement',
      'At least one first-author publication in photonics or condensed-matter optics',
      'Interest in co-supervising PhD students and writing follow-on grants',
    ],
  },
  {
    type: 'MSc RA',
    title: 'Inverse-Designed Metasurface Spectrometers',
    term: '12 months · 20 h per week',
    status: '1 seat',
    funding: '¥160,000 per month research assistantship',
    deadline: 'Start April 2027 — apply by 28 February',
    reqs: [
      'Currently enrolled in an MSc programme at KIPS or a nearby university',
      'Coursework in optimisation, linear algebra or electromagnetics',
      'Comfortable following cleanroom protocols and documenting process runs',
      'You will contribute to a shared adjoint-design codebase',
    ],
  },
];

export const HOURS = {
  office: [
    { day: 'Tuesday', time: '14:00 — 16:00', place: 'Room 4-412, Wing B' },
    { day: 'Thursday', time: '10:00 — 12:00', place: 'Room 4-412, Wing B' },
  ],
  tours: [
    { day: '1st & 3rd Friday', time: '15:00 — 16:30', place: 'Room 4-118 · vestibule' },
  ],
  notes: [
    'KIPS students can walk in during office hours; external visitors should reserve a 30-minute slot.',
    'Lab visits are capped at six people. Closed-toe shoes are required; laser safety goggles are provided.',
    'For PhD or postdoc enquiries, choose that purpose in the form and attach nothing — we will follow up by email.',
  ],
  officeSlots: [
    'Tue 14:00–14:30', 'Tue 14:30–15:00', 'Tue 15:00–15:30', 'Tue 15:30–16:00',
    'Thu 10:00–10:30', 'Thu 10:30–11:00', 'Thu 11:00–11:30', 'Thu 11:30–12:00',
  ],
  tourSlots: ['Fri 15:00–15:45', 'Fri 15:45–16:30'],
};

export const FOOTER = [
  'Prof. Kenji Morimoto · Quantum Optics & Photonics Laboratory · KIPS Research Wing B, 4-118, Seika, Kyoto',
  '© 2026 Morimoto Photonics Lab · Fictional Academic / Faculty portfolio template · Next.js 15 · Three.js · Self-hosted type',
];

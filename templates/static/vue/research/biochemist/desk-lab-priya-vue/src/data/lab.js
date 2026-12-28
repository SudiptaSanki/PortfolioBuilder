// Dr. Priya Nair — Medical Researcher's Lab Bench (Template #170)
// Desk #6 of the 10-Desk Interactive 3D Series.
// Everything here is original and fictional: the person, lab, institute, journals, DOIs,
// grants, datasets and studies are invented for this template. DOI values are placeholders
// on the reserved 10.5555 example prefix and resolve to nothing.
// All microscopy visuals are drawn procedurally in lib/microscopy.js — no photographs.

export const PERSON = {
  name: 'Dr. Priya Nair',
  shortName: 'Priya Nair',
  role: 'Cellular biophysicist & principal investigator',
  email: 'lab@priyanair.example',
  refPrefix: 'PN-26-',
  badgeId: 'PN-26-0417',
  lab: 'Nair Lab for Organelle Dynamics',
  institute: 'Institute of Cell Physiology, Bengaluru',
  studio: 'Nair Lab for Organelle Dynamics · Institute of Cell Physiology, Bengaluru',
  handle: '@nairlab',
  availability:
    'Reading collaboration notes and 2027 lab applications through 31 March. Talks and seminars are being booked for February onward.',
  shortBio:
    'Priya Nair is a cellular biophysicist who watches living cells long enough to catch their organelles mid-decision. Her lab at the Institute of Cell Physiology, Bengaluru combines live-cell fluorescence microscopy, gene editing and a good deal of Python to ask how mitochondria, the endoplasmic reticulum and the nucleus agree on when to divide. She still keeps six glass slides on the rack above her bench, one for each study that would not leave her alone.',
  deskNote:
    'Everything on this bench is live: six slides, one eyepiece, a 96-well plate, a protocol binder and a laminated badge that opens the door to the fourth floor after hours.',
};

// Six cellular slide samples. `kind` selects the procedural microscopy painter.
// `signal` tints the slide label and the fluorescence glow.
export const SAMPLES = [
  {
    id: 'mito',
    n: '01',
    kind: 'mito',
    signal: 'lime',
    title: 'Fission Tide',
    short: 'Mito Network',
    slideLabel: 'MITO · DRP1',
    slideCode: 'PN-01',
    cell: 'HeLa · DRP1-GFP / TOMM20',
    marker: 'TOMM20–mScarlet · 561 nm',
    objective: '63× / 1.40 oil',
    field: '84 × 84 µm',
    scaleUm: 20,
    study: 'DRP1 condensates set the tempo of mitochondrial fission',
    journal: 'Journal of Cellular Biophysics',
    year: 2026,
    doi: '10.5555/jcb.2026.0417',
    type: 'Research article · in press',
    authors: 'Nair P, Raghavan M, Okafor D, Iyer K',
    cohort:
      'Live-cell Airyscan imaging of 1,214 HeLa cells across three CRISPR knock-in lines; FRAP of DRP1 condensates; segmentation with a U-Net pipeline and manual spot checks by two scorers blinded to condition.',
    finding:
      'DRP1 forms short-lived condensates about 14 seconds before constriction begins. The number of condensates per mitochondrion predicts fission timing better than total DRP1 recruitment (r² = 0.71).',
    note:
      'Meera spent a year insisting the flicker was real. It was — every mitochondrion that split had lit up in the same quiet way a quarter of a minute earlier.',
  },
  {
    id: 'sparks',
    n: '02',
    kind: 'sparks',
    signal: 'teal',
    title: 'Calcium Bloom',
    short: 'Calcium Sparks',
    slideLabel: 'Ca²⁺ SPARKS',
    slideCode: 'PN-02',
    cell: 'Neonatal cardiomyocytes · Fluo-4 AM',
    marker: 'Fluo-4 AM · 488 nm',
    objective: '40× / 1.30 oil',
    field: '132 × 132 µm',
    scaleUm: 50,
    study: 'Release units fire in pairs at the nuclear rim',
    journal: 'Biophysical Letters',
    year: 2025,
    doi: '10.5555/bpl.2025.1188',
    type: 'Research article',
    authors: 'Iyer K, Nair P, Bose A, Quintero T',
    cohort:
      'Line-scan confocal imaging of 312 paced cardiomyocytes at 1 Hz and 37 °C; sparks detected with a seeded wavelet detector; primary cultures pooled from 18 donors, analysed per donor.',
    finding:
      'Just over a third of spontaneous sparks sat within 2 µm of the nuclear envelope. Pair events there were 2.1× more frequent than at the cell periphery, and the second spark of a pair always followed within 60 ms.',
    note:
      'The cells were supposed to be quiet controls. Kavya noticed the pairs while checking focus drift, and the whole project turned on that one flicker near the nucleus.',
  },
  {
    id: 'actin',
    n: '03',
    kind: 'actin',
    signal: 'lime',
    title: 'Actin Swell',
    short: 'Actin Wave',
    slideLabel: 'ACTIN · LIFEACT',
    slideCode: 'PN-03',
    cell: 'U2OS · LifeAct–mNeonGreen',
    marker: 'LifeAct–mNeonGreen · 488 nm',
    objective: '63× / 1.40 oil',
    field: '84 × 84 µm',
    scaleUm: 20,
    study: 'A travelling actin wave organises cell-edge protrusions',
    journal: 'Cytoskeleton',
    year: 2025,
    doi: '10.5555/cyto.2025.0093',
    type: 'Research article',
    authors: 'Raghavan M, Okafor D, Nair P',
    cohort:
      'TIRF time-lapse of 148 U2OS cells, one frame every 2 s for 20 min, with optogenetic RhoA activation at the cell rear; kymograph and optical-flow analysis.',
    finding:
      'Waves travel at 38 nm/s and leave behind a trail of adhesions that stay put. Blocking formins halved wave speed without changing how often waves started.',
    note:
      'A wave is the cell arguing with its own edge. This one takes eleven seconds to cross and leaves the front softer than it found it.',
  },
  {
    id: 'pores',
    n: '04',
    kind: 'pores',
    signal: 'teal',
    title: 'Pore Lattice',
    short: 'Nuclear Pores',
    slideLabel: 'NUP96 · NUCLEUS',
    slideCode: 'PN-04',
    cell: 'iPSC-derived neurons, day 34 · Nup96-GFP',
    marker: 'Nup96–GFP · 488 nm',
    objective: '63× / 1.40 oil',
    field: '84 × 84 µm',
    scaleUm: 20,
    study: 'Nuclear pore density falls before a neuron matures',
    journal: 'Nucleus & Genome',
    year: 2024,
    doi: '10.5555/ng.2024.0327',
    type: 'Research article',
    authors: 'Quintero T, Nair P, Iyer K',
    cohort:
      'Two CRISPR-tagged iPSC lines differentiated to day 34 across six batches; single-molecule counting of Nup96–GFP on 2,406 nuclei, compared against day-12 progenitors.',
    finding:
      'Pore density drops from 38 to 22 per µm² between the progenitor and mature states. The drop starts at the nuclear pole that faces the axon hillock and spreads around the envelope over about four days.',
    note:
      'The pores do not disappear evenly. They thin from one side first, as if the nucleus were turning to look at the road ahead.',
  },
  {
    id: 'droplets',
    n: '05',
    kind: 'droplets',
    signal: 'lime',
    title: 'Lipid Glow',
    short: 'Lipid Droplets',
    slideLabel: 'BODIPY · LIPID',
    slideCode: 'PN-05',
    cell: 'Primary hepatocytes · BODIPY 493/503',
    marker: 'BODIPY 493/503 · 493 nm',
    objective: '40× / 1.30 oil',
    field: '132 × 132 µm',
    scaleUm: 50,
    study: 'Droplet–mitochondria pairing rises under oleate load',
    journal: 'Metabolic Cell Imaging',
    year: 2024,
    doi: '10.5555/mci.2024.0771',
    type: 'Research article',
    authors: 'Okafor D, Bose A, Nair P',
    cohort:
      'Primary hepatocytes from 22 mice of both sexes, 10–14 weeks old, fed 0, 100 or 400 µM oleate for 18 h; 5,860 droplets tracked with per-donor medians reported.',
    finding:
      'At 400 µM oleate the mean droplet volume tripled, but the fraction of droplets touching a mitochondrion rose only from 9% to 17%. Contact is limited by something other than droplet size.',
    note:
      'Bigger droplets did not make more friends. Whatever holds a droplet to a mitochondrion is looking for a particular surface, not a big one.',
  },
  {
    id: 'contacts',
    n: '06',
    kind: 'contacts',
    signal: 'lime',
    title: 'Contact Sites',
    short: 'ER–Mito Contacts',
    slideLabel: 'ER–MITO · GFP',
    slideCode: 'PN-06',
    cell: 'COS-7 · split-GFP (ER–OMM)',
    marker: 'Split-GFP · 488 + 561 nm',
    objective: '100× / 1.45 oil',
    field: '53 × 53 µm',
    scaleUm: 10,
    study: 'ER–mitochondria contacts mark the site of division',
    journal: 'Journal of Cellular Biophysics',
    year: 2026,
    doi: '10.5555/jcb.2026.0398',
    type: 'Research article',
    authors: 'Okafor D, Raghavan M, Quintero T, Nair P',
    cohort:
      'Split-GFP contact reporter in 386 COS-7 cells; dual-colour 100× time-lapse over 24 h; contacts counted per mitochondrion and matched frame by frame to division events.',
    finding:
      'A mitochondrion that divides carries 1.8× more ER contacts than one that does not. The contact stays locked to the constriction site for a median of 42 seconds before scission.',
    note:
      'The endoplasmic reticulum arrives early, holds the spot, and leaves only once the mitochondrion has torn itself in two. We have stopped calling it a coincidence.',
  },
];

// ---------------------------------------------------------------- Lab Methods panel

export const METHODS = [
  {
    name: 'Live imaging',
    detail: 'Airyscan confocal, TIRF and widefield on an inverted stand with a 37 °C / 5% CO₂ stage incubator.',
  },
  {
    name: 'Gene editing',
    detail: 'CRISPR–Cas9 HDR knock-ins at both alleles; eleven tagged lines banked and shared under MTA.',
  },
  {
    name: 'Analysis',
    detail: 'Fiji and TrackMate, plus our own Python pipeline for segmentation, contact counting and plate QC.',
  },
  {
    name: 'Biophysics',
    detail: 'FRAP, FLIM–FRET and optical tweezers through the Institute’s shared biophysics platform.',
  },
  {
    name: 'Data practice',
    detail: 'Every figure maps to a versioned notebook. Raw stacks are archived for ten years and released on publication.',
  },
];

export const GRANTS = [
  {
    name: 'MitoContact',
    agency: 'European Research Council · Starting Grant',
    years: '2024–2029',
    amount: '€1.5 M',
    status: 'Active',
    note: 'How organelle contact sites decide where a mitochondrion divides.',
  },
  {
    name: 'Organelle contacts in metabolic liver disease',
    agency: 'Wellcome Discovery Award',
    years: '2025–2028',
    amount: '£0.9 M',
    status: 'Active',
    note: 'With the hepatology group at the Institute; droplet–mitochondria pairing in primary cells.',
  },
  {
    name: 'Imaging platform upgrade',
    agency: 'Institute capital fund',
    years: '2025',
    amount: '₹1.2 crore',
    status: 'Completed',
    note: 'Spinning-disk and temperature-controlled stage for the shared microscopy facility.',
  },
  {
    name: 'Sparks at the nuclear rim',
    agency: 'Institute seed collaboration',
    years: '2026–2027',
    amount: '₹18 lakh',
    status: 'Active',
    note: 'A first look at calcium release units next to the nuclear envelope.',
  },
];

export const TEAM = [
  { initials: 'PN', name: 'Dr. Priya Nair', role: 'Principal investigator', focus: 'Organelle contacts, mitochondrial fission' },
  { initials: 'KI', name: 'Dr. Kavya Iyer', role: 'Postdoctoral fellow', focus: 'Calcium sparks · cardiomyocytes' },
  { initials: 'DO', name: 'Dr. Daniel Okafor', role: 'Postdoctoral fellow', focus: 'ER–mitochondria contacts · live imaging' },
  { initials: 'MR', name: 'Meera Raghavan', role: 'PhD student', focus: 'DRP1 condensates · mitochondrial fission' },
  { initials: 'TQ', name: 'Tomás Quintero', role: 'PhD student', focus: 'Nuclear pore patterning in neurons' },
  { initials: 'AB', name: 'Anika Bose', role: 'Research technician', focus: 'Cell culture · CRISPR lines · imaging rota' },
];

// 96-well plate map (8 rows × 12 columns), generated deterministically.
// Columns 1–3 control, 4–6 siDRP1 10 nM, 7–9 siDRP1 25 nM, 10–12 DRP1-DN (K38A).
export const PLATE_GROUPS = [
  { key: 'ctrl', short: 'Control', label: 'Control · non-targeting siRNA', color: '#d8ecef', cols: [1, 2, 3] },
  { key: 'si10', short: 'siDRP1 10 nM', label: 'siDRP1 · 10 nM', color: '#14b8a6', cols: [4, 5, 6] },
  { key: 'si25', short: 'siDRP1 25 nM', label: 'siDRP1 · 25 nM', color: '#84cc16', cols: [7, 8, 9] },
  { key: 'dn', short: 'DRP1-DN', label: 'DRP1-DN (K38A)', color: '#5eead4', cols: [10, 11, 12] },
];

function buildPlate() {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const cols = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  let seed = 0x9e3779b1;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const range = { ctrl: [0.94, 1.06], si10: [1.17, 1.36], si25: [1.44, 1.66], dn: [1.29, 1.52] };
  const wells = [];
  rows.forEach((r, ri) => {
    cols.forEach((c) => {
      const grp = PLATE_GROUPS.find((g) => g.cols.includes(c));
      const [lo, hi] = range[grp.key];
      // gentle row effect so replicates are not flat noise
      const rowShift = (ri - 3.5) * 0.011;
      const v = lo + (hi - lo) * rnd() + rowShift;
      wells.push({
        id: `${r}${c}`,
        row: r,
        col: c,
        rowIndex: ri,
        colIndex: c - 1,
        group: grp.key,
        groupLabel: grp.label,
        value: Math.round(v * 100) / 100,
      });
    });
  });
  return { rows, cols, wells };
}

const _plate = buildPlate();

export const PLATE = {
  id: 'PN-26-A7',
  title: 'Assay plate PN-26-A7',
  desc: 'siDRP1 titration vs. mitochondrial length · 48 h · 4 donors × 2 technical replicates',
  unit: '× control mean',
  measure: 'Mean mitochondrial length, normalised to the plate control mean',
  rows: _plate.rows,
  cols: _plate.cols,
  wells: _plate.wells,
};

// -------------------------------------------------------------------- Protocol binder

export const PROTOCOLS = [
  {
    code: 'P-01',
    title: 'Mitochondrial fission scoring',
    meta: 'v2.4 · 12 steps · ~3 h · updated Nov 2026',
    detail: 'TOMM20 stack → U-Net mask → skeleton length and constriction-site counting in TrackMate. Includes the 14 s pre-constriction window rule.',
  },
  {
    code: 'P-02',
    title: 'Live-cell calcium imaging at 37 °C',
    meta: 'v1.9 · 9 steps · ~2 h · updated Sep 2026',
    detail: 'Fluo-4 AM loading for cardiomyocytes, line-scan settings, pacing at 1 Hz and the seeded wavelet spark detector.',
  },
  {
    code: 'P-03',
    title: 'CRISPR HDR knock-in in U2OS',
    meta: 'v3.1 · 16 steps · 3 weeks · updated Oct 2026',
    detail: 'RNP electroporation, ssODN design, single-cell cloning and junction PCR — the line-banking checklist is at the end.',
  },
  {
    code: 'P-04',
    title: 'Split-GFP ER–mito contact assay',
    meta: 'v1.6 · 10 steps · ~5 h · updated Aug 2026',
    detail: 'Reporter transfection, 100× dual-colour acquisition, and contact counting matched frame-by-frame to division events.',
  },
  {
    code: 'P-05',
    title: 'BODIPY 493/503 droplet staining',
    meta: 'v2.0 · 8 steps · ~1.5 h · updated Jul 2026',
    detail: 'Oleate loading in primary hepatocytes, BODIPY dilution, and the per-donor median rule for droplet volume.',
  },
  {
    code: 'P-06',
    title: 'Bench sterilisation & slide logging',
    meta: 'v1.3 · 6 steps · ~20 min · updated May 2026',
    detail: '70% ethanol wipe-down, rack slot log and the laminated badge check for the fourth-floor after-hours door.',
  },
];

export const DATASETS = [
  {
    name: 'MitoFission-2026',
    detail: '1,214 HeLa time-lapse stacks (TOMM20 + DRP1), segmentation masks and the condensate event table.',
    meta: '84 GB · TIFF stacks + CSV · CC BY 4.0',
    doi: '10.5555/zenodo.pn.0000417',
  },
  {
    name: 'SparkRim-2025',
    detail: '312 line-scan recordings with spark coordinates, pair timing and per-donor summaries.',
    meta: '11 GB · TIFF + HDF5 · CC BY 4.0',
    doi: '10.5555/zenodo.pn.0000318',
  },
  {
    name: 'ActinWave-2025',
    detail: '148 TIRF kymographs, wave speed table and optical-flow fields before and after formin block.',
    meta: '23 GB · TIFF + Parquet · CC BY 4.0',
    doi: '10.5555/zenodo.pn.0000294',
  },
  {
    name: 'PoreDensity-2024',
    detail: 'Nup96–GFP single-molecule counts for 2,406 nuclei across two iPSC lines and six batches.',
    meta: '4.2 GB · CSV + masks · CC BY 4.0',
    doi: '10.5555/zenodo.pn.0000176',
  },
];

export const OPEN_CODE = [
  {
    name: 'mito-length',
    lang: 'Python 3.11',
    detail: 'Skeleton-based length and constriction scoring for TOMM20 confocal stacks.',
    meta: 'MIT · v1.4 · 312 commits',
    line: 'pip install mito-length',
  },
  {
    name: 'sparkfinder',
    lang: 'Python 3.11',
    detail: 'Seeded wavelet detector for line-scan calcium sparks with pair-timing statistics.',
    meta: 'MIT · v0.9 · 148 commits',
    line: 'sparkfinder scan --dt 1.2ms --detect pairs',
  },
  {
    name: 'contactkit',
    lang: 'Python + Fiji macro',
    detail: 'ER–mitochondria contact counting, frame-matched to division events, exports to CSV.',
    meta: 'MIT · v2.1 · 204 commits',
    line: 'contactkit match --stack mito.tif --events div.csv',
  },
  {
    name: 'plateview',
    lang: 'Vue 3 + SVG',
    detail: 'The 96-well plate map you are reading on this bench, packaged as a standalone component.',
    meta: 'MIT · v1.1 · 64 commits',
    line: 'npm i @nairlab/plateview',
  },
];

// -------------------------------------------------------------------- Contact panel

export const TOPICS = ['Imaging collaboration', 'Reagent or cell line', 'Talk or seminar', 'Join the lab'];

export const COLLAB = [
  {
    title: 'Shared imaging',
    detail: 'We host visiting researchers for one- to four-week Airyscan and TIRF projects twice a year. Tell us the question and the sample.',
  },
  {
    title: 'Lines & reagents',
    detail: 'Ten tagged cell lines and our split-GFP contact reporter are available under a simple MTA.',
  },
  {
    title: 'Preprints & early data',
    detail: 'Glad to talk over unpublished work. We preprint everything at or before submission.',
  },
];

export const SPEAK = [
  { title: 'Departmental seminars', detail: '45 minutes plus questions, in person or remote. Organelle dynamics, live imaging, or how the lab works.' },
  { title: 'Methods workshops', detail: 'Half-day sessions on live-cell imaging, CRISPR knock-ins or reproducible analysis in Python.' },
  { title: 'Schools & colleges', detail: 'Bengaluru schools and undergraduate colleges — microscopy demos, in English or Malayalam.' },
];

export const JOIN = [
  { title: 'Postdoctoral fellow — organelle contacts', detail: '28 months, funded. Start between January and June 2027.', status: 'Open' },
  { title: 'PhD student (JRF)', detail: 'Through the Institute entrance exam. Rotation projects open from February.', status: 'Open' },
  { title: 'Research technician', detail: '9-month post covering cell culture, the CRISPR line bank and the imaging rota.', status: 'Open' },
];

// ---------------------------------------------------------------------- Academic CV

export const CV = {
  headline: 'Priya Nair, PhD',
  sub: 'Cellular biophysicist · Principal Investigator, Nair Lab for Organelle Dynamics',
  contact: 'Institute of Cell Physiology, Bengaluru · lab@priyanair.example',
  rows: [
    ['field', 'Cellular biophysics · organelle dynamics · live-cell fluorescence microscopy'],
    ['lab', 'Nair Lab for Organelle Dynamics, founded 2024'],
    ['people', '2 postdocs · 2 PhD students · 1 research technician'],
    ['output', '24 peer-reviewed papers · 4 open-source tools · 6 preprints'],
  ],
  appointments: [
    ['2024 — now', 'Principal Investigator, Nair Lab for Organelle Dynamics, Institute of Cell Physiology, Bengaluru'],
    ['2020 — 2024', 'Postdoctoral fellow, organelle contact biology, Institute of Cell Physiology'],
    ['2019 — 2020', 'Visiting researcher, live-cell imaging facility, Edinburgh (placeholder)'],
  ],
  education: [
    ['2015 — 2019', 'PhD, Cellular Biophysics — Institute of Science, Bengaluru'],
    ['2013 — 2015', 'MSc, Biophysics — University of Delhi'],
    ['2010 — 2013', 'BSc, Physics — St. Stephen’s College, Delhi'],
  ],
  honours: [
    'European Research Council Starting Grant — MitoContact (2024–2029)',
    'Wellcome Discovery Award (2025–2028)',
    'Institute Early-Career Medal (2023)',
    'Asia-Pacific Cell Biology Society poster prize (2021)',
  ],
  publications: [
    'Nair P, Raghavan M, Okafor D, Iyer K. DRP1 condensates set the tempo of mitochondrial fission. J Cell Biophys (2026, in press). doi:10.5555/jcb.2026.0417',
    'Okafor D, Raghavan M, Quintero T, Nair P. ER–mitochondria contacts mark the site of division. J Cell Biophys (2026). doi:10.5555/jcb.2026.0398',
    'Iyer K, Nair P, Bose A, Quintero T. Release units fire in pairs at the nuclear rim. Biophys Lett (2025). doi:10.5555/bpl.2025.1188',
    'Raghavan M, Okafor D, Nair P. A travelling actin wave organises cell-edge protrusions. Cytoskeleton (2025). doi:10.5555/cyto.2025.0093',
    'Quintero T, Nair P, Iyer K. Nuclear pore density falls before a neuron matures. Nucleus Genome (2024). doi:10.5555/ng.2024.0327',
    'Okafor D, Bose A, Nair P. Droplet–mitochondria pairing rises under oleate load. Metab Cell Imaging (2024). doi:10.5555/mci.2024.0771',
  ],
  teaching: [
    'Course lead, Live-Cell Imaging workshop, Institute of Cell Physiology (2024, 2025, 2026)',
    'Mentor, undergraduate summer programme — 14 students hosted since 2024',
    'Guest lecturer, Advanced Microscopy, Institute of Science, Bengaluru',
  ],
  service: [
    'Reviewer — Journal of Cellular Biophysics, Cytoskeleton, Biophysical Letters',
    'Organiser, Bengaluru Organelle Meeting (2025, 2026)',
    'Maintainer, mito-length, sparkfinder, contactkit and plateview (MIT)',
  ],
};

// ---------------------------------------------------------------------------
// Dr. Marcus Sterling — Principal Facade & Structural Consultant
// Every person, commission, metric, endorsement and publication below is
// fictional. Photographs are real, free-licence Pexels images (graded locally
// and inlined into the bundle as data URIs with `&fm=jpg` sources verified
// HTTP 200). The hero is a real-time Three.js diagrid structural model — no
// background photo and no cut-out.
// ---------------------------------------------------------------------------
import pAlder from '../assets/photos/p-alder.webp'
import pHarrow from '../assets/photos/p-harrow.webp'
import pMeridian from '../assets/photos/p-meridian.webp'
import pLumen from '../assets/photos/p-lumen.webp'
import pNorthgate from '../assets/photos/p-northgate.webp'
import pCobalt from '../assets/photos/p-cobalt.webp'
import spTalk from '../assets/photos/sp-talk.webp'
import mdBlueprint from '../assets/photos/md-blueprint.webp'
import mdModel from '../assets/photos/md-model.webp'
import ctaNight from '../assets/photos/cta-night.webp'

export const IMAGES = {
  pAlder,
  pHarrow,
  pMeridian,
  pLumen,
  pNorthgate,
  pCobalt,
  spTalk,
  mdBlueprint,
  mdModel,
  ctaNight,
}

// Source record for the README / verification harness.
export const PHOTO_SOURCES = [
  { key: 'pAlder', id: 1147128, by: 'H&CO', use: 'Commission — Alder Wharf Tower' },
  { key: 'pHarrow', id: 30899971, by: 'Wolfgang Weiser', use: 'Commission — Harrow Viaduct' },
  { key: 'pMeridian', id: 39863285, by: 'Adrien Olichon', use: 'Commission — Meridian Atrium' },
  { key: 'pLumen', id: 34025858, by: 'Andre', use: 'Commission — Lumen Hall' },
  { key: 'pNorthgate', id: 18599613, by: 'Lorenc Memaga', use: 'Commission — Northgate Terraces' },
  { key: 'pCobalt', id: 38427437, by: 'Michael Li', use: 'Commission — Cobalt Pier' },
  { key: 'spTalk', id: 29708277, by: 'Matheus Bertelli', use: 'Speaking — keynote plate' },
  { key: 'mdBlueprint', id: 6615235, by: 'Tima Miroshnichenko', use: 'Publications — drawing desk plate' },
  { key: 'mdModel', id: 6615070, by: 'Tima Miroshnichenko', use: 'Credentials — scale model plate' },
  { key: 'ctaNight', id: 35014192, by: 'Dmitriy Ryndin', use: 'Closing band — city at night' },
]

export const PROFILE = {
  name: 'Dr. Marcus Sterling',
  shortName: 'Marcus Sterling',
  practice: 'Sterling Facade & Structure',
  role: 'Principal Facade & Structural Consultant',
  credentialsLine: 'CEng FIStructE · 19 Years Practice',
  credentialsLong:
    'BEng MSc DEng · Chartered Engineer (Structural) · Fellow of the Institution of Structural Engineers',
  cities: 'London · Singapore · Toronto',
  email: 'office@sterlingfacade.example',
  established: 2007,
  availability: 'Two commission slots open for Q1 2027',
}

export const NAV = [
  { id: 'credentials', label: 'Credentials', num: '01' },
  { id: 'services', label: 'Services', num: '02' },
  { id: 'commissions', label: 'Commissions', num: '03' },
  { id: 'speaking', label: 'Speaking', num: '04' },
]

// The hero's Three.js diagrid facade study (see src/three/diagrid.js)
export const HERO_MODEL = {
  sheet: 'MS-2026/01',
  title: 'DIAGRID FACADE STUDY — TOWER MS-01',
  specLine: '16 COLUMNS · 12 STOREYS · 192 DIAGONALS · 208 RING BEAMS',
  placeLine: 'LONDON · SINGAPORE · TORONTO',
}

export const MODEL_MODES = [
  {
    id: 'wireframe',
    num: '01',
    label: 'Wireframe',
    sub: 'Load path & diagrid geometry',
    aria: 'Wireframe view — load path and diagrid geometry',
  },
  {
    id: 'stress',
    num: '02',
    label: 'Stress Heatmap',
    sub: 'Utilisation ratio: gravity + wind',
    aria: 'Stress heatmap view — member utilisation ratio under gravity and wind',
  },
  {
    id: 'glass',
    num: '03',
    label: 'Glass Cladding',
    sub: 'Unitised triple-silver IGU',
    aria: 'Glass cladding view — unitised triple-silver glazing over the steel frame',
  },
]

export const HERO_STATS = [
  { value: '19', unit: 'yrs', label: 'in independent practice' },
  { value: '240+', unit: '', label: 'facade & structural reviews' },
  { value: '41', unit: '', label: 'expert reports issued' },
  { value: '3', unit: '', label: 'admitted jurisdictions' },
]

// ---------------------------------------------------------------------------
// 01 — Credentials, licences & board memberships
// ---------------------------------------------------------------------------
export const CREDENTIALS = [
  {
    code: 'CEng',
    title: 'Chartered Engineer (Structural)',
    issuer: 'Engineering Council UK · Institution of Structural Engineers',
    reg: 'Registration 2008147',
    status: 'Active · renewed Jan 2026',
  },
  {
    code: 'FIStructE',
    title: 'Fellow of the Institution of Structural Engineers',
    issuer: 'Institution of Structural Engineers',
    reg: 'Fellowship F-041892',
    status: 'Elected 2019 · active',
  },
  {
    code: 'P.Eng',
    title: 'Professional Engineer (Structural)',
    issuer: 'Professional Engineers Ontario',
    reg: 'Licence 100586721',
    status: 'Active · jurisdiction Ontario',
  },
  {
    code: 'CBEng',
    title: 'Chartered Building Engineer',
    issuer: 'Chartered Association of Building Engineers',
    reg: 'Registration CB-118402',
    status: 'Active · renewed Sep 2026',
  },
]

export const JURISDICTIONS = [
  { place: 'United Kingdom', detail: 'Unrestricted practice · CEng, Engineering Council UK' },
  { place: 'Singapore', detail: 'Specialist facade engineer · Professional Engineers Board' },
  { place: 'Ontario, Canada', detail: 'P.Eng, Professional Engineers Ontario' },
]

export const STANDING = [
  { label: 'Professional indemnity', value: '£10m any one claim' },
  { label: 'Public liability', value: '£5m' },
  { label: 'Insurer', value: 'Lloyd’s syndicate · renewed 1 Apr 2026' },
  { label: 'Peer review', value: 'Independent · no contractor retentions' },
  { label: 'Conflict check', value: 'Every instruction, before fee proposal' },
  { label: 'Expert evidence', value: 'CPR Part 35 (UK) · Rule 53 (Ontario)' },
]

export const BOARDS = [
  {
    years: '2019 —',
    title: 'Advisory Board, Centre for Facade Engineering',
    org: 'Northbank University',
  },
  {
    years: '2021 —',
    title: 'Expert Panel, Glass & Glazing Safety Council',
    org: 'UK glass and glazing industry body',
  },
  {
    years: '2022 —',
    title: 'Facade Working Group, Council on Tall Buildings and Urban Habitat',
    org: 'CTBUH',
  },
  {
    years: '2024 —',
    title: 'Chair, Envelope Codes Revision Group',
    org: 'Institution of Structural Engineers',
  },
]

// ---------------------------------------------------------------------------
// 02 — Advisory services & engagement models
// ---------------------------------------------------------------------------
export const SERVICES = [
  {
    id: 'peer-review',
    num: '01',
    tag: 'Independent review',
    title: 'Peer Review & Audit',
    summary:
      'A second pair of eyes on the drawings before they become metal and glass. I check the structural scheme and the envelope at concept, detailed design and shop-drawing stage, and I sign a report you can put in front of a lender or a board.',
    scope: [
      'Structural scheme and facade design review',
      'Stage-gate checks: concept, detailed design, shop drawings',
      'Wind, thermal, acoustic and water-path performance',
      'Short-form opinion or full written audit',
    ],
    timeline: '5–10 working days short form · 3–5 weeks full audit',
    timelineShort: '5 days → 5 weeks',
    deliverables: ['Signed review report', 'Issue register', 'Redline markups', 'Close-out letter'],
    fee: 'Fixed fee · from £4,800',
  },
  {
    id: 'facade-advisory',
    num: '02',
    tag: 'Retained counsel',
    title: 'Facade Engineering Advisory',
    summary:
      'An envelope engineer on call from system selection through to the final site inspection. I write the performance specification, sit across the tender table from the contractors, and witness the tests that decide whether the building keeps the weather out.',
    scope: [
      'System selection & performance specification',
      'Tender evaluation and value-engineering challenge',
      'Factory witness tests & monthly site inspections',
      'NCR tracking through to close-out',
    ],
    timeline: '6–18 months · monthly site visit · 2-day response',
    timelineShort: '6 → 18 months',
    deliverables: ['Performance specification', 'Tender evaluation matrix', 'Inspection & NCR reports', 'Close-out dossier'],
    fee: 'Monthly retainer · or % of envelope value',
  },
  {
    id: 'forensic',
    num: '03',
    tag: 'Instruction',
    title: 'Forensic & Expert Witness',
    summary:
      'When a roof moves, a pane shatters or a facade leaks after handover, I find the cause in the record and explain it plainly. Reports are written for the tribunal as much as the engineer, and I give evidence as a single joint expert or a party-appointed one.',
    scope: [
      'Glass breakage, leakage & cladding failure',
      'Structural movement and defect diagnosis',
      'Single-joint expert or party-appointed testimony',
      'Cause-and-origin findings with remedial options',
    ],
    timeline: '4–12 weeks per instruction · evidence by hearing date',
    timelineShort: '4 → 12 weeks',
    deliverables: ['Expert report', 'Cause-and-origin findings', 'Remediation options', 'Witness statement'],
    fee: 'Hourly (capped) · or fixed fee per report',
  },
]

export const PRINCIPLES = [
  { num: 'A', title: 'No retained contractor roles', text: 'Advice is to the client only. No supplier or contractor holds a retainer while I review their work.' },
  { num: 'B', title: 'Conflict check first', text: 'Every instruction opens with a written conflict check against the last five years of commissions.' },
  { num: 'C', title: 'Fees agreed in writing', text: 'Scope, fee and deliverable dates are fixed before work starts. Variations are agreed, not assumed.' },
]

// ---------------------------------------------------------------------------
// 03 — Selected commissions (6 case studies)
// ---------------------------------------------------------------------------
export const COMMISSIONS = [
  {
    id: 'alder-wharf',
    photoId: 1147128,
    photoBy: 'H&CO',
    ref: 'MS-01',
    title: 'Alder Wharf Tower',
    place: 'London, UK',
    year: '2026',
    category: 'envelope',
    categoryLabel: 'Envelope',
    sector: 'Private residential · 54 storeys · 188 m',
    image: pAlder,
    imageAlt: 'White steel lattice and glass curtain wall of a high-rise facade',
    blurb:
      'A stage-3 peer review of a 54-storey unitised curtain wall caught a 38% under-design in the anchor plates before the first bracket was made.',
    metrics: [
      { value: '£2.1m', label: 're-clad avoided' },
      { value: 'AE 1200', label: 'Pa · airtight at first test' },
    ],
    sheet: {
      client: 'Private residential · 284 apartments · 54 storeys, 188 m',
      spanLoad: 'Design wind pressure 3.2 kPa · inter-storey drift limit 1/220 · anchor spacing 450 → 720 mm',
      code: 'EN 1991-1-4 · EN 13830 · BS EN 12150',
      outcome:
        'Anchor pack reinstated to the design spacing, fabrication released on programme, £2.1m of re-cladding avoided and airtightness class AE 1200 Pa passed at first test.',
      challenge:
        'Six weeks before fabrication release, a value-engineering change had widened the mullion anchor spacing from 450 mm to 720 mm to cut bracket installation time on the upper 17 floors.',
      role: 'Independent facade peer reviewer for the lender’s technical adviser; stage-3 shop-drawing audit and site witness.',
      findings: [
        'Anchor pull-out capacity was 38% below the design wind case on floors 38–54.',
        'Corner brackets left a 9 mm tolerance gap that no shim schedule covered.',
        'Water-path continuity failed at 11 of the 34 splice details tested on the bench.',
      ],
      results: [
        { value: '+£2.1m', label: 're-clad avoided' },
        { value: '0 wks', label: 'slippage on programme' },
        { value: 'AE 1200', label: 'Pa · airtight first test' },
      ],
    },
  },
  {
    id: 'harrow-viaduct',
    photoId: 30899971,
    photoBy: 'Wolfgang Weiser',
    ref: 'MS-02',
    title: 'Harrow Viaduct',
    place: 'West Midlands, UK',
    year: '2025',
    category: 'structures',
    categoryLabel: 'Structures',
    sector: 'Transport infrastructure · three-span steel arch viaduct',
    image: pHarrow,
    imageAlt: 'Twin-span concrete and steel arch viaduct curving across a city at dusk',
    blurb:
      'Load-rating an ageing three-span arch viaduct and proving a strengthening scheme that raised its capacity without a single daytime closure.',
    metrics: [
      { value: '42 t', label: 'assessed load (from 26 t)' },
      { value: '0 days', label: 'closed to traffic' },
    ],
    sheet: {
      client: 'Public transport authority · three-span steel arch viaduct · 96 m main span',
      spanLoad: '96 m main span · 42 t vehicle assessment load · 4-line rail corridor below',
      code: 'EN 1991-2 · EN 1993-1-11 · UK National Annex',
      outcome:
        'Load rating raised from 26 t to 42 t. Strengthening approved in 14 months with no daytime closures and 0 days of traffic lost.',
      challenge:
        'A 1932 riveted arch viaduct carried a 26 t weight posting that had cut the route to one bus per hour. No original drawings survived.',
      role: 'Lead structural assessor and verification engineer; asset survey, analysis and strengthening design check.',
      findings: [
        'Hangers at the quarter points had 41% section loss behind an intact paint system.',
        'Arch thrust could be carried by a new 240 mm thrust block — no rib replacement required.',
        'A 9 mm deck tie lifted the critical fatigue detail from category 71 to category 90.',
      ],
      results: [
        { value: '26 → 42 t', label: 'assessed load' },
        { value: '14 mo', label: 'survey to approval' },
        { value: '0 days', label: 'closed to traffic' },
      ],
    },
  },
  {
    id: 'meridian-atrium',
    photoId: 39863285,
    photoBy: 'Adrien Olichon',
    ref: 'MS-03',
    title: 'Meridian Atrium',
    place: 'Singapore',
    year: '2026',
    category: 'envelope',
    categoryLabel: 'Envelope',
    sector: 'Commercial mixed-use · 41 m clear-span glass roof',
    image: pMeridian,
    imageAlt: 'Glazed atrium roof with white steel rafters above pale columns',
    blurb:
      'Envelope counsel from concept to factory witness testing for a 41 m clear-span glass roof that came in 38% below its solar-gain baseline.',
    metrics: [
      { value: '−38%', label: 'solar gain vs baseline' },
      { value: '64 / 64', label: 'cassettes passed witness test' },
    ],
    sheet: {
      client: 'Commercial mixed-use · eight-storey atrium · 1,900 m² roof glazing',
      spanLoad: '41 m clear span · 2.8 kPa wind uplift · 3.4 m glazed cassettes · 12 m internal stack height',
      code: 'EN 13830 · ASTM E330 · SS 341 (Singapore)',
      outcome:
        'Solar gain 38% below baseline; all 64 glass cassettes passed the factory witness test at 1.5× design pressure; the roof was signed off on programme.',
      challenge:
        'The atrium roof sat over the main public route through the scheme. The client wanted a single-skin look, low maintenance and a guaranteed 2.8 kPa uplift performance.',
      role: 'Retained facade engineering adviser from system selection through tender, factory tests and site close-out.',
      findings: [
        'A triple-silver coating shifted solar gain 38% below the planning baseline at no extra weight.',
        'Two of the five tenderers had mis-read the uplift case for the 41 m span.',
        'Bench testing exposed a gasket shortfall at the cassette corners before production.',
      ],
      results: [
        { value: '−38%', label: 'solar gain vs baseline' },
        { value: '64 / 64', label: 'witness-test pass' },
        { value: '0 NCRs', label: 'left open at close-out' },
      ],
    },
  },
  {
    id: 'lumen-hall',
    photoId: 34025858,
    photoBy: 'Andre',
    ref: 'MS-04',
    title: 'Lumen Hall',
    place: 'Rotterdam, Netherlands',
    year: '2025',
    category: 'forensic',
    categoryLabel: 'Forensic',
    sector: 'Civic concert hall · 68 m steel roof truss · 1,400 seats',
    image: pLumen,
    imageAlt: 'Vaulted steel grid roof of a large civic hall seen from below',
    blurb:
      'Forensic investigation after a roof-truss settlement closed a 1,400-seat concert hall — and single-joint expert evidence that settled it.',
    metrics: [
      { value: '11 wks', label: 'settled before hearing' },
      { value: '14 wks', label: 'repair to reopening' },
    ],
    sheet: {
      client: 'Civic concert hall · 1,400 seats · 68 m tri-chord steel roof truss',
      spanLoad: '68 m clear-span truss · 18 m glazed end wall · measured node settlement 47 mm',
      code: 'EN 1993-1-8 · EN 1090-2 · EN 1991-1-1',
      outcome:
        'Root cause traced to a non-conforming batch of couplers. The dispute settled 11 weeks before the hearing and the hall reopened after a 14-week repair.',
      challenge:
        'During the opening season a 68 m roof truss settled 47 mm in two weeks, cracking the glazed end wall. Concert dates were cancelled and the contractor blamed the design.',
      role: 'Single-joint expert appointed by the parties; examination of records, testing of couplers and cause-and-origin reporting.',
      findings: [
        'Coupler batch samples failed the specified impact toughness by between 22% and 34%.',
        'An inspector’s conformity certificate covered the day shift only; affected nodes were set at night.',
        'The design had a 1.9× reserve once conforming couplers were fitted — no redesign needed.',
      ],
      results: [
        { value: '11 wks', label: 'settled before hearing' },
        { value: '14 wks', label: 'repair to reopening' },
        { value: '1 batch', label: 'root cause isolated' },
      ],
    },
  },
  {
    id: 'northgate-terraces',
    photoId: 18599613,
    photoBy: 'Lorenc Memaga',
    ref: 'MS-05',
    title: 'Northgate Terraces',
    place: 'Manchester, UK',
    year: '2024',
    category: 'envelope',
    categoryLabel: 'Envelope',
    sector: 'Heritage residential retrofit · Grade II listed · built 1846',
    image: pNorthgate,
    imageAlt: 'Brick Georgian townhouse facade with white framed sash windows and arched doors',
    blurb:
      'Re-glazing a Grade II listed terrace without losing its timber sashes: U-value from 4.8 to 1.4 W/m²K with 92% of the original frames kept.',
    metrics: [
      { value: '92%', label: 'original frames retained' },
      { value: '4.8 → 1.4', label: 'U-value W/m²K' },
    ],
    sheet: {
      client: 'Housing association · Grade II listed terrace · 38 homes built 1846',
      spanLoad: 'Three-storey brick-and-timber facade · 1,180 sash windows · 4.8 → 1.4 W/m²K whole-window',
      code: 'Approved Document L1B · BS 7913 · BS EN 12150',
      outcome:
        '92% of original sashes retained and refurbished with slim double-glazing; thermal bridging halved; listed-building consent granted at first submission.',
      challenge:
        'The terrace could not meet current thermal standards with its single-glazed sash windows, but the conservation officer had refused uPVC replacement across the conservation area.',
      role: 'Facade engineer for the housing association; survey, specification and the heritage justification statement.',
      findings: [
        'Original sash timber was sound in 92% of windows — draught-proofing and refurbishment beat replacement.',
        'A 6.4 mm vacuum-glazed unit fitted the existing rebates without altering the glazing bars.',
        'Insulating the ground-floor bay junction cut thermal bridging from 0.28 to 0.13 W/m²K.',
      ],
      results: [
        { value: '92%', label: 'frames retained' },
        { value: '4.8 → 1.4', label: 'U-value W/m²K' },
        { value: '1st try', label: 'listed consent approved' },
      ],
    },
  },
  {
    id: 'cobalt-pier',
    photoId: 38427437,
    photoBy: 'Michael Li',
    ref: 'MS-06',
    title: 'Cobalt Pier',
    place: 'Toronto, Canada',
    year: '2025',
    category: 'structures',
    categoryLabel: 'Structures',
    sector: 'Mixed-use waterfront pier shed · 72 m arched truss · 3,400 m²',
    image: pCobalt,
    imageAlt: 'White diagrid steel frame beside a glazed curtain wall against a deep blue sky',
    blurb:
      'Peer review of a 72 m arched truss shed removed 9% of the steel weight and let the fabricator start three weeks early.',
    metrics: [
      { value: '−9%', label: 'steel weight (68 t saved)' },
      { value: '3 wks', label: 'earlier fabrication release' },
    ],
    sheet: {
      client: 'Mixed-use waterfront pier shed · 3,400 m² footplate · 72 m arched truss',
      spanLoad: '72 m arch span · 6.4 kPa ground snow load · timber infill floor · lakefront exposure',
      code: 'CSA S16 · NBCC 2020 · CSA G40',
      outcome:
        'Twelve truss nodes and the wind bracing were re-detailed for 9% less steel. Fabrication released 3 weeks early with zero RFIs on the truss package.',
      challenge:
        'The original truss design had 216 kg/m of steel against a tight budget. The fabricator needed approval on the first package in six weeks.',
      role: 'Independent structural peer reviewer for the developer, with design-check delegated to the structural designer.',
      findings: [
        'The end-post check had conservatively ignored composite action with the timber floor diaphragm.',
        'Wind bracing was carried on both faces where one face governed; the second set was redundant.',
        'Twelve of 40 nodes could share a single standard plate and bolting pattern.',
      ],
      results: [
        { value: '−9%', label: 'steel weight saved' },
        { value: '3 wks', label: 'early release' },
        { value: '0 RFI', label: 'on the truss package' },
      ],
    },
  },
]

export const COMMISSION_FILTERS = [
  { id: 'all', label: 'All commissions' },
  { id: 'envelope', label: 'Envelope' },
  { id: 'structures', label: 'Structures' },
  { id: 'forensic', label: 'Forensic' },
]

// ---------------------------------------------------------------------------
// 04 — Speaking, publications & client endorsements
// ---------------------------------------------------------------------------
export const SPEAKING = [
  {
    year: '2026',
    title: 'The joint is the building',
    occasion: 'Keynote · Tall Buildings Summit',
    place: 'London',
    detail: 'Opening address on failures at 1:5 detail and why the last 100 mm of a facade decides the rest.',
  },
  {
    year: '2025',
    title: 'Reading a leak from the drawings up',
    occasion: 'European Facade Congress',
    place: 'Rotterdam',
    detail: 'A case-led session on tracing water paths through shop drawings, mock-ups and the built joint.',
  },
  {
    year: '2025',
    title: 'Codes don’t test buildings. Details do.',
    occasion: 'CTBUH Facade Working Group · panel',
    place: 'Singapore',
    detail: 'Panel on the gap between standard compliance and real envelope performance in tropical climates.',
  },
  {
    year: '2020 —',
    title: 'Guest lecture, MSc Facade Engineering',
    occasion: 'Northbank University · annual',
    place: 'London',
    detail: 'Peer review and forensic practice for final-year facade engineers.',
  },
]

export const PUBLICATIONS = [
  {
    num: '01',
    year: '2025',
    title: 'Walking the Unzoned: Thermal Bridging at Unitised Mullion Sleeves',
    authors: 'Sterling, M.',
    journal: 'Journal of Building Envelope Engineering, 41(3), 112–128',
    note: 'Field study across 14 tall buildings; measured linear transmittance at the mullion sleeve averaged 2.4× the modelled value.',
  },
  {
    num: '02',
    year: '2024',
    title: 'Cracked Spandrel Risk Under Blast-Equivalent Loading: A Probabilistic Review',
    authors: 'Sterling, M. & Adeyemi, T.',
    journal: 'Structural Safety in Practice, 19(2), 54–71',
    note: 'A reliability-based threshold for heat-soaked toughened spandrels above 40 m.',
  },
  {
    num: '03',
    year: '2022',
    title: 'The 1:5 Detail: A Taxonomy of Facade Failure at the Joint',
    authors: 'Sterling, M.',
    journal: 'International Journal of Facade Engineering, 8(1), 9–33',
    note: 'Nine recurring joint failure modes, mapped against 126 investigated defects.',
  },
  {
    num: '04',
    year: '2019',
    title: 'Movement Accommodation in Historic Masonry-Frame Infill',
    authors: 'Harris, L. & Sterling, M.',
    journal: 'Journal of Architectural Conservation, 25(4), 201–219',
    note: 'Slim-glazed infill panels and their effect on the movement regime of historic masonry frames.',
  },
]

export const ENDORSEMENTS = [
  {
    quote:
      'Marcus found in nine days what two prior reviews had missed in six months. We took the anchor pack back to the fabricator that afternoon.',
    name: 'Helena Marsh',
    role: 'Development Director, Bracken & Co',
    commission: 'Alder Wharf Tower · 2026',
  },
  {
    quote:
      'His report was the clearest document in the whole dispute. The other side’s expert agreed with it, and the case settled before the hearing.',
    name: 'Diederik van Laar',
    role: 'General Counsel, Lumen Cultural Trust',
    commission: 'Lumen Hall · 2025',
  },
  {
    quote:
      'We asked for a review, not a redesign. He gave us both, and the fabricator thanked us for it.',
    name: 'Priya Raghunathan',
    role: 'Programme Director, Meridian Estates',
    commission: 'Meridian Atrium · 2026',
  },
]

// ---------------------------------------------------------------------------
// Consultation booking dialog
// ---------------------------------------------------------------------------
export const ENGAGEMENT_TYPES = [
  'General enquiry',
  'Peer Review & Audit',
  'Facade Engineering Advisory',
  'Forensic & Expert Witness',
]

export const JURISDICTION_OPTIONS = [
  'United Kingdom',
  'Singapore',
  'Ontario, Canada',
  'Elsewhere',
]

export const TIME_SLOTS = ['09:00', '11:00', '14:00', '16:00']

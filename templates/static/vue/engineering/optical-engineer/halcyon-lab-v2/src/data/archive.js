// Halcyon Lab — Amber-Gold & Obsidian Optical Lab (v2)
// Every photograph below is a real, licence-free Pexels image (pinned &fm=jpg),
// downloaded once at build time (HTTP 200 verified), graded to the Obsidian
// Slate / Electric Gold palette and inlined by Vite as data URIs.
// The brass microscope cutout is a rembg (isnet-general-use) extraction of
// Pexels #12236834 with its inner negative space verified transparent.

import microscopeCutout from '../assets/microscope-cutout.webp'

import plate01 from '../assets/photos/plate-01-amber-objective.jpg'
import plate02 from '../assets/photos/plate-02-prism-study.jpg'
import plate03 from '../assets/photos/plate-03-microscope-no4.jpg'
import plate04 from '../assets/photos/plate-04-the-bench.jpg'
import plate05 from '../assets/photos/plate-05-lens-element.jpg'
import plate06 from '../assets/photos/plate-06-laser-table.jpg'

export const studio = {
  name: 'Halcyon Lab',
  discipline: 'Optical Instruments',
  archive: 'Optical Archive',
  volume: 'Vol. 02',
  years: '2024—26',
  place: 'Delft, Netherlands',
  placeShort: 'Delft, NL',
  email: 'studio@halcyonlab.nl',
  status: 'Bench open — 2027',
  statusShort: 'Open 2027',
}

export const cutout = {
  src: microscopeCutout,
  width: 768,
  height: 1040,
  alt: 'An antique brass microscope — brass eyepiece tube, rack-and-pinion column and curved limb — cleanly isolated on transparent alpha.',
  tag: 'Fig. 04 — Brass microscope',
}

export const heroCopy = {
  kicker: 'Optical Instruments — Delft · Est. 2019',
  accentEm: 'Light,',
  accentPlain: 'measured.',
  sub: 'Brass microscopes, ground prisms and bench optics — cut, coated and tested in one Delft workshop.',
  cta: 'Open the plates',
  ctaGhost: 'Enquire',
}

export const plates = [
  {
    id: '01',
    slug: 'amber-objective',
    title: 'Amber Objective',
    tag: '50 mm · f/2.8',
    year: '2026',
    material: 'Black-anodised prime',
    datum: '50 mm · f/2.8 · 7 elements',
    strap: 'Fifty millimetres, seven elements.',
    note: 'A fifty-millimetre prime rebuilt by hand: seven elements in a black-anodised helicoid, with an amber coating tuned for low light.',
    facts: [
      ['Focal length', '50 mm · f/2.8'],
      ['Elements', '7 in 5 groups'],
      ['Year', '2026'],
      ['Serial', 'HL-014'],
    ],
    img: plate01,
    width: 1400,
    height: 934,
    alt: 'A chrome-barrel 50 mm camera lens standing on a dark charcoal desk, its front element catching violet and blue reflections.',
    ratio: '16 / 10',
    pos: '50% 48%',
  },
  {
    id: '02',
    slug: 'prism-study',
    title: 'Prism Study',
    tag: '60° · N-BK7 crown',
    year: '2025',
    material: 'Optical crown glass',
    datum: '60° equilateral · N-BK7',
    strap: 'One face in, a fan out.',
    note: 'White light enters one face, leans, and leaves the far edge as a seven-band fan. Cut from a single block of N-BK7 crown.',
    facts: [
      ['Angle', '60° equilateral'],
      ['Glass', 'N-BK7 crown'],
      ['Year', '2025'],
      ['Edition', '06 of 20'],
    ],
    img: plate02,
    width: 1300,
    height: 975,
    alt: 'A glass prism on a dark bench splitting a white beam into a bright rainbow spectrum across the frame.',
    ratio: '4 / 3',
    pos: '56% 50%',
  },
  {
    id: '03',
    slug: 'microscope-no4',
    title: 'Microscope No. 4',
    tag: 'Brass stand · 160 mm',
    year: '2025',
    material: 'Lacquered brass & glass',
    datum: '160 mm tube · 10× / 40×',
    strap: 'Rack, pinion and a curved limb.',
    note: 'The fourth microscope from our brass bench series — rack-and-pinion focus, a curved limb and a 160 mm tube, re-lacquered by hand.',
    facts: [
      ['Tube', '160 mm brass'],
      ['Optics', '10× / 40×'],
      ['Year', '2025'],
      ['Edition', 'No. 04 / 12'],
    ],
    img: plate03,
    width: 1000,
    height: 1500,
    alt: 'A vintage cream-and-brass microscope lit by a warm lamp against a dark workshop wall, its objective turret in sharp focus.',
    ratio: '2 / 3',
    pos: '50% 30%',
  },
  {
    id: '04',
    slug: 'the-bench',
    title: 'The Bench',
    tag: 'Brass train · 1.2 m',
    year: '2025',
    material: 'Brass bench optics',
    datum: '1.2 m rail · six carriers',
    strap: 'Every element on one rail.',
    note: 'A brass optical train mounted on a studio bench: condenser, iris and mirror aligned along a single 1.2-metre rail.',
    facts: [
      ['Rail', '1.2 m bench'],
      ['Carriers', '6 brass stages'],
      ['Year', '2025'],
      ['Edition', 'Studio bench'],
    ],
    img: plate04,
    width: 1000,
    height: 1333,
    alt: 'An elaborate antique brass optical instrument with barrels, dials and lens mounts photographed against a graphite grid wall.',
    ratio: '3 / 4',
    pos: '50% 38%',
  },
  {
    id: '05',
    slug: 'lens-element',
    title: 'Lens Element',
    tag: 'f/1.4 · 13 blades',
    year: '2026',
    material: 'Coated flint glass',
    datum: 'f/1.4 · 13-blade iris',
    strap: 'Thirteen blades at f/1.4.',
    note: 'Thirteen iris blades closed to f/1.4 under amber lamplight. The coating holds contrast without flattening the flare.',
    facts: [
      ['Aperture', 'f/1.4'],
      ['Iris', '13 blades'],
      ['Year', '2026'],
      ['Coating', 'Amber multi-layer'],
    ],
    img: plate05,
    width: 1000,
    height: 1335,
    alt: 'Looking straight down the barrel of a camera lens with concentric glass rings and amber, blue and green light arcs on black.',
    ratio: '4 / 5',
    pos: '50% 46%',
  },
  {
    id: '06',
    slug: 'laser-table',
    title: 'Laser Table',
    tag: '532 / 633 nm',
    year: '2026',
    material: 'Coherent light study',
    datum: '532 nm & 633 nm · HeNe',
    strap: 'Green and red, crossed.',
    note: 'A 532 nm green and a 633 nm red beam crossed through a diffuser in a dark room — our standing reference for coherence tests.',
    facts: [
      ['Lines', '532 / 633 nm'],
      ['Medium', 'HeNe + DPSS'],
      ['Year', '2026'],
      ['Record', 'Lab log 26-11'],
    ],
    img: plate06,
    width: 1300,
    height: 865,
    alt: 'A starburst of thin red and green laser beams radiating across a dark optical table with a bright green scatter point.',
    ratio: '21 / 9',
    pos: '50% 46%',
  },
]

// Plate 01 opens the stage on load so the first paint is the sharpest, darkest
// frame; the remaining five crossfade in as the directory is hovered or chosen.

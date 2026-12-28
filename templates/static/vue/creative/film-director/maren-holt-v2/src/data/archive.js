// Maren Holt — Emerald & Chrome Ceramic Archive (v2)
// Every photograph below is a real, licence-free Pexels image (pinned &fm=jpg),
// downloaded once at build time, recompressed and inlined by Vite as data URIs.
// The vessel cutout is a rembg (isnet-general-use) extraction of Pexels #28486140.

import vesselCutout from '../assets/vessel-cutout.webp'

import tidalBowl from '../assets/photos/plate-tidal-bowl.jpg'
import harbourVessels from '../assets/photos/plate-harbour-vessels.jpg'
import kilnPlate from '../assets/photos/plate-kiln.jpg'
import morningCups from '../assets/photos/plate-morning-cups.jpg'
import celadonPlate from '../assets/photos/plate-celadon.jpg'
import archiveShelf from '../assets/photos/plate-archive-shelf.jpg'

import stripBlowtorch from '../assets/photos/strip-blowtorch.jpg'
import stripWheelHands from '../assets/photos/strip-wheel-hands.jpg'
import stripPlatesStack from '../assets/photos/strip-plates-stack.jpg'
import stripMixGlaze from '../assets/photos/strip-mix-glaze.jpg'
import stripAtelier from '../assets/photos/strip-atelier.jpg'
import stripBowls from '../assets/photos/strip-bowls.jpg'

export const studio = {
  name: 'Maren Holt',
  archive: 'Emerald & Chrome Ceramic Archive',
  volume: 'Vol. 02',
  years: '2024—26',
  place: 'Refshaleøen, Copenhagen',
  email: 'studio@marenholt.dk',
  status: 'Spring 2027',
  statusShort: 'Open 2027',
}

export const vessel = {
  src: vesselCutout,
  width: 624,
  height: 900,
  alt: 'A sculptural emerald-and-ash glazed ceramic vessel — two joined hand-built forms with a glossy teal, charcoal and pale ash finish — cleanly isolated on transparent alpha.',
}

export const heroBackdrop = {
  src: stripBlowtorch,
  width: 1000,
  height: 1250,
  alt: '',
}

export const plates = [
  {
    id: '01',
    slug: 'tidal-bowl',
    title: 'Tidal Bowl',
    year: '2026',
    material: 'Ash-glazed stoneware',
    size: 'Ø 34 cm · H 12 cm',
    edition: 'Edition of 8',
    note: 'Thrown wet in a single pull, then trimmed at the leather stage. A chrome-celadon glaze pools pale emerald in the well and breaks thin over the rim.',
    img: tidalBowl,
    width: 1200,
    height: 675,
    alt: 'Hands trimming a pale stoneware bowl on a spinning pottery wheel in a dim studio.',
    ratio: '16 / 10',
  },
  {
    id: '02',
    slug: 'harbour-vessels',
    title: 'Harbour Vessels',
    year: '2025',
    material: 'Unglazed stoneware',
    size: 'H 18–42 cm · 24 forms',
    edition: 'Site series',
    note: 'Twenty-four bottle forms thrown for a harbour-side dining room. Left raw so the clay keeps the salt, the chalk and the hand that made it.',
    img: harbourVessels,
    width: 900,
    height: 1199,
    alt: 'Rows of unglazed cream stoneware bottle vases drying on a workshop rack.',
    ratio: '3 / 4',
  },
  {
    id: '03',
    slug: 'kiln-cycle',
    title: 'Kiln Cycle',
    year: '2025',
    material: 'Stoneware · reduction firing',
    size: '1240 °C · 36 hours',
    edition: 'Kiln record',
    note: 'A thirty-six hour climb to 1240 °C, held two hours, then cooled slowly under the arch. Every plate in the archive begins in this chamber.',
    img: kilnPlate,
    width: 900,
    height: 1125,
    alt: 'Interior of an arched brick kiln stacked with vessels on a firing shelf.',
    ratio: '4 / 5',
  },
  {
    id: '04',
    slug: 'morning-cups',
    title: 'Morning Cups',
    year: '2026',
    material: 'Porcelain · celadon liner',
    size: 'H 7 cm · 220 ml',
    edition: 'Edition of 12',
    note: 'Four thrown before nine each morning. A pale porcelain body, a thin celadon liner and a thumb-rest handle sized for the morning hand.',
    img: morningCups,
    width: 1200,
    height: 800,
    alt: 'Four pale porcelain cups with thumb-rest handles arranged on a sunlit linen table.',
    ratio: '3 / 2',
  },
  {
    id: '05',
    slug: 'celadon-study',
    title: 'Celadon Study',
    year: '2024',
    material: 'Chrome-celadon glaze',
    size: '14 trials · refired ×2',
    edition: 'Glaze study',
    note: 'Fourteen trials of a chrome-bearing celadon, reduced in a gas kiln and refired twice for the emerald break along each rim.',
    img: celadonPlate,
    width: 820,
    height: 1303,
    alt: 'Two small green celadon-glazed vessels — a cup and a shallow dish — resting on soft folded linen.',
    ratio: '2 / 3',
  },
  {
    id: '06',
    slug: 'archive-shelf',
    title: 'Archive Shelf',
    year: '2026',
    material: 'Mixed stoneware & porcelain',
    size: 'Shelf 2.4 m · Refshaleøen',
    edition: 'Studio archive',
    note: 'The studio shelf where every glaze test, bowl and vase waits for its number before it enters the archive. Refshaleøen, Copenhagen.',
    img: archiveShelf,
    width: 820,
    height: 1230,
    alt: 'Muted stoneware vases and bowls resting on dark timber studio shelves.',
    ratio: '2 / 3',
  },
]

// Twelve frames for the horizontal filmstrip: the six archive plates woven
// together with six studio-process photographs from the same archive.
export const filmFrames = [
  {
    img: stripBlowtorch,
    width: 1000,
    height: 1250,
    label: 'Flame-glaze',
    alt: 'A potter in a dark cap passes a blue torch flame over a pale clay vase in a dim workshop.',
  },
  {
    img: tidalBowl,
    width: 1200,
    height: 675,
    label: 'Tidal Bowl',
    alt: 'Hands finishing a wheel-thrown stoneware bowl.',
  },
  {
    img: harbourVessels,
    width: 900,
    height: 1199,
    label: 'Harbour Vessels',
    alt: 'Rows of raw bottle vases drying on a rack.',
  },
  {
    img: stripPlatesStack,
    width: 1000,
    height: 666,
    label: 'Stacked bisque',
    alt: 'Close-up of stacked cream ceramic plates and shallow bowls.',
  },
  {
    img: stripWheelHands,
    width: 1000,
    height: 666,
    label: 'Wheel / wet clay',
    alt: 'Clay-covered hands shaping a bowl inside a spinning wheel well.',
  },
  {
    img: morningCups,
    width: 1200,
    height: 800,
    label: 'Morning Cups',
    alt: 'Four pale porcelain cups on a linen table.',
  },
  {
    img: stripBowls,
    width: 1100,
    height: 618,
    label: 'Rim tests',
    alt: 'Bisque-fired bowls with trimmed feet stacked in rows on a kiln shelf.',
  },
  {
    img: stripMixGlaze,
    width: 1000,
    height: 666,
    label: 'Glaze mix',
    alt: 'Hands stirring blue glaze in a jar beside a pale bowl on a wooden bench.',
  },
  {
    img: celadonPlate,
    width: 820,
    height: 1303,
    label: 'Celadon Study',
    alt: 'Green celadon cup and dish resting on soft folded fabric.',
  },
  {
    img: kilnPlate,
    width: 900,
    height: 1125,
    label: 'Kiln cycle',
    alt: 'Arched pottery kiln chamber stacked with ceramics.',
  },
  {
    img: stripAtelier,
    width: 1000,
    height: 666,
    label: 'Mould room',
    alt: 'A studio maker in an apron working at a plaster mould bench beside tall windows.',
  },
  {
    img: archiveShelf,
    width: 820,
    height: 1230,
    label: 'Archive Shelf',
    alt: 'Muted stoneware vases and bowls on dark wooden studio shelves.',
  },
]

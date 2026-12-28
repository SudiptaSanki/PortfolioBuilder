// Aurum Atelier — Silver & Sapphire Jewellery Studio (v2)
// Every photograph below is a real, licence-free Pexels image (pinned &fm=jpg),
// downloaded once at build time, graded cool and inlined by Vite as data URIs.
// The ring cutout is a rembg (isnet-general-use) extraction of Pexels #5370646
// with the inner ring-hole alpha verified fully transparent.

import ringCutoutImg from '../assets/ring-cutout.webp'

import heroRawImg from '../assets/photos/hero-raw.jpg'
import heroFinishedImg from '../assets/photos/hero-finished.jpg'
import plateSolitaire from '../assets/photos/plate-solitaire.jpg'
import plateNecklace from '../assets/photos/plate-necklace.jpg'
import plateDrops from '../assets/photos/plate-drops.jpg'
import plateSignet from '../assets/photos/plate-signet.jpg'
import plateCeylon from '../assets/photos/plate-ceylon.jpg'
import plateAmethyst from '../assets/photos/plate-amethyst.jpg'

export const studio = {
  name: 'Aurum Atelier',
  studio: 'Silver & Sapphire Jewellery Studio',
  volume: 'Vol. 02',
  years: '2024—26',
  place: 'Antwerp · Jaipur',
  coords: '51°13′N',
  email: 'studio@aurumatelier.studio',
  status: 'Spring 2027',
  statusShort: 'Books open',
}

export const heroRaw = {
  src: heroRawImg,
  width: 1400,
  height: 1400,
  alt: "A jeweller's hands guiding a blue torch flame over silver jewellery castings on a soldering block.",
}

export const heroFinished = {
  src: heroFinishedImg,
  width: 1400,
  height: 1745,
  alt: 'A blue sapphire ring ringed with diamonds on a polished band, photographed on black.',
}

export const ring = {
  src: ringCutoutImg,
  width: 707,
  height: 715,
  alt: 'A sculpted silver band engraved with a continuous vine scroll, isolated on transparent alpha with its centre open.',
}

export const plates = [
  {
    id: '01',
    slug: 'the-solitaire',
    title: 'The Solitaire',
    year: '2026',
    material: '18k white gold',
    stone: 'Brilliant-cut diamond, 1.4 ct',
    size: 'US 6 · band 2.1 mm',
    edition: 'Edition of 1',
    note: 'One stone raised in six claws above a knife-edge band. Drawn, cast and set at the Antwerp bench over eleven days.',
    img: plateSolitaire,
    width: 1100,
    height: 1100,
    alt: 'The Solitaire — a white-metal engagement ring with a brilliant centre stone resting on a pale blue plinth.',
    position: '50% 52%',
  },
  {
    id: '02',
    slug: 'empire-necklace',
    title: 'Empire Necklace',
    year: '2025',
    material: '925 silver · rhodium finish',
    stone: '34 unheated Ceylon sapphires',
    size: '42 cm drop · 34 stones',
    edition: 'Edition of 3',
    note: 'Thirty-four graduated sapphires fall in a hand-linked fringe from a silver collar, each in a closed-back collet so the blue reads deep.',
    img: plateNecklace,
    width: 1100,
    height: 1100,
    alt: 'Empire Necklace — a sapphire and diamond fringe necklace worn over a black dress.',
    position: '50% 44%',
  },
  {
    id: '03',
    slug: 'velvet-drops',
    title: 'Velvet Drops',
    year: '2026',
    material: 'Rhodium-plated silver',
    stone: 'Kite-cut blue kyanite',
    size: 'Drop 36 mm · pair',
    edition: 'Edition of 12',
    note: 'A matched pair of blue kite-cut stones hung from clustered diamond-set studs. Built to move with the ear, not against it.',
    img: plateDrops,
    width: 1100,
    height: 734,
    alt: 'Velvet Drops — a pair of blue gemstone cluster earrings resting on a blue velvet display box.',
    position: '50% 58%',
  },
  {
    id: '04',
    slug: 'signet-no-4',
    title: 'Signet No. IV',
    year: '2025',
    material: 'Brushed sterling silver',
    stone: 'Three cabochon moonstones',
    size: 'Face 14 mm · US 9',
    edition: 'Edition of 8',
    note: 'A hand-brushed silver signet set with three pale moonstone cabochons. Worn raw, it polishes itself against the hand.',
    img: plateSignet,
    width: 1000,
    height: 1500,
    alt: 'Signet No. IV — a silver signet ring with pale moonstones resting against dark slate.',
    position: '50% 48%',
  },
  {
    id: '05',
    slug: 'ceylon-loose',
    title: 'Ceylon, Loose',
    year: '2026',
    material: 'Loose stone',
    stone: '3.2 ct cushion-cut sapphire',
    size: '8.9 × 8.1 mm · unheated',
    edition: 'One of one',
    note: 'A single unheated Ceylon sapphire cut to hold morning light. Sold loose, or set to order in silver.',
    img: plateCeylon,
    width: 1000,
    height: 714,
    alt: 'Ceylon, Loose — a vivid cushion-cut blue sapphire on a white surface.',
    position: '50% 50%',
  },
  {
    id: '06',
    slug: 'amethyst-orb',
    title: 'Amethyst Orb',
    year: '2024',
    material: '925 silver chain',
    stone: 'Violet sapphire orb',
    size: 'Pendant 18 mm · 45 cm',
    edition: 'Edition of 6',
    note: 'A hand-finished violet sapphire orb swinging from a fine silver chain — an everyday pendant with a serious stone.',
    img: plateAmethyst,
    width: 1100,
    height: 734,
    alt: 'Amethyst Orb — a violet-blue orb pendant on a fine silver chain lying on a cool blue surface.',
    position: '50% 56%',
  },
]

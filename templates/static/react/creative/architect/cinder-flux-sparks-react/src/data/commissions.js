import vesperArch from '../assets/vesper-arch.jpg';
import stillPalm from '../assets/still-palm.jpg';
import eclipseRing from '../assets/eclipse-ring.jpg';
import gildedOrbit from '../assets/gilded-orbit.jpg';
import lanternSpire from '../assets/lantern-spire.jpg';
import nocturneArches from '../assets/nocturne-arches.jpg';

// Six original commissions. Every photograph is a Pexels-licensed image
// (pexels.com), resized and inlined at build time. Titles, specs and briefs are
// fiction written for Cinder & Flux.
export const COMMISSIONS = [
  {
    id: 'vesper-arch',
    code: 'CF-01',
    title: 'Vesper Arch',
    category: 'Steel',
    year: '2024',
    aspect: '4 / 5',
    shift: 0,
    focal: '50% 42%',
    image: vesperArch,
    alt: 'A tall orange weathering steel arch sculpture standing in a city plaza at night, lit by floodlights.',
    material: 'Weathering steel plate, 12 mm, with a warm LED uplight',
    weight: '2,480 kg',
    dimensions: '7.2 m high, 5.4 m span',
    location: 'Riverfront Plaza, Portland',
    edition: 'Unique public commission',
    brief:
      "Two parabolic legs fold into a single pier at the river's edge. The steel was left to rust through one wet winter before sealing, so the finish sits somewhere between amber and oxblood. The uplight runs on a dusk sensor and turns off at midnight.",
    briefShort: 'Riverfront arch in weathering steel, left to rust one winter, sealed in amber.',
  },
  {
    id: 'still-palm',
    code: 'CF-02',
    title: 'Still Palm',
    category: 'Bronze',
    year: '2025',
    aspect: '3 / 4',
    shift: 72,
    focal: '50% 45%',
    image: stillPalm,
    alt: 'A cast bronze open hand raised in front of a wall of glowing golden discs.',
    material: 'Cast silicon bronze, 22 patinated brass discs',
    weight: '410 kg',
    dimensions: '2.1 m high, 1.4 m wide',
    location: 'Halden Institute atrium',
    edition: 'Edition of 3, one artist proof',
    brief:
      "A raised hand cast from a mould taken in the studio's own foundry. Each disc behind it is turned by hand and set at a slightly different depth, so the gold catches light in a slow ripple as visitors cross the atrium.",
    briefShort: 'Cast bronze hand and brass discs, moulded and poured in-house.',
  },
  {
    id: 'eclipse-ring',
    code: 'CF-03',
    title: 'Eclipse Ring',
    category: 'Steel',
    year: '2023',
    aspect: '3 / 4',
    shift: 24,
    focal: '50% 50%',
    image: eclipseRing,
    alt: 'Two nested mirror-polished steel rings standing on a lawn under a clear sky.',
    material: 'Mirror-polished 316 stainless tube',
    weight: '860 kg',
    dimensions: '4.6 m and 2.3 m rings',
    location: 'Meadowline sculpture park',
    edition: 'Edition of 5, 2 remaining',
    brief:
      'Two rings share a tangent point on the ground line, the smaller eclipsing the larger from the south approach. Tubing was rolled and welded in six segments, then ground flush and polished to a mirror over four days.',
    briefShort: 'Nested stainless rings, rolled and welded in six segments, polished by hand.',
  },
  {
    id: 'gilded-orbit',
    code: 'CF-04',
    title: 'Gilded Orbit',
    category: 'Bronze',
    year: '2022',
    aspect: '4 / 5',
    shift: 0,
    focal: '50% 48%',
    image: gildedOrbit,
    alt: 'A large ring of gilded bronze bowls standing in a sunny civic square.',
    material: 'Cast bronze bowls, gold leaf, stainless ring',
    weight: '1,240 kg',
    dimensions: '3.8 m diameter',
    location: 'Civic garden, Tacoma',
    edition: 'Edition of 2, 1 remaining',
    brief:
      'Forty-eight shallow bronze bowls sit around a stainless ring like a sundial without numbers. Every bowl was spun, sand-cast and gilded inside the rim. On a clear afternoon the ring throws a circle of small gold crescents onto the lawn.',
    briefShort: 'Forty-eight gilded bronze bowls on a stainless ring.',
  },
  {
    id: 'lantern-spire',
    code: 'CF-05',
    title: 'Lantern Spire',
    category: 'Kinetic',
    year: '2026',
    aspect: '3 / 4',
    shift: 48,
    focal: '50% 40%',
    image: lanternSpire,
    alt: 'A tall hexagonal metal light tower glowing with warm lights against a deep blue night sky.',
    material: 'Patinated steel armature, glass panels, 640 LEDs',
    weight: '1,860 kg',
    dimensions: '5.8 m high',
    location: 'Northline Arts Walk',
    edition: 'Edition of 4, 2 remaining',
    brief:
      'A hexagonal cage that narrows toward a point, lit from inside by a slowly breathing field of warm LEDs. A motion sensor at the base lifts the light from 20 to 70 percent as visitors walk under it, then lets it settle again over eight seconds.',
    briefShort: 'Hexagonal light cage with 640 warm LEDs that breathe with foot traffic.',
  },
  {
    id: 'nocturne-arches',
    code: 'CF-06',
    title: 'Nocturne Arches',
    category: 'Kinetic',
    year: '2025',
    aspect: '4 / 5',
    shift: 72,
    focal: '50% 55%',
    image: nocturneArches,
    alt: 'A grove of illuminated steel arches glowing warm white along a park path at night.',
    material: 'Bent steel tube, linear LED, occupancy sensor',
    weight: '620 kg',
    dimensions: '6.5 m span, 4.2 m high',
    location: 'Alder Park, Eugene',
    edition: 'Unique public commission',
    brief:
      'Five bent arches meet above the path like a grove of steel limes. Linear LEDs run the inner face of each rib, tuned to 2200 K so the light reads warm against the blue hour. Output drops to a faint ember after midnight.',
    briefShort: 'Five bent steel arches lined with 2200 K light over a park path.',
  },
];

export const CATEGORIES = ['All', 'Bronze', 'Steel', 'Kinetic'];

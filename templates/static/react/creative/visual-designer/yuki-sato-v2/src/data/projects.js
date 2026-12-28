/* --------------------------------------------------------------------------
   Yuki Sato v2 — Cobalt & Ice Spatial Design — single content source.
   Every photograph is a real, licence-free Pexels image, pinned to JPEG with
   &fm=jpg (Pexels otherwise serves AVIF to Chrome, which can fail to paint
   in headless Chromium). Six projects, three photographs each.
   -------------------------------------------------------------------------- */

export const photo = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;

export const STUDIO = {
  name: 'Yuki Sato',
  role: 'Spatial Design',
  place: 'Tokyo / Sapporo',
  since: '2017',
  email: 'studio@yukisato.jp',
  coords: '35.6762° N — 139.6503° E',
  tagline: 'Pavilions, stairs and rooms in glass, steel and light.',
  footerA: '© 2026 Yuki Sato — Spatial Design, Tokyo · Sapporo',
  footerB: ['studio@yukisato.jp', 'Instagram', 'Behance']
};

export const HERO = {
  bg: {
    id: 8811551, w: 2000,
    alt: 'Low-angle view of a curved glass office building rising into a bright cyan sky'
  }
};

/* Six projects. `shape` drives the editorial plate rhythm on desktop:
   wide = landscape plate, tall = portrait plate. */
export const PROJECTS = [
  {
    no: '01',
    title: 'Kiri Pavilion',
    program: 'Pavilion',
    place: 'Kanazawa',
    year: '2025',
    area: '220 m²',
    status: 'Built',
    shape: 'wide',
    brief: 'A glasshouse pavilion floating above a still channel of water.',
    note: 'One steel frame wrapped in low-iron glass, set over a reflecting channel. In summer the roof opens in five minutes.',
    photos: [
      { id: 20668764, alt: 'Glasshouse pavilion with a steel roof and a long narrow water channel down the centre', cap: 'Water channel through the glasshouse' },
      { id: 3137054, alt: 'Looking up through a curved steel-and-glass roof toward a clear blue sky', cap: 'Roof frame against the sky' },
      { id: 12318371, alt: 'Domed steel-and-glass pavilion against a clear blue sky', cap: 'Dome at noon' }
    ]
  },
  {
    no: '02',
    title: 'Cobalt Stair',
    program: 'Stair tower',
    place: 'Osaka',
    year: '2024',
    area: '18 m rise',
    status: 'Built',
    shape: 'tall',
    brief: 'A spiral stair bolted to a ribbed cobalt silo — one continuous line to the roof.',
    note: 'Sixteen steel treads wrap a blue silo in a single turn. The handrail is one rolled flat bar, painted the same cobalt as the wall.',
    photos: [
      { id: 2225322, alt: 'Cobalt-blue spiral staircase fixed to a ribbed blue metal facade', cap: 'Spiral stair on the ribbed facade' },
      { id: 33558680, alt: 'Spiral staircase seen from below, white treads fanned around a blue core', cap: 'Treads fanning from below' },
      { id: 31486503, alt: 'External steel staircase curving around a white cylindrical silo, casting railing shadows', cap: 'Railing shadows on the silo' }
    ]
  },
  {
    no: '03',
    title: 'Glacier Gallery',
    program: 'Museum interior',
    place: 'Sapporo',
    year: '2024',
    area: '1,400 m²',
    status: 'Built',
    shape: 'tall',
    brief: 'A white gallery folded around light — ribbed vaults, one skylight, nothing else.',
    note: 'Three white halls step down toward a single north skylight. Surfaces are lime plaster; the only pigment is the blue of the sky.',
    photos: [
      { id: 3765332, alt: 'White ribbed museum interior mirrored in a reflective floor', cap: 'Ribbed hall reflected in the floor' },
      { id: 18891781, alt: 'Minimal white museum gallery beneath a long skylight', cap: 'Skylight over the main gallery' },
      { id: 9408169, alt: 'Visitors walking through a white atrium beneath a skylight grid', cap: 'Visitors beneath the atrium grid' }
    ]
  },
  {
    no: '04',
    title: 'Blue Hour House',
    program: 'Residence',
    place: 'Karuizawa',
    year: '2023',
    area: '160 m²',
    status: 'Built',
    shape: 'wide',
    brief: 'A white house for long winters, cut into three squares under the mountain sky.',
    note: 'Three white volumes slide past each other around a walled court. Deep window reveals hold the blue hour a little longer.',
    photos: [
      { id: 33460628, alt: 'White cubic modern house with square windows under a deep blue sky', cap: 'White cubes against deep blue' },
      { id: 1115804, alt: 'White geometric house with flat roofs and a garden path', cap: 'Garden path along the flat roofs' },
      { id: 27953061, alt: 'Two white gabled houses against a bright blue sky', cap: 'Twin gables in morning light' }
    ]
  },
  {
    no: '05',
    title: 'Cobalt Lattice',
    program: 'Tower facade',
    place: 'Tokyo',
    year: '2023',
    area: '12,000 m²',
    status: 'Built',
    shape: 'wide',
    brief: 'A cobalt curtain wall that turns the whole sky into the building’s colour.',
    note: 'A faceted glass skin on a 1.4 m module. Cobalt frit on the outer pane deepens the reflection; the rooms behind stay cool and even.',
    photos: [
      { id: 5978087, alt: 'Low-angle view of a faceted cobalt glass tower grid against a blue sky', cap: 'Faceted glass grid from street level' },
      { id: 10976078, alt: 'Blue glass facade reflecting white clouds in a square grid', cap: 'Clouds mirrored in blue panels' },
      { id: 714306, alt: 'Curved blue glass office towers rising into a cloud-streaked blue sky', cap: 'Twin curved towers and sky' }
    ]
  },
  {
    no: '06',
    title: 'Shiro Stairwell',
    program: 'Atrium stair',
    place: 'Kyoto',
    year: '2022',
    area: '95 m²',
    status: 'Built',
    shape: 'tall',
    brief: 'One white curve from lobby to daylit roof, drawn with a single handrail.',
    note: 'A stone stair in three sweeping curves under a round skylight. The white plaster walls are left unpainted and unscuffed — deliberately.',
    photos: [
      { id: 34482407, alt: 'White curved staircase with slim metal handrail beneath a circular skylight', cap: 'White curve beneath the round skylight' },
      { id: 15465915, alt: 'Minimal white staircase with geometric bands of light from a skylight', cap: 'Light bands across the stair' },
      { id: 4906420, alt: 'White curved staircase illuminated by cool blue-white light', cap: 'Cool light along the inner curve' }
    ]
  }
];

/* Morita Kiln & Ceramics — studio data (glazes, pieces, firing stages) */
window.MORITA_GLAZES = {
  celadon: {
    id: 'celadon',
    name: 'Celadon Ko',
    jp: '青磁',
    cone: 'Cone 10',
    atmosphere: 'Reduction',
    result: 'Pale sea green where the wall is thin, and a deeper green sitting in the incisions.',
    chem: [['Feldspar', '40'], ['Silica', '26'], ['Whiting', '20'], ['Kaolin', '10'], ['Iron oxide', '1.8']],
    swatch: '#8FB7AD',
    light: '#C3DDD5', mid: '#8FB7AD', dark: '#4A7C74', rim: '#DCEBE5',
    pool: 0.15, drip: 0.10, drips: 2, seed: 3
  },
  ash: {
    id: 'ash',
    name: 'Tamba Ash',
    jp: '灰釉',
    cone: 'Cone 10',
    atmosphere: 'Reduction',
    result: 'Olive and amber over the dark clay body. The ash lands where the flame carries it.',
    chem: [['Tamba wood ash', '40'], ['Feldspar', '35'], ['Tamba clay', '25'], ['Iron oxide', '2'], ['Sieve', '80 mesh']],
    swatch: '#86855F',
    light: '#B7B48C', mid: '#86855F', dark: '#4E4E36', rim: '#D3CFA6',
    pool: 0.17, drip: 0.30, drips: 3, seed: 11
  },
  kaki: {
    id: 'kaki',
    name: 'Kaki Persimmon',
    jp: '柿釉',
    cone: 'Cone 10',
    atmosphere: 'Oxidation',
    result: 'Orange where it runs thin, burnt umber where it gathers at the foot.',
    chem: [['Feldspar', '46'], ['Silica', '20'], ['Whiting', '16'], ['Kaolin', '8'], ['Iron oxide', '9']],
    swatch: '#B4521F',
    light: '#DE7C3E', mid: '#B4521F', dark: '#6B2C10', rim: '#F0A26B',
    pool: 0.22, drip: 0.20, drips: 3, seed: 5
  },
  copper: {
    id: 'copper',
    name: 'Verdigris Matte',
    jp: '銅マット',
    cone: 'Cone 9',
    atmosphere: 'Reduction',
    result: 'A flat, granular green that reads almost like weathered bronze. It wants a thin wall.',
    chem: [['Feldspar', '48'], ['Silica', '24'], ['Whiting', '14'], ['Kaolin', '10'], ['Copper carbonate', '4.2']],
    swatch: '#2F8A7B',
    light: '#6FB9AA', mid: '#2F8A7B', dark: '#12574E', rim: '#93D3C5',
    pool: 0.14, drip: 0.12, drips: 2, seed: 9
  },
  tenmoku: {
    id: 'tenmoku',
    name: 'Tenmoku',
    jp: '天目',
    cone: 'Cone 10',
    atmosphere: 'Reduction',
    result: 'Near-black with a rust break on the rim. Slow cooling pulls out the hare\u2019s fur.',
    chem: [['Feldspar', '50'], ['Silica', '22'], ['Whiting', '14'], ['Kaolin', '8'], ['Iron oxide', '10']],
    swatch: '#2B2520',
    light: '#4E453B', mid: '#2B2520', dark: '#14100D', rim: '#A5673C',
    pool: 0.18, drip: 0.14, drips: 3, seed: 13
  },
  shino: {
    id: 'shino',
    name: 'Shino Felt',
    jp: '志野',
    cone: 'Cone 10',
    atmosphere: 'Reduction',
    result: 'A dry feldspar skin, blushed where the flame reached the lip. Thick, opaque, unforgiving.',
    chem: [['Feldspar', '62'], ['Kaolin', '22'], ['Ball clay', '12'], ['Soda ash', '4'], ['Iron oxide', '0.6']],
    swatch: '#CBD8CF',
    light: '#E6EDE6', mid: '#CBD8CF', dark: '#9DB0A8', rim: '#F2F6F1',
    pool: 0.20, drip: 0.30, drips: 4, seed: 17
  }
};

window.MORITA_PIECES = [
  { id: 'chawan-ash-42', form: 'chawan', glaze: 'ash', name: 'Chawan', sub: 'Tea bowl, kutsugata foot',
    cat: 'tea', cone: '10', dim: '8.4 \u00d7 13.2', firing: '42', year: 2026, status: 'Available', price: '\u00a548,000', seed: 2,
    note: 'Wide and low, cut from a thrown cylinder while the clay was still soft. The ash broke amber over the shoulder and left the foot bare.' },
  { id: 'yunomi-celadon-42', form: 'yunomi', glaze: 'celadon', name: 'Yunomi', sub: 'Everyday tea cup',
    cat: 'tea', cone: '10', dim: '9.1 \u00d7 7.6', firing: '42', year: 2026, status: 'Available', price: '\u00a512,000', seed: 6,
    note: 'Thrown in sets of six, and the six do not match. Incised line under the rim holds the celadon dark.' },
  { id: 'tokkuri-kaki-42', form: 'tokkuri', glaze: 'kaki', name: 'Tokkuri', sub: 'Sake bottle, chamfered shoulder',
    cat: 'table', cone: '10', dim: '16.8 \u00d7 8.2', firing: '42', year: 2026, status: 'Sold', price: '\u00a522,000', seed: 8,
    note: 'A little off-centre at the neck, which is why it pours without a drip. Kaki thinned to orange on the ribs.' },
  { id: 'tsubo-tenmoku-41', form: 'tsubo', glaze: 'tenmoku', name: 'Tsubo', sub: 'Storage jar, four handles',
    cat: 'vessel', cone: '10', dim: '26.4 \u00d7 21.0', firing: '41', year: 2026, status: 'Available', price: '\u00a596,000', seed: 4,
    note: 'Pulled from the back of the chamber, where the fire is slowest. The hare\u2019s fur only shows on one side.' },
  { id: 'hanaire-copper-42', form: 'hanaire', glaze: 'copper', name: 'Hanaire', sub: 'Flower vase, cut lip',
    cat: 'vessel', cone: '9', dim: '24.0 \u00d7 9.4', firing: '42', year: 2026, status: 'Available', price: '\u00a534,000', seed: 12,
    note: 'The lip was cut with a bamboo knife after the last pull. Copper matte needs 1,180 \u00b0C and a steady damper; miss it and the green goes grey.' },
  { id: 'plate-shino-41', form: 'plate', glaze: 'shino', name: 'Plate', sub: 'Serving plate, faceted rim',
    cat: 'table', cone: '10', dim: '3.1 \u00d7 22.6', firing: '41', year: 2026, status: 'Sold', price: '\u00a59,500', seed: 15,
    note: 'Pressed over a plaster hump, then paddled. Shino broke thin over the facets and left a blush where the flame turned.' },
  { id: 'guinomi-ash-42', form: 'guinomi', glaze: 'ash', name: 'Guinomi', sub: 'Sake cup, thumb dimple',
    cat: 'tea', cone: '10', dim: '5.4 \u00d7 6.2', firing: '42', year: 2026, status: 'Available', price: '\u00a57,000', seed: 21,
    note: 'Thrown by the hundred for a restaurant in Kyoto. The dimple is where a thumb sits, so the cup is never put down the same way twice.' },
  { id: 'mizusashi-celadon-40', form: 'mizusashi', glaze: 'celadon', name: 'Mizusashi', sub: 'Water jar, lacquer lid',
    cat: 'vessel', cone: '10', dim: '15.2 \u00d7 17.8', firing: '40', year: 2025, status: 'Available', price: '\u00a574,000', seed: 18,
    note: 'Fired in the spring of 2025 and held back for two years. The celadon has settled into the throwing rings.' },
  { id: 'chawan-tenmoku-42', form: 'chawan', glaze: 'tenmoku', name: 'Chawan', sub: 'Tea bowl, iron glaze',
    cat: 'tea', cone: '10', dim: '8.0 \u00d7 12.8', firing: '42', year: 2026, status: 'Reserved', price: '\u00a552,000', seed: 27,
    note: 'Reserved for a customer in Kobe who has bought from every firing since 2019. Tenmoku over a thin slip.' },
  { id: 'vase-ash-41', form: 'hanaire', glaze: 'ash', name: 'Vase', sub: 'Tall vase, unglazed foot',
    cat: 'vessel', cone: '10', dim: '31.5 \u00d7 12.0', firing: '41', year: 2026, status: 'Available', price: '\u00a542,000', seed: 24,
    note: 'Two kilos of clay thrown in one pull, which shows at the shoulder. Ash ran the full length of the wall and pooled on the shelf.' }
];

window.MORITA_FIRINGS = [
  { id: '42', label: 'Firing 42', from: '3', to: '8 Nov 2026', state: 'Cooling', past: false,
    detail: 'Anagama, ninety-two hours door to door. 214 pieces, 61 per cent kept.' },
  { id: '43', label: 'Firing 43', from: '18', to: '23 May 2027', state: 'Loading 17 May', past: false,
    detail: 'Spring firing. The kiln is open to visitors on loading day, 17 May, from ten until four.' },
  { id: '44', label: 'Firing 44', from: '2', to: '7 Nov 2027', state: 'Applications open Sep', past: false,
    detail: 'The autumn firing takes guest pieces from six potters. Write before the end of August.' },
  { id: '41', label: 'Firing 41', from: '4', to: '9 Apr 2026', state: 'Archive', past: true,
    detail: 'Cool, wet spring. The ash never carried, so most of this firing is bare clay.' }
];

window.MORITA_STAGES = [
  {
    n: '01', name: 'Candling', short: 'Candling', hours: '0\u201310', temp: '20 \u2192 150 \u00b0C', cone: '\u2014',
    atmosphere: 'Oxidation', stoke: 'Every 40 min', wood: '18 kg',
    lead: 'Small fires at the firebox mouth, damper wide. The point is water, not heat.',
    notes: [
      ['Stoking', 'Split cedar, two pieces at a time. No flame above the first arch.'],
      ['Damper', 'Fully open, 100 per cent.'],
      ['Sight', 'Steam from every joint; the door glass fogs and clears in cycles.']
    ]
  },
  {
    n: '02', name: 'Water smoking', short: 'Water smoking', hours: '10\u201322', temp: '150 \u2192 600 \u00b0C', cone: '\u2014',
    atmosphere: 'Oxidation', stoke: 'Every 20 min', wood: '64 kg',
    lead: 'Quartz inversion at 573 \u00b0C. Nothing here can be hurried without losing pieces.',
    notes: [
      ['Stoking', 'Cedar to pine, four to six pieces. Keep the rise under 80 \u00b0C an hour.'],
      ['Damper', 'Open, closing 10 per cent by 500 \u00b0C.'],
      ['Sight', 'Ware turns from grey to dull red. First cracked piece is usually a rim.']
    ]
  },
  {
    n: '03', name: 'Body reduction', short: 'Body reduction', hours: '22\u201330', temp: '600 \u2192 1 000 \u00b0C', cone: '06',
    atmosphere: 'Heavy reduction', stoke: 'Every 12 min', wood: '96 kg',
    lead: 'The damper comes in and the kiln smokes. This is where the clay body decides its colour.',
    notes: [
      ['Stoking', 'Pine, six pieces, and a wet log at the end of each round.'],
      ['Damper', 'Closed to 30 per cent. Flame stands at the flue.'],
      ['Sight', 'Smoke rolls out of the door seams and the spy hole. Nobody stands downwind.']
    ]
  },
  {
    n: '04', name: 'Climbing in reduction', short: 'Climbing', hours: '30\u201346', temp: '1 000 \u2192 1 180 \u00b0C', cone: '04 \u2192 1',
    atmosphere: 'Light reduction', stoke: 'Every 9 min', wood: '150 kg',
    lead: 'Two stokers on a rota, one watching the cones, one splitting. The climb is where glazes start to move.',
    notes: [
      ['Stoking', 'Pine and oak, eight pieces, alternating sides of the firebox.'],
      ['Damper', '40 to 45 per cent, opened for two minutes after each stoke.'],
      ['Sight', 'Cone 04 down at 1 060 \u00b0C. Ash starts to glaze the arch.']
    ]
  },
  {
    n: '05', name: 'Glaze melt', short: 'Glaze melt', hours: '46\u201356', temp: '1 180 \u2192 1 285 \u00b0C', cone: '6 \u2192 9',
    atmosphere: 'Neutral to light reduction', stoke: 'Every 7 min', wood: '138 kg',
    lead: 'The last ten hours decide every surface in the kiln. Slow down here and the ash stays put.',
    notes: [
      ['Stoking', 'Oak, small and often. Wood size matters more than wood volume.'],
      ['Damper', '50 per cent. A clean flame, no smoke at the chimney.'],
      ['Sight', 'Cone 6 down at 1 230 \u00b0C. Copper matte turns from grey to green in this window.']
    ]
  },
  {
    n: '06', name: 'Soak at cone 10', short: 'Soak', hours: '56\u201360', temp: '1 285 \u2192 1 300 \u00b0C', cone: '10',
    atmosphere: 'Reduction', stoke: 'Every 5 min', wood: '48 kg',
    lead: 'Cone 10 down, and the kiln held there for four hours. Soaking evens out the chamber by 30 \u00b0C.',
    notes: [
      ['Stoking', 'Oak offcuts, two at a time, both sides.'],
      ['Damper', '55 per cent, held steady.'],
      ['Sight', 'Both cone 10s down and touching the shelf. Ash glaze glossy at the spy hole.']
    ]
  },
  {
    n: '07', name: 'Cooling', short: 'Cooling', hours: '60\u201392', temp: '1 300 \u2192 40 \u00b0C', cone: '\u2014',
    atmosphere: 'Sealed', stoke: 'None', wood: '\u2014',
    lead: 'Every opening sealed with clay. The kiln cools for thirty-two hours before anyone looks inside.',
    notes: [
      ['Stoking', 'None. The firebox door is bricked up.'],
      ['Damper', 'Closed. A single 10 mm spy hole stays open.'],
      ['Sight', 'Unload at 60 \u00b0C, in the evening, with gloves and a torch.']
    ]
  }
];

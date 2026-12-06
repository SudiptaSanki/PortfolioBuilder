/* Cairn Editions. The list is the single source for the catalogue, the
   home page strip and the spine stack. Jacket colours are chosen so every
   ink pair clears 4.5:1 on the printed jacket. */
(function () {
  'use strict';

  var editions = [
    {
      id: 'ce-01',
      no: 'CE 01',
      title: 'The Salt Ledger',
      author: 'Imogen Reith',
      category: 'Monographs',
      year: 2026,
      status: 'In stock',
      price: 48,
      extent: '176 pages, 74 plates',
      format: '240 × 320 mm, portrait',
      isbn: '978-1-915204-01-6',
      binding: 'Swiss-bound Otastar, foil-blocked board',
      paper: 'Munken Pure 120 gsm, warm white',
      run: '900 copies, numbered',
      jacket: '#4a1128',
      jacketInk: '#f5dfe6',
      note: 'Reith kept four summers of tide tables and salt-pan measurements on the Solway coast. The book follows one ledger from 1978 to the present, with a foldout chart of every flood line she recorded.',
      quote: 'The page is a tide mark. You read it after the water has gone.'
    },
    {
      id: 'ce-02',
      no: 'CE 02',
      title: 'Field Notes from the Quarry',
      author: 'Tomas Vane',
      category: 'Monographs',
      year: 2025,
      status: 'In stock',
      price: 36,
      extent: '144 pages, 61 photographs',
      format: '210 × 280 mm, portrait',
      isbn: '978-1-915204-02-3',
      binding: 'Section-sewn, exposed spine, board cover',
      paper: 'Fedrigoni Arena Smooth 140 gsm',
      run: '750 copies',
      jacket: '#115e54',
      jacketInk: '#faedf1',
      note: 'Six years of visits to a working limestone quarry in Derbyshire, photographed at shift change. Vane prints the dust as it settles on the lens, so each image carries its own weather.',
      quote: 'Every stone in the wall was cut by somebody who knew it would outlast them.'
    },
    {
      id: 'ce-03',
      no: 'CE 03',
      title: 'Ninety-Two Plates of Dust',
      author: 'Ada Okonkwo',
      category: 'Folios',
      year: 2026,
      status: 'At press',
      price: 95,
      extent: '32 pages, 92 plates, concertina',
      format: '240 × 320 mm, extends to 4.6 m',
      isbn: '978-1-915204-03-0',
      binding: 'Concertina folio in cloth slip',
      paper: 'Somerset Book 175 gsm, soft white',
      run: '300 copies, signed',
      jacket: '#f3c969',
      jacketInk: '#260713',
      note: 'A single walk through a demolition site, drawn at the pace of the building coming down. The concertina opens to four and a half metres; the slip is covered in the same grey cloth as the scaffold netting.',
      quote: 'Dust is the building leaving. These plates are the interval.'
    },
    {
      id: 'ce-04',
      no: 'CE 04',
      title: 'Glass, Measured',
      author: 'Hester Lune',
      category: 'Optics',
      year: 2025,
      status: 'In stock',
      price: 64,
      extent: '208 pages, 130 colour plates',
      format: '280 × 340 mm, landscape',
      isbn: '978-1-915204-04-7',
      binding: 'Japanese fold, foil-blocked board',
      paper: 'Garda Matt 150 gsm',
      run: '1,200 copies',
      jacket: '#380b1d',
      jacketInk: '#f5dfe6',
      note: 'Lune photographs the glass in three cathedrals across one winter, at the hour when the sun lines up with the lead. The colour plates were proofed on press in Verona over nine days.',
      quote: 'Light does not enter the window. The window is where light agrees to be counted.'
    },
    {
      id: 'ce-05',
      no: 'CE 05',
      title: 'Notes on a Borrowed Light',
      author: 'Ruben Salt',
      category: 'Optics',
      year: 2026,
      status: 'Pre-order',
      price: 42,
      extent: '128 pages',
      format: '190 × 250 mm, portrait',
      isbn: '978-1-915204-05-4',
      binding: 'Section-sewn, limp board, dust jacket',
      paper: 'Layflat laid text 100 gsm',
      run: '500 copies',
      jacket: '#f5dfe6',
      jacketInk: '#380b1d',
      note: 'Essays written in a rented room above a launderette, each one timed to the minute the sun crossed a neighbour’s mirror. Salt writes about attention as a form of borrowing, and about what he owes back.',
      quote: 'The mirror lent me an hour. I have been paying it back in sentences since.'
    },
    {
      id: 'ce-06',
      no: 'CE 06',
      title: 'The Kiln Book',
      author: 'Nan Ishida',
      category: 'Monographs',
      year: 2024,
      status: 'In stock',
      price: 58,
      extent: '240 pages, 180 plates',
      format: '220 × 300 mm, portrait',
      isbn: '978-1-915204-06-1',
      binding: 'Swiss-bound, printed edges, board cover',
      paper: 'Uncoated ivory 130 gsm',
      run: '1,000 copies',
      jacket: '#0c463e',
      jacketInk: '#f3c969',
      note: 'Ishida fired the same twenty forms in eleven kilns, from a wood kiln in Bizen to a gas test kiln in Stoke. The book prints each firing sequence in order, with the glaze recipes set as marginalia.',
      quote: 'The kiln keeps the best of what you did and quietly returns the rest.'
    },
    {
      id: 'ce-07',
      no: 'CE 07',
      title: 'Folder: Six Walks',
      author: 'Elias Brandt',
      category: 'Folios',
      year: 2025,
      status: 'Low stock',
      price: 120,
      extent: '24 loose sheets in folder',
      format: '300 × 420 mm, folder',
      isbn: '978-1-915204-07-8',
      binding: 'Letterpress folder, loose sheets',
      paper: 'Bockingford 190 gsm, deckle edge',
      run: '250 copies',
      jacket: '#5c1424',
      jacketInk: '#f3c969',
      note: 'Six folded maps of walks Brandt took between his studio and the river, letterpress printed from the original plates. The folder opens flat on a table, so the sheets can be laid out in the order you walked them.',
      quote: 'A walk is a score. The folder is how you keep it open.'
    },
    {
      id: 'ce-08',
      no: 'CE 08',
      title: 'A Registry of Small Weathers',
      author: 'Priya Raman',
      category: 'Monographs',
      year: 2026,
      status: 'At press',
      price: 46,
      extent: '192 pages, 48 plates',
      format: '200 × 260 mm, portrait',
      isbn: '978-1-915204-08-5',
      binding: 'Section-sewn, dust jacket over board',
      paper: 'Munken Print Cream 115 gsm',
      run: '800 copies',
      jacket: '#0f4f46',
      jacketInk: '#faedf1',
      note: 'Raman catalogued the weather in one street for a year: hail on a skylight, fog in a stairwell, the particular grey before a market opens. Forty-eight plates, each dated and timed.',
      quote: 'Small weather is still weather. Somebody should have written it down.'
    }
  ];

  var palette = [
    { name: 'Burgundy', value: '#380b1d' },
    { name: 'Plum', value: '#4a1128' },
    { name: 'Oxblood', value: '#5c1424' },
    { name: 'Jade', value: '#115e54' },
    { name: 'Deep jade', value: '#0c463e' },
    { name: 'Rose', value: '#f5dfe6' },
    { name: 'Pale rose', value: '#faedf1' },
    { name: 'Champagne', value: '#f3c969' },
    { name: 'Ink', value: '#260713' }
  ];

  var motifs = {
    Monographs:
      '<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".9" opacity=".55"><circle cx="60" cy="60" r="44"/><circle cx="60" cy="60" r="32"/><circle cx="60" cy="60" r="20"/><path d="M60 8v104M8 60h104"/></g><circle cx="60" cy="60" r="3.4" fill="currentColor" opacity=".8"/></svg>',
    Folios:
      '<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".9" opacity=".55"><path d="M12 30h96v60H12z"/><path d="M12 30l48 30 48-30M12 90l48-30 48 30"/><path d="M12 50h96M12 70h96" opacity=".5"/></g></svg>',
    Optics:
      '<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".9" opacity=".55"><path d="M14 78a46 46 0 0 1 92 0"/><path d="M28 78a32 32 0 0 1 64 0"/><path d="M42 78a18 18 0 0 1 36 0"/><path d="M14 88h92"/><path d="M60 4v30" stroke-dasharray="2 4"/></g></svg>'
  };

  window.CAIRN_EDITIONS = editions;
  window.CAIRN_PALETTE = palette;
  window.CAIRN_MOTIF = function (category) {
    return motifs[category] || motifs.Monographs;
  };
})();

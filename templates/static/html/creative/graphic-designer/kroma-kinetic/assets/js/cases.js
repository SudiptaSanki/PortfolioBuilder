/* Kroma Kinetic — case data. Shared by the home selection, the work grid and
   the spec drawer. All clients and figures are fictional template content. */
(function () {
  const CASES = [
    {
      id: 'kk-01',
      no: '01',
      title: 'Noordhaven Transit',
      client: 'Noordhaven Ferry Terminal',
      city: 'Rotterdam',
      year: 2026,
      cat: 'Signage',
      art: 'noordhaven',
      summary: 'A ferry terminal where every departure knows its gate, its language and the tide.',
      lede: 'Four services, one quay, and a sign system that has to keep up with all of them.',
      system: 'Noordhaven replaces its route plates twice a year because the services keep changing. We built a sign family that holds its structure while the plates swap: one grid, four languages, and departure boards that draw the next sailing from the harbour’s live feed.',
      specs: [
        ['Reading distance', '4–38 m'],
        ['Languages', 'NL / EN / FR / DE'],
        ['Sign locations', '62'],
        ['Surfaces', 'Powder-coated steel, 7-colour e-paper']
      ],
      motion: [
        ['Gate change', '480 ms slide + 240 ms colour flash'],
        ['Tide line', '12 s sine drift, 8 px amplitude'],
        ['Boarding alert', '3 pulses at 180 ms, then steady']
      ],
      deliverables: ['Wayfinding manual', '62-sign family', 'Departure-board layouts', 'Pictogram set'],
      glyphs: ['N', 'H', '→', '4'],
      palette: ['#15222e', '#f4fafb', '#edcd44', '#dc3e26']
    },
    {
      id: 'kk-02',
      no: '02',
      title: 'Tessellate Festival',
      client: 'Tessellate vzw',
      city: 'Ghent',
      year: 2026,
      cat: 'Identity',
      art: 'tessellate',
      summary: 'One variable wordmark that stretches across three stages and forty thousand wrists.',
      lede: 'An identity that prints at eight metres and stamps at thirty millimetres.',
      system: 'Tessellate books acts across two cities, so the identity had to survive an eight-metre stage banner and a 30 mm wristband in the same afternoon. The wordmark is a variable grid: stage sets the width, lineup density sets the weight, and the poster generator does the rest.',
      specs: [
        ['Stages', '3'],
        ['Visitors', '41 000'],
        ['Wordmark axes', 'wght 200–900 / wdth 62–125'],
        ['Formats', '9 print, 4 screen']
      ],
      motion: [
        ['Mark drop-in', '220 ms, 26 ms stagger'],
        ['Idle loop', '6 s, width-only, no bounce'],
        ['Crowd density', 'Recomputed every 30 s']
      ],
      deliverables: ['Variable wordmark', 'Poster generator', 'Stage-screen kit', 'Wristband system'],
      glyphs: ['T', 'E', 'S', '✳'],
      palette: ['#edcd44', '#15222e', '#dc3e26', '#81cad6']
    },
    {
      id: 'kk-03',
      no: '03',
      title: 'Atrium 7',
      client: 'Dock 7 Development',
      city: 'Rotterdam',
      year: 2025,
      cat: 'Spatial',
      art: 'atrium',
      summary: 'A lobby wall that draws the building’s footfall while the building is still walking through it.',
      lede: 'An occupied lobby at 07:00, a quiet one at 23:00, one continuous line.',
      system: 'Dock 7 wanted a lobby that felt occupied at 07:00 and quiet at 23:00. The wall reads four door counters and draws them as a single moving line. No cameras, no names: four integers and a clock. The piece runs from a controller in the plant room, not from a laptop under a desk.',
      specs: [
        ['Wall length', '11.4 m'],
        ['Pixel pitch', '1 024 px / m'],
        ['Crossings', '18 000 / day'],
        ['Service life', '8 years']
      ],
      motion: [
        ['Arrival swell', '700 ms, ease-out'],
        ['Counter band', '40 ms refresh'],
        ['Night mode', '20% brightness after 22:00']
      ],
      deliverables: ['LED wall artwork', 'Live-data engine', 'Maintenance kit', 'Operating manual'],
      glyphs: ['A', '7', '→', '18'],
      palette: ['#81cad6', '#15222e', '#f4fafb', '#dc3e26']
    },
    {
      id: 'kk-04',
      no: '04',
      title: 'Bellwether Books',
      client: 'Bellwether Books',
      city: 'Utrecht',
      year: 2025,
      cat: 'Identity',
      art: 'bellwether',
      summary: 'A publisher’s colophon that opens like a book and never quite closes.',
      lede: 'Four imprints, 112 titles a year, one mark that printers kept re-cutting.',
      system: 'Bellwether prints four imprints and 112 titles a year. Their old colophon was a static stamp that printers kept re-cutting by hand. We drew one mark with a two-second opening move, then locked a jacket grid around it so each imprint keeps its own shelf presence without redrawing the parent.',
      specs: [
        ['Imprints', '4'],
        ['Titles / year', '112'],
        ['Colourways', '3'],
        ['Jacket grid', '8 columns']
      ],
      motion: [
        ['Colophon open', '1 200 ms, no loop'],
        ['Jacket grid', '8 columns, 6 mm gutter'],
        ['Page-turn preview', '300 ms']
      ],
      deliverables: ['Wordmark', 'Colophon animation', 'Jacket grid', 'Print specification'],
      glyphs: ['B', 'W', '¶', '1.2'],
      palette: ['#f4fafb', '#15222e', '#dc3e26', '#edcd44']
    },
    {
      id: 'kk-05',
      no: '05',
      title: 'Meridian Wing',
      client: 'Sint-Lucas Hospital',
      city: 'Antwerp',
      year: 2024,
      cat: 'Spatial',
      art: 'meridian',
      summary: 'Wayfinding for a hospital wing where moving type would be the wrong answer.',
      lede: 'A calmer wing, built after patients called the old signs busy.',
      system: 'Sint-Lucas asked for a calmer wing after a patient survey flagged the old signage as busy. We kept the letterforms large and still, removed every loop and parallax, and put motion only where someone asks for it: an arrival panel that pulses once when a room is called. Six floors, 214 rooms, three languages, one rule.',
      specs: [
        ['Floors', '6'],
        ['Rooms', '214'],
        ['Languages', 'NL / FR / EN'],
        ['Display', '90 Hz, flicker-free'],
        ['Room plates', 'Brushed aluminium, 2 mm']
      ],
      motion: [
        ['Fades', '200 ms maximum'],
        ['Parallax', 'None, by rule'],
        ['Call pulse', 'One pulse per request']
      ],
      deliverables: ['Wing manual', 'Room plates', 'Arrival panels', 'Calm-motion rules'],
      glyphs: ['M', 'W', '+', '←'],
      palette: ['#f4fafb', '#81cad6', '#15222e', '#dc3e26']
    },
    {
      id: 'kk-06',
      no: '06',
      title: 'Museum of Small Weather',
      client: 'Museum voor Klein Weer',
      city: 'Delft',
      year: 2026,
      cat: 'Signage',
      art: 'weather',
      summary: 'A facade that reports the weather in Delft at the size of a building.',
      lede: 'Four sensors, one morphing glyph, ten minutes between readings.',
      system: 'The museum’s collection is instruments for measuring small changes. The facade does the same job at 5.6 metres: four sensors feed a glyph that morphs from sun to rain over ten minutes. E-paper keeps it readable in direct sun and quiet at night, which matters on a street of brick houses.',
      specs: [
        ['Facade width', '5.6 m'],
        ['Sensors', '4 (light, rain, wind, temp)'],
        ['Update', 'Every 10 minutes'],
        ['Display', '7-colour e-paper']
      ],
      motion: [
        ['Glyph morph', '900 ms cross-fade'],
        ['Rain line', '1.6 s travel'],
        ['Storm state', 'Capped at 4 Hz']
      ],
      deliverables: ['Facade sign', 'Weather glyph set', 'Sensor mapping', 'Ticket-desk kit'],
      glyphs: ['W', '°', '☂', '↔'],
      palette: ['#15222e', '#f4fafb', '#edcd44', '#81cad6']
    },
    {
      id: 'kk-07',
      no: '07',
      title: 'Salt & Steel',
      client: 'Zout & Staal Makerij',
      city: 'Rotterdam',
      year: 2023,
      cat: 'Identity',
      art: 'saltsteel',
      summary: 'Identity and safety marks for a shipyard that became a maker space without losing its stencil.',
      lede: 'New signs beside forty-year-old plate numbers, with one hard rule about motion.',
      system: 'Zout & Staal kept the cranes, the halls and most of the workforce. New signs had to work beside forty-year-old stencilled plate numbers. We drew a stencil cut that sits next to the old marks, then wrote the safety rules so animation stops at the workshop door.',
      specs: [
        ['Halls', '3'],
        ['Sign types', '2 (interior, yard)'],
        ['Stencil cut', '1, single-weight'],
        ['Safety signs', '42']
      ],
      motion: [
        ['Stencil reveal', '260 ms, once'],
        ['Hazard stripe', '2 s loop, 45°'],
        ['Safety zones', 'No motion, no exceptions']
      ],
      deliverables: ['Wordmark', 'Stencil cut', 'Workshop signage', 'Safety-mark rules'],
      glyphs: ['S', '&', '✚', '42'],
      palette: ['#cf3a22', '#f4fafb', '#15222e', '#edcd44']
    },
    {
      id: 'kk-08',
      no: '08',
      title: 'Kalder Pavilion',
      client: 'Kalder Art Foundation',
      city: 'Bruges',
      year: 2024,
      cat: 'Spatial',
      art: 'kalder',
      summary: 'A touring pavilion whose floor type reacts to the people standing on it.',
      lede: 'Two speeds for one room: the floor for the body, the walls for the eye.',
      system: 'Kalder tours a 340 m² pavilion for three years. The floor print is one sentence that rearranges as visitors cross it, using six overhead depth sensors and no cameras. Wall projections run a slower loop so the room has two speeds: the floor for the body, the walls for the eye.',
      specs: [
        ['Floor area', '340 m²'],
        ['Projectors', '6'],
        ['Visitors', '12 000'],
        ['Tour', '3 years, 4 venues'],
        ['Sensors', 'Depth only, no cameras']
      ],
      motion: [
        ['Floor response', '30 Hz, damped'],
        ['Wall loop', '9 s, seamless'],
        ['Tour mode', 'Static print set']
      ],
      deliverables: ['Floor-print system', 'Projection kit', 'Sensor map', 'Tour-mode manual'],
      glyphs: ['K', 'P', '↗', '340'],
      palette: ['#15222e', '#edcd44', '#f4fafb', '#81cad6']
    }
  ];

  const arrow = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" stroke="currentColor" stroke-width="1.4"/></svg>';

  function card(c, opts) {
    opts = opts || {};
    const isHome = !!opts.home;
    const surface = c.palette[0];
    const artInner = window.KKArt.render(c.art, c.id, c.title);
    const art = isHome
      ? '<a class="card__art" href="work.html#' + c.id + '" style="background:' + surface + '" aria-label="' + c.title + ' — open case">' + artInner + '</a>'
      : '<button class="card__art" type="button" style="background:' + surface + '" data-open-case="' + c.id + '" aria-label="Open ' + c.title + ' spec">' + artInner + '</button>';
    const title = isHome
      ? '<h3><a href="work.html#' + c.id + '">' + c.title + '</a></h3>'
      : '<h3><button type="button" class="card__title-link" data-open-case="' + c.id + '">' + c.title + '</button></h3>';
    const spec = isHome
      ? '<a class="card__spec" href="work.html#' + c.id + '">Open spec ' + arrow + '</a>'
      : '<button class="card__spec" type="button" data-open-case="' + c.id + '">Open spec ' + arrow + '</button>';
    return (
      '<article class="card" data-id="' + c.id + '">' +
        art +
        '<div class="card__body">' +
          '<div class="card__meta"><span>KK-' + c.no + '</span><span class="dot"></span><span>' + c.cat + '</span><span>' + c.city + '</span><span>' + c.year + '</span></div>' +
          '<div class="card__title">' + title + '<span class="card__arrow" aria-hidden="true">' + arrow + '</span></div>' +
          '<p class="card__summary">' + c.summary + '</p>' +
          '<div class="card__actions">' + spec + '</div>' +
        '</div>' +
      '</article>'
    );
  }

  window.KK = window.KK || {};
  window.KK.CASES = CASES;
  window.KK.card = card;
})();

/* Paloma Studio — archive: filtering, view toggle, case drawer */
(function () {
  'use strict';

  var PROJECTS = [
    {
      id: 'casa-tejida', n: 1, title: 'Casa Tejida', cat: 'Textile', art: 'art-casa',
      client: 'Hotel Casa Tejida', place: 'Puerto Escondido, Oaxaca, Mexico', year: '2025',
      sub: 'Hotel textile programme, Puerto Escondido',
      scope: ['Room textile programme for 14 rooms', 'Curtains, bed throws and staff aprons', 'Dye recipes for the hotel laundry', 'Weaver credits and care sheets'],
      body: [
        'The hotel sits three streets from the water, and salt eats everything. We started with a wash test: nine cotton samples on the roof for four weeks. Two came back ruined, and the seven that survived became the palette.',
        'Each room has a different weft order on the same warp count, so the hotel can reorder one curtain in six weeks without matching a dye lot by eye. The aprons share the throw fringe bath, which keeps the kitchen and the rooms in one family of colour.'
      ],
      palette: [{ name: 'Cochineal on cotton', hex: '#a8455c' }, { name: 'Saffron stripe', hex: '#e8ba40' }, { name: 'Coyote plum', hex: '#321f42' }],
      note: 'Warp 12/2 cotton at 22 ends per inch. Cochineal at 12% on weight of fibre with an iron afterbath, rinsed twice.'
    },
    {
      id: 'marigold-ledger', n: 2, title: 'Marigold Ledger', cat: 'Editorial', art: 'art-marigold',
      client: 'Colectivo Cempasúchil', place: 'Oaxaca de Juárez, Mexico', year: '2025',
      sub: 'Annual report and sales ledger, Oaxaca',
      scope: ['96-page annual report', 'Sales ledger and price list', 'Cover stock and ink specification', 'Edition of 1,200'],
      body: [
        'A dye co-op of 34 families needed one document that could go to a bank and to a buyer in Tokyo. The numbers stay in a single column. The colour work gets its own gatefold: six dye baths photographed wet and dry, with the shade variance printed beside each one.',
        'The cover is a saffron flood with a plum foil rule. Inside, the ledger pages repeat a six-week grid, so the co-op can add harvests next year without redesigning anything.'
      ],
      palette: [{ name: 'Marigold', hex: '#e8ba40' }, { name: 'Foil plum', hex: '#21142b' }, { name: 'Paper', hex: '#f3eef8' }],
      note: 'Cover 300 gsm board, one hit of saffron, plum foil rule. Text 100 gsm uncoated, saddle-stitched in two signatures.'
    },
    {
      id: 'sala-corazon', n: 3, title: 'Sala Corazón', cat: 'Spatial', art: 'art-sala',
      client: 'Galería Sala Corazón', place: 'Mexico City, Mexico', year: '2024',
      sub: 'Curtain, seating and light, Mexico City',
      scope: ['Curtain and light system', 'Bench seating for 22', 'Wall palette and wayfinding', 'Installation drawings'],
      body: [
        'The gallery is one long room with a skylight that makes the west wall unreadable after four. We hung a fuchsia wool curtain across the light on two tracks, four panels, opened and closed by the staff through the day.',
        'The benches are pine stained a plum that matches the curtain\u2019s shadow rather than the curtain. Wayfinding is a single saffron mark at eye height, repeated at the three doors, so nobody needs a sign with an arrow.'
      ],
      palette: [{ name: 'Wool fuchsia', hex: '#c7395f' }, { name: 'Shadow plum', hex: '#21142b' }, { name: 'Saffron mark', hex: '#e8ba40' }],
      note: 'Curtain 380 gsm wool, four panels at 2.4 by 3.1 m, hand-pleated. Benches in pine, water-based stain, three coats.'
    },
    {
      id: 'ano-de-tinta', n: 4, title: 'Año de Tinta', cat: 'Editorial', art: 'art-ano',
      client: 'Imprenta Bruma', place: 'Mexico City, Mexico', year: '2024',
      sub: 'Identity and print system, Mexico City',
      scope: ['Wordmark and identity', 'Paper and ink system', 'Quote and order forms', 'Workshop signage'],
      body: [
        'A letterpress shop that had run since 1978 with no mark of its own. The wordmark is set from their own type case in 48 pt Bodoni, printed once and scanned at 1,200 dpi, so the edges keep the bite of the press.',
        'We wrote a paper sheet: three stocks, two inks, and the rule that nothing under 9 pt prints in saffron. The shop uses it for quotes, and reprints have dropped to almost none.'
      ],
      palette: [{ name: 'Press plum', hex: '#21142b' }, { name: 'Press saffron', hex: '#e8ba40' }, { name: 'Bruma lilac', hex: '#c6b3da' }],
      note: 'Wordmark printed on a Heidelberg windmill, scanned at 1,200 dpi, retouched only for dust.'
    },
    {
      id: 'manta-sonora', n: 5, title: 'Manta Sonora', cat: 'Textile', art: 'art-manta',
      client: 'Manta Sonora', place: 'Hermosillo, Sonora, Mexico', year: '2023',
      sub: 'Six-throw collection, Hermosillo',
      scope: ['Six-throw collection', 'Weaving specifications', 'Care and repair insert', 'Retail display'],
      body: [
        'Six throws, one loom, one warp. The shop wanted a collection it could sell singly and reorder by colour, so every throw shares the same 180 cm width and the same 12/2 cotton.',
        'The stripes come from the desert outside the shop: a dust lilac, a plum that reads almost black in the evening, and a saffron that appears in two of the six. The care insert carries a repair patch woven from the same warp and sewn to the corner.'
      ],
      palette: [{ name: 'Dust lilac', hex: '#c6b3da' }, { name: 'Evening plum', hex: '#21142b' }, { name: 'Desert saffron', hex: '#e8ba40' }],
      note: '180 by 130 cm, 12/2 cotton at 18 picks per inch, hand-tied fringe. Six colourways, 40 pieces each.'
    },
    {
      id: 'papel-de-luz', n: 6, title: 'Papel de Luz', cat: 'Editorial', art: 'art-papel',
      client: 'Museo del Papel', place: 'San Miguel de Allende, Mexico', year: '2023',
      sub: 'Exhibition catalogue, San Miguel de Allende',
      scope: ['Exhibition catalogue, 64 pages', 'Wall texts and labels', 'Lenticular cover', 'Spanish and English editions'],
      body: [
        'An exhibition about paper made from agricultural waste. The catalogue uses three stocks: bagasse for the essays, cotton rag for the plates, and a translucent sheet between sections that shows the type from the page behind.',
        'The whole book is set in one size, 9.5 pt, and the paper does the work. The cover shifts from lilac to plum as you tilt it, which was the cheapest way to say light without a photograph.'
      ],
      palette: [{ name: 'Bagasse', hex: '#f3eef8' }, { name: 'Rag lilac', hex: '#c6b3da' }, { name: 'Plate plum', hex: '#321f42' }],
      note: 'Three stocks, 9.5/13 pt. Lenticular cover 0.6 mm, 300 copies, sewn sections with an open spine.'
    },
    {
      id: 'alba-rooms', n: 7, title: 'Alba Rooms', cat: 'Spatial', art: 'art-alba',
      client: 'Hotel Alba', place: 'Mérida, Yucatán, Mexico', year: '2022',
      sub: 'Corridor colour study, Mérida',
      scope: ['Corridor colour study', 'Sun-shading and shutters', 'Room palette for 18 keys', 'Maintenance sheet'],
      body: [
        'Mérida light is flat at noon and orange at six. We painted the corridors a lilac that turns grey in shade and pink in the late sun, then put a saffron shutter at the end of each run so the eye has somewhere to land.',
        'Eighteen rooms, four palettes, one rule: nothing below 1.2 m gets a colour that shows a scuff. The maintenance sheet lists paint codes and the two walls that need repainting every third year.'
      ],
      palette: [{ name: 'Noon lilac', hex: '#ded4e8' }, { name: 'Late plum', hex: '#321f42' }, { name: 'Shutter saffron', hex: '#e8ba40' }],
      note: 'Lime wash on plaster, four coats. Shutters in cedar with saffron oil and brass hardware.'
    },
    {
      id: 'hilo-madre', n: 8, title: 'Hilo Madre', cat: 'Textile', art: 'art-hilo',
      client: 'Hilo Madre', place: 'Puebla, Mexico', year: '2022',
      sub: 'Identity and shop, Puebla',
      scope: ['Identity and label system', '240 yarn SKUs', 'Shop fittings in pine', 'Opening campaign'],
      body: [
        'A yarn shop with 240 colours and no way to find them. The label is built around a single dot printed in the yarn\u2019s dye lot, with the shade number large enough to read from a metre away.',
        'The fittings are pine boxes on a plum wall, one box per colour family. The opening cards show the same sleeve knitted in nine shade lots, because the shop\u2019s best argument is that the yarn is never quite the same twice.'
      ],
      palette: [{ name: 'Label lilac', hex: '#c6b3da' }, { name: 'Wall plum', hex: '#21142b' }, { name: 'Dye dot', hex: '#c7395f' }],
      note: 'Labels 60 by 25 mm on uncoated stock, dot printed in the dye lot. 240 SKUs and six pine fittings.'
    }
  ];

  var grid = document.getElementById('archive-grid');
  var pills = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var status = document.getElementById('filter-status');
  var emptyState = document.getElementById('empty-state');
  var viewButtons = Array.prototype.slice.call(document.querySelectorAll('[data-view]'));
  var drawer = document.getElementById('case-drawer');
  var panel = drawer ? drawer.querySelector('.case-drawer__panel') : null;
  var openCard = null;
  var currentIndex = 0;
  var activeFilter = 'all';

  var el = {
    count: document.getElementById('case-count'),
    art: document.getElementById('case-art-use'),
    cat: document.getElementById('case-cat'),
    title: document.getElementById('case-title'),
    sub: document.getElementById('case-sub'),
    client: document.getElementById('case-client'),
    place: document.getElementById('case-place'),
    year: document.getElementById('case-year'),
    scope: document.getElementById('case-scope'),
    body: document.getElementById('case-body'),
    palette: document.getElementById('case-palette'),
    note: document.getElementById('case-note'),
    next: document.getElementById('case-next')
  };

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------- filter ---------- */
  function cards() {
    return Array.prototype.slice.call(grid.querySelectorAll('.archive-card'));
  }

  function applyFilter(filter) {
    activeFilter = filter;
    var visible = 0;
    cards().forEach(function (card) {
      var show = filter === 'all' || card.getAttribute('data-cat') === filter;
      card.hidden = !show;
      if (show) {
        visible++;
        card.classList.remove('card-enter');
        void card.offsetWidth;
        card.classList.add('card-enter');
      }
    });
    pills.forEach(function (p) {
      p.setAttribute('aria-pressed', String(p.getAttribute('data-filter') === filter));
    });
    if (status) status.textContent = 'Showing ' + visible + ' of ' + PROJECTS.length;
    if (emptyState) emptyState.hidden = visible !== 0;
  }

  pills.forEach(function (p) {
    p.addEventListener('click', function () { applyFilter(p.getAttribute('data-filter')); });
  });

  /* ---------- view ---------- */
  viewButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var view = btn.getAttribute('data-view');
      grid.classList.toggle('is-list', view === 'list');
      viewButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
    });
  });

  /* ---------- drawer ---------- */
  function fill(project) {
    el.count.textContent = 'Case ' + pad(project.n) + ' / ' + pad(PROJECTS.length);
    if (el.art) el.art.setAttribute('href', '#' + project.art);
    el.cat.textContent = project.cat;
    el.title.textContent = project.title;
    el.sub.textContent = project.sub;
    el.client.textContent = project.client;
    el.place.textContent = project.place;
    el.year.textContent = project.year;
    el.scope.textContent = '';
    project.scope.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      el.scope.appendChild(li);
    });
    el.body.textContent = '';
    project.body.forEach(function (p) {
      var para = document.createElement('p');
      para.textContent = p;
      el.body.appendChild(para);
    });
    el.palette.textContent = '';
    project.palette.forEach(function (c) {
      var li = document.createElement('li');
      li.innerHTML = '<span class="chip" style="background:' + c.hex + '"></span>' +
        '<span class="nm"></span><span class="hx">' + c.hex.toUpperCase() + '</span>';
      li.querySelector('.nm').textContent = c.name;
      el.palette.appendChild(li);
    });
    el.note.textContent = project.note;
  }

  function focusables() {
    return Array.prototype.slice.call(
      panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (n) { return n.offsetParent !== null; });
  }

  function onKey(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeCase(true);
      return;
    }
    if (e.key !== 'Tab') return;
    var items = focusables();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === panel) {
      e.preventDefault();
      last.focus();
      return;
    }
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function openCase(id, opts) {
    opts = opts || {};
    var index = PROJECTS.findIndex(function (p) { return p.id === id; });
    if (index < 0) return;
    currentIndex = index;
    fill(PROJECTS[index]);
    if (drawer.hidden) {
      drawer.hidden = false;
      document.body.classList.add('case-open');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { drawer.classList.add('is-open'); });
      });
      document.addEventListener('keydown', onKey);
      if (panel) panel.focus({ preventScroll: true });
    } else if (panel) {
      panel.scrollTop = 0;
    }
    if (opts.hash !== false) {
      try { history.replaceState(null, '', '#' + PROJECTS[index].id); } catch (err) { /* file:// */ }
    }
  }

  function closeCase(restore) {
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open');
    document.body.classList.remove('case-open');
    document.removeEventListener('keydown', onKey);
    var done = function () { if (!drawer.classList.contains('is-open')) drawer.hidden = true; };
    if (panel) {
      var handler = function (e) {
        if (e.target === panel) {
          panel.removeEventListener('transitionend', handler);
          done();
        }
      };
      panel.addEventListener('transitionend', handler);
      setTimeout(done, 560);
    } else {
      done();
    }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (err) { /* file:// */ }
    if (restore && openCard) openCard.focus({ preventScroll: true });
  }

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.archive-card');
    if (!card) return;
    e.preventDefault();
    openCard = card;
    openCase(card.getAttribute('data-id'));
  });

  if (drawer) {
    drawer.querySelectorAll('[data-case-close]').forEach(function (b) {
      b.addEventListener('click', function () { closeCase(true); });
    });
    el.next.addEventListener('click', function () {
      var next = PROJECTS[(currentIndex + 1) % PROJECTS.length];
      openCase(next.id);
    });
  }

  window.addEventListener('hashchange', function () {
    var id = location.hash.replace('#', '');
    if (id && PROJECTS.some(function (p) { return p.id === id; })) openCase(id, { hash: false });
  });

  var initial = location.hash.replace('#', '');
  if (initial && PROJECTS.some(function (p) { return p.id === initial; })) {
    setTimeout(function () { openCase(initial, { hash: false }); }, 120);
  }

  applyFilter('all');
})();

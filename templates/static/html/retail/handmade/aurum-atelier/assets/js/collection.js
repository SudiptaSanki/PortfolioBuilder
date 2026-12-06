/* Aurum Atelier, archive page.
   Category filters, the spec drawer, and deep links via ?object=. */
(function () {
  'use strict';

  var OBJECTS = {
    'AA-014': {
      name: 'Lumen Ring',
      cat: 'Fine jewelry',
      year: '2025',
      art: 'obj-lumen-ring',
      materials: '18k rose gold, unheated sapphire',
      carats: 'Sapphire 1.24 ct, no heat treatment; gold 750',
      hallmark: "AA maker's mark, 750, Ellsworth assay, date letter f",
      dimensions: 'Band 2.4 × 1.8 mm; mount 7.2 mm high; size 52 (US 6)',
      weight: '4.8 g',
      edition: 'One of one',
      price: '€6,400',
      note: 'A rose-gold band raised at the shoulders so the sapphire sits low on the finger. The stone came from a parcel of six unheated stones bought in Ratnapura in 2023. This was the only one with no silk across the table.'
    },
    'AA-072': {
      name: 'Thorn Collar',
      cat: 'Fine jewelry',
      year: '2024',
      art: 'obj-thorn-collar',
      materials: '22k yellow gold, forged',
      carats: '916 fineness; gold 46.2 g',
      hallmark: 'AA, 916, Ellsworth assay, date letter e',
      dimensions: 'Inner circumference 400 mm; 38 thorns, each drawn from the collar',
      weight: '46.2 g',
      edition: 'One of one',
      price: '€14,800',
      note: 'Forty hours of forging, most of it spent drawing the thorns without letting the collar lose its curve. It sits on the collarbone rather than the neck, so it does not move when you turn your head.'
    },
    'AA-103': {
      name: 'Halo Signet',
      cat: 'Fine jewelry',
      year: '2023',
      art: 'obj-halo-signet',
      materials: '18k yellow gold, carnelian intaglio',
      carats: 'Gold 750; carnelian 14 × 12 mm, engraved by hand',
      hallmark: 'AA, 750, Ellsworth assay, date letter d',
      dimensions: 'Face 14 × 12 mm; band 3.2 mm; size 58',
      weight: '18.6 g',
      edition: 'One of one',
      price: '€5,200',
      note: 'The intaglio is cut in reverse so the letter reads correctly in sealing wax. It has been used twice for wax and once, quietly, at a wedding register.'
    },
    'AA-118': {
      name: 'Seed Climbers',
      cat: 'Fine jewelry',
      year: '2025',
      art: 'obj-seed-climbers',
      materials: '18k yellow gold, brilliant-cut diamonds',
      carats: 'Diamonds 0.48 ct total, G colour, VS clarity; gold 750',
      hallmark: 'AA, 750, Ellsworth assay, date letter f',
      dimensions: 'Length 22 mm; four stones each; wire 0.8 mm',
      weight: '3.1 g the pair',
      edition: 'Edition of 6',
      price: '€3,850',
      note: 'They climb the ear without a backing. The wire is work-hardened so it holds its own tension. If it loosens, bring them back and we will re-set the curve rather than replace the piece.'
    },
    'AA-031': {
      name: 'Bough Cuff',
      cat: 'Fine jewelry',
      year: '2022',
      art: 'obj-bough-cuff',
      materials: '22k yellow gold, hammered',
      carats: '916 fineness; gold 28.4 g',
      hallmark: 'AA, 916, Ellsworth assay, date letter c',
      dimensions: 'Opening 34 mm; band 9.5 mm wide; oval 61 × 54 mm',
      weight: '28.4 g',
      edition: 'One of one',
      price: '€9,600',
      note: 'Forged from a single ingot and left with the hammer marks from raising it. The inside is polished, so it slides over the wrist and then stays where it is put.'
    },
    'AA-207': {
      name: 'Cyma Handle',
      cat: 'Architectural hardware',
      year: '2024',
      art: 'obj-cyma-handle',
      materials: 'Cast silicon bronze, unlacquered',
      carats: 'Bronze; no gold',
      hallmark: "AA maker's mark stamped on the reverse plate",
      dimensions: '320 mm centre to centre; projection 62 mm; plate 42 mm wide',
      weight: '1.1 kg',
      edition: 'Edition of 20',
      price: '€980',
      note: 'The profile is drawn from a cyma moulding in the stair hall of a house on Weavers Row. It is left unlacquered so the bronze darkens where hands land, and stays bright where they do not.'
    },
    'AA-212': {
      name: 'Quarto Hinge',
      cat: 'Architectural hardware',
      year: '2023',
      art: 'obj-quarto-hinge',
      materials: 'Blackened bronze, stainless pin',
      carats: 'Bronze with a hot-wax patina',
      hallmark: 'AA stamped on the leaf edge',
      dimensions: '140 × 90 mm leaf; 4 mm thick; 180° swing',
      weight: '780 g per pair',
      edition: 'Edition of 30 pairs',
      price: '€1,240',
      note: 'Made for a pair of oak doors that had already outlived two sets of brass hinges. The pin is stainless so it can be driven out and the leaf re-hung without touching the patina.'
    },
    'AA-219': {
      name: 'Ridge Pull',
      cat: 'Architectural hardware',
      year: '2025',
      art: 'obj-ridge-pull',
      materials: 'Patinated bronze',
      carats: 'Bronze; no gold',
      hallmark: 'AA stamped under the top cap',
      dimensions: '240 mm on centre; projection 48 mm; bar 28 mm square',
      weight: '640 g',
      edition: 'Open edition',
      price: '€740',
      note: 'The ridges are cut 4 mm apart, which is the width of the chisel we use for them. The patina is sealed with wax rather than lacquer, so it can be refreshed with a cloth.'
    },
    'AA-226': {
      name: 'Rosehead Nails',
      cat: 'Architectural hardware',
      year: '2022',
      art: 'obj-rosehead-nails',
      materials: 'Cast bronze',
      carats: 'Bronze; no gold',
      hallmark: 'None; cast in lots of 24',
      dimensions: 'Head 14 mm; shank 3.2 mm square, 55 mm long',
      weight: '210 g per set of 24',
      edition: 'Open edition',
      price: '€180 per set',
      note: 'For fixing oak without a visible screw. Each head is filed by hand, so no two sit in the wood quite the same way.'
    },
    'AA-301': {
      name: 'Cinder Vessel No. 4',
      cat: 'Vessels',
      year: '2024',
      art: 'obj-cinder-vessel',
      materials: 'Raku bronze with a gold wash',
      carats: 'Gold wash 0.4 g; bronze body',
      hallmark: 'AA and the edition number under the foot',
      dimensions: '240 mm wide; 210 mm high; mouth 46 mm',
      weight: '1.8 kg',
      edition: 'Edition of 9',
      price: '€3,400',
      note: 'Cast in a sand mould, then smoked. The gold wash sits in the hammered hollows and wears first at the rim, which is the part people touch.'
    },
    'AA-306': {
      name: 'Well Bowl',
      cat: 'Vessels',
      year: '2023',
      art: 'obj-well-bowl',
      materials: 'Sterling silver, raised by hand',
      carats: '925 fineness; silver 720 g',
      hallmark: 'AA, 925, Ellsworth assay, date letter d',
      dimensions: '300 mm diameter; 70 mm deep; rim 2 mm',
      weight: '720 g',
      edition: 'One of one',
      price: '€4,100',
      note: 'Raised from a one-millimetre sheet over fourteen hours. Filled with water, the rim reads as a single line. That was the whole reason for making it.'
    },
    'AA-312': {
      name: 'Ash Cellar',
      cat: 'Vessels',
      year: '2025',
      art: 'obj-ash-cellar',
      materials: 'Cast bronze, vitreous enamel interior',
      carats: 'Bronze; enamel in lilac, four coats',
      hallmark: 'AA, with a B for bronze in place of the fineness',
      dimensions: '96 mm high; 84 mm wide; lid 44 mm',
      weight: '480 g',
      edition: 'Edition of 24',
      price: '€620',
      note: 'The lilac enamel is mixed to the same recipe as the box lining. Each coat is fired at 780 °C before the next goes on, which is why the colour holds.'
    }
  };

  var grid = document.querySelector('[data-archive-grid]');
  var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll('[data-object]')) : [];
  var countEls = document.querySelectorAll('[data-count]');
  var live = document.querySelector('[data-count-live]');
  var pills = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));

  /* ---------- filtering ---------- */
  function applyFilter(cat) {
    var shown = 0;
    cards.forEach(function (card, i) {
      var match = cat === 'all' || card.getAttribute('data-category') === cat;
      card.classList.remove('is-entering');
      if (match) {
        shown += 1;
        card.classList.remove('is-hidden');
        void card.offsetWidth;
        card.style.animationDelay = (Math.min(i, 8) * 35) + 'ms';
        card.classList.add('is-entering');
        window.setTimeout(function () { card.classList.remove('is-entering'); }, 520 + i * 35);
      } else {
        card.classList.add('is-hidden');
      }
    });
    countEls.forEach(function (el) { el.textContent = shown; });
    if (live) {
      var label = cat === 'all' ? '' : ', ' + cat;
      live.textContent = 'of 12 objects shown' + label;
    }
  }

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.setAttribute('aria-pressed', String(p === pill)); });
      applyFilter(pill.getAttribute('data-filter'));
      var bar = document.querySelector('.archive-bar');
      if (bar && bar.getBoundingClientRect().top < 0) {
        bar.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    });
  });

  /* ---------- the spec drawer ---------- */
  var drawer = document.querySelector('[data-spec-drawer]');
  if (!drawer) return;

  var elNo = drawer.querySelector('[data-spec-no]');
  var elTitle = drawer.querySelector('[data-spec-title]');
  var elCat = drawer.querySelector('[data-spec-cat]');
  var elMeta = drawer.querySelector('[data-spec-meta]');
  var elNote = drawer.querySelector('[data-spec-note]');
  var elArt = drawer.querySelector('[data-spec-art]');
  var elTable = drawer.querySelector('[data-spec-table]');
  var elEnquire = drawer.querySelector('[data-spec-enquire]');
  var elFootNo = drawer.querySelector('[data-spec-foot]');
  var closeBtn = drawer.querySelector('[data-spec-close]');
  var opener = null;
  var lastId = null;
  var isOpen = false;
  var closing = false;

  function specRows(o) {
    return [
      ['Materials', o.materials],
      ['Carats and fineness', o.carats],
      ['Hallmark', o.hallmark],
      ['Dimensions', o.dimensions],
      ['Weight', o.weight],
      ['Edition', o.edition],
      ['Price', o.price]
    ];
  }

  function fill(id) {
    var o = OBJECTS[id];
    if (!o) return;
    lastId = id;
    elNo.textContent = 'Archive no. ' + id;
    elTitle.textContent = o.name;
    elCat.textContent = o.cat;
    elMeta.textContent = o.cat + ' · ' + o.year;
    elNote.textContent = o.note;
    elArt.setAttribute('href', '#' + o.art);
    elEnquire.setAttribute('href', 'contact.html?piece=' + encodeURIComponent(id));
    if (elFootNo) elFootNo.textContent = 'Archive entry ' + id.replace('AA-', '');
    elTable.innerHTML = specRows(o).map(function (row) {
      return '<dt>' + row[0] + '</dt><dd>' + row[1] + '</dd>';
    }).join('');
  }

  function open(id, trigger) {
    if (!OBJECTS[id]) return;
    fill(id);
    opener = trigger || document.activeElement;
    if (!isOpen) {
      drawer.showModal();
      isOpen = true;
      document.body.classList.add('drawer-open');
      window.requestAnimationFrame(function () {
        var f = drawer.querySelector('h2');
        if (f) f.setAttribute('tabindex', '-1'), f.focus({ preventScroll: true });
      });
    }
    try {
      history.pushState({ object: id }, '', '?object=' + id);
    } catch (e) { /* file:// or restricted history */ }
  }

  function close(returnFocus) {
    if (!isOpen || closing) return;
    closing = true;
    drawer.classList.add('is-closing');
    window.setTimeout(function () {
      drawer.classList.remove('is-closing');
      drawer.close();
      isOpen = false;
      closing = false;
      document.body.classList.remove('drawer-open');
      if (returnFocus !== false && opener && opener.focus) opener.focus({ preventScroll: true });
      lastId = null;
      try {
        if (location.search.indexOf('object=') !== -1) history.replaceState({}, '', location.pathname);
      } catch (e) { /* ignore */ }
    }, 240);
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      open(card.getAttribute('data-object'), card);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', function () { close(true); });

  /* keep Tab inside the drawer: showModal makes the page inert, this makes
     the keyboard cycle too, so the last control wraps to the first. */
  drawer.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = Array.prototype.slice.call(
      drawer.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0];
    var last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  drawer.addEventListener('click', function (e) {
    if (e.target === drawer) close(true);
  });
  drawer.addEventListener('cancel', function (e) {
    e.preventDefault();
    close(true);
  });
  window.addEventListener('popstate', function () {
    var id = new URLSearchParams(location.search).get('object');
    if (id && OBJECTS[id]) {
      if (isOpen) fill(id);
      else open(id, null);
    } else if (isOpen) {
      close(false);
    }
  });

  /* deep link on load */
  var startId = new URLSearchParams(location.search).get('object');
  if (startId && OBJECTS[startId]) {
    var trigger = grid.querySelector('[data-object="' + startId + '"]');
    window.setTimeout(function () {
      if (trigger && trigger.classList.contains('is-hidden')) {
        pills.forEach(function (p) { p.setAttribute('aria-pressed', String(p.getAttribute('data-filter') === 'all')); });
        applyFilter('all');
      }
      open(startId, trigger);
    }, 220);
  }
})();

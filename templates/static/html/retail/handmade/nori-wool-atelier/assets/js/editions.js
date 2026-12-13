/* Nori & Co. — editions
   Filters, two sliders, pagination, skeleton, empty state,
   and a detail sheet that becomes a bottom sheet on phones. */
(function () {
  'use strict';

  var catalog = {
    snowman:  { ref: 'NW—01', name: 'Felted Snowman', price: 1480, hours: 41, size: '31 cm', fibre: 'Corriedale', dye: 'Undyed', ed: '40', badge: 'Edition of 40',
      desc: 'A wire armature wrapped in carded Corriedale, needled from the inside out until the surface holds a fingerprint. The carrot is turned from birch and waxed; the scarf is knitted on 2.5 mm needles from our own dyed lambswool. Three felt buttons, stitched with linen thread. Each one is numbered on the back of the tag.' },
    gift:     { ref: 'NW—02', name: 'Ribbon Gift Box', price: 890, hours: 6, size: '18 cm', fibre: 'Merino felt', dye: 'Cochineal', ed: '60', badge: 'Edition of 60',
      desc: 'A hollow felted parcel that opens on a small brass hinge. Ribbon and bow are cut from the same bolt and stitched, never glued, so the box can be refilled every winter. The tag is letterpressed in the studio and tied with waxed linen.' },
    pine:     { ref: 'NW—03', name: 'Pine Ornament', price: 420, hours: 9, size: '23 cm', fibre: 'Merino', dye: 'Spruce tip & iron', ed: 'Open', badge: 'Open edition',
      desc: 'Felted pine, dyed in a bath of spruce tips and iron water, so no two greens match. Each needle is cut with small scissors and needled back into the surface. Hung from a linen loop with a hand-stamped tag.' },
    stocking: { ref: 'NW—04', name: 'Knit Stocking', price: 1150, hours: 26, size: '54 cm', fibre: 'Lambswool', dye: 'Madder', ed: '25', badge: 'Edition of 25',
      desc: 'Knitted in the round on 3 mm needles, washed and brushed until the stitches bloom. The heel is a different dye lot on purpose: it wears first, so it is the part we mend. Cuff in undyed wool, toe finished by hand.' },
    holly:    { ref: 'NW—05', name: 'Holly Sprig', price: 380, hours: 5, size: '14 cm', fibre: 'Merino', dye: 'Weld & indigo', ed: 'Open', badge: 'Open edition',
      desc: 'Three leaves felted flat, veined with a single pass of the needle, and three berries rolled between the palms. Sold singly; most people take five and wire them into a garland themselves.' },
    mushroom: { ref: 'NW—06', name: 'Toadstool', price: 540, hours: 8, size: '17 cm', fibre: 'Corriedale', dye: 'Madder & cochineal', ed: 'Open', badge: 'Open edition',
      desc: 'A cap of madder red over an undyed stem, spotted with undyed wool. The gills are cut with a scalpel after felting, which is the only sharp thing in the studio. Sits on a desk or hangs from a loop.' },
    star:     { ref: 'NW—07', name: 'Star Lantern', price: 460, hours: 7, size: '19 cm', fibre: 'Merino', dye: 'Weld', ed: 'Open', badge: 'Open edition',
      desc: 'A five-point star felted over a brass frame, with a star cut clean through the middle so a candle shows behind it. Gold foil thread runs the outer edge. Hang it in a window; the wool glows amber from behind.' },
    bell:     { ref: 'NW—08', name: 'Bell Garland', price: 620, hours: 11, size: '1.2 m', fibre: 'Merino', dye: 'Cochineal & undyed', ed: '45', badge: 'Edition of 45',
      desc: 'Five felted bells on a waxed linen cord: two undyed, two cochineal, one gold. Each bell has a wool clapper and a rolled rim. The cord has a loop at each end for a nail.' },
    reindeer: { ref: 'NW—09', name: 'Reindeer Head', price: 780, hours: 16, size: '24 cm', fibre: 'Corriedale', dye: 'Undyed & walnut', ed: '30', badge: 'Edition of 30',
      desc: 'A wall piece, felted firm so the muzzle keeps its shape. Antlers are wound from birch root and bound with linen; the nose is the only red on it. Comes with a brass hook and a nail.' },
    mitten:   { ref: 'NW—10', name: 'Mitten Pair', price: 430, hours: 6, size: '24 cm', fibre: 'Lambswool', dye: 'Madder', ed: 'Open', badge: 'Open edition',
      desc: 'Two small mittens, felted and then fulled in warm water until they shrink to size. Cuffs are knitted and stitched on. Hung as a pair on a linen thread, or worn by a very small person.' },
    wreath:   { ref: 'NW—11', name: 'Fir Wreath', price: 740, hours: 12, size: '34 cm', fibre: 'Corriedale', dye: 'Spruce tip', ed: 'Open', badge: 'Open edition',
      desc: 'Fifty-one needle-felted fir tufts wired onto a willow ring, with gold and cochineal berries and a stitched bow at the base. For a door that faces the weather; the wool takes snow without spoiling.' },
    candy:    { ref: 'NW—12', name: 'Candy Cane', price: 320, hours: 4, size: '22 cm', fibre: 'Merino', dye: 'Cochineal', ed: 'Open', badge: 'Open edition',
      desc: 'Felted over a wooden dowel so the hook holds, then striped by needling undyed wool into the red. The stripes are deliberately uneven; a machine would have made them straight.' },
    globe:    { ref: 'NW—13', name: 'Snow Globe', price: 980, hours: 18, size: '21 cm', fibre: 'Merino', dye: 'Spruce tip', ed: '20', badge: 'Edition of 20',
      desc: 'A felted pine and a dusting of wool snow under a glass dome, on a turned spruce base. Shake it and the fibres lift and settle slowly, the way real wool dust does. Not a toy; keep it out of small hands.' },
    arch:     { ref: 'NW—14', name: 'Candle Arch', price: 1240, hours: 22, size: '42 cm', fibre: 'Corriedale', dye: 'Spruce tip & madder', ed: '15', badge: 'Edition of 15',
      desc: 'An arch felted over a bent willow form, with three candle cups turned from birch. Candles are real, beeswax, and burn for about four hours. Never leave it lit alone.' },
    pom:      { ref: 'NW—15', name: 'Pom Garland', price: 560, hours: 10, size: '1.6 m', fibre: 'Lambswool', dye: 'Mixed baths', ed: 'Open', badge: 'Open edition',
      desc: 'Eleven pom-poms rolled by hand in undyed, madder, cochineal and spruce-tip wool, threaded on a linen cord with a knot between each. The colours are what was in the dyepot that week.' },
    bird:     { ref: 'NW—16', name: 'Bird Bauble', price: 650, hours: 9, size: '15 cm', fibre: 'Merino', dye: 'Undyed & weld', ed: 'Open', badge: 'Open edition',
      desc: 'A small round bird with a brass beak and a cochineal scarf, felted solid so it keeps its belly. The wing is stitched with a single running line. Hangs from a linen loop.' }
  };

  var grid = document.getElementById('grid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.ed-card'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('#chips .chip'));
  var priceRange = document.getElementById('priceRange');
  var hoursRange = document.getElementById('hoursRange');
  var priceOut = document.getElementById('priceOut');
  var hoursOut = document.getElementById('hoursOut');
  var countShown = document.getElementById('countShown');
  var pagerInfo = document.getElementById('pagerInfo');
  var pageNums = document.getElementById('pageNums');
  var pagerNav = document.getElementById('pagerNav');
  var empty = document.getElementById('empty');
  var skeleton = document.getElementById('skeleton');

  var PER = 8;
  var state = { cat: 'all', price: 1500, hours: 0, page: 1 };
  var filtered = cards.slice();

  function kr(n) { return n.toLocaleString('nb-NO').replace(/\u00a0/g, ' ') + ' kr'; }

  function fillTrack(el) {
    var pct = ((el.value - el.min) / (el.max - el.min)) * 100;
    el.style.setProperty('--fill', pct + '%');
  }

  function buildSkeleton() {
    var html = '';
    for (var i = 0; i < PER; i++) {
      html += '<div class="sk"><div class="sk__stage"></div><div class="sk__lines"><span class="sk__l"></span><span class="sk__l"></span><span class="sk__l"></span></div></div>';
    }
    skeleton.innerHTML = html;
  }

  function render(animate) {
    filtered = cards.filter(function (c) {
      var cat = state.cat === 'all' || c.dataset.cat === state.cat;
      var price = Number(c.dataset.price) <= state.price;
      var hours = Number(c.dataset.hours) >= state.hours;
      return cat && price && hours;
    });

    var pages = Math.max(1, Math.ceil(filtered.length / PER));
    if (state.page > pages) state.page = pages;

    var start = (state.page - 1) * PER;
    var visible = filtered.slice(start, start + PER);

    cards.forEach(function (c) { c.classList.add('is-hidden'); });
    visible.forEach(function (c) {
      c.classList.remove('is-hidden');
      if (animate) {
        c.style.animation = 'none';
        void c.offsetWidth;
        c.style.animation = '';
        c.style.animationDelay = (visible.indexOf(c) * 40) + 'ms';
      }
    });

    countShown.textContent = filtered.length;
    empty.classList.toggle('is-on', filtered.length === 0);
    pagerInfo.textContent = filtered.length
      ? 'Showing ' + (start + 1) + '–' + Math.min(start + PER, filtered.length) + ' of ' + filtered.length
      : 'Nothing to show';

    // page buttons
    pageNums.innerHTML = '';
    for (var p = 1; p <= pages; p++) {
      var b = document.createElement('button');
      b.className = 'pager__btn';
      b.type = 'button';
      b.textContent = String(p);
      b.dataset.page = String(p);
      if (p === state.page) b.setAttribute('aria-current', 'true');
      if (pages === 1) b.style.display = 'none';
      pageNums.appendChild(b);
    }
    var prev = pagerNav.querySelector('[data-page="prev"]');
    var next = pagerNav.querySelector('[data-page="next"]');
    prev.disabled = state.page <= 1;
    next.disabled = state.page >= pages || filtered.length === 0;
  }

  function apply(animate) {
    skeleton.classList.add('is-on');
    grid.style.opacity = '0';
    render(false);
    setTimeout(function () {
      skeleton.classList.remove('is-on');
      grid.style.opacity = '';
      render(animate !== false);
    }, 420);
  }

  /* chips */
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('is-on'); c.setAttribute('aria-pressed', 'false'); });
      chip.classList.add('is-on');
      chip.setAttribute('aria-pressed', 'true');
      state.cat = chip.dataset.cat;
      state.page = 1;
      apply();
    });
  });

  /* sliders */
  priceRange.addEventListener('input', function () {
    state.price = Number(priceRange.value);
    priceOut.textContent = state.price >= 1500 ? 'No limit' : kr(state.price);
    fillTrack(priceRange);
    state.page = 1;
    render(true);
  });
  hoursRange.addEventListener('input', function () {
    state.hours = Number(hoursRange.value);
    hoursOut.textContent = state.hours ? state.hours + ' h' : 'Any';
    fillTrack(hoursRange);
    state.page = 1;
    render(true);
  });
  [priceRange, hoursRange].forEach(fillTrack);

  /* reset */
  function reset() {
    state.cat = 'all'; state.price = 1500; state.hours = 0; state.page = 1;
    chips.forEach(function (c) {
      var on = c.dataset.cat === 'all';
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    priceRange.value = 1500; hoursRange.value = 0;
    priceOut.textContent = 'No limit'; hoursOut.textContent = 'Any';
    [priceRange, hoursRange].forEach(fillTrack);
    apply();
    if (window.noriToast) window.noriToast('Shelf restored', 'All sixteen pieces are back on the table.', 'info');
  }
  document.getElementById('resetFilters').addEventListener('click', reset);
  document.getElementById('emptyReset').addEventListener('click', reset);

  /* pagination */
  pagerNav.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-page]');
    if (!b || b.disabled) return;
    var v = b.dataset.page;
    var pages = Math.max(1, Math.ceil(filtered.length / PER));
    if (v === 'prev') state.page = Math.max(1, state.page - 1);
    else if (v === 'next') state.page = Math.min(pages, state.page + 1);
    else state.page = Number(v);
    render(true);
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- the sheet ---------- */
  var sheet = document.getElementById('sheet');
  var sheetArt = document.getElementById('sheetArt');
  var lastOpener = null;
  var currentId = null;

  function openSheet(id, opener) {
    var d = catalog[id];
    var card = grid.querySelector('.ed-card[data-id="' + id + '"]');
    if (!d || !card) return;
    lastOpener = opener || card.querySelector('[data-open]');
    currentId = id;

    var svg = card.querySelector('.ed-card__stage svg').cloneNode(true);
    var pin = card.querySelector('.ed-card__pin');
    sheetArt.innerHTML = '';
    if (pin) {
      var p = document.createElement('span');
      p.className = 'ed-card__pin';
      p.textContent = pin.textContent;
      sheetArt.appendChild(p);
    }
    sheetArt.appendChild(svg);

    document.getElementById('sheetRef').textContent = d.ref;
    document.getElementById('sheetTitle').textContent = d.name;
    document.getElementById('sheetDesc').textContent = d.desc;
    document.getElementById('sheetBadge').textContent = d.badge;
    document.getElementById('sheetFibre').textContent = d.fibre;
    document.getElementById('sheetSize').textContent = d.size;
    document.getElementById('sheetHours').textContent = d.hours + ' h';
    document.getElementById('sheetEd').textContent = d.ed;
    document.getElementById('sheetDye').textContent = d.dye;
    document.getElementById('sheetPrice').innerHTML = kr(d.price) + '<small>Incl. 25% VAT</small>';
    var add = document.getElementById('sheetAdd');
    add.disabled = false;
    add.innerHTML = 'Add to dispatch list <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>';

    sheet.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(function () { sheet.classList.add('is-open'); });
    setTimeout(function () {
      var c = sheet.querySelector('.sheet__close');
      if (c) c.focus({ preventScroll: true });
    }, 60);
  }

  function closeSheet() {
    if (sheet.hidden) return;
    sheet.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(function () { sheet.hidden = true; }, 320);
    if (lastOpener) lastOpener.focus({ preventScroll: true });
  }

  grid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]');
    if (!b) return;
    openSheet(b.dataset.open, b);
  });

  sheet.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { closeSheet(); return; }
    if (!e.target.closest('#sheetAdd')) return;
    var d = catalog[currentId];
    if (!d) return;
    window.noriToast('Added to the dispatch list', d.name + ' · ' + kr(d.price) + '. The list is held until 20 December.', 'check');
    var add = document.getElementById('sheetAdd');
    add.innerHTML = 'On the list <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3.4 3.4L13 4.6"/></svg>';
    add.disabled = true;
  });

  document.addEventListener('keydown', function (e) {
    if (sheet.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeSheet(); }
    if (e.key === 'Tab') {
      var f = sheet.querySelectorAll('button:not([disabled]), a[href]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* deep link, e.g. editions.html#snowman */
  function fromHash() {
    var id = (location.hash || '').replace('#', '');
    if (id && catalog[id]) {
      setTimeout(function () { openSheet(id, grid.querySelector('.ed-card[data-id="' + id + '"] [data-open]')); }, 180);
    }
  }
  window.addEventListener('hashchange', fromHash);

  buildSkeleton();
  priceOut.textContent = 'No limit';
  hoursOut.textContent = 'Any';
  render(false);
  fromHash();
})();

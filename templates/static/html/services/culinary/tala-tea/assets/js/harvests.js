/* Tala Tea — the shelf: chips, two sliders, plates, sheet, pager, skeleton. */
(function () {
  'use strict';

  var data = (window.TALA && window.TALA.harvests) || [];
  var grid = document.getElementById('grid');
  if (!grid || !data.length) return;

  var empty = document.getElementById('empty');
  var pager = document.getElementById('pager');
  var resultLine = document.getElementById('resultLine');
  var resultNote = document.getElementById('resultNote');
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-chip]'));
  var tempRange = document.getElementById('tempRange');
  var elevRange = document.getElementById('elevRange');
  var tempVal = document.getElementById('tempVal');
  var elevVal = document.getElementById('elevVal');
  var resetBtn = document.getElementById('filtersReset');
  var emptyReset = document.getElementById('emptyReset');
  var sheet = document.getElementById('sheet');
  var PAGE = 6;

  var state = { season: 'all', temp: 100, elev: 0, page: 1 };
  var seq = 0;
  var debounce = 0;

  var seasonLabel = {
    first: 'First flush',
    roast: 'Winter roast',
    aged: 'Aged oolong',
    smoke: 'Smoked pine'
  };

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function filtered() {
    return data.filter(function (t) {
      if (state.season !== 'all' && t.season !== state.season) return false;
      if (t.temp > state.temp) return false;
      if (t.elevation < state.elev) return false;
      return true;
    });
  }

  function cupArt(liquor) {
    return '<svg viewBox="0 0 200 200" aria-hidden="true">' +
      '<ellipse cx="100" cy="172" rx="52" ry="8" fill="#14261C" opacity="0.09"/>' +
      '<path d="M47 78c3 46 23 70 53 70s50-24 53-70Z" fill="#F7FAF3" stroke="#BCCBB6" stroke-width="1.6"/>' +
      '<ellipse cx="100" cy="78" rx="53" ry="15" fill="#E9F0E2" stroke="#BCCBB6" stroke-width="1.6"/>' +
      '<ellipse cx="100" cy="79" rx="43" ry="11" fill="' + liquor + '"/>' +
      '<ellipse cx="83" cy="76" rx="12" ry="3.4" fill="#FFFFFF" opacity="0.34"/>' +
      '<path d="M74 168c8 6 44 6 52 0" fill="none" stroke="#BCCBB6" stroke-width="1.3"/>' +
      '<g fill="none" stroke="#9DB39B" stroke-width="1.5" stroke-linecap="round" opacity="0.55">' +
      '<path d="M86 58c-5-7 5-11 0-18"/><path d="M104 54c-5-8 5-12 0-19"/>' +
      '</g></svg>';
  }

  function card(t, i) {
    var n = data.indexOf(t) + 1;
    return '<article class="plate-card" style="--liquor:' + t.liquor + '">' +
      '<span class="plate-card__halftone" aria-hidden="true"></span>' +
      '<div class="plate-card__top"><span class="plate-card__no">No. ' + pad(n) + '</span>' +
      '<span class="plate-card__season">' + seasonLabel[t.season] + '</span></div>' +
      '<div class="plate-card__art">' + cupArt(t.liquor) + '</div>' +
      '<h3>' + t.name + '</h3>' +
      '<p class="plate-card__origin">' + t.origin + ' · ' + t.elevation.toLocaleString('en-GB') + ' m</p>' +
      '<p class="plate-card__note">' + t.notes.aroma + '</p>' +
      '<div class="plate-card__specs"><span><b>' + t.temp + ' °C</b> water</span><span><b>' + t.time + '</b> steep</span><span class="plate-card__price">' + t.price + ' kr</span></div>' +
      '<button class="plate-card__open" type="button" data-open="' + t.id + '" aria-label="Tasting notes for ' + t.name + '"><span>Tasting notes</span></button>' +
      '</article>';
  }

  function skeletons(n) {
    var out = '';
    for (var i = 0; i < n; i++) {
      out += '<div class="skel" aria-hidden="true">' +
        '<div class="skel__bar skel__bar--top"></div>' +
        '<div class="skel__bar skel__bar--art"></div>' +
        '<div class="skel__bar skel__bar--title"></div>' +
        '<div class="skel__bar skel__bar--line"></div>' +
        '<div class="skel__bar skel__bar--foot"></div></div>';
    }
    return out;
  }

  function paintPager(pages) {
    if (!pages) { pager.innerHTML = ''; return; }
    var out = '<span class="pager__count">Page ' + state.page + ' of ' + pages + '</span><div class="pager__btns">';
    out += '<button class="pager__btn" type="button" data-page="' + (state.page - 1) + '" aria-label="Previous page"' + (state.page === 1 ? ' disabled' : '') + '>' +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    for (var p = 1; p <= pages; p++) {
      out += '<button class="pager__btn" type="button" data-page="' + p + '"' + (p === state.page ? ' aria-current="page"' : '') + ' aria-label="Page ' + p + '">' + p + '</button>';
    }
    out += '<button class="pager__btn" type="button" data-page="' + (state.page + 1) + '" aria-label="Next page"' + (state.page === pages ? ' disabled' : '') + '>' +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    out += '</div>';
    pager.innerHTML = out;
  }

  function paint() {
    var list = filtered();
    var pages = Math.ceil(list.length / PAGE);
    if (state.page > pages) state.page = Math.max(1, pages);
    var start = (state.page - 1) * PAGE;
    var slice = list.slice(start, start + PAGE);

    grid.innerHTML = slice.map(card).join('');
    grid.setAttribute('aria-busy', 'false');
    empty.classList.toggle('is-on', list.length === 0);
    pager.hidden = list.length === 0;

    if (list.length === 0) {
      resultLine.innerHTML = 'No harvests match';
      resultNote.textContent = 'Try a higher water temperature or a lower elevation';
      paintPager(0);
      return;
    }

    resultLine.innerHTML = 'Showing <b>' + (start + 1) + '–' + Math.min(start + PAGE, list.length) + '</b> of <b>' + list.length + '</b>';
    resultNote.textContent = state.season === 'all' && state.temp === 100 && state.elev === 0
      ? 'In shelf order, not by score'
      : 'Filtered from ' + data.length + ' harvests';
    paintPager(pages);
  }

  function schedule(withSkeleton) {
    seq++;
    var mine = seq;
    clearTimeout(debounce);
    if (!withSkeleton) { paint(); return; }
    grid.setAttribute('aria-busy', 'true');
    grid.innerHTML = skeletons(6);
    empty.classList.remove('is-on');
    pager.hidden = true;
    resultLine.textContent = 'Reading the shelf…';
    debounce = setTimeout(function () {
      if (mine === seq) paint();
    }, 420);
  }

  function setSeason(key) {
    state.season = key;
    state.page = 1;
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-chip') === key ? 'true' : 'false'); });
    schedule(true);
  }

  function setRanges() {
    state.temp = parseInt(tempRange.value, 10);
    state.elev = parseInt(elevRange.value, 10);
    tempVal.textContent = state.temp + ' °C';
    elevVal.textContent = state.elev.toLocaleString('en-GB') + ' m';
  }

  function resetAll() {
    tempRange.value = '100';
    elevRange.value = '0';
    setRanges();
    state.page = 1;
    setSeason('all');
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () { setSeason(c.getAttribute('data-chip')); });
  });

  [tempRange, elevRange].forEach(function (r) {
    r.addEventListener('input', function () {
      setRanges();
      state.page = 1;
      clearTimeout(debounce);
      debounce = setTimeout(function () { schedule(true); }, 260);
    });
    r.addEventListener('change', function () {
      setRanges();
      state.page = 1;
      schedule(true);
    });
  });

  resetBtn.addEventListener('click', resetAll);
  emptyReset.addEventListener('click', resetAll);

  pager.addEventListener('click', function (e) {
    var b = e.target.closest('[data-page]');
    if (!b || b.disabled) return;
    var p = parseInt(b.getAttribute('data-page'), 10);
    if (!p || p === state.page) return;
    state.page = p;
    paint();
    var top = grid.getBoundingClientRect().top + window.pageYOffset - 110;
    window.scrollTo({ top: top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  /* counts on the chips */
  (function counts() {
    var all = document.querySelector('[data-count="all"]');
    if (all) all.textContent = data.length;
    ['first', 'roast', 'aged', 'smoke'].forEach(function (k) {
      var el = document.querySelector('[data-count="' + k + '"]');
      if (el) el.textContent = data.filter(function (t) { return t.season === k; }).length;
    });
    var shelf = document.getElementById('shelfCount');
    if (shelf) shelf.textContent = data.length + ' harvests · 4 seasons · prices per 50 g';
  })();

  /* ---------- tasting-note sheet ---------- */
  var lastFocus = null;

  function fillSheet(t) {
    var n = data.indexOf(t) + 1;
    document.getElementById('sheetKicker').textContent = 'Tasting notes · No. ' + pad(n);
    document.getElementById('sheetTitle').textContent = t.name;
    document.getElementById('sheetOrigin').textContent = t.origin + ' · ' + t.grower;
    document.getElementById('sheetSpecs').innerHTML =
      '<div class="sheet__spec"><dt>Elevation</dt><dd>' + t.elevation.toLocaleString('en-GB') + '<small> m</small></dd></div>' +
      '<div class="sheet__spec"><dt>Water</dt><dd>' + t.temp + '<small> °C</small></dd></div>' +
      '<div class="sheet__spec"><dt>Steep</dt><dd>' + t.time + '<small> min</small></dd></div>' +
      '<div class="sheet__spec"><dt>Price</dt><dd>' + t.price + '<small> kr / 50 g</small></dd></div>';
    document.getElementById('sheetNotes').innerHTML =
      '<div class="note-row"><dt>Aroma</dt><dd>' + t.notes.aroma + '</dd></div>' +
      '<div class="note-row"><dt>Liquor</dt><dd>' + t.notes.liquor + '</dd></div>' +
      '<div class="note-row"><dt>Body</dt><dd>' + t.notes.body + '</dd></div>' +
      '<div class="note-row"><dt>Finish</dt><dd>' + t.notes.finish + '</dd></div>';
    document.getElementById('sheetBrew').textContent = t.brew + ' ' + t.leaf + '.';
    document.getElementById('sheetStory').textContent = t.story;
    document.getElementById('sheetStock').innerHTML = 'On the shelf: <b>' + t.stock + ' tins</b> of 50 g';
    sheet.setAttribute('aria-label', t.name + ' tasting notes');
  }

  function openSheet(t) {
    fillSheet(t);
    lastFocus = document.activeElement;
    sheet.classList.add('is-open');
    sheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    var close = sheet.querySelector('.sheet__close');
    if (close) setTimeout(function () { close.focus(); }, 40);
  }

  function closeSheet() {
    if (!sheet.classList.contains('is-open')) return;
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    lastFocus = null;
  }

  grid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]');
    if (!b) return;
    var t = data.filter(function (x) { return x.id === b.getAttribute('data-open'); })[0];
    if (t) openSheet(t);
  });

  sheet.addEventListener('click', function (e) {
    if (e.target.closest('[data-sheet-close]')) closeSheet();
  });

  document.addEventListener('keydown', function (e) {
    if (!sheet.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeSheet(); return; }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.slice.call(sheet.querySelectorAll('a[href], button:not([disabled])'));
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  setRanges();
  schedule(true);
})();

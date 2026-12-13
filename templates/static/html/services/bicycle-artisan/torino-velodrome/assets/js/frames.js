/* Torino Velodrome — catalogue: chips, ranges, paging, skeletons, sheet */
(function () {
  'use strict';

  var grid = document.getElementById('grid');
  if (!grid) return;

  var cards = [].slice.call(grid.querySelectorAll('.cut'));
  var chips = [].slice.call(document.querySelectorAll('[data-filter]'));
  var sizeInput = document.querySelector('[data-range="size"]');
  var teethInput = document.querySelector('[data-range="teeth"]');
  var sizeVal = document.querySelector('[data-size-val]');
  var teethVal = document.querySelector('[data-teeth-val]');
  var empty = document.getElementById('empty');
  var pager = document.getElementById('pager');
  var pagerInfo = document.getElementById('pagerInfo');
  var pageBtns = [].slice.call(document.querySelectorAll('.pager [data-page]'));

  var PER = 8;
  var state = { cat: 'all', page: 1, size: 500, teeth: 49 };

  function matches(card) {
    if (state.cat !== 'all' && card.getAttribute('data-cat') !== state.cat) return false;
    var size = card.getAttribute('data-size');
    if (size && Number(size) < state.size) return false;
    var teeth = card.getAttribute('data-teeth');
    if (teeth && Number(teeth) < state.teeth) return false;
    return true;
  }

  var skelTimer = null;
  function skeleton() {
    if (document.getElementById('skelGrid')) return;
    var g = document.createElement('div');
    g.className = 'grid';
    g.id = 'skelGrid';
    g.setAttribute('aria-hidden', 'true');
    g.innerHTML = new Array(4).fill('<div class="skel"><div class="skel-fig"></div><div class="skel-line"></div><div class="skel-line s"></div></div>').join('');
    grid.parentNode.insertBefore(g, grid);
    grid.style.display = 'none';
  }
  function unskeleton() {
    var g = document.getElementById('skelGrid');
    if (g) g.remove();
    grid.style.display = '';
  }

  function render(showSkeleton) {
    var live = cards.filter(matches);
    var pages = Math.max(1, Math.ceil(live.length / PER));
    if (state.page > pages) state.page = pages;
    var start = (state.page - 1) * PER;

    cards.forEach(function (c) { c.hidden = true; });
    live.slice(start, start + PER).forEach(function (c) { c.hidden = false; });

    empty.classList.toggle('is-on', live.length === 0);
    pager.style.display = live.length ? '' : 'none';
    if (live.length) {
      pagerInfo.textContent = 'Showing ' + (start + 1) + '–' + Math.min(start + PER, live.length) + ' of ' + live.length;
    }
    pageBtns.forEach(function (b) {
      var v = b.getAttribute('data-page');
      if (v === 'prev') b.disabled = state.page === 1;
      else if (v === 'next') b.disabled = state.page === pages;
      else {
        var n = Number(v);
        b.hidden = n > pages;
        b.setAttribute('aria-current', n === state.page ? 'true' : 'false');
      }
    });

    if (showSkeleton) {
      skeleton();
      clearTimeout(skelTimer);
      skelTimer = setTimeout(function () { unskeleton(); render(false); }, 420);
    } else {
      unskeleton();
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      chip.setAttribute('aria-pressed', 'true');
      state.cat = chip.getAttribute('data-filter');
      state.page = 1;
      render(true);
    });
  });

  function rangeChange(showSkeleton) {
    if (sizeInput) {
      state.size = Number(sizeInput.value);
      if (sizeVal) sizeVal.textContent = state.size;
      sizeInput.setAttribute('aria-valuetext', state.size + ' to 580 millimetres');
    }
    if (teethInput) {
      state.teeth = Number(teethInput.value);
      if (teethVal) teethVal.textContent = state.teeth;
      teethInput.setAttribute('aria-valuetext', state.teeth + ' to 53 teeth');
    }
    state.page = 1;
    render(showSkeleton);
  }
  if (sizeInput) sizeInput.addEventListener('input', function () { rangeChange(false); });
  if (teethInput) teethInput.addEventListener('input', function () { rangeChange(false); });
  if (sizeInput) sizeInput.addEventListener('change', function () { rangeChange(true); });
  if (teethInput) teethInput.addEventListener('change', function () { rangeChange(true); });

  pageBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-page');
      var pages = Math.max(1, Math.ceil(cards.filter(matches).length / PER));
      if (v === 'prev') state.page = Math.max(1, state.page - 1);
      else if (v === 'next') state.page = Math.min(pages, state.page + 1);
      else state.page = Number(v);
      render(false);
      var top = document.getElementById('catalogue').getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });

  var clear = document.querySelector('[data-clear]');
  if (clear) clear.addEventListener('click', function () {
    chips.forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-filter') === 'all' ? 'true' : 'false'); });
    state.cat = 'all'; state.page = 1; state.size = 500; state.teeth = 49;
    if (sizeInput) sizeInput.value = 500;
    if (teethInput) teethInput.value = 49;
    if (sizeVal) sizeVal.textContent = '500';
    if (teethVal) teethVal.textContent = '49';
    render(true);
  });

  /* ------------------------------------------------------------ sheet */
  var sheet = document.getElementById('sheet');
  var lastFocus = null;
  var map = {};
  cards.forEach(function (c) { map[c.getAttribute('data-id')] = c; });

  function openSheet(id) {
    var c = map[id];
    if (!c || !sheet) return;
    lastFocus = document.activeElement;
    document.getElementById('sheetImg').src = 'assets/svg/' + id + '.svg';
    document.getElementById('sheetImg').alt = c.getAttribute('data-name') + ', cutout drawing';
    document.getElementById('sheetType').textContent = c.getAttribute('data-label');
    document.getElementById('sheetTitle').textContent = c.getAttribute('data-name');
    document.getElementById('sheetSpec').textContent = c.getAttribute('data-spec');
    document.getElementById('sheetWeight').textContent = c.getAttribute('data-weight');
    document.getElementById('sheetUse').textContent = c.getAttribute('data-use');
    document.getElementById('sheetLead').textContent = c.getAttribute('data-lead');
    document.getElementById('sheetNote').textContent = c.getAttribute('data-note');
    sheet.setAttribute('data-open', 'true');
    sheet.setAttribute('aria-hidden', 'false');
    document.body.setAttribute('data-lock', '1');
    sheet.querySelector('[data-sheet-close]').focus({ preventScroll: true });
    document.getElementById('sheetAdd').onclick = function () {
      window.tvToast(c.getAttribute('data-name') + ' added', 'On the build sheet · ' + c.getAttribute('data-lead') + ' lead', 'cyan');
      closeSheet();
    };
  }
  function closeSheet() {
    if (!sheet) return;
    sheet.setAttribute('data-open', 'false');
    sheet.setAttribute('aria-hidden', 'true');
    document.body.setAttribute('data-lock', '0');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-sheet]');
    if (s) { openSheet(s.getAttribute('data-sheet')); return; }
    var a = e.target.closest('[data-add]');
    if (a) {
      var id = a.getAttribute('data-add');
      var c = map[id];
      window.tvToast((c ? c.getAttribute('data-name') : 'Part') + ' added', 'On the build sheet · weighed today', 'cyan');
      a.textContent = 'Added';
      setTimeout(function () { a.textContent = 'Add'; }, 1800);
      return;
    }
    if (e.target.closest('[data-sheet-close]') || e.target === sheet) closeSheet();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sheet && sheet.getAttribute('data-open') === 'true') closeSheet();
  });

  rangeChange(false);
})();

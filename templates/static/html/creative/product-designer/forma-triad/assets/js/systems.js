/* Forma Triad systems: discipline filters, spec drawers, expand all,
   and deep links into a single case. */
(function () {
  'use strict';

  var list = document.querySelector('[data-case-list]');
  if (!list) return;

  var cases = Array.prototype.slice.call(list.querySelectorAll('.case'));
  var filters = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var countEl = document.querySelector('[data-filter-count]');
  var empty = document.querySelector('[data-empty]');
  var expandAll = document.querySelector('[data-expand-all]');
  var total = cases.length;

  /* ------------------------------- filters -------------------------------- */

  var active = 'all';

  function visibleCases() {
    return cases.filter(function (item) { return !item.hidden; });
  }

  function paintCount() {
    var shown = visibleCases().length;
    if (countEl) countEl.innerHTML = 'Showing <b>' + shown + '</b> of ' + total;
    if (empty) empty.hidden = shown !== 0;
  }

  function applyFilter(key) {
    active = key;
    filters.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === key ? 'true' : 'false');
    });
    cases.forEach(function (item) {
      var match = key === 'all' || item.getAttribute('data-cat') === key;
      item.hidden = !match;
    });
    paintCount();
    syncExpandAll();
  }

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () { applyFilter(btn.getAttribute('data-filter')); });
  });

  /* ------------------------------- drawers -------------------------------- */

  function setCase(item, open) {
    var toggle = item.querySelector('[data-spec-toggle]');
    var drawer = item.querySelector('.spec-drawer');
    if (!toggle || !drawer) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.childNodes[0].nodeValue = open ? 'Close spec ' : 'Open spec ';
    item.classList.toggle('is-open', open);
    if (open) {
      drawer.removeAttribute('inert');
      drawer.setAttribute('aria-hidden', 'false');
    } else {
      drawer.setAttribute('inert', '');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  function isOpen(item) {
    return item.classList.contains('is-open');
  }

  cases.forEach(function (item) {
    var toggle = item.querySelector('[data-spec-toggle]');
    if (!toggle) return;
    toggle.addEventListener('click', function () {
      setCase(item, !isOpen(item));
      syncExpandAll();
    });
  });

  function syncExpandAll() {
    if (!expandAll) return;
    var shown = visibleCases();
    var openCount = shown.filter(isOpen).length;
    var allOpen = shown.length > 0 && openCount === shown.length;
    expandAll.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
    expandAll.textContent = allOpen ? 'Collapse all specs' : 'Expand all specs';
  }

  if (expandAll) {
    expandAll.addEventListener('click', function () {
      var shown = visibleCases();
      var allOpen = shown.length > 0 && shown.every(isOpen);
      shown.forEach(function (item) { setCase(item, !allOpen); });
      syncExpandAll();
    });
  }

  /* ------------------------------ deep links ------------------------------ */

  function openFromHash() {
    var id = (window.location.hash || '').replace('#', '');
    if (!id) return;
    var item = document.getElementById(id);
    if (!item || !item.classList.contains('case')) return;
    if (item.hidden) applyFilter('all');
    setCase(item, true);
    syncExpandAll();
    window.setTimeout(function () {
      item.scrollIntoView({ block: 'start', behavior: 'smooth' });
      var toggle = item.querySelector('[data-spec-toggle]');
      if (toggle) toggle.focus({ preventScroll: true });
    }, 120);
  }

  window.addEventListener('hashchange', openFromHash);

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    var open = cases.filter(isOpen);
    if (!open.length) return;
    open.forEach(function (item) { setCase(item, false); });
    syncExpandAll();
  });

  paintCount();
  syncExpandAll();
  openFromHash();
})();

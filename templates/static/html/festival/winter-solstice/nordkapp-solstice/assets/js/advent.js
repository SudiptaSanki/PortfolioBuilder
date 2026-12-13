/* Nordkapp Solstice — advent page: 24 doors, keyboard friendly, with a today marker. */
(function () {
  'use strict';

  var NK = window.NK || {};
  var reduced = NK.reducedMotion ? NK.reducedMotion() : false;
  var doors = Array.prototype.slice.call(document.querySelectorAll('[data-door]'));
  if (!doors.length) return;

  var grid = document.querySelector('[data-door-grid]');
  var countEl = document.querySelector('[data-open-count]');
  var barEl = document.querySelector('[data-progress-bar]');
  var todayBtn = document.querySelector('[data-open-today]');
  var openAllBtn = document.querySelector('[data-open-all]');
  var closeAllBtn = document.querySelector('[data-close-all]');
  var todayDay = 0;
  // the calendar keeps the festival's clock, not the visitor's: Europe/Oslo
  var cape = { month: 0, day: 0 };
  try {
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Oslo', month: 'numeric', day: 'numeric' })
      .formatToParts(new Date())
      .forEach(function (part) {
        if (part.type === 'month') cape.month = Number(part.value);
        if (part.type === 'day') cape.day = Number(part.value);
      });
  } catch (e) {
    var fallback = new Date();
    cape.month = fallback.getMonth() + 1;
    cape.day = fallback.getDate();
  }

  if (cape.month === 12 && cape.day >= 1 && cape.day <= 24) {
    todayDay = cape.day;
    var cell = grid.querySelector('.cell[data-day="' + todayDay + '"]');
    if (cell) {
      cell.classList.add('is-today');
      var flag = cell.querySelector('[data-today-flag]');
      if (flag) flag.hidden = false;
    }
  } else if (todayBtn) {
    todayBtn.textContent = 'Open the first door';
  }

  function updateCount() {
    var open = doors.filter(function (d) { return d.getAttribute('aria-expanded') === 'true'; }).length;
    if (countEl) countEl.textContent = String(open);
    if (barEl) barEl.style.width = (open / doors.length) * 100 + '%';
    if (openAllBtn) openAllBtn.hidden = open === doors.length;
    if (closeAllBtn) closeAllBtn.hidden = open === 0;
    return open;
  }

  function setOpen(btn, open) {
    if (btn.getAttribute('aria-expanded') === String(open)) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var card = btn.querySelector('.door-card');
    var leaf = btn.querySelector('.door-leaf');
    if (card) card.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (leaf) leaf.setAttribute('aria-hidden', open ? 'true' : 'false');
  }

  doors.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setOpen(btn, btn.getAttribute('aria-expanded') !== 'true');
      updateCount();
    });
  });

  if (todayBtn) {
    todayBtn.addEventListener('click', function () {
      var day = todayDay || 1;
      var target = doors[day - 1];
      if (!target) return;
      setOpen(target, true);
      updateCount();
      var cell = target.closest('.cell');
      if (cell) {
        cell.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      }
      window.setTimeout(function () { target.focus({ preventScroll: true }); }, reduced ? 0 : 420);
    });
  }

  if (openAllBtn) {
    openAllBtn.addEventListener('click', function () {
      doors.forEach(function (btn, i) {
        window.setTimeout(function () {
          setOpen(btn, true);
          updateCount();
        }, i * (reduced ? 0 : 26));
      });
    });
  }

  if (closeAllBtn) {
    closeAllBtn.addEventListener('click', function () {
      doors.forEach(function (btn) { setOpen(btn, false); });
      updateCount();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var anyOpen = doors.some(function (d) { return d.getAttribute('aria-expanded') === 'true'; });
    if (!anyOpen) return;
    doors.forEach(function (btn) { setOpen(btn, false); });
    updateCount();
  });

  updateCount();
})();

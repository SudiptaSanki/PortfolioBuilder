/* Maison Marlowe — suites & salons
   floor / view / guests filters + 3D flip cards */

(function () {
  'use strict';

  var rooms = Array.prototype.slice.call(document.querySelectorAll('.room'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var countEl = document.getElementById('room-count');
  var countLabel = document.getElementById('room-count-label');
  var statusEl = document.getElementById('filter-status');
  var resets = [
    document.getElementById('filter-reset'),
    document.getElementById('empty-reset')
  ].filter(Boolean);
  var empty = document.getElementById('rooms-empty');

  var state = { floor: 'all', view: 'all', cap: 'all' };

  function matches(room) {
    var d = room.dataset;
    if (state.floor !== 'all' && d.floor !== state.floor) return false;
    if (state.view !== 'all' && d.view !== state.view) return false;
    if (state.cap !== 'all' && Number(d.capacity) < Number(state.cap)) return false;
    return true;
  }

  function apply(announce) {
    var shown = 0;
    rooms.forEach(function (room) {
      var ok = matches(room);
      if (ok) shown++;
      room.hidden = !ok;
      if (!ok && room.classList.contains('is-flipped')) unflip(room);
    });

    if (countEl) countEl.textContent = String(shown);
    if (countLabel) countLabel.textContent = shown === 1 ? 'result' : 'rooms & salons';
    if (empty) empty.classList.toggle('is-on', shown === 0);

    var active = state.floor !== 'all' || state.view !== 'all' || state.cap !== 'all';
    resets.forEach(function (b) {
      b.classList.toggle('is-on', active);
      if (b.id === 'filter-reset') b.hidden = false;
    });

    if (announce && statusEl) {
      statusEl.textContent = shown === 0
        ? 'No rooms or salons match those filters.'
        : shown + (shown === 1 ? ' room or salon' : ' rooms and salons') + ' shown.';
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var key = chip.dataset.filter;
      var value = chip.dataset.value;
      state[key] = value;
      chips.forEach(function (c) {
        if (c.dataset.filter === key) c.setAttribute('aria-pressed', String(c === chip));
      });
      apply(true);
    });
  });

  function clearAll() {
    state = { floor: 'all', view: 'all', cap: 'all' };
    chips.forEach(function (c) {
      c.setAttribute('aria-pressed', String(c.dataset.value === 'all'));
    });
    apply(true);
  }
  resets.forEach(function (b) { b.addEventListener('click', clearAll); });

  /* ---------- flip cards ---------- */
  function faceParts(room) {
    return {
      front: room.querySelector('.room__front'),
      back: room.querySelector('.room__back'),
      btn: room.querySelector('.room__flip')
    };
  }

  function setInert(el, on) {
    if (!el) return;
    if ('inert' in el) el.inert = on;
    if (on) el.setAttribute('aria-hidden', 'true');
    else el.removeAttribute('aria-hidden');
  }

  function unflip(room) {
    var p = faceParts(room);
    room.classList.remove('is-flipped');
    setInert(p.back, true);
    setInert(p.front, false);
    if (p.btn) {
      p.btn.setAttribute('aria-pressed', 'false');
      p.btn.setAttribute('aria-label', 'Show plan and specification for ' + (room.dataset.name || 'this room'));
    }
  }

  rooms.forEach(function (room) {
    var p = faceParts(room);
    setInert(p.back, true);
    if (!p.btn) return;
    p.btn.addEventListener('click', function () {
      var flipped = room.classList.toggle('is-flipped');
      setInert(p.back, !flipped);
      setInert(p.front, flipped);
      p.btn.setAttribute('aria-pressed', String(flipped));
      p.btn.setAttribute('aria-label', (flipped ? 'Hide plan and specification for ' : 'Show plan and specification for ') + (room.dataset.name || 'this room'));
      if (flipped) {
        var link = p.back.querySelector('.book');
        if (link) window.setTimeout(function () { link.focus({ preventScroll: true }); }, 620);
      } else {
        p.btn.focus({ preventScroll: true });
      }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    rooms.forEach(function (room) {
      if (room.classList.contains('is-flipped')) unflip(room);
    });
  });

  apply(false);
})();

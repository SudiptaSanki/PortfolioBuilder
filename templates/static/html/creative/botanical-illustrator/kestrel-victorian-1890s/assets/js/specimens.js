/* Kestrel & Loom — catalogue: three-group filtering + flip plates. */
(function () {
  'use strict';

  /* ============================ FILTERS ============================ */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.fchip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.spec'));
  var countEl = document.querySelector('[data-count]');
  var clearBtns = Array.prototype.slice.call(document.querySelectorAll('[data-clear]'));
  var emptyEl = document.querySelector('[data-empty]');
  var announce = document.querySelector('[data-announce]');
  var state = { cls: null, prep: null, hab: null };

  var apply = function (fromUser) {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = (!state.cls || card.dataset.cls === state.cls) &&
               (!state.prep || card.dataset.prep === state.prep) &&
               (!state.hab || card.dataset.hab === state.hab);
      if (ok) { card.removeAttribute('hidden'); shown++; }
      else { card.setAttribute('hidden', ''); }
    });

    if (countEl) countEl.textContent = String(shown);
    var any = state.cls || state.prep || state.hab;
    clearBtns.forEach(function (b) { b.hidden = !any; });
    if (emptyEl) emptyEl.hidden = shown !== 0;

    if (announce) {
      announce.textContent = shown === 0
        ? 'No plates match those filters.'
        : (shown === cards.length
          ? 'Showing all ' + cards.length + ' plates.'
          : 'Showing ' + shown + ' of ' + cards.length + ' plates.');
    }

    /* a filtered card should never stay turned over */
    if (fromUser) closeAll();
  };

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var group = chip.dataset.group;
      var value = chip.dataset.value;
      var on = chip.getAttribute('aria-pressed') === 'true';
      chips.forEach(function (c) {
        if (c.dataset.group === group) c.setAttribute('aria-pressed', 'false');
      });
      if (on) {
        state[group] = null;
      } else {
        chip.setAttribute('aria-pressed', 'true');
        state[group] = value;
      }
      apply(true);
    });
  });

  clearBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state = { cls: null, prep: null, hab: null };
      chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      apply(true);
    });
  });

  apply(false);

  /* ============================ FLIP PLATES ============================ */
  var plates = Array.prototype.slice.call(document.querySelectorAll('[data-card]'));

  plates.forEach(function (card, i) {
    var front = card.querySelector('.spec__front');
    var back = card.querySelector('.spec__back');
    var flip = card.querySelector('[data-flip]');
    if (!front || !back || !flip) return;

    /* the reverse needs its own way back: built here so the markup stays clean */
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'spec__close';
    close.setAttribute('aria-label', 'Turn this plate back to its face');
    close.innerHTML = '<svg width="16" height="16" aria-hidden="true"><use href="#i-turn"/></svg><span>Face</span>';
    back.appendChild(close);

    var setFace = function (flipped) {
      card.classList.toggle('is-flipped', flipped);
      flip.setAttribute('aria-pressed', String(flipped));
      back.inert = !flipped;
      back.setAttribute('aria-hidden', String(!flipped));
      front.inert = flipped;
      front.setAttribute('aria-hidden', String(flipped));
      close.tabIndex = flipped ? 0 : -1;
    };

    flip.addEventListener('click', function () {
      var next = !card.classList.contains('is-flipped');
      closeAll();
      if (next) setFace(true);
    });
    close.addEventListener('click', function () { setFace(false); });

    setFace(false);
    card.__setFace = setFace;
  });

  function closeAll() {
    plates.forEach(function (card) {
      if (card.classList.contains('is-flipped') && card.__setFace) card.__setFace(false);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
  });
})();

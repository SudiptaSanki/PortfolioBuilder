/* ==============================================================
   Miro & Vault — timepieces.js
   Filter chips + 3D flip cards (keyboard-accessible buttons).
   ============================================================== */
(() => {
  'use strict';
  const MV = window.MV || {};
  const $$ = MV.$$ || ((s, r = document) => Array.from(r.querySelectorAll(s)));

  /* filters */
  const cards = $$('#cards .card');
  const chips = $$('.filter-chips .chip');
  const count = document.getElementById('tpCount');
  const empty = document.getElementById('tpEmpty');
  const total = cards.length;

  if (chips.length) {
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const f = chip.dataset.filter;
        chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
        let shown = 0;
        cards.forEach((c) => {
          const hit = f === 'all' || c.dataset.type === f;
          c.classList.toggle('is-hidden', !hit);
          if (hit) shown += 1;
        });
        if (count) count.textContent = `${shown} of ${total} holdings`;
        if (empty) empty.hidden = shown !== 0;
      });
    });
  }

  /* flips */
  $$('.card__flip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', on ? 'false' : 'true');
    });
  });
})();

/* VELA CONSERVATORY — origins: filter by process, region and flavour family, plus lot detail */
(() => {
  'use strict';
  const { $, $$ } = window.VELA;

  const lots = $$('[data-lot]');
  const countEl = $('[data-count]');
  const totalEl = $('[data-total]');
  const resetBtn = $('[data-reset]');
  const empty = $('[data-empty]');
  const live = $('[data-live]');

  const state = { process: 'all', region: 'all', note: 'all' };

  const matches = (lot) => {
    const okProcess = state.process === 'all' || lot.dataset.process === state.process;
    const okRegion = state.region === 'all' || lot.dataset.region === state.region;
    const okNote = state.note === 'all' || (lot.dataset.notes || '').split(' ').includes(state.note);
    return okProcess && okRegion && okNote;
  };

  const closeLot = (lot) => {
    lot.classList.remove('is-open');
    const head = $('.lot__head', lot);
    if (head) head.setAttribute('aria-expanded', 'false');
  };

  const apply = () => {
    let shown = 0;
    lots.forEach((lot) => {
      const on = matches(lot);
      lot.hidden = !on;
      if (on) shown += 1;
      else closeLot(lot);
    });

    if (countEl) countEl.textContent = String(shown);
    if (totalEl) totalEl.textContent = String(lots.length);

    const filtered = state.process !== 'all' || state.region !== 'all' || state.note !== 'all';
    if (resetBtn) resetBtn.hidden = !filtered;
    if (empty) empty.classList.toggle('is-on', shown === 0);

    if (live) {
      live.textContent = shown === 0
        ? 'No lots match those filters'
        : `${shown} of ${lots.length} lots shown`;
    }
  };

  $$('[data-filter]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const group = chip.dataset.group;
      const value = chip.dataset.filter;
      state[group] = value;
      $$(`[data-group="${group}"]`).forEach((c) => {
        c.setAttribute('aria-pressed', String(c === chip));
      });
      apply();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.process = 'all';
      state.region = 'all';
      state.note = 'all';
      $$('[data-filter]').forEach((chip) => {
        chip.setAttribute('aria-pressed', String(chip.dataset.filter === 'all'));
      });
      apply();
      const first = $('[data-filter="all"]');
      if (first) first.focus();
    });
  }

  lots.forEach((lot) => {
    const head = $('.lot__head', lot);
    if (!head) return;
    head.addEventListener('click', () => {
      const open = head.getAttribute('aria-expanded') === 'true';
      lots.forEach((other) => { if (other !== lot) closeLot(other); });
      head.setAttribute('aria-expanded', String(!open));
      lot.classList.toggle('is-open', !open);
      if (!open) {
        const panel = $('.lot__panel', lot);
        window.setTimeout(() => {
          const r = panel.getBoundingClientRect();
          if (r.bottom > window.innerHeight) {
            window.scrollTo({ top: window.scrollY + r.top - 130, behavior: 'smooth' });
          }
        }, 320);
      }
    });
  });

  apply();
})();

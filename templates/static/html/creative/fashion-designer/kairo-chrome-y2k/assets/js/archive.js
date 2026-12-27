/* KAIRO & CHROME — archive.js
   Category × drop filtering, live count, empty state with reset,
   3D flip spec-sheet cards (click, Escape, focus handoff). */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- filters ---------------- */
  const grid = $('[data-arc-grid]');
  if (grid) {
    const cards = $$('[data-arc-card]', grid);
    const catChips = $$('[data-arc-cat]');
    const dropChips = $$('[data-arc-drop]');
    const count = $('[data-arc-count]');
    const empty = $('[data-arc-empty]');
    const state = { cat: 'all', drop: 'all' };

    const apply = () => {
      let shown = 0;
      cards.forEach((c) => {
        const ok = (state.cat === 'all' || c.dataset.cat === state.cat) &&
                   (state.drop === 'all' || c.dataset.drop === state.drop);
        c.hidden = !ok;
        if (ok) shown += 1;
      });
      if (count) count.textContent = 'Showing ' + shown + ' of ' + cards.length + ' prototypes';
      if (empty) empty.hidden = shown !== 0;
      grid.hidden = shown === 0;
    };

    const bindGroup = (chips, key, attr) => {
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          state[key] = chip.dataset[attr];
          chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
          apply();
        });
      });
    };
    bindGroup(catChips, 'cat', 'arcCat');
    bindGroup(dropChips, 'drop', 'arcDrop');

    const reset = () => {
      state.cat = 'all'; state.drop = 'all';
      catChips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.arcCat === 'all' ? 'true' : 'false'));
      dropChips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.arcDrop === 'all' ? 'true' : 'false'));
      apply();
      const first = catChips[0];
      if (first) first.focus();
    };
    $$('[data-arc-reset]').forEach((b) => b.addEventListener('click', reset));

    /* deep link: archive.html#footwear or #drop-03 */
    const hash = (location.hash || '').replace('#', '');
    if (hash === 'footwear' || hash === 'apparel') {
      state.cat = hash;
      catChips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.arcCat === hash ? 'true' : 'false'));
    } else if (/^drop-0[1-4]$/.test(hash)) {
      state.drop = hash.slice(-2);
      dropChips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.arcDrop === state.drop ? 'true' : 'false'));
    }
    apply();
  }

  /* ---------------- flip cards ---------------- */
  const flips = $$('[data-arc-card]');
  if (flips.length) {
    const setState = (card, open, moveFocus) => {
      const front = $('.flip__face--front', card);
      const back = $('.flip__face--back', card);
      const btn = $('[data-flip]', card);
      const closeBtn = $('[data-flip-close]', card);
      card.classList.toggle('is-flipped', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.innerHTML = open ? 'Spec sheet <span aria-hidden="true">−</span>' : 'Spec sheet <span aria-hidden="true">+</span>';
      front.setAttribute('aria-hidden', open ? 'true' : 'false');
      back.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (moveFocus) (open ? closeBtn : btn).focus();
    };

    flips.forEach((card) => {
      const btn = $('[data-flip]', card);
      const closeBtn = $('[data-flip-close]', card);
      if (!btn) return;
      btn.addEventListener('click', () => {
        const willOpen = !card.classList.contains('is-flipped');
        if (willOpen) {
          flips.forEach((o) => { if (o !== card && o.classList.contains('is-flipped')) setState(o, false, false); });
        }
        setState(card, willOpen, true);
      });
      if (closeBtn) closeBtn.addEventListener('click', () => setState(card, false, true));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = flips.find((c) => c.classList.contains('is-flipped'));
      if (open) { e.preventDefault(); setState(open, false, true); }
    });
  }
})();

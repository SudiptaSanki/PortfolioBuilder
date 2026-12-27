/* ==========================================================================
   treatments.js — the menu
   category filter (with live counts, ?f= deep links) + 3D flip cards
   ========================================================================== */
(() => {
  'use strict';
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* --------------------------------------------------------------- filter */
  const grid = $('[data-menu-grid]');
  const filterHost = $('[data-filters]');
  const cards = grid ? $$('.flip', grid) : [];
  const visibleCount = $('[data-visible-count]');

  if (filterHost && cards.length) {
    const buttons = $$('.filter', filterHost);

    const apply = (cat, { focus = false } = {}) => {
      let shown = 0;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.hidden = !match;
        if (match) {
          shown += 1;
          card.style.animation = 'none';
          // restart the entrance
          void card.offsetWidth;
          card.style.animation = 'cardIn .34s cubic-bezier(.2,.8,.3,1) both';
        }
      });
      if (visibleCount) visibleCount.textContent = String(shown);
      const active = buttons.find(b => b.dataset.filter === cat);
      if (focus && active) active.focus({ preventScroll: true });
      if (history.replaceState) {
        const url = new URL(window.location.href);
        if (cat === 'all') url.searchParams.delete('f');
        else url.searchParams.set('f', cat);
        history.replaceState(null, '', url.pathname + (url.searchParams.toString() ? '?' + url.searchParams : '') + url.hash);
      }
    };

    buttons.forEach(b => b.addEventListener('click', () => apply(b.dataset.filter)));

    // keyboard: arrow keys walk the filter row
    filterHost.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
      const i = buttons.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      let next = i;
      if (e.key === 'ArrowRight') next = (i + 1) % buttons.length;
      if (e.key === 'ArrowLeft') next = (i - 1 + buttons.length) % buttons.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = buttons.length - 1;
      buttons[next].focus();
    });

    // deep link: ?f=aligners
    const requested = new URLSearchParams(window.location.search).get('f');
    const valid = buttons.some(b => b.dataset.filter === requested);
    apply(valid ? requested : 'all');

    // hash straight to a card keeps everything visible
    if (window.location.hash) apply('all');

    const style = document.createElement('style');
    style.textContent = '@keyframes cardIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}';
    document.head.appendChild(style);
  }

  /* ----------------------------------------------------------------- flip */
  const flips = $$('.flip');
  const setFace = (card, flipped) => {
    card.classList.toggle('is-flipped', flipped);
    const front = $('.flip__face--front', card);
    const back = $('.flip__face--back', card);
    if (front && back) {
      front.inert = flipped;
      back.inert = !flipped;
    }
    $$('.flip__toggle', card).forEach(btn => btn.setAttribute('aria-expanded', String(flipped)));
  };

  flips.forEach(card => {
    setFace(card, false);
    $$('.flip__toggle', card).forEach(btn => {
      btn.addEventListener('click', () => {
        const flipped = card.classList.contains('is-flipped');
        // one card open at a time keeps the grid readable
        flips.forEach(other => { if (other !== card && other.classList.contains('is-flipped')) setFace(other, false); });
        setFace(card, !flipped);
      });
    });
  });

  // Escape closes any open card
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = flips.find(c => c.classList.contains('is-flipped'));
    if (!open) return;
    setFace(open, false);
    const btn = $('.flip__toggle', open);
    if (btn) btn.focus({ preventScroll: true });
  });
})();

/* NIGHTLINE VFX — reels: filters, 3D card flip, plate/grade comparison */
(() => {
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const cards = $$('[data-reel]');

  /* ------------------------------------------------ filters */
  const chips = $$('[data-filter]');
  const shown = document.querySelector('[data-shown]');

  const unflip = (card, refocus) => {
    card.classList.remove('is-flipped');
    const front = card.querySelector('.reel-front [data-flip]');
    if (front) front.setAttribute('aria-expanded', 'false');
    if (refocus && front) front.focus({ preventScroll: true });
  };

  const apply = (f) => {
    let n = 0;
    cards.forEach((card) => {
      const ok = f === 'all' || card.dataset.type === f;
      card.classList.toggle('is-hidden', !ok);
      if (ok) n++; else unflip(card);
    });
    chips.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
    if (shown) shown.textContent = String(n).padStart(2, '0');
  };
  chips.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter)));

  /* ------------------------------------------------ flip */
  const flip = (card) => {
    cards.forEach((c) => { if (c !== card) unflip(c); });
    card.classList.add('is-flipped');
    const front = card.querySelector('.reel-front [data-flip]');
    if (front) front.setAttribute('aria-expanded', 'true');
    const close = card.querySelector('.reel-back .close');
    if (close) setTimeout(() => close.focus({ preventScroll: true }), 380);
  };

  $$('[data-flip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('[data-reel]');
      if (!card) return;
      if (btn.classList.contains('close')) unflip(card, true);
      else if (card.classList.contains('is-flipped')) unflip(card, true);
      else flip(card);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = cards.filter((c) => c.classList.contains('is-flipped'));
    if (open.length) open.forEach((c) => unflip(c, true));
  });

  /* ------------------------------------------------ plate / grade compare */
  $$('[data-compare]').forEach((cmp) => {
    const input = cmp.querySelector('input[type="range"]');
    if (!input) return;
    const set = () => cmp.style.setProperty('--p', input.value + '%');
    input.addEventListener('input', set);
    input.addEventListener('change', set);
    set();
  });
})();

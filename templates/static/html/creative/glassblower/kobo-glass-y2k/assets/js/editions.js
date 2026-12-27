/* Kobo & Glass — the editions.
   Three-family filter, twelve flip cards with a managed accessibility state,
   and a foil pass that follows the pointer across each card. */

const cards = Array.from(document.querySelectorAll('[data-card]'));
const filters = Array.from(document.querySelectorAll('[data-filter]'));
const count = document.querySelector('[data-count]');

/* ------------------------------------------------------------- flip cards */
const setFlipped = (card, on) => {
  const front = card.querySelector('[data-front]');
  const back = card.querySelector('[data-back]');
  card.classList.toggle('is-flipped', on);
  front.toggleAttribute('inert', on);
  back.toggleAttribute('inert', !on);
  front.setAttribute('aria-hidden', String(on));
  back.setAttribute('aria-hidden', String(!on));
  card.querySelectorAll('[data-flip]').forEach((btn) => {
    btn.setAttribute('aria-expanded', String(on));
  });
};

cards.forEach((card) => {
  const front = card.querySelector('[data-front]');
  const back = card.querySelector('[data-back]');
  front.setAttribute('aria-hidden', 'false');
  back.setAttribute('aria-hidden', 'true');
  back.setAttribute('inert', '');

  /* a tap anywhere on the front turns it over; on the back only the button
     turns it back, so reading a spec sheet never closes it by accident */
  card.addEventListener('click', (event) => {
    if (event.target.closest('[data-flip]')) return;
    if (event.target.closest('a')) return;
    if (card.classList.contains('is-flipped')) return;
    setFlipped(card, true);
    const b = back.querySelector('[data-flip]');
    if (b) b.focus({ preventScroll: true });
  });

  card.querySelectorAll('[data-flip]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const on = !card.classList.contains('is-flipped');
      setFlipped(card, on);
      const target = on ? back : front;
      const next = target.querySelector('[data-flip]');
      if (next) window.setTimeout(() => next.focus({ preventScroll: true }), 60);
      if (window.KoboGlass) window.KoboGlass.chime.ring(on ? 1396.9 : 1046.5, 0.45);
    });
  });

  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!card.classList.contains('is-flipped')) return;
    setFlipped(card, false);
    const b = front.querySelector('[data-flip]');
    if (b) b.focus({ preventScroll: true });
  });

  /* foil follows the pointer */
  card.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--fx', x.toFixed(1) + '%');
    card.style.setProperty('--fy', y.toFixed(1) + '%');
    card.style.setProperty('--fo', (20 + x * 1.7).toFixed(0) + 'deg');
  });
  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--fx', '22%');
    card.style.setProperty('--fy', '16%');
    card.style.setProperty('--fo', '20deg');
  });
});

/* ---------------------------------------------------------------- filters */
const label = (n, key) => {
  if (key === 'all') return `Showing all ${n} editions`;
  const names = { glass: 'glass', light: 'light', structure: 'structure' };
  return `Showing ${n} ${names[key] || key} edition${n === 1 ? '' : 's'}`;
};

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.filter;
    filters.forEach((other) => other.setAttribute('aria-pressed', String(other === btn)));
    let shown = 0;
    cards.forEach((card) => {
      const match = key === 'all' || card.dataset.cat === key;
      card.hidden = !match;
      if (match) shown += 1;
      if (!match && card.classList.contains('is-flipped')) setFlipped(card, false);
    });
    if (count) count.textContent = label(shown, key);
    if (window.KoboGlass) window.KoboGlass.chime.ring(key === 'all' ? 1046.5 : 1174.7, 0.4);
  });
});

/* deep links (#k-01 etc.) land on the card and pulse it once */
if (window.location.hash) {
  const target = document.querySelector(window.location.hash);
  if (target && target.hasAttribute('data-card')) {
    target.classList.add('is-target');
    window.setTimeout(() => target.classList.remove('is-target'), 1600);
  }
}

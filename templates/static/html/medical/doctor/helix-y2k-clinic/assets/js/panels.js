/* Helix & Co. — panels index.
   Filter rail over the twelve protocols, flip cards with an accessible
   front/back state, count and empty-state handling. */

const cards = Array.from(document.querySelectorAll('[data-card]'));
const chips = Array.from(document.querySelectorAll('[data-filter]'));
const countEl = document.querySelector('[data-count]');
const emptyEl = document.querySelector('[data-empty]');
const clearBtn = document.querySelector('[data-clear]');

/* ------------------------------------------------------------------ flip */
cards.forEach((card) => {
  const front = card.querySelector('.flip__front');
  const back = card.querySelector('.flip__back');
  const openBtn = card.querySelector('[data-flip]');
  const closeBtn = card.querySelector('[data-flip-close]');

  const set = (open) => {
    card.classList.toggle('is-open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
    if (front) front.setAttribute('aria-hidden', String(open));
    if (back) back.setAttribute('aria-hidden', String(!open));
    if (open) {
      /* keep the reader on a control that still exists after the turn */
      if (closeBtn) window.setTimeout(() => closeBtn.focus({ preventScroll: true }), 260);
    } else if (openBtn) {
      openBtn.focus({ preventScroll: true });
    }
  };

  if (openBtn) openBtn.addEventListener('click', () => set(true));
  if (closeBtn) closeBtn.addEventListener('click', () => set(false));

  card.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && card.classList.contains('is-open')) {
      e.stopPropagation();
      set(false);
    }
  });
});

/* ---------------------------------------------------------------- filters */
const apply = (key) => {
  let shown = 0;
  cards.forEach((card) => {
    const match = key === 'all' || card.dataset.cat === key;
    card.hidden = !match;
    if (match) shown += 1;
  });
  chips.forEach((chip) => {
    const on = chip.dataset.filter === key;
    chip.classList.toggle('is-active', on);
    chip.setAttribute('aria-pressed', String(on));
  });
  if (countEl) countEl.textContent = `Showing ${shown} of ${cards.length}`;
  if (emptyEl) emptyEl.hidden = shown !== 0;
  return shown;
};

chips.forEach((chip) => {
  chip.addEventListener('click', () => apply(chip.dataset.filter));
});

if (clearBtn) clearBtn.addEventListener('click', () => {
  apply('all');
  const first = document.querySelector('[data-filter="all"]');
  if (first) first.focus();
});

/* a deep link can open with a filter already applied: panels.html#lab */
const hash = window.location.hash.replace('#', '');
if (hash && chips.some((c) => c.dataset.filter === hash)) apply(hash);

window.HelixPanels = { apply };

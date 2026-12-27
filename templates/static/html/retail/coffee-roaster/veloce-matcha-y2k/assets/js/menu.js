/* Veloce — menu. Filter rail, free-text search, foil aim, card flip. */

const grid = document.querySelector('[data-grid]');
const items = Array.from(document.querySelectorAll('[data-pour]'));
const chips = Array.from(document.querySelectorAll('[data-filter]'));
const search = document.querySelector('[data-search]');
const shownEl = document.querySelector('[data-shown]');
const empty = document.querySelector('[data-empty]');
const reset = document.querySelector('[data-reset]');
const countEls = document.querySelectorAll('[data-count]');

let family = 'all';
let term = '';

/* ------------------------------------------------------------- counts */
const tally = () => {
  const map = { all: items.length };
  items.forEach((el) => {
    const f = el.dataset.family;
    map[f] = (map[f] || 0) + 1;
  });
  countEls.forEach((el) => {
    const k = el.dataset.count;
    if (map[k] !== undefined) el.textContent = String(map[k]);
  });
};
tally();

/* -------------------------------------------------------------- apply */
const apply = () => {
  let n = 0;
  items.forEach((el) => {
    const okFamily = family === 'all' || el.dataset.family === family;
    const hay = (el.dataset.key + ' ' + el.textContent).toLowerCase();
    const okTerm = !term || hay.includes(term);
    const on = okFamily && okTerm;
    el.hidden = !on;
    if (on) n += 1;
  });
  if (shownEl) shownEl.textContent = String(n);
  if (empty) empty.hidden = n !== 0;
  if (grid) grid.style.display = n === 0 ? 'none' : '';
};

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    family = chip.dataset.filter;
    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', String(on));
    });
    apply();
  });
});

if (search) {
  let t = 0;
  search.addEventListener('input', () => {
    window.clearTimeout(t);
    t = window.setTimeout(() => {
      term = search.value.trim().toLowerCase();
      apply();
    }, 120);
  });
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      search.value = '';
      term = '';
      apply();
    }
  });
}

if (reset) {
  reset.addEventListener('click', () => {
    family = 'all';
    term = '';
    if (search) search.value = '';
    chips.forEach((c) => {
      const on = c.dataset.filter === 'all';
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', String(on));
    });
    apply();
    if (search) search.focus();
  });
}

apply();

/* ---------------------------------------------------------- card flip */
document.querySelectorAll('[data-flip]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(on));
    btn.closest('[data-pour]').classList.toggle('is-flipped', on);
    btn.setAttribute(
      'aria-label',
      btn.getAttribute('aria-label').replace(on ? 'flip for' : 'flip back for', on ? 'flip back for' : 'flip for')
    );
    if (window.VeloceSite) window.VeloceSite.sound.clink();
  });
});

/* --------------------------------------------------- foil follows pointer */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reduce.matches) {
  document.querySelectorAll('[data-pour]').forEach((pour) => {
    const card = pour.querySelector('.pour__face');
    if (!card) return;
    pour.addEventListener('pointermove', (e) => {
      const box = card.getBoundingClientRect();
      const mx = ((e.clientX - box.left) / box.width) * 100;
      const my = ((e.clientY - box.top) / box.height) * 100;
      card.style.setProperty('--mx', mx.toFixed(1) + '%');
      card.style.setProperty('--my', my.toFixed(1) + '%');
    }, { passive: true });
  });
}

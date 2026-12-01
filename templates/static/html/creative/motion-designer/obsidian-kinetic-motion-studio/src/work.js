// Kuroda & Voss — filterable work grid.

(function workGrid() {
  const grid = document.getElementById('workGrid');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll('.work-card'));
  const chips = Array.from(document.querySelectorAll('.chip[data-filter]'));
  const resultCount = document.getElementById('resultCount');
  const shownCount = document.getElementById('shownCount');
  const empty = document.getElementById('workEmpty');

  // counts from the actual markup
  const tally = { all: cards.length };
  cards.forEach((card) => {
    (card.dataset.cats || '').split(/\s+/).forEach((cat) => {
      if (!cat) return;
      tally[cat] = (tally[cat] || 0) + 1;
    });
  });
  chips.forEach((chip) => {
    const n = tally[chip.dataset.filter] || 0;
    const badge = chip.querySelector('.count');
    if (badge) badge.textContent = String(n).padStart(2, '0');
  });

  let busy = false;

  function apply(filter, instant) {
    if (busy && !instant) return;
    busy = true;
    const matches = cards.filter((card) =>
      filter === 'all' ? true : (card.dataset.cats || '').split(/\s+/).includes(filter)
    );

    chips.forEach((chip) => {
      const on = chip.dataset.filter === filter;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    const reveal = () => {
      cards.forEach((card) => {
        const on = matches.includes(card);
        card.classList.toggle('is-hidden', !on);
        card.classList.remove('is-filtering');
      });
      const n = matches.length;
      if (resultCount) resultCount.textContent = `${n} ${n === 1 ? 'project' : 'projects'}`;
      if (shownCount) shownCount.textContent = String(n).padStart(2, '0');
      if (empty) empty.classList.toggle('is-on', n === 0);
      busy = false;
    };

    if (instant) {
      reveal();
      return;
    }

    cards.forEach((card) => {
      if (!card.classList.contains('is-hidden')) card.classList.add('is-filtering');
    });
    setTimeout(reveal, 190);
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => apply(chip.dataset.filter));
  });

  // deep link: work.html?filter=film
  const initial = new URLSearchParams(window.location.search).get('filter');
  if (initial && (tally[initial] || initial === 'all')) apply(initial, true);
  else apply('all', true);

  window.__kvWork = { ready: true, cards: cards.length, apply };
})();

/* Vespera NYE — the lounge: ribbon, plates, mascot, the list. */

import { initPage, showToast } from './site.js';

initPage();

/* ---------------------------------------------------------------- ribbon */
(() => {
  document.querySelectorAll('.ribbon__row').forEach((row) => {
    const originals = [...row.children];
    originals.forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      row.append(clone);
    });
  });
})();

/* ---------------------------------------------------------------- mascot */
(() => {
  const face = document.querySelector('.mascot__face');
  const mascot = document.querySelector('.mascot');
  if (!face || !mascot) return;
  const pupils = [...document.querySelectorAll('[data-pupil]')];
  const watch = document.querySelector('[data-watch]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    pupils.forEach((p) => p.setAttribute('transform', 'translate(2,1)'));
    return;
  }
  let raf = 0;
  let px = innerWidth / 2;
  let py = innerHeight / 2;
  const tick = () => {
    raf = 0;
    const r = face.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = (px - cx) / (innerWidth / 2);
    const dy = (py - cy) / (innerHeight / 2);
    const mag = Math.min(1, Math.hypot(dx, dy));
    const ox = dx * 6.5 * mag;
    const oy = dy * 6.5 * mag;
    pupils.forEach((p) => p.setAttribute('transform', `translate(${ox.toFixed(2)},${oy.toFixed(2)})`));
    if (watch) {
      watch.textContent = dx < -0.28 ? 'the west rail' : dx > 0.28 ? 'the long bar' : 'the room';
    }
  };
  addEventListener('pointermove', (e) => {
    px = e.clientX;
    py = e.clientY;
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  mascot.addEventListener('pointerdown', () => {
    showToast('Vesper blinks once, slowly, and goes back to watching the tower.', { tone: 'note', time: 3000 });
    mascot.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(.97)' }, { transform: 'scale(1)' }],
      { duration: 420, easing: 'cubic-bezier(.22,.68,.28,1)' }
    );
  });
})();

/* ------------------------------------------------------------------ list */
(() => {
  const items = [
    { kind: 'cocktail', name: 'The Vespera', note: 'Gin, blanc de blancs, lemon oil, one olive', val: '€18' },
    { kind: 'cocktail', name: 'Halden Row', note: 'Rye, chestnut, orange bitters, a wide rock', val: '€17' },
    { kind: 'cocktail', name: 'Ninety-Six', note: 'Cognac, champagne, gold dust, served in a coupe', val: '€24' },
    { kind: 'cocktail', name: 'Last Lift', note: 'Mezcal, grapefruit, sea salt, no sugar', val: '€17' },
    { kind: 'cocktail', name: 'Winter Negroni', note: 'Campari, sweet vermouth, fig, orange peel', val: '€16' },
    { kind: 'cocktail', name: 'The Lamp Room', note: 'Aged rum, amaro, walnut, served warm', val: '€19' },
    { kind: 'cocktail', name: 'Cold Harbour', note: 'Vodka, oyster shell, dill, frozen glass', val: '€18' },
    { kind: 'cocktail', name: 'Half Past Midnight', note: 'Bourbon, black tea, honey, lemon', val: '€17' },
    { kind: 'zero', name: 'Tonic 34', note: 'Juniper, tonic, lime, cucumber', val: '€9' },
    { kind: 'zero', name: 'Cold Orchard', note: 'Pear, verbena, soda, a lot of ice', val: '€9' },
    { kind: 'zero', name: 'Midnight Fizz', note: 'Blackcurrant, soda, lemon, no alcohol', val: '€8' },
    { kind: 'zero', name: 'The Quiet One', note: 'Verjus, tonic, rosemary, grapefruit', val: '€9' },
    { kind: 'track', name: 'Harbour, 23:58', note: 'Nadia Ruiz Quartet · the tower pour theme', val: '4:12' },
    { kind: 'track', name: 'Rise', note: 'Nadia Ruiz Quartet · second set opener', val: '6:24' },
    { kind: 'track', name: 'After the Tower', note: 'Ilse Kade · solo saxophone, recorded live', val: '3:48' },
    { kind: 'track', name: 'Countdown — 10 to 0', note: 'The room, recorded on 31.12.25', val: '0:10' },
    { kind: 'track', name: 'Last Record', note: 'Elias Morn · plays at 00:24, no announcement', val: '5:02' },
  ];

  const kindLabel = { cocktail: 'Cocktail', zero: 'Zero-proof', track: 'Track' };
  const body = document.querySelector('[data-list-body]');
  const list = document.querySelector('[data-list]');
  const empty = document.querySelector('[data-empty]');
  const skeleton = document.querySelector('[data-skeleton]');
  const search = document.querySelector('[data-search]');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const clear = document.querySelector('[data-clear-filters]');
  const head = document.querySelector('.list__head');

  document.querySelectorAll('[data-filter] span').forEach((span) => {
    const kind = span.parentElement.dataset.filter;
    span.textContent = String(kind === 'all' ? items.length : items.filter((i) => i.kind === kind).length);
  });

  let active = 'all';
  let query = '';
  let timer = 0;
  let loading = 0;

  function matches(item) {
    if (active !== 'all' && item.kind !== active) return false;
    if (!query) return true;
    const hay = `${item.name} ${item.note} ${kindLabel[item.kind]}`.toLowerCase();
    return hay.includes(query);
  }

  function render() {
    const rows = items.filter(matches);
    body.innerHTML = '';
    rows.forEach((item, i) => {
      const row = document.createElement('article');
      row.className = 'row';
      row.style.animationDelay = `${Math.min(i * 24, 240)}ms`;
      row.innerHTML = `
        <div class="row__main">
          <div class="row__top">
            <span class="row__name">${item.name}</span>
            <span class="row__tag" data-kind="${item.kind}">${kindLabel[item.kind]}</span>
          </div>
          <span class="row__note">${item.note}</span>
        </div>
        <span class="row__val">${item.kind === 'track' ? `<b>${item.val}</b> min` : `<b>${item.val}</b>`}</span>`;
      body.append(row);
    });
    const none = rows.length === 0;
    empty.hidden = !none;
    if (head) head.style.display = none ? 'none' : '';
    list.hidden = none;
    if (none) {
      empty.querySelector('p').textContent = query
        ? `Try a different word, or clear the filter and start again.`
        : `That filter is empty tonight. Clear it and the rest of the list comes back.`;
    }
  }

  function refresh({ showSkeleton = true } = {}) {
    if (!showSkeleton) { render(); return; }
    const token = ++loading;
    skeleton.hidden = false;
    list.hidden = true;
    empty.hidden = true;
    head && (head.style.display = 'none');
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (token !== loading) return;
      skeleton.hidden = true;
      render();
    }, 460);
  }

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      active = btn.dataset.filter;
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      refresh();
    });
  });
  filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === active)));

  search.addEventListener('input', () => {
    query = search.value.trim().toLowerCase();
    refresh();
  });

  clear.addEventListener('click', () => {
    active = 'all';
    query = '';
    search.value = '';
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === 'all')));
    refresh();
    search.focus();
    showToast('Filters cleared. All seventeen items are back.', { tone: 'ok', time: 2600 });
  });

  render();
})();

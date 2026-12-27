/* Komorebi — the shelf: filters + loaf drawer */
(() => {
  const grid = document.querySelector('[data-grid]');
  if (!grid) return;
  const cards = [...grid.querySelectorAll('.cat-card')];
  const countEl = document.querySelector('[data-count]');
  const emptyEl = document.querySelector('[data-empty]');
  const resetEls = document.querySelectorAll('[data-reset]');
  const state = { type: 'all', flour: 'all', hydration: 'all' };

  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  cards.forEach(c => { c.dataset.slug = slug(c.dataset.name); c.id = c.dataset.slug; });

  const band = (n) => n <= 70 ? 'low' : n <= 80 ? 'mid' : 'high';

  const matches = (c) =>
    (state.type === 'all' || c.dataset.type === state.type) &&
    (state.flour === 'all' || c.dataset.flour === state.flour) &&
    (state.hydration === 'all' || band(Number(c.dataset.hydration)) === state.hydration);

  const visible = () => cards.filter(c => !c.hidden);

  const apply = () => {
    let n = 0;
    cards.forEach(c => {
      const ok = matches(c);
      c.hidden = !ok;
      if (ok) n++;
    });
    if (countEl) countEl.textContent = n === 1 ? '1 on the shelf' : `${n} on the shelf`;
    if (emptyEl) emptyEl.dataset.show = n === 0 ? 'true' : 'false';
    const dirty = state.type !== 'all' || state.flour !== 'all' || state.hydration !== 'all';
    resetEls.forEach(r => { r.hidden = !dirty; });
  };

  document.querySelectorAll('[data-filter]').forEach(el => {
    const key = el.dataset.filter;
    if (el.tagName === 'SELECT') {
      el.addEventListener('change', () => { state[key] = el.value; apply(); });
    } else {
      el.addEventListener('click', () => {
        state[key] = el.dataset.value;
        document.querySelectorAll(`[data-filter="${key}"]`).forEach(b => {
          if (b.tagName !== 'SELECT') b.setAttribute('aria-pressed', String(b === el));
        });
        apply();
      });
    }
  });

  const reset = () => {
    Object.keys(state).forEach(k => { state[k] = 'all'; });
    document.querySelectorAll('[data-filter]').forEach(el => {
      if (el.tagName === 'SELECT') el.value = 'all';
      else el.setAttribute('aria-pressed', String(el.dataset.value === 'all'));
    });
    apply();
  };
  resetEls.forEach(r => r.addEventListener('click', reset));

  /* ---------- drawer ---------- */
  const drawer = document.querySelector('[data-pdrawer]');
  const scrim = document.querySelector('[data-pdrawer-scrim]');
  if (!drawer) return;
  let current = null, lastFocus = null;

  const fill = (card) => {
    current = card;
    const d = card.dataset;
    drawer.querySelector('[data-pd-img]').src = d.img;
    drawer.querySelector('[data-pd-img]').alt = card.querySelector('.thumb img').alt;
    drawer.querySelector('[data-pd-type]').textContent =
      d.type === 'sourdough' ? 'Sourdough · long ferment' : d.type === 'brioche' ? 'Enriched · egg & butter' : 'Pastry · orchard fruit';
    drawer.querySelector('[data-pd-name]').textContent = d.name;
    drawer.querySelector('[data-pd-price]').textContent = '£' + d.price;
    drawer.querySelector('[data-pd-unit]').textContent = d.unit;
    drawer.querySelector('[data-pd-note]').textContent = card.querySelector('.cat-note').textContent;
    drawer.querySelector('[data-pd-flour]').textContent = d.flour.charAt(0).toUpperCase() + d.flour.slice(1);
    drawer.querySelector('[data-pd-hydration]').textContent = d.hydration + '%';
    drawer.querySelector('[data-pd-levain]').textContent = d.levain;
    drawer.querySelector('[data-pd-ferment]').textContent = d.ferment;
    drawer.querySelector('[data-pd-temp]').textContent = d.temp;
    drawer.querySelector('[data-pd-bake]').textContent = d.bake.replace('Out at ', '');
    drawer.querySelector('[data-pd-pairing]').textContent = d.pairing;
    drawer.querySelector('[data-pd-order]').href = 'visit.html?loaf=' + d.slug + '#preorder';
  };

  const openCard = (card) => {
    if (!card) return;
    lastFocus = document.activeElement;
    fill(card);
    drawer.dataset.open = 'true';
    scrim.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    window.history.replaceState(null, '', '#' + card.dataset.slug);
    const btn = drawer.querySelector('[data-pdrawer-close]');
    if (btn) setTimeout(() => btn.focus(), 160);
  };

  const closeDrawer = () => {
    drawer.dataset.open = 'false';
    scrim.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (location.hash) window.history.replaceState(null, '', location.pathname + location.search);
  };

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.cat-card');
    if (!card) return;
    e.preventDefault();
    openCard(card);
  });
  drawer.querySelectorAll('[data-pdrawer-close]').forEach(b => b.addEventListener('click', closeDrawer));
  scrim.addEventListener('click', closeDrawer);

  const step = (dir) => {
    const list = visible();
    if (!list.length) return;
    const i = list.indexOf(current);
    const next = list[(i + dir + list.length) % list.length];
    openCard(next);
  };
  const prev = drawer.querySelector('[data-pd-prev]');
  const next = drawer.querySelector('[data-pd-next]');
  if (prev) prev.addEventListener('click', () => step(-1));
  if (next) next.addEventListener('click', () => step(1));

  document.addEventListener('keydown', (e) => {
    if (drawer.dataset.open !== 'true') return;
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); }
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'Tab') {
      const f = [...drawer.querySelectorAll('a[href], button:not([disabled])')].filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* open from a link, e.g. index.html → loaves.html#rindle-rye */
  const fromHash = () => {
    const id = decodeURIComponent(location.hash.replace('#', ''));
    if (!id) return;
    const card = cards.find(c => c.dataset.slug === id);
    if (card) openCard(card);
  };
  fromHash();
  window.addEventListener('hashchange', fromHash);

  apply();
})();

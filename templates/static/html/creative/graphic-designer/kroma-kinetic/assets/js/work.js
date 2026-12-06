/* Kroma Kinetic — work page: filterable grid and the case-spec drawer. */
(function () {
  const KK = window.KK;
  if (!KK) return;
  const q = KK.q;
  const qa = KK.qa;
  const grid = q('#work-grid');
  if (!grid) return;

  const SPANS = ['w-7', 'w-5', 'w-5', 'w-7', 'w-6', 'w-6', 'w-6', 'w-6'];
  const all = KK.CASES;
  const chips = qa('[data-filter]');
  const countOut = q('[data-work-count]');
  let active = 'All';

  function spansFor(n) {
    if (n >= 8) return SPANS;
    if (n === 3) return ['w-4', 'w-4', 'w-4'];
    if (n === 2) return ['w-6', 'w-6'];
    return ['w-12'];
  }

  function two(n) {
    return String(n).padStart(2, '0');
  }

  function paintCounts() {
    ['All', 'Identity', 'Spatial', 'Signage'].forEach((cat) => {
      const n = cat === 'All' ? all.length : all.filter((c) => c.cat === cat).length;
      qa('[data-count="' + cat + '"]').forEach((el) => {
        el.textContent = two(n);
      });
    });
  }

  function render() {
    const list = active === 'All' ? all.slice() : all.filter((c) => c.cat === active);
    const spans = spansFor(list.length);
    grid.innerHTML = list
      .map((c, i) => KK.card(c))
      .join('');
    Array.from(grid.children).forEach((el, i) => {
      el.classList.add(spans[i] || 'w-4');
      el.style.animationDelay = Math.min(i * 60, 360) + 'ms';
    });
    if (countOut) countOut.textContent = 'Showing ' + two(list.length) + ' of ' + two(all.length);
    if (KK.observeReveals) KK.observeReveals(grid);
    if (!list.length) {
      grid.innerHTML = '<p class="work-empty">No cases in this category yet.</p>';
    }
  }

  paintCounts();
  render();

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const next = chip.getAttribute('data-filter');
      if (!next || next === active) return;
      active = next;
      chips.forEach((c) => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      render();
    });
  });

  /* ---- Case drawer ---- */
  const drawer = q('#spec');
  if (!drawer) return;
  const body = q('[data-spec-body]', drawer);
  const panel = q('.spec__panel', drawer);
  const closeBtn = q('.spec__close', drawer);
  const noOut = q('[data-spec-no]', drawer);
  let lastFocus = null;
  let current = null;

  function template(c) {
    const arrow = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" stroke="currentColor" stroke-width="1.5"/></svg>';
    const glyphs = c.glyphs
      .map(
        (g, i) =>
          '<div class="glyph"><b>' + g + '</b><span>GLYPH ' + two(i + 1) + '</span></div>'
      )
      .join('');
    const motion = c.motion
      .map((m) => '<li><b>' + m[0] + '</b><span>' + m[1] + '</span></li>')
      .join('');
    const specs = c.specs
      .map((row) => '<div><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>')
      .join('');
    const deliverables = c.deliverables.map((d) => '<span class="tag">' + d + '</span>').join('');
    const swatches = c.palette
      .map((hex) => '<span class="swatch"><i style="background:' + hex + '"></i>' + hex.toUpperCase() + '</span>')
      .join('');
    return (
      '<div class="spec__art" style="background:' + c.palette[0] + '">' + KKArt.render(c.art, c.id + '-spec') + '</div>' +
      '<p class="spec__cat"><span class="tag">' + c.cat + '</span><span>' + c.city + '</span><span>·</span><span>' + c.year + '</span></p>' +
      '<h2 id="spec-title">' + c.title + '</h2>' +
      '<p class="spec__lede">' + c.lede + '</p>' +
      '<div class="spec__section"><h3>The system</h3><p>' + c.system + '</p></div>' +
      '<div class="spec__section"><h3>Glyph set</h3><div class="glyphs">' + glyphs + '</div></div>' +
      '<div class="spec__section"><h3>Motion rules</h3><ul class="motion-list">' + motion + '</ul></div>' +
      '<div class="spec__section"><h3>Client specs</h3><dl class="spec-list">' + specs + '<div><dt>Client</dt><dd>' + c.client + '</dd></div></dl></div>' +
      '<div class="spec__section"><h3>Deliverables</h3><div class="deliverables">' + deliverables + '</div></div>' +
      '<div class="spec__section"><h3>Palette</h3><div class="swatches">' + swatches + '</div></div>' +
      '<div class="spec__cta"><a class="btn btn--primary" href="contact.html">Brief something like this ' + arrow + '</a>' +
      '<button class="btn btn--dotted" type="button" data-spec-close>Back to the grid</button></div>'
    );
  }

  function focusables() {
    return qa('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', panel)
      .filter((el) => el.offsetParent !== null);
  }

  function openSpec(id, opts) {
    const c = all.find((item) => item.id === id);
    if (!c) return;
    current = id;
    if (body) body.innerHTML = template(c);
    noOut.textContent = 'Case ' + c.no + ' / ' + c.cat;
    const scroll = q('.spec__scroll', drawer);
    if (scroll) scroll.scrollTop = 0;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    if (!(opts && opts.keepHash)) {
      history.replaceState(null, '', '#' + id);
    }
    window.setTimeout(() => closeBtn && closeBtn.focus(), 80);
  }

  function closeSpec() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    current = null;
  }

  grid.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-case]');
    if (!trigger) return;
    e.preventDefault();
    openSpec(trigger.getAttribute('data-open-case'));
  });

  drawer.addEventListener('click', (e) => {
    if (e.target.closest('[data-spec-close]')) {
      e.preventDefault();
      closeSpec();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSpec();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('hashchange', () => {
    const m = location.hash.match(/^#kk-\d{2}$/);
    if (m) openSpec(location.hash.slice(1), { keepHash: true });
    else closeSpec();
  });

  const initial = location.hash.match(/^#kk-\d{2}$/);
  if (initial) {
    window.setTimeout(() => openSpec(initial[0].slice(1), { keepHash: true }), 240);
  }
})();

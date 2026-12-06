/*
 * Command palette — WAI-ARIA APG combobox + listbox inside a modal dialog.
 * Zero dependencies, ES module.
 *
 * Markup contract: a root element containing [data-pp-open] triggers, and a
 * [data-pp-layer] overlay with the dialog, input, list and live region.
 * The overlay is moved to <body> so it can sit above the page it dims.
 *
 *   const palette = createCommandPalette(document.querySelector('.p-palette'), {
 *     items: [{ label: 'New file', group: 'File', run: () => {} }],
 *   });
 *
 * Keyboard: ⌘K / Ctrl+K toggles, ↑ ↓ roving selection, Enter runs, Esc closes
 * and returns focus to the element that opened it.
 */
export function createCommandPalette(root, { items = [], onEvent = () => {} } = {}) {
  const layer = root.querySelector('[data-pp-layer]');
  const dialog = root.querySelector('[data-pp-dialog]');
  const input = root.querySelector('[data-pp-input]');
  const list = root.querySelector('[data-pp-list]');
  const empty = root.querySelector('[data-pp-empty]');
  const emptyQuery = root.querySelector('[data-pp-query]');
  const countEl = root.querySelector('[data-pp-count]');
  const statusEl = root.querySelector('[data-pp-status]');
  const closeBtn = root.querySelector('[data-pp-close-btn]');
  const triggers = Array.from(document.querySelectorAll('[data-pp-open]'));

  document.body.appendChild(layer);

  let open = false;
  let opener = null;
  let active = 0;
  let results = [];
  let closeTimer = 0;
  let lastClose = null;

  const emit = (type, detail = {}) => onEvent({ type, ...detail });

  /* ---------- fuzzy matching: subsequence with word-start + streak bonuses ---------- */

  function match(query, label, keywords = '') {
    if (!query) return { score: 0, hits: [] };
    const q = query.toLowerCase();
    const text = label.toLowerCase();
    let qi = 0;
    let score = 0;
    let streak = 0;
    let last = -2;
    const hits = [];
    for (let i = 0; i < text.length && qi < q.length; i += 1) {
      if (text[i] !== q[qi]) continue;
      const wordStart = i === 0 || /[\s\-_/.>]/.test(text[i - 1]);
      score += wordStart ? 9 : 1;
      streak = i === last + 1 ? streak + 1 : 0;
      score += streak * 4;
      hits.push(i);
      last = i;
      qi += 1;
    }
    if (qi === q.length) return { score: score - text.length * 0.05, hits };
    const kw = keywords.toLowerCase();
    if (kw && kw.includes(q)) return { score: 1, hits: [] };
    return null;
  }

  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  function marked(label, hits) {
    if (!hits.length) return escapeHtml(label);
    const set = new Set(hits);
    let out = '';
    let run = '';
    let inMark = false;
    for (let i = 0; i < label.length; i += 1) {
      const on = set.has(i);
      if (on !== inMark) {
        out += inMark ? `<mark>${escapeHtml(run)}</mark>` : escapeHtml(run);
        run = '';
        inMark = on;
      }
      run += label[i];
    }
    out += inMark ? `<mark>${escapeHtml(run)}</mark>` : escapeHtml(run);
    return out;
  }

  /* ---------- rendering ---------- */

  function render() {
    const q = input.value.trim();
    results = items
      .map((item, index) => {
        const m = match(q, item.label, item.keywords || '');
        return m ? { item, index, ...m } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || a.index - b.index);

    active = results.length ? Math.min(active, results.length - 1) : -1;

    list.innerHTML = results
      .map((r, i) => {
        const group = r.item.group || 'Command';
        return `<li class="pp-opt" id="pp-opt-${i}" role="option" aria-selected="false" data-index="${i}">
          <svg class="pp-opt-ico" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 8h7M8.5 5.5 11 8l-2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="pp-opt-label">${marked(r.item.label, r.hits)}</span>
          <span class="pp-opt-meta"><span class="pp-group-tag">${escapeHtml(group)}</span></span>
        </li>`;
      })
      .join('');

    const hasResults = results.length > 0;
    list.hidden = !hasResults;
    empty.hidden = hasResults;
    emptyQuery.textContent = q;

    if (hasResults) {
      setActive(active, { scroll: false });
    } else {
      input.removeAttribute('aria-activedescendant');
    }

    countEl.textContent = q
      ? `${results.length} of ${items.length}`
      : `${items.length} commands`;

    if (statusEl.textContent !== `${results.length} commands available`) {
      statusEl.textContent = q ? `${results.length} commands match ${q}` : `${items.length} commands available`;
    }

    emit('filter', { query: q, results: results.length });
  }

  function setActive(index, { scroll = true } = {}) {
    if (!results.length) return;
    active = ((index % results.length) + results.length) % results.length;
    const options = list.querySelectorAll('[role="option"]');
    options.forEach((el, i) => el.setAttribute('aria-selected', String(i === active)));
    const id = `pp-opt-${active}`;
    input.setAttribute('aria-activedescendant', id);
    if (scroll) options[active].scrollIntoView({ block: 'nearest' });
    emit('active', { id, index: active });
  }

  /* ---------- open / close ---------- */

  function openPalette() {
    if (open) return;
    open = true;
    window.clearTimeout(closeTimer);
    opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    layer.hidden = false;
    layer.classList.remove('is-closing');
    document.body.classList.add('pp-lock');
    input.value = '';
    active = 0;
    render();
    input.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => input.focus());
    emit('open', { opener: opener ? opener.tagName : null });
  }

  function closePalette(reason = 'programmatic') {
    if (!open) return;
    open = false;
    input.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('pp-lock');
    layer.classList.add('is-closing');

    if (opener && document.contains(opener) && typeof opener.focus === 'function') {
      opener.focus();
    }
    lastClose = {
      reason,
      restored: !!opener && document.activeElement === opener,
    };

    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      layer.hidden = true;
      layer.classList.remove('is-closing');
    }, 140);

    emit('close', { reason, restored: lastClose.restored });
  }

  function runActive() {
    const r = results[active];
    if (!r) return;
    const item = r.item;
    closePalette('run');
    emit('select', { label: item.label });
    if (typeof item.run === 'function') item.run(item);
  }

  /* ---------- input ---------- */

  input.addEventListener('input', () => {
    active = 0;
    render();
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!results.length) return;
      setActive(active + 1);
      emit('key', { key: 'ArrowDown' });
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!results.length) return;
      setActive(active - 1);
      emit('key', { key: 'ArrowUp' });
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runActive();
    }
  });

  list.addEventListener('mousedown', (event) => event.preventDefault());
  list.addEventListener('click', (event) => {
    const option = event.target.closest('[role="option"]');
    if (!option) return;
    active = Number(option.dataset.index);
    runActive();
  });
  list.addEventListener('mousemove', (event) => {
    const option = event.target.closest('[role="option"]');
    if (!option) return;
    const i = Number(option.dataset.index);
    if (i !== active) setActive(i, { scroll: false });
  });

  /* ---------- dialog: Esc, backdrop, focus trap ---------- */

  function focusables() {
    return Array.from(layer.querySelectorAll('input, button, [href], [tabindex]:not([tabindex="-1"])'))
      .filter((el) => !el.disabled && el.getClientRects().length > 0)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
  }

  layer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closePalette('escape');
      return;
    }
    if (event.key !== 'Tab') return;
    const f = focusables();
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === input)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!f.includes(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Tab' && document.activeElement === closeBtn && !event.shiftKey) {
      event.preventDefault();
      input.focus();
    }
  });

  layer.querySelector('[data-pp-close]').addEventListener('click', () => closePalette('backdrop'));
  closeBtn.addEventListener('click', () => closePalette('button'));

  triggers.forEach((trigger) => trigger.addEventListener('click', openPalette));

  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
      const otherModal = Array.from(document.querySelectorAll('[aria-modal="true"]'))
        .some((el) => !layer.contains(el) && el.getClientRects().length > 0);
      if (otherModal) return;
      event.preventDefault();
      if (open) closePalette('shortcut');
      else openPalette();
    }
  });

  return {
    open: openPalette,
    close: closePalette,
    isOpen: () => open,
    snapshot: () => ({
      open,
      query: input.value,
      results: results.length,
      total: items.length,
      activeId: input.getAttribute('aria-activedescendant'),
      activeLabel: results[active] ? results[active].item.label : null,
      expanded: input.getAttribute('aria-expanded'),
      lastClose,
      focusInside: layer.contains(document.activeElement),
    }),
  };
}

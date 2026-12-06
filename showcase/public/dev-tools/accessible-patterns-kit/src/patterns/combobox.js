/*
 * Accessible combobox / autocomplete — WAI-ARIA APG combobox pattern.
 * No dependencies, ES module.
 *
 * Markup contract: input[role="combobox"][aria-controls] + ul[role="listbox"]
 * inside a positioned wrapper. Options are rendered by this module.
 *
 *   const combo = createCombobox(document.querySelector('.p-combobox'), {
 *     options: [{ label: 'Lisbon', meta: 'Portugal' }],
 *   });
 *
 * Focus never leaves the input: ↑ ↓ move aria-activedescendant, Enter commits,
 * Escape dismisses, and the live region reports the match count.
 */
export function createCombobox(root, { options = [], onEvent = () => {} } = {}) {
  const input = root.querySelector('[data-pc-input]');
  const list = root.querySelector('[data-pc-list]');
  const empty = root.querySelector('[data-pc-empty]');
  const emptyQuery = root.querySelector('[data-pc-query]');
  const statusEl = root.querySelector('[data-pc-status]');
  const selectedEl = root.querySelector('[data-pc-selected]');
  const selectedName = root.querySelector('[data-pc-selected-name]');
  const selectedRegion = root.querySelector('[data-pc-selected-region]');
  const clearBtn = root.querySelector('[data-pc-clear]');

  let open = false;
  let active = -1;
  let results = [];
  let selected = null;

  const emit = (type, detail = {}) => onEvent({ type, ...detail });
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- filtering ---------- */

  function match(option, query) {
    const q = query.trim().toLowerCase();
    if (!q) return { option, rank: 0, at: -1 };
    const label = option.label.toLowerCase();
    const at = label.indexOf(q);
    if (at === 0) return { option, rank: 0, at };
    if (at > 0 && /[\s-]/.test(label[at - 1])) return { option, rank: 1, at };
    if (at > 0) return { option, rank: 2, at };
    if ((option.meta || '').toLowerCase().includes(q)) return { option, rank: 3, at: -1 };
    return null;
  }

  function render() {
    const q = input.value.trim();
    results = options
      .map((option) => match(option, q))
      .filter(Boolean)
      .sort((a, b) => a.rank - b.rank || a.option.label.localeCompare(b.option.label));

    list.innerHTML = results
      .map((r, i) => {
        const at = r.at;
        const label = r.option.label;
        let inner = escapeHtml(label);
        if (at >= 0) {
          inner = escapeHtml(label.slice(0, at))
            + `<mark>${escapeHtml(label.slice(at, at + q.length))}</mark>`
            + escapeHtml(label.slice(at + q.length));
        }
        return `<li class="pc-opt" id="pc-opt-${i}" role="option" aria-selected="false" data-index="${i}">
          <span class="pc-opt-city">${inner}</span>
          <span class="pc-opt-region">${escapeHtml(r.option.meta || '')}</span>
        </li>`;
      })
      .join('');

    const has = results.length > 0;
    empty.hidden = has || !open;
    emptyQuery.textContent = q;
    list.hidden = !has || !open;

    if (open) {
      statusEl.textContent = has
        ? `${results.length} of ${options.length} matches`
        : `No matches for ${q}`;
      if (has) setActive(0, { scroll: false });
      else {
        active = -1;
        input.removeAttribute('aria-activedescendant');
      }
    } else {
      statusEl.textContent = selected ? `Selected ${selected.label}` : `${options.length} cities`;
    }

    clearBtn.hidden = input.value.length === 0;
    emit('filter', { query: q, results: results.length });
  }

  function setActive(index, { scroll = true } = {}) {
    if (!results.length) return;
    active = ((index % results.length) + results.length) % results.length;
    const nodes = list.querySelectorAll('[role="option"]');
    nodes.forEach((node, i) => node.setAttribute('aria-selected', String(i === active)));
    input.setAttribute('aria-activedescendant', `pc-opt-${active}`);
    if (scroll) nodes[active].scrollIntoView({ block: 'nearest' });
    emit('active', { id: `pc-opt-${active}`, index: active });
  }

  /* ---------- state ---------- */

  function openList() {
    if (open) return;
    open = true;
    input.setAttribute('aria-expanded', 'true');
    render();
    emit('open');
  }

  function closeList(reason = 'programmatic') {
    if (!open) return;
    open = false;
    active = -1;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    list.hidden = true;
    empty.hidden = true;
    statusEl.textContent = selected ? `Selected ${selected.label}` : `${options.length} cities`;
    emit('close', { reason });
  }

  function commit(index) {
    const r = results[index];
    if (!r) return;
    selected = r.option;
    input.value = r.option.label;
    clearBtn.hidden = false;
    selectedName.textContent = r.option.label;
    selectedRegion.textContent = r.option.meta ? `· ${r.option.meta}` : '';
    selectedEl.hidden = false;
    closeList('commit');
    statusEl.textContent = `Selected ${selected.label}`;
    emit('select', { label: selected.label });
  }

  function clearSelection() {
    input.value = '';
    selected = null;
    selectedEl.hidden = true;
    clearBtn.hidden = true;
    active = -1;
    render();
    emit('clear');
  }

  /* ---------- events ---------- */

  input.addEventListener('focus', () => openList());
  input.addEventListener('click', () => openList());

  input.addEventListener('input', () => {
    selected = null;
    selectedEl.hidden = true;
    render();
    if (!open) openList();
    else { list.hidden = !results.length; empty.hidden = !!results.length || !input.value; }
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) openList();
      else if (results.length) setActive(active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) openList();
      else if (results.length) setActive(active - 1);
    } else if (event.key === 'Enter') {
      if (open && active >= 0) {
        event.preventDefault();
        commit(active);
      }
    } else if (event.key === 'Escape') {
      event.preventDefault();
      if (open) closeList('escape');
      else clearSelection();
    } else if (event.key === 'Tab') {
      closeList('blur');
    }
  });

  input.addEventListener('blur', () => {
    window.setTimeout(() => {
      if (!root.contains(document.activeElement)) closeList('blur');
    }, 90);
  });

  list.addEventListener('mousedown', (event) => event.preventDefault());
  list.addEventListener('click', (event) => {
    const option = event.target.closest('[role="option"]');
    if (!option) return;
    active = Number(option.dataset.index);
    commit(active);
    input.focus();
  });
  list.addEventListener('mousemove', (event) => {
    const option = event.target.closest('[role="option"]');
    if (!option) return;
    const i = Number(option.dataset.index);
    if (i !== active) setActive(i, { scroll: false });
  });

  clearBtn.addEventListener('click', () => {
    clearSelection();
    input.focus();
  });

  return {
    openList,
    closeList,
    snapshot: () => ({
      open,
      expanded: input.getAttribute('aria-expanded'),
      activeId: input.getAttribute('aria-activedescendant'),
      results: results.length,
      total: options.length,
      value: input.value,
      selected: selected ? selected.label : null,
      listHidden: list.hidden,
      focusOnInput: document.activeElement === input,
      status: statusEl.textContent,
    }),
  };
}

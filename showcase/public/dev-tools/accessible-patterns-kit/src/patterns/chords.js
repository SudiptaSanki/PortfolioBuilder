/*
 * Keyboard shortcut & chord registry — sequences, input guard, live readout.
 * No dependencies, ES module.
 *
 *   const chords = createChordRegistry(document.querySelector('.p-chords'), {
 *     bindings: [
 *       { keys: 'g h', label: 'Go home', run: () => scrollTo(0, 0) },
 *       { keys: 'mod+k', label: 'Command palette', run: openPalette, allowInInput: true },
 *     ],
 *   });
 *
 * A sequence waits 800ms for its next key. Plain keys are ignored while an
 * input, textarea, select or contenteditable has focus; bindings marked
 * allowInInput still fire. Escape drops a pending sequence.
 */
export function createChordRegistry(root, { bindings = [], onEvent = () => {} } = {}) {
  const listEl = root.querySelector('[data-ch-bindings]');
  const bufferEl = root.querySelector('[data-ch-buffer]');
  const resultEl = root.querySelector('[data-ch-result]');
  const guardEl = root.querySelector('[data-ch-guard]');
  const logEl = root.querySelector('[data-ch-log]');

  const TIMEOUT = 800;
  const bindingsParsed = bindings.map((b) => ({ ...b, tokens: b.keys.trim().split(/\s+/) }));
  let buffer = [];
  let timer = 0;
  let blocked = 0;
  let fired = 0;
  let lastFired = null;
  let lastResult = 'Nothing pressed yet';

  const emit = (type, detail = {}) => onEvent({ type, ...detail });
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- rendering ---------- */

  function renderBindings() {
    listEl.innerHTML = bindingsParsed.map((b) => `
      <li class="ch-binding" data-binding="${escapeHtml(b.keys)}">
        <span class="ch-keys">${b.tokens.map((t) => `<kbd>${escapeHtml(t)}</kbd>`).join('')}</span>
        <span class="ch-name">${escapeHtml(b.label)}</span>
      </li>`).join('');
  }

  function clearRowStates() {
    listEl.querySelectorAll('.ch-binding').forEach((row) => {
      row.classList.remove('is-pending', 'is-fired');
    });
  }

  function renderBuffer() {
    if (!buffer.length) {
      bufferEl.innerHTML = '<span class="ch-buffer-empty">Waiting for a key</span>';
      clearRowStates();
      return;
    }
    bufferEl.innerHTML = buffer
      .map((t, i) => `${i ? '<span class="ch-arrow" aria-hidden="true">then</span>' : ''}<span class="ch-chip">${escapeHtml(t)}</span>`)
      .join('');
    listEl.querySelectorAll('.ch-binding').forEach((row) => {
      const key = row.dataset.binding;
      const isPrefix = key === buffer.join(' ') || key.startsWith(`${buffer.join(' ')} `);
      row.classList.toggle('is-pending', isPrefix);
      row.classList.remove('is-fired');
    });
  }

  function setResult(text, state = '') {
    lastResult = text;
    resultEl.textContent = text;
    resultEl.classList.remove('is-good', 'is-pending', 'is-miss');
    if (state) resultEl.classList.add(`is-${state}`);
  }

  function log(keys, label) {
    const li = document.createElement('li');
    const now = new Date();
    const time = [now.getHours(), now.getMinutes(), now.getSeconds()].map((n) => String(n).padStart(2, '0')).join(':');
    li.innerHTML = `<span class="ch-log-time">${time}</span><span class="ch-log-keys">${escapeHtml(keys)}</span><span class="ch-log-label">${escapeHtml(label)}</span>`;
    logEl.prepend(li);
    while (logEl.children.length > 6) logEl.lastElementChild.remove();
  }

  function updateGuard() {
    guardEl.textContent = `${blocked} blocked`;
  }

  /* ---------- matching ---------- */

  function prefixMatches(tokens) {
    const joined = tokens.join(' ');
    return bindingsParsed.filter((b) => b.keys === joined || b.keys.startsWith(`${joined} `));
  }

  function exactMatch(tokens) {
    const joined = tokens.join(' ');
    return bindingsParsed.find((b) => b.keys === joined);
  }

  function isEditable(el) {
    if (!el || !(el instanceof Element)) return false;
    return el.matches('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
  }

  function clearTimer() {
    window.clearTimeout(timer);
    timer = 0;
  }

  function resetBuffer() {
    buffer = [];
    renderBuffer();
  }

  function fire(binding) {
    fired += 1;
    lastFired = { keys: binding.keys, label: binding.label };
    setResult(`${binding.keys} → ${binding.label}`, 'good');
    log(binding.keys, binding.label);
    const row = listEl.querySelector(`.ch-binding[data-binding="${binding.keys}"]`);
    if (row) {
      row.classList.add('is-fired');
      window.setTimeout(() => { row.classList.remove('is-fired'); }, 650);
    }
    resetBuffer();
    clearTimer();
    emit('fire', { keys: binding.keys, label: binding.label });
    if (typeof binding.run === 'function') binding.run(binding);
  }

  /* ---------- keyboard ---------- */

  function tokenFor(event) {
    const key = event.key;
    if (event.metaKey || event.ctrlKey) return `mod+${key.toLowerCase()}`;
    if (event.altKey) return `alt+${key.toLowerCase()}`;
    return key.length === 1 ? key.toLowerCase() : key;
  }

  function modalOpen() {
    return Array.from(document.querySelectorAll('[aria-modal="true"]')).some((el) => el.getClientRects().length > 0);
  }

  document.addEventListener('keydown', (event) => {
    if (event.repeat || ['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(event.key)) return;
    if (modalOpen()) return;

    const editable = isEditable(event.target);
    const token = tokenFor(event);

    if (event.key === 'Escape' && buffer.length) {
      event.preventDefault();
      clearTimer();
      resetBuffer();
      setResult('Sequence cancelled', 'miss');
      emit('cancel');
      return;
    }

    if (editable && !bindingsParsed.some((b) => b.allowInInput && b.tokens[0] === token)) {
      if (prefixMatches([token]).length) {
        blocked += 1;
        updateGuard();
        emit('blocked', { key: token, blocked });
        return;
      }
      return;
    }

    const candidate = [...buffer, token];
    const exact = exactMatch(candidate);

    if (exact) {
      event.preventDefault();
      fire(exact);
      return;
    }

    const partial = prefixMatches(candidate);
    if (partial.length) {
      event.preventDefault();
      buffer = candidate;
      renderBuffer();
      setResult(`${buffer.join(' ')} · ${partial.length} binding${partial.length > 1 ? 's' : ''} start here`, 'pending');
      clearTimer();
      timer = window.setTimeout(() => {
        setResult(`${buffer.join(' ')} timed out`, 'miss');
        resetBuffer();
        emit('timeout');
      }, TIMEOUT);
      emit('pending', { keys: buffer.join(' '), matches: partial.length });
      return;
    }

    if (!buffer.length) {
      setResult(`No binding for ${token}`, 'miss');
      emit('miss', { key: token });
      return;
    }

    const abandoned = buffer.join(' ');
    clearTimer();
    resetBuffer();
    setResult(`No binding for ${abandoned} ${token}`, 'miss');
    emit('miss', { key: token });
  });

  renderBindings();
  updateGuard();

  return {
    snapshot: () => ({
      pending: buffer.join(' '),
      prefixMatches: buffer.length ? prefixMatches(buffer).length : 0,
      blocked,
      fired,
      bindings: bindingsParsed.length,
      lastFired,
      lastResult,
      logCount: logEl.children.length,
      guardActive: isEditable(document.activeElement),
    }),
  };
}

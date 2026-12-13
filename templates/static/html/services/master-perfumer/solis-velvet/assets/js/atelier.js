/* Solis Velvet — atelier: three-step box builder with a live preview. */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const SIZES = {
    petite: { name: 'Petite', price: 164, cap: 2, code: 'Box 01 · Petite' },
    grand: { name: 'Grand', price: 248, cap: 3, code: 'Box 02 · Grand' },
    atelier: { name: 'Atelier', price: 396, cap: 6, code: 'Box 03 · Atelier' }
  };
  const SCENT_NAMES = { pine: 'Winter Pine', fig: 'Midnight Fig', citrus: 'Frosted Citrus', cedar: 'Smoked Cedar' };
  const SEAL = 4;

  const state = {
    step: 1,
    size: null,
    scents: [],
    engrave: '',
    font: 'roman',
    wrap: true,
    seal: false
  };

  const panels = $$('[data-panel]');
  const stepperBtns = $$('[data-step]');
  const stepOrder = [1, 2, 3];

  /* ---------------- preview ---------------- */
  const previewArt = $('#preview-art');
  const previewTags = $('#preview-tags');
  const previewCode = $('#preview-code');
  const previewName = $('#preview-name');
  const previewContents = $('#preview-contents');
  const previewEngraveLine = $('#preview-engrave-line');
  const previewWrap = $('#preview-wrap');
  const previewSeal = $('#preview-seal');
  const previewTotal = $('#preview-total');
  const previewEngraving = $('#preview-engraving');

  function money(n) { return '€' + n; }

  function totals() {
    const size = state.size ? SIZES[state.size] : null;
    const base = size ? size.price : 0;
    const wrapCost = state.wrap && size && base < 120 ? 8 : 0;
    const sealCost = state.seal ? SEAL : 0;
    return { base, wrapCost, sealCost, total: base + wrapCost + sealCost };
  }

  function paintPreview() {
    const size = state.size ? SIZES[state.size] : null;
    const t = totals();

    previewCode.textContent = size ? size.code : 'Box 01 · Not chosen yet';
    previewName.textContent = size ? `The ${size.name} box` : 'Your box';
    previewContents.textContent = state.scents.length
      ? state.scents.map((s) => SCENT_NAMES[s]).join(', ')
      : (size ? `Room for ${size.cap}` : 'Nothing yet');
    previewEngraveLine.textContent = state.engrave.trim() ? `“${state.engrave.trim()}”` : 'None';
    previewWrap.textContent = state.wrap
      ? (!size ? 'Linen · included' : (t.base >= 120 ? 'Linen · included' : 'Linen · €8'))
      : 'No wrap';
    previewSeal.textContent = state.seal ? `Beeswax · ${money(SEAL)}` : 'No seal';
    previewTotal.textContent = money(t.total);

    previewTags.innerHTML = '';
    if (size && state.wrap) addTag('Linen');
    if (size && state.seal) addTag('Wax seal');
    if (size && state.engrave.trim()) addTag('Engraved');

    // the box itself
    const kind = state.size || 'petite';
    previewArt.innerHTML = window.SV.box(kind);
    const art = $('.art', previewArt);
    if (art) art.style.height = state.size === 'atelier' ? 'clamp(220px, 26vw, 290px)' : '';

    if (state.engrave.trim()) {
      previewEngraving.textContent = state.engrave.trim().toUpperCase();
      previewEngraving.style.fontFamily = state.font === 'mono' ? "'Commit Mono', monospace" : '';
      previewEngraving.classList.add('is-in');
    } else {
      previewEngraving.classList.remove('is-in');
    }
  }

  function addTag(text) {
    const s = document.createElement('span');
    s.className = 'preview-tag';
    s.textContent = text;
    previewTags.appendChild(s);
  }

  /* ---------------- stepper ---------------- */
  function paintStepper() {
    stepperBtns.forEach((b) => {
      const n = Number(b.dataset.step);
      b.setAttribute('aria-current', n === state.step ? 'step' : 'false');
      b.classList.toggle('is-done', n < state.step);
    });
  }

  function showStep(n, opts) {
    const o = opts || {};
    state.step = n;
    panels.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.panel) === n));
    paintStepper();
    const panel = $(`[data-panel="${n}"]`);
    if (panel && o.scroll) {
      const y = panel.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    const first = panel ? $('input, button, select, textarea', panel) : null;
    if (o.focus && first) first.focus({ preventScroll: true });
  }

  function stepOneValid(silent) {
    if (!state.size) {
      if (!silent) window.SVtoast('Pick a box first', 'Petite, Grand or Atelier. Any of them works.', { icon: false });
      return false;
    }
    if (!state.scents.length) {
      if (!silent) window.SVtoast('The box is empty', 'Choose at least one scent to go inside.', { icon: false });
      return false;
    }
    return true;
  }

  stepperBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const n = Number(b.dataset.step);
      if (n === state.step) return;
      if (n > 1 && !stepOneValid(false)) return;
      showStep(n, { focus: true });
    });
  });

  $$('[data-next]').forEach((b) => b.addEventListener('click', () => {
    if (state.step === 1 && !stepOneValid(false)) return;
    showStep(Number(b.dataset.next), { focus: true, scroll: window.innerWidth < 700 });
  }));
  $$('[data-back]').forEach((b) => b.addEventListener('click', () => showStep(Number(b.dataset.back), { focus: true })));

  /* ---------------- size ---------------- */
  const sizeBtns = $$('[data-size]');
  const pickCount = $('#pick-count');
  const pickCap = $('#pick-cap');
  const scentBtns = $$('[data-scent]');

  function paintPicks() {
    const size = state.size ? SIZES[state.size] : null;
    pickCap.textContent = size ? size.cap : '—';
    pickCount.textContent = state.scents.length;
    scentBtns.forEach((b) => b.setAttribute('aria-pressed', state.scents.includes(b.dataset.scent) ? 'true' : 'false'));
    sizeBtns.forEach((b) => b.setAttribute('aria-pressed', state.size === b.dataset.size ? 'true' : 'false'));
  }

  sizeBtns.forEach((b) => b.addEventListener('click', () => {
    const key = b.dataset.size;
    state.size = key;
    const cap = SIZES[key].cap;
    if (state.scents.length > cap) {
      state.scents = state.scents.slice(0, cap);
      window.SVtoast('The box got smaller', `A ${SIZES[key].name} holds ${cap}, so the last one came out.`, { icon: false });
    }
    paintPicks();
    paintPreview();
  }));

  scentBtns.forEach((b) => b.addEventListener('click', () => {
    const key = b.dataset.scent;
    if (state.scents.includes(key)) {
      state.scents = state.scents.filter((s) => s !== key);
    } else {
      if (!state.size) {
        window.SVtoast('Choose a box first', 'Then we will know how many bottles fit.', { icon: false });
        return;
      }
      const cap = SIZES[state.size].cap;
      if (state.scents.length >= cap) {
        window.SVtoast(`A ${SIZES[state.size].name} holds ${cap}`, `Take one out, or choose a bigger box.`, { icon: false });
        return;
      }
      state.scents.push(key);
    }
    paintPicks();
    paintPreview();
  }));

  /* ---------------- engraving ---------------- */
  const engraveInput = $('#engrave');
  const engraveCount = $('#engrave-count');
  const engravePreview = $('#engrave-preview');
  const engravePreviewText = $('#engrave-preview-text');
  const fontBtns = $$('[data-font]');

  function paintEngrave() {
    engraveCount.textContent = String(engraveInput.value.length);
    engravePreviewText.textContent = engraveInput.value.trim() || 'Your text, cut here';
    engravePreview.classList.toggle('is-mono', state.font === 'mono');
    fontBtns.forEach((b) => b.setAttribute('aria-pressed', b.dataset.font === state.font ? 'true' : 'false'));
    state.engrave = engraveInput.value;
    paintPreview();
  }

  if (engraveInput) {
    engraveInput.addEventListener('input', () => {
      const clean = engraveInput.value.replace(/[^A-Za-zÀ-ÿ0-9 .,'&-]/g, '');
      if (clean !== engraveInput.value) engraveInput.value = clean;
      paintEngrave();
    });
  }
  fontBtns.forEach((b) => b.addEventListener('click', () => { state.font = b.dataset.font; paintEngrave(); }));

  /* ---------------- toggles ---------------- */
  $$('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.toggle;
      const on = btn.getAttribute('aria-checked') !== 'true';
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
      state[key] = on;
      paintPreview();
      window.SVtoast(on ? `${key === 'wrap' ? 'Linen wrap' : 'Wax seal'} added` : `${key === 'wrap' ? 'Linen wrap' : 'Wax seal'} removed`,
        key === 'wrap' ? 'Wrapped by hand on the long table.' : 'A beeswax stamp with the house mark and the year.',
        { icon: false, duration: 2400 });
    });
  });

  /* ---------------- form ---------------- */
  const form = $('#concierge-form');
  const dateInput = $('#c-date');

  (function dates() {
    if (!dateInput) return;
    const now = new Date();
    const iso = (d) => d.toISOString().slice(0, 10);
    const cutoff = `${now.getFullYear()}-12-17`;
    dateInput.min = iso(now);
    dateInput.max = cutoff;
    if (dateInput.value === '') dateInput.value = '';
  })();

  function setError(fieldName, bad) {
    const field = $(`[data-field="${fieldName}"]`);
    if (!field) return;
    field.classList.toggle('has-error', bad);
  }

  function validateForm() {
    const name = $('#c-name');
    const email = $('#c-email');
    const date = $('#c-date');
    let ok = true;
    let firstBad = null;

    if (!name || name.value.trim().length < 2) { setError('name', true); ok = false; firstBad = firstBad || name; }
    else setError('name', false);

    const ev = email ? email.value.trim() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ev)) { setError('email', true); ok = false; firstBad = firstBad || email; }
    else setError('email', false);

    const dv = date ? date.value : '';
    let dateBad = !dv;
    if (dv) {
      const d = new Date(dv + 'T12:00:00');
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const cutoff = new Date(date ? date.max + 'T23:59:59' : '');
      if (isNaN(d.getTime()) || d < today || (date.max && d > cutoff)) dateBad = true;
    }
    if (dateBad) { setError('date', true); ok = false; firstBad = firstBad || date; }
    else setError('date', false);

    const card = $('#c-card');
    if (card && card.value.length > 140) { setError('card', true); ok = false; firstBad = firstBad || card; }
    else setError('card', false);

    if (!ok && firstBad) firstBad.focus({ preventScroll: false });
    return ok;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!stepOneValid(false)) { showStep(1, { focus: true }); return; }
      if (!validateForm()) {
        window.SVtoast('Two things to fix', 'Have a look at the fields marked in magenta.', { icon: false });
        return;
      }
      send();
    });
    ['#c-name', '#c-email', '#c-date', '#c-card'].forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      el.addEventListener('input', () => {
        const f = el.closest('.field');
        if (f) f.classList.remove('has-error');
      });
    });
  }

  function send() {
    const t = totals();
    const size = SIZES[state.size];
    const ledger = $('#sent-ledger');
    if (ledger) {
      const rows = [
        ['Box', `${size.name}, ${state.scents.length} bottle${state.scents.length === 1 ? '' : 's'}`],
        ['Inside', state.scents.map((s) => SCENT_NAMES[s]).join(', ')],
        ['Engraving', state.engrave.trim() ? state.engrave.trim() : 'None'],
        ['Wrapping', state.wrap ? (t.wrapCost ? `Linen, ${money(t.wrapCost)}` : 'Linen, included') : 'None'],
        ['Seal', state.seal ? `Beeswax, ${money(SEAL)}` : 'None'],
        ['Needed by', dateInput ? dateInput.value : ''],
        ['Total', money(t.total)]
      ];
      ledger.innerHTML = '';
      rows.forEach(([k, v]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt'); dt.textContent = k;
        const dd = document.createElement('dd'); dd.textContent = v;
        row.append(dt, dd);
        ledger.appendChild(row);
      });
    }
    panels.forEach((p) => p.classList.remove('is-active'));
    $('.stepper').style.display = 'none';
    const sent = $('#sent');
    if (sent) {
      sent.classList.add('is-in');
      sent.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    window.SVtoast('Sent to the concierge', 'We will write back within a working day with the dispatch date.', { icon: false, duration: 6000 });
  }

  const another = $('#build-another');
  if (another) {
    another.addEventListener('click', () => {
      state.size = null;
      state.scents = [];
      state.engrave = '';
      state.font = 'roman';
      state.wrap = true;
      state.seal = false;
      if (engraveInput) engraveInput.value = '';
      if (form) form.reset();
      $$('[data-toggle]').forEach((b) => b.setAttribute('aria-checked', b.dataset.toggle === 'wrap' ? 'true' : 'false'));
      const sent = $('#sent');
      if (sent) sent.classList.remove('is-in');
      $('.stepper').style.display = '';
      paintPicks();
      paintEngrave();
      paintPreview();
      showStep(1, { focus: false });
      const panel = $('[data-panel="1"]');
      if (panel) window.scrollTo({ top: panel.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
    });
  }

  /* ---------------- accordion ---------------- */
  const accBtns = $$('.acc__btn');
  accBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      accBtns.forEach((b) => b.setAttribute('aria-expanded', 'false'));
      if (!open) btn.setAttribute('aria-expanded', 'true');
    });
  });
  if (accBtns[0]) accBtns[0].setAttribute('aria-expanded', 'true');

  /* ---------------- boot ---------------- */
  paintPicks();
  paintEngrave();
  paintPreview();
  paintStepper();
})();

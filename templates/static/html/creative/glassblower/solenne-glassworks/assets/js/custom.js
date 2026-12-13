/* Solenne Glassworks — commission: stepper, live bench card, validation, receipt. */
(function () {
  'use strict';

  const form = document.querySelector('[data-form]');
  if (!form) return;
  const $ = (s, r) => (r || form).querySelector(s);
  const $$ = (s, r) => Array.from((r || form).querySelectorAll(s));

  const panels = $$('[data-panel]');
  const tabs = $$('[data-step-tab]');
  const nextBtns = $$('[data-next]');
  const backBtns = $$('[data-back]');
  const nameEl = $('[data-name]');
  const emailEl = $('[data-email]');
  const studioEl = $('[data-studio]');
  const notesEl = $('[data-notes]');
  const notesCount = $('[data-notes-count]');
  const socketEl = $('[data-socket]');
  const lengthEl = $('[data-length]');
  const lengthOut = $('[data-length-out]');
  const consentEl = $('[data-consent]');
  const submitEl = $('[data-submit]');
  const success = $('[data-success]');
  const summary = document.querySelector('[data-summary]');
  const estimate = document.querySelector('[data-estimate]');
  const reviewList = $('[data-review-list]');
  const stepsBar = $('[data-steps]');

  const FORMS = { column: 'Fractionating column', flask: 'Flask or vessel', manifold: 'Manifold or vacuum line' };
  const BASE = { column: 320, flask: 180, manifold: 410 };
  const state = { step: 1, maxStep: 1, toggles: { polish: true, marks: false, mark: false } };

  function err(key, msg) {
    const el = $('[data-err="' + key + '"]');
    if (!el) return;
    el.textContent = msg || '';
  }

  function markField(key, bad) {
    const field = $('[data-field="' + key + '"]');
    if (!field) return;
    field.classList.toggle('is-bad', !!bad);
    const input = field.querySelector('input, textarea');
    if (input) {
      if (bad) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }

  function selectedForm() {
    const checked = $('input[name="form"]:checked');
    return checked ? checked.value : '';
  }

  function showStep(n) {
    state.step = n;
    state.maxStep = Math.max(state.maxStep, n);
    panels.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-panel') === String(n)));
    tabs.forEach((t) => {
      const s = parseInt(t.getAttribute('data-step-tab'), 10);
      if (s === n) t.setAttribute('aria-current', 'step');
      else t.removeAttribute('aria-current');
      t.setAttribute('aria-selected', String(s === n));
      t.classList.toggle('is-done', s < n);
    });
    if (stepsBar) stepsBar.setAttribute('data-step', String(n));
    if (n === 3) buildReview();
    updateSummary();
  }

  /* ---------------- live bench card ---------------- */
  function chosenFinish() {
    const out = [];
    if (state.toggles.polish) out.push('polished joints');
    if (state.toggles.marks) out.push('graduation');
    if (state.toggles.mark) out.push('batch mark');
    return out.length ? out.join(' · ') : 'plain';
  }

  function estimateFor() {
    const key = selectedForm();
    if (!key) return null;
    let total = BASE[key];
    const len = parseInt(lengthEl ? lengthEl.value : 480, 10);
    if (key === 'column') total += Math.round((len / 1200) * 140);
    if (key === 'flask') total += Math.round((len / 1200) * 60);
    if (state.toggles.marks) total += 18;
    if (state.toggles.mark) total += 24;
    return Math.round(total / 5) * 5;
  }

  function updateSummary() {
    const key = selectedForm();
    const rows = [
      ['Form', key ? FORMS[key] : '—'],
      ['Length', (lengthEl ? lengthEl.value : '480') + ' mm'],
      ['Socket', socketEl && socketEl.value ? socketEl.value : '—'],
      ['Finish', chosenFinish()]
    ];
    if (summary) {
      summary.innerHTML = rows.map((r) => '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>').join('');
    }
    if (estimate) {
      const e = estimateFor();
      estimate.textContent = e === null ? '—' : '£' + e;
    }
  }

  function buildReview() {
    if (!reviewList) return;
    const key = selectedForm();
    const rows = [
      ['Form', key ? FORMS[key] : '—'],
      ['Working length', (lengthEl ? lengthEl.value : '480') + ' mm'],
      ['Joint socket', socketEl && socketEl.value ? socketEl.value : '—'],
      ['Finish', chosenFinish()],
      ['Lab', studioEl && studioEl.value.trim() ? studioEl.value.trim() : '—'],
      ['Contact', nameEl && nameEl.value.trim() ? nameEl.value.trim() : '—']
    ];
    reviewList.innerHTML = rows.map((r) => '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>').join('');
  }

  /* ---------------- validation ---------------- */
  function validStep(n) {
    let ok = true;
    if (n === 1) {
      if (!selectedForm()) { err('form', 'Choose a form — column, flask or manifold.'); ok = false; }
      else err('form', '');
    }
    if (n === 2) {
      if (!socketEl || !socketEl.value) { err('socket', 'Pick the joint socket. If it is odd, choose the nearest and say so in the notes.'); ok = false; }
      else err('socket', '');
    }
    if (n === 3) {
      const name = nameEl ? nameEl.value.trim() : '';
      const email = emailEl ? emailEl.value.trim() : '';
      if (name.length < 2) { err('name', 'A name, so we know who the batch belongs to.'); markField('name', true); ok = false; }
      else { err('name', ''); markField('name', false); }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err('email', 'That address needs a name, an @ and a domain.'); markField('email', true); ok = false; }
      else { err('email', ''); markField('email', false); }
      if (!consentEl || !consentEl.checked) { err('consent', 'Tick the box and the batch sheet stays on file.'); ok = false; }
      else err('consent', '');
      if (notesEl && notesEl.value.length > 600) { err('notes', 'Keep the note under 600 characters.'); ok = false; }
    }
    return ok;
  }

  /* ---------------- events ---------------- */
  nextBtns.forEach((b) => b.addEventListener('click', () => {
    if (!validStep(state.step)) {
      const firstErr = form.querySelector('.field__err:not(:empty)');
      if (firstErr) firstErr.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    if (state.step < 3) showStep(state.step + 1);
  }));

  backBtns.forEach((b) => b.addEventListener('click', () => {
    if (state.step > 1) showStep(state.step - 1);
  }));

  tabs.forEach((t) => t.addEventListener('click', () => {
    const n = parseInt(t.getAttribute('data-step-tab'), 10);
    if (n <= state.maxStep) showStep(n);
  }));

  $$('input[name="form"]').forEach((r) => r.addEventListener('change', () => {
    err('form', '');
    updateSummary();
    buildReview();
  }));

  if (socketEl) socketEl.addEventListener('change', () => {
    err('socket', '');
    updateSummary();
    buildReview();
  });

  if (lengthEl) lengthEl.addEventListener('input', () => {
    if (lengthOut) lengthOut.textContent = lengthEl.value;
    updateSummary();
    buildReview();
  });

  $$('[data-toggle]').forEach((sw) => sw.addEventListener('click', () => {
    const key = sw.getAttribute('data-toggle');
    const on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(on));
    state.toggles[key] = on;
    updateSummary();
    buildReview();
  }));

  if (notesEl) {
    notesEl.addEventListener('input', () => {
      if (notesCount) notesCount.textContent = String(notesEl.value.length);
      if (notesEl.value.length <= 600) err('notes', '');
    });
  }

  [nameEl, emailEl, studioEl].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', () => {
      if (el === nameEl) markField('name', false);
      if (el === emailEl) markField('email', false);
      buildReview();
    });
  });

  if (consentEl) consentEl.addEventListener('change', () => {
    if (consentEl.checked) err('consent', '');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validStep(1)) { showStep(1); return; }
    if (!validStep(2)) { showStep(2); return; }
    if (!validStep(3)) {
      const firstErr = form.querySelector('.field__err:not(:empty)');
      if (firstErr) firstErr.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    const code = 'SG-26-' + String(180 + Math.floor(Math.random() * 80)).padStart(4, '0');
    const codeEl = $('[data-code]');
    if (codeEl) codeEl.textContent = code;
    const copy = $('[data-success-copy]');
    if (copy && nameEl && nameEl.value.trim()) {
      copy.textContent = 'Thank you, ' + nameEl.value.trim().split(' ')[0] + '. We will come back with a quote, the week it can be made, and anything in the drawing that will not hold vacuum. The batch sheet is filed under ' + code + '.';
    }
    $$('[data-panel]').forEach((p) => p.classList.remove('is-active'));
    if (stepsBar) stepsBar.style.display = 'none';
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
    if (window.SG && window.SG.toast) {
      window.SG.toast('Commission logged', code + ' is on the bench card. A written quote follows within two working days.');
    }
  });

  const again = $('[data-again]');
  if (again) again.addEventListener('click', () => {
    form.reset();
    state.step = 1; state.maxStep = 1;
    state.toggles = { polish: true, marks: false, mark: false };
    $$('[data-toggle]').forEach((sw) => sw.setAttribute('aria-checked', String(sw.getAttribute('data-toggle') === 'polish')));
    $$('.field__err').forEach((p) => { p.textContent = ''; });
    $$('.field').forEach((f) => f.classList.remove('is-bad'));
    [nameEl, emailEl, studioEl].forEach((el) => { if (el) el.removeAttribute('aria-invalid'); });
    if (lengthEl) lengthEl.value = '480';
    if (lengthOut) lengthOut.textContent = '480';
    if (notesCount) notesCount.textContent = '0';
    if (success) success.hidden = true;
    if (stepsBar) stepsBar.style.display = '';
    showStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.SG && window.SG.toast) window.SG.toast('Fresh card', 'The form is clear. Nothing from the last commission is kept in this browser.');
  });

  /* accordion */
  const accBtns = Array.from(document.querySelectorAll('[data-acc-btn]'));
  accBtns.forEach((btn) => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    accBtns.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    btn.setAttribute('aria-expanded', String(open));
  }));

  /* preselect a piece from the catalogue */
  const params = new URLSearchParams(window.location.search);
  const piece = params.get('piece');
  if (piece) {
    const map = {
      liebig: 'column', graham: 'column', allihn: 'column', dimroth: 'column', west: 'column',
      vigreux: 'column', jacket: 'column', 'three-neck': 'flask', 'two-neck': 'flask',
      erlenmeyer: 'flask', buchner: 'flask', soxhlet: 'manifold', deanstark: 'manifold',
      manifold: 'manifold', schlenk: 'manifold', stopcock: 'manifold'
    };
    const key = map[piece];
    if (key) {
      const radio = $('input[name="form"][value="' + key + '"]');
      if (radio) radio.checked = true;
      if (notesEl) notesEl.value = 'Like the ' + piece.replace(/-/g, ' ') + ' from the catalogue, but ';
      if (notesCount) notesCount.textContent = String(notesEl.value.length);
    }
  }

  showStep(1);
  updateSummary();
  buildReview();

  window.__commission = {
    step: () => state.step,
    go: showStep,
    validStep,
    state,
    submitted: () => success && !success.hidden
  };
})();

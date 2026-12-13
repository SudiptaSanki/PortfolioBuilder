/* Kintsugi Audio — audition: 3-step stepper, switches, accordion, validated request. */
(function () {
  'use strict';
  const { $, $$, toast } = window.KAUI;
  const MODELS = window.KA.MODELS;
  const state = {
    step: 1,
    room: 'Kyoto',
    model: 'k505',
    finish: 'Graphite',
    date: '',
    slot: '',
    toggles: { private: true, speakers: false, interpreter: false, tubes: false, trial: false }
  };
  const FINISH_MAP = { Graphite: 'graphite', 'Brushed aluminium': 'aluminium', 'Kintsugi gold seam': 'graphite' };
  const EXTRAS = { 'Kintsugi gold seam': 120000, tubes: 180000, trial: 40000 };
  const yen = (n) => '¥' + n.toLocaleString('en-US');
  const model = (id) => MODELS.find((m) => m.id === id) || MODELS[0];

  /* ---------- select ---------- */
  const sel = $('#model');
  const groups = { integrated: 'Integrated', power: 'Power', phono: 'Phono & preamp', headphone: 'Headphone' };
  if (sel) {
    sel.innerHTML = Object.keys(groups).map((type) => {
      const opts = MODELS.filter((m) => m.type === type)
        .map((m) => `<option value="${m.id}">${m.code} · ${m.name} — ${m.outputLabel}</option>`).join('');
      return `<optgroup label="${groups[type]}">${opts}</optgroup>`;
    }).join('');
  }

  /* pre-select: ?model= then shortlist */
  const params = new URLSearchParams(location.search);
  let pre = params.get('model');
  if (!pre || !MODELS.some((m) => m.id === pre)) {
    try {
      const list = JSON.parse(localStorage.getItem('ka:shortlist') || '[]');
      if (Array.isArray(list) && list.length) pre = list[list.length - 1];
    } catch (e) {}
  }
  if (pre && MODELS.some((m) => m.id === pre)) state.model = pre;
  if (sel) sel.value = state.model;

  /* ---------- summary ---------- */
  const sumFig = $('#sum-fig');
  const figCache = {};
  function paintFig() {
    const m = { ...model(state.model), finish: FINISH_MAP[state.finish] || 'graphite' };
    const key = m.id + ':' + m.finish;
    if (!figCache[key]) figCache[key] = window.AmpArt.amp(m, { aria: m.code + ' ' + m.name + ' cutout' });
    if (sumFig) sumFig.innerHTML = figCache[key];
  }
  function fmtDate(iso) {
    if (!iso) return 'Not set';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d.getTime())) return 'Not set';
    return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }
  function extras() {
    let total = 0;
    if (state.finish === 'Kintsugi gold seam') total += EXTRAS['Kintsugi gold seam'];
    if (state.toggles.tubes) total += EXTRAS.tubes;
    if (state.toggles.trial) total += EXTRAS.trial;
    return total;
  }
  function paintSummary() {
    paintFig();
    $('#sum-room').textContent = state.room === 'Kyoto' ? 'Kyoto bench' : state.room === 'Tokyo' ? 'Aoyama cell' : 'Kreuzberg loft';
    $('#sum-build').textContent = model(state.model).code + ' ' + model(state.model).name;
    $('#sum-finish').textContent = state.finish;
    $('#sum-date').textContent = fmtDate(state.date);
    $('#sum-time').textContent = state.slot || 'Not set';
    const ex = [];
    if (state.finish === 'Kintsugi gold seam') ex.push('Gold seam');
    if (state.toggles.tubes) ex.push('Tube set');
    if (state.toggles.trial) ex.push('Home trial');
    if (state.toggles.speakers) ex.push('Own speakers');
    if (state.toggles.interpreter) ex.push('Interpreter');
    $('#sum-extras').textContent = ex.length ? ex.join(' · ') : 'None';
    const total = extras();
    $('#sum-total').textContent = total ? yen(total) : 'No charge';
    $('#sum-cta').innerHTML = state.step < 3
      ? 'Continue <span class="arrow" aria-hidden="true">→</span>'
      : 'Request this listening <span class="arrow" aria-hidden="true">→</span>';
  }

  /* ---------- steps ---------- */
  function setStep(n) {
    state.step = n;
    $$('.step').forEach((s) => s.classList.toggle('is-on', Number(s.dataset.step) === n));
    $$('.step-btn').forEach((b) => {
      const k = Number(b.dataset.goto);
      b.setAttribute('aria-current', k === n ? 'step' : 'false');
      b.classList.toggle('is-done', k < n);
    });
    $('#line-1').style.width = n > 1 ? '100%' : '0%';
    $('#line-2').style.width = n > 2 ? '100%' : '0%';
    paintSummary();
    const panel = $('.panel');
    if (panel && n > 1) {
      const y = panel.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  function err(id, msg) {
    const input = $('#' + id);
    const box = $('#err-' + id);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (box) box.textContent = msg || '';
  }
  function checkStep(n) {
    let ok = true;
    if (n === 1) {
      if (!state.room) ok = false;
    }
    if (n === 2) {
      if (!state.model) { ok = false; err('model', 'Choose a build.'); } else err('model', '');
      if (!state.finish) ok = false;
    }
    if (n === 3) {
      if (!state.date) { err('date', 'Pick a day.'); ok = false; }
      else {
        const d = new Date(state.date + 'T00:00:00');
        const today = new Date(); today.setHours(0, 0, 0, 0);
        if (isNaN(d.getTime())) { err('date', 'That date does not parse.'); ok = false; }
        else if (d < today) { err('date', 'That day has passed.'); ok = false; }
        else if (d.getDay() === 0 || d.getDay() === 1) { err('date', 'We open Tuesday to Saturday.'); ok = false; }
        else err('date', '');
      }
      if (!state.slot) { err('slot', 'Choose a time.'); ok = false; } else err('slot', '');
      const name = $('#name').value.trim();
      if (name.length < 2) { err('name', 'A name we can call you by.'); ok = false; } else err('name', '');
      const email = $('#email').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) { err('email', 'That email will bounce.'); ok = false; } else err('email', '');
    }
    return ok;
  }

  $$('[data-next]').forEach((b) => b.addEventListener('click', () => {
    const n = Number(b.dataset.next);
    if (!checkStep(state.step)) { focusFirstInvalid(); return; }
    setStep(n);
  }));
  $$('[data-back]').forEach((b) => b.addEventListener('click', () => setStep(Number(b.dataset.back))));
  $$('.step-btn').forEach((b) => b.addEventListener('click', () => {
    const n = Number(b.dataset.goto);
    if (n === state.step) return;
    if (n < state.step) { setStep(n); return; }
    if (checkStep(state.step)) setStep(n); else focusFirstInvalid();
  }));
  function focusFirstInvalid() {
    const bad = $$('[aria-invalid="true"]')[0];
    if (bad) bad.focus({ preventScroll: false });
  }

  /* ---------- inputs ---------- */
  if (sel) sel.addEventListener('change', () => {
    state.model = sel.value;
    const m = model(state.model);
    $('#model-hint').textContent = m.topology + ' · ' + m.outputLabel + ' · ' + yen(m.price);
    err('model', '');
    paintSummary();
  });
  if (sel) {
    const m = model(state.model);
    $('#model-hint').textContent = m.topology + ' · ' + m.outputLabel + ' · ' + yen(m.price);
  }
  $$('input[name="room"]').forEach((r) => r.addEventListener('change', () => {
    if (r.checked) { state.room = r.value; paintSummary(); }
  }));
  $$('input[name="finish"]').forEach((r) => r.addEventListener('change', () => {
    if (r.checked) { state.finish = r.value; paintSummary(); }
  }));

  /* date min = today */
  const dateEl = $('#date');
  if (dateEl) {
    const now = new Date();
    const iso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateEl.min = iso;
    dateEl.addEventListener('change', () => {
      state.date = dateEl.value;
      err('date', '');
      paintSummary();
    });
  }
  $$('.slot').forEach((s) => s.addEventListener('click', () => {
    state.slot = s.dataset.slot;
    $$('.slot').forEach((x) => x.setAttribute('aria-pressed', String(x === s)));
    err('slot', '');
    paintSummary();
  }));
  ['name', 'email'].forEach((id) => {
    const el = $('#' + id);
    if (el) el.addEventListener('input', () => err(id, ''));
  });

  /* switches */
  $$('.switch[data-toggle]').forEach((sw) => {
    sw.addEventListener('click', () => {
      const k = sw.dataset.toggle;
      state.toggles[k] = !state.toggles[k];
      sw.setAttribute('aria-checked', String(state.toggles[k]));
      paintSummary();
    });
  });

  /* ---------- submit ---------- */
  const form = $('#form');
  const confirm = $('#confirm');
  function submit() {
    if (state.step !== 3) { setStep(3); return; }
    if (!checkStep(3)) { focusFirstInvalid(); return; }
    const m = model(state.model);
    const ref = 'KA-' + state.date.replace(/-/g, '').slice(2) + '-' + String(Math.floor(100 + Math.random() * 900));
    $('#confirm-code').textContent = ref;
    $('#confirm-text').textContent = `We have asked for the ${state.room === 'Kyoto' ? 'Kyoto bench' : state.room === 'Tokyo' ? 'Aoyama cell' : 'Kreuzberg loft'} on ${fmtDate(state.date)} at ${state.slot}, with the ${m.code} ${m.name}. We will confirm within one working day at the address you gave.`;
    form.style.display = 'none';
    $$('.stepper')[0].style.display = 'none';
    confirm.classList.add('is-on');
    $('#summary-state').textContent = 'REQUESTED';
    $('#sum-cta').disabled = true;
    $('#sum-cta').textContent = 'Requested ✓';
    toast('Listening requested', `${m.code} · ${fmtDate(state.date)} · ${state.slot}`);
    confirm.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  if (form) form.addEventListener('submit', (e) => { e.preventDefault(); submit(); });
  const cta = $('#sum-cta');
  if (cta) cta.addEventListener('click', () => {
    if (state.step < 3) {
      if (!checkStep(state.step)) { focusFirstInvalid(); return; }
      setStep(state.step + 1);
    } else submit();
  });

  /* ---------- accordion ---------- */
  const acc = $('#acc');
  if (acc) {
    const buttons = $$('.acc__btn', acc);
    function setPanel(btn, open) {
      const panel = $('#' + btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(open));
      if (!panel) return;
      if (open) {
        panel.style.height = 'auto';
        const h = panel.scrollHeight;
        panel.style.height = '0px';
        requestAnimationFrame(() => { panel.style.height = h + 'px'; });
      } else {
        panel.style.height = panel.scrollHeight + 'px';
        requestAnimationFrame(() => { panel.style.height = '0px'; });
      }
    }
    buttons.forEach((btn) => {
      const panel = $('#' + btn.getAttribute('aria-controls'));
      if (panel) {
        const open = btn.getAttribute('aria-expanded') === 'true';
        panel.style.height = open ? 'auto' : '0px';
        if (open) panel.style.height = panel.scrollHeight + 'px';
      }
      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        buttons.forEach((b) => { if (b !== btn && b.getAttribute('aria-expanded') === 'true') setPanel(b, false); });
        setPanel(btn, !isOpen);
      });
    });
    window.addEventListener('resize', () => {
      buttons.forEach((btn) => {
        if (btn.getAttribute('aria-expanded') === 'true') {
          const panel = $('#' + btn.getAttribute('aria-controls'));
          if (panel) panel.style.height = 'auto';
        }
      });
    });
  }

  /* ---------- reset ---------- */
  const again = $('#again');
  if (again) again.addEventListener('click', () => {
    state.date = ''; state.slot = ''; state.finish = 'Graphite';
    state.toggles = { private: true, speakers: false, interpreter: false, tubes: false, trial: false };
    if (form) { form.reset(); form.style.display = ''; }
    err('date', ''); err('slot', ''); err('name', ''); err('email', '');
    $$('.switch[data-toggle]').forEach((sw) => sw.setAttribute('aria-checked', String(!!state.toggles[sw.dataset.toggle])));
    $$('.slot').forEach((s) => s.setAttribute('aria-pressed', 'false'));
    if (sel) sel.value = state.model;
    confirm.classList.remove('is-on');
    $$('.stepper')[0].style.display = '';
    $('#summary-state').textContent = 'DRAFT';
    $('#sum-cta').disabled = false;
    setStep(1);
    paintSummary();
  });

  paintSummary();
  setStep(1);
})();

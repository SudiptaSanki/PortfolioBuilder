/* Sorin — lantern tour booking: stepper, switches, accordion, validation */
(function () {
  'use strict';
  const Sorin = window.Sorin || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const PRICE = { base: 24, walk: 8, tea: 12 };
  const state = { step: 1, date: '', time: '19:00', party: 2, walk: false, tea: false };

  const form = $('[data-booking-form]');
  if (!form) return;

  /* ---------- dates ---------- */
  const dateInput = $('#date');
  const iso = (d) => d.toISOString().slice(0, 10);
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 81);
  if (dateInput) {
    dateInput.min = iso(today);
    dateInput.max = iso(maxDate);
    // first Thursday on or after today
    const d = new Date(today);
    const add = (4 - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + add);
    if (d > maxDate) d.setDate(maxDate.getDate());
    dateInput.value = iso(d);
    state.date = dateInput.value;
  }

  const prettyDate = (v) => {
    if (!v) return '—';
    const d = new Date(v + 'T12:00:00');
    if (isNaN(d)) return v;
    return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  };
  const money = (n) => '£' + n.toLocaleString('en-GB');

  /* ---------- stepper ---------- */
  const steps = $$('.step', form);
  const marks = $$('[data-step-mark]');
  const confirmed = $('[data-confirmed]');

  const setStep = (n, focus) => {
    state.step = n;
    steps.forEach((s) => {
      const active = Number(s.dataset.step) === n;
      s.classList.toggle('is-active', active);
      s.hidden = !active;
    });
    marks.forEach((m) => {
      const i = Number(m.dataset.stepMark);
      m.classList.toggle('is-current', i === n);
      m.classList.toggle('is-done', i < n);
    });
    if (focus) {
      const target = $(`[data-step="${n}"] input, [data-step="${n}"] button.time-pick`);
      if (target) target.focus({ preventScroll: true });
    }
    const top = $('.stepper');
    if (top && focus) {
      const y = top.getBoundingClientRect().top + window.scrollY - 100;
      if (window.scrollY > y + 40) window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const setError = (name, msg) => {
    const box = $(`[data-error-for="${name}"]`);
    if (box) box.textContent = msg || '';
    const input = form.elements[name];
    if (input && input.type !== 'checkbox') {
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    if (input && input.type === 'checkbox') {
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  };

  const validStep1 = () => {
    let ok = true;
    if (!state.date) { setError('date', 'Pick a night from the calendar.'); ok = false; }
    else {
      const d = new Date(state.date + 'T12:00:00');
      if (d < today) { setError('date', 'That night has already gone. The next lantern is ' + prettyDate(iso(today)) + '.'); ok = false; }
      else setError('date', '');
    }
    return ok;
  };

  const validStep3 = () => {
    let ok = true;
    const name = form.elements.name.value.trim();
    if (name.length < 2) { setError('name', 'We need a name for the lantern list.'); ok = false; }
    else setError('name', '');

    const email = form.elements.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) { setError('email', 'That email does not look complete.'); ok = false; }
    else setError('email', '');

    const phone = form.elements.phone.value.replace(/[^\d]/g, '');
    if (phone.length < 7) { setError('phone', 'A number we can reach you on, in case the weather turns.'); ok = false; }
    else setError('phone', '');

    if (!form.elements.consent.checked) { setError('consent', 'Please confirm you have read the footwear note.'); ok = false; }
    else setError('consent', '');
    return ok;
  };

  /* ---------- money ---------- */
  const total = () => (PRICE.base + (state.walk ? PRICE.walk : 0) + (state.tea ? PRICE.tea : 0)) * state.party;

  const renderTotal = () => {
    const per = PRICE.base + (state.walk ? PRICE.walk : 0) + (state.tea ? PRICE.tea : 0);
    const lines = [
      [`Lantern tour · ${state.party} × ${money(PRICE.base)}`, money(PRICE.base * state.party)]
    ];
    if (state.walk) lines.push([`Lantern walk · ${state.party} × ${money(PRICE.walk)}`, money(PRICE.walk * state.party)]);
    if (state.tea) lines.push([`Tea pavilion · ${state.party} × ${money(PRICE.tea)}`, money(PRICE.tea * state.party)]);
    const box = $('[data-total-lines]');
    if (box) box.innerHTML = lines.map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`).join('');
    const t = $('[data-total]');
    if (t) t.textContent = money(total());
    const note = $('[data-party-note]');
    if (note) note.textContent = `${money(per * state.party)} for the walk`;
  };

  /* ---------- party ---------- */
  const countEl = $('[data-party-count]');
  const renderParty = () => {
    if (countEl) countEl.textContent = String(state.party);
    const down = $('[data-party-down]');
    const up = $('[data-party-up]');
    if (down) down.disabled = state.party <= 1;
    if (up) up.disabled = state.party >= 8;
    renderTotal();
  };
  $('[data-party-down]').addEventListener('click', () => { state.party = Math.max(1, state.party - 1); renderParty(); });
  $('[data-party-up]').addEventListener('click', () => { state.party = Math.min(8, state.party + 1); renderParty(); });

  /* ---------- time picks ---------- */
  $$('.time-pick').forEach((b) =>
    b.addEventListener('click', () => {
      state.time = b.dataset.time;
      $$('.time-pick').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    })
  );

  /* ---------- add-on switches ---------- */
  $$('.switch').forEach((sw) => {
    sw.addEventListener('click', () => {
      const on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      const label = sw.querySelector('.switch-txt');
      if (label) label.textContent = on ? 'Added' : 'Add';
      if (sw.dataset.addon === 'walk') state.walk = on;
      if (sw.dataset.addon === 'tea') state.tea = on;
      renderTotal();
    });
  });

  /* ---------- review ---------- */
  const summaryRows = () => {
    const rows = [
      ['Night', prettyDate(state.date)],
      ['Lantern', state.time],
      ['Party', `${state.party} ${state.party === 1 ? 'person' : 'people'}`],
      ['Lantern walk', state.walk ? `Yes · +${money(PRICE.walk)} each` : 'Not added'],
      ['Tea pavilion', state.tea ? `Yes · +${money(PRICE.tea)} each` : 'Not added']
    ];
    return rows;
  };

  const renderReview = () => {
    const list = $('[data-review-list]');
    if (!list) return;
    list.innerHTML =
      summaryRows().map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('') +
      `<div class="review-total"><dt>Total</dt><dd>${money(total())}</dd></div>`;
  };

  /* ---------- navigation ---------- */
  $$('[data-next]').forEach((b) =>
    b.addEventListener('click', () => {
      if (state.step === 1 && !validStep1()) return;
      if (state.step === 3) return;
      const next = state.step + 1;
      if (next === 3) renderReview();
      setStep(next, true);
    })
  );
  $$('[data-back]').forEach((b) =>
    b.addEventListener('click', () => setStep(Math.max(1, state.step - 1), true))
  );

  /* ---------- validation on blur ---------- */
  ['name', 'email', 'phone'].forEach((n) => {
    const el = form.elements[n];
    if (!el) return;
    el.addEventListener('blur', () => {
      if (!el.value.trim()) return;
      if (n === 'name' && el.value.trim().length < 2) setError('name', 'We need a name for the lantern list.');
      if (n === 'email' && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(el.value.trim())) setError('email', 'That email does not look complete.');
      if (n === 'phone' && el.value.replace(/[^\d]/g, '').length < 7) setError('phone', 'That number is too short.');
    });
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') setError(n, '');
    });
  });
  if (dateInput) {
    dateInput.addEventListener('change', () => {
      state.date = dateInput.value;
      if (state.date) setError('date', '');
    });
  }
  form.elements.consent.addEventListener('change', () => {
    if (form.elements.consent.checked) setError('consent', '');
  });

  /* ---------- submit ---------- */
  const code = () => {
    const chars = 'ACDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = '';
    for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return 'SORIN-' + s;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.step !== 3) return;
    if (!validStep1() || !validStep3()) {
      const firstErr = $('[aria-invalid="true"]');
      if (firstErr) firstErr.focus({ preventScroll: false });
      return;
    }
    const btn = $('[data-confirm]');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Holding your lantern…';
    }
    setTimeout(() => {
      const t = total();
      const codeEl = $('[data-book-code]');
      if (codeEl) codeEl.textContent = code();
      const em = $('[data-book-email]');
      if (em) em.textContent = form.elements.email.value.trim();
      const list = $('[data-confirmed-list]');
      if (list) {
        list.innerHTML = summaryRows()
          .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
          .join('') + `<div><dt>Total</dt><dd>${money(t)} paid at the lodge</dd></div>`;
      }
      steps.forEach((s) => { s.hidden = true; s.classList.remove('is-active'); });
      if (confirmed) {
        confirmed.hidden = false;
        $('.stepper')?.classList.add('is-complete');
        const h = $('h3', confirmed);
        if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
      }
      if (Sorin.toast) Sorin.toast({ title: 'Lantern held', body: `${prettyDate(state.date)}, ${state.time}. Bring a coat; the lodge has the rest.` });
    }, 950);
  });

  $('[data-restart]').addEventListener('click', () => {
    form.reset();
    state.party = 2;
    state.walk = false;
    state.tea = false;
    state.time = '19:00';
    $$('.time-pick').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.time === '19:00')));
    $$('.switch').forEach((s) => {
      s.setAttribute('aria-checked', 'false');
      const l = s.querySelector('.switch-txt');
      if (l) l.textContent = 'Add';
    });
    $$('.field-error').forEach((e) => (e.textContent = ''));
    $$('[aria-invalid]').forEach((e) => e.removeAttribute('aria-invalid'));
    if (dateInput) dateInput.value = iso(new Date(new Date().setDate(new Date().getDate() + ((4 - new Date().getDay() + 7) % 7))));
    state.date = dateInput.value;
    renderParty();
    renderTotal();
    if (confirmed) confirmed.hidden = true;
    $('.stepper')?.classList.remove('is-complete');
    setStep(1, true);
  });

  /* ---------- accordion ---------- */
  $$('.acc-item').forEach((item) => {
    const btn = $('.acc-btn', item);
    const panel = $('.acc-panel', item);
    if (!btn || !panel) return;
    if (btn.getAttribute('aria-expanded') === 'true') item.classList.add('is-open');
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      // close the others
      $$('.acc-item').forEach((other) => {
        if (other === item) return;
        const ob = $('.acc-btn', other);
        const op = $('.acc-panel', other);
        if (ob.getAttribute('aria-expanded') === 'true') {
          ob.setAttribute('aria-expanded', 'false');
          other.classList.remove('is-open');
          setTimeout(() => { op.hidden = true; }, 340);
        }
      });
      if (open) {
        btn.setAttribute('aria-expanded', 'false');
        item.classList.remove('is-open');
        setTimeout(() => { panel.hidden = true; }, 340);
      } else {
        btn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        requestAnimationFrame(() => item.classList.add('is-open'));
      }
    });
  });

  renderParty();
  renderTotal();
  state.date = dateInput ? dateInput.value : '';
  setStep(1, false);
})();

/* ==========================================================================
   book.js — the desk
   three live openings · four-step booking wizard in a modal
   (treatment → day → time → details) with real validation, then a reference
   ========================================================================== */
(() => {
  'use strict';
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const clinic = window.VegaClinic;
  if (!clinic) return;
  const { HOURS, DAY_NAMES, SLOT_STEP, clinicNow, hhmm } = clinic;

  const TZ = 'Asia/Kolkata';
  const LABELS = {
    'first-look': 'First look · 40 min',
    'clear-aligners': 'Clear aligners · scan + plan',
    'ceramic-braces': 'Ceramic braces · consult',
    'hygiene': 'Hygiene & scaling · 40 min',
    'whitening': 'Whitening · 60 min',
    'bonding': 'Bonding / cosmetic',
    'crowns': 'Crowns & veneers',
    'emergency': 'Emergency repair',
    'kids': 'Kids · sealants',
    'not-sure': 'Not sure — look first'
  };
  const PARAM_MAP = {
    'clear-aligners': 'clear-aligners', 'ceramic-braces': 'ceramic-braces',
    'retainers': 'clear-aligners', 'hygiene': 'hygiene', 'fluoride': 'hygiene',
    'bonding': 'bonding', 'whitening': 'whitening', 'crowns': 'crowns',
    'emergency': 'emergency', 'sealants': 'kids'
  };

  /* ------------------------------------------------------------- helpers */
  const pad = (n) => String(n).padStart(2, '0');
  // Every date in the wizard is a UTC-midnight stamp of a clinic calendar day,
  // read and written with UTC getters only — so the browser's own timezone can
  // never shift a slot to the day before.
  const dateKey = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  const dateLabel = (d) => d.toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC'
  });
  const shortLabel = (d) => d.toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC'
  });

  const hash = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  const isBooked = (key, mins) => hash(`${key}:${mins}`) % 9 < 2;

  // today's clinic date, as a local Date at midnight
  const clinicToday = () => {
    const n = clinicNow();
    return new Date(Date.UTC(n.y, n.m - 1, n.d));
  };
  const isSameDay = (a, b) => dateKey(a) === dateKey(b);

  const slotsFor = (date) => {
    const span = HOURS[date.getUTCDay()];
    if (!span) return [];
    const [open, close] = span;
    const out = [];
    for (let m = open; m <= close - SLOT_STEP; m += SLOT_STEP) {
      const key = dateKey(date);
      const past = isSameDay(date, clinicToday()) && m < clinicNow().minutes + 60;
      out.push({ mins: m, booked: isBooked(key, m), past });
    }
    return out;
  };

  /* ------------------------------------------------------- live openings */
  const openingHost = $('[data-openings]');
  if (openingHost) {
    const today = clinicToday();
    const found = [];
    for (let i = 0; i < 21 && found.length < 3; i++) {
      const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + i));
      const slots = slotsFor(d).filter(s => !s.booked && !s.past);
      if (!slots.length) continue;
      found.push({ date: d, slot: slots[0] });
      if (found.length < 3 && slots.length > 3) found.push({ date: d, slot: slots[3] });
    }
    openingHost.innerHTML = found.slice(0, 3).map(({ date, slot }, i) => `
      <button class="opening" type="button" data-opening
              data-date="${dateKey(date)}" data-time="${slot.mins}">
        <span class="opening__t">${hhmm(slot.mins)}</span>
        <span class="opening__d">${isSameDay(date, today) ? 'Today' : shortLabel(date)} · ${i === 0 ? 'first free chair' : 'also free'}</span>
        <span class="opening__go">Take it <span aria-hidden="true">→</span></span>
      </button>`).join('');
  }

  /* -------------------------------------------------------------- modal */
  const modal = $('[data-modal]');
  if (!modal) return;
  const body = $('.modal__body', modal);
  const panels = $$('.wpanel', modal);
  const steps = $$('.wstep', modal);
  const choices = $$('.choice', modal);
  const calHost = $('[data-cal]', modal);
  const calMonth = $('[data-cal-month]', modal);
  const calErr = $('[data-cal-err]', modal);
  const slotHost = $('[data-slots]', modal);
  const slotErr = $('[data-slot-err]', modal);
  const slotHint = $('[data-slot-hint]', modal);
  const summary = $('[data-summary]', modal);
  const confirmSummary = $('[data-confirm-summary]', modal);
  const refOut = $('[data-ref]', modal);
  const form = $('[data-form]', modal);

  const state = {
    step: 1,
    treatment: 'first-look',
    date: null,
    time: null,
    name: '',
    phone: '',
    email: '',
    notes: '',
    month: null
  };

  const setStep = (n) => {
    state.step = n;
    panels.forEach(p => p.classList.toggle('is-active', Number(p.dataset.panel) === n));
    steps.forEach(s => {
      const i = Number(s.dataset.step);
      s.classList.toggle('is-done', i < n);
      s.classList.toggle('is-now', i === n);
    });
    if (body) body.scrollTop = 0;
    const focusTarget = $('.wpanel.is-active .modal__title', modal);
    if (focusTarget) focusTarget.setAttribute('tabindex', '-1');
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  };

  const openModal = (opts = {}) => {
    if (opts.treatment && LABELS[opts.treatment]) setTreatment(opts.treatment);
    if (opts.date) {
      state.date = opts.date;
      state.time = opts.time !== undefined ? opts.time : null;
      state.month = new Date(Date.UTC(opts.date.getUTCFullYear(), opts.date.getUTCMonth(), 1));
      renderCalendar();
      renderSlots();
      setStep(3);
    } else if (opts.treatment) {
      renderCalendar();
      setStep(2);
    } else {
      renderCalendar();
      setStep(1);
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    lastFocus = document.activeElement;
    const close = $('[data-modal-close]', modal);
    if (close) close.focus({ preventScroll: true });
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };

  let lastFocus = null;

  const setTreatment = (value, updateUi = true) => {
    state.treatment = value;
    if (updateUi) {
      choices.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.value === value)));
    }
  };

  /* --------------------------------------------------------- calendar */
  const renderCalendar = () => {
    if (!state.month) {
      const t = clinicToday();
      state.month = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 1));
    }
    const year = state.month.getUTCFullYear();
    const month = state.month.getUTCMonth();
    calMonth.textContent = state.month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const first = new Date(Date.UTC(year, month, 1));
    const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const lead = first.getUTCDay();
    const today = clinicToday();
    const parts = [];
    ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(d => parts.push(`<span class="cal__dow">${d}</span>`));
    for (let i = 0; i < lead; i++) parts.push('<span aria-hidden="true"></span>');
    for (let d = 1; d <= days; d++) {
      const date = new Date(Date.UTC(year, month, d));
      const closed = !HOURS[date.getUTCDay()];
      const past = date < today;
      const disabled = closed || past;
      const selected = state.date && isSameDay(date, state.date);
      parts.push(`<button class="cal__day${isSameDay(date, today) ? ' is-today' : ''}" type="button"
        data-day="${d}" ${disabled ? 'disabled' : ''} aria-pressed="${selected ? 'true' : 'false'}"
        aria-label="${dateLabel(date)}${disabled ? (closed ? ' — closed' : ' — past') : ''}">
        ${d}<small>${disabled ? (closed ? 'closed' : '—') : 'free'}</small></button>`);
    }
    calHost.innerHTML = parts.join('');
    const prevBtn = $('[data-cal-prev]', modal);
    const nextBtn = $('[data-cal-next]', modal);
    const nowMonth = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 1));
    if (prevBtn) prevBtn.disabled = state.month <= nowMonth;
    if (nextBtn) nextBtn.disabled = state.month >= new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 5, 1));
    if (prevBtn) prevBtn.style.opacity = prevBtn.disabled ? '.4' : '1';
    if (nextBtn) nextBtn.style.opacity = nextBtn.disabled ? '.4' : '1';
  };

  calHost.addEventListener('click', e => {
    const btn = e.target.closest('[data-day]');
    if (!btn || btn.disabled) return;
    const d = Number(btn.dataset.day);
    state.date = new Date(Date.UTC(state.month.getUTCFullYear(), state.month.getUTCMonth(), d));
    state.time = null;
    calErr.style.display = 'none';
    renderCalendar();
    renderSlots();
  });

  $('[data-cal-prev]', modal).addEventListener('click', () => {
    const t = clinicToday();
    if (state.month <= new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 1))) return;
    state.month = new Date(Date.UTC(state.month.getUTCFullYear(), state.month.getUTCMonth() - 1, 1));
    renderCalendar();
  });
  $('[data-cal-next]', modal).addEventListener('click', () => {
    state.month = new Date(Date.UTC(state.month.getUTCFullYear(), state.month.getUTCMonth() + 1, 1));
    renderCalendar();
  });

  /* ------------------------------------------------------------- slots */
  const renderSlots = () => {
    if (!state.date) { slotHost.innerHTML = ''; return; }
    const slots = slotsFor(state.date);
    slotHint.textContent = `${dateLabel(state.date)} · ${slots.filter(s => !s.booked && !s.past).length} slots free`;
    slotHost.innerHTML = slots.map(s => {
      const disabled = s.booked || s.past;
      return `<button class="slot" type="button" data-slot="${s.mins}"
        ${disabled ? 'disabled' : ''} aria-pressed="${state.time === s.mins}"
        aria-label="${hhmm(s.mins)}${disabled ? ' — taken' : ''}">${hhmm(s.mins)}</button>`;
    }).join('');
  };

  slotHost.addEventListener('click', e => {
    const btn = e.target.closest('[data-slot]');
    if (!btn || btn.disabled) return;
    state.time = Number(btn.dataset.slot);
    slotErr.style.display = 'none';
    renderSlots();
    renderSummary();
  });

  /* ---------------------------------------------------------- summaries */
  const renderSummary = () => {
    if (!summary) return;
    const rows = [];
    rows.push(['Treatment', LABELS[state.treatment] || 'First look']);
    if (state.date) rows.push(['Day', dateLabel(state.date)]);
    if (state.time !== null) rows.push(['Arrive', hhmm(state.time)]);
    summary.innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  };

  /* ------------------------------------------------------------ form */
  const setError = (input, on) => input.setAttribute('aria-invalid', on ? 'true' : 'false');

  const validate = () => {
    const name = form.elements.name;
    const phone = form.elements.phone;
    const email = form.elements.email;
    let ok = true;

    if (name.value.trim().length < 2) { setError(name, true); ok = false; } else setError(name, false);

    const digits = phone.value.replace(/[^\d]/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!/^[6-9]\d{9}$/.test(digits)) { setError(phone, true); ok = false; } else setError(phone, false);

    const mail = email.value.trim();
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { setError(email, true); ok = false; } else setError(email, false);

    return ok;
  };

  const confirm = () => {
    if (!validate()) {
      const firstBad = $('[aria-invalid="true"]', form);
      if (firstBad) firstBad.focus();
      return;
    }
    state.name = form.elements.name.value.trim();
    state.phone = form.elements.phone.value.trim();
    state.email = form.elements.email.value.trim();
    state.notes = form.elements.notes.value.trim();

    const key = `${state.name}|${dateKey(state.date)}|${state.time}`;
    const ref = 'VD-' + (hash(key) % 46656).toString(36).toUpperCase().padStart(3, '0');
    if (refOut) refOut.textContent = ref;

    const rows = [
      ['Who', state.name],
      ['Mobile', state.phone],
      ['Treatment', LABELS[state.treatment] || 'First look'],
      ['Day', dateLabel(state.date)],
      ['Arrive', hhmm(state.time) + ' IST'],
      ['Studio', '12 Turner Road, Bandra West, first floor']
    ];
    if (state.notes) rows.push(['Note to desk', state.notes]);
    if (confirmSummary) {
      confirmSummary.innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    }
    setStep(5);
  };

  /* ------------------------------------------------------------ wiring */
  $$('[data-open-booking]').forEach(btn => {
    btn.addEventListener('click', () => {
      const param = new URLSearchParams(window.location.search).get('t');
      const mapped = param && PARAM_MAP[param];
      openModal(mapped ? { treatment: mapped } : {});
    });
  });

  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
    if (e.target.closest('[data-modal-close]')) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const list = $$('a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])', modal)
      .filter(el => el.offsetParent !== null);
    if (!list.length) return;
    const first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  openingHost && openingHost.addEventListener('click', e => {
    const btn = e.target.closest('[data-opening]');
    if (!btn) return;
    const [y, m, d] = btn.dataset.date.split('-').map(Number);
    openModal({ date: new Date(Date.UTC(y, m - 1, d)), time: Number(btn.dataset.time) });
  });

  choices.forEach(choice => {
    choice.addEventListener('click', () => setTreatment(choice.dataset.value));
  });

  $$('[data-next]', modal).forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.step === 1) { setStep(2); renderCalendar(); return; }
      if (state.step === 2) {
        if (!state.date) { calErr.style.display = 'block'; return; }
        renderSlots(); setStep(3); return;
      }
      if (state.step === 3) {
        if (state.time === null) { slotErr.style.display = 'block'; return; }
        renderSummary(); setStep(4); return;
      }
    });
  });

  $$('[data-back]', modal).forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      setStep(Math.max(1, state.step - 1));
      if (state.step === 2) renderCalendar();
      if (state.step === 3) renderSlots();
    });
  });

  $('[data-confirm]', modal).addEventListener('click', e => { e.preventDefault(); confirm(); });

  form.addEventListener('submit', e => { e.preventDefault(); confirm(); });
  ['name', 'phone', 'email'].forEach(n => {
    const el = form.elements[n];
    if (el) el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') setError(el, false); });
  });

  /* --------------------------------------------------------------- FAQ */
  const faq = $('[data-faq]');
  if (faq) {
    const qs = $$('.faq__q', faq);
    qs.forEach(q => {
      const panel = q.nextElementSibling;
      q.addEventListener('click', () => {
        const open = q.getAttribute('aria-expanded') === 'true';
        qs.forEach(other => {
          other.setAttribute('aria-expanded', 'false');
          other.nextElementSibling.style.height = '0px';
        });
        if (!open) {
          q.setAttribute('aria-expanded', 'true');
          panel.style.height = panel.firstElementChild.offsetHeight + 'px';
        }
      });
    });
    window.addEventListener('resize', () => {
      const openQ = qs.find(q => q.getAttribute('aria-expanded') === 'true');
      if (openQ) openQ.nextElementSibling.style.height = openQ.nextElementSibling.firstElementChild.offsetHeight + 'px';
    });
  }
})();

/* Oakhaven Observatory — the booking.
   Three steps, a live draft, four switches, a five-item accordion and a
   form that validates before it says anything nice. Posts nothing. */

(() => {
  const { toast, copyText, clamp } = window.Oakhaven;
  const form = document.querySelector('[data-form]');
  if (!form) return;

  const panels = Array.from(document.querySelectorAll('[data-panel]'));
  const stepBtns = Array.from(document.querySelectorAll('[data-step]'));
  const nights = Array.from(document.querySelectorAll('[data-night]'));
  const seatsIn = document.querySelector('[data-seats]');
  const sessionIn = document.querySelector('[data-session]');
  const arrivalIn = document.querySelector('[data-arrival]');
  const nameIn = document.querySelector('[data-name]');
  const emailIn = document.querySelector('[data-email]');
  const consentIn = document.querySelector('[data-consent]');
  const summary = document.querySelector('[data-err-summary]');
  const summaryList = document.querySelector('[data-err-list]');
  const success = document.querySelector('[data-success]');
  const draft = document.querySelector('[data-draft]');

  const state = {
    step: 1,
    maxStep: 1,
    night: '',
    nightLeft: 14,
    seats: 2,
    session: '',
    arrival: '',
    switches: { dome: true, coat: true, tea: true, dark: false }
  };

  /* --------------------------------------------------------------- stepper */
  function setStep(n, focus = true) {
    state.step = clamp(n, 1, 3);
    state.maxStep = Math.max(state.maxStep, state.step);
    panels.forEach((p) => { p.hidden = Number(p.dataset.panel) !== state.step; });
    stepBtns.forEach((b) => {
      const i = Number(b.dataset.step);
      b.toggleAttribute('aria-current', i === state.step);
      b.classList.toggle('is-done', i < state.step || (i <= state.maxStep && i !== state.step));
      b.disabled = i > state.maxStep;
    });
    if (focus) {
      const panel = panels[state.step - 1];
      const head = panel.querySelector('.panel-title');
      if (head) {
        head.setAttribute('tabindex', '-1');
        head.focus({ preventScroll: true });
      }
      const top = document.querySelector('[data-stepper]');
      if (top && window.scrollY > top.getBoundingClientRect().top + window.scrollY - 100) {
        window.scrollTo({ top: top.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' });
      }
    }
  }

  stepBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const target = Number(b.dataset.step);
      if (target < state.step) setStep(target);
      else if (target <= state.maxStep) setStep(target);
    });
  });

  /* ------------------------------------------------------------ validation */
  function err(key, msg) {
    const el = document.querySelector(`[data-err="${key}"]`);
    if (el) el.textContent = msg || '';
  }
  function mark(key, bad) {
    const map = { night: nights, session: sessionIn, seats: seatsIn, arrival: arrivalIn, name: nameIn, email: emailIn, consent: consentIn };
    const el = map[key];
    if (!el) return;
    const list = el.length && !el.tagName ? Array.from(el) : [el];
    list.forEach((n) => {
      if (bad) n.setAttribute('aria-invalid', 'true');
      else n.removeAttribute('aria-invalid');
    });
  }

  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v);

  function validate(step) {
    let ok = true;
    if (step === 1) {
      if (!state.night) { err('night', 'Choose one of the six nights.'); mark('night', true); ok = false; }
      else { err('night', ''); mark('night', false); }
      if (!state.session) { err('session', 'Choose a session for the night.'); mark('session', true); ok = false; }
      else { err('session', ''); mark('session', false); }
    }
    if (step === 2) {
      const n = Number(seatsIn.value);
      if (!n || n < 1 || n > 8) { err('seats', 'Between one and eight seats.'); mark('seats', true); ok = false; }
      else if (n > state.nightLeft) { err('seats', `Only ${state.nightLeft} seats are left on this night.`); mark('seats', true); ok = false; }
      else { err('seats', ''); mark('seats', false); }
      if (!state.arrival) { err('arrival', 'Choose how you will arrive.'); mark('arrival', true); ok = false; }
      else { err('arrival', ''); mark('arrival', false); }
    }
    if (step === 3) {
      if (nameIn.value.trim().length < 2) { err('name', 'A name we can call you by, at least two letters.'); mark('name', true); ok = false; }
      else { err('name', ''); mark('name', false); }
      if (!emailOk(emailIn.value.trim())) { err('email', 'That address is missing something. Check the @ and the dot.'); mark('email', true); ok = false; }
      else { err('email', ''); mark('email', false); }
      if (!consentIn.checked) { err('consent', 'Please confirm you have read the conditions.'); mark('consent', true); ok = false; }
      else { err('consent', ''); mark('consent', false); }
    }
    return ok;
  }

  /* ----------------------------------------------------------------- draft */
  const d = {
    night: document.querySelector('[data-d-night]'),
    session: document.querySelector('[data-d-session]'),
    seats: document.querySelector('[data-d-seats]'),
    arrival: document.querySelector('[data-d-arrival]'),
    extras: document.querySelector('[data-d-extras]'),
    total: document.querySelector('[data-d-total]'),
    title: document.querySelector('[data-draft-title]'),
    note: document.querySelector('[data-draft-note]')
  };

  function updateDraft() {
    const n = Number(seatsIn.value) || 0;
    state.seats = n;
    d.night.textContent = state.night || '—';
    d.session.textContent = state.session || '—';
    d.seats.textContent = n ? `${n} ${n === 1 ? 'seat' : 'seats'}` : '—';
    d.arrival.textContent = state.arrival || '—';
    const on = [
      state.switches.dome ? 'Dome' : '',
      state.switches.coat ? 'Coat room' : '',
      state.switches.tea ? 'Tea' : '',
      state.switches.dark ? 'Dark arrival' : ''
    ].filter(Boolean);
    d.extras.textContent = on.length ? on.join(' · ') : 'None';
    d.total.textContent = '€' + (n * 34);
    d.title.textContent = state.night ? `${state.night.replace(',', ' ·')} · ${n || 0} ${n === 1 ? 'seat' : 'seats'}` : 'No night chosen yet';
    d.note.textContent = n
      ? '34 euro a seat. Nothing is charged here; the house replies within one working day with the payment link.'
      : 'Choose a night and the draft fills itself. No card is taken and no seat is held until the house replies.';
  }

  nights.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      state.night = radio.value;
      state.nightLeft = Number(radio.dataset.left) || 14;
      seatsIn.max = String(Math.min(8, state.nightLeft));
      if (Number(seatsIn.value) > state.nightLeft) seatsIn.value = String(Math.max(1, state.nightLeft));
      if (/21 Dec/.test(radio.value)) sessionIn.value = '17:20 – 22:30 (solstice, longer)';
      else if (!sessionIn.value) sessionIn.value = '18:40 – 21:40 (standard)';
      state.session = sessionIn.value;
      err('night', '');
      mark('night', false);
      updateDraft();
    });
  });

  sessionIn.addEventListener('change', () => { state.session = sessionIn.value; updateDraft(); });
  arrivalIn.addEventListener('change', () => { state.arrival = arrivalIn.value; updateDraft(); });
  seatsIn.addEventListener('input', updateDraft);

  /* --------------------------------------------------------------- switches */
  document.querySelectorAll('[data-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.switch;
      state.switches[key] = !state.switches[key];
      btn.setAttribute('aria-checked', String(state.switches[key]));
      updateDraft();
    });
  });

  /* ------------------------------------------------------------- navigation */
  form.addEventListener('click', (e) => {
    const next = e.target.closest('[data-next]');
    const back = e.target.closest('[data-back]');
    if (next) {
      if (validate(state.step)) setStep(state.step + 1);
      else {
        const first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus({ preventScroll: false });
      }
    }
    if (back) setStep(state.step - 1);
  });

  /* --------------------------------------------------------------- summary */
  function buildSummary(items) {
    summaryList.innerHTML = items.map(([key, text]) => `<li><a href="#${key}">${text}</a></li>`).join('');
    summary.hidden = items.length === 0;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = validate(3);
    const items = [];
    if (nameIn.value.trim().length < 2) items.push(['name', 'Name: at least two letters.']);
    if (!emailOk(emailIn.value.trim())) items.push(['email', 'Email: check the @ and the dot.']);
    if (!consentIn.checked) items.push(['consent', 'Conditions: confirm you have read them.']);
    buildSummary(items);
    if (!ok) {
      summaryList.querySelector('a')?.focus();
      return;
    }
    confirmBooking();
  });

  function reference() {
    const day = (state.night.match(/\d+/) || ['00'])[0].padStart(2, '0');
    const r = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `OH-${day}12-${r}`;
  }

  function confirmBooking() {
    const ref = reference();
    const box = success.querySelector('[data-ref]');
    const text = success.querySelector('[data-success-text]');
    if (box) box.textContent = ref;
    if (text) {
      const n = Number(seatsIn.value) || 1;
      text.textContent = `${state.night}, ${state.session.split(' (')[0]}. ${n} ${n === 1 ? 'seat' : 'seats'}, total €${n * 34}. The house will write to ${emailIn.value.trim()} within one working day.`;
    }
    form.hidden = true;
    document.querySelector('[data-stepper]').hidden = true;
    success.hidden = false;
    draft.style.display = 'none';
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    toast({
      title: 'Seats requested',
      body: `${state.night} · ${state.session.split(' (')[0]}`,
      code: ref
    });
  }

  success.addEventListener('click', async (e) => {
    if (e.target.closest('[data-copy-ref]')) {
      const ok = await copyText(success.querySelector('[data-ref]').textContent);
      toast({ title: ok ? 'Reference copied' : 'Copy blocked', body: success.querySelector('[data-ref]').textContent, tone: ok ? 'mint' : 'rose', timeout: 3000 });
    }
    if (e.target.closest('[data-again]')) {
      form.reset();
      state.night = '';
      state.session = '';
      state.arrival = '';
      state.nightLeft = 14;
      state.switches = { dome: true, coat: true, tea: true, dark: false };
      document.querySelectorAll('[data-switch]').forEach((b) => {
        b.setAttribute('aria-checked', String(state.switches[b.dataset.switch]));
      });
      nameIn.value = '';
      emailIn.value = '';
      seatsIn.value = '2';
      seatsIn.max = '8';
      buildSummary([]);
      success.hidden = true;
      form.hidden = false;
      document.querySelector('[data-stepper]').hidden = false;
      draft.style.display = '';
      state.maxStep = 1;
      updateDraft();
      setStep(1);
    }
  });

  /* -------------------------------------------------------------- accordion */
  const acc = document.querySelector('[data-acc]');
  if (acc) {
    const triggers = Array.from(acc.querySelectorAll('[data-acc-trigger]'));
    function setOpen(trigger, open) {
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      trigger.setAttribute('aria-expanded', String(open));
      if (!panel) return;
      if (open) panel.style.maxHeight = panel.scrollHeight + 40 + 'px';
      else panel.style.maxHeight = '0px';
    }
    triggers.forEach((t) => {
      setOpen(t, t.getAttribute('aria-expanded') === 'true');
      t.addEventListener('click', () => {
        const isOpen = t.getAttribute('aria-expanded') === 'true';
        if (!isOpen) triggers.forEach((o) => { if (o !== t) setOpen(o, false); });
        setOpen(t, !isOpen);
      });
    });
    window.addEventListener('resize', () => {
      triggers.forEach((t) => {
        if (t.getAttribute('aria-expanded') === 'true') {
          const panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) panel.style.maxHeight = panel.scrollHeight + 40 + 'px';
        }
      });
    });
  }

  /* ------------------------------------------------------------------ start */
  updateDraft();
  setStep(1, false);
})();

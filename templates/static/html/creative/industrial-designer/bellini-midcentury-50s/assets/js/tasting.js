/* ============================================================
   tasting.js — FAQ accordion and the booking dialog:
   date rules, time slots, three steps, validation, reference.
   ============================================================ */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);

  /* ---------------- next open counter ---------------- */
  const noteBox = document.querySelector('.taste-head__note b');
  if (noteBox) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 1);
    while (d.getDay() === 0 || d.getDay() === 1) d.setDate(d.getDate() + 1);
    const diff = Math.round((d - new Date().setHours(0, 0, 0, 0)) / 86400000);
    const dayName = new Intl.DateTimeFormat('it-IT', { weekday: 'long' }).format(d);
    noteBox.textContent = diff === 1 ? 'domani, 11.00' : `${dayName} ${d.getDate()}, 11.00`;
  }

  /* ---------------- FAQ ---------------- */
  document.querySelectorAll('.faq__q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq__q').forEach((other) => {
        if (other === btn) return;
        other.setAttribute('aria-expanded', 'false');
        const panel = document.getElementById(other.getAttribute('aria-controls'));
        if (panel) panel.hidden = true;
      });
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = open;
    });
  });

  /* ---------------- booking dialog ---------------- */
  const modal = $('booking');
  if (!modal) return;
  const panel = modal.querySelector('.modal__panel');
  const openers = [...document.querySelectorAll('[data-book]')];
  const dateEl = $('bk-date');
  const timeEl = $('bk-time');
  const guestsEl = $('bk-guests');
  const machineEl = $('bk-machine');
  const notesEl = $('bk-notes');
  const nameEl = $('bk-name');
  const emailEl = $('bk-email');
  const phoneEl = $('bk-phone');
  const consentEl = $('bk-consent');
  const nextBtn = $('bk-next');
  const backBtn = $('bk-back');
  const progress = $('bk-progress');
  const steps = [...modal.querySelectorAll('.step')];
  const marks = [...modal.querySelectorAll('.modal__stepmark')];
  let step = 1;
  let lastFocus = null;

  const FLIGHTS = {
    corto: { name: 'Volo corto', price: 14, perPerson: true, note: '3 espressi · 20 min' },
    lungo: { name: 'Volo lungo', price: 26, perPerson: true, note: '5 tazze + filtro · 45 min' },
    leva: { name: 'Leva privata', price: 180, perPerson: false, note: '90 min · fino a 4 persone' }
  };
  const WEEK_SLOTS = ['11:00', '12:00', '15:00', '16:00', '17:30'];
  const SAT_SLOTS = ['09:00', '10:00', '11:00', '12:00'];
  const fmt = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const today = new Date();
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const minDate = new Date(today.getTime() + 86400000);
  const maxDate = new Date(today.getTime() + 60 * 86400000);
  if (dateEl) {
    dateEl.min = iso(minDate);
    dateEl.max = iso(maxDate);
  }

  const showError = (id, message) => {
    const el = $('err-' + id);
    const field = id === 'date' ? dateEl : id === 'time' ? timeEl : id === 'guests' ? guestsEl
      : id === 'name' ? nameEl : id === 'email' ? emailEl : id === 'phone' ? phoneEl : null;
    if (el) {
      el.textContent = message || '';
      el.classList.toggle('is-on', !!message);
    }
    if (field) {
      if (message) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
    }
  };
  const clearErrors = () => ['date', 'time', 'guests', 'name', 'email', 'phone', 'consent'].forEach((k) => showError(k, ''));

  const parseDate = () => {
    if (!dateEl || !dateEl.value) return null;
    const [y, m, d] = dateEl.value.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    date.setHours(0, 0, 0, 0);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const buildSlots = () => {
    const date = parseDate();
    const previous = timeEl.value;
    let slots = WEEK_SLOTS;
    if (date) {
      const day = date.getDay();
      if (day === 0 || day === 1) slots = [];
      else if (day === 6) slots = SAT_SLOTS;
    }
    timeEl.innerHTML = '<option value="">Scegli un orario</option>' + slots.map((s) => `<option value="${s}">${s}</option>`).join('');
    if (slots.includes(previous)) timeEl.value = previous;
    timeEl.disabled = slots.length === 0;
  };

  const validateStep1 = () => {
    clearErrors();
    let ok = true;
    const date = parseDate();
    if (!date) {
      showError('date', 'Scegli una data');
      ok = false;
    } else {
      const midnightToday = new Date(); midnightToday.setHours(0, 0, 0, 0);
      if (date <= midnightToday) { showError('date', 'Serve una data da domani in poi'); ok = false; }
      else if (date > maxDate) { showError('date', 'Si prenota al massimo a sessanta giorni'); ok = false; }
      else if (date.getDay() === 0 || date.getDay() === 1) { showError('date', 'Domenica e lunedì il cortile è chiuso'); ok = false; }
    }
    if (!timeEl.value) { showError('time', 'Scegli un turno'); ok = false; }
    const guests = Number(guestsEl.value);
    if (!guests || guests < 1 || guests > 8) { showError('guests', 'Da 1 a 8 persone'); ok = false; }
    if (ok) {
      const flight = document.querySelector('input[name="flight"]:checked');
      if (flight && flight.value === 'leva' && guests > 4) {
        showError('guests', 'La leva privata è per un massimo di 4 persone');
        ok = false;
      }
    }
    return ok;
  };

  const validateStep3 = () => {
    clearErrors();
    let ok = true;
    if (!nameEl.value.trim() || nameEl.value.trim().length < 2) { showError('name', 'Scrivi nome e cognome'); ok = false; }
    const email = emailEl.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) { showError('email', 'Controlla l\'email'); ok = false; }
    const phone = phoneEl.value.replace(/[^\d+]/g, '');
    if (phone.length < 7) { showError('phone', 'Serve un numero raggiungibile'); ok = false; }
    if (!consentEl.checked) { showError('consent', 'Serve la conferma dei dati'); ok = false; }
    return ok;
  };

  const total = () => {
    const guests = Number(guestsEl.value) || 1;
    const flight = document.querySelector('input[name="flight"]:checked');
    const f = FLIGHTS[flight ? flight.value : 'corto'];
    return f.perPerson ? f.price * guests : f.price;
  };

  const paintSummary = () => {
    const date = parseDate();
    const flight = document.querySelector('input[name="flight"]:checked');
    const f = FLIGHTS[flight ? flight.value : 'corto'];
    $('sum-date').textContent = date ? fmt.format(date) : '—';
    $('sum-time').textContent = timeEl.value || '—';
    const guests = Number(guestsEl.value) || 1;
    $('sum-guests').textContent = guests === 1 ? '1 persona' : `${guests} persone`;
    $('sum-flight').textContent = `${f.name} · ${f.note}`;
    $('sum-machine').textContent = machineEl.value
      ? machineEl.options[machineEl.selectedIndex].textContent
      : 'Nessuna in particolare';
    $('sum-total').textContent = `€ ${total()},00`;
  };

  const paintStep = () => {
    steps.forEach((el) => el.classList.toggle('is-on', Number(el.dataset.step) === step));
    marks.forEach((el) => {
      const n = Number(el.dataset.stepmark);
      el.classList.toggle('is-on', n === step);
      el.classList.toggle('is-done', n < step);
    });
    if (step === 4) {
      progress.textContent = 'Prenotazione registrata';
      nextBtn.textContent = 'Chiudi';
      backBtn.hidden = true;
    } else {
      progress.textContent = `Passo ${step} di 3`;
      backBtn.hidden = step === 1;
      nextBtn.textContent = step === 3 ? 'Conferma prenotazione' : 'Continua';
      if (step === 3) paintSummary();
    }
    const target = steps.find((el) => Number(el.dataset.step) === step);
    if (target) {
      const first = target.querySelector('input, select, textarea, button');
      if (first) setTimeout(() => first.focus({ preventScroll: true }), 120);
      panel.scrollTop = 0;
    }
  };

  const open = (flight) => {
    lastFocus = document.activeElement;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.classList.add('is-locked');
    step = 1;
    clearErrors();
    buildSlots();
    if (flight) {
      const radio = document.getElementById('fl-' + flight);
      if (radio) radio.checked = true;
    }
    paintStep();
    const close = $('bk-close');
    if (close) setTimeout(() => close.focus(), 80);
  };

  const close = () => {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => { modal.hidden = true; }, 360);
    if (lastFocus instanceof HTMLElement) lastFocus.focus();
  };

  openers.forEach((btn) => btn.addEventListener('click', () => open(btn.dataset.book)));
  $('bk-close').addEventListener('click', close);
  $('done-close').addEventListener('click', close);
  modal.querySelector('[data-close]').addEventListener('click', close);
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });

  /* focus trap */
  panel.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const items = [...panel.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])')]
      .filter((el) => el.offsetParent !== null && !el.closest('[hidden]'));
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  dateEl.addEventListener('change', () => {
    showError('date', '');
    buildSlots();
    if (timeEl.value) showError('time', '');
  });
  timeEl.addEventListener('change', () => showError('time', ''));
  guestsEl.addEventListener('change', () => {
    showError('guests', '');
    const flight = document.querySelector('input[name="flight"]:checked');
    if (flight && flight.value === 'leva' && Number(guestsEl.value) > 4) {
      showError('guests', 'La leva privata è per un massimo di 4 persone');
    }
  });
  [nameEl, emailEl, phoneEl].forEach((el) => el.addEventListener('input', () => {
    const map = { 'bk-name': 'name', 'bk-email': 'email', 'bk-phone': 'phone' };
    showError(map[el.id], '');
  }));
  consentEl.addEventListener('change', () => showError('consent', ''));

  backBtn.addEventListener('click', () => {
    if (step > 1) { step -= 1; clearErrors(); paintStep(); }
  });

  nextBtn.addEventListener('click', () => {
    if (step === 1) {
      if (!validateStep1()) return;
      step = 2;
      paintStep();
      return;
    }
    if (step === 2) {
      if (Number(guestsEl.value) > 4 && document.querySelector('input[name="flight"]:checked').value === 'leva') {
        document.getElementById('fl-lungo').checked = true;
        if (window.Bellini) window.Bellini.toast('Leva privata spostata a volo lungo');
      }
      step = 3;
      paintStep();
      return;
    }
    if (step === 3) {
      if (!validateStep3()) return;
      const ref = 'BL-' + String(Math.floor(1000 + Math.random() * 9000));
      $('done-ref').textContent = ref;
      $('done-line').textContent = `${fmt.format(parseDate())} alle ${timeEl.value}, ${FLIGHTS[document.querySelector('input[name="flight"]:checked').value].name.toLowerCase()} per ${guestsEl.value === '1' ? 'una persona' : guestsEl.value + ' persone'}. Vi scriviamo a ${emailEl.value.trim()} e il banco legge le note la mattina stessa.`;
      step = 4;
      paintStep();
      if (window.Bellini) window.Bellini.toast('Prenotazione ' + ref);
    }
  });

  /* ---------------- prefill from the catalogue ---------------- */
  const params = new URLSearchParams(location.search);
  const machine = params.get('machine');
  const lot = params.get('lot');
  const flightParam = params.get('flight');
  if (machine && [...machineEl.options].some((o) => o.value === machine)) machineEl.value = machine;
  if (lot) {
    notesEl.value = `Lotto richiesto: ${lot}.`;
  }
  if (machine || lot || flightParam) {
    setTimeout(() => {
      open(flightParam || undefined);
      if (machine || lot) {
        if (window.Bellini) {
          window.Bellini.toast(machine ? `Dossier: ${machine.replace(/-/g, ' ')}` : `Lotto ${lot}`);
        }
      }
    }, 260);
  }

  buildSlots();
})();

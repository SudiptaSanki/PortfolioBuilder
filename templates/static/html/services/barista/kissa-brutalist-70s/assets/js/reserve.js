/* Bar Kissa 77 — reserve: booth modal (3-step validation), requested-spin prefill, FAQ */
(function () {
  'use strict';

  /* ——— FAQ accordion ——— */
  var faq = document.querySelector('[data-faq]');
  if (faq) {
    faq.addEventListener('click', function (e) {
      var btn = e.target.closest('.faq-item__btn');
      if (!btn) return;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.hidden = open;
    });
  }

  var dialog = document.getElementById('reserve-modal');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  var form = dialog.querySelector('[data-res-form]');
  var steps = Array.prototype.slice.call(dialog.querySelectorAll('.res-step'));
  var dots = Array.prototype.slice.call(dialog.querySelectorAll('[data-step-dot]'));
  var prevBtn = dialog.querySelector('[data-prev]');
  var nextBtn = dialog.querySelector('[data-next]');
  var confirmBtn = dialog.querySelector('[data-confirm]');
  var foot = dialog.querySelector('[data-foot]');
  var successEl = dialog.querySelector('[data-success]');
  var dateInput = dialog.querySelector('[data-field="date"]');
  var nameInput = dialog.querySelector('[data-field="name"]');
  var contactInput = dialog.querySelector('[data-field="contact"]');
  var notesInput = dialog.querySelector('[data-field="notes"]');
  var spinSelect = dialog.querySelector('[data-field="spin"]');
  var agreeInput = dialog.querySelector('[data-field="agree"]');
  var partyOut = dialog.querySelector('[data-party-out]');
  var summaryEl = dialog.querySelector('[data-summary]');
  var successSummaryEl = dialog.querySelector('[data-success-summary]');
  var refEl = dialog.querySelector('[data-ref]');
  var successNameEl = dialog.querySelector('[data-success-name]');
  var errorEls = Array.prototype.slice.call(dialog.querySelectorAll('[data-err]'));

  var LPs = {
    'K77-001': 'Concrete Nocturne · Reiji Aoki Quartet',
    'K77-002': 'Sōtō Blues · Mariko Fujii Trio',
    'K77-003': 'Late Set, No. 7 · Jun Ishikawa Quintet',
    'K77-004': 'Red Lantern Suite · Hana Sasaki Group',
    'K77-005': 'Glass Morning · Toshi Amemiya',
    'K77-006': 'Paper Moon Standards · Kiyomi Ueda Trio',
    'K77-007': 'Basalt · Tsuyoshi Kano Orchestra',
    'K77-008': 'Crossover Studies, Vol. 1 · The K-77 Workshop Band',
    'K77-009': 'Night Ferry · Hiroshi Takagi Quartet',
    'K77-010': 'Broom & Sleeve · Yuko Nakanishi Duo',
    'K77-011': 'Horn Song · Kagami Takashi Ensemble',
    'K77-012': 'Last Train, Shibuya · Noboru Sato Band'
  };
  var BOOTHS = {
    counter: { name: 'Counter Window', cap: 2, note: 'faces the horn wall' },
    horn: { name: 'Horn Row', cap: 4, note: 'centre, 1.9 m from the horns' },
    alcove: { name: 'Concrete Alcove', cap: 6, note: 'behind the wool curtain' },
    late: { name: 'Late Booth', cap: 2, note: 'after-midnight sets' }
  };
  var SESSIONS = {
    '18:30': 'Early — first drop',
    '20:30': 'Prime set',
    '22:30': 'Second set',
    '00:30': 'Late set — till close'
  };

  var state = { step: 1, party: 2, spin: '', trigger: null };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today0() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function parseISO(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return (d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3]) ? d : null;
  }
  function fmtLong(d) { return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }

  /* requested spin banner (pressings ?item=K77-00x) */
  var banner = document.querySelector('[data-spin-banner]');
  var bannerText = document.querySelector('[data-spin-banner-text]');
  var clearSpinBtn = document.querySelector('[data-clear-spin]');

  function syncBanner() {
    if (!banner) return;
    if (state.spin && LPs[state.spin]) {
      banner.hidden = false;
      if (bannerText) bannerText.textContent = state.spin + ' — ' + LPs[state.spin];
    } else {
      banner.hidden = true;
    }
  }
  (function initSpin() {
    try {
      var p = new URLSearchParams(window.location.search).get('item');
      if (p && LPs[p]) state.spin = p;
    } catch (e) {}
    if (spinSelect) spinSelect.value = state.spin;
    syncBanner();
  })();
  if (clearSpinBtn) {
    clearSpinBtn.addEventListener('click', function () {
      state.spin = '';
      if (spinSelect) spinSelect.value = '';
      syncBanner();
      try { window.history.replaceState(null, '', window.location.pathname); } catch (e) {}
    });
  }
  if (spinSelect) {
    spinSelect.addEventListener('change', function () {
      state.spin = spinSelect.value;
      syncBanner();
    });
  }

  /* ——— modal plumbing ——— */
  function setParty(n) {
    state.party = Math.max(1, Math.min(6, n));
    if (partyOut) partyOut.textContent = String(state.party);
    clearErr('party');
  }
  dialog.querySelectorAll('[data-party-minus], [data-party-plus]').forEach(function (b) {
    b.addEventListener('click', function () {
      setParty(state.party + (b.hasAttribute('data-party-plus') ? 1 : -1));
    });
  });

  function clearErr(name) {
    errorEls.forEach(function (el) {
      if (el.getAttribute('data-err') === name) { el.hidden = true; el.textContent = ''; }
    });
    if (name === 'date' && dateInput) dateInput.removeAttribute('aria-invalid');
    if (name === 'name' && nameInput) nameInput.removeAttribute('aria-invalid');
    if (name === 'contact' && contactInput) contactInput.removeAttribute('aria-invalid');
    if (name === 'agree' && agreeInput) agreeInput.removeAttribute('aria-invalid');
    if (name === 'session' || name === 'booth' || name === 'party' || name === 'agree' || name === 'date') {
      dialog.querySelectorAll('input[name="' + name + '"]').forEach(function (r) { r.removeAttribute('aria-invalid'); });
    }
  }
  function showErr(name, msg, focusEl) {
    errorEls.forEach(function (el) {
      if (el.getAttribute('data-err') === name) { el.hidden = false; el.textContent = msg; }
    });
    var targets = [];
    if (name === 'date') targets = [dateInput];
    else if (name === 'name') targets = [nameInput];
    else if (name === 'contact') targets = [contactInput];
    else if (name === 'agree') targets = [agreeInput];
    else targets = Array.prototype.slice.call(dialog.querySelectorAll('input[name="' + name + '"]'));
    targets.forEach(function (t) { if (t) t.setAttribute('aria-invalid', 'true'); });
    if (focusEl) focusEl.focus({ preventScroll: false });
    else if (targets[0] && typeof targets[0].focus === 'function') targets[0].focus();
  }
  function clearAllErrors() { ['date', 'session', 'party', 'booth', 'name', 'contact', 'agree'].forEach(clearErr); }

  function setStep(n) {
    state.step = n;
    steps.forEach(function (s) { s.hidden = (+s.getAttribute('data-step')) !== n; });
    dots.forEach(function (d) {
      var k = +d.getAttribute('data-step-dot');
      if (k === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
      d.classList.toggle('is-done', k < n);
    });
    if (prevBtn) prevBtn.hidden = n === 1;
    if (nextBtn) nextBtn.hidden = n === 3;
    if (confirmBtn) confirmBtn.hidden = n !== 3;
  }

  function resetForm() {
    form.reset();
    if (spinSelect) spinSelect.value = state.spin || '';
    setParty(2);
    clearAllErrors();
    if (successEl) successEl.hidden = true;
    steps.forEach(function (s) { s.hidden = true; });
    if (foot) foot.hidden = false;
    dialog.querySelector('.res-steps').hidden = false;
    dialog.querySelector('.res-modal__head').hidden = false;
    setStep(1);
  }

  function openModal(trigger) {
    state.trigger = trigger || null;
    resetForm();
    var booth = trigger && trigger.getAttribute('data-booth');
    if (booth && BOOTHS[booth]) {
      var r = dialog.querySelector('input[name="booth"][value="' + booth + '"]');
      if (r) r.checked = true;
    }
    if (dateInput) {
      var t = today0();
      var max = new Date(t.getTime() + 60 * 86400000);
      dateInput.min = iso(t); dateInput.max = iso(max);
    }
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('is-locked');
    if (dateInput) dateInput.focus({ preventScroll: true });
  }
  function closeModal() { if (dialog.open) dialog.close(); }

  document.querySelectorAll('[data-open-modal]').forEach(function (b) {
    b.addEventListener('click', function () { openModal(b); });
  });
  dialog.querySelectorAll('[data-modal-close], [data-done]').forEach(function (b) {
    b.addEventListener('click', closeModal);
  });
  dialog.addEventListener('close', function () {
    document.body.classList.remove('is-locked');
    if (state.trigger && typeof state.trigger.focus === 'function') state.trigger.focus({ preventScroll: true });
  });
  dialog.addEventListener('cancel', function () {
    // native Escape closes the dialog; body unlock happens on close
  });
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) closeModal();
  });

  /* clear errors while typing/choosing */
  [dateInput, nameInput, contactInput].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', function () { clearErr(el.getAttribute('data-field')); });
  });
  dialog.querySelectorAll('input[name="session"]').forEach(function (r) { r.addEventListener('change', function () { clearErr('session'); }); });
  dialog.querySelectorAll('input[name="booth"]').forEach(function (r) { r.addEventListener('change', function () { clearErr('booth'); }); });
  if (agreeInput) agreeInput.addEventListener('change', function () { clearErr('agree'); });

  /* ——— validation ——— */
  function getDate() { return parseISO(dateInput ? dateInput.value : ''); }
  function getSession() { var r = dialog.querySelector('input[name="session"]:checked'); return r ? r.value : ''; }
  function getBooth() { var r = dialog.querySelector('input[name="booth"]:checked'); return r ? r.value : ''; }

  function validateStep1() {
    clearAllErrors();
    var ok = true, firstFocus = null;
    var d = getDate();
    var today = today0();
    if (!dateInput || !dateInput.value) {
      showErr('date', 'Choose a night for your reservation.'); ok = false; firstFocus = firstFocus || dateInput;
    } else if (!d) {
      showErr('date', 'Enter a complete date — night, month and year.'); ok = false; firstFocus = firstFocus || dateInput;
    } else if (d.getTime() < today.getTime()) {
      showErr('date', 'That date has passed — pick tonight or a later night.'); ok = false; firstFocus = firstFocus || dateInput;
    } else if (d.getDay() === 1) {
      showErr('date', 'Mondays are record-cleaning days — the bar is closed. Pick Tuesday to Sunday.'); ok = false; firstFocus = firstFocus || dateInput;
    } else if (d.getTime() > today.getTime() + 60 * 86400000) {
      showErr('date', 'We hold bookings up to 60 days ahead — pick a closer date.'); ok = false; firstFocus = firstFocus || dateInput;
    }
    if (!getSession()) {
      showErr('session', 'Choose a session time.', dialog.querySelector('input[name="session"]')); ok = false;
      firstFocus = firstFocus || dialog.querySelector('input[name="session"]');
    }
    if (state.party < 1 || state.party > 6) {
      showErr('party', 'Parties run from one to six guests.'); ok = false;
    }
    if (!ok && firstFocus) firstFocus.focus();
    return ok;
  }

  function validateStep2() {
    clearAllErrors();
    var ok = true, firstFocus = null;
    var booth = getBooth();
    if (!booth) {
      showErr('booth', 'Choose a booth.', dialog.querySelector('input[name="booth"]')); ok = false;
      firstFocus = firstFocus || dialog.querySelector('input[name="booth"]');
    } else if (state.party > BOOTHS[booth].cap) {
      showErr('booth', BOOTHS[booth].name + ' seats ' + BOOTHS[booth].cap + ' — choose a larger booth or lower the party size.', dialog.querySelector('input[name="booth"]:checked')); ok = false;
      firstFocus = firstFocus || dialog.querySelector('input[name="booth"]:checked');
    }
    var name = (nameInput ? nameInput.value : '').trim();
    if (name.length < 2) {
      showErr('name', 'Tell us who the booth is for.', nameInput); ok = false; firstFocus = firstFocus || nameInput;
    }
    var contact = (contactInput ? contactInput.value : '').trim();
    if (!contact) {
      showErr('contact', 'Add a phone number or email so the counter can confirm.', contactInput); ok = false; firstFocus = firstFocus || contactInput;
    } else if (contact.indexOf('@') !== -1) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact)) {
        showErr('contact', 'That email does not look complete — check the address.', contactInput); ok = false; firstFocus = firstFocus || contactInput;
      }
    } else if (contact.replace(/\D/g, '').length < 7) {
      showErr('contact', 'That phone number looks too short — include the area code.', contactInput); ok = false; firstFocus = firstFocus || contactInput;
    }
    if (!ok && firstFocus) firstFocus.focus();
    return ok;
  }

  function validateStep3() {
    clearAllErrors();
    if (!agreeInput || !agreeInput.checked) {
      showErr('agree', 'Please tick the quiet-listening note to confirm.', agreeInput);
      return false;
    }
    return true;
  }

  /* ——— summary ——— */
  function coverFor(d) { return (d && (d.getDay() === 5 || d.getDay() === 6 || d.getDay() === 0)) ? 1500 : 1000; }
  function rows(forSuccess) {
    var d = getDate();
    var booth = getBooth();
    var cover = coverFor(d);
    var total = cover * state.party;
    var out = [];
    out.push(['Night', d ? fmtLong(d) : '—']);
    out.push(['Session', getSession() + (SESSIONS[getSession()] ? ' — ' + SESSIONS[getSession()] : '')]);
    out.push(['Booth', booth ? BOOTHS[booth].name + ' · ' + BOOTHS[booth].note + ' · seats ' + BOOTHS[booth].cap : '—']);
    out.push(['Party', state.party + (state.party === 1 ? ' guest' : ' guests')]);
    if (!forSuccess) {
      out.push(['Name', (nameInput ? nameInput.value : '').trim()]);
      out.push(['Contact', (contactInput ? contactInput.value : '').trim()]);
      if (notesInput && notesInput.value.trim()) out.push(['Notes', notesInput.value.trim()]);
    }
    if (state.spin && LPs[state.spin]) out.push(['Spin request', state.spin + ' — ' + LPs[state.spin]]);
    out.push(['Cover charge', '<b>¥' + total.toLocaleString('en-US') + '</b> <span class="cover-note">' + state.party + ' × ¥' + cover.toLocaleString('en-US') + ' (' + (cover === 1500 ? 'Fri–Sun' : 'Tue–Thu') + ') · paid at the counter, first pour included</span>']);
    return out.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  if (nextBtn) nextBtn.addEventListener('click', function () {
    if (state.step === 1) {
      if (!validateStep1()) return;
      setStep(2);
      if (nameInput) nameInput.focus();
    } else if (state.step === 2) {
      if (!validateStep2()) return;
      if (summaryEl) summaryEl.innerHTML = rows(false);
      setStep(3);
      if (confirmBtn) confirmBtn.focus();
    }
  });
  if (prevBtn) prevBtn.addEventListener('click', function () {
    if (state.step > 1) {
      clearAllErrors();
      setStep(state.step - 1);
      if (state.step === 2 && dateInput) {
        // keep focus management gentle
      }
    }
  });
  if (confirmBtn) confirmBtn.addEventListener('click', function () {
    if (!validateStep3()) return;
    var ref = 'K77-' + (1000 + Math.floor(Math.random() * 9000));
    if (refEl) refEl.textContent = ref;
    if (successNameEl) successNameEl.textContent = (nameInput ? nameInput.value : '').trim() || 'guest';
    if (successSummaryEl) successSummaryEl.innerHTML = rows(true);
    steps.forEach(function (s) { s.hidden = true; });
    if (foot) foot.hidden = true;
    if (successEl) successEl.hidden = false;
    var doneBtn = dialog.querySelector('[data-done]');
    if (doneBtn) doneBtn.focus();
  });

  var againBtn = dialog.querySelector('[data-again]');
  if (againBtn) againBtn.addEventListener('click', function () {
    resetForm();
    if (dateInput) dateInput.focus();
  });
})();

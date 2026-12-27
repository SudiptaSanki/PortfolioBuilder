/* Kestrel & Loom — visit: slots by opening day, validation, confirmation, FAQ. */
(function () {
  'use strict';

  var DAY_MS = 86400000;
  var form = document.querySelector('[data-form]');
  var dateEl = document.getElementById('date');
  var slotEl = document.getElementById('slot');
  var partyEl = document.getElementById('party');
  var interestEl = document.getElementById('interest');
  var nameEl = document.getElementById('name');
  var emailEl = document.getElementById('email');
  var noteEl = document.getElementById('note');
  var statusEl = document.querySelector('[data-status]');

  var iso = function (d) {
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  };
  var parse = function (v) {
    if (!v) return null;
    var p = v.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  };

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var lastDay = new Date(today.getTime() + 120 * DAY_MS);

  if (dateEl) {
    dateEl.min = iso(today);
    dateEl.max = iso(lastDay);
  }

  /* ---------- slots ---------- */
  var SLOTS = {
    weekday: ['09:00', '09:45', '10:30', '11:15', '13:00', '13:45', '14:30', '15:15', '16:00'],
    saturday: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30']
  };

  function fillSlots() {
    if (!slotEl) return;
    var d = parse(dateEl.value);
    slotEl.innerHTML = '';
    if (!d) {
      slotEl.innerHTML = '<option value="">Choose a day first</option>';
      return;
    }
    var wd = d.getDay();
    var list = wd === 6 ? SLOTS.saturday : SLOTS.weekday;
    var head = wd === 6 ? 'Saturday — choose a time' : 'Choose a time';
    slotEl.innerHTML = '<option value="">' + head + '</option>';
    list.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t;
      o.textContent = t;
      slotEl.appendChild(o);
    });
  }

  /* ---------- validation ---------- */
  var MESSAGES = {
    date: 'Choose a day the yard is open.',
    slot: 'Choose a time.',
    party: 'Choose how many are coming.',
    interest: 'Choose what the visit is for.',
    name: 'A name, so we know who is coming.',
    email: 'An email we can reply to.'
  };

  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setErr(key, msg) {
    var box = document.querySelector('[data-err="' + key + '"]');
    var field = key === 'date' ? dateEl : key === 'slot' ? slotEl : key === 'party' ? partyEl
      : key === 'interest' ? interestEl : key === 'name' ? nameEl : emailEl;
    if (box) box.textContent = msg || '';
    if (field) {
      if (msg) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }
  }

  function checkDate() {
    var d = parse(dateEl.value);
    if (!d) return 'Choose a day.';
    var t = new Date(d.getTime());
    t.setHours(0, 0, 0, 0);
    if (t < today) return 'That day has gone. Choose a day from today onward.';
    if (t > lastDay) return 'The calendar is only written four months ahead.';
    var wd = t.getDay();
    if (wd === 0) return 'The yard is shut on Sundays.';
    if (wd === 1) return 'The yard is shut on Mondays — the cabinets are aired and the press is cleaned.';
    return '';
  }

  function validate(showAll) {
    var errs = {};
    var dErr = checkDate();
    if (dErr) errs.date = dErr;
    if (!slotEl.value) errs.slot = MESSAGES.slot;
    if (!partyEl.value) errs.party = MESSAGES.party;
    if (!interestEl.value) errs.interest = MESSAGES.interest;
    if (nameEl.value.trim().length < 2) errs.name = 'Two letters at least.';
    if (!EMAIL.test(emailEl.value.trim())) errs.email = 'That address is missing something.';

    Object.keys(MESSAGES).forEach(function (k) {
      if (showAll || errs[k]) setErr(k, errs[k] || '');
      else if (!errs[k]) setErr(k, '');
    });

    return errs;
  }

  if (dateEl) {
    dateEl.addEventListener('change', function () {
      var msg = checkDate();
      setErr('date', msg);
      fillSlots();
      if (slotEl.value) setErr('slot', '');
    });
  }
  if (slotEl) slotEl.addEventListener('change', function () { if (slotEl.value) setErr('slot', ''); });
  if (interestEl) interestEl.addEventListener('change', function () { if (interestEl.value) setErr('interest', ''); });
  if (nameEl) nameEl.addEventListener('input', function () { if (nameEl.value.trim().length >= 2) setErr('name', ''); });
  if (emailEl) emailEl.addEventListener('input', function () { if (EMAIL.test(emailEl.value.trim())) setErr('email', ''); });

  /* ---------- modal ---------- */
  var modal = document.querySelector('[data-modal]');
  var lastFocus = null;

  function ref() {
    var abc = 'ACDEFGHJKLMNPQRTUVWXY34679';
    var s = '';
    for (var i = 0; i < 4; i++) s += abc.charAt(Math.floor(Math.random() * abc.length));
    return 'KL-' + s;
  }

  function longDate(d) {
    return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  function openModal(data) {
    if (!modal) return;
    lastFocus = document.activeElement;
    var m = function (k) { return modal.querySelector('[data-m="' + k + '"]'); };
    if (m('ref')) m('ref').textContent = data.ref;
    if (m('date')) m('date').textContent = data.date;
    if (m('slot')) m('slot').textContent = data.slot;
    if (m('party')) m('party').textContent = data.party;
    if (m('interest')) m('interest').textContent = data.interest;
    if (m('email')) m('email').textContent = data.email;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    var x = modal.querySelector('.modal__x');
    if (x) x.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('[data-modal-close]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (e) {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    var f = Array.prototype.filter.call(
      modal.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null; }
    );
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- submit ---------- */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errs = validate(true);
      var keys = Object.keys(errs);
      if (keys.length) {
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = keys.length === 1
            ? 'One field needs attention before this can be sent: ' + errs[keys[0]]
            : keys.length + ' fields need attention before this can be sent. The first is marked below.';
        }
        var firstField = document.querySelector('[aria-invalid="true"]');
        if (firstField) { firstField.focus(); firstField.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        return;
      }

      if (statusEl) { statusEl.hidden = true; statusEl.textContent = ''; }
      var d = parse(dateEl.value);
      openModal({
        ref: ref(),
        date: longDate(d),
        slot: slotEl.value,
        party: partyEl.options[partyEl.selectedIndex].textContent,
        interest: interestEl.options[interestEl.selectedIndex].textContent,
        email: emailEl.value.trim()
      });
      form.reset();
      fillSlots();
      Object.keys(MESSAGES).forEach(function (k) { setErr(k, ''); });
    });
  }

  fillSlots();

  /* ============================ FAQ ============================ */
  var items = Array.prototype.slice.call(document.querySelectorAll('.acc__item'));

  items.forEach(function (item) {
    var btn = item.querySelector('.acc__btn');
    var panel = item.querySelector('.acc__panel');
    if (!btn || !panel) return;

    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      items.forEach(function (other) {
        var ob = other.querySelector('.acc__btn');
        var op = other.querySelector('.acc__panel');
        if (!ob || !op || ob === btn) return;
        if (ob.getAttribute('aria-expanded') === 'true') {
          ob.setAttribute('aria-expanded', 'false');
          op.style.height = op.scrollHeight + 'px';
          window.requestAnimationFrame(function () { op.style.height = '0px'; });
          op.addEventListener('transitionend', function hide() {
            if (ob.getAttribute('aria-expanded') === 'false') op.hidden = true;
            op.removeEventListener('transitionend', hide);
          });
        }
      });

      if (open) {
        btn.setAttribute('aria-expanded', 'false');
        panel.style.height = panel.scrollHeight + 'px';
        window.requestAnimationFrame(function () { panel.style.height = '0px'; });
        panel.addEventListener('transitionend', function hide() {
          if (btn.getAttribute('aria-expanded') === 'false') panel.hidden = true;
          panel.removeEventListener('transitionend', hide);
        });
      } else {
        btn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        var h = panel.scrollHeight;
        panel.style.height = '0px';
        window.requestAnimationFrame(function () { panel.style.height = h + 'px'; });
        panel.addEventListener('transitionend', function grow() {
          if (btn.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto';
          panel.removeEventListener('transitionend', grow);
        });
      }
    });
  });

  window.addEventListener('resize', function () {
    items.forEach(function (item) {
      var btn = item.querySelector('.acc__btn');
      var panel = item.querySelector('.acc__panel');
      if (btn && panel && btn.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto';
    });
  });
})();

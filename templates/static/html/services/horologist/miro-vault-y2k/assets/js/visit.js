/* ==============================================================
   Miro & Vault — visit.js
   Request dialog: open/close, date validation (Tue–Sat, not in
   the past), field validation, FAQ accordion, done state.
   ============================================================== */
(() => {
  'use strict';
  const MV = window.MV || {};
  const $ = MV.$ || ((s, r = document) => r.querySelector(s));
  const $$ = MV.$$ || ((s, r = document) => Array.from(r.querySelectorAll(s)));

  /* --------------------------------------------------------- FAQ */
  $$('.faq').forEach((item) => {
    const q = $('.faq__q', item);
    q.addEventListener('click', () => {
      const open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ------------------------------------------------------ dialog */
  const dlg = document.getElementById('visitDlg');
  const form = document.getElementById('visitForm');
  const done = document.getElementById('dlgDone');
  const openBtn = document.getElementById('openVisit');
  const closeBtn = document.getElementById('dlgClose');
  const doneClose = document.getElementById('doneClose');
  const dateInput = document.getElementById('fDate');

  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let lastFocus = null;

  function openDlg() {
    lastFocus = document.activeElement;
    form.hidden = false;
    done.hidden = true;
    dlg.showModal();
    const first = $('#fName');
    if (first) first.focus({ preventScroll: true });
  }
  function closeDlg() {
    dlg.close();
  }

  if (openBtn) openBtn.addEventListener('click', openDlg);
  if (closeBtn) closeBtn.addEventListener('click', closeDlg);
  if (doneClose) doneClose.addEventListener('click', closeDlg);
  dlg.addEventListener('close', () => {
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  });
  // click on the backdrop closes
  dlg.addEventListener('click', (e) => {
    const r = dlg.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dlg.close();
  });

  /* date: default value = next open day */
  function nextOpen(from = new Date()) {
    const d = new Date(from);
    d.setDate(d.getDate() + 1);
    while (d.getDay() === 0 || d.getDay() === 1) d.setDate(d.getDate() + 1);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }
  if (dateInput) {
    dateInput.min = nextOpen();
    dateInput.value = nextOpen();
  }

  function dateProblem(value) {
    if (!value) return 'Pick a day for the door to open.';
    const [y, m, d] = value.split('-').map(Number);
    const picked = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (picked <= today) return 'Visits start from tomorrow — pick a later day.';
    const dow = picked.getDay();
    if (dow === 0 || dow === 1) return 'The door stays shut on Sundays and Mondays. Choose Tuesday to Saturday.';
    return null;
  }

  function setBad(input, msg) {
    const fld = input.closest('.fld');
    fld.classList.toggle('is-bad', Boolean(msg));
    const err = fld.querySelector('.fld__err');
    if (msg) err.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validate() {
    let ok = true;
    const name = document.getElementById('fName');
    const email = document.getElementById('fEmail');
    const date = document.getElementById('fDate');

    if (!name.value.trim()) { setBad(name, 'Tell us who to expect at the door.'); ok = false; }
    else setBad(name, null);

    if (!emailRe.test(email.value.trim())) { setBad(email, 'That address will not carry a confirmation.'); ok = false; }
    else setBad(email, null);

    const dProb = dateProblem(date.value);
    if (dProb) { setBad(date, dProb); ok = false; }
    else setBad(date, null);

    return ok;
  }

  ['fName', 'fEmail', 'fDate'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => {
      const fld = el.closest('.fld');
      if (fld.classList.contains('is-bad')) validate();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      const bad = form.querySelector('.fld.is-bad .fld__in');
      if (bad) bad.focus();
      return;
    }
    const dateVal = document.getElementById('fDate').value;
    const [y, m, d] = dateVal.split('-').map(Number);
    const picked = new Date(y, m - 1, d);
    const day = DAY_NAMES[picked.getDay()];
    const guests = document.getElementById('fGuests').value;
    const ref = `MV-REQ · ${day} ${String(d).padStart(2, '0')}.${String(m).padStart(2, '0')} · ${guests} guest${guests === '1' ? '' : 's'}`;
    document.getElementById('doneRef').textContent = ref;
    form.hidden = true;
    done.hidden = false;
    const firstBtn = done.querySelector('button');
    if (firstBtn) firstBtn.focus();
  });
})();

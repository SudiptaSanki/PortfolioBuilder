/* NIGHTLINE VFX — booking: availability strip, modal, validation, FAQ */
(() => {
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const SHIFTS = [
    { id: 'day', label: 'Day', time: '09–19' },
    { id: 'afternoon', label: 'Aft', time: '15–19' },
    { id: 'night', label: 'Night', time: '19–03' }
  ];

  /* =============================================== availability strip */
  const daysEl = $('[data-days]');
  const buildDays = () => {
    if (!daysEl) return;
    const today = startOfToday();
    daysEl.innerHTML = '';
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const wd = d.getDay();
      const shut = wd === 0;
      const cell = document.createElement('div');
      cell.className = 'day' + (i === 0 ? ' is-today' : '') + (shut ? ' is-shut' : '');
      cell.innerHTML = `<div class="day-top"><b>${i === 0 ? 'Today' : WD[wd]}</b><span>${d.getDate()}</span></div>`;

      if (shut) {
        SHIFTS.forEach((s) => {
          const b = document.createElement('span');
          b.className = 'slot';
          b.dataset.state = 'shut';
          b.textContent = 'Closed';
          b.setAttribute('aria-disabled', 'true');
          cell.appendChild(b);
        });
        const note = document.createElement('p');
        note.className = 'day-note';
        note.textContent = 'Sunday — building shut';
        cell.appendChild(note);
      } else {
        const heldIdx = (d.getDate() + d.getMonth() * 2) % 4;
        SHIFTS.forEach((s, idx) => {
          const noNight = s.id === 'night' && wd === 6;
          const held = !noNight && idx === heldIdx;
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'slot';
          if (noNight) {
            b.dataset.state = 'shut';
            b.textContent = '— ';
            const em = document.createElement('em');
            em.textContent = 'no night';
            b.appendChild(em);
            b.setAttribute('aria-disabled', 'true');
          } else if (held) {
            b.dataset.state = 'held';
            b.textContent = s.label;
            const em = document.createElement('em');
            em.textContent = 'held';
            b.appendChild(em);
            b.setAttribute('aria-disabled', 'true');
          } else {
            b.dataset.state = 'free';
            b.dataset.date = iso(d);
            b.dataset.session = s.id;
            b.textContent = s.label;
            const em = document.createElement('em');
            em.textContent = s.time;
            b.appendChild(em);
            b.setAttribute('aria-label', `Book ${s.label.toLowerCase()} shift on ${WD[wd]} ${d.getDate()} ${d.toLocaleString('en-US', { month: 'long' })}`);
          }
          cell.appendChild(b);
        });
        const note = document.createElement('p');
        note.className = 'day-note';
        note.textContent = i === 0 ? 'Bookable today' : (wd === 6 ? 'Night shift off' : 'Two artists on');
        cell.appendChild(note);
      }
      daysEl.appendChild(cell);
    }

    $$('[data-state="free"]', daysEl).forEach((b) => {
      b.addEventListener('click', () => openModal({ date: b.dataset.date, session: b.dataset.session }));
    });
  };

  /* =============================================== modal */
  const modal = $('[data-modal]');
  const form = $('[data-form]');
  const receipt = $('[data-receipt]');
  const status = $('[data-form-status]');
  let lastFocus = null;

  const openModal = (opts = {}) => {
    if (!modal) return;
    lastFocus = document.activeElement;
    // always start on the form
    if (form) form.style.display = '';
    if (receipt) { receipt.dataset.show = 'false'; }
    if (opts.date) $('#f-date').value = opts.date;
    if (opts.session) $('#f-session').value = opts.session;
    modal.dataset.open = 'true';
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const first = $('#f-name');
      if (first) first.focus();
    }, 120);
  };

  const closeModal = () => {
    if (!modal) return;
    modal.dataset.open = 'false';
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  $$('[data-open-modal]').forEach((b) => b.addEventListener('click', () => openModal()));
  $$('[data-close-modal]').forEach((b) => b.addEventListener('click', closeModal));
  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (modal.dataset.open !== 'true') return;
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'Tab') {
        const f = $$('a[href], button:not([disabled]), input, select, textarea', modal).filter((el) => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  const again = $('[data-again]');
  if (again) again.addEventListener('click', () => {
    if (receipt) receipt.dataset.show = 'false';
    if (form) { form.style.display = ''; form.reset(); }
    clearErrors();
    const n = $('#f-name');
    if (n) n.focus();
  });

  /* =============================================== validation */
  const fields = ['name', 'email', 'bay', 'date', 'session'];
  const wrap = (name) => $(`[data-field="${name}"]`);
  const errEl = (name) => {
    const w = wrap(name);
    return w ? w.querySelector('.err') : null;
  };
  const setErr = (name, msg) => {
    const w = wrap(name);
    const e = errEl(name);
    if (w) w.dataset.invalid = msg ? 'true' : 'false';
    const input = w ? w.querySelector('input, select') : null;
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (e) e.textContent = msg || '';
    return !msg;
  };
  const clearErrors = () => fields.forEach((f) => setErr(f, ''));

  const dateError = (value, session) => {
    if (!value) return 'Choose a date';
    const d = new Date(value + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return 'That date does not exist';
    const today = startOfToday();
    if (d < today) return 'That date has passed';
    const max = new Date(today); max.setDate(max.getDate() + 120);
    if (d > max) return 'We book 120 days ahead — call for anything further';
    if (d.getDay() === 0) return 'The studio is closed on Sundays';
    if (d.getDay() === 6 && session === 'night') return 'No night shift on Saturdays — the crew is off';
    return '';
  };

  const check = () => {
    if (!form) return false;
    const v = (id) => (form.querySelector('#f-' + id) || {}).value || '';
    let ok = true;
    ok = setErr('name', v('name').trim().length > 1 ? '' : 'Tell us who is asking') && ok;
    ok = setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email').trim()) ? '' : 'An email the desk can reply to') && ok;
    ok = setErr('bay', v('bay') ? '' : 'Choose the bay') && ok;
    ok = setErr('session', v('session') ? '' : 'Choose the shift') && ok;
    ok = setErr('date', dateError(v('date'), v('session'))) && ok;
    return ok;
  };

  if (form) {
    const dateInput = $('#f-date');
    if (dateInput) {
      dateInput.min = iso(startOfToday());
      const max = startOfToday(); max.setDate(max.getDate() + 120);
      dateInput.max = iso(max);
    }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const ok = check();
      if (!ok) {
        if (status) status.textContent = 'Some fields need a second look.';
        const firstBad = fields.map(wrap).find((w) => w && w.dataset.invalid === 'true');
        const input = firstBad ? firstBad.querySelector('input, select') : null;
        if (input) input.focus();
        return;
      }
      if (status) status.textContent = '';

      const v = (id) => (form.querySelector('#f-' + id) || {}).value || '';
      const ref = 'NL-84-' + (Date.now().toString(36).slice(-2) + Math.random().toString(36).slice(-2)).toUpperCase();
      const d = new Date(v('date') + 'T00:00:00');
      const bayNames = { '01': 'Bay 01 — Paintbox', '02': 'Bay 02 — Telecine & grade', '03': 'Bay 03 — Titles', '04': 'Bay 04 — Tape & layback' };
      const shiftNames = { day: 'Day, 09:00 – 19:00', afternoon: 'Afternoon, 15:00 – 19:00', night: 'Night, 19:00 – 03:00' };

      const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };
      set('[data-ref]', ref);
      set('[data-r-name]', v('name').trim() + (v('company').trim() ? ' · ' + v('company').trim() : ''));
      set('[data-r-bay]', bayNames[v('bay')] || '—');
      set('[data-r-date]', d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
      set('[data-r-session]', shiftNames[v('session')] || '—');

      form.style.display = 'none';
      if (receipt) {
        receipt.dataset.show = 'true';
        const r = receipt.querySelector('[data-ref]');
        if (r) r.focus();
      }
    });

    // live re-validation of a field once it has been touched
    fields.forEach((name) => {
      const w = wrap(name);
      if (!w) return;
      const input = w.querySelector('input, select');
      if (!input) return;
      const v = (id) => (form.querySelector('#f-' + id) || {}).value || '';
      const revalidate = () => {
        if (w.dataset.invalid !== 'true') return;
        if (name === 'name') setErr('name', input.value.trim().length > 1 ? '' : 'Tell us who is asking');
        if (name === 'email') setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim()) ? '' : 'An email the desk can reply to');
        if (name === 'bay') setErr('bay', input.value ? '' : 'Choose the bay');
        if (name === 'session') setErr('session', input.value ? '' : 'Choose the shift');
        if (name === 'date') setErr('date', dateError(input.value, v('session')));
      };
      input.addEventListener('input', revalidate);
      input.addEventListener('change', revalidate);
    });
  }

  /* =============================================== FAQ */
  $$('[data-faq]').forEach((item) => {
    const btn = item.querySelector('[data-faq-q]');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = item.dataset.open === 'true';
      $$('[data-faq]').forEach((other) => {
        other.dataset.open = 'false';
        const b = other.querySelector('[data-faq-q]');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.dataset.open = 'true';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  buildDays();
})();

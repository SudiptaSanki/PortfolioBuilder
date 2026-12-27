/* Dr. Clara Takahashi — advising page behaviour.
   Slot board → pre-filled <dialog> booking form (date validation: ≥ 2 days
   ahead, ≤ 12 weeks, Tue/Thu only, closures and full slots blocked),
   confirmation with reference code, session request list, FAQ accordion. */

const dialog = document.getElementById('bookDialog');

if (dialog) {
  const els = {
    form: document.getElementById('bookForm'),
    done: document.getElementById('bookDone'),
    error: document.getElementById('bookError'),
    date: document.getElementById('bookDate'),
    time: document.getElementById('bookTime'),
    name: document.getElementById('bookName'),
    email: document.getElementById('bookEmail'),
    topic: document.getElementById('bookTopic'),
    note: document.getElementById('bookNote'),
    consent: document.getElementById('bookConsent'),
    ref: document.getElementById('bookRef'),
    summary: document.getElementById('bookSummary'),
    another: document.getElementById('bookAnother'),
    doneClose: document.getElementById('bookDoneClose'),
    close: document.getElementById('closeDialog'),
    cancel: document.getElementById('bookCancel'),
    myReq: document.getElementById('myRequests'),
    myList: document.getElementById('myList')
  };

  const pad2 = (n) => String(n).padStart(2, '0');
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const toISO = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  const parseISO = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return null;
    return d;
  };
  const dayDiff = (a, b) => Math.round((startOfDay(a) - startOfDay(b)) / 86400000);
  const fmtLong = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).replace(',', '');

  const TIMES = ['14:00', '15:00', '16:00'];
  const TOPICS = {
    advising: 'Course & module advising',
    rotation: 'Lab rotation application',
    letter: 'Reference letter',
    research: 'Research question'
  };
  const CLOSURES = [
    { from: '2026-12-24', to: '2027-01-03', label: 'winter closure' },
    { from: '2027-02-08', to: '2027-02-12', label: 'reading week' }
  ];
  /* slots already marked Full on the board */
  const booked = new Set([
    '2027-01-12|15:00', '2027-01-14|15:00',
    '2027-01-19|14:00', '2027-01-21|16:00',
    '2027-01-26|16:00', '2027-01-28|14:00'
  ]);

  const today0 = () => startOfDay(new Date());
  const minDate = () => { const d = today0(); d.setDate(d.getDate() + 2); return d; };
  const maxDate = () => { const d = today0(); d.setDate(d.getDate() + 84); return d; };

  /* date input hint bounds */
  if (els.date) {
    els.date.min = toISO(minDate());
    els.date.max = toISO(maxDate());
  }

  /* ------------------------------------------------------------- validation */
  function validate(data) {
    const errors = [];
    const add = (field, msg) => errors.push({ field, msg });
    const now = today0();
    const iso = data.date;
    const d = parseISO(iso);
    let diff = null;

    if (!d) {
      add('date', 'Choose a date for the meeting.');
    } else {
      diff = dayDiff(d, now);
      if (diff < 2) add('date', 'Choose a date at least two days from today.');
      else if (diff > 84) add('date', 'Choose a date within the next 12 weeks (by ' + fmtLong(maxDate()) + ').');
      else if (![2, 4].includes(d.getDay())) add('date', 'Office hours run on Tuesdays and Thursdays only.');
      else {
        const closed = CLOSURES.find((c) => iso >= c.from && iso <= c.to);
        if (closed) add('date', 'The university is closed for ' + closed.label + ' (' + fmtLong(d) + ') — pick another date.');
      }
    }

    if (!TIMES.includes(data.time)) {
      add('time', 'Choose one of 14:00, 15:00 or 16:00.');
    } else if (iso && TIMES.includes(data.time) && booked.has(iso + '|' + data.time)) {
      add('time', 'That slot is already full — pick another time.');
    }

    if (!data.name || data.name.trim().length < 2) add('name', 'Tell us your name (at least 2 characters).');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((data.email || '').trim())) add('email', 'Enter a valid university email address.');
    if (!Object.prototype.hasOwnProperty.call(TOPICS, data.topic)) add('topic', 'Choose what the meeting is about.');
    if (!data.consent) add('consent', 'Please tick the confirmation box so we know this is a request.');

    return { ok: errors.length === 0, errors, date: d };
  }

  const clearErrors = () => {
    if (els.error) { els.error.hidden = true; els.error.innerHTML = ''; }
    [els.date, els.time, els.name, els.email, els.topic, els.consent].forEach((el) => {
      if (el) el.removeAttribute('aria-invalid');
    });
  };

  const showErrors = (errors) => {
    clearErrors();
    if (!errors.length) return;
    const list = document.createElement('ul');
    errors.forEach((err) => {
      const li = document.createElement('li');
      li.textContent = err.msg;
      list.appendChild(li);
      const el = els[err.field];
      if (el) el.setAttribute('aria-invalid', 'true');
    });
    els.error.appendChild(list);
    els.error.hidden = false;
    const first = els[errors[0].field];
    if (first && typeof first.focus === 'function') first.focus();
  };

  /* ------------------------------------------------------------ open / reset */
  let lastTrigger = null;

  const resetForm = () => {
    els.form.reset();
    clearErrors();
    els.form.hidden = false;
    els.done.hidden = true;
    dialog.setAttribute('aria-labelledby', 'bookTitle');
    if (els.date) els.date.min = toISO(minDate());
    if (els.date) els.date.max = toISO(maxDate());
  };

  const openDialog = (opts = {}) => {
    if (!dialog.open) lastTrigger = document.activeElement;
    resetForm();
    if (opts.date) els.date.value = opts.date;
    if (opts.time) els.time.value = opts.time;
    if (opts.topic && Object.prototype.hasOwnProperty.call(TOPICS, opts.topic)) els.topic.value = opts.topic;
    if (opts.note) els.note.value = opts.note;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('is-locked');
    window.setTimeout(() => {
      const target = opts.date ? (opts.time ? els.name : els.time) : els.date;
      if (target && dialog.open) target.focus();
    }, 40);
  };

  const closeDialog = () => {
    if (dialog.open) dialog.close();
  };

  dialog.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    if (lastTrigger && document.contains(lastTrigger) && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });

  /* click on the dark backdrop (the dialog element itself) closes it */
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });

  if (els.close) els.close.addEventListener('click', closeDialog);
  if (els.cancel) els.cancel.addEventListener('click', closeDialog);
  if (els.doneClose) els.doneClose.addEventListener('click', closeDialog);
  if (els.another) {
    els.another.addEventListener('click', () => {
      resetForm();
      window.setTimeout(() => els.date.focus(), 30);
    });
  }

  /* --------------------------------------------------------------- submission */
  if (els.form) {
    els.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {
        date: els.date.value,
        time: els.time.value,
        name: els.name.value,
        email: els.email.value,
        topic: els.topic.value,
        note: els.note.value,
        consent: els.consent.checked
      };
      const result = validate(data);
      if (!result.ok) {
        showErrors(result.errors);
        return;
      }
      clearErrors();
      const d = result.date;
      const iso = toISO(d);
      const key = iso + '|' + data.time;
      booked.add(key);

      const ref = 'CT-' + String(d.getFullYear()).slice(2) + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + data.time.slice(0, 2);
      const summary = fmtLong(d) + ' · ' + data.time + ' · 30 minutes · ' + TOPICS[data.topic] + ' · Lab 4-12, Kōsei Hall 4F';
      els.ref.textContent = ref;
      els.summary.textContent = summary;

      /* mark the board slot as requested */
      const boardBtn = document.querySelector('.slot-btn[data-date="' + iso + '"][data-time="' + data.time + '"]');
      if (boardBtn) {
        boardBtn.disabled = true;
        boardBtn.classList.add('is-booked');
        boardBtn.setAttribute('aria-disabled', 'true');
        const sp = boardBtn.querySelector('span');
        if (sp) sp.textContent = 'Requested ✓';
      }

      /* session list */
      if (els.myList) {
        const li = document.createElement('li');
        const b = document.createElement('b');
        b.textContent = ref;
        const sp = document.createElement('span');
        sp.textContent = summary + (data.name.trim() ? ' · ' + data.name.trim() : '');
        li.appendChild(b);
        li.appendChild(sp);
        els.myList.appendChild(li);
        els.myReq.hidden = false;
      }

      els.form.hidden = true;
      els.done.hidden = false;
      dialog.setAttribute('aria-labelledby', 'bookDoneTitle');
      els.done.focus();
      if (window.TakahashiChem) window.TakahashiChem.sound.ring(1568, 0.6);
    });
  }

  /* ----------------------------------------------------------- board triggers */
  document.querySelectorAll('.slot-btn[data-date]:not([disabled])').forEach((btn) => {
    btn.addEventListener('click', () => {
      openDialog({
        date: btn.dataset.date,
        time: btn.dataset.time,
        topic: 'advising'
      });
    });
  });

  document.querySelectorAll('.rot__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openDialog({
        topic: btn.dataset.topic || 'rotation',
        note: btn.dataset.note || ''
      });
    });
  });

  ['openBook', 'openBook2'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => openDialog({}));
  });

  /* header links to advising.html#book open the form on arrival */
  const hashOpen = () => {
    if (location.hash === '#book' && !dialog.open) openDialog({});
  };
  window.addEventListener('hashchange', hashOpen);
  if (location.hash === '#book') window.setTimeout(hashOpen, 120);

  window.AdvisingDesk = { open: openDialog, close: closeDialog, validate, booked };
}

/* ==================================================================== FAQ */
const faq = document.getElementById('faq');
if (faq) {
  const items = Array.from(faq.querySelectorAll('.faq__item'));
  items.forEach((item) => {
    const btn = item.querySelector('.faq__btn');
    const panel = item.querySelector('.faq__panel');
    if (!btn || !panel) return;
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      items.forEach((other) => {
        const ob = other.querySelector('.faq__btn');
        const op = other.querySelector('.faq__panel');
        if (!ob || !op) return;
        ob.setAttribute('aria-expanded', 'false');
        op.hidden = true;
        other.classList.remove('is-open');
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        item.classList.add('is-open');
        if (window.TakahashiChem) window.TakahashiChem.sound.ring(1174.7, 0.3);
      }
    });
  });
}

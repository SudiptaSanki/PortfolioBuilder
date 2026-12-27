/* KAIRO & CHROME — showroom.js
   Private buyer showroom booking <dialog> with date rules, review + filed view,
   and the single-open FAQ accordion. Front-end only: nothing is sent or stored. */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const startOfToday = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const parseISO = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return iso(d) === s ? d : null;
  };
  const fmtDate = (d) => new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).format(d);

  const INTERESTS = { footwear: 'Footwear — 8 prototypes', apparel: 'Apparel — 4 pieces', both: 'Both — full Drop 03 rail' };

  /* ---------------- booking dialog ---------------- */
  const dialog = $('[data-book-dialog]');
  const form = $('[data-book-form]');
  if (dialog && form) {
    const filed = $('[data-book-filed]', dialog);
    const errBox = $('[data-book-error]', form);
    const fields = {
      name: $('#bk-name', form),
      company: $('#bk-company', form),
      email: $('#bk-email', form),
      date: $('#bk-date', form),
      slot: $('#bk-slot', form),
      interest: $('#bk-interest', form),
      notes: $('#bk-notes', form)
    };

    const setBounds = () => {
      const today = startOfToday();
      fields.date.min = iso(addDays(today, 1));
      fields.date.max = iso(addDays(today, 90));
    };

    const check = (key) => {
      const v = (fields[key].value || '').trim();
      if (key === 'name') {
        if (!v) return 'Tell us who is coming.';
        if (v.length < 2) return 'Names need at least two characters.';
        return '';
      }
      if (key === 'email') {
        if (!v) return 'We need an email to confirm the slot.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That email does not look right — check for a typo.';
        return '';
      }
      if (key === 'date') {
        if (!v) return 'Pick a date for the viewing.';
        const d = parseISO(v);
        if (!d) return 'Pick a valid date.';
        const today = startOfToday();
        const min = addDays(today, 1);
        const max = addDays(today, 90);
        if (d < min) return 'Viewings start from tomorrow — pick a later date.';
        if (d > max) return 'The book only opens 90 days ahead — pick an earlier date.';
        const day = d.getDay();
        if (day === 0) return 'The showroom is closed on Sundays.';
        if (day === 1) return 'The showroom is closed on Mondays.';
        return '';
      }
      if (key === 'slot') {
        if (!v) return 'Choose a time slot.';
        const d = parseISO(fields.date.value);
        if (d && d.getDay() === 6 && v === '17:00') return 'Saturday’s last slot is 15:30.';
        return '';
      }
      if (key === 'interest') {
        if (!v) return 'Tell us what to pull from the archive.';
        return '';
      }
      return '';
    };

    const showError = (key, msg) => {
      const el = $('[data-err-for="' + key + '"]', form);
      fields[key].setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) fields[key].setAttribute('aria-invalid', 'true'); else fields[key].removeAttribute('aria-invalid');
      if (el) {
        el.textContent = msg || '';
        el.hidden = !msg;
      }
    };

    const validateAll = () => {
      const errors = {};
      Object.keys(fields).forEach((k) => {
        if (k === 'company' || k === 'notes') return;
        const msg = check(k);
        if (msg) errors[k] = msg;
        showError(k, msg);
      });
      const keys = Object.keys(errors);
      if (keys.length) {
        errBox.textContent = 'Fix ' + keys.length + ' field' + (keys.length > 1 ? 's' : '') + ' before we can file the request.';
        errBox.hidden = false;
      } else {
        errBox.hidden = true;
        errBox.textContent = '';
      }
      return errors;
    };

    /* live re-check once a field was touched */
    ['name', 'email', 'date', 'slot', 'interest'].forEach((k) => {
      const ev = fields[k].tagName === 'SELECT' || fields[k].type === 'date' ? 'change' : 'input';
      fields[k].addEventListener(ev, () => {
        if (fields[k].getAttribute('aria-invalid') === 'true' || !errBox.hidden) {
          const msg = check(k);
          showError(k, msg);
          /* also re-check slot when date changes */
          if (k === 'date' && fields.slot.value && fields.slot.getAttribute('aria-invalid') === 'true') showError('slot', check('slot'));
        }
      });
    });

    const resetForm = () => {
      form.reset();
      Object.keys(fields).forEach((k) => { showError(k, ''); fields[k].removeAttribute('aria-invalid'); });
      errBox.hidden = true;
      errBox.textContent = '';
    };

    const showForm = () => {
      form.hidden = false;
      filed.hidden = true;
    };

    const open = () => {
      setBounds();
      if (!dialog.open) dialog.showModal();
      document.body.classList.add('modal-open');
      if (filed.hidden) {
        const target = fields.name.getAttribute('aria-invalid') === 'true' ? fields.name : fields.name;
        setTimeout(() => target.focus(), 60);
      }
    };

    const close = () => {
      if (dialog.open) dialog.close();
    };

    $$('[data-book-open]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); open(); }));
    $$('[data-book-close]', dialog).forEach((b) => b.addEventListener('click', () => {
      /* Done from the filed view resets for the next visit */
      if (!filed.hidden) { resetForm(); showForm(); }
      close();
    }));

    dialog.addEventListener('click', (e) => {
      /* backdrop click: target is the dialog itself when the box does not cover the point */
      if (e.target === dialog) close();
    });
    dialog.addEventListener('cancel', (e) => {
      /* native Escape — keep state, just sync body class on close event */
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      setBounds();
      const errors = validateAll();
      const keys = Object.keys(errors);
      if (keys.length) {
        fields[keys[0]].focus();
        return;
      }
      /* file the request */
      const d = parseISO(fields.date.value);
      const today = startOfToday();
      const ref = 'KX-SHW-' + String(today.getFullYear()).slice(2) + pad(today.getMonth() + 1) + pad(today.getDate()) + '-' + pad(Math.floor(Math.random() * 90) + 10);
      $('[data-book-ref]', filed).textContent = ref;
      const rows = [
        ['Name', fields.name.value.trim() + (fields.company.value.trim() ? ' · ' + fields.company.value.trim() : '')],
        ['Email', fields.email.value.trim()],
        ['Date', fmtDate(d) + ' · ' + fields.slot.value],
        ['Focus', INTERESTS[fields.interest.value] || fields.interest.value],
        ['Notes', fields.notes.value.trim() || '—']
      ];
      const dl = $('[data-book-summary]', filed);
      dl.innerHTML = '';
      rows.forEach(([k, v]) => {
        const row = document.createElement('div');
        const dt = document.createElement('dt'); dt.textContent = k;
        const dd = document.createElement('dd'); dd.textContent = v;
        row.append(dt, dd);
        dl.appendChild(row);
      });
      form.hidden = true;
      filed.hidden = false;
      const again = $('[data-book-again]', filed);
      if (again) again.focus();
    });

    $('[data-book-again]', filed).addEventListener('click', () => {
      resetForm();
      showForm();
      setBounds();
      fields.name.focus();
    });

    /* deeplink: other pages link to showroom.html#book */
    if (location.hash === '#book') {
      setTimeout(open, 250);
    }
    window.addEventListener('hashchange', () => { if (location.hash === '#book') open(); });

    window.KairoShowroom = {
      open, close, validateAll,
      state: () => ({ open: dialog.open, filed: !filed.hidden, ref: $('[data-book-ref]', filed).textContent })
    };
  }

  /* ---------------- FAQ accordion ---------------- */
  const faq = $('[data-faq]');
  if (faq) {
    const items = $$('.faq__item', faq);
    items.forEach((item) => {
      const q = $('.faq__q', item);
      const a = $('.faq__a', item);
      q.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        items.forEach((o) => {
          o.classList.remove('is-open');
          $('.faq__q', o).setAttribute('aria-expanded', 'false');
          $('.faq__a', o).setAttribute('aria-hidden', 'true');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          q.setAttribute('aria-expanded', 'true');
          a.setAttribute('aria-hidden', 'false');
        }
      });
    });
  }
})();

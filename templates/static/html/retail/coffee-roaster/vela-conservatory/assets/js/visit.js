/* VELA CONSERVATORY — visit: table booking modal, inline enquiry, FAQ */
(() => {
  'use strict';
  const { $, $$, focusables } = window.VELA;

  /* --------------------------------------------------- modal plumbing */
  const modal = $('[data-modal]');
  let returnTo = null;

  function openModal(trigger) {
    if (!modal) return;
    returnTo = trigger || document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const dateInput = $('#f-date', modal);
    if (dateInput && !dateInput.value) dateInput.value = nextOpenDay(1);
    if (dateInput) dateInput.min = iso(new Date());
    const first = focusables(modal.querySelector('.modal__box'))[0];
    window.setTimeout(() => (first || modal.querySelector('.modal__box')).focus(), 120);
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (returnTo) returnTo.focus();
  }

  $$('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  if (modal) {
    $$('[data-close-modal]', modal).forEach((el) => el.addEventListener('click', closeModal));
    modal.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal__veil')) closeModal();
    });
    modal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key !== 'Tab') return;
      const items = focusables(modal.querySelector('.modal__box'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeModal();
  });

  /* --------------------------------------------------- date helpers */
  const iso = (d) => {
    const copy = new Date(d);
    copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
    return copy.toISOString().slice(0, 10);
  };

  const isOpenDay = (d) => d.getDay() !== 1 && d.getDay() !== 2;

  function nextOpenDay(offset = 0) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    let guard = 0;
    while (!isOpenDay(d) && guard < 14) { d.setDate(d.getDate() + 1); guard += 1; }
    return iso(d);
  }

  const prettyDate = (value) => {
    const d = new Date(value + 'T12:00:00');
    return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  /* --------------------------------------------------- booking form */
  const form = $('[data-booking-form]');

  const setError = (field, message) => {
    const err = document.querySelector(`[data-err="${field.name}"]`);
    if (err) err.textContent = message || '';
    if (field) field.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  if (form) {
    const dateField = $('[name="date"]', form);

    if (dateField) {
      dateField.min = iso(new Date());
      dateField.value = nextOpenDay(1);
      dateField.addEventListener('change', () => {
        if (!dateField.value) return;
        const d = new Date(dateField.value + 'T12:00:00');
        setError(dateField, isOpenDay(d) ? '' : 'We open Wednesday to Sunday. Pick one of those days.');
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      let bad = null;

      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const date = (data.get('date') || '').toString();
      const time = (data.get('time') || '').toString();
      const party = (data.get('party') || '').toString();
      const experience = (data.get('experience') || '').toString();

      if (!name || name.length < 2) { setError(form.elements.name, 'Tell us who the table is for.'); bad = bad || form.elements.name; }
      else setError(form.elements.name, '');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError(form.elements.email, 'We need an email we can reply to.'); bad = bad || form.elements.email; }
      else setError(form.elements.email, '');

      if (!date) { setError(dateField, 'Pick a day.'); bad = bad || dateField; }
      else {
        const d = new Date(date + 'T12:00:00');
        if (!isOpenDay(d)) { setError(dateField, 'We open Wednesday to Sunday. Pick one of those days.'); bad = bad || dateField; }
        else setError(dateField, '');
      }

      if (!time) { setError(form.elements.time, 'Choose a sitting.'); bad = bad || form.elements.time; }
      else setError(form.elements.time, '');

      if (!party) { setError(form.elements.party, 'How many of you?'); bad = bad || form.elements.party; }
      else setError(form.elements.party, '');

      if (!experience) { setError(form.elements.experience, 'Pick what you are coming for.'); bad = bad || form.elements.experience; }
      else setError(form.elements.experience, '');

      if (bad) { bad.focus(); return; }

      const code = 'VELA-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      const receipt = $('[data-receipt]', form);
      if (receipt) receipt.dataset.code = code;

      const set = (key, value) => {
        const el = document.querySelector(`[data-r="${key}"]`);
        if (el) el.textContent = value;
      };
      set('code', code);
      set('date', prettyDate(date));
      set('time', time);
      set('party', party);
      set('experience', experience);
      set('name', name);

      $('[data-booking-step="form"]', modal).hidden = true;
      const success = $('[data-booking-step="success"]', modal);
      success.hidden = false;
      const heading = $('h3', success);
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
    });

    const again = $('[data-book-again]', modal);
    if (again) {
      again.addEventListener('click', () => {
        form.reset();
        if (dateField) dateField.value = nextOpenDay(1);
        $$('.field__err', form).forEach((el) => { el.textContent = ''; });
        $$('[aria-invalid]', form).forEach((el) => el.setAttribute('aria-invalid', 'false'));
        $('[data-booking-step="form"]', modal).hidden = false;
        $('[data-booking-step="success"]', modal).hidden = true;
        openModal(returnTo);
      });
    }
  }

  /* --------------------------------------------------- inline enquiry */
  const enquiry = $('[data-enquiry]');
  if (enquiry) {
    enquiry.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = enquiry.querySelector('[name="h-email"]');
      const field = enquiry.querySelector('[data-err="h-email"]');
      const value = (email.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
        if (field) field.textContent = 'Check the email address.';
        email.setAttribute('aria-invalid', 'true');
        email.focus();
        return;
      }
      if (field) field.textContent = '';
      email.setAttribute('aria-invalid', 'false');
      const note = enquiry.querySelector('[data-enquiry-note]');
      if (note) {
        note.textContent = 'Sent. We answer hire enquiries within two working days.';
        note.style.color = '#0b7a5c';
      }
      enquiry.reset();
    });
  }

  /* --------------------------------------------------- faq */
  $$('[data-faq-item]').forEach((item) => {
    const q = $('.faq__q', item);
    if (!q) return;
    q.addEventListener('click', () => {
      const open = q.getAttribute('aria-expanded') === 'true';
      $$('[data-faq-item]').forEach((other) => {
        if (other === item) return;
        other.classList.remove('is-open');
        $('.faq__q', other)?.setAttribute('aria-expanded', 'false');
      });
      q.setAttribute('aria-expanded', String(!open));
      item.classList.toggle('is-open', !open);
    });
  });

  /* open the modal if arriving on #book, or when the hash changes to it */
  const openFromHash = () => {
    if (modal && window.location.hash === '#book' && !modal.classList.contains('is-open')) {
      window.setTimeout(() => openModal($('[data-open-booking]')), 250);
    }
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
})();

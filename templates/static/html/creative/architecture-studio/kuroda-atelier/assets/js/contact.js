/* Kuroda Atelier — enquiry form: inline validation and a local success state */

(function () {
  'use strict';

  const form = document.getElementById('enquiryForm');
  const success = document.getElementById('enquirySuccess');
  if (!form || !success) return;

  const fields = {
    name: { el: document.getElementById('f-name'), msg: 'Please tell us your name.' },
    email: { el: document.getElementById('f-email'), msg: 'A working email address, please.' },
    type: { el: document.getElementById('f-type'), msg: 'Choose the closest project type.' },
    message: { el: document.getElementById('f-message'), msg: 'A line or two about the site and the brief.' },
    consent: { el: document.getElementById('f-consent'), msg: 'Please confirm we may reply by email.' }
  };

  const errFor = (key) => document.getElementById('e-' + key);

  function setError(key, text) {
    const f = fields[key];
    const box = errFor(key);
    if (box) box.textContent = text || '';
    if (text) {
      f.el.setAttribute('aria-invalid', 'true');
      f.el.closest('.field') && f.el.closest('.field').classList.add('has-error');
    } else {
      f.el.removeAttribute('aria-invalid');
      f.el.closest('.field') && f.el.closest('.field').classList.remove('has-error');
    }
  }

  function validate(key) {
    const f = fields[key];
    const v = f.el.type === 'checkbox' ? f.el.checked : String(f.el.value || '').trim();
    let err = '';

    if (key === 'name' && (!v || v.length < 2)) err = f.msg;
    if (key === 'email' && (!v || !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v))) err = f.msg;
    if (key === 'type' && !v) err = f.msg;
    if (key === 'message' && (!v || v.length < 20)) err = f.msg;
    if (key === 'consent' && !v) err = f.msg;

    setError(key, err);
    return !err;
  }

  Object.keys(fields).forEach((key) => {
    const el = fields[key].el;
    el.addEventListener('blur', () => validate(key));
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') validate(key);
    });
    el.addEventListener('change', () => {
      if (el.getAttribute('aria-invalid') === 'true') validate(key);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const order = ['name', 'email', 'type', 'message', 'consent'];
    const bad = order.filter((key) => !validate(key));

    if (bad.length) {
      const first = fields[bad[0]].el;
      first.focus({ preventScroll: true });
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const now = new Date();
    const yy = String(now.getFullYear()).slice(2);
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    const ref = `KA-${yy}${mm}-${rand}`;

    const refEl = success.querySelector('[data-ref]');
    const emailEl = success.querySelector('[data-ref-email]');
    if (refEl) refEl.textContent = ref;
    if (emailEl) emailEl.textContent = fields.email.el.value.trim();

    form.hidden = true;
    success.hidden = false;
    success.focus({ preventScroll: true });
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  const reset = success.querySelector('[data-reset]');
  if (reset) {
    reset.addEventListener('click', () => {
      form.reset();
      Object.keys(fields).forEach((k) => setError(k, ''));
      success.hidden = true;
      form.hidden = false;
      fields.name.el.focus();
    });
  }
})();

/* ==========================================================================
   Soren Motorsport — paddock: enquiry form + copy-to-clipboard
   Demo only: nothing is transmitted anywhere.
   ========================================================================== */
(() => {
  'use strict';

  const form = document.querySelector('[data-form]');
  const done = document.querySelector('[data-done]');
  const refEl = document.querySelector('[data-ref]');
  const doneText = document.querySelector('[data-done-text]');
  const resetBtn = document.querySelector('[data-reset]');

  const showError = (name, show) => {
    const err = document.querySelector(`[data-err="${name}"]`);
    if (err) err.hidden = !show;
    const input = document.querySelector(`[name="${name}"]`);
    if (input) {
      const field = input.closest('.field');
      if (field) field.dataset.bad = show ? 'true' : 'false';
      input.setAttribute('aria-invalid', show ? 'true' : 'false');
    }
  };

  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim());

  if (form && done) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      const consent = form.querySelector('[name="consent"]').checked;

      const problems = {
        name: name.length < 2,
        email: !emailOk(email),
        message: message.length < 8,
        consent: !consent
      };

      Object.entries(problems).forEach(([k, bad]) => showError(k, bad));

      const firstBad = Object.keys(problems).find(k => problems[k]);
      if (firstBad) {
        const el = form.querySelector(`[name="${firstBad}"]`);
        if (el) el.focus();
        return;
      }

      const ref = 'SM-' + String(Math.floor(1000 + Math.random() * 8999));
      if (refEl) refEl.textContent = ref;
      if (doneText) {
        doneText.textContent = `Thanks, ${name.split(' ')[0]}. We reply within two working days, usually sooner.`;
      }
      form.hidden = true;
      done.hidden = false;
      done.querySelector('[data-reset]')?.focus();
    });

    // clear an error as soon as the field is being corrected
    form.querySelectorAll('input, textarea, select').forEach((el) => {
      el.addEventListener('input', () => {
        if (el.name) showError(el.name, false);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        Object.keys({ name: 1, email: 1, message: 1, consent: 1 }).forEach(k => showError(k, false));
        done.hidden = true;
        form.hidden = false;
        form.querySelector('[name="name"]')?.focus();
      });
    }
  }

  /* ------------------------------------------------------------- copy --- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.querySelector('span');
      const original = label ? label.textContent : '';
      try {
        await navigator.clipboard.writeText(value);
        btn.classList.add('is-done');
        if (label) label.textContent = 'copied';
      } catch (err) {
        if (label) label.textContent = 'select & copy';
      }
      setTimeout(() => {
        btn.classList.remove('is-done');
        if (label) label.textContent = original;
      }, 1800);
    });
  });
})();

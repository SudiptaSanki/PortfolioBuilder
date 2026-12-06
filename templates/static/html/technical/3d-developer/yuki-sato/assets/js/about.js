/* Yuki Sato — inquiry form validation and mail handoff. */

(function () {
  const form = document.querySelector('[data-form]');
  if (!form) return;

  const status = form.querySelector('[data-form-status]');
  const fields = Array.from(form.querySelectorAll('input, select, textarea'));

  const rules = {
    name: (v) => v.trim().length >= 2,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    type: (v) => v !== '',
    budget: (v) => v !== '',
    message: (v) => v.trim().length >= 8
  };

  const setInvalid = (el, invalid) => {
    const field = el.closest('.field');
    if (!field) return;
    field.setAttribute('data-invalid', String(invalid));
    el.setAttribute('aria-invalid', String(invalid));
  };

  fields.forEach((el) => {
    el.addEventListener('blur', () => {
      if (el.value === '' && !el.dataset.touched) return;
      el.dataset.touched = '1';
      const rule = rules[el.name];
      if (rule) setInvalid(el, !rule(el.value));
    });
    el.addEventListener('input', () => {
      const rule = rules[el.name];
      if (rule && el.closest('.field').getAttribute('data-invalid') === 'true' && rule(el.value)) {
        setInvalid(el, false);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstBad = null;

    fields.forEach((el) => {
      const rule = rules[el.name];
      if (!rule) return;
      const ok = rule(el.value);
      setInvalid(el, !ok);
      if (!ok && !firstBad) firstBad = el;
    });

    if (firstBad) {
      status.removeAttribute('data-show');
      firstBad.focus({ preventScroll: false });
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const type = String(data.get('type'));
    const budget = String(data.get('budget'));
    const message = String(data.get('message')).trim();

    const subject = `New project: ${type} — ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project: ${type}`,
      `Budget: ${budget}`,
      '',
      message
    ].join('\n');

    const href = `mailto:studio@yukisato.jp?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    status.textContent = 'Your message is ready in your mail app. If nothing opened, write to studio@yukisato.jp and I will pick it up there.';
    status.setAttribute('data-show', 'true');
    window.location.href = href;
  });

  form.addEventListener('reset', () => {
    fields.forEach((el) => setInvalid(el, false));
    status.removeAttribute('data-show');
  });
})();

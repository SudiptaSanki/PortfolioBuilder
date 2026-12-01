// Solstice Interactive — brief form.

(function brief() {
  const form = document.getElementById('projectForm');
  if (!form) return;
  const ok = document.getElementById('formOk');
  const okText = document.getElementById('formOkText');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setValid = (name, valid) => {
    const field = form.querySelector(`[data-field="${name}"]`);
    if (!field) return valid;
    field.classList.toggle('is-bad', !valid);
    return valid;
  };

  const validate = () => {
    const name = form.querySelector('#cName');
    const email = form.querySelector('#cEmail');
    const message = form.querySelector('#cMessage');
    const a = setValid('name', name.value.trim().length >= 2);
    const b = setValid('email', emailRe.test(email.value.trim()));
    const c = setValid('message', message.value.trim().length >= 8);
    return a && b && c;
  };

  ['cName', 'cEmail', 'cMessage'].forEach((id) => {
    const el = document.getElementById(id);
    el &&
      el.addEventListener('input', () => {
        const field = el.closest('.field');
        if (field && field.classList.contains('is-bad')) validate();
      });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      const bad = form.querySelector('.field.is-bad input, .field.is-bad textarea');
      if (bad) bad.focus();
      return;
    }
    const first = form.querySelector('#cName').value.trim().split(/\s+/)[0];
    form.style.display = 'none';
    if (ok) ok.classList.add('is-on');
    if (okText) okText.textContent = `Thanks, ${first}. One of us replies within two working days, usually from Copenhagen.`;
    ok && ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.__solsticeForm = { submitted: true };
  });

  window.__solsticeForm = { submitted: false };
})();

// Bramwell Archive — contact form.

(function form() {
  const el = document.getElementById('archiveForm');
  if (!el) return;
  const ok = document.getElementById('afOk');
  const okText = document.getElementById('afOkText');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const valid = (name, pass) => {
    const field = el.querySelector(`[data-field="${name}"]`);
    if (field) field.classList.toggle('is-invalid', !pass);
    return pass;
  };

  const check = () => {
    const name = el.querySelector('#aName');
    const email = el.querySelector('#aEmail');
    const msg = el.querySelector('#aMessage');
    const a = valid('name', name.value.trim().length >= 2);
    const b = valid('email', emailRe.test(email.value.trim()));
    const c = valid('message', msg.value.trim().length >= 8);
    return a && b && c;
  };

  ['aName', 'aEmail', 'aMessage'].forEach((id) => {
    const input = document.getElementById(id);
    input &&
      input.addEventListener('input', () => {
        const field = input.closest('.af-field');
        if (field && field.classList.contains('is-invalid')) check();
      });
  });

  el.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!check()) {
      const bad = el.querySelector('.af-field.is-invalid input, .af-field.is-invalid textarea');
      if (bad) bad.focus();
      return;
    }
    const first = el.querySelector('#aName').value.trim().split(/\s+/)[0];
    el.style.display = 'none';
    if (ok) ok.classList.add('is-on');
    if (okText) okText.textContent = `We read on Mondays, ${first}. If it needs an answer, one comes from Ada or Iris.`;
    ok && ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.__archiveForm = { submitted: true };
  });

  window.__archiveForm = { submitted: false };
})();

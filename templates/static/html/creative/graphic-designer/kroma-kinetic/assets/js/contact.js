/* Kroma Kinetic — contact intake: blur validation, character count and a
   booking reference in the KK-26-#### format. */
(function () {
  const KK = window.KK;
  if (!KK) return;
  const q = KK.q;
  const qa = KK.qa;
  const form = q('[data-form]');
  if (!form) return;
  const success = q('[data-success]');
  const brief = q('#f-brief');
  const count = q('[data-count]');
  let attempted = false;

  const inputs = {
    name: q('#f-name'),
    org: q('#f-org'),
    email: q('#f-email'),
    budget: q('#f-budget'),
    brief: brief
  };
  const scopes = qa('input[name="scope"]', form);

  function wrapOf(name) {
    return q('[data-field="' + name + '"]', form);
  }

  function setError(name, message) {
    const wrap = wrapOf(name);
    if (!wrap) return;
    const err = q('[data-err]', wrap);
    wrap.classList.toggle('is-invalid', !!message);
    if (err) err.textContent = message || '';
    if (name === 'scope') {
      scopes.forEach((radio) => {
        radio.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (message) radio.setAttribute('aria-describedby', 'err-scope');
      });
      return;
    }
    const input = inputs[name];
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }

  function validate(name) {
    if (name === 'name') {
      const v = (inputs.name.value || '').trim();
      if (!v) return 'Please add your name.';
      if (v.length < 2) return 'That looks a little short.';
      return '';
    }
    if (name === 'email') {
      const v = (inputs.email.value || '').trim();
      if (!v) return 'We need an email to reply to.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That address is missing something.';
      return '';
    }
    if (name === 'scope') {
      const picked = scopes.some((r) => r.checked);
      return picked ? '' : 'Choose the closest scope.';
    }
    if (name === 'brief') {
      const v = (brief.value || '').trim();
      if (!v) return 'Tell us what the project is.';
      if (v.length < 80) return 'A little more detail: ' + (80 - v.length) + ' characters to go.';
      return '';
    }
    return '';
  }

  function check(name) {
    const message = validate(name);
    setError(name, message);
    return !message;
  }

  ['name', 'email', 'brief'].forEach((name) => {
    const input = inputs[name];
    if (!input) return;
    input.addEventListener('blur', () => {
      check(name);
    });
    input.addEventListener('input', () => {
      if (attempted || wrapOf(name).classList.contains('is-invalid')) check(name);
    });
  });

  scopes.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (attempted || wrapOf('scope').classList.contains('is-invalid')) check('scope');
    });
  });

  function updateCount() {
    if (!count || !brief) return;
    const n = brief.value.length;
    count.textContent = n + ' / 600';
    count.classList.toggle('is-near', n >= 560);
  }
  if (brief) {
    brief.addEventListener('input', updateCount);
    updateCount();
  }

  function makeRef() {
    let n = 0;
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      n = arr[0] % 9000;
    } else {
      n = Math.floor(Math.random() * 9000);
    }
    return 'KK-26-' + String(1000 + n);
  }

  function clearAll() {
    ['name', 'org', 'email', 'budget', 'scope', 'brief'].forEach((name) => setError(name, ''));
    attempted = false;
    updateCount();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    attempted = true;
    const checks = ['name', 'email', 'scope', 'brief'].map((name) => check(name));
    const ok = checks.every(Boolean);
    if (!ok) {
      const firstBad = ['name', 'email', 'scope', 'brief'].find((name) => wrapOf(name).classList.contains('is-invalid'));
      const target = firstBad === 'scope' ? scopes[0] : inputs[firstBad];
      if (target && target.focus) target.focus();
      if (firstBad && firstBad !== 'scope') target.scrollIntoView({ block: 'center', behavior: KK.reduced ? 'auto' : 'smooth' });
      KK.toast('Check the highlighted fields');
      return;
    }

    const ref = makeRef();
    const scope = (scopes.find((r) => r.checked) || {}).value || '';
    qa('[data-ref]').forEach((el) => {
      el.textContent = ref;
    });

    const summary = q('[data-success-summary]');
    if (summary) {
      const rows = [
        ['Name', inputs.name.value.trim()],
        ['Practice', inputs.org.value.trim() || 'Not given'],
        ['Email', inputs.email.value.trim()],
        ['Scope', scope],
        ['Budget', inputs.budget.value || 'Not given'],
        ['Brief', brief.value.trim().length + ' characters']
      ];
      summary.innerHTML = rows
        .map((row) => '<div><dt>' + row[0] + '</dt><dd>' + row[1].replace(/</g, '&lt;') + '</dd></div>')
        .join('');
    }

    const copy = q('[data-success-copy]');
    if (copy) {
      const first = inputs.name.value.trim().split(/\s+/)[0] || 'there';
      copy.textContent = 'Thanks, ' + first + '. We reply by email within two working days. Keep the reference above if you need to add anything to the brief.';
    }

    if (success) {
      form.hidden = true;
      success.hidden = false;
      success.focus({ preventScroll: true });
      window.requestAnimationFrame(() => {
        success.scrollIntoView({ behavior: KK.reduced ? 'auto' : 'smooth', block: 'start' });
      });
    }
    KK.toast('Brief received · ' + ref);
  });

  const again = q('[data-again]');
  if (again) {
    again.addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      clearAll();
      if (success) success.hidden = true;
      if (inputs.name) inputs.name.focus();
      const top = q('#intake-form');
      if (top) top.scrollIntoView({ behavior: KK.reduced ? 'auto' : 'smooth', block: 'start' });
    });
  }
})();

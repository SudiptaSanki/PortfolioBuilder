// Kuroda & Voss — project estimator and brief form.

(function estimator() {
  const box = document.getElementById('estimator');
  if (!box) return;

  const typeChips = Array.from(box.querySelectorAll('#estTypes .chip'));
  const weeks = document.getElementById('estWeeks');
  const deliv = document.getElementById('estDeliverables');
  const comp = document.getElementById('estComplexity');
  const weeksOut = document.getElementById('estWeeksOut');
  const delOut = document.getElementById('estDelOut');
  const compOut = document.getElementById('estCompOut');
  const budgetOut = document.getElementById('estBudget');
  const timelineOut = document.getElementById('estTimeline');
  const typeOut = document.getElementById('estTypeOut');
  const typeSelect = document.getElementById('fType');

  let base = 26000;

  const compLabels = { 1: 'Low', 2: 'Medium', 3: 'High' };
  const compFactors = { 1: 0.86, 2: 1, 3: 1.28 };

  const money = (n) => '€' + Math.round(n / 500) * 500;

  function calc() {
    const w = Number(weeks.value);
    const d = Number(deliv.value);
    const c = Number(comp.value);
    const weeksFactor = 0.62 + w / 20;
    const delivFactor = 0.86 + (d - 1) * 0.15;
    const low = base * weeksFactor * delivFactor * compFactors[c];
    const high = low * 1.34;

    weeksOut.textContent = `${w} weeks`;
    delOut.textContent = `${d} ${d === 1 ? 'asset' : 'assets'}`;
    compOut.textContent = compLabels[c];
    budgetOut.textContent = `${money(low).toLocaleString('en-GB')} to ${money(high).toLocaleString('en-GB')}`;
    timelineOut.textContent = `${Math.round(w + (d - 1) * 1.4 + (c - 1) * 2)} wks`;
  }

  typeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      typeChips.forEach((c) => {
        c.classList.toggle('is-active', c === chip);
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      base = Number(chip.dataset.base);
      typeOut.textContent = chip.textContent.trim();
      if (typeSelect) typeSelect.value = chip.dataset.type;
      calc();
    });
  });

  [weeks, deliv, comp].forEach((input) => input.addEventListener('input', calc));
  calc();

  window.__kvEstimator = { calc, get value() { return budgetOut.textContent; } };
})();

(function briefForm() {
  const form = document.getElementById('briefForm');
  if (!form) return;
  const success = document.getElementById('formSuccess');
  const successText = document.getElementById('successText');
  const refNo = document.getElementById('refNo');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const mark = (name, valid) => {
    const field = form.querySelector(`[data-field="${name}"]`);
    if (!field) return valid;
    field.classList.toggle('is-invalid', !valid);
    return valid;
  };

  function validate() {
    const name = form.querySelector('#fName');
    const email = form.querySelector('#fEmail');
    const message = form.querySelector('#fMessage');
    const okName = mark('name', name.value.trim().length >= 2);
    const okEmail = mark('email', emailRe.test(email.value.trim()));
    const okMessage = mark('message', message.value.trim().length >= 8);
    return okName && okEmail && okMessage;
  }

  ['fName', 'fEmail', 'fMessage'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      const field = el.closest('.field');
      if (field && field.classList.contains('is-invalid')) validate();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      const bad = form.querySelector('.field.is-invalid input, .field.is-invalid textarea');
      if (bad) bad.focus();
      return;
    }
    const name = form.querySelector('#fName').value.trim().split(/\s+/)[0];
    form.style.display = 'none';
    if (success) success.classList.add('is-on');
    if (successText) {
      successText.textContent = `Thanks, ${name}. We reply within two working days, usually from Berlin.`;
    }
    if (refNo) {
      const n = Math.floor(1000 + Math.random() * 8999);
      refNo.textContent = `KV-${new Date().getFullYear()}-${n}`;
    }
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.__kvForm = { submitted: true };
  });

  window.__kvForm = { submitted: false };
})();

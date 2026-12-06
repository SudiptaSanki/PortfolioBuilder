/* Kintaro Atelier — commission: live estimate and enquiry form. */
(() => {
  'use strict';

  const $ = (sel) => document.querySelector(sel);

  const pieceEl = $('#piece');
  const materialEl = $('#material');
  const finishEl = $('#finish');
  const qtyOut = $('#qty');
  const qtyUp = $('#qty-up');
  const qtyDown = $('#qty-down');
  const priceEl = $('#price');

  let qty = 1;

  const money = (n) => `$${Math.round(n / 10) * 10 >= 1000
    ? (Math.round(n / 100) * 100).toLocaleString('en-US')
    : Math.round(n / 10) * 10}`;

  const readMult = (el) => Number(el.selectedOptions[0].dataset.mult || 1);
  const readBase = () => Number(pieceEl.selectedOptions[0].dataset.base || 1000);

  const update = () => {
    const base = readBase();
    const material = readMult(materialEl);
    const finish = readMult(finishEl);
    const batch = 1 + (qty - 1) * 0.86;
    const mid = base * material * finish * batch;
    const low = money(mid * 0.9);
    const high = money(mid * 1.1);

    if (priceEl) priceEl.textContent = `${low} – ${high}`;
    $('#sum-piece').textContent = pieceEl.selectedOptions[0].textContent;
    $('#sum-material').textContent = materialEl.selectedOptions[0].textContent;
    $('#sum-finish').textContent = finishEl.selectedOptions[0].textContent;
    $('#sum-qty').textContent = String(qty);
    $('#sum-lead').textContent = `${6 + (qty - 1) * 2}–${8 + (qty - 1) * 2} weeks`;
    if (qtyOut) qtyOut.textContent = String(qty);
    qtyDown && (qtyDown.disabled = qty <= 1);
    qtyUp && (qtyUp.disabled = qty >= 6);
  };

  if (pieceEl && materialEl && finishEl) {
    [pieceEl, materialEl, finishEl].forEach((el) => el.addEventListener('change', update));
    qtyUp && qtyUp.addEventListener('click', () => { qty = Math.min(6, qty + 1); update(); });
    qtyDown && qtyDown.addEventListener('click', () => { qty = Math.max(1, qty - 1); update(); });
    update();
  }

  /* ---------- form ---------- */
  const form = $('#form');
  if (!form) return;

  const deadline = $('#deadline');
  if (deadline) {
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    deadline.min = iso;
  }

  const rules = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please give a name we can use.'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'That email does not look complete.'),
    details: (v) => (v.trim().length >= 20 ? '' : 'A line or two more, so we can answer properly.'),
    budget: (v) => (v ? '' : 'A range is enough; it helps us keep the drawing honest.'),
    deadline: (v) => {
      if (!v) return '';
      const d = new Date(`${v}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return d >= today ? '' : 'That date has already passed.';
    }
  };

  const fieldOf = (input) => input.closest('.fld');
  const messageOf = (input) => fieldOf(input) && fieldOf(input).querySelector('.msg');

  const validate = (input, showEmpty = true) => {
    const rule = rules[input.name];
    if (!rule) return true;
    const msg = rule(input.value);
    const wrap = fieldOf(input);
    if (!wrap) return true;

    if (msg && (showEmpty || input.value.trim())) {
      wrap.classList.add('is-invalid');
      const out = messageOf(input);
      if (out) out.textContent = msg;
      input.setAttribute('aria-invalid', 'true');
      return false;
    }
    wrap.classList.remove('is-invalid');
    const out = messageOf(input);
    if (out) out.textContent = '';
    input.removeAttribute('aria-invalid');
    return true;
  };

  const fields = Array.from(form.querySelectorAll('input, textarea, select')).filter((el) => rules[el.name]);

  fields.forEach((input) => {
    input.addEventListener('blur', () => validate(input));
    input.addEventListener('input', () => {
      if (fieldOf(input).classList.contains('is-invalid')) validate(input);
    });
    input.addEventListener('change', () => {
      if (fieldOf(input).classList.contains('is-invalid')) validate(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstBad = null;
    fields.forEach((input) => {
      const ok = validate(input, true);
      if (!ok && !firstBad) firstBad = input;
    });

    if (firstBad) {
      firstBad.focus({ preventScroll: false });
      firstBad.closest('.fld').scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }

    const name = $('#name').value.trim().split(/\s+/)[0];
    const confirm = $('#confirm');
    const text = $('#confirm-text');
    const ref = $('#confirm-ref');
    const spec = $('#confirm-spec');

    if (text) {
      text.innerHTML = `Thank you, ${name.replace(/[<>&]/g, '')}. We reply within two working days, usually sooner. Nothing is charged until the drawing is agreed and signed.`;
    }
    if (ref) {
      const yr = new Date().getFullYear();
      const n = String(Math.floor(Math.random() * 900) + 100);
      ref.textContent = `KA-${yr}-${n}`;
    }
    if (spec) {
      spec.textContent = [
        pieceEl.selectedOptions[0].textContent,
        materialEl.selectedOptions[0].textContent,
        finishEl.selectedOptions[0].textContent,
        `qty ${qty}`,
        priceEl.textContent.replace(/\s+/g, ' ').replace(' – ', '–')
      ].join(' · ');
    }

    form.style.display = 'none';
    if (confirm) {
      confirm.classList.add('is-on');
      confirm.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  });
})();

/* Kestrel Press, licence: the seat and reach estimate and the inquiry form. */

const familySelectLic = document.getElementById('lic-family');
const seatsInput = document.getElementById('lic-seats');
const seatsOut = document.getElementById('lic-seats-out');
const reachSelect = document.getElementById('lic-reach');
const useButtons = Array.from(document.querySelectorAll('[data-use]'));
const totalOut = document.querySelector('[data-total]');
const perSeatOut = document.querySelector('[data-per-seat]');
const bridge = document.querySelector('[data-calc-bridge]');
const inquiryIntro = document.querySelector('[data-inquiry-intro]');
const contactFamily = document.getElementById('family');

const money = (value) => `€${Math.round(value).toLocaleString('en-GB')}`;

const calc = {
  name: 'Kestrel Grotesk',
  base: 240,
  seats: 5,
  reach: 1,
  reachLabel: 'Up to 10,000 copies or views',
  use: 1,
  useName: 'Print',
};

function computeEstimate() {
  const seatFactor = calc.seats <= 5 ? 1 : 1 + (calc.seats - 5) * 0.18;
  const raw = calc.base * seatFactor * calc.reach * calc.use;
  return Math.max(10, Math.round(raw / 10) * 10);
}

function seatWord(count) {
  return count === 1 ? '1 seat' : `${count} seats`;
}

function paintEstimate() {
  const total = computeEstimate();
  const seatFactor = calc.seats <= 5 ? 1 : 1 + (calc.seats - 5) * 0.18;

  if (totalOut) totalOut.textContent = Math.round(total).toLocaleString('en-GB');
  if (perSeatOut) {
    const each = Math.round(total / calc.seats);
    perSeatOut.textContent =
      calc.seats <= 5
        ? `${money(each)} per seat, five included`
        : `${money(each)} per seat across ${calc.seats}`;
  }

  const baseOut = document.querySelector('[data-base-out]');
  const seatsOutValue = document.querySelector('[data-seats-out]');
  const reachOutValue = document.querySelector('[data-reach-out]');
  const useOutValue = document.querySelector('[data-use-out]');
  const familyLabel = document.querySelector('[data-breakdown="family"]');

  if (baseOut) baseOut.textContent = money(calc.base);
  if (familyLabel) familyLabel.textContent = `${calc.name} base`;
  if (seatsOutValue) {
    seatsOutValue.textContent = calc.seats <= 5 ? '5 included' : `×${seatFactor.toFixed(2)}`;
  }
  if (reachOutValue) reachOutValue.textContent = `×${calc.reach}`;
  if (useOutValue) useOutValue.textContent = `×${calc.use} · ${calc.useName}`;

  if (bridge) {
    bridge.textContent = `Current estimate: ${money(total)} for ${calc.name}, ${seatWord(calc.seats)}, ${calc.useName}, ${calc.reachLabel.toLowerCase()}.`;
  }
}

if (familySelectLic && seatsInput) {
  familySelectLic.addEventListener('change', () => {
    const option = familySelectLic.selectedOptions[0];
    calc.name = option.textContent.trim();
    calc.base = Number(option.dataset.base) || 240;
    if (contactFamily) contactFamily.value = calc.name;
    paintEstimate();
  });

  seatsInput.addEventListener('input', () => {
    calc.seats = Number(seatsInput.value);
    if (seatsOut) seatsOut.textContent = seatWord(calc.seats);
    paintEstimate();
  });

  reachSelect.addEventListener('change', () => {
    calc.reach = Number(reachSelect.value);
    calc.reachLabel = reachSelect.selectedOptions[0].textContent.trim();
    paintEstimate();
  });

  useButtons.forEach((button) => {
    button.addEventListener('click', () => {
      calc.use = Number(button.dataset.use);
      calc.useName = button.textContent.trim();
      useButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      paintEstimate();
    });
  });

  if (contactFamily) {
    contactFamily.addEventListener('change', () => {
      const match = Array.from(familySelectLic.options).find(
        (option) => option.textContent.trim() === contactFamily.value
      );
      if (!match) return;
      familySelectLic.value = match.value;
      calc.name = match.textContent.trim();
      calc.base = Number(match.dataset.base) || calc.base;
      paintEstimate();
    });
  }

  paintEstimate();
}

/* ---------------------------------------------------------------- form -- */
const form = document.getElementById('inquiry-form');
const confirmation = document.getElementById('confirmation');
const formStatus = document.querySelector('[data-form-status]');
const sendAnother = document.querySelector('[data-send-another]');

const validators = {
  name: (value) => {
    if (!value.trim()) return 'Please write your name.';
    if (value.trim().length < 2) return 'That looks too short for a name.';
    return '';
  },
  email: (value) => {
    if (!value.trim()) return 'Please write an email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) {
      return 'That address is missing something.';
    }
    return '';
  },
  message: (value) => {
    if (!value.trim()) return 'A sentence about the use helps us quote.';
    if (value.trim().length < 10) return 'A little more detail, please.';
    return '';
  },
  consent: (value, input) => {
    if (input && !input.checked) return 'Please confirm before sending.';
    return '';
  },
};

function fieldInput(key) {
  return document.getElementById(key);
}

function fieldBlock(input) {
  return input ? input.closest('.field-block') : null;
}

function setFieldError(key, message) {
  const input = fieldInput(key);
  if (!input) return;
  const block = fieldBlock(input);
  const errorEl =
    (block && block.querySelector('.error')) || document.getElementById(`${key}-error`);
  if (block) block.classList.toggle('has-error', Boolean(message));
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (errorEl) errorEl.textContent = message;
}

function validateField(key) {
  const input = fieldInput(key);
  if (!input || !validators[key]) return '';
  const message = validators[key](input.value, input);
  setFieldError(key, message);
  return message;
}

if (form) {
  ['name', 'email', 'message'].forEach((key) => {
    const input = fieldInput(key);
    if (!input) return;
    input.addEventListener('blur', () => validateField(key));
    input.addEventListener('input', () => {
      const block = fieldBlock(input);
      if (block && block.classList.contains('has-error')) validateField(key);
    });
  });

  const consent = fieldInput('consent');
  if (consent) {
    consent.addEventListener('change', () => {
      if (consent.checked) setFieldError('consent', '');
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const keys = ['name', 'email', 'message', 'consent'];
    const errors = keys.map((key) => ({ key, message: validateField(key) }));
    const first = errors.find((item) => item.message);

    if (first) {
      if (formStatus) formStatus.textContent = 'Please check the marked fields.';
      const input = fieldInput(first.key);
      if (input) input.focus();
      return;
    }

    const name = fieldInput('name').value.trim();
    const family = fieldInput('family') ? fieldInput('family').value : calc.name;
    const now = new Date();
    const ref = `KP-LIC-${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}-${String(Math.floor(100 + Math.random() * 900))}`;
    const total = computeEstimate();

    const nameOut = confirmation.querySelector('[data-confirm-name]');
    const refOut = confirmation.querySelector('[data-confirm-ref]');
    const summaryOut = confirmation.querySelector('[data-confirm-summary]');
    if (nameOut) nameOut.textContent = name.split(' ')[0];
    if (refOut) refOut.textContent = ref;
    if (summaryOut) {
      summaryOut.textContent = `${family} · ${seatWord(calc.seats)} · ${calc.useName} · ${calc.reachLabel} · ${money(total)} estimate.`;
    }

    form.hidden = true;
    if (bridge) bridge.hidden = true;
    if (inquiryIntro) inquiryIntro.hidden = true;
    if (formStatus) formStatus.textContent = '';
    confirmation.hidden = false;
    confirmation.focus();
  });

  if (sendAnother) {
    sendAnother.addEventListener('click', () => {
      form.reset();
      form.hidden = false;
      confirmation.hidden = true;
      if (bridge) bridge.hidden = false;
      if (inquiryIntro) inquiryIntro.hidden = false;
      ['name', 'email', 'message', 'consent'].forEach((key) => setFieldError(key, ''));
      if (formStatus) formStatus.textContent = 'No payment yet. We write back first.';
      const name = fieldInput('name');
      if (name) name.focus();
      paintEstimate();
    });
  }
}

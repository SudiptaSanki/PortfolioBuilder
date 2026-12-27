/* Helios & Sons — passes: rates switch, the booking modal with its date rules,
   the generated pass card, and the FAQ. */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const RATES = { 60: 180, 90: 320, schmidt: 240 };
const MINH = { 60: 3, 90: 3, schmidt: 2 };
const NAMES = {
  60: '60 cm refractor',
  90: '90 cm reflector',
  schmidt: 'Schmidt camera'
};

let block = 1;

/* ------------------------------------------------------------------ rates */
const rateFor = (key) => {
  const base = RATES[key];
  const value = block === 3 ? Math.round((base * 2.6) / 5) * 5 : base;
  return value;
};

const paintRates = () => {
  Object.keys(RATES).forEach((k) => {
    const el = $(`[data-rate="${k}"]`);
    if (el) el.textContent = `fr. ${rateFor(k)}`;
  });
  $$('.rate-row__price small').forEach((el) => { el.textContent = block === 3 ? 'per hour · block' : 'per hour'; });
  const note = $('[data-block-note]');
  if (note) {
    note.textContent = block === 3
      ? 'Three nights · third night at 60 %, paid on confirmation'
      : 'One night · paid on confirmation';
  }
  $$('[data-block]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.block) === block)));
  paintEstimate();
};

$$('[data-block]').forEach((b) => {
  b.addEventListener('click', () => {
    block = Number(b.dataset.block);
    paintRates();
  });
});

/* ------------------------------------------------------------------ modal */
const modal = $('[data-modal]');
const panel = modal ? modal.querySelector('.modal__panel') : null;
const form = $('[data-form]');
const docket = $('[data-docket]');
let lastFocus = null;

const focusables = () => Array.from(panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])')).filter((el) => el.offsetParent !== null);

const openModal = (instrument) => {
  if (!modal) return;
  lastFocus = document.activeElement;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  showForm();
  if (instrument) {
    const sel = $('#f-instrument');
    if (sel) { sel.value = instrument; paintEstimate(); }
  }
  window.setTimeout(() => {
    const first = panel.querySelector('input, select, button');
    if (first) first.focus();
  }, 80);
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
};

$$('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const inst = btn.dataset.book || (modal && modal.dataset.pending) || '';
    openModal(inst || null);
  });
});

if (modal) {
  $$('[data-modal-close]', modal).forEach((el) => el.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ------------------------------------------------------------------- form */
const setErr = (key, msg) => {
  const field = $(`[data-field="${key}"]`);
  const err = $(`#e-${key}`);
  if (field) field.dataset.invalid = msg ? 'true' : 'false';
  if (err) err.textContent = msg;
  const input = field ? field.querySelector('input, select, textarea') : null;
  if (input) {
    if (msg) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
};

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

const pad = (n) => String(n).padStart(2, '0');
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const dateRules = () => {
  const min = new Date(today());
  min.setDate(min.getDate() + 3);
  const max = new Date(today());
  max.setDate(max.getDate() + 120);
  const input = $('#f-date');
  if (input) {
    input.min = isoDate(min);
    input.max = isoDate(max);
  }
};

const validateDate = (value) => {
  if (!value) return 'Choose a night.';
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return 'That date is not a date.';
  const diff = Math.round((d - today()) / 86400000);
  if (diff < 3) return 'The dome books forward, not back: pick a night at least three days ahead.';
  if (diff > 120) return 'Cards are printed one season ahead: pick a night within 120 days.';
  if (d.getDay() === 2) return 'Tuesdays the dome is dark for maintenance.';
  return '';
};

const validate = () => {
  const name = $('#f-name').value.trim();
  const email = $('#f-email').value.trim();
  const date = $('#f-date').value;
  const party = $('#f-party').value;

  const problems = {
    name: name.length >= 2 ? '' : 'Tell us who is coming.',
    email: /^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/.test(email) ? '' : 'A post or telegram address is needed to confirm.',
    date: validateDate(date),
    party: (() => {
      if (!party) return 'How many are coming?';
      const n = Number(party);
      if (!Number.isFinite(n)) return 'How many are coming?';
      if (!Number.isInteger(n)) return 'Whole people only.';
      if (n < 1) return 'At least one observer.';
      if (n > 12) return 'The dome holds twelve.';
      return '';
    })()
  };

  Object.entries(problems).forEach(([k, v]) => setErr(k, v));
  const firstBad = Object.keys(problems).find((k) => problems[k]);
  if (firstBad) {
    const field = $(`[data-field="${firstBad}"]`);
    const input = field ? field.querySelector('input, select, textarea') : null;
    if (input) input.focus();
  }
  return !firstBad;
};

/* live clearing */
['name', 'email', 'date', 'party'].forEach((key) => {
  const field = $(`[data-field="${key}"]`);
  if (!field) return;
  const input = field.querySelector('input');
  if (!input) return;
  input.addEventListener('input', () => {
    if (field.dataset.invalid === 'true') setErr(key, '');
  });
});

/* estimate */
function paintEstimate() {
  const inst = $('#f-instrument');
  const win = $('#f-window');
  if (!inst || !win) return;
  const key = inst.value;
  const hours = Math.max(MINH[key] || 3, 3);
  const total = rateFor(key) * hours;
  const est = $('[data-est]');
  if (est) est.textContent = `fr. ${total.toLocaleString('en-US')}`;
}

if ($('#f-instrument')) {
  $('#f-instrument').addEventListener('change', paintEstimate);
  $('#f-window').addEventListener('change', paintEstimate);
}

/* ----------------------------------------------------------------- docket */
const makeRef = () => {
  const seed = Date.now() % 9000;
  return `HS-68-${String(1000 + seed).slice(-4)}`;
};

const fmtDate = (value) => {
  const d = new Date(`${value}T12:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

const showForm = () => {
  if (form) form.hidden = false;
  if (docket) docket.hidden = true;
  const copied = $('[data-copied]');
  if (copied) copied.textContent = '';
  paintEstimate();
};

const showDocket = () => {
  const inst = $('#f-instrument').value;
  const est = rateFor(inst) * Math.max(MINH[inst] || 3, 3) * (block === 3 ? 1 : 1);
  const total = block === 3 ? rateFor(inst) * Math.max(MINH[inst] || 3, 3) : est;

  const set = (sel, val) => { const el = $(sel); if (el) el.textContent = val; };
  set('[data-ref]', makeRef());
  set('[data-d-name]', $('#f-name').value.trim());
  set('[data-d-date]', fmtDate($('#f-date').value));
  set('[data-d-window]', $('#f-window').value);
  set('[data-d-inst]', NAMES[inst]);
  set('[data-d-party]', $('#f-party').value);
  set('[data-d-purpose]', $('#f-purpose').value);
  set('[data-d-est]', `fr. ${total.toLocaleString('en-US')}${block === 3 ? ' · 3 nights' : ''}`);
  const d = new Date();
  set('[data-d-filed]', `${pad(d.getDate())} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]} ${d.getFullYear()}`);

  if (form) form.hidden = true;
  if (docket) docket.hidden = false;
  const title = $('#modal-title');
  if (title) title.textContent = 'Pass card · held for two working days';
  panel.scrollTop = 0;
};

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;
    showDocket();
  });
}

const editBtn = $('[data-edit]');
if (editBtn) {
  editBtn.addEventListener('click', () => {
    showForm();
    const title = $('#modal-title');
    if (title) title.textContent = 'Pass request · winter 1968/69';
    const first = $('#f-name');
    if (first) first.focus();
  });
}

const copyBtn = $('[data-copy]');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const ref = $('[data-ref]') ? $('[data-ref]').textContent : '';
    const msg = $('[data-copied]');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(ref);
      } else {
        throw new Error('no clipboard');
      }
      if (msg) msg.textContent = `Reference ${ref} copied.`;
    } catch {
      if (msg) msg.textContent = `Reference ${ref} · copy it by hand, this browser refused.`;
    }
  });
}

/* -------------------------------------------------------------------- FAQ */
$$('.faq__q').forEach((q) => {
  q.addEventListener('click', () => {
    const open = q.getAttribute('aria-expanded') === 'true';
    q.setAttribute('aria-expanded', String(!open));
    const a = document.getElementById(q.getAttribute('aria-controls'));
    if (a) a.hidden = open;
  });
});

/* --------------------------------------------------------------- deep links */
const params = new URLSearchParams(window.location.search);
const hash = window.location.hash.replace('#', '');

const boot = () => {
  rateRules();
  paintRates();
  const ref = params.get('ref');
  if (ref) {
    const note = $('#f-note');
    if (note) note.value = `Similar to archive record ${ref}.`;
    const purpose = $('#f-purpose');
    if (purpose && /^H-(01|02|05|07|08|11|14)$/.test(ref)) purpose.value = 'Tracking';
    openModal();
    const title = $('#modal-title');
    if (title) title.textContent = `Pass request · after archive record ${ref}`;
    return;
  }
  if (hash === 'book') openModal();
};

function rateRules() { dateRules(); }

boot();

window.HeliosPasses = {
  get block() { return block; },
  rateFor,
  open: openModal,
  close: closeModal
};

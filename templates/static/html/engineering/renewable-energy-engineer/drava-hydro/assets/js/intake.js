/* ==========================================================================
   DRAVA HYDRO — plant fit
   stepper · validation · live envelope · switches · review · receipt ·
   accordion
   ========================================================================== */

import { $, $$, clamp, toast } from './site.js';

const form = $('[data-form]');
const panels = $$('.panel[data-panel]');
const steps = $$('.stepper__item');
const rail = {
  cls: $('[data-rail-class]'),
  sub: $('[data-rail-sub]'),
  dia: $('[data-rail-dia]'),
  head: $('[data-rail-head]'),
  flow: $('[data-rail-flow]'),
  mw: $('[data-rail-mw]'),
  gate: $('[data-rail-gate]'),
  bar: $('[data-rail-bar]')
};
const CLASSES = {
  'K-450': { dia: 450, sub: 'river · mini · 4 blades' },
  'K-600': { dia: 600, sub: 'weir · canal · 4 blades' },
  'K-800': { dia: 800, sub: 'low-head barrage · 5 blades' },
  'K-1000': { dia: 1000, sub: 'main stem · 5 blades' }
};

let step = 1;

const val = (id) => ($(id)?.value || '').trim();
const num = (id) => parseFloat($(id)?.value || '0');

function classFor(flow) {
  if (flow <= 10) return 'K-450';
  if (flow <= 18) return 'K-600';
  if (flow <= 28) return 'K-800';
  return 'K-1000';
}

function chosenClass() {
  const sel = $('#f-class')?.value || 'auto';
  return sel === 'auto' ? classFor(num('#f-flow')) : sel;
}

function envelope() {
  const head = clamp(num('#f-head'), 0, 30) || 0;
  const flow = clamp(num('#f-flow'), 0, 90) || 0;
  const cls = chosenClass();
  const meta = CLASSES[cls];
  const mw = (9.81 * flow * head * 0.9) / 1000;
  return { head, flow, cls, meta, mw, gate: Math.round(meta.dia * 4.9 / 10) * 10 };
}

function paintRail() {
  const e = envelope();
  if (rail.cls) rail.cls.textContent = e.cls;
  if (rail.sub) rail.sub.textContent = e.meta.sub;
  if (rail.dia) rail.dia.innerHTML = `${e.meta.dia.toLocaleString('en-GB').replace(',', ' ')} <i>mm</i>`;
  if (rail.head) rail.head.innerHTML = `${e.head.toFixed(1)} <i>m</i>`;
  if (rail.flow) rail.flow.innerHTML = `${e.flow.toFixed(1)} <i>m³/s</i>`;
  if (rail.mw) rail.mw.innerHTML = `${e.mw.toFixed(2)} <i>MW</i>`;
  if (rail.gate) rail.gate.innerHTML = `${String(e.gate).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} <i>mm</i>`;
  if (rail.bar) rail.bar.style.width = clamp((e.flow / 60) * 100, 2, 100) + '%';
}

[('#f-head'), ('#f-flow'), ('#f-class')].forEach((sel) => {
  const el = $(sel);
  if (el) el.addEventListener('input', paintRail);
  if (el) el.addEventListener('change', paintRail);
});
paintRail();

/* --------------------------------------------------------------- validation */
function field(name) {
  return $(`.field[data-field="${name}"]`);
}
function setBad(name, bad) {
  const f = field(name);
  if (!f) return false;
  f.classList.toggle('is-bad', bad);
  return bad;
}
function checkRange(id, min, max) {
  const v = num(id);
  return Number.isFinite(v) && v >= min && v <= max;
}

function validate1() {
  let bad = false;
  bad = setBad('site', !val('#f-site')) || bad;
  bad = setBad('head', !checkRange('#f-head', 2, 20)) || bad;
  bad = setBad('flow', !checkRange('#f-flow', 1, 60)) || bad;
  if (bad) {
    toast({ label: 'Step 01', msg: 'Check the highlighted fields: site name, a head of 2–20 m and a flow of 1–60 m³/s.', tone: 'bad' });
    focusFirstBad(1);
  }
  return !bad;
}

function validate2() {
  const note = $('#f-note');
  const tooLong = note && note.value.length > 600;
  setBad('note', tooLong);
  if (tooLong) toast({ label: 'Step 02', msg: 'The note is over 600 characters — trim it to what the drawing needs.', tone: 'bad' });
  return !tooLong;
}

function validate3() {
  let bad = false;
  bad = setBad('name', !val('#f-name')) || bad;
  const email = val('#f-email');
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  bad = setBad('email', !emailOk) || bad;
  if (bad) {
    toast({ label: 'Step 03', msg: 'Add your name and a complete email address so the answer reaches you.', tone: 'bad' });
    focusFirstBad(3);
  }
  return !bad;
}

function focusFirstBad(panelNo) {
  const panel = panels.find((p) => Number(p.dataset.panel) === panelNo);
  if (!panel) return;
  const bad = panel.querySelector('.field.is-bad .input, .field.is-bad .textarea');
  if (bad) bad.focus({ preventScroll: false });
}

/* ------------------------------------------------------------------- steps */
function goTo(n) {
  step = n;
  panels.forEach((p) => p.classList.toggle('is-on', Number(p.dataset.panel) === n));
  steps.forEach((s) => {
    const k = Number(s.dataset.step);
    s.classList.toggle('is-on', k === n);
    s.classList.toggle('is-done', k < n);
    if (k === n) s.setAttribute('aria-current', 'step');
    else s.removeAttribute('aria-current');
  });
  if (n === 3) buildReview();
  const top = $('.stepper').getBoundingClientRect().top + window.scrollY - 92;
  if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
}

$$('[data-next]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = Number(btn.dataset.next);
    const ok = target === 2 ? validate1() : validate2();
    if (!ok) return;
    goTo(target);
  });
});
$$('[data-back]').forEach((btn) => {
  btn.addEventListener('click', () => goTo(Number(btn.dataset.back)));
});

$('#f-class')?.addEventListener('change', paintRail);
$('#f-head')?.addEventListener('blur', () => {
  const v = num('#f-head');
  if (Number.isFinite(v)) $('#f-head').value = clamp(v, 2, 20).toFixed(1);
  paintRail();
});
$('#f-flow')?.addEventListener('blur', () => {
  const v = num('#f-flow');
  if (Number.isFinite(v)) $('#f-flow').value = clamp(v, 1, 60).toFixed(1);
  paintRail();
});

/* ------------------------------------------------------------------ review */
function buildReview() {
  const list = $('[data-review-list]');
  if (!list) return;
  const e = envelope();
  const opts = $$('input[type="checkbox"][name]').filter((c) => c.checked).map((c) => c.value);
  const rows = [
    ['Site', val('#f-site') || '—'],
    ['River', val('#f-river') || '—'],
    ['Head / flow', `${e.head.toFixed(1)} m · ${e.flow.toFixed(1)} m³/s`],
    ['Runner class', `${e.cls} · Ø ${e.meta.dia} mm`],
    ['Draft tube', $('#f-draft')?.selectedOptions[0]?.textContent || '—'],
    ['Options', opts.length ? opts.join(' · ') : 'Standard set'],
    ['Contact', `${val('#f-name') || '—'} · ${val('#f-email') || '—'}`],
    ['Window', $('#f-when')?.value || '—']
  ];
  list.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
}

/* ------------------------------------------------------------------ submit */
function reference() {
  const n = String(1 + Math.floor(Math.random() * 899)).padStart(3, '0');
  return `DF-${new Date().getFullYear()}-${n}`;
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate3()) return;
  const done = $('[data-done]');
  if (!done) return;
  $('[data-ref]').textContent = reference();
  panels.forEach((p) => p.classList.remove('is-on'));
  $('.stepper').hidden = true;
  done.hidden = false;
  done.scrollIntoView({ behavior: 'smooth', block: 'center' });
  toast({ label: 'Plant fit', msg: 'Request logged on the bench. The answer goes out within three working days.', tone: 'cyan' });
  const heading = done.querySelector('h2');
  if (heading) {
    heading.setAttribute('tabindex', '-1');
    setTimeout(() => heading.focus({ preventScroll: true }), 500);
  }
});

$('[data-copy]')?.addEventListener('click', async () => {
  const ref = $('[data-ref]')?.textContent || '';
  try {
    await navigator.clipboard.writeText(ref);
    toast({ label: 'Reference', msg: `${ref} copied to the clipboard.`, tone: 'cyan', life: 3000 });
  } catch {
    toast({ label: 'Reference', msg: `${ref} — select and copy it from the receipt.`, tone: 'amber' });
  }
});

$('[data-again]')?.addEventListener('click', () => {
  form.reset();
  $$('.field.is-bad').forEach((f) => f.classList.remove('is-bad'));
  $('[data-done]').hidden = true;
  $('.stepper').hidden = false;
  goTo(1);
  paintRail();
  window.scrollTo({ top: $('.fit')?.getBoundingClientRect().top + window.scrollY - 90 || 0, behavior: 'smooth' });
  toast({ label: 'Plant fit', msg: 'Blank form, same river. Go ahead.', tone: 'cyan', life: 3200 });
});

/* --------------------------------------------------------------- accordion */
const accItems = $$('.acc__item');
accItems.forEach((item) => {
  const btn = item.querySelector('[data-acc-btn]');
  btn.addEventListener('click', () => {
    const open = item.classList.contains('is-open');
    accItems.forEach((other) => {
      other.classList.remove('is-open');
      other.querySelector('[data-acc-btn]').setAttribute('aria-expanded', 'false');
    });
    if (!open) {
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

buildReview();

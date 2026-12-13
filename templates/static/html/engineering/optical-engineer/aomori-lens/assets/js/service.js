/* ==========================================================================
   Aomori Lens — service: three-step request, live docket, accordion
   ========================================================================== */

import { boot, toast } from './core.js';

boot();

const money = (n) => '¥' + n.toLocaleString('en-US');

const form = document.querySelector('[data-form]');
const panels = Array.from(document.querySelectorAll('.step-panel'));
const tabs = Array.from(document.querySelectorAll('[data-step-tab]'));
const docketService = document.querySelector('[data-d-service]');
const docketSerial = document.querySelector('[data-d-serial]');
const docketTotal = document.querySelector('[data-d-total]');
const docketRef = document.querySelector('[data-docket-ref]');
const success = document.querySelector('[data-success]');
const refOut = document.querySelector('[data-ref]');

const SERVICE_NAME = { cla: 'Complete CLA', mount: 'Mount conversion', cement: 'Optical re-cement' };
const RETURN = 2400;

let step = 1;
let maxStep = 1;
let started = false;

const refNo = 'AL-2026-' + String(1000 + Math.floor(Math.random() * 8999));
if (docketRef) docketRef.textContent = refNo;

function currentService() {
  const el = form?.querySelector('input[name=service]:checked');
  return el ? { value: el.value, price: Number(el.dataset.price) } : { value: 'cla', price: 38000 };
}

function total() {
  const s = currentService();
  let t = s.price + RETURN;
  document.querySelectorAll('[data-opt]').forEach((sw) => {
    if (sw.getAttribute('aria-checked') === 'true') t += Number(sw.dataset.price);
  });
  return t;
}

function syncDocket() {
  const s = currentService();
  if (docketService) docketService.textContent = SERVICE_NAME[s.value] || s.value;
  const serial = document.getElementById('serial');
  if (docketSerial) docketSerial.textContent = serial && serial.value.trim() ? serial.value.trim().toUpperCase() : '—';
  document.querySelectorAll('[data-opt]').forEach((sw) => {
    const row = document.querySelector(`[data-d-row="${sw.dataset.opt}"]`);
    if (row) row.classList.toggle('is-off', sw.getAttribute('aria-checked') !== 'true');
  });
  if (docketTotal) docketTotal.textContent = money(total());
}

function showStep(n) {
  step = n;
  maxStep = Math.max(maxStep, n);
  panels.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.panel) === n));
  tabs.forEach((t) => {
    const i = Number(t.dataset.stepTab);
    t.classList.toggle('is-active', i === n);
    t.classList.toggle('is-done', i < n || (i <= maxStep && i !== n));
  });
  const panel = panels.find((p) => Number(p.dataset.panel) === n);
  const first = panel?.querySelector('input:not([type=radio]):not(.switch), select, textarea, button');
  if (first) setTimeout(() => first.focus({ preventScroll: true }), 120);
  syncDocket();
}

/* ---------- validation ---------- */

const RULES = {
  serial: { test: (v) => /^[A-Za-z]{0,2}-?\d{3,6}$/.test(v.trim()), msg: 'Use the serial on the barrel, like A-1194.' },
  name: { test: (v) => v.trim().length >= 2, msg: 'A name we can put on the box.' },
  email: { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: 'That email will not reach you.' },
  address: { test: (v) => v.trim().length >= 8, msg: 'A full return address, including the country.' }
};

function validate(names) {
  let ok = true;
  let firstBad = null;
  for (const key of names) {
    const input = document.querySelector(`[data-required="${key}"]`);
    const err = document.querySelector(`[data-err="${key}"]`);
    if (!input) continue;
    const val = input.value || '';
    const good = RULES[key].test(val);
    input.setAttribute('aria-invalid', good ? 'false' : 'true');
    if (err) err.textContent = good ? '' : RULES[key].msg;
    if (!good) { ok = false; if (!firstBad) firstBad = input; }
  }
  if (firstBad) firstBad.focus({ preventScroll: true });
  return ok;
}

/* ---------- steps ---------- */

document.querySelectorAll('[data-next]').forEach((b) => {
  b.addEventListener('click', () => {
    const to = Number(b.dataset.next);
    if (step === 2 && !validate(['serial'])) return;
    showStep(to);
  });
});
document.querySelectorAll('[data-back]').forEach((b) => {
  b.addEventListener('click', () => showStep(Number(b.dataset.back)));
});
tabs.forEach((t) => {
  t.addEventListener('click', () => {
    const i = Number(t.dataset.stepTab);
    if (i <= maxStep) showStep(i);
  });
});

/* ---------- docket inputs ---------- */

form?.addEventListener('change', syncDocket);
form?.addEventListener('input', (e) => {
  if (e.target.id === 'serial') syncDocket();
});

document.querySelectorAll('[data-opt]').forEach((sw) => {
  sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') === 'true';
    sw.setAttribute('aria-checked', String(!on));
    syncDocket();
    toast({
      title: (sw.dataset.opt === 'brass' ? 'Brass ring' : 'Infinity lock') + (on ? ' removed' : ' added'),
      msg: on ? 'The estimate goes back down.' : 'Added to the estimate. You can remove it before sending.',
      tone: 'cyan',
      dur: 3200
    });
  });
});

/* ---------- submit ---------- */

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const okSerial = validate(['serial']);
  const okContact = validate(['name', 'email', 'address']);
  if (!okSerial) { showStep(2); return; }
  if (!okContact) return;

  if (refOut) refOut.textContent = refNo;
  form.style.display = 'none';
  success?.classList.add('is-on');
  tabs.forEach((t) => t.classList.add('is-done'));
  document.querySelector('.stepper')?.classList.add('is-complete');
  toast({ title: 'Request sent', msg: refNo + ' · bench 02 will write within two working days.', tone: 'ok', dur: 6000 });
  const target = document.getElementById('request');
  if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
});

document.querySelector('[data-reset-form]')?.addEventListener('click', () => {
  if (!form) return;
  form.reset();
  form.style.display = '';
  success?.classList.remove('is-on');
  document.querySelectorAll('[data-opt]').forEach((sw) => sw.setAttribute('aria-checked', 'false'));
  document.querySelectorAll('[data-err]').forEach((e) => (e.textContent = ''));
  document.querySelectorAll('[aria-invalid]').forEach((e) => e.setAttribute('aria-invalid', 'false'));
  maxStep = 1;
  panels.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.panel) === 1));
  tabs.forEach((t, i) => { t.classList.toggle('is-active', i === 0); t.classList.remove('is-done'); });
  syncDocket();
  showStep(1);
});

/* ---------- accordion ---------- */

document.querySelectorAll('.acc__btn').forEach((btn) => {
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.acc__btn').forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      const p = document.getElementById(b.getAttribute('aria-controls'));
      if (p) { p.style.height = p.scrollHeight + 'px'; requestAnimationFrame(() => { p.style.height = '0px'; }); }
    });
    if (!open && panel) {
      btn.setAttribute('aria-expanded', 'true');
      panel.style.height = panel.scrollHeight + 'px';
      setTimeout(() => { if (btn.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto'; }, 420);
    }
  });
});

/* ---------- init ---------- */

syncDocket();
showStep(1);
document.activeElement?.blur?.();

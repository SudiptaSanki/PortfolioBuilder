/* Sable & Loom — commission: stepper, validation, switches, accordion */
(() => {
  'use strict';
  const form = document.getElementById('commission-form');
  const stepper = document.getElementById('stepper');
  const steps = Array.from(stepper.querySelectorAll('.step'));
  const panels = Array.from(form.querySelectorAll('.panel'));
  const done = document.getElementById('done');
  const summary = document.getElementById('summary');
  let current = 1;

  const fields = {
    name: document.getElementById('f-name'),
    house: document.getElementById('f-house'),
    email: document.getElementById('f-email'),
    qty: document.getElementById('f-qty'),
    brief: document.getElementById('f-brief')
  };
  const errors = {
    name: document.getElementById('e-name'),
    email: document.getElementById('e-email'),
    brief: document.getElementById('e-brief'),
    qty: document.getElementById('e-qty'),
    consent: document.getElementById('e-consent')
  };

  /* ---------- summary ---------- */
  function clothValue() {
    const r = form.querySelector('input[name="cloth"]:checked');
    return r ? r.value : '3/1 twill';
  }
  function extras() {
    const bits = [];
    if (document.getElementById('s-rush').checked) bits.push('Rush shuttle');
    if (document.getElementById('s-dyes').checked) bits.push('Natural dyes');
    if (document.getElementById('s-sample').checked) bits.push('Sample card');
    return bits.length ? bits.join(' · ') : 'None';
  }
  function refreshSummary() {
    const set = (k, v) => {
      const el = summary.querySelector(`[data-sum="${k}"]`);
      if (el) el.textContent = v || '—';
    };
    set('name', fields.name.value.trim());
    set('house', fields.house.value.trim());
    set('qty', (fields.qty.value || '0') + ' m');
    set('cloth', clothValue());
    set('extras', extras());
  }
  form.addEventListener('input', refreshSummary);
  form.addEventListener('change', refreshSummary);

  /* ---------- steps ---------- */
  function show(n) {
    current = n;
    panels.forEach((p) => {
      const on = Number(p.dataset.panel) === n;
      p.hidden = !on;
      p.classList.toggle('is-live', on);
    });
    steps.forEach((s, i) => {
      s.classList.toggle('is-current', i + 1 === n);
      s.classList.toggle('is-done', i + 1 < n);
    });
    const top = stepper.getBoundingClientRect().top + window.scrollY - 90;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    if (n === 3) buildReview();
  }

  function setError(key, msg) {
    const el = errors[key];
    if (el) el.textContent = msg || '';
    const input = key === 'consent' ? document.getElementById('f-consent') : fields[key];
    if (input) {
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      const wrap = input.closest('.field');
      if (wrap) wrap.classList.toggle('is-bad', !!msg);
    }
  }

  function validateStep1() {
    let firstBad = null;
    const name = fields.name.value.trim();
    if (name.length < 2) { setError('name', 'A name, so we know who we are writing to.'); firstBad = firstBad || fields.name; }
    else setError('name', '');

    const email = fields.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError('email', 'That email will not reach you. Check the address.'); firstBad = firstBad || fields.email; }
    else setError('email', '');

    const qty = Number(fields.qty.value);
    if (!Number.isFinite(qty) || qty < 4 || qty > 6000) { setError('qty', 'Four metres minimum, six thousand maximum.'); firstBad = firstBad || fields.qty; }
    else setError('qty', '');

    const brief = fields.brief.value.trim();
    if (brief.length < 40) { setError('brief', 'Give us a little more — what it is for and what it has to do.'); firstBad = firstBad || fields.brief; }
    else setError('brief', '');

    if (firstBad) { firstBad.focus(); return false; }
    return true;
  }

  function buildReview() {
    const host = document.getElementById('review');
    const rows = [
      ['Name', fields.name.value.trim() || '—'],
      ['House', fields.house.value.trim() || 'Not given'],
      ['Email', fields.email.value.trim() || '—'],
      ['Metres', (fields.qty.value || '0') + ' m'],
      ['Cloth', clothValue()],
      ['Extras', extras()],
      ['Brief', fields.brief.value.trim() || '—']
    ];
    host.innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${escapeHtml(v)}</dd></div>`).join('');
  }
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  form.querySelectorAll('[data-next]').forEach((b) => {
    b.addEventListener('click', () => {
      const target = Number(b.dataset.next);
      if (current === 1 && !validateStep1()) return;
      show(target);
      window.SL.audio.clack(0.4);
    });
  });
  form.querySelectorAll('[data-back]').forEach((b) => {
    b.addEventListener('click', () => show(Number(b.dataset.back)));
  });
  steps.forEach((s, i) => {
    s.addEventListener('click', () => {
      const target = i + 1;
      if (target < current) show(target);
      else if (target === current + 1) {
        if (current === 1 && !validateStep1()) return;
        show(target);
      }
    });
  });

  /* ---------- submit ---------- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const consent = document.getElementById('f-consent');
    if (!consent.checked) {
      setError('consent', 'We need the acknowledgement before the brief can go on the desk.');
      consent.focus();
      return;
    }
    setError('consent', '');
    const ref = 'SL-2026-' + String(Math.floor(1000 + Math.random() * 8999));
    document.getElementById('done-ref').textContent = ref;
    document.getElementById('done-name').textContent = fields.name.value.trim().split(' ')[0] || 'there';
    form.hidden = true;
    stepper.querySelectorAll('.step').forEach((s) => {
      s.classList.remove('is-current');
      s.classList.add('is-done');
    });
    done.hidden = false;
    window.SL.toast('Brief sent', 'Reference ' + ref + '. The weaving office reads it the day it lands.', 'lime');
    window.SL.audio.clack(0.8);
    window.scrollTo({ top: stepper.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
  });

  document.getElementById('done-again').addEventListener('click', () => {
    form.reset();
    done.hidden = true;
    form.hidden = false;
    Object.keys(fields).forEach((k) => setError(k, ''));
    setError('consent', '');
    refreshSummary();
    show(1);
  });

  /* ---------- accordion ---------- */
  document.querySelectorAll('.acc__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      if (panel) panel.classList.toggle('is-open', !open);
    });
  });

  show(1);
  refreshSummary();
  window.__commission = { show, validateStep1, get step() { return current; } };
})();

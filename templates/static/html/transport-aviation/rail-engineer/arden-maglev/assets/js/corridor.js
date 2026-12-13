/* Arden Maglev — corridor request: 3-step stepper, toggles, live summary,
   validated form and FAQ accordion. */

import { toast } from './site.js';

const stepper = document.querySelector('[data-stepper]');

if (stepper) {
  const steps = [...stepper.querySelectorAll('[data-step]')];
  const tabs = [...stepper.querySelectorAll('[data-tab]')];
  const bar = stepper.querySelector('.stepper__bar');
  const prev = stepper.querySelector('[data-prev]');
  const next = stepper.querySelector('[data-next]');
  const hint = stepper.querySelector('[data-hint]');
  const panel = stepper.querySelector('.stepper__panel');
  const foot = stepper.querySelector('.stepper__foot');
  const done = document.querySelector('[data-done]');

  const summary = {
    corridor: document.querySelector('[data-sum-corridor]'),
    profile: document.querySelector('[data-sum-profile]'),
    window: document.querySelector('[data-sum-window]'),
    night: document.querySelector('[data-sum-night]'),
    cryo: document.querySelector('[data-sum-cryo]'),
    limits: document.querySelector('[data-sum-limits]'),
    ref: document.querySelector('[data-sum-ref]'),
  };

  let step = 1;
  const HINTS = [
    'Step 01 of 03 · choose a corridor and the kind of run.',
    'Step 02 of 03 · conditions. Everything here is optional.',
    'Step 03 of 03 · who we should call back.',
  ];

  function ref() {
    const n = String(Math.abs(Math.round(Date.now() / 1000)) % 10000).padStart(4, '0');
    return `ARD-CC-${new Date().getFullYear()}-${n}`;
  }

  function paintSummary() {
    const corridor = stepper.querySelector('input[name="corridor"]:checked');
    const profile = stepper.querySelector('#profile');
    const windowVal = stepper.querySelector('#window')?.value;
    const night = stepper.querySelector('#night')?.checked;
    const cryo = stepper.querySelector('#cryo')?.checked;
    const limits = stepper.querySelector('#limits')?.checked;

    if (summary.corridor) summary.corridor.textContent = corridor?.dataset.label || 'Not chosen';
    if (summary.profile) summary.profile.textContent = profile?.value || 'Passenger';
    if (summary.window) summary.window.textContent = windowVal ? new Date(windowVal).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Earliest available';
    if (summary.night) { summary.night.textContent = night ? 'Included' : 'Day window'; summary.night.classList.toggle('is-on', !!night); }
    if (summary.cryo) { summary.cryo.textContent = cryo ? '48 h pre-cool' : 'Standard 12 h'; summary.cryo.classList.toggle('is-on', !!cryo); }
    if (summary.limits) { summary.limits.textContent = limits ? 'Held at 0.15 m/s²' : 'Standard 0.28 m/s²'; summary.limits.classList.toggle('is-on', !!limits); }
  }

  function go(n) {
    step = Math.max(1, Math.min(3, n));
    steps.forEach((el, i) => el.classList.toggle('is-on', i === step - 1));
    tabs.forEach((el, i) => {
      el.classList.toggle('is-on', i === step - 1);
      el.classList.toggle('is-done', i < step - 1);
    });
    bar.style.setProperty('--p', `${((step - 1) / 2) * 100}%`);
    prev.disabled = step === 1;
    next.textContent = step === 3 ? 'Request window' : 'Continue';
    next.classList.toggle('btn--solid', step < 3);
    next.classList.toggle('btn--lime', step === 3);
    if (hint) hint.textContent = HINTS[step - 1];
    if (summary.ref) summary.ref.textContent = ref();
    const first = steps[step - 1].querySelector('h2');
    if (first) first.focus?.();
  }

  function setError(field, message) {
    const wrap = field.closest('.field') || field.closest('.cor-opt');
    if (!wrap) return;
    wrap.classList.add('has-error');
    field.setAttribute('aria-invalid', 'true');
    const err = wrap.querySelector('.field__err');
    if (err) err.textContent = message;
  }

  function clearError(field) {
    const wrap = field.closest('.field') || field.closest('.cor-opt');
    if (!wrap) return;
    wrap.classList.remove('has-error');
    field.removeAttribute('aria-invalid');
    const err = wrap.querySelector('.field__err');
    if (err) err.textContent = '';
  }

  function validateStep() {
    if (step === 1) {
      const chosen = stepper.querySelector('input[name="corridor"]:checked');
      if (!chosen) {
        const first = stepper.querySelector('input[name="corridor"]');
        setError(first, 'Choose one corridor before continuing.');
        first.focus();
        return false;
      }
      return true;
    }
    if (step === 3) {
      const fields = [
        { el: stepper.querySelector('#name'), test: (v) => v.trim().length >= 2, msg: 'Give us a name to address the request to.' },
        { el: stepper.querySelector('#org'), test: (v) => v.trim().length >= 2, msg: 'An organisation or operator, please.' },
        { el: stepper.querySelector('#email'), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: 'That address will not reach anyone. Check the format.' },
      ];
      let firstBad = null;
      fields.forEach(({ el, test, msg }) => {
        if (!el) return;
        if (!test(el.value, el)) {
          setError(el, msg);
          if (!firstBad) firstBad = el;
        } else {
          clearError(el);
        }
      });
      const consent = stepper.querySelector('#consent');
      const consentErr = document.querySelector('[data-consent-err]');
      if (consent) {
        if (!consent.checked) {
          consent.setAttribute('aria-invalid', 'true');
          if (consentErr) consentErr.textContent = 'We need your agreement to reply to this request.';
          if (!firstBad) firstBad = consent;
        } else {
          consent.removeAttribute('aria-invalid');
          if (consentErr) consentErr.textContent = '';
        }
      }
      if (firstBad) {
        firstBad.focus();
        toast('Two lines still missing — the request has not been sent.', { label: 'Corridor request' });
        return false;
      }
      return true;
    }
    return true;
  }

  next?.addEventListener('click', () => {
    if (step === 3) {
      if (!validateStep()) return;
      submit();
      return;
    }
    if (!validateStep()) return;
    go(step + 1);
    paintSummary();
    toast(`Step ${step} of 3. ${step === 2 ? 'Conditions are optional.' : 'Last one.'}`, { label: 'Corridor request', icon: 'check' });
  });

  prev?.addEventListener('click', () => go(step - 1));

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      if (i + 1 < step) go(i + 1);
      else if (i + 1 === step + 1 && validateStep()) { go(i + 1); paintSummary(); }
    });
  });

  stepper.addEventListener('change', (e) => {
    if (e.target.closest('.cor-opt') || e.target.id === 'profile' || e.target.type === 'checkbox') {
      paintSummary();
    }
    if (e.target.id === 'consent') {
      const consentErr = document.querySelector('[data-consent-err]');
      if (e.target.checked) {
        e.target.removeAttribute('aria-invalid');
        if (consentErr) consentErr.textContent = '';
      }
    }
    if (e.target.closest('.field')) clearError(e.target);
  });
  stepper.addEventListener('input', (e) => {
    if (e.target.closest('.field')) clearError(e.target);
  });

  function submit() {
    const corridor = stepper.querySelector('input[name="corridor"]:checked')?.dataset.label;
    const profile = stepper.querySelector('#profile')?.value || 'Passenger';
    const name = stepper.querySelector('#name')?.value.trim() || '';
    const email = stepper.querySelector('#email')?.value.trim() || '';
    const reference = ref();
    const when = stepper.querySelector('#window')?.value;

    if (done) {
      done.hidden = false;
      done.innerHTML = `
        <span class="done__mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12.6 9.4 18 20 6.4"/></svg></span>
        <h2>Window request received.</h2>
        <p>Corridor control has your request for <b>${corridor}</b>, ${profile.toLowerCase()} profile${when ? `, requested for ${new Date(when).toLocaleDateString('en-GB', { day: '2-digit', month: 'long' })}` : ''}. A human planner reads it within one working day — we do not auto-confirm slots.</p>
        <div class="done__ref">
          <div><span>Reference</span>${reference}</div>
          <div><span>Reply to</span>${email}</div>
        </div>
        <div class="done__actions">
          <button class="btn btn--ghost btn--sm" type="button" data-copy-ref="${reference}">Copy reference</button>
          <button class="btn btn--ghost btn--sm" type="button" data-again>Start another request</button>
          <a class="btn btn--solid btn--sm" href="index.html">Back to the corridor</a>
        </div>`;
      done.querySelector('[data-copy-ref]')?.addEventListener('click', (e) => {
        const value = e.currentTarget.dataset.copyRef;
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(value).then(() => toast(`Reference <b>${value}</b> copied.`, { label: 'Corridor request', icon: 'check' }));
        else toast(`Reference is <b>${value}</b>.`, { label: 'Corridor request' });
      });
      done.querySelector('[data-again]')?.addEventListener('click', () => {
        done.hidden = true;
        panel.hidden = false;
        foot.hidden = false;
        go(1);
        paintSummary();
        toast('Blank request opened. Previous reference stays on the record.', { label: 'Corridor request' });
      });
    }

    panel.hidden = true;
    foot.hidden = true;
    document.querySelector('.request')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast(`Request <b>${reference}</b> sent to corridor control for ${name}. No slot is confirmed yet.`, {
      label: 'Corridor 04 · request received', kind: 'lime', icon: 'check', timeout: 9000,
    });
  }

  paintSummary();
  go(1);
}

/* ---------------- accordion ---------------- */
const acc = document.querySelector('[data-acc]');
if (acc) {
  acc.querySelectorAll('.acc__item').forEach((item) => {
    const btn = item.querySelector('.acc__btn');
    btn?.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      acc.querySelectorAll('.acc__item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.acc__btn')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

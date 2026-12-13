/* Borealis Railworks — charter a haul: three-step request, toggles, live
   summary, validated contact form and the works FAQ. */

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
    path: document.querySelector('[data-sum-path]'),
    profile: document.querySelector('[data-sum-profile]'),
    window: document.querySelector('[data-sum-window]'),
    night: document.querySelector('[data-sum-night]'),
    preheat: document.querySelector('[data-sum-preheat]'),
    banker: document.querySelector('[data-sum-banker]'),
    ref: document.querySelector('[data-sum-ref]'),
  };

  let step = 1;
  const HINTS = [
    'Step 01 of 03 · choose the path and the kind of haul.',
    'Step 02 of 03 · conditions. Everything here is optional.',
    'Step 03 of 03 · who the planner should call back.',
  ];

  function ref() {
    const n = String(Math.abs(Math.round(Date.now() / 1000)) % 10000).padStart(4, '0');
    return `BRW-PT-${new Date().getFullYear()}-${n}`;
  }

  function paintSummary() {
    const path = stepper.querySelector('input[name="path"]:checked');
    const profile = stepper.querySelector('#profile');
    const windowVal = stepper.querySelector('#window')?.value;
    const night = stepper.querySelector('#night')?.checked;
    const preheat = stepper.querySelector('#preheat')?.checked;
    const banker = stepper.querySelector('#banker')?.checked;

    if (summary.path) summary.path.textContent = path?.dataset.label || 'Not chosen';
    if (summary.profile) summary.profile.textContent = profile?.value || 'Trial haul';
    if (summary.window) summary.window.textContent = windowVal ? new Date(windowVal).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Earliest path';
    if (summary.night) { summary.night.textContent = night ? 'Included' : 'Day path'; summary.night.classList.toggle('is-on', !!night); }
    if (summary.preheat) { summary.preheat.textContent = preheat ? '48 h pre-heat' : 'Standard 12 h'; summary.preheat.classList.toggle('is-on', !!preheat); }
    if (summary.banker) { summary.banker.textContent = banker ? 'Vetra E-20 attached' : 'No banker'; summary.banker.classList.toggle('is-on', !!banker); }
  }

  function go(n) {
    step = Math.max(1, Math.min(3, n));
    steps.forEach((el, i) => el.classList.toggle('is-on', i === step - 1));
    tabs.forEach((el, i) => {
      el.classList.toggle('is-on', i === step - 1);
      el.classList.toggle('is-done', i < step - 1);
      el.setAttribute('aria-selected', String(i === step - 1));
      el.tabIndex = i === step - 1 ? 0 : -1;
    });
    bar.style.setProperty('--p', `${((step - 1) / 2) * 100}%`);
    prev.disabled = step === 1;
    next.textContent = step === 3 ? 'Request the path' : 'Continue';
    next.classList.toggle('btn--solid', step < 3);
    next.classList.toggle('btn--red', step === 3);
    next.classList.toggle('btn--lime', false);
    if (hint) hint.textContent = HINTS[step - 1];
    if (summary.ref) summary.ref.textContent = ref();
    steps[step - 1].querySelector('h2')?.focus?.();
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
      const chosen = stepper.querySelector('input[name="path"]:checked');
      if (!chosen) {
        const first = stepper.querySelector('input[name="path"]');
        setError(first, 'Choose one path before continuing.');
        first.focus();
        return false;
      }
      return true;
    }
    if (step === 3) {
      const fields = [
        { el: stepper.querySelector('#name'), test: (v) => v.trim().length >= 2, msg: 'Give us a name to address the request to.' },
        { el: stepper.querySelector('#org'), test: (v) => v.trim().length >= 2, msg: 'An operator or organisation, please.' },
        { el: stepper.querySelector('#email'), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: 'That address will not reach anyone. Check the format.' },
      ];
      let firstBad = null;
      fields.forEach(({ el, test, msg }) => {
        if (!el) return;
        if (!test(el.value)) {
          setError(el, msg);
          if (!firstBad) firstBad = el;
        } else {
          clearError(el);
        }
      });
      const consent = stepper.querySelector('#consent');
      const consentErr = document.querySelector('[data-consent-err]');
      if (consent && !consent.checked) {
        consent.setAttribute('aria-invalid', 'true');
        if (consentErr) consentErr.textContent = 'We need your agreement to reply to this request.';
        if (!firstBad) {
          firstBad = consent;
          consentErr?.scrollIntoView({ block: 'center' });
        }
      } else if (consent) {
        consent.removeAttribute('aria-invalid');
        if (consentErr) consentErr.textContent = '';
      }
      if (firstBad) {
        firstBad.focus();
        toast('A line is still missing — the request has not been sent.', { label: 'Path request' });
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
    toast(`Step ${step} of 3. ${step === 2 ? 'Conditions are optional.' : 'Last one.'}`, { label: 'Path request', icon: 'check' });
  });

  prev?.addEventListener('click', () => go(step - 1));

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      if (i + 1 < step) go(i + 1);
      else if (i + 1 === step + 1 && validateStep()) { go(i + 1); paintSummary(); }
    });
  });

  stepper.addEventListener('change', (e) => {
    if (e.target.closest('.cor-opt') || e.target.id === 'profile' || e.target.type === 'checkbox') paintSummary();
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
    const path = stepper.querySelector('input[name="path"]:checked')?.dataset.label;
    const profile = stepper.querySelector('#profile')?.value || 'Trial haul';
    const name = stepper.querySelector('#name')?.value.trim() || '';
    const email = stepper.querySelector('#email')?.value.trim() || '';
    const reference = ref();
    const when = stepper.querySelector('#window')?.value;

    if (done) {
      done.hidden = false;
      done.innerHTML = `
        <span class="done__mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12.6 9.4 18 20 6.4"/></svg></span>
        <h2>Path request received.</h2>
        <p>The works planner has your request for <b>${path}</b>, ${profile.toLowerCase()}${when ? `, asked for ${new Date(when).toLocaleDateString('en-GB', { day: '2-digit', month: 'long' })}` : ''}. A person reads it within one working day — nothing is auto-confirmed.</p>
        <div class="done__ref">
          <div><span>Reference</span>${reference}</div>
          <div><span>Reply to</span>${email}</div>
        </div>
        <div class="done__actions">
          <button class="btn btn--ghost btn--sm" type="button" data-copy-ref="${reference}">Copy reference</button>
          <button class="btn btn--ghost btn--sm" type="button" data-again>Start another request</button>
          <a class="btn btn--solid btn--sm" href="index.html">Back to the works</a>
        </div>`;
      done.querySelector('[data-copy-ref]')?.addEventListener('click', (e) => {
        const value = e.currentTarget.dataset.copyRef;
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(value).then(() => toast(`Reference <b>${value}</b> copied.`, { label: 'Path request', icon: 'check' }));
        else toast(`Reference is <b>${value}</b>.`, { label: 'Path request' });
      });
      done.querySelector('[data-again]')?.addEventListener('click', () => {
        done.hidden = true;
        panel.hidden = false;
        foot.hidden = false;
        go(1);
        paintSummary();
        toast('Blank request opened. The previous reference stays on the record.', { label: 'Path request' });
      });
    }

    panel.hidden = true;
    foot.hidden = true;
    document.querySelector('.request')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast(`Request <b>${reference}</b> sent for ${name}. No path is confirmed yet.`, {
      label: 'Works control · request received', kind: 'red', icon: 'check', timeout: 9000,
    });
  }

  paintSummary();
  go(1);
}

/* ---------------- FAQ accordion ---------------- */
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

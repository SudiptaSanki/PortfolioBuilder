/* Vellum Watch — commission page: stepper, toggles, summary, FAQ, form validation. */

(function () {
  'use strict';
  const V = window.VELLUM || {};
  const list = V.CALIBERS || [];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* =========================================================
     Stepper + summary
     ========================================================= */
  const stepper = document.querySelector('[data-stepper]');
  const panels = Array.from(document.querySelectorAll('[data-step]'));
  const stepLabel = document.querySelector('[data-step-label]');
  const steps = Array.from(document.querySelectorAll('.step-track i'));
  const backBtn = document.querySelector('[data-step-back]');
  const nextBtn = document.querySelector('[data-step-next]');
  const tally = document.querySelector('[data-step-pos]');

  const state = {
    step: 0,
    case: '385-steel',
    dial: 'navy',
    strap: 'calf',
    caseback: false,
    cosc: false
  };

  const BASE = 14800;
  const NAMES = ['Case', 'Dial', 'Strap'];

  const DIALS = {
    navy: { face: '#0B132B', mark: '#EEF2F6', hand: '#38BDF8', accent: '#E11D48', ring: '#27395F' },
    grain: { face: '#E2E8EF', mark: '#0B132B', hand: '#0B132B', accent: '#E11D48', ring: '#CBD5E1' },
    sector: { face: '#E11D48', mark: '#0B132B', hand: '#F8FAFC', accent: '#0B132B', ring: '#B31241' }
  };
  const CASE_RING = { '36-steel': '#CBD5E1', '385-steel': '#CBD5E1', '41-ti': '#8C97AC' };

  function choice(group, value) {
    return document.querySelector('.choice[data-group="' + group + '"][data-value="' + value + '"]');
  }
  function selected(group) {
    return document.querySelector('.choice[data-group="' + group + '"][aria-checked="true"]');
  }

  function fmtCHF(n) {
    return 'CHF ' + n.toLocaleString('en-US');
  }

  function summaryDial() {
    const host = document.querySelector('[data-sum-dial]');
    if (!host || !V.dialSVG) return;
    const base = list.find(x => x.id === 'v01') || { ref: 'V.01', name: 'Meridian', index: 'baton', sub: 'small seconds' };
    const c = Object.assign({}, base, {
      id: 'sum',
      dial: DIALS[state.dial] || DIALS.navy,
      index: 'baton',
      sub: 'small seconds'
    });
    host.innerHTML = V.dialSVG(c, { uid: 'sum' });
    const ring = host.querySelector('circle');
    if (ring) ring.setAttribute('stroke', CASE_RING[state.case] || '#27395F');
  }

  function price() {
    const cs = selected('case');
    const ds = selected('dial');
    const ss = selected('strap');
    let total = BASE;
    if (cs) total += Number(cs.dataset.price || 0);
    if (ds) total += Number(ds.dataset.price || 0);
    if (ss) total += Number(ss.dataset.price || 0);
    if (state.caseback) total += 900;
    if (state.cosc) total += 1450;
    return total;
  }

  function paintSummary() {
    const cs = selected('case');
    const ds = selected('dial');
    const ss = selected('strap');
    const set = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
    set('[data-sum-case]', cs ? cs.dataset.label : '38.5 mm steel');
    set('[data-sum-dial-name]', ds ? ds.dataset.label : 'Navy lacquer');
    set('[data-sum-strap]', ss ? ss.dataset.label : 'Black calf');
    set('[data-sum-caseback]', state.caseback ? 'Sapphire, + CHF 900' : 'Steel');
    set('[data-sum-cosc]', state.cosc ? 'COSC, + CHF 1,450' : 'Not requested');
    set('[data-sum-total]', fmtCHF(price()));
    summaryDial();
  }

  function paintStep() {
    panels.forEach((p, i) => { p.hidden = i !== state.step; });
    steps.forEach((s, i) => {
      s.dataset.on = i <= state.step ? 'true' : 'false';
      if (i === state.step) s.style.background = 'var(--crimson)';
      else if (i < state.step) s.style.background = 'var(--navy)';
      else s.style.background = '';
    });
    if (stepLabel) stepLabel.textContent = 'Step ' + String(state.step + 1).padStart(2, '0') + ' of 03 · ' + NAMES[state.step];
    if (backBtn) backBtn.disabled = state.step === 0;
    if (nextBtn) {
      const label = nextBtn.childNodes[0];
      if (label) label.nodeValue = state.step === 2 ? 'Request a visit ' : 'Continue ';
      nextBtn.setAttribute('aria-label', state.step === 2 ? 'Request a bench visit' : 'Continue to ' + NAMES[state.step + 1]);
    }
    if (tally) {
      const parts = [];
      if (selected('case')) parts.push(selected('case').dataset.label.split(' · ')[0] + ' case');
      if (selected('dial')) parts.push(selected('dial').dataset.label.toLowerCase() + ' dial');
      if (selected('strap')) parts.push(selected('strap').dataset.label.toLowerCase() + ' strap');
      tally.textContent = parts.join(' · ');
    }
  }

  document.querySelectorAll('.choice').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      document.querySelectorAll('.choice[data-group="' + group + '"]').forEach(b => b.setAttribute('aria-checked', b === btn ? 'true' : 'false'));
      state[group] = btn.dataset.value;
      paintSummary();
      paintStep();
    });
    btn.addEventListener('keydown', (e) => {
      const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      const group = Array.from(document.querySelectorAll('.choice[data-group="' + btn.dataset.group + '"]'));
      const i = group.indexOf(btn);
      const dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1;
      const next = group[(i + dir + group.length) % group.length];
      if (next) { next.focus(); next.click(); }
    });
  });

  if (backBtn) backBtn.addEventListener('click', () => {
    state.step = Math.max(0, state.step - 1);
    paintStep();
    stepper.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' });
  });

  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (state.step < 2) {
      state.step++;
      paintStep();
      stepper.scrollIntoView({ block: 'nearest', behavior: reduce.matches ? 'auto' : 'smooth' });
    } else {
      const visit = document.getElementById('visit');
      const name = document.getElementById('fName');
      if (visit) visit.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
      if (name) setTimeout(() => name.focus({ preventScroll: true }), reduce.matches ? 0 : 420);
    }
  });

  document.querySelectorAll('[data-toggle]').forEach(sw => {
    sw.addEventListener('click', () => {
      const on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', on ? 'true' : 'false');
      state[sw.dataset.toggle] = on;
      paintSummary();
    });
  });

  paintSummary();
  paintStep();

  /* =========================================================
     Accordion
     ========================================================= */
  const acc = document.querySelector('[data-accordion]');
  if (acc) {
    const btns = Array.from(acc.querySelectorAll('.acc-btn'));
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') === 'true';
        btns.forEach(b => b.setAttribute('aria-expanded', 'false'));
        if (!open) btn.setAttribute('aria-expanded', 'true');
      });
    });
  }

  /* =========================================================
     Concierge form
     ========================================================= */
  const form = document.querySelector('[data-form]');
  if (form) {
    const submit = document.querySelector('[data-submit]');
    const sent = document.querySelector('[data-sent]');
    const sentCopy = document.querySelector('[data-sent-copy]');
    const sentRef = document.querySelector('[data-sent-ref]');
    const fields = {
      name: { input: document.getElementById('fName'), test: v => v.trim().length >= 2, msg: 'A name of at least two letters, please.' },
      email: { input: document.getElementById('fEmail'), test: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: 'This email does not look complete.' },
      city: { input: document.getElementById('fCity'), test: v => v.trim().length >= 2, msg: 'Tell us where you would travel from.' },
      watch: { input: document.getElementById('fWatch'), test: () => true },
      message: { input: document.getElementById('fMessage'), test: v => v.length <= 600, msg: 'Please keep this under 600 characters.' }
    };

    function setError(key, invalid) {
      const f = fields[key];
      if (!f || !f.input) return;
      const wrap = f.input.closest('.field');
      wrap.dataset.invalid = invalid ? 'true' : 'false';
      const err = wrap.querySelector('[data-err]');
      if (err) err.textContent = invalid ? f.msg : '';
      f.input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
      if (invalid) {
        if (!f.input.id) f.input.id = 'f_' + key;
        err.id = err.id || ('err_' + key);
        f.input.setAttribute('aria-describedby', err.id);
      }
    }

    function validate(key) {
      const f = fields[key];
      if (!f || !f.input) return true;
      const ok = f.test(f.input.value);
      setError(key, !ok);
      return ok;
    }

    Object.keys(fields).forEach(key => {
      const f = fields[key];
      if (!f.input) return;
      f.input.addEventListener('blur', () => {
        if (f.input.value.trim() === '' && (key === 'watch' || key === 'message')) { setError(key, false); return; }
        f.touched = true;
        validate(key);
      });
      f.input.addEventListener('input', () => {
        if (f.touched) validate(key);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstBad = null;
      Object.keys(fields).forEach(key => {
        const f = fields[key];
        if (!f.input) return;
        f.touched = true;
        const ok = validate(key);
        if (!ok && !firstBad) firstBad = f.input;
      });
      if (firstBad) {
        firstBad.focus();
        if (V.toast) V.toast({ title: 'Check the highlighted field', text: 'One field needs attention before this can reach the bench.' });
        return;
      }

      submit.disabled = true;
      submit.setAttribute('aria-busy', 'true');
      const original = submit.childNodes[0].nodeValue;
      submit.childNodes[0].nodeValue = 'Sending… ';

      setTimeout(() => {
        const name = (fields.name.input.value || '').trim();
        const ref = 'VW-2601-' + String(100 + (name.length * 7 + state.case.length * 3) % 899);
        if (sentRef) sentRef.textContent = ref;
        if (sentCopy) {
          const cs = selected('case'), ds = selected('dial'), ss = selected('strap');
          sentCopy.textContent = name + ', your ' + (cs ? cs.dataset.label : 'V.01') + ', ' + (ds ? ds.dataset.label.toLowerCase() : 'navy lacquer') +
            ' and ' + (ss ? ss.dataset.label.toLowerCase() : 'black calf') + ' is with the bench. We will write to ' +
            (fields.email.input.value || 'you') + ' within two working days. Estimated at ' + fmtCHF(price()) + '.';
        }
        form.hidden = true;
        if (sent) {
          sent.hidden = false;
          sent.setAttribute('tabindex', '-1');
          if (!reduce.matches) {
            sent.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }
          sent.focus({ preventScroll: true });
        }
        submit.disabled = false;
        submit.removeAttribute('aria-busy');
        submit.childNodes[0].nodeValue = original;
        if (V.toast) V.toast({ title: 'Request received', text: 'Reference ' + ref + ' · the bench replies within two working days.' });
      }, 900);
    });
  }

  /* ---------- optional caliber from the library ---------- */
  const qs = new URLSearchParams(window.location.search);
  const cal = qs.get('caliber');
  if (cal) {
    const found = list.find(c => c.ref.toLowerCase() === cal.toLowerCase());
    const msg = document.getElementById('fMessage');
    if (found && msg && !msg.value) {
      msg.value = 'I would like to see calibre ' + found.ref + ' ' + found.name + (found.id === 'v01' ? ' on the bench.' : ' on the bench, if one is in build.');
    }
  }
})();

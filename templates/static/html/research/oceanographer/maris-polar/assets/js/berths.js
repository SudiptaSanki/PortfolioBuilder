/* Maris Polar — berth and lab booking: stepper, switch, validation, FAQ */
(() => {
  'use strict';
  const MP = window.MP;

  const steps = [...document.querySelectorAll('[data-step]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const success = document.querySelector('[data-success]');
  const stepsList = document.querySelector('[data-steps]');
  const form = document.querySelector('[data-form]');
  const nextBtns = [...document.querySelectorAll('[data-next]')];
  const backBtns = [...document.querySelectorAll('[data-back]')];
  const submitBtn = document.querySelector('[data-submit]');
  const arrive = document.getElementById('arrive');
  const depart = document.getElementById('depart');
  const nightsNote = document.querySelector('[data-nights]');
  const labSwitch = document.querySelector('[data-lab-switch]');
  const labDesc = document.querySelector('[data-lab-desc]');
  const labState = document.querySelector('[data-lab-state]');
  const labEnds = {
    wet: document.querySelector('[data-lab-end="wet"]'),
    freezer: document.querySelector('[data-lab-end="freezer"]'),
  };

  let step = 1;
  let done = false;

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const pretty = (iso) => {
    if (!iso) return '—';
    const [y, m, d] = iso.split('-');
    return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
  };
  const fmt = (n) => Math.round(n).toLocaleString('en-US').replace(/,/g, ' ');

  const expInput = () => document.querySelector('input[name="expedition"]:checked');
  const berthInput = () => document.querySelector('input[name="berth"]:checked');

  const LABS = {
    fram: { wet: 110, freezer: 85, label: 'Fram Strait' },
    kongo: { wet: 95, freezer: 75, label: 'Kongsfjorden' },
  };

  function nights() {
    if (!arrive?.value || !depart?.value) return 0;
    const a = new Date(arrive.value + 'T00:00:00');
    const b = new Date(depart.value + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  }

  function labRate() {
    const key = expInput()?.value || 'fram';
    return labSwitch?.checked ? LABS[key].freezer : LABS[key].wet;
  }

  function berthRate() {
    return Number(berthInput()?.dataset.rate || 340);
  }

  function summary() {
    const exp = expInput();
    const key = exp?.value || 'fram';
    const n = Math.max(0, nights());
    const lab = labSwitch?.checked ? 'Ice-core freezer' : 'Wet lab';
    const rate = labRate();
    const berth = berthInput()?.dataset.berth || 'Single cabin';
    const total = n * (berthRate() + rate);

    const set = (sel, text) => { const el = document.querySelector(sel); if (el) el.textContent = text; };
    set('[data-sum-exp]', LABS[key].label);
    set('[data-sum-dates]', arrive?.value && depart?.value ? `${pretty(arrive.value)} – ${pretty(depart.value)}` : '—');
    set('[data-sum-nights]', String(n));
    set('[data-sum-berth]', berth);
    set('[data-sum-lab]', lab);
    set('[data-sum-labrate]', `€${rate} / night`);
    set('[data-sum-total]', fmt(total));
    set('[data-sum-step]', done ? 'CONFIRMED' : `STEP ${step} / 3`);
    const fill = document.querySelector('[data-sum-fill]');
    if (fill) fill.style.width = done ? '100%' : `${Math.round((step / 3) * 100)}%`;

    if (nightsNote) {
      if (!arrive?.value || !depart?.value) nightsNote.textContent = 'Choose an arrival and a departure date.';
      else if (n <= 0) nightsNote.textContent = 'Departure has to come after arrival.';
      else nightsNote.textContent = `${n} night${n === 1 ? '' : 's'} aboard. Berths are held from 18:00 on the arrival date.`;
    }
    return { key, n, lab, rate, berth, total };
  }

  function setStep(next) {
    step = Math.max(1, Math.min(3, next));
    panels.forEach((p) => { p.hidden = Number(p.dataset.panel) !== step; });
    steps.forEach((s) => {
      const n = Number(s.dataset.step);
      s.classList.toggle('is-active', n === step);
      s.classList.toggle('is-done', n < step || done);
    });
    if (success) success.hidden = true;
    if (stepsList) stepsList.hidden = false;
    summary();
    const anchor = stepsList || panels[0];
    if (anchor) {
      const y = anchor.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: MP.reduced ? 'auto' : 'smooth' });
    }
    const focusTarget = panels.find((p) => Number(p.dataset.panel) === step)?.querySelector('h2');
    if (focusTarget) {
      focusTarget.setAttribute('tabindex', '-1');
      setTimeout(() => focusTarget.focus({ preventScroll: true }), MP.reduced ? 0 : 380);
    }
  }

  /* ---- field errors ---- */
  function setError(name, message) {
    const field = document.querySelector(`[data-field="${name}"]`);
    if (!field) return;
    field.classList.add('has-error');
    const err = field.querySelector('[data-error]');
    if (err && message) err.textContent = message;
  }
  function clearError(name) {
    const field = document.querySelector(`[data-field="${name}"]`);
    if (field) field.classList.remove('has-error');
  }

  function validateDates() {
    clearError('arrive');
    clearError('depart');
    if (!arrive?.value) { setError('arrive', 'Choose an arrival date.'); return false; }
    if (!depart?.value) { setError('depart', 'Choose a departure date.'); return false; }
    const n = nights();
    if (n <= 0) { setError('depart', 'Departure must be after arrival.'); return false; }
    if (n > 40) { setError('depart', 'The longest leg is 40 nights.'); return false; }
    const a = new Date(arrive.value);
    const b = new Date(depart.value);
    if (a < new Date('2027-01-25') || b > new Date('2027-05-11')) {
      setError('arrive', 'The 2027 season runs between 25 Jan and 11 May.');
      return false;
    }
    return true;
  }

  function validateDetails() {
    let ok = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const org = document.getElementById('org');
    const orcid = document.getElementById('orcid');
    const brief = document.querySelector('[data-brief]');

    ['name', 'email', 'org', 'orcid', 'brief'].forEach(clearError);

    if (!name.value.trim() || name.value.trim().split(/\s+/).length < 2) {
      setError('name', 'Enter your first and last name.');
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      setError('email', 'That address does not look complete.');
      ok = false;
    }
    if (org.value.trim().length < 2) {
      setError('org', 'Tell us who the berth is for.');
      ok = false;
    }
    if (orcid.value.trim() && !/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/i.test(orcid.value.trim())) {
      setError('orcid', 'An ORCID is 16 digits in four groups.');
      ok = false;
    }
    if (!brief.checked) {
      const field = brief.closest('.span2');
      field.classList.add('has-error');
      document.querySelector('[data-error="brief"]').style.display = 'block';
      ok = false;
    }
    return ok;
  }

  /* ---- events ---- */
  nextBtns.forEach((btn) => btn.addEventListener('click', () => {
    if (step === 1 && !validateDates()) return;
    if (step === 2 && !berthInput()) return;
    setStep(step + 1);
  }));
  backBtns.forEach((btn) => btn.addEventListener('click', () => setStep(step - 1)));

  arrive?.addEventListener('change', () => { clearError('arrive'); summary(); });
  depart?.addEventListener('change', () => { clearError('depart'); summary(); });

  document.querySelectorAll('input[name="expedition"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.value === 'fram') {
        arrive.value = '2027-02-02';
        depart.value = '2027-02-16';
      } else {
        arrive.value = '2027-04-20';
        depart.value = '2027-05-04';
      }
      summary();
    });
  });
  document.querySelectorAll('input[name="berth"]').forEach((input) => {
    input.addEventListener('change', summary);
  });

  labSwitch?.addEventListener('change', () => {
    const freezer = labSwitch.checked;
    if (labDesc) {
      labDesc.textContent = freezer
        ? 'Rack 2 in the ice-core freezer: −25 °C, 6 m of shelf, logged on entry. €85 per night.'
        : 'Bench 3 in the wet lab: seawater tap, fume hood, 4 °C cabinet. €110 per night.';
    }
    if (labState) labState.textContent = freezer ? 'Ice-core freezer selected' : 'Wet lab selected';
    labEnds.wet?.classList.toggle('is-on', !freezer);
    labEnds.freezer?.classList.toggle('is-on', freezer);
    summary();
  });

  ['name', 'email', 'org', 'orcid'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', () => clearError(id));
  });
  document.querySelector('[data-brief]')?.addEventListener('change', () => {
    const field = document.querySelector('[data-brief]').closest('.span2');
    field.classList.remove('has-error');
    const err = document.querySelector('[data-error="brief"]');
    if (err) err.style.display = '';
  });

  submitBtn?.addEventListener('click', () => {
    if (!validateDetails()) {
      document.querySelector('.field.has-error, .span2.has-error')?.querySelector('input, textarea')?.focus();
      return;
    }
    const s = summary();
    const exp = expInput();
    const code = exp?.dataset.code || 'FS';
    const year = arrive.value.slice(0, 4);
    const ref = `MP-B-${year}-${code}${String(Math.floor(Math.random() * 900) + 100)}`;

    const refEl = document.querySelector('[data-ref]');
    if (refEl) refEl.textContent = ref;

    const rows = document.querySelector('[data-success-rows]');
    if (rows) {
      const data = [
        ['Expedition', `${LABS[s.key].label}, ${s.n} nights`],
        ['Dates', `${pretty(arrive.value)} – ${pretty(depart.value)}`],
        ['Berth', s.berth],
        ['Lab space', `${s.lab} · €${s.rate} per night`],
        ['Total', `€${fmt(s.total)}`],
      ];
      rows.textContent = '';
      data.forEach(([k, v]) => {
        const row = document.createElement('div');
        const a = document.createElement('span');
        a.textContent = k;
        const b = document.createElement('b');
        b.textContent = v;
        row.append(a, b);
        rows.appendChild(row);
      });
    }

    const text = document.querySelector('[data-success-text]');
    if (text) {
      text.textContent = `The cabin and ${s.lab.toLowerCase()} are pencilled in for ${s.n} nights. The deck party checks the manifest and writes back within two working days with joining instructions and the payment link.`;
    }

    done = true;
    panels.forEach((p) => { p.hidden = true; });
    if (stepsList) stepsList.hidden = true;
    if (success) success.hidden = false;
    steps.forEach((el) => el.classList.add('is-done'));
    summary();
    const y = success.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top: y, behavior: MP.reduced ? 'auto' : 'smooth' });
    success.querySelector('h2')?.setAttribute('tabindex', '-1');
    setTimeout(() => success.querySelector('h2')?.focus({ preventScroll: true }), 400);
  });

  document.querySelector('[data-again]')?.addEventListener('click', () => {
    done = false;
    if (form) form.reset();
    document.querySelectorAll('.field.has-error, .span2.has-error').forEach((f) => f.classList.remove('has-error'));
    const err = document.querySelector('[data-error="brief"]');
    if (err) err.style.display = '';
    const fram = document.querySelector('input[value="fram"]');
    if (fram) fram.checked = true;
    const single = document.querySelector('input[value="single"]');
    if (single) single.checked = true;
    if (labSwitch) labSwitch.checked = false;
    if (arrive) arrive.value = '2027-02-02';
    if (depart) depart.value = '2027-02-16';
    if (success) success.hidden = true;
    labEnds.wet?.classList.add('is-on');
    labEnds.freezer?.classList.remove('is-on');
    if (labState) labState.textContent = 'Wet lab selected';
    setStep(1);
  });

  /* ---- accordion ---- */
  const acc = document.querySelector('[data-acc]');
  if (acc) {
    const items = [...acc.querySelectorAll('.acc__item')];
    const setOpen = (item, open) => {
      const btn = item.querySelector('.acc__btn');
      const panel = item.querySelector('.acc__panel');
      btn.setAttribute('aria-expanded', String(open));
      panel.style.height = open ? `${panel.scrollHeight}px` : '0px';
    };
    items.forEach((item) => {
      const btn = item.querySelector('.acc__btn');
      setOpen(item, btn.getAttribute('aria-expanded') === 'true');
      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        items.forEach((other) => setOpen(other, false));
        setOpen(item, !isOpen);
      });
    });
    const openPanel = acc.querySelector('.acc__panel[style]:not([style*="height: 0px"])');
    window.addEventListener('resize', () => {
      items.forEach((item) => {
        const btn = item.querySelector('.acc__btn');
        if (btn.getAttribute('aria-expanded') === 'true') setOpen(item, true);
      });
    });
  }

  /* ---- boot ---- */
  labEnds.wet?.classList.add('is-on');
  summary();
})();

/* Valen Robotics — deploy: a three-step specification with per-step
   validation, live review, toggle switches, a confirmation reference and a
   five-item conditions accordion. */

(() => {
  const { toast, clamp } = window.Valen;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const form = $('[data-form]');
  if (!form) return;

  const panels = $$('[data-panel]');
  const stepBtns = $$('[data-step-btn]');
  const prog = $('[data-prog]');
  const wrap = $('[data-form-wrap]');
  const confirm = $('[data-confirm]');
  const live = $('[data-form-live]');
  const state = { step: 1, mount: 'Floor', payload: 45, switches: { Scanner: true, Fieldbus: true } };

  /* -------------------------------------------------------- helpers */
  const fieldOf = (name) => $(`[data-field="${name}"]`);

  function setBad(name, bad) {
    const f = fieldOf(name);
    if (f) f.classList.toggle('is-bad', bad);
  }
  function setOk(name, ok) {
    const f = fieldOf(name);
    if (f) f.classList.toggle('is-ok', ok);
  }
  function val(sel) {
    const el = $(sel);
    return el ? el.value.trim() : '';
  }

  /* --------------------------------------------------------- review */
  const rv = {
    model: $('[data-rv-model]'),
    company: $('[data-rv-company]'),
    mount: $('[data-rv-mount]'),
    area: $('[data-rv-area]'),
    payload: $('[data-rv-payload]'),
    cycle: $('[data-rv-cycle]'),
    shifts: $('[data-rv-shifts]'),
    options: $('[data-rv-options]'),
    contact: $('[data-rv-contact]')
  };

  function modelFor(payload) {
    if (payload > 90) return 'V6-120';
    if (payload > 60) return 'V6-90';
    return 'V6-60';
  }

  function syncReview() {
    const payload = state.payload;
    rv.model.textContent = modelFor(payload);
    rv.company.textContent = val('#f-company') || '—';
    rv.mount.textContent = state.mount;
    rv.area.textContent = val('#f-area') ? `${val('#f-area')} m²` : '—';
    rv.payload.textContent = `${payload} kg`;
    rv.cycle.textContent = val('#f-cycle') ? `${val('#f-cycle')} s` : '—';
    rv.shifts.textContent = val('#f-shifts') || '2';
    const opts = ['Scanner', 'Vision', 'Fieldbus', 'Lights-out'].filter((k) => state.switches[k]);
    rv.options.textContent = opts.length ? opts.join(' · ') : 'None';
    const name = val('#f-name');
    const email = val('#f-email');
    rv.contact.textContent = name ? (email ? `${name} · ${email}` : name) : (email || '—');
  }

  /* ---------------------------------------------------------- steps */
  function paintSteps() {
    panels.forEach((p) => { p.hidden = Number(p.dataset.panel) !== state.step; });
    stepBtns.forEach((b) => {
      const n = Number(b.dataset.stepBtn);
      b.setAttribute('aria-current', n === state.step ? 'step' : 'false');
      b.classList.toggle('is-done', n < state.step);
    });
    prog.style.width = `${(state.step / 3) * 100}%`;
    if (live) live.textContent = state.step === 3 ? 'Ready to send. Nothing leaves this page until you press send.' : '';
  }

  function go(step) {
    state.step = clamp(step, 1, 3);
    paintSteps();
    const panel = $(`[data-panel="${state.step}"]`);
    if (panel) {
      const y = panel.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: window.Valen.reduceMotion.matches ? 'auto' : 'smooth' });
    }
    syncReview();
  }

  /* ------------------------------------------------------ validation */
  function validate(step) {
    let ok = true;
    let first = null;
    const mark = (name, good, focusEl) => {
      setBad(name, !good);
      setOk(name, good);
      if (!good) { ok = false; if (!first) first = focusEl; }
    };

    if (step === 1) {
      mark('company', val('#f-company').length >= 2, $('#f-company'));
      mark('industry', val('#f-industry') !== '', $('#f-industry'));
      const area = Number(val('#f-area'));
      mark('area', Number.isFinite(area) && area >= 4 && area <= 500, $('#f-area'));
      mark('site', val('#f-site').length >= 2, $('#f-site'));
    }

    if (step === 2) {
      const cycle = Number(val('#f-cycle'));
      mark('cycle', Number.isFinite(cycle) && cycle >= 4 && cycle <= 600, $('#f-cycle'));
      mark('shifts', val('#f-shifts') !== '', $('#f-shifts'));
      mark('env', val('#f-env') !== '', $('#f-env'));
    }

    if (step === 3) {
      mark('name', val('#f-name').length >= 2, $('#f-name'));
      const email = val('#f-email');
      mark('email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), $('#f-email'));
      const phone = val('#f-phone');
      mark('phone', phone === '' || /^[+0-9()\s.-]{6,}$/.test(phone), $('#f-phone'));
      mark('when', val('#f-when') !== '', $('#f-when'));
      const consent = $('[data-consent]');
      mark('consent', !!(consent && consent.checked), consent);
    }

    if (!ok && first) {
      first.focus({ preventScroll: false });
      if (live) live.textContent = 'One field needs attention before this step can go on.';
    }
    return ok;
  }

  /* --------------------------------------------------------- events */
  $$('[data-next]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!validate(state.step)) return;
      go(state.step + 1);
    });
  });

  $$('[data-back]').forEach((btn) => {
    btn.addEventListener('click', () => go(state.step - 1));
  });

  stepBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const target = Number(b.dataset.stepBtn);
      if (target < state.step) { go(target); return; }
      if (target === state.step) return;
      /* forward: validate the current step first */
      if (!validate(state.step)) return;
      go(target);
    });
  });

  /* mount chips */
  const mountChips = $$('[data-mount]');
  mountChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      mountChips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      state.mount = chip.dataset.mount;
      syncReview();
    });
  });

  /* payload slider */
  const payloadInput = $('[data-payload]');
  const payloadOut = $('[data-out-payload]');
  if (payloadInput) {
    const paintPayload = () => {
      const v = Number(payloadInput.value);
      state.payload = v;
      payloadOut.textContent = `${v} kg`;
      const p = ((v - 5) / (120 - 5)) * 100;
      payloadInput.style.setProperty('--p', `${p}%`);
      syncReview();
    };
    payloadInput.addEventListener('input', paintPayload);
    paintPayload();
  }

  /* switches */
  $$('[data-switch]').forEach((sw) => {
    sw.addEventListener('click', () => {
      const on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      state.switches[sw.dataset.switch] = on;
      syncReview();
    });
  });

  /* clearing errors as the user types */
  $$('.input, .select, .textarea').forEach((el) => {
    el.addEventListener('input', () => {
      const field = el.closest('.field');
      if (field) field.classList.remove('is-bad');
      syncReview();
    });
    el.addEventListener('change', syncReview);
  });
  $('[data-consent]')?.addEventListener('change', () => {
    const field = $('[data-field="consent"]');
    if (field) field.classList.remove('is-bad');
  });

  /* ----------------------------------------------------------- submit */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    for (let s = state.step; s <= 3; s++) {
      if (!validate(s)) { if (s !== state.step) go(s); return; }
    }
    const now = new Date();
    const ref = `VLR-${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}-${String(Math.floor(1000 + Math.random() * 8999))}`;
    $('[data-ref]').textContent = ref;
    const name = val('#f-name').split(' ')[0] || 'there';
    $('[data-confirm-text]').textContent = `${name}, the specification for ${val('#f-company')} goes to the application desk this afternoon. You get a reach plot, a price and a lead time within four working days, from a named engineer.`;
    wrap.hidden = true;
    confirm.hidden = false;
    prog.style.width = '100%';
    stepBtns.forEach((b) => { b.classList.add('is-done'); b.setAttribute('aria-current', 'false'); });
    confirm.scrollIntoView({ block: 'center', behavior: window.Valen.reduceMotion.matches ? 'auto' : 'smooth' });
    toast({
      title: 'Specification logged',
      body: `Reference ${ref}. The application desk replies within four working days.`,
      code: 'APPLICATION · MÖLNDAL',
      tone: 'cyan',
      timeout: 7000
    });
  });

  $('[data-copy-ref]')?.addEventListener('click', async () => {
    const ref = $('[data-ref]').textContent;
    const ok = await window.Valen.copyText(ref);
    toast({ title: ok ? 'Reference copied' : 'Copy blocked', body: ok ? 'Quote it in any email to the desk.' : ref, code: ref, tone: ok ? 'cyan' : 'amber' });
  });

  $('[data-restart]')?.addEventListener('click', () => {
    form.reset();
    state.step = 1;
    state.mount = 'Floor';
    state.payload = 45;
    state.switches = { Scanner: true, Fieldbus: true };
    mountChips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.mount === 'Floor')));
    $$('[data-switch]').forEach((sw) => {
      sw.setAttribute('aria-checked', String(!!state.switches[sw.dataset.switch]));
    });
    if (payloadInput) {
      payloadInput.value = '45';
      payloadInput.dispatchEvent(new Event('input'));
    }
    $$('.field').forEach((f) => f.classList.remove('is-bad', 'is-ok'));
    wrap.hidden = false;
    confirm.hidden = true;
    go(1);
    toast({ title: 'Fresh specification', body: 'Step one is ready. The previous reference stays on file.', code: 'VLR · NEW', tone: 'mist' });
  });

  /* -------------------------------------------------------- accordion */
  const accBtns = $$('[data-acc-btn]');
  function closeAcc(btn) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', 'false');
    if (panel) panel.style.maxHeight = '0px';
  }
  function openAcc(btn) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', 'true');
    if (panel) panel.style.maxHeight = `${panel.scrollHeight + 8}px`;
  }
  accBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      if (open) closeAcc(btn);
      else {
        accBtns.forEach((b) => { if (b !== btn) closeAcc(b); });
        openAcc(btn);
      }
    });
    if (btn.getAttribute('aria-expanded') === 'true') openAcc(btn);
    else closeAcc(btn);
  });
  window.addEventListener('resize', () => {
    accBtns.forEach((b) => {
      if (b.getAttribute('aria-expanded') === 'true') openAcc(b);
    });
  });

  /* ------------------------------------------------------------ boot */
  paintSteps();
  syncReview();
})();

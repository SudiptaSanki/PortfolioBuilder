/* Meridian Hydrofoil — sea trial: three-step booking, validation,
   switches, accordion and the confirmation panel. */

(function () {
  const { $, $$, toast } = window.Meridian;
  const form = $('[data-form]');
  if (!form) return;

  const state = { step: 1, max: 3 };
  const marks = $$('[data-step-mark]');
  const panels = $$('[data-step-panel], .step-panel');
  const fill = $('[data-step-fill]');
  const backBtn = $('[data-back]');
  const nextBtn = $('[data-next]');
  const submitBtn = $('[data-submit]');
  const statusEl = $('[data-form-status]');
  const review = $('[data-review]');
  const done = $('[data-done]');

  /* ------------------------------------------------------------ helpers -- */
  const today = new Date();
  const iso = (d) => d.toISOString().slice(0, 10);
  const dateEl = $('#trial-date');
  if (dateEl) {
    dateEl.min = iso(today);
    const max = new Date(today.getTime() + 120 * 864e5);
    dateEl.max = iso(max);
  }

  function setError(name, message) {
    const slot = $(`[data-err="${name}"]`);
    const input = form.querySelector(`[name="${name}"], [data-req="${name}"]`);
    if (slot) slot.textContent = message || '';
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }

  function clearErrors() {
    $$('[data-err]').forEach((el) => { el.textContent = ''; });
    $$('[data-req]').forEach((el) => el.removeAttribute('aria-invalid'));
  }

  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim());

  function validate(step) {
    clearErrors();
    const bad = [];
    if (step === 1) {
      const date = $('[data-req="date"]');
      const win = $('[data-req="window"]');
      if (!date.value) { setError('date', 'Pick a date for the trial.'); bad.push(date); }
      else {
        const d = new Date(date.value + 'T00:00:00');
        const min = new Date(iso(today) + 'T00:00:00');
        const max = new Date(iso(new Date(today.getTime() + 120 * 864e5)) + 'T00:00:00');
        if (d < min) { setError('date', 'That date has passed. The next window is 18 Dec.'); bad.push(date); }
        else if (d > max) { setError('date', 'We only book 120 days ahead.'); bad.push(date); }
      }
      if (!win.value) { setError('window', 'Choose a departure window.'); bad.push(win); }
      return bad;
    }
    if (step === 2) {
      const name = $('[data-req="name"]');
      const mail = $('[data-req="email"]');
      const weight = $('[data-req="weight"]');
      const exp = $('[data-req="experience"]');
      if (name.value.trim().length < 2) { setError('name', 'We need a name for the manifest.'); bad.push(name); }
      if (!emailOk(mail.value)) { setError('email', 'That email does not look complete.'); bad.push(mail); }
      const w = Number(weight.value);
      if (!weight.value || !Number.isFinite(w) || w < 45 || w > 130) {
        setError('weight', 'Between 45 and 130 kg, crew total.'); bad.push(weight);
      }
      if (!exp.value) { setError('experience', 'Pick the closest match.'); bad.push(exp); }
      return bad;
    }
    const consent = $('[data-req="consent"]');
    if (!consent.checked) {
      setError('consent', 'Please accept the trial conditions to continue.');
      bad.push(consent);
    }
    return bad;
  }

  /* ------------------------------------------------------------- steps --- */
  function paintStep(focus = true) {
    marks.forEach((m) => {
      const n = Number(m.dataset.stepMark);
      m.classList.toggle('is-on', n === state.step);
      m.classList.toggle('is-done', n < state.step);
      m.querySelector('.step-dot b').textContent = n < state.step ? '✓' : String(n);
    });
    if (fill) fill.style.width = ((state.step - 1) / (state.max - 1)) * 100 + '%';
    panels.forEach((p) => {
      const n = Number(p.dataset.step);
      p.hidden = n !== state.step;
    });
    if (backBtn) backBtn.hidden = state.step === 1;
    if (nextBtn) nextBtn.hidden = state.step === state.max;
    if (submitBtn) submitBtn.hidden = state.step !== state.max;
    if (statusEl) statusEl.textContent = `Step ${state.step} of ${state.max}`;
    if (!focus) return;
    const panel = panels.find((p) => Number(p.dataset.step) === state.step);
    const h = panel?.querySelector('h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  function go(n) {
    state.step = Math.min(state.max, Math.max(1, n));
    if (state.step === state.max) buildReview();
    paintStep();
  }

  nextBtn?.addEventListener('click', () => {
    const bad = validate(state.step);
    if (bad.length) {
      bad[0].focus();
      if (statusEl) statusEl.textContent = `${bad.length} field${bad.length > 1 ? 's' : ''} need attention`;
      return;
    }
    go(state.step + 1);
  });

  backBtn?.addEventListener('click', () => { clearErrors(); go(state.step - 1); });

  /* live clean-up of the message under a field once it is valid */
  $$('[data-req]').forEach((el) => {
    el.addEventListener('input', () => {
      const name = el.getAttribute('data-req') || el.name;
      if (name === 'consent') return;
      if (el.getAttribute('aria-invalid') === 'true') {
        const check = validate(state.step);
        if (!check.length) clearErrors();
      }
    });
  });

  /* -------------------------------------------------------------- review -- */
  const labelOf = (sel) => {
    const el = $(sel);
    if (!el) return '—';
    if (el.tagName === 'SELECT') return el.options[el.selectedIndex]?.textContent || '—';
    return el.value || '—';
  };

  function buildReview() {
    const hull = form.querySelector('input[name="hull"]:checked')?.value || 'M42-03';
    const dateVal = $('#trial-date')?.value || '';
    const dateText = dateVal
      ? new Date(dateVal + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
      : '—';
    const toggles = $$('.switch', form).map((s) => `${s.closest('.toggle-row').querySelector('b').textContent}: ${s.getAttribute('aria-checked') === 'true' ? 'on' : 'off'}`);
    const rows = [
      ['Hull', hull],
      ['Date', dateText],
      ['Window', labelOf('#trial-window')],
      ['Berth', labelOf('#trial-berth')],
      ['Name', labelOf('#trial-name')],
      ['Email', labelOf('#trial-email')],
      ['Crew weight', (labelOf('#trial-weight') || '—') + ' kg'],
      ['Experience', labelOf('#trial-experience')],
      ['Settings', toggles.join(' · ')],
    ];
    review.innerHTML = rows.map(([k, v]) => `<div class="rev-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  }

  /* --------------------------------------------------------------- submit -- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = validate(3);
    if (bad.length) { bad[0].focus(); return; }

    const dateVal = $('#trial-date').value;
    const dateText = new Date(dateVal + 'T00:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const win = $('#trial-window');
    const winText = win.options[win.selectedIndex].textContent.split(' · ')[0];
    const hull = form.querySelector('input[name="hull"]:checked').value;
    const ref = 'M42-TR-' + String(400 + Math.floor(Math.random() * 199));

    $('[data-done-window]').textContent = `${dateText} · ${winText}`;
    $('[data-done-hull]').textContent = hull;
    $('[data-done-code]').textContent = `REF ${ref}`;

    form.hidden = true;
    const stepper = $('[data-stepper]');
    if (stepper) stepper.hidden = true;
    done.hidden = false;
    done.setAttribute('tabindex', '-1');
    done.focus({ preventScroll: true });
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });

    toast({
      title: 'Window requested',
      body: `${hull} · ${dateText} · ${winText}. The yard confirms within one working day.`,
      code: ref,
      tone: 'teal',
      timeout: 7000,
    });
  });

  $('[data-done-again]')?.addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    const stepper = $('[data-stepper]');
    if (stepper) stepper.hidden = false;
    clearErrors();
    state.step = 1;
    paintStep();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ------------------------------------------------------------ switches -- */
  $$('.switch').forEach((sw) => {
    sw.addEventListener('click', () => {
      const on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      sw.classList.toggle('is-on', on);
    });
  });

  /* night window implies the night lights */
  $('#trial-window')?.addEventListener('change', (e) => {
    const night = $('.switch[data-toggle="night"]');
    if (!night) return;
    const on = e.target.value === '18:40';
    night.setAttribute('aria-checked', String(on));
    night.classList.toggle('is-on', on);
  });

  /* ------------------------------------------------------------ accordion -- */
  $$('.acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!open));
      if (panel) {
        panel.hidden = open;
        panel.classList.toggle('is-open', !open);
      }
      btn.closest('.acc-item').classList.toggle('is-open', !open);
    });
  });

  paintStep(false);
})();

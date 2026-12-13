/* Cinder Press — order page: stepper, quote estimate, validation, accordion */

(function () {
  const CP = window.CP;
  if (!CP) return;

  const form = document.querySelector('[data-stepper]');
  if (!form) return;

  const tabs = Array.from(form.querySelectorAll('[data-step-tab]'));
  const panels = Array.from(form.querySelectorAll('[data-step-panel]'));
  const confirmPanel = form.querySelector('[data-confirm-panel]');
  let step = 1;
  let maxReached = 1;

  /* ---------- step navigation ---------- */
  function show(n, opts) {
    step = n;
    if (n > maxReached) maxReached = n;
    panels.forEach((p) => {
      p.dataset.open = Number(p.dataset.stepPanel) === n ? 'true' : 'false';
    });
    tabs.forEach((t) => {
      const i = Number(t.dataset.stepTab);
      t.dataset.state = i === n ? 'active' : i < n ? 'done' : 'idle';
      t.setAttribute('aria-selected', i === n ? 'true' : 'false');
      t.tabIndex = i === n ? 0 : -1;
    });
    if (opts && opts.focus) {
      const panel = panels.find((p) => Number(p.dataset.stepPanel) === n);
      const head = panel && panel.querySelector('h2');
      if (head) {
        head.setAttribute('tabindex', '-1');
        head.focus({ preventScroll: true });
      }
      const top = form.getBoundingClientRect().top + window.scrollY - 120;
      if (window.scrollY > top + 40) window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  form.querySelectorAll('[data-next]').forEach((b) => {
    b.addEventListener('click', () => {
      if (!validateStep(step)) return;
      if (step < 4) show(step + 1, { focus: true });
    });
  });
  form.querySelectorAll('[data-back]').forEach((b) => {
    b.addEventListener('click', () => {
      if (step > 1) show(step - 1, { focus: true });
    });
  });
  tabs.forEach((t) => {
    t.addEventListener('click', () => {
      const target = Number(t.dataset.stepTab);
      if (target <= maxReached) show(target, { focus: true });
      else CP.toast('Finish this step first. The drum does not skip passes either.');
    });
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const i = Number(t.dataset.stepTab);
      const next = e.key === 'ArrowRight' ? Math.min(4, i + 1) : Math.max(1, i - 1);
      if (next <= maxReached) {
        show(next);
        tabs[next - 1].focus();
      }
    });
  });

  /* ---------- options ---------- */
  const qty = form.querySelector('[data-qty]');
  const sheet = form.querySelector('[data-sheet]');
  const paper = form.querySelector('[data-paper]');
  const paperHint = form.querySelector('[data-paper-hint]');
  const colourSwitch = form.querySelector('[data-colour-switch]');
  const colourLabel = form.querySelector('[data-colour-label]');
  const colourHint = form.querySelector('[data-colour-hint]');
  const inknote = form.querySelector('[data-inknote]');
  const brief = form.querySelector('[data-brief]');
  const file = form.querySelector('[data-file]');
  const name = form.querySelector('[data-name]');
  const email = form.querySelector('[data-email]');
  const deadline = form.querySelector('[data-deadline]');

  let runBand = 'short';
  let artKind = 'ready';
  let fourColour = false;

  if (paper) {
    paper.innerHTML = CP.PAPERS.map((p, i) => `<option value="${i}" ${i === 0 ? 'selected' : ''}>${p.name} ${p.gsm} gsm</option>`).join('');
  }

  document.querySelectorAll('[data-run]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-run]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      runBand = b.dataset.run;
      const map = { short: 60, standard: 250, long: 800 };
      if (qty) qty.value = map[runBand];
      recalc();
      if (runBand === 'long') CP.toast('Long runs over 800 need the second drum cleared a day ahead.');
    });
  });

  document.querySelectorAll('[data-art]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-art]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      artKind = b.dataset.art;
      recalc();
    });
  });

  if (colourSwitch) {
    colourSwitch.addEventListener('click', () => {
      fourColour = colourSwitch.getAttribute('aria-checked') !== 'true';
      colourSwitch.setAttribute('aria-checked', fourColour ? 'true' : 'false');
      if (colourLabel) colourLabel.textContent = fourColour ? 'Four colours' : 'Two colours';
      if (colourHint) colourHint.textContent = fourColour
        ? 'Four passes, three days drying. Two extra screens are cut and registered by hand.'
        : 'Two passes, two days drying. Add £24 and a day for four colours.';
      recalc();
      CP.toast(fourColour ? 'Four colours. That is two more screens and a longer wait on the rack.' : 'Back to two colours.');
    });
  }

  [qty, sheet, paper].forEach((el) => el && el.addEventListener('input', recalc));
  if (paper) paper.addEventListener('change', recalc);

  /* ---------- estimate ---------- */
  const q = {
    sheets: document.querySelector('[data-q-sheets]'),
    size: document.querySelector('[data-q-size]'),
    paper: document.querySelector('[data-q-paper]'),
    inks: document.querySelector('[data-q-inks]'),
    art: document.querySelector('[data-q-art]'),
    setup: document.querySelector('[data-q-setup]'),
    turn: document.querySelector('[data-q-turn]'),
    total: document.querySelector('[data-q-total]')
  };

  const SIZE_LABEL = { a5: 'A5', a4: 'A4', a3: 'A3', sra2: 'SRA2' };
  const SIZE_MULT = { a5: 0.78, a4: 1, a3: 1.5, sra2: 2.6 };
  const PAPER_MULT = [1, 1.26, 1.12, 1.36, 0.92];
  const ART_LABEL = { ready: 'Ready to print', separate: 'Separate it (+£18)', design: 'Draw it (from £120)' };
  const ART_COST = { ready: 0, separate: 18, design: 120 };

  function estimate() {
    const n = Math.max(20, Math.min(2000, Number(qty && qty.value) || 100));
    const sizeKey = sheet ? sheet.value : 'a4';
    const paperIdx = paper ? Number(paper.value) : 0;
    const rate = n <= 100 ? 0.30 : n <= 500 ? 0.22 : 0.15;
    const setup = 45 + (fourColour ? 24 : 0);
    const perSheet = rate * (SIZE_MULT[sizeKey] || 1) * (PAPER_MULT[paperIdx] || 1) * (fourColour ? 1.55 : 1);
    const art = ART_COST[artKind] || 0;
    const total = Math.round((setup + n * perSheet + art) / 1) ;
    const days = (fourColour || n > 500 ? 10 : 7) + (artKind === 'design' ? 2 : 0);
    return { n, sizeKey, paperIdx, setup, art, total, days };
  }

  function money(v) {
    return '£' + v.toLocaleString('en-GB');
  }

  function recalc() {
    const e = estimate();
    if (q.sheets) q.sheets.textContent = e.n;
    if (q.size) q.size.textContent = SIZE_LABEL[e.sizeKey] || 'A4';
    if (q.paper) q.paper.textContent = `${CP.PAPERS[e.paperIdx].name} ${CP.PAPERS[e.paperIdx].gsm}`;
    if (q.inks) q.inks.textContent = fourColour ? 'Four colours' : 'Two colours';
    if (q.art) q.art.textContent = ART_LABEL[artKind];
    if (q.setup) q.setup.textContent = money(e.setup);
    if (q.turn) q.turn.textContent = `${e.days} working days`;
    if (q.total) q.total.textContent = money(e.total);
    if (paperHint) paperHint.textContent = CP.PAPERS[e.paperIdx].note;
  }

  /* ---------- validation ---------- */
  const errFor = (key) => form.querySelector(`[data-err="${key}"]`);
  const setErr = (key, msg) => {
    const el = errFor(key);
    if (el) el.textContent = msg || '';
    const input = form.querySelector(`[data-${key}]`) || (key === 'brief' ? brief : null);
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  function checkQty() {
    const n = Number(qty.value);
    if (!qty.value || Number.isNaN(n)) return 'How many sheets? Any number from 20 to 2,000.';
    if (n < 20) return '20 sheets is the minimum. Under that the set-up costs more than the print.';
    if (n > 2000) return 'Over 2,000 sheets goes to the offset press across the yard. Ask us first.';
    return '';
  }

  function checkFile() {
    if (!file.value.trim()) return '';
    try {
      const u = new URL(file.value.trim());
      if (!/^https?:$/.test(u.protocol)) return 'A link that starts with http or https, please.';
    } catch (e) {
      return 'That does not look like a link. You can also send the file after we reply.';
    }
    return '';
  }

  function checkBrief() {
    if (!brief.value.trim()) return 'Tell us what the print is for, even in a few words.';
    if (brief.value.trim().length < 10) return 'A few more words than that. What is it, and who is it for?';
    return '';
  }

  function checkName() {
    if (!name.value.trim()) return 'A name, so we know who to reply to.';
    if (name.value.trim().length < 2) return 'That looks a little short.';
    return '';
  }

  function checkEmail() {
    const v = email.value.trim();
    if (!v) return 'We need an email to send the proof to.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Check the email: it is missing something, or has a stray space.';
    return '';
  }

  function checkDeadline() {
    if (!deadline.value) return '';
    const d = new Date(deadline.value + 'T12:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (d < today) return 'That date has gone. Pick one ahead of today, or leave it blank.';
    return '';
  }

  function validateStep(n) {
    let ok = true;
    if (n === 1) {
      const m = checkQty();
      setErr('qty', m);
      if (m) ok = false;
    }
    if (n === 3) {
      const a = checkFile(), b = checkBrief();
      setErr('file', a);
      setErr('brief', b);
      if (a || b) ok = false;
    }
    if (n === 4) {
      const a = checkName(), b = checkEmail(), c = checkDeadline();
      setErr('name', a);
      setErr('email', b);
      setErr('deadline', c);
      if (a || b || c) ok = false;
    }
    if (!ok) {
      const firstBad = form.querySelector('[aria-invalid="true"]');
      if (firstBad) firstBad.focus();
    }
    return ok;
  }

  if (qty) qty.addEventListener('blur', () => setErr('qty', checkQty()));
  if (brief) brief.addEventListener('blur', () => setErr('brief', checkBrief()));
  if (file) file.addEventListener('blur', () => setErr('file', checkFile()));
  if (name) name.addEventListener('blur', () => setErr('name', checkName()));
  if (email) email.addEventListener('blur', () => setErr('email', checkEmail()));
  if (deadline) deadline.addEventListener('blur', () => setErr('deadline', checkDeadline()));

  [qty, brief, file, name, email, deadline].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') {
        const key = el.dataset.qty ? 'qty' : el.dataset.brief ? 'brief' : el.dataset.file ? 'file' : el.dataset.name ? 'name' : el.dataset.email ? 'email' : 'deadline';
        const checks = { qty: checkQty, brief: checkBrief, file: checkFile, name: checkName, email: checkEmail, deadline: checkDeadline };
        setErr(key, checks[key]());
      }
      if (el === qty || el === sheet || el === paper) recalc();
    });
  });

  function summary() {
    const e = estimate();
    return [
      `Cinder Press print enquiry${confirmRef.textContent ? ' ' + confirmRef.textContent : ''}`,
      `Sheets: ${e.n} × ${SIZE_LABEL[e.sizeKey]}`,
      `Paper: ${CP.PAPERS[e.paperIdx].name} ${CP.PAPERS[e.paperIdx].gsm} gsm`,
      `Inks: ${fourColour ? 'four colours' : 'two colours'}${inknote.value ? ' — ' + inknote.value : ''}`,
      `Artwork: ${ART_LABEL[artKind]}${file.value ? ' — ' + file.value : ''}`,
      `For: ${brief.value}`,
      `Estimate: ${money(e.total)} from, ${e.days} working days`,
      `Name: ${name.value}${form.querySelector('[data-org]').value ? ' (' + form.querySelector('[data-org]').value + ')' : ''}`,
      `Email: ${email.value}`,
      deadline.value ? `Deadline: ${deadline.value}` : '',
      form.querySelector('[data-notes]').value ? `Notes: ${form.querySelector('[data-notes]').value}` : ''
    ].filter(Boolean).join('\n');
  }

  /* ---------- submit ---------- */
  const confirmRef = form.querySelector('[data-confirm-ref]');
  const confirmCopy = form.querySelector('[data-confirm-copy]');
  const confirmPanelRef = form.querySelector('[data-confirm-panel]');

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const ok = [1, 2, 3, 4].every((n) => validateStep(n));
    if (!ok) {
      const bad = [1, 2, 3, 4].find((n) => form.querySelector('[data-err]') && false) || null;
      /* jump to the first step with an error */
      const order = [
        { n: 1, m: checkQty() },
        { n: 3, m: checkFile() || checkBrief() },
        { n: 4, m: checkName() || checkEmail() || checkDeadline() }
      ];
      const first = order.find((o) => o.m);
      if (first) show(first.n, { focus: true });
      CP.toast('One or two fields still need you.');
      return;
    }

    const ref = 'CP-' + String(Date.now()).slice(-4).padStart(4, '0');
    confirmRef.textContent = 'REF ' + ref;
    const e = estimate();
    confirmCopy.textContent = `Saved in this browser only: ${e.n} sheets, ${fourColour ? 'four' : 'two'} colours, estimate from ${money(e.total)}. Nothing has been sent, so copy it into an email or send it from your own inbox to reach the studio.`;

    try {
      const saved = JSON.parse(localStorage.getItem('cinder.enquiries') || '[]');
      saved.push({ ref, at: new Date().toISOString(), qty: e.n, total: e.total, colours: fourColour ? 4 : 2, email: email.value.trim(), brief: brief.value.trim() });
      localStorage.setItem('cinder.enquiries', JSON.stringify(saved.slice(-20)));
    } catch (err) { /* private mode, nothing breaks */ }

    panels.forEach((p) => (p.dataset.open = 'false'));
    if (confirmPanelRef) confirmPanelRef.hidden = false;
    tabs.forEach((t) => { t.dataset.state = 'done'; t.setAttribute('aria-selected', 'false'); });
    CP.toast('Enquiry saved. Copy it out to send it.');

    const copyBtn = document.createElement('button');
    copyBtn.className = 'btn btn--ghost btn--sm';
    copyBtn.type = 'button';
    copyBtn.textContent = 'Copy the enquiry';
    copyBtn.addEventListener('click', () => CP.copy(summary(), 'Enquiry copied. Paste it into an email.'));
    const holder = confirmPanelRef.querySelector('div[style]');
    if (holder && !holder.dataset.hasCopy) {
      holder.dataset.hasCopy = '1';
      holder.prepend(copyBtn);
    }
    window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' });
  });

  form.querySelector('[data-new-quote]').addEventListener('click', () => {
    if (confirmPanelRef) confirmPanelRef.hidden = true;
    maxReached = 1;
    [name, email, brief, file, inknote].forEach((el) => el && (el.value = ''));
    form.querySelector('[data-org]').value = '';
    form.querySelector('[data-notes]').value = '';
    deadline.value = '';
    fourColour = false;
    if (colourSwitch) colourSwitch.setAttribute('aria-checked', 'false');
    if (colourLabel) colourLabel.textContent = 'Two colours';
    show(1, { focus: true });
    recalc();
    CP.toast('Clean sheet. Start again when you are ready.');
  });

  /* ---------- accordion ---------- */
  const accItems = document.querySelectorAll('[data-accordion] .acc-item');
  accItems.forEach((item) => {
    const btn = item.querySelector('.acc-btn');
    const panel = item.querySelector('.acc-panel');
    if (!btn || !panel) return;
    const set = (open) => {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.dataset.open = open ? 'true' : 'false';
      panel.style.height = open ? panel.scrollHeight + 'px' : '0px';
    };
    if (panel.dataset.open === 'true') {
      btn.setAttribute('aria-expanded', 'true');
      panel.style.height = 'auto';
    } else {
      panel.style.height = '0px';
    }
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      set(open);
      if (open) {
        setTimeout(() => { if (btn.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto'; }, 300);
      }
    });
    window.addEventListener('resize', () => {
      if (btn.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto';
    });
  });

  /* deep link to licence, on arrival and on later hash change */
  function openLicence() {
    if (location.hash !== '#licence') return;
    const item = document.getElementById('licence');
    const btn = item && item.querySelector('.acc-btn');
    if (btn && btn.getAttribute('aria-expanded') !== 'true') setTimeout(() => btn.click(), 300);
  }
  openLicence();
  window.addEventListener('hashchange', openLicence);

  recalc();
  show(1);
})();

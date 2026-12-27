/* Komorebi — visit: map, accordion, pre-order modal with pickup validation */
(() => {
  const modal = document.querySelector('[data-modal]');
  const openers = document.querySelectorAll('[data-open-preorder]');
  const form = document.querySelector('[data-po-form]');
  const loafSel = document.getElementById('po-loaf');
  const qtyInput = document.getElementById('po-qty');
  const dateInput = document.getElementById('po-date');
  const winSel = document.getElementById('po-window');
  const nameInput = document.getElementById('po-name');
  const contactInput = document.getElementById('po-contact');
  const totalEl = document.querySelector('[data-po-total]');
  const errorEl = document.querySelector('[data-po-error]');
  const formWrap = document.querySelector('[data-form-wrap]');
  const confirmWrap = document.querySelector('[data-confirm]');

  /* ---------- dates ---------- */
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const noon = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  if (dateInput) {
    dateInput.min = iso(addDays(today, 1));
    dateInput.max = iso(addDays(today, 21));
  }

  const WINDOWS = [
    { v: '07:00–09:00', from: 7, to: 9 },
    { v: '09:00–11:00', from: 9, to: 11 },
    { v: '11:00–13:00', from: 11, to: 13 },
    { v: '13:00–15:00', from: 13, to: 15 },
    { v: '15:00–16:00', from: 15, to: 16 }
  ];

  // returns {ok, msg} and the day's opening window
  const dayInfo = (str) => {
    if (!str) return { ok: false, msg: 'Choose a pickup day.' };
    const d = noon(str);
    if (Number.isNaN(d.getTime())) return { ok: false, msg: 'That date did not read properly.' };
    if (d < addDays(today, 1)) return { ok: false, msg: 'Reservations close at 18:00 the day before — pick tomorrow or later.' };
    if (d > addDays(today, 21)) return { ok: false, msg: 'We only take reservations three weeks ahead.' };
    const g = d.getDay();
    if (g === 1 || g === 2) return { ok: false, msg: `${dayName[g]}s are closed — the stones get dressed. Try Wednesday to Sunday.` };
    const close = g === 6 ? 16 : g === 0 ? 13 : 15;
    const open = g === 0 ? 8 : 7;
    return { ok: true, open, close, day: g, label: d };
  };

  const syncWindows = () => {
    const info = dayInfo(dateInput.value);
    if (!loafSel || !winSel) return info;
    const prev = winSel.value;
    winSel.innerHTML = '';
    WINDOWS.forEach(w => {
      const fits = !info.ok ? true : (w.from >= info.open && w.to <= info.close);
      const o = document.createElement('option');
      o.value = w.v;
      o.textContent = w.v + (fits ? '' : ' · closed');
      o.disabled = !fits;
      winSel.appendChild(o);
    });
    const firstOk = [...winSel.options].find(o => !o.disabled);
    winSel.value = [...winSel.options].some(o => o.value === prev && !o.disabled) ? prev : (firstOk ? firstOk.value : '');
    return info;
  };

  /* ---------- totals ---------- */
  const unit = () => {
    const o = loafSel.options[loafSel.selectedIndex];
    return parseFloat(o.dataset.price || '0');
  };
  const total = () => (unit() * Math.max(1, Math.min(6, Number(qtyInput.value) || 1)));
  const money = (n) => '£' + n.toFixed(2);
  const syncTotal = () => { if (totalEl) totalEl.textContent = money(total()); };

  loafSel && loafSel.addEventListener('change', syncTotal);
  qtyInput && qtyInput.addEventListener('input', () => {
    let v = Math.round(Number(qtyInput.value) || 1);
    if (v < 1) v = 1; if (v > 6) v = 6;
    qtyInput.value = v;
    syncTotal();
  });
  document.querySelectorAll('[data-qty]').forEach(b => b.addEventListener('click', () => {
    let v = (Math.round(Number(qtyInput.value) || 1)) + Number(b.dataset.qty);
    v = Math.max(1, Math.min(6, v));
    qtyInput.value = v;
    syncTotal();
  }));
  dateInput && dateInput.addEventListener('change', () => {
    const info = syncWindows();
    const err = document.querySelector('[data-err-for="date"]');
    const hint = document.querySelector('[data-date-hint]');
    if (!info.ok) {
      dateInput.setAttribute('aria-invalid', 'true');
      if (err) { err.textContent = info.msg; err.dataset.show = 'true'; }
    } else {
      dateInput.removeAttribute('aria-invalid');
      if (err) err.dataset.show = 'false';
      if (hint) hint.textContent = `${dayName[info.day]} · open ${String(info.open).padStart(2, '0')}:00 – ${String(info.close).padStart(2, '0')}:00`;
    }
  });

  /* ---------- show errors ---------- */
  const fieldErr = (key, msg) => {
    const err = document.querySelector(`[data-err-for="${key}"]`);
    if (err) { err.textContent = msg; err.dataset.show = msg ? 'true' : 'false'; }
    const field = { date: dateInput, name: nameInput, contact: contactInput, qty: qtyInput, window: winSel }[key];
    if (field) {
      if (msg) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
    }
  };
  const formError = (msg) => {
    if (!errorEl) return;
    errorEl.textContent = msg || '';
    errorEl.dataset.show = msg ? 'true' : 'false';
  };

  /* ---------- submit ---------- */
  const submit = (e) => {
    e.preventDefault();
    formError('');
    ['date', 'name', 'contact', 'qty', 'window'].forEach(k => fieldErr(k, ''));
    const info = dayInfo(dateInput.value);
    let bad = null;

    if (!info.ok) { fieldErr('date', info.msg); bad = bad || dateInput; }
    else {
      const chosen = WINDOWS.find(w => w.v === winSel.value);
      if (!chosen) { fieldErr('window', 'Choose a pickup window.'); bad = bad || winSel; }
      else if (chosen.from < info.open || chosen.to > info.close) {
        fieldErr('window', `${dayName[info.day]} opens ${String(info.open).padStart(2, '0')}:00 and shuts ${info.close}:00 — pick another window.`);
        bad = bad || winSel;
      }
    }
    const q = Math.round(Number(qtyInput.value) || 0);
    if (q < 1 || q > 6) { fieldErr('qty', 'Between one and six loaves.'); bad = bad || qtyInput; }
    if (nameInput.value.trim().length < 2) { fieldErr('name', 'We need a name for the bag.'); bad = bad || nameInput; }
    const contact = contactInput.value.trim();
    const looksLikeContact = /^[+()\d][\d\s()\-]{6,}$/.test(contact) || /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(contact);
    if (!looksLikeContact) { fieldErr('contact', 'A phone number or an email, please — in case the bake runs short.'); bad = bad || contactInput; }

    if (bad) {
      formError('A couple of things need a look before we can put a loaf aside.');
      bad.focus();
      return;
    }

    /* confirm */
    const d = noon(dateInput.value);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const code = `KB-${dd}${mm}-${String(q).padStart(2, '0')}${String.fromCharCode(65 + (d.getDate() + q) % 26)}`;
    const loafLabel = loafSel.options[loafSel.selectedIndex].textContent.split('·')[0].trim();
    const prettyDate = `${dayName[d.getDay()]} ${dd}/${mm}`;

    document.querySelector('[data-confirm-code]').textContent = code;
    document.querySelector('[data-c-loaf]').textContent = loafLabel;
    document.querySelector('[data-c-qty]').textContent = String(q);
    document.querySelector('[data-c-date]').textContent = prettyDate;
    document.querySelector('[data-c-window]').textContent = winSel.value;
    document.querySelector('[data-c-name]').textContent = nameInput.value.trim();
    document.querySelector('[data-c-total]').textContent = money(unit() * q);

    formWrap.hidden = true;
    confirmWrap.dataset.show = 'true';
    const closeBtn = confirmWrap.querySelector('[data-modal-close]');
    if (closeBtn) setTimeout(() => closeBtn.focus(), 120);
  };
  form && form.addEventListener('submit', submit);

  const resetForm = () => {
    if (!form) return;
    confirmWrap.dataset.show = 'false';
    formWrap.hidden = false;
    form.reset();
    qtyInput.value = '1';
    dateInput.value = '';
    dateInput.removeAttribute('aria-invalid');
    syncWindows();
    syncTotal();
    ['date', 'name', 'contact', 'qty', 'window'].forEach(k => fieldErr(k, ''));
    formError('');
  };

  /* ---------- modal ---------- */
  const openModal = (loafSlug) => {
    if (!modal) return;
    resetForm();
    if (loafSlug && [...loafSel.options].some(o => o.value === loafSlug)) {
      loafSel.value = loafSlug;
    }
    syncTotal();
    window.KomoModal && window.KomoModal.open(modal);
    setTimeout(() => {
      const f = formWrap.hidden ? confirmWrap.querySelector('button') : loafSel;
      if (f) f.focus();
    }, 200);
  };
  const closeModal = () => { window.KomoModal && window.KomoModal.close(); };

  openers.forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault();
    const fromQuery = new URLSearchParams(location.search).get('loaf');
    openModal(fromQuery);
    history.replaceState(null, '', location.pathname + location.search + '#preorder');
  }));
  document.querySelectorAll('[data-modal-close]').forEach(b => b.addEventListener('click', () => {
    closeModal();
    history.replaceState(null, '', location.pathname + location.search);
  }));
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  /* ---------- deep links ---------- */
  const preselect = new URLSearchParams(location.search).get('loaf');
  if (preselect && [...loafSel.options].some(o => o.value === preselect)) loafSel.value = preselect;
  syncTotal();
  syncWindows();
  if (location.hash === '#preorder') setTimeout(() => openModal(preselect), 320);
  window.addEventListener('hashchange', () => {
    if (location.hash === '#preorder') openModal(preselect);
  });

  /* ---------- map POIs ---------- */
  const mapFig = document.querySelector('.map-figure');
  const tip = document.querySelector('[data-map-tip]');
  if (mapFig && tip) {
    const show = (g) => {
      const r = g.getBoundingClientRect();
      const box = mapFig.getBoundingClientRect();
      tip.querySelector('b').textContent = g.dataset.title || '';
      tip.querySelector('span').textContent = g.dataset.desc || '';
      tip.style.left = (r.left - box.left + r.width / 2) + 'px';
      tip.style.top = (r.top - box.top) + 'px';
      tip.dataset.show = 'true';
    };
    const hide = () => { tip.dataset.show = 'false'; };
    mapFig.querySelectorAll('.poi').forEach(g => {
      g.addEventListener('pointerenter', () => show(g));
      g.addEventListener('pointerleave', hide);
      g.addEventListener('focus', () => show(g));
      g.addEventListener('blur', hide);
      g.addEventListener('click', () => show(g));
    });
  }

  /* ---------- accordion ---------- */
  const acc = document.querySelector('[data-acc]');
  if (acc) {
    const btns = [...acc.querySelectorAll('.acc-btn')];
    btns.forEach(btn => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        btns.forEach(b => {
          if (b === btn) return;
          b.setAttribute('aria-expanded', 'false');
          const p = document.getElementById(b.getAttribute('aria-controls'));
          if (p) { p.style.height = p.scrollHeight + 'px'; requestAnimationFrame(() => { p.style.height = '0px'; }); }
        });
        if (isOpen) {
          panel.style.height = panel.scrollHeight + 'px';
          requestAnimationFrame(() => { panel.style.height = '0px'; });
          btn.setAttribute('aria-expanded', 'false');
        } else {
          panel.style.height = panel.scrollHeight + 'px';
          btn.setAttribute('aria-expanded', 'true');
          panel.addEventListener('transitionend', function done(e) {
            if (e.propertyName === 'height' && btn.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto';
            panel.removeEventListener('transitionend', done);
          });
        }
      });
    });
  }
})();

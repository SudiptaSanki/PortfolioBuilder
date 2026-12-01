/* Maren Holt, site scripts. Each module runs only when its elements are on the page. */
(function () {
  'use strict';

  /* ------------------------------------------------------------- drawer */
  const drawer = document.getElementById('drawer');
  const openBtn = document.getElementById('menu-open');
  const closeBtn = document.getElementById('menu-close');

  function setDrawer(open, returnFocus) {
    if (!drawer || !openBtn) return;
    drawer.dataset.open = open ? 'true' : 'false';
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      drawer.removeAttribute('inert');
      document.body.style.overflow = 'hidden';
      const first = drawer.querySelector('nav a');
      if (first) setTimeout(() => first.focus(), 80);
    } else {
      drawer.setAttribute('inert', '');
      document.body.style.overflow = '';
      if (returnFocus) openBtn.focus();
    }
  }

  if (openBtn) openBtn.addEventListener('click', () => setDrawer(true, false));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false, true));
  if (drawer) {
    drawer.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => setDrawer(false, false)));
    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); setDrawer(false, true); return; }
      if (e.key !== 'Tab') return;
      const items = Array.from(drawer.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && drawer && drawer.dataset.open === 'true') setDrawer(false, false);
  });

  /* ------------------------------------------------------------- reveals */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-in'));
    }
  }

  /* ------------------------------------------------------------- filters */
  const chips = Array.from(document.querySelectorAll('.chip[data-filter]'));
  const rows = Array.from(document.querySelectorAll('.work-row'));
  const countNum = document.getElementById('count-num');
  const countWrap = document.getElementById('count');
  const empty = document.getElementById('empty');

  function applyFilter(name) {
    let shown = 0;
    rows.forEach((row) => {
      const cat = (row.dataset.cat || '').toLowerCase();
      const match = name === 'all' || cat === name;
      row.hidden = !match;
      if (match) {
        shown += 1;
        row.classList.add('is-in');
      }
    });
    chips.forEach((chip) => chip.setAttribute('aria-pressed', chip.dataset.filter === name ? 'true' : 'false'));
    if (countNum) countNum.textContent = String(shown);
    if (countWrap) countWrap.innerHTML = '<b id="count-num">' + shown + '</b> project' + (shown === 1 ? '' : 's') + ' shown';
    if (empty) empty.hidden = shown !== 0;
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => applyFilter(chip.dataset.filter));
  });

  if (rows.length) {
    applyFilter('all');
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target && target.classList.contains('work-row')) target.classList.add('is-in');
    }
  }

  /* --------------------------------------------------------------- modal */
  const dialog = document.getElementById('preview');
  const closePreview = document.getElementById('preview-close');
  let lastRow = null;

  function fill(row) {
    const d = row.dataset;
    const set = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value || '';
    };
    set('preview-title', d.title);
    set('preview-cat', d.cat);
    set('preview-year', d.year);
    set('preview-p1', d.desc1);
    const p2 = document.getElementById('preview-p2');
    if (p2) { p2.textContent = d.desc2 || ''; p2.hidden = !d.desc2; }
    set('spec-client', d.client);
    set('spec-role', d.role);
    set('spec-materials', d.materials);
    set('spec-status', d.status);
    set('preview-credit', 'Maren Holt, ' + (d.year || ''));
    const img = document.getElementById('preview-img');
    const source = row.querySelector('.row-media img');
    if (img) {
      img.src = source ? (source.currentSrc || source.src) : '';
      img.alt = d.alt || '';
    }
  }

  if (dialog && typeof dialog.showModal === 'function') {
    rows.forEach((row) => {
      row.addEventListener('click', () => {
        lastRow = row;
        fill(row);
        dialog.showModal();
        document.body.style.overflow = 'hidden';
      });
    });

    const close = () => dialog.close();
    if (closePreview) closePreview.addEventListener('click', close);
    dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
    dialog.addEventListener('close', () => {
      document.body.style.overflow = '';
      if (lastRow) lastRow.focus();
    });
  }

  /* ---------------------------------------------------------------- form */
  const form = document.getElementById('brief');
  if (form) {
    const success = document.getElementById('success');
    const fields = ['name', 'email', 'type', 'budget', 'timeline', 'message', 'consent'].map((id) => document.getElementById(id));
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function errorFor(field) {
      if (field.id === 'name') return field.value.trim().length >= 2 ? '' : 'Please add your name.';
      if (field.id === 'email') return emailRe.test(field.value.trim()) ? '' : 'That email looks incomplete.';
      if (field.id === 'type') return field.value ? '' : 'Choose a kind of project.';
      if (field.id === 'budget') return field.value ? '' : 'Choose a range, or pick Not sure yet.';
      if (field.id === 'timeline') return field.value ? '' : 'Choose a timing.';
      if (field.id === 'message') return field.value.trim().length >= 20 ? '' : 'A sentence or two, please, at least 20 characters.';
      if (field.id === 'consent') return field.checked ? '' : 'Tick the box so I can keep and answer the brief.';
      return '';
    }

    function showError(field) {
      const msg = errorFor(field);
      const wrap = field.closest('.field');
      const err = document.getElementById(field.id + '-err');
      if (wrap) wrap.dataset.invalid = msg ? 'true' : 'false';
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg;
      return !msg;
    }

    fields.forEach((field) => {
      const evt = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(evt, () => {
        if (field.getAttribute('aria-invalid') === 'true') showError(field);
      });
      field.addEventListener('blur', () => {
        if (field.value || field.id === 'consent') showError(field);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstBad = null;
      fields.forEach((field) => { if (!showError(field) && !firstBad) firstBad = field; });
      if (firstBad) { firstBad.focus(); return; }

      const get = (id) => document.getElementById(id).value.trim();
      const ref = 'MH-' + String(Math.floor(1000 + Math.random() * 8999));
      const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };

      set('ref-code', ref);
      set('sum-name', get('name'));
      set('sum-email', get('email'));
      set('sum-type', get('type'));
      set('sum-budget', get('budget'));
      set('sum-timeline', get('timeline'));
      set('sum-message', get('message'));

      const company = get('company');
      const body = [
        'Name: ' + get('name'),
        'Email: ' + get('email'),
        company ? 'Company: ' + company : '',
        'Project: ' + get('type'),
        'Budget: ' + get('budget'),
        'Timing: ' + get('timeline'),
        'Reference: ' + ref,
        '',
        get('message')
      ].filter((line, i) => line !== '' || i === 7).join('\n');

      const mail = document.getElementById('send-mail');
      if (mail) {
        mail.href = 'mailto:hello@example.com?subject=' + encodeURIComponent('Project brief: ' + get('type') + ', ' + get('name')) + '&body=' + encodeURIComponent(body);
      }

      form.hidden = true;
      success.hidden = false;
      const heading = success.querySelector('h2');
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
      success.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });

    const edit = document.getElementById('edit-brief');
    if (edit) {
      edit.addEventListener('click', () => {
        success.hidden = true;
        form.hidden = false;
        const name = document.getElementById('name');
        if (name) name.focus();
      });
    }
  }
})();

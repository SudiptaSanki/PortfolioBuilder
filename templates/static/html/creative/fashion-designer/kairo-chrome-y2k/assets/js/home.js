/* KAIRO & CHROME — home.js
   Hero pointer tilt + scroll depth vars · 4-band accordion · ledger filter
   + row expansion · prototype compare slider (drag + keyboard). */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------- hero tilt + scroll parallax ---------------- */
  const hero = $('[data-hero]');
  if (hero) {
    let tx = 0, ty = 0, cx = 0, cy = 0, sy = 0, csy = 0, raf = null;

    const apply = () => {
      hero.style.setProperty('--nx', cx.toFixed(3));
      hero.style.setProperty('--ny', cy.toFixed(3));
      hero.style.setProperty('--sy', csy.toFixed(1));
      const h = hero.offsetHeight || 1;
      hero.style.setProperty('--sp', Math.min(1, csy / h).toFixed(3));
    };

    const loop = () => {
      cx += (tx - cx) * 0.085;
      cy += (ty - cy) * 0.085;
      csy += (sy - csy) * 0.14;
      apply();
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002 || Math.abs(sy - csy) > 0.3) {
        raf = requestAnimationFrame(loop);
      } else {
        cx = tx; cy = ty; csy = sy; apply();
        raf = null;
      }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    if (!reduced) {
      if (fine) {
        hero.addEventListener('pointermove', (e) => {
          const r = hero.getBoundingClientRect();
          tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
          ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
          kick();
        });
        hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
      }
      const onScroll = () => {
        sy = Math.max(0, Math.min(hero.offsetHeight * 1.2, window.scrollY));
        kick();
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    apply();
  }

  /* ---------------- 4-band accordion ---------------- */
  const acc = $('[data-accordion]');
  if (acc) {
    const bands = $$('[data-band]', acc);
    const setOpen = (target) => {
      bands.forEach((b) => {
        const open = b === target;
        b.classList.toggle('is-open', open);
        const btn = $('.band__btn', b);
        if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    };
    bands.forEach((b) => {
      const btn = $('.band__btn', b);
      btn.addEventListener('click', () => {
        if (b.classList.contains('is-open')) return; /* keep one band open */
        setOpen(b);
      });
      b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !b.classList.contains('is-open')) setOpen(b); });
      btn.addEventListener('focus', () => { if (!b.classList.contains('is-open')) setOpen(b); });
      btn.addEventListener('keydown', (e) => {
        const i = bands.indexOf(b);
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const n = bands[(i + (e.key === 'ArrowRight' ? 1 : bands.length - 1)) % bands.length];
          setOpen(n);
          $('.band__btn', n).focus();
        }
      });
    });
    /* ensure exactly the first band is open on load */
    if (!bands.some((b) => b.classList.contains('is-open'))) setOpen(bands[0]);
  }

  /* ---------------- ticker: seamless loop (clone group if missing) ---------------- */
  const ticker = $('[data-ticker]');
  if (ticker) {
    const track = $('.ticker__track', ticker);
    if (track && track.children.length === 1) {
      const clone = track.children[0].cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    }
  }

  /* ---------------- material drop ledger ---------------- */
  const ledger = $('[data-ledger]');
  if (ledger) {
    const rows = $$('[data-ledger-row]', ledger);
    const details = $$('[data-ledger-detail]', ledger);
    const filters = $$('[data-ledger-filter]', ledger);
    const count = $('[data-ledger-count]', ledger);

    const applyFilter = (val) => {
      let shown = 0;
      rows.forEach((r) => {
        const match = val === 'all' || r.dataset.state === val;
        r.hidden = !match;
        if (match) shown += 1;
        const id = r.dataset.ledgerRow;
        const det = $('[data-ledger-detail="' + id + '"]', ledger);
        if (det) {
          if (!match) {
            det.hidden = true;
            const btn = $('[data-ledger-toggle]', r);
            if (btn) { btn.setAttribute('aria-expanded', 'false'); $('b', btn).textContent = '+'; }
            r.classList.remove('is-open');
          }
        }
      });
      if (count) count.textContent = 'Showing ' + shown + ' of ' + rows.length + ' drops';
    };

    filters.forEach((f) => {
      f.addEventListener('click', () => {
        filters.forEach((o) => o.setAttribute('aria-pressed', o === f ? 'true' : 'false'));
        applyFilter(f.dataset.ledgerFilter);
      });
    });

    $$('[data-ledger-toggle]', ledger).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.ledgerId;
        const det = $('[data-ledger-detail="' + id + '"]', ledger);
        const row = btn.closest('tr');
        const open = btn.getAttribute('aria-expanded') === 'true';
        if (open) {
          btn.setAttribute('aria-expanded', 'false');
          $('b', btn).textContent = '+';
          det.hidden = true;
          row.classList.remove('is-open');
        } else {
          /* close any other open row first */
          $$('[data-ledger-toggle][aria-expanded="true"]', ledger).forEach((o) => {
            o.setAttribute('aria-expanded', 'false');
            $('b', o).textContent = '+';
            const od = $('[data-ledger-detail="' + o.dataset.ledgerId + '"]', ledger);
            if (od) od.hidden = true;
            o.closest('tr').classList.remove('is-open');
          });
          btn.setAttribute('aria-expanded', 'true');
          $('b', btn).textContent = '−';
          det.hidden = false;
          row.classList.add('is-open');
        }
      });
    });

    /* verify detail list stays in sync at start */
    details.forEach((d) => { d.hidden = true; });
  }

  /* ---------------- prototype compare slider ---------------- */
  const cmp = $('[data-cmp]');
  if (cmp) {
    const frame = $('[data-cmp-frame]', cmp);
    const handle = $('[data-cmp-handle]', cmp);
    const readout = $('[data-cmp-read]', cmp);
    const tagA = $('[data-cmp-tag="a"]', cmp);
    const tagB = $('[data-cmp-tag="b"]', cmp);
    const imgBase = $('[data-cmp-img="base"]', cmp);
    const imgClip = $('[data-cmp-img="clip"]', cmp);
    let pos = 50;

    const setPos = (p) => {
      pos = Math.max(0, Math.min(100, Math.round(p)));
      cmp.style.setProperty('--pos', String(pos));
      handle.setAttribute('aria-valuenow', String(pos));
      const baseName = tagA.dataset.name;
      const clipName = tagB.dataset.name;
      readout.innerHTML = 'Seam <b>' + pos + '%</b> · ' + clipName + ' ' + Math.max(0, 100 - pos) + '% / ' + baseName + ' ' + pos + '%';
      /* hint which prototype is left vs right of the seam */
      tagA.style.opacity = pos < 12 ? '.25' : '1';
      tagB.style.opacity = pos > 88 ? '.25' : '1';
    };

    const fromEvent = (e) => {
      const r = frame.getBoundingClientRect();
      setPos(((e.clientX - r.left) / r.width) * 100);
    };

    frame.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (e.target.closest && e.target.closest('[data-cmp-handle]')) return;
      frame.setPointerCapture(e.pointerId);
      fromEvent(e);
      frame.dataset.dragging = '1';
    });
    frame.addEventListener('pointermove', (e) => { if (frame.dataset.dragging === '1') fromEvent(e); });
    const endDrag = () => { frame.dataset.dragging = '0'; };
    frame.addEventListener('pointerup', endDrag);
    frame.addEventListener('pointercancel', endDrag);

    handle.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      frame.setPointerCapture(e.pointerId);
      frame.dataset.dragging = '1';
      handle.focus();
    });

    handle.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setPos(pos - step); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setPos(pos + step); }
      else if (e.key === 'Home') { e.preventDefault(); setPos(0); }
      else if (e.key === 'End') { e.preventDefault(); setPos(100); }
      else if (e.key === 'PageDown') { e.preventDefault(); setPos(pos - 10); }
      else if (e.key === 'PageUp') { e.preventDefault(); setPos(pos + 10); }
    });

    const swapBtn = $('[data-cmp-swap]', cmp);
    swapBtn.addEventListener('click', () => {
      const s = imgBase.src, a = imgBase.alt;
      imgBase.src = imgClip.src; imgBase.alt = imgClip.alt;
      imgClip.src = s; imgClip.alt = a;
      const ns = tagA.dataset.name, na = tagA.dataset.alt;
      tagA.dataset.name = tagB.dataset.name; tagA.dataset.alt = tagB.dataset.alt;
      tagB.dataset.name = ns; tagB.dataset.alt = na;
      $('span', tagA).textContent = tagA.dataset.name;
      $('span', tagB).textContent = tagB.dataset.name;
      imgBase.setAttribute('src', imgBase.src);
      setPos(pos);
    });
    $('[data-cmp-reset]', cmp).addEventListener('click', () => setPos(50));

    setPos(50);
  }
})();

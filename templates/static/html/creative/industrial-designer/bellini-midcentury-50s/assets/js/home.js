/* ============================================================
   home.js — hero plates, parallax + pointer tilt, roast ledger,
   machine rail.
   ============================================================ */
(() => {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- hero plates ---------------- */
  const plates = [...document.querySelectorAll('.plate')];
  const dots = [...document.querySelectorAll('.plate-dot')];
  const plateNum = document.getElementById('plate-num');
  const plateCredit = document.getElementById('plate-credit');
  const credits = ['Anhelina Vasylyk', 'Bedia', 'Việt Anh Nguyễn'];
  let plateIndex = 0;

  const showPlate = (index) => {
    plateIndex = index;
    plates.forEach((img, i) => img.classList.toggle('is-on', i === index));
    dots.forEach((dot, i) => {
      const on = i === index;
      dot.classList.toggle('is-on', on);
      dot.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (plateNum) plateNum.textContent = String(index + 1).padStart(2, '0');
    if (plateCredit) plateCredit.textContent = credits[index] || 'Pexels';
  };
  dots.forEach((dot) => dot.addEventListener('click', () => showPlate(Number(dot.dataset.plateBtn))));

  /* ---------------- parallax + tilt ---------------- */
  const stage = document.getElementById('stage');
  const cut = document.getElementById('cut');
  const cutImg = cut ? cut.querySelector('img') : null;

  let tiltX = 0, tiltY = 0, tiltOn = false;
  if (cut && cutImg && !still && matchMedia('(pointer:fine)').matches) {
    tiltOn = true;
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tiltX = px * 9;
      tiltY = py * -6;
      paintTilt();
    });
    stage.addEventListener('pointerleave', () => { tiltX = 0; tiltY = 0; paintTilt(); });
  }
  function paintTilt() {
    if (!cutImg) return;
    cutImg.style.transform = `perspective(900px) rotateY(${tiltX.toFixed(2)}deg) rotateX(${tiltY.toFixed(2)}deg)`;
  }

  if (!still) {
    let queued = false;
    const paint = () => {
      queued = false;
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -r.top / (r.height || 1)));
      plates.forEach((img, i) => img.style.setProperty('--py', `${-progress * (18 + i * 4)}px`));
      if (cut) cut.style.setProperty('--cutY', `${progress * -34}px`);
    };
    addEventListener('scroll', () => {
      if (!queued) { queued = true; requestAnimationFrame(paint); }
    }, { passive: true });
    paint();
  }

  /* ---------------- roast ledger ---------------- */
  const ledger = document.getElementById('ledger');
  const lots = ledger ? [...ledger.querySelectorAll('.lot')] : [];
  const countEl = document.getElementById('lot-count');
  const emptyEl = document.getElementById('ledger-empty');
  const resetBtn = document.getElementById('ledger-reset');
  const chips = [...document.querySelectorAll('[data-filter]')];
  const sortBtns = [...document.querySelectorAll('[data-sort]')];
  let filter = 'all';
  let sortKey = 'index';

  const apply = () => {
    if (!ledger) return;
    let shown = 0;
    lots.forEach((lot) => {
      const ok = filter === 'all' || lot.dataset.kind === filter;
      lot.hidden = !ok;
      if (ok) shown++;
    });
    if (countEl) countEl.textContent = `${shown} ${shown === 1 ? 'lotto' : 'lotti'} su ${lots.length}`;
    if (emptyEl) emptyEl.hidden = shown !== 0;
    ledger.hidden = shown === 0;

    const ordered = [...lots].sort((a, b) => {
      if (sortKey === 'name') return a.dataset.name.localeCompare(b.dataset.name);
      if (sortKey === 'roast') return Number(a.dataset.roast) - Number(b.dataset.roast) || Number(a.dataset.index) - Number(b.dataset.index);
      return Number(a.dataset.index) - Number(b.dataset.index);
    });
    ordered.forEach((lot) => ledger.appendChild(lot));
  };

  chips.forEach((chip) => chip.addEventListener('click', () => {
    filter = chip.dataset.filter;
    chips.forEach((c) => {
      const on = c === chip;
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    apply();
  }));
  sortBtns.forEach((btn) => btn.addEventListener('click', () => {
    sortKey = btn.dataset.sort;
    sortBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    apply();
  }));
  if (resetBtn) resetBtn.addEventListener('click', () => {
    filter = 'all';
    chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.filter === 'all' ? 'true' : 'false'));
    apply();
  });

  lots.forEach((lot) => {
    const head = lot.querySelector('.lot__head');
    const panel = lot.querySelector('.lot__panel');
    if (!head || !panel) return;
    head.addEventListener('click', () => {
      const open = head.getAttribute('aria-expanded') === 'true';
      lots.forEach((other) => {
        if (other === lot) return;
        const oh = other.querySelector('.lot__head');
        const op = other.querySelector('.lot__panel');
        if (oh && op && oh.getAttribute('aria-expanded') === 'true') {
          oh.setAttribute('aria-expanded', 'false');
          op.hidden = true;
          other.classList.remove('is-open');
        }
      });
      head.setAttribute('aria-expanded', open ? 'false' : 'true');
      panel.hidden = open;
      lot.classList.toggle('is-open', !open);
      if (!open && window.Bellini && window.Bellini.knock) window.Bellini.knock();
    });
  });

  /* ---------------- machine rail ---------------- */
  const rail = document.getElementById('rail');
  const bar = document.getElementById('rail-bar');
  const prev = document.getElementById('rail-prev');
  const next = document.getElementById('rail-next');
  if (rail) {
    const step = () => {
      const card = rail.querySelector('.mcard');
      return card ? card.getBoundingClientRect().width + 20 : rail.clientWidth * 0.8;
    };
    const sync = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const ratio = max > 0 ? rail.scrollLeft / max : 0;
      const visible = max > 0 ? rail.clientWidth / rail.scrollWidth : 1;
      if (bar) {
        bar.style.width = `${Math.max(12, visible * 100)}%`;
        bar.style.transform = `translateX(${ratio * (100 / Math.max(12, visible * 100) * 100 - 100)}%)`;
      }
      if (prev) prev.disabled = rail.scrollLeft < 4;
      if (next) next.disabled = rail.scrollLeft > max - 4;
    };
    if (prev) prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: still ? 'auto' : 'smooth' }));
    if (next) next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: still ? 'auto' : 'smooth' }));
    rail.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  }
})();

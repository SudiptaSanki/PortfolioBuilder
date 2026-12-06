/* Kintaro Atelier — craft page: split comparator and the material ledger. */
(() => {
  'use strict';

  /* ---------- draggable split ---------- */
  const cmp = document.getElementById('cmp');
  const split = document.getElementById('split');

  if (cmp && split) {
    const apply = (v) => {
      const clamped = Math.min(100, Math.max(0, Number(v)));
      cmp.style.setProperty('--x', `${clamped}%`);
      split.value = String(Math.round(clamped));
    };
    apply(split.value);
    split.addEventListener('input', () => apply(split.value));

    /* a horizontal drag anywhere on the image moves the seam, without
       stealing vertical scrolling on touch screens */
    let drag = null;
    const point = (e) => (e.touches ? e.touches[0].clientX : e.clientX);

    cmp.addEventListener('pointerdown', (e) => {
      if (e.target === split) return;
      drag = cmp.getBoundingClientRect();
      apply(((point(e) - drag.left) / drag.width) * 100);
    });

    cmp.addEventListener('pointermove', (e) => {
      if (!drag) return;
      if (e.pointerType === 'touch' && e.buttons === 0) return;
      apply(((point(e) - drag.left) / drag.width) * 100);
    });

    ['pointerup', 'pointercancel', 'pointerleave'].forEach((type) => {
      cmp.addEventListener(type, () => { drag = null; });
    });
  }

  /* ---------- material ledger ---------- */
  const rows = document.getElementById('rows');

  if (rows) {
    const plate = document.getElementById('plate-img');
    const cap = document.getElementById('plate-cap');
    const narrow = window.matchMedia('(max-width: 900px)');
    let active = null;

    const preview = (row) => {
      if (narrow.matches || !plate || active === row) return;
      active = row;
      plate.style.opacity = '0.25';
      const src = row.dataset.photo;
      const img = new Image();
      img.onload = () => {
        plate.src = src;
        plate.alt = row.dataset.alt || '';
        plate.style.opacity = '1';
      };
      img.src = src;
      if (cap) cap.textContent = row.dataset.cap || '';
    };

    rows.querySelectorAll('.row').forEach((row) => {
      row.addEventListener('pointerenter', () => preview(row));
      row.addEventListener('focus', () => preview(row));
      row.addEventListener('click', () => {
        if (!narrow.matches) {
          preview(row);
          return;
        }
        const open = row.getAttribute('aria-expanded') !== 'true';
        row.setAttribute('aria-expanded', String(open));
      });
    });

    narrow.addEventListener('change', () => {
      rows.querySelectorAll('.row').forEach((r) => r.setAttribute('aria-expanded', 'false'));
    });
  }
})();

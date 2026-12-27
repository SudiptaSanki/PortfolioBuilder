/* Dr. Clara Takahashi — syllabus page behaviour.
   Track filter across 12 modules, 3D flip protocol cards, holographic foil
   pointer tracking on the card fronts. */

const grid = document.getElementById('moduleGrid');
if (grid) {
  const cards = Array.from(grid.querySelectorAll('.mod'));
  const chips = Array.from(document.querySelectorAll('.mod-filters .chip'));
  const countEl = document.getElementById('moduleCount');
  const total = cards.length;

  const setFlip = (card, open) => {
    const btn = card.querySelector('.mod__btn');
    if (!btn) return;
    card.classList.toggle('is-flipped', open);
    btn.setAttribute('aria-expanded', String(open));
    const label = btn.dataset.labelFront || btn.getAttribute('aria-label') || '';
    if (!btn.dataset.labelFront) btn.dataset.labelFront = label;
    btn.dataset.labelBack = label.replace(/flip for the protocol/i, 'flip back to the module');
    btn.setAttribute('aria-label', open ? (btn.dataset.labelBack || label) : (btn.dataset.labelFront || label));
  };

  const applyFilter = (track) => {
    let shown = 0;
    cards.forEach((card) => {
      const show = track === 'all' || card.dataset.track === track;
      card.hidden = !show;
      if (show) shown += 1;
      else setFlip(card, false);
    });
    chips.forEach((chip) => {
      const active = chip.dataset.track === track;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    if (countEl) countEl.textContent = 'Showing ' + shown + ' of ' + total + ' modules';
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => applyFilter(chip.dataset.track));
  });

  cards.forEach((card) => {
    const btn = card.querySelector('.mod__btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const open = !card.classList.contains('is-flipped');
      setFlip(card, open);
      if (open && window.TakahashiChem) window.TakahashiChem.sound.ring(1318.5, 0.4);
    });

    /* holographic foil follows the pointer across the front face */
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
      const y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100));
      card.style.setProperty('--fx', x.toFixed(1) + '%');
      card.style.setProperty('--fy', y.toFixed(1) + '%');
      card.style.setProperty('--fo', '1');
    });
    btn.addEventListener('pointerleave', () => {
      card.style.setProperty('--fo', '0');
    });
    btn.addEventListener('blur', () => {
      card.style.setProperty('--fo', '0');
    });
  });

  /* Escape turns every flipped card back */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    cards.forEach((card) => {
      if (card.classList.contains('is-flipped')) setFlip(card, false);
    });
  });

  applyFilter('all');
  window.TakahashiSyllabus = { filter: applyFilter };
}

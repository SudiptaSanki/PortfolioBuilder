/* Prof. Henrik Lindholm — QED · Lecture atlas.
   Track filter (All / Physics / Optics / Quantum) + flip the holographic
   syllabus cards. Chalk tick when the oscillator tone is on. */

const filters = document.querySelectorAll('[data-filter]');
const mods = Array.from(document.querySelectorAll('[data-mod]'));
const countEl = document.querySelector('[data-atlas-count]');
const emptyEl = document.querySelector('[data-atlas-empty]');
const total = mods.length;

const applyFilter = (track) => {
  let shown = 0;
  mods.forEach((mod) => {
    const match = track === 'all' || mod.dataset.track === track;
    mod.classList.toggle('is-hidden', !match);
    if (match) shown += 1;
  });
  if (countEl) countEl.textContent = `Showing ${shown} of ${total} modules`;
  if (emptyEl) emptyEl.hidden = shown !== 0;
};

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((f) => {
      const on = f === btn;
      f.classList.toggle('is-active', on);
      f.setAttribute('aria-pressed', String(on));
    });
    applyFilter(btn.dataset.filter || 'all');
    if (window.LindholmSound && window.LindholmSound.running) window.LindholmSound.tick(0.35);
  });
});

mods.forEach((mod) => {
  const flip = mod.querySelector('.mod__flip');
  if (!flip) return;
  flip.addEventListener('click', () => {
    const on = flip.getAttribute('aria-pressed') === 'true';
    flip.setAttribute('aria-pressed', String(!on));
    if (window.LindholmSound && window.LindholmSound.running) window.LindholmSound.tick(0.4);
  });
});

applyFilter('all');

/* Mersi Spatial / projects: filters, accordion plates, spec drawer. */
import { PROJECTS } from './data.js';
import { $, $$, boot, initSpec } from './site.js';

boot();

const list = $('[data-proj-list]');
const empty = $('[data-empty]');
const count = $('[data-count]');
const chips = $$('[data-filter]');
const rows = $$('.proj');

const setOpen = (proj, open) => {
  proj.dataset.open = String(open);
  const head = $('.proj__head', proj);
  if (head) head.setAttribute('aria-expanded', String(open));
  const panel = $('.proj__panel', proj);
  if (panel) {
    /* the collapsed panel is clipped to zero height, so keep its links out of the tab order */
    panel.inert = !open;
  }
};

rows.forEach((proj) => {
  const head = $('.proj__head', proj);
  head.addEventListener('click', () => {
    const next = proj.dataset.open !== 'true';
    rows.forEach((other) => {
      if (other !== proj) setOpen(other, false);
    });
    setOpen(proj, next);
  });
});

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    let shown = 0;
    rows.forEach((proj) => {
      const ok = filter === 'all' || proj.dataset.typology === filter;
      proj.classList.toggle('is-filtered', !ok);
      if (ok) shown += 1;
      else setOpen(proj, false);
    });
    if (count) count.textContent = `Showing ${shown} of ${PROJECTS.length}`;
    if (empty) empty.dataset.show = String(shown === 0);
    if (list) list.dataset.filter = filter;
  });
});

/* deep link: expand the matching plate, then let the spec drawer open */
const hash = location.hash.replace('#', '');
if (hash) {
  const target = rows.find((p) => p.dataset.proj === hash);
  if (target) {
    setTimeout(() => {
      setOpen(target, true);
      target.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }, 120);
  }
}

initSpec({ order: PROJECTS.map((p) => p.id) });

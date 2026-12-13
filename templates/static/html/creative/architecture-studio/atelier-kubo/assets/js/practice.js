/* Atelier Kubo — practice page: bottom-stacking sticky accordion.
   The CSS does the stacking; this file only writes the measurements the
   stylesheet needs (--total-items, --header-height, --item-position) and
   swaps the open step into the detail column. */

import { PROJECTS, plateSVG } from './projects.js';

const wrap = document.querySelector('[data-practice-stack]');
if (wrap) {
  const steps = Array.from(wrap.querySelectorAll('.step'));
  const detail = document.querySelector('[data-step-detail]');
  const detailTitle = detail.querySelector('[data-step-title]');
  const detailBody = detail.querySelector('[data-step-body]');
  const detailMeta = detail.querySelector('[data-step-meta]');
  const detailPlate = detail.querySelector('[data-step-plate]');

  function measure() {
    const head = steps[0] ? steps[0].querySelector('.step-head') : null;
    const h = head ? Math.round(head.getBoundingClientRect().height) : 64;
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--total-items', String(steps.length));
    rootStyle.setProperty('--header-height', `${h}px`);
    steps.forEach((s, i) => s.style.setProperty('--item-position', String(i + 1)));
  }

  function openStep(index) {
    const step = steps[index];
    if (!step) return;
    steps.forEach((s, i) => {
      const on = i === index;
      s.classList.toggle('is-open', on);
      s.querySelector('.step-head').setAttribute('aria-expanded', String(on));
    });
    const source = step.querySelector('.step-copy');
    detailTitle.textContent = step.dataset.title;
    detailBody.innerHTML = source.innerHTML;
    detailMeta.innerHTML = step.querySelector('.step-meta')?.innerHTML || '';
    detailPlate.innerHTML = plateSVG(PROJECTS[index % PROJECTS.length], index % 3, { frame: false });
    detail.classList.remove('is-swapping');
    void detail.offsetWidth;
    detail.classList.add('is-swapping');
  }

  steps.forEach((step, i) => {
    const head = step.querySelector('.step-head');
    head.addEventListener('click', () => openStep(i));
    head.addEventListener('pointerenter', () => {
      if (!step.classList.contains('is-open')) step.classList.add('is-peek');
    });
    head.addEventListener('pointerleave', () => step.classList.remove('is-peek'));
  });

  measure();
  openStep(0);

  let t = 0;
  window.addEventListener('resize', () => {
    clearTimeout(t);
    t = window.setTimeout(measure, 140);
  }, { passive: true });
  if (document.fonts?.ready) document.fonts.ready.then(measure);
}

/* Atelier Kubo — the three-mode project index. */

import { PROJECTS, plateSVG } from './projects.js';
import { galleryItems, mountGallery } from './gallery.js';

const root = document.querySelector('[data-index]');
if (root) {
  const panels = {
    grid: root.querySelector('[data-panel="grid"]'),
    list: root.querySelector('[data-panel="list"]'),
    gallery: root.querySelector('[data-panel="gallery"]')
  };
  const buttons = Array.from(root.querySelectorAll('[data-mode]'));
  const caption = root.querySelector('[data-gallery-caption]');

  /* ---------- grid ---------- */
  const spans = [7, 5, 5, 7, 4, 4, 4, 6, 6, 5, 4, 3];
  PROJECTS.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = `card span-${spans[i % spans.length]}`;
    card.dataset.reveal = '';
    card.style.setProperty('--d', `${(i % 4) * 70}ms`);
    card.innerHTML = `
      <a class="card-link" href="archive.html#${p.id}">
        <span class="card-plate plate">${plateSVG(p, 0, { frame: false })}</span>
        <span class="card-text">
          <span class="card-name">${p.name}</span>
          <span class="card-meta">${p.place} · ${p.year} · ${p.program}</span>
          <span class="card-note">${p.summary}</span>
        </span>
      </a>`;
    card.querySelector('.card-link').addEventListener('pointerenter', () => card.classList.add('is-hot'));
    card.querySelector('.card-link').addEventListener('pointerleave', () => card.classList.remove('is-hot'));
    panels.grid.append(card);
  });

  /* ---------- list ---------- */
  PROJECTS.forEach((p, i) => {
    const row = document.createElement('a');
    row.className = 'row';
    row.href = `archive.html#${p.id}`;
    row.innerHTML = `
      <span class="row-no">${String(i + 1).padStart(2, '0')}</span>
      <span class="row-name">${p.name}</span>
      <span class="row-prog">${p.program}</span>
      <span class="row-place">${p.place}</span>
      <span class="row-year">${p.year}</span>
      <span class="row-area">${p.area}</span>
      <span class="row-status">${p.status}</span>
      <span class="row-thumb plate" aria-hidden="true">${plateSVG(p, 1, { frame: false })}</span>`;
    panels.list.append(row);
  });

  const rows = Array.from(panels.list.querySelectorAll('.row'));
  rows.forEach((row) => {
    row.addEventListener('pointerenter', () => row.classList.add('is-hot'));
    row.addEventListener('pointerleave', () => row.classList.remove('is-hot'));
  });

  /* ---------- gallery ---------- */
  const stage = root.querySelector('[data-gallery]');
  const gallery = mountGallery(stage, galleryItems(PROJECTS, 3), {
    caption,
    idleTitle: 'Hover a plate to gather its drawings',
    idleMeta: `${PROJECTS.length} projects · ${PROJECTS.length * 3} plates · 2018–2025`
  });

  /* ---------- mode switch ---------- */
  const setMode = (mode) => {
    Object.entries(panels).forEach(([key, el]) => {
      el.hidden = key !== mode;
    });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    root.dataset.view = mode;
    if (mode === 'gallery') requestAnimationFrame(() => gallery.relayout());
  };

  buttons.forEach((b) => {
    b.addEventListener('click', () => setMode(b.dataset.mode));
  });

  setMode('grid');

  // deep link: index.html#index?mode=list
  const params = new URLSearchParams(window.location.search);
  if (panels[params.get('mode')]) setMode(params.get('mode'));
}

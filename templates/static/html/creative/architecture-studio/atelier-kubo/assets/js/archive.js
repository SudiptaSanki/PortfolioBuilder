/* Atelier Kubo — archive: programme filters, the full active gallery, the
   plate-stack drawer and the index table. */

import { PROJECTS, PROGRAMS, plateSVG, projectById } from './projects.js';
import { galleryItems, mountGallery } from './gallery.js';

const page = document.querySelector('[data-archive]');
if (page) {
  const n = (v) => Math.round(v * 10) / 10;
  const stage = page.querySelector('[data-gallery]');
  const caption = page.querySelector('[data-gallery-caption]');
  const filterBar = page.querySelector('[data-filters]');
  const countEls = page.querySelectorAll('[data-count]');
  const plateCountEls = page.querySelectorAll('[data-plate-count]');

  let activeProgram = 'All';

  const gallery = mountGallery(stage, galleryItems(PROJECTS, 3), {
    caption,
    idleTitle: 'Hover a plate to gather its drawings',
    idleMeta: `${PROJECTS.length} projects · ${PROJECTS.length * 3} plates · 2018–2025`
  });

  const list = PROJECTS;
  const rowsWrap = page.querySelector('[data-table]');

  list.forEach((p, i) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'trow';
    row.dataset.project = p.id;
    row.dataset.program = p.program;
    row.innerHTML = `
      <span class="trow-no">${String(i + 1).padStart(2, '0')}</span>
      <span class="trow-name">${p.name}</span>
      <span class="trow-prog">${p.program}</span>
      <span class="trow-place">${p.place}</span>
      <span class="trow-year">${p.year}</span>
      <span class="trow-area">${p.area}</span>
      <span class="trow-status">${p.status}</span>`;
    row.addEventListener('click', () => {
      feature(p);
      page.querySelector('.drawer')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    rowsWrap.append(row);
  });

  /* ---------- filters ---------- */
  PROGRAMS.forEach((program) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'filter';
    b.dataset.program = program;
    b.setAttribute('aria-pressed', String(program === 'All'));
    b.innerHTML = `<span>${program}</span><span class="filter-n">${program === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.program === program).length}</span>`;
    b.addEventListener('click', () => {
      activeProgram = program;
      filterBar.querySelectorAll('.filter').forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.program === program)));
      apply();
    });
    filterBar.append(b);
  });

  function apply() {
    const matches = PROJECTS.filter((p) => activeProgram === 'All' || p.program === activeProgram);
    gallery.setItems(galleryItems(matches, 3));
    countEls.forEach((el) => { el.textContent = String(matches.length); });
    plateCountEls.forEach((el) => { el.textContent = String(matches.length * 3); });
    rowsWrap.querySelectorAll('.trow').forEach((row) => {
      row.classList.toggle('is-muted', !matches.some((p) => p.id === row.dataset.project));
    });
    stage.closest('.gallery-wrap')?.classList.toggle('is-empty', matches.length === 0);
  }

  /* ---------- featured plate stack ---------- */
  const drawer = page.querySelector('.drawer');
  const mainPlate = page.querySelector('[data-feature-plate]');
  const stackWrap = page.querySelector('[data-stack]');
  const openBtn = page.querySelector('[data-stack-toggle]');
  const featureName = page.querySelector('[data-feature-name]');
  const featurePlace = page.querySelector('[data-feature-place]');
  const featureYear = page.querySelector('[data-feature-year]');
  const featureProgram = page.querySelector('[data-feature-program]');
  const featureArea = page.querySelector('[data-feature-area]');
  const featureStatus = page.querySelector('[data-feature-status]');
  const featureSummary = page.querySelector('[data-feature-summary]');
  const featureHighlight = page.querySelector('[data-feature-highlight]');
  let featured = null;
  let stackOpen = false;

  function buildThumbs(project) {
    stackWrap.querySelectorAll('.stack-thumb').forEach((el) => el.remove());
    for (let i = 0; i < 5; i++) {
      const variant = i % 3;
      const el = document.createElement('a');
      el.className = 'stack-thumb plate';
      el.href = `#${project.id}`;
      el.tabIndex = -1;
      el.setAttribute('aria-hidden', 'true');
      el.style.setProperty('--i', String(i));
      el.innerHTML = plateSVG(project, variant, { frame: false });
      stackWrap.append(el);
    }
  }

  function placeStack() {
    const thumbs = Array.from(stackWrap.querySelectorAll('.stack-thumb'));
    if (!thumbs.length) return;
    const count = thumbs.length;
    const w = stackWrap.clientWidth;
    const h = stackWrap.clientHeight;
    const tw = Math.min(104, Math.max(38, w / (count * 1.18)));
    const th = tw * 0.74;
    const gap = Math.max(4, tw * 0.13);
    const step = tw + gap;
    const total = tw + step * (count - 1);
    const startX = (w - total) / 2;
    const centreY = h * 0.55 - th / 2;
    const lift = Math.min(36, h * 0.18);
    thumbs.forEach((el, i) => {
      const t = count > 1 ? i / (count - 1) : 0;
      const tx = startX + step * i;
      const ty = centreY - Math.sin(t * Math.PI) * lift;
      el.style.width = `${n(tw)}px`;
      el.style.setProperty('--tx', `${n(tx)}px`);
      el.style.setProperty('--ty', `${n(ty)}px`);
      el.style.setProperty('--tr', `${n((t - 0.5) * 5)}deg`);
      // the closed pile sits at the centre of the stack area
      el.style.setProperty('--sx', `${n((w - tw) / 2 + i * 3.5)}px`);
      el.style.setProperty('--sy', `${n(centreY - i * 3.5)}px`);
      el.style.setProperty('--sr', `${n((i - (count - 1) / 2) * 1.6)}deg`);
    });
  }

  function setOpen(next) {
    stackOpen = next;
    drawer.classList.toggle('is-stack-open', next);
    openBtn.setAttribute('aria-expanded', String(next));
    openBtn.querySelector('[data-toggle-label]').textContent = next ? 'Close plates' : 'Open plates';
    if (next) stackWrap.querySelectorAll('.stack-thumb').forEach((el) => { el.tabIndex = 0; });
    else stackWrap.querySelectorAll('.stack-thumb').forEach((el) => { el.tabIndex = -1; });
  }

  openBtn.addEventListener('click', () => setOpen(!stackOpen));

  function feature(project) {
    if (!project) return;
    featured = project;
    mainPlate.innerHTML = plateSVG(project, 0);
    featureName.textContent = project.name;
    featurePlace.textContent = project.place;
    featureYear.textContent = String(project.year);
    featureProgram.textContent = project.program;
    featureArea.textContent = project.area;
    featureStatus.textContent = project.status;
    featureSummary.textContent = project.summary;
    featureHighlight.textContent = project.highlight;
    buildThumbs(project);
    placeStack();
    page.querySelectorAll('.trow').forEach((row) => row.classList.toggle('is-current', row.dataset.project === project.id));
  }

  let rt = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = window.setTimeout(() => { placeStack(); gallery.relayout(); }, 160);
  }, { passive: true });

  // boot
  const hash = window.location.hash.replace('#', '');
  const initial = projectById(hash) || PROJECTS.find((p) => p.id === 'kogane-library') || PROJECTS[0];
  const qp = new URLSearchParams(window.location.search).get('program');
  if (qp && PROGRAMS.includes(qp)) {
    activeProgram = qp;
    filterBar.querySelectorAll('.filter').forEach((f) => f.setAttribute('aria-pressed', String(f.dataset.program === qp)));
  }
  feature(initial);
  apply();
  if (hash && projectById(hash)) {
    const row = rowsWrap.querySelector(`[data-project="${hash}"]`);
    row?.classList.add('is-current');
  }
}

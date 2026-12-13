/* Atelier Kubo — the active gallery.
   Plates are scattered across a stage in a jittered grid. Hovering or focusing
   one plate brings every plate of that project forward and drops the rest to
   crisp wireframe outlines. */

import { plateSVG } from './projects.js';

export function galleryItems(projects, variants = 3) {
  const out = [];
  // interleave so a project's own plates land far apart on the stage
  for (let v = 0; v < variants; v++) {
    projects.forEach((project) => out.push({ project, variant: v }));
  }
  return out;
}

export function mountGallery(stage, items, opts = {}) {
  const caption = opts.caption || null;
  let current = items;
  let cards = [];
  let packer = null;

  const setCaption = (project) => {
    if (!caption) return;
    const name = caption.querySelector('[data-cap-name]');
    const meta = caption.querySelector('[data-cap-meta]');
    if (project) {
      name.textContent = project.name;
      meta.textContent = `${project.place} · ${project.year} · ${project.program} · ${project.area}`;
      caption.classList.add('is-live');
    } else {
      name.textContent = opts.idleTitle || 'Twelve projects, thirty-six plates';
      meta.textContent = opts.idleMeta || 'Hover a plate to gather its drawings';
      caption.classList.remove('is-live');
    }
  };

  const activate = (project) => {
    stage.classList.toggle('has-active', Boolean(project));
    cards.forEach((card) => {
      const on = project && card.dataset.project === project.id;
      card.classList.toggle('is-active', Boolean(on));
      card.classList.toggle('is-dim', Boolean(project) && !on);
      card.setAttribute('aria-current', on ? 'true' : 'false');
    });
    setCaption(project);
  };

  function layout() {
    const w = stage.clientWidth;
    if (!w) return;
    const cols = w < 520 ? 3 : w < 900 ? 4 : 6;
    const rows = Math.ceil(cards.length / cols);
    const cellW = w / cols;
    const cellH = Math.max(cellW * 0.82, 96);
    stage.style.height = `${Math.round(rows * cellH)}px`;

    const cells = [];
    const order = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) cells.push({ r, c });
    }
    // deterministic shuffle
    let seed = 7;
    for (let i = cells.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = Math.floor((seed / 233280) * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }
    cells.forEach((cell) => order.push(cell));

    cards.forEach((card, i) => {
      const cell = order[i % order.length];
      const k = ((i * 37) % 11) / 11;
      const inset = (w < 520 ? 0.06 : 0.1) * cellW;
      const left = cell.c * cellW + inset + k * inset * 1.4;
      const top = cell.r * cellH + inset * 0.9 + ((i * 53) % 9) / 9 * inset;
      const width = cellW * (0.74 + ((i * 29) % 7) / 7 * 0.26) - inset * 2;
      card.style.left = `${Math.round(left)}px`;
      card.style.top = `${Math.round(top)}px`;
      card.style.width = `${Math.round(width)}px`;
      card.style.zIndex = String(10 + Math.round(width / 8));
    });
  }

  function build() {
    stage.innerHTML = '';
    let focused = null;
    cards = current.map(({ project, variant }) => {
      const el = document.createElement('a');
      el.className = 'frag';
      el.href = `archive.html#${project.id}`;
      el.dataset.project = project.id;
      el.setAttribute('aria-label', `${project.name}, ${project.place}, ${project.year}`);
      el.innerHTML = `<span class="frag-plate">${plateSVG(project, variant, { frame: false })}</span>`;
      el.addEventListener('pointerenter', () => { if (!focused) activate(project); });
      el.addEventListener('pointerleave', () => { if (!focused) activate(null); });
      el.addEventListener('focus', () => { focused = el; activate(project); });
      el.addEventListener('blur', () => { focused = null; activate(null); });
      stage.append(el);
      return el;
    });
    layout();
    setCaption(null);
  }

  build();

  let t = 0;
  const onResize = () => {
    clearTimeout(t);
    t = window.setTimeout(layout, 160);
  };
  window.addEventListener('resize', onResize, { passive: true });
  if ('ResizeObserver' in window) {
    let lastW = stage.clientWidth;
    new ResizeObserver(() => {
      if (Math.abs(stage.clientWidth - lastW) > 12) {
        lastW = stage.clientWidth;
        layout();
      }
    }).observe(stage);
  }

  return {
    relayout: layout,
    setItems(next) {
      current = next;
      build();
      stage.closest('.gallery-wrap')?.classList.toggle('is-empty', next.length === 0);
    },
    get count() { return current.length; }
  };
}

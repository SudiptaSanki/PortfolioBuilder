// Bramwell Archive — home: parallax hero, hover plates, work lightbox, exhibition rail.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const WORKS = [
  {
    title: 'The Lift at Kettles Yard',
    kind: 'Film',
    year: '2026',
    place: 'Cambridge',
    art: 'b1',
    desc: 'Fourteen minutes inside a lift that was never meant to be looked at. The film runs at the speed of the doors, which is slower than anyone remembers.',
  },
  {
    title: 'Shutters, Lausanne',
    kind: 'Photo essay',
    year: '2025',
    place: 'Lausanne',
    art: 'b2',
    desc: 'The same facade, photographed at the same hour for eleven years. The building did not change. The street, the trees and the photographer did.',
  },
  {
    title: 'A Stage for Rain',
    kind: 'Set design',
    year: '2025',
    place: 'Oslo',
    art: 'b3',
    desc: 'A theatre set built to be wet. The drainage runs under the stage and the audience sits close enough to feel the spray on the first three rows.',
  },
  {
    title: 'Night Facade',
    kind: 'Film',
    year: '2024',
    place: 'Rotterdam',
    art: 'b4',
    desc: 'One office tower, one night, eight hundred windows. The edit follows the lights going out floor by floor, in the order the cleaners actually work.',
  },
  {
    title: 'The Long Corridor',
    kind: 'Photo essay',
    year: '2024',
    place: 'Milan',
    art: 'b6',
    desc: 'Ninety metres of corridor in a post office built in 1932. We photographed it at the same time each day for a month and printed the twelve best frames in sequence.',
  },
  {
    title: 'Stair Study No. 4',
    kind: 'Print',
    year: '2023',
    place: 'Lisbon',
    art: 'b8',
    desc: 'A four-colour print of a stair that turns twice. The edition is 120, signed, and the plate was destroyed after the run, which is the only reason anyone bought it.',
  },
];

/* ---------- parallax ---------- */

(function parallax() {
  const els = $$('[data-parallax]');
  if (!els.length || AT.reduceMotion || window.matchMedia('(max-width: 1020px)').matches) return;
  let raf = null;
  const paint = () => {
    const y = window.scrollY || 0;
    els.forEach((el) => {
      const f = Number(el.dataset.parallax);
      el.style.transform = `translate3d(0, ${(y * f).toFixed(2)}px, 0)`;
    });
    raf = null;
  };
  const update = () => {
    if (!raf) raf = requestAnimationFrame(paint);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ---------- hover preview ---------- */

(function hoverPlates() {
  const preview = $('#hoverPreview');
  const art = $('#hoverArt');
  const cap = $('#hoverCaption');
  const rows = $$('.work-row');
  if (!preview) return;

  const classOf = (el) => Array.from(el.classList).find((c) => /^b\d$/.test(c));

  rows.forEach((row) => {
    const i = Number(row.dataset.work);
    const item = WORKS[i];
    row.addEventListener('mouseenter', () => {
      if (art) art.className = `art ${item.art}`;
      if (cap) cap.textContent = `Plate ${String(i + 1).padStart(2, '0')} · ${item.kind}`;
      preview.classList.add('is-on');
    });
    row.addEventListener('mouseleave', () => preview.classList.remove('is-on'));
    row.addEventListener('pointermove', (e) => {
      const x = Math.min(window.innerWidth - 130, Math.max(130, e.clientX + 190));
      const y = Math.min(window.innerHeight - 160, Math.max(160, e.clientY));
      preview.style.left = `${x}px`;
      preview.style.top = `${y}px`;
    });
  });
})();

/* ---------- work rows open the lightbox ---------- */

$$('.work-row').forEach((row) => {
  row.addEventListener('click', (e) => {
    e.preventDefault();
    AT.openLightbox(WORKS, Number(row.dataset.work) || 0);
  });
});

/* ---------- exhibition rail ---------- */

(function rail() {
  const scroller = $('#railScroll');
  if (!scroller) return;
  const bar = $('#railBar');
  const prev = $('#railPrev');
  const next = $('#railNext');

  const max = () => Math.max(1, scroller.scrollWidth - scroller.clientWidth);
  const paint = () => {
    if (bar) bar.style.width = `${Math.max(4, (scroller.scrollLeft / max()) * 100)}%`;
  };

  scroller.addEventListener('scroll', paint, { passive: true });
  window.addEventListener('resize', paint);
  paint();

  const step = () => {
    const card = scroller.querySelector('.rail-card');
    return card ? card.getBoundingClientRect().width + 14 : 320;
  };
  prev && prev.addEventListener('click', () => scroller.scrollBy({ left: -step(), behavior: 'smooth' }));
  next && next.addEventListener('click', () => scroller.scrollBy({ left: step(), behavior: 'smooth' }));

  // vertical wheel becomes horizontal travel while the rail can still move
  scroller.addEventListener(
    'wheel',
    (e) => {
      const dy = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(dy) < 4) return;
      const atStart = scroller.scrollLeft <= 0 && dy < 0;
      const atEnd = scroller.scrollLeft >= max() - 1 && dy > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      scroller.scrollLeft += dy;
    },
    { passive: false }
  );

  // pointer drag
  let down = false;
  let startX = 0;
  let startLeft = 0;
  let moved = false;
  scroller.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a')) return;
    down = true;
    moved = false;
    startX = e.clientX;
    startLeft = scroller.scrollLeft;
    scroller.classList.add('is-dragging');
    scroller.setPointerCapture && scroller.setPointerCapture(e.pointerId);
  });
  scroller.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) moved = true;
    scroller.scrollLeft = startLeft - dx;
  });
  const end = () => {
    down = false;
    scroller.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
  scroller.addEventListener('click', (e) => {
    if (moved) e.preventDefault();
  });

  scroller.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scroller.scrollBy({ left: step(), behavior: 'smooth' });
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scroller.scrollBy({ left: -step(), behavior: 'smooth' });
    }
  });

  window.__rail = { ready: true, max };
})();

window.__atelierHome = { ready: true, works: WORKS.length, openWork: (i) => AT.openLightbox(WORKS, i) };

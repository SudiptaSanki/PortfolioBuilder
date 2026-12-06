/* Kintaro Atelier — journal: page-curl spread viewer. */
(() => {
  'use strict';

  const book = document.getElementById('book');
  if (!book) return;

  const spreads = Array.from(book.querySelectorAll('.spread'));
  const leaf = book.querySelector('.leaf');
  const leafFront = book.querySelector('.leaf-front');
  const leafBack = book.querySelector('.leaf-back');
  const prevBtn = document.getElementById('turn-back');
  const nextBtn = document.getElementById('turn-forward');
  const dots = Array.from(document.querySelectorAll('.book-progress .dots button'));
  const counter = document.getElementById('sheet-count');
  const words = ['one', 'two', 'three', 'four'];

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desk = () => window.innerWidth > 900;
  const canCurl = () => desk() && !reduced.matches;

  let index = 0;
  let busy = false;
  let drag = null;

  const setIndex = (i) => {
    index = Math.max(0, Math.min(spreads.length - 1, i));
    spreads.forEach((s, n) => s.classList.toggle('is-active', n === index));
    dots.forEach((d, n) => d.setAttribute('aria-current', String(n === index)));
    if (counter) counter.textContent = `Sheet ${words[index]} of four`;
    if (prevBtn) prevBtn.disabled = index === 0;
    if (nextBtn) nextBtn.disabled = index === spreads.length - 1;
  };

  const clearLeaf = () => {
    leaf.className = 'leaf';
    leaf.style.transition = '';
    leaf.style.transform = '';
    leafFront.innerHTML = '';
    leafBack.innerHTML = '';
    busy = false;
  };

  const prepareLeaf = (dir) => {
    const from = spreads[index];
    const to = spreads[index + dir];
    if (!to) return false;

    leaf.className = `leaf is-turning ${dir === 1 ? 'fwd' : 'back'}`;
    leafFront.innerHTML = '';
    leafBack.innerHTML = '';

    const front = from.querySelector(dir === 1 ? '.page--photo' : '.page--text');
    const back = to.querySelector(dir === 1 ? '.page--text' : '.page--photo');
    if (front) leafFront.appendChild(front.cloneNode(true));
    if (back) leafBack.appendChild(back.cloneNode(true));

    leaf.style.transition = 'none';
    leaf.style.transform = 'rotateY(0deg)';
    void leaf.offsetWidth;
    return true;
  };

  const turn = (dir) => {
    if (busy) return;
    const to = index + dir;
    if (to < 0 || to >= spreads.length) return;

    if (!canCurl()) {
      setIndex(to);
      return;
    }

    if (!prepareLeaf(dir)) return;
    busy = true;

    const rotateTo = dir === 1 ? -180 : 180;
    requestAnimationFrame(() => {
      leaf.style.transition = 'transform 0.98s cubic-bezier(0.3, 0.62, 0.2, 1)';
      leaf.style.transform = `rotateY(${rotateTo}deg)`;
    });

    window.setTimeout(() => setIndex(to), 470);
    window.setTimeout(clearLeaf, 1010);
  };

  prevBtn && prevBtn.addEventListener('click', () => turn(-1));
  nextBtn && nextBtn.addEventListener('click', () => turn(1));
  dots.forEach((dot, n) => {
    dot.addEventListener('click', () => {
      if (busy || n === index) return;
      const dir = n > index ? 1 : -1;
      const step = Math.abs(n - index);
      if (step === 1) {
        turn(dir);
      } else {
        setIndex(n);
      }
    });
  });

  /* keyboard */
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select, button, summary')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); }
  });

  /* drag the paper */
  const DRAG_START = 6;
  const DRAG_MIN = 0.22;

  book.addEventListener('pointerdown', (e) => {
    if (busy || !canCurl()) return;
    if (e.target.closest('a, button')) return;
    drag = {
      x: e.clientX,
      y: e.clientY,
      dir: 0,
      progress: 0,
      prepared: false,
      width: book.getBoundingClientRect().width / 2
    };
  });

  book.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;

    if (!drag.dir) {
      if (Math.abs(dx) < DRAG_START || Math.abs(dx) < Math.abs(dy)) return;
      const dir = dx < 0 ? 1 : -1;
      if (!spreads[index + dir]) { drag = null; return; }
      drag.dir = dir;
      drag.prepared = prepareLeaf(dir);
      if (!drag.prepared) { drag = null; return; }
      leaf.style.transition = 'none';
    }

    const progress = Math.min(1, Math.abs(dx) / drag.width);
    drag.progress = progress;
    const deg = (drag.dir === 1 ? -1 : 1) * progress * 180;
    leaf.style.transform = `rotateY(${deg}deg)`;
    e.preventDefault();
  }, { passive: false });

  const endDrag = () => {
    if (!drag) return;
    const { dir, progress, prepared } = drag;
    drag = null;
    if (!prepared || !dir) return;

    if (progress >= DRAG_MIN) {
      busy = true;
      const to = index + dir;
      leaf.style.transition = 'transform 0.55s cubic-bezier(0.3, 0.62, 0.2, 1)';
      leaf.style.transform = `rotateY(${dir === 1 ? -180 : 180}deg)`;
      window.setTimeout(() => setIndex(to), 260);
      window.setTimeout(clearLeaf, 580);
    } else {
      leaf.style.transition = 'transform 0.4s cubic-bezier(0.3, 0.62, 0.2, 1)';
      leaf.style.transform = 'rotateY(0deg)';
      window.setTimeout(clearLeaf, 430);
      busy = true;
    }
  };

  book.addEventListener('pointerup', endDrag);
  book.addEventListener('pointercancel', endDrag);

  /* mobile swipe between stacked spreads */
  let swipe = null;
  book.addEventListener('touchstart', (e) => {
    if (desk()) return;
    const t = e.touches[0];
    swipe = { x: t.clientX, y: t.clientY };
  }, { passive: true });

  book.addEventListener('touchend', (e) => {
    if (!swipe) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - swipe.x;
    const dy = t.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) turn(dx < 0 ? 1 : -1);
  }, { passive: true });

  setIndex(0);
})();

// Kuroda & Voss — home interactions: carousel, pinned scrub, reel modal.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- fullscreen case-study slider ---------------- */

(function slider() {
  const frame = document.getElementById('sliderFrame');
  if (!frame) return;
  const slides = Array.from(frame.querySelectorAll('.slide'));
  const dotsBox = document.querySelector('.slider-dots');
  const counter = document.querySelector('.slider-counter');
  const fill = document.querySelector('.progress .fill');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  let index = 0;

  slides.forEach((slide, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Go to project ${i + 1}`);
    dot.addEventListener('click', () => go(i));
    dotsBox.appendChild(dot);
  });
  const dots = Array.from(dotsBox.children);

  function go(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const on = i === index;
      slide.classList.toggle('is-active', on);
      slide.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    dots.forEach((dot, i) => dot.classList.toggle('is-on', i === index));
    if (counter) counter.innerHTML = `<b>${String(index + 1).padStart(2, '0')}</b> / ${String(slides.length).padStart(2, '0')}`;
    if (fill) fill.style.width = `${((index + 1) / slides.length) * 100}%`;
  }

  prevBtn && prevBtn.addEventListener('click', () => go(index - 1));
  nextBtn && nextBtn.addEventListener('click', () => go(index + 1));

  frame.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    }
  });

  // wheel, throttled, released at the ends so the page can keep scrolling
  let wheelLock = false;
  frame.addEventListener(
    'wheel',
    (e) => {
      const dy = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(dy) < 6) return;
      const dir = dy > 0 ? 1 : -1;
      if ((index === 0 && dir < 0) || (index === slides.length - 1 && dir > 0)) return;
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      go(index + dir);
      setTimeout(() => (wheelLock = false), 620);
    },
    { passive: false }
  );

  // pointer drag
  let startX = null;
  let startY = null;
  let dragging = false;
  frame.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a')) return;
    startX = e.clientX;
    startY = e.clientY;
    dragging = true;
    frame.classList.add('is-dragging');
  });
  window.addEventListener('pointerup', (e) => {
    if (!dragging || startX === null) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    dragging = false;
    frame.classList.remove('is-dragging');
    startX = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
  });
  window.addEventListener('pointercancel', () => {
    dragging = false;
    startX = null;
    frame.classList.remove('is-dragging');
  });

  // touch swipe kept separate for reliability on iOS
  let touchX = null;
  frame.addEventListener(
    'touchstart',
    (e) => {
      touchX = e.touches[0].clientX;
    },
    { passive: true }
  );
  frame.addEventListener(
    'touchend',
    (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
    },
    { passive: true }
  );

  go(0);
  window.__kvSlider = { ready: true, count: slides.length, get index() { return index; } };
})();

/* ---------------- pinned scrub ---------------- */

(function scrub() {
  const section = document.getElementById('scrub');
  const track = document.getElementById('scrubTrack');
  const idxEl = document.getElementById('scrubIndex');
  const bar = section ? section.querySelector('.scrub-progress .bar i') : null;
  if (!section || !track) return;

  let maxShift = 0;
  let current = 0;
  let target = 0;
  let raf = null;

  const measure = () => {
    maxShift = Math.max(0, track.scrollWidth - window.innerWidth);
  };

  const paint = () => {
    current += (target - current) * 0.14;
    if (Math.abs(target - current) < 0.4) current = target;
    track.style.transform = `translate3d(${-current}px, 0, 0)`;
    if (bar) bar.style.width = `${maxShift > 0 ? (current / maxShift) * 100 : 0}%`;
    if (idxEl) {
      const cards = track.children.length;
      const n = Math.min(cards, Math.round((maxShift > 0 ? current / maxShift : 0) * (cards - 1)) + 1);
      idxEl.textContent = `${String(n).padStart(2, '0')} / ${String(cards).padStart(2, '0')}`;
    }
    if (Math.abs(target - current) > 0.4) raf = requestAnimationFrame(paint);
    else raf = null;
  };

  const update = () => {
    if (reduceMotion || window.innerWidth <= 860) {
      track.style.transform = '';
      return;
    }
    const rect = section.getBoundingClientRect();
    const total = section.offsetHeight - window.innerHeight;
    const progress = Math.min(1, Math.max(0, -rect.top / (total || 1)));
    target = maxShift * progress;
    if (!raf) raf = requestAnimationFrame(paint);
  };

  measure();
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => {
    measure();
    update();
  });
  window.__kvScrub = { ready: true, get shift() { return maxShift; } };
})();

/* ---------------- reel modal ---------------- */

(function reel() {
  const openBtn = document.getElementById('reelBtn');
  const modal = document.getElementById('reelModal');
  if (!openBtn || !modal) return;
  const frames = Array.from(modal.querySelectorAll('.reel-frame'));
  let timer = null;
  let i = 0;
  let lastFocus = null;

  const cycle = () => {
    i = (i + 1) % frames.length;
    frames.forEach((f, n) => f.classList.toggle('is-on', n === i));
  };

  const open = () => {
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    const close = modal.querySelector('.modal-close');
    if (close) setTimeout(() => close.focus({ preventScroll: true }), 60);
    if (!reduceMotion) timer = setInterval(cycle, 1700);
  };

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (timer) clearInterval(timer);
    timer = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  };

  openBtn.addEventListener('click', open);
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('.modal-close')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
  });
})();

/* Helios & Sons — home page motion: four-plane parallax, pointer tilt on the
   cut-out, mission-ledger disclosures. All motion is off under reduced motion. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.querySelector('[data-stage]');
const frame = document.querySelector('[data-frame]');

if (stage && frame && !reduce.matches) {
  const planes = Array.from(frame.querySelectorAll('[data-depth]'));
  const cut = frame.querySelector('.plane--cut');
  const cutDepth = cut ? Number(cut.dataset.depth || 0) : 0;

  let ticking = false;
  let pointerX = 0;
  let pointerY = 0;
  let pointerActive = false;

  const paint = () => {
    const rect = frame.getBoundingClientRect();
    const vh = window.innerHeight;
    /* −1 when the stage is below the fold, +1 when it is above it */
    const progress = Math.max(-1, Math.min(1, (vh / 2 - (rect.top + rect.height / 2)) / (rect.height / 2 + vh / 2)));

    planes.forEach((plane) => {
      if (plane === cut) return;
      const depth = Number(plane.dataset.depth || 0);
      plane.style.transform = `translate3d(0, ${(progress * depth * -180).toFixed(2)}px, 0)`;
    });

    if (cut) {
      const tiltX = pointerActive ? pointerX * 9 : 0;
      const tiltY = pointerActive ? pointerY * -6 : 0;
      const drift = progress * cutDepth * -180;
      cut.style.transform = `translate3d(${tiltX.toFixed(2)}px, ${(drift + tiltY).toFixed(2)}px, 0) rotate(${(pointerX * 1.6).toFixed(2)}deg)`;
    }
    ticking = false;
  };

  const request = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(paint);
    }
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);

  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = stage.getBoundingClientRect();
    pointerX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    pointerY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    pointerActive = true;
    request();
  });

  stage.addEventListener('pointerleave', () => {
    pointerActive = false;
    pointerX = 0;
    pointerY = 0;
    request();
  });

  paint();
}

/* --------------------------------------------------------- ledger rows */
const rows = Array.from(document.querySelectorAll('[data-row]'));
rows.forEach((row) => {
  const btn = row.querySelector('.ledger-row__btn');
  const log = row.querySelector('.ledger-row__log');
  if (!btn || !log) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    log.hidden = open;
  });
});

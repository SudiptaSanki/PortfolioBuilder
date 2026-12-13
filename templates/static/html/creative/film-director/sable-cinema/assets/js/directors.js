import { paintPortrait } from './still.js';

const roster = document.getElementById('roster');
const strips = Array.from(roster.querySelectorAll('.strip'));
const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

strips.forEach((strip) => {
  const btn = strip.querySelector('.strip-open');
  const canvas = strip.querySelector('.strip-portrait');
  if (canvas) paintPortrait(canvas, Number(canvas.dataset.seed) || 11, 'cool');

  btn.addEventListener('click', () => open(strip, true));

  let timer = 0;
  strip.addEventListener('pointerenter', () => {
    if (!fine.matches) return;
    clearTimeout(timer);
    timer = window.setTimeout(() => open(strip, false), 90);
  });
  strip.addEventListener('pointerleave', () => clearTimeout(timer));
});

function open(target, moveFocus) {
  if (target.classList.contains('is-open')) {
    // clicking the open strip's own button keeps it open; nothing to collapse
    return;
  }
  strips.forEach((strip) => {
    const isTarget = strip === target;
    strip.classList.toggle('is-open', isTarget);
    strip.querySelector('.strip-open').setAttribute('aria-expanded', String(isTarget));
  });
  if (moveFocus) target.querySelector('.strip-open').focus({ preventScroll: true });
}

// keyboard: left/right move between the strip buttons, home/end jump
strips.forEach((strip, i) => {
  const btn = strip.querySelector('.strip-open');
  btn.addEventListener('keydown', (e) => {
    let next = null;
    if (e.key === 'ArrowRight') next = strips[(i + 1) % strips.length];
    if (e.key === 'ArrowLeft') next = strips[(i - 1 + strips.length) % strips.length];
    if (e.key === 'Home') next = strips[0];
    if (e.key === 'End') next = strips[strips.length - 1];
    if (next) {
      e.preventDefault();
      open(next, false);
      next.querySelector('.strip-open').focus();
    }
  });
});

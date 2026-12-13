/* FROSTVALE — home: the shakable crystal globe. */
import { Snowglobe, THEMES } from './globe-core.js';

const canvas = document.getElementById('globe');
const themeNote = document.querySelector('[data-theme-note]');
const counter = document.querySelector('[data-counter]');
const shakeOut = document.querySelector('[data-shake-count]');
const snowOuts = document.querySelectorAll('[data-snow-readout]');
let shakes = 0;

const pad = (n) => String(n).padStart(3, '0');

let globe = null;
try {
  globe = new Snowglobe(canvas, {
    snowCount: 1240,
    turbulence: 0.42,
    pedestalGlow: 0.5,
    theme: 'cabin',
    autoSpin: true
  });
} catch (err) {
  const stage = canvas.parentElement;
  canvas.style.display = 'none';
  const note = document.createElement('p');
  note.className = 'mono';
  note.style.cssText = 'position:absolute;inset:auto 0 42% 0;text-align:center;color:#A79BBE;padding:0 2rem;line-height:1.8';
  note.textContent = 'The globe needs WebGL to turn. Everything else on this page still works.';
  stage.appendChild(note);
  console.error(err);
}

if (globe) {
  window.__globe = globe;
  globe.onShake = (count) => {
    shakes = count;
    shakeOut.textContent = pad(count);
    counter.classList.remove('is-bumped');
    void counter.offsetWidth;
    counter.classList.add('is-bumped');
    document.body.classList.remove('is-shaking');
    void document.body.offsetWidth;
    document.body.classList.add('is-shaking');
    setTimeout(() => document.body.classList.remove('is-shaking'), 950);

    if (count === 1) {
      const hint = document.querySelector('.stage__hint');
      if (hint) hint.lastChild.textContent = ' Keep shaking — it only gets wilder.';
    }
  };

  document.querySelectorAll('[data-shake]').forEach((btn) => {
    btn.addEventListener('click', () => globe.shake());
  });

  const themeButtons = Array.from(document.querySelectorAll('[data-theme-btn]'));
  function applyTheme(key) {
    globe.setTheme(key);
    themeButtons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.themeBtn === key ? 'true' : 'false'));
    if (themeNote && THEMES[key]) {
      themeNote.textContent = `${THEMES[key].name} — ${THEMES[key].note}`;
    }
  }
  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn));
  });

  // keyboard: space shakes when the globe has focus
  canvas.addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); globe.shake(); }
  });

  snowOuts.forEach((el) => { el.textContent = (1240).toLocaleString('en-US'); });
}

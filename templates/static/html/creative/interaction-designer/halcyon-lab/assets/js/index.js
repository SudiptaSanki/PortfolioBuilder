/* Home page wiring. */
import { initSite, reduceMotion, whenVisible } from './site.js';
import { GalaxyReveal } from './galaxy.js';
import { initEyes } from './eyes.js';
import { SkyTear } from './skytear.js';
import { Ribbon } from './ribbon.js';
import { ZoomPortal } from './zoom.js';
import { Pond } from './pond.js';

initSite();
initEyes();

const galaxyCanvas = document.querySelector('[data-galaxy]');
let galaxy = null;
if (galaxyCanvas) {
  galaxy = new GalaxyReveal(galaxyCanvas, {
    stars: 150,
    radius: 1,
    speed: 1,
    hint: document.querySelector('[data-galaxy-hint]')
  });
}

const tearRoot = document.querySelector('[data-tear]');
let tear = null;
if (tearRoot) {
  tear = new SkyTear(tearRoot, { initial: 0.58, hoverSeam: 0.72 });
}

const ribbonWrap = document.querySelector('[data-ribbon]');
let ribbon = null;
if (ribbonWrap) {
  const btn = document.querySelector('[data-ribbon-toggle]');
  const label = document.querySelector('[data-ribbon-label]');
  const buildRibbon = () => {
    if (ribbon) return ribbon;
    ribbon = new Ribbon(ribbonWrap);
    window.__halcyon.ribbon = ribbon;
    return ribbon;
  };
  whenVisible(ribbonWrap, (vis) => { if (vis) buildRibbon(); }, '500px');
  if (btn && label) {
    btn.addEventListener('click', () => {
      const deck = buildRibbon();
      const paused = deck.toggle();
      btn.setAttribute('aria-pressed', String(paused));
      label.textContent = paused ? 'Play the reel' : 'Pause the reel';
    });
  }
}

const zoomRoot = document.querySelector('[data-zoom]');
if (zoomRoot) new ZoomPortal(zoomRoot);

const pondRoot = document.querySelector('[data-pond]');
let pond = null;
if (pondRoot) {
  pond = new Pond(pondRoot.querySelector('canvas'), { count: 12, speed: 1, seed: 77 });
  const feed = document.querySelector('[data-pond-feed]');
  const stir = document.querySelector('[data-pond-stir]');
  if (feed) feed.addEventListener('click', () => pond.feed());
  if (stir) stir.addEventListener('click', () => pond.stir());
}

// Recheck canvas geometry once webfonts settle.
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    window.dispatchEvent(new Event('resize'));
  });
}

if (reduceMotion) {
  const hint = document.querySelector('[data-galaxy-hint]');
  if (hint) hint.textContent = 'Galaxy reveal · reduced motion';
  const zoomHint = document.querySelector('.zoom-hint span');
  if (zoomHint) zoomHint.textContent = 'Reduced motion on';
}

// expose for the verification harness
window.__halcyon = { galaxy, tear, ribbon, pond };

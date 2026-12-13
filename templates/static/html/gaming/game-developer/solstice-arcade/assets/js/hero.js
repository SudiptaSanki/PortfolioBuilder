/* Staircase hero — three isometric tiles (the canvases carry data-tile) */
import { drawCartridgeTile, drawArcadeTile, drawStepBars } from './iso.js';
import { Sound, toast, reduceMotion } from './site.js';

const canvases = Array.from(document.querySelectorAll('canvas[data-tile]'));
const scenes = { cartridge: drawCartridgeTile, arcade: drawArcadeTile, steps: drawStepBars };
const instances = [];

function setup(canvas) {
  const kind = canvas.dataset.tile;
  const state = { hot: false, powered: true, visible: false, canvas, kind };
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0;

  function draw(t) {
    const fn = scenes[kind];
    if (!fn || !w || !h) return;
    ctx.save();
    if (kind === 'arcade') fn(ctx, w, h, t, state.powered);
    else fn(ctx, w, h, t, state.hot);
    ctx.restore();
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver((entries) => {
    state.visible = entries[0].isIntersecting;
    if (state.visible) draw(performance.now());
  }, { threshold: 0.04 }).observe(canvas);

  canvas.addEventListener('pointerenter', () => { state.hot = true; });
  canvas.addEventListener('pointerleave', () => { state.hot = false; });

  canvas.addEventListener('click', () => {
    if (kind === 'arcade') {
      state.powered = !state.powered;
      Sound.chime('power');
      toast(state.powered ? 'Cabinet powered' : 'Cabinet in standby',
        state.powered ? '312 power-ons this year · 41 after midnight' : 'Marquee on low glow. Click to start it again.',
        state.powered ? 'trophy' : 'info');
    } else if (kind === 'cartridge') {
      Sound.chime('pick');
      toast('TS-2026 cartridge', '847 hours burned into one label. Handle it by the ribs.', 'info');
    } else {
      Sound.chime('step');
      toast('Heaviest month: June', '96 hours across 41 sessions. December is 68 and climbing.', 'info');
    }
    draw(performance.now());
  });

  canvas.setAttribute('tabindex', '0');
  canvas.setAttribute('role', 'button');
  canvas.setAttribute('aria-label', kind === 'arcade'
    ? 'Interactive isometric arcade cabinet. Press Enter to power it on or off.'
    : kind === 'cartridge'
      ? 'Isometric TS-2026 cartridge. Press Enter to read its label.'
      : 'Isometric staircase of monthly play hours. Press Enter for the peak month.');
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      canvas.click();
    }
  });

  resize();
  return { state, draw };
}

canvases.forEach((c) => instances.push(setup(c)));

if (!reduceMotion.matches) {
  const loop = (t) => {
    instances.forEach(({ state, draw }) => {
      if (state.visible) draw(t);
    });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

import { define } from '../_kit.js';

/* 23 — Golden glitter foil badge
   A pressed foil medallion that tilts under the pointer, catching a specular
   sweep across the gold. Glitter sits on the surface and can be switched off. */

export const meta = {
  slug: 'golden-glitter-foil-badge',
  name: 'Golden glitter foil badge',
  group: 'Festival Lanterns & Cultural Lights',
  blurb: 'A pressed foil medallion with a star, a spun rim and glitter on the surface. The pointer tilts it and drags a specular sweep across the gold; the readout reports the angle.',
  hint: 'tilt the seal'
};

const html = `
<span class="wf-gfb__halo" aria-hidden="true"></span>
<div class="wf-gfb__scene" data-scene>
  <div class="wf-gfb__badge" data-badge>
    <span class="wf-gfb__glare" aria-hidden="true"></span>
    <span class="wf-gfb__glints" data-glints aria-hidden="true"></span>
    <span class="wf-gfb__rim" aria-hidden="true"></span>
    <span class="wf-gfb__star" aria-hidden="true"></span>
    <span class="wf-gfb__type">MIDWINTER</span>
    <span class="wf-gfb__year">MMXXVI</span>
    <span class="wf-gfb__est">EST. 1924 · GILT</span>
  </div>
</div>
<div class="wf-gfb__hud">
  <span>FOIL / BADGE 23</span>
  <span class="wf-gfb__read" data-read>TILT X +00.0° · Y +00.0°</span>
</div>
<p class="wf-gfb__caption">PRESSED BRASS · 0.4MM · HAND-BURNISHED</p>
<div class="wf-gfb__foot">
  <button type="button" class="wf-gfb__btn" data-glitter aria-pressed="true">Glitter</button>
  <span class="wf-gfb__note">MOVE TO CATCH THE LIGHT</span>
</div>
`;

const css = `
.wf-gfb{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F7F0DC;
  background:radial-gradient(110% 100% at 50% 20%,#1D1A13 0%,#121009 52%,#080705 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;--mx:50%;--my:40%}
.wf-gfb *,.wf-gfb *::before,.wf-gfb *::after{box-sizing:border-box}
.wf-gfb__halo{position:absolute;left:50%;top:44%;width:62%;height:62%;transform:translate(-50%,-50%);
  background:radial-gradient(50% 50% at 50% 50%,rgba(228,194,123,.22),rgba(228,194,123,.04) 52%,transparent 72%);
  filter:blur(14px)}
.wf-gfb__scene{position:absolute;left:0;right:0;top:34px;height:200px;display:grid;place-items:center;perspective:800px}
.wf-gfb__badge{position:relative;width:148px;height:148px;border-radius:50%;
  transform-style:preserve-3d;transform:rotateX(calc(var(--ry,0) * -1deg)) rotateY(calc(var(--rx,0) * 1deg));
  transition:transform .18s ease-out;cursor:grab;
  background:
    conic-gradient(from 210deg,#8A6C2C 0deg,#F4DFA6 34deg,#B8933F 76deg,#FFF3CC 118deg,#9A7A33 168deg,#E7C97F 216deg,#7E6126 268deg,#F0DCA0 316deg,#8A6C2C 360deg);
  box-shadow:0 20px 34px -16px rgba(0,0,0,.9),inset 0 0 0 1px rgba(255,244,206,.5),inset 0 8px 14px rgba(255,250,224,.35),inset 0 -10px 18px rgba(60,40,10,.5)}
.wf-gfb__glare{position:absolute;inset:0;border-radius:50%;pointer-events:none;
  background:radial-gradient(60% 60% at var(--mx) var(--my),rgba(255,253,238,.85),rgba(255,247,214,.28) 34%,transparent 62%);
  mix-blend-mode:screen;opacity:.85}
.wf-gfb__glints{position:absolute;inset:0;border-radius:50%;overflow:hidden;pointer-events:none}
.wf-gfb__glint{position:absolute;width:3px;height:3px;border-radius:50%;background:#FFFDF0;
  box-shadow:0 0 6px 2px rgba(255,248,214,.8);animation:wf-gfb-twinkle 2.8s ease-in-out infinite}
@keyframes wf-gfb-twinkle{0%,100%{opacity:0;transform:scale(.4)}45%{opacity:1;transform:scale(1.1)}}
.wf-gfb__rim{position:absolute;inset:11px;border-radius:50%;border:1px solid rgba(74,54,18,.5);
  box-shadow:inset 0 0 0 4px rgba(255,244,206,.16),inset 0 0 18px rgba(90,66,22,.4)}
.wf-gfb__star{position:absolute;left:50%;top:44%;width:44px;height:44px;margin:-22px 0 0 -22px;
  background:linear-gradient(180deg,#6A4E14,#3C2A08);
  clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 93%,50% 71%,21% 93%,32% 57%,2% 35%,39% 35%);
  box-shadow:0 2px 4px rgba(255,248,214,.25)}
.wf-gfb__type{position:absolute;left:0;right:0;top:76px;text-align:center;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.34em;color:#3E2C0A;
  text-indent:.34em}
.wf-gfb__year{position:absolute;left:0;right:0;top:88px;text-align:center;
  font-size:17px;font-weight:600;letter-spacing:.08em;color:#39270A}
.wf-gfb__est{position:absolute;left:0;right:0;bottom:22px;text-align:center;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:5px;letter-spacing:.2em;color:#4A360F}
.wf-gfb__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#8A7A56;pointer-events:none}
.wf-gfb__read{color:#EBD9A4;font-variant-numeric:tabular-nums}
.wf-gfb__caption{position:absolute;left:20px;bottom:48px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.16em;color:#7A6C4C}
.wf-gfb__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-gfb__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 10px;border:1px solid rgba(235,217,164,.34);
  background:transparent;color:#EBD9A4;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-gfb__btn[aria-pressed="true"]{background:rgba(235,217,164,.16)}
.wf-gfb__btn:hover{background:#EBD9A4;color:#211806}
.wf-gfb__btn:focus-visible{outline:1px solid #EBD9A4;outline-offset:2px}
.wf-gfb__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:#6E6044}
.wf-gfb.is-matte .wf-gfb__glint{display:none}
@media (max-width:480px){.wf-gfb__scene{top:30px;height:190px}.wf-gfb__badge{width:132px;height:132px}
  .wf-gfb__caption{display:none}}
`;

const twHtml = `
<div class="wf-gfb relative h-full min-h-[300px] w-full overflow-hidden bg-[#0A0806] font-sans text-[#F7F0DC]">
  <span class="pointer-events-none absolute left-1/2 top-[44%] h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(228,194,123,0.22),rgba(228,194,123,0.04)_52%,transparent_72%)] blur-sm" aria-hidden="true"></span>
  <div class="absolute inset-x-0 top-[30px] grid h-[190px] place-items-center [perspective:800px] sm:top-[34px] sm:h-[200px]" data-scene>
    <div class="wf-gfb__badge relative h-[132px] w-[132px] cursor-grab rounded-full sm:h-[148px] sm:w-[148px]" data-badge>
      <span class="wf-gfb__glare absolute inset-0 rounded-full" aria-hidden="true"></span>
      <span class="absolute inset-0 overflow-hidden rounded-full" data-glints aria-hidden="true"></span>
      <span class="wf-gfb__rim absolute inset-[11px] rounded-full" aria-hidden="true"></span>
      <span class="wf-gfb__star absolute left-1/2 top-[44%] -ml-[22px] -mt-[22px] h-11 w-11" aria-hidden="true"></span>
      <span class="absolute inset-x-0 top-[76px] text-center font-mono text-[7px] tracking-[0.34em] text-[#3E2C0A]">MIDWINTER</span>
      <span class="absolute inset-x-0 top-[88px] text-center text-[17px] font-semibold tracking-[0.08em] text-[#39270A]">MMXXVI</span>
      <span class="absolute inset-x-0 bottom-[22px] text-center font-mono text-[5px] tracking-[0.2em] text-[#4A360F]">EST. 1924 · GILT</span>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#8A7A56]">
    <span>FOIL / BADGE 23</span><span class="tabular-nums text-[#EBD9A4]" data-read>TILT X +00.0° · Y +00.0°</span>
  </div>
  <p class="absolute bottom-12 left-5 m-0 hidden font-mono text-[6.5px] tracking-[0.16em] text-[#7A6C4C] sm:block">PRESSED BRASS · 0.4MM · HAND-BURNISHED</p>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(235,217,164,0.34)] bg-[rgba(235,217,164,0.16)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#EBD9A4]" data-glitter aria-pressed="true">Glitter</button>
    <span class="hidden font-mono text-[6.5px] tracking-[0.14em] text-[#6E6044] sm:inline">MOVE TO CATCH THE LIGHT</span>
  </div>
</div>
`;

const twCss = `
.wf-gfb{--mx:50%;--my:40%}
.wf-gfb__badge{transform-style:preserve-3d;transform:rotateX(calc(var(--ry,0) * -1deg)) rotateY(calc(var(--rx,0) * 1deg));transition:transform .18s ease-out;background:conic-gradient(from 210deg,#8A6C2C 0deg,#F4DFA6 34deg,#B8933F 76deg,#FFF3CC 118deg,#9A7A33 168deg,#E7C97F 216deg,#7E6126 268deg,#F0DCA0 316deg,#8A6C2C 360deg);box-shadow:0 20px 34px -16px rgba(0,0,0,0.9),inset 0 0 0 1px rgba(255,244,206,0.5),inset 0 8px 14px rgba(255,250,224,0.35),inset 0 -10px 18px rgba(60,40,10,0.5)}
.wf-gfb__glare{background:radial-gradient(60% 60% at var(--mx) var(--my),rgba(255,253,238,0.85),rgba(255,247,214,0.28) 34%,transparent 62%);mix-blend-mode:screen;opacity:.85;pointer-events:none}
.wf-gfb__glint{position:absolute;width:3px;height:3px;border-radius:50%;background:#FFFDF0;box-shadow:0 0 6px 2px rgba(255,248,214,0.8);animation:wf-gfb-twinkle 2.8s ease-in-out infinite}
.wf-gfb__rim{border:1px solid rgba(74,54,18,0.5);box-shadow:inset 0 0 0 4px rgba(255,244,206,0.16),inset 0 0 18px rgba(90,66,22,0.4)}
.wf-gfb__star{background:linear-gradient(180deg,#6A4E14,#3C2A08);clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 93%,50% 71%,21% 93%,32% 57%,2% 35%,39% 35%);box-shadow:0 2px 4px rgba(255,248,214,0.25)}
.wf-gfb.is-matte .wf-gfb__glint{display:none}
.wf-gfb__btn{transition:background .25s,color .25s}
.wf-gfb__btn:hover{background:#EBD9A4;color:#211806}
.wf-gfb__btn:focus-visible{outline:1px solid #EBD9A4;outline-offset:2px}
@keyframes wf-gfb-twinkle{0%,100%{opacity:0;transform:scale(.4)}45%{opacity:1;transform:scale(1.1)}}
`;

function setup(root) {
  const scene = root.querySelector('[data-scene]');
  const badge = root.querySelector('[data-badge]');
  const glints = root.querySelector('[data-glints]');
  const read = root.querySelector('[data-read]');
  const glitter = root.querySelector('[data-glitter]');
  if (!scene || !badge) return () => {};
  const ac = new AbortController();
  const made = [];
  let raf = 0;
  let targetX = 0;
  let targetY = 0;
  let tiltX = 0;
  let tiltY = 0;

  for (let i = 0; i < 26; i += 1) {
    const glint = document.createElement('span');
    glint.className = 'wf-gfb__glint';
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * 44;
    glint.style.left = (50 + Math.cos(angle) * radius).toFixed(1) + '%';
    glint.style.top = (50 + Math.sin(angle) * radius).toFixed(1) + '%';
    glint.style.animationDelay = (Math.random() * 2.8).toFixed(2) + 's';
    glint.style.width = (2 + Math.random() * 2).toFixed(1) + 'px';
    glint.style.height = glint.style.width;
    glints.appendChild(glint);
    made.push(glint);
  }

  const paint = () => {
    badge.style.setProperty('--rx', tiltX.toFixed(1));
    badge.style.setProperty('--ry', tiltY.toFixed(1));
    root.style.setProperty('--mx', (50 + tiltX * 1.6).toFixed(1) + '%');
    root.style.setProperty('--my', (50 - tiltY * 1.6).toFixed(1) + '%');
    if (read) {
      const sx = tiltX >= 0 ? '+' : '−';
      const sy = tiltY >= 0 ? '+' : '−';
      read.textContent = 'TILT X ' + sx + Math.abs(tiltX).toFixed(1) + '° · Y ' + sy + Math.abs(tiltY).toFixed(1) + '°';
    }
  };

  const loop = () => {
    tiltX += (targetX - tiltX) * 0.14;
    tiltY += (targetY - tiltY) * 0.14;
    paint();
    if (Math.abs(targetX - tiltX) > 0.05 || Math.abs(targetY - tiltY) > 0.05) {
      raf = requestAnimationFrame(loop);
    } else {
      raf = 0;
    }
  };

  const move = (event) => {
    const rect = scene.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 20;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * -20;
    if (!raf) raf = requestAnimationFrame(loop);
  };

  scene.addEventListener('pointermove', move, { signal: ac.signal });
  scene.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    if (!raf) raf = requestAnimationFrame(loop);
  }, { signal: ac.signal });

  if (glitter) {
    glitter.addEventListener('click', () => {
      const on = glitter.getAttribute('aria-pressed') !== 'true';
      glitter.setAttribute('aria-pressed', on ? 'true' : 'false');
      root.classList.toggle('is-matte', !on);
    }, { signal: ac.signal });
  }

  paint();

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    made.forEach((node) => node.remove());
    root.classList.remove('is-matte');
    root.style.removeProperty('--mx');
    root.style.removeProperty('--my');
    badge.style.removeProperty('--rx');
    badge.style.removeProperty('--ry');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-gfb',
  componentName: 'GoldenGlitterFoilBadge'
});

export const mount = component.mount;
export const code = component.code;
export default component;

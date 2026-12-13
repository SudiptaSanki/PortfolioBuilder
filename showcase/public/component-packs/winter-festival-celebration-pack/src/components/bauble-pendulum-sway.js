import { define } from '../_kit.js';

/* 09 — Bauble pendulum sway
   A single glass bauble on a hook. Drag it and let go: it swings with real
   damping and reports the angle until it settles. Nudge gives it another push. */

export const meta = {
  slug: 'bauble-pendulum-sway',
  name: 'Bauble pendulum sway',
  group: 'Christmas & Advent Interactions',
  blurb: 'A hand-blown bauble on a pine wall. Drag it off-centre and release; gravity and damping take it back, and the readout reports the live angle and swing count.',
  hint: 'drag the bauble'
};

const html = `
<span class="wf-bau__wall" aria-hidden="true"></span>
<span class="wf-bau__beam" aria-hidden="true"></span>
<div class="wf-bau__rig" data-rig>
  <span class="wf-bau__hook" aria-hidden="true"></span>
  <span class="wf-bau__string" aria-hidden="true"></span>
  <button type="button" class="wf-bau__bauble" data-bauble aria-label="Drag the bauble and release">
    <span class="wf-bau__cap" aria-hidden="true"></span>
    <span class="wf-bau__glass">
      <i class="wf-bau__shine" aria-hidden="true"></i>
      <i class="wf-bau__band" aria-hidden="true"></i>
      <em class="wf-bau__mark">NO. 9</em>
    </span>
  </button>
</div>
<div class="wf-bau__hud">
  <span>BAUBLE / PENDULUM 09</span>
  <span class="wf-bau__read" data-read>θ 0.0° · SWING 00</span>
</div>
<div class="wf-bau__foot">
  <p class="wf-bau__note">DRAG AND RELEASE · DAMPING 0.985</p>
  <button type="button" class="wf-bau__btn" data-nudge>Nudge</button>
</div>
`;

const css = `
.wf-bau{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F1EDE3;
  background:radial-gradient(120% 100% at 50% 0%,#151C18 0%,#0C110E 55%,#070907 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;touch-action:none}
.wf-bau *,.wf-bau *::before,.wf-bau *::after{box-sizing:border-box}
.wf-bau__wall{position:absolute;inset:0;
  background:repeating-linear-gradient(90deg,rgba(228,194,123,.05) 0 1px,transparent 1px 34px),
  repeating-linear-gradient(0deg,rgba(0,0,0,.22) 0 1px,transparent 1px 74px)}
.wf-bau__beam{position:absolute;left:0;right:0;top:26px;height:8px;
  background:linear-gradient(180deg,#2A3830,#141C17);box-shadow:0 6px 12px -6px rgba(0,0,0,.8)}
.wf-bau__rig{position:absolute;left:50%;top:30px;width:64px;height:196px;margin-left:-32px;
  transform-origin:top center;transform:translateX(0) rotate(var(--a,0deg));will-change:transform}
.wf-bau__hook{position:absolute;left:50%;top:-4px;width:12px;height:14px;margin-left:-6px;
  border:2px solid #9A8A62;border-bottom:0;border-radius:6px 6px 0 0}
.wf-bau__string{position:absolute;left:50%;top:8px;width:1px;height:112px;margin-left:-.5px;
  background:linear-gradient(180deg,#B7A57A,#6E6248)}
.wf-bau__bauble{position:absolute;left:50%;top:118px;width:64px;height:68px;margin-left:-32px;
  border:0;background:transparent;padding:0;cursor:grab;touch-action:none}
.wf-bau__bauble:active{cursor:grabbing}
.wf-bau__bauble:focus-visible{outline:1px solid #E4C27B;outline-offset:4px;border-radius:50%}
.wf-bau__cap{position:absolute;left:50%;top:-6px;width:18px;height:9px;margin-left:-9px;border-radius:2px 2px 1px 1px;
  background:linear-gradient(90deg,#8C7A50,#D8C48C 46%,#8C7A50)}
.wf-bau__glass{position:absolute;inset:0;border-radius:50%;
  background:
    radial-gradient(circle at 34% 26%,rgba(255,248,232,.95) 0%,rgba(240,232,208,.55) 9%,transparent 22%),
    radial-gradient(circle at 62% 76%,rgba(120,20,30,.5) 0%,transparent 46%),
    radial-gradient(circle at 50% 44%,#D8505A 0%,#A82E3A 46%,#741C27 78%,#4A1018 100%);
  box-shadow:inset -6px -10px 18px rgba(0,0,0,.5),inset 4px 6px 14px rgba(255,220,190,.22),0 16px 24px -12px rgba(0,0,0,.85)}
.wf-bau__shine{position:absolute;left:17%;top:16%;width:26%;height:34%;border-radius:50%;
  background:linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,255,255,0));transform:rotate(-14deg);filter:blur(1px)}
.wf-bau__band{position:absolute;left:0;right:0;top:46%;height:9px;
  background:linear-gradient(180deg,rgba(228,194,123,.9),rgba(160,130,74,.9));
  box-shadow:0 0 0 1px rgba(60,40,10,.25)}
.wf-bau__mark{position:absolute;left:0;right:0;top:56%;text-align:center;font-style:normal;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.16em;color:#2B1808;opacity:.85}
.wf-bau__hud{position:absolute;left:20px;right:20px;top:12px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7E857A;pointer-events:none}
.wf-bau__read{color:#E4C27B;font-variant-numeric:tabular-nums}
.wf-bau__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-bau__note{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#6E756B}
.wf-bau__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 12px;border:1px solid rgba(228,194,123,.36);
  background:rgba(8,10,8,.6);color:#E4C27B;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-bau__btn:hover{background:#E4C27B;color:#171307}
.wf-bau__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
@media (max-width:480px){.wf-bau__rig{top:28px}.wf-bau__note{display:none}}
`;

const twHtml = `
<div class="wf-bau relative h-full min-h-[300px] w-full touch-none overflow-hidden bg-[#090C0A] font-sans text-[#F1EDE3]">
  <span class="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(228,194,123,0.05)_0_1px,transparent_1px_34px),repeating-linear-gradient(0deg,rgba(0,0,0,0.22)_0_1px,transparent_1px_74px)]" aria-hidden="true"></span>
  <span class="absolute inset-x-0 top-[26px] h-2 bg-[linear-gradient(180deg,#2A3830,#141C17)] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.8)]" aria-hidden="true"></span>
  <div class="absolute left-1/2 top-[30px] -ml-8 h-[196px] w-16 origin-top" data-rig>
    <span class="absolute -top-1 left-1/2 -ml-1.5 h-3.5 w-3 rounded-t-md border-2 border-b-0 border-[#9A8A62]" aria-hidden="true"></span>
    <span class="absolute left-1/2 top-2 -ml-px h-28 w-px bg-[linear-gradient(180deg,#B7A57A,#6E6248)]" aria-hidden="true"></span>
    <button type="button" class="absolute left-1/2 top-[118px] -ml-8 h-[68px] w-16 cursor-grab touch-none border-0 bg-transparent p-0" data-bauble aria-label="Drag the bauble and release">
      <span class="absolute -top-1.5 left-1/2 -ml-[9px] h-[9px] w-[18px] rounded-sm bg-[linear-gradient(90deg,#8C7A50,#D8C48C_46%,#8C7A50)]" aria-hidden="true"></span>
      <span class="wf-bau__glass absolute inset-0 rounded-full">
        <i class="wf-bau__shine absolute left-[17%] top-[16%] h-[34%] w-[26%] rounded-full" aria-hidden="true"></i>
        <i class="wf-bau__band absolute inset-x-0 top-[46%] h-[9px]" aria-hidden="true"></i>
        <em class="absolute inset-x-0 top-[56%] text-center font-mono text-[6px] not-italic tracking-[0.16em] text-[#2B1808] opacity-85">NO. 9</em>
      </span>
    </button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 top-3 flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#7E857A]">
    <span>BAUBLE / PENDULUM 09</span><span class="tabular-nums text-[#E4C27B]" data-read>θ 0.0° · SWING 00</span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <p class="m-0 hidden font-mono text-[7px] tracking-[0.14em] text-[#6E756B] sm:block">DRAG AND RELEASE · DAMPING 0.985</p>
    <button type="button" class="ml-auto min-h-[30px] cursor-pointer border border-[rgba(228,194,123,0.36)] bg-[rgba(8,10,8,0.6)] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.15em] text-[#E4C27B]" data-nudge>Nudge</button>
  </div>
</div>
`;

const twCss = `
[data-rig]{transform-origin:top center;transform:rotate(var(--a,0deg));will-change:transform}
.wf-bau__glass{background:radial-gradient(circle at 34% 26%,rgba(255,248,232,0.95) 0%,rgba(240,232,208,0.55) 9%,transparent 22%),radial-gradient(circle at 62% 76%,rgba(120,20,30,0.5) 0%,transparent 46%),radial-gradient(circle at 50% 44%,#D8505A 0%,#A82E3A 46%,#741C27 78%,#4A1018 100%);box-shadow:inset -6px -10px 18px rgba(0,0,0,0.5),inset 4px 6px 14px rgba(255,220,190,0.22),0 16px 24px -12px rgba(0,0,0,0.85)}
.wf-bau__shine{background:linear-gradient(180deg,rgba(255,255,255,0.6),rgba(255,255,255,0));transform:rotate(-14deg);filter:blur(1px)}
.wf-bau__band{background:linear-gradient(180deg,rgba(228,194,123,0.9),rgba(160,130,74,0.9));box-shadow:0 0 0 1px rgba(60,40,10,0.25)}
.wf-bau__btn{transition:background .25s,color .25s}
.wf-bau__btn:hover{background:#E4C27B;color:#171307}
.wf-bau__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
[data-bauble]:focus-visible{outline:1px solid #E4C27B;outline-offset:4px;border-radius:50%}
`;

function setup(root) {
  const rig = root.querySelector('[data-rig]');
  const bauble = root.querySelector('[data-bauble]');
  const read = root.querySelector('[data-read]');
  const nudge = root.querySelector('[data-nudge]');
  if (!rig || !bauble) return () => {};
  const ac = new AbortController();
  let angle = 0;
  let omega = 0;
  let dragging = false;
  let raf = 0;
  let swings = 0;
  let lastSign = 0;
  let lastFrame = 0;

  const pivot = () => {
    const rect = root.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + 38 };
  };

  const paint = () => {
    rig.style.setProperty('--a', angle.toFixed(2) + 'deg');
    root.dataset.angle = angle.toFixed(1);
    if (read) {
      const sign = angle > 0 ? '+' : angle < 0 ? '−' : ' ';
      read.textContent = 'θ ' + sign + Math.abs(angle).toFixed(1) + '° · SWING ' + String(swings).padStart(2, '0');
    }
  };

  const step = (now) => {
    const dt = Math.min(32, now - (lastFrame || now)) / 1000;
    lastFrame = now;
    omega += (-9.8 / 0.42) * Math.sin((angle * Math.PI) / 180) * dt;
    omega *= 0.988;
    angle += omega * dt;
    const sign = Math.sign(angle);
    if (sign && lastSign && sign !== lastSign && Math.abs(angle) > 2.5) swings += 1;
    if (sign) lastSign = sign;
    if (Math.abs(angle) < 0.08 && Math.abs(omega) < 0.08) {
      angle = 0;
      omega = 0;
      paint();
      root.classList.remove('is-swinging');
      raf = 0;
      return;
    }
    paint();
    raf = requestAnimationFrame(step);
  };

  const kick = () => {
    root.classList.add('is-swinging');
    lastFrame = 0;
    if (!raf) raf = requestAnimationFrame(step);
  };

  const start = (event) => {
    dragging = true;
    omega = 0;
    try { bauble.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    root.classList.add('is-swinging');
  };

  const move = (event) => {
    if (!dragging) return;
    const p = pivot();
    const dx = event.clientX - p.x;
    const dy = Math.max(20, event.clientY - p.y);
    angle = Math.max(-52, Math.min(52, (Math.atan2(dx, dy) * 180) / Math.PI));
    paint();
  };

  const end = () => {
    if (!dragging) return;
    dragging = false;
    omega = Math.max(-220, Math.min(220, (angle * 3.6) + 30 * Math.sign(angle || 1)));
    kick();
  };

  bauble.addEventListener('pointerdown', (event) => { start(event); event.preventDefault(); }, { signal: ac.signal });
  bauble.addEventListener('pointermove', move, { signal: ac.signal });
  bauble.addEventListener('pointerup', end, { signal: ac.signal });
  bauble.addEventListener('pointercancel', end, { signal: ac.signal });
  bauble.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { angle = Math.min(52, angle + 14); paint(); }
    if (event.key === 'ArrowLeft') { angle = Math.max(-52, angle - 14); paint(); }
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); end(); }
  }, { signal: ac.signal });

  if (nudge) {
    nudge.addEventListener('click', () => {
      omega += 120 * (angle >= 0 ? 1 : -1);
      kick();
    }, { signal: ac.signal });
  }

  paint();

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    dragging = false;
    raf = 0;
    rig.style.removeProperty('--a');
    root.classList.remove('is-swinging');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-bau',
  componentName: 'BaublePendulumSway'
});

export const mount = component.mount;
export const code = component.code;
export default component;

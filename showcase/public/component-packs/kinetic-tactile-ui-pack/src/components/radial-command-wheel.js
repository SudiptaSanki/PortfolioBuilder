import { define } from '../_kit.js';

/* 03 — Radial command wheel
   Six commands wait on a ring; the hub fans them out along their own angles
   with a 35ms stagger, and picking one logs it in the HUD and folds the ring. */

export const meta = {
  slug: 'radial-command-wheel',
  name: 'Radial command wheel',
  group: 'Kinetic Navigation & Drawers',
  blurb: 'Six commands wait on a ring. The hub fans them out along their own angles with a 35ms stagger; picking one logs it and folds the wheel.',
  hint: 'press the hub'
};

const spokes = [
  ['Search', '270'],
  ['Record', '330'],
  ['Split', '30'],
  ['Export', '90'],
  ['Share', '150'],
  ['Mute', '210']
];

const html = `
<div class="gx-rcw__stage" data-stage>
  <div class="gx-rcw__hud"><span>WHEEL / 03</span><span data-read>IDLE</span></div>
  <div class="gx-rcw__orbit" data-orbit aria-hidden="true">
${spokes.map(([label, angle]) => `    <button class="gx-rcw__spoke" type="button" data-spoke data-angle="${angle}" data-label="${label}" tabindex="-1"><i></i><span>${label}</span></button>`).join('\n')}
  </div>
  <button class="gx-rcw__hub" type="button" data-hub aria-expanded="false" aria-label="Open command wheel">
    <span class="gx-rcw__hubCross" aria-hidden="true"></span>
    <span class="gx-rcw__hubLabel">COMMAND</span>
  </button>
  <div class="gx-rcw__hint"><span>PRESS THE HUB</span><span>6 ACTIONS</span></div>
</div>
`;

const css = `
.gx-rcw{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(72% 72% at 50% 50%,#171717 0%,#0F0F0F 55%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-rcw *,.gx-rcw *::before,.gx-rcw *::after{box-sizing:border-box}
.gx-rcw__stage{position:absolute;inset:0}
.gx-rcw__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;color:#767771;z-index:3}
.gx-rcw__hud [data-read]{color:#FF6A3D;transition:color .3s}
.gx-rcw__hud [data-read].is-done{color:#A9E8C4}
.gx-rcw__orbit{position:absolute;left:50%;top:50%;width:0;height:0}
.gx-rcw__orbit::before{content:"";position:absolute;left:-104px;top:-104px;width:208px;height:208px;border-radius:50%;
  border:1px dashed rgba(236,234,227,.13);opacity:0;transform:scale(.8);
  transition:opacity .45s,transform .6s cubic-bezier(.16,1,.3,1)}
.gx-rcw.is-open .gx-rcw__orbit::before{opacity:1;transform:none}
.gx-rcw__spoke{position:absolute;left:0;top:0;display:flex;align-items:center;gap:7px;padding:6px 11px;
  border:1px solid rgba(236,234,227,.16);border-radius:999px;background:rgba(20,20,20,.94);
  color:#C9CAC4;font:inherit;font-size:11px;letter-spacing:-.005em;cursor:pointer;white-space:nowrap;
  transform:translate(-50%,-50%) scale(.3);opacity:0;pointer-events:none;
  transition:transform .52s cubic-bezier(.16,1,.3,1),opacity .32s,color .25s,border-color .25s,background .25s}
.gx-rcw__spoke i{width:5px;height:5px;border-radius:50%;background:#5F605B;transition:background .25s,box-shadow .25s}
.gx-rcw__spoke:hover{color:#0E0E0E;background:#ECEAE3;border-color:#ECEAE3}
.gx-rcw__spoke:hover i{background:#FF6A3D}
.gx-rcw__spoke:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.4)}
.gx-rcw.is-open .gx-rcw__spoke{opacity:1;pointer-events:auto;transform:translate(calc(-50% + var(--x,0px)),calc(-50% + var(--y,0px))) scale(1)}
.gx-rcw__spoke.is-picked{background:#A9E8C4;border-color:#A9E8C4;color:#0B2418}
.gx-rcw__spoke.is-picked i{background:#0B2418}
.gx-rcw__hub{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:104px;height:104px;
  border:1px solid rgba(236,234,227,.22);border-radius:50%;background:radial-gradient(120% 120% at 30% 20%,#232323,#101010 70%);
  color:#ECEAE3;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
  box-shadow:0 18px 44px rgba(0,0,0,.55),inset 0 1px 0 rgba(236,234,227,.07);z-index:2;
  transition:border-color .3s,box-shadow .3s,transform .2s}
.gx-rcw__hub:hover{border-color:rgba(255,106,61,.7);box-shadow:0 18px 44px rgba(0,0,0,.55),0 0 0 8px rgba(255,106,61,.06)}
.gx-rcw__hub:active{transform:translate(-50%,-50%) scale(.97)}
.gx-rcw__hub:focus-visible{outline:none;box-shadow:0 0 0 3px rgba(255,106,61,.45)}
.gx-rcw__hubCross{position:relative;width:22px;height:22px;transition:transform .45s cubic-bezier(.16,1,.3,1)}
.gx-rcw__hubCross::before,.gx-rcw__hubCross::after{content:"";position:absolute;left:50%;top:50%;background:#ECEAE3;transform:translate(-50%,-50%)}
.gx-rcw__hubCross::before{width:22px;height:1px}
.gx-rcw__hubCross::after{width:1px;height:22px}
.gx-rcw.is-open .gx-rcw__hubCross{transform:rotate(45deg)}
.gx-rcw.is-open .gx-rcw__hubCross::before,.gx-rcw.is-open .gx-rcw__hubCross::after{background:#FF6A3D}
.gx-rcw__hubLabel{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.2em;color:#8A8B85}
.gx-rcw__hint{position:absolute;left:20px;right:20px;bottom:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;color:#5F605B}
@media (max-width:420px){.gx-rcw__spoke{font-size:10px;padding:5px 9px}.gx-rcw__hub{width:92px;height:92px}}
`;

const twHtml = `
<div class="gx-rcw relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-x-5 top-4 z-[3] flex justify-between font-mono text-[8.5px] tracking-[0.16em] text-[#767771]">
    <span>WHEEL / 03</span><span class="text-[#FF6A3D]" data-read>IDLE</span>
  </div>
  <div class="absolute left-1/2 top-1/2 h-0 w-0" data-orbit aria-hidden="true">
    <button class="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 scale-[0.3] items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(236,234,227,0.16)] bg-[#141414] px-2.5 py-1.5 text-[11px] text-[#C9CAC4] opacity-0 transition-all duration-500 hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-spoke data-angle="270" data-label="Search" tabindex="-1"><i class="h-1 w-1 rounded-full bg-[#5F605B]"></i><span>Search</span></button>
    <button class="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 scale-[0.3] items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(236,234,227,0.16)] bg-[#141414] px-2.5 py-1.5 text-[11px] text-[#C9CAC4] opacity-0 transition-all duration-500 hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-spoke data-angle="330" data-label="Record" tabindex="-1"><i class="h-1 w-1 rounded-full bg-[#5F605B]"></i><span>Record</span></button>
    <button class="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 scale-[0.3] items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(236,234,227,0.16)] bg-[#141414] px-2.5 py-1.5 text-[11px] text-[#C9CAC4] opacity-0 transition-all duration-500 hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-spoke data-angle="30" data-label="Split" tabindex="-1"><i class="h-1 w-1 rounded-full bg-[#5F605B]"></i><span>Split</span></button>
    <button class="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 scale-[0.3] items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(236,234,227,0.16)] bg-[#141414] px-2.5 py-1.5 text-[11px] text-[#C9CAC4] opacity-0 transition-all duration-500 hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-spoke data-angle="90" data-label="Export" tabindex="-1"><i class="h-1 w-1 rounded-full bg-[#5F605B]"></i><span>Export</span></button>
    <button class="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 scale-[0.3] items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(236,234,227,0.16)] bg-[#141414] px-2.5 py-1.5 text-[11px] text-[#C9CAC4] opacity-0 transition-all duration-500 hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-spoke data-angle="150" data-label="Share" tabindex="-1"><i class="h-1 w-1 rounded-full bg-[#5F605B]"></i><span>Share</span></button>
    <button class="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 scale-[0.3] items-center gap-1.5 whitespace-nowrap rounded-full border border-[rgba(236,234,227,0.16)] bg-[#141414] px-2.5 py-1.5 text-[11px] text-[#C9CAC4] opacity-0 transition-all duration-500 hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-spoke data-angle="210" data-label="Mute" tabindex="-1"><i class="h-1 w-1 rounded-full bg-[#5F605B]"></i><span>Mute</span></button>
  </div>
  <button class="absolute left-1/2 top-1/2 z-[2] flex h-[104px] w-[104px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1.5 rounded-full border border-[rgba(236,234,227,0.22)] bg-[#151515] text-[#ECEAE3] shadow-[0_18px_44px_rgba(0,0,0,0.55)] transition-colors hover:border-[rgba(255,106,61,0.7)]" type="button" data-hub aria-expanded="false" aria-label="Open command wheel">
    <span class="relative h-[22px] w-[22px] transition-transform duration-500" aria-hidden="true"><b class="absolute left-0 top-1/2 block h-px w-full -translate-y-1/2 bg-current"></b><b class="absolute left-1/2 top-0 block h-full w-px -translate-x-1/2 bg-current"></b></span>
    <span class="font-mono text-[7.5px] tracking-[0.2em] text-[#8A8B85]">COMMAND</span>
  </button>
  <div class="absolute inset-x-5 bottom-4 flex justify-between font-mono text-[8.5px] tracking-[0.16em] text-[#5F605B]"><span>PRESS THE HUB</span><span>6 ACTIONS</span></div>
</div>
`;

const twCss = `
.gx-rcw [data-spoke]{transform:translate(-50%,-50%) scale(0.3);opacity:0;pointer-events:none;transition:transform .5s cubic-bezier(.16,1,.3,1),opacity .3s}
.gx-rcw.is-open [data-spoke]{opacity:1;pointer-events:auto;transform:translate(calc(-50% + var(--x,0px)),calc(-50% + var(--y,0px))) scale(1)}
.gx-rcw [data-orbit]::before{content:"";position:absolute;left:-104px;top:-104px;width:208px;height:208px;border-radius:50%;border:1px dashed rgba(236,234,227,0.13);opacity:0;transform:scale(.8);transition:opacity .45s,transform .6s cubic-bezier(.16,1,.3,1)}
.gx-rcw.is-open [data-orbit]::before{opacity:1;transform:none}
.gx-rcw.is-open [data-hub] span:first-child{transform:rotate(45deg)}
.gx-rcw.is-open [data-hub] b{background:#FF6A3D}
.gx-rcw [data-spoke].is-picked{background:#A9E8C4;border-color:#A9E8C4;color:#0B2418}
`;

function setup(root) {
  const hub = root.querySelector('[data-hub]');
  const spokes = Array.from(root.querySelectorAll('[data-spoke]'));
  const read = root.querySelector('[data-read]');
  if (!hub || !spokes.length) return () => {};
  const ac = new AbortController();
  let open = false;

  const lay = () => {
    spokes.forEach((spoke, index) => {
      const angle = (parseFloat(spoke.getAttribute('data-angle')) * Math.PI) / 180;
      const radius = 100;
      spoke.style.setProperty('--x', Math.cos(angle) * radius + 'px');
      spoke.style.setProperty('--y', Math.sin(angle) * radius + 'px');
      spoke.style.transitionDelay = open ? index * 35 + 'ms' : (5 - index) * 18 + 'ms';
    });
  };

  const set = (next) => {
    open = next;
    root.classList.toggle('is-open', open);
    hub.setAttribute('aria-expanded', open ? 'true' : 'false');
    spokes.forEach((spoke) => { spoke.tabIndex = open ? 0 : -1; });
    if (read && !read.classList.contains('is-done')) read.textContent = open ? 'READY' : 'IDLE';
    lay();
  };

  hub.addEventListener('click', () => {
    spokes.forEach((spoke) => spoke.classList.remove('is-picked'));
    if (read) read.classList.remove('is-done');
    set(!open);
  }, { signal: ac.signal });

  spokes.forEach((spoke) => {
    spoke.addEventListener('click', () => {
      const name = spoke.getAttribute('data-label') || 'ITEM';
      spokes.forEach((other) => other.classList.remove('is-picked'));
      spoke.classList.add('is-picked');
      if (read) {
        read.textContent = 'PICKED / ' + name.toUpperCase();
        read.classList.add('is-done');
      }
      set(false);
    }, { signal: ac.signal });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) set(false);
  }, { signal: ac.signal });

  return () => {
    ac.abort();
    root.classList.remove('is-open');
    spokes.forEach((spoke) => {
      spoke.style.removeProperty('--x');
      spoke.style.removeProperty('--y');
      spoke.style.transitionDelay = '';
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-rcw',
  componentName: 'RadialCommandWheel'
});

export const mount = component.mount;
export const code = component.code;
export default component;

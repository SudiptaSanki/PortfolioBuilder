import { define } from '../_kit.js';

/* 30 — Zoom into the screen
   Five nested frames held in a real 3D perspective. Zooming moves the
   camera forward through them instead of scaling a picture, so the
   edges keep their true depth. */

export const meta = {
  slug: 'zoom-into-the-screen',
  name: 'Zoom into the screen',
  group: '10 Website Effects',
  blurb: 'Five frames stacked in perspective. Press zoom and the camera travels into the screen, past each window, until the last one fills the view.',
  hint: 'zoom in twice, then use the wheel'
};

const html = `
<div class="gx-zs__stage" data-stage data-depth="1">
  <div class="gx-zs__bar">
    <span class="gx-zs__brand">SIGNAL ROOM</span>
    <span class="gx-zs__read" data-read>DEPTH 1 / 5</span>
  </div>

  <div class="gx-zs__frame" data-frame>
    <div class="gx-zs__world">
      <div class="gx-zs__camera" data-camera>
        <div class="gx-zs__layer" data-layer="0">
          <div class="gx-zs__screen">
            <span class="gx-zs__dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <p class="gx-zs__title">Signal room</p>
            <p class="gx-zs__sub">Layer 01 · the outer window</p>
            <span class="gx-zs__bar1"></span>
            <span class="gx-zs__bar2"></span>
          </div>
        </div>
        <div class="gx-zs__layer" data-layer="1">
          <div class="gx-zs__screen gx-zs__screen--b">
            <span class="gx-zs__dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <p class="gx-zs__title">Relay</p>
            <p class="gx-zs__sub">Layer 02 · patch panel</p>
            <span class="gx-zs__bar1"></span>
            <span class="gx-zs__bar2"></span>
          </div>
        </div>
        <div class="gx-zs__layer" data-layer="2">
          <div class="gx-zs__screen gx-zs__screen--c">
            <span class="gx-zs__dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <p class="gx-zs__title">Decoder</p>
            <p class="gx-zs__sub">Layer 03 · frame buffer</p>
            <span class="gx-zs__bar1"></span>
            <span class="gx-zs__bar2"></span>
          </div>
        </div>
        <div class="gx-zs__layer" data-layer="3">
          <div class="gx-zs__screen gx-zs__screen--d">
            <span class="gx-zs__dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <p class="gx-zs__title">Core</p>
            <p class="gx-zs__sub">Layer 04 · the quiet room</p>
            <span class="gx-zs__bar1"></span>
            <span class="gx-zs__bar2"></span>
          </div>
        </div>
        <div class="gx-zs__layer" data-layer="4">
          <div class="gx-zs__screen gx-zs__screen--e">
            <span class="gx-zs__glow" aria-hidden="true"></span>
            <p class="gx-zs__final">You are here</p>
            <p class="gx-zs__sub">Layer 05 · end of the tunnel</p>
          </div>
        </div>
      </div>
    </div>
    <p class="gx-zs__hint" aria-hidden="true">scroll or press zoom</p>
  </div>

  <div class="gx-zs__ctrl">
    <button class="gx-zs__btn" type="button" data-out aria-label="Zoom out">−</button>
    <div class="gx-zs__meter"><i data-meter></i></div>
    <button class="gx-zs__btn" type="button" data-in aria-label="Zoom in">+</button>
  </div>
</div>
`;

const css = `
.gx-zs{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-zs *,.gx-zs *::before,.gx-zs *::after{box-sizing:border-box}
.gx-zs__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-zs__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-zs__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-zs__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-zs__frame{position:relative;flex:1;min-height:0;overflow:hidden;cursor:zoom-in}
.gx-zs__world{position:absolute;inset:0;perspective:640px;perspective-origin:50% 50%}
.gx-zs__camera{position:absolute;inset:0;transform-style:preserve-3d;
  transition:transform .78s cubic-bezier(.16,1,.3,1)}
.gx-zs__layer{position:absolute;left:50%;top:50%;width:286px;height:164px;margin:-82px 0 0 -143px;
  transform-style:preserve-3d;transition:opacity .5s}
.gx-zs__screen{position:relative;width:100%;height:100%;border:1px solid rgba(53,224,208,.5);border-radius:3px;
  background:linear-gradient(150deg,#0F2A31,#0A151B 62%);padding:12px;overflow:hidden;
  box-shadow:0 0 34px rgba(53,224,208,.14),inset 0 0 40px rgba(53,224,208,.06)}
.gx-zs__screen--b{border-color:rgba(158,140,255,.55);background:linear-gradient(150deg,#1D1733,#0C0A16 62%);
  box-shadow:0 0 34px rgba(158,140,255,.16),inset 0 0 40px rgba(158,140,255,.06)}
.gx-zs__screen--c{border-color:rgba(255,123,168,.55);background:linear-gradient(150deg,#2C1626,#120A10 62%);
  box-shadow:0 0 34px rgba(255,123,168,.16),inset 0 0 40px rgba(255,123,168,.06)}
.gx-zs__screen--d{border-color:rgba(245,180,78,.55);background:linear-gradient(150deg,#2B2312,#12100A 62%);
  box-shadow:0 0 34px rgba(245,180,78,.16),inset 0 0 40px rgba(245,180,78,.06)}
.gx-zs__screen--e{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  border-color:rgba(53,224,208,.8);background:radial-gradient(circle at 50% 42%,rgba(53,224,208,.22),#07141A 68%);
  box-shadow:0 0 60px rgba(53,224,208,.28),inset 0 0 60px rgba(53,224,208,.12)}
.gx-zs__dots{position:absolute;top:8px;left:9px;display:flex;gap:3px}
.gx-zs__dots i{width:3px;height:3px;border-radius:50%;background:rgba(233,239,246,.28);display:block}
.gx-zs__title{margin:14px 0 3px;font-size:13px;letter-spacing:-.02em;font-weight:500}
.gx-zs__sub{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.1em;
  text-transform:uppercase;color:rgba(233,239,246,.42)}
.gx-zs__bar1,.gx-zs__bar2{position:absolute;left:12px;height:3px;background:rgba(233,239,246,.16);border-radius:2px}
.gx-zs__bar1{bottom:30px;width:52%}
.gx-zs__bar2{bottom:20px;width:32%}
.gx-zs__final{margin:0 0 4px;font-size:15px;letter-spacing:-.03em;font-weight:500;color:#EAFEFC}
.gx-zs__glow{position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,rgba(53,224,208,.22),transparent 60%)}
.gx-zs__hint{position:absolute;left:50%;bottom:9px;transform:translateX(-50%);margin:0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;text-transform:uppercase;
  color:rgba(233,239,246,.3);pointer-events:none}
.gx-zs__ctrl{display:flex;align-items:center;gap:10px;padding:10px 14px 13px;border-top:1px solid rgba(226,238,250,.1)}
.gx-zs__btn{appearance:none;width:26px;height:26px;display:grid;place-items:center;border:1px solid rgba(226,238,250,.2);
  background:transparent;color:#C6D1DC;border-radius:2px;cursor:pointer;font-size:13px;line-height:1;
  transition:border-color .2s,color .2s}
.gx-zs__btn:hover{border-color:rgba(53,224,208,.6);color:#8FF3E9}
.gx-zs__btn:disabled{opacity:.3;cursor:not-allowed}
.gx-zs__meter{flex:1;height:3px;background:#1B232C;border-radius:2px;overflow:hidden}
.gx-zs__meter i{display:block;height:100%;width:20%;background:#35E0D0;border-radius:2px;
  transition:width .6s cubic-bezier(.16,1,.3,1)}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage data-depth="1">
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">SIGNAL ROOM</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>DEPTH 1 / 5</span>
  </div>
  <div class="relative min-h-0 flex-1 cursor-zoom-in overflow-hidden" data-frame>
    <div class="gx-zs__world absolute inset-0 [perspective:640px]">
      <div class="gx-zs__camera absolute inset-0 [transform-style:preserve-3d]" data-camera>
        <div class="gx-zs__layer absolute left-1/2 top-1/2 -ml-[143px] -mt-[82px] h-[164px] w-[286px] [transform-style:preserve-3d]" data-layer="0"><div class="gx-zs__screen"><p class="gx-zs__title">Signal room</p><p class="gx-zs__sub">Layer 01</p></div></div>
        <div class="gx-zs__layer absolute left-1/2 top-1/2 -ml-[143px] -mt-[82px] h-[164px] w-[286px] [transform-style:preserve-3d]" data-layer="1"><div class="gx-zs__screen gx-zs__screen--b"><p class="gx-zs__title">Relay</p><p class="gx-zs__sub">Layer 02</p></div></div>
        <div class="gx-zs__layer absolute left-1/2 top-1/2 -ml-[143px] -mt-[82px] h-[164px] w-[286px] [transform-style:preserve-3d]" data-layer="2"><div class="gx-zs__screen gx-zs__screen--c"><p class="gx-zs__title">Decoder</p><p class="gx-zs__sub">Layer 03</p></div></div>
        <div class="gx-zs__layer absolute left-1/2 top-1/2 -ml-[143px] -mt-[82px] h-[164px] w-[286px] [transform-style:preserve-3d]" data-layer="3"><div class="gx-zs__screen gx-zs__screen--d"><p class="gx-zs__title">Core</p><p class="gx-zs__sub">Layer 04</p></div></div>
        <div class="gx-zs__layer absolute left-1/2 top-1/2 -ml-[143px] -mt-[82px] h-[164px] w-[286px] [transform-style:preserve-3d]" data-layer="4"><div class="gx-zs__screen gx-zs__screen--e"><p class="gx-zs__final">You are here</p><p class="gx-zs__sub">Layer 05</p></div></div>
      </div>
    </div>
    <p class="pointer-events-none absolute bottom-2 left-1/2 m-0 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.16em] text-[rgba(233,239,246,0.3)]" aria-hidden="true">scroll or press zoom</p>
  </div>
  <div class="flex items-center gap-2.5 border-t border-[rgba(226,238,250,0.1)] px-3.5 pb-3 pt-2.5">
    <button class="grid h-[26px] w-[26px] place-items-center rounded-sm border border-[rgba(226,238,250,0.2)] text-[13px] text-[#C6D1DC] hover:border-[rgba(53,224,208,0.6)]" type="button" data-out aria-label="Zoom out">−</button>
    <div class="h-[3px] flex-1 overflow-hidden rounded-sm bg-[#1B232C]"><i class="gx-zs__meter block h-full w-1/5 rounded-sm bg-[#35E0D0]" data-meter></i></div>
    <button class="grid h-[26px] w-[26px] place-items-center rounded-sm border border-[rgba(226,238,250,0.2)] text-[13px] text-[#C6D1DC] hover:border-[rgba(53,224,208,0.6)]" type="button" data-in aria-label="Zoom in">+</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="zoom-into-the-screen"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-zs__screen{position:relative;width:100%;height:100%;border:1px solid rgba(53,224,208,0.5);border-radius:3px;background:linear-gradient(150deg,#0F2A31,#0A151B 62%);padding:12px;overflow:hidden}
.gx-zs__screen--b{border-color:rgba(158,140,255,0.55);background:linear-gradient(150deg,#1D1733,#0C0A16 62%)}
.gx-zs__screen--c{border-color:rgba(255,123,168,0.55);background:linear-gradient(150deg,#2C1626,#120A10 62%)}
.gx-zs__screen--d{border-color:rgba(245,180,78,0.55);background:linear-gradient(150deg,#2B2312,#12100A 62%)}
.gx-zs__screen--e{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-color:rgba(53,224,208,0.8);background:radial-gradient(circle at 50% 42%,rgba(53,224,208,0.22),#07141A 68%)}
.gx-zs__title{margin:14px 0 3px;font-size:13px;font-weight:500;letter-spacing:-0.02em}
.gx-zs__sub{margin:0;font-family:'Commit Mono',monospace;font-size:7px;letter-spacing:.1em;text-transform:uppercase;color:rgba(233,239,246,0.42)}
.gx-zs__final{margin:0 0 4px;font-size:15px;font-weight:500;letter-spacing:-0.03em;color:#EAFEFC}
.gx-zs__meter{transition:width .6s cubic-bezier(.16,1,.3,1)}
.gx-zs__camera{transition:transform .78s cubic-bezier(.16,1,.3,1)}
.gx-zs__layer{transition:opacity .5s}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const camera = root.querySelector('[data-camera]');
  const layers = Array.from(root.querySelectorAll('[data-layer]'));
  const read = root.querySelector('[data-read]');
  const meter = root.querySelector('[data-meter]');
  const inBtn = root.querySelector('[data-in]');
  const outBtn = root.querySelector('[data-out]');
  const ac = new AbortController();
  const signal = ac.signal;

  const GAP = 210;
  let index = 0;

  layers.forEach((layer, i) => {
    layer.style.transform = 'translateZ(' + (-i * GAP) + 'px)';
  });

  function paint() {
    camera.style.transform = 'translateZ(' + (index * GAP) + 'px)';
    layers.forEach((layer, i) => {
      layer.style.opacity = i < index ? '0' : i === index ? '1' : String(Math.max(0.12, 0.65 - (i - index) * 0.13));
    });
    read.textContent = 'DEPTH ' + (index + 1) + ' / ' + layers.length;
    meter.style.width = ((index + 1) / layers.length) * 100 + '%';
    stage.dataset.depth = String(index + 1);
    inBtn.disabled = index === layers.length - 1;
    outBtn.disabled = index === 0;
  }

  function go(next) {
    index = Math.max(0, Math.min(layers.length - 1, next));
    paint();
  }

  inBtn.addEventListener('click', () => go(index + 1), { signal });
  outBtn.addEventListener('click', () => go(index - 1), { signal });

  frame.addEventListener('wheel', (event) => {
    event.preventDefault();
    go(index + (event.deltaY > 0 ? 1 : -1));
  }, { signal, passive: false });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-zs',
  componentName: 'ZoomIntoScreen'
});

export const mount = component.mount;
export const code = component.code;
export default component;

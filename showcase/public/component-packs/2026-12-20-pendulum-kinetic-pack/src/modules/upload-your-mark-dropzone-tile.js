import { define } from '../_kit.js';

/* 21 — Upload-your-mark dropzone tile
   Drop an SVG or PNG logo onto the dashed dropzone (or click Upload mark) and
   it is embossed straight onto the hanging medallion's face as a data URL.
   Three built-in sample marks — Ring, A, Bolt — apply in one click and Reset
   returns to the ring. Dragging a file over the tile lights it up. */

export const meta = {
  slug: 'upload-your-mark-dropzone-tile',
  name: 'Upload-your-mark dropzone tile',
  group: 'Hero & Nav Micro-Interactions',
  blurb: 'A dashed dropzone accepts an SVG or PNG logo by drop or file picker and embosses it straight onto a swinging medallion\u2019s face. Three sample marks apply in one click, dragging a file lights the tile, and Reset returns to the ring.',
  hint: 'drop an image on the tile · Upload mark · sample chips Ring / A / Bolt · Reset'
};

const html = `
<div class="fx-umd__inner" data-root>
  <div class="fx-umd__bg" aria-hidden="true"></div>

  <div class="fx-umd__top">
    <span class="fx-umd__tag"><i aria-hidden="true"></i>MARK DROPZONE · 21</span>
    <span class="fx-umd__read">MARK <b data-mark-read>RING</b></span>
  </div>

  <div class="fx-umd__drop" data-drop>
    <div class="fx-umd__drop-icon" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none"><path d="M24 32V14m0 0-7 7m7-7 7 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10 30v4a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4v-4" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg>
    </div>
    <strong class="fx-umd__drop-title">Drop your mark here</strong>
    <span class="fx-umd__drop-sub">SVG or PNG · embossed on the medallion</span>
    <input class="fx-umd__file" type="file" accept="image/svg+xml,image/png,image/jpeg,image/webp" data-file aria-label="Upload your mark file" />
    <button class="fx-umd__upload" type="button" data-upload>Upload mark</button>
    <div class="fx-umd__samples" role="group" aria-label="Sample marks">
      <button class="fx-umd__sample is-on" type="button" data-sample="ring" aria-pressed="true">Ring</button>
      <button class="fx-umd__sample" type="button" data-sample="a" aria-pressed="false">A</button>
      <button class="fx-umd__sample" type="button" data-sample="bolt" aria-pressed="false">Bolt</button>
      <button class="fx-umd__sample fx-umd__sample--ghost" type="button" data-reset>Reset</button>
    </div>
  </div>

  <div class="fx-umd__preview">
    <div class="fx-umd__preview-bg" aria-hidden="true"></div>
    <svg class="fx-umd__cord" data-cord viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
      <line data-cord-line x1="150" y1="-30" x2="150" y2="120"></line>
      <circle data-cord-dot cx="150" cy="120" r="3"></circle>
    </svg>
    <span class="fx-umd__shadow" data-shadow aria-hidden="true"></span>
    <div class="fx-umd__rig" data-rig aria-hidden="true">
      <div class="fx-umd__tile" data-tile>
        <span class="fx-umd__grommet"></span>
        <span class="fx-umd__gloss"></span>
        <span class="fx-umd__mark fx-umd__mark--ring" data-mark-el>
          <svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="24" stroke="currentColor" stroke-width="8"></circle><circle cx="50" cy="50" r="9" fill="currentColor"></circle></svg>
        </span>
        <span class="fx-umd__mark fx-umd__mark--a" data-mark-el>
          <svg viewBox="0 0 100 100" fill="none"><path d="M28 72 50 28l22 44M38 58h24" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path></svg>
        </span>
        <span class="fx-umd__mark fx-umd__mark--bolt" data-mark-el>
          <svg viewBox="0 0 100 100" fill="none"><path d="M56 22 34 54h16l-6 24 22-32H50z" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"></path></svg>
        </span>
        <img class="fx-umd__uploaded" data-uploaded alt="" hidden />
      </div>
    </div>
    <span class="fx-umd__caption">LIVE EMBOSS · 512px face</span>
  </div>

  <p class="fx-umd__hint">DROP OR PICK · DATA-URL BAKED ONTO THE MEDALLION FACE · NO UPLOAD SERVER</p>
</div>
`;

const css = `
.fx-umd{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none}
.fx-umd,.fx-umd *,.fx-umd *::before,.fx-umd *::after{box-sizing:border-box}
.fx-umd__inner{position:absolute;inset:0;overflow:hidden}
.fx-umd__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(64% 66% at 72% 52%,rgba(198,255,61,.16),transparent 62%),linear-gradient(180deg,#11141B 0%,#08090C 100%)}
.fx-umd__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.12) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 86%);-webkit-mask-image:radial-gradient(72% 72% at 50% 50%,#000,transparent 86%)}

.fx-umd__top{position:absolute;left:16px;right:16px;top:14px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-umd__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-umd__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-umd__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;white-space:nowrap}
.fx-umd__read b{color:#C6FF3D}

.fx-umd__drop{position:absolute;left:4%;top:50px;bottom:34px;width:47%;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;
  padding:12px;border-radius:18px;border:1.6px dashed rgba(198,255,61,.5);background:rgba(198,255,61,.05);text-align:center;
  transition:border-color .25s,background .25s,transform .35s cubic-bezier(.2,1.3,.3,1),box-shadow .3s}
.fx-umd.is-drag .fx-umd__drop{border-color:#C6FF3D;background:rgba(198,255,61,.16);transform:scale(1.025);box-shadow:0 0 0 4px rgba(198,255,61,.18),0 18px 34px rgba(0,0,0,.4)}
.fx-umd__drop-icon{width:38px;height:38px;color:#C6FF3D;display:grid;place-items:center;border-radius:12px;background:rgba(198,255,61,.12);border:1px solid rgba(198,255,61,.34)}
.fx-umd__drop-icon svg{width:24px;height:24px}
.fx-umd__drop-title{font-size:clamp(12px,2.9cqw,15px);font-weight:600;letter-spacing:-.02em;color:#F8FAFC}
.fx-umd__drop-sub{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#8B94A6;line-height:1.4}
.fx-umd__file{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.fx-umd__upload{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:8px 15px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.05em;font-weight:700;outline:none;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,color .22s,box-shadow .28s}
.fx-umd__upload:hover{transform:translateY(-3px) scale(1.04);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 10px 20px rgba(198,255,61,.28)}
.fx-umd__upload:active{transform:scale(.95)}
.fx-umd__upload:focus-visible{outline:2px solid #38BDF8;outline-offset:3px}
.fx-umd__samples{display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:wrap;margin-top:2px}
.fx-umd__sample{appearance:none;border:1px solid rgba(248,250,252,.22);background:rgba(248,250,252,.06);color:#C9D2E0;cursor:pointer;padding:5px 9px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;font-weight:700;letter-spacing:.02em;outline:none;
  transition:transform .28s cubic-bezier(.2,1.5,.4,1),background .2s,color .2s,border-color .2s}
.fx-umd__sample:hover{transform:translateY(-1px);border-color:rgba(198,255,61,.6);color:#C6FF3D}
.fx-umd__sample:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-umd__sample.is-on,.fx-umd__sample[aria-pressed="true"]{background:#C6FF3D;border-color:#C6FF3D;color:#0F1400}
.fx-umd__sample--ghost{background:transparent;color:#8B94A6}
.fx-umd__sample--ghost:hover{color:#FF8A62;border-color:rgba(255,138,98,.6)}

.fx-umd__preview{position:absolute;right:4%;top:50px;bottom:34px;width:41%;z-index:3;border-radius:18px;overflow:hidden;
  border:1px solid rgba(255,255,255,.18);box-shadow:0 18px 34px rgba(0,0,0,.45)}
.fx-umd__preview-bg{position:absolute;inset:0;background:
  radial-gradient(90% 80% at 50% 40%,rgba(255,255,255,.3),transparent 62%),radial-gradient(rgba(15,20,0,.15) 1px,transparent 1.2px);background-size:auto,20px 20px;background-color:#C6FF3D}
.fx-umd__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:2;pointer-events:none}
.fx-umd__cord line{stroke:#0F1400;stroke-width:2.2px;stroke-linecap:round}
.fx-umd__cord circle{fill:#0F1400}
.fx-umd__shadow{position:absolute;left:0;top:0;width:var(--fx-umd-tile);height:var(--fx-umd-tile);border-radius:30%;background:#000;filter:blur(11px);opacity:.34;z-index:1;pointer-events:none;will-change:transform,opacity}
.fx-umd__rig{position:absolute;left:0;top:0;width:var(--fx-umd-tile);height:var(--fx-umd-tile);z-index:4;pointer-events:none;will-change:transform}
.fx-umd__tile{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;display:grid;place-items:center;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.36),transparent 42%),linear-gradient(156deg,#3B4A18 0%,#1B2309 46%,#080B02 100%);
  border:1px solid rgba(255,255,255,.3);color:#C6FF3D;
  box-shadow:inset 0 2px 1px rgba(255,255,255,.44),inset 0 -9px 16px rgba(0,0,0,.62),0 16px 24px rgba(0,0,0,.4)}
.fx-umd__tile::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.14)}
.fx-umd__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-umd__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.58),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen}
.fx-umd__mark{position:absolute;inset:21%;width:58%;height:58%;z-index:1;display:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
.fx-umd__mark svg{display:block;width:100%;height:100%}
.fx-umd__mark--ring{display:block}
.fx-umd[data-mark="a"] .fx-umd__mark--ring{display:none}
.fx-umd[data-mark="a"] .fx-umd__mark--a{display:block}
.fx-umd[data-mark="bolt"] .fx-umd__mark--ring{display:none}
.fx-umd[data-mark="bolt"] .fx-umd__mark--bolt{display:block}
.fx-umd__uploaded{position:absolute;inset:19%;width:62%;height:62%;object-fit:contain;z-index:1;border-radius:8px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.55))}
.fx-umd[data-mark="custom"] .fx-umd__mark{display:none}
.fx-umd__caption{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.3em;color:rgba(15,20,0,.62);z-index:5}
.fx-umd__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:430px){
  .fx-umd__drop{left:3%;width:48%;top:44px;bottom:28px;padding:8px;gap:5px}
  .fx-umd__preview{right:3%;width:42%;top:44px;bottom:28px}
  .fx-umd__drop-icon{width:28px;height:28px}
  .fx-umd__drop-icon svg{width:18px;height:18px}
  .fx-umd__drop-title{font-size:10.5px}
  .fx-umd__drop-sub{display:none}
  .fx-umd__upload{padding:6px 10px;font-size:7.5px}
  .fx-umd__sample{padding:4px 6px;font-size:6.5px}
  .fx-umd__top{left:11px;right:11px;top:11px}
  .fx-umd__tag{font-size:7px;padding:4px 7px}
  .fx-umd__read{display:none}
  .fx-umd__caption{font-size:5.5px;letter-spacing:.18em;bottom:5px}
}
@media (prefers-reduced-motion: reduce){
  .fx-umd__drop,.fx-umd__upload,.fx-umd__sample{transition:none !important}
}
`;

const twHtml = `
<div class="fx-umd__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-umd__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-umd__top pointer-events-none absolute inset-x-4 top-3.5 z-[9] flex items-center justify-between gap-2">
    <span class="fx-umd__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>MARK DROPZONE · 21</span>
    <span class="fx-umd__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">MARK <b data-mark-read>RING</b></span>
  </div>

  <div class="fx-umd__drop absolute bottom-[34px] left-[4%] top-[50px] z-[5] flex w-[47%] flex-col items-center justify-center gap-2 rounded-[18px] p-3 text-center" data-drop>
    <div class="fx-umd__drop-icon grid size-[38px] place-items-center rounded-xl" aria-hidden="true">
      <svg class="size-6" viewBox="0 0 48 48" fill="none"><path d="M24 32V14m0 0-7 7m7-7 7 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10 30v4a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4v-4" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path></svg>
    </div>
    <strong class="fx-umd__drop-title font-semibold">Drop your mark here</strong>
    <span class="fx-umd__drop-sub font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em]">SVG or PNG · embossed on the medallion</span>
    <input class="fx-umd__file" type="file" accept="image/svg+xml,image/png,image/jpeg,image/webp" data-file aria-label="Upload your mark file" />
    <button class="fx-umd__upload cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-3.5 py-2 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-upload>Upload mark</button>
    <div class="fx-umd__samples mt-0.5 flex flex-wrap items-center justify-center gap-1" role="group" aria-label="Sample marks">
      <button class="fx-umd__sample is-on cursor-pointer rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-sample="ring" aria-pressed="true">Ring</button>
      <button class="fx-umd__sample cursor-pointer rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-sample="a" aria-pressed="false">A</button>
      <button class="fx-umd__sample cursor-pointer rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-sample="bolt" aria-pressed="false">Bolt</button>
      <button class="fx-umd__sample fx-umd__sample--ghost cursor-pointer rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-reset>Reset</button>
    </div>
  </div>

  <div class="fx-umd__preview absolute bottom-[34px] right-[4%] top-[50px] z-[3] w-[41%] overflow-hidden rounded-[18px]">
    <div class="fx-umd__preview-bg absolute inset-0" aria-hidden="true"></div>
    <svg class="fx-umd__cord pointer-events-none absolute inset-0 z-[2] size-full overflow-visible" data-cord viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
      <line data-cord-line x1="150" y1="-30" x2="150" y2="120"></line>
      <circle data-cord-dot cx="150" cy="120" r="3"></circle>
    </svg>
    <span class="fx-umd__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow aria-hidden="true"></span>
    <div class="fx-umd__rig pointer-events-none absolute left-0 top-0 z-[4]" data-rig aria-hidden="true">
      <div class="fx-umd__tile absolute inset-0 grid place-items-center rounded-[29%]" data-tile>
        <span class="fx-umd__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
        <span class="fx-umd__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
        <span class="fx-umd__mark fx-umd__mark--ring absolute inset-[21%] z-[1] size-[58%]" data-mark-el><svg class="block size-full" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="24" stroke="currentColor" stroke-width="8"></circle><circle cx="50" cy="50" r="9" fill="currentColor"></circle></svg></span>
        <span class="fx-umd__mark fx-umd__mark--a absolute inset-[21%] z-[1] size-[58%]" data-mark-el><svg class="block size-full" viewBox="0 0 100 100" fill="none"><path d="M28 72 50 28l22 44M38 58h24" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>
        <span class="fx-umd__mark fx-umd__mark--bolt absolute inset-[21%] z-[1] size-[58%]" data-mark-el><svg class="block size-full" viewBox="0 0 100 100" fill="none"><path d="M56 22 34 54h16l-6 24 22-32H50z" stroke="currentColor" stroke-width="6.5" stroke-linejoin="round"></path></svg></span>
        <img class="fx-umd__uploaded absolute inset-[19%] z-[1] size-[62%] rounded-lg object-contain" data-uploaded alt="" hidden />
      </div>
    </div>
    <span class="fx-umd__caption absolute inset-x-0 bottom-2 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.3em]">LIVE EMBOSS · 512px face</span>
  </div>

  <p class="fx-umd__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">DROP OR PICK · DATA-URL BAKED ONTO THE MEDALLION FACE · NO UPLOAD SERVER</p>
</div>
`;

const twCss = css;

function setup(root) {
  const drop = root.querySelector('[data-drop]');
  const fileInput = root.querySelector('[data-file]');
  const uploaded = root.querySelector('[data-uploaded]');
  const markRead = root.querySelector('[data-mark-read]');
  const sampleBtns = Array.from(root.querySelectorAll('[data-sample]'));
  const cordSvg = root.querySelector('[data-cord]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const tile = root.querySelector('[data-tile]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 0 }, L = 1, tileSize = 76;
  let theta = 0.24, rest = 0, vel = 0, disp = 0, velDisp = 0, clock = 0;
  let raf = 0, last = 0, alive = true, mark = 'ring', objectUrl = '';

  function measure() {
    const r = root.getBoundingClientRect();
    const pv = root.querySelector('.fx-umd__preview').getBoundingClientRect();
    W = Math.max(1, pv.width); H = Math.max(1, pv.height);
    tileSize = Math.max(56, Math.min(W * 0.42, H * 0.32, 92));
    K = { x: W / 2, y: -H * 0.1 };
    L = H * 0.58 - K.y;
    cordSvg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    root.style.setProperty('--fx-umd-tile', tileSize.toFixed(1) + 'px');
    render();
  }

  function render() {
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('y1', K.y.toFixed(1));
    line.setAttribute('x2', px.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    tile.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, velDisp * 1.2))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 28 + velDisp * 2.2)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.84).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.26)).toFixed(3) + ') scaleY(' + (0.26 - Math.min(0.08, Math.abs(s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.34 - Math.min(0.14, Math.abs(s) * 0.16)).toFixed(3);
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    rest = 0.28 * Math.sin((clock * 2 * Math.PI) / 3.7);
    velDisp += (-7 * disp - 1.05 * velDisp) * dt;
    disp += velDisp * dt;
    theta = Math.max(-0.95, Math.min(0.95, rest + disp));
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function syncSamples() {
    sampleBtns.forEach((b) => {
      const on = b.dataset.sample === mark;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setMark(next, label) {
    mark = next;
    root.setAttribute('data-mark', next);
    markRead.textContent = label || next.toUpperCase();
    uploaded.hidden = next !== 'custom';
    syncSamples();
    if (!reduce) { disp += 0.04; start(); }
  }

  function readFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (objectUrl && objectUrl.startsWith('blob:')) URL.revokeObjectURL(objectUrl);
      objectUrl = String(reader.result || '');
      uploaded.src = objectUrl;
      uploaded.hidden = false;
      const name = (file.name || 'CUSTOM').replace(/\.[^.]+$/, '').toUpperCase().slice(0, 14);
      setMark('custom', 'CUSTOM · ' + name);
    };
    reader.readAsDataURL(file);
  }

  sampleBtns.forEach((b) => b.addEventListener('click', () => setMark(b.dataset.sample, b.dataset.sample.toUpperCase())));
  root.querySelector('[data-reset]').addEventListener('click', () => {
    uploaded.hidden = true;
    uploaded.removeAttribute('src');
    setMark('ring', 'RING');
  });
  root.querySelector('[data-upload]').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => { if (fileInput.files && fileInput.files[0]) readFile(fileInput.files[0]); });

  function hasFiles(e) {
    const dt = e.dataTransfer;
    if (!dt) return false;
    if (dt.types && Array.from(dt.types).indexOf('Files') >= 0) return true;
    return false;
  }
  root.addEventListener('dragenter', (e) => { e.preventDefault(); root.classList.add('is-drag'); });
  root.addEventListener('dragover', (e) => { e.preventDefault(); root.classList.add('is-drag'); });
  root.addEventListener('dragleave', (e) => {
    if (e.relatedTarget && root.contains(e.relatedTarget)) return;
    root.classList.remove('is-drag');
  });
  root.addEventListener('drop', (e) => {
    e.preventDefault();
    root.classList.remove('is-drag');
    const files = e.dataTransfer && e.dataTransfer.files;
    if (files && files[0]) readFile(files[0]);
    void hasFiles;
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  setMark('ring', 'RING');
  measure();
  if (reduce) { theta = 0.24; render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    if (objectUrl && objectUrl.startsWith('blob:')) URL.revokeObjectURL(objectUrl);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-umd',
  componentName: 'UploadMarkDropzone'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 15 — Tilt-responsive keychain badge
   A split ring and chain links carry a thick 3D badge. Moving the pointer
   tilts the badge on both axes with real depth — the mark and gloss float on
   separate Z planes — while the chain swings with spring lag. Click the badge
   or the face dots to swap between three keychain faces. */

export const meta = {
  slug: 'tilt-responsive-keychain-badge',
  name: 'Tilt-responsive keychain badge',
  group: '3D Glossy Medallions & Tactile Tags',
  blurb: 'A split ring and chain links carry a thick 3D badge that tilts on both axes under the pointer. Its mark and gloss float on separate Z planes, the chain swings with spring lag, and three faces — Member, Studio, Founder — swap on click.',
  hint: 'move pointer to tilt the badge · click badge or dots for a new face'
};

const html = `
<div class="fx-tkb__inner" data-root>
  <div class="fx-tkb__bg" aria-hidden="true"></div>
  <div class="fx-tkb__spot" data-spot aria-hidden="true"></div>

  <div class="fx-tkb__top">
    <span class="fx-tkb__tag"><i aria-hidden="true"></i>KEYCHAIN BADGE · 15</span>
    <span class="fx-tkb__read"><b data-face-read>MEMBER</b> · TILT <b data-tilt>0°</b></span>
  </div>

  <div class="fx-tkb__spotlight" aria-hidden="true"></div>
  <div class="fx-tkb__ring" aria-hidden="true"><i></i></div>
  <span class="fx-tkb__ring-pin" aria-hidden="true"></span>

  <svg class="fx-tkb__chain" data-chain viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-chain-a x1="330" y1="56" x2="330" y2="140"></line>
    <line data-chain-b x1="330" y1="56" x2="330" y2="140"></line>
  </svg>

  <div class="fx-tkb__stage" data-stage>
    <div class="fx-tkb__swing" data-swing>
      <button class="fx-tkb__badge" type="button" data-badge aria-label="Keychain badge: click to change face. Move the pointer to tilt it.">
        <span class="fx-tkb__plate" data-plate>
          <span class="fx-tkb__rim" aria-hidden="true"></span>
          <span class="fx-tkb__gloss" aria-hidden="true"></span>
          <span class="fx-tkb__hole" aria-hidden="true"></span>
          <span class="fx-tkb__label" data-label>MEMBER</span>
          <span class="fx-tkb__mark" data-mark>M</span>
          <span class="fx-tkb__meta" data-meta>SWERVE · 024</span>
          <span class="fx-tkb__barcode" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
        </span>
      </button>
    </div>
  </div>

  <div class="fx-tkb__bottom">
    <div class="fx-tkb__dots" role="group" aria-label="Badge faces">
      <button class="fx-tkb__dot is-on" type="button" data-face-btn="0" aria-pressed="true" aria-label="Member face"></button>
      <button class="fx-tkb__dot" type="button" data-face-btn="1" aria-pressed="false" aria-label="Studio face"></button>
      <button class="fx-tkb__dot" type="button" data-face-btn="2" aria-pressed="false" aria-label="Founder face"></button>
    </div>
    <div class="fx-tkb__actions">
      <button class="fx-tkb__btn" type="button" data-next>Next face →</button>
    </div>
  </div>
  <p class="fx-tkb__hint">ROTATE X · ROTATE Y ±24° · MARK LAYER AT translateZ(26px) · CHAIN LAGS 120ms</p>
</div>
`;

const css = `
.fx-tkb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;--fx-tkb-accent:#C6FF3D}
.fx-tkb,.fx-tkb *,.fx-tkb *::before,.fx-tkb *::after{box-sizing:border-box}
.fx-tkb__inner{position:absolute;inset:0;overflow:hidden}
.fx-tkb__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 66% at 50% 50%,rgba(198,255,61,.15),transparent 62%),radial-gradient(46% 40% at 86% 12%,rgba(56,189,248,.14),transparent 64%),linear-gradient(180deg,#11141B 0%,#08090C 100%)}
.fx-tkb__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.13) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(70% 70% at 50% 52%,#000,transparent 84%);-webkit-mask-image:radial-gradient(70% 70% at 50% 52%,#000,transparent 84%)}
.fx-tkb__spot{position:absolute;left:50%;top:52%;width:360px;height:360px;margin:-180px 0 0 -180px;border-radius:50%;pointer-events:none;filter:blur(44px);
  background:radial-gradient(closest-side,rgba(198,255,61,.3),rgba(56,189,248,.14) 52%,transparent 76%);transition:background .5s;opacity:.9}

.fx-tkb__top{position:absolute;left:16px;right:16px;top:14px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-tkb__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-tkb__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-tkb__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#8B94A6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-tkb__read b{color:#C6FF3D}

.fx-tkb__spotlight{position:absolute;left:50%;top:52px;width:120px;height:20px;margin-left:-60px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.5),transparent);filter:blur(5px);z-index:2;pointer-events:none}
.fx-tkb__ring{position:absolute;left:50%;top:38px;width:36px;height:36px;margin-left:-18px;border-radius:50%;z-index:4;
  border:4px solid transparent;background:conic-gradient(from 200deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC) border-box;
  -webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
  box-shadow:0 2px 5px rgba(0,0,0,.5);transform-origin:50% 50%}
.fx-tkb__ring i{position:absolute;inset:-3px;border-radius:50%;border:1.5px solid rgba(255,255,255,.28);pointer-events:none}
.fx-tkb__ring-pin{position:absolute;left:50%;top:26px;width:12px;height:12px;margin-left:-6px;border-radius:50%;z-index:5;
  background:conic-gradient(from 200deg,#F8FAFC,#7C8798 30%,#F8FAFC 52%,#4B5563 76%,#F8FAFC);box-shadow:inset 0 0 0 3px #0C0F14}

.fx-tkb__chain{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:3;pointer-events:none}
.fx-tkb__chain [data-chain-a]{stroke:#A8B3C5;stroke-width:5px;stroke-linecap:round;stroke-dasharray:6 5}
.fx-tkb__chain [data-chain-b]{stroke:#3A4352;stroke-width:1.6px;stroke-linecap:round;stroke-dasharray:6 5;opacity:.8}

.fx-tkb__stage{position:absolute;left:0;right:0;top:54px;bottom:62px;z-index:6;display:grid;place-items:center;perspective:880px}
.fx-tkb__swing{position:relative;transform-origin:50% -92%;will-change:transform}
.fx-tkb__badge{position:relative;display:block;width:clamp(104px,26cqw,150px);height:clamp(128px,32cqw,184px);padding:0;border:0;background:transparent;cursor:pointer;outline:none;
  transform-style:preserve-3d;perspective:700px;touch-action:manipulation}
.fx-tkb__plate{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:24px;overflow:hidden;
  transform-style:preserve-3d;will-change:transform;
  background:
    radial-gradient(110% 80% at 24% 14%,rgba(255,255,255,.4),transparent 44%),
    linear-gradient(160deg,#2E3A12 0%,#161D06 48%,#070A02 100%);
  border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.42),inset 0 -12px 20px rgba(0,0,0,.64),0 24px 38px rgba(0,0,0,.52),0 0 0 1px rgba(198,255,61,.14);
  transition:box-shadow .4s,filter .35s,border-color .4s}
.fx-tkb__rim{position:absolute;inset:8px;border-radius:17px;border:1px solid rgba(255,255,255,.18);pointer-events:none;
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.16),inset -2px -3px 5px rgba(0,0,0,.45)}
.fx-tkb__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;transform:translateZ(14px);
  background:radial-gradient(56% 40% at var(--sx,30%) var(--sy,18%),rgba(255,255,255,.72),rgba(255,255,255,.14) 42%,transparent 72%);mix-blend-mode:screen;opacity:.9;transition:opacity .3s}
.fx-tkb__hole{position:absolute;left:50%;top:12px;width:15px;height:15px;border-radius:50%;transform:translateX(-50%);z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 4px #0B0D10,0 1px 2px rgba(0,0,0,.6)}
.fx-tkb__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(7px,1.7cqw,8.5px);letter-spacing:.22em;color:#C6FF3D;transform:translateZ(20px);margin-top:14px}
.fx-tkb__mark{font-size:clamp(42px,10.5cqw,62px);font-weight:700;letter-spacing:-.06em;line-height:1;color:#F8FAFC;transform:translateZ(26px);
  text-shadow:0 4px 10px rgba(0,0,0,.55),0 1px 0 rgba(255,255,255,.3);transition:color .35s}
.fx-tkb__meta{font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(6.5px,1.5cqw,8px);letter-spacing:.16em;color:rgba(248,250,252,.66);transform:translateZ(18px)}
.fx-tkb__barcode{display:flex;align-items:flex-end;gap:2px;height:14px;margin-top:4px;transform:translateZ(12px)}
.fx-tkb__barcode i{display:block;width:1.6px;height:100%;background:rgba(248,250,252,.55);border-radius:1px}
.fx-tkb__barcode i:nth-child(2n){height:62%}
.fx-tkb__barcode i:nth-child(3n){height:84%}
.fx-tkb__barcode i:nth-child(5n){height:44%}

.fx-tkb[data-face="1"]{--fx-tkb-accent:#38BDF8}
.fx-tkb[data-face="1"] .fx-tkb__plate{background:radial-gradient(110% 80% at 24% 14%,rgba(255,255,255,.4),transparent 44%),linear-gradient(160deg,#123047 0%,#0A1B2C 48%,#03080F 100%);box-shadow:inset 0 2px 1px rgba(255,255,255,.42),inset 0 -12px 20px rgba(0,0,0,.64),0 24px 38px rgba(0,0,0,.52),0 0 0 1px rgba(56,189,248,.26)}
.fx-tkb[data-face="1"] .fx-tkb__label{color:#38BDF8}
.fx-tkb[data-face="1"] .fx-tkb__spot{background:radial-gradient(closest-side,rgba(56,189,248,.34),rgba(198,255,61,.1) 52%,transparent 76%)}
.fx-tkb[data-face="1"] .fx-tkb__tag i{background:#38BDF8;box-shadow:0 0 9px #38BDF8}
.fx-tkb[data-face="2"]{--fx-tkb-accent:#FF4D1C}
.fx-tkb[data-face="2"] .fx-tkb__plate{background:radial-gradient(110% 80% at 24% 14%,rgba(255,255,255,.38),transparent 44%),linear-gradient(160deg,#4A1A0B 0%,#240B04 48%,#0C0300 100%);box-shadow:inset 0 2px 1px rgba(255,255,255,.42),inset 0 -12px 20px rgba(0,0,0,.64),0 24px 38px rgba(0,0,0,.52),0 0 0 1px rgba(255,77,28,.3)}
.fx-tkb[data-face="2"] .fx-tkb__label{color:#FF8A62}
.fx-tkb[data-face="2"] .fx-tkb__spot{background:radial-gradient(closest-side,rgba(255,77,28,.36),rgba(198,255,61,.08) 52%,transparent 76%)}
.fx-tkb[data-face="2"] .fx-tkb__tag i{background:#FF4D1C;box-shadow:0 0 9px #FF4D1C}
.fx-tkb[data-face="2"] .fx-tkb__read b{color:#FF8A62}

.fx-tkb__badge:hover .fx-tkb__plate,.fx-tkb.is-hover .fx-tkb__plate{filter:brightness(1.12);box-shadow:inset 0 2px 1px rgba(255,255,255,.55),inset 0 -12px 20px rgba(0,0,0,.64),0 28px 42px rgba(0,0,0,.56),0 0 0 2px var(--fx-tkb-accent)}
.fx-tkb__badge:hover .fx-tkb__gloss{opacity:1}
.fx-tkb__badge:focus-visible .fx-tkb__plate{box-shadow:0 0 0 3px #38BDF8,0 0 0 7px rgba(56,189,248,.24),inset 0 2px 1px rgba(255,255,255,.44),0 24px 38px rgba(0,0,0,.5)}
.fx-tkb.is-swap .fx-tkb__plate{animation:fx-tkb-pop .45s cubic-bezier(.2,1.4,.4,1,1)}

.fx-tkb__bottom{position:absolute;left:14px;right:14px;bottom:26px;z-index:9;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.fx-tkb__dots{display:flex;align-items:center;gap:7px}
.fx-tkb__dot{appearance:none;width:14px;height:14px;border-radius:50%;border:1px solid rgba(248,250,252,.35);background:rgba(248,250,252,.1);cursor:pointer;padding:0;outline:none;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,box-shadow .25s}
.fx-tkb__dot:hover{transform:scale(1.25);border-color:#C6FF3D;background:rgba(198,255,61,.3);box-shadow:0 0 0 4px rgba(198,255,61,.12)}
.fx-tkb__dot:focus-visible{outline:2px solid #38BDF8;outline-offset:3px}
.fx-tkb__dot.is-on,.fx-tkb__dot[aria-pressed="true"]{background:#C6FF3D;border-color:#C6FF3D;box-shadow:0 0 10px rgba(198,255,61,.6)}
.fx-tkb__actions{display:flex;align-items:center;gap:6px}
.fx-tkb__btn{appearance:none;border:1px solid #C6FF3D;background:#C6FF3D;color:#0F1400;cursor:pointer;padding:7px 12px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.04em;font-weight:700;
  transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .22s,box-shadow .25s}
.fx-tkb__btn:hover{transform:translateY(-2px);background:#F8FAFC;border-color:#F8FAFC;box-shadow:0 8px 18px rgba(198,255,61,.24)}
.fx-tkb__btn:active{transform:scale(.95)}
.fx-tkb__btn:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-tkb__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@keyframes fx-tkb-pop{0%{transform:scale(.94) rotateZ(-2deg)}62%{transform:scale(1.04) rotateZ(1deg)}100%{transform:none}}
@container (max-width:400px){
  .fx-tkb__read{display:none}
  .fx-tkb__stage{top:44px;bottom:62px}
  .fx-tkb__btn{padding:6px 9px;font-size:7.5px}
  .fx-tkb__bottom{bottom:24px}
  .fx-tkb__top{left:11px;right:11px;top:11px}
  .fx-tkb__tag{font-size:7px;padding:4px 7px}
  .fx-tkb__ring{top:32px}
  .fx-tkb__ring-pin{top:20px}
}
@media (prefers-reduced-motion: reduce){
  .fx-tkb__plate,.fx-tkb__gloss,.fx-tkb__dot,.fx-tkb__btn{transition:none !important}
  .fx-tkb.is-swap .fx-tkb__plate{animation:none}
}
`;

const twHtml = `
<div class="fx-tkb__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-tkb__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <div class="fx-tkb__spot pointer-events-none absolute left-1/2 top-[52%] size-[360px] -ml-[180px] -mt-[180px] rounded-full" data-spot aria-hidden="true"></div>

  <div class="fx-tkb__top pointer-events-none absolute inset-x-4 top-3.5 z-[9] flex items-center justify-between gap-2">
    <span class="fx-tkb__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>KEYCHAIN BADGE · 15</span>
    <span class="fx-tkb__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]"><b data-face-read>MEMBER</b> · TILT <b data-tilt>0°</b></span>
  </div>

  <div class="fx-tkb__spotlight pointer-events-none absolute left-1/2 top-[52px] -ml-[60px] h-5 w-[120px] rounded-full" aria-hidden="true"></div>
  <div class="fx-tkb__ring absolute left-1/2 top-[38px] -ml-[18px] size-9 rounded-full" aria-hidden="true"><i></i></div>
  <span class="fx-tkb__ring-pin absolute left-1/2 top-[26px] -ml-1.5 size-3 rounded-full" aria-hidden="true"></span>

  <svg class="fx-tkb__chain pointer-events-none absolute inset-0 z-[3] size-full overflow-visible" data-chain viewBox="0 0 660 432" preserveAspectRatio="none" aria-hidden="true">
    <line data-chain-a x1="330" y1="56" x2="330" y2="140"></line>
    <line data-chain-b x1="330" y1="56" x2="330" y2="140"></line>
  </svg>

  <div class="fx-tkb__stage absolute inset-x-0 bottom-[62px] top-[54px] z-[6] grid place-items-center" data-stage>
    <div class="fx-tkb__swing relative" data-swing>
      <button class="fx-tkb__badge relative block cursor-pointer touch-manipulation border-0 bg-transparent p-0 outline-none" type="button" data-badge aria-label="Keychain badge: click to change face. Move the pointer to tilt it.">
        <span class="fx-tkb__plate absolute inset-0 flex flex-col items-center justify-center gap-1 overflow-hidden rounded-3xl" data-plate>
          <span class="fx-tkb__rim pointer-events-none absolute inset-2 rounded-[17px] border" aria-hidden="true"></span>
          <span class="fx-tkb__gloss pointer-events-none absolute inset-0 rounded-[inherit]" aria-hidden="true"></span>
          <span class="fx-tkb__hole absolute left-1/2 top-3 z-[3] size-[15px] -translate-x-1/2 rounded-full" aria-hidden="true"></span>
          <span class="fx-tkb__label mt-3.5 font-[Commit_Mono,ui-monospace,monospace] tracking-[0.22em]" data-label>MEMBER</span>
          <span class="fx-tkb__mark font-bold leading-none" data-mark>M</span>
          <span class="fx-tkb__meta font-[Commit_Mono,ui-monospace,monospace] tracking-[0.16em]" data-meta>SWERVE · 024</span>
          <span class="fx-tkb__barcode mt-1 flex h-3.5 items-end gap-0.5" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
        </span>
      </button>
    </div>
  </div>

  <div class="fx-tkb__bottom absolute inset-x-3.5 bottom-6 z-[9] flex flex-wrap items-center justify-between gap-2">
    <div class="fx-tkb__dots flex items-center gap-2" role="group" aria-label="Badge faces">
      <button class="fx-tkb__dot is-on size-3.5 cursor-pointer rounded-full border p-0 outline-none" type="button" data-face-btn="0" aria-pressed="true" aria-label="Member face"></button>
      <button class="fx-tkb__dot size-3.5 cursor-pointer rounded-full border p-0 outline-none" type="button" data-face-btn="1" aria-pressed="false" aria-label="Studio face"></button>
      <button class="fx-tkb__dot size-3.5 cursor-pointer rounded-full border p-0 outline-none" type="button" data-face-btn="2" aria-pressed="false" aria-label="Founder face"></button>
    </div>
    <div class="fx-tkb__actions flex items-center gap-1.5">
      <button class="fx-tkb__btn cursor-pointer rounded-full border border-[#C6FF3D] bg-[#C6FF3D] px-3 py-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] font-bold text-[#0F1400]" type="button" data-next>Next face →</button>
    </div>
  </div>
  <p class="fx-tkb__hint pointer-events-none absolute inset-x-0 bottom-2.5 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">ROTATE X · ROTATE Y ±24° · MARK LAYER AT translateZ(26px) · CHAIN LAGS 120ms</p>
</div>
`;

const twCss = css;

function setup(root) {
  const spot = root.querySelector('[data-spot]');
  const chainA = root.querySelector('[data-chain-a]');
  const chainB = root.querySelector('[data-chain-b]');
  const svg = root.querySelector('[data-chain]');
  const swing = root.querySelector('[data-swing]');
  const badge = root.querySelector('[data-badge]');
  const plate = root.querySelector('[data-plate]');
  const labelEl = root.querySelector('[data-label]');
  const markEl = root.querySelector('[data-mark]');
  const metaEl = root.querySelector('[data-meta]');
  const faceRead = root.querySelector('[data-face-read]');
  const tiltEl = root.querySelector('[data-tilt]');
  const faceBtns = Array.from(root.querySelectorAll('[data-face-btn]'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FACES = [
    { label: 'MEMBER', mark: 'M', meta: 'SWERVE · 024' },
    { label: 'STUDIO', mark: 'S', meta: 'SWERVE · 012' },
    { label: 'FOUNDER', mark: 'F', meta: 'SWERVE · 001' }
  ];

  let W = 1, H = 1, K = { x: 0, y: 56 }, chainLen = 84, badgeW = 132, badgeH = 164;
  let rx = 0, ry = 0, vx = 0, vy = 0, tx = 0, ty = 0, ang = 0, angTarget = 0, angVel = 0, clock = 0;
  let face = 0, raf = 0, last = 0, alive = true;

  function measure() {
    const r = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    const br = badge.getBoundingClientRect();
    badgeW = Math.max(100, br.width); badgeH = Math.max(120, br.height);
    K = { x: W / 2, y: W < 420 ? 52 : 56 };
    svg.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H.toFixed(0));
    // find badge top y in stage-rest position through layout: stage grid centers it
    render();
  }

  function badgeTop() {
    const r = badge.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    return r.top - rr.top;
  }

  function render() {
    const topY = badgeTop() || K.y + 90;
    const cx = K.x + Math.sin(ang) * chainLen;
    const cy = topY + 4;
    chainA.setAttribute('x1', K.x.toFixed(1)); chainA.setAttribute('y1', (K.y + 12).toFixed(1));
    chainA.setAttribute('x2', (cx + Math.sin(ang) * 6).toFixed(1)); chainA.setAttribute('y2', (cy - Math.cos(ang) * 6).toFixed(1));
    chainB.setAttribute('x1', K.x.toFixed(1)); chainB.setAttribute('y1', (K.y + 12).toFixed(1));
    chainB.setAttribute('x2', (cx + Math.sin(ang) * 6).toFixed(1)); chainB.setAttribute('y2', (cy - Math.cos(ang) * 6).toFixed(1));
    swing.style.transform = 'translate3d(' + (Math.sin(ang) * chainLen * 0.5).toFixed(2) + 'px,0,0) rotate(' + (ang * 8).toFixed(3) + 'deg)';
    plate.style.transform = 'rotateX(' + (-rx).toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
    tiltEl.textContent = Math.round(Math.hypot(rx, ry)) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    vx += ((tx - rx) * 80 - vx * 9.5) * dt;
    vy += ((ty - ry) * 80 - vy * 9.5) * dt;
    rx += vx * dt; ry += vy * dt;
    const idle = 0.05 * Math.sin(clock * 1.5);
    angTarget = angTarget * 0.0 + (tx * 0.028 + idle);
    angVel += ((angTarget - ang) * 42 - angVel * 7) * dt;
    ang += angVel * dt;
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function onMove(e) {
    const r = root.getBoundingClientRect();
    const px = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
    const py = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
    tx = Math.max(-22, Math.min(22, px * 44));
    ty = Math.max(-24, Math.min(24, -py * 44));
    plate.style.setProperty('--sx', (30 + px * 40).toFixed(1) + '%');
    plate.style.setProperty('--sy', (20 + py * 30).toFixed(1) + '%');
    if (reduce) { rx = tx; ry = ty; render(); return; }
    start();
  }
  function onLeave() {
    tx = 0; ty = 0;
    if (reduce) { rx = 0; ry = 0; render(); } else start();
  }

  function setFace(index, animate) {
    face = (index + FACES.length) % FACES.length;
    const f = FACES[face];
    root.setAttribute('data-face', String(face));
    labelEl.textContent = f.label;
    markEl.textContent = f.mark;
    metaEl.textContent = f.meta;
    faceRead.textContent = f.label;
    faceBtns.forEach((b, i) => {
      const on = i === face;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (animate && !reduce) {
      root.classList.remove('is-swap'); void root.offsetWidth; root.classList.add('is-swap');
    }
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  badge.addEventListener('click', () => setFace(face + 1, true));
  badge.addEventListener('pointerenter', () => root.classList.add('is-hover'));
  badge.addEventListener('pointerleave', () => root.classList.remove('is-hover'));
  badge.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      tx = Math.max(-22, Math.min(22, tx + (e.key === 'ArrowRight' ? 8 : -8)));
      if (reduce) { rx = tx; render(); } else start();
    }
  });
  faceBtns.forEach((b) => b.addEventListener('click', () => setFace(Number(b.dataset.faceBtn), true)));
  root.querySelector('[data-next]').addEventListener('click', () => setFace(face + 1, true));

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  setFace(0, false);
  measure();
  if (reduce) { ang = 0.04; render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tkb',
  componentName: 'TiltResponsiveKeychainBadge'
});

export const mount = component.mount;
export const code = component.code;
export default component;

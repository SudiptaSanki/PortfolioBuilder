import { define } from '../_kit.js';

/* 21 — Vault contactless payment
   A 3D metal card tilts under the pointer. Tapping Pay fires NFC wave arcs,
   eases the card forward and draws a spring check seal with a receipt line. */

export const meta = {
  slug: 'vault-contactless-payment',
  name: 'Vault contactless payment',
  group: 'Counters, Vault & Loaders',
  blurb: 'A pointer-tilted 3D payment card with NFC wave arcs and a tap-to-pay sequence: the waves pulse, the card pushes in, and a checkmark seal draws over an approved receipt.',
  hint: 'move the pointer to tilt the card · click Tap to pay · Pay again resets'
};

const html = `
<div class="fx-vcp__inner" data-root>
  <div class="fx-vcp__wall" aria-hidden="true"><i></i><i></i></div>
  <div class="fx-vcp__top">
    <span class="fx-vcp__tag"><i aria-hidden="true"></i>VAULT · CONTACTLESS</span>
    <span class="fx-vcp__read" data-read>READY · $24.80</span>
  </div>

  <div class="fx-vcp__center">
    <div class="fx-vcp__scene" data-scene>
      <div class="fx-vcp__halo" aria-hidden="true"></div>
      <div class="fx-vcp__card" data-card>
        <span class="fx-vcp__card-sheen" aria-hidden="true"></span>
        <span class="fx-vcp__card-top">
          <span class="fx-vcp__brand">Vault <i>/</i> Pay</span>
          <span class="fx-vcp__nfc-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M8.4 8.2a6.4 6.4 0 0 1 0 7.6M11.8 5.8a10 10 0 0 1 0 12.4M15.2 3.6a13.4 13.4 0 0 1 0 16.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
          </span>
        </span>
        <span class="fx-vcp__chip" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        <span class="fx-vcp__number" aria-hidden="true">•••• &nbsp;•••• &nbsp;•••• &nbsp;4821</span>
        <span class="fx-vcp__card-foot">
          <span><i>CARD HOLDER</i><b>MUSE</b></span>
          <span><i>EXPIRES</i><b>09 / 28</b></span>
        </span>
        <span class="fx-vcp__seal" data-seal aria-hidden="true">
          <svg viewBox="0 0 64 64" width="64" height="64" fill="none"><circle class="fx-vcp__seal-ring" cx="32" cy="32" r="27" pathLength="100"/><path class="fx-vcp__seal-check" d="m20 32.6 8.2 8.2 16-16.4" pathLength="100"/></svg>
        </span>
      </div>
      <span class="fx-vcp__waves" data-waves aria-hidden="true"><i></i><i></i><i></i></span>
    </div>

    <div class="fx-vcp__amount">
      <span class="fx-vcp__merchant">Studio Coffee</span>
      <span class="fx-vcp__dot" aria-hidden="true"></span>
      <b>$24.80</b>
    </div>

    <button class="fx-vcp__pay" type="button" data-pay>
      <span class="fx-vcp__pay-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M8.4 8.2a6.4 6.4 0 0 1 0 7.6M11.8 5.8a10 10 0 0 1 0 12.4M15.2 3.6a13.4 13.4 0 0 1 0 16.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </span>
      <span data-pay-label>Tap to pay</span>
    </button>

    <div class="fx-vcp__caption">
      <span class="fx-vcp__status"><i aria-hidden="true"></i><b data-status aria-live="polite">Hold your phone near the reader</b></span>
      <button class="fx-vcp__reset" type="button" data-reset>Pay again</button>
    </div>
  </div>

  <p class="fx-vcp__hint">MOVE THE POINTER TO TILT · CLICK TAP TO PAY · PAY AGAIN RESETS</p>
</div>
`;

const css = `
.fx-vcp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-vcp,.fx-vcp *,.fx-vcp *::before,.fx-vcp *::after{box-sizing:border-box}
.fx-vcp__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-vcp__wall{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(78% 70% at 50% 38%,#1A2844 0%,#0D1528 48%,#070A12 84%)}
.fx-vcp__wall i{position:absolute;border-radius:50%;filter:blur(28px);opacity:.6}
.fx-vcp__wall i:first-child{width:48%;aspect-ratio:1;left:-8%;top:-10%;background:radial-gradient(circle at 40% 40%,#7EF2C6,#2E7BC4 52%,transparent 74%)}
.fx-vcp__wall i:last-child{width:44%;aspect-ratio:1;right:-8%;bottom:-14%;background:radial-gradient(circle at 50% 50%,#FFB28F,#B7A4FF 54%,transparent 74%)}
.fx-vcp__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:6;pointer-events:none}
.fx-vcp__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#A9B5CB;
  border:1px solid rgba(246,248,253,.15);background:rgba(10,14,26,.55);padding:5px 9px;border-radius:999px;backdrop-filter:blur(12px)}
.fx-vcp__tag i{width:5px;height:5px;border-radius:50%;background:#7EF2C6;box-shadow:0 0 10px #7EF2C6}
.fx-vcp__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#7EF2C6;font-variant-numeric:tabular-nums}

.fx-vcp__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:13px}
.fx-vcp__scene{position:relative;width:min(86cqw,340px);height:214px;display:grid;place-items:center;perspective:1000px;touch-action:pan-y}
.fx-vcp__halo{position:absolute;left:50%;top:50%;width:82%;height:72%;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;filter:blur(22px);
  background:radial-gradient(closest-side,rgba(103,212,255,.3),rgba(183,164,255,.16) 50%,transparent 76%);transition:opacity .4s,background .4s}
.fx-vcp.is-paid .fx-vcp__halo{background:radial-gradient(closest-side,rgba(126,242,198,.42),rgba(103,212,255,.18) 50%,transparent 76%)}
.fx-vcp__card{position:relative;width:100%;height:196px;border-radius:22px;padding:17px 18px 15px;overflow:hidden;display:flex;flex-direction:column;
  border:1px solid rgba(255,255,255,.22);
  background:linear-gradient(145deg,#27344F 0%,#131B30 46%,#0B1120 82%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 26px 44px rgba(0,0,0,.5),0 0 0 1px rgba(126,242,198,.06);
  transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateZ(0) scale(1);
  transform-style:preserve-3d;will-change:transform;
  transition:transform .42s cubic-bezier(.18,1.2,.3,1),box-shadow .4s,border-color .3s}
.fx-vcp__card::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.6;
  background:radial-gradient(60% 70% at 82% 12%,rgba(183,164,255,.32),transparent 62%),radial-gradient(50% 68% at 8% 92%,rgba(126,242,198,.26),transparent 62%)}
.fx-vcp__scene:hover .fx-vcp__card{border-color:rgba(126,242,198,.48);box-shadow:inset 0 1px 0 rgba(255,255,255,.36),0 30px 52px rgba(0,0,0,.56),0 0 34px rgba(126,242,198,.16)}
.fx-vcp.is-paying .fx-vcp__card{transform:rotateX(0deg) rotateY(0deg) translateZ(34px) scale(1.025);transition-duration:.5s}
.fx-vcp.is-paid .fx-vcp__card{transform:rotateX(0deg) rotateY(0deg) translateZ(12px) scale(1.01);border-color:rgba(126,242,198,.62);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.38),0 28px 50px rgba(0,0,0,.5),0 0 44px rgba(126,242,198,.26)}
.fx-vcp__card-sheen{position:absolute;inset:0;pointer-events:none;z-index:2;mix-blend-mode:screen;
  background:radial-gradient(200px circle at var(--mx,30%) var(--my,20%),rgba(255,255,255,.24),transparent 60%)}
.fx-vcp__card-top{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between}
.fx-vcp__brand{font-size:14px;font-weight:600;letter-spacing:-.02em;color:#F6F8FD}
.fx-vcp__brand i{font-style:normal;color:#7EF2C6;font-weight:400}
.fx-vcp__nfc-icon{display:grid;place-items:center;color:#C9FFF3;opacity:.82;transition:transform .4s cubic-bezier(.2,1.6,.4,1)}
.fx-vcp__scene:hover .fx-vcp__nfc-icon{transform:scale(1.12) rotate(-6deg);opacity:1}
.fx-vcp__chip{position:relative;z-index:3;width:38px;height:29px;margin-top:17px;border-radius:7px;overflow:hidden;
  background:linear-gradient(145deg,#FFE8B0,#D7AE5A 48%,#8E6A2C);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.72),0 4px 9px rgba(0,0,0,.32);display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:2px;padding:4px}
.fx-vcp__chip i{border:1px solid rgba(74,48,10,.44);border-radius:2px}
.fx-vcp__number{position:relative;z-index:3;margin-top:13px;font-family:'Commit Mono',ui-monospace,monospace;font-size:clamp(11px,2.4cqw,14px);letter-spacing:.1em;color:#E7EEFA;white-space:nowrap}
.fx-vcp__card-foot{position:relative;z-index:3;margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between;gap:14px}
.fx-vcp__card-foot span{display:grid;gap:2px}
.fx-vcp__card-foot i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.12em;color:#7F8DA6}
.fx-vcp__card-foot b{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;font-weight:500;letter-spacing:.08em;color:#DDE7F8}
.fx-vcp__seal{position:absolute;right:16px;top:50%;width:64px;height:64px;margin-top:-24px;display:grid;place-items:center;z-index:5;opacity:0;transform:scale(.6) rotate(-14deg);pointer-events:none;transition:opacity .3s,transform .58s cubic-bezier(.18,1.6,.34,1)}
.fx-vcp.is-paid .fx-vcp__seal{opacity:1;transform:scale(1) rotate(0)}
.fx-vcp__seal-ring{fill:rgba(8,26,24,.72);stroke:#7EF2C6;stroke-width:3;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 10px rgba(126,242,198,.55))}
.fx-vcp__seal-check{fill:none;stroke:#F6F8FD;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100}
.fx-vcp.is-paid .fx-vcp__seal-ring{animation:fx-vcp-draw .7s cubic-bezier(.2,.8,.3,1) .08s forwards}
.fx-vcp.is-paid .fx-vcp__seal-check{animation:fx-vcp-draw .52s cubic-bezier(.2,.8,.3,1) .36s forwards}
.fx-vcp__waves{position:absolute;right:7%;top:24%;display:grid;place-items:center;pointer-events:none;z-index:4;width:70px;height:70px}
.fx-vcp__waves i{position:absolute;width:34px;height:34px;border-radius:50%;border:2px solid rgba(126,242,198,.7);opacity:0}
.fx-vcp.is-paying .fx-vcp__waves i{animation:fx-vcp-wave 1.15s cubic-bezier(.2,.7,.3,1) infinite}
.fx-vcp.is-paying .fx-vcp__waves i:nth-child(2){animation-delay:.22s}
.fx-vcp.is-paying .fx-vcp__waves i:nth-child(3){animation-delay:.44s}
.fx-vcp.is-paid .fx-vcp__waves i{animation:none}

.fx-vcp__amount{display:flex;align-items:center;gap:8px;font-size:12px;color:#B6C1D6}
.fx-vcp__merchant{letter-spacing:-.005em}
.fx-vcp__dot{width:3px;height:3px;border-radius:50%;background:#7EF2C6}
.fx-vcp__amount b{font-family:'Commit Mono',ui-monospace,monospace;font-size:11px;font-weight:500;color:#F6F8FD}
.fx-vcp__pay{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-width:min(70cqw,224px);padding:13px 18px;border-radius:999px;appearance:none;cursor:pointer;outline:none;
  color:#06131B;font:600 13.5px 'Switzer',system-ui,sans-serif;letter-spacing:-.01em;border:1px solid rgba(255,255,255,.55);
  background:radial-gradient(circle at 20% 14%,#D9FFF0,#7EF2C6 36%,#5BCFEF 80%,#4B8BD8 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.75),inset 0 -4px 8px rgba(12,54,79,.28),0 14px 28px rgba(0,0,0,.32),0 0 24px rgba(126,242,198,.2);
  transition:transform .36s cubic-bezier(.2,1.5,.4,1),box-shadow .34s,border-color .3s,background .4s}
.fx-vcp__pay:hover:not(:disabled){transform:translateY(-3px) scale(1.025);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -4px 8px rgba(12,54,79,.24),0 20px 34px rgba(0,0,0,.38),0 0 32px rgba(126,242,198,.36)}
.fx-vcp__pay:hover:not(:disabled) .fx-vcp__pay-icon{transform:scale(1.15) rotate(-7deg)}
.fx-vcp__pay:active:not(:disabled){transform:scale(.955);transition-duration:.09s}
.fx-vcp__pay:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-vcp__pay:disabled{cursor:default}
.fx-vcp__pay-icon{display:grid;place-items:center;transition:transform .36s cubic-bezier(.2,1.6,.4,1)}
.fx-vcp.is-paying .fx-vcp__pay{background:linear-gradient(135deg,#9CD8FF,#67D4FF 54%,#B7A4FF);cursor:progress}
.fx-vcp.is-paid .fx-vcp__pay{background:linear-gradient(135deg,#D9FFF0,#7EF2C6 54%,#67D4FF);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 12px 24px rgba(0,0,0,.28),0 0 30px rgba(126,242,198,.36)}
.fx-vcp__caption{display:flex;align-items:center;gap:11px;min-height:24px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.05em;color:#8E99B2}
.fx-vcp__status{display:inline-flex;align-items:center;gap:7px;color:#B9C3D7}
.fx-vcp__status i{width:6px;height:6px;border-radius:50%;background:#67D4FF;box-shadow:0 0 9px rgba(103,212,255,.8);transition:background .3s,transform .35s cubic-bezier(.2,1.6,.4,1)}
.fx-vcp__status b{font-weight:400}
.fx-vcp.is-paid .fx-vcp__status{color:#D9FFF3}
.fx-vcp.is-paid .fx-vcp__status i{background:#7EF2C6;box-shadow:0 0 12px rgba(126,242,198,.9);transform:scale(1.3)}
.fx-vcp__reset{appearance:none;border:1px solid rgba(246,248,253,.18);background:rgba(246,248,253,.06);color:#C5D0E3;padding:5px 9px;border-radius:999px;cursor:pointer;outline:none;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.05em;opacity:0;pointer-events:none;transform:translateY(3px);
  transition:opacity .3s,transform .34s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s}
.fx-vcp.is-paid .fx-vcp__reset{opacity:1;pointer-events:auto;transform:none}
.fx-vcp__reset:hover{background:rgba(126,242,198,.16);border-color:rgba(126,242,198,.5);color:#F6F8FD}
.fx-vcp__reset:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
.fx-vcp__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.38)}
@keyframes fx-vcp-draw{to{stroke-dashoffset:0}}
@keyframes fx-vcp-wave{0%{opacity:.9;transform:scale(.45)}100%{opacity:0;transform:scale(2.25)}}
@container (max-width:420px){
  .fx-vcp__inner{padding:44px 13px 18px}
  .fx-vcp__scene{height:194px;width:min(90cqw,310px)}
  .fx-vcp__card{height:180px;padding:14px 15px 13px;border-radius:20px}
  .fx-vcp__chip{margin-top:12px}
  .fx-vcp__number{margin-top:10px;font-size:10.5px;letter-spacing:.06em}
  .fx-vcp__seal{width:56px;height:56px;right:13px}
  .fx-vcp__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-vcp__card,.fx-vcp__nfc-icon,.fx-vcp__seal,.fx-vcp__pay,.fx-vcp__pay-icon,.fx-vcp__status i,.fx-vcp__reset,.fx-vcp__halo{transition:none !important}
  .fx-vcp.is-paying .fx-vcp__waves i{animation:none}
  .fx-vcp.is-paid .fx-vcp__seal-ring,.fx-vcp.is-paid .fx-vcp__seal-check{animation:none;stroke-dashoffset:0}
}
`;

const twHtml = `
<div class="fx-vcp__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-vcp__wall pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(78%_70%_at_50%_38%,#1A2844_0%,#0D1528_48%,#070A12_84%)]" aria-hidden="true">
    <i class="absolute -left-[8%] -top-[10%] aspect-square w-[48%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#7EF2C6,#2E7BC4_52%,transparent_74%)] opacity-60 blur-[28px]"></i>
    <i class="absolute -bottom-[14%] -right-[8%] aspect-square w-[44%] rounded-full bg-[radial-gradient(circle_at_50%_50%,#FFB28F,#B7A4FF_54%,transparent_74%)] opacity-60 blur-[28px]"></i>
  </div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(10,14,26,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#A9B5CB] backdrop-blur-xl"><i class="size-[5px] rounded-full bg-[#7EF2C6] shadow-[0_0_10px_#7EF2C6]" aria-hidden="true"></i>VAULT · CONTACTLESS</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#7EF2C6]" data-read>READY · $24.80</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-[13px]">
    <div class="fx-vcp__scene relative grid h-[214px] w-[min(86cqw,340px)] touch-pan-y place-items-center [perspective:1000px]" data-scene>
      <div class="fx-vcp__halo pointer-events-none absolute left-1/2 top-1/2 h-[72%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(103,212,255,0.3),rgba(183,164,255,0.16)_50%,transparent_76%)] blur-[22px]" aria-hidden="true"></div>
      <div class="fx-vcp__card relative flex h-[196px] w-full flex-col overflow-hidden rounded-[22px] border border-white/20 bg-[linear-gradient(145deg,#27344F_0%,#131B30_46%,#0B1120_82%)] px-[18px] pb-[15px] pt-[17px]" data-card>
        <span class="fx-vcp__card-sheen pointer-events-none absolute inset-0 z-[2] mix-blend-screen" aria-hidden="true"></span>
        <span class="relative z-[3] flex items-center justify-between"><span class="text-sm font-semibold tracking-[-0.02em] text-[#F6F8FD]">Vault <i class="font-normal not-italic text-[#7EF2C6]">/</i> Pay</span><span class="fx-vcp__nfc-icon grid place-items-center text-[#C9FFF3] opacity-80" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M8.4 8.2a6.4 6.4 0 0 1 0 7.6M11.8 5.8a10 10 0 0 1 0 12.4M15.2 3.6a13.4 13.4 0 0 1 0 16.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span></span>
        <span class="relative z-[3] mt-[17px] grid h-[29px] w-[38px] grid-cols-2 grid-rows-2 gap-0.5 overflow-hidden rounded-[7px] bg-[linear-gradient(145deg,#FFE8B0,#D7AE5A_48%,#8E6A2C)] p-1" aria-hidden="true"><i class="rounded-sm border border-[#4A300A]/40"></i><i class="rounded-sm border border-[#4A300A]/40"></i><i class="rounded-sm border border-[#4A300A]/40"></i><i class="rounded-sm border border-[#4A300A]/40"></i></span>
        <span class="relative z-[3] mt-[13px] whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[clamp(11px,2.4cqw,14px)] tracking-[0.1em] text-[#E7EEFA]" aria-hidden="true">•••• &nbsp;•••• &nbsp;•••• &nbsp;4821</span>
        <span class="relative z-[3] mt-auto flex items-end justify-between gap-3.5"><span class="grid gap-0.5"><i class="font-[Commit_Mono,ui-monospace,monospace] text-[6px] not-italic tracking-[0.12em] text-[#7F8DA6]">CARD HOLDER</i><b class="font-[Commit_Mono,ui-monospace,monospace] text-[9px] font-medium tracking-[0.08em] text-[#DDE7F8]">MUSE</b></span><span class="grid gap-0.5"><i class="font-[Commit_Mono,ui-monospace,monospace] text-[6px] not-italic tracking-[0.12em] text-[#7F8DA6]">EXPIRES</i><b class="font-[Commit_Mono,ui-monospace,monospace] text-[9px] font-medium tracking-[0.08em] text-[#DDE7F8]">09 / 28</b></span></span>
        <span class="fx-vcp__seal pointer-events-none absolute right-4 top-1/2 z-[5] -mt-6 grid size-16 place-items-center opacity-0" data-seal aria-hidden="true"><svg viewBox="0 0 64 64" width="64" height="64" fill="none"><circle class="fx-vcp__seal-ring" cx="32" cy="32" r="27" pathLength="100"/><path class="fx-vcp__seal-check" d="m20 32.6 8.2 8.2 16-16.4" pathLength="100"/></svg></span>
      </div>
      <span class="fx-vcp__waves pointer-events-none absolute right-[7%] top-[24%] z-[4] grid size-[70px] place-items-center" data-waves aria-hidden="true"><i></i><i></i><i></i></span>
    </div>

    <div class="flex items-center gap-2 text-xs text-[#B6C1D6]"><span>Studio Coffee</span><span class="size-[3px] rounded-full bg-[#7EF2C6]" aria-hidden="true"></span><b class="font-[Commit_Mono,ui-monospace,monospace] text-[11px] font-medium text-[#F6F8FD]">$24.80</b></div>

    <button class="fx-vcp__pay inline-flex min-w-[min(70cqw,224px)] cursor-pointer appearance-none items-center justify-center gap-[9px] rounded-full border border-white/55 bg-[radial-gradient(circle_at_20%_14%,#D9FFF0,#7EF2C6_36%,#5BCFEF_80%,#4B8BD8_100%)] px-[18px] py-[13px] text-[13.5px] font-semibold text-[#06131B] outline-none" type="button" data-pay>
      <span class="fx-vcp__pay-icon grid place-items-center" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M8.4 8.2a6.4 6.4 0 0 1 0 7.6M11.8 5.8a10 10 0 0 1 0 12.4M15.2 3.6a13.4 13.4 0 0 1 0 16.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span data-pay-label>Tap to pay</span>
    </button>

    <div class="flex min-h-6 items-center gap-[11px] font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.05em] text-[#8E99B2]">
      <span class="fx-vcp__status inline-flex items-center gap-[7px] text-[#B9C3D7]"><i class="size-1.5 rounded-full bg-[#67D4FF]" aria-hidden="true"></i><b class="font-normal" data-status aria-live="polite">Hold your phone near the reader</b></span>
      <button class="fx-vcp__reset cursor-pointer appearance-none rounded-full border border-white/20 bg-white/5 px-[9px] py-[5px] font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.05em] text-[#C5D0E3] opacity-0 outline-none" type="button" data-reset>Pay again</button>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">MOVE THE POINTER TO TILT · CLICK TAP TO PAY · PAY AGAIN RESETS</p>
</div>
`;

const twCss = `
.fx-vcp__halo{transition:opacity 0.4s,background 0.4s}
.fx-vcp.is-paid .fx-vcp__halo{background:radial-gradient(closest-side,rgba(126,242,198,0.42),rgba(103,212,255,0.18) 50%,transparent 76%)}
.fx-vcp__card{box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),0 26px 44px rgba(0,0,0,0.5),0 0 0 1px rgba(126,242,198,0.06);transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateZ(0) scale(1);transform-style:preserve-3d;will-change:transform;transition:transform 0.42s cubic-bezier(0.18,1.2,0.3,1),box-shadow 0.4s,border-color 0.3s}
.fx-vcp__card::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0.6;background:radial-gradient(60% 70% at 82% 12%,rgba(183,164,255,0.32),transparent 62%),radial-gradient(50% 68% at 8% 92%,rgba(126,242,198,0.26),transparent 62%)}
.fx-vcp__scene:hover .fx-vcp__card{border-color:rgba(126,242,198,0.48);box-shadow:inset 0 1px 0 rgba(255,255,255,0.36),0 30px 52px rgba(0,0,0,0.56),0 0 34px rgba(126,242,198,0.16)}
.fx-vcp.is-paying .fx-vcp__card{transform:rotateX(0deg) rotateY(0deg) translateZ(34px) scale(1.025);transition-duration:0.5s}
.fx-vcp.is-paid .fx-vcp__card{transform:rotateX(0deg) rotateY(0deg) translateZ(12px) scale(1.01);border-color:rgba(126,242,198,0.62);box-shadow:inset 0 1px 0 rgba(255,255,255,0.38),0 28px 50px rgba(0,0,0,0.5),0 0 44px rgba(126,242,198,0.26)}
.fx-vcp__card-sheen{background:radial-gradient(200px circle at var(--mx,30%) var(--my,20%),rgba(255,255,255,0.24),transparent 60%)}
.fx-vcp__nfc-icon{transition:transform 0.4s cubic-bezier(0.2,1.6,0.4,1)}
.fx-vcp__scene:hover .fx-vcp__nfc-icon{transform:scale(1.12) rotate(-6deg);opacity:1}
.fx-vcp__chip{box-shadow:inset 0 1px 0 rgba(255,255,255,0.72),0 4px 9px rgba(0,0,0,0.32)}
.fx-vcp__seal{transform:scale(0.6) rotate(-14deg);transition:opacity 0.3s,transform 0.58s cubic-bezier(0.18,1.6,0.34,1)}
.fx-vcp.is-paid .fx-vcp__seal{opacity:1;transform:scale(1) rotate(0)}
.fx-vcp__seal-ring{fill:rgba(8,26,24,0.72);stroke:#7EF2C6;stroke-width:3;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 10px rgba(126,242,198,0.55))}
.fx-vcp__seal-check{fill:none;stroke:#F6F8FD;stroke-width:4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:100;stroke-dashoffset:100}
.fx-vcp.is-paid .fx-vcp__seal-ring{animation:fx-vcp-draw 0.7s cubic-bezier(0.2,0.8,0.3,1) 0.08s forwards}
.fx-vcp.is-paid .fx-vcp__seal-check{animation:fx-vcp-draw 0.52s cubic-bezier(0.2,0.8,0.3,1) 0.36s forwards}
.fx-vcp__waves i{position:absolute;width:34px;height:34px;border-radius:50%;border:2px solid rgba(126,242,198,0.7);opacity:0}
.fx-vcp.is-paying .fx-vcp__waves i{animation:fx-vcp-wave 1.15s cubic-bezier(0.2,0.7,0.3,1) infinite}
.fx-vcp.is-paying .fx-vcp__waves i:nth-child(2){animation-delay:0.22s}
.fx-vcp.is-paying .fx-vcp__waves i:nth-child(3){animation-delay:0.44s}
.fx-vcp.is-paid .fx-vcp__waves i{animation:none}
.fx-vcp__pay{box-shadow:inset 0 1px 0 rgba(255,255,255,0.75),inset 0 -4px 8px rgba(12,54,79,0.28),0 14px 28px rgba(0,0,0,0.32),0 0 24px rgba(126,242,198,0.2);transition:transform 0.36s cubic-bezier(0.2,1.5,0.4,1),box-shadow 0.34s,border-color 0.3s,background 0.4s}
.fx-vcp__pay:hover:not(:disabled){transform:translateY(-3px) scale(1.025);box-shadow:inset 0 1px 0 rgba(255,255,255,0.85),inset 0 -4px 8px rgba(12,54,79,0.24),0 20px 34px rgba(0,0,0,0.38),0 0 32px rgba(126,242,198,0.36)}
.fx-vcp__pay:hover:not(:disabled) .fx-vcp__pay-icon{transform:scale(1.15) rotate(-7deg)}
.fx-vcp__pay:active:not(:disabled){transform:scale(0.955);transition-duration:0.09s}
.fx-vcp__pay:focus-visible{outline:2px solid #67D4FF;outline-offset:4px}
.fx-vcp__pay-icon{transition:transform 0.36s cubic-bezier(0.2,1.6,0.4,1)}
.fx-vcp.is-paying .fx-vcp__pay{background:linear-gradient(135deg,#9CD8FF,#67D4FF 54%,#B7A4FF);cursor:progress}
.fx-vcp.is-paid .fx-vcp__pay{background:linear-gradient(135deg,#D9FFF0,#7EF2C6 54%,#67D4FF);box-shadow:inset 0 1px 0 rgba(255,255,255,0.8),0 12px 24px rgba(0,0,0,0.28),0 0 30px rgba(126,242,198,0.36)}
.fx-vcp__status i{transition:background 0.3s,transform 0.35s cubic-bezier(0.2,1.6,0.4,1)}
.fx-vcp.is-paid .fx-vcp__status{color:#D9FFF3}
.fx-vcp.is-paid .fx-vcp__status i{background:#7EF2C6;box-shadow:0 0 12px rgba(126,242,198,0.9);transform:scale(1.3)}
.fx-vcp__reset{opacity:0;pointer-events:none;transform:translateY(3px);transition:opacity 0.3s,transform 0.34s cubic-bezier(0.2,1.5,0.4,1),background 0.25s,border-color 0.25s}
.fx-vcp.is-paid .fx-vcp__reset{opacity:1;pointer-events:auto;transform:none}
.fx-vcp__reset:hover{background:rgba(126,242,198,0.16);border-color:rgba(126,242,198,0.5);color:#F6F8FD}
.fx-vcp__reset:focus-visible{outline:2px solid #67D4FF;outline-offset:2px}
@keyframes fx-vcp-draw{to{stroke-dashoffset:0}}
@keyframes fx-vcp-wave{0%{opacity:0.9;transform:scale(0.45)}100%{opacity:0;transform:scale(2.25)}}
@media (prefers-reduced-motion:reduce){.fx-vcp__card,.fx-vcp__nfc-icon,.fx-vcp__seal,.fx-vcp__pay,.fx-vcp__pay-icon,.fx-vcp__status i,.fx-vcp__reset,.fx-vcp__halo{transition:none !important}.fx-vcp.is-paying .fx-vcp__waves i{animation:none}.fx-vcp.is-paid .fx-vcp__seal-ring,.fx-vcp.is-paid .fx-vcp__seal-check{animation:none;stroke-dashoffset:0}}
`;

function setup(root) {
  const scene = root.querySelector('[data-scene]');
  const card = root.querySelector('[data-card]');
  const pay = root.querySelector('[data-pay]');
  const payLabel = root.querySelector('[data-pay-label]');
  const reset = root.querySelector('[data-reset]');
  const read = root.querySelector('[data-read]');
  const status = root.querySelector('[data-status]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let state = 'ready';
  let timer = 0;

  function paint() {
    root.classList.toggle('is-paying', state === 'paying');
    root.classList.toggle('is-paid', state === 'paid');
    if (state === 'ready') {
      payLabel.textContent = 'Tap to pay';
      read.textContent = 'READY · $24.80';
      status.textContent = 'Hold your phone near the reader';
      pay.disabled = false;
    } else if (state === 'paying') {
      payLabel.textContent = 'Reading card…';
      read.textContent = 'CONTACTING · NFC';
      status.textContent = 'Wave detected · confirming with Vault';
      pay.disabled = true;
    } else {
      payLabel.textContent = 'Paid · $24.80';
      read.textContent = 'PAID · $24.80';
      status.textContent = 'Approved · Vault ·•4821';
      pay.disabled = true;
    }
  }

  function startPay() {
    if (state !== 'ready') return;
    state = 'paying';
    paint();
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      state = 'paid';
      paint();
    }, reduce ? 420 : 1050);
  }

  function resetPay() {
    if (state !== 'paid') return;
    window.clearTimeout(timer);
    state = 'ready';
    paint();
    pay.focus({ preventScroll: true });
  }

  function onSceneMove(event) {
    if (state !== 'ready') return;
    const rect = scene.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const ry = Math.max(-16, Math.min(16, px * 24));
    const rx = Math.max(-14, Math.min(14, -py * 20));
    scene.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    scene.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    card.style.setProperty('--mx', (35 + px * 70).toFixed(1) + '%');
    card.style.setProperty('--my', (30 + py * 70).toFixed(1) + '%');
  }

  function onSceneLeave() {
    scene.style.setProperty('--rx', '0deg');
    scene.style.setProperty('--ry', '0deg');
    card.style.setProperty('--mx', '30%');
    card.style.setProperty('--my', '20%');
  }

  scene.addEventListener('pointermove', onSceneMove);
  scene.addEventListener('pointerleave', onSceneLeave);
  pay.addEventListener('click', startPay);
  reset.addEventListener('click', resetPay);
  paint();

  return () => {
    window.clearTimeout(timer);
    scene.removeEventListener('pointermove', onSceneMove);
    scene.removeEventListener('pointerleave', onSceneLeave);
    pay.removeEventListener('click', startPay);
    reset.removeEventListener('click', resetPay);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vcp',
  componentName: 'VaultContactlessPayment'
});

export const mount = component.mount;
export const code = component.code;
export default component;

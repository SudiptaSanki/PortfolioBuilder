import { define } from '../_kit.js';

/* 22 — Banking app cards
   Three metal-gradient debit cards fanned in 3D. Hovering the deck spreads the
   fan, hovering a card lifts it forward, and click or arrow keys select one and
   update the balance panel below. */

export const meta = {
  slug: 'banking-app-cards',
  name: 'Banking app cards',
  group: 'Counters, Vault & Loaders',
  blurb: 'A fanned 3D wallet of three gradient cards that spreads open on hover, lifts the pointed card forward, and selects on click or arrow keys with a live balance panel.',
  hint: 'hover the deck to spread · click or arrow keys select · balances update'
};

const html = `
<div class="fx-bac__inner" data-root>
  <div class="fx-bac__wall" aria-hidden="true"><i></i><i></i></div>
  <div class="fx-bac__top">
    <span class="fx-bac__tag"><i aria-hidden="true"></i>BANKING · CARDS</span>
    <span class="fx-bac__read" data-read>EVERYDAY · 4821</span>
  </div>

  <div class="fx-bac__center">
    <div class="fx-bac__head">
      <div>
        <span class="fx-bac__kicker">YOUR WALLET</span>
        <h3 class="fx-bac__heading">Three cards, one tap.</h3>
      </div>
      <span class="fx-bac__count" data-count>01 / 03</span>
    </div>

    <div class="fx-bac__deck" data-deck role="group" aria-label="Bank cards">
      <span class="fx-bac__deck-glow" aria-hidden="true"></span>

      <button class="fx-bac__card fx-bac__card--0 is-on" type="button" data-card="0" aria-pressed="true" aria-label="Everyday card ending 4821">
        <span class="fx-bac__sheen" aria-hidden="true"></span>
        <span class="fx-bac__card-head"><b>Everyday</b><i aria-hidden="true">VISA</i></span>
        <span class="fx-bac__chip" aria-hidden="true"></span>
        <span class="fx-bac__num" aria-hidden="true">•••• &nbsp;4821</span>
        <span class="fx-bac__card-foot"><i>MUSE</i><b>09 / 28</b></span>
      </button>

      <button class="fx-bac__card fx-bac__card--1" type="button" data-card="1" aria-pressed="false" aria-label="Studio card ending 7714">
        <span class="fx-bac__sheen" aria-hidden="true"></span>
        <span class="fx-bac__card-head"><b>Studio</b><i aria-hidden="true">VISA</i></span>
        <span class="fx-bac__chip" aria-hidden="true"></span>
        <span class="fx-bac__num" aria-hidden="true">•••• &nbsp;7714</span>
        <span class="fx-bac__card-foot"><i>MUSE</i><b>04 / 29</b></span>
      </button>

      <button class="fx-bac__card fx-bac__card--2" type="button" data-card="2" aria-pressed="false" aria-label="Reserve card ending 2290">
        <span class="fx-bac__sheen" aria-hidden="true"></span>
        <span class="fx-bac__card-head"><b>Reserve</b><i aria-hidden="true">VISA</i></span>
        <span class="fx-bac__chip" aria-hidden="true"></span>
        <span class="fx-bac__num" aria-hidden="true">•••• &nbsp;2290</span>
        <span class="fx-bac__card-foot"><i>MUSE</i><b>11 / 27</b></span>
      </button>
    </div>

    <div class="fx-bac__detail" aria-live="polite">
      <span class="fx-bac__swatch" data-swatch aria-hidden="true"></span>
      <div class="fx-bac__detail-copy">
        <span class="fx-bac__detail-top"><b data-name>Everyday</b><i data-sub>Debit · Contactless</i></span>
        <span class="fx-bac__detail-bal"><span>Available</span><strong data-balance>$4,280.60</strong></span>
      </div>
      <span class="fx-bac__arrow" data-arrow aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M3.2 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </div>
  </div>

  <p class="fx-bac__hint">HOVER THE DECK TO SPREAD · CLICK OR ARROW KEYS SELECT · BALANCES UPDATE</p>
</div>
`;

const css = `
.fx-bac{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#090C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-bac,.fx-bac *,.fx-bac *::before,.fx-bac *::after{box-sizing:border-box}
.fx-bac__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-bac__wall{position:absolute;inset:0;pointer-events:none;overflow:hidden;background:radial-gradient(78% 70% at 50% 34%,#1B2945 0%,#0D1528 48%,#070A12 84%)}
.fx-bac__wall i{position:absolute;border-radius:50%;filter:blur(28px);opacity:.6}
.fx-bac__wall i:first-child{width:46%;aspect-ratio:1;left:-8%;top:-10%;background:radial-gradient(circle at 40% 40%,#7EF2C6,#2E7BC4 52%,transparent 74%)}
.fx-bac__wall i:last-child{width:44%;aspect-ratio:1;right:-8%;bottom:-14%;background:radial-gradient(circle at 50% 50%,#FFB28F,#B7A4FF 54%,transparent 74%)}
.fx-bac__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:6;pointer-events:none}
.fx-bac__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#A9B5CB;
  border:1px solid rgba(246,248,253,.15);background:rgba(10,14,26,.55);padding:5px 9px;border-radius:999px;backdrop-filter:blur(12px)}
.fx-bac__tag i{width:5px;height:5px;border-radius:50%;background:#B7A4FF;box-shadow:0 0 10px #B7A4FF}
.fx-bac__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#B7A4FF}

.fx-bac__center{position:relative;z-index:3;width:min(100%,430px);display:flex;flex-direction:column;gap:11px}
.fx-bac__head{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:0 2px}
.fx-bac__kicker{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#67D4FF}
.fx-bac__heading{margin:4px 0 0;font-size:clamp(20px,4cqw,26px);line-height:1.02;letter-spacing:-.04em;font-weight:600;color:#F6F8FD}
.fx-bac__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#A9B5CB;border:1px solid rgba(246,248,253,.15);background:rgba(246,248,253,.05);padding:4px 8px;border-radius:999px;margin-bottom:2px}

.fx-bac__deck{position:relative;width:100%;height:206px;perspective:1100px;touch-action:pan-y}
.fx-bac__deck-glow{position:absolute;left:50%;top:50%;width:74%;height:62%;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;filter:blur(24px);
  background:radial-gradient(closest-side,rgba(103,212,255,.26),rgba(183,164,255,.14) 52%,transparent 76%);transition:transform .5s,opacity .4s}
.fx-bac__deck:hover .fx-bac__deck-glow{transform:translate(-50%,-50%) scale(1.1);opacity:.9}
.fx-bac__card{position:absolute;left:50%;top:50%;width:min(74cqw,286px);height:172px;border-radius:21px;padding:15px 16px 13px;appearance:none;cursor:pointer;outline:none;overflow:hidden;
  display:flex;flex-direction:column;text-align:left;color:#06131B;border:1px solid rgba(255,255,255,.46);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7),inset 0 -2px 5px rgba(0,0,0,.2),0 20px 36px rgba(0,0,0,.44);
  will-change:transform;
  transition:transform .58s cubic-bezier(.18,1.28,.3,1),box-shadow .38s,border-color .3s,filter .35s}
.fx-bac__card--0{background:radial-gradient(circle at 18% 12%,#D9FFF3 0%,#7EF2C6 34%,#55C5E8 74%,#3E77C8 100%);transform:translate(-50%,-50%) translate3d(-6%,0,0) rotate(-4deg);z-index:1}
.fx-bac__card--1{background:radial-gradient(circle at 18% 12%,#F3EDFF 0%,#C4B4FF 36%,#8F79E8 74%,#5446B8 100%);transform:translate(-50%,-50%) translate3d(0,-4%,-20px) rotate(1deg);z-index:2}
.fx-bac__card--2{background:radial-gradient(circle at 18% 12%,#FFF1E8 0%,#FFB28F 36%,#FF838E 74%,#B24D78 100%);transform:translate(-50%,-50%) translate3d(6%,0,0) rotate(6deg);z-index:3}
.fx-bac.is-spread .fx-bac__card--0{transform:translate(-50%,-50%) translate3d(-19%,-1%,0) rotate(-10deg)}
.fx-bac.is-spread .fx-bac__card--1{transform:translate(-50%,-50%) translate3d(0,-7%,-10px) rotate(0deg)}
.fx-bac.is-spread .fx-bac__card--2{transform:translate(-50%,-50%) translate3d(19%,-1%,0) rotate(10deg)}
.fx-bac__card.is-on{z-index:5;transform:translate(-50%,-50%) translate3d(0,-7%,30px) rotate(0deg) scale(1.045);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.82),inset 0 -2px 5px rgba(0,0,0,.16),0 26px 44px rgba(0,0,0,.5),0 0 36px rgba(126,242,198,.2)}
.fx-bac__card:hover{z-index:8;transform:translate(-50%,-50%) translate3d(0,-14%,48px) rotate(0deg) scale(1.055);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -2px 5px rgba(0,0,0,.12),0 30px 48px rgba(0,0,0,.54),0 0 40px rgba(255,255,255,.22)}
.fx-bac__card:active{transform:translate(-50%,-50%) translate3d(0,-10%,40px) rotate(0deg) scale(1.01);transition-duration:.1s}
.fx-bac__card:focus-visible{outline:2px solid #F6F8FD;outline-offset:5px}
.fx-bac__card:not(.is-on){filter:saturate(.78) brightness(.86)}
.fx-bac__card:hover,.fx-bac__card.is-on{filter:saturate(1.04) brightness(1)}
.fx-bac__sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;mix-blend-mode:screen;
  background:radial-gradient(180px circle at var(--mx,24%) var(--my,16%),rgba(255,255,255,.5),transparent 56%)}
.fx-bac__card-head{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between}
.fx-bac__card-head b{font-size:13.5px;font-weight:600;letter-spacing:-.025em;color:#07131C}
.fx-bac__card-head i{font-style:italic;font-size:11px;font-weight:700;letter-spacing:.04em;color:rgba(7,19,28,.78)}
.fx-bac__chip{position:relative;z-index:2;width:32px;height:24px;margin-top:15px;border-radius:6px;background:linear-gradient(145deg,#FFF4CF,#D7B35D 56%,#92702F);border:1px solid rgba(70,46,10,.32);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}
.fx-bac__chip::after{content:"";position:absolute;inset:5px 6px;border-left:1px solid rgba(70,46,10,.32);border-right:1px solid rgba(70,46,10,.32);border-radius:2px}
.fx-bac__num{position:relative;z-index:2;margin-top:11px;font-family:'Commit Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.12em;color:rgba(7,19,28,.86)}
.fx-bac__card-foot{position:relative;z-index:2;margin-top:auto;display:flex;align-items:center;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.09em;color:rgba(7,19,28,.72)}
.fx-bac__card-foot i{font-style:normal}
.fx-bac__card-foot b{font-weight:500}

.fx-bac__detail{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:17px;border:1px solid rgba(246,248,253,.14);background:rgba(246,248,253,.055);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.1);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);min-height:64px;
  transition:border-color .3s,background .3s}
.fx-bac__detail:hover{border-color:rgba(126,242,198,.32);background:rgba(126,242,198,.06)}
.fx-bac__swatch{width:10px;height:38px;border-radius:99px;flex:none;background:linear-gradient(180deg,#7EF2C6,#4B8BD8);transition:background .45s}
.fx-bac__detail-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.fx-bac__detail-top{display:flex;align-items:baseline;gap:7px}
.fx-bac__detail-top b{font-size:12.5px;font-weight:600;letter-spacing:-.015em;color:#F6F8FD}
.fx-bac__detail-top i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.05em;color:#8E99B2}
.fx-bac__detail-bal{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.fx-bac__detail-bal span{font-size:9.5px;color:#94A1B8}
.fx-bac__detail-bal strong{font-family:'Commit Mono',ui-monospace,monospace;font-size:17px;font-weight:700;letter-spacing:-.04em;color:#F6F8FD;font-variant-numeric:tabular-nums}
.fx-bac__arrow{display:grid;place-items:center;width:28px;height:28px;flex:none;border-radius:50%;border:1px solid rgba(246,248,253,.16);background:rgba(246,248,253,.07);color:#7EF2C6;transition:transform .34s cubic-bezier(.2,1.55,.4,1),background .25s,color .25s}
.fx-bac__detail:hover .fx-bac__arrow{transform:translateX(3px);background:rgba(126,242,198,.18)}
.fx-bac__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.38)}
@container (max-width:420px){
  .fx-bac__inner{padding:44px 13px 18px}
  .fx-bac__deck{height:184px}
  .fx-bac__card{width:min(72cqw,246px);height:152px;padding:12px 13px 11px;border-radius:18px}
  .fx-bac__chip{width:28px;height:21px;margin-top:11px}
  .fx-bac__num{margin-top:8px;font-size:10.5px}
  .fx-bac__card-head b{font-size:12px}
  .fx-bac.is-spread .fx-bac__card--0{transform:translate(-50%,-50%) translate3d(-14%,-1%,0) rotate(-9deg)}
  .fx-bac.is-spread .fx-bac__card--2{transform:translate(-50%,-50%) translate3d(14%,-1%,0) rotate(9deg)}
  .fx-bac__detail{padding:9px 10px}
  .fx-bac__detail-bal strong{font-size:15px}
  .fx-bac__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-bac__card,.fx-bac__deck-glow,.fx-bac__detail,.fx-bac__arrow,.fx-bac__swatch{transition:none !important}
}
`;

const twHtml = `
<div class="fx-bac__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-bac__wall pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(78%_70%_at_50%_34%,#1B2945_0%,#0D1528_48%,#070A12_84%)]" aria-hidden="true">
    <i class="absolute -left-[8%] -top-[10%] aspect-square w-[46%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#7EF2C6,#2E7BC4_52%,transparent_74%)] opacity-60 blur-[28px]"></i>
    <i class="absolute -bottom-[14%] -right-[8%] aspect-square w-[44%] rounded-full bg-[radial-gradient(circle_at_50%_50%,#FFB28F,#B7A4FF_54%,transparent_74%)] opacity-60 blur-[28px]"></i>
  </div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(10,14,26,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#A9B5CB] backdrop-blur-xl"><i class="size-[5px] rounded-full bg-[#B7A4FF] shadow-[0_0_10px_#B7A4FF]" aria-hidden="true"></i>BANKING · CARDS</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#B7A4FF]" data-read>EVERYDAY · 4821</span>
  </div>

  <div class="relative z-[3] flex w-[min(100%,430px)] flex-col gap-[11px]">
    <div class="flex items-end justify-between gap-2.5 px-0.5">
      <div>
        <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.15em] text-[#67D4FF]">YOUR WALLET</span>
        <h3 class="mb-0 mt-1 text-[clamp(20px,4cqw,26px)] font-semibold leading-none tracking-[-0.04em] text-[#F6F8FD]">Three cards, one tap.</h3>
      </div>
      <span class="mb-0.5 rounded-full border border-white/15 bg-white/5 px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#A9B5CB]" data-count>01 / 03</span>
    </div>

    <div class="fx-bac__deck relative h-[206px] w-full touch-pan-y [perspective:1100px]" data-deck role="group" aria-label="Bank cards">
      <span class="fx-bac__deck-glow pointer-events-none absolute left-1/2 top-1/2 h-[62%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(103,212,255,0.26),rgba(183,164,255,0.14)_52%,transparent_76%)] blur-3xl" aria-hidden="true"></span>
      <button class="fx-bac__card fx-bac__card--0 is-on flex h-[172px] w-[min(74cqw,286px)] cursor-pointer appearance-none flex-col overflow-hidden rounded-[21px] border border-white/45 bg-[radial-gradient(circle_at_18%_12%,#D9FFF3_0%,#7EF2C6_34%,#55C5E8_74%,#3E77C8_100%)] px-4 pb-[13px] pt-[15px] text-left text-[#06131B] outline-none" type="button" data-card="0" aria-pressed="true" aria-label="Everyday card ending 4821">
        <span class="fx-bac__sheen pointer-events-none absolute inset-0 rounded-[21px] mix-blend-screen" aria-hidden="true"></span>
        <span class="relative z-[2] flex items-center justify-between"><b class="text-[13.5px] font-semibold tracking-[-0.025em] text-[#07131C]">Everyday</b><i class="text-[11px] font-bold italic tracking-[0.04em] text-[#07131C]/80">VISA</i></span>
        <span class="relative z-[2] mt-[15px] h-6 w-8 rounded-md border border-[#462E0A]/30 bg-[linear-gradient(145deg,#FFF4CF,#D7B35D_56%,#92702F)]" aria-hidden="true"></span>
        <span class="relative z-[2] mt-[11px] font-[Commit_Mono,ui-monospace,monospace] text-xs tracking-[0.12em] text-[#07131C]/85" aria-hidden="true">•••• &nbsp;4821</span>
        <span class="relative z-[2] mt-auto flex items-center justify-between font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.09em] text-[#07131C]/70"><i class="not-italic">MUSE</i><b class="font-medium">09 / 28</b></span>
      </button>
      <button class="fx-bac__card fx-bac__card--1 flex h-[172px] w-[min(74cqw,286px)] cursor-pointer appearance-none flex-col overflow-hidden rounded-[21px] border border-white/45 bg-[radial-gradient(circle_at_18%_12%,#F3EDFF_0%,#C4B4FF_36%,#8F79E8_74%,#5446B8_100%)] px-4 pb-[13px] pt-[15px] text-left text-[#06131B] outline-none" type="button" data-card="1" aria-pressed="false" aria-label="Studio card ending 7714">
        <span class="fx-bac__sheen pointer-events-none absolute inset-0 rounded-[21px] mix-blend-screen" aria-hidden="true"></span>
        <span class="relative z-[2] flex items-center justify-between"><b class="text-[13.5px] font-semibold tracking-[-0.025em] text-[#07131C]">Studio</b><i class="text-[11px] font-bold italic tracking-[0.04em] text-[#07131C]/80">VISA</i></span>
        <span class="relative z-[2] mt-[15px] h-6 w-8 rounded-md border border-[#462E0A]/30 bg-[linear-gradient(145deg,#FFF4CF,#D7B35D_56%,#92702F)]" aria-hidden="true"></span>
        <span class="relative z-[2] mt-[11px] font-[Commit_Mono,ui-monospace,monospace] text-xs tracking-[0.12em] text-[#07131C]/85" aria-hidden="true">•••• &nbsp;7714</span>
        <span class="relative z-[2] mt-auto flex items-center justify-between font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.09em] text-[#07131C]/70"><i class="not-italic">MUSE</i><b class="font-medium">04 / 29</b></span>
      </button>
      <button class="fx-bac__card fx-bac__card--2 flex h-[172px] w-[min(74cqw,286px)] cursor-pointer appearance-none flex-col overflow-hidden rounded-[21px] border border-white/45 bg-[radial-gradient(circle_at_18%_12%,#FFF1E8_0%,#FFB28F_36%,#FF838E_74%,#B24D78_100%)] px-4 pb-[13px] pt-[15px] text-left text-[#06131B] outline-none" type="button" data-card="2" aria-pressed="false" aria-label="Reserve card ending 2290">
        <span class="fx-bac__sheen pointer-events-none absolute inset-0 rounded-[21px] mix-blend-screen" aria-hidden="true"></span>
        <span class="relative z-[2] flex items-center justify-between"><b class="text-[13.5px] font-semibold tracking-[-0.025em] text-[#07131C]">Reserve</b><i class="text-[11px] font-bold italic tracking-[0.04em] text-[#07131C]/80">VISA</i></span>
        <span class="relative z-[2] mt-[15px] h-6 w-8 rounded-md border border-[#462E0A]/30 bg-[linear-gradient(145deg,#FFF4CF,#D7B35D_56%,#92702F)]" aria-hidden="true"></span>
        <span class="relative z-[2] mt-[11px] font-[Commit_Mono,ui-monospace,monospace] text-xs tracking-[0.12em] text-[#07131C]/85" aria-hidden="true">•••• &nbsp;2290</span>
        <span class="relative z-[2] mt-auto flex items-center justify-between font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.09em] text-[#07131C]/70"><i class="not-italic">MUSE</i><b class="font-medium">11 / 27</b></span>
      </button>
    </div>

    <div class="flex min-h-16 items-center gap-2.5 rounded-[17px] border border-white/15 bg-white/5 px-3 py-2.5 backdrop-blur-xl" aria-live="polite">
      <span class="fx-bac__swatch h-[38px] w-2.5 flex-none rounded-full bg-[linear-gradient(180deg,#7EF2C6,#4B8BD8)]" data-swatch aria-hidden="true"></span>
      <div class="flex min-w-0 flex-1 flex-col gap-0.5">
        <span class="flex items-baseline gap-[7px]"><b class="text-xs font-semibold tracking-[-0.015em] text-[#F6F8FD]" data-name>Everyday</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[7px] not-italic tracking-[0.05em] text-[#8E99B2]" data-sub>Debit · Contactless</i></span>
        <span class="flex items-baseline justify-between gap-2"><span class="text-[9.5px] text-[#94A1B8]">Available</span><strong class="font-[Commit_Mono,ui-monospace,monospace] text-[17px] font-bold tracking-[-0.04em] text-[#F6F8FD]" data-balance>$4,280.60</strong></span>
      </div>
      <span class="grid size-7 flex-none place-items-center rounded-full border border-white/15 bg-white/5 text-[#7EF2C6]" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M3.2 8h9.2M8.8 4.2 12.6 8l-3.8 3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">HOVER THE DECK TO SPREAD · CLICK OR ARROW KEYS SELECT · BALANCES UPDATE</p>
</div>
`;

const twCss = `
.fx-bac__deck-glow{transition:transform 0.5s,opacity 0.4s}
.fx-bac__deck:hover .fx-bac__deck-glow{transform:translate(-50%,-50%) scale(1.1);opacity:0.9}
.fx-bac__card{position:absolute;left:50%;top:50%;box-shadow:inset 0 1px 0 rgba(255,255,255,0.7),inset 0 -2px 5px rgba(0,0,0,0.2),0 20px 36px rgba(0,0,0,0.44);will-change:transform;transition:transform 0.58s cubic-bezier(0.18,1.28,0.3,1),box-shadow 0.38s,border-color 0.3s,filter 0.35s}
.fx-bac__card--0{transform:translate(-50%,-50%) translate3d(-6%,0,0) rotate(-4deg);z-index:1}
.fx-bac__card--1{transform:translate(-50%,-50%) translate3d(0,-4%,-20px) rotate(1deg);z-index:2}
.fx-bac__card--2{transform:translate(-50%,-50%) translate3d(6%,0,0) rotate(6deg);z-index:3}
.fx-bac.is-spread .fx-bac__card--0{transform:translate(-50%,-50%) translate3d(-19%,-1%,0) rotate(-10deg)}
.fx-bac.is-spread .fx-bac__card--1{transform:translate(-50%,-50%) translate3d(0,-7%,-10px) rotate(0deg)}
.fx-bac.is-spread .fx-bac__card--2{transform:translate(-50%,-50%) translate3d(19%,-1%,0) rotate(10deg)}
.fx-bac__card.is-on{z-index:5;transform:translate(-50%,-50%) translate3d(0,-7%,30px) rotate(0deg) scale(1.045);box-shadow:inset 0 1px 0 rgba(255,255,255,0.82),inset 0 -2px 5px rgba(0,0,0,0.16),0 26px 44px rgba(0,0,0,0.5),0 0 36px rgba(126,242,198,0.2)}
.fx-bac__card:hover{z-index:8;transform:translate(-50%,-50%) translate3d(0,-14%,48px) rotate(0deg) scale(1.055);box-shadow:inset 0 1px 0 rgba(255,255,255,0.9),inset 0 -2px 5px rgba(0,0,0,0.12),0 30px 48px rgba(0,0,0,0.54),0 0 40px rgba(255,255,255,0.22)}
.fx-bac__card:active{transform:translate(-50%,-50%) translate3d(0,-10%,40px) rotate(0deg) scale(1.01);transition-duration:0.1s}
.fx-bac__card:focus-visible{outline:2px solid #F6F8FD;outline-offset:5px}
.fx-bac__card:not(.is-on){filter:saturate(0.78) brightness(0.86)}
.fx-bac__card:hover,.fx-bac__card.is-on{filter:saturate(1.04) brightness(1)}
.fx-bac__sheen{background:radial-gradient(180px circle at var(--mx,24%) var(--my,16%),rgba(255,255,255,0.5),transparent 56%)}
.fx-bac__chip{box-shadow:inset 0 1px 0 rgba(255,255,255,0.7)}
.fx-bac__detail{transition:border-color 0.3s,background 0.3s}
.fx-bac__detail:hover{border-color:rgba(126,242,198,0.32);background:rgba(126,242,198,0.06)}
.fx-bac__swatch{transition:background 0.45s}
.fx-bac__arrow{transition:transform 0.34s cubic-bezier(0.2,1.55,0.4,1),background 0.25s,color 0.25s}
.fx-bac__detail:hover .fx-bac__arrow{transform:translateX(3px);background:rgba(126,242,198,0.18)}
@media (prefers-reduced-motion:reduce){.fx-bac__card,.fx-bac__deck-glow,.fx-bac__detail,.fx-bac__arrow,.fx-bac__swatch{transition:none !important}}
`;

function setup(root) {
  const deck = root.querySelector('[data-deck]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const read = root.querySelector('[data-read]');
  const count = root.querySelector('[data-count]');
  const nameEl = root.querySelector('[data-name]');
  const subEl = root.querySelector('[data-sub]');
  const balEl = root.querySelector('[data-balance]');
  const swatch = root.querySelector('[data-swatch]');

  const data = [
    { name: 'Everyday', num: '4821', sub: 'Debit · Contactless', balance: '$4,280.60', swatch: 'linear-gradient(180deg,#7EF2C6,#4B8BD8)' },
    { name: 'Studio', num: '7714', sub: 'Business · Contactless', balance: '$12,940.00', swatch: 'linear-gradient(180deg,#D6C8FF,#6552D6)' },
    { name: 'Reserve', num: '2290', sub: 'Credit · Metal', balance: '$9,410.25', swatch: 'linear-gradient(180deg,#FFD0B8,#D65E86)' }
  ];

  let active = 0;

  function paint(animate) {
    cards.forEach((card, i) => {
      const on = i === active;
      card.classList.toggle('is-on', on);
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const d = data[active];
    read.textContent = d.name.toUpperCase() + ' · ' + d.num;
    count.textContent = '0' + (active + 1) + ' / 03';
    nameEl.textContent = d.name;
    subEl.textContent = d.sub;
    balEl.textContent = d.balance;
    swatch.style.background = d.swatch;
    if (animate) {
      balEl.animate(
        [{ opacity: 0.35, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
        { duration: 320, easing: 'cubic-bezier(.2,1.3,.35,1)' }
      );
    }
  }

  function select(i) {
    active = (i + cards.length) % cards.length;
    paint(true);
  }

  const handlers = cards.map(() => ({}));
  function bindCard(card, i) {
    const h = handlers[i];
    h.click = () => select(i);
    h.move = (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)).toFixed(1) + '%');
      card.style.setProperty('--my', Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)).toFixed(1) + '%');
    };
    card.addEventListener('click', h.click);
    card.addEventListener('pointermove', h.move);
  }

  function onDeckEnter() { root.classList.add('is-spread'); }
  function onDeckLeave() { root.classList.remove('is-spread'); }
  function onFocusIn() { root.classList.add('is-spread'); }
  function onFocusOut(event) {
    if (!deck.contains(event.relatedTarget)) root.classList.remove('is-spread');
  }
  function onKey(event) {
    if (!deck.contains(document.activeElement)) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      select(active + step);
      cards[active].focus({ preventScroll: true });
    } else if (event.key === 'Enter' || event.key === ' ') {
      // native button click handles the focused card
    }
  }

  cards.forEach(bindCard);
  deck.addEventListener('pointerenter', onDeckEnter);
  deck.addEventListener('pointerleave', onDeckLeave);
  deck.addEventListener('focusin', onFocusIn);
  deck.addEventListener('focusout', onFocusOut);
  root.addEventListener('keydown', onKey);
  paint(false);

  return () => {
    deck.removeEventListener('pointerenter', onDeckEnter);
    deck.removeEventListener('pointerleave', onDeckLeave);
    deck.removeEventListener('focusin', onFocusIn);
    deck.removeEventListener('focusout', onFocusOut);
    root.removeEventListener('keydown', onKey);
    cards.forEach((card, i) => {
      card.removeEventListener('click', handlers[i].click);
      card.removeEventListener('pointermove', handlers[i].move);
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bac',
  componentName: 'BankingAppCards'
});

export const mount = component.mount;
export const code = component.code;
export default component;

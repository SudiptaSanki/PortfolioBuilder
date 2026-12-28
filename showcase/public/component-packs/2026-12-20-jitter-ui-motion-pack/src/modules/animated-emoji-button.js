import { define } from '../_kit.js';

/* 11 — Animated emoji button
   A springy reaction button with a three-emoji picker, a burst of flying
   particles and a live count that toggles on click. */

export const meta = {
  slug: 'animated-emoji-button',
  name: 'Animated emoji button',
  group: 'Prompt, Glow & Trace Buttons',
  blurb: 'A glass emoji reaction button that pops on hover, fires a radial burst of particles on click, toggles the count, and lets you switch between heart, fire and star-struck.',
  hint: 'pick an emoji · click the big button to react · click again to undo'
};

const html = `
<div class="fx-aeb__inner" data-root>
  <div class="fx-aeb__wash" aria-hidden="true"></div>
  <div class="fx-aeb__top">
    <span class="fx-aeb__tag"><i aria-hidden="true"></i>REACTION BURST</span>
    <span class="fx-aeb__read" data-read>248 REACTIONS</span>
  </div>

  <div class="fx-aeb__center">
    <div class="fx-aeb__halo" aria-hidden="true"></div>
    <div class="fx-aeb__burst" data-burst aria-hidden="true"></div>
    <span class="fx-aeb__ring" data-ring aria-hidden="true"></span>
    <span class="fx-aeb__plus" data-plus aria-hidden="true">+1</span>

    <button class="fx-aeb__main" type="button" aria-pressed="false" aria-label="React with star-struck" data-react>
      <span class="fx-aeb__main-glint" aria-hidden="true"></span>
      <span class="fx-aeb__main-emoji" data-emoji aria-hidden="true">😍</span>
      <span class="fx-aeb__main-shadow" aria-hidden="true"></span>
    </button>

    <div class="fx-aeb__picker" role="group" aria-label="Choose a reaction">
      <button class="fx-aeb__pick" type="button" data-pick="heart" data-emoji="❤️" aria-label="React with heart" aria-pressed="false">❤️</button>
      <button class="fx-aeb__pick" type="button" data-pick="fire" data-emoji="🔥" aria-label="React with fire" aria-pressed="false">🔥</button>
      <button class="fx-aeb__pick is-on" type="button" data-pick="star" data-emoji="😍" aria-label="React with star-struck" aria-pressed="true">😍</button>
    </div>

    <div class="fx-aeb__count">
      <span class="fx-aeb__num" data-count aria-live="polite">248</span>
      <span class="fx-aeb__label" data-label>reactions · tap to join in</span>
    </div>
  </div>

  <p class="fx-aeb__hint">PICK AN EMOJI · CLICK THE BIG BUTTON TO REACT · CLICK AGAIN TO UNDO</p>
</div>
`;

const css = `
.fx-aeb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0B0C15;color:#F6F8FD;font-family:'Switzer','Segoe UI',system-ui,sans-serif}
.fx-aeb,.fx-aeb *,.fx-aeb *::before,.fx-aeb *::after{box-sizing:border-box}
.fx-aeb__inner{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:46px 20px 22px}
.fx-aeb__wash{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(64% 58% at 76% 24%,rgba(255,178,143,.17),transparent 66%),radial-gradient(60% 56% at 18% 78%,rgba(183,164,255,.15),transparent 66%),radial-gradient(46% 42% at 50% 50%,rgba(126,242,198,.07),transparent 72%)}
.fx-aeb__wash::after{content:"";position:absolute;inset:0;opacity:.24;background-image:radial-gradient(rgba(246,248,253,.18) 1px,transparent 1px);background-size:24px 24px;mask-image:radial-gradient(68% 68% at 50% 50%,#000,transparent 80%)}
.fx-aeb__top{position:absolute;left:18px;right:18px;top:16px;display:flex;align-items:center;justify-content:space-between;z-index:6;pointer-events:none}
.fx-aeb__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#9AA4BC;
  border:1px solid rgba(246,248,253,.14);background:rgba(12,16,28,.55);padding:5px 9px;border-radius:999px}
.fx-aeb__tag i{width:5px;height:5px;border-radius:50%;background:#FFB28F;box-shadow:0 0 10px #FFB28F}
.fx-aeb__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#FFB28F;font-variant-numeric:tabular-nums}

.fx-aeb__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:20px}
.fx-aeb__halo{position:absolute;left:50%;top:62px;width:min(64cqw,260px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;
  background:radial-gradient(circle at 44% 38%,rgba(255,178,143,.26),rgba(183,164,255,.14) 44%,transparent 72%);filter:blur(16px);transition:transform .6s cubic-bezier(.2,1.4,.4,1),filter .5s}
.fx-aeb.is-reacted .fx-aeb__halo{transform:translate(-50%,-50%) scale(1.12);filter:blur(20px)}
.fx-aeb__burst{position:absolute;left:50%;top:62px;width:0;height:0;pointer-events:none;z-index:7}
.fx-aeb__burst i{position:absolute;left:0;top:0;font-style:normal;font-size:var(--fs,20px);line-height:1;transform:translate(-50%,-50%) scale(.3);
  animation:fx-aeb-fly var(--dur,.8s) cubic-bezier(.16,.74,.3,1) forwards;filter:drop-shadow(0 4px 8px rgba(0,0,0,.32))}
.fx-aeb__ring{position:absolute;left:50%;top:62px;width:118px;height:118px;margin:-59px 0 0 -59px;border-radius:50%;border:2px solid rgba(255,178,143,.8);pointer-events:none;opacity:0;z-index:2}
.fx-aeb__ring.is-pop{animation:fx-aeb-ring .72s cubic-bezier(.2,.8,.3,1)}
.fx-aeb__plus{position:absolute;left:50%;top:4px;transform:translate(-50%,12px);font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.04em;color:#7EF2C6;opacity:0;pointer-events:none;z-index:8;text-shadow:0 0 12px rgba(126,242,198,.8)}
.fx-aeb__plus.is-pop{animation:fx-aeb-plus .9s cubic-bezier(.2,.8,.3,1)}

.fx-aeb__main{position:relative;width:118px;height:118px;border-radius:50%;appearance:none;cursor:pointer;outline:none;display:grid;place-items:center;border:1px solid rgba(255,255,255,.34);
  background:radial-gradient(circle at 32% 24%,rgba(255,255,255,.34),rgba(255,255,255,.08) 38%,rgba(255,178,143,.16) 72%,rgba(183,164,255,.22) 100%);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.46),inset 0 -8px 16px rgba(0,0,0,.32),0 20px 38px rgba(0,0,0,.42),0 0 34px rgba(255,178,143,.18);
  backdrop-filter:blur(18px) saturate(150%);-webkit-backdrop-filter:blur(18px) saturate(150%);
  transition:transform .46s cubic-bezier(.18,1.58,.34,1),box-shadow .4s,border-color .3s,background .4s}
.fx-aeb__main:hover{transform:translateY(-4px) scale(1.07) rotate(-3deg);border-color:rgba(255,255,255,.6);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.56),inset 0 -8px 16px rgba(0,0,0,.28),0 26px 46px rgba(0,0,0,.48),0 0 42px rgba(255,178,143,.32)}
.fx-aeb__main:hover .fx-aeb__main-emoji{transform:scale(1.1) rotate(5deg)}
.fx-aeb__main:active{transform:scale(.94);transition-duration:.09s}
.fx-aeb__main:focus-visible{outline:2px solid #FFB28F;outline-offset:5px}
.fx-aeb.is-reacted .fx-aeb__main{background:radial-gradient(circle at 32% 24%,rgba(255,255,255,.4),rgba(255,178,143,.26) 42%,rgba(255,126,138,.24) 72%,rgba(183,164,255,.26) 100%);
  border-color:rgba(255,200,178,.72);box-shadow:inset 0 2px 0 rgba(255,255,255,.56),inset 0 -8px 16px rgba(0,0,0,.24),0 20px 38px rgba(0,0,0,.42),0 0 42px rgba(255,139,115,.36)}
.fx-aeb__main.is-pop{animation:fx-aeb-pop .62s cubic-bezier(.18,1.7,.34,1)}
.fx-aeb__main-glint{position:absolute;left:18%;top:10%;width:42%;height:24%;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.86),rgba(255,255,255,.05));filter:blur(.7px);pointer-events:none}
.fx-aeb__main-emoji{position:relative;z-index:2;font-size:54px;line-height:1;transform:translateY(1px);filter:drop-shadow(0 6px 9px rgba(0,0,0,.32));transition:transform .42s cubic-bezier(.2,1.65,.4,1)}
.fx-aeb__main-shadow{position:absolute;left:50%;bottom:12px;width:44px;height:8px;transform:translateX(-50%);border-radius:50%;background:rgba(0,0,0,.32);filter:blur(4px);pointer-events:none}

.fx-aeb__picker{display:flex;align-items:center;gap:7px;padding:5px;border-radius:999px;border:1px solid rgba(246,248,253,.14);background:rgba(246,248,253,.05);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 10px 22px rgba(0,0,0,.26);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.fx-aeb__pick{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;appearance:none;border:1px solid transparent;background:transparent;font-size:18px;line-height:1;cursor:pointer;outline:none;opacity:.55;
  transition:transform .36s cubic-bezier(.2,1.65,.4,1),opacity .25s,background .25s,border-color .25s,box-shadow .25s}
.fx-aeb__pick:hover{opacity:1;transform:translateY(-2px) scale(1.14);background:rgba(246,248,253,.09)}
.fx-aeb__pick:active{transform:scale(.92)}
.fx-aeb__pick:focus-visible{outline:2px solid #FFB28F;outline-offset:2px}
.fx-aeb__pick.is-on{opacity:1;background:rgba(255,178,143,.17);border-color:rgba(255,178,143,.46);box-shadow:0 0 16px rgba(255,178,143,.2);transform:scale(1.06)}

.fx-aeb__count{display:flex;align-items:center;gap:8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.06em;color:#8E99B2}
.fx-aeb__num{font-size:15px;font-weight:700;letter-spacing:-.02em;color:#F6F8FD;font-variant-numeric:tabular-nums;transition:color .3s}
.fx-aeb.is-reacted .fx-aeb__num{color:#FFB28F}
.fx-aeb__label{letter-spacing:.05em}
.fx-aeb__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:rgba(246,248,253,.36)}
@keyframes fx-aeb-fly{0%{opacity:0;transform:translate(-50%,-50%) translate(0,0) scale(.3) rotate(0deg)}14%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) translate(var(--dx,0px),var(--dy,-90px)) scale(var(--scale,1.15)) rotate(var(--rot,30deg))}}
@keyframes fx-aeb-ring{0%{opacity:.85;transform:scale(.82)}100%{opacity:0;transform:scale(2.2)}}
@keyframes fx-aeb-plus{0%{opacity:0;transform:translate(-50%,14px) scale(.7)}25%{opacity:1}100%{opacity:0;transform:translate(-50%,-26px) scale(1.05)}}
@keyframes fx-aeb-pop{0%{transform:scale(.9)}36%{transform:scale(1.14) rotate(-5deg)}66%{transform:scale(.97) rotate(2deg)}100%{transform:scale(1) rotate(0deg)}}
@container (max-width:420px){
  .fx-aeb__inner{padding:44px 13px 18px}
  .fx-aeb__main{width:104px;height:104px}
  .fx-aeb__main-emoji{font-size:47px}
  .fx-aeb__halo,.fx-aeb__burst,.fx-aeb__ring{top:56px}
  .fx-aeb__center{gap:16px}
  .fx-aeb__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-aeb__main,.fx-aeb__main-emoji,.fx-aeb__pick,.fx-aeb__halo,.fx-aeb__num{transition:none !important}
  .fx-aeb__main.is-pop,.fx-aeb__ring.is-pop,.fx-aeb__plus.is-pop{animation:none}
}
`;

const twHtml = `
<div class="fx-aeb__inner absolute inset-0 flex items-center justify-center px-5 pb-5 pt-12" data-root>
  <div class="fx-aeb__wash pointer-events-none absolute inset-0 bg-[radial-gradient(64%_58%_at_76%_24%,rgba(255,178,143,0.17),transparent_66%),radial-gradient(60%_56%_at_18%_78%,rgba(183,164,255,0.15),transparent_66%)]" aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-[18px] top-4 z-[6] flex items-center justify-between">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[rgba(12,16,28,0.55)] px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em] text-[#9AA4BC]"><i class="size-[5px] rounded-full bg-[#FFB28F] shadow-[0_0_10px_#FFB28F]" aria-hidden="true"></i>REACTION BURST</span>
    <span class="font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em] text-[#FFB28F]" data-read>248 REACTIONS</span>
  </div>

  <div class="relative z-[3] flex flex-col items-center gap-5">
    <div class="fx-aeb__halo pointer-events-none absolute left-1/2 top-[62px] aspect-square w-[min(64cqw,260px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_44%_38%,rgba(255,178,143,0.26),rgba(183,164,255,0.14)_44%,transparent_72%)] blur-2xl" aria-hidden="true"></div>
    <div class="fx-aeb__burst pointer-events-none absolute left-1/2 top-[62px] z-[7] size-0" data-burst aria-hidden="true"></div>
    <span class="fx-aeb__ring pointer-events-none absolute left-1/2 top-[62px] -ml-[59px] -mt-[59px] size-[118px] rounded-full border-2 border-[#FFB28F]/80 opacity-0" data-ring aria-hidden="true"></span>
    <span class="fx-aeb__plus pointer-events-none absolute left-1/2 top-1 z-[8] -translate-x-1/2 font-[Commit_Mono,ui-monospace,monospace] text-[10px] text-[#7EF2C6] opacity-0" data-plus aria-hidden="true">+1</span>

    <button class="fx-aeb__main relative grid size-[118px] cursor-pointer appearance-none place-items-center rounded-full border border-white/35 bg-[radial-gradient(circle_at_32%_24%,rgba(255,255,255,0.34),rgba(255,255,255,0.08)_38%,rgba(255,178,143,0.16)_72%,rgba(183,164,255,0.22)_100%)] outline-none backdrop-blur-xl" type="button" aria-pressed="false" aria-label="React with star-struck" data-react>
      <span class="pointer-events-none absolute left-[18%] top-[10%] h-[24%] w-[42%] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(255,255,255,0.05))] blur-[0.7px]" aria-hidden="true"></span>
      <span class="fx-aeb__main-emoji relative z-[2] text-[54px] leading-none" data-emoji aria-hidden="true">😍</span>
      <span class="pointer-events-none absolute bottom-3 left-1/2 h-2 w-11 -translate-x-1/2 rounded-full bg-black/30 blur-[4px]" aria-hidden="true"></span>
    </button>

    <div class="flex items-center gap-[7px] rounded-full border border-white/15 bg-white/5 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_22px_rgba(0,0,0,0.26)] backdrop-blur-xl" role="group" aria-label="Choose a reaction">
      <button class="fx-aeb__pick grid size-9 cursor-pointer appearance-none place-items-center rounded-full border border-transparent bg-transparent text-lg leading-none opacity-55 outline-none" type="button" data-pick="heart" data-emoji="❤️" aria-label="React with heart" aria-pressed="false">❤️</button>
      <button class="fx-aeb__pick grid size-9 cursor-pointer appearance-none place-items-center rounded-full border border-transparent bg-transparent text-lg leading-none opacity-55 outline-none" type="button" data-pick="fire" data-emoji="🔥" aria-label="React with fire" aria-pressed="false">🔥</button>
      <button class="fx-aeb__pick is-on grid size-9 cursor-pointer appearance-none place-items-center rounded-full border border-[#FFB28F]/45 bg-[#FFB28F]/15 text-lg leading-none opacity-100 outline-none" type="button" data-pick="star" data-emoji="😍" aria-label="React with star-struck" aria-pressed="true">😍</button>
    </div>

    <div class="flex items-center gap-2 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.06em] text-[#8E99B2]">
      <span class="fx-aeb__num text-[15px] font-bold tracking-[-0.02em] text-[#F6F8FD]" data-count aria-live="polite">248</span>
      <span data-label>reactions · tap to join in</span>
    </div>
  </div>
  <p class="absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-white/40">PICK AN EMOJI · CLICK THE BIG BUTTON TO REACT · CLICK AGAIN TO UNDO</p>
</div>
`;

const twCss = `
.fx-aeb__halo{transition:transform 0.6s cubic-bezier(0.2,1.4,0.4,1),filter 0.5s}
.fx-aeb.is-reacted .fx-aeb__halo{transform:translate(-50%,-50%) scale(1.12);filter:blur(20px)}
.fx-aeb__burst i{position:absolute;left:0;top:0;font-style:normal;font-size:var(--fs,20px);line-height:1;transform:translate(-50%,-50%) scale(0.3);animation:fx-aeb-fly var(--dur,0.8s) cubic-bezier(0.16,0.74,0.3,1) forwards;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.32))}
.fx-aeb__ring.is-pop{animation:fx-aeb-ring 0.72s cubic-bezier(0.2,0.8,0.3,1)}
.fx-aeb__plus{transform:translate(-50%,12px);text-shadow:0 0 12px rgba(126,242,198,0.8)}
.fx-aeb__plus.is-pop{animation:fx-aeb-plus 0.9s cubic-bezier(0.2,0.8,0.3,1)}
.fx-aeb__main{box-shadow:inset 0 2px 0 rgba(255,255,255,0.46),inset 0 -8px 16px rgba(0,0,0,0.32),0 20px 38px rgba(0,0,0,0.42),0 0 34px rgba(255,178,143,0.18);backdrop-filter:blur(18px) saturate(150%);transition:transform 0.46s cubic-bezier(0.18,1.58,0.34,1),box-shadow 0.4s,border-color 0.3s,background 0.4s}
.fx-aeb__main:hover{transform:translateY(-4px) scale(1.07) rotate(-3deg);border-color:rgba(255,255,255,0.6);box-shadow:inset 0 2px 0 rgba(255,255,255,0.56),inset 0 -8px 16px rgba(0,0,0,0.28),0 26px 46px rgba(0,0,0,0.48),0 0 42px rgba(255,178,143,0.32)}
.fx-aeb__main:hover .fx-aeb__main-emoji{transform:scale(1.1) rotate(5deg)}
.fx-aeb__main:active{transform:scale(0.94);transition-duration:0.09s}
.fx-aeb__main:focus-visible{outline:2px solid #FFB28F;outline-offset:5px}
.fx-aeb.is-reacted .fx-aeb__main{background:radial-gradient(circle at 32% 24%,rgba(255,255,255,0.4),rgba(255,178,143,0.26) 42%,rgba(255,126,138,0.24) 72%,rgba(183,164,255,0.26) 100%);border-color:rgba(255,200,178,0.72);box-shadow:inset 0 2px 0 rgba(255,255,255,0.56),inset 0 -8px 16px rgba(0,0,0,0.24),0 20px 38px rgba(0,0,0,0.42),0 0 42px rgba(255,139,115,0.36)}
.fx-aeb__main.is-pop{animation:fx-aeb-pop 0.62s cubic-bezier(0.18,1.7,0.34,1)}
.fx-aeb__main-emoji{transform:translateY(1px);filter:drop-shadow(0 6px 9px rgba(0,0,0,0.32));transition:transform 0.42s cubic-bezier(0.2,1.65,0.4,1)}
.fx-aeb__pick{opacity:0.55;transition:transform 0.36s cubic-bezier(0.2,1.65,0.4,1),opacity 0.25s,background 0.25s,border-color 0.25s,box-shadow 0.25s}
.fx-aeb__pick:hover{opacity:1;transform:translateY(-2px) scale(1.14);background:rgba(246,248,253,0.09)}
.fx-aeb__pick:active{transform:scale(0.92)}
.fx-aeb__pick:focus-visible{outline:2px solid #FFB28F;outline-offset:2px}
.fx-aeb__pick.is-on{opacity:1;background:rgba(255,178,143,0.17);border-color:rgba(255,178,143,0.46);box-shadow:0 0 16px rgba(255,178,143,0.2);transform:scale(1.06)}
.fx-aeb__num{transition:color 0.3s}
.fx-aeb.is-reacted .fx-aeb__num{color:#FFB28F}
@keyframes fx-aeb-fly{0%{opacity:0;transform:translate(-50%,-50%) translate(0,0) scale(0.3) rotate(0deg)}14%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) translate(var(--dx,0px),var(--dy,-90px)) scale(var(--scale,1.15)) rotate(var(--rot,30deg))}}
@keyframes fx-aeb-ring{0%{opacity:0.85;transform:scale(0.82)}100%{opacity:0;transform:scale(2.2)}}
@keyframes fx-aeb-plus{0%{opacity:0;transform:translate(-50%,14px) scale(0.7)}25%{opacity:1}100%{opacity:0;transform:translate(-50%,-26px) scale(1.05)}}
@keyframes fx-aeb-pop{0%{transform:scale(0.9)}36%{transform:scale(1.14) rotate(-5deg)}66%{transform:scale(0.97) rotate(2deg)}100%{transform:scale(1) rotate(0deg)}}
@media (prefers-reduced-motion:reduce){.fx-aeb__main,.fx-aeb__main-emoji,.fx-aeb__pick,.fx-aeb__halo,.fx-aeb__num{transition:none !important}.fx-aeb__main.is-pop,.fx-aeb__ring.is-pop,.fx-aeb__plus.is-pop{animation:none}}
`;

function setup(root) {
  const main = root.querySelector('[data-react]');
  const emojiEl = root.querySelector('[data-emoji]');
  const picks = Array.from(root.querySelectorAll('[data-pick]'));
  const burst = root.querySelector('[data-burst]');
  const ring = root.querySelector('[data-ring]');
  const plus = root.querySelector('[data-plus]');
  const read = root.querySelector('[data-read]');
  const countEl = root.querySelector('[data-count]');
  const label = root.querySelector('[data-label]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let activeEmoji = '😍';
  let reacted = false;
  let count = 248;
  let timers = [];

  function clearTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  }

  function paintPicks() {
    picks.forEach((pick) => {
      const on = pick.dataset.emoji === activeEmoji;
      pick.classList.toggle('is-on', on);
      pick.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function paintCount() {
    countEl.textContent = String(count);
    read.textContent = count + ' REACTIONS';
    label.textContent = reacted ? 'you reacted · click to undo' : 'reactions · tap to join in';
    main.setAttribute('aria-pressed', reacted ? 'true' : 'false');
    main.setAttribute('aria-label', (reacted ? 'Remove ' : 'React with ') + activeEmoji);
    root.classList.toggle('is-reacted', reacted);
  }

  function spawnBurst() {
    burst.innerHTML = '';
    if (reduce) return;
    const total = 9;
    for (let i = 0; i < total; i += 1) {
      const node = document.createElement('i');
      node.textContent = activeEmoji;
      const angle = (-160 + (i / (total - 1)) * 140) * (Math.PI / 180);
      const dist = 82 + (i % 3) * 22;
      node.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
      node.style.setProperty('--dy', (Math.sin(angle) * dist - 10).toFixed(1) + 'px');
      node.style.setProperty('--rot', (-40 + i * 11) + 'deg');
      node.style.setProperty('--scale', (0.8 + (i % 4) * 0.15).toFixed(2));
      node.style.setProperty('--fs', (15 + (i % 3) * 5) + 'px');
      node.style.setProperty('--dur', (0.65 + (i % 3) * 0.13).toFixed(2) + 's');
      burst.appendChild(node);
    }
    const clearId = window.setTimeout(() => { burst.innerHTML = ''; }, 1100);
    timers.push(clearId);
  }

  function react() {
    reacted = !reacted;
    count += reacted ? 1 : -1;
    paintCount();
    main.classList.remove('is-pop');
    void main.offsetWidth;
    if (!reduce) main.classList.add('is-pop');
    if (reacted) {
      spawnBurst();
      ring.classList.remove('is-pop');
      plus.classList.remove('is-pop');
      void ring.offsetWidth;
      if (!reduce) {
        ring.classList.add('is-pop');
        plus.classList.add('is-pop');
      }
    } else {
      burst.innerHTML = '';
    }
  }

  function pickEmoji(event) {
    const pick = event.currentTarget;
    activeEmoji = pick.dataset.emoji;
    emojiEl.textContent = activeEmoji;
    paintPicks();
    paintCount();
    main.classList.remove('is-pop');
    void main.offsetWidth;
    if (!reduce) main.classList.add('is-pop');
  }

  main.addEventListener('click', react);
  picks.forEach((pick) => pick.addEventListener('click', pickEmoji));
  paintPicks();
  paintCount();

  return () => {
    clearTimers();
    burst.innerHTML = '';
    main.removeEventListener('click', react);
    picks.forEach((pick) => pick.removeEventListener('click', pickEmoji));
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-aeb',
  componentName: 'AnimatedEmojiButton'
});

export const mount = component.mount;
export const code = component.code;
export default component;

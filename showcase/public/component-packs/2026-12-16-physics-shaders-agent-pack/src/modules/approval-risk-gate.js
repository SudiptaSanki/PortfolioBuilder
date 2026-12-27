import { define } from '../_kit.js';

/* 24 — Approval risk gate
   The gate decides, not the label: three weighted factors score the action,
   and the tier sets the ceiling. Approve is a hold — release early and the
   fill decays — and above the ceiling the gate refuses and asks for a second
   approver instead of quietly letting it through. */

export const meta = {
  slug: 'approval-risk-gate',
  name: 'Approval risk gate',
  group: 'Agent & Telemetry UI',
  blurb: 'Three weighted factors score the action and the tier sets the ceiling. Approval is a hold that decays if you release early, and above the ceiling the gate refuses and asks for a second approver.',
  hint: 'hold to approve · release early and it decays'
};

const html = `
<div class="fx-ar" data-root>
  <div class="fx-ar__head">
    <p class="fx-ar__title">Approval <em>gate</em></p>
    <p class="fx-ar__read" data-read>RISK 62 · REVIEW</p>
  </div>

  <div class="fx-ar__card" data-card>
    <p class="fx-ar__kicker">ACTION · ROTATE PROD CREDENTIALS</p>
    <p class="fx-ar__action">Restart 3 services in eu-west</p>
    <ul class="fx-ar__factors">
      <li><span>Blast radius</span><i><b data-w="70"></b></i><em>+34</em></li>
      <li><span>Data exposure</span><i><b data-w="45"></b></i><em>+18</em></li>
      <li><span>Reversibility</span><i><b data-w="28"></b></i><em>+10</em></li>
    </ul>
    <div class="fx-ar__score">
      <span class="fx-ar__scorenum" data-score>62</span>
      <span class="fx-ar__scorelab">RISK SCORE · CEILING <b data-ceiling>70</b></span>
    </div>
  </div>

  <div class="fx-ar__tiers" role="group" aria-label="Approval tier">
    <button class="fx-ar__tier" type="button" data-tier="0" aria-pressed="false">Low</button>
    <button class="fx-ar__tier" type="button" data-tier="1" aria-pressed="true">Medium</button>
    <button class="fx-ar__tier" type="button" data-tier="2" aria-pressed="false">High</button>
  </div>

  <div class="fx-ar__actions">
    <button class="fx-ar__deny" type="button" data-deny>Deny</button>
    <button class="fx-ar__approve" type="button" data-approve aria-label="Hold to approve">
      <span class="fx-ar__fill" data-fill aria-hidden="true"></span>
      <span class="fx-ar__alabel" data-alabel>Hold to approve</span>
    </button>
  </div>

  <p class="fx-ar__audit" data-audit>AWAITING HUMAN APPROVAL · POLICY V3</p>

  <p class="fx-ar__hint">HOLD TO APPROVE · RELEASE EARLY AND THE FILL DECAYS · 1 AND 2 AND 3 SET THE TIER</p>
</div>
`;

const css = `
.fx-ar{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:flex;flex-direction:column;padding:38px 16px 34px}
.fx-ar,.fx-ar *,.fx-ar *::before,.fx-ar *::after{box-sizing:border-box}
.fx-ar__head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:9px}
.fx-ar__title{margin:0;font-size:15px;font-weight:500;letter-spacing:-.03em}
.fx-ar__title em{font-style:normal;color:#A855F7}
.fx-ar__read{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.14em;color:#52525B;text-transform:uppercase;font-variant-numeric:tabular-nums}
.fx-ar__card{border:1px solid rgba(244,244,245,.12);border-radius:4px;
  background:linear-gradient(160deg,rgba(17,17,20,.86),rgba(9,9,11,.72));padding:11px 12px;
  transition:border-color .3s,background .3s}
.fx-ar__card.is-approved{border-color:rgba(34,211,238,.55);background:linear-gradient(160deg,rgba(34,211,238,.1),rgba(9,9,11,.72))}
.fx-ar__card.is-denied{border-color:rgba(168,85,247,.5);background:linear-gradient(160deg,rgba(168,85,247,.1),rgba(9,9,11,.72))}
.fx-ar__kicker{margin:0 0 6px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  letter-spacing:.2em;color:#52525B;text-transform:uppercase}
.fx-ar__action{margin:0;font-size:14px;font-weight:500;letter-spacing:-.03em}
.fx-ar__factors{list-style:none;margin:11px 0 0;padding:0;display:grid;gap:6px}
.fx-ar__factors li{display:grid;grid-template-columns:minmax(0,86px) minmax(0,1fr) auto;
  align-items:center;gap:8px;font-size:9px;color:#A1A1AA}
.fx-ar__factors i{display:block;height:3px;border-radius:2px;background:rgba(244,244,245,.12);
  overflow:hidden}
.fx-ar__factors b{display:block;height:100%;width:0;border-radius:2px;
  background:linear-gradient(90deg,#22D3EE,#A855F7);transition:width .7s cubic-bezier(.16,1,.3,1)}
.fx-ar__factors em{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7.5px;
  font-style:normal;color:#F4F4F5;font-variant-numeric:tabular-nums}
.fx-ar__score{display:flex;align-items:baseline;gap:8px;margin-top:11px;padding-top:9px;
  border-top:1px solid rgba(244,244,245,.09)}
.fx-ar__scorenum{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:19px;
  letter-spacing:-.02em;color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-ar__card.is-over .fx-ar__scorenum{color:#A855F7}
.fx-ar__scorelab{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  letter-spacing:.16em;color:#52525B;text-transform:uppercase}
.fx-ar__scorelab b{color:#A1A1AA;font-weight:400}
.fx-ar__tiers{display:flex;gap:4px;margin-top:9px}
.fx-ar__tier{appearance:none;flex:1;border:1px solid rgba(244,244,245,.16);background:transparent;
  color:#A1A1AA;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.14em;text-transform:uppercase;padding:5px 0;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .14s}
.fx-ar__tier:hover{color:#F4F4F5;border-color:rgba(34,211,238,.55)}
.fx-ar__tier:active{transform:scale(.97)}
.fx-ar__tier[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-ar__tier:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-ar__actions{display:flex;gap:6px;margin-top:auto;padding-top:11px}
.fx-ar__deny{appearance:none;border:1px solid rgba(244,244,245,.18);background:transparent;
  color:#A1A1AA;font-family:inherit;font-size:10.5px;padding:7px 12px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s,background .2s,transform .14s}
.fx-ar__deny:hover{color:#F4F4F5;border-color:rgba(168,85,247,.7);background:rgba(168,85,247,.12)}
.fx-ar__deny:active{transform:scale(.97)}
.fx-ar__deny:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-ar__approve{position:relative;overflow:hidden;flex:1;appearance:none;border:1px solid #A855F7;
  background:rgba(168,85,247,.16);color:#F4F4F5;font-family:inherit;font-size:10.5px;font-weight:600;
  padding:7px 12px;border-radius:2px;cursor:pointer;user-select:none;-webkit-user-select:none;
  transition:border-color .2s,background .2s,transform .14s,opacity .2s}
.fx-ar__approve:hover{background:rgba(168,85,247,.26)}
.fx-ar__approve:active{transform:scale(.985)}
.fx-ar__approve:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
.fx-ar__approve:disabled{cursor:not-allowed;opacity:.55;border-color:rgba(244,244,245,.2);
  background:transparent;color:#A1A1AA}
.fx-ar__fill{position:absolute;left:0;top:0;bottom:0;width:0;
  background:linear-gradient(90deg,rgba(34,211,238,.55),rgba(168,85,247,.75));z-index:0}
.fx-ar__alabel{position:relative;z-index:1}
.fx-ar__approve.is-done{border-color:#22D3EE;background:rgba(34,211,238,.18)}
.fx-ar__audit{margin:9px 0 0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  letter-spacing:.16em;color:#52525B;text-transform:uppercase;transition:color .25s}
.fx-ar__audit.is-approved{color:#22D3EE}
.fx-ar__audit.is-denied{color:#A855F7}
.fx-ar__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none}
@container (max-width:430px){
  .fx-ar{padding:36px 12px 30px}
  .fx-ar__hint{display:none}
  .fx-ar__factors li{grid-template-columns:minmax(0,70px) minmax(0,1fr) auto}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#09090B] px-4 pb-[34px] pt-[38px] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="mb-[9px] flex items-baseline justify-between gap-2.5">
    <p class="m-0 text-[15px] font-medium tracking-[-0.03em]">Approval <em class="not-italic text-[#A855F7]">gate</em></p>
    <p class="m-0 text-[7px] uppercase tracking-[0.14em] text-[#52525B] [font-variant-numeric:tabular-nums]" data-read>RISK 62 · REVIEW</p>
  </div>

  <div class="rounded border border-[#F4F4F51F] bg-[linear-gradient(160deg,rgba(17,17,20,0.86),rgba(9,9,11,0.72))] px-3 py-[11px]" data-card>
    <p class="mb-1.5 mt-0 text-[6.5px] uppercase tracking-[0.2em] text-[#52525B]">ACTION · ROTATE PROD CREDENTIALS</p>
    <p class="m-0 text-sm font-medium tracking-[-0.03em]">Restart 3 services in eu-west</p>
    <ul class="mb-0 mt-[11px] grid list-none gap-1.5 p-0">
      <li class="grid grid-cols-[minmax(0,86px)_minmax(0,1fr)_auto] items-center gap-2 text-[9px] text-[#A1A1AA]"><span>Blast radius</span><i class="block h-[3px] overflow-hidden rounded-sm bg-[#F4F4F51F]"><b class="block h-full w-0 rounded-sm" data-w="70"></b></i><em class="text-[7.5px] not-italic text-[#F4F4F5] [font-variant-numeric:tabular-nums]">+34</em></li>
      <li class="grid grid-cols-[minmax(0,86px)_minmax(0,1fr)_auto] items-center gap-2 text-[9px] text-[#A1A1AA]"><span>Data exposure</span><i class="block h-[3px] overflow-hidden rounded-sm bg-[#F4F4F51F]"><b class="block h-full w-0 rounded-sm" data-w="45"></b></i><em class="text-[7.5px] not-italic text-[#F4F4F5] [font-variant-numeric:tabular-nums]">+18</em></li>
      <li class="grid grid-cols-[minmax(0,86px)_minmax(0,1fr)_auto] items-center gap-2 text-[9px] text-[#A1A1AA]"><span>Reversibility</span><i class="block h-[3px] overflow-hidden rounded-sm bg-[#F4F4F51F]"><b class="block h-full w-0 rounded-sm" data-w="28"></b></i><em class="text-[7.5px] not-italic text-[#F4F4F5] [font-variant-numeric:tabular-nums]">+10</em></li>
    </ul>
    <div class="mt-[11px] flex items-baseline gap-2 border-t border-[#F4F4F517] pt-[9px]">
      <span class="text-[19px] tracking-[-0.02em] text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-score>62</span>
      <span class="text-[6.5px] uppercase tracking-[0.16em] text-[#52525B]">RISK SCORE · CEILING <b class="font-normal text-[#A1A1AA]" data-ceiling>70</b></span>
    </div>
  </div>

  <div class="mt-[9px] flex gap-1" role="group" aria-label="Approval tier">
    <button class="fx-ar__tier flex-1 cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent py-1 text-[8px] uppercase tracking-[0.14em] text-[#A1A1AA] transition hover:border-[#22D3EE8C] hover:text-[#F4F4F5] active:scale-[0.97]" type="button" data-tier="0" aria-pressed="false">Low</button>
    <button class="fx-ar__tier flex-1 cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent py-1 text-[8px] uppercase tracking-[0.14em] text-[#A1A1AA] transition hover:border-[#22D3EE8C] hover:text-[#F4F4F5] active:scale-[0.97]" type="button" data-tier="1" aria-pressed="true">Medium</button>
    <button class="fx-ar__tier flex-1 cursor-pointer appearance-none rounded-sm border border-[#F4F4F529] bg-transparent py-1 text-[8px] uppercase tracking-[0.14em] text-[#A1A1AA] transition hover:border-[#22D3EE8C] hover:text-[#F4F4F5] active:scale-[0.97]" type="button" data-tier="2" aria-pressed="false">High</button>
  </div>

  <div class="mt-auto flex gap-1.5 pt-[11px]">
    <button class="cursor-pointer appearance-none rounded-sm border border-[#F4F4F52E] bg-transparent px-3 py-[7px] text-[10.5px] text-[#A1A1AA] transition hover:border-[#A855F7B3] hover:bg-[#A855F71F] hover:text-[#F4F4F5] active:scale-[0.97]" type="button" data-deny>Deny</button>
    <button class="fx-ar__approve relative flex-1 cursor-pointer select-none appearance-none overflow-hidden rounded-sm border border-[#A855F7] bg-[#A855F729] px-3 py-[7px] text-[10.5px] font-semibold text-[#F4F4F5] transition hover:bg-[#A855F742] active:scale-[0.985] disabled:cursor-not-allowed disabled:border-[#F4F4F533] disabled:bg-transparent disabled:text-[#A1A1AA] disabled:opacity-55" type="button" data-approve aria-label="Hold to approve">
      <span class="absolute bottom-0 left-0 top-0 z-0 w-0" data-fill aria-hidden="true"></span>
      <span class="relative z-[1]" data-alabel>Hold to approve</span>
    </button>
  </div>

  <p class="fx-ar__audit mb-0 mt-2 text-[6.5px] uppercase tracking-[0.16em] text-[#52525B] transition-colors" data-audit>AWAITING HUMAN APPROVAL · POLICY V3</p>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">HOLD TO APPROVE · RELEASE EARLY AND THE FILL DECAYS · 1 AND 2 AND 3 SET THE TIER</p>
</div>
`;

const twCss = `
.fx-ar__card.is-approved{border-color:rgba(34,211,238,0.55);background:linear-gradient(160deg,rgba(34,211,238,0.1),rgba(9,9,11,0.72))}
.fx-ar__card.is-denied{border-color:rgba(168,85,247,0.5);background:linear-gradient(160deg,rgba(168,85,247,0.1),rgba(9,9,11,0.72))}
.fx-ar__card.is-over .fx-ar__scorenum{color:#A855F7}
.fx-ar__factors b{display:block;height:100%;width:0;border-radius:2px;background:linear-gradient(90deg,#22D3EE,#A855F7);transition:width_0.7s_cubic-bezier(0.16,1,0.3,1)}
.fx-ar__tier[aria-pressed="true"]{color:#04181C;background:#22D3EE;border-color:#22D3EE;font-weight:600}
.fx-ar__fill{background:linear-gradient(90deg,rgba(34,211,238,0.55),rgba(168,85,247,0.75))}
.fx-ar__approve.is-done{border-color:#22D3EE;background:rgba(34,211,238,0.18)}
.fx-ar__audit.is-approved{color:#22D3EE}
.fx-ar__audit.is-denied{color:#A855F7}
.fx-ar__tier:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-ar__deny:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-ar__approve:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const read = root.querySelector('[data-read]');
  const audit = root.querySelector('[data-audit]');
  const scoreEl = root.querySelector('[data-score]');
  const ceilingEl = root.querySelector('[data-ceiling]');
  const approve = root.querySelector('[data-approve]');
  const alabel = root.querySelector('[data-alabel]');
  const fill = root.querySelector('[data-fill]');
  const deny = root.querySelector('[data-deny]');
  const tiers = Array.prototype.slice.call(root.querySelectorAll('[data-tier]'));
  const meters = Array.prototype.slice.call(root.querySelectorAll('[data-w]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CEILINGS = [90, 70, 50];
  const LABELS = ['LOW', 'MEDIUM', 'HIGH'];
  const SCORE = 62;
  const HOLD_MS = 1400;

  let tier = 1;
  let progress = 0;
  let holding = false;
  let state = 'idle';
  let raf = 0;
  let last = 0;

  meters.forEach((bar) => {
    const target = Number(bar.dataset.w);
    window.setTimeout(() => {
      bar.style.background = 'linear-gradient(90deg,#22D3EE,#A855F7)';
      bar.style.width = target + '%';
    }, 120);
  });

  function paint() {
    const ceiling = CEILINGS[tier];
    const over = SCORE > ceiling;
    card.classList.toggle('is-over', over);
    card.classList.toggle('is-approved', state === 'approved');
    card.classList.toggle('is-denied', state === 'denied');
    ceilingEl.textContent = String(ceiling);
    scoreEl.textContent = String(SCORE);
    fill.style.width = (progress * 100).toFixed(1) + '%';
    read.textContent = state === 'approved'
      ? 'APPROVED · ' + LABELS[tier]
      : state === 'denied'
        ? 'DENIED · ' + LABELS[tier]
        : 'RISK ' + SCORE + ' · ' + (over ? 'SECOND APPROVER' : 'REVIEW');
    if (state === 'approved') {
      alabel.textContent = 'Approved';
      approve.classList.add('is-done');
      approve.disabled = true;
      audit.textContent = 'APPROVED · HUMAN · TIER ' + LABELS[tier] + ' · AUDIT LOGGED';
      audit.classList.add('is-approved');
      audit.classList.remove('is-denied');
    } else if (state === 'denied') {
      alabel.textContent = 'Hold to approve';
      approve.classList.remove('is-done');
      approve.disabled = true;
      audit.textContent = 'DENIED · HUMAN · ACTION BLOCKED';
      audit.classList.add('is-denied');
      audit.classList.remove('is-approved');
    } else {
      approve.classList.remove('is-done');
      approve.disabled = over;
      alabel.textContent = over ? 'Needs second approver' : 'Hold to approve';
      audit.textContent = over
        ? 'BLOCKED · SCORE ' + SCORE + ' EXCEEDS CEILING ' + ceiling
        : 'AWAITING HUMAN APPROVAL · POLICY V3';
      audit.classList.remove('is-approved', 'is-denied');
    }
  }

  function setTier(value) {
    tier = value;
    tiers.forEach((button) => {
      button.setAttribute('aria-pressed', Number(button.dataset.tier) === value ? 'true' : 'false');
    });
    state = 'idle';
    progress = 0;
    paint();
  }

  tiers.forEach((button) => {
    button.addEventListener('click', () => setTier(Number(button.dataset.tier)), { signal });
  });

  function beginHold() {
    if (state !== 'idle' || approve.disabled) return;
    holding = true;
  }

  function endHold() {
    if (!holding) return;
    holding = false;
    if (progress >= 0.999) {
      state = 'approved';
      progress = 1;
    }
    paint();
  }

  approve.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    beginHold();
  }, { signal });
  approve.addEventListener('pointerup', endHold, { signal });
  approve.addEventListener('pointerleave', endHold, { signal });
  approve.addEventListener('pointercancel', endHold, { signal });
  approve.addEventListener('keydown', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    beginHold();
  }, { signal });
  approve.addEventListener('keyup', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    if (progress >= 0.999) {
      holding = false;
      state = 'approved';
      progress = 1;
      paint();
      return;
    }
    endHold();
  }, { signal });

  deny.addEventListener('click', () => {
    holding = false;
    progress = 0;
    state = state === 'denied' ? 'idle' : 'denied';
    paint();
  }, { signal });

  root.addEventListener('keydown', (event) => {
    if (event.key === '1' || event.key === '2' || event.key === '3') {
      event.preventDefault();
      setTier(Number(event.key) - 1);
    }
  });

  function tick(now) {
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    const rate = reduce ? dt / 700 : dt / HOLD_MS;
    if (holding && state === 'idle' && !approve.disabled) {
      progress = Math.min(1, progress + rate);
      fill.style.width = (progress * 100).toFixed(1) + '%';
      if (progress >= 1) {
        holding = false;
        state = 'approved';
        paint();
      }
    } else if (!holding && progress > 0 && state === 'idle') {
      progress = Math.max(0, progress - rate * 2.4);
      fill.style.width = (progress * 100).toFixed(1) + '%';
      if (progress === 0) paint();
    }
    raf = window.requestAnimationFrame(tick);
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ar',
  componentName: 'ApprovalRiskGate'
});

export const mount = component.mount;
export const code = component.code;
export default component;

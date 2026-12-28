import { define } from '../_kit.js';

/* 16 — 3D flip protocol card
   A two-sided call-sheet card: the cover is a production-desk plate
   under glass, the back is a four-step shooting protocol with status
   lamps and a readout strip. Click, Enter or Space turns the card on
   its Y axis and aria-pressed reports which face is up. */

export const meta = {
  slug: '3d-flip-protocol-card',
  name: '3D flip protocol card',
  group: 'Physics & Tactile Controls',
  blurb: 'A call-sheet card that turns over on its Y axis: a production-desk photograph under glass on the cover and a four-step protocol with status lamps on the back. Click, Enter or Space flips it and the state reports which face is up.',
  hint: 'click, Enter or Space to flip the card'
};

const IMG = 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=900&amp;h=900&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-xp" data-root>
  <span class="fx-xp__room" aria-hidden="true"></span>
  <span class="fx-xp__floor" aria-hidden="true"></span>

  <div class="fx-xp__scene">
    <button class="fx-xp__card" type="button" data-card aria-pressed="false" aria-label="Flip the protocol card between cover and protocol">
      <span class="fx-xp__face fx-xp__face--front">
        <span class="fx-xp__glass">
          <img src="${IMG}" alt="A monitor with a magenta glow on a production desk" loading="lazy" decoding="async" />
          <span class="fx-xp__sheen" aria-hidden="true"></span>
        </span>
        <span class="fx-xp__frontMeta">
          <b>PROTOCOL 07</b>
          <i>NIGHT CAPTURE · 2.39:1</i>
        </span>
        <span class="fx-xp__flipHint" aria-hidden="true">FLIP ▸</span>
      </span>

      <span class="fx-xp__face fx-xp__face--back">
        <span class="fx-xp__backHead"><b>SHOOT PROTOCOL</b><i>07 / 12</i></span>
        <span class="fx-xp__steps">
          <span class="is-done"><u>01</u><b>Arm camera</b><i>24 fps · 180°</i></span>
          <span class="is-done"><u>02</u><b>Lock focus</b><i>12.4 m · ƒ/1.8</i></span>
          <span class="is-live"><u>03</u><b>Roll gate</b><i>REC · take 3</i></span>
          <span><u>04</u><b>Slate out</b><i>pending</i></span>
        </span>
        <span class="fx-xp__meter"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
        <span class="fx-xp__stamp" aria-hidden="true">APPROVED · 12/19</span>
        <span class="fx-xp__flipHint" aria-hidden="true">◂ COVER</span>
      </span>
    </button>
  </div>

  <div class="fx-xp__hud">
    <span class="fx-xp__tag"><i aria-hidden="true"></i>PROTOCOL CARD · 3D FLIP</span>
    <span class="fx-xp__read" data-read>FACE A · COVER</span>
  </div>

  <p class="fx-xp__hint">CLICK, ENTER OR SPACE TURNS THE CARD · ARIA-PRESSED SAYS WHICH FACE</p>
</div>
`;

const css = `
.fx-xp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(70% 64% at 50% 42%,#1C151B,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-xp,.fx-xp *,.fx-xp *::before,.fx-xp *::after{box-sizing:border-box}
.fx-xp [data-root]{position:absolute;inset:0}
.fx-xp__room{position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(112deg,rgba(245,240,230,.028) 0 1px,transparent 1px 8px),
    radial-gradient(46% 38% at 26% 20%,rgba(244,184,96,.16),transparent 72%),
    radial-gradient(44% 36% at 78% 76%,rgba(111,227,242,.12),transparent 72%)}
.fx-xp__floor{position:absolute;left:50%;bottom:14%;width:46%;height:12px;transform:translateX(-50%);
  border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.72),transparent 76%);filter:blur(2px)}
.fx-xp__scene{position:absolute;inset:0;display:grid;place-items:center;perspective:1300px}
.fx-xp__card{position:relative;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;
  width:min(44%,256px);aspect-ratio:0.74;transform-style:preserve-3d;
  transition:transform .72s cubic-bezier(.3,1.04,.36,1);outline:none}
.fx-xp__card[aria-pressed="true"]{transform:rotateY(180deg)}
.fx-xp__card:focus-visible{outline:2px solid #6FE3F2;outline-offset:12px;border-radius:10px}
.fx-xp__face{position:absolute;inset:0;border-radius:10px;overflow:hidden;backface-visibility:hidden;
  display:flex;flex-direction:column;border:1px solid rgba(245,240,230,.22);
  box-shadow:0 26px 48px rgba(0,0,0,.62),inset 0 1px 0 rgba(245,240,230,.16);
  transition:box-shadow .3s,border-color .3s}
.fx-xp__card:hover .fx-xp__face{border-color:rgba(244,184,96,.65);
  box-shadow:0 32px 58px rgba(0,0,0,.68),0 0 30px rgba(244,184,96,.24),inset 0 1px 0 rgba(245,240,230,.2)}
.fx-xp__face--front{background:linear-gradient(165deg,#211A1E,#100D11 62%,#181216)}
.fx-xp__glass{position:relative;display:block;flex:1;min-height:0;margin:7% 7% 0;border-radius:5px;overflow:hidden;
  box-shadow:0 0 0 1px rgba(245,240,230,.16),inset 0 0 26px rgba(0,0,0,.4)}
.fx-xp__glass img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(1.1) contrast(1.06) brightness(.9);
  transition:transform .8s cubic-bezier(.22,1,.36,1)}
.fx-xp__card:hover .fx-xp__glass img{transform:scale(1.05)}
.fx-xp__sheen{position:absolute;inset:0;mix-blend-mode:screen;pointer-events:none;
  background:linear-gradient(124deg,rgba(255,255,255,.22),transparent 28%,transparent 70%,rgba(244,184,96,.22))}
.fx-xp__frontMeta{display:grid;gap:1px;padding:9px 10px 11px}
.fx-xp__frontMeta b{font-family:'Silkscreen',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#F5F0E6}
.fx-xp__frontMeta i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5.5px;letter-spacing:.07em;color:#F4B860}
.fx-xp__flipHint{position:absolute;right:10px;bottom:7px;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;
  letter-spacing:.07em;color:rgba(245,240,230,.56)}
.fx-xp__face--back{transform:rotateY(180deg);background:linear-gradient(165deg,#1B1619,#0E0C0F 64%,#171216)}
.fx-xp__backHead{display:flex;align-items:baseline;gap:6px;padding:11px 11px 8px;border-bottom:1px solid rgba(245,240,230,.14)}
.fx-xp__backHead b{font-family:'Michroma','Archivo',sans-serif;font-size:8.5px;letter-spacing:.03em;color:#F5F0E6}
.fx-xp__backHead i{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:6px;color:#F4B860}
.fx-xp__steps{display:grid;gap:5px;padding:10px 11px 6px;flex:1;min-height:0;align-content:start}
.fx-xp__steps span{display:flex;align-items:baseline;gap:6px;padding-bottom:5px;border-bottom:1px dotted rgba(245,240,230,.16);
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em}
.fx-xp__steps u{text-decoration:none;color:rgba(245,240,230,.42);width:16px;flex:none}
.fx-xp__steps b{font-weight:400;color:#F5F0E6;flex:1;text-align:left}
.fx-xp__steps i{font-style:normal;color:rgba(245,240,230,.56);text-align:right}
.fx-xp__steps .is-done u{color:#6FE3F2}
.fx-xp__steps .is-live u{color:#F4B860;text-shadow:0 0 8px rgba(244,184,96,.7)}
.fx-xp__steps .is-live b{color:#F4B860}
.fx-xp__meter{display:flex;gap:4px;padding:0 11px 12px}
.fx-xp__meter i{flex:1;height:3px;border-radius:2px;background:rgba(245,240,230,.14)}
.fx-xp__meter i:nth-child(-n+5){background:linear-gradient(90deg,#F4B860,#F4B860);box-shadow:0 0 8px rgba(244,184,96,.5)}
.fx-xp__meter i:nth-child(6){background:#F4B860;opacity:.55}
.fx-xp__stamp{position:absolute;right:11px;bottom:24px;padding:4px 6px 3px;border:1px dashed rgba(244,184,96,.55);border-radius:2px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5px;letter-spacing:.1em;color:#F4B860;transform:rotate(-5deg);opacity:.8}
.fx-xp__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-xp__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2);backdrop-filter:blur(6px)}
.fx-xp__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-xp__read{margin-left:auto;color:#6FE3F2;font-variant-numeric:tabular-nums}
.fx-xp__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@container (max-width:460px){
  .fx-xp__card{width:min(52%,220px)}
  .fx-xp__hint{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-xp__card{transition:transform .2s linear}
  .fx-xp__glass img{transition:none}
}
`;

const twHtml = `
<div class="fx-xp relative h-full w-full overflow-hidden bg-[radial-gradient(70%_64%_at_50%_42%,#1C151B,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_38%_at_26%_20%,rgba(244,184,96,0.16),transparent_72%),radial-gradient(44%_36%_at_78%_76%,rgba(111,227,242,0.12),transparent_72%)]" aria-hidden="true"></span>

  <div class="absolute inset-0 grid place-items-center [perspective:1300px]">
    <button class="fx-xp__card relative aspect-[0.74] w-[min(44%,256px)] cursor-pointer appearance-none border-0 bg-transparent p-0 [transform-style:preserve-3d]" type="button" data-card aria-pressed="false" aria-label="Flip the protocol card between cover and protocol">
      <span class="fx-xp__face absolute inset-0 flex flex-col overflow-hidden rounded-[10px] border border-white/20 bg-[linear-gradient(165deg,#211A1E,#100D11_62%,#181216)] shadow-[0_26px_48px_rgba(0,0,0,0.62)]">
        <span class="relative mx-[7%] mb-0 mt-[7%] block min-h-0 flex-1 overflow-hidden rounded-[5px] shadow-[0_0_0_1px_rgba(245,240,230,0.16)]">
          <img class="block size-full object-cover brightness-[0.9] contrast-[1.06] saturate-[1.1]" src="${IMG}" alt="A monitor with a magenta glow on a production desk" loading="lazy" decoding="async" />
          <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(124deg,rgba(255,255,255,0.22),transparent_28%,transparent_70%,rgba(244,184,96,0.22))] mix-blend-screen"></span>
        </span>
        <span class="grid gap-px px-2.5 pb-[11px] pt-[9px]">
          <b class="font-[Silkscreen,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]">PROTOCOL 07</b>
          <i class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic tracking-[0.07em] text-[#F4B860]">NIGHT CAPTURE · 2.39:1</i>
        </span>
        <span class="absolute bottom-[7px] right-2.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.07em] text-white/55" aria-hidden="true">FLIP ▸</span>
      </span>

      <span class="fx-xp__face--back absolute inset-0 flex flex-col overflow-hidden rounded-[10px] border border-white/20 bg-[linear-gradient(165deg,#1B1619,#0E0C0F_64%,#171216)] shadow-[0_26px_48px_rgba(0,0,0,0.62)]">
        <span class="flex items-baseline gap-1.5 border-b border-white/15 px-[11px] pb-2 pt-[11px]">
          <b class="font-[Michroma,Archivo,sans-serif] text-[8.5px] tracking-[0.03em]">SHOOT PROTOCOL</b>
          <i class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[6px] not-italic text-[#F4B860]">07 / 12</i>
        </span>
        <span class="grid flex-1 content-start gap-[5px] px-[11px] pb-1.5 pt-2.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em]">
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-white/15 pb-[5px]"><u class="w-4 flex-none text-[#6FE3F2] no-underline">01</u><b class="flex-1 text-left font-normal">Arm camera</b><i class="text-right not-italic text-white/55">24 fps · 180°</i></span>
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-white/15 pb-[5px]"><u class="w-4 flex-none text-[#6FE3F2] no-underline">02</u><b class="flex-1 text-left font-normal">Lock focus</b><i class="text-right not-italic text-white/55">12.4 m · ƒ/1.8</i></span>
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-white/15 pb-[5px]"><u class="w-4 flex-none text-[#F4B860] no-underline">03</u><b class="flex-1 text-left font-normal text-[#F4B860]">Roll gate</b><i class="text-right not-italic text-white/55">REC · take 3</i></span>
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-white/15 pb-[5px]"><u class="w-4 flex-none text-white/40 no-underline">04</u><b class="flex-1 text-left font-normal">Slate out</b><i class="text-right not-italic text-white/55">pending</i></span>
        </span>
        <span class="flex gap-1 px-[11px] pb-3" aria-hidden="true"><i class="h-[3px] flex-1 rounded-sm bg-[#F4B860]"></i><i class="h-[3px] flex-1 rounded-sm bg-[#F4B860]"></i><i class="h-[3px] flex-1 rounded-sm bg-[#F4B860]"></i><i class="h-[3px] flex-1 rounded-sm bg-[#F4B860]"></i><i class="h-[3px] flex-1 rounded-sm bg-[#F4B860]"></i><i class="h-[3px] flex-1 rounded-sm bg-[#F4B860] opacity-55"></i><i class="h-[3px] flex-1 rounded-sm bg-white/15"></i><i class="h-[3px] flex-1 rounded-sm bg-white/15"></i></span>
        <span class="absolute bottom-6 right-[11px] rotate-[-5deg] rounded-sm border border-dashed border-[rgba(244,184,96,0.55)] px-1.5 pb-[3px] pt-1 font-[Silkscreen,ui-monospace,monospace] text-[5px] tracking-[0.1em] text-[#F4B860] opacity-80" aria-hidden="true">APPROVED · 12/19</span>
        <span class="absolute bottom-[7px] right-2.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.07em] text-white/55" aria-hidden="true">◂ COVER</span>
      </span>
    </button>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>PROTOCOL CARD · 3D FLIP</span>
    <span class="ml-auto tabular-nums text-[#6FE3F2]" data-read>FACE A · COVER</span>
  </div>

  <p class="absolute inset-x-0 bottom-2.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50">CLICK, ENTER OR SPACE TURNS THE CARD · ARIA-PRESSED SAYS WHICH FACE</p>
</div>
`;

const twCss = `
.fx-xp__card{transition:transform_0.72s_cubic-bezier(0.3,1.04,0.36,1);outline:none}
.fx-xp__card[aria-pressed="true"]{transform:rotateY(180deg)}
.fx-xp__card:focus-visible{outline:2px_solid_#6FE3F2;outline-offset:12px;border-radius:10px}
.fx-xp__face,.fx-xp__face--back{backface-visibility:hidden;transition:box-shadow_0.3s,border-color_0.3s}
.fx-xp__face--back{transform:rotateY(180deg)}
.fx-xp__card:hover .fx-xp__face,.fx-xp__card:hover .fx-xp__face--back{border-color:rgba(244,184,96,0.65);box-shadow:0_32px_58px_rgba(0,0,0,0.68),0_0_30px_rgba(244,184,96,0.24)}
.fx-xp__face--back .fx-xp__flipHint{transform:none}
@media (prefers-reduced-motion: reduce){.fx-xp__card{transition:transform_0.2s_linear}}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const read = root.querySelector('[data-read]');
  let flipped = false;

  function paint() {
    card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    read.textContent = flipped ? 'FACE B · PROTOCOL' : 'FACE A · COVER';
  }

  function onFlip() {
    flipped = !flipped;
    paint();
  }

  card.addEventListener('click', onFlip);
  paint();
  return () => {
    card.removeEventListener('click', onFlip);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-xp',
  componentName: 'ProtocolFlipCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;

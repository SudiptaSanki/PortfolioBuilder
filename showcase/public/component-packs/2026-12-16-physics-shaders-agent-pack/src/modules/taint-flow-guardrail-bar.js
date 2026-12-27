import { define } from '../_kit.js';

/* 21 — Taint-flow guardrail bar
   Data taint moving through a pipeline: public tokens and tainted tokens
   travel the same rail, and each guardrail either drops a tainted token or
   lets it through. Turning a gate off really does leak it into the sink. */

export const meta = {
  slug: 'taint-flow-guardrail-bar',
  name: 'Taint-flow guardrail bar',
  group: 'Agent & Telemetry UI',
  blurb: 'Public and tainted tokens travel one rail and two guardrails either drop the tainted ones or let them through. Switch a gate off and the sink really does take the leak.',
  hint: 'toggle a gate · inject a tainted token'
};

const html = `
<div class="fx-tf" data-root>
  <div class="fx-tf__head">
    <p class="fx-tf__title">Taint flow <em data-count>0</em></p>
    <p class="fx-tf__read" data-read>0 PASSED · 0 BLOCKED · 0 LEAKED</p>
  </div>

  <div class="fx-tf__pipe" data-pipe>
    <span class="fx-tf__zone fx-tf__zone--src" aria-hidden="true">SOURCE</span>
    <span class="fx-tf__zone fx-tf__zone--sink" data-sink aria-hidden="true">SINK</span>
    <span class="fx-tf__rail" aria-hidden="true"></span>
    <span class="fx-tf__mark" aria-hidden="true"><i>G1</i></span>
    <span class="fx-tf__mark fx-tf__mark--2" aria-hidden="true"><i>G2</i></span>
    <span class="fx-tf__tokens" data-tokens aria-hidden="true"></span>
  </div>

  <div class="fx-tf__gates">
    <button class="fx-tf__gate" type="button" data-gate="0" aria-pressed="true">
      <i class="fx-tf__led" aria-hidden="true"></i>
      <span class="fx-tf__glabel">PII redaction</span>
      <span class="fx-tf__gstate" data-gstate>ON</span>
    </button>
    <button class="fx-tf__gate" type="button" data-gate="1" aria-pressed="false">
      <i class="fx-tf__led" aria-hidden="true"></i>
      <span class="fx-tf__glabel">Secret scan</span>
      <span class="fx-tf__gstate" data-gstate>OFF</span>
    </button>
  </div>

  <div class="fx-tf__foot">
    <button class="fx-tf__inject" type="button" data-inject>Inject tainted token</button>
    <span class="fx-tf__note">gates drop tainted payloads only</span>
  </div>

  <p class="fx-tf__hint">1 AND 2 TOGGLE THE GATES · I INJECTS A TAINTED TOKEN · CLICK A GATE TO ARM IT</p>
</div>
`;

const css = `
.fx-tf{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate;
  display:flex;flex-direction:column;padding:38px 16px 34px}
.fx-tf,.fx-tf *,.fx-tf *::before,.fx-tf *::after{box-sizing:border-box}
.fx-tf__head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:10px}
.fx-tf__title{margin:0;font-size:15px;font-weight:500;letter-spacing:-.03em}
.fx-tf__title em{font-style:normal;color:#A855F7;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:11px}
.fx-tf__read{margin:0;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.14em;color:#52525B;text-transform:uppercase;font-variant-numeric:tabular-nums}
.fx-tf__pipe{position:relative;height:74px;margin:2px 0 4px;border:1px solid rgba(244,244,245,.1);
  border-radius:4px;background:linear-gradient(180deg,rgba(17,17,20,.75),rgba(9,9,11,.6));overflow:hidden}
.fx-tf__rail{position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(244,244,245,.14)}
.fx-tf__mark{position:absolute;top:18px;bottom:14px;left:36%;width:1px;
  background:repeating-linear-gradient(180deg,rgba(34,211,238,.5) 0 4px,transparent 4px 8px)}
.fx-tf__mark--2{left:62%;background:repeating-linear-gradient(180deg,rgba(168,85,247,.5) 0 4px,transparent 4px 8px)}
.fx-tf__mark i{position:absolute;left:3px;top:-9px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-style:normal;font-size:6px;letter-spacing:.14em;color:#22D3EE}
.fx-tf__mark--2 i{color:#A855F7}
.fx-tf__zone{position:absolute;top:6px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:6.5px;letter-spacing:.18em;color:#52525B}
.fx-tf__zone--src{left:8px}
.fx-tf__zone--sink{right:8px;color:#A1A1AA;transition:color .25s}
.fx-tf__zone--sink.is-hit{color:#A855F7}
.fx-tf__tokens{position:absolute;inset:0}
.fx-tf__token{position:absolute;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;
  background:#22D3EE;box-shadow:0 0 8px rgba(34,211,238,.7);will-change:transform}
.fx-tf__token.is-taint{background:#A855F7;box-shadow:0 0 9px rgba(168,85,247,.85);
  border-radius:1px;transform:rotate(45deg)}
.fx-tf__token.is-dropped{animation:fx-tf-drop .34s ease-out forwards}
@keyframes fx-tf-drop{
  0%{opacity:1}
  100%{opacity:0;filter:blur(3px)}
}
.fx-tf__gates{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
.fx-tf__gate{appearance:none;display:flex;align-items:center;gap:6px;padding:7px 8px;
  border:1px solid rgba(244,244,245,.14);border-radius:3px;background:rgba(17,17,20,.6);
  cursor:pointer;transition:border-color .25s,background .25s}
.fx-tf__gate:hover{border-color:rgba(34,211,238,.45)}
.fx-tf__gate:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-tf__gate[aria-pressed="true"]{border-color:rgba(34,211,238,.55);background:rgba(34,211,238,.09)}
.fx-tf__led{width:5px;height:5px;flex:none;border-radius:50%;background:#3F3F46;
  box-shadow:none;transition:background .25s,box-shadow .25s}
.fx-tf__gate[aria-pressed="true"] .fx-tf__led{background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-tf__glabel{font-size:9.5px;color:#A1A1AA;text-align:left;flex:1;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fx-tf__gate[aria-pressed="true"] .fx-tf__glabel{color:#F4F4F5}
.fx-tf__gstate{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  letter-spacing:.14em;color:#52525B}
.fx-tf__gate[aria-pressed="true"] .fx-tf__gstate{color:#22D3EE}
.fx-tf__foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;
  padding-top:10px}
.fx-tf__inject{appearance:none;border:1px solid rgba(168,85,247,.6);background:rgba(168,85,247,.16);
  color:#EDE9FE;font-family:inherit;font-size:10px;padding:5px 9px;border-radius:2px;cursor:pointer;
  transition:background .2s,border-color .2s,transform .14s}
.fx-tf__inject:hover{background:rgba(168,85,247,.3);border-color:#A855F7}
.fx-tf__inject:active{transform:scale(.96)}
.fx-tf__inject:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
.fx-tf__note{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6.5px;
  letter-spacing:.12em;color:#52525B;text-transform:uppercase;text-align:right}
.fx-tf__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none}
@container (max-width:430px){
  .fx-tf{padding:36px 12px 30px}
  .fx-tf__hint{display:none}
  .fx-tf__note{display:none}
  .fx-tf__read{font-size:6.5px}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#09090B] px-4 pb-[34px] pt-[38px] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="mb-2.5 flex items-baseline justify-between gap-2.5">
    <p class="m-0 text-[15px] font-medium tracking-[-0.03em]">Taint flow <em class="not-italic text-[#A855F7] [font-family:ui-monospace,Menlo,monospace] text-[11px]" data-count>0</em></p>
    <p class="m-0 text-[7px] uppercase tracking-[0.14em] text-[#52525B] [font-variant-numeric:tabular-nums]" data-read>0 PASSED · 0 BLOCKED · 0 LEAKED</p>
  </div>

  <div class="fx-tf__pipe relative my-0.5 h-[74px] overflow-hidden rounded border border-[#F4F4F51A] bg-[linear-gradient(180deg,rgba(17,17,20,0.75),rgba(9,9,11,0.6))]" data-pipe>
    <span class="absolute left-2 top-1.5 text-[6.5px] tracking-[0.18em] text-[#52525B]" aria-hidden="true">SOURCE</span>
    <span class="fx-tf__zone--sink absolute right-2 top-1.5 text-[6.5px] tracking-[0.18em] text-[#A1A1AA] transition-colors" data-sink aria-hidden="true">SINK</span>
    <span class="absolute inset-x-0 top-1/2 h-px bg-[#F4F4F524]" aria-hidden="true"></span>
    <span class="fx-tf__mark" aria-hidden="true"><i>G1</i></span>
    <span class="fx-tf__mark fx-tf__mark--2" aria-hidden="true"><i>G2</i></span>
    <span class="fx-tf__tokens absolute inset-0" data-tokens aria-hidden="true"></span>
  </div>

  <div class="mt-2 grid grid-cols-2 gap-1.5">
    <button class="fx-tf__gate cursor-pointer appearance-none rounded-sm border border-[#F4F4F524] bg-[#11111499] px-2 py-[7px]" type="button" data-gate="0" aria-pressed="true">
      <i class="fx-tf__led h-[5px] w-[5px] flex-none rounded-full"></i>
      <span class="fx-tf__glabel flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-left text-[9.5px] text-[#A1A1AA]">PII redaction</span>
      <span class="fx-tf__gstate text-[6.5px] tracking-[0.14em] text-[#52525B]" data-gstate>ON</span>
    </button>
    <button class="fx-tf__gate cursor-pointer appearance-none rounded-sm border border-[#F4F4F524] bg-[#11111499] px-2 py-[7px]" type="button" data-gate="1" aria-pressed="false">
      <i class="fx-tf__led h-[5px] w-[5px] flex-none rounded-full"></i>
      <span class="fx-tf__glabel flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-left text-[9.5px] text-[#A1A1AA]">Secret scan</span>
      <span class="fx-tf__gstate text-[6.5px] tracking-[0.14em] text-[#52525B]" data-gstate>OFF</span>
    </button>
  </div>

  <div class="mt-auto flex items-center justify-between gap-2 pt-2.5">
    <button class="cursor-pointer appearance-none rounded-sm border border-[#A855F799] bg-[#A855F729] px-2.5 py-1 text-[10px] text-[#EDE9FE] transition hover:border-[#A855F7] hover:bg-[#A855F74D] active:scale-[0.96]" type="button" data-inject>Inject tainted token</button>
    <span class="text-right text-[6.5px] uppercase tracking-[0.12em] text-[#52525B]">gates drop tainted payloads only</span>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">1 AND 2 TOGGLE THE GATES · I INJECTS A TAINTED TOKEN · CLICK A GATE TO ARM IT</p>
</div>
`;

const twCss = `
.fx-tf__token{position:absolute;top:50%;width:7px;height:7px;margin-top:-3.5px;border-radius:50%;background:#22D3EE;box-shadow:0_0_8px_rgba(34,211,238,0.7);will-change:transform}
.fx-tf__token.is-taint{background:#A855F7;box-shadow:0_0_9px_rgba(168,85,247,0.85);border-radius:1px;transform:rotate(45deg)}
.fx-tf__token.is-dropped{animation:fx-tf-drop_0.34s_ease-out_forwards}
@keyframes fx-tf-drop{0%{opacity:1}100%{opacity:0;filter:blur(3px)}}
.fx-tf__gate{display:flex;align-items:center;gap:1.5;gap:6px;transition:border-color_0.25s,background_0.25s}
.fx-tf__gate:hover{border-color:rgba(34,211,238,0.45)}
.fx-tf__gate[aria-pressed="true"]{border-color:rgba(34,211,238,0.55);background:rgba(34,211,238,0.09)}
.fx-tf__led{background:#3F3F46;transition:background_0.25s,box-shadow_0.25s}
.fx-tf__gate[aria-pressed="true"] .fx-tf__led{background:#22D3EE;box-shadow:0_0_7px_#22D3EE}
.fx-tf__gate[aria-pressed="true"] .fx-tf__glabel{color:#F4F4F5}
.fx-tf__gate[aria-pressed="true"] .fx-tf__gstate{color:#22D3EE}
.fx-tf__gate:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-tf__zone--sink.is-hit{color:#A855F7}
`;

function setup(root) {
  const tokens = root.querySelector('[data-tokens]');
  const pipe = root.querySelector('[data-pipe]');
  const sink = root.querySelector('[data-sink]');
  const read = root.querySelector('[data-read]');
  const countEl = root.querySelector('[data-count]');
  const inject = root.querySelector('[data-inject]');
  const gateButtons = Array.prototype.slice.call(root.querySelectorAll('[data-gate]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const gates = [
    { x: 0.36, on: true },
    { x: 0.62, on: false }
  ];
  const live = [];
  let passed = 0;
  let blocked = 0;
  let leaked = 0;
  let created = 0;
  let spawnTimer = 0;
  let raf = 0;
  let last = 0;

  function spawn(taint) {
    const node = document.createElement('i');
    node.className = 'fx-tf__token' + (taint ? ' is-taint' : '');
    tokens.appendChild(node);
    live.push({ node, x: 0.02, taint, dead: false });
    created += 1;
    countEl.textContent = String(created);
  }

  function paintRead() {
    read.textContent = passed + ' PASSED · ' + blocked + ' BLOCKED · ' + leaked + ' LEAKED';
  }

  function drop(entry) {
    entry.dead = true;
    entry.node.classList.add('is-dropped');
    blocked += 1;
    paintRead();
    window.setTimeout(() => {
      if (entry.node.parentNode) entry.node.parentNode.removeChild(entry.node);
    }, 360);
  }

  function reachSink(entry) {
    entry.dead = true;
    if (entry.taint) {
      leaked += 1;
      sink.classList.add('is-hit');
      window.setTimeout(() => sink.classList.remove('is-hit'), 500);
    } else {
      passed += 1;
    }
    paintRead();
    if (entry.node.parentNode) entry.node.parentNode.removeChild(entry.node);
  }

  gateButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
      gates[index].on = !gates[index].on;
      button.setAttribute('aria-pressed', gates[index].on ? 'true' : 'false');
      button.querySelector('[data-gstate]').textContent = gates[index].on ? 'ON' : 'OFF';
    }, { signal });
  });

  inject.addEventListener('click', () => spawn(true), { signal });

  root.addEventListener('keydown', (event) => {
    if (event.key === '1' || event.key === '2') {
      const index = Number(event.key) - 1;
      const button = gateButtons[index];
      if (button) {
        event.preventDefault();
        button.click();
      }
    } else if (event.key === 'i' || event.key === 'I') {
      event.preventDefault();
      spawn(true);
    }
  });

  function tick(now) {
    const dt = last ? Math.min(60, now - last) : 16;
    last = now;
    if (!reduce) {
      spawnTimer += dt;
      if (spawnTimer > 1250) {
        spawnTimer = 0;
        spawn(Math.random() > 0.55);
      }
    }
    const width = pipe.clientWidth || 300;
    live.forEach((entry) => {
      if (entry.dead) return;
      entry.x += (dt / 1000) * 0.16;
      gates.forEach((gate) => {
        if (!gate.on || !entry.taint) return;
        if (Math.abs(entry.x - gate.x) < 0.008) drop(entry);
      });
      if (entry.dead) return;
      if (entry.x >= 0.97) {
        reachSink(entry);
        return;
      }
      entry.node.style.transform = 'translate3d(' + (entry.x * width).toFixed(1) + 'px,0,0)';
    });
    for (let i = live.length - 1; i >= 0; i -= 1) {
      if (live[i].dead) live.splice(i, 1);
    }
    raf = window.requestAnimationFrame(tick);
  }

  paintRead();
  spawn(false);
  spawn(true);
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tf',
  componentName: 'TaintFlowGuardrail'
});

export const mount = component.mount;
export const code = component.code;
export default component;

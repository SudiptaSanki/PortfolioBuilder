import { define } from '../_kit.js';

/* 24 — Y2K guestbook ping form
   The sign-my-guestbook box: a name and a note with a live counter, a real
   check that runs before anything is posted, and a ledger that takes the ping
   with its date stamp and a new line for the next visitor. */

export const meta = {
  slug: 'guestbook-ping-form',
  name: 'Y2K guestbook ping form',
  group: 'Navigation, Modals & Micro-UI',
  blurb: 'The sign-my-guestbook box: name and note with a live counter, a real check before anything posts, and a ledger that takes the ping with a date stamp and clears for the next visitor.',
  hint: 'type a name and note · post a ping'
};

const SEED = [
  { name: 'kim', note: 'the chrome dock is unreal, bookmarked', when: '12.04 · 21:40' },
  { name: 'rin', note: 'signed your guestbook, sign mine?', when: '12.04 · 18:02' }
];

const seedHtml = SEED.map((entry) => `
        <li class="fx-gb__entry"><b>${entry.name}</b><span>${entry.note}</span><i>${entry.when}</i></li>`).join('');

const html = `
<div class="fx-gb" data-root>
  <span class="fx-gb__room" aria-hidden="true"></span>

  <div class="fx-gb__wrap">
    <div class="fx-gb__card">
      <header class="fx-gb__head">
        <span class="fx-gb__kicker">SIGN MY GUESTBOOK</span>
        <span class="fx-gb__count" data-total>02 PINGS</span>
      </header>

      <form class="fx-gb__form" data-form novalidate>
        <label class="fx-gb__field">
          <span class="fx-gb__label">Name</span>
          <input class="fx-gb__input" type="text" name="name" maxlength="24" placeholder="your handle"
            autocomplete="off" data-name />
        </label>

        <label class="fx-gb__field">
          <span class="fx-gb__label">Message<em data-counter>0 / 90</em></span>
          <textarea class="fx-gb__input fx-gb__input--area" name="note" rows="2" maxlength="90"
            placeholder="say something nice, 2001 style" data-note></textarea>
        </label>

        <div class="fx-gb__row">
          <span class="fx-gb__state" data-state role="status" aria-live="polite">READY · 90 CHARACTERS LEFT</span>
          <button class="fx-gb__send" type="submit" data-send>Post ping</button>
        </div>
      </form>
    </div>

    <ul class="fx-gb__ledger" data-ledger>${seedHtml}
    </ul>
  </div>

  <p class="fx-gb__hint">NAME AND NOTE ARE CHECKED BEFORE POSTING · THE LEDGER KEEPS THREE</p>
</div>
`;

const css = `
.fx-gb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 64% at 48% 24%,#FFF0F8,#F6D4E9 52%,#C79FCB 100%);color:#3A0E32;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-gb,.fx-gb *,.fx-gb *::before,.fx-gb *::after{box-sizing:border-box}
.fx-gb__room{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(34% 26% at 24% 12%,rgba(255,255,255,.95),transparent 70%),
    radial-gradient(46% 36% at 82% 86%,rgba(200,230,255,.55),transparent 74%),
    repeating-linear-gradient(122deg,rgba(255,255,255,.2) 0 1px,transparent 1px 10px)}
.fx-gb__wrap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,400px);
  display:grid;gap:8px}
.fx-gb__card{padding:clamp(12px,3cqw,16px);border-radius:12px;
  background:linear-gradient(168deg,rgba(255,255,255,.92),rgba(255,240,248,.72) 52%,rgba(242,222,240,.88));
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 18px 34px rgba(74,20,70,.24),0 0 0 1px rgba(74,20,70,.1);
  backdrop-filter:blur(8px)}
.fx-gb__head{display:flex;align-items:baseline;gap:8px;margin-bottom:9px}
.fx-gb__kicker{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;
  color:#9A3E78;text-transform:uppercase}
.fx-gb__count{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;
  color:#7C2A5E}
.fx-gb__form{display:grid;gap:7px}
.fx-gb__field{display:grid;gap:3px}
.fx-gb__label{display:flex;align-items:baseline;gap:6px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.06em;color:#8C4C77;
  text-transform:uppercase}
.fx-gb__label em{margin-left:auto;font-style:normal;color:#A81C68;font-variant-numeric:tabular-nums}
.fx-gb__input{appearance:none;width:100%;padding:6px 8px;border-radius:5px;
  border:1px solid rgba(124,42,94,.28);background:rgba(255,255,255,.86);color:#3A0E32;
  font-family:'Archivo','Segoe UI',sans-serif;font-size:11.5px;
  box-shadow:0 1px 2px rgba(74,20,70,.14) inset;
  transition:border-color .18s,box-shadow .18s}
.fx-gb__input::placeholder{color:#B98DA8}
.fx-gb__input:focus{outline:none;border-color:#E62C86;box-shadow:0 0 0 3px rgba(230,44,134,.18),0 1px 2px rgba(74,20,70,.14) inset}
.fx-gb__input--area{resize:none;line-height:1.45;font-size:11px}
.fx-gb__row{display:flex;align-items:center;gap:8px;margin-top:1px}
.fx-gb__state{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#8C4C77}
.fx-gb__state.is-bad{color:#B3123F}
.fx-gb__state.is-good{color:#1E7A4C}
.fx-gb__send{appearance:none;cursor:pointer;margin-left:auto;padding:6px 12px 5px;border-radius:999px;
  border:1px solid #A81C68;color:#fff;
  background:linear-gradient(180deg,#FFC9E4 0%,#FF7EB6 30%,#E62C86 62%,#A41659 100%);
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;text-transform:uppercase;
  text-shadow:0 1px 1px rgba(92,0,50,.45);
  box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 4px 12px rgba(168,28,104,.34);
  transition:filter .18s,transform .16s}
.fx-gb__send:hover{filter:brightness(1.05)}
.fx-gb__send:active{transform:translateY(1px)}
.fx-gb__send:focus-visible{outline:2px solid #3A0E32;outline-offset:2px}
.fx-gb__ledger{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.fx-gb__entry{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:baseline;gap:6px;
  padding:5px 8px;border-radius:5px;border:1px solid rgba(255,255,255,.85);
  background:linear-gradient(168deg,rgba(255,255,255,.8),rgba(252,240,248,.6));
  box-shadow:0 1px 0 #fff inset}
.fx-gb__entry b{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;font-weight:400;
  letter-spacing:.05em;color:#8C2C60;text-transform:uppercase}
.fx-gb__entry span{font-size:10.5px;color:#3A0E32;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fx-gb__entry i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5px;
  letter-spacing:.03em;color:#A87D97;font-variant-numeric:tabular-nums}
.fx-gb__entry.is-new{animation:fx-gb-in .5s cubic-bezier(.16,1,.3,1)}
@keyframes fx-gb-in{from{opacity:0;transform:translateY(-6px) scale(.98)}to{opacity:1;transform:none}}
.fx-gb__hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#7C2A5E}
@container (max-width:430px){
  .fx-gb__wrap{width:min(94%,330px)}
  .fx-gb__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_64%_at_48%_24%,#FFF0F8,#F6D4E9_52%,#C79FCB_100%)] text-[#3A0E32] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(34%_26%_at_24%_12%,rgba(255,255,255,0.95),transparent_70%),radial-gradient(46%_36%_at_82%_86%,rgba(200,230,255,0.55),transparent_74%),repeating-linear-gradient(122deg,rgba(255,255,255,0.2)_0_1px,transparent_1px_10px)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 grid w-[min(92%,400px)] -translate-x-1/2 -translate-y-1/2 gap-2">
    <div class="rounded-xl border border-white/95 p-[clamp(12px,3cqw,16px)] shadow-[0_1px_0_#fff_inset,0_18px_34px_rgba(74,20,70,0.24),0_0_0_1px_rgba(74,20,70,0.1)] backdrop-blur-[8px]">
      <header class="mb-2 flex items-baseline gap-2">
        <span class="font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em] text-[#9A3E78]">SIGN MY GUESTBOOK</span>
        <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.05em] text-[#7C2A5E]" data-total>02 PINGS</span>
      </header>

      <form class="fx-gb__form grid gap-[7px]" data-form novalidate>
        <label class="grid gap-[3px]">
          <span class="flex items-baseline gap-1.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] uppercase tracking-[0.06em] text-[#8C4C77]">Name</span>
          <input class="fx-gb__input w-full appearance-none rounded-[5px] border border-[rgba(124,42,94,0.28)] bg-white/85 px-2 py-1.5 text-[11.5px] text-[#3A0E32] shadow-[0_1px_2px_rgba(74,20,70,0.14)_inset]" type="text" name="name" maxlength="24" placeholder="your handle" autocomplete="off" data-name />
        </label>

        <label class="grid gap-[3px]">
          <span class="flex items-baseline gap-1.5 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] uppercase tracking-[0.06em] text-[#8C4C77]">Message<em class="ml-auto not-italic tabular-nums text-[#A81C68]" data-counter>0 / 90</em></span>
          <textarea class="fx-gb__input w-full resize-none appearance-none rounded-[5px] border border-[rgba(124,42,94,0.28)] bg-white/85 px-2 py-1.5 text-[11px] leading-[1.45] text-[#3A0E32] shadow-[0_1px_2px_rgba(74,20,70,0.14)_inset]" name="note" rows="2" maxlength="90" placeholder="say something nice, 2001 style" data-note></textarea>
        </label>

        <div class="mt-px flex items-center gap-2">
          <span class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#8C4C77]" data-state role="status" aria-live="polite">READY · 90 CHARACTERS LEFT</span>
          <button class="fx-gb__send ml-auto cursor-pointer rounded-full border border-[#A81C68] px-3 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em] text-white" type="submit" data-send>Post ping</button>
        </div>
      </form>
    </div>

    <ul class="m-0 grid list-none gap-1 p-0" data-ledger>${seedHtml}
    </ul>
  </div>

  <p class="absolute inset-x-0 bottom-1.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#7C2A5E]">NAME AND NOTE ARE CHECKED BEFORE POSTING · THE LEDGER KEEPS THREE</p>
</div>
`;

const twCss = `
.fx-gb__card{background:linear-gradient(168deg,rgba(255,255,255,0.92),rgba(255,240,248,0.72)_52%,rgba(242,222,240,0.88))}
.fx-gb__input::placeholder{color:#B98DA8}
.fx-gb__input:focus{outline:none;border-color:#E62C86;box-shadow:0_0_0_3px_rgba(230,44,134,0.18),0_1px_2px_rgba(74,20,70,0.14)_inset}
.fx-gb__state.is-bad{color:#B3123F}
.fx-gb__state.is-good{color:#1E7A4C}
.fx-gb__send{appearance:none;background:linear-gradient(180deg,#FFC9E4_0%,#FF7EB6_30%,#E62C86_62%,#A41659_100%);text-shadow:0_1px_1px_rgba(92,0,50,0.45);box-shadow:0_1px_0_rgba(255,255,255,0.8)_inset,0_4px_12px_rgba(168,28,104,0.34);transition:filter_0.18s,transform_0.16s}
.fx-gb__send:hover{filter:brightness(1.05)}
.fx-gb__send:active{transform:translateY(1px)}
.fx-gb__send:focus-visible{outline:2px_solid_#3A0E32;outline-offset:2px}
.fx-gb__entry{display:grid;grid-template-columns:auto_minmax(0,1fr)_auto;align-items:baseline;gap:6px;padding:5px_8px;border-radius:5px;border:1px_solid_rgba(255,255,255,0.85);background:linear-gradient(168deg,rgba(255,255,255,0.8),rgba(252,240,248,0.6));box-shadow:0_1px_0_#fff_inset}
.fx-gb__entry b{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;font-weight:400;letter-spacing:0.05em;color:#8C2C60;text-transform:uppercase}
.fx-gb__entry span{font-size:10.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fx-gb__entry i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5px;letter-spacing:0.03em;color:#A87D97;font-variant-numeric:tabular-nums}
.fx-gb__entry.is-new{animation:fx-gb-in_0.5s_cubic-bezier(0.16,1,0.3,1)}
@keyframes fx-gb-in{from{opacity:0;transform:translateY(-6px)_scale(0.98)}to{opacity:1;transform:none}}
@container (max-width:430px){
  .fx-gb__state{font-size:5px}
}
`;

function setup(root) {
  const form = root.querySelector('[data-form]');
  const nameEl = root.querySelector('[data-name]');
  const noteEl = root.querySelector('[data-note]');
  const counter = root.querySelector('[data-counter]');
  const state = root.querySelector('[data-state]');
  const ledger = root.querySelector('[data-ledger]');
  const total = root.querySelector('[data-total]');
  let count = 2;

  function paintCounter() {
    const left = 90 - noteEl.value.length;
    counter.textContent = noteEl.value.length + ' / 90';
    /* The success line stays until the visitor types again; the error line
       stays until the next submit, so neither flickers out mid-read. */
    if (state.classList.contains('is-bad') || state.classList.contains('is-good')) return;
    state.textContent = left > 0 ? 'READY · ' + left + ' CHARACTERS LEFT' : 'FULL · 90 OF 90 USED';
  }

  function typed() {
    state.classList.remove('is-good');
    state.classList.remove('is-bad');
    paintCounter();
  }

  noteEl.addEventListener('input', typed);
  nameEl.addEventListener('input', typed);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameEl.value.trim();
    const note = noteEl.value.trim();
    state.classList.remove('is-good');
    if (name.length < 2) {
      state.textContent = 'NEED A NAME · AT LEAST 2 CHARACTERS';
      state.classList.add('is-bad');
      nameEl.focus();
      return;
    }
    if (note.length < 4) {
      state.textContent = 'NEED A NOTE · AT LEAST 4 CHARACTERS';
      state.classList.add('is-bad');
      noteEl.focus();
      return;
    }
    state.classList.remove('is-bad');
    state.classList.add('is-good');
    state.textContent = 'PING POSTED · THANKS, ' + name.toUpperCase();

    const now = new Date();
    const entry = document.createElement('li');
    entry.className = 'fx-gb__entry is-new';
    const b = document.createElement('b');
    b.textContent = name;
    const span = document.createElement('span');
    span.textContent = note;
    const i = document.createElement('i');
    i.textContent = String(now.getMonth() + 1).padStart(2, '0') + '.' + String(now.getDate()).padStart(2, '0') +
      ' · ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    entry.append(b, span, i);
    ledger.prepend(entry);
    while (ledger.children.length > 3) ledger.removeChild(ledger.lastElementChild);

    count += 1;
    total.textContent = (count < 10 ? '0' : '') + count + ' PINGS';
    nameEl.value = '';
    noteEl.value = '';
    counter.textContent = '0 / 90';
    window.setTimeout(() => entry.classList.remove('is-new'), 600);
  });

  paintCounter();
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gb',
  componentName: 'GuestbookPingForm'
});

export const mount = component.mount;
export const code = component.code;
export default component;

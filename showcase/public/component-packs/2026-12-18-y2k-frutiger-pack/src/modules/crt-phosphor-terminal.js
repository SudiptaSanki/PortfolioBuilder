import { define } from '../_kit.js';

/* 09 — CRT phosphor terminal card
   A green phosphor tube behind curved glass: scanlines, a slow flicker, and a
   working shell. Type help, about, ls, aero, date, clear or whoami; arrow up
   walks the history you actually typed. */

export const meta = {
  slug: 'crt-phosphor-terminal',
  name: 'CRT phosphor terminal',
  group: 'CD-ROM, Audio & Glass Frames',
  blurb: 'A green phosphor tube behind curved glass with scanlines and a slow flicker — and a shell that runs help, about, ls, aero, date, clear and whoami, with arrow-up history.',
  hint: 'type help · enter to run · ↑ history'
};

const html = `
<div class="fx-crt" data-root>
  <div class="fx-crt__bezel">
    <div class="fx-crt__tube">
      <div class="fx-crt__screen" data-screen>
        <div class="fx-crt__out" data-out>
          <p class="fx-crt__boot">AQUA SHELL 1.0 · PHOSPHOR P1 · 80 × 24</p>
          <p class="fx-crt__boot">Type <b>help</b> for the command list.</p>
        </div>
        <form class="fx-crt__prompt" data-form>
          <label class="fx-crt__ps" for="fx-crt-input">AQUA:~$</label>
          <input id="fx-crt-input" class="fx-crt__input" type="text" data-input autocomplete="off"
            spellcheck="false" aria-label="Terminal command" />
        </form>
      </div>
      <span class="fx-crt__scan" aria-hidden="true"></span>
      <span class="fx-crt__glare" aria-hidden="true"></span>
      <span class="fx-crt__curve" aria-hidden="true"></span>
    </div>
    <footer class="fx-crt__plate">
      <span class="fx-crt__led" aria-hidden="true"></span>
      <span>PWR</span><span class="fx-crt__knob" aria-hidden="true"></span>
      <span class="fx-crt__model">CRT-15P · 15 in</span>
    </footer>
  </div>
</div>
`;

const css = `
.fx-crt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 66% at 50% 34%,#26343A,#12191D 62%,#070B0D 100%);color:#8BFFB8;
  font-family:'Commit Mono',ui-monospace,Menlo,monospace}
.fx-crt,.fx-crt *,.fx-crt *::before,.fx-crt *::after{box-sizing:border-box}
.fx-crt__bezel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:min(88%,400px);padding:clamp(9px,2.2cqw,14px);border-radius:16px;
  background:linear-gradient(168deg,#4B5A61,#2C383E 42%,#1B2428 78%,#3D4A50 100%);
  border:1px solid rgba(255,255,255,.16);
  box-shadow:0 1px 0 rgba(255,255,255,.22) inset,0 -2px 6px rgba(0,0,0,.7) inset,
    0 22px 44px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.5)}
.fx-crt__tube{position:relative;border-radius:10px;overflow:hidden;
  background:radial-gradient(120% 120% at 50% 46%,#0F2618 0%,#071A10 62%,#04110A 100%);
  box-shadow:0 0 0 2px rgba(0,0,0,.7),0 8px 22px rgba(0,0,0,.6) inset,
    0 0 26px rgba(60,255,140,.16) inset}
.fx-crt__screen{position:relative;z-index:2;height:clamp(200px,38cqw,250px);display:flex;flex-direction:column;
  padding:clamp(10px,2.4cqw,15px);overflow:hidden}
.fx-crt__out{flex:1;min-height:0;overflow:auto;scrollbar-width:none;
  font-size:clamp(8.5px,1.9cqw,10.5px);line-height:1.62;letter-spacing:.01em}
.fx-crt__out::-webkit-scrollbar{display:none}
.fx-crt__out p{margin:0 0 1px;color:#6BE89B;text-shadow:0 0 7px rgba(80,255,150,.5)}
.fx-crt__out p b{color:#D6FFE4;font-weight:400}
.fx-crt__out p.is-dim{color:#3E9A61}
.fx-crt__out p.is-hi{color:#C9FFDA}
.fx-crt__out p.is-echo{color:#9DFFC2}
.fx-crt__boot{margin:0 0 2px}
.fx-crt__prompt{display:flex;align-items:center;gap:6px;margin-top:4px;padding-top:4px;
  border-top:1px dashed rgba(90,230,150,.2)}
.fx-crt__ps{font-size:clamp(8.5px,1.9cqw,10.5px);color:#7CFFB0;text-shadow:0 0 8px rgba(80,255,150,.6);
  white-space:nowrap;flex:none}
.fx-crt__input{flex:1;min-width:0;appearance:none;border:0;background:transparent;outline:none;
  color:#C9FFDA;font:inherit;font-size:clamp(8.5px,1.9cqw,10.5px);letter-spacing:.01em;
  text-shadow:0 0 8px rgba(90,255,160,.6);caret-color:#9DFFC2}
.fx-crt__input::placeholder{color:rgba(120,230,160,.32)}
.fx-crt__scan{position:absolute;inset:0;z-index:3;pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(0,0,0,.32) 0 1px,rgba(0,0,0,0) 1px 3px);
  mix-blend-mode:multiply;opacity:.75}
.fx-crt__glare{position:absolute;inset:0;z-index:4;pointer-events:none;
  background:radial-gradient(70% 40% at 28% 8%,rgba(200,255,220,.16),transparent 62%),
    radial-gradient(120% 100% at 50% 50%,transparent 52%,rgba(0,0,0,.5) 100%)}
.fx-crt__curve{position:absolute;inset:0;z-index:5;pointer-events:none;border-radius:10px;
  box-shadow:0 0 18px rgba(0,0,0,.8) inset,0 0 0 1px rgba(120,255,180,.1) inset;
  animation:fx-crt-flicker 6.5s steps(2,end) infinite}
@keyframes fx-crt-flicker{0%,97%{opacity:1}98%{opacity:.86}100%{opacity:1}}
.fx-crt__screen::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;
  background:radial-gradient(90% 70% at 50% 46%,rgba(60,255,140,.1),transparent 70%)}
.fx-crt__plate{display:flex;align-items:center;gap:6px;padding:7px 4px 1px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:#7E9098}
.fx-crt__led{width:7px;height:7px;border-radius:50%;flex:none;
  background:radial-gradient(circle at 34% 28%,#E6FFE0,#5DFF8E 60%,#1E9E4A);
  box-shadow:0 0 8px rgba(93,255,142,.9)}
.fx-crt__knob{width:9px;height:9px;border-radius:50%;margin-left:auto;
  background:radial-gradient(circle at 34% 28%,#D7E2E7,#7C8F98 60%,#3E4C53);
  box-shadow:0 1px 1px rgba(0,0,0,.6)}
.fx-crt__model{color:#5C6E76}
@container (max-width:460px){
  .fx-crt__bezel{width:min(92%,340px)}
  .fx-crt__screen{height:clamp(180px,44cqw,220px)}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_66%_at_50%_34%,#26343A,#12191D_62%,#070B0D_100%)] text-[#8BFFB8] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute left-1/2 top-1/2 w-[min(88%,400px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-[linear-gradient(168deg,#4B5A61,#2C383E_42%,#1B2428_78%,#3D4A50_100%)] p-[clamp(9px,2.2cqw,14px)] shadow-[0_1px_0_rgba(255,255,255,0.22)_inset,0_-2px_6px_rgba(0,0,0,0.7)_inset,0_22px_44px_rgba(0,0,0,0.6),0_0_0_1px_rgba(0,0,0,0.5)]">
    <div class="fx-crt__tube relative overflow-hidden rounded-[10px]">
      <div class="relative z-[2] flex h-[clamp(200px,38cqw,250px)] flex-col overflow-hidden p-[clamp(10px,2.4cqw,15px)]" data-screen>
        <div class="fx-crt__out min-h-0 flex-1 overflow-auto text-[clamp(8.5px,1.9cqw,10.5px)] leading-[1.62] [scrollbar-width:none]" data-out>
          <p class="fx-crt__boot mb-0.5">AQUA SHELL 1.0 · PHOSPHOR P1 · 80 × 24</p>
          <p class="fx-crt__boot mb-0.5">Type <b class="font-normal text-[#D6FFE4]">help</b> for the command list.</p>
        </div>
        <form class="mt-1 flex items-center gap-1.5 border-t border-dashed border-[rgba(90,230,150,0.2)] pt-1" data-form>
          <label class="fx-crt__ps shrink-0 whitespace-nowrap text-[clamp(8.5px,1.9cqw,10.5px)] text-[#7CFFB0] [text-shadow:0_0_8px_rgba(80,255,150,0.6)]" for="fx-crt-input">AQUA:~$</label>
          <input id="fx-crt-input" class="fx-crt__input min-w-0 flex-1 appearance-none border-0 bg-transparent text-[clamp(8.5px,1.9cqw,10.5px)] tracking-[0.01em] text-[#C9FFDA] outline-none [caret-color:#9DFFC2] [text-shadow:0_0_8px_rgba(90,255,160,0.6)]" type="text" data-input autocomplete="off" spellcheck="false" aria-label="Terminal command" />
        </form>
      </div>
      <span class="fx-crt__scan pointer-events-none absolute inset-0 z-[3]" aria-hidden="true"></span>
      <span class="fx-crt__glare pointer-events-none absolute inset-0 z-[4]" aria-hidden="true"></span>
      <span class="fx-crt__curve pointer-events-none absolute inset-0 z-[5] rounded-[10px]" aria-hidden="true"></span>
    </div>
    <footer class="flex items-center gap-1.5 px-1 pb-0 pt-[7px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-[#7E9098]">
      <span class="fx-crt__led size-[7px] shrink-0 rounded-full" aria-hidden="true"></span>
      <span>PWR</span><span class="fx-crt__knob ml-auto size-[9px] rounded-full" aria-hidden="true"></span>
      <span class="text-[#5C6E76]">CRT-15P · 15 in</span>
    </footer>
  </div>
</div>
`;

const twCss = `
.fx-crt__tube{background:radial-gradient(120%_120%_at_50%_46%,#0F2618_0%,#071A10_62%,#04110A_100%);box-shadow:0_0_0_2px_rgba(0,0,0,0.7),0_8px_22px_rgba(0,0,0,0.6)_inset,0_0_26px_rgba(60,255,140,0.16)_inset}
.fx-crt__out{font-family:'Commit_Mono',ui-monospace,Menlo,monospace;letter-spacing:0.01em}
.fx-crt__out::-webkit-scrollbar{display:none}
.fx-crt__out p{margin:0_0_1px;color:#6BE89B;text-shadow:0_0_7px_rgba(80,255,150,0.5)}
.fx-crt__out p b{color:#D6FFE4;font-weight:400}
.fx-crt__out p.is-dim{color:#3E9A61}
.fx-crt__out p.is-hi{color:#C9FFDA}
.fx-crt__out p.is-echo{color:#9DFFC2}
.fx-crt__input{font-family:'Commit_Mono',ui-monospace,Menlo,monospace}
.fx-crt__input::placeholder{color:rgba(120,230,160,0.32)}
.fx-crt__scan{background:repeating-linear-gradient(180deg,rgba(0,0,0,0.32)_0_1px,rgba(0,0,0,0)_1px_3px);mix-blend-mode:multiply;opacity:0.75}
.fx-crt__glare{background:radial-gradient(70%_40%_at_28%_8%,rgba(200,255,220,0.16),transparent_62%),radial-gradient(120%_100%_at_50%_50%,transparent_52%,rgba(0,0,0,0.5)_100%)}
.fx-crt__curve{box-shadow:0_0_18px_rgba(0,0,0,0.8)_inset,0_0_0_1px_rgba(120,255,180,0.1)_inset;animation:fx-crt-flicker_6.5s_steps(2,end)_infinite}
@keyframes fx-crt-flicker{0%,97%{opacity:1}98%{opacity:0.86}100%{opacity:1}}
.fx-crt__led{background:radial-gradient(circle_at_34%_28%,#E6FFE0,#5DFF8E_60%,#1E9E4A);box-shadow:0_0_8px_rgba(93,255,142,0.9)}
.fx-crt__knob{background:radial-gradient(circle_at_34%_28%,#D7E2E7,#7C8F98_60%,#3E4C53);box-shadow:0_1px_1px_rgba(0,0,0,0.6)}
@container (max-width:460px){
  .fx-crt__out{font-size:9px}
}
`;

function setup(root) {
  const out = root.querySelector('[data-out]');
  const form = root.querySelector('[data-form]');
  const input = root.querySelector('[data-input]');
  const screen = root.querySelector('[data-screen]');
  let history = [];
  let cursor = 0;
  void screen;

  function line(text, cls) {
    const p = document.createElement('p');
    p.textContent = text;
    if (cls) p.className = cls;
    out.appendChild(p);
    out.scrollTop = out.scrollHeight;
    while (out.children.length > 60) out.removeChild(out.firstElementChild);
  }

  const COMMANDS = {
    help: () => {
      line('help      this list', 'is-hi');
      line('about     what this tube is');
      line('ls        the shelf');
      line('aero      the house words');
      line('date      tube time');
      line('whoami    session');
      line('clear     wipe the phosphor');
    },
    about: () => {
      line('A 15-inch shadow-mask tube, P1 phosphor, 76 Hz.', 'is-hi');
      line('The glass is curved on purpose. The flicker is a real frame.');
    },
    ls: () => {
      line('media/     rips/     readme.txt     D:\\', 'is-hi');
      line('( 4 objects, 1.94 GB free on C: )', 'is-dim');
    },
    aero: () => {
      line('sky, glass, chrome, and a little too much shine.', 'is-hi');
      line('— Aqua Glass design notes, 2001', 'is-dim');
    },
    date: () => {
      line(new Date().toString(), 'is-hi');
    },
    whoami: () => {
      line('guest@aqua (uid 1000) · shell 1.0 · tty1', 'is-hi');
    },
    clear: () => {
      while (out.firstElementChild) out.removeChild(out.firstElementChild);
    }
  };

  function run(raw) {
    const text = raw.trim();
    if (!text) return;
    line('AQUA:~$ ' + text, 'is-echo');
    const cmd = text.split(/\s+/)[0].toLowerCase();
    const fn = COMMANDS[cmd];
    if (fn) fn();
    else line("shell: '" + cmd + "' not found. Try help.", 'is-dim');
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value;
    if (value.trim()) {
      history.push(value);
      cursor = history.length;
    }
    run(value);
    input.value = '';
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      cursor = Math.max(0, cursor - 1);
      input.value = history[cursor];
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!history.length) return;
      cursor = Math.min(history.length, cursor + 1);
      input.value = history[cursor] || '';
    }
  });

  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-crt',
  componentName: 'CrtPhosphorTerminal'
});

export const mount = component.mount;
export const code = component.code;
export default component;

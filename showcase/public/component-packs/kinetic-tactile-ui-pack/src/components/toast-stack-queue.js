import { define } from '../_kit.js';

/* 29 — Toast stack queue
   Pushes land on top of the stack with a 3.4s life bar, cap at four visible,
   and the oldest one is retired early when a fifth arrives. */

export const meta = {
  slug: 'toast-stack-queue',
  name: 'Toast stack queue',
  group: 'Tactile & Interactive Controls',
  blurb: 'Pushed notifications land on top of the stack with a 3.4-second life bar. Four stay visible and the oldest retires when a fifth arrives.',
  hint: 'push a toast'
};

const html = `
<div class="gx-tsq__stage" data-stage>
  <div class="gx-tsq__hud"><span>TOASTS / 29</span><span data-read>0 QUEUED</span></div>
  <div class="gx-tsq__stack" data-stack role="status" aria-live="polite"></div>
  <div class="gx-tsq__controls">
    <button class="gx-tsq__push" type="button" data-push>PUSH TOAST</button>
    <button class="gx-tsq__clear" type="button" data-clear>CLEAR ALL</button>
    <span class="gx-tsq__cap">MAX 4 VISIBLE · 3.4S LIFE</span>
  </div>
</div>
`;

const css = `
.gx-tsq{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(100% 100% at 50% 100%,#181818 0%,#101010 56%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-tsq *,.gx-tsq *::before,.gx-tsq *::after{box-sizing:border-box}
.gx-tsq__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:42px 18px 16px}
.gx-tsq__hud{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.15em;color:#767771}
.gx-tsq__hud [data-read]{color:#FF6A3D}
.gx-tsq__stack{flex:1;display:flex;flex-direction:column;gap:7px;justify-content:flex-end;padding-top:12px;min-height:0;overflow:hidden}
.gx-tsq__toast{position:relative;display:flex;align-items:flex-start;gap:9px;padding:10px 34px 10px 11px;overflow:hidden;
  border:1px solid rgba(236,234,227,.16);border-radius:5px;background:rgba(24,24,24,.96);
  box-shadow:0 12px 30px rgba(0,0,0,.5);animation:gx-tsq-in .38s cubic-bezier(.16,1,.3,1) both}
@keyframes gx-tsq-in{from{opacity:0;transform:translateY(-14px) scale(.97)}to{opacity:1;transform:none}}
.gx-tsq__toast.is-out{opacity:0;transform:translateX(18px);transition:opacity .22s,transform .22s}
.gx-tsq__icon{display:grid;place-items:center;width:20px;height:20px;flex:none;border:1px solid rgba(169,232,196,.45);
  border-radius:50%;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;color:#A9E8C4}
.gx-tsq__toast[data-kind="warn"] .gx-tsq__icon{border-color:rgba(255,106,61,.5);color:#FF6A3D}
.gx-tsq__body{display:flex;flex-direction:column;gap:2px;min-width:0}
.gx-tsq__body b{font-size:11px;font-weight:500;letter-spacing:-.01em;color:#ECEAE3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gx-tsq__body span{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#767771}
.gx-tsq__toast [data-dismiss]{position:absolute;right:5px;top:5px;width:20px;height:20px;display:grid;place-items:center;
  border:0;background:transparent;color:#5F605B;font-size:12px;line-height:1;cursor:pointer;transition:color .2s}
.gx-tsq__toast [data-dismiss]:hover{color:#FF6A3D}
.gx-tsq__toast [data-dismiss]:focus-visible{outline:none;color:#FF6A3D}
.gx-tsq__life{position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(236,234,227,.1)}
.gx-tsq__life i{display:block;height:1px;width:100%;background:#FF6A3D;transform-origin:left;animation:gx-tsq-life 3.4s linear forwards}
@keyframes gx-tsq-life{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.gx-tsq__controls{display:flex;align-items:center;gap:7px;padding-top:12px;border-top:1px solid rgba(236,234,227,.09);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#5F605B}
.gx-tsq__controls button{border-radius:999px;padding:6px 10px;font:inherit;font-size:7px;letter-spacing:.14em;cursor:pointer;
  transition:background .25s,color .25s,border-color .25s}
.gx-tsq__push{border:1px solid rgba(255,106,61,.5);background:rgba(255,106,61,.1);color:#FF8A63}
.gx-tsq__push:hover{background:#FF6A3D;color:#180A05}
.gx-tsq__clear{border:1px solid rgba(236,234,227,.18);background:transparent;color:#8A8B85}
.gx-tsq__clear:hover{background:#ECEAE3;color:#0E0E0E}
.gx-tsq__controls button:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.4)}
.gx-tsq__cap{margin-left:auto;color:#4E4F4A}
@media (max-width:480px){.gx-tsq__cap{display:none}}
`;

const twHtml = `
<div class="gx-tsq relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 flex flex-col px-4 pb-4 pt-8">
    <div class="flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767771]"><span>TOASTS / 29</span><span class="text-[#FF6A3D]" data-read>0 QUEUED</span></div>
    <div class="flex min-h-0 flex-1 flex-col justify-end gap-[7px] overflow-hidden pt-3" data-stack role="status" aria-live="polite"></div>
    <div class="flex items-center gap-[7px] border-t border-[rgba(236,234,227,0.09)] pt-3 font-mono text-[6.5px] tracking-[0.12em] text-[#5F605B]">
      <button class="rounded-full border border-[rgba(255,106,61,0.5)] bg-[rgba(255,106,61,0.1)] px-2.5 py-1.5 text-[7px] tracking-[0.14em] text-[#FF8A63] hover:bg-[#FF6A3D] hover:text-[#180A05]" type="button" data-push>PUSH TOAST</button>
      <button class="rounded-full border border-[rgba(236,234,227,0.18)] bg-transparent px-2.5 py-1.5 text-[7px] tracking-[0.14em] text-[#8A8B85] hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-clear>CLEAR ALL</button>
      <span class="ml-auto text-[#4E4F4A]">MAX 4 VISIBLE · 3.4S LIFE</span>
    </div>
  </div>
</div>
`;

const twCss = `
.gx-tsq [data-toast]{position:relative;display:flex;align-items:flex-start;gap-2.5;overflow:hidden;border:1px solid rgba(236,234,227,0.16);border-radius:5px;background:rgba(24,24,24,0.96);padding:10px 34px 10px 11px;box-shadow:0 12px 30px rgba(0,0,0,0.5);animation:gx-tsq-in .38s cubic-bezier(.16,1,.3,1) both}
@keyframes gx-tsq-in{from{opacity:0;transform:translateY(-14px) scale(.97)}to{opacity:1;transform:none}}
.gx-tsq [data-toast].is-out{opacity:0;transform:translateX(18px);transition:opacity .22s,transform .22s}
.gx-tsq [data-toast] .gx-tsq__life{position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(236,234,227,0.1)}
.gx-tsq [data-toast] .gx-tsq__life i{display:block;height:1px;width:100%;background:#FF6A3D;transform-origin:left;animation:gx-tsq-life 3.4s linear forwards}
@keyframes gx-tsq-life{from{transform:scaleX(1)}to{transform:scaleX(0)}}
`;

function setup(root) {
  const stack = root.querySelector('[data-stack]');
  const pushBtn = root.querySelector('[data-push]');
  const clearBtn = root.querySelector('[data-clear]');
  const read = root.querySelector('[data-read]');
  if (!stack) return () => {};
  const ac = new AbortController();
  const messages = [
    ['Saved to archive', 'JUST NOW · LOCAL'],
    ['Link copied', 'CLIPBOARD · 12:04'],
    ['Export queued', 'WORKER 03 · 12:05', 'warn'],
    ['Two people joined', 'SHARE · 12:09'],
    ['Build finished', 'CI · 12:11']
  ];
  const timers = [];
  let counter = 0;

  const sync = () => {
    const count = stack.querySelectorAll('[data-toast]').length;
    if (read) read.textContent = count + ' QUEUED';
  };

  const dismiss = (toast, immediate) => {
    if (!toast || !toast.parentNode) return;
    if (immediate) { toast.remove(); sync(); return; }
    toast.classList.add('is-out');
    window.setTimeout(() => { toast.remove(); sync(); }, 230);
  };

  const push = () => {
    const entry = messages[counter % messages.length];
    counter += 1;
    const toast = document.createElement('div');
    toast.className = 'gx-tsq__toast';
    toast.setAttribute('data-toast', '');
    if (entry[2]) toast.setAttribute('data-kind', entry[2]);

    const icon = document.createElement('span');
    icon.className = 'gx-tsq__icon';
    icon.textContent = entry[2] ? '!' : '✓';

    const body = document.createElement('div');
    body.className = 'gx-tsq__body';
    const title = document.createElement('b');
    title.textContent = entry[0];
    const sub = document.createElement('span');
    sub.textContent = entry[1];
    body.appendChild(title);
    body.appendChild(sub);

    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('data-dismiss', '');
    close.setAttribute('aria-label', 'Dismiss notification');
    close.textContent = '×';

    const life = document.createElement('span');
    life.className = 'gx-tsq__life';
    life.appendChild(document.createElement('i'));

    toast.appendChild(icon);
    toast.appendChild(body);
    toast.appendChild(close);
    toast.appendChild(life);
    stack.insertBefore(toast, stack.firstChild);

    const visible = stack.querySelectorAll('[data-toast]');
    if (visible.length > 4) dismiss(visible[visible.length - 1], true);

    const timer = window.setTimeout(() => dismiss(toast), 3400);
    timers.push(timer);
    sync();
  };

  if (pushBtn) pushBtn.addEventListener('click', push, { signal: ac.signal });
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      Array.from(stack.querySelectorAll('[data-toast]')).forEach((toast) => toast.remove());
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.length = 0;
      sync();
    }, { signal: ac.signal });
  }

  stack.addEventListener('click', (event) => {
    const button = event.target.closest ? event.target.closest('[data-dismiss]') : null;
    if (button) dismiss(button.closest('[data-toast]'));
  }, { signal: ac.signal });

  sync();

  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    ac.abort();
    Array.from(stack.querySelectorAll('[data-toast]')).forEach((toast) => toast.remove());
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-tsq',
  componentName: 'ToastStackQueue'
});

export const mount = component.mount;
export const code = component.code;
export default component;

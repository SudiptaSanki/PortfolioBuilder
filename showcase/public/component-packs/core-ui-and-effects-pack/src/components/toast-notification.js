import { define } from '../_kit.js';

/* 04 — Toast notification
   A stackable queue with four severities, an auto-dismiss timer,
   pause on hover, a progress line per toast, and a hard cap of three. */

export const meta = {
  slug: 'toast-notification',
  name: 'Toast notification',
  group: 'Overlays & Navigation',
  blurb: 'Stackable toasts with success, info, warning and error variants. Each one times out on its own, pauses while hovered, and never stacks past three.',
  hint: 'push a few, then hover one'
};

const html = `
<div class="gx-ts__stage" data-stage data-count="0" data-paused="false">
  <div class="gx-ts__head">
    <p class="gx-ts__kicker">EVENTS</p>
    <p class="gx-ts__read" data-read>NO TOASTS</p>
  </div>

  <div class="gx-ts__controls">
    <button class="gx-ts__push" type="button" data-push="success">Success</button>
    <button class="gx-ts__push" type="button" data-push="info">Info</button>
    <button class="gx-ts__push" type="button" data-push="warn">Warning</button>
    <button class="gx-ts__push" type="button" data-push="error">Error</button>
    <button class="gx-ts__clear" type="button" data-clear>Clear all</button>
  </div>

  <div class="gx-ts__viewport" aria-live="polite" aria-atomic="false">
    <ul class="gx-ts__stack" data-stack></ul>
  </div>
</div>
`;

const css = `
.gx-ts{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ts *,.gx-ts *::before,.gx-ts *::after{box-sizing:border-box}
.gx-ts__stage{position:absolute;inset:0;display:flex;flex-direction:column;padding:14px}
.gx-ts__head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.gx-ts__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.22em;
  color:#8593A3}
.gx-ts__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;
  color:#5C6B7C}
.gx-ts__controls{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px}
.gx-ts__push{appearance:none;border:1px solid rgba(226,238,250,.16);background:transparent;color:#B6C2CF;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;text-transform:uppercase;
  padding:6px 8px;border-radius:2px;cursor:pointer;transition:color .2s,border-color .2s,background .2s}
.gx-ts__push:hover{color:#E9EFF6;background:#171E26}
.gx-ts__push[data-push="success"]:hover{border-color:#57D98A;color:#8FF0B4}
.gx-ts__push[data-push="info"]:hover{border-color:#35E0D0;color:#8FF3E9}
.gx-ts__push[data-push="warn"]:hover{border-color:#F5B44E;color:#FFD596}
.gx-ts__push[data-push="error"]:hover{border-color:#FF7BA8;color:#FFB7CC}
.gx-ts__clear{appearance:none;margin-left:auto;border:0;background:transparent;color:#5C6B7C;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;cursor:pointer;
  text-transform:uppercase}
.gx-ts__clear:hover{color:#E9EFF6}
.gx-ts__viewport{flex:1;display:flex;flex-direction:column;justify-content:flex-end;min-height:0}
.gx-ts__stack{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.gx-ts__toast{position:relative;display:grid;grid-template-columns:8px 1fr auto;align-items:flex-start;gap:9px;
  padding:10px 10px 12px;background:#141A21;border:1px solid rgba(226,238,250,.13);border-left-width:2px;
  border-radius:3px;overflow:hidden;animation:gx-ts-in .34s cubic-bezier(.16,1,.3,1) both}
.gx-ts__toast[data-kind="success"]{border-left-color:#57D98A}
.gx-ts__toast[data-kind="info"]{border-left-color:#35E0D0}
.gx-ts__toast[data-kind="warn"]{border-left-color:#F5B44E}
.gx-ts__toast[data-kind="error"]{border-left-color:#FF7BA8}
.gx-ts__toast.is-out{animation:gx-ts-out .26s ease-in forwards}
.gx-ts__dot{width:6px;height:6px;margin-top:4px;border-radius:50%;background:#57D98A}
.gx-ts__toast[data-kind="success"] .gx-ts__dot{background:#57D98A}
.gx-ts__toast[data-kind="info"] .gx-ts__dot{background:#35E0D0}
.gx-ts__toast[data-kind="warn"] .gx-ts__dot{background:#F5B44E}
.gx-ts__toast[data-kind="error"] .gx-ts__dot{background:#FF7BA8}
.gx-ts__text b{display:block;font-size:11px;font-weight:500;letter-spacing:-.01em;margin-bottom:2px}
.gx-ts__text span{display:block;font-size:10px;line-height:1.45;color:#8593A3}
.gx-ts__kill{appearance:none;border:0;background:transparent;color:#5C6B7C;font-size:10px;cursor:pointer;
  padding:0 2px;line-height:1}
.gx-ts__kill:hover{color:#E9EFF6}
.gx-ts__bar{position:absolute;left:0;bottom:0;height:2px;width:100%;background:rgba(226,238,250,.25);
  transform-origin:left;animation:gx-ts-drain 4.2s linear forwards}
.gx-ts__toast[data-kind="success"] .gx-ts__bar{background:#57D98A}
.gx-ts__toast[data-kind="info"] .gx-ts__bar{background:#35E0D0}
.gx-ts__toast[data-kind="warn"] .gx-ts__bar{background:#F5B44E}
.gx-ts__toast[data-kind="error"] .gx-ts__bar{background:#FF7BA8}
.gx-ts__stack.is-paused .gx-ts__bar{animation-play-state:paused}
@keyframes gx-ts-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
@keyframes gx-ts-out{to{opacity:0;transform:translateX(18px)}}
@keyframes gx-ts-drain{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){
  .gx-ts__toast{animation:none}
  .gx-ts__bar{animation:none;transform:scaleX(1);opacity:.5}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] p-3.5 text-[#E9EFF6]" data-stage data-count="0" data-paused="false">
  <div class="mb-3 flex items-baseline justify-between">
    <p class="m-0 font-mono text-[9px] tracking-[0.22em] text-[#8593A3]">EVENTS</p>
    <p class="m-0 font-mono text-[8px] tracking-[0.1em] text-[#5C6B7C]" data-read>NO TOASTS</p>
  </div>
  <div class="mb-3.5 flex flex-wrap gap-1.5">
    <button class="rounded-sm border border-[rgba(226,238,250,0.16)] px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:bg-[#171E26]" type="button" data-push="success">Success</button>
    <button class="rounded-sm border border-[rgba(226,238,250,0.16)] px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:bg-[#171E26]" type="button" data-push="info">Info</button>
    <button class="rounded-sm border border-[rgba(226,238,250,0.16)] px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:bg-[#171E26]" type="button" data-push="warn">Warning</button>
    <button class="rounded-sm border border-[rgba(226,238,250,0.16)] px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:bg-[#171E26]" type="button" data-push="error">Error</button>
    <button class="ml-auto border-0 bg-transparent font-mono text-[8px] uppercase tracking-[0.1em] text-[#5C6B7C] hover:text-[#E9EFF6]" type="button" data-clear>Clear all</button>
  </div>
  <div class="flex min-h-0 flex-1 flex-col justify-end" aria-live="polite">
    <ul class="m-0 flex list-none flex-col gap-1.5 p-0" data-stack></ul>
  </div>
</div>
`;

const twCss = `
div[data-gx="toast-notification"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ts__toast{display:grid;grid-template-columns:8px 1fr auto;align-items:start;gap:9px;position:relative;overflow:hidden;
  border:1px solid rgba(226,238,250,0.13);border-left-width:2px;border-radius:3px;background:#141A21;padding:10px 10px 12px;
  animation:gx-ts-in .34s cubic-bezier(.16,1,.3,1) both}
.gx-ts__toast[data-kind="success"]{border-left-color:#57D98A}
.gx-ts__toast[data-kind="info"]{border-left-color:#35E0D0}
.gx-ts__toast[data-kind="warn"]{border-left-color:#F5B44E}
.gx-ts__toast[data-kind="error"]{border-left-color:#FF7BA8}
.gx-ts__toast.is-out{animation:gx-ts-out .26s ease-in forwards}
.gx-ts__bar{position:absolute;left:0;bottom:0;height:2px;width:100%;background:currentColor;transform-origin:left;
  animation:gx-ts-drain 4.2s linear forwards;opacity:.7}
.gx-ts__stack.is-paused .gx-ts__bar{animation-play-state:paused}
@keyframes gx-ts-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
@keyframes gx-ts-out{to{opacity:0;transform:translateX(18px)}}
@keyframes gx-ts-drain{from{transform:scaleX(1)}to{transform:scaleX(0)}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const stack = root.querySelector('[data-stack]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const DURATION = 4200;
  const timers = new Map();
  const started = new Map();
  let paused = false;

  const COPY = {
    success: ['Draft saved', 'Stored at 14:22, revision 4'],
    info: ['Sync running', 'Four plates are uploading'],
    warn: ['Low on ink', 'Riso blue is down to 8 percent'],
    error: ['Upload failed', 'The connection dropped at 14:19']
  };

  function refresh() {
    const n = stack.querySelectorAll('[data-toast]').length;
    stage.dataset.count = String(n);
    stage.dataset.paused = paused ? 'true' : 'false';
    read.textContent = n === 0 ? 'NO TOASTS' : 'TOASTS ' + n + (paused ? ' · PAUSED' : '');
    if (!n) {
      paused = false;
      stack.classList.remove('is-paused');
      stage.dataset.paused = 'false';
    }
  }

  function arm(toast) {
    started.set(toast, performance.now());
    timers.set(toast, window.setTimeout(() => dismiss(toast), DURATION));
  }

  function dismiss(toast) {
    if (!toast.isConnected) return;
    window.clearTimeout(timers.get(toast));
    timers.delete(toast);
    started.delete(toast);
    toast.classList.add('is-out');
    window.setTimeout(() => {
      toast.remove();
      refresh();
    }, 250);
  }

  function push(kind) {
    while (stack.querySelectorAll('[data-toast]').length >= 3) {
      const oldest = stack.querySelector('[data-toast]');
      window.clearTimeout(timers.get(oldest));
      timers.delete(oldest);
      started.delete(oldest);
      oldest.remove();
    }

    const copy = COPY[kind] || COPY.info;
    const toast = document.createElement('li');
    toast.className = 'gx-ts__toast';
    toast.dataset.toast = kind;
    toast.dataset.kind = kind;
    toast.innerHTML =
      '<span class="gx-ts__dot" aria-hidden="true"></span>' +
      '<div class="gx-ts__text"><b></b><span></span></div>' +
      '<button class="gx-ts__kill" type="button" aria-label="Dismiss notification">✕</button>' +
      '<i class="gx-ts__bar" aria-hidden="true"></i>';
    toast.querySelector('b').textContent = copy[0];
    toast.querySelector('.gx-ts__text span').textContent = copy[1];
    toast.querySelector('.gx-ts__kill').addEventListener('click', () => dismiss(toast));
    toast.addEventListener('pointerenter', pauseAll);
    toast.addEventListener('pointerleave', resumeAll);

    stack.appendChild(toast);
    if (signal.aborted) { toast.remove(); return; }
    arm(toast);
    refresh();
  }

  function pauseAll() {
    paused = true;
    stack.classList.add('is-paused');
    timers.forEach((id, toast) => window.clearTimeout(id));
    refresh();
  }

  function resumeAll() {
    if (!paused) return;
    paused = false;
    stack.classList.remove('is-paused');
    const now = performance.now();
    stack.querySelectorAll('[data-toast]').forEach((toast) => {
      const used = now - (started.get(toast) || now);
      const left = Math.max(600, DURATION - used);
      started.set(toast, now - (DURATION - left));
      timers.set(toast, window.setTimeout(() => dismiss(toast), left));
    });
    refresh();
  }

  root.querySelectorAll('[data-push]').forEach((btn) => {
    btn.addEventListener('click', () => push(btn.dataset.push), { signal });
  });

  root.querySelector('[data-clear]').addEventListener('click', () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
    started.clear();
    stack.innerHTML = '';
    paused = false;
    stack.classList.remove('is-paused');
    refresh();
  }, { signal });

  refresh();
  return () => {
    ac.abort();
    timers.forEach((id, toast) => {
      window.clearTimeout(id);
      if (toast && toast.remove) toast.remove();
    });
    timers.clear();
    started.clear();
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ts',
  componentName: 'ToastNotification'
});

export const mount = component.mount;
export const code = component.code;
export default component;

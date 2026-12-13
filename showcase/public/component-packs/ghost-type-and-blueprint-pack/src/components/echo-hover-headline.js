import { define } from '../_kit.js';

/* 03 — Echo hover headline
   Two lines of type. On contact each line throws three offset copies along
   two axes, tinted like misregistered print, and the block tilts toward the
   pointer by a degree or two. */

export const meta = {
  slug: 'echo-hover-headline',
  name: 'Echo hover headline',
  group: 'Ghost Type & Kinetic Text',
  blurb: 'Misregistered print on purpose: every line throws three offset echoes along two axes on contact, while the block tilts a degree toward the pointer.',
  hint: 'hover a line'
};

const html = `
<div class="gx-eh__stage" data-stage>
  <div class="gx-eh__top"><span>ECHO / 03</span><span>3 COPIES · 2 AXES</span></div>
  <div class="gx-eh__head" data-head>
    <span class="gx-eh__line" data-line data-text="ECHO" tabindex="0">ECHO</span>
    <span class="gx-eh__line gx-eh__line--sub" data-line data-text="in the margin" tabindex="0">in the margin</span>
  </div>
  <div class="gx-eh__foot"><span>HOVER A LINE</span><span data-read>OFFSET 0 / 0</span></div>
</div>
`;

const css = `
.gx-eh{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:linear-gradient(160deg,#121314 0%,#0E0E0E 48%,#0A0A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-eh *,.gx-eh *::before,.gx-eh *::after{box-sizing:border-box}
.gx-eh__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:18px;padding:0 22px}
.gx-eh__top,.gx-eh__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-eh__top{top:16px}
.gx-eh__foot{bottom:16px}
.gx-eh__foot [data-read]{color:#7FD8E8}
.gx-eh__head{transform-style:preserve-3d;will-change:transform;display:flex;flex-direction:column;gap:2px}
.gx-eh__line{position:relative;display:block;width:max-content;max-width:100%;font-size:clamp(58px,23cqi,116px);
  font-weight:500;letter-spacing:-.055em;line-height:.94;outline:none;cursor:default;transition:letter-spacing .6s cubic-bezier(.16,1,.3,1)}
.gx-eh__line--sub{font-size:clamp(30px,11.5cqi,58px);letter-spacing:-.03em;font-weight:400;color:#C9CAC4;margin-left:22%}
.gx-eh__line::before,.gx-eh__line::after{content:attr(data-text);position:absolute;left:0;top:0;font:inherit;
  letter-spacing:inherit;white-space:nowrap;color:transparent;pointer-events:none;opacity:0;
  transition:transform .6s cubic-bezier(.16,1,.3,1),opacity .45s ease}
.gx-eh__line::before{-webkit-text-stroke:1px rgba(127,216,232,.65);transform:translate(.015em,.05em)}
.gx-eh__line::after{-webkit-text-stroke:1px rgba(227,166,92,.55);transform:translate(-.015em,-.045em)}
.gx-eh__line:hover::before{transform:translate(.085em,.12em);opacity:1}
.gx-eh__line:hover::after{transform:translate(-.07em,-.1em);opacity:1}
.gx-eh__line:hover,.gx-eh__line:focus-visible{letter-spacing:-.035em}
.gx-eh__line:focus-visible::before{transform:translate(.085em,.12em);opacity:1}
.gx-eh__line:focus-visible::after{transform:translate(-.07em,-.1em);opacity:1}
.gx-eh__line--sub::before{-webkit-text-stroke-color:rgba(237,235,230,.4)}
.gx-eh__stage::after{content:"";position:absolute;left:22px;bottom:44px;width:32%;height:1px;
  background:linear-gradient(90deg,rgba(127,216,232,.6),transparent)}
@media (max-width:520px){.gx-eh__line--sub{margin-left:12%}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center gap-4 overflow-hidden bg-[#0E0E0E] px-5 text-[#EDEBE6] [container-type:inline-size]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>ECHO / 03</span><span>3 COPIES · 2 AXES</span>
  </div>
  <div class="flex flex-col gap-0.5 [transform-style:preserve-3d]" data-head>
    <span class="relative block w-max max-w-full text-[clamp(58px,23cqi,116px)] font-medium leading-[0.94] tracking-[-0.055em] outline-none transition-[letter-spacing] duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)] hover:tracking-[-0.035em]" data-line data-text="ECHO" tabindex="0">ECHO</span>
    <span class="relative ml-[12%] block w-max max-w-full text-[clamp(30px,11.5cqi,58px)] font-normal leading-[0.94] tracking-[-0.03em] text-[#C9CAC4] outline-none transition-[letter-spacing] duration-[600ms] ease-[cubic-bezier(.16,1,.3,1)] hover:tracking-[-0.01em] sm:ml-[22%]" data-line data-text="in the margin" tabindex="0">in the margin</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>HOVER A LINE</span><span class="text-[#7FD8E8]" data-read>OFFSET 0 / 0</span>
  </div>
</div>
`;

const twCss = `
.gx-eh{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-eh [data-line]::before,.gx-eh [data-line]::after{content:attr(data-text);position:absolute;left:0;top:0;font:inherit;
  letter-spacing:inherit;white-space:nowrap;color:transparent;pointer-events:none;opacity:0;
  transition:transform .6s cubic-bezier(.16,1,.3,1),opacity .45s ease}
.gx-eh [data-line]::before{-webkit-text-stroke:1px rgba(127,216,232,.65);transform:translate(.015em,.05em)}
.gx-eh [data-line]::after{-webkit-text-stroke:1px rgba(227,166,92,.55);transform:translate(-.015em,-.045em)}
.gx-eh [data-line]:hover::before,.gx-eh [data-line]:focus-visible::before{transform:translate(.085em,.12em);opacity:1}
.gx-eh [data-line]:hover::after,.gx-eh [data-line]:focus-visible::after{transform:translate(-.07em,-.1em);opacity:1}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const head = root.querySelector('[data-head]');
  const read = root.querySelector('[data-read]');
  if (!stage || !head) return () => {};
  const ac = new AbortController();
  let tx = 0;
  let ty = 0;
  let rx = 0;
  let ry = 0;
  let raf = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    if (read) read.textContent = 'OFFSET ' + tx.toFixed(1) + ' / ' + ty.toFixed(1);
  };
  const leave = () => {
    tx = 0; ty = 0;
    if (read) read.textContent = 'OFFSET 0 / 0';
  };

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });

  const frame = () => {
    rx += (tx * 4 - rx) * 0.09;
    ry += (-ty * 3 - ry) * 0.09;
    if (!reduce) head.style.transform = 'rotateX(' + ry.toFixed(2) + 'deg) rotateY(' + rx.toFixed(2) + 'deg) translate3d(' + (tx * 2).toFixed(2) + 'px,' + (ty * 2).toFixed(2) + 'px,0)';
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    head.style.transform = '';
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-eh',
  componentName: 'EchoHoverHeadline'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 19 — OTP segment input
   Six single-digit cells that behave like one field: type to advance,
   backspace to retreat, arrows to step, paste to fill the whole code.
   Completed codes lock, verify and report the count. */

export const meta = {
  slug: 'otp-segment-input',
  name: 'OTP segment input',
  group: 'Forms, Inputs & Micro-Feedback',
  blurb: 'Six single-digit cells that behave as one field: type to advance, backspace to retreat, arrows to step, paste to fill the whole code. A full code locks, verifies and reports the count.',
  hint: 'type the code'
};

const html = `
<div class="gx-otp__stage" data-stage>
  <div class="gx-otp__meta"><span>VERIFY / 19</span><span data-read>0 / 6 DIGITS</span></div>
  <div class="gx-otp__head">
    <p class="gx-otp__eyebrow">Check your inbox</p>
    <h3 class="gx-otp__title">Enter the six-digit code</h3>
    <p class="gx-otp__sub">Sent to m•••@studio.co · expires in 09:42</p>
  </div>
  <div class="gx-otp__cells" data-cells role="group" aria-label="Six digit verification code">
    <input class="gx-otp__box" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 1" />
    <input class="gx-otp__box" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 2" />
    <input class="gx-otp__box" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 3" />
    <input class="gx-otp__box" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 4" />
    <input class="gx-otp__box" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 5" />
    <input class="gx-otp__box" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 6" />
  </div>
  <div class="gx-otp__foot">
    <span class="gx-otp__state" data-state>WAITING</span>
    <button class="gx-otp__btn" type="button" data-clear>CLEAR</button>
    <button class="gx-otp__btn gx-otp__btn--go" type="button" data-fill>USE 042917</button>
  </div>
</div>
`;

const css = `
.gx-otp{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:radial-gradient(120% 120% at 50% 0%,#151515,#0E0E0E 60%,#090909);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-otp *,.gx-otp *::before,.gx-otp *::after{box-sizing:border-box}
.gx-otp__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:18px 20px}
.gx-otp__meta{position:absolute;top:13px;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-otp__meta [data-read]{color:#C8F065;font-variant-numeric:tabular-nums}
.gx-otp__eyebrow{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.2em;
  text-transform:uppercase;color:#FF5C39}
.gx-otp__title{margin:0 0 4px;font-size:clamp(19px,5.2cqi,28px);font-weight:500;letter-spacing:-.035em;line-height:1.05}
.gx-otp__sub{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#8A8B84}
.gx-otp__cells{display:flex;gap:6px;margin:16px 0 14px}
.gx-otp__box{appearance:none;width:100%;min-width:0;height:clamp(42px,11cqi,54px);background:#121212;border:1px solid rgba(242,239,233,.16);
  border-radius:2px;color:#F2EFE9;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:clamp(18px,5.4cqi,26px);outline:none;transition:border-color .2s,background .2s,transform .2s}
.gx-otp__box:hover{border-color:rgba(242,239,233,.34)}
.gx-otp__box:focus{border-color:#FF5C39;background:#191411;transform:translateY(-1px)}
.gx-otp__box.is-filled{border-color:rgba(242,239,233,.4);background:#181818}
.gx-otp__box.is-good{border-color:#C8F065;color:#C8F065}
.gx-otp__foot{display:flex;align-items:center;gap:6px}
.gx-otp__state{flex:1;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#8A8B84}
.gx-otp.is-done .gx-otp__state{color:#C8F065}
.gx-otp__btn{appearance:none;border:1px solid rgba(242,239,233,.18);background:transparent;color:#8A8B84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;padding:5px 7px;min-height:26px;
  cursor:pointer;transition:.22s}
.gx-otp__btn:hover{color:#F2EFE9;border-color:rgba(242,239,233,.4)}
.gx-otp__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-otp__btn--go{border-color:rgba(255,92,57,.4);color:#FF5C39}
.gx-otp__btn--go:hover{background:#FF5C39;color:#1A0A06;border-color:#FF5C39}
@media (max-width:520px){.gx-otp__stage{padding:16px 14px}.gx-otp__meta{left:14px;right:14px}
  .gx-otp__cells{gap:4px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-5 py-4 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>VERIFY / 19</span><span class="tabular-nums text-[#C8F065]" data-read>0 / 6 DIGITS</span>
  </div>
  <p class="mb-1 font-mono text-[8px] uppercase tracking-[0.2em] text-[#FF5C39]">Check your inbox</p>
  <h3 class="mb-1 text-[clamp(19px,5.2cqi,28px)] font-medium leading-[1.05] tracking-[-0.035em]">Enter the six-digit code</h3>
  <p class="m-0 font-mono text-[8px] tracking-[0.08em] text-[#8A8B84]">Sent to m•••@studio.co · expires in 09:42</p>
  <div class="my-4 flex gap-1.5" data-cells role="group" aria-label="Six digit verification code">
    <input class="h-[clamp(42px,11cqi,54px)] w-full min-w-0 appearance-none rounded-sm border border-[rgba(242,239,233,0.16)] bg-[#121212] text-center font-mono text-[clamp(18px,5.4cqi,26px)] text-[#F2EFE9] outline-none transition focus:border-[#FF5C39] focus:bg-[#191411]" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 1" />
    <input class="h-[clamp(42px,11cqi,54px)] w-full min-w-0 appearance-none rounded-sm border border-[rgba(242,239,233,0.16)] bg-[#121212] text-center font-mono text-[clamp(18px,5.4cqi,26px)] text-[#F2EFE9] outline-none transition focus:border-[#FF5C39] focus:bg-[#191411]" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 2" />
    <input class="h-[clamp(42px,11cqi,54px)] w-full min-w-0 appearance-none rounded-sm border border-[rgba(242,239,233,0.16)] bg-[#121212] text-center font-mono text-[clamp(18px,5.4cqi,26px)] text-[#F2EFE9] outline-none transition focus:border-[#FF5C39] focus:bg-[#191411]" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 3" />
    <input class="h-[clamp(42px,11cqi,54px)] w-full min-w-0 appearance-none rounded-sm border border-[rgba(242,239,233,0.16)] bg-[#121212] text-center font-mono text-[clamp(18px,5.4cqi,26px)] text-[#F2EFE9] outline-none transition focus:border-[#FF5C39] focus:bg-[#191411]" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 4" />
    <input class="h-[clamp(42px,11cqi,54px)] w-full min-w-0 appearance-none rounded-sm border border-[rgba(242,239,233,0.16)] bg-[#121212] text-center font-mono text-[clamp(18px,5.4cqi,26px)] text-[#F2EFE9] outline-none transition focus:border-[#FF5C39] focus:bg-[#191411]" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 5" />
    <input class="h-[clamp(42px,11cqi,54px)] w-full min-w-0 appearance-none rounded-sm border border-[rgba(242,239,233,0.16)] bg-[#121212] text-center font-mono text-[clamp(18px,5.4cqi,26px)] text-[#F2EFE9] outline-none transition focus:border-[#FF5C39] focus:bg-[#191411]" data-box inputmode="numeric" autocomplete="one-time-code" maxlength="1" aria-label="Digit 6" />
  </div>
  <div class="flex items-center gap-1.5">
    <span class="flex-1 font-mono text-[8px] tracking-[0.16em] text-[#8A8B84]" data-state>WAITING</span>
    <button class="border border-[rgba(242,239,233,0.18)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84] transition hover:border-[rgba(242,239,233,0.4)] hover:text-[#F2EFE9]" type="button" data-clear>CLEAR</button>
    <button class="border border-[rgba(255,92,57,0.4)] bg-transparent px-1.5 py-1 font-mono text-[8px] tracking-[0.14em] text-[#FF5C39] transition hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-fill>USE 042917</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="otp-segment-input"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="otp-segment-input"] [data-box].is-filled{border-color:rgba(242,239,233,0.4);background:#181818}
div[data-gx="otp-segment-input"] [data-box].is-good{border-color:#C8F065;color:#C8F065}
div[data-gx="otp-segment-input"].is-done [data-state]{color:#C8F065}
`;

function setup(root) {
  const boxes = Array.from(root.querySelectorAll('[data-box]'));
  const read = root.querySelector('[data-read]');
  const state = root.querySelector('[data-state]');
  const clear = root.querySelector('[data-clear]');
  const fill = root.querySelector('[data-fill]');
  if (!boxes.length) return () => {};
  const ac = new AbortController();

  const code = () => boxes.map((box) => box.value).join('');
  const count = () => boxes.filter((box) => box.value).length;

  const paint = () => {
    const filled = count();
    read.textContent = filled + ' / 6 DIGITS';
    boxes.forEach((box) => box.classList.toggle('is-filled', Boolean(box.value)));
    const done = filled === 6;
    root.classList.toggle('is-done', done);
    boxes.forEach((box) => box.classList.toggle('is-good', done));
    state.textContent = done ? 'CODE ' + code() + ' · VERIFIED' : filled ? 'ENTERING · ' + (6 - filled) + ' LEFT' : 'WAITING';
  };

  const setDigit = (index, value) => {
    const digit = String(value).replace(/\D/g, '').slice(-1);
    boxes[index].value = digit;
    paint();
    if (digit && index < boxes.length - 1) boxes[index + 1].focus();
  };

  boxes.forEach((box, index) => {
    box.addEventListener('focus', () => { box.select(); }, { signal: ac.signal });
    box.addEventListener('input', () => {
      const digits = box.value.replace(/\D/g, '');
      if (digits.length > 1) {
        digits.split('').forEach((digit, offset) => {
          if (boxes[index + offset]) boxes[index + offset].value = digit;
        });
        boxes[Math.min(boxes.length - 1, index + digits.length)].focus();
        paint();
        return;
      }
      setDigit(index, digits);
    }, { signal: ac.signal });
    box.addEventListener('keydown', (event) => {
      if (event.key === 'Backspace' && !box.value && index > 0) {
        event.preventDefault();
        boxes[index - 1].value = '';
        boxes[index - 1].focus();
        paint();
      } else if (event.key === 'ArrowLeft' && index > 0) {
        event.preventDefault();
        boxes[index - 1].focus();
      } else if (event.key === 'ArrowRight' && index < boxes.length - 1) {
        event.preventDefault();
        boxes[index + 1].focus();
      }
    }, { signal: ac.signal });
    box.addEventListener('paste', (event) => {
      event.preventDefault();
      const text = (event.clipboardData ? event.clipboardData.getData('text') : '').replace(/\D/g, '').slice(0, 6);
      text.split('').forEach((digit, offset) => { if (boxes[offset]) boxes[offset].value = digit; });
      paint();
      if (text.length) boxes[Math.min(5, text.length - 1)].focus();
    }, { signal: ac.signal });
  });

  clear.addEventListener('click', () => {
    boxes.forEach((box) => { box.value = ''; box.classList.remove('is-good'); });
    root.classList.remove('is-done');
    paint();
    boxes[0].focus();
  }, { signal: ac.signal });

  fill.addEventListener('click', () => {
    '042917'.split('').forEach((digit, index) => { boxes[index].value = digit; });
    paint();
  }, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    root.classList.remove('is-done');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-otp',
  componentName: 'OtpSegmentInput'
});

export const mount = component.mount;
export const code = component.code;
export default component;

import { define } from '../_kit.js';

/* 22 — Password strength meter
   A password field that scores as you type: five segments, four named
   rules, a show/hide toggle and a plain-language verdict. The bar colour
   changes with the score, not with the length alone. */

export const meta = {
  slug: 'password-strength-meter',
  name: 'Password strength meter',
  group: 'Forms, Inputs & Micro-Feedback',
  blurb: 'A password field that scores as you type: five segments, four named rules, a show-hide toggle and a plain-language verdict. The bar colour follows the score, not the length alone.',
  hint: 'type a password'
};

const html = `
<div class="gx-psm__stage" data-stage>
  <div class="gx-psm__meta"><span>SECURITY / 22</span><span data-read>SCORE 0 / 5 · EMPTY</span></div>
  <p class="gx-psm__label">Choose a passphrase</p>
  <div class="gx-psm__field">
    <input class="gx-psm__input" data-input type="password" placeholder="At least 8 characters" autocomplete="new-password"
      aria-label="Password" />
    <button class="gx-psm__eye" type="button" data-eye aria-pressed="false" aria-label="Show password">SHOW</button>
  </div>
  <div class="gx-psm__bars" data-bars aria-hidden="true">
    <i></i><i></i><i></i><i></i><i></i>
  </div>
  <ul class="gx-psm__rules">
    <li data-rule="length"><span aria-hidden="true"></span>8 characters or more</li>
    <li data-rule="case"><span aria-hidden="true"></span>Upper and lower case</li>
    <li data-rule="digit"><span aria-hidden="true"></span>A number</li>
    <li data-rule="symbol"><span aria-hidden="true"></span>A symbol</li>
  </ul>
  <p class="gx-psm__verdict" data-verdict aria-live="polite">Waiting for input.</p>
</div>
`;

const css = `
.gx-psm{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:radial-gradient(120% 120% at 15% 0%,#151515,#0E0E0E 62%);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-psm *,.gx-psm *::before,.gx-psm *::after{box-sizing:border-box}
.gx-psm__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:18px 22px}
.gx-psm__meta{position:absolute;top:13px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-psm__meta [data-read]{color:#8A8B84;font-variant-numeric:tabular-nums}
.gx-psm__label{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.2em;
  text-transform:uppercase;color:#8A8B84}
.gx-psm__field{position:relative;display:flex;align-items:center;background:#141414;border:1px solid rgba(242,239,233,.18);
  border-radius:2px;transition:border-color .2s}
.gx-psm__field:focus-within{border-color:#FF5C39}
.gx-psm__input{flex:1;min-width:0;appearance:none;background:transparent;border:0;color:#F2EFE9;height:44px;padding:0 12px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.06em;outline:none}
.gx-psm__input::placeholder{color:#5D5E58;letter-spacing:.02em}
.gx-psm__eye{appearance:none;align-self:stretch;border:0;border-left:1px solid rgba(242,239,233,.14);background:transparent;
  color:#8A8B84;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;padding:0 10px;
  cursor:pointer;transition:.2s}
.gx-psm__eye:hover{color:#F2EFE9;background:rgba(242,239,233,.06)}
.gx-psm__eye:focus-visible{outline:none;background:rgba(255,92,57,.16);color:#FF5C39}
.gx-psm__bars{display:flex;gap:4px;margin:12px 0 10px}
.gx-psm__bars i{flex:1;height:3px;background:rgba(242,239,233,.14);transition:background .3s,box-shadow .3s}
.gx-psm__bars i.is-on{background:#FF5C39;box-shadow:0 0 10px rgba(255,92,57,.4)}
.gx-psm__bars i.is-mid{background:#E8A23C;box-shadow:0 0 10px rgba(232,162,60,.4)}
.gx-psm__bars i.is-good{background:#C8F065;box-shadow:0 0 10px rgba(200,240,101,.45)}
.gx-psm__rules{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:5px 12px}
.gx-psm__rules li{display:flex;align-items:center;gap:6px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.06em;color:#6E6F68;transition:color .25s}
.gx-psm__rules li span{width:5px;height:5px;border:1px solid #4A4B46;border-radius:50%;transition:.25s}
.gx-psm__rules li.is-met{color:#C8F065}
.gx-psm__rules li.is-met span{background:#C8F065;border-color:#C8F065;box-shadow:0 0 8px rgba(200,240,101,.6)}
.gx-psm__verdict{margin:12px 0 0;font-size:11px;line-height:1.4;color:#8A8B84;min-height:2.6em}
.gx-psm__verdict b{color:#F2EFE9;font-weight:500}
@media (max-width:520px){.gx-psm__stage{padding:16px 14px}.gx-psm__meta{left:14px;right:14px}
  .gx-psm__rules{grid-template-columns:1fr}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-5 py-4 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>SECURITY / 22</span><span class="tabular-nums text-[#8A8B84]" data-read>SCORE 0 / 5 · EMPTY</span>
  </div>
  <p class="mb-2 mt-0 font-mono text-[8px] uppercase tracking-[0.2em] text-[#8A8B84]">Choose a passphrase</p>
  <div class="flex items-center rounded-sm border border-[rgba(242,239,233,0.18)] bg-[#141414] transition focus-within:border-[#FF5C39]">
    <input class="h-11 min-w-0 flex-1 appearance-none border-0 bg-transparent px-3 font-mono text-[12px] tracking-[0.06em] text-[#F2EFE9] outline-none placeholder:text-[#5D5E58]" data-input type="password" placeholder="At least 8 characters" autocomplete="new-password" aria-label="Password" />
    <button class="self-stretch border-0 border-l border-[rgba(242,239,233,0.14)] bg-transparent px-2.5 font-mono text-[8px] tracking-[0.14em] text-[#8A8B84] transition hover:bg-[rgba(242,239,233,0.06)] hover:text-[#F2EFE9]" type="button" data-eye aria-pressed="false" aria-label="Show password">SHOW</button>
  </div>
  <div class="mb-2.5 mt-3 flex gap-1" data-bars aria-hidden="true"><i class="h-[3px] flex-1 bg-[rgba(242,239,233,0.14)] transition-colors"></i><i class="h-[3px] flex-1 bg-[rgba(242,239,233,0.14)] transition-colors"></i><i class="h-[3px] flex-1 bg-[rgba(242,239,233,0.14)] transition-colors"></i><i class="h-[3px] flex-1 bg-[rgba(242,239,233,0.14)] transition-colors"></i><i class="h-[3px] flex-1 bg-[rgba(242,239,233,0.14)] transition-colors"></i></div>
  <ul class="m-0 grid list-none grid-cols-2 gap-x-3 gap-y-1 p-0">
    <li class="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.06em] text-[#6E6F68]" data-rule="length"><span class="h-[5px] w-[5px] rounded-full border border-[#4A4B46]" aria-hidden="true"></span>8 characters or more</li>
    <li class="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.06em] text-[#6E6F68]" data-rule="case"><span class="h-[5px] w-[5px] rounded-full border border-[#4A4B46]" aria-hidden="true"></span>Upper and lower case</li>
    <li class="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.06em] text-[#6E6F68]" data-rule="digit"><span class="h-[5px] w-[5px] rounded-full border border-[#4A4B46]" aria-hidden="true"></span>A number</li>
    <li class="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.06em] text-[#6E6F68]" data-rule="symbol"><span class="h-[5px] w-[5px] rounded-full border border-[#4A4B46]" aria-hidden="true"></span>A symbol</li>
  </ul>
  <p class="mb-0 mt-3 min-h-[2.6em] text-[11px] leading-[1.4] text-[#8A8B84]" data-verdict aria-live="polite">Waiting for input.</p>
</div>
`;

const twCss = `
div[data-gx="password-strength-meter"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="password-strength-meter"] [data-rule].is-met{color:#C8F065}
div[data-gx="password-strength-meter"] [data-rule].is-met span{background:#C8F065;border-color:#C8F065}
div[data-gx="password-strength-meter"] [data-bars] i.is-on{background:#FF5C39}
div[data-gx="password-strength-meter"] [data-bars] i.is-mid{background:#E8A23C}
div[data-gx="password-strength-meter"] [data-bars] i.is-good{background:#C8F065}
`;

function setup(root) {
  const input = root.querySelector('[data-input]');
  const eye = root.querySelector('[data-eye]');
  const read = root.querySelector('[data-read]');
  const verdict = root.querySelector('[data-verdict]');
  const bars = Array.from(root.querySelectorAll('[data-bars] i'));
  if (!input) return () => {};
  const ac = new AbortController();
  const labels = ['EMPTY', 'WEAK', 'FAIR', 'GOOD', 'STRONG', 'EXCELLENT'];

  const test = (value) => ({
    length: value.length >= 8,
    case: /[a-z]/.test(value) && /[A-Z]/.test(value),
    digit: /\d/.test(value),
    symbol: /[^A-Za-z0-9]/.test(value)
  });

  const score = (value, rules) => {
    let points = 0;
    points += rules.length ? 1 : 0;
    points += rules.case ? 1 : 0;
    points += rules.digit ? 1 : 0;
    points += rules.symbol ? 1 : 0;
    if (value.length >= 12 && points >= 4) points = 5;
    if (value.length >= 10 && points === 4) points = 4;
    if (value.length > 0 && points === 0) points = 1;
    if (value.length < 8 && points > 1) points = Math.min(points, 2);
    return Math.max(0, Math.min(5, points));
  };

  const paint = () => {
    const value = input.value;
    const rules = test(value);
    const points = value ? score(value, rules) : 0;
    Object.keys(rules).forEach((key) => {
      const item = root.querySelector('[data-rule="' + key + '"]');
      if (item) item.classList.toggle('is-met', rules[key]);
    });
    bars.forEach((bar, index) => {
      bar.classList.remove('is-on', 'is-mid', 'is-good');
      if (index < points) bar.classList.add(points >= 4 ? 'is-good' : points >= 3 ? 'is-mid' : 'is-on');
    });
    read.textContent = 'SCORE ' + points + ' / 5 · ' + labels[points];
    read.style.color = points >= 4 ? '#C8F065' : points >= 1 ? '#FF5C39' : '#8A8B84';
    if (!value) verdict.textContent = 'Waiting for input.';
    else if (points <= 2) verdict.innerHTML = '<b>Too easy.</b> Length does most of the work — then mix cases, a number and a symbol.';
    else if (points === 3) verdict.innerHTML = '<b>Reasonable.</b> One more class of character would make this hard to guess.';
    else if (points === 4) verdict.innerHTML = '<b>Strong.</b> Four classes covered; a longer passphrase makes it stronger still.';
    else verdict.innerHTML = '<b>Excellent.</b> Long, mixed and varied — nothing left to add.';
  };

  input.addEventListener('input', paint, { signal: ac.signal });
  input.addEventListener('focus', () => { root.classList.add('is-focus'); }, { signal: ac.signal });
  input.addEventListener('blur', () => { root.classList.remove('is-focus'); }, { signal: ac.signal });

  eye.addEventListener('click', () => {
    const shown = input.type === 'text';
    input.type = shown ? 'password' : 'text';
    eye.textContent = shown ? 'SHOW' : 'HIDE';
    eye.setAttribute('aria-pressed', shown ? 'false' : 'true');
    eye.setAttribute('aria-label', shown ? 'Show password' : 'Hide password');
    input.focus();
  }, { signal: ac.signal });

  paint();

  return () => { ac.abort(); };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-psm',
  componentName: 'PasswordStrengthMeter'
});

export const mount = component.mount;
export const code = component.code;
export default component;

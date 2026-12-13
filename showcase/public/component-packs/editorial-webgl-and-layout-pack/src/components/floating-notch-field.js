import { define } from '../_kit.js';

/* 20 — Floating notch field
   Two fields whose labels sit inside a gap cut into the border. Focus or a
   filled value floats the label up and notches the stroke; the validation
   line reports each field independently. */

export const meta = {
  slug: 'floating-notch-field',
  name: 'Floating notch field',
  group: 'Forms, Inputs & Micro-Feedback',
  blurb: 'Two fields whose labels sit in a gap cut into the border. Focus or a filled value floats the label and notches the stroke, while the footer reports each field separately.',
  hint: 'focus the fields'
};

const html = `
<div class="gx-fnf__stage" data-stage>
  <div class="gx-fnf__meta"><span>FIELDS / 20</span><span data-read>BOTH EMPTY</span></div>
  <p class="gx-fnf__eyebrow">Studio access</p>
  <form class="gx-fnf__form" data-form novalidate>
    <label class="gx-fnf__field" data-field="email">
      <span class="gx-fnf__label" data-label>Work email</span>
      <input class="gx-fnf__input" data-input type="email" name="email" placeholder=" " autocomplete="email" />
      <span class="gx-fnf__mark" aria-hidden="true"></span>
    </label>
    <p class="gx-fnf__note" data-note="email">Use the address your invitation was sent to.</p>
    <label class="gx-fnf__field" data-field="code">
      <span class="gx-fnf__label" data-label>Studio code</span>
      <input class="gx-fnf__input" data-input type="text" name="code" placeholder=" " autocomplete="off" maxlength="12" />
      <span class="gx-fnf__mark" aria-hidden="true"></span>
    </label>
    <p class="gx-fnf__note" data-note="code">Six characters, letters and numbers.</p>
    <div class="gx-fnf__row">
      <button class="gx-fnf__btn" type="submit">CONTINUE</button>
      <span class="gx-fnf__status" data-status aria-live="polite">NOT SENT</span>
    </div>
  </form>
</div>
`;

const css = `
.gx-fnf{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:#0E0E0E;container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-fnf *,.gx-fnf *::before,.gx-fnf *::after{box-sizing:border-box}
.gx-fnf__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:18px 22px;overflow-y:auto}
.gx-fnf__meta{position:absolute;top:13px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.15em;color:#5D5E58}
.gx-fnf__meta [data-read]{color:#8A8B84;font-variant-numeric:tabular-nums}
.gx-fnf__eyebrow{margin:0 0 12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.2em;
  text-transform:uppercase;color:#FF5C39}
.gx-fnf__form{display:flex;flex-direction:column;gap:2px}
.gx-fnf__field{position:relative;display:block;height:52px;margin-top:6px}
.gx-fnf__input{position:absolute;inset:0;width:100%;height:100%;appearance:none;background:#141414;
  border:1px solid rgba(242,239,233,.18);border-radius:2px;color:#F2EFE9;padding:0 13px;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;font-size:13px;outline:none;transition:border-color .22s,background .22s}
.gx-fnf__input:hover{border-color:rgba(242,239,233,.3)}
.gx-fnf__input:focus{border-color:rgba(242,239,233,.5);background:#171717}
.gx-fnf__label{position:absolute;z-index:2;left:11px;top:50%;transform:translateY(-50%);padding:0 4px;background:#0E0E0E;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;letter-spacing:.06em;color:#8A8B84;pointer-events:none;
  transition:top .2s cubic-bezier(.16,1,.3,1),font-size .2s,color .2s,transform .2s}
.gx-fnf__field.is-float .gx-fnf__label{top:0;transform:translateY(-50%);font-size:8px;letter-spacing:.16em;
  text-transform:uppercase;color:#C8F065}
.gx-fnf__field.is-valid .gx-fnf__input{border-color:rgba(200,240,101,.6)}
.gx-fnf__field.is-valid .gx-fnf__label{color:#C8F065}
.gx-fnf__field.is-invalid .gx-fnf__input{border-color:rgba(255,92,57,.7)}
.gx-fnf__field.is-invalid .gx-fnf__label{color:#FF5C39}
.gx-fnf__mark{position:absolute;z-index:2;right:12px;top:50%;width:6px;height:6px;margin-top:-3px;border-radius:50%;
  background:transparent;border:1px solid rgba(242,239,233,.25);transition:.25s}
.gx-fnf__field.is-valid .gx-fnf__mark{background:#C8F065;border-color:#C8F065;box-shadow:0 0 10px rgba(200,240,101,.6)}
.gx-fnf__field.is-invalid .gx-fnf__mark{background:#FF5C39;border-color:#FF5C39;box-shadow:0 0 10px rgba(255,92,57,.6)}
.gx-fnf__note{margin:4px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;
  color:#5D5E58;min-height:1.2em;transition:color .2s}
.gx-fnf__note.is-invalid{color:#FF5C39}
.gx-fnf__note.is-valid{color:#8FBE4A}
.gx-fnf__row{display:flex;align-items:center;gap:10px;margin-top:10px}
.gx-fnf__btn{appearance:none;border:1px solid #F2EFE9;background:#F2EFE9;color:#0E0E0E;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;padding:7px 11px;cursor:pointer;
  transition:.22s}
.gx-fnf__btn:hover{background:#FF5C39;border-color:#FF5C39;color:#1A0A06}
.gx-fnf__btn:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,92,57,.55)}
.gx-fnf__status{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#5D5E58}
@media (max-width:520px){.gx-fnf__stage{padding:16px 14px}.gx-fnf__meta{left:14px;right:14px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-y-auto bg-[#0E0E0E] px-5 py-4 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3 flex justify-between font-mono text-[8.5px] tracking-[0.15em] text-[#5D5E58]">
    <span>FIELDS / 20</span><span class="tabular-nums text-[#8A8B84]" data-read>BOTH EMPTY</span>
  </div>
  <p class="mb-3 mt-0 font-mono text-[8px] uppercase tracking-[0.2em] text-[#FF5C39]">Studio access</p>
  <form class="flex flex-col gap-0.5" data-form novalidate>
    <label class="relative mt-1.5 block h-[52px]" data-field="email">
      <span class="pointer-events-none absolute left-[11px] top-1/2 z-[2] -translate-y-1/2 bg-[#0E0E0E] px-1 font-mono text-[10px] tracking-[0.06em] text-[#8A8B84] transition-all" data-label>Work email</span>
      <input class="absolute inset-0 h-full w-full appearance-none rounded-sm border border-[rgba(242,239,233,0.18)] bg-[#141414] px-3 text-[13px] text-[#F2EFE9] outline-none transition focus:border-[rgba(242,239,233,0.5)] focus:bg-[#171717]" data-input type="email" name="email" placeholder=" " autocomplete="email" />
      <span class="absolute right-3 top-1/2 z-[2] -mt-[3px] h-1.5 w-1.5 rounded-full border border-[rgba(242,239,233,0.25)]" aria-hidden="true"></span>
    </label>
    <p class="m-0 mt-1 min-h-[1.2em] font-mono text-[7.5px] tracking-[0.06em] text-[#5D5E58]" data-note="email">Use the address your invitation was sent to.</p>
    <label class="relative mt-1.5 block h-[52px]" data-field="code">
      <span class="pointer-events-none absolute left-[11px] top-1/2 z-[2] -translate-y-1/2 bg-[#0E0E0E] px-1 font-mono text-[10px] tracking-[0.06em] text-[#8A8B84] transition-all" data-label>Studio code</span>
      <input class="absolute inset-0 h-full w-full appearance-none rounded-sm border border-[rgba(242,239,233,0.18)] bg-[#141414] px-3 text-[13px] text-[#F2EFE9] outline-none transition focus:border-[rgba(242,239,233,0.5)] focus:bg-[#171717]" data-input type="text" name="code" placeholder=" " autocomplete="off" maxlength="12" />
      <span class="absolute right-3 top-1/2 z-[2] -mt-[3px] h-1.5 w-1.5 rounded-full border border-[rgba(242,239,233,0.25)]" aria-hidden="true"></span>
    </label>
    <p class="m-0 mt-1 min-h-[1.2em] font-mono text-[7.5px] tracking-[0.06em] text-[#5D5E58]" data-note="code">Six characters, letters and numbers.</p>
    <div class="mt-2.5 flex items-center gap-2.5">
      <button class="border border-[#F2EFE9] bg-[#F2EFE9] px-3 py-1.5 font-mono text-[8.5px] tracking-[0.16em] text-[#0E0E0E] transition hover:border-[#FF5C39] hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="submit">CONTINUE</button>
      <span class="font-mono text-[8px] tracking-[0.14em] text-[#5D5E58]" data-status aria-live="polite">NOT SENT</span>
    </div>
  </form>
</div>
`;

const twCss = `
div[data-gx="floating-notch-field"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="floating-notch-field"] [data-field].is-float [data-label]{top:0;transform:translateY(-50%);font-size:8px;letter-spacing:.16em;text-transform:uppercase;color:#C8F065}
div[data-gx="floating-notch-field"] [data-field].is-valid [data-input]{border-color:rgba(200,240,101,0.6)}
div[data-gx="floating-notch-field"] [data-field].is-invalid [data-input]{border-color:rgba(255,92,57,0.7)}
div[data-gx="floating-notch-field"] [data-field].is-invalid [data-label]{color:#FF5C39}
div[data-gx="floating-notch-field"] [data-note].is-invalid{color:#FF5C39}
div[data-gx="floating-notch-field"] [data-note].is-valid{color:#8FBE4A}
`;

function setup(root) {
  const form = root.querySelector('[data-form]');
  const read = root.querySelector('[data-read]');
  const status = root.querySelector('[data-status]');
  const fields = Array.from(root.querySelectorAll('[data-field]'));
  if (!form) return () => {};
  const ac = new AbortController();
  const state = { email: 'empty', code: 'empty' };

  const note = (key) => root.querySelector('[data-note="' + key + '"]');

  const validate = (field, quiet) => {
    const key = field.dataset.field;
    const input = field.querySelector('[data-input]');
    const value = input.value.trim();
    field.classList.toggle('is-float', Boolean(value) || document.activeElement === input);
    let valid = false;
    if (key === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    else valid = /^[A-Za-z0-9]{6,12}$/.test(value);
    field.classList.remove('is-valid', 'is-invalid');
    const label = note(key);
    label.classList.remove('is-valid', 'is-invalid');
    if (!value) {
      state[key] = 'empty';
      if (!quiet) {
        label.textContent = key === 'email' ? 'Use the address your invitation was sent to.' : 'Six characters, letters and numbers.';
      }
    } else if (valid) {
      state[key] = 'valid';
      field.classList.add('is-valid');
      label.classList.add('is-valid');
      label.textContent = key === 'email' ? 'Address looks right.' : 'Code accepted.';
    } else {
      state[key] = 'invalid';
      field.classList.add('is-invalid');
      label.classList.add('is-invalid');
      label.textContent = key === 'email' ? 'That address is missing something.' : 'Needs 6–12 letters or numbers.';
    }
    const parts = [];
    if (state.email !== 'empty') parts.push('EMAIL ' + state.email.toUpperCase());
    if (state.code !== 'empty') parts.push('CODE ' + state.code.toUpperCase());
    read.textContent = parts.length ? parts.join(' · ') : 'BOTH EMPTY';
  };

  fields.forEach((field) => {
    const input = field.querySelector('[data-input]');
    input.addEventListener('focus', () => { field.classList.add('is-float'); }, { signal: ac.signal });
    input.addEventListener('blur', () => { validate(field); }, { signal: ac.signal });
    input.addEventListener('input', () => { validate(field, true); }, { signal: ac.signal });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    fields.forEach((field) => validate(field));
    const allValid = state.email === 'valid' && state.code === 'valid';
    status.textContent = allValid ? 'SENT · WELCOME BACK' : 'CHECK THE FIELDS';
    status.style.color = allValid ? '#C8F065' : '#FF5C39';
  }, { signal: ac.signal });

  return () => { ac.abort(); };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-fnf',
  componentName: 'FloatingNotchField'
});

export const mount = component.mount;
export const code = component.code;
export default component;

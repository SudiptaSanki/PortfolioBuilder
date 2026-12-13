import { define } from '../_kit.js';

/* 10 — Stepper
   A three-step wizard with a progress rail, per-step validation and
   a review state that only completes once every field passes. */

export const meta = {
  slug: 'stepper',
  name: 'Stepper',
  group: 'Overlays & Navigation',
  blurb: 'A three-step form with a progress rail, inline validation, and a review step that prints what you typed before it completes.',
  hint: 'press Next with empty fields first'
};

const html = `
<div class="gx-st__stage" data-stage>
  <div class="gx-st__bar">
    <span class="gx-st__brand">NEW WORKSPACE</span>
    <span class="gx-st__read" data-read>STEP 1 / 3</span>
  </div>

  <ol class="gx-st__rail" data-rail>
    <li class="gx-st__node is-on" data-node><i>1</i><span>Account</span></li>
    <li class="gx-st__node" data-node><i>2</i><span>Plan</span></li>
    <li class="gx-st__node" data-node><i>3</i><span>Review</span></li>
  </ol>

  <div class="gx-st__body">
    <section class="gx-st__step" data-step="0">
      <label class="gx-st__field">
        <span>Your name</span>
        <input type="text" data-field="name" placeholder="Mara Voss" autocomplete="off" />
      </label>
      <label class="gx-st__field">
        <span>Work email</span>
        <input type="email" data-field="email" placeholder="mara@studio.co" autocomplete="off" />
      </label>
    </section>

    <section class="gx-st__step" data-step="1" hidden>
      <div class="gx-st__plans">
        <button class="gx-st__plan" type="button" data-plan="Solo"><b>Solo</b><em>$9 · one seat</em></button>
        <button class="gx-st__plan" type="button" data-plan="Studio"><b>Studio</b><em>$18 · five seats</em></button>
        <button class="gx-st__plan" type="button" data-plan="Agency"><b>Agency</b><em>$44 · unlimited</em></button>
      </div>
    </section>

    <section class="gx-st__step" data-step="2" hidden>
      <dl class="gx-st__review">
        <div><dt>Name</dt><dd data-review="name">—</dd></div>
        <div><dt>Email</dt><dd data-review="email">—</dd></div>
        <div><dt>Plan</dt><dd data-review="plan">—</dd></div>
      </dl>
    </section>

    <p class="gx-st__error" data-error role="alert" hidden></p>
  </div>

  <div class="gx-st__foot">
    <button class="gx-st__back" type="button" data-back disabled>Back</button>
    <span class="gx-st__hint" data-hint>Both fields are required</span>
    <button class="gx-st__next" type="button" data-next>Next</button>
  </div>
</div>
`;

const css = `
.gx-st{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0E12;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-st *,.gx-st *::before,.gx-st *::after{box-sizing:border-box}
.gx-st__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-st__bar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;
  border-bottom:1px solid rgba(226,238,250,.1)}
.gx-st__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-st__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#35E0D0}
.gx-st__rail{list-style:none;margin:0;padding:13px 14px 10px;display:flex;align-items:center;gap:0}
.gx-st__node{position:relative;display:flex;align-items:center;gap:6px;flex:1;min-width:0}
.gx-st__node:not(:last-child):after{content:"";position:absolute;left:22px;right:6px;top:50%;height:1px;
  background:rgba(226,238,250,.14);transform:translateY(-50%)}
.gx-st__node i{position:relative;z-index:1;display:grid;place-items:center;width:17px;height:17px;flex:none;
  border:1px solid rgba(226,238,250,.2);border-radius:50%;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;font-style:normal;color:#8593A3;background:#0B0E12;transition:all .25s}
.gx-st__node span{position:relative;z-index:1;font-size:9px;letter-spacing:.01em;color:#5C6B7C;
  background:#0B0E12;padding-right:5px;transition:color .25s;white-space:nowrap}
.gx-st__node.is-on i{border-color:#35E0D0;color:#0B0E12;background:#35E0D0}
.gx-st__node.is-on span{color:#E9EFF6}
.gx-st__node.is-done i{border-color:rgba(53,224,208,.5);color:#35E0D0;background:transparent}
.gx-st__node.is-done span{color:#8593A3}
.gx-st__body{flex:1;padding:10px 14px;overflow:auto;min-height:0}
.gx-st__step{display:flex;flex-direction:column;gap:9px}
.gx-st__step[hidden]{display:none}
.gx-st__field{display:flex;flex-direction:column;gap:4px}
.gx-st__field span{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;
  text-transform:uppercase;color:#5C6B7C}
.gx-st__field input{appearance:none;border:1px solid rgba(226,238,250,.16);background:#0F141A;color:#E9EFF6;
  font-family:inherit;font-size:11.5px;padding:8px 10px;border-radius:2px;transition:border-color .2s}
.gx-st__field input:focus{outline:none;border-color:rgba(53,224,208,.7);background:#121820}
.gx-st__field input.is-bad{border-color:rgba(255,123,168,.7)}
.gx-st__plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.gx-st__plan{appearance:none;display:flex;flex-direction:column;gap:3px;padding:11px 8px;border:1px solid rgba(226,238,250,.14);
  background:#0F141A;color:#E9EFF6;border-radius:3px;cursor:pointer;text-align:left;transition:border-color .2s,background .2s}
.gx-st__plan:hover{border-color:rgba(53,224,208,.45)}
.gx-st__plan b{font-size:11px;font-weight:500}
.gx-st__plan em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;color:#5C6B7C}
.gx-st__plan.is-on{border-color:#35E0D0;background:rgba(53,224,208,.1)}
.gx-st__plan.is-on em{color:#8FF3E9}
.gx-st__review{margin:0;display:grid;gap:1px;background:rgba(226,238,250,.07);border:1px solid rgba(226,238,250,.07)}
.gx-st__review div{display:flex;justify-content:space-between;gap:10px;background:#0F141A;padding:8px 10px}
.gx-st__review dt{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;
  text-transform:uppercase;color:#5C6B7C}
.gx-st__review dd{margin:0;font-size:10.5px;color:#C6D1DC;text-align:right;word-break:break-all}
.gx-st__error{margin:6px 0 0;font-size:10px;color:#FF9DBD}
.gx-st__error[hidden]{display:none}
.gx-st__foot{display:flex;align-items:center;gap:8px;padding:10px 14px 12px;border-top:1px solid rgba(226,238,250,.1)}
.gx-st__back,.gx-st__next{appearance:none;border:1px solid rgba(226,238,250,.18);background:transparent;color:#E9EFF6;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;text-transform:uppercase;
  padding:7px 11px;border-radius:2px;cursor:pointer;transition:border-color .2s,background .2s,opacity .2s}
.gx-st__back:disabled{opacity:.35;cursor:not-allowed}
.gx-st__back:not(:disabled):hover{border-color:rgba(226,238,250,.4)}
.gx-st__next{margin-left:auto;border-color:#35E0D0;background:#35E0D0;color:#04120F;font-weight:600}
.gx-st__next:hover{filter:brightness(1.08)}
.gx-st__next.is-done{background:transparent;color:#8FF3E9}
.gx-st__hint{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.06em;color:#5C6B7C}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0E12] text-[#E9EFF6]" data-stage>
  <div class="flex items-center justify-between border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">NEW WORKSPACE</span>
    <span class="font-mono text-[8px] tracking-[0.1em] text-[#35E0D0]" data-read>STEP 1 / 3</span>
  </div>
  <ol class="m-0 flex list-none items-center px-3.5 pb-2.5 pt-3" data-rail>
    <li class="gx-st__node is-on relative flex flex-1 items-center gap-1.5" data-node><i class="relative z-[1] grid h-[17px] w-[17px] shrink-0 place-items-center rounded-full border border-[#35E0D0] bg-[#35E0D0] font-mono text-[7.5px] not-italic text-[#0B0E12]">1</i><span class="relative z-[1] bg-[#0B0E12] pr-1.5 text-[9px] text-[#E9EFF6]">Account</span></li>
    <li class="gx-st__node relative flex flex-1 items-center gap-1.5" data-node><i class="relative z-[1] grid h-[17px] w-[17px] shrink-0 place-items-center rounded-full border border-[rgba(226,238,250,0.2)] bg-[#0B0E12] font-mono text-[7.5px] not-italic text-[#8593A3]">2</i><span class="relative z-[1] bg-[#0B0E12] pr-1.5 text-[9px] text-[#5C6B7C]">Plan</span></li>
    <li class="gx-st__node relative flex flex-1 items-center gap-1.5" data-node><i class="relative z-[1] grid h-[17px] w-[17px] shrink-0 place-items-center rounded-full border border-[rgba(226,238,250,0.2)] bg-[#0B0E12] font-mono text-[7.5px] not-italic text-[#8593A3]">3</i><span class="relative z-[1] bg-[#0B0E12] pr-1.5 text-[9px] text-[#5C6B7C]">Review</span></li>
  </ol>
  <div class="min-h-0 flex-1 overflow-auto px-3.5 py-2.5">
    <section class="flex flex-col gap-2.5" data-step="0">
      <label class="flex flex-col gap-1"><span class="font-mono text-[7.5px] uppercase tracking-[0.12em] text-[#5C6B7C]">Your name</span><input class="rounded-sm border border-[rgba(226,238,250,0.16)] bg-[#0F141A] px-2.5 py-2 text-[11.5px] text-[#E9EFF6] focus:border-[rgba(53,224,208,0.7)] focus:outline-none" type="text" data-field="name" placeholder="Mara Voss" autocomplete="off" /></label>
      <label class="flex flex-col gap-1"><span class="font-mono text-[7.5px] uppercase tracking-[0.12em] text-[#5C6B7C]">Work email</span><input class="rounded-sm border border-[rgba(226,238,250,0.16)] bg-[#0F141A] px-2.5 py-2 text-[11.5px] text-[#E9EFF6] focus:border-[rgba(53,224,208,0.7)] focus:outline-none" type="email" data-field="email" placeholder="mara@studio.co" autocomplete="off" /></label>
    </section>
    <section class="flex-col gap-2.5" data-step="1" hidden>
      <div class="grid grid-cols-3 gap-1.5">
        <button class="gx-st__plan flex flex-col gap-1 rounded-sm border border-[rgba(226,238,250,0.14)] bg-[#0F141A] px-2 py-3 text-left" type="button" data-plan="Solo"><b class="text-[11px] font-medium">Solo</b><em class="font-mono text-[7.5px] not-italic text-[#5C6B7C]">$9 · one seat</em></button>
        <button class="gx-st__plan flex flex-col gap-1 rounded-sm border border-[rgba(226,238,250,0.14)] bg-[#0F141A] px-2 py-3 text-left" type="button" data-plan="Studio"><b class="text-[11px] font-medium">Studio</b><em class="font-mono text-[7.5px] not-italic text-[#5C6B7C]">$18 · five seats</em></button>
        <button class="gx-st__plan flex flex-col gap-1 rounded-sm border border-[rgba(226,238,250,0.14)] bg-[#0F141A] px-2 py-3 text-left" type="button" data-plan="Agency"><b class="text-[11px] font-medium">Agency</b><em class="font-mono text-[7.5px] not-italic text-[#5C6B7C]">$44 · unlimited</em></button>
      </div>
    </section>
    <section class="flex-col gap-2.5" data-step="2" hidden>
      <dl class="m-0 grid gap-px border border-[rgba(226,238,250,0.07)] bg-[rgba(226,238,250,0.07)]">
        <div class="flex justify-between gap-2.5 bg-[#0F141A] px-2.5 py-2"><dt class="font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#5C6B7C]">Name</dt><dd class="m-0 break-all text-right text-[10.5px] text-[#C6D1DC]" data-review="name">—</dd></div>
        <div class="flex justify-between gap-2.5 bg-[#0F141A] px-2.5 py-2"><dt class="font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#5C6B7C]">Email</dt><dd class="m-0 break-all text-right text-[10.5px] text-[#C6D1DC]" data-review="email">—</dd></div>
        <div class="flex justify-between gap-2.5 bg-[#0F141A] px-2.5 py-2"><dt class="font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#5C6B7C]">Plan</dt><dd class="m-0 break-all text-right text-[10.5px] text-[#C6D1DC]" data-review="plan">—</dd></div>
      </dl>
    </section>
    <p class="mt-1.5 text-[10px] text-[#FF9DBD]" data-error role="alert" hidden></p>
  </div>
  <div class="flex items-center gap-2 border-t border-[rgba(226,238,250,0.1)] px-3.5 pb-3 pt-2.5">
    <button class="rounded-sm border border-[rgba(226,238,250,0.18)] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] disabled:opacity-35" type="button" data-back disabled>Back</button>
    <span class="font-mono text-[7.5px] tracking-[0.06em] text-[#5C6B7C]" data-hint>Both fields are required</span>
    <button class="ml-auto rounded-sm border border-[#35E0D0] bg-[#35E0D0] px-2.5 py-1.5 font-mono text-[8px] font-semibold uppercase tracking-[0.1em] text-[#04120F] hover:brightness-110" type="button" data-next>Next</button>
  </div>
</div>
`;

const twCss = `
div[data-gx="stepper"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-st__node:not(:last-child):after{content:"";position:absolute;left:22px;right:6px;top:50%;height:1px;background:rgba(226,238,250,0.14);transform:translateY(-50%)}
.gx-st__node.is-on i{border-color:#35E0D0;color:#0B0E12;background:#35E0D0}
.gx-st__node.is-on span{color:#E9EFF6}
.gx-st__node.is-done i{border-color:rgba(53,224,208,0.5);color:#35E0D0;background:transparent}
.gx-st__step[hidden]{display:none}
.gx-st__step{display:flex}
.gx-st__plan.is-on{border-color:#35E0D0;background:rgba(53,224,208,0.1)}
.gx-st__plan.is-on em{color:#8FF3E9}
.gx-st__next.is-done{background:transparent;color:#8FF3E9}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const read = root.querySelector('[data-read]');
  const steps = Array.from(root.querySelectorAll('[data-step]'));
  const nodes = Array.from(root.querySelectorAll('[data-node]'));
  const next = root.querySelector('[data-next]');
  const back = root.querySelector('[data-back]');
  const error = root.querySelector('[data-error]');
  const hint = root.querySelector('[data-hint]');
  const ac = new AbortController();
  const signal = ac.signal;

  const state = { step: 0, name: '', email: '', plan: '', done: false };
  const nameInput = root.querySelector('[data-field="name"]');
  const emailInput = root.querySelector('[data-field="email"]');

  function showError(message, field) {
    error.textContent = message;
    error.hidden = false;
    if (field) {
      field.classList.add('is-bad');
      field.focus();
    }
  }

  function clearError() {
    error.hidden = true;
    nameInput.classList.remove('is-bad');
    emailInput.classList.remove('is-bad');
  }

  function paint() {
    steps.forEach((step, index) => { step.hidden = index !== state.step; });
    nodes.forEach((node, index) => {
      node.classList.toggle('is-on', index === state.step);
      node.classList.toggle('is-done', index < state.step || state.done);
    });
    back.disabled = state.step === 0 || state.done;
    read.textContent = state.done ? 'COMPLETE' : 'STEP ' + (state.step + 1) + ' / 3';
    stage.dataset.step = String(state.step + 1);
    stage.dataset.state = state.done ? 'complete' : 'editing';
    next.textContent = state.step === 2 ? 'Create workspace' : 'Next';
    next.classList.toggle('is-done', state.done);
    hint.textContent = state.done
      ? 'Everything is saved'
      : state.step === 0 ? 'Both fields are required' : state.step === 1 ? 'Pick one plan' : 'Check it over';
  }

  function validate() {
    if (state.step === 0) {
      state.name = nameInput.value.trim();
      state.email = emailInput.value.trim();
      if (!state.name) { showError('Add a name before moving on.', nameInput); return false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.email)) {
        showError('That email is missing an @ or a domain.', emailInput);
        return false;
      }
      return true;
    }
    if (state.step === 1) {
      if (!state.plan) { showError('Choose one of the three plans.', null); return false; }
      return true;
    }
    return true;
  }

  nameInput.addEventListener('input', () => { clearError(); }, { signal });
  emailInput.addEventListener('input', () => { clearError(); }, { signal });

  root.querySelectorAll('[data-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.plan = btn.dataset.plan;
      root.querySelectorAll('[data-plan]').forEach((other) => other.classList.toggle('is-on', other === btn));
      clearError();
    }, { signal });
  });

  next.addEventListener('click', () => {
    if (state.done) return;
    if (!validate()) return;
    clearError();
    if (state.step < 2) {
      state.step += 1;
      if (state.step === 2) {
        root.querySelector('[data-review="name"]').textContent = state.name;
        root.querySelector('[data-review="email"]').textContent = state.email;
        root.querySelector('[data-review="plan"]').textContent = state.plan;
      }
      paint();
      return;
    }
    state.done = true;
    paint();
    read.textContent = 'COMPLETE · ' + state.plan.toUpperCase();
  }, { signal });

  back.addEventListener('click', () => {
    if (state.step === 0) return;
    state.step -= 1;
    clearError();
    paint();
  }, { signal });

  nameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') next.click();
  }, { signal });
  emailInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') next.click();
  }, { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-st',
  componentName: 'Stepper'
});

export const mount = component.mount;
export const code = component.code;
export default component;

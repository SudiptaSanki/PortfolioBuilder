import { define } from '../_kit.js';

/* 22 — Team registration stepper
   Three steps with validation, a roster counter, a review, and a
   registration code at the end. Errors appear inline, never in a modal. */

export const meta = {
  slug: 'team-registration-stepper',
  name: 'Team registration stepper',
  group: 'Interactive & Showtime',
  blurb: 'A three-step festival team registration: validated fields, a roster counter, a review step and a generated entry code.',
  hint: 'fill the form, try Next with an empty field'
};

const html = `
<div class="fx-rs">
  <div class="fx-rs__head">
    <p class="fx-rs__kicker">TEAM ENTRY · GROUP EVENT</p>
    <p class="fx-rs__step" data-step-label>STEP 1 / 3</p>
  </div>

  <ol class="fx-rs__rail" aria-hidden="true">
    <li class="is-on" data-dot="0"><i>1</i><span>Team</span></li>
    <li data-dot="1"><i>2</i><span>Roster</span></li>
    <li data-dot="2"><i>3</i><span>Review</span></li>
  </ol>

  <div class="fx-rs__panel" data-panel>
    <div class="fx-rs__pane is-on" data-pane="0">
      <label class="fx-rs__field">
        <span>TEAM NAME</span>
        <input type="text" data-team placeholder="e.g. Low Fog Collective" autocomplete="off" />
      </label>
      <label class="fx-rs__field">
        <span>COLLEGE</span>
        <input type="text" data-college placeholder="College or university" autocomplete="off" />
      </label>
      <p class="fx-rs__error" data-error0 role="alert"></p>
    </div>

    <div class="fx-rs__pane" data-pane="1">
      <div class="fx-rs__field">
        <span>MEMBERS</span>
        <div class="fx-rs__counter">
          <button type="button" data-minus aria-label="Remove a member">−</button>
          <b data-count>3</b>
          <button type="button" data-plus aria-label="Add a member">+</button>
          <em>2–5 people</em>
        </div>
      </div>
      <label class="fx-rs__field">
        <span>CAPTAIN EMAIL</span>
        <input type="email" data-email placeholder="captain@college.edu" autocomplete="off" />
      </label>
      <p class="fx-rs__error" data-error1 role="alert"></p>
    </div>

    <div class="fx-rs__pane" data-pane="2">
      <p class="fx-rs__reviewTitle">Check the entry</p>
      <dl class="fx-rs__review">
        <div><dt>TEAM</dt><dd data-review-team>—</dd></div>
        <div><dt>COLLEGE</dt><dd data-review-college>—</dd></div>
        <div><dt>ROSTER</dt><dd data-review-count>—</dd></div>
        <div><dt>CAPTAIN</dt><dd data-review-email>—</dd></div>
      </dl>
      <p class="fx-rs__note">Entries close 14 Dec, 13:00. Withdrawals after the draw carry a penalty.</p>
    </div>

    <div class="fx-rs__pane fx-rs__pane--done" data-pane="done">
      <p class="fx-rs__doneKicker">ENTRY RECEIVED</p>
      <p class="fx-rs__doneTitle">You're in.</p>
      <p class="fx-rs__doneCopy">Bring the code and a physical college ID to the reps' desk.</p>
      <p class="fx-rs__code" data-code>N26-0000</p>
      <button class="fx-rs__reset" type="button" data-reset>Register another team</button>
    </div>
  </div>

  <div class="fx-rs__foot" data-foot>
    <button class="fx-rs__back" type="button" data-back disabled>Back</button>
    <button class="fx-rs__next" type="button" data-next>Continue</button>
  </div>
</div>
`;

const css = `
.fx-rs{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:13px 16px 12px}
.fx-rs *,.fx-rs *::before,.fx-rs *::after{box-sizing:border-box}
.fx-rs__head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:8px}
.fx-rs__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.2em;
  color:#EC4899}
.fx-rs__step{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;
  color:#8492A2}
.fx-rs__rail{list-style:none;display:flex;gap:0;margin:0 0 10px;padding:0;counter-reset:step}
.fx-rs__rail li{flex:1;display:flex;flex-direction:column;gap:4px;position:relative;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.12em;color:#5B6878}
.fx-rs__rail li::before{content:'';position:absolute;left:0;right:0;top:6px;height:1px;background:rgba(233,239,246,.16)}
.fx-rs__rail li:last-child::before{right:50%}
.fx-rs__rail i{width:13px;height:13px;border-radius:50%;border:1px solid rgba(233,239,246,.3);
  display:grid;place-items:center;font-style:normal;font-size:5.5px;background:#0D1117;position:relative;z-index:1;
  transition:background .2s,border-color .2s,color .2s}
.fx-rs__rail li.is-on{color:#C8FF00}
.fx-rs__rail li.is-on i{background:#C8FF00;border-color:#C8FF00;color:#0D1117}
.fx-rs__rail li.is-done i{background:#E9EFF6;border-color:#E9EFF6;color:#0D1117}
.fx-rs__rail li.is-done{color:#8492A2}
.fx-rs__panel{flex:1;min-height:0;position:relative;overflow:hidden}
.fx-rs__pane{position:absolute;inset:0;display:none;flex-direction:column;gap:8px;overflow:auto;
  scrollbar-width:none}
.fx-rs__pane::-webkit-scrollbar{display:none}
.fx-rs__pane.is-on{display:flex;animation:fx-rs-in .3s cubic-bezier(.2,.7,.2,1)}
@keyframes fx-rs-in{0%{opacity:0;transform:translateX(8px)}100%{opacity:1;transform:none}}
.fx-rs__field{display:flex;flex-direction:column;gap:4px}
.fx-rs__field > span{font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.18em;
  color:#8492A2}
.fx-rs__field input{appearance:none;width:100%;background:#141B24;border:1px solid rgba(233,239,246,.18);
  border-radius:4px;padding:8px 9px;color:#E9EFF6;font-family:inherit;font-size:11px;outline:none;
  transition:border-color .2s,box-shadow .2s}
.fx-rs__field input::placeholder{color:#5B6878}
.fx-rs__field input:focus{border-color:#C8FF00;box-shadow:0 0 0 2px rgba(200,255,0,.14)}
.fx-rs__field input.is-bad{border-color:#EC4899}
.fx-rs__counter{display:flex;align-items:center;gap:0;background:#141B24;
  border:1px solid rgba(233,239,246,.18);border-radius:4px;width:max-content;overflow:hidden}
.fx-rs__counter button{appearance:none;border:0;background:transparent;color:#C7D3E0;width:30px;height:30px;
  cursor:pointer;font-size:13px;line-height:1;transition:background .2s,color .2s}
.fx-rs__counter button:hover{background:#1B2430;color:#C8FF00}
.fx-rs__counter button:focus-visible{outline:2px solid #C8FF00;outline-offset:-2px}
.fx-rs__counter b{min-width:26px;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:11px;color:#C8FF00}
.fx-rs__counter em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;
  letter-spacing:.1em;color:#5B6878;padding-right:9px}
.fx-rs__error{margin:0;min-height:12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;
  letter-spacing:.06em;color:#EC4899}
.fx-rs__reviewTitle{margin:0 0 2px;font-size:12px;font-weight:500;letter-spacing:-.02em}
.fx-rs__review{margin:0;display:flex;flex-direction:column;gap:0}
.fx-rs__review div{display:flex;justify-content:space-between;gap:10px;padding:5px 0;
  border-bottom:1px solid rgba(233,239,246,.09)}
.fx-rs__review dt{font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.14em;
  color:#5B6878}
.fx-rs__review dd{margin:0;font-size:9.5px;color:#E9EFF6;text-align:right;max-width:66%;overflow:hidden;
  text-overflow:ellipsis;white-space:nowrap}
.fx-rs__note{margin:6px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;line-height:1.6;
  letter-spacing:.04em;color:#5B6878}
.fx-rs__pane--done{align-items:flex-start;justify-content:center;gap:4px}
.fx-rs__doneKicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;
  letter-spacing:.2em;color:#C8FF00}
.fx-rs__doneTitle{margin:2px 0 4px;font-size:24px;letter-spacing:-.04em;font-weight:500}
.fx-rs__doneCopy{margin:0;font-size:9.5px;line-height:1.5;color:#8492A2;max-width:250px}
.fx-rs__code{margin:8px 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:17px;
  letter-spacing:.16em;color:#E9EFF6;border:1px dashed rgba(236,72,153,.6);border-radius:3px;padding:6px 10px;
  background:rgba(236,72,153,.08)}
.fx-rs__reset{appearance:none;cursor:pointer;border:1px solid rgba(233,239,246,.24);background:transparent;
  color:#C7D3E0;border-radius:999px;padding:6px 11px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.1em;transition:border-color .2s,color .2s}
.fx-rs__reset:hover{border-color:#C8FF00;color:#C8FF00}
.fx-rs__reset:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-rs__foot{display:flex;justify-content:space-between;gap:8px;margin-top:8px}
.fx-rs__back,.fx-rs__next{appearance:none;cursor:pointer;border-radius:999px;padding:7px 14px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;transition:filter .2s,
  border-color .2s,color .2s,opacity .2s}
.fx-rs__back{border:1px solid rgba(233,239,246,.22);background:transparent;color:#C7D3E0}
.fx-rs__back:hover:not(:disabled){border-color:#E9EFF6;color:#E9EFF6}
.fx-rs__back:disabled{opacity:.35;cursor:not-allowed}
.fx-rs__next{border:1px solid #C8FF00;background:#C8FF00;color:#0D1117;font-weight:600;margin-left:auto}
.fx-rs__next:hover{filter:brightness(1.08)}
.fx-rs__next:focus-visible,.fx-rs__back:focus-visible{outline:2px solid #E9EFF6;outline-offset:3px}
.fx-rs__next.is-done{background:#EC4899;border-color:#EC4899;color:#20060F}
@media (prefers-reduced-motion:reduce){
  .fx-rs__pane.is-on{animation:none}
  .fx-rs__rail i,.fx-rs__field input,.fx-rs__back,.fx-rs__next{transition:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#0D1117] px-4 pb-3 pt-3.5 text-[#E9EFF6] font-sans">
  <div class="mb-2 flex items-baseline justify-between">
    <p class="m-0 font-mono text-[6.5px] tracking-[0.2em] text-[#EC4899]">TEAM ENTRY · GROUP EVENT</p>
    <p class="m-0 font-mono text-[6.5px] tracking-[0.14em] text-[#8492A2]" data-step-label>STEP 1 / 3</p>
  </div>

  <ol class="fx-rs__rail m-0 mb-2.5 flex list-none p-0" aria-hidden="true">
    <li class="is-on flex flex-1 flex-col gap-1 font-mono text-[5.5px] tracking-[0.12em] text-[#C8FF00]" data-dot="0"><i class="grid h-[13px] w-[13px] place-items-center rounded-full border border-[#C8FF00] bg-[#C8FF00] text-[5.5px] not-italic text-[#0D1117]">1</i><span>Team</span></li>
    <li class="flex flex-1 flex-col gap-1 font-mono text-[5.5px] tracking-[0.12em] text-[#5B6878]" data-dot="1"><i class="grid h-[13px] w-[13px] place-items-center rounded-full border border-[rgba(233,239,246,0.3)] bg-[#0D1117] text-[5.5px] not-italic">2</i><span>Roster</span></li>
    <li class="flex flex-1 flex-col gap-1 font-mono text-[5.5px] tracking-[0.12em] text-[#5B6878]" data-dot="2"><i class="grid h-[13px] w-[13px] place-items-center rounded-full border border-[rgba(233,239,246,0.3)] bg-[#0D1117] text-[5.5px] not-italic">3</i><span>Review</span></li>
  </ol>

  <div class="relative min-h-0 flex-1 overflow-hidden" data-panel>
    <div class="fx-rs__pane is-on" data-pane="0">
      <label class="fx-rs__field flex flex-col gap-1"><span class="font-mono text-[5.5px] tracking-[0.18em] text-[#8492A2]">TEAM NAME</span><input class="fx-rs__input w-full appearance-none rounded border border-[rgba(233,239,246,0.18)] bg-[#141B24] px-[9px] py-2 text-[11px] text-[#E9EFF6] outline-none" type="text" data-team placeholder="e.g. Low Fog Collective" autocomplete="off" /></label>
      <label class="fx-rs__field mt-2 flex flex-col gap-1"><span class="font-mono text-[5.5px] tracking-[0.18em] text-[#8492A2]">COLLEGE</span><input class="fx-rs__input w-full appearance-none rounded border border-[rgba(233,239,246,0.18)] bg-[#141B24] px-[9px] py-2 text-[11px] text-[#E9EFF6] outline-none" type="text" data-college placeholder="College or university" autocomplete="off" /></label>
      <p class="mb-0 mt-2 min-h-[12px] font-mono text-[6px] tracking-[0.06em] text-[#EC4899]" data-error0 role="alert"></p>
    </div>

    <div class="fx-rs__pane" data-pane="1">
      <div class="fx-rs__field flex flex-col gap-1"><span class="font-mono text-[5.5px] tracking-[0.18em] text-[#8492A2]">MEMBERS</span>
        <div class="fx-rs__counter flex w-max items-center overflow-hidden rounded border border-[rgba(233,239,246,0.18)] bg-[#141B24]">
          <button class="h-[30px] w-[30px] cursor-pointer appearance-none border-0 bg-transparent text-[13px] leading-none text-[#C7D3E0] hover:bg-[#1B2430] hover:text-[#C8FF00]" type="button" data-minus aria-label="Remove a member">−</button>
          <b class="min-w-[26px] text-center font-mono text-[11px] text-[#C8FF00]" data-count>3</b>
          <button class="h-[30px] w-[30px] cursor-pointer appearance-none border-0 bg-transparent text-[13px] leading-none text-[#C7D3E0] hover:bg-[#1B2430] hover:text-[#C8FF00]" type="button" data-plus aria-label="Add a member">+</button>
          <em class="pr-[9px] font-mono text-[5.5px] not-italic tracking-[0.1em] text-[#5B6878]">2–5 people</em>
        </div>
      </div>
      <label class="fx-rs__field mt-2 flex flex-col gap-1"><span class="font-mono text-[5.5px] tracking-[0.18em] text-[#8492A2]">CAPTAIN EMAIL</span><input class="fx-rs__input w-full appearance-none rounded border border-[rgba(233,239,246,0.18)] bg-[#141B24] px-[9px] py-2 text-[11px] text-[#E9EFF6] outline-none" type="email" data-email placeholder="captain@college.edu" autocomplete="off" /></label>
      <p class="mb-0 mt-2 min-h-[12px] font-mono text-[6px] tracking-[0.06em] text-[#EC4899]" data-error1 role="alert"></p>
    </div>

    <div class="fx-rs__pane" data-pane="2">
      <p class="mb-0.5 mt-0 text-[12px] font-medium tracking-[-0.02em]">Check the entry</p>
      <dl class="m-0">
        <div class="flex justify-between gap-2.5 border-b border-[rgba(233,239,246,0.09)] py-[5px]"><dt class="font-mono text-[5.5px] tracking-[0.14em] text-[#5B6878]">TEAM</dt><dd class="m-0 max-w-[66%] truncate text-right text-[9.5px]" data-review-team>—</dd></div>
        <div class="flex justify-between gap-2.5 border-b border-[rgba(233,239,246,0.09)] py-[5px]"><dt class="font-mono text-[5.5px] tracking-[0.14em] text-[#5B6878]">COLLEGE</dt><dd class="m-0 max-w-[66%] truncate text-right text-[9.5px]" data-review-college>—</dd></div>
        <div class="flex justify-between gap-2.5 border-b border-[rgba(233,239,246,0.09)] py-[5px]"><dt class="font-mono text-[5.5px] tracking-[0.14em] text-[#5B6878]">ROSTER</dt><dd class="m-0 max-w-[66%] truncate text-right text-[9.5px]" data-review-count>—</dd></div>
        <div class="flex justify-between gap-2.5 border-b border-[rgba(233,239,246,0.09)] py-[5px]"><dt class="font-mono text-[5.5px] tracking-[0.14em] text-[#5B6878]">CAPTAIN</dt><dd class="m-0 max-w-[66%] truncate text-right text-[9.5px]" data-review-email>—</dd></div>
      </dl>
      <p class="mb-0 mt-1.5 font-mono text-[6px] leading-relaxed tracking-[0.04em] text-[#5B6878]">Entries close 14 Dec, 13:00. Withdrawals after the draw carry a penalty.</p>
    </div>

    <div class="fx-rs__pane fx-rs__pane--done" data-pane="done">
      <p class="m-0 font-mono text-[6px] tracking-[0.2em] text-[#C8FF00]">ENTRY RECEIVED</p>
      <p class="mb-1 mt-0.5 text-[24px] font-medium tracking-[-0.04em]">You're in.</p>
      <p class="m-0 max-w-[250px] text-[9.5px] leading-relaxed text-[#8492A2]">Bring the code and a physical college ID to the reps' desk.</p>
      <p class="mb-2 mt-2 rounded-sm border border-dashed border-[rgba(236,72,153,0.6)] bg-[rgba(236,72,153,0.08)] px-2.5 py-1.5 font-mono text-[17px] tracking-[0.16em]" data-code>N26-0000</p>
      <button class="fx-rs__reset cursor-pointer appearance-none rounded-full border border-[rgba(233,239,246,0.24)] bg-transparent px-[11px] py-1.5 font-mono text-[6.5px] tracking-[0.1em] text-[#C7D3E0] hover:border-[#C8FF00] hover:text-[#C8FF00]" type="button" data-reset>Register another team</button>
    </div>
  </div>

  <div class="mt-2 flex justify-between gap-2">
    <button class="cursor-pointer appearance-none rounded-full border border-[rgba(233,239,246,0.22)] bg-transparent px-3.5 py-[7px] font-mono text-[7.5px] tracking-[0.08em] text-[#C7D3E0] disabled:cursor-not-allowed disabled:opacity-35" type="button" data-back disabled>Back</button>
    <button class="ml-auto cursor-pointer appearance-none rounded-full border border-[#C8FF00] bg-[#C8FF00] px-3.5 py-[7px] font-mono text-[7.5px] font-semibold tracking-[0.08em] text-[#0D1117] hover:brightness-110" type="button" data-next>Continue</button>
  </div>
</div>
`;

const twCss = `
.fx-rs__rail li{position:relative}
.fx-rs__rail li::before{content:'';position:absolute;left:0;right:0;top:6px;height:1px;background:rgba(233,239,246,0.16)}
.fx-rs__rail li:last-child::before{right:50%}
.fx-rs__rail i{position:relative;z-index:1;transition:background .2s,border-color .2s,color .2s}
.fx-rs__rail li.is-done i{background:#E9EFF6;border-color:#E9EFF6;color:#0D1117}
.fx-rs__rail li.is-done{color:#8492A2}
.fx-rs__pane{position:absolute;inset:0;display:none;flex-direction:column;overflow:auto;scrollbar-width:none}
.fx-rs__pane.is-on{display:flex;animation:fx-rs-in .3s cubic-bezier(.2,.7,.2,1)}
.fx-rs__pane--done{justify-content:center;gap:4px}
@keyframes fx-rs-in{0%{opacity:0;transform:translateX(8px)}100%{opacity:1;transform:none}}
.fx-rs__input::placeholder{color:#5B6878}
.fx-rs__input:focus{border-color:#C8FF00;box-shadow:0 0 0 2px rgba(200,255,0,0.14)}
.fx-rs__input.is-bad{border-color:#EC4899}
.fx-rs__next.is-done{background:#EC4899;border-color:#EC4899;color:#20060F}
@media (prefers-reduced-motion:reduce){.fx-rs__pane.is-on{animation:none}.fx-rs__rail i{transition:none}}
`;

function setup(root) {
  const panes = Array.from(root.querySelectorAll('[data-pane]'));
  const dots = Array.from(root.querySelectorAll('[data-dot]'));
  const stepLabel = root.querySelector('[data-step-label]') || root.querySelector('[data-step-label]');
  const back = root.querySelector('[data-back]');
  const next = root.querySelector('[data-next]');
  const foot = root.querySelector('[data-foot]');
  const team = root.querySelector('[data-team]');
  const college = root.querySelector('[data-college]');
  const email = root.querySelector('[data-email]');
  const minus = root.querySelector('[data-minus]');
  const plus = root.querySelector('[data-plus]');
  const count = root.querySelector('[data-count]');
  const err0 = root.querySelector('[data-error0]');
  const err1 = root.querySelector('[data-error1]');
  const code = root.querySelector('[data-code]');
  const ac = new AbortController();
  const signal = ac.signal;
  let step = 0;
  let members = 3;

  function setStep(index) {
    step = index;
    panes.forEach((pane, i) => pane.classList.toggle('is-on', i === index));
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-on', i === index);
      dot.classList.toggle('is-done', i < index);
    });
    stepLabel.textContent = 'STEP ' + (index + 1) + ' / 3';
    back.disabled = index === 0;
    next.textContent = index === 2 ? 'Submit entry' : 'Continue';
    next.classList.toggle('is-done', index === 2);
  }

  function validate(index) {
    if (index === 0) {
      const bad = !team.value.trim() || team.value.trim().length < 3 || !college.value.trim();
      err0.textContent = bad ? 'Team name (3+ letters) and college are required.' : '';
      team.classList.toggle('is-bad', !team.value.trim() || team.value.trim().length < 3);
      college.classList.toggle('is-bad', !college.value.trim());
      return !bad;
    }
    if (index === 1) {
      const okEmail = /.+@.+[.].+/.test(email.value.trim());
      const bad = !okEmail || members < 2 || members > 5;
      err1.textContent = bad ? 'A captain email and a roster of 2–5 are required.' : '';
      email.classList.toggle('is-bad', !okEmail);
      return !bad;
    }
    return true;
  }

  function review() {
    root.querySelector('[data-review-team]').textContent = team.value.trim() || '—';
    root.querySelector('[data-review-college]').textContent = college.value.trim() || '—';
    root.querySelector('[data-review-count]').textContent = members + ' members';
    root.querySelector('[data-review-email]').textContent = email.value.trim() || '—';
  }

  minus.addEventListener('click', () => {
    members = Math.max(2, members - 1);
    count.textContent = String(members);
  }, { signal });

  plus.addEventListener('click', () => {
    members = Math.min(5, members + 1);
    count.textContent = String(members);
  }, { signal });

  back.addEventListener('click', () => {
    if (step > 0) setStep(step - 1);
  }, { signal });

  next.addEventListener('click', () => {
    if (!validate(step === 1 ? 1 : step)) return;
    if (step < 2) {
      if (step === 0) validate(0);
      if (step === 1) review();
      setStep(step + 1);
      if (step === 2) review();
      return;
    }
    const stamp = Math.floor(1000 + Math.random() * 8999);
    code.textContent = 'N26-' + stamp;
    panes.forEach((pane) => pane.classList.remove('is-on'));
    panes[3].classList.add('is-on');
    dots.forEach((dot) => {
      dot.classList.remove('is-on');
      dot.classList.add('is-done');
    });
    stepLabel.textContent = 'ENTRY LOCKED';
    back.disabled = true;
    next.textContent = 'Entry sent';
    next.disabled = true;
    next.classList.add('is-done');
    if (foot) foot.dataset.state = 'done';
  }, { signal });

  root.querySelector('[data-reset]').addEventListener('click', () => {
    team.value = '';
    college.value = '';
    email.value = '';
    members = 3;
    count.textContent = '3';
    err0.textContent = '';
    err1.textContent = '';
    next.disabled = false;
    panes.forEach((pane) => pane.classList.remove('is-on'));
    setStep(0);
  }, { signal });

  root.querySelectorAll('input').forEach((input) => {
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        next.click();
      }
    }, { signal });
  });

  setStep(0);

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-rs',
  componentName: 'TeamRegistrationStepper'
});

export const mount = component.mount;
export const code = component.code;
export default component;

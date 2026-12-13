import { define } from '../_kit.js';

/* 27 — Party RSVP seat picker
   A small floor plan of twelve seats around a window stage. Tap seats to hold
   them, the count updates live, and RSVP locks the party in. */

export const meta = {
  slug: 'party-rsvp-seat-picker',
  name: 'Party RSVP seat picker',
  group: 'Seasonal Commerce & RSVP Micro-UI',
  blurb: 'Twelve seats around a window stage. Tap to hold a seat and the free count answers back; one RSVP confirms the party and locks the plan.',
  hint: 'pick your seats'
};

const html = `
<div class="wf-psp__head">
  <span class="wf-psp__brand">TABLE 04 / WINDOW</span>
  <span class="wf-psp__read" data-read>SEATS 00 · 12 FREE</span>
</div>
<div class="wf-psp__stage">STAGE · WINDOW LIGHT</div>
<div class="wf-psp__plan" role="group" aria-label="Choose seats">
  <button type="button" class="wf-psp__seat" data-seat="A1" aria-pressed="false"><b>A1</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="A2" aria-pressed="false"><b>A2</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="A3" aria-pressed="false"><b>A3</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="A4" aria-pressed="false"><b>A4</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="B1" aria-pressed="false"><b>B1</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="B2" aria-pressed="false"><b>B2</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="B3" aria-pressed="false"><b>B3</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="B4" aria-pressed="false"><b>B4</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="C1" aria-pressed="false"><b>C1</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="C2" aria-pressed="false"><b>C2</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="C3" aria-pressed="false"><b>C3</b><i>free</i></button>
  <button type="button" class="wf-psp__seat" data-seat="C4" aria-pressed="false"><b>C4</b><i>free</i></button>
</div>
<div class="wf-psp__foot">
  <button type="button" class="wf-psp__btn" data-rsvp>RSVP · 0 SEATS</button>
  <span class="wf-psp__note">HELD FOR 48 HOURS</span>
</div>
`;

const css = `
.wf-psp{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F3EEE3;
  background:radial-gradient(120% 110% at 50% -10%,#1A181C 0%,#100F12 50%,#070708 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:13px 16px 12px}
.wf-psp *,.wf-psp *::before,.wf-psp *::after{box-sizing:border-box}
.wf-psp__head{display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding-bottom:9px;border-bottom:1px solid rgba(228,194,123,.16)}
.wf-psp__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;color:#B79A60}
.wf-psp__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#CFC9BA;
  font-variant-numeric:tabular-nums}
.wf-psp__stage{position:relative;margin:9px 0 10px;padding:6px 0;text-align:center;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.3em;color:#8E856F;
  border-top:1px solid rgba(228,194,123,.22);border-bottom:1px solid rgba(228,194,123,.22);
  background:linear-gradient(180deg,rgba(228,194,123,.06),transparent)}
.wf-psp__stage::before,.wf-psp__stage::after{content:'';position:absolute;top:-4px;width:1px;height:4px;background:rgba(228,194,123,.35)}
.wf-psp__stage::before{left:0}.wf-psp__stage::after{right:0}
.wf-psp__plan{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;flex:1;min-height:0;align-content:center;
  position:relative}
.wf-psp__plan::before{content:'';position:absolute;left:50%;top:6%;bottom:6%;width:1px;
  background:repeating-linear-gradient(180deg,rgba(220,214,198,.18) 0 3px,transparent 3px 8px)}
.wf-psp__seat{appearance:none;cursor:pointer;border:1px solid rgba(220,214,198,.16);background:rgba(16,16,18,.5);
  min-height:38px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
  transition:border-color .22s,background .22s,transform .18s}
.wf-psp__seat b{font-weight:400;font-size:9.5px;letter-spacing:.08em;color:#DCD6C6;
  font-family:'Commit Mono',ui-monospace,monospace}
.wf-psp__seat i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;
  letter-spacing:.12em;color:#6E6A5E}
.wf-psp__seat:hover{border-color:rgba(228,194,123,.36)}
.wf-psp__seat:focus-visible{outline:1px solid #E4C27B;outline-offset:1px}
.wf-psp__seat[aria-pressed="true"]{border-color:rgba(228,194,123,.75);background:rgba(228,194,123,.12);transform:translateY(-1px)}
.wf-psp__seat[aria-pressed="true"] b{color:#F7E6BB}
.wf-psp__seat[aria-pressed="true"] i{color:#D8BE84}
.wf-psp__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:10px}
.wf-psp__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 12px;border:1px solid rgba(228,194,123,.42);
  background:rgba(14,12,10,.6);color:#F0DCA4;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.13em;text-transform:uppercase;transition:background .25s,color .25s,border-color .25s}
.wf-psp__btn:hover{background:#E4C27B;color:#171307}
.wf-psp__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-psp__btn:disabled{cursor:default;border-color:rgba(159,216,180,.4);background:rgba(159,216,180,.1);color:#B7E7C6}
.wf-psp__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.13em;color:#6E6A5E}
.wf-psp.is-confirmed .wf-psp__seat[aria-pressed="true"]{border-color:rgba(159,216,180,.7);background:rgba(159,216,180,.12)}
.wf-psp.is-confirmed .wf-psp__seat[aria-pressed="true"] b{color:#C6F0D4}
.wf-psp.is-confirmed .wf-psp__stage{color:#B7E7C6;border-color:rgba(159,216,180,.3)}
@media (max-width:480px){.wf-psp{padding:11px 12px 10px}.wf-psp__seat{min-height:34px}
  .wf-psp__note{display:none}}
`;

const twHtml = `
<div class="wf-psp relative flex h-full min-h-[300px] w-full flex-col overflow-hidden bg-[#08080A] px-3 pb-3 pt-3 font-sans text-[#F3EEE3] sm:px-4">
  <div class="flex items-center justify-between gap-2.5 border-b border-[rgba(228,194,123,0.16)] pb-2">
    <span class="font-mono text-[7.5px] tracking-[0.18em] text-[#B79A60]">TABLE 04 / WINDOW</span>
    <span class="font-mono text-[7.5px] tabular-nums tracking-[0.12em] text-[#CFC9BA]" data-read>SEATS 00 · 12 FREE</span>
  </div>
  <div class="my-2.5 border-y border-[rgba(228,194,123,0.22)] bg-[linear-gradient(180deg,rgba(228,194,123,0.06),transparent)] py-1.5 text-center font-mono text-[6px] tracking-[0.3em] text-[#8E856F]">STAGE · WINDOW LIGHT</div>
  <div class="my-auto grid flex-1 grid-cols-4 content-center gap-1.5" role="group" aria-label="Choose seats">
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="A1" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">A1</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="A2" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">A2</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="A3" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">A3</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="A4" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">A4</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="B1" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">B1</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="B2" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">B2</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="B3" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">B3</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="B4" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">B4</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="C1" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">C1</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="C2" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">C2</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="C3" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">C3</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
    <button type="button" class="wf-psp__seat flex min-h-[34px] cursor-pointer flex-col items-center justify-center gap-0.5 border border-[rgba(220,214,198,0.16)] bg-[rgba(16,16,18,0.5)]" data-seat="C4" aria-pressed="false"><b class="font-mono text-[9.5px] font-normal tracking-[0.08em] text-[#DCD6C6]">C4</b><i class="font-mono text-[5.5px] not-italic tracking-[0.12em] text-[#6E6A5E]">free</i></button>
  </div>
  <div class="flex items-center justify-between gap-2.5 pt-2.5">
    <button type="button" class="min-h-[30px] cursor-pointer border border-[rgba(228,194,123,0.42)] bg-[rgba(14,12,10,0.6)] px-3 py-1.5 font-mono text-[7.5px] uppercase tracking-[0.13em] text-[#F0DCA4]" data-rsvp>RSVP · 0 SEATS</button>
    <span class="hidden font-mono text-[6.5px] tracking-[0.13em] text-[#6E6A5E] sm:inline">HELD FOR 48 HOURS</span>
  </div>
</div>
`;

const twCss = `
.wf-psp__seat{transition:border-color .22s,background .22s,transform .18s}
.wf-psp__seat:hover{border-color:rgba(228,194,123,0.36)}
.wf-psp__seat:focus-visible{outline:1px solid #E4C27B;outline-offset:1px}
.wf-psp__seat[aria-pressed="true"]{border-color:rgba(228,194,123,0.75);background:rgba(228,194,123,0.12);transform:translateY(-1px)}
.wf-psp__seat[aria-pressed="true"] b{color:#F7E6BB}
.wf-psp__seat[aria-pressed="true"] i{color:#D8BE84}
[data-rsvp]{transition:background .25s,color .25s,border-color .25s}
[data-rsvp]:hover{background:#E4C27B;color:#171307}
[data-rsvp]:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
[data-rsvp]:disabled{cursor:default;border-color:rgba(159,216,180,0.4);background:rgba(159,216,180,0.1);color:#B7E7C6}
.wf-psp.is-confirmed .wf-psp__seat[aria-pressed="true"]{border-color:rgba(159,216,180,0.7);background:rgba(159,216,180,0.12)}
.wf-psp.is-confirmed .wf-psp__seat[aria-pressed="true"] b{color:#C6F0D4}
`;

function setup(root) {
  const seats = Array.from(root.querySelectorAll('[data-seat]'));
  const read = root.querySelector('[data-read]');
  const rsvp = root.querySelector('[data-rsvp]');
  if (!seats.length) return () => {};
  const ac = new AbortController();
  let chosen = [];
  let confirmed = false;

  const paint = () => {
    chosen = seats.filter((seat) => seat.getAttribute('aria-pressed') === 'true').map((seat) => seat.dataset.seat);
    const free = seats.length - chosen.length;
    seats.forEach((seat) => {
      const label = seat.querySelector('i');
      if (label) label.textContent = seat.getAttribute('aria-pressed') === 'true' ? 'held' : 'free';
    });
    if (read) {
      read.textContent = confirmed
        ? 'RSVP · ' + String(chosen.length).padStart(2, '0') + ' SEATS'
        : 'SEATS ' + String(chosen.length).padStart(2, '0') + ' · ' + String(free).padStart(2, '0') + ' FREE';
    }
    if (rsvp) {
      rsvp.textContent = confirmed ? "RSVP'D · " + chosen.length + (chosen.length === 1 ? ' SEAT' : ' SEATS') : 'RSVP · ' + chosen.length + (chosen.length === 1 ? ' SEAT' : ' SEATS');
      rsvp.disabled = confirmed || chosen.length === 0;
    }
    root.dataset.seats = String(chosen.length);
  };

  seats.forEach((seat) => {
    seat.addEventListener('click', () => {
      if (confirmed) return;
      const next = seat.getAttribute('aria-pressed') !== 'true';
      if (next && chosen.length >= 6) return;
      seat.setAttribute('aria-pressed', next ? 'true' : 'false');
      paint();
    }, { signal: ac.signal });
  });

  if (rsvp) {
    rsvp.addEventListener('click', () => {
      if (!chosen.length || confirmed) return;
      confirmed = true;
      root.classList.add('is-confirmed');
      seats.forEach((seat) => { seat.disabled = true; });
      paint();
      if (rsvp) rsvp.textContent = "RSVP'D · " + chosen.length + (chosen.length === 1 ? ' SEAT' : ' SEATS');
    }, { signal: ac.signal });
  }

  paint();

  return () => {
    ac.abort();
    seats.forEach((seat) => {
      seat.setAttribute('aria-pressed', 'false');
      seat.disabled = false;
    });
    confirmed = false;
    chosen = [];
    root.classList.remove('is-confirmed');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-psp',
  componentName: 'PartyRsvpSeatPicker'
});

export const mount = component.mount;
export const code = component.code;
export default component;

/* Vespera NYE — the four-step pass flow. */

import { initPage, showToast, copyText } from './site.js';

initPage();

const form = document.querySelector('[data-form]');
if (form) {
  const panels = [...document.querySelectorAll('[data-panel]')];
  const dots = [...document.querySelectorAll('[data-step-dot]')];
  const bar = document.querySelector('[data-steps-bar]');
  const status = document.querySelector('[data-status]');
  const nextBtn = document.querySelector('[data-next]');
  const backBtn = document.querySelector('[data-back]');
  const pass = document.querySelector('[data-pass]');
  const roomErr = document.querySelector('[data-room-err]');
  const ageErr = document.querySelector('[data-age-err]');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const ageInput = document.querySelector('[data-age]');
  const partyVal = document.querySelector('[data-party-val]');
  const partyHint = document.querySelector('[data-party-hint]');

  const state = { step: 1, time: '20:00', room: null, min: 95, party: 2, confirmed: false };

  const statusCopy = {
    1: 'Step 1 of 4 · arrival',
    2: 'Step 2 of 4 · the room',
    3: 'Step 3 of 4 · guests',
    4: 'Step 4 of 4 · confirmation',
  };

  /* -------------------------------------------------------------- render */
  function setStep(n) {
    state.step = Math.min(4, Math.max(1, n));
    panels.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.panel) === state.step));
    dots.forEach((d) => {
      const i = Number(d.dataset.stepDot);
      d.classList.toggle('is-current', i === state.step);
      d.classList.toggle('is-done', i < state.step);
    });
    bar.style.width = `${state.step * 25}%`;
    status.textContent = statusCopy[state.step];
    backBtn.hidden = state.step === 1;
    nextBtn.hidden = state.step === 4;
    nextBtn.firstChild.textContent = state.step === 3 ? 'Review the pass ' : 'Continue ';
    if (state.step === 4) paintReview();
    requestAnimationFrame(() => {
      const y = form.getBoundingClientRect().top + scrollY - 120;
      if (scrollY > y + 40 || state.step > 1) scrollTo({ top: y, behavior: 'smooth' });
    });
  }

  function money(n) { return `€${n}`; }

  function paintPass() {
    document.querySelector('[data-pass-time]').textContent = state.time;
    document.querySelector('[data-pass-room]').textContent = state.room || 'Not chosen';
    document.querySelector('[data-pass-party]').textContent = String(state.party);
    document.querySelector('[data-review-time]').textContent = state.time;
    document.querySelector('[data-review-room]').textContent = state.room || 'Not chosen';
    document.querySelector('[data-review-party]').textContent = String(state.party);
    document.querySelector('[data-review-name]').textContent = nameInput.value.trim() || '—';
    document.querySelector('[data-review-email]').textContent = emailInput.value.trim() || '—';
    document.querySelector('[data-review-spend]').textContent = money(state.party * state.min);
    partyHint.textContent = `${state.party} ${state.party === 1 ? 'seat' : 'seats'}, ${money(state.party * state.min)} minimum spend.`;
  }

  function paintReview() { paintPass(); }

  /* --------------------------------------------------------------- times */
  document.querySelectorAll('[data-time]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state.time = input.value;
      paintPass();
    });
  });

  /* ------------------------------------------------------------- party */
  const partyUp = document.querySelector('[data-party-up]');
  const partyDown = document.querySelector('[data-party-down]');
  function setParty(n) {
    state.party = Math.min(8, Math.max(1, n));
    partyVal.textContent = String(state.party);
    partyUp.disabled = state.party >= 8;
    partyDown.disabled = state.party <= 1;
    paintPass();
  }
  partyUp.addEventListener('click', () => setParty(state.party + 1));
  partyDown.addEventListener('click', () => setParty(state.party - 1));

  /* --------------------------------------------------------------- rooms */
  const track = document.querySelector('[data-carousel-track]');
  const viewport = document.querySelector('[data-carousel-viewport]');
  const dotsWrap = document.querySelector('[data-carousel-dots]');
  const rooms = [...document.querySelectorAll('.room')];
  const roomBtns = rooms.map((r) => r.querySelector('[data-room-btn]'));

  rooms.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Go to room ${i + 1}`);
    b.addEventListener('click', () => {
      const target = rooms[i];
      viewport.scrollTo({ left: target.offsetLeft - viewport.offsetLeft - 4, behavior: 'smooth' });
    });
    dotsWrap.append(b);
  });
  const dotBtns = [...dotsWrap.children];

  function nearestRoom() {
    const x = viewport.scrollLeft + 20;
    let best = 0;
    let dist = Infinity;
    rooms.forEach((r, i) => {
      const d = Math.abs(r.offsetLeft - viewport.offsetLeft - viewport.scrollLeft);
      if (d < dist) { dist = d; best = i; }
    });
    return { best, dist };
  }
  function syncDots() {
    const { best } = nearestRoom();
    dotBtns.forEach((d, i) => d.setAttribute('aria-current', String(i === best)));
  }
  viewport.addEventListener('scroll', syncDots, { passive: true });
  syncDots();

  function stepCarousel(dir) {
    const { best } = nearestRoom();
    const target = rooms[Math.min(rooms.length - 1, Math.max(0, best + dir))];
    viewport.scrollTo({ left: target.offsetLeft - viewport.offsetLeft - 4, behavior: 'smooth' });
  }
  document.querySelector('[data-car-prev]').addEventListener('click', () => stepCarousel(-1));
  document.querySelector('[data-car-next]').addEventListener('click', () => stepCarousel(1));
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); stepCarousel(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepCarousel(-1); }
  });

  roomBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      roomBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      state.room = rooms[i].dataset.room;
      state.min = Number(rooms[i].dataset.min || 95);
      roomErr.hidden = true;
      paintPass();
      showToast(`${state.room} held in your draft.`, { tone: 'ok', time: 2600 });
    });
  });

  /* ---------------------------------------------------------- validation */
  function errNode(key) { return document.querySelector(`[data-err="${key}"]`); }
  function setErr(input, key, msg) {
    const node = errNode(key);
    if (node) node.textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  function validate(step) {
    if (step === 2 && !state.room) {
      roomErr.hidden = false;
      roomErr.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return false;
    }
    if (step === 3) {
      let ok = true;
      const name = nameInput.value.trim();
      if (name.length < 2) { setErr(nameInput, 'name', 'Please put a name on the pass.'); ok = false; }
      else setErr(nameInput, 'name', '');
      const email = emailInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setErr(emailInput, 'email', 'That email does not look complete.'); ok = false; }
      else setErr(emailInput, 'email', '');
      if (!ageInput.checked) {
        ageErr.textContent = 'Everyone at the table needs to be over 21.';
        ageErr.hidden = false;
        ok = false;
      } else {
        ageErr.hidden = true;
      }
      if (!ok) {
        const first = form.querySelector('[aria-invalid="true"]') || (ageErr.hidden ? null : ageInput);
        first?.focus({ preventScroll: false });
      }
      return ok;
    }
    return true;
  }

  [nameInput, emailInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input === nameInput) setErr(nameInput, 'name', '');
      if (input === emailInput) setErr(emailInput, 'email', '');
      paintPass();
    });
  });
  ageInput.addEventListener('change', () => { if (ageInput.checked) ageErr.hidden = true; });

  /* --------------------------------------------------------------- steps */
  nextBtn.addEventListener('click', () => {
    if (!validate(state.step)) return;
    if (state.step === 3 && !state.room) {
      state.step = 2;
      setStep(2);
      roomErr.hidden = false;
      return;
    }
    setStep(state.step + 1);
  });
  backBtn.addEventListener('click', () => setStep(state.step - 1));

  /* ------------------------------------------------------------ confirm */
  const confirmBtn = document.querySelector('[data-confirm]');
  confirmBtn.addEventListener('click', () => {
    if (state.confirmed) return;
    if (!validate(2)) return;
    if (!validate(3)) { setStep(3); return; }
    state.confirmed = true;
    const code = `VSP-26-${String(1000 + Math.floor(Math.random() * 8999))}`;
    document.querySelector('[data-pass-code]').textContent = code;
    pass.classList.add('is-confirmed');
    document.querySelector('[data-pass-state]').innerHTML = '<span class="live" aria-hidden="true"></span>Confirmed · held until 21:00';
    confirmBtn.innerHTML = 'Pass confirmed <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    confirmBtn.classList.add('btn--gold');
    confirmBtn.disabled = true;
    status.textContent = 'Confirmed · pass emailed';
    showToast(`Pass ${code} confirmed for ${state.party} at ${state.time}. The lift code arrives on the morning of 31 December.`, { tone: 'ok', time: 7000 });
    document.querySelector('.pass').scrollIntoView({ block: 'center', behavior: 'smooth' });
  });

  document.querySelector('[data-copy-pass]')?.addEventListener('click', async () => {
    const code = document.querySelector('[data-pass-code]').textContent;
    const text = `Vespera NYE · 31.12.26 · ${state.time} · ${state.room || 'room not chosen'} · ${state.party} ${state.party === 1 ? 'guest' : 'guests'} · ${code}`;
    const ok = await copyText(text);
    showToast(ok ? 'Pass details copied.' : 'Could not copy — select the card text instead.', { tone: ok ? 'ok' : 'note' });
  });

  /* --------------------------------------------------------------- modal */
  const modal = document.getElementById('menu-modal');
  const modalPanel = modal.querySelector('.modal__panel');
  const modalClose = [...modal.querySelectorAll('[data-modal-close]')];
  let modalLast = null;
  function openModal() {
    modalLast = document.activeElement;
    modal.dataset.open = 'true';
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    modalPanel.focus({ preventScroll: true });
    document.addEventListener('keydown', trap);
  }
  function closeModal() {
    modal.dataset.open = 'false';
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    document.removeEventListener('keydown', trap);
    modalLast?.focus({ preventScroll: true });
  }
  function trap(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const f = [...modalPanel.querySelectorAll('a[href],button:not([disabled])')].filter((n) => n.offsetParent !== null);
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  document.querySelectorAll('[data-menu-open]').forEach((b) => b.addEventListener('click', openModal));
  modalClose.forEach((b) => b.addEventListener('click', closeModal));

  /* ----------------------------------------------------------- accordion */
  document.querySelectorAll('.acc__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const acc = btn.closest('.acc');
      const open = btn.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.acc__btn').forEach((other) => {
        if (other === btn) return;
        other.setAttribute('aria-expanded', 'false');
        other.closest('.acc').classList.remove('is-open');
      });
      btn.setAttribute('aria-expanded', String(!open));
      acc.classList.toggle('is-open', !open);
    });
  });

  /* --------------------------------------------------------------- start */
  setParty(2);
  paintPass();
  setStep(1);
}

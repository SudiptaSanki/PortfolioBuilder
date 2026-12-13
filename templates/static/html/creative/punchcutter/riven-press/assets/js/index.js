/* Riven Press — home page: impression setter, pull-sheet feedback, pour-scroll gauge. */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- impression setter ---------- */
function initImpression() {
  const range = document.getElementById('impRange');
  const val = document.getElementById('impVal');
  const out = document.getElementById('impOut');
  const glyph = document.getElementById('impGlyph');
  const stateEl = document.getElementById('impState');
  const stage = document.getElementById('impressStage');
  const reset = document.getElementById('impReset');
  if (!range || !glyph) return;

  function paint(p) {
    const t = (p - 18) / (124 - 18); // 0..1
    val.textContent = p;
    out.textContent = p + ' t';
    range.setAttribute('aria-valuetext', p + ' tonnes, ' + label(p));
    glyph.style.transform = `scaleY(${(1 - t * 0.075).toFixed(3)}) scaleX(${(1 + t * 0.032).toFixed(3)})`;
    // ink colour: grey ghost at low pressure, dense black at house + above
    const ghost = Math.max(0, 1 - t / 0.36);
    const r = Math.round(21 + ghost * 120);
    const g = Math.round(27 + ghost * 118);
    const b = Math.round(37 + ghost * 120);
    glyph.style.color = `rgb(${r},${g},${b})`;
    const bleed = Math.max(0, t - 0.6) * 9;
    glyph.style.textShadow = `${((0.5 - t) * 2.4).toFixed(2)}px ${bleed.toFixed(2)}px ${(1 + bleed * 1.6).toFixed(2)}px rgba(225,29,72,${(0.1 + t * 0.42).toFixed(2)})`;
    if (stage) {
      stage.style.background = `linear-gradient(180deg, hsl(212 28% ${88 - t * 6}%), hsl(212 26% ${82 - t * 6}%))`;
    }
    stateEl.textContent = label(p);
    stateEl.style.color = (p < 44 || p > 108) ? '#B0123A' : '';
    if (window.RivenPress) window.RivenPress.setImpression(t);
  }
  function label(p) {
    if (p < 32) return 'Barely touching';
    if (p < 44) return 'Ghost impression';
    if (p <= 78) return 'House setting';
    if (p <= 108) return 'Deep impression';
    return 'Overpressure — stop';
  }

  range.addEventListener('input', () => paint(Number(range.value)));
  range.addEventListener('change', () => {
    if (window.Riven) window.Riven.clack(0.55 + (Number(range.value) / 124) * 0.5);
  });
  if (reset) reset.addEventListener('click', () => {
    range.value = 61;
    paint(61);
    if (window.Riven) window.Riven.clack(0.8);
  });
  paint(Number(range.value));
}

/* ---------- pull a sheet ---------- */
function initPull() {
  const btn = document.getElementById('pullSheet');
  if (!btn) return;
  let pulls = 412;
  btn.addEventListener('click', () => {
    pulls += 1;
    if (window.Riven) window.Riven.clack(1);
    if (window.RivenPress) window.RivenPress.kick();
    btn.animate(
      [{ transform: 'translateY(0)' }, { transform: 'translateY(1px)' }, { transform: 'translateY(0)' }],
      { duration: 220, easing: 'ease-out' }
    );
    if (window.Riven) {
      window.Riven.toast('Sheet pulled', `Forme 04 · 92 gsm mould-made · 61 t. Pull no. ${pulls} entered in the book.`);
    }
  });
}

/* ---------- pour-scroll pressure gauge ---------- */
function initGauge() {
  const gauge = document.querySelector('[data-gauge]');
  if (!gauge) return;
  const fill = gauge.querySelector('[data-gauge-fill]');
  const read = gauge.querySelector('[data-gauge-val]');
  let lastY = -1;
  let ticking = false;

  function update() {
    ticking = false;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    const tonnes = p * 124;
    if (fill) fill.style.height = (p * 100).toFixed(1) + '%';
    if (read) read.textContent = tonnes.toFixed(2);

    // ink the gauge when it sits over the paper band
    const el = document.elementFromPoint(window.innerWidth - 44, window.innerHeight * 0.5);
    const onPaper = !!(el && el.closest && el.closest('.band-paper, .commission'));
    gauge.setAttribute('data-over-paper', onPaper ? 'true' : 'false');
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* ---------- proof requests ---------- */
function initProofs() {
  document.querySelectorAll('[data-proof]').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-proof');
      if (window.Riven) {
        window.Riven.clack(0.65);
        window.Riven.toast('Proof requested', `${name} pulls on the Vandercook this Thursday. Sheet posted within four working days.`);
      }
      btn.textContent = 'On the proof list';
      btn.disabled = true;
      btn.style.opacity = '.6';
      btn.style.cursor = 'default';
    });
  });
}

export function initIndex() {
  const go = () => {
    initImpression();
    initPull();
    initGauge();
    initProofs();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go, { once: true });
  else go();
}

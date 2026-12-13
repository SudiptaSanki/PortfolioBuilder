/* Oakhaven Observatory — index behaviour.
   The solstice dial, the pour-scroll declination and altitude gauge, and the
   two threshold toasts. Reads scroll, writes numbers. No animation loop. */

(() => {
  const { clamp, toast } = window.Oakhaven;

  /* --------------------------------------------------------- solstice dial */
  const hand = document.querySelector('[data-dial-hand]');
  if (hand) hand.setAttribute('transform', 'rotate(180 110 110)');

  /* ------------------------------------------------------------- the gauge */
  const pour = document.querySelector('[data-pour]');
  if (!pour) return;

  const tube = pour.querySelector('[data-tube]');
  const pin = pour.querySelector('[data-needle]');
  const decOut = pour.querySelector('[data-pour-dec]');
  const altOut = pour.querySelector('[data-pour-alt]');
  const dayOut = pour.querySelector('[data-pour-day]');
  const phaseOut = pour.querySelector('[data-pour-phase]');

  const WINTER_DEC = -23.44;
  const SUMMER_DEC = 23.44;
  const WINTER_ALT = 5.37;
  const SUMMER_ALT = 52.2;
  const WINTER_DAY = 5.57;
  const SUMMER_DAY = 18.87;

  const phases = [
    [0.06, 'Winter solstice · 21 Dec'],
    [0.18, 'The turn · early January'],
    [0.32, 'Candlemas · 2 February'],
    [0.46, 'Equinox · 20 March'],
    [0.62, 'Long evenings · May'],
    [0.78, 'Midsummer · 21 June'],
    [0.9, 'Harvest · September'],
    [1.01, 'Returning · December']
  ];

  function dm(value) {
    const sign = value < 0 ? '−' : '+';
    const abs = Math.abs(value);
    let d = Math.floor(abs);
    let m = Math.round((abs - d) * 60);
    if (m === 60) { d += 1; m = 0; }
    return `${sign}${d}° ${String(m).padStart(2, '0')}′`;
  }

  function degrees(value) {
    let d = Math.floor(value);
    let m = Math.round((value - d) * 60);
    if (m === 60) { d += 1; m = 0; }
    return `${d}° ${String(m).padStart(2, '0')}′`;
  }

  function hours(value) {
    const h = Math.floor(value);
    const m = Math.round((value - h) * 60);
    return `${h} h ${String(m).padStart(2, '0')}`;
  }

  const fired = new Set();

  function apply(p) {
    const dec = WINTER_DEC + p * (SUMMER_DEC - WINTER_DEC);
    const alt = WINTER_ALT + p * (SUMMER_ALT - WINTER_ALT);
    const day = WINTER_DAY + p * (SUMMER_DAY - WINTER_DAY);

    if (tube) tube.style.height = (p * 100).toFixed(2) + '%';
    if (pin) pin.style.top = (100 - p * 100).toFixed(2) + '%';
    if (decOut) decOut.textContent = dm(dec);
    if (altOut) altOut.textContent = degrees(alt);
    if (dayOut) dayOut.textContent = hours(day);
    if (phaseOut) {
      const row = phases.find(([limit]) => p < limit) || phases[phases.length - 1];
      phaseOut.textContent = row[1];
    }

    if (!scrollable) return;
    if (p > 0.44 && p < 0.56 && !fired.has('equinox')) {
      fired.add('equinox');
      toast({
        title: 'Equinox line crossed',
        body: 'Declination 0°00′. Day and night stand level at the meridian; the noon sun reaches 28°36′.',
        code: 'ALT 28°36′ · DEC 0°00′'
      });
    }
    if (p > 0.76 && p < 0.88 && !fired.has('midsummer')) {
      fired.add('midsummer');
      toast({
        title: 'Midsummer reached',
        body: 'The noon sun stands 52°12′ over the oak line. Civil twilight never quite ends at this latitude.',
        tone: 'ice',
        code: 'ALT 52°12′ · DEC +23°26′'
      });
    }
  }

  let target = 0;
  let shown = 0;
  let ticking = false;
  let scrollable = false;

  function measure() {
    const vh = window.innerHeight || 1;
    const total = pour.offsetHeight - vh;
    const top = pour.getBoundingClientRect().top;
    scrollable = total > 120;
    target = scrollable ? clamp(-top / total, 0, 1) : 0.06;
  }

  function loop() {
    shown += (target - shown) * 0.16;
    if (Math.abs(target - shown) < 0.0008) shown = target;
    apply(shown);
    if (shown !== target) requestAnimationFrame(loop);
    else ticking = false;
  }

  function kick() {
    measure();
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(loop);
    }
  }

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
  measure();
  shown = target;
  apply(shown);
})();

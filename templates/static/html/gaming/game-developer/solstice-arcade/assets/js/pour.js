/* Pour scroll — XP gauge fills as the section is scrolled */
import { clamp, reduceMotion, toast, Sound, fmt } from './site.js';

const sec = document.getElementById('pour');
if (sec) {
  const fill = sec.querySelector('[data-gauge-fill]');
  const wave = sec.querySelector('[data-gauge-wave]');
  const read = sec.querySelector('[data-gauge-read]');
  const xpOut = sec.querySelector('[data-xp]');
  const hrsOut = sec.querySelector('[data-hours]');
  const milestones = Array.from(sec.querySelectorAll('[data-mile]'));
  const TOTAL_XP = 84700;
  const fired = new Set();
  const STOPS = [
    [0.12, 'Warm-up', '100 hours in. The year still felt new.'],
    [0.30, 'In the groove', '250 hours. Thursday nights became the fixture.'],
    [0.60, 'Nocturnal', '500 hours. Forty-one sessions started after midnight.'],
    [0.88, 'Solstice', '750 hours. The cabinet runs warm all evening.']
  ];
  let last = -1;

  function progress() {
    const rect = sec.getBoundingClientRect();
    const span = sec.offsetHeight - window.innerHeight;
    if (span <= 0) return clamp((window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.6), 0, 1);
    return clamp(-rect.top / span, 0, 1);
  }

  function paint() {
    const p = progress();
    if (Math.abs(p - last) < 0.0015) return;
    last = p;
    const pct = Math.round(p * 100);
    if (fill) fill.style.height = pct + '%';
    if (wave) wave.style.setProperty('--lvl', pct + '%');
    if (read) read.textContent = String(pct).padStart(2, '0') + '%';
    if (xpOut) xpOut.textContent = fmt(Math.round(TOTAL_XP * p));
    if (hrsOut) hrsOut.textContent = Math.round(847 * p) + ' hrs';
    milestones.forEach((m) => m.classList.toggle('is-past', p >= Number(m.dataset.mile) - 0.001));

    if (!reduceMotion.matches) {
      STOPS.forEach(([th, name, copy]) => {
        if (p >= th && !fired.has(name)) {
          fired.add(name);
          toast(name + ' reached', copy, 'trophy');
          Sound.chime('unlock');
        }
      });
    }
  }

  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; paint(); });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  paint();

  // clicking the gauge tops it up as a shortcut (keyboard friendly)
  const gauge = sec.querySelector('[data-gauge]');
  gauge?.addEventListener('click', () => {
    const target = sec.offsetTop + (sec.offsetHeight - window.innerHeight) * 0.62;
    window.scrollTo({ top: target, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
}

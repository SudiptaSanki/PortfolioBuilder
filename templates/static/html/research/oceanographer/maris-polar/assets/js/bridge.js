/* Maris Polar — bridge alerts (toasts) */
(() => {
  'use strict';

  const btn = document.querySelector('[data-report]');
  const mute = document.querySelector('[data-alerts]');
  const muteState = document.querySelector('[data-alerts-state]');
  const section = document.querySelector('#bridge');
  if (!btn) return;
  const MP = window.MP;

  const messages = [
    { title: 'Ice floe 300 m off starboard', body: 'Bridge asks the science party to keep the starboard rail clear for the next 20 minutes.', signal: true },
    { title: 'Winch 2 tension check passed', body: 'Deck is clear to resume coring at 04:30 UTC.' },
    { title: 'Situation report 04:20 UTC', body: 'Wind NNE 14 kn, air −6.4 °C, water −1.8 °C, sounding 2 940 m. Ice concentration 4/10. No change to the sailing plan.' },
    { title: 'Mooring F-12 release delayed', body: 'The acoustic release did not answer on the first two codes. A third attempt is set for 06:10 UTC.', signal: true },
  ];

  let sent = 0;
  const sendNext = () => {
    const m = messages[sent % messages.length];
    sent += 1;
    MP.toast(m);
  };

  btn.addEventListener('click', () => {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    MP.toast({
      title: `Situation report ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} UTC`,
      body: 'Wind NNE 14 kn, air −6.4 °C, water −1.8 °C, sounding 2 940 m. Ice concentration 4/10. The 06:00 position stands.',
      meta: 'Bridge',
    });
    section.dataset.reports = String(Number(section.dataset.reports || 0) + 1);
  });

  if (mute) {
    mute.addEventListener('change', () => {
      MP.toastsOn = mute.checked;
      if (muteState) muteState.textContent = mute.checked ? 'Toasts enabled' : 'Toasts muted';
    });
  }

  if (section && 'IntersectionObserver' in window) {
    let armed = false;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !armed) {
        armed = true;
        io.disconnect();
        if (MP.reduced) return;
        setTimeout(sendNext, 5200);
        setTimeout(sendNext, 15000);
      }
    }, { threshold: 0.35 });
    io.observe(section);
  }
})();

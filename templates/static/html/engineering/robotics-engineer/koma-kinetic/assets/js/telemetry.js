/* KOMA KINETIC LAB — telemetry page.
   Wires the heat map, ASCII feed, gimbal eyes, seasonal field rig,
   the field-run carousel and the calibration popovers. */

(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function boot() {
    /* --------------------------------------------------------- heat map */
    const heatCanvas = $('#heatCanvas');
    let heat = null;
    if (heatCanvas && window.KKS) {
      heat = KKS.heatmap(heatCanvas);
      const events = $('#heatEvents');
      const peak = $('#heatPeak');
      const mode = $('#heatMode');
      const paletteBtn = $('#heatPalette');
      const resetBtn = $('#heatReset');
      const off = $('#heatOff');
      const resume = $('#heatResume');

      const paint = () => {
        if (events) events.textContent = String(heat.events());
        if (peak) peak.textContent = String(heat.intensity());
      };
      window.setInterval(paint, 400);

      if (paletteBtn) paletteBtn.addEventListener('click', () => {
        const p = heat.palette();
        if (mode) mode.textContent = p === 0 ? 'Thermal' : 'Spectral';
        paletteBtn.textContent = p === 0 ? 'Spectral palette' : 'Thermal palette';
      });
      if (resetBtn) resetBtn.addEventListener('click', () => {
        heat.reset();
        paint();
        if (window.KK) KK.toast({ title: 'Buffer cleared', body: 'The panel is cold again. Move the pointer to start a fresh trace.', tone: 'accent' });
      });
      if (resume) resume.addEventListener('click', () => {
        if (window.KK) KK.setHeat(true);
      });

      const setHeatUI = (on) => {
        heat.setEnabled(on);
        if (off) off.classList.toggle('is-hidden', on);
      };
      document.addEventListener('kk:heat', (e) => setHeatUI(e.detail.on));
      setHeatUI(window.KK ? KK.heatOn() : true);

    }

    /* ------------------------------------------------------------ ascii */
    const asciiCanvas = $('#asciiCanvas');
    let ascii = null;
    if (asciiCanvas && window.KKS) {
      ascii = KKS.ascii(asciiCanvas);
      const tintBtn = $('#asciiTint');
      const spot = $('#asciiSpot');
      if (tintBtn) tintBtn.addEventListener('click', () => {
        const t = ascii.toggleTint();
        tintBtn.textContent = 'Tint: ' + (t === 0 ? 'acid' : 'mono');
      });
      asciiCanvas.addEventListener('pointermove', (e) => {
        if (!spot) return;
        const r = asciiCanvas.getBoundingClientRect();
        spot.textContent = Math.round(((e.clientX - r.left) / r.width) * 100) + ' / ' + Math.round(((e.clientY - r.top) / r.height) * 100);
      });
      asciiCanvas.addEventListener('pointerleave', () => { if (spot) spot.textContent = 'centre'; });

      /* streaming log lines */
      const feed = $('#asciiFeed');
      if (feed) {
        let n = 0;
        const base = [
          'CH7  p 0.42 bar  t 18.6 Nm  ok',
          'CH7  p 0.44 bar  t 18.9 Nm  ok',
          'CH8  p 0.31 bar  t 11.2 Nm  ok',
          'CH7  p 0.46 bar  t 19.4 Nm  drift +0.3',
          'CH7  p 0.44 bar  t 19.0 Nm  ok'
        ];
        const lines = feed.textContent.trim().split('\n');
        window.setInterval(() => {
          n++;
          const stamp = 'T+' + String(Math.floor(n * 2 / 60)).padStart(2, '0') + ':' + String((n * 2) % 60).padStart(2, '0');
          lines.push(stamp + '  ' + base[n % base.length]);
          if (lines.length > 5) lines.shift();
          feed.textContent = lines.join('\n');
          feed.scrollTop = feed.scrollHeight;
        }, 1600);
      }
    }

    /* ------------------------------------------------------------- eyes */
    const eyeSvg = $('#eyeSvg');
    if (eyeSvg && window.KKS) {
      KKS.eyes(eyeSvg, { readPan: $('#panRead'), readTilt: $('#tiltRead') });
    }

    /* ----------------------------------------------------------- season */
    const seasonCanvas = $('#seasonCanvas');
    if (seasonCanvas && window.KKS) {
      const read = $('#seasonRead');
      const buttons = $$('[data-season]');
      const rig = KKS.season(seasonCanvas, {
        start: 0,
        onChange: (p) => {
          if (read) read.textContent = p.name + ' / ' + p.temp + ' / ' + p.load;
        }
      });
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
          rig.set(Number(btn.dataset.season));
        });
      });
    }

    /* --------------------------------------------------------- carousel */
    const carousel = $('#runsCarousel');
    if (carousel && window.KK) {
      $$('[data-run]').forEach((c) => KKS.runArt(c, Number(c.dataset.run)));
      KK.initCarousel(carousel);
    }

    /* ---------------------------------------------------------- clock */
    const clock = $('#labClock');
    if (clock) {
      const update = () => {
        const now = new Date();
        const ist = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
        clock.textContent = String(ist.getHours()).padStart(2, '0') + ':' + String(ist.getMinutes()).padStart(2, '0');
      };
      update();
      window.setInterval(update, 30000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

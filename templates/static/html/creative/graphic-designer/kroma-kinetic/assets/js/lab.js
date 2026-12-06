/* Kroma Kinetic — motion bench: three button archetypes, speed and overshoot
   controls, easing preview and a live WCAG contrast readout. */
(function () {
  const KK = window.KK;
  if (!KK) return;
  const q = KK.q;
  const qa = KK.qa;
  const bench = q('[data-bench]');
  if (!bench) return;

  const demo = q('[data-demo]', bench);
  const rail = q('[data-rail]', bench);
  const stageOut = q('[data-stage-readout]', bench);
  const archOut = q('[data-arch-out]', bench);
  const speedOut = q('[data-speed-out]', bench);
  const overshootOut = q('[data-overshoot-out]', bench);
  const labelOut = q('[data-label-out]', bench);
  const durLabel = q('[data-dur-label]', bench);
  const easeOut = q('[data-ease-out]', bench);
  const curve = q('[data-curve]', bench);
  const curvePath = curve ? curve.querySelector('path') : null;
  const curveDots = curve ? curve.querySelectorAll('circle') : [];
  const ratioOut = q('[data-ratio]', bench);
  const aaOut = q('[data-aa]', bench);
  const aaVal = q('[data-aa-val]', bench);
  const aaaVal = q('[data-aaa-val]', bench);
  const barAA = q('[data-bar-aa]', bench);
  const barAAA = q('[data-bar-aaa]', bench);
  const ccMeta = q('[data-cc-meta]', bench);
  const speedInput = q('[data-speed]', bench);
  const overshootInput = q('[data-overshoot]', bench);
  const archRadios = qa('input[name="arch"]', bench);
  const labelRadios = qa('input[name="label"]', bench);

  const ARCH = {
    vermilion: {
      name: 'Vermilion offset',
      cls: 'kk-btn--vermilion',
      bg: '#cf3a22',
      label: 'white',
      border: 'transparent',
      dashed: false,
      radius: 2,
      shadow: '6px 6px 0 0 #f4fafb',
      shadowActive: '1px 1px 0 0 #f4fafb'
    },
    citrus: {
      name: 'Citrus pill',
      cls: 'kk-btn--citrus',
      bg: '#edcd44',
      label: 'ink',
      border: '#15222e',
      dashed: false,
      radius: 999,
      shadow: '0 0 0 0 transparent',
      shadowActive: '0 0 0 0 transparent'
    },
    indigo: {
      name: 'Indigo dotted',
      cls: 'kk-btn--indigo',
      bg: '#f4fafb',
      label: 'ink',
      border: '#15222e',
      dashed: true,
      radius: 2,
      shadow: '0 0 0 0 transparent',
      shadowActive: '0 0 0 0 transparent'
    }
  };

  const state = {
    arch: 'vermilion',
    speed: 320,
    overshoot: 35,
    label: 'white'
  };

  function lum(hex) {
    const h = hex.replace('#', '');
    const rgb = [0, 2, 4].map(function (i) {
      const v = parseInt(h.slice(i, i + 2), 16) / 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }

  function contrast(a, b) {
    const la = lum(a);
    const lb = lum(b);
    const hi = Math.max(la, lb);
    const lo = Math.min(la, lb);
    return (hi + 0.05) / (lo + 0.05);
  }

  function fg() {
    return state.label === 'white' ? '#ffffff' : '#15222e';
  }

  function ease() {
    const o = state.overshoot / 100;
    const y1 = +(0.5 + o * 0.9).toFixed(2);
    const y2 = +(1 + o * 0.9).toFixed(2);
    return { y1: y1, y2: y2, css: 'cubic-bezier(0.2, ' + y1 + ', 0.2, ' + y2 + ')' };
  }

  function fillTrack(input) {
    const min = Number(input.min);
    const max = Number(input.max);
    const pct = ((Number(input.value) - min) / (max - min)) * 100;
    input.style.setProperty('--fill', pct.toFixed(1) + '%');
  }

  function paintCurve() {
    const e = ease();
    const y1 = 60 - 60 * e.y1;
    const y2 = 60 - 60 * e.y2;
    if (curvePath) curvePath.setAttribute('d', 'M0 60 C25 ' + y1.toFixed(1) + ' 75 ' + y2.toFixed(1) + ' 100 0');
    if (curveDots.length === 2) {
      curveDots[0].setAttribute('cy', y1.toFixed(1));
      curveDots[1].setAttribute('cy', y2.toFixed(1));
    }
    if (easeOut) easeOut.textContent = e.css.replace(/0\./g, '.');
  }

  function paintContrast() {
    const a = ARCH[state.arch];
    const f = fg();
    const r = contrast(f, a.bg);
    const aa = r >= 4.5;
    const aaa = r >= 7;
    const large = r >= 3;
    if (ratioOut) ratioOut.textContent = r.toFixed(2);
    if (aaOut) {
      aaOut.textContent = aa ? 'AA pass' : large ? 'Large text only' : 'AA fail';
      aaOut.classList.toggle('is-fail', !aa);
    }
    if (aaVal) aaVal.textContent = aa ? 'Pass' : 'Fail';
    if (aaaVal) aaaVal.textContent = aaa ? 'Pass' : 'Fail';
    if (barAA) barAA.style.width = Math.min(100, (r / 7) * 100).toFixed(1) + '%';
    if (barAAA) barAAA.style.width = Math.min(100, (r / 7) * 100).toFixed(1) + '%';
    if (ccMeta) {
      ccMeta.textContent =
        'Label ' + f + ' on ' + a.bg + '. Ratio ' + r.toFixed(2) + ':1. Normal text needs 4.5:1, large text 3:1.' +
        (aa ? '' : ' This pair fails AA for button labels at 13 px.');
    }
  }

  function apply() {
    const a = ARCH[state.arch];
    const e = ease();
    if (demo) {
      demo.style.setProperty('--btn-bg', a.bg);
      demo.style.setProperty('--btn-fg', fg());
      demo.style.setProperty('--btn-bd', a.border);
      demo.style.setProperty('--btn-radius', a.radius + 'px');
      demo.style.setProperty('--btn-shadow', a.shadow);
      demo.style.setProperty('--dur', state.speed + 'ms');
      demo.style.setProperty('--ease', e.css);
      demo.style.borderStyle = a.dashed ? 'dashed' : 'solid';
    }
    if (archOut) archOut.textContent = a.name;
    if (speedOut) speedOut.textContent = state.speed + ' ms';
    if (overshootOut) overshootOut.textContent = state.overshoot + '%';
    if (labelOut) labelOut.textContent = state.label === 'white' ? 'White' : 'Ink';
    if (stageOut) stageOut.textContent = state.speed + ' ms · overshoot ' + state.overshoot + '%';
    if (durLabel) durLabel.textContent = state.speed + ' ms';
    paintCurve();
    paintContrast();
    qa('[data-speed], [data-overshoot]', bench).forEach(fillTrack);
  }

  function setArch(key) {
    if (!ARCH[key]) return;
    state.arch = key;
    state.label = ARCH[key].label;
    labelRadios.forEach((r) => {
      r.checked = r.value === state.label;
    });
    apply();
  }

  archRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (radio.checked) setArch(radio.value);
    });
  });

  labelRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      state.label = radio.value;
      apply();
    });
  });

  if (speedInput) {
    speedInput.addEventListener('input', () => {
      state.speed = Number(speedInput.value);
      apply();
    });
  }
  if (overshootInput) {
    overshootInput.addEventListener('input', () => {
      state.overshoot = Number(overshootInput.value);
      apply();
    });
  }

  function play() {
    if (!demo) return;
    demo.classList.remove('is-press');
    void demo.offsetWidth;
    demo.classList.add('is-press');
    window.setTimeout(() => demo.classList.remove('is-press'), state.speed + 180);

    if (rail) {
      const line = q('.rail__line', rail);
      const token = q('.rail__token', rail);
      const distance = line ? Math.max(0, line.clientWidth - 20) : 0;
      rail.classList.remove('is-run');
      if (token) token.style.transition = 'none';
      void rail.offsetWidth;
      if (token) token.style.transition = '';
      rail.style.setProperty('--rail-px', distance + 'px');
      rail.classList.add('is-run');
    }
  }

  const playBtn = q('[data-play]', bench);
  const copyBtn = q('[data-copy]', bench);
  const resetBtn = q('[data-reset]', bench);

  if (playBtn) playBtn.addEventListener('click', play);
  if (demo) demo.addEventListener('click', play);

  function cssText() {
    const a = ARCH[state.arch];
    const e = ease();
    const f = fg();
    const r = contrast(f, a.bg).toFixed(2);
    const pass = contrast(f, a.bg) >= 4.5 ? 'passes WCAG AA for normal text' : 'fails WCAG AA for normal text; use it for large text only';
    return [
      '/* Kroma Kinetic — ' + a.name.toLowerCase() + ' */',
      a.cls + ' {',
      '  display: inline-flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  gap: 10px;',
      '  min-height: 46px;',
      '  padding: 0 20px;',
      '  background: ' + a.bg + ';',
      '  color: ' + f + ';',
      '  border: 1.5px ' + (a.dashed ? 'dashed' : 'solid') + ' ' + a.border + ';',
      '  border-radius: ' + a.radius + 'px;',
      '  box-shadow: ' + a.shadow + ';',
      '  font: 700 13px/1 "JetBrains Mono", monospace;',
      '  letter-spacing: 0.1em;',
      '  text-transform: uppercase;',
      '  transition: transform ' + state.speed + 'ms ' + e.css + ', box-shadow ' + state.speed + 'ms ' + e.css + ';',
      '}',
      a.cls + ':active {',
      '  transform: translate(4px, 4px) scale(0.97);',
      '  box-shadow: ' + a.shadowActive + ';',
      '}',
      '/* Contrast ' + f + ' on ' + a.bg + ' = ' + r + ':1 — ' + pass + '. */'
    ].join('\n');
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const ok = await KK.copy(cssText());
      KK.toast(ok ? 'Button CSS copied to clipboard' : 'Copy blocked by the browser');
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.speed = 320;
      state.overshoot = 35;
      state.arch = 'vermilion';
      state.label = 'white';
      archRadios.forEach((r) => {
        r.checked = r.value === 'vermilion';
      });
      labelRadios.forEach((r) => {
        r.checked = r.value === 'white';
      });
      if (speedInput) speedInput.value = '320';
      if (overshootInput) overshootInput.value = '35';
      if (rail) rail.classList.remove('is-run');
      apply();
      KK.toast('Bench reset');
    });
  }

  if (speedInput) fillTrack(speedInput);
  if (overshootInput) fillTrack(overshootInput);
  apply();
})();

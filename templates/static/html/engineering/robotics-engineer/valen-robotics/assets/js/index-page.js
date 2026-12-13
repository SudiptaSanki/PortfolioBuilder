/* Valen Robotics — index: accordion-band hero, cutout arm scroll-explode,
   torque/payload gauge, servo bed level, and the model-code toast. */

(() => {
  const { clamp, fmt, toast, audio, reduceMotion } = window.Valen;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ------------------------------------------------ accordion bands */
  function initBands() {
    const bands = $$('[data-band]');
    if (!bands.length) return;

    const heads = bands.map((b) => $('[data-band-head]', b));

    function setOpen(band, open) {
      const head = $('[data-band-head]', band);
      const body = $('.band-body', band);
      band.dataset.open = open ? 'true' : 'false';
      head.setAttribute('aria-expanded', String(open));
      body.setAttribute('aria-hidden', String(!open));
      if ('inert' in body) body.inert = !open;
    }

    bands.forEach((band, i) => {
      const head = heads[i];
      head.addEventListener('click', () => {
        const open = band.dataset.open === 'true';
        if (open) {
          setOpen(band, false);
        } else {
          bands.forEach((b) => setOpen(b, b === band));
        }
      });
      head.addEventListener('keydown', (e) => {
        const k = e.key;
        if (k === 'ArrowDown' || k === 'ArrowRight') {
          e.preventDefault();
          heads[(i + 1) % heads.length].focus();
        } else if (k === 'ArrowUp' || k === 'ArrowLeft') {
          e.preventDefault();
          heads[(i - 1 + heads.length) % heads.length].focus();
        } else if (k === 'Home') {
          e.preventDefault();
          heads[0].focus();
        } else if (k === 'End') {
          e.preventDefault();
          heads[heads.length - 1].focus();
        }
      });
    });

    /* initial state from markup */
    bands.forEach((b) => setOpen(b, b.dataset.open === 'true'));
  }

  /* --------------------------------------------- scroll explode */
  const CAPTIONS = [
    ['01', 'Base turret', 'Cast iron, 310 kg, ground on one set-up. The J1 ring sits within 0.008 mm of the shoulder bore.'],
    ['02', 'Harmonic drive', 'Cup-type flexspline, 160:1, zero backlash. It carries the turret load and keeps the servo out of the torque path.'],
    ['03', 'Shoulder link', '1,240 mm of ribbed casting. Twin preloaded bearings take the overhung load, so the gearbox sees torque only.'],
    ['04', 'Elbow actuator', 'Hollow shaft, 280° of travel. The dress pack runs through the centre and never crosses the outside of the joint.'],
    ['05', 'Wrist gimbal', 'Three axes inside 168 mm: roll, pitch and yaw on crossed roller bearings.'],
    ['06', 'Parallel gripper', '160 mm of stroke in 180 ms. Grip force is measured at the jaw and reported to 2 N.']
  ];

  function initExplode() {
    const section = $('[data-explode]');
    if (!section) return;
    const svg = $('[data-arm-svg]');
    const parts = $$('[data-part]', svg).map((el) => ({
      el,
      dx: Number(el.dataset.dx || 0),
      dy: Number(el.dataset.dy || 0),
      i: Number(el.dataset.part || 0)
    }));
    const indexItems = $$('[data-arm-index] li');
    const capN = $('[data-cap-n]');
    const capName = $('[data-cap-name]');
    const capText = $('[data-cap-text]');
    const torqueEl = $('[data-torque]');
    const payloadEl = $('[data-payload]');
    const sepEl = $('[data-sep]');
    const barTorque = $('[data-bar-torque]');
    const barPayload = $('[data-bar-payload]');
    const barSep = $('[data-bar-sep]');
    const rail = $('[data-explode-rail]');
    const pour = $('[data-pour]');
    const pourFill = $('[data-pour-fill]');
    const pourVal = $('[data-pour-val]');
    const pourSig = $('[data-pour-sig]');

    let current = -1;
    let fired = { mid: false, end: false };
    let raf = 0;

    function render() {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const span = Math.max(1, rect.height - vh);
      const p = clamp(-rect.top / span, 0, 1);

      parts.forEach(({ el, dx, dy, i }) => {
        const local = clamp((p - i * 0.035) / 0.8, 0, 1);
        const e = local * local * (3 - 2 * local); /* smoothstep */
        el.setAttribute('transform', `translate(${(dx * e).toFixed(2)} ${(dy * e).toFixed(2)})`);
      });

      const idx = Math.min(CAPTIONS.length - 1, Math.floor(p * CAPTIONS.length));
      if (idx !== current) {
        current = idx;
        const [n, name, text] = CAPTIONS[idx];
        capN.textContent = `${n} / 06`;
        capName.textContent = name;
        capText.textContent = text;
        indexItems.forEach((li, k) => li.classList.toggle('is-on', k === idx));
      }

      const torque = Math.round((340 + p * 2780) / 10) * 10;
      const payload = 18 + p * 102;
      const sep = Math.round(p * 420);
      torqueEl.textContent = fmt(torque);
      payloadEl.textContent = payload.toFixed(1);
      sepEl.textContent = fmt(sep);
      barTorque.style.width = `${(torque / 3120) * 100}%`;
      barPayload.style.width = `${(payload / 120) * 100}%`;
      barSep.style.width = `${Math.min(100, (sep / 420) * 100)}%`;
      if (rail) rail.style.height = `${p * 100}%`;

      const inView = rect.top < vh * 0.7 && rect.bottom > vh * 0.3;
      pour.classList.toggle('is-on', inView);
      pourFill.style.height = `${p * 100}%`;
      pourVal.textContent = `${Math.round(p * 100)}%`;
      pourSig.textContent = `${fmt(torque)} N·m`;

      if (audio.on) audio.setLevel(p);

      if (inView && p > 0.46 && !fired.mid) {
        fired.mid = true;
        toast({
          title: 'J2 torque envelope reached',
          body: 'J2 has passed 1,600 N·m, just over half its 3,100 N·m rating. The drive stays inside continuous duty.',
          code: 'ENVELOPE · 0.46',
          tone: 'cyan'
        });
      }
      if (inView && p > 0.93 && !fired.end) {
        fired.end = true;
        toast({
          title: 'Six assemblies separated',
          body: 'Payload 120 kg, wrist deflection 0.008 mm. The full drawing set is on the deploy page.',
          code: 'REV C · SHEET 06-114',
          tone: 'amber'
        });
      }
    }

    function request() {
      if (!raf) raf = requestAnimationFrame(render);
    }

    render();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    if (reduceMotion.matches) {
      /* still scroll-driven, just no smoothing dependency */
    }
  }

  /* ------------------------------------------------- copy model code */
  function initCopy() {
    const btn = $('[data-copy-model]');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const ok = await window.Valen.copyText('VALEN-V6-120-06114');
      toast({
        title: ok ? 'Model code copied' : 'Copy blocked by the browser',
        body: ok ? 'Paste it into a quote request or the VRC-4 device page.' : 'The code is VALEN-V6-120-06114.',
        code: 'VALEN-V6-120-06114',
        tone: ok ? 'cyan' : 'amber'
      });
    });
  }

  function boot() {
    initBands();
    initExplode();
    initCopy();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

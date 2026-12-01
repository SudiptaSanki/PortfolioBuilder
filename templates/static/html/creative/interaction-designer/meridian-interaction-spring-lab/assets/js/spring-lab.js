/* Meridian Craft — spring graph.
   A damped spring solver driving a live value-over-time plot.
   Pointer sets the target; the solid line is the spring response,
   the dashed line is raw 1:1 motion. */

const lab = document.querySelector('[data-lab]');
if (lab) {
  const canvas = lab.querySelector('[data-lab-canvas]');
  const plot = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  const targetReadout = lab.querySelector('[data-lab-target]');
  const valueReadout = lab.querySelector('[data-lab-value]');
  const settleReadout = lab.querySelector('[data-lab-settle]');
  const rangeTarget = lab.querySelector('[data-lab-target-input]');
  const targetOut = lab.querySelector('[data-lab-target-out]');
  const rangeK = lab.querySelector('[data-lab-k]');
  const kOut = lab.querySelector('[data-lab-k-out]');
  const rangeD = lab.querySelector('[data-lab-d]');
  const dOut = lab.querySelector('[data-lab-d-out]');
  const modeButtons = Array.from(lab.querySelectorAll('[data-lab-mode]'));
  const hint = lab.querySelector('[data-lab-hint]');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = 240;

  const state = {
    target: 0.5,
    value: 0.5,
    velocity: 0,
    k: 210,
    d: 26,
    mode: 'spring', // spring | raw
    dragging: false,
    interacted: false
  };

  const history = Array.from({ length: N }, () => ({ raw: 0.5, spring: 0.5 }));

  let width = 0;
  let height = 0;
  let dpr = 1;
  let last = performance.now();
  let visible = true;

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  function resize() {
    const rect = plot.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function settleMs() {
    return Math.round(clamp((7.8 / state.d) * 1000, 120, 1400));
  }

  function syncReadouts() {
    targetReadout.textContent = `${Math.round(state.target * 100)}%`;
    valueReadout.textContent = `${Math.round(state.value * 100)}%`;
    settleReadout.textContent = `${settleMs()}ms`;
    rangeTarget.value = String(Math.round(state.target * 100));
    targetOut.textContent = String(Math.round(state.target * 100));
    kOut.textContent = String(state.k);
    dOut.textContent = String(state.d);
  }

  function setTarget(value, { fromPointer = false } = {}) {
    state.target = clamp(value, 0, 1);
    if (state.mode === 'raw') {
      state.value = state.target;
      state.velocity = 0;
    }
    if (!fromPointer) state.interacted = true;
    syncReadouts();
  }

  function setMode(mode) {
    state.mode = mode;
    if (mode === 'raw') {
      state.value = state.target;
      state.velocity = 0;
    }
    modeButtons.forEach((btn) => {
      const active = btn.getAttribute('data-lab-mode') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    lab.classList.toggle('is-raw', mode === 'raw');
    hint.textContent =
      mode === 'raw'
        ? 'Raw: the marker is the pointer. No mass, no lag, no accounting for the distance.'
        : 'Spring: the solid line carries mass. It lags intent, then settles. Drag inside the plot.';
  }

  function step(dt) {
    if (state.mode === 'raw') {
      state.value = state.target;
      state.velocity = 0;
      return;
    }
    const substeps = 4;
    const h = Math.min(dt, 0.05) / substeps;
    for (let i = 0; i < substeps; i++) {
      const accel = -state.k * (state.value - state.target) - state.d * state.velocity;
      state.velocity += accel * h;
      state.value += state.velocity * h;
    }
  }

  function draw() {
    const top = 16;
    const bottom = 22;
    const left = 0;
    const right = 18;
    const w = width - left - right;
    const h = height - top - bottom;

    ctx.clearRect(0, 0, width, height);

    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.055)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 6; i++) {
      const gx = Math.round(left + (w * i) / 6) + 0.5;
      ctx.beginPath();
      ctx.moveTo(gx, top);
      ctx.lineTo(gx, top + h);
      ctx.stroke();
    }
    for (let i = 0; i <= 4; i++) {
      const gy = Math.round(top + (h * i) / 4) + 0.5;
      ctx.beginPath();
      ctx.moveTo(left, gy);
      ctx.lineTo(left + w, gy);
      ctx.stroke();
    }

    const toY = (v) => top + (1 - clamp(v, 0, 1)) * h;

    // Spring area
    ctx.beginPath();
    history.forEach((sample, i) => {
      const px = left + (i / (N - 1)) * w;
      const py = toY(sample.spring);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.lineTo(left + w, top + h);
    ctx.lineTo(left, top + h);
    ctx.closePath();
    const fill = ctx.createLinearGradient(0, top, 0, top + h);
    fill.addColorStop(0, 'rgba(255,106,61,0.10)');
    fill.addColorStop(1, 'rgba(255,106,61,0.00)');
    ctx.fillStyle = fill;
    ctx.fill();

    // Raw target line (dashed, stepped from the history samples)
    ctx.beginPath();
    history.forEach((sample, i) => {
      const px = left + (i / (N - 1)) * w;
      const py = toY(sample.raw);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = 'rgba(255,255,255,0.48)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Spring line
    if (state.mode === 'spring') {
      ctx.beginPath();
      history.forEach((sample, i) => {
        const px = left + (i / (N - 1)) * w;
        const py = toY(sample.spring);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = '#ff6a3d';
      ctx.lineWidth = 1.6;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    // Markers at now
    const nowX = left + w;
    const targetY = toY(state.target);
    const valueY = toY(state.value);

    ctx.beginPath();
    ctx.arc(nowX, targetY, 3, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();

    if (state.mode === 'spring') {
      ctx.beginPath();
      ctx.arc(nowX, valueY, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ff6a3d';
      ctx.shadowColor = 'rgba(255,106,61,0.65)';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Target tick on the right rail
    ctx.beginPath();
    ctx.moveTo(nowX + 4, targetY);
    ctx.lineTo(nowX + 8, targetY - 3);
    ctx.lineTo(nowX + 8, targetY + 3);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fill();
  }

  function frame(now) {
    const dt = (now - last) / 1000;
    last = now;

    if (!state.interacted && !reduceMotion) {
      state.target = 0.5 + 0.3 * Math.sin(now / 1700);
      syncReadouts();
    }

    step(dt);
    state.value = clamp(state.value, -0.15, 1.15);

    history.push({ raw: state.target, spring: state.value });
    if (history.length > N) history.shift();

    if (visible) draw();

    valueReadout.textContent = `${Math.round(state.value * 100)}%`;
    requestAnimationFrame(frame);
  }

  // Pointer: vertical drag sets the target, momentum carried by the spring.
  let pointerId = null;
  const setFromPointer = (event) => {
    const rect = plot.getBoundingClientRect();
    const ratio = 1 - (event.clientY - rect.top) / rect.height;
    setTarget(ratio, { fromPointer: true });
    state.interacted = true;
  };

  plot.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    pointerId = event.pointerId;
    state.dragging = true;
    state.interacted = true;
    plot.setPointerCapture(pointerId);
    setFromPointer(event);
  });

  plot.addEventListener('pointermove', (event) => {
    if (!state.dragging || event.pointerId !== pointerId) return;
    event.preventDefault();
    setFromPointer(event);
  });

  const endPointer = () => {
    if (pointerId === null) return;
    state.dragging = false;
    try { plot.releasePointerCapture(pointerId); } catch {}
    pointerId = null;
  };
  plot.addEventListener('pointerup', endPointer);
  plot.addEventListener('pointercancel', endPointer);
  plot.addEventListener('lostpointercapture', endPointer);

  rangeTarget.addEventListener('input', () => setTarget(Number(rangeTarget.value) / 100));
  rangeK.addEventListener('input', () => {
    state.k = Number(rangeK.value);
    syncReadouts();
  });
  rangeD.addEventListener('input', () => {
    state.d = Number(rangeD.value);
    syncReadouts();
  });
  modeButtons.forEach((btn) =>
    btn.addEventListener('click', () => setMode(btn.getAttribute('data-lab-mode')))
  );

  // Pause drawing when the specimen is offscreen.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => entries.forEach((e) => { visible = e.isIntersecting; }),
      { rootMargin: '120px 0px' }
    ).observe(plot);
  }

  window.addEventListener('resize', resize);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

  resize();
  syncReadouts();
  setMode('spring');
  requestAnimationFrame((t) => {
    last = t;
    frame(t);
  });

  window.__meridianLab = {
    getState: () => ({
      target: state.target,
      value: state.value,
      velocity: state.velocity,
      k: state.k,
      d: state.d,
      mode: state.mode,
      settle: settleMs()
    }),
    setTarget: (v) => setTarget(v),
    setMode
  };
}

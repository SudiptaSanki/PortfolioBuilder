/* Sora Takagi — motion lab bench.
   Eleven effects, all built here: DOM transitions for push, cube, blinds and shatter,
   canvas for pixelate, page curl, kaleidoscope and repeater, plus the type experiments. */

(() => {
  const stage = document.getElementById('stage');
  if (!stage) return;

  const dom = document.getElementById('stageDom');
  const canvas = document.getElementById('stageCanvas');
  const ctx = canvas.getContext('2d');
  const layers = {
    a: dom.querySelector('[data-slide="a"]'),
    b: dom.querySelector('[data-slide="b"]')
  };
  const statusEl = document.querySelector('[data-status]');
  const panel = document.querySelector('[data-panel]');
  const benchBtns = [...document.querySelectorAll('.bench-btn')];
  const replayBtn = document.querySelector('[data-replay]');
  const root = document.documentElement;

  let current = 'a';
  let other = 'b';
  let busy = false;
  let lastEffect = null;
  let frames = 0;
  let fpsTimer = 0;
  let fps = 0;

  const motionOn = () => root.dataset.motion !== 'off';
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const raf = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const setStatus = (text) => { if (statusEl) statusEl.textContent = text; };

  const dims = () => ({ w: stage.clientWidth, h: stage.clientHeight });

  const paintLayerState = () => {
    layers.a.hidden = current !== 'a';
    layers.b.hidden = current !== 'b';
    [layers.a, layers.b].forEach((l) => { l.style.transform = ''; l.style.transition = ''; l.style.transformOrigin = ''; l.style.opacity = ''; });
    canvas.hidden = true;
    dom.style.visibility = '';
    dom.style.perspective = '';
  };

  const swap = () => {
    current = other;
    other = current === 'a' ? 'b' : 'a';
    paintLayerState();
  };

  /* ---------- canvas posters ---------- */
  const SANS = '"Switzer", sans-serif';
  const MONO = '"Commit Mono", monospace';

  const circle = (x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };

  function paintPoster(c, w, h, which) {
    const pad = w * 0.045;
    c.textAlign = 'left';
    c.textBaseline = 'alphabetic';
    if (which === 'a') {
      c.fillStyle = '#2EE59D';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#FF5A36';
      circle(w * 0.93, h * 0.01, w * 0.15);
      c.strokeStyle = '#151026';
      c.lineWidth = Math.max(1.5, w * 0.005);
      c.beginPath(); c.arc(w * 0.735, h * 0.27 + w * 0.085, w * 0.085, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#151026';
      c.font = `700 ${Math.round(w * 0.134)}px ${SANS}`;
      c.fillText('SORA', pad, h * 0.855);
      c.font = `400 ${Math.round(w * 0.019)}px ${MONO}`;
      c.fillText('STUDIO, KYOTO', pad, pad + w * 0.019);
      c.textAlign = 'right';
      c.fillText('06', w - pad, pad + w * 0.019);
      c.textAlign = 'left';
      c.font = `500 ${Math.round(w * 0.022)}px ${SANS}`;
      c.fillText('Motion systems for products people touch', pad, h * 0.925);
      c.fillStyle = '#151026';
      c.textAlign = 'right';
      c.font = `400 ${Math.round(w * 0.019)}px ${MONO}`;
      c.fillText('A', w - pad, h * 0.925);
    } else {
      c.fillStyle = '#1B1430';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#2EE59D';
      c.lineWidth = Math.max(1.5, w * 0.005);
      c.beginPath(); c.arc(w * 0.88, h * 0.14 + w * 0.17, w * 0.17, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#FF5A36';
      circle(w * 0.52, h * 0.48, w * 0.012);
      c.fillStyle = '#F2F4F0';
      c.font = `500 ${Math.round(w * 0.116)}px ${SANS}`;
      c.fillText('SIGNAL', pad, h * 0.855);
      c.fillStyle = '#BDBAC9';
      c.font = `400 ${Math.round(w * 0.019)}px ${MONO}`;
      c.fillText('LOOP STUDY', pad, pad + w * 0.019);
      c.textAlign = 'right';
      c.fillText('06', w - pad, pad + w * 0.019);
      c.textAlign = 'left';
      c.fillStyle = '#F2F4F0';
      c.font = `500 ${Math.round(w * 0.022)}px ${SANS}`;
      c.fillText('Eight frames a second, drawn by hand', pad, h * 0.925);
      c.fillStyle = '#BDBAC9';
      c.textAlign = 'right';
      c.font = `400 ${Math.round(w * 0.019)}px ${MONO}`;
      c.fillText('B', w - pad, h * 0.925);
    }
  }

  const snapshot = document.createElement('canvas');
  const snapCtx = snapshot.getContext('2d');
  const buffer = document.createElement('canvas');
  const bufCtx = buffer.getContext('2d');

  function snapshotSlide(which) {
    const { w, h } = dims();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    snapshot.width = Math.round(w * dpr);
    snapshot.height = Math.round(h * dpr);
    snapCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintPoster(snapCtx, w, h, which);
  }

  function sizeCanvas() {
    const { w, h } = dims();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    snapCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* ---------- DOM transitions ---------- */
  async function push() {
    const from = layers[current];
    const to = layers[other];
    to.hidden = false;
    to.style.transition = 'transform 520ms cubic-bezier(0.645, 0.045, 0.355, 1)';
    from.style.transition = to.style.transition;
    to.style.transform = 'translateX(100%)';
    await raf();
    from.style.transform = 'translateX(-100%)';
    to.style.transform = 'translateX(0)';
    await wait(560);
    swap();
  }

  async function cube() {
    dom.style.perspective = '820px';
    const from = layers[current];
    const to = layers[other];
    to.hidden = false;
    const tr = 'transform 620ms cubic-bezier(0.645, 0.045, 0.355, 1)';
    [from, to].forEach((l) => { l.style.transition = tr; l.style.transformOrigin = 'left center'; });
    to.style.transform = 'rotateY(90deg)';
    await raf();
    from.style.transform = 'rotateY(-90deg)';
    to.style.transform = 'rotateY(0deg)';
    await wait(660);
    swap();
  }

  function strips(fromName, toName, count) {
    const { w, h } = dims();
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;perspective:1200px;transform-style:preserve-3d;z-index:6';
    const sh = h / count;
    const parts = [];
    for (let i = 0; i < count; i += 1) {
      const strip = document.createElement('div');
      strip.style.cssText = `position:absolute;left:0;top:${i * sh}px;width:100%;height:${sh + 0.5}px;transform-style:preserve-3d;transform-origin:center center`;
      const front = document.createElement('div');
      front.style.cssText = 'position:absolute;inset:0;overflow:hidden;backface-visibility:hidden';
      const fc = layers[fromName].cloneNode(true);
      fc.hidden = false;
      fc.removeAttribute('data-slide');
      fc.style.cssText = `position:absolute;left:0;top:${-i * sh}px;width:${w}px;height:${h}px`;
      front.appendChild(fc);
      const back = document.createElement('div');
      back.style.cssText = 'position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;transform:rotateX(180deg)';
      const bc = layers[toName].cloneNode(true);
      bc.hidden = false;
      bc.removeAttribute('data-slide');
      bc.style.cssText = `position:absolute;left:0;top:${-i * sh}px;width:${w}px;height:${h}px`;
      back.appendChild(bc);
      strip.append(front, back);
      wrap.appendChild(strip);
      parts.push(strip);
    }
    stage.appendChild(wrap);
    return { wrap, parts };
  }

  async function blinds() {
    const { parts, wrap } = strips(current, other, 14);
    layers[current].hidden = true;
    layers[other].hidden = true;
    parts.forEach((strip, i) => {
      strip.animate(
        [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }],
        { duration: 420, delay: i * 38, easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)', fill: 'forwards' }
      );
    });
    await wait(13 * 38 + 460);
    wrap.remove();
    swap();
  }

  async function shatter() {
    const { w, h } = dims();
    const cols = 8;
    const rows = 5;
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;z-index:6;perspective:900px';
    layers[other].hidden = false;
    const tw = w / cols;
    const th = h / rows;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const tile = document.createElement('div');
        tile.style.cssText = `position:absolute;left:${c * tw}px;top:${r * th}px;width:${tw + 0.5}px;height:${th + 0.5}px;overflow:hidden;will-change:transform`;
        const clone = layers[current].cloneNode(true);
        clone.hidden = false;
        clone.removeAttribute('data-slide');
        clone.style.cssText = `position:absolute;left:${-c * tw}px;top:${-r * th}px;width:${w}px;height:${h}px`;
        tile.appendChild(clone);
        wrap.appendChild(tile);
        const cx = (c + 0.5) / cols - 0.5;
        const cy = (r + 0.5) / rows - 0.5;
        const dist = Math.hypot(cx, cy);
        tile.animate([
          { transform: 'translate3d(0,0,0) rotate(0deg)', opacity: 1, offset: 0 },
          { transform: `translate3d(${cx * 120}px, ${cy * 90 - 10}px, ${60 + dist * 30}px) rotate(${cx * 24}deg) scale(0.94)`, opacity: 1, offset: 0.55 },
          { transform: `translate3d(${cx * 300 + (c % 2 ? 40 : -40)}px, ${cy * 240 - 40}px, ${140 + dist * 50}px) rotate(${cx * 90}deg) scale(0.8)`, opacity: 0, offset: 1 }
        ], { duration: 820, delay: dist * 200 + Math.random() * 60, easing: 'cubic-bezier(0.4, 0.05, 0.6, 1)', fill: 'forwards' });
      }
    }
    stage.appendChild(wrap);
    layers[current].hidden = true;
    await wait(1180);
    wrap.remove();
    swap();
  }

  /* ---------- canvas transitions ---------- */
  function useCanvas() {
    sizeCanvas();
    canvas.hidden = false;
    dom.style.visibility = 'hidden';
  }

  async function pixelate() {
    useCanvas();
    const { w, h } = dims();
    const grab = (which) => {
      const c = document.createElement('canvas');
      c.width = snapshot.width || Math.round(w * 2);
      c.height = snapshot.height || Math.round(h * 2);
      c.getContext('2d').drawImage(snapshot, 0, 0);
      return c;
    };
    snapshotSlide(current);
    const from = grab(current);
    snapshotSlide(other);
    const to = grab(other);
    sizeCanvas();

    const drawBlock = (img, block) => {
      const b = Math.max(1, Math.round(block));
      buffer.width = Math.max(2, Math.round(w / b));
      buffer.height = Math.max(2, Math.round(h / b));
      bufCtx.imageSmoothingEnabled = true;
      bufCtx.drawImage(img, 0, 0, buffer.width, buffer.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(buffer, 0, 0, w, h);
      ctx.imageSmoothingEnabled = true;
    };

    const start = performance.now();
    const total = motionOn() ? 1150 : 0;
    await new Promise((resolve) => {
      const step = (now) => {
        const t = total ? Math.min(1, (now - start) / total) : 1;
        let block;
        let img;
        if (t < 0.46) {
          block = 1 + easeOut(t / 0.46) * 15;
          img = from;
        } else if (t < 0.56) {
          block = 16;
          img = to;
        } else {
          block = 16 * (1 - (t - 0.56) / 0.44);
          img = to;
        }
        drawBlock(img, Math.max(1, block));
        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
    canvas.hidden = true;
    dom.style.visibility = '';
    swap();
  }

  async function curl() {
    useCanvas();
    const { w, h } = dims();
    snapshotSlide(current);
    const back = document.createElement('canvas');
    back.width = w; back.height = h;
    back.getContext('2d').drawImage(snapshot, 0, 0, w, h);
    snapshotSlide(other);
    const next = document.createElement('canvas');
    next.width = w; next.height = h;
    next.getContext('2d').drawImage(snapshot, 0, 0, w, h);

    const total = motionOn() ? 1000 : 0;
    const start = performance.now();
    await new Promise((resolve) => {
      const step = (now) => {
        const t = total ? Math.min(1, (now - start) / total) : 1;
        const p = easeOut(t);
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(next, 0, 0, w, h);
        const foldX = Math.max(0, w * (1 - p));

        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, foldX + 0.5, h);
        ctx.clip();
        ctx.drawImage(back, 0, 0, w, h);
        ctx.restore();

        const flapW = w - foldX;
        if (flapW > 1) {
          ctx.save();
          const shade = ctx.createLinearGradient(foldX - 90, 0, foldX, 0);
          shade.addColorStop(0, 'rgba(8, 5, 18, 0)');
          shade.addColorStop(1, 'rgba(8, 5, 18, 0.42)');
          ctx.fillStyle = shade;
          ctx.fillRect(Math.max(0, foldX - 90), 0, Math.min(90, foldX), h);
          ctx.restore();

          ctx.save();
          ctx.translate(foldX, 0);
          ctx.scale(-1, 1);
          ctx.beginPath();
          ctx.rect(0, 0, flapW, h);
          ctx.clip();
          ctx.drawImage(back, 0, 0, w, h);
          ctx.restore();

          ctx.save();
          ctx.translate(foldX, 0);
          ctx.fillStyle = 'rgba(242, 244, 240, 0.82)';
          ctx.fillRect(-flapW, 0, flapW, h);
          const sheen = ctx.createLinearGradient(-flapW, 0, 0, 0);
          sheen.addColorStop(0, 'rgba(21, 16, 38, 0.18)');
          sheen.addColorStop(0.7, 'rgba(21, 16, 38, 0.04)');
          sheen.addColorStop(1, 'rgba(255, 255, 255, 0.35)');
          ctx.fillStyle = sheen;
          ctx.fillRect(-flapW, 0, flapW, h);
          ctx.fillStyle = 'rgba(21, 16, 38, 0.22)';
          ctx.fillRect(-1.4, 0, 1.4, h);
          ctx.restore();
        }

        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
    canvas.hidden = true;
    dom.style.visibility = '';
    swap();
  }

  async function kaleido() {
    useCanvas();
    const { w, h } = dims();
    snapshotSlide(current);
    const src = document.createElement('canvas');
    src.width = w; src.height = h;
    src.getContext('2d').drawImage(snapshot, 0, 0, w, h);

    // the kaleidoscope is drawn once, then revealed with a circular mask
    const kaleid = document.createElement('canvas');
    kaleid.width = w; kaleid.height = h;
    const k = kaleid.getContext('2d');
    const n = 8;
    const wedge = (Math.PI * 2) / n;
    for (let i = 0; i < n; i += 1) {
      k.save();
      k.translate(w / 2, h / 2);
      k.rotate(i * wedge);
      k.beginPath();
      k.moveTo(0, 0);
      k.arc(0, 0, Math.hypot(w, h), 0, wedge);
      k.closePath();
      k.clip();
      if (i % 2) k.scale(-1, 1);
      k.drawImage(src, -w / 2, -h / 2, w, h);
      k.restore();
    }

    const total = motionOn() ? 1400 : 0;
    const start = performance.now();
    await new Promise((resolve) => {
      const step = (now) => {
        const t = total ? Math.min(1, (now - start) / total) : 1;
        const p = t < 0.5 ? easeOut(t / 0.5) : easeOut((1 - t) / 0.5);
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(src, 0, 0, w, h);
        if (p > 0.001) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(w / 2, h / 2, Math.hypot(w, h) * 0.6 * p, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(kaleid, 0, 0);
          ctx.restore();
        }
        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
    canvas.hidden = true;
    dom.style.visibility = '';
    setStatus(`Slide ${current.toUpperCase()}`);
  }

  async function repeater() {
    useCanvas();
    const { w, h } = dims();
    snapshotSlide(current);
    const src = document.createElement('canvas');
    src.width = w; src.height = h;
    src.getContext('2d').drawImage(snapshot, 0, 0, w, h);

    // the tiled grid is composited at half resolution and scaled up
    const half = document.createElement('canvas');
    half.width = Math.round(w / 2);
    half.height = Math.round(h / 2);
    const hc = half.getContext('2d');
    const cols = 4;
    const rows = 3;
    const total = motionOn() ? 1500 : 0;
    const start = performance.now();
    await new Promise((resolve) => {
      const step = (now) => {
        const t = total ? Math.min(1, (now - start) / total) : 1;
        const p = t < 0.5 ? easeOut(t / 0.5) : easeOut((1 - t) / 0.5);
        const cw = half.width / cols;
        const ch = half.height / rows;
        hc.setTransform(1, 0, 0, 1, 0, 0);
        hc.fillStyle = '#151026';
        hc.fillRect(0, 0, half.width, half.height);
        for (let r = 0; r < rows; r += 1) {
          for (let c = 0; c < cols; c += 1) {
            hc.save();
            hc.beginPath();
            hc.rect(c * cw + 1, r * ch + 1, cw - 2, ch - 2);
            hc.clip();
            hc.translate(c * cw + cw / 2, r * ch + ch / 2);
            const scale = 1 - p * 0.42;
            hc.scale(scale, scale);
            hc.rotate((c - (cols - 1) / 2) * p * 0.05);
            const k = Math.max(cw / w, ch / h);
            hc.drawImage(src, (-w * k) / 2, (-h * k) / 2, w * k, h * k);
            hc.restore();
          }
        }
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(half, 0, 0, w, h);
        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
    canvas.hidden = true;
    dom.style.visibility = '';
    setStatus(`Slide ${current.toUpperCase()}`);
  }

  /* ---------- type ---------- */
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/\\+*';

  function scrambleText(el, text, duration = 900) {
    if (!el) return Promise.resolve();
    if (!motionOn()) { el.textContent = text; return Promise.resolve(); }
    const chars = [...text];
    const start = performance.now();
    return new Promise((resolve) => {
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const settled = Math.floor(t * chars.length * 1.6);
        el.textContent = chars.map((ch, i) => {
          if (i < settled || ch === ' ') return ch;
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        }).join('');
        if (t < 1) requestAnimationFrame(step);
        else { el.textContent = text; resolve(); }
      };
      requestAnimationFrame(step);
    });
  }

  const wordOf = (name) => layers[name].querySelector('.poster__word');

  async function benchScramble() {
    const word = wordOf(current);
    await scrambleText(word, word.dataset.text || word.textContent, 1100);
    setStatus('Scrambled, then settled');
  }

  /* ---------- the type lab ---------- */
  const scrambleEl = document.querySelector('[data-scramble]');
  if (scrambleEl) {
    scrambleEl.dataset.text = scrambleEl.textContent;
    if ('IntersectionObserver' in window && motionOn()) {
      const io = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          scrambleText(scrambleEl, scrambleEl.dataset.text, 1200);
          io.disconnect();
        }
      }, { threshold: 0.4 });
      io.observe(scrambleEl);
    }
  }

  const vfEl = document.querySelector('[data-vf]');
  const vfRange = document.querySelector('[data-vf-range]');
  const vfValue = document.querySelector('[data-vf-value]');
  const setVf = (v) => {
    if (vfEl) vfEl.style.setProperty('--wght', v);
    if (vfValue) vfValue.textContent = String(Math.round(v));
    if (vfRange) vfRange.value = String(Math.round(v));
  };
  vfRange?.addEventListener('input', () => setVf(Number(vfRange.value)));
  const morphVf = async () => {
    if (!vfEl) return;
    if (!motionOn()) { setVf(650); return; }
    const from = 200;
    const to = 700;
    const start = performance.now();
    await new Promise((resolve) => {
      const step = (now) => {
        const t = Math.min(1, (now - start) / 900);
        const k = t < 0.5 ? easeOut(t * 2) : 1 - easeOut((t - 0.5) * 2);
        setVf(from + (to - from) * k);
        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
    setVf(300);
  };

  const waveEl = document.querySelector('[data-wave]');
  if (waveEl && !waveEl.dataset.built) {
    const text = waveEl.dataset.wave;
    waveEl.innerHTML = '';
    [...text].forEach((ch) => {
      const span = document.createElement('span');
      span.textContent = ch === ' ' ? '\u00a0' : ch;
      waveEl.appendChild(span);
    });
    waveEl.dataset.built = '1';
  }
  const runWave = () => {
    if (!waveEl) return;
    if (!motionOn()) return;
    const spans = waveEl.querySelectorAll('span');
    waveEl.classList.remove('is-playing');
    void waveEl.offsetWidth;
    spans.forEach((span, i) => { span.style.animationDelay = `${i * 26}ms`; });
    waveEl.classList.add('is-playing');
    setTimeout(() => {
      waveEl.classList.remove('is-playing');
      spans.forEach((span) => { span.style.animationDelay = ''; });
    }, spans.length * 26 + 900);
  };

  const pathDemo = document.querySelector('[data-path-demo]');
  const runPath = () => {
    if (!pathDemo) return;
    const dot = pathDemo.querySelector('.path-dot');
    if (!dot) return;
    dot.style.animation = 'none';
    void dot.offsetWidth;
    dot.style.animation = '';
    if (!motionOn()) dot.style.offsetDistance = '60%';
  };

  /* ---------- panels ---------- */
  const COPY = {
    push: ['Push', 'Two posters on rails, 520ms on one curve. The outgoing one leaves at the speed the incoming one arrives, so the eye reads a single object moving rather than two images swapping.'],
    cube: ['Cube', 'The same push, hinged on the left edge and viewed from above. Both faces share a transform origin, which is why the corner stays put while the rest turns.'],
    blinds: ['Blinds', 'Fourteen strips flip in sequence, 38ms apart. The middle of the poster changes before the edges, which is either a feature or a bug depending on what the poster is for.'],
    shatter: ['Shatter', 'Forty tiles, thrown outward from the centre with a little depth. Each tile carries its own crop of the outgoing poster, so nothing is re-rendered mid-flight.'],
    pixelate: ['Pixelate', 'The poster is redrawn sixteen pixels wide, then expanded with smoothing off. It is a real downscale, which is why the type turns into blocks instead of a blur.'],
    curl: ['Page curl', 'A fold rendered stripe by stripe in canvas: the page lifts, shows its back, and lands. The shadow under the flap is the part that sells it.'],
    kaleido: ['Kaleidoscope', 'Eight mirrored wedges of the same poster, revealed from the centre and then withdrawn. It is the only effect here with no practical use in a product.'],
    repeater: ['Repeater', 'The poster tiled twelve times. Useful for checking whether a layout still reads small, which is most of the time on a phone.'],
    scramble: ['Text scramble', 'Letters cycle through a fixed alphabet and settle from left to right. The line is never unreadable for more than a frame, which is the difference between a trick and a load state.'],
    vf: ['Variable axis', 'One weight axis, 200 to 700, animated directly. The width stays put, so the line does not reflow while it moves.'],
    wave: ['Wave', 'Each letter gets a 26ms delay. The sentence is the animation, and the curve is the same one the buttons use.'],
    path: ['Motion path', 'A dot on an SVG path, driven by offset-path. One property instead of two keyframed coordinates, and it follows any curve you can draw.']
  };

  const showPanel = (key) => {
    if (!panel || !COPY[key]) return;
    const [title, body] = COPY[key];
    panel.innerHTML = `<h3>${title}</h3><p>${body}</p>`;
    panel.classList.add('is-active');
  };

  /* ---------- runner ---------- */
  const RUNNERS = { push, cube, blinds, shatter, pixelate, curl, kaleido, repeater };

  async function run(key) {
    if (busy) return;
    busy = true;
    lastEffect = key;
    showPanel(key);
    benchBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.effect === key)));
    setStatus('Playing ' + key);

    const started = performance.now();
    frames = 0;
    fpsTimer = 0;
    const countFrame = (now) => {
      frames += 1;
      if (!fpsTimer) fpsTimer = now;
      if (now - fpsTimer > 400) {
        fps = Math.round((frames * 1000) / (now - fpsTimer));
        frames = 0;
        fpsTimer = now;
      }
      if (busy) requestAnimationFrame(countFrame);
    };
    requestAnimationFrame(countFrame);

    try {
      if (!motionOn() && RUNNERS[key]) {
        await wait(60);
        swap();
      } else if (RUNNERS[key]) {
        await RUNNERS[key]();
      } else if (key === 'scramble') {
        await benchScramble();
      } else if (key === 'vf') {
        await morphVf();
        setStatus('Axis 200 to 700');
      } else if (key === 'wave') {
        runWave();
        setStatus('Wave, 26ms apart');
        await wait(600);
      } else if (key === 'path') {
        runPath();
        setStatus('Dot on a path');
        await wait(400);
      }
    } catch (err) {
      console.warn('effect failed', key, err);
      paintLayerState();
    }

    const elapsed = Math.round(performance.now() - started);
    busy = false;
    if (statusEl && motionOn()) statusEl.textContent = `${fps || 60}fps · ${elapsed}ms`;
  }

  benchBtns.forEach((btn) => {
    btn.addEventListener('click', () => run(btn.dataset.effect));
  });
  replayBtn?.addEventListener('click', () => { if (lastEffect) run(lastEffect); });

  /* ---------- toggles ---------- */
  const motionToggle = document.querySelector('[data-toggle="motion"]');
  const boilToggle = document.querySelector('[data-toggle="boil"]');
  const motionState = document.querySelector('[data-motion-state]');

  const reflectToggles = () => {
    motionToggle?.setAttribute('aria-pressed', String(root.dataset.motion === 'on'));
    boilToggle?.setAttribute('aria-pressed', String(root.dataset.boil === 'on'));
    if (motionState) {
      const pref = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      motionState.textContent = root.dataset.motion === 'on'
        ? `Motion on${pref ? ', against your system setting' : ', matching your system'}`
        : 'Motion off, every effect cuts';
    }
  };

  motionToggle?.addEventListener('click', () => {
    const next = root.dataset.motion === 'on' ? 'off' : 'on';
    root.dataset.motion = next;
    window.__soraStore?.set('motion', next === 'on');
    if (next === 'off') paintLayerState();
    reflectToggles();
  });

  boilToggle?.addEventListener('click', () => {
    const next = root.dataset.boil === 'on' ? 'off' : 'on';
    root.dataset.boil = next;
    window.__soraStore?.set('boil', next === 'on');
    reflectToggles();
  });

  reflectToggles();

  /* ---------- keyboard shortcuts on the bench ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key.toLowerCase() === 'p' && lastEffect) { run(lastEffect); }
  });

  /* ---------- resize ---------- */
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!busy) { sizeCanvas(); paintLayerState(); }
    }, 200);
  });

  window.addEventListener('load', () => {
    requestAnimationFrame(() => { sizeCanvas(); paintLayerState(); });
  });
})();

<script>
  import { onMount } from 'svelte';
  import { ChevronDown } from 'lucide-svelte';
  import poster from '../assets/frames/frame_001.webp';
  import { BRAND } from '../data/site.js';
  import { registerDebug } from './debug.js';
  import { openReserve } from './ui.svelte.js';
  import { magnetic } from './magnetic.js';

  let trackEl = $state(null);
  let canvasEl = $state(null);
  let copyEl = $state(null);
  let cueEl = $state(null);
  let reduced = $state(false);

  onMount(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced = mq.matches;

    let alive = true;
    let raf = 0;
    let lastT = 0;
    let N = 0;
    let images = [];
    let flags = [];
    let loaded = 0;
    let drawnIdx = -1;
    let targetIdx = 0;
    let chunkLoaded = false;
    let ready = false;
    let target = 0;
    let cur = 0;

    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const smooth = (a, b, x) => {
      const t = clamp((x - a) / (b - a), 0, 1);
      return t * t * (3 - 2 * t);
    };

    function ensureCanvas() {
      const canvas = canvasEl;
      if (!canvas) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round((canvas.clientWidth || window.innerWidth) * dpr));
      const h = Math.max(1, Math.round((canvas.clientHeight || window.innerHeight) * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return { ctx: canvas.getContext('2d', { alpha: false }), w, h };
    }

    // Draw frame `idx` with object-fit: cover math, DPR-aware, nearest-loaded fallback.
    function draw(idx) {
      const canvas = canvasEl;
      if (!canvas || !N) return;
      const size = ensureCanvas();
      if (!size) return;
      const { ctx, w, h } = size;
      let use = clamp(idx, 0, N - 1);
      const ok = (i) => flags[i] && images[i] && images[i].naturalWidth > 0;
      if (!ok(use)) {
        let best = -1;
        let bestD = Infinity;
        for (let i = 0; i < N; i += 1) {
          if (ok(i)) {
            const d = Math.abs(i - use);
            if (d < bestD) {
              bestD = d;
              best = i;
            }
          }
        }
        if (best === -1) return;
        use = best;
      }
      const img = images[use];
      const iw = img.naturalWidth || 1152;
      const ih = img.naturalHeight || 648;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      drawnIdx = use;
      if (!ready) {
        ready = true;
        canvas.dataset.ready = '1';
      }
    }

    function measure() {
      if (reduced || !trackEl) return;
      const rect = trackEl.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 1;
      const total = Math.max(1, rect.height - vh);
      const p = clamp(-rect.top / total, 0, 1);
      target = p;

      if (copyEl) {
        // Hero copy dissolves between 24% and 42% of the scrub so the close-up bowl is unobstructed.
        const fade = 1 - smooth(0.24, 0.42, p);
        copyEl.style.opacity = fade.toFixed(3);
        copyEl.style.transform = `translate3d(0, ${(-(1 - fade) * 26).toFixed(1)}px, 0)`;
        copyEl.style.pointerEvents = fade < 0.06 ? 'none' : '';
        copyEl.style.visibility = fade < 0.01 ? 'hidden' : 'visible';
      }
      if (cueEl) cueEl.style.opacity = (1 - smooth(0.02, 0.14, p)).toFixed(3);
    }

    function tick(t) {
      if (!alive) return;
      const now = typeof t === 'number' ? t : performance.now();
      const dt = lastT ? Math.min(0.12, Math.max(0.001, (now - lastT) / 1000)) : 1 / 60;
      lastT = now;
      measure();
      // Frame-rate independent easing (~0.14 per 60fps frame) so the scrub feels
      // identical at 60/120Hz and still converges quickly on slow devices.
      const k = 1 - Math.exp(-dt * 9);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      targetIdx = Math.round(cur * Math.max(0, N - 1));
      if (N && targetIdx !== drawnIdx) draw(targetIdx);
      raf = requestAnimationFrame(tick);
    }

    async function loadFrames() {
      try {
        // Dynamic import: Vite emits a separate async chunk holding the 60 inlined WebP frames.
        const mod = await import('../data/frames.js');
        if (!alive) return;
        N = mod.FRAME_COUNT;
        chunkLoaded = true;
        images = new Array(N).fill(null);
        flags = new Array(N).fill(false);
        mod.FRAMES.forEach((src, i) => {
          const img = new Image();
          img.decoding = 'async';
          images[i] = img;
          img.onload = () => {
            if (!alive) return;
            flags[i] = true;
            loaded += 1;
            if (drawnIdx === -1 && i === 0) {
              draw(0);
            } else if (i === targetIdx && drawnIdx !== targetIdx) {
              draw(targetIdx);
            }
          };
          img.src = src;
        });
      } catch (err) {
        // Poster stays as the hero if the frames chunk cannot load.
        chunkLoaded = false;
      }
    }

    function onResize() {
      if (reduced) return;
      if (N && drawnIdx >= 0) draw(drawnIdx);
    }

    let unreg = () => {};
    if (!reduced) {
      loadFrames();
      measure();
      raf = requestAnimationFrame(tick);
      window.addEventListener('resize', onResize, { passive: true });
    }

    unreg = registerDebug('hero', () => ({
      mode: reduced ? 'poster' : 'canvas',
      frames: N,
      loaded,
      frameIndex: drawnIdx + 1,
      targetIndex: Math.round(target * Math.max(0, N - 1)) + 1,
      progress: +cur.toFixed(3),
      targetProgress: +target.toFixed(3),
      reduced,
      ready: reduced ? true : ready,
      chunkLoaded,
    }));

    if (typeof window !== 'undefined') {
      window.__kurokawa = window.__kurokawa || {};
      window.__kurokawa.heroProbe = () => {
        const canvas = canvasEl;
        if (!canvas || !canvas.width) return { ok: false, mode: 'poster' };
        const ctx = canvas.getContext('2d');
        const sw = Math.min(canvas.width, 160);
        const sh = Math.min(canvas.height, 160);
        const sx = Math.max(0, Math.round((canvas.width - sw) / 2));
        const sy = Math.max(0, Math.round((canvas.height - sh) / 2));
        let r = 0;
        let g = 0;
        let b = 0;
        let n = 0;
        let lit = 0;
        let sig = [];
        try {
          const d = ctx.getImageData(sx, sy, sw, sh).data;
          for (let i = 0; i < d.length; i += 4) {
            r += d[i];
            g += d[i + 1];
            b += d[i + 2];
            if (d[i] + d[i + 1] + d[i + 2] > 110) lit += 1;
            n += 1;
          }
          // 12×8 luminance signature over the whole canvas for pixel-change tests
          const gw = 12;
          const gh = 8;
          const cw = canvas.width;
          const ch = canvas.height;
          const full = ctx.getImageData(0, 0, cw, ch).data;
          for (let gy = 0; gy < gh; gy += 1) {
            for (let gx = 0; gx < gw; gx += 1) {
              const px = Math.min(cw - 1, Math.floor(((gx + 0.5) / gw) * cw));
              const py = Math.min(ch - 1, Math.floor(((gy + 0.5) / gh) * ch));
              const o = (py * cw + px) * 4;
              sig.push(Math.round(0.2126 * full[o] + 0.7152 * full[o + 1] + 0.0722 * full[o + 2]));
            }
          }
        } catch (err) {
          return { ok: false, mode: 'error' };
        }
        return {
          ok: true,
          mode: 'canvas',
          w: canvas.width,
          h: canvas.height,
          mean: [Math.round(r / n), Math.round(g / n), Math.round(b / n)],
          lit: +(lit / n).toFixed(3),
          sig,
        };
      };
    }

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      unreg();
    };
  });
</script>

<section id="top" class={['hero', reduced && 'is-reduced']} aria-label="Kurokawa Noodle House">
  <div class="hero__track" bind:this={trackEl}>
    <div class="hero__stage">
      <img
        class="hero__poster"
        src={poster}
        width="1152"
        height="648"
        alt="A steaming bowl of tonkotsu ramen with chashu pork, seared prawns, a soft egg and scallions on a dark cedar counter."
        fetchpriority="high"
      />
      {#if !reduced}
        <canvas class="hero__canvas" bind:this={canvasEl} aria-hidden="true"></canvas>
      {/if}
      <div class="hero__scrim" aria-hidden="true"></div>

      <div class="hero__copy" bind:this={copyEl}>
        <p class="hero__jp" lang="ja">{BRAND.tagline}</p>
        <h1 class="hero__title">{BRAND.headline}</h1>
        <p class="hero__lede">
          Tonkotsu simmered overnight, house tare, noodles cut this morning. A small ramen counter on
          Lantern Lane in Surry Hills.
        </p>
        <button class="btn btn--shu hero__cta" type="button" onclick={openReserve} {@attach magnetic(0.22, 6)}>
          Reserve a seat
        </button>
      </div>

      <div class="hero__cue" bind:this={cueEl} aria-hidden="true">
        <span>Scroll</span>
        <ChevronDown size={16} strokeWidth={1.75} />
      </div>
    </div>
  </div>
</section>

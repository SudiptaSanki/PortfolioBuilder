import { useEffect, useRef } from 'react';

/* --------------------------------------------------------------------------
   L2 — Live hearth ember & thermal reticle HUD (canvas 2D).
   · Embers rise from the hearth zone with a pre-rendered additive sprite.
   · Concentric thermal reticle turns slowly with a celadon heat arc.
   · Pauses when scrolled off-screen (IntersectionObserver), when the tab is
     hidden, and renders a single static frame under prefers-reduced-motion.
   -------------------------------------------------------------------------- */
export default function HearthHud({ reduced }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let visible = true;
    let embers = [];
    let seed = 7401;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    /* pre-rendered ember glow sprite */
    const sprite = document.createElement('canvas');
    sprite.width = 64;
    sprite.height = 64;
    const sctx = sprite.getContext('2d');
    if (sctx) {
      const sg = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      sg.addColorStop(0, 'rgba(255,236,196,1)');
      sg.addColorStop(0.22, 'rgba(251,146,60,0.95)');
      sg.addColorStop(0.5, 'rgba(234,88,12,0.42)');
      sg.addColorStop(1, 'rgba(234,88,12,0)');
      sctx.fillStyle = sg;
      sctx.fillRect(0, 0, 64, 64);
    }

    const spawnEmbers = () => {
      seed = 7401;
      const n = Math.round(Math.min(64, Math.max(28, W / 18)));
      embers = Array.from({ length: n }, () => ({
        x: W * (0.08 + rnd() * 0.56),
        y: H * (0.44 + rnd() * 0.56),
        r: 1.6 + rnd() * 3.6,
        speed: 0.16 + rnd() * 0.5,
        drift: (rnd() - 0.5) * 0.28,
        phase: rnd() * Math.PI * 2,
        life: rnd(),
        alpha: 0.55 + rnd() * 0.45
      }));
    };

    const drawReticle = (cx, cy, t) => {
      const base = Math.max(54, Math.min(W, H) * 0.15);
      const rot = t * 0.00016 + 0.35;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(250,247,242,0.34)';
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.arc(0, 0, base * 1.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 36; i += 1) {
        const a = (i / 36) * Math.PI * 2;
        const r1 = base * (i % 3 === 0 ? 1.06 : 1.12);
        const r2 = base * 1.24;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        ctx.strokeStyle = i % 3 === 0 ? 'rgba(234,88,12,0.78)' : 'rgba(250,247,242,0.26)';
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(250,247,242,0.44)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, base * 0.86, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(20,184,166,0.88)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, base * 0.86, -0.55, 0.62);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(234,88,12,0.92)';
      ctx.beginPath();
      ctx.arc(0, 0, base * 1.42, 2.18 + Math.sin(t * 0.001) * 0.12, 2.96 + Math.sin(t * 0.001) * 0.12);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(250,247,242,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-base * 1.78, 0); ctx.lineTo(-base * 0.62, 0);
      ctx.moveTo(base * 0.62, 0); ctx.lineTo(base * 1.78, 0);
      ctx.moveTo(0, -base * 1.78); ctx.lineTo(0, -base * 0.62);
      ctx.moveTo(0, base * 0.62); ctx.lineTo(0, base * 1.78);
      ctx.stroke();
      ctx.fillStyle = 'rgba(250,247,242,0.9)';
      ctx.beginPath();
      ctx.arc(-base * 0.86, 0, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const draw = (t) => {
      if (!W || !H) return;
      ctx.clearRect(0, 0, W, H);
      const cx = W * 0.33;
      const cy = H * 0.42;
      const base = Math.max(54, Math.min(W, H) * 0.15);

      /* heat bloom */
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const pulse = 0.72 + 0.28 * Math.sin(t * 0.0014);
      const glow = ctx.createRadialGradient(cx, cy + base * 1.5, 4, cx, cy + base * 1.5, Math.max(W, H) * 0.52);
      glow.addColorStop(0, `rgba(234,88,12,${0.22 * pulse})`);
      glow.addColorStop(0.45, `rgba(234,88,12,${0.07 * pulse})`);
      glow.addColorStop(1, 'rgba(234,88,12,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      /* embers */
      for (let i = 0; i < embers.length; i += 1) {
        const e = embers[i];
        const local = (t * 0.00005 * e.speed + e.life) % 1;
        const y = e.y - local * H * 0.64;
        const x = e.x + Math.sin(local * 8 + e.phase) * 16 + e.drift * local * 120;
        const alpha = Math.sin(local * Math.PI) * e.alpha * (0.72 + 0.28 * Math.sin(t * 0.004 + e.phase));
        const rad = e.r * (1 - local * 0.4) * 3.2;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.drawImage(sprite, x - rad, y - rad, rad * 2, rad * 2);
      }
      ctx.restore();

      drawReticle(cx, cy, t);

      /* sweeping thermal scan line */
      const scanY = cy + Math.sin(t * 0.0009) * base * 1.3;
      ctx.strokeStyle = 'rgba(20,184,166,0.42)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.moveTo(cx - base * 1.7, scanY);
      ctx.lineTo(cx + base * 1.7, scanY);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    let start = 0;
    const loop = (ts) => {
      if (!running) return;
      if (!start) start = ts;
      draw(ts - start);
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawnEmbers();
      draw(0);
    };

    const play = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      start = 0;
      canvas.dataset.running = '1';
      raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
      canvas.dataset.running = '0';
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true;
        if (visible && !reduced) play();
        else pause();
      },
      { threshold: 0.01 }
    );
    const onVis = () => {
      if (document.hidden) pause();
      else if (visible && !reduced) play();
    };

    resize();
    canvas.dataset.reduced = reduced ? '1' : '0';
    canvas.dataset.running = '0';
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(resize);
      ro.observe(canvas);
    }
    io.observe(canvas);
    if (!reduced) play();

    return () => {
      pause();
      if (ro) ro.disconnect();
      io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="hearth-hud" aria-hidden="true" data-testid="hearth-hud" />;
}

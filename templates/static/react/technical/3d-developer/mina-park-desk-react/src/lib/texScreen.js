// Screen surfaces: the laptop's glowing display (sits behind the DOM Work browser)
// and the phone's sleeping / waking wallpaper.
import { makeCanvas, rng, roundRect, addGrain, addBlotches } from './canvas.js';

export function buildScreenGlow() {
  // 16:9 laptop screen 9.0 × 5.6 world units → 1280 × 797
  const W = 1280, H = 797;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#0B1020');
  g.addColorStop(0.55, '#121C3A');
  g.addColorStop(1, '#0D1428');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // aurora glow
  const rg = ctx.createRadialGradient(W * 0.72, H * 0.24, 20, W * 0.72, H * 0.24, W * 0.55);
  rg.addColorStop(0, 'rgba(169,188,235,0.42)');
  rg.addColorStop(0.5, 'rgba(105,148,166,0.16)');
  rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);
  const rg2 = ctx.createRadialGradient(W * 0.12, H * 0.9, 10, W * 0.12, H * 0.9, W * 0.42);
  rg2.addColorStop(0, 'rgba(158,202,184,0.26)');
  rg2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg2;
  ctx.fillRect(0, 0, W, H);
  // faint code-line bars, left column
  const r = rng(5);
  for (let i = 0; i < 14; i += 1) {
    ctx.fillStyle = `rgba(199,213,250,${0.05 + r() * 0.07})`;
    roundRect(ctx, 70 + (i % 3) * 26, 110 + i * 40, 160 + r() * 300, 14, 7);
    ctx.fill();
  }
  // big ghost word
  ctx.fillStyle = 'rgba(199,213,250,0.07)';
  ctx.font = '800 220px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('work/', 560, 680);
  addGrain(ctx, W, H, 3.5, 51);
  return c;
}

export function buildPhoneWallpaper() {
  // 1.72 × 3.62 world phone; screen 1.56 × 3.44 → 640 × 1410
  const W = 640, H = 1410;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#243568');
  g.addColorStop(0.45, '#141E40');
  g.addColorStop(1, '#0B1022');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // aurora blobs
  addBlotches(ctx, W, H, { count: 8, seed: 33, colors: ['rgba(169,188,235,0.34)', 'rgba(158,202,184,0.20)', 'rgba(231,212,122,0.12)'], rMin: 0.2, rMax: 0.6 });
  // stars
  const r = rng(41);
  for (let i = 0; i < 120; i += 1) {
    ctx.fillStyle = `rgba(244,239,226,${0.25 + r() * 0.6})`;
    const s = 1 + r() * 2.6;
    ctx.beginPath();
    ctx.arc(r() * W, r() * H * 0.85, s, 0, Math.PI * 2);
    ctx.fill();
  }
  // sleepy centre mark
  ctx.fillStyle = 'rgba(244,239,226,0.86)';
  ctx.font = '800 64px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('mp', W / 2, H * 0.44);
  ctx.fillStyle = 'rgba(199,213,250,0.72)';
  ctx.font = '500 24px "JetBrains Mono", monospace';
  ctx.fillText('MINAPARK.DEV', W / 2, H * 0.44 + 44);
  ctx.fillStyle = 'rgba(244,239,226,0.5)';
  ctx.font = '600 44px "Caveat", cursive';
  ctx.fillText('tap to wake', W / 2, H * 0.52);
  // glass sheen
  const sh = ctx.createLinearGradient(0, 0, W, H * 0.7);
  sh.addColorStop(0, 'rgba(255,255,255,0.14)');
  sh.addColorStop(0.3, 'rgba(255,255,255,0.02)');
  sh.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sh;
  ctx.fillRect(0, 0, W, H);
  addGrain(ctx, W, H, 3, 61);
  // rounded corners → alpha
  ctx.globalCompositeOperation = 'destination-in';
  roundRect(ctx, 0, 0, W, H, 112);
  ctx.fillStyle = '#000';
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  return c;
}

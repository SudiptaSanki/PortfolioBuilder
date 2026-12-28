// The loupe's magnified view. Draws a 2.5× magnified patch of whatever sits under the
// brass loupe — the slide's mount and its photographic plate, or the frosted light-table
// glass between slides — into a 384 px canvas that the 3D lens disc maps directly.
import { LAYOUT, slideLocal } from './layout.js';
import { clamp, lerp } from './util.js';

const T = LAYOUT.table;
const S = 384;
const MOUNT_BG = { white: [230, 233, 236], graphite: [43, 47, 53], amber: [230, 152, 17] };
const SAFE_RGB = [118, 40, 42];

export function createLoupePainter({ canvas, slides, imgs, loupe }) {
  const ctx = canvas.getContext('2d');
  let lastKey = '';
  let noisePattern = null;

  // tiny mount-grain tile so magnified mounts keep a papery tooth
  {
    const nc = document.createElement('canvas');
    nc.width = 64;
    nc.height = 64;
    const ng = nc.getContext('2d');
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < 520; i += 1) {
      ng.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${(rnd() * 0.08).toFixed(3)})` : `rgba(0,0,0,${(rnd() * 0.1).toFixed(3)})`;
      ng.fillRect(rnd() * 64, rnd() * 64, 1.4, 1.4);
    }
    noisePattern = ctx.createPattern(nc, 'repeat');
  }

  // lx, lz: loupe centre in table-local coords. lt: 1 = 5500K on, 0 = safelight red.
  function paint(lx, lz, lt, force = false) {
    const key = `${lx.toFixed(3)}|${lz.toFixed(3)}|${lt.toFixed(2)}`;
    if (!force && key === lastKey) return false;
    lastKey = key;

    const zoom = loupe.zoom;
    const half = loupe.lensR / zoom; // world half-extent shown across the lens
    const ppu = S / (half * 2); // canvas px per world unit
    const x0 = lx - half;
    const z0 = lz - half;

    // base: frosted glass, bright when on, deep red when on safelight
    const gOn = [243, 247, 250];
    const gSafe = [92, 24, 27];
    const gb = [lerp(gSafe[0], gOn[0], lt), lerp(gSafe[1], gOn[1], lt), lerp(gSafe[2], gOn[2], lt)];
    ctx.fillStyle = `rgb(${gb[0] | 0},${gb[1] | 0},${gb[2] | 0})`;
    ctx.fillRect(0, 0, S, S);
    // faint diffusion unevenness
    const grad = ctx.createRadialGradient(S * 0.42, S * 0.4, 20, S * 0.5, S * 0.5, S * 0.75);
    grad.addColorStop(0, 'rgba(255,255,255,0.10)');
    grad.addColorStop(1, 'rgba(0,0,0,0.06)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, S, S);

    // which slide is under the lens?
    let under = null;
    for (let i = 0; i < slides.length; i += 1) {
      const c = slideLocal(i);
      const hx = slides[i].square ? T.sqMount / 2 : T.mountW / 2;
      const hz = slides[i].square ? T.sqMount / 2 : T.mountD / 2;
      if (Math.abs(lx - c.x) <= hx && Math.abs(lz - c.z) <= hz) {
        under = { i, cx: c.x, cz: c.z, hx, hz };
        break;
      }
    }

    if (under) {
      const s = slides[under.i];
      const mb = MOUNT_BG[s.mount] || MOUNT_BG.white;
      // safelight: mounts fall away into a dark, red-washed tone
      const mr = [lerp(mb[0] * 0.3 + 40, mb[0], lt), lerp(mb[1] * 0.16 + 8, mb[1], lt), lerp(mb[2] * 0.16 + 8, mb[2], lt)];
      ctx.fillStyle = `rgb(${mr[0] | 0},${mr[1] | 0},${mr[2] | 0})`;
      ctx.fillRect(0, 0, S, S);
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = noisePattern;
      ctx.fillRect(0, 0, S, S);
      ctx.restore();

      const winW = s.square ? T.sqWin : T.winW;
      const winH = s.square ? T.sqWin : T.winH;
      const wl = under.cx - winW / 2;
      const wt = under.cz - winH / 2;
      // window in canvas px (may fall partly outside the 384 canvas)
      const dx = (wl - x0) * ppu;
      const dy = (wt - z0) * ppu;
      const dw = winW * ppu;
      const dh = winH * ppu;
      ctx.save();
      ctx.beginPath();
      ctx.rect(dx, dy, dw, dh);
      ctx.clip();
      const img = imgs[under.i];
      if (img) {
        try {
          if (lt < 0.999) {
            ctx.filter = `saturate(${0.55 + 0.45 * lt}) brightness(${0.42 + 0.58 * lt})`;
          }
          ctx.drawImage(img, dx, dy, dw, dh);
          ctx.filter = 'none';
        } catch (e) {
          /* image not ready yet */
        }
      }
      // backlight bloom over the plate
      if (lt > 0.01) {
        const bl = ctx.createRadialGradient(dx + dw * 0.45, dy + dh * 0.42, 10, dx + dw * 0.5, dy + dh * 0.5, dw * 0.75);
        bl.addColorStop(0, `rgba(255,255,255,${(0.10 * lt).toFixed(3)})`);
        bl.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = bl;
        ctx.fillRect(dx, dy, dw, dh);
      }
      if (lt < 0.999) {
        ctx.fillStyle = `rgba(150,26,28,${(0.42 * (1 - lt)).toFixed(3)})`;
        ctx.fillRect(dx, dy, dw, dh);
      }
      ctx.restore();
      // window lip shadow
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.lineWidth = 3;
      ctx.strokeRect(dx, dy, dw, dh);
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(dx + 2.5, dy + 2.5, dw - 5, dh - 5);
    }

    // safelight wash on the glass (outside the slide window)
    if (lt < 0.999) {
      ctx.fillStyle = `rgba(70,12,14,${(0.28 * (1 - lt)).toFixed(3)})`;
      ctx.fillRect(0, 0, S, S);
    }

    // soft edge darkening toward the lens rim so the circle reads as curved glass
    const rim = ctx.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.5);
    rim.addColorStop(0, 'rgba(0,0,0,0)');
    rim.addColorStop(0.85, 'rgba(0,0,0,0.05)');
    rim.addColorStop(1, 'rgba(0,0,0,0.34)');
    ctx.fillStyle = rim;
    ctx.fillRect(0, 0, S, S);
    return true;
  }

  return { paint, reset: () => { lastKey = ''; } };
}

export function clampLoupe(lx, lz) {
  const mx = T.glassW / 2 - 0.62;
  const mz = T.glassD / 2 - 0.6;
  return { x: clamp(lx, -mx, mx), z: clamp(lz, -mz, mz) };
}

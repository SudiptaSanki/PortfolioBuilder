/* Solstice Arcade — isometric canvas engine
   Shared by the staircase hero and the trophy cabinet. */

export const COS = Math.cos(Math.PI / 6);
export const SIN = 0.5;

export const TONES = {
  standard: { top: '#DCE3EF', mid: '#A9B6CE', dark: '#74849F', glow: 'rgba(220,227,239,.5)', ink: '#8493AD' },
  rare: { top: '#E2FBB2', mid: '#A3E635', dark: '#5F8A0F', glow: 'rgba(163,230,53,.55)', ink: '#A3E635' },
  epic: { top: '#FBCFE8', mid: '#EC4899', dark: '#96195A', glow: 'rgba(236,72,153,.6)', ink: '#EC4899' },
  mythic: { top: '#FFFFFF', mid: '#DCE7FF', dark: '#8FA9DC', glow: 'rgba(241,245,249,.85)', ink: '#F1F5F9' }
};

export function projector(scale, ox, oy) {
  return (x, y, z = 0) => [ox + (x - y) * COS * scale, oy + (x + y) * SIN * scale - z * scale];
}

export function poly(ctx, pts, fill, stroke, lw = 1) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function makeBox(ctx, p) {
  return function box(x, y, z, w, d, h, tone, opts = {}) {
    const top = tone.top, mid = tone.mid, dark = tone.dark;
    const alpha = opts.alpha ?? 1;
    ctx.globalAlpha = alpha;
    // top
    poly(ctx, [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)], opts.topColor || top);
    // right (y+d)
    poly(ctx, [p(x, y + d, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x, y + d, z)], opts.midColor || mid);
    // left (x+w)
    poly(ctx, [p(x + w, y, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x + w, y, z)], opts.darkColor || dark);
    if (opts.edge) {
      ctx.globalAlpha = alpha * 0.6;
      ctx.strokeStyle = opts.edge;
      ctx.lineWidth = 0.7;
      poly(ctx, [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)], null, opts.edge, 0.7);
      ctx.globalAlpha = alpha;
    }
    ctx.globalAlpha = 1;
  };
}

function ellipseOn(ctx, p, x, y, z, rx, fill, ry = null) {
  const [cx, cy] = p(x, y, z);
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry ?? rx * SIN, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

/* ------------------------------------------------------------
   Trophy silhouettes, built from iso primitives.
   size = px per world unit; base point sits on the shelf.
   ------------------------------------------------------------ */
export function drawTrophy(ctx, kind, tone, cx, baseY, size, opts = {}) {
  const p = projector(size, cx, baseY);
  const box = makeBox(ctx, p);
  const locked = !!opts.locked;
  const t = opts.t ?? 0;

  ctx.save();
  if (!locked) {
    ctx.shadowColor = tone.glow;
    ctx.shadowBlur = opts.blur ?? size * 0.5;
  }
  const ink = locked ? 'rgba(241,245,249,.4)' : null;
  const T = locked
    ? { top: 'rgba(241,245,249,.22)', mid: 'rgba(241,245,249,.15)', dark: 'rgba(241,245,249,.10)' }
    : tone;

  const cx0 = -0.36, cy0 = -0.26;

  const SPRITE_DROP = { flame: 0.15, skull: 0.18, heart: -0.03, medal: 0.12, gem: 0, shield: -0.28, star: -0.29 };
  const sprite = (drawFn) => {
    const [bx, by] = p(0, 0, 0);
    const drop = (SPRITE_DROP[kind] || 0) * size;
    ctx.save();
    ctx.translate(bx, by + drop);
    drawFn(size, tone, locked);
    ctx.restore();
  };

  switch (kind) {
    case 'cartridge': {
      box(cx0, cy0, 0, 0.72, 0.52, 0.14, T);                 // plinth
      box(cx0 + 0.06, cy0 + 0.02, 0.14, 0.6, 0.1, 0.78, T);  // cartridge slab (upright)
      if (!locked) {
        box(cx0 + 0.08, cy0 + 0.03, 0.72, 0.56, 0.02, 0.14, { top: tone.top, mid: tone.dark, dark: tone.dark });
        const [lx, ly] = p(cx0 + 0.1, cy0 + 0.13, 0.56);
        ctx.fillStyle = 'rgba(7,13,31,.75)';
        ctx.fillRect(lx, ly, size * 0.46, size * 0.1);
        ctx.fillStyle = tone.ink;
        ctx.fillRect(lx, ly, size * 0.46, size * 0.022);
      }
      break;
    }
    case 'floppy': {
      box(cx0, cy0, 0, 0.72, 0.5, 0.1, T);
      box(cx0 + 0.05, cy0 + 0.02, 0.1, 0.62, 0.46, 0.06, T);
      box(cx0 + 0.07, cy0 + 0.04, 0.16, 0.58, 0.42, 0.5, T);
      if (!locked) {
        const [sx, sy] = p(cx0 + 0.18, cy0 + 0.06, 0.48);
        ctx.fillStyle = 'rgba(7,13,31,.6)';
        ctx.fillRect(sx, sy, size * 0.3, size * 0.22);
        ctx.fillStyle = tone.top;
        ctx.fillRect(sx + size * 0.05, sy + size * 0.04, size * 0.2, size * 0.05);
      }
      break;
    }
    case 'cup': {
      box(cx0, cy0, 0, 0.72, 0.5, 0.12, T);
      box(-0.07, -0.06, 0.12, 0.14, 0.12, 0.3, T);
      const [bx, by] = p(0, 0, 0.42);
      ctx.beginPath();
      ctx.moveTo(bx - size * 0.26, by);
      ctx.lineTo(bx + size * 0.26, by);
      ctx.lineTo(bx + size * 0.16, by - size * 0.34);
      ctx.lineTo(bx - size * 0.16, by - size * 0.34);
      ctx.closePath();
      ctx.fillStyle = locked ? 'rgba(241,245,249,.05)' : tone.mid;
      ctx.fill();
      ellipseOn(ctx, p, 0, 0, 0.76, size * 0.16, locked ? 'rgba(241,245,249,.08)' : tone.top);
      if (!locked) {
        ctx.strokeStyle = 'rgba(7,13,31,.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx - size * 0.2, by - size * 0.1);
        ctx.lineTo(bx + size * 0.2, by - size * 0.1);
        ctx.stroke();
      }
      break;
    }
    case 'hourglass': {
      box(cx0, cy0, 0, 0.72, 0.5, 0.1, T);
      const [bx, by] = p(0, 0, 0.1);
      ctx.beginPath();
      ctx.moveTo(bx - size * 0.2, by);
      ctx.lineTo(bx + size * 0.2, by);
      ctx.lineTo(bx + size * 0.045, by - size * 0.42);
      ctx.lineTo(bx + size * 0.2, by - size * 0.84);
      ctx.lineTo(bx - size * 0.2, by - size * 0.84);
      ctx.lineTo(bx - size * 0.045, by - size * 0.42);
      ctx.closePath();
      ctx.fillStyle = locked ? 'rgba(241,245,249,.05)' : 'rgba(241,245,249,.16)';
      ctx.fill();
      if (!locked) {
        ctx.strokeStyle = tone.mid;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.fillStyle = tone.mid;
        ctx.beginPath();
        ctx.moveTo(bx - size * 0.11, by - size * 0.02);
        ctx.lineTo(bx + size * 0.11, by - size * 0.02);
        ctx.lineTo(bx, by - size * 0.14);
        ctx.closePath();
        ctx.fill();
      }
      box(cx0 + 0.02, cy0 + 0.02, 0.94, 0.68, 0.44, 0.06, T);
      break;
    }
    case 'cassette': {
      box(cx0, cy0, 0, 0.72, 0.5, 0.09, T);
      box(cx0 + 0.02, cy0 + 0.04, 0.09, 0.68, 0.3, 0.44, T);
      if (!locked) {
        const [ax, ay] = p(0.16, -0.06, 0.32);
        const [bx2, by2] = p(0.5, -0.06, 0.32);
        [ax, bx2].forEach((x) => {
          ctx.beginPath();
          ctx.arc(x, ay, size * 0.055, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(7,13,31,.5)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x, ay, size * 0.02, 0, Math.PI * 2);
          ctx.fillStyle = tone.top;
          ctx.fill();
        });
        ctx.fillStyle = tone.ink;
        ctx.fillRect(ax - size * 0.02, ay + size * 0.14, bx2 - ax + size * 0.04, size * 0.035);
      }
      break;
    }
    case 'joystick': {
      box(cx0, cy0, 0, 0.74, 0.52, 0.12, T);
      box(-0.1, -0.08, 0.12, 0.2, 0.16, 0.1, T);
      const [sx, sy] = p(0, 0, 0.22);
      const [ex, ey] = p(0.1, 0.06, 0.78);
      ctx.strokeStyle = locked ? 'rgba(241,245,249,.2)' : tone.dark;
      ctx.lineWidth = size * 0.045;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ex, ey, size * 0.09, 0, Math.PI * 2);
      ctx.fillStyle = locked ? 'rgba(241,245,249,.06)' : tone.mid;
      ctx.fill();
      if (!locked) {
        ctx.beginPath();
        ctx.arc(ex - size * 0.03, ey - size * 0.03, size * 0.03, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,.5)';
        ctx.fill();
      }
      const [b1x, b1y] = p(0.42, 0.14, 0.2);
      ctx.beginPath(); ctx.arc(b1x, b1y, size * 0.05, 0, Math.PI * 2); ctx.fillStyle = locked ? 'rgba(241,245,249,.06)' : tone.mid; ctx.fill();
      const [b2x, b2y] = p(0.5, -0.05, 0.2);
      ctx.beginPath(); ctx.arc(b2x, b2y, size * 0.04, 0, Math.PI * 2); ctx.fillStyle = locked ? 'rgba(241,245,249,.06)' : tone.dark; ctx.fill();
      break;
    }
    case 'stack': {
      const layers = 4;
      for (let i = 0; i < layers; i++) {
        const z = i * 0.13;
        ctx.beginPath();
        const [ecx, ecy] = p(0, 0, z + 0.13);
        ctx.ellipse(ecx, ecy, size * 0.28, size * 0.14, 0, 0, Math.PI);
        ctx.lineTo(ecx - size * 0.28, ecy - size * 0.04);
        ctx.ellipse(ecx, ecy - size * 0.04, size * 0.28, size * 0.14, 0, Math.PI, 0, true);
        ctx.closePath();
        ctx.fillStyle = locked ? 'rgba(241,245,249,.05)' : (i % 2 ? tone.mid : tone.dark);
        ctx.fill();
        ellipseOn(ctx, p, 0, 0, z + 0.13, size * 0.28, locked ? 'rgba(241,245,249,.08)' : tone.top);
        ctx.strokeStyle = locked ? 'rgba(241,245,249,.15)' : 'rgba(7,13,31,.3)';
        ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.ellipse(ecx, ecy, size * 0.28, size * 0.14, 0, 0, Math.PI * 2); ctx.stroke();
      }
      break;
    }
    case 'die': {
      box(cx0, cy0, 0, 0.7, 0.5, 0.1, T);
      box(-0.26, -0.2, 0.1, 0.52, 0.5, 0.5, T);
      if (!locked) {
        const pip = (x, y, z) => {
          const [px, py] = p(x, y, z);
          ctx.beginPath(); ctx.arc(px, py, size * 0.035, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(7,13,31,.55)'; ctx.fill();
        };
        pip(0, 0.3, 0.42); pip(0, 0.3, 0.28);
        pip(0.2, 0.3, 0.35);
      }
      break;
    }
    case 'rocket': {
      box(cx0, cy0, 0, 0.72, 0.5, 0.1, T);
      const [bx, by] = p(0, 0, 0.1);
      ctx.beginPath();
      ctx.moveTo(bx - size * 0.13, by);
      ctx.lineTo(bx - size * 0.13, by - size * 0.55);
      ctx.lineTo(bx, by - size * 0.9);
      ctx.lineTo(bx + size * 0.13, by - size * 0.55);
      ctx.lineTo(bx + size * 0.13, by);
      ctx.closePath();
      ctx.fillStyle = locked ? 'rgba(241,245,249,.05)' : tone.mid;
      ctx.fill();
      if (!locked) {
        ctx.beginPath();
        ctx.moveTo(bx + size * 0.13, by - size * 0.55);
        ctx.lineTo(bx + size * 0.26, by - size * 0.3);
        ctx.lineTo(bx + size * 0.13, by - size * 0.2);
        ctx.closePath();
        ctx.fillStyle = tone.dark;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(bx, by - size * 0.5, size * 0.06, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(7,13,31,.55)';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(bx - size * 0.09, by);
        ctx.lineTo(bx + size * 0.09, by);
        ctx.lineTo(bx, by + size * 0.16);
        ctx.closePath();
        ctx.fillStyle = tone.top;
        ctx.fill();
      }
      break;
    }
    case 'crown': {
      box(cx0, cy0, 0, 0.74, 0.52, 0.12, T);
      const [bx, by] = p(0, 0, 0.12);
      ctx.beginPath();
      ctx.moveTo(bx - size * 0.3, by);
      ctx.lineTo(bx + size * 0.3, by);
      ctx.lineTo(bx + size * 0.24, by - size * 0.42);
      ctx.lineTo(bx + size * 0.12, by - size * 0.24);
      ctx.lineTo(bx, by - size * 0.52);
      ctx.lineTo(bx - size * 0.12, by - size * 0.24);
      ctx.lineTo(bx - size * 0.24, by - size * 0.42);
      ctx.closePath();
      ctx.fillStyle = locked ? 'rgba(241,245,249,.05)' : tone.mid;
      ctx.fill();
      if (!locked) {
        ctx.fillStyle = tone.top;
        [-0.24, 0, 0.24].forEach((dx, i) => {
          ctx.beginPath();
          ctx.arc(bx + size * dx, by - size * (i === 1 ? 0.52 : 0.42), size * 0.045, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = 'rgba(7,13,31,.35)';
        ctx.fillRect(bx - size * 0.28, by - size * 0.14, size * 0.56, size * 0.06);
      }
      break;
    }
    case 'handheld': {
      box(cx0, cy0, 0, 0.72, 0.5, 0.1, T);
      box(-0.34, -0.24, 0.1, 0.68, 0.48, 0.56, T);
      if (!locked) {
        const [sx, sy] = p(-0.26, -0.18, 0.56);
        ctx.fillStyle = 'rgba(7,13,31,.7)';
        ctx.fillRect(sx, sy, size * 0.3, size * 0.2);
        ctx.fillStyle = tone.ink;
        ctx.fillRect(sx + size * 0.03, sy + size * 0.03, size * 0.24, size * 0.03);
        const [dx, dy] = p(0.03, -0.05, 0.2);
        ctx.fillStyle = tone.dark;
        ctx.fillRect(dx, dy, size * 0.09, size * 0.08);
        const [ax, ay] = p(0.28, -0.1, 0.24);
        ctx.beginPath(); ctx.arc(ax, ay, size * 0.04, 0, Math.PI * 2); ctx.fillStyle = tone.top; ctx.fill();
      }
      break;
    }
    case 'shield': {
      sprite((s, tn, lk) => {
        ctx.beginPath();
        const w = s * 0.62, h = s * 0.92;
        ctx.moveTo(0, -h);
        ctx.lineTo(w, -h * 0.62);
        ctx.lineTo(w * 0.86, -h * 0.2);
        ctx.quadraticCurveTo(w * 0.7, h * 0.42, 0, h * 0.28);
        ctx.quadraticCurveTo(-w * 0.7, h * 0.42, -w * 0.86, -h * 0.2);
        ctx.lineTo(-w, -h * 0.62);
        ctx.closePath();
        if (lk) { ctx.strokeStyle = 'rgba(241,245,249,.22)'; ctx.lineWidth = 1.5; ctx.stroke(); }
        else {
          const g = ctx.createLinearGradient(-w, -h, w, h);
          g.addColorStop(0, tn.top); g.addColorStop(.5, tn.mid); g.addColorStop(1, tn.dark);
          ctx.fillStyle = g; ctx.fill();
          ctx.strokeStyle = 'rgba(7,13,31,.3)'; ctx.lineWidth = 1; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, -h * 0.7); ctx.lineTo(0, h * 0.2);
          ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.stroke();
        }
      });
      break;
    }
    case 'star': {
      sprite((s, tn, lk) => {
        const R = s * 0.5, r = R * 0.44;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const rad = i % 2 ? r : R;
          const x = Math.cos(a) * rad, y = Math.sin(a) * rad;
          i ? ctx.lineTo(x, y - R * 0.42) : ctx.moveTo(x, y - R * 0.42);
        }
        ctx.closePath();
        if (lk) { ctx.strokeStyle = 'rgba(241,245,249,.22)'; ctx.lineWidth = 1.5; ctx.stroke(); }
        else {
          const g = ctx.createLinearGradient(0, -R, 0, R);
          g.addColorStop(0, tn.top); g.addColorStop(1, tn.dark);
          ctx.fillStyle = g; ctx.fill();
          ctx.strokeStyle = 'rgba(7,13,31,.25)'; ctx.lineWidth = 1; ctx.stroke();
        }
      });
      break;
    }
    case 'flame': {
      sprite((s, tn, lk) => {
        const h = s * 0.86;
        ctx.beginPath();
        ctx.moveTo(0, -h * 0.15);
        ctx.bezierCurveTo(h * 0.42, -h * 0.2, h * 0.3, -h * 0.62, 0, -h * 0.95);
        ctx.bezierCurveTo(-h * 0.3, -h * 0.6, -h * 0.44, -h * 0.2, 0, -h * 0.15);
        ctx.fillStyle = lk ? 'rgba(241,245,249,.06)' : tn.mid;
        ctx.fill();
        if (!lk) {
          ctx.beginPath();
          ctx.moveTo(0, -h * 0.2);
          ctx.bezierCurveTo(h * 0.2, -h * 0.32, h * 0.15, -h * 0.5, 0, -h * 0.66);
          ctx.bezierCurveTo(-h * 0.15, -h * 0.5, -h * 0.2, -h * 0.32, 0, -h * 0.2);
          ctx.fillStyle = tn.top;
          ctx.fill();
        }
      });
      break;
    }
    case 'skull': {
      sprite((s, tn, lk) => {
        const r = s * 0.3;
        ctx.beginPath();
        ctx.arc(0, -s * 0.55, r, Math.PI * 0.95, Math.PI * 0.05);
        ctx.lineTo(r * 0.6, -s * 0.18);
        ctx.lineTo(-r * 0.6, -s * 0.18);
        ctx.closePath();
        ctx.fillStyle = lk ? 'rgba(241,245,249,.06)' : tn.mid;
        ctx.fill();
        if (!lk) {
          ctx.fillStyle = 'rgba(7,13,31,.8)';
          ctx.beginPath(); ctx.arc(-r * 0.4, -s * 0.55, r * 0.22, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(r * 0.4, -s * 0.55, r * 0.22, 0, Math.PI * 2); ctx.fill();
          ctx.fillRect(-r * 0.08, -s * 0.42, r * 0.16, r * 0.2);
          ctx.fillStyle = tn.top;
          ctx.fillRect(-r * 0.5, -s * 0.24, r * 0.28, r * 0.12);
          ctx.fillRect(r * 0.22, -s * 0.24, r * 0.28, r * 0.12);
        } else {
          ctx.strokeStyle = 'rgba(241,245,249,.22)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      });
      break;
    }
    case 'heart': {
      sprite((s, tn, lk) => {
        const k = s * 0.36;
        ctx.beginPath();
        ctx.moveTo(0, -k * 0.2 + s * 0.1);
        ctx.bezierCurveTo(-k * 1.5, -k * 1.2, -k * 0.6, -k * 2.1, 0, -k * 1.35);
        ctx.bezierCurveTo(k * 0.6, -k * 2.1, k * 1.5, -k * 1.2, 0, -k * 0.2 + s * 0.1);
        ctx.closePath();
        ctx.fillStyle = lk ? 'rgba(241,245,249,.06)' : tn.mid;
        ctx.fill();
        if (!lk) {
          ctx.strokeStyle = 'rgba(255,255,255,.45)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(-k * 0.6, -k * 1.3);
          ctx.quadraticCurveTo(-k * 0.5, -k * 1.6, -k * 0.2, -k * 1.5);
          ctx.stroke();
        }
      });
      break;
    }
    case 'medal': {
      box(cx0, cy0, 0, 0.7, 0.5, 0.1, T);
      sprite((s, tn, lk) => {
        const r = s * 0.3, cy = -s * 0.42;
        ctx.fillStyle = lk ? 'rgba(241,245,249,.05)' : tone.dark;
        ctx.beginPath();
        ctx.moveTo(-r * 0.5, cy - r); ctx.lineTo(-r * 1.1, cy - r * 1.9);
        ctx.lineTo(-r * 0.4, cy - r * 1.7); ctx.lineTo(0, cy - r); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(r * 0.5, cy - r); ctx.lineTo(r * 1.1, cy - r * 1.9);
        ctx.lineTo(r * 0.4, cy - r * 1.7); ctx.lineTo(0, cy - r); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.arc(0, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = lk ? 'rgba(241,245,249,.06)' : tn.mid; ctx.fill();
        if (!lk) {
          ctx.beginPath(); ctx.arc(0, cy, r * 0.62, 0, Math.PI * 2);
          ctx.strokeStyle = tn.top; ctx.lineWidth = 1.4; ctx.stroke();
        }
      });
      break;
    }
    case 'gem': {
      sprite((s, tn, lk) => {
        const h = s * 0.5, w = s * 0.5;
        const g = ctx.createLinearGradient(-w, -s * 0.9, w, 0);
        g.addColorStop(0, lk ? 'rgba(241,245,249,.06)' : tn.top);
        g.addColorStop(.6, lk ? 'rgba(241,245,249,.04)' : tn.mid);
        g.addColorStop(1, lk ? 'rgba(241,245,249,.03)' : tn.dark);
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.95);
        ctx.lineTo(w, -s * 0.5);
        ctx.lineTo(w * 0.6, 0);
        ctx.lineTo(-w * 0.6, 0);
        ctx.lineTo(-w, -s * 0.5);
        ctx.closePath();
        ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = lk ? 'rgba(241,245,249,.22)' : 'rgba(255,255,255,.5)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.95); ctx.lineTo(0, 0);
        ctx.moveTo(-w, -s * 0.5); ctx.lineTo(w * 0.6, 0);
        ctx.moveTo(w, -s * 0.5); ctx.lineTo(-w * 0.6, 0);
        ctx.stroke();
      });
      break;
    }
    default: {
      box(cx0, cy0, 0, 0.7, 0.5, 0.7, T);
    }
  }

  // locked marker: dashed plinth ring
  if (locked) {
    const [rx, ry] = p(0, 0, 0.02);
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = 'rgba(241,245,249,.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(rx, ry, size * 0.34, size * 0.17, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();
}

/* ------------------------------------------------------------
   Cabinet scene
   ------------------------------------------------------------ */
export const CABINET = { W: 6.6, D: 1.3, shelves: [0.18, 1.38, 2.58], slots: 6, topZ: 3.42 };

export function cabinetSlots() {
  const out = [];
  for (let s = 0; s < 3; s++) {
    for (let i = 0; i < 6; i++) {
      out.push({ x: 0.62 + i * 1.0, y: 0.62, z: CABINET.shelves[s], shelf: s, i });
    }
  }
  return out;
}

export function fitScene(w, h, W, D, topZ, pad = 0.92) {
  const projW = (W + D) * COS;
  const projH = (W + D) * SIN + topZ;
  const scale = Math.min((w * pad) / projW, (h * pad) / projH);
  return scale;
}

export function drawCabinet(ctx, w, h, opts) {
  const { hoverIndex = -1, activeIndex = -1, tones, kinds, earned, time = 0, dimAll = false, dimmed = null } = opts;
  ctx.clearRect(0, 0, w, h);

  // ambient wash
  const g0 = ctx.createRadialGradient(w * 0.52, h * 0.2, 20, w * 0.52, h * 0.2, w * 0.7);
  g0.addColorStop(0, 'rgba(236,72,153,.16)');
  g0.addColorStop(0.5, 'rgba(61,32,90,.10)');
  g0.addColorStop(1, 'rgba(7,13,31,0)');
  ctx.fillStyle = g0;
  ctx.fillRect(0, 0, w, h);

  const W = Math.min(w * (w < 520 ? 0.94 : 0.78), 800);
  const H = Math.min(h * 0.9, 470);
  const x0 = Math.max(14, (w - W) / 2 + Math.min(70, w * 0.05));
  const y0 = (h - H) / 2;
  const padX = W * 0.045;
  const dxs = W * 0.018, dys = H * 0.03;

  // cabinet top + side (3/4 depth)
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0 + dxs, y0 - dys);
  ctx.lineTo(x0 + W + dxs, y0 - dys);
  ctx.lineTo(x0 + W, y0);
  ctx.closePath();
  ctx.fillStyle = '#22345C';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x0 + W, y0);
  ctx.lineTo(x0 + W + dxs, y0 - dys);
  ctx.lineTo(x0 + W + dxs, y0 + H - dys);
  ctx.lineTo(x0 + W, y0 + H);
  ctx.closePath();
  ctx.fillStyle = '#0A1530';
  ctx.fill();

  // cabinet body
  const bg = ctx.createLinearGradient(x0, y0, x0, y0 + H);
  bg.addColorStop(0, '#101E3E');
  bg.addColorStop(0.55, '#0B1734');
  bg.addColorStop(1, '#070F26');
  ctx.fillStyle = bg;
  ctx.fillRect(x0, y0, W, H);
  ctx.strokeStyle = 'rgba(241,245,249,.16)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x0 + 0.5, y0 + 0.5, W - 1, H - 1);

  // title plate
  const plateH = H * 0.1;
  ctx.fillStyle = 'rgba(236,72,153,.10)';
  ctx.fillRect(x0, y0, W, plateH);
  ctx.fillStyle = 'rgba(241,245,249,.55)';
  ctx.font = `${Math.max(8, W * 0.013)}px "Commit Mono", monospace`;
  ctx.textAlign = 'left';
  ctx.fillText('SOLSTICE ARCADE · TROPHY CABINET · 2026', x0 + padX * 0.7, y0 + plateH * 0.64);
  if (W > 470) {
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(163,230,53,.7)';
    ctx.fillText(earned.filter(Boolean).length + ' / 18 EARNED', x0 + W - padX * 0.7, y0 + plateH * 0.64);
    ctx.textAlign = 'left';
  }
  ctx.fillStyle = 'rgba(236,72,153,.6)';
  ctx.fillRect(x0, y0 + plateH, W, 1);

  // glass reflection
  const glass = ctx.createLinearGradient(x0, y0, x0 + W * 0.7, y0 + H);
  glass.addColorStop(0, 'rgba(241,245,249,.05)');
  glass.addColorStop(0.35, 'rgba(241,245,249,.012)');
  glass.addColorStop(1, 'rgba(241,245,249,0)');
  ctx.fillStyle = glass;
  ctx.fillRect(x0, y0 + plateH, W, H - plateH);

  const shelfYs = [0.36, 0.63, 0.90].map((f) => y0 + H * f);
  const slotW = (W - padX * 2) / 6;
  const trophySize = Math.min(slotW * 0.56, (shelfYs[1] - shelfYs[0]) * 0.56);
  const hits = [];

  // back spotlights
  shelfYs.forEach((sy, k) => {
    const gl = ctx.createRadialGradient(x0 + W * 0.5, sy - H * 0.14, 8, x0 + W * 0.5, sy - H * 0.14, W * 0.42);
    gl.addColorStop(0, k === 2 ? 'rgba(236,72,153,.10)' : 'rgba(163,230,53,.055)');
    gl.addColorStop(1, 'rgba(7,13,31,0)');
    ctx.fillStyle = gl;
    ctx.fillRect(x0, sy - H * 0.3, W, H * 0.3);
  });

  shelfYs.forEach((sy, shelf) => {
    // shelf plane with iso depth
    const sx0 = x0 + padX, sx1 = x0 + W - padX;
    ctx.beginPath();
    ctx.moveTo(sx0, sy);
    ctx.lineTo(sx0 + dxs * 2.2, sy - dys * 0.55);
    ctx.lineTo(sx1 + dxs * 2.2, sy - dys * 0.55);
    ctx.lineTo(sx1, sy);
    ctx.closePath();
    const sg = ctx.createLinearGradient(0, sy - dys, 0, sy + 6);
    sg.addColorStop(0, '#1D3059');
    sg.addColorStop(1, '#12224A');
    ctx.fillStyle = sg;
    ctx.fill();
    // LED strip on the front edge
    ctx.fillStyle = shelf === 2 ? 'rgba(236,72,153,.85)' : 'rgba(163,230,53,.55)';
    ctx.fillRect(sx0, sy - 1, sx1 - sx0, 1.6);
    // shelf lip
    ctx.fillStyle = '#0D1936';
    ctx.fillRect(sx0, sy + 1.6, sx1 - sx0, 5);

    for (let i = 0; i < 6; i++) {
      const idx = shelf * 6 + i;
      const cx = sx0 + slotW * (i + 0.5);
      const baseY = sy - 1;
      const tone = tones[idx] || TONES.standard;
      const isHover = idx === hoverIndex;
      const isActive = idx === activeIndex;
      const isDim = (dimAll && hoverIndex !== -1 && !isHover) || (dimmed && dimmed[idx]);

      // plinth shadow
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 2, trophySize * 0.42, trophySize * 0.13, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,.4)';
      ctx.fill();

      if (isHover || isActive) {
        ctx.beginPath();
        ctx.ellipse(cx, baseY + 2, trophySize * 0.5, trophySize * 0.16, 0, 0, Math.PI * 2);
        ctx.strokeStyle = isActive ? 'rgba(236,72,153,.95)' : 'rgba(163,230,53,.8)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        const gl = ctx.createRadialGradient(cx, baseY - trophySize * 0.5, 2, cx, baseY - trophySize * 0.5, trophySize * 0.95);
        gl.addColorStop(0, isActive ? 'rgba(236,72,153,.22)' : 'rgba(163,230,53,.16)');
        gl.addColorStop(1, 'rgba(7,13,31,0)');
        ctx.fillStyle = gl;
        ctx.fillRect(cx - trophySize, baseY - trophySize * 1.5, trophySize * 2, trophySize * 1.9);
      }

      ctx.save();
      if (isDim) ctx.globalAlpha = 0.24;
      const bob = earned[idx] ? Math.sin(time * 0.0015 + idx * 0.6) * 2 : 0;
      drawTrophy(ctx, kinds[idx] || 'cup', tone,
        cx, baseY + bob, trophySize, { locked: !earned[idx], blur: isHover || isActive ? trophySize * 0.4 : trophySize * 0.14 });
      ctx.restore();

      hits.push({ x: cx, y: baseY - trophySize * 0.5, r: trophySize * 0.62 });
    }
  });

  // dust
  if (!dimAll) {
    for (let i = 0; i < 18; i++) {
      const x = x0 + ((i * 173.3 + time * 0.01) % W);
      const y = y0 + ((i * 97.7 + Math.sin(time * 0.0005 + i) * 26) % H);
      ctx.beginPath();
      ctx.arc(x, y, i % 4 === 0 ? 1.5 : 1, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(163,230,53,.4)' : 'rgba(241,245,249,.16)';
      ctx.fill();
    }
  }

  // corner brackets
  ctx.strokeStyle = 'rgba(241,245,249,.22)';
  ctx.lineWidth = 1;
  const corner = (cx, cy, sx, sy) => {
    ctx.beginPath();
    ctx.moveTo(cx + sx * 12, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + sy * 12);
    ctx.stroke();
  };
  corner(x0 + 8, y0 + plateH + 8, 1, 1);
  corner(x0 + W - 8, y0 + plateH + 8, -1, 1);
  corner(x0 + 8, y0 + H - 8, 1, -1);
  corner(x0 + W - 8, y0 + H - 8, -1, -1);

  return hits;
}

/* ------------------------------------------------------------
   Hero tiles
   ------------------------------------------------------------ */
export function fitBounds(w, h, pts, pad = 0.9) {
  const proj = pts.map(([x, y, z]) => [(x - y) * COS, (x + y) * SIN - z]);
  const minX = Math.min(...proj.map((q) => q[0]));
  const maxX = Math.max(...proj.map((q) => q[0]));
  const minY = Math.min(...proj.map((q) => q[1]));
  const maxY = Math.max(...proj.map((q) => q[1]));
  const s = Math.min((w * pad) / (maxX - minX), (h * pad) / (maxY - minY));
  const ox = (w - (maxX - minX) * s) / 2 - minX * s;
  const oy = (h - (maxY - minY) * s) / 2 - minY * s;
  return { s, ox, oy };
}

function faceSpace(ctx, p, x, y, zTop, w, hFace, s) {
  const [X, Y] = p(x, y, zTop);
  const k = 200;
  ctx.transform((w * COS * s) / k, (w * SIN * s) / k, 0, (hFace * s) / k, X, Y);
  return { k, hh: (k * hFace) / w };
}

function ambience(ctx, w, h, tint = '163,230,53') {
  const gl = ctx.createRadialGradient(w * 0.5, h * 0.58, 4, w * 0.5, h * 0.58, w * 0.5);
  gl.addColorStop(0, `rgba(${tint},.11)`);
  gl.addColorStop(0.5, `rgba(${tint},.035)`);
  gl.addColorStop(1, 'rgba(7,13,31,0)');
  ctx.fillStyle = gl;
  ctx.fillRect(0, 0, w, h);
}

function stageRing(ctx, cx, cy, rx, tint = '163,230,53') {
  const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
  g.addColorStop(0, `rgba(${tint},.14)`);
  g.addColorStop(1, `rgba(${tint},0)`);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, 0.22);
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 0.72, rx * 0.16, 0, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(${tint},.35)`;
  ctx.lineWidth = 1;
  ctx.stroke();
}

export function drawCartridgeTile(ctx, w, h, time, hot) {
  ctx.clearRect(0, 0, w, h);
  ambience(ctx, w, h, '163,230,53');
  const lift = Math.sin(time * 0.0016) * (hot ? 4 : 2);
  const cw = Math.min(w * 0.46, h * 0.6);
  const chh = cw * 1.32;
  const x0 = w / 2 - cw * 0.54;
  const y0 = h * 0.92 - chh - lift;
  const dx = cw * 0.13, dy = -cw * 0.055;

  // shadow
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 0.93, cw * 0.62, h * 0.045, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,.38)';
  ctx.fill();
  stageRing(ctx, w / 2, h * 0.93, cw * 1.25);

  // side + top of the shell
  ctx.beginPath();
  ctx.moveTo(x0 + cw, y0);
  ctx.lineTo(x0 + cw + dx, y0 + dy);
  ctx.lineTo(x0 + cw + dx, y0 + chh + dy);
  ctx.lineTo(x0 + cw, y0 + chh);
  ctx.closePath();
  ctx.fillStyle = '#0B1733';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0 + dx, y0 + dy);
  ctx.lineTo(x0 + cw + dx, y0 + dy);
  ctx.lineTo(x0 + cw, y0);
  ctx.closePath();
  ctx.fillStyle = '#2E4677';
  ctx.fill();

  // front shell
  const g = ctx.createLinearGradient(x0, y0, x0 + cw, y0 + chh);
  g.addColorStop(0, '#2A3F6C');
  g.addColorStop(0.55, '#1B2D55');
  g.addColorStop(1, '#0E1A38');
  ctx.fillStyle = g;
  ctx.fillRect(x0, y0, cw, chh);
  ctx.strokeStyle = 'rgba(241,245,249,.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x0 + 0.5, y0 + 0.5, cw - 1, chh - 1);

  // top ribs
  ctx.fillStyle = 'rgba(241,245,249,.10)';
  for (let i = 0; i < 6; i++) ctx.fillRect(x0 + cw * (0.1 + i * 0.14), y0 + chh * 0.05, cw * 0.035, chh * 0.16);
  // grip notch
  ctx.fillStyle = 'rgba(7,13,31,.55)';
  ctx.fillRect(x0 + cw * 0.28, y0 + chh * 0.03, cw * 0.44, chh * 0.022);

  // label
  const lx = x0 + cw * 0.1, ly = y0 + chh * 0.26, lw = cw * 0.8, lh = chh * 0.5;
  ctx.fillStyle = '#F1F5F9';
  ctx.fillRect(lx, ly, lw, lh);
  ctx.fillStyle = '#EC4899';
  ctx.fillRect(lx, ly, lw, lh * 0.2);
  ctx.fillStyle = '#A3E635';
  ctx.fillRect(lx, ly + lh * 0.78, lw, lh * 0.07);
  ctx.fillStyle = '#070D1F';
  ctx.font = `700 ${Math.max(9, cw * 0.15)}px Switzer, sans-serif`;
  ctx.fillText('SOLSTICE', lx + lw * 0.07, ly + lh * 0.62);
  ctx.font = `400 ${Math.max(6, cw * 0.058)}px "Commit Mono", monospace`;
  ctx.fillText('TS-2026 · 847 HRS', lx + lw * 0.07, ly + lh * 0.74);
  ctx.fillStyle = 'rgba(7,13,31,.16)';
  ctx.fillRect(lx + lw * 0.07, ly + lh * 0.8, lw * 0.86, 1);

  // bottom ribs
  ctx.fillStyle = 'rgba(241,245,249,.14)';
  for (let i = 0; i < 7; i++) ctx.fillRect(x0 + cw * (0.1 + i * 0.115), y0 + chh * 0.86, cw * 0.03, chh * 0.08);
  // edge highlight
  ctx.strokeStyle = 'rgba(163,230,53,.5)';
  ctx.beginPath();
  ctx.moveTo(x0 + dx, y0 + dy);
  ctx.lineTo(x0 + dx, y0 + chh + dy - 4);
  ctx.stroke();
}

export function drawArcadeTile(ctx, w, h, time, powered) {
  ctx.clearRect(0, 0, w, h);
  ambience(ctx, w, h, '236,72,153');
  const pulse = powered ? 0.55 + Math.sin(time * 0.004) * 0.45 : 0.08;
  const Fw = Math.min(w * 0.46, h * 0.7);
  const Fh = Math.min(h * 0.84, Fw * 1.62);
  const x0 = w / 2 - Fw * 0.58;
  const y0 = h * 0.92 - Fh;
  const dx = Fw * 0.2, dy = -Fh * 0.075;

  // floor
  ctx.beginPath();
  ctx.ellipse(w / 2, h * 0.925, Fw * 0.78, h * 0.05, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,.45)';
  ctx.fill();
  stageRing(ctx, w / 2, h * 0.925, Fw * 1.4, '236,72,153');

  // side + top
  ctx.beginPath();
  ctx.moveTo(x0 + Fw, y0);
  ctx.lineTo(x0 + Fw + dx, y0 + dy);
  ctx.lineTo(x0 + Fw + dx, y0 + Fh + dy);
  ctx.lineTo(x0 + Fw, y0 + Fh);
  ctx.closePath();
  ctx.fillStyle = '#0A1530';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0 + dx, y0 + dy);
  ctx.lineTo(x0 + Fw + dx, y0 + dy);
  ctx.lineTo(x0 + Fw, y0);
  ctx.closePath();
  ctx.fillStyle = '#243A66';
  ctx.fill();

  // body front
  const bg = ctx.createLinearGradient(x0, y0, x0, y0 + Fh);
  bg.addColorStop(0, '#273B64');
  bg.addColorStop(0.6, '#182A50');
  bg.addColorStop(1, '#0D1936');
  ctx.fillStyle = bg;
  ctx.fillRect(x0, y0, Fw, Fh);
  ctx.strokeStyle = 'rgba(241,245,249,.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x0 + 0.5, y0 + 0.5, Fw - 1, Fh - 1);

  // marquee
  const mh = Fh * 0.13;
  const mg = ctx.createLinearGradient(x0, y0, x0 + Fw, y0);
  mg.addColorStop(0, '#F472B6');
  mg.addColorStop(0.6, '#EC4899');
  mg.addColorStop(1, '#B01E63');
  ctx.save();
  ctx.shadowColor = `rgba(236,72,153,${0.3 + pulse * 0.5})`;
  ctx.shadowBlur = 18 + pulse * 22;
  ctx.fillStyle = mg;
  ctx.fillRect(x0 + Fw * 0.03, y0 + Fh * 0.025, Fw * 0.94, mh);
  ctx.restore();
  ctx.fillStyle = 'rgba(7,13,31,.8)';
  ctx.font = `700 ${Math.max(6, mh * 0.42)}px "Commit Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.fillText('SOLSTICE', x0 + Fw / 2, y0 + Fh * 0.025 + mh * 0.66);
  ctx.textAlign = 'left';

  // screen bezel + glass
  const sx = x0 + Fw * 0.07, sy = y0 + Fh * 0.18, sw = Fw * 0.86, sh = Fh * 0.34;
  ctx.fillStyle = '#04070F';
  ctx.fillRect(sx, sy, sw, sh);
  ctx.strokeStyle = 'rgba(241,245,249,.16)';
  ctx.strokeRect(sx + 0.5, sy + 0.5, sw - 1, sh - 1);
  ctx.save();
  ctx.beginPath();
  ctx.rect(sx, sy, sw, sh);
  ctx.clip();
  ctx.fillStyle = `rgba(163,230,53,${0.06 + pulse * 0.1})`;
  for (let i = 0; i < 14; i++) ctx.fillRect(sx, sy + (i * sh) / 14, sw, 1.1);
  const t = powered ? time * 0.0022 : 0;
  ctx.beginPath();
  for (let px = 0; px <= sw; px += 3) {
    const yy = sy + sh * 0.55 + Math.sin(px * 0.05 + t * 2.2) * Math.cos(px * 0.016 + t) * sh * 0.24;
    px ? ctx.lineTo(sx + px, yy) : ctx.moveTo(sx + px, yy);
  }
  ctx.strokeStyle = `rgba(163,230,53,${powered ? 0.9 : 0.2})`;
  ctx.lineWidth = 2;
  ctx.stroke();
  if (powered) {
    const px = sx + ((time * 0.03) % (sw - 10)) + 5;
    const py = sy + sh * 0.3 + Math.sin(time * 0.003) * sh * 0.16;
    ctx.fillStyle = '#EC4899';
    ctx.fillRect(px, py, 5, 5);
  }
  const sheen = ctx.createLinearGradient(sx, sy, sx + sw * 0.6, sy + sh);
  sheen.addColorStop(0, 'rgba(241,245,249,.12)');
  sheen.addColorStop(0.5, 'rgba(241,245,249,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(sx, sy, sw, sh);
  ctx.restore();

  // control panel
  const cy = sy + sh + Fh * 0.03;
  const ch2 = Fh * 0.12;
  ctx.fillStyle = '#31466F';
  ctx.beginPath();
  ctx.moveTo(x0 + Fw * 0.02, cy);
  ctx.lineTo(x0 + Fw * 0.98, cy);
  ctx.lineTo(x0 + Fw * 0.93, cy + ch2);
  ctx.lineTo(x0 + Fw * 0.07, cy + ch2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(241,245,249,.16)';
  ctx.stroke();
  // joystick
  const jx = x0 + Fw * 0.24, jy = cy + ch2 * 0.6;
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = Math.max(2, Fw * 0.02);
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(jx, jy); ctx.lineTo(jx + Fw * 0.01, jy - ch2 * 1.6); ctx.stroke();
  ctx.beginPath(); ctx.arc(jx + Fw * 0.01, jy - ch2 * 1.75, Math.max(3, Fw * 0.035), 0, Math.PI * 2);
  ctx.fillStyle = '#EC4899'; ctx.fill();
  // buttons
  const by = cy + ch2 * 0.55;
  [[0.5, '#A3E635'], [0.62, '#F1F5F9'], [0.74, '#E2FBB2']].forEach(([fx, col]) => {
    ctx.beginPath(); ctx.arc(x0 + Fw * fx, by, Math.max(2.4, Fw * 0.028), 0, Math.PI * 2);
    ctx.fillStyle = col; ctx.fill();
  });

  // coin door with lime glow
  const cw2 = Fw * 0.24, chh = Fh * 0.14, cx2 = x0 + Fw / 2 - cw2 / 2, cy2 = y0 + Fh * 0.78;
  ctx.fillStyle = '#0A1430';
  ctx.fillRect(cx2, cy2, cw2, chh);
  ctx.strokeStyle = 'rgba(241,245,249,.14)';
  ctx.strokeRect(cx2 + 0.5, cy2 + 0.5, cw2 - 1, chh - 1);
  ctx.save();
  ctx.shadowColor = `rgba(163,230,53,${0.4 + pulse * 0.6})`;
  ctx.shadowBlur = 8 + pulse * 12;
  ctx.fillStyle = `rgba(163,230,53,${0.5 + pulse * 0.5})`;
  ctx.fillRect(x0 + Fw / 2 - Fw * 0.012, cy2 + chh * 0.22, Fw * 0.024, chh * 0.56);
  ctx.restore();

  // kick plate
  ctx.fillStyle = 'rgba(7,13,31,.55)';
  ctx.fillRect(x0 + Fw * 0.02, y0 + Fh * 0.95, Fw * 0.96, Fh * 0.05);
  // side highlight
  ctx.strokeStyle = `rgba(236,72,153,${0.25 + pulse * 0.5})`;
  ctx.beginPath();
  ctx.moveTo(x0 + Fw + dx, y0 + dy);
  ctx.lineTo(x0 + Fw + dx, y0 + Fh + dy);
  ctx.stroke();
}
export function drawStepBars(ctx, w, h, time, hot) {
  ctx.clearRect(0, 0, w, h);
  const vals = [42, 38, 56, 61, 48, 72, 88, 63, 54, 76, 96, 68];
  const W = 8.0, D = 1.5, TOP = 2.75;
  const scale = fitScene(w, h, W, D, TOP, 0.9);
  const bboxW = (W + D) * COS * scale;
  const bboxH = ((W + D) * SIN + TOP) * scale;
  const ox = (w - bboxW) / 2 + D * COS * scale;
  const oy = (h - bboxH) / 2 + TOP * scale;
  const p = projector(scale, ox, oy);
  const box = makeBox(ctx, p);
  const max = Math.max(...vals);

  // floor grid
  ctx.strokeStyle = 'rgba(241,245,249,.07)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 6; i++) {
    const [ax, ay] = p(-0.3 + i * 1.3, -0.3, 0);
    const [bx, by] = p(-0.3 + i * 1.3, 4.4, 0);
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  }
  for (let i = 0; i <= 4; i++) {
    const [ax, ay] = p(-0.3, -0.3 + i * 1.3, 0);
    const [bx, by] = p(7.7, -0.3 + i * 1.3, 0);
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  }

  vals.forEach((v, i) => {
    const hgt = 0.35 + (v / max) * (TOP - 0.5);
    const bob = hot ? Math.sin(time * 0.002 + i) * 0.02 : 0;
    const isLast = i === 10;
    box(0.15 + i * 0.62, 0.55, 0, 0.46, 0.46, hgt + bob, isLast
      ? { top: '#E2FBB2', mid: '#A3E635', dark: '#5F8A0F' }
      : { top: '#3B5285', mid: '#243A6B', dark: '#152A54' });
    if (isLast) {
      const [tx, ty] = p(0.15 + i * 0.62 + 0.23, 1.01, hgt + 0.18);
      ctx.fillStyle = '#A3E635';
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + Math.max(5, scale * 0.16), ty + 4);
      ctx.lineTo(tx, ty + 8);
      ctx.closePath();
      ctx.fill();
    }
  });
}

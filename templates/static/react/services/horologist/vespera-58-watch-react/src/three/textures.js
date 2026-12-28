// Procedural canvas textures for the Vespera 58 watch — no external images, no network.
import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function toTexture(canvas, repeatX = 1, repeatY = 1) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// Soft studio sweep: white-ish centre falling off to a cool grey at the frame edge.
// Multiplied by the live background colour so the backdrop follows the colourway.
export function makeBackdropTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 236, 20, 256, 256, 300);
  g.addColorStop(0, 'rgb(255,255,255)');
  g.addColorStop(0.42, 'rgb(246,246,246)');
  g.addColorStop(0.8, 'rgb(228,228,228)');
  g.addColorStop(1, 'rgb(212,212,212)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

// Fine directional brushing — consumed as a roughness multiplier on metals.
export function makeBrushTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(244,244,244)';
  ctx.fillRect(0, 0, 256, 256);
  let s = 1234567;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 1400; i++) {
    const y = Math.floor(rnd() * 256);
    const v = 150 + Math.floor(rnd() * 100);
    ctx.strokeStyle = `rgba(${v},${v},${v},${0.06 + rnd() * 0.16})`;
    ctx.lineWidth = 0.6 + rnd() * 0.8;
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(256, y + 0.5);
    ctx.stroke();
  }
  return toTexture(c, 2, 2);
}

// Perlage — overlapping circular graining for the mainplate.
export function makePerlageTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(92,92,92)';
  ctx.fillRect(0, 0, 256, 256);
  const step = 32;
  for (let row = -1; row < 10; row++) {
    for (let col = -1; col < 10; col++) {
      const cx = col * step + (row % 2 ? step / 2 : 0);
      const cy = row * step;
      const g = ctx.createRadialGradient(cx - 4, cy - 4, 1, cx, cy, 24);
      g.addColorStop(0, 'rgba(226,226,226,0.95)');
      g.addColorStop(0.55, 'rgba(150,150,150,0.85)');
      g.addColorStop(1, 'rgba(70,70,70,0.15)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(240,240,240,0.20)';
      ctx.lineWidth = 1;
      for (let r = 6; r < 22; r += 4) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
  return toTexture(c, 2, 2);
}

// Côtes de Genève — diagonal stripes for bridges and the rotor.
export function makeGenevaTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgb(180,180,180)';
  ctx.fillRect(0, 0, 256, 256);
  ctx.save();
  ctx.translate(128, 128);
  ctx.rotate(-Math.PI / 4);
  for (let x = -280; x < 280; x += 26) {
    const g = ctx.createLinearGradient(x, 0, x + 26, 0);
    g.addColorStop(0, 'rgb(120,120,120)');
    g.addColorStop(0.35, 'rgb(214,214,214)');
    g.addColorStop(0.7, 'rgb(248,248,248)');
    g.addColorStop(1, 'rgb(126,126,126)');
    ctx.fillStyle = g;
    ctx.fillRect(x, -300, 26, 600);
  }
  ctx.restore();
  return toTexture(c, 1, 1);
}

// Radial luminous dot for the orbiting dust.
export function makeGlowTexture() {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,250,240,0.75)');
  g.addColorStop(0.6, 'rgba(255,240,220,0.18)');
  g.addColorStop(1, 'rgba(255,240,220,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

// Large soft radial glow used behind the watch in the dark movement scenes.
export function makeHaloGlowTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.3, 'rgba(255,255,255,0.38)');
  g.addColorStop(0.65, 'rgba(255,255,255,0.10)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

// Soft elliptical contact shadow behind the floating watch.
export function makeShadowTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.save();
  ctx.translate(128, 128);
  ctx.scale(1, 1.45);
  const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 86);
  g.addColorStop(0, 'rgba(0,0,0,0.42)');
  g.addColorStop(0.45, 'rgba(0,0,0,0.2)');
  g.addColorStop(0.8, 'rgba(0,0,0,0.05)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, 86, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

// Dial print: brand above 12, calibre designation above 6.
export function makeDialPrintTexture() {
  const c = makeCanvas(512, 1024);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 1024);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  try {
    ctx.letterSpacing = '12px';
  } catch (e) {
    /* older engines ignore letterSpacing */
  }
  ctx.font = '600 46px Georgia, "Times New Roman", serif';
  ctx.fillText('VESPERA', 262, 66);
  ctx.font = '500 21px Arial, Helvetica, sans-serif';
  try {
    ctx.letterSpacing = '7px';
  } catch (e) {
    /* ignore */
  }
  ctx.fillText('CALIBRE V58 · 138G', 260, 988);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

// Rotor engraving, readable from the caseback side.
export function makeRotorPrintTexture() {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 128);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  try {
    ctx.letterSpacing = '10px';
  } catch (e) {
    /* ignore */
  }
  ctx.font = '600 34px Georgia, "Times New Roman", serif';
  ctx.fillText('VESPERA · V58', 258, 52);
  ctx.font = '500 16px Arial, Helvetica, sans-serif';
  ctx.fillText('AUTOMATIC · 138G', 256, 96);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

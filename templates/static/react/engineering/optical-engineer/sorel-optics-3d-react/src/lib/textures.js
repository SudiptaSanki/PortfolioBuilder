// Sorel Optics — procedural canvas textures (no external images anywhere).
import * as THREE from 'three';

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fine machined streaks for barrel roughness + bump maps.
export function createBrushedTexture(seed = 11) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const rand = seeded(seed);
  ctx.fillStyle = '#7c7c7c';
  ctx.fillRect(0, 0, size, size);
  // long horizontal hairlines (wrapped by the cylinder UVs)
  for (let i = 0; i < 1400; i++) {
    const y = Math.floor(rand() * size);
    const light = rand() > 0.5;
    const v = Math.floor(rand() * 70);
    ctx.strokeStyle = light ? `rgba(255,255,255,${0.03 + rand() * 0.07})` : `rgba(0,0,0,${0.03 + rand() * 0.08})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
    void v;
  }
  // short lathe marks
  for (let i = 0; i < 900; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 20 + rand() * 90;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.05)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Engraved barrel band: wraps a 1.1 rad arc of the front barrel.
export function createLabelTexture() {
  const W = 2048;
  const H = 280;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  const rand = seeded(41);

  // anodised slate base
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1a2029');
  g.addColorStop(0.42, '#232a35');
  g.addColorStop(0.58, '#1d242e');
  g.addColorStop(1, '#161c24');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // brushed streaks along the circumference
  for (let i = 0; i < 500; i++) {
    const y = rand() * H;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.07)';
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // edge hairlines
  ctx.fillStyle = 'rgba(232,164,74,0.5)';
  ctx.fillRect(70, 26, W - 140, 2);
  ctx.fillRect(70, H - 28, W - 140, 2);
  ctx.fillStyle = 'rgba(232,164,74,0.22)';
  ctx.fillRect(70, 36, W - 140, 1);
  ctx.fillRect(70, H - 38, W - 140, 1);

  // engraving
  ctx.textBaseline = 'middle';
  try {
    ctx.letterSpacing = '10px';
  } catch (err) {
    /* older canvas: default spacing */
  }
  const ink = '#E9DFCB';
  const amber = '#E8A44A';
  const cy = H / 2 + 3;

  ctx.font = '700 84px "Fragment Mono", "IBM Plex Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = ink;
  ctx.fillText('SOREL OPTICS', 96, cy);

  ctx.font = '400 66px "Fragment Mono", "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = amber;
  ctx.fillText('40mm  T2.2', W * 0.5, cy);

  ctx.fillStyle = ink;
  ctx.fillText('1.33×  ANAMORPHIC', W * 0.74, cy);

  ctx.font = '400 54px "Fragment Mono", "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(233,223,203,0.78)';
  ctx.fillText('Nr. 0041', W - 96, cy);

  // small diamond separators
  const diamond = (x, col) => {
    ctx.save();
    ctx.translate(x, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = col;
    ctx.fillRect(-9, -9, 18, 18);
    ctx.restore();
  };
  diamond(W * 0.335, amber);
  diamond(W * 0.628, amber);

  // tiny cyan coating mark near the number
  ctx.fillStyle = '#58C4DD';
  ctx.beginPath();
  ctx.arc(W * 0.905, cy - 46, 7, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Soft round sprite for dust motes and the anamorphic glint.
export function createGlowTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.65)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.14)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Wide horizontal anamorphic streak (blue-cyan core, amber fringe).
export function createStreakTexture() {
  const W = 512;
  const H = 128;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, 'rgba(88,196,221,0)');
  g.addColorStop(0.2, 'rgba(88,196,221,0.28)');
  g.addColorStop(0.44, 'rgba(190,236,247,0.9)');
  g.addColorStop(0.5, 'rgba(240,250,255,1)');
  g.addColorStop(0.56, 'rgba(190,236,247,0.9)');
  g.addColorStop(0.8, 'rgba(88,196,221,0.28)');
  g.addColorStop(1, 'rgba(88,196,221,0)');
  ctx.fillStyle = g;
  // thin vertical gaussian-ish band using alpha falloff
  for (let y = 0; y < H; y++) {
    const t = (y - H / 2) / (H / 2);
    const a = Math.exp(-t * t * 26);
    if (a < 0.01) continue;
    ctx.globalAlpha = a;
    ctx.fillRect(0, y, W, 1);
  }
  ctx.globalAlpha = 1;
  // warm fringe below the core
  const wg = ctx.createLinearGradient(0, 0, W, 0);
  wg.addColorStop(0, 'rgba(232,164,74,0)');
  wg.addColorStop(0.35, 'rgba(232,164,74,0.3)');
  wg.addColorStop(0.5, 'rgba(232,164,74,0.45)');
  wg.addColorStop(0.65, 'rgba(232,164,74,0.3)');
  wg.addColorStop(1, 'rgba(232,164,74,0)');
  ctx.fillStyle = wg;
  for (let y = 0; y < H; y++) {
    const t = (y - H / 2 - 9) / (H / 2);
    const a = Math.exp(-t * t * 70) * 0.5;
    if (a < 0.01) continue;
    ctx.globalAlpha = a;
    ctx.fillRect(0, y, W, 1);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

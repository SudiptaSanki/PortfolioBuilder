/* ==========================================================================
   FROSTVALE — gifts.js
   The 3D gift studio: paper, satin, bow and a hand-written tag.
   ========================================================================== */
import * as THREE from '../vendor/three.module.min.js';

const TAU = Math.PI * 2;

/* ------------------------------------------------------------- paper art */
function paperTexture(kind) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');

  if (kind === 'stripe') {
    g.fillStyle = '#B01239';
    g.fillRect(0, 0, size, size);
    g.strokeStyle = '#F1DCC4';
    g.lineWidth = 11;
    for (let i = -size; i < size * 2; i += 58) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + size, size);
      g.stroke();
    }
    g.strokeStyle = 'rgba(90, 8, 28, 0.35)';
    g.lineWidth = 1.5;
    for (let i = -size; i < size * 2; i += 58) {
      g.beginPath();
      g.moveTo(i + 8, 0);
      g.lineTo(i + size + 8, size);
      g.stroke();
    }
  } else if (kind === 'check') {
    g.fillStyle = '#2F6B4F';
    g.fillRect(0, 0, size, size);
    g.fillStyle = 'rgba(167, 226, 194, 0.16)';
    for (let x = 0; x < size; x += 64) {
      for (let y = 0; y < size; y += 64) {
        g.fillRect(x, y, 32, 32);
        g.fillRect(x + 32, y + 32, 32, 32);
      }
    }
    g.fillStyle = 'rgba(12, 40, 30, 0.16)';
    for (let x = 0; x < size; x += 32) g.fillRect(x, 0, 16, size);
    for (let y = 0; y < size; y += 32) g.fillRect(0, y, size, 16);
    g.strokeStyle = 'rgba(240, 248, 240, 0.25)';
    g.lineWidth = 1;
    for (let i = 0; i <= size; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, size); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(size, i); g.stroke();
    }
  } else if (kind === 'dots') {
    g.fillStyle = '#2A1740';
    g.fillRect(0, 0, size, size);
    g.fillStyle = '#FBBF24';
    for (let x = 24; x < size; x += 48) {
      for (let y = 24; y < size; y += 48) {
        g.beginPath();
        g.arc(x + (y % 96 ? 8 : 0), y, 3.2, 0, TAU);
        g.fill();
      }
    }
    g.fillStyle = 'rgba(147, 197, 253, 0.55)';
    for (let i = 0; i < 26; i++) {
      g.beginPath();
      g.arc(Math.random() * size, Math.random() * size, 1.2, 0, TAU);
      g.fill();
    }
  } else if (kind === 'stars') {
    const grd = g.createLinearGradient(0, 0, size, size);
    grd.addColorStop(0, '#FBBF24');
    grd.addColorStop(0.55, '#E8A81C');
    grd.addColorStop(1, '#F7C948');
    g.fillStyle = grd;
    g.fillRect(0, 0, size, size);
    const star = (cx, cy, r, rot) => {
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.42;
        const a = rot + (i / 10) * TAU - Math.PI / 2;
        const x = cx + Math.cos(a) * rad;
        const y = cy + Math.sin(a) * rad;
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.closePath();
    };
    g.fillStyle = 'rgba(255, 248, 225, 0.75)';
    for (let x = 40; x < size; x += 110) {
      for (let y = 44; y < size; y += 108) {
        star(x + ((y / 108) % 2) * 26, y, 12, 0.2);
        g.fill();
      }
    }
    g.fillStyle = 'rgba(72, 38, 4, 0.35)';
    for (let i = 0; i < 40; i++) {
      g.beginPath();
      g.arc(Math.random() * size, Math.random() * size, 1.1, 0, TAU);
      g.fill();
    }
  } else {
    // frosted plain
    const grd = g.createLinearGradient(0, 0, size, size);
    grd.addColorStop(0, '#F6F9FD');
    grd.addColorStop(0.5, '#E3EAF4');
    grd.addColorStop(1, '#CED9E8');
    g.fillStyle = grd;
    g.fillRect(0, 0, size, size);
    g.strokeStyle = 'rgba(160, 184, 214, 0.35)';
    g.lineWidth = 1;
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + 18, y + 18);
      g.stroke();
    }
    g.fillStyle = 'rgba(255,255,255,0.7)';
    for (let i = 0; i < 90; i++) {
      g.beginPath();
      g.arc(Math.random() * size, Math.random() * size, Math.random() * 1.8 + 0.4, 0, TAU);
      g.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* --------------------------------------------------------------- tag art */
function tagTexture(message) {
  const w = 512;
  const h = 330;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');

  const grd = g.createLinearGradient(0, 0, 0, h);
  grd.addColorStop(0, '#FFF9E9');
  grd.addColorStop(1, '#F0E3C7');
  g.fillStyle = grd;
  g.fillRect(0, 0, w, h);

  g.strokeStyle = 'rgba(120, 88, 40, 0.5)';
  g.lineWidth = 3;
  g.strokeRect(20, 20, w - 40, h - 40);
  g.strokeStyle = 'rgba(120, 88, 40, 0.22)';
  g.lineWidth = 1;
  g.strokeRect(32, 32, w - 64, h - 64);

  // hole + string hint
  g.fillStyle = 'rgba(160, 130, 80, 0.35)';
  g.beginPath();
  g.arc(w / 2, 30, 7, 0, TAU);
  g.fill();

  const words = String(message || '').trim().split(/\s+/).filter(Boolean);
  const text = String(message || '').trim();
  g.fillStyle = '#2A1B12';
  g.textAlign = 'center';
  g.textBaseline = 'middle';

  const maxWidth = w - 88;
  let lines = [];
  let size = 50;
  g.font = `500 ${size}px ui-monospace, "Commit Mono", monospace`;
  if (g.measureText(text).width <= maxWidth) {
    lines = [text];
  } else {
    size = 42;
    g.font = `500 ${size}px ui-monospace, "Commit Mono", monospace`;
    if (g.measureText(text).width <= maxWidth) {
      lines = [text];
    }
    let line = '';
    if (!lines.length) {
      words.forEach((wd) => {
        const test = line ? line + ' ' + wd : wd;
        if (g.measureText(test).width > maxWidth && line) { lines.push(line); line = wd; }
        else line = test;
      });
      if (line) lines.push(line);
      lines = lines.slice(0, 3);
    }
  }

  const lh = size + 10;
  const startY = h / 2 - ((lines.length - 1) * lh) / 2 - 6;
  lines.forEach((l, i) => g.fillText(l, w / 2, startY + i * lh));

  g.fillStyle = 'rgba(90, 66, 30, 0.55)';
  g.font = '500 17px ui-monospace, "Commit Mono", monospace';
  if ('letterSpacing' in g) g.letterSpacing = '6px';
  g.fillText('FROSTVALE · 14 KETTLE LANE', w / 2 + 3, h - 48);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function starSprite() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,241,196,0.85)');
  grd.addColorStop(1, 'rgba(255,220,140,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(32, 6); g.lineTo(32, 58);
  g.moveTo(6, 32); g.lineTo(58, 32);
  g.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ==========================================================================
   Studio
   ========================================================================== */
class GiftStudio {
  constructor(canvas) {
    this.canvas = canvas;
    this.state = { wrap: 'stripe', ribbon: 0xfbbf24, bow: 'classic', tag: 'For you, always.' };
    this.spin = true;
    this.clock = new THREE.Clock();

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    this.camera.position.set(0, 1.72, 9.0);
    this.camera.lookAt(0, -0.08, 0);

    this.scene.add(new THREE.HemisphereLight(0xd8e6ff, 0x2a1020, 0.75));

    const key = new THREE.DirectionalLight(0xffe6cc, 2.6);
    key.position.set(3.4, 5.2, 4.2);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xe11d48, 2.0);
    rim.position.set(-4.2, 1.2, -2.6);
    this.scene.add(rim);

    const fill = new THREE.DirectionalLight(0x93c5fd, 1.1);
    fill.position.set(2.0, -0.4, -3.8);
    this.scene.add(fill);

    this.underLight = new THREE.PointLight(0xfbbf24, 2.2, 5, 2);
    this.underLight.position.set(0, -0.35, 1.4);
    this.scene.add(this.underLight);

    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.spinRoot = new THREE.Group();
    this.root.add(this.spinRoot);

    this._buildPedestal();
    this._buildBox();
    this._buildBurst();

    this.rotationY = -0.42;
    this.rotationX = 0.12;
    this.velY = 0;
    this.velX = 0;
    this.dragging = false;
    this.last = { x: 0, y: 0 };

    this._bindPointer();
    this._bindResize();
    this._loop();
  }

  _buildPedestal() {
    const velvet = new THREE.MeshStandardMaterial({ color: 0x2a1838, roughness: 0.94, metalness: 0.04 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xb9892f, metalness: 0.9, roughness: 0.35 });
    const table = new THREE.Mesh(new THREE.CylinderGeometry(1.46, 1.5, 0.1, 72), velvet);
    table.position.y = -0.89;
    this.root.add(table);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.46, 0.02, 10, 88), brass);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.84;
    this.root.add(rim);

    const under = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.42, 0.06, 72), brass);
    under.position.y = -0.96;
    this.root.add(under);

    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: (() => {
        const c = document.createElement('canvas');
        c.width = c.height = 256;
        const g = c.getContext('2d');
        const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        gr.addColorStop(0, 'rgba(251,191,36,0.35)');
        gr.addColorStop(0.45, 'rgba(251,191,36,0.10)');
        gr.addColorStop(1, 'rgba(251,191,36,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 256, 256);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })(),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }));
    glow.scale.set(8, 4.6, 1);
    glow.position.set(0, 0.1, -1.8);
    this.root.add(glow);

    const shadowTex = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 256;
      const g = c.getContext('2d');
      const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
      gr.addColorStop(0, 'rgba(4,2,8,0.7)');
      gr.addColorStop(0.6, 'rgba(4,2,8,0.26)');
      gr.addColorStop(1, 'rgba(4,2,8,0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, 256, 256);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    })();
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 2.4),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -1.02;
    this.root.add(shadow);
  }

  _buildBox() {
    this.boxGroup = new THREE.Group();
    this.boxGroup.position.y = -0.84;
    this.spinRoot.add(this.boxGroup);

    const W = 2.0, H = 1.55, D = 2.0;
    this.dims = { W, H, D };

    this.paperMat = new THREE.MeshStandardMaterial({
      map: paperTexture('stripe'),
      roughness: 0.66,
      metalness: 0.06
    });
    this.box = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), this.paperMat);
    this.box.position.y = H / 2;
    this.boxGroup.add(this.box);

    // lid
    const lidMat = new THREE.MeshStandardMaterial({
      map: this.paperMat.map,
      roughness: 0.6,
      metalness: 0.06
    });
    this.lidMat = lidMat;
    this.lid = new THREE.Mesh(new THREE.BoxGeometry(W + 0.06, 0.16, D + 0.06), lidMat);
    this.lid.position.y = H + 0.02;
    this.boxGroup.add(this.lid);

    // ribbon
    this.ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24, roughness: 0.28, metalness: 0.42
    });
    const band1 = new THREE.Mesh(new THREE.BoxGeometry(0.26, H + 0.2, D + 0.1), this.ribbonMat);
    band1.position.y = H / 2;
    this.boxGroup.add(band1);

    const band2 = new THREE.Mesh(new THREE.BoxGeometry(W + 0.1, H + 0.2, 0.26), this.ribbonMat);
    band2.position.y = H / 2;
    this.boxGroup.add(band2);

    // bow holder
    this.bowGroup = new THREE.Group();
    this.bowGroup.position.y = H + 0.15;
    this.boxGroup.add(this.bowGroup);
    this._makeBow('classic');

    // tag
    this.tagGroup = new THREE.Group();
    this.boxGroup.add(this.tagGroup);
    this.tagTexture = tagTexture(this.state.tag);
    const tagMat = new THREE.MeshStandardMaterial({
      map: this.tagTexture,
      emissiveMap: this.tagTexture,
      emissive: new THREE.Color(0xfff2d6),
      emissiveIntensity: 0.32,
      roughness: 0.85,
      metalness: 0,
      side: THREE.DoubleSide
    });
    this.tag = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.65), tagMat);
    this.tag.position.set(0.42, H * 0.46, 1.03);
    this.tag.rotation.set(-0.04, 0.3, -0.06);
    this.tagGroup.add(this.tag);

    // string
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.06, H + 0.14, 1.02),
      new THREE.Vector3(0.34, H + 0.02, 1.16),
      new THREE.Vector3(0.42, H * 0.46 + 0.33, 1.05)
    ]);
    const string = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 24, 0.006, 5, false),
      new THREE.MeshStandardMaterial({ color: 0xd9c193, roughness: 0.9 })
    );
    this.tagGroup.add(string);

    // wax seal (hidden until sealed)
    this.wax = new THREE.Group();
    const waxDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.03, 24),
      new THREE.MeshStandardMaterial({ color: 0x9F1239, roughness: 0.5, metalness: 0.15 })
    );
    waxDisc.rotation.x = Math.PI / 2;
    this.wax.add(waxDisc);
    const waxMark = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.012, 8, 20),
      new THREE.MeshStandardMaterial({ color: 0xf0d7a4, metalness: 0.8, roughness: 0.4 })
    );
    waxMark.position.z = 0.018;
    this.wax.add(waxMark);
    this.wax.position.set(-0.04, H * 0.66, 1.02);
    this.wax.visible = false;
    this.boxGroup.add(this.wax);
  }

  _makeBow(style) {
    while (this.bowGroup.children.length) {
      const child = this.bowGroup.children[0];
      this.bowGroup.remove(child);
      if (child.geometry) child.geometry.dispose();
    }
    const ribbon = this.ribbonMat;
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), ribbon);
    knot.scale.set(1, 0.8, 1);
    knot.position.y = 0.03;
    this.bowGroup.add(knot);

    if (style === 'none') {
      this.bowGroup.visible = false;
      return;
    }
    this.bowGroup.visible = true;

    if (style === 'classic') {
      [-1, 1].forEach((s) => {
        const loop = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.066, 12, 28), ribbon);
        loop.scale.set(1.12, 0.9, 1);
        loop.rotation.y = s * 0.78;
        loop.rotation.x = -0.42;
        loop.rotation.z = s * 0.3;
        loop.position.set(s * 0.23, 0.1, 0.02);
        this.bowGroup.add(loop);
      });
      [-1, 1].forEach((s) => {
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.012), ribbon);
        tail.position.set(s * 0.11, -0.55, 1.0);
        tail.rotation.z = s * 0.14;
        tail.rotation.x = -0.03;
        this.bowGroup.add(tail);
      });
    } else if (style === 'rosette') {
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU;
        const loop = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.05, 10, 22), ribbon);
        loop.scale.set(1.2, 0.66, 1);
        loop.rotation.y = a;
        loop.rotation.x = 0.9;
        loop.position.set(Math.sin(a) * 0.2, 0.05, Math.cos(a) * 0.2);
        this.bowGroup.add(loop);
      }
    } else if (style === 'tails') {
      [-1, 1].forEach((s) => {
        const loop = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.075, 12, 30), ribbon);
        loop.scale.set(1.15, 0.8, 1);
        loop.rotation.y = s * 0.72;
        loop.position.set(s * 0.26, 0.08, 0);
        this.bowGroup.add(loop);

        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.72, 0.022), ribbon);
        tail.position.set(s * 0.16, -0.36, 0.12);
        tail.rotation.z = s * 0.22;
        tail.rotation.x = 0.2;
        this.bowGroup.add(tail);
      });
    }
  }

  _buildBurst() {
    const count = 70;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    const mat = new THREE.PointsMaterial({
      size: 0.16,
      map: starSprite(),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xffe2a1,
      opacity: 0
    });
    this.burst = new THREE.Points(geo, mat);
    this.burst.frustumCulled = false;
    this.burstData = [];
    for (let i = 0; i < count; i++) {
      this.burstData.push({
        v: new THREE.Vector3(
          (Math.random() - 0.5) * 3.2,
          Math.random() * 3.4 + 0.6,
          (Math.random() - 0.5) * 3.2
        ),
        life: 0
      });
    }
    this.burstLife = 0;
    this.scene.add(this.burst);
  }

  _burst() {
    this.burstLife = 1;
    const pos = this.burst.geometry.attributes.position.array;
    this.burstData.forEach((d, i) => {
      pos[i * 3] = 0;
      pos[i * 3 + 1] = 1.2;
      pos[i * 3 + 2] = 0;
      d.life = 0.7 + Math.random() * 0.5;
    });
    this.burst.geometry.attributes.position.needsUpdate = true;
    this.burst.material.opacity = 1;
  }

  _bindPointer() {
    const el = this.canvas;
    el.addEventListener('pointerdown', (e) => {
      this.dragging = true;
      this.last = { x: e.clientX, y: e.clientY };
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    el.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.last.x;
      const dy = e.clientY - this.last.y;
      this.last = { x: e.clientX, y: e.clientY };
      this.velY = dx * 0.006;
      this.velX = dy * 0.003;
      this.rotationY += this.velY;
      this.rotationX = Math.max(-0.22, Math.min(0.5, this.rotationX + this.velX));
    });
    const end = (e) => {
      this.dragging = false;
      try { el.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('pointerleave', (e) => { if (e.buttons === 0) end(e); });
  }

  _bindResize() {
    const measure = () => {
      const parent = this.canvas.parentElement || this.canvas;
      const w = Math.max(1, parent.clientWidth);
      const h = Math.max(1, parent.clientHeight);
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      const narrow = w / h < 0.95;
      this.camera.position.z = narrow ? 10.8 : 9.0;
      this.camera.position.y = narrow ? 2.0 : 1.72;
      this.camera.lookAt(0, -0.08, 0);
    };
    measure();
    if ('ResizeObserver' in window) {
      this.ro = new ResizeObserver(measure);
      this.ro.observe(this.canvas.parentElement || this.canvas);
    } else {
      window.addEventListener('resize', measure);
    }
  }

  setWrap(kind) {
    this.state.wrap = kind;
    const tex = paperTexture(kind);
    if (this.paperMat.map) this.paperMat.map.dispose();
    this.paperMat.map = tex;
    this.paperMat.needsUpdate = true;
    this.lidMat.map = tex;
    this.lidMat.needsUpdate = true;
  }

  setRibbon(hex) {
    this.state.ribbon = hex;
    this.ribbonMat.color.set(hex);
    this.ribbonMat.roughness = hex === 0xf1f5f9 ? 0.42 : 0.28;
  }

  setBow(style) {
    this.state.bow = style;
    this._makeBow(style);
  }

  setTag(text) {
    this.state.tag = text;
    if (this.tagTexture) this.tagTexture.dispose();
    this.tagTexture = tagTexture(text);
    this.tag.material.map = this.tagTexture;
    this.tag.material.needsUpdate = true;
  }

  seal() {
    this.wax.visible = true;
    this._burst();
    if (window.Frostvale) window.Frostvale.audio.play('gold');
  }

  resetView() {
    this.rotationY = -0.42;
    this.rotationX = 0.12;
    this.velX = this.velY = 0;
  }

  _loop() {
    requestAnimationFrame(() => this._loop());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;

    if (!this.dragging) {
      this.rotationY += this.velY;
      this.rotationX = Math.max(-0.22, Math.min(0.5, this.rotationX + this.velX));
      this.velY *= 0.93;
      this.velX *= 0.93;
      if (this.spin) this.rotationY += dt * 0.22;
    }

    this.root.rotation.y = this.rotationY;
    this.root.rotation.x = this.rotationX * 0.5;

    // gentle float
    this.root.position.y = Math.sin(t * 0.7) * 0.035;

    // burst
    if (this.burstLife > 0) {
      this.burstLife -= dt * 0.9;
      const pos = this.burst.geometry.attributes.position.array;
      this.burstData.forEach((d, i) => {
        if (d.life <= 0) return;
        d.life -= dt * 0.5;
        d.v.y -= dt * 3.2;
        pos[i * 3] += d.v.x * dt;
        pos[i * 3 + 1] += d.v.y * dt;
        pos[i * 3 + 2] += d.v.z * dt;
      });
      this.burst.geometry.attributes.position.needsUpdate = true;
      this.burst.material.opacity = Math.max(0, this.burstLife);
      if (this.burstLife <= 0) this.burst.material.opacity = 0;
    }

    this.renderer.render(this.scene, this.camera);
  }
}

/* ---------------------------------------------------------------- wiring */
const stage = document.getElementById('studio-stage');
const canvas = document.getElementById('gift-canvas');
let studio = null;
try {
  studio = new GiftStudio(canvas);
  window.__studio = studio;
} catch (err) {
  canvas.style.display = 'none';
  const note = document.createElement('p');
  note.className = 'mono';
  note.style.cssText = 'position:absolute;inset:45% 0 auto 0;text-align:center;color:#A79BBE;padding:0 2rem;line-height:1.8';
  note.textContent = 'The 3D studio needs WebGL. The controls still record your choices.';
  stage.appendChild(note);
  console.error(err);
}

const labelWrap = document.querySelector('[data-wrap-name]');
const labelRibbon = document.querySelector('[data-ribbon-name]');
const labelBow = document.querySelector('[data-bow-name]');
const caption = document.querySelector('[data-stage-caption]');
const summary = document.querySelector('[data-summary]');
const tagInput = document.getElementById('tag-message');
const tagCount = document.querySelector('[data-tag-count]');

const WRAP_NAMES = { stripe: 'Ruby stripe', check: 'Fir check', dots: 'Midnight dots', stars: 'Champagne stars', frost: 'Frosted plain' };
const BOW_NAMES = { classic: 'Classic', rosette: 'Rosette', tails: 'Twin tails', none: 'No bow' };
let current = { wrap: 'stripe', ribbon: 'Champagne', bow: 'classic', sealed: false };

function updateSummary() {
  const wrap = WRAP_NAMES[current.wrap];
  const bow = BOW_NAMES[current.bow];
  if (summary) {
    summary.innerHTML = `<span><b>${wrap}</b> paper</span><span>·</span><span><b>${current.ribbon}</b> satin</span><span>·</span><span><b>${bow}</b> ${current.bow === 'none' ? '' : 'bow'}</span>`;
  }
  if (caption) caption.textContent = `${wrap} · ${current.ribbon} · ${bow}`;
}

document.querySelectorAll('[data-wrap]').forEach((btn) => {
  btn.addEventListener('click', () => {
    current.wrap = btn.dataset.wrap;
    document.querySelectorAll('[data-wrap]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
    if (labelWrap) labelWrap.textContent = WRAP_NAMES[current.wrap];
    if (studio) studio.setWrap(current.wrap);
    updateSummary();
  });
});

document.querySelectorAll('[data-ribbon]').forEach((btn) => {
  btn.addEventListener('click', () => {
    current.ribbon = btn.dataset.ribbonName;
    document.querySelectorAll('[data-ribbon]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
    if (labelRibbon) labelRibbon.textContent = current.ribbon;
    if (studio) studio.setRibbon(parseInt(btn.dataset.ribbon, 16));
    updateSummary();
  });
});

document.querySelectorAll('[data-bow]').forEach((btn) => {
  btn.addEventListener('click', () => {
    current.bow = btn.dataset.bow;
    document.querySelectorAll('[data-bow]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
    if (labelBow) labelBow.textContent = BOW_NAMES[current.bow];
    if (studio) studio.setBow(current.bow);
    updateSummary();
  });
});

function syncTag() {
  const value = tagInput.value.slice(0, 34);
  if (studio) studio.setTag(value || ' ');
  const left = 34 - value.length;
  if (tagCount) tagCount.textContent = left + ' left';
}
if (tagInput) {
  tagInput.addEventListener('input', syncTag);
  syncTag();
}

const spinBtn = document.querySelector('[data-spin-toggle]');
if (spinBtn) {
  spinBtn.addEventListener('click', () => {
    if (!studio) return;
    studio.spin = !studio.spin;
    spinBtn.setAttribute('aria-pressed', studio.spin ? 'true' : 'false');
  });
}
const resetBtn = document.querySelector('[data-reset-view]');
if (resetBtn) {
  resetBtn.addEventListener('click', () => { if (studio) studio.resetView(); });
}

const sealBtn = document.querySelector('[data-seal]');
if (sealBtn) {
  sealBtn.addEventListener('click', () => {
    if (studio) studio.seal();
    current.sealed = true;
    const badge = document.querySelector('.studio__badge');
    if (badge) badge.innerHTML = '<i aria-hidden="true"></i> Sealed · ready for the tree';
  });
}

const giftReset = document.querySelector('[data-gift-reset]');
if (giftReset) {
  giftReset.addEventListener('click', () => {
    if (studio) {
      studio.setWrap('stripe');
      studio.setRibbon(0xfbbf24);
      studio.setBow('classic');
      studio.wax.visible = false;
      studio.resetView();
    }
    current = { wrap: 'stripe', ribbon: 'Champagne', bow: 'classic', sealed: false };
    document.querySelectorAll('[data-wrap]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.wrap === 'stripe' ? 'true' : 'false'));
    document.querySelectorAll('[data-ribbon]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ribbon === 'FBBF24' ? 'true' : 'false'));
    document.querySelectorAll('[data-bow]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.bow === 'classic' ? 'true' : 'false'));
    if (labelWrap) labelWrap.textContent = 'Ruby stripe';
    if (labelRibbon) labelRibbon.textContent = 'Champagne';
    if (labelBow) labelBow.textContent = 'Classic';
    if (tagInput) { tagInput.value = 'For you, always.'; syncTag(); }
    const badge = document.querySelector('.studio__badge');
    if (badge) badge.innerHTML = '<i aria-hidden="true"></i> Live 3D · drag to turn';
    updateSummary();
  });
}

updateSummary();

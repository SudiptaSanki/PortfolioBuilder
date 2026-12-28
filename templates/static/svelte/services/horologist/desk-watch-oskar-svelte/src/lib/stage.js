// DeskStage — owns the renderer, the spring camera, raycasting, every object choreography
// (calibre swap, balance wheel oscillation, gear train, sweeping blued-steel hands, lamp
// mood, ledger hinge, hover lifts) and the DOM overlay placement for the calibre index and
// the service ledger sheet.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LAYOUT, propsLayout } from './layout.js';
import { buildScene, applyPropLayout } from './scene.js';
import { buildTextures } from './textures.js';
import { CALIBRES } from '../data/portfolio.js';
import { clamp, lerp, ss } from './util.js';

const DEG = Math.PI / 180;
const L = LAYOUT;
const TOP = L.mov.top;
const BARREL_SPEED = -0.085;
const RATCHET_SPEED = 0.42;

class Spring {
  constructor(v = 0, k = 90, c = 18) {
    this.v = v;
    this.target = v;
    this.vel = 0;
    this.k = k;
    this.c = c;
  }
  set(t) { this.target = t; }
  snap(t) { this.target = t; this.v = t; this.vel = 0; }
  step(dt) {
    const n = Math.min(48, Math.max(2, Math.ceil(dt / 0.008)));
    const h = dt / n;
    for (let i = 0; i < n; i += 1) {
      const a = -this.k * (this.v - this.target) - this.c * this.vel;
      this.vel += a * h;
      this.v += this.vel * h;
    }
    return this.v;
  }
}

const LIFT_KEYS = ['movement', 'lamp', 'tools', 'ledger', 'envelope'];
const HOVER_ALIAS = { movement: 'movement', gear: 'movement', inspect: 'movement', lamp: 'lamp', tools: 'tools', ledger: 'ledger', envelope: 'envelope' };

export class DeskStage {
  constructor(canvas, { onChange } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenCalibre = null;
    this.onToast = null;
    this.onLamp = null;
    this.onCalibre = null;

    this.reduced = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;
    this.vw = 1;
    this.vh = 1;
    this.aspect = 1;
    this.portrait = false;
    this.layout = propsLayout(false);

    this.state = {
      view: 'desk',
      calibre: 0,
      lamp: 'day',
      hover: null,
      overlayReady: false,
      reduced: this.reduced,
    };

    // camera springs
    this.camPos = new Spring(0, 58, 15.2);
    this.camPosY = new Spring(14, 58, 15.2);
    this.camPosZ = new Spring(4, 58, 15.2);
    this.camTgtX = new Spring(0, 58, 15.2);
    this.camTgtY = new Spring(0, 58, 15.2);
    this.camTgtZ = new Spring(0.2, 58, 15.2);
    this.camUpX = new Spring(0, 60, 16);
    this.camUpY = new Spring(0, 60, 16);
    this.camUpZ = new Spring(-1, 60, 16);
    this.camFov = new Spring(35, 70, 17);

    // prop springs
    this.calSwap = new Spring(0, 70, 15);
    this.ledgerOpen = new Spring(0, 62, 15.5);
    this.lampT = new Spring(0, 34, 11.5);
    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    this.lifts = {};
    LIFT_KEYS.forEach((k) => { this.lifts[k] = new Spring(0, 210, 25); });

    this.dragMode = null;
    this.drag = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.overlay = { calibre: null, ledger: null };
    this.lastEmit = '';
    this.disposed = false;
    this.needsRender = true;
    this.restoreTimer = null;
    this.vel = { x: 0, z: 0 };
    this.wheelAt = 0;
    this.frameCount = 0;
    this.ctxLost = 0;
    this.ctxRestored = 0;

    // animation clock + real-time hands
    this.animT = 0;
    const now0 = new Date();
    this.clockSecs = now0.getHours() * 3600 + now0.getMinutes() * 60 + now0.getSeconds() + now0.getMilliseconds() / 1000;

    // colour anchors for the lamp lerp
    this.col = {
      hemiDay: new THREE.Color(0xdfe9ee),
      hemiWarm: new THREE.Color(0xffe4c2),
      gndDay: new THREE.Color(0x14231c),
      gndWarm: new THREE.Color(0x1d140b),
      keyDay: new THREE.Color(0xeaf3f8),
      keyWarm: new THREE.Color(0xffe3bf),
      benchDay: new THREE.Color(0xf2f7fa),
      benchWarm: new THREE.Color(0xffd5a2),
    };

    this.tv = new THREE.Vector3();
    this.tv2 = new THREE.Vector3();
    this.tv3 = new THREE.Vector3();
  }

  async init() {
    this.textures = buildTextures(CALIBRES);
    const kit = buildScene(this.textures, { calibres: CALIBRES });
    this.kit = kit;
    this.scene = kit.scene;
    this.hitMeshes = kit.hitMeshes;
    this.g = kit.g;
    this.lights = kit.lights;
    this.root = kit.root;
    applyPropLayout(this.g, this.layout);

    const renderer = this.makeRenderer(this.canvas);
    this.renderer = renderer;

    try {
      this.makeEnv();
    } catch (e) {
      this.envTex = null;
    }

    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 160);
    this.camera.up.set(0, 0, -1);
    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    // overlay anchors (calibre index beside the movement, ledger sheet beside the ledger)
    this.calAnchor = new THREE.Object3D();
    this.ledgerAnchor = new THREE.Object3D();
    this.scene.add(this.calAnchor);
    this.scene.add(this.ledgerAnchor);
    this.placeAnchors();

    this.applyCalibre(0);

    this.resize(true);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('wheel', this.onWheel, { passive: false });
    this.bindCanvas();

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = (e) => { this.reduced = e.matches; this.state.reduced = e.matches; };
    if (this.mq.addEventListener) this.mq.addEventListener('change', this.onMq);

    this.snapAll();
    this.lastTime = performance.now();
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
    return this;
  }

  makeEnv() {
    const renderer = this.renderer;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    this.envRT = pmrem.fromScene(envScene, 0.04);
    this.envTex = this.envRT.texture;
    pmrem.dispose();
    this.envMats = [];
    this.scene.traverse((o) => {
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      mats.forEach((m) => {
        if (m && m.isMeshStandardMaterial && m.metalness >= 0.45 && !m.envMap) {
          m.envMap = this.envTex;
          m.needsUpdate = true;
          const base = m.envMapIntensity || 1;
          this.envMats.push({ mat: m, base });
        }
      });
    });
  }

  bindCanvas() {
    const c = this.canvas;
    c.addEventListener('pointerdown', this.onPointerDown);
    c.addEventListener('pointermove', this.onPointerMove);
    c.addEventListener('pointerup', this.onPointerUp);
    c.addEventListener('pointercancel', this.onPointerUp);
    c.addEventListener('pointerleave', this.onPointerLeave);
    c.addEventListener('webglcontextlost', this.onContextLost, false);
    c.addEventListener('webglcontextrestored', this.onContextRestored, false);
  }

  makeRenderer(canvas) {
    const q = new URLSearchParams(window.location.search);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: q.get('aa') !== '0', powerPreference: 'high-performance' });
    renderer.shadowMap.enabled = q.get('shadow') !== 'off';
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    try { this.loseExt = renderer.getContext().getExtension('WEBGL_lose_context'); } catch (e) { this.loseExt = null; }
    return renderer;
  }

  onContextLost = (ev) => {
    ev.preventDefault();
    this.ctxLost += 1;
    // nudge Chromium to hand the context back promptly if it has not restored on its own
    clearTimeout(this.restoreTimer);
    this.restoreTimer = setTimeout(() => {
      if (this.disposed) return;
      if (this.ctxRestored < this.ctxLost) {
        try { if (this.loseExt) this.loseExt.restoreContext(); } catch (e) { /* noop */ }
      }
    }, 900);
  };

  onContextRestored = () => {
    this.ctxRestored += 1;
    try { if (this.envRT) this.envRT.dispose(); } catch (e) { /* noop */ }
    try {
      // let makeEnv() hand every metal material the freshly generated environment again
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => { if (m && m.isMeshStandardMaterial) m.envMap = null; });
      });
      this.makeEnv();
    } catch (e) { /* noop */ }
    if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
    if (this.scene) {
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => { m.needsUpdate = true; });
      });
    }
    this.lastTime = performance.now();
    this.needsRender = true;
  };

  onResize = () => {
    this.resize();
    if (this.reduced) this.snapAll();
  };

  resize(first = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.vw = w;
    this.vh = h;
    this.aspect = w / h;
    const prevPortrait = this.portrait;
    this.portrait = this.aspect < 0.82;
    this.layout = propsLayout(this.portrait);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    if (first || prevPortrait !== this.portrait) {
      applyPropLayout(this.g, this.layout);
      this.placeAnchors();
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.needsRender = true;
    if (!first && prevPortrait !== this.portrait && this.reduced) this.snapAll();
  }

  placeAnchors() {
    if (!this.calAnchor) return;
    const Lp = this.layout;
    if (this.portrait) {
      this.calAnchor.position.set(Lp.mov.x, 0.5, Lp.mov.z + 0.2);
      this.ledgerAnchor.position.set(Lp.ledger.x, 0.5, Lp.ledger.z + 0.2);
    } else {
      this.calAnchor.position.set(Lp.mov.x + 5.3, 0.5, Lp.mov.z + 0.12);
      this.ledgerAnchor.position.set(Lp.ledger.x + 4.05, 0.5, Lp.ledger.z + 0.05);
    }
  }

  /* --------------------------------------------------------------- poses */

  framePose(center, halfW, halfH, tiltDeg, fov, shift) {
    const t = Math.tan((fov * DEG) / 2);
    const d = Math.max(halfH / t, halfW / (t * this.aspect));
    const visHalfH = d * t;
    const visHalfW = visHalfH * this.aspect;
    const target = new THREE.Vector3(center.x, center.y, center.z);
    if (shift) {
      target.x += (shift.x || 0) * visHalfW;
      target.z += (shift.z || 0) * visHalfH;
    }
    const tilt = tiltDeg * DEG;
    const dir = new THREE.Vector3(0, Math.cos(tilt), Math.sin(tilt));
    const pos = target.clone().addScaledVector(dir, d);
    return { pos, target, up: new THREE.Vector3(0, 0, -1), fov, d };
  }

  computePose() {
    const view = this.state.view;
    const portrait = this.portrait;
    const Lp = this.layout;

    if (view === 'desk') {
      const D = Lp.desk;
      const px = this.panX.v + this.parX.v;
      const pz = this.panZ.v + this.parZ.v;
      const target = new THREE.Vector3(D.cx + px, 0, D.cz + pz);
      const tilt = D.tiltDeg * DEG;
      const yaw = -this.panX.v * 0.03;
      const fov = D.fov;
      const t = Math.tan((fov * DEG) / 2);
      const d = Math.max(D.halfH / t, D.halfW / (t * this.aspect)) * (portrait ? 1.0 : 1.025);
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: new THREE.Vector3(0, 0, -1), fov, d };
    }

    if (view === 'calibre') {
      const m = Lp.mov;
      if (!portrait) {
        const short = this.vh < 560;
        if (short) return this.framePose({ x: m.x + 2.1, y: 0.52, z: m.z + 0.3 }, 5.35, 3.45, 5, 35);
        return this.framePose({ x: m.x + 2.35, y: 0.52, z: m.z + 0.42 }, 5.9, 3.6, 5, 35);
      }
      return this.framePose({ x: m.x + 0.02, y: 0.55, z: m.z + 0.1 }, 2.85, 2.7, 7, 35, { x: 0, z: 0.46 });
    }

    if (view === 'craft') {
      const t = Lp.tools;
      const target = { x: t.x + 0.62, y: 0.42, z: t.z + 0.36 };
      if (!portrait) {
        const short = this.vh < 500;
        return this.framePose(target, 2.55, short ? 2.74 : 2.44, 8, 35, { x: short ? 0.27 : 0.205, z: 0 });
      }
      return this.framePose(target, 2.62, 2.62, 9, 35, { x: 0, z: 0.58 });
    }

    if (view === 'ledger') {
      const l = Lp.ledger;
      if (!portrait) {
        const short = this.vh < 560;
        if (short) return this.framePose({ x: l.x + 1.9, y: 0.5, z: l.z + 0.12 }, 5.4, 3.45, 5, 35);
        return this.framePose({ x: l.x + 0.85, y: 0.5, z: l.z + 0.12 }, 5.75, 3.5, 5, 35);
      }
      return this.framePose({ x: l.x + 0.1, y: 0.58, z: l.z + 0.25 }, 2.8, 2.7, 7, 35, { x: 0, z: 0.46 });
    }

    // service
    const e = Lp.envelope;
    const target = { x: e.x - 0.03, y: 0.36, z: e.z + 0.06 };
    if (!portrait) {
      const short = this.vh < 500;
      return this.framePose(target, 2.58, short ? 2.68 : 2.4, 8, 35, { x: short ? 0.28 : 0.215, z: -0.02 });
    }
    return this.framePose(target, 2.68, 2.68, 9, 35, { x: 0, z: 0.7 });
  }

  /* ----------------------------------------------------------- view control */

  emit(force = false) {
    this.needsRender = true;
    const s = this.state;
    const snap = {
      view: s.view,
      calibre: s.calibre,
      lamp: s.lamp,
      hover: s.hover,
      overlayReady: s.overlayReady,
      reduced: this.reduced,
      portrait: this.portrait,
    };
    const key = JSON.stringify(snap);
    if (!force && key === this.lastEmit) return;
    this.lastEmit = key;
    this.onChange(snap);
  }

  go(view) {
    const s = this.state;
    if (s.view === view) return;
    s.view = view;
    if (view === 'desk') {
      this.panX.set(0);
      this.panZ.set(0);
      this.parX.set(0);
      this.parZ.set(0);
    }
    s.hover = null;
    s.overlayReady = false;
    this.applyTargets();
    this.applyHoverTargets();
    this.setCamTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  setCamTargets() {
    const pose = this.computePose();
    this.camPos.set(pose.pos.x); this.camPosY.set(pose.pos.y); this.camPosZ.set(pose.pos.z);
    this.camTgtX.set(pose.target.x); this.camTgtY.set(pose.target.y); this.camTgtZ.set(pose.target.z);
    this.camUpX.set(pose.up.x); this.camUpY.set(pose.up.y); this.camUpZ.set(pose.up.z);
    this.camFov.set(pose.fov);
  }

  back() {
    if (this.state.view !== 'desk') this.go('desk');
  }

  applyTargets() {
    const s = this.state;
    this.ledgerOpen.set(s.view === 'ledger' ? 1 : 0);
    this.lampT.set(s.lamp === 'warm' ? 1 : 0);
  }

  /* ---------------------------------------------------------------- actions */

  toggleLamp() {
    const s = this.state;
    s.lamp = s.lamp === 'warm' ? 'day' : 'warm';
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
    if (this.onLamp) this.onLamp(s.lamp);
    return s.lamp;
  }

  setLamp(mode) {
    if ((this.state.lamp === 'warm') !== (mode === 'warm')) this.toggleLamp();
  }

  applyCalibre(i) {
    const n = CALIBRES.length;
    const idx = ((i % n) + n) % n;
    this.state.calibre = idx;
    const cal = CALIBRES[idx];
    const g = this.g;
    const T = this.textures;
    g.plateMat.map = T.plates[idx];
    g.plateMat.needsUpdate = true;
    g.accentMat.color.set(cal.tone.accent);
    g.accentMat.emissive.set(cal.tone.accent);
    g.accentMat.emissiveIntensity = 0.08;
    this.emit();
    if (this.onCalibre) this.onCalibre(idx);
  }

  setCalibre(i, { silent = false, swap = true } = {}) {
    const n = CALIBRES.length;
    const idx = ((i % n) + n) % n;
    if (idx === this.state.calibre) return idx;
    if (swap && !this.reduced) {
      this.calSwap.snap(1);
      this.calSwap.set(0);
    } else {
      this.calSwap.snap(0);
    }
    this.applyCalibre(idx);
    void silent;
    return idx;
  }

  stepCalibre(dir) {
    return this.setCalibre(this.state.calibre + dir);
  }

  /* --------------------------------------------------------------- picking */

  projectPoint(x, y, z) {
    this.tv.set(x, y, z).project(this.camera);
    return {
      x: (this.tv.x * 0.5 + 0.5) * this.vw,
      y: (-this.tv.y * 0.5 + 0.5) * this.vh,
    };
  }

  worldToScreen(obj, ox = 0, oy = 0, oz = 0) {
    obj.updateWorldMatrix(true, false);
    this.tv3.set(ox, oy, oz);
    obj.localToWorld(this.tv3);
    return this.projectPoint(this.tv3.x, this.tv3.y, this.tv3.z);
  }

  pickAt(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hits = this.ray.intersectObjects(this.hitMeshes, false);
    if (!hits.length) return null;
    const h = hits[0];
    const ud = h.object.userData;
    if (!ud || !ud.hit) return null;
    return { kind: ud.hit, index: ud.index, object: h.object };
  }

  resolveHover(pick) {
    const s = this.state;
    if (s.view === 'desk' || s.view === 'calibre') {
      if (!pick) return null;
      return HOVER_ALIAS[pick.kind] || null;
    }
    return null;
  }

  setHover(h) {
    if (h === this.state.hover) return;
    this.state.hover = h;
    this.applyHoverTargets();
    this.emit();
  }

  applyHoverTargets() {
    const h = this.state.hover;
    LIFT_KEYS.forEach((k) => this.lifts[k].set(0));
    if (!h) return;
    if (this.lifts[h]) this.lifts[h].set(1);
    if (this.reduced) LIFT_KEYS.forEach((k) => this.lifts[k].snap(this.lifts[k].target));
  }

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') {
      cur = this.dragMode === 'pan' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    } else if (s.view === 'calibre') {
      cur = this.dragMode === 'calibre' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    } else {
      cur = s.hover ? 'pointer' : 'default';
    }
    if (this.canvas.style.cursor !== cur) this.canvas.style.cursor = cur;
  }

  handleClick(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'movement') {
        this.stepCalibre(1);
      } else if (pick.kind === 'gear' || pick.kind === 'inspect') {
        if (this.onOpenCalibre) this.onOpenCalibre(s.calibre);
      } else if (pick.kind === 'lamp') {
        this.toggleLamp();
      } else if (pick.kind === 'tools') {
        this.go('craft');
      } else if (pick.kind === 'ledger') {
        this.go('ledger');
      } else if (pick.kind === 'envelope') {
        this.go('service');
      }
      return;
    }
    if (s.view === 'calibre') {
      if (pick && (pick.kind === 'movement' || pick.kind === 'gear' || pick.kind === 'inspect')) {
        if (this.onOpenCalibre) this.onOpenCalibre(s.calibre);
      }
    }
  }

  /* ----------------------------------------------------------------- input */

  onPointerDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.inside = true;
    const s = this.state;
    try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, startY: e.clientY };
    if (s.view === 'desk') {
      this.dragMode = 'pan';
      this.drag.startPanX = this.panX.target;
      this.drag.startPanZ = this.panZ.target;
      this.vel.x = 0;
      this.vel.z = 0;
    } else if (s.view === 'calibre') {
      this.dragMode = 'calibre';
    } else {
      this.dragMode = null;
    }
    this.setCursor();
  };

  onPointerMove = (e) => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.inside = true;
    const s = this.state;
    if (s.view === 'desk' && !this.reduced) {
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      this.parX.set(clamp(nx, -1, 1) * 0.14);
      this.parZ.set(clamp(ny, -1, 1) * 0.1);
    }
    if (this.drag && e.pointerId === this.drag.id) {
      const dx = e.clientX - this.drag.x;
      const dy = e.clientY - this.drag.y;
      this.drag.moved = Math.max(this.drag.moved, Math.hypot(dx, dy));
      if (this.dragMode === 'pan') {
        const halfWVis = (this.lastD || 18) * Math.tan(((this.lastFov || 35) * DEG) / 2) * this.aspect;
        const wpp = (halfWVis * 2) / this.vw;
        const nx = clamp(this.drag.startPanX - dx * wpp, -1.4, 1.4);
        const nz = clamp(this.drag.startPanZ - dy * wpp * 0.8, -0.75, 0.75);
        this.vel.x = (nx - this.panX.target) * 0.5 + this.vel.x * 0.5;
        this.vel.z = (nz - this.panZ.target) * 0.5 + this.vel.z * 0.5;
        this.panX.set(nx);
        this.panZ.set(nz);
        return;
      }
      if (this.dragMode === 'calibre') {
        if (this.drag.stepped) return;
        const sy = e.clientY - this.drag.startY;
        if (Math.abs(sy) > 44) {
          this.stepCalibre(sy < 0 ? 1 : -1);
          this.drag.stepped = true;
          this.drag.moved = 99;
        }
        return;
      }
      return;
    }
    // hover (mouse / pen only)
    if (e.pointerType === 'touch') return;
    const pick = this.pickAt(e.clientX, e.clientY);
    this.setHover(this.resolveHover(pick));
    this.setCursor();
  };

  onPointerUp = (e) => {
    const wasDrag = this.drag;
    const mode = this.dragMode;
    this.drag = null;
    this.dragMode = null;
    try { this.canvas.releasePointerCapture(e.pointerId); } catch (err) { /* noop */ }
    if (this.canvas.style.cursor !== 'default') this.canvas.style.cursor = '';
    if (!wasDrag) return;
    const dt = Math.max(1, performance.now() - wasDrag.t);
    const upX = e.clientX;
    const upY = e.clientY;
    if (mode === 'pan') {
      const fling = Math.min(1, dt / 260);
      this.panX.set(clamp(this.panX.target + this.vel.x * 0.9 * fling, -1.4, 1.4));
      this.panZ.set(clamp(this.panZ.target + this.vel.z * 0.9 * fling, -0.75, 0.75));
    }
    if (wasDrag.moved < 9 && dt < 750) {
      const pick = this.pickAt(upX, upY);
      this.handleClick(pick);
    }
    const s = this.state;
    if (e.pointerType !== 'touch' && (s.view === 'desk' || s.view === 'calibre')) {
      const pick = this.pickAt(upX, upY);
      this.setHover(this.resolveHover(pick));
    } else {
      this.setHover(null);
    }
    this.setCursor();
  };

  onPointerLeave = () => {
    this.pointer.inside = false;
    this.parX.set(0);
    this.parZ.set(0);
    if (!this.drag && this.state.view === 'desk') this.setHover(null);
  };

  onWheel = (e) => {
    if (this.disposed) return;
    if (this.state.view !== 'calibre') return;
    if (document.querySelector('dialog[open]')) return;
    const t = e.target;
    if (t && t.closest && (t.closest('[data-calibre-sheet]') || t.closest('[data-panel]') || t.closest('[data-ledger-sheet]'))) return;
    e.preventDefault();
    const now = performance.now();
    if (now - this.wheelAt < 200) return;
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) >= 12) {
      this.stepCalibre(d > 0 ? 1 : -1);
      this.wheelAt = now;
    }
  };

  onKeyDown = (e) => {
    if (e.defaultPrevented) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape') {
      if (this.state.view !== 'desk') {
        e.preventDefault();
        this.back();
      }
      return;
    }
    if ((e.key === 'l' || e.key === 'L') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      this.toggleLamp();
      return;
    }
    if (this.state.view === 'calibre') {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        this.stepCalibre(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.stepCalibre(-1);
      }
    }
  };

  /* --------------------------------------------------------------- overlay */

  attachOverlay(els = {}) {
    this.overlay.calibre = els.calibreEl || null;
    this.overlay.ledger = els.ledgerEl || null;
  }

  placeOverlay(el, anchor, halfW, halfD, opts) {
    const v = this.tv;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    const corners = [[-halfW, 0, -halfD], [halfW, 0, -halfD], [halfW, 0, halfD], [-halfW, 0, halfD]];
    for (let i = 0; i < 4; i += 1) {
      v.set(corners[i][0], corners[i][1], corners[i][2]);
      anchor.localToWorld(v);
      v.project(this.camera);
      const sx = (v.x * 0.5 + 0.5) * this.vw;
      const sy = (-v.y * 0.5 + 0.5) * this.vh;
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }
    const inset = opts.inset || 0;
    const padX = 8;
    const padTop = 60;
    const padBottom = this.vw < 760 ? 150 : this.vh < 470 ? 58 : 62;
    let left = minX + inset;
    let top = minY + inset;
    let w = maxX - minX - inset * 2;
    let h = maxY - minY - inset * 2;
    if (!isFinite(w) || w <= 0 || h <= 0) return;
    const dock = opts.dock || null;
    if (w > this.vw - padX * 2) w = this.vw - padX * 2;
    if (h > this.vh - padTop - padBottom) h = this.vh - padTop - padBottom;
    if (dock === 'bottom') {
      w = this.vw * (opts.dockWf || 0.94);
      h = Math.max(this.vh * (opts.dockHf || 0.44), 250);
      if (h > this.vh - padTop - padBottom) h = this.vh - padTop - padBottom;
      left = (this.vw - w) / 2;
      top = this.vh - padBottom - h;
    } else if (dock === 'right') {
      w = Math.min(this.vw * (opts.dockWf || 0.44), 430);
      h = this.vh - padTop - 14;
      left = this.vw - w - 12;
      top = padTop;
    } else {
      left = clamp(left, padX, Math.max(padX, this.vw - w - padX));
      top = clamp(top, padTop, Math.max(padTop, this.vh - h - padBottom));
    }
    el.style.left = `${left.toFixed(1)}px`;
    el.style.top = `${top.toFixed(1)}px`;
    el.style.width = `${w.toFixed(1)}px`;
    el.style.height = `${h.toFixed(1)}px`;
    if (el.dataset.placed !== '1') el.dataset.placed = '1';
  }

  /* ------------------------------------------------------------------ loop */

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.4);
    this.lastTime = now;
    this.frameCount += 1;
    const s = this.state;
    const g = this.g;
    const Lp = this.layout;
    const lift = this.lifts;

    this.applyTargets();
    if (this.reduced) this.snapTargets();
    else {
      this.calSwap.step(dt);
      this.ledgerOpen.step(dt);
      this.lampT.step(dt);
      this.panX.step(dt);
      this.panZ.step(dt);
      this.parX.step(dt);
      this.parZ.step(dt);
      for (let i = 0; i < LIFT_KEYS.length; i += 1) this.lifts[LIFT_KEYS[i]].step(dt);
      this.animT += dt;
    }

    /* ---- camera ---- */
    if (this.reduced) this.snapPose();
    const pose = this.computePose();
    this.camPos.set(pose.pos.x); this.camPosY.set(pose.pos.y); this.camPosZ.set(pose.pos.z);
    this.camTgtX.set(pose.target.x); this.camTgtY.set(pose.target.y); this.camTgtZ.set(pose.target.z);
    this.camUpX.set(pose.up.x); this.camUpY.set(pose.up.y); this.camUpZ.set(pose.up.z);
    this.camFov.set(pose.fov);
    if (!this.reduced) {
      this.camPos.step(dt); this.camPosY.step(dt); this.camPosZ.step(dt);
      this.camTgtX.step(dt); this.camTgtY.step(dt); this.camTgtZ.step(dt);
      this.camUpX.step(dt); this.camUpY.step(dt); this.camUpZ.step(dt);
      this.camFov.step(dt);
    }
    this.camera.position.set(this.camPos.v, this.camPosY.v, this.camPosZ.v);
    this.camera.up.set(this.camUpX.v, this.camUpY.v, this.camUpZ.v).normalize();
    this.camera.lookAt(this.camTgtX.v, this.camTgtY.v, this.camTgtZ.v);
    if (Math.abs(this.camera.fov - this.camFov.v) > 0.001) {
      this.camera.fov = this.camFov.v;
      this.camera.updateProjectionMatrix();
    }
    this.camera.updateMatrixWorld(true);
    this.lastD = pose.d;
    this.lastFov = this.camFov.v;

    /* ---- hover lifts ---- */
    const cs = clamp(this.calSwap.v, 0, 1);
    g.movementGroup.position.set(Lp.mov.x, 0.07 * Math.sin(Math.PI * cs) + 0.022 * lift.movement.v, Lp.mov.z);
    g.movementGroup.rotation.y = 0.05 * cs;
    g.lampGroup.position.set(Lp.lamp.x, 0.03 * lift.lamp.v, Lp.lamp.z);
    g.toolsGroup.position.set(Lp.tools.x, 0.05 * lift.tools.v, Lp.tools.z);
    g.ledgerGroup.position.set(Lp.ledger.x, 0.05 * lift.ledger.v, Lp.ledger.z);
    g.envelopeGroup.position.set(Lp.envelope.x, 0.05 * lift.envelope.v, Lp.envelope.z);

    /* ---- movement motion ---- */
    const mt = this.animT;
    const cal = CALIBRES[s.calibre];
    for (let i = 0; i < g.gears.length; i += 1) {
      g.gears[i].mesh.rotation.y = g.gears[i].base + mt * g.gears[i].speed;
    }
    g.barrelGear.rotation.y = 0.3 + mt * BARREL_SPEED;
    g.ratchet.rotation.y = 0.9 + mt * RATCHET_SPEED;
    const osc = Math.sin(mt * Math.PI * 2 * cal.beatHz);
    g.balanceGroup.rotation.y = 2.3 * osc;
    g.palletPivot.rotation.y = 0.24 * Math.sin(mt * Math.PI * 2 * cal.beatHz + 0.7);
    g.hairspring.scale.setScalar(1 + 0.018 * Math.sin(mt * Math.PI * 2 * cal.beatHz + 0.3));
    const secs = this.clockSecs + mt;
    const TAU = Math.PI * 2;
    g.secondHand.rotation.y = ((secs % 60) / 60) * TAU;
    g.minuteHand.rotation.y = (((secs / 60) % 60) / 60) * TAU;
    g.hourHand.rotation.y = (((secs / 3600) % 12) / 12) * TAU;

    /* ---- lamp mood ---- */
    const lt = ss(clamp(this.lampT.v, 0, 1));
    const c = this.col;
    const ls = this.lights;
    ls.hemi.intensity = lerp(0.62, 0.5, lt);
    ls.hemi.color.copy(c.hemiDay).lerp(c.hemiWarm, lt);
    ls.hemi.groundColor.copy(c.gndDay).lerp(c.gndWarm, lt);
    ls.key.intensity = lerp(1.45, 0.8, lt);
    ls.key.color.copy(c.keyDay).lerp(c.keyWarm, lt);
    ls.fill.intensity = lerp(0.3, 0.14, lt);
    ls.benchLight.intensity = lerp(3.4, 2.3, lt);
    ls.benchLight.color.copy(c.benchDay).lerp(c.benchWarm, lt);
    ls.lampSpot.intensity = 130 * lt;
    g.bulbMat.emissiveIntensity = lerp(0.3, 2.6, lt);
    g.beamMat.opacity = lerp(0.0, 0.34, lt);
    g.matGlowMat.opacity = lerp(0.045, 0.55, lt);
    this.renderer.toneMappingExposure = lerp(1.06, 1.14, lt);

    /* ---- ledger hinge: the cover turns 180° about the spine (z axis) and settles on the mat ---- */
    const ott = ss(clamp(this.ledgerOpen.v, 0, 1));
    g.coverPivot.rotation.z = Math.PI * 0.985 * ott;
    g.coverPivot.position.y = lerp(0.355, 0.122, ott);

    /* ---- overlays (calibre index beside the movement; ledger sheet beside the ledger) ---- */
    const wantCal = s.view === 'calibre';
    const wantLed = s.view === 'ledger';
    const settled = this.poseSettled();
    const ready = (wantCal || wantLed) && settled;
    if (ready && wantCal && this.overlay.calibre) {
      const narrowP = this.vw < 760;
      const shortL = !narrowP && this.vh < 560;
      const dock = narrowP ? 'bottom' : shortL ? 'right' : null;
      this.placeOverlay(this.overlay.calibre, this.calAnchor, 2.24, 1.96, {
        inset: 2,
        dock,
        dockWf: narrowP ? 0.94 : 0.44,
        dockHf: narrowP ? 0.44 : 1,
      });
    }
    if (ready && wantLed && this.overlay.ledger) {
      const narrowP = this.vw < 760;
      const shortL = !narrowP && this.vh < 560;
      const dock = narrowP ? 'bottom' : shortL ? 'right' : null;
      this.placeOverlay(this.overlay.ledger, this.ledgerAnchor, 2.24, 1.96, {
        inset: 2,
        dock,
        dockWf: narrowP ? 0.94 : 0.44,
        dockHf: narrowP ? 0.46 : 1,
      });
    }
    if (ready !== s.overlayReady) {
      s.overlayReady = ready;
      this.emit();
    }

    /* ---- shadows only refresh while the camera or a prop spring is still moving ---- */
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.camPos) || chk(this.camPosY) || chk(this.camPosZ) || chk(this.camTgtX) || chk(this.camTgtY) || chk(this.camTgtZ) || chk(this.camFov);
    if (!moving) moving = chk(this.calSwap) || chk(this.ledgerOpen) || chk(this.lampT) || chk(this.panX) || chk(this.panZ);
    if (!moving) {
      for (let i = 0; i < LIFT_KEYS.length; i += 1) {
        if (chk(this.lifts[LIFT_KEYS[i]])) { moving = true; break; }
      }
    }
    const dirty = this.needsRender;
    const wantRender = !this.reduced || moving || dirty || this.frameCount < 4;
    if (moving || dirty || this.frameCount < 4) this.renderer.shadowMap.needsUpdate = true;
    if (wantRender) {
      this.renderer.render(this.scene, this.camera);
      this.needsRender = false;
    }
  }

  snapPose() {
    const pose = this.computePose();
    this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
    this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
    this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
    this.camFov.snap(pose.fov);
    this.lastD = pose.d;
    this.lastFov = pose.fov;
  }

  snapTargets() {
    [this.calSwap, this.ledgerOpen, this.lampT, this.panX, this.panZ, this.parX, this.parZ,
      ...LIFT_KEYS.map((k) => this.lifts[k])].forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
    const pose = this.computePose();
    this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
    this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
    this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
    this.camFov.snap(pose.fov);
    this.lastD = pose.d;
    this.lastFov = pose.fov;
  }

  snapAll() {
    this.applyTargets();
    this.panX.snap(this.panX.target);
    this.panZ.snap(this.panZ.target);
    this.parX.snap(0);
    this.parZ.snap(0);
    this.calSwap.snap(this.calSwap.target === 0 ? 0 : this.calSwap.v);
    this.calSwap.snap(0);
    this.ledgerOpen.snap(this.ledgerOpen.target);
    this.lampT.snap(this.lampT.target);
    LIFT_KEYS.forEach((k) => this.lifts[k].snap(this.lifts[k].target));
    this.snapPose();
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 7;
    return (
      e(this.camPos, 0.015) && e(this.camPosY, 0.015) && e(this.camPosZ, 0.015) &&
      e(this.camTgtX, 0.015) && e(this.camTgtY, 0.015) && e(this.camTgtZ, 0.015) &&
      e(this.camFov, 0.08) && e(this.ledgerOpen, 0.006) && e(this.lampT, 0.01)
    );
  }

  /* ----------------------------------------------------------------- debug */

  debug() {
    const s = this.state;
    const pose = this.computePose();
    const ls = this.lights;
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps;
    return {
      view: s.view,
      calibre: s.calibre,
      calibreName: CALIBRES[s.calibre].model,
      lamp: s.lamp,
      lampT: +this.lampT.v.toFixed(4),
      calSwap: +this.calSwap.v.toFixed(4),
      ledgerOpen: +this.ledgerOpen.v.toFixed(4),
      hover: s.hover,
      overlayReady: s.overlayReady,
      portrait: this.portrait,
      reduced: this.reduced,
      pan: [+this.panX.v.toFixed(3), +this.panZ.v.toFixed(3)],
      cam: [+this.camPos.v.toFixed(3), +this.camPosY.v.toFixed(3), +this.camPosZ.v.toFixed(3)],
      target: [+this.camTgtX.v.toFixed(3), +this.camTgtY.v.toFixed(3), +this.camTgtZ.v.toFixed(3)],
      fov: +this.camFov.v.toFixed(2),
      frames: this.frameCount,
      calls: this.renderer ? this.renderer.info.render.calls : 0,
      tris: this.renderer ? this.renderer.info.render.triangles : 0,
      textures: this.renderer ? this.renderer.info.memory.textures : 0,
      buildMs: this.textures ? this.textures.buildMs : 0,
      ctxLost: this.ctxLost || 0,
      ctxRestored: this.ctxRestored || 0,
      settled: this.poseSettled(),
      lights: {
        hemi: +ls.hemi.intensity.toFixed(3),
        key: +ls.key.intensity.toFixed(3),
        spot: +ls.lampSpot.intensity.toFixed(2),
        exposure: +this.renderer.toneMappingExposure.toFixed(3),
        bulb: +this.g.bulbMat.emissiveIntensity.toFixed(3),
        beam: +this.g.beamMat.opacity.toFixed(3),
        glow: +this.g.matGlowMat.opacity.toFixed(3),
      },
      motion: {
        balance: +this.g.balanceGroup.rotation.y.toFixed(3),
        second: +this.g.secondHand.rotation.y.toFixed(4),
        escape: +this.g.gears[3].mesh.rotation.y.toFixed(3),
        t: +this.animT.toFixed(3),
        hz: CALIBRES[s.calibre].beatHz,
      },
      near: {
        cam: e(this.camPos, 0.02) && e(this.camPosY, 0.02) && e(this.camPosZ, 0.02),
        tgt: e(this.camTgtX, 0.02) && e(this.camTgtY, 0.02) && e(this.camTgtZ, 0.02),
      },
      poseD: +pose.d.toFixed(3),
    };
  }

  /* -------------------------------------- screen positions for verification */

  screenOfMovement() {
    return this.worldToScreen(this.g.movementGroup, -0.12, TOP + 0.09, -1.02);
  }

  screenOfGear() {
    return this.worldToScreen(this.g.movementGroup, 0.64, TOP + 0.09, 0.1);
  }

  screenOfInspect() {
    return this.worldToScreen(this.g.movementGroup, 0, 0.07, 3.5);
  }

  screenOfLamp() {
    return this.worldToScreen(this.g.lampGroup, 0.1, 0.2, 0.0);
  }

  screenOfTools() {
    return this.worldToScreen(this.g.toolsGroup, 0, 0.16, -0.82);
  }

  screenOfLedger() {
    return this.worldToScreen(this.g.ledgerGroup, 0.2, 0.47, 0.9);
  }

  screenOfEnvelope() {
    return this.worldToScreen(this.g.envelopeGroup, 0.2, 0.12, 0.75);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.restoreTimer);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('wheel', this.onWheel);
    if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
    try { this.renderer.dispose(); } catch (e) { /* noop */ }
    try { if (this.envRT) this.envRT.dispose(); } catch (e) { /* noop */ }
  }
}

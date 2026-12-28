// DeskStage — owns the renderer, the spring camera, raycasting, all object choreography
// (Daylight ↔ Blacklight cross-fade, plate flips, ink-drum toggles, ink switch knob,
// zine slide + cover, hover lifts) and the DOM overlay placement for the open zine spread
// and the anchoring of the ink dock under the lightbox.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  LAYOUT, propsLayout, tabWorld, printWorld, drumWorld, inkSwitchWorld, pressWorld, zineWorld,
  orderWorld, spreadWorld, dockAnchor, lightboxLocalToWorld,
} from './layout.js';
import { buildScene } from './scene.js';
import { buildTextures } from './textures.js';
import { PLATES, DRUMS } from '../data/riso.js';
import { paintPlate } from './plates.js';
import { clamp, lerp, ss } from './util.js';

const DEG = Math.PI / 180;
const L = LAYOUT;

class Spring {
  constructor(v = 0, k = 90, c = 18) {
    this.v = v;
    this.target = v;
    this.vel = 0;
    this.k = k;
    this.c = c;
  }
  set(t) {
    this.target = t;
  }
  snap(t) {
    this.target = t;
    this.v = t;
    this.vel = 0;
  }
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

const LAYER_KEYS = ['pink', 'blue', 'yellow'];
const LIFTS = [
  'print', 'switch', 'press', 'zines', 'order',
  'tab0', 'tab1', 'tab2', 'tab3', 'tab4', 'tab5',
  'drum0', 'drum1', 'drum2',
];
const TAB_KEYS = ['tabSel0', 'tabSel1', 'tabSel2', 'tabSel3', 'tabSel4', 'tabSel5'];
const DRUM_KEYS = ['drumOn0', 'drumOn1', 'drumOn2'];

const C = {
  white: new THREE.Color(0xffffff),
  bgDay: new THREE.Color(0xc8d0d8),
  bgNeon: new THREE.Color(0x0a0714),
  deskDay: new THREE.Color(0xffffff),
  deskNeon: new THREE.Color(0x4b4560),
  matDay: new THREE.Color(0xffffff),
  matNeon: new THREE.Color(0x5b5680),
  lbTopDay: new THREE.Color(0xffffff),
  lbTopNeon: new THREE.Color(0x9a7bff),
  lbSideDay: new THREE.Color(0x252a32),
  lbSideNeon: new THREE.Color(0x1a1526),
  spillDay: new THREE.Color(0xffffff),
  spillNeon: new THREE.Color(0xff7ad9),
  haloDay: new THREE.Color(0xffffff),
  haloNeon: new THREE.Color(0xff7ad9),
  printDayTint: new THREE.Color(0xffffff),
  printNeonTint: new THREE.Color(0x3b3654),
  stackTopDay: new THREE.Color(0xe7eae9),
  stackTopNeon: new THREE.Color(0x4d4966),
  stackSideDay: new THREE.Color(0xffffff),
  stackSideNeon: new THREE.Color(0x6f6a92),
  underDay: [new THREE.Color(0xe2e6e5), new THREE.Color(0xd9dedd)],
  underNeon: [new THREE.Color(0x3d3a55), new THREE.Color(0x38354f)],
  tabSideDay: new THREE.Color(0xe9eceb),
  tabSideNeon: new THREE.Color(0x6f6a92),
  tabTopDay: new THREE.Color(0xffffff),
  tabTopNeon: new THREE.Color(0x9a93c4),
  cradleDay: new THREE.Color(0xffffff),
  cradleNeon: new THREE.Color(0x8a80b0),
  hemiDay: new THREE.Color(0xf1f4f6),
  hemiNeon: new THREE.Color(0x4a3f8a),
  gndDay: new THREE.Color(0x1c2026),
  gndNeon: new THREE.Color(0x0f0a22),
  keyDay: new THREE.Color(0xf6f8fa),
  keyNeon: new THREE.Color(0x9d84ff),
  fillDay: new THREE.Color(0xc9d6e2),
  fillNeon: new THREE.Color(0x2f6bff),
  glowDay: new THREE.Color(0xffffff),
  glowNeon: new THREE.Color(0xb07cff),
  ringDay: new THREE.Color(0x8c99a6),
  ringNeon: new THREE.Color(0xff61c8),
  coverDay: new THREE.Color(0xffffff),
  coverNeon: new THREE.Color(0x8c84b4),
  rackDay: new THREE.Color(0x2a3038),
  rackNeon: new THREE.Color(0x1e1b2c),
  amberDay: new THREE.Color(0xffffff),
  amberNeon: new THREE.Color(0x8a82b0),
  drumHex: [new THREE.Color(0xff48b0), new THREE.Color(0x0078bf), new THREE.Color(0xffe800)],
  ledDim: new THREE.Color(0x3b424c),
  ledNeon: new THREE.Color(0xffd6f2),
  set(c, hex) {
    return c.set(hex);
  },
};

export class DeskStage {
  constructor(canvas, { onChange } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenDossier = null;
    this.onToast = null;
    this.onLight = null;
    this.onPlate = null;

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
      light: 'day',
      plateIndex: 0,
      layers: { pink: true, blue: true, yellow: true },
      misreg: 2,
      hover: null,
      overlayReady: false,
      reduced: this.reduced,
      portrait: false,
    };

    this.camPos = new Spring(0, 58, 15.2);
    this.camPosY = new Spring(14, 58, 15.2);
    this.camPosZ = new Spring(4, 58, 15.2);
    this.camTgtX = new Spring(0, 58, 15.2);
    this.camTgtY = new Spring(0, 58, 15.2);
    this.camTgtZ = new Spring(0.1, 58, 15.2);
    this.camUpX = new Spring(0, 60, 16);
    this.camUpY = new Spring(0, 60, 16);
    this.camUpZ = new Spring(-1, 60, 16);
    this.camFov = new Spring(35, 70, 17);

    this.lightT = new Spring(1, 46, 12.5);
    this.zineT = new Spring(0, 82, 19);
    this.coverT = new Spring(0, 138, 21);
    this.flip = new Spring(1, 120, 20);

    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    this.lifts = {};
    LIFTS.forEach((k) => { this.lifts[k] = new Spring(0, 210, 25); });
    this.tabSel = TAB_KEYS.map(() => new Spring(0, 150, 22));
    this.drumOn = DRUM_KEYS.map((k) => new Spring(1, 140, 21));

    this.drag = null;
    this.dragMode = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.overlay = { zine: null };
    this.dockEl = null;
    this.dockPlaced = false;
    this.onDockPlaced = null;
    this.lastEmit = '';
    this.disposed = false;
    this.vel = { x: 0, z: 0 };
    this.tv = new THREE.Vector3();
    this.tv2 = new THREE.Vector3();
    this.tmpC = new THREE.Color();
    this.tmpC2 = new THREE.Color();
    this.lastPaintSig = '';
    this.paintCount = 0;
    this.clock = 0;
    this.lastPointerDown = null;
  }

  async init() {
    this.textures = buildTextures();
    const kit = buildScene(this.textures);
    this.kit = kit;
    this.scene = kit.scene;
    this.hitMeshes = kit.hitMeshes;
    this.g = kit.g;
    this.lights = kit.lights;

    this.renderer = this.makeRenderer(this.canvas);
    const renderer = this.renderer;
    this.ctxLost = 0;
    this.ctxRestored = 0;
    this.ctxIsLost = false;
    this.frameCount = 0;

    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new RoomEnvironment();
      this.envRT = pmrem.fromScene(envScene, 0.04);
      this.envTex = this.envRT.texture;
      pmrem.dispose();
      this.envMats = [];
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => {
          if (m && m.isMeshStandardMaterial && m.metalness >= 0.4 && !m.envMap) {
            m.envMap = this.envTex;
            m.needsUpdate = true;
            const base = m.envMapIntensity || 1;
            this.envMats.push({ mat: m, base });
          }
        });
      });
    } catch (e) {
      this.envTex = null;
    }

    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 140);
    this.camera.up.set(0, 0, -1);
    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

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
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    try { this.loseExt = renderer.getContext().getExtension('WEBGL_lose_context'); } catch (e) { this.loseExt = null; }
    return renderer;
  }

  onContextLost = (ev) => {
    ev.preventDefault();
    this.ctxLost += 1;
    this.ctxIsLost = true;
  };

  onContextRestored = () => {
    this.ctxRestored += 1;
    this.ctxIsLost = false;
    if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
    if (this.scene) {
      this.scene.traverse((o) => {
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => { m.needsUpdate = true; });
      });
    }
    this.lastTime = performance.now();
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
    this.state.portrait = this.portrait;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    if (first || prevPortrait !== this.portrait) this.applyProps();
    if (!first && prevPortrait !== this.portrait && this.reduced) this.snapAll();
  }

  applyProps() {
    const Lp = this.layout;
    const g = this.g;
    g.lightbox.group.position.set(Lp.lightbox.x, 0, Lp.lightbox.z);
    g.lightbox.group.rotation.y = Lp.lightbox.rot;
    if (g.lightbox.spillMesh) {
      g.lightbox.spillMesh.position.set(Lp.lightbox.x, 0.045, Lp.lightbox.z + 0.1);
    }
    this.lights.glowLight.position.set(Lp.lightbox.x, 2.1, Lp.lightbox.z + 0.1);
    this.lights.neonGlow.position.set(Lp.lightbox.x - 0.4, 2.4, Lp.lightbox.z + 0.2);
    // drums root
    const drumsRoot = g.drums[0].group.parent;
    drumsRoot.position.set(Lp.drums.x, 0, Lp.drums.z);
    g.inkSwitch.group.position.set(Lp.inkSwitch.x, 0, Lp.inkSwitch.z);
    g.inkSwitch.group.rotation.y = Lp.inkSwitch.rot;
    g.press.group.position.set(Lp.press.x, 0, Lp.press.z);
    g.press.group.rotation.y = Lp.press.rot;
    g.rack.group.position.set(Lp.zine.x, 0, Lp.zine.z);
    g.rack.group.rotation.y = Lp.zine.rot;
    if (this.state.view !== 'zines') {
      g.zine.group.position.set(Lp.zine.x, 0.12, Lp.zine.z);
      g.zine.group.rotation.y = Lp.zine.rot;
    }
    g.order.group.position.set(Lp.order.x, 0, Lp.order.z);
    g.order.group.rotation.y = Lp.order.rot;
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

  panelShift() {
    if (this.vw <= 760) return 0;
    const pw = this.vh < 460 ? 372 : 478;
    return (pw / this.vw) * 0.8;
  }

  computePose() {
    const view = this.state.view;
    const portrait = this.portrait;
    const Lp = this.layout;
    const short = this.vh < 500;

    if (view === 'desk') {
      const D = Lp.desk;
      const px = this.panX.v + this.parX.v;
      const pz = this.panZ.v + this.parZ.v;
      const shortLand = !portrait && this.vh < 500 && this.vw > 600;
      const target = new THREE.Vector3(D.cx + px, 0, D.cz + pz + (shortLand ? 0.5 : 0));
      const tilt = D.tiltDeg * DEG;
      const yaw = -this.panX.v * 0.03;
      const fov = D.fov;
      const t = Math.tan((fov * DEG) / 2);
      const halfW = shortLand ? 10.0 : D.halfW;
      const halfH = shortLand ? 4.7 : D.halfH;
      const d = Math.max(halfH / t, halfW / (t * this.aspect)) * (portrait ? 1.0 : 1.025);
      const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(tilt), Math.cos(tilt), Math.cos(yaw) * Math.sin(tilt));
      return { pos: target.clone().addScaledVector(dir, d), target, up: new THREE.Vector3(0, 0, -1), fov, d };
    }

    if (view === 'press') {
      const p = pressWorld(portrait);
      const target = { x: p.x, y: 0.34, z: p.z };
      if (!portrait) {
        return this.framePose(target, 2.8, 2.38, 20, 35, { x: this.panelShift(), z: 0.0 });
      }
      return this.framePose(target, 2.45, 2.45, 16, 35, { x: 0, z: 0.58 });
    }

    if (view === 'zines') {
      const Sp = spreadWorld();
      const target = { x: Sp.x, y: 0.98, z: Sp.z };
      if (!portrait) return this.framePose(target, 3.04, 2.32, 5, 35, { x: 0, z: -0.01 });
      return this.framePose(target, 2.98, 2.98, 6, 35, { x: 0, z: 0.0 });
    }

    // order
    const o = orderWorld(portrait);
    const target = { x: o.x, y: 0.36, z: o.z };
    if (!portrait) {
      return this.framePose(target, 2.55, short ? 2.56 : 2.3, 8, 35, { x: this.panelShift() * (short ? 1.12 : 1.0), z: -0.02 });
    }
    return this.framePose(target, 2.62, 2.62, 9, 35, { x: 0, z: 0.6 });
  }

  /* --------------------------------------------------------- state control */

  emit(force = false) {
    const s = this.state;
    const snap = {
      view: s.view,
      light: s.light,
      plateIndex: s.plateIndex,
      layers: { pink: s.layers.pink, blue: s.layers.blue, yellow: s.layers.yellow },
      misreg: s.misreg,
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
    if (view === 'zines') {
      this.zineT.set(1);
      this.coverT.set(1);
    } else {
      this.zineT.set(0);
      this.coverT.set(0);
    }
    this.applyHoverTargets();
    if (this.reduced) this.snapAll();
    this.emit();
  }

  back() {
    if (this.state.view !== 'desk') this.go('desk');
  }

  toggleLight() {
    this.state.light = this.state.light === 'day' ? 'neon' : 'day';
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
    if (this.onLight) this.onLight(this.state.light);
    return this.state.light;
  }

  setLight(mode) {
    if (this.state.light !== mode) this.toggleLight();
  }

  setPlate(i, { flip = true, emitNow = true, source = 'ui' } = {}) {
    const n = PLATES.length;
    const next = ((i % n) + n) % n;
    if (next === this.state.plateIndex) return this.state.plateIndex;
    this.state.plateIndex = next;
    if (this.reduced) {
      this.flip.snap(1);
    } else if (flip) {
      this.flip.snap(0);
      this.flip.set(1);
    }
    if (emitNow) this.emit();
    if (this.onPlate) this.onPlate(next, source);
    return next;
  }

  stepPlate(dir) {
    return this.setPlate(this.state.plateIndex + dir, { flip: true, source: 'step' });
  }

  toggleLayer(i) {
    const key = LAYER_KEYS[i];
    if (!key) return null;
    this.state.layers[key] = !this.state.layers[key];
    this.applyTargets();
    if (this.reduced) {
      this.drumOn[i].snap(this.drumOn[i].target);
    }
    this.emit();
    return this.state.layers[key];
  }

  setLayer(key, on) {
    if (!(key in this.state.layers)) return;
    if (this.state.layers[key] === !!on) return;
    this.state.layers[key] = !!on;
    this.applyTargets();
    if (this.reduced) {
      this.drumOn.forEach((sp) => sp.snap(sp.target));
    }
    this.emit();
  }

  setMisreg(v) {
    const n = clamp(Number(v) || 0, 0, 10);
    if (n === this.state.misreg) return;
    this.state.misreg = Math.round(n * 10) / 10;
    this.emit();
  }

  applyTargets() {
    const s = this.state;
    this.lightT.set(s.light === 'day' ? 1 : 0);
    const open = s.view === 'zines' ? 1 : 0;
    this.zineT.set(open);
    this.coverT.set(open);
    LAYER_KEYS.forEach((k, i) => this.drumOn[i].set(s.layers[k] ? 1 : 0));
    this.tabSel.forEach((sp, i) => sp.set(i === s.plateIndex ? 1 : 0));
  }

  applyHoverTargets() {
    const h = this.state.hover;
    LIFTS.forEach((k) => this.lifts[k].set(0));
    if (!h) return;
    if (h.startsWith('tab:')) this.lifts['tab' + h.split(':')[1]].set(1);
    else if (h.startsWith('drum:')) this.lifts['drum' + h.split(':')[1]].set(1);
    else if (LIFTS.includes(h)) this.lifts[h].set(1);
  }

  snapPose() {
    const pose = this.computePose();
    this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
    this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
    this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
    this.camFov.snap(pose.fov);
    this.lastD = pose.d;
  }

  snapTargets() {
    [
      this.camPos, this.camPosY, this.camPosZ, this.camTgtX, this.camTgtY, this.camTgtZ,
      this.camUpX, this.camUpY, this.camUpZ, this.camFov,
      this.lightT, this.zineT, this.coverT, this.flip,
      this.panX, this.panZ, this.parX, this.parZ,
      ...LIFTS.map((k) => this.lifts[k]),
      ...this.tabSel, ...this.drumOn,
    ].forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
  }

  snapAll() {
    this.applyTargets();
    this.panX.snap(this.panX.target);
    this.panZ.snap(this.panZ.target);
    this.parX.snap(0);
    this.parZ.snap(0);
    LIFTS.forEach((k) => this.lifts[k].snap(0));
    this.tabSel.forEach((sp) => sp.snap(sp.target));
    this.drumOn.forEach((sp) => sp.snap(sp.target));
    this.flip.snap(this.flip.target);
    this.snapPose();
  }

  attachOverlay(el) {
    this.overlay.zine = el || null;
  }

  attachDock(el) {
    this.dockEl = el || null;
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 7;
    return (
      e(this.camPos, 0.015) && e(this.camPosY, 0.015) && e(this.camPosZ, 0.015) &&
      e(this.camTgtX, 0.015) && e(this.camTgtY, 0.015) && e(this.camTgtZ, 0.015) &&
      e(this.camFov, 0.08) && e(this.zineT, 0.006) && e(this.coverT, 0.006)
    );
  }

  /* ------------------------------------------------------------- picking */

  projectPoint(x, y, z) {
    this.tv.set(x, y, z).project(this.camera);
    return {
      x: (this.tv.x * 0.5 + 0.5) * this.vw,
      y: (-this.tv.y * 0.5 + 0.5) * this.vh,
    };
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
    if (!pick) return null;
    if (s.view === 'desk') {
      if (pick.kind === 'tab') return 'tab:' + pick.index;
      if (pick.kind === 'drum') return 'drum:' + pick.index;
      if (['print', 'switch', 'press', 'zines', 'order'].includes(pick.kind)) return pick.kind;
      return null;
    }
    if (pick.kind === s.view) return s.view;
    return null;
  }

  setHover(h) {
    if (h === this.state.hover) return;
    this.state.hover = h;
    if (h && h.startsWith('tab:')) {
      const idx = parseInt(h.split(':')[1], 10);
      if (idx !== this.state.plateIndex) {
        this.setPlate(idx, { flip: false, source: 'hover' });
      }
    }
    this.applyHoverTargets();
    this.emit();
  }

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') cur = this.dragMode === 'pan' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    else cur = s.hover ? 'pointer' : 'default';
    if (this.canvas.style.cursor !== cur) this.canvas.style.cursor = cur;
  }

  handleClick(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'print') {
        if (this.onOpenDossier) this.onOpenDossier(this.state.plateIndex);
      } else if (pick.kind === 'tab') {
        this.setPlate(pick.index, { flip: true, source: 'tab' });
        if (this.onToast) this.onToast(`Plate ${PLATES[pick.index].n} — ${PLATES[pick.index].title}`);
      } else if (pick.kind === 'drum') {
        const on = this.toggleLayer(pick.index);
        const left = LAYER_KEYS.filter((k) => this.state.layers[k]).length;
        if (this.onToast) {
          this.onToast(on ? `${DRUMS[pick.index].short} drum on — ${left} inks on this pass` : `${DRUMS[pick.index].short} drum off — ${left} inks on this pass`);
        }
      } else if (pick.kind === 'switch') {
        this.toggleLight();
      } else if (pick.kind === 'press') {
        this.go('press');
      } else if (pick.kind === 'zines') {
        this.go('zines');
      } else if (pick.kind === 'order') {
        this.go('order');
      }
      return;
    }
    if (pick && pick.kind === s.view) this.back();
  }

  /* --------------------------------------------------------------- input */

  pointInLightbox(clientX, clientY) {
    const lbp = this.portrait ? L.lightboxPortrait : L.lightbox;
    const hw = L.lb.w / 2 + 0.2;
    const hd = L.lb.d / 2 + 0.35;
    const c = Math.cos(lbp.rot);
    const s = Math.sin(lbp.rot);
    const pts = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([lx, lz]) => {
      const wx = lbp.x + lx * c + lz * s;
      const wz = lbp.z - lx * s + lz * c;
      return this.projectPoint(wx, 0.42, wz);
    });
    let inside = false;
    for (let i = 0, j = 3; i < 4; j = i, i += 1) {
      const xi = pts[i].x; const yi = pts[i].y;
      const xj = pts[j].x; const yj = pts[j].y;
      if (((yi > clientY) !== (yj > clientY)) && (clientX < ((xj - xi) * (clientY - yi)) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }

  onWheel = (e) => {
    const s = this.state;
    if (document.querySelector('dialog[open]')) return;
    if (s.view === 'desk' && this.vw > 0 && this.pointInLightbox(e.clientX, e.clientY)) {
      e.preventDefault();
      this.stepPlate(e.deltaY > 0 ? 1 : -1);
    }
  };

  onPointerDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    if (document.querySelector('dialog[open]')) return;
    this.pointer.x = e.clientX;
    this.pointer.y = e.clientY;
    this.pointer.inside = true;
    const s = this.state;
    try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
    if (s.view === 'desk') {
      this.dragMode = 'pan';
      this.drag.startPanX = this.panX.target;
      this.drag.startPanZ = this.panZ.target;
      this.vel.x = 0;
      this.vel.z = 0;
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
        const nx = clamp(this.drag.startPanX - dx * wpp, -1.5, 1.5);
        const nz = clamp(this.drag.startPanZ - dy * wpp * 0.8, -0.85, 0.85);
        this.vel.x = (nx - this.panX.target) * 0.5 + this.vel.x * 0.5;
        this.vel.z = (nz - this.panZ.target) * 0.5 + this.vel.z * 0.5;
        this.panX.set(nx);
        this.panZ.set(nz);
      }
      return;
    }
    if (e.pointerType === 'touch') return;
    const pick = this.pickAt(e.clientX, e.clientY);
    const h = this.resolveHover(pick);
    this.setHover(h);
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
      this.panX.set(clamp(this.panX.target + this.vel.x * 0.9 * fling, -1.5, 1.5));
      this.panZ.set(clamp(this.panZ.target + this.vel.z * 0.9 * fling, -0.85, 0.85));
    }
    if (wasDrag.moved < 9) {
      const pick = this.pickAt(upX, upY);
      if (mode !== 'pan') this.setHover(this.resolveHover(pick));
      this.handleClick(pick);
    }
    if (this.state.view === 'desk' && e.pointerType !== 'touch') {
      const pick = this.pickAt(upX, upY);
      this.setHover(this.resolveHover(pick));
    } else if (this.state.view !== 'desk') {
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
    const k = e.key;
    if ((k === 'i' || k === 'I') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      this.toggleLight();
      return;
    }
    if (this.state.view === 'desk') {
      if (k === 'ArrowRight' || k === 'ArrowDown') {
        e.preventDefault();
        this.stepPlate(1);
      } else if (k === 'ArrowLeft' || k === 'ArrowUp') {
        e.preventDefault();
        this.stepPlate(-1);
      }
    }
  };

  /* ------------------------------------------------------------- overlay */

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
    let left = minX + inset;
    let top = minY + inset;
    let w = maxX - minX - inset * 2;
    let h = maxY - minY - inset * 2;
    if (!isFinite(w) || w <= 0 || h <= 0) return;
    const minW = this.vw * (opts.minWf || 0);
    if (w < minW) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      w = minW;
      h = Math.max(h, w / ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
    const minH = this.vh * (opts.minHf || 0);
    if (h < minH) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      h = minH;
      w = Math.max(w, h * ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
    const padX = 8;
    const padTop = 60;
    const padBottom = this.vw < 760 ? 118 : this.vh < 470 ? 58 : 62;
    if (w > this.vw - padX * 2) w = this.vw - padX * 2;
    if (h > this.vh - padTop - padBottom) h = this.vh - padTop - padBottom;
    left = clamp(left, padX, Math.max(padX, this.vw - w - padX));
    top = clamp(top, padTop, Math.max(padTop, this.vh - h - padBottom));
    el.style.left = `${left.toFixed(1)}px`;
    el.style.top = `${top.toFixed(1)}px`;
    el.style.width = `${w.toFixed(1)}px`;
    el.style.height = `${h.toFixed(1)}px`;
    if (el.dataset.placed !== '1') el.dataset.placed = '1';
  }

  placeDock(el) {
    if (!el) return;
    const w = el.offsetWidth || 350;
    const h = el.offsetHeight || 58;
    let cx;
    let top;
    if (this.vw < 560) {
      // narrow phones: the pill row lives at the bottom, so the dock takes the top
      cx = this.vw / 2;
      top = 10;
    } else if (this.vh < 500 && !this.portrait) {
      // short landscape: pill row is top-right, props fill the corners; dock sits bottom-centre
      cx = this.vw / 2;
      top = this.vh - h - 8;
    } else {
      const a = dockAnchor(this.portrait);
      const p = this.projectPoint(a.x, a.y, a.z);
      cx = clamp(p.x, w / 2 + 8, this.vw - w / 2 - 8);
      top = clamp(p.y + 8, 62, this.vh - h - 58);
    }
    const left = clamp(cx - w / 2, 8, Math.max(8, this.vw - w - 8));
    el.style.left = `${left.toFixed(1)}px`;
    el.style.top = `${top.toFixed(1)}px`;
    if (!this.dockPlaced) {
      this.dockPlaced = true;
      if (this.onDockPlaced) this.onDockPlaced();
    }
  }

  /* ---------------------------------------------------------------- loop */

  paintPrint() {
    const s = this.state;
    const kind = PLATES[s.plateIndex].kind;
    const L2 = s.layers;
    const sig = `${kind}|${L2.pink ? 1 : 0}${L2.blue ? 1 : 0}${L2.yellow ? 1 : 0}|${s.misreg}|${this.reduced ? 1 : 0}`;
    if (sig === this.lastPaintSig) return;
    this.lastPaintSig = sig;
    const lb = this.g.lightbox;
    const o = { pink: L2.pink, blue: L2.blue, yellow: L2.yellow, misreg: s.misreg };
    paintPlate(lb.dayCanvas, kind, Object.assign({ mode: 'day' }, o));
    paintPlate(lb.neonCanvas, kind, Object.assign({ mode: 'neon' }, o));
    lb.dayTex.needsUpdate = true;
    lb.neonTex.needsUpdate = true;
    this.paintCount += 1;
  }

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.4);
    this.lastTime = now;
    this.frameCount += 1;
    const t = now / 1000;
    this.clock += dt;

    this.applyTargets();
    if (this.reduced) this.snapTargets();

    if (!this.reduced) {
      this.panX.step(dt); this.panZ.step(dt);
      this.parX.step(dt); this.parZ.step(dt);
      this.lightT.step(dt);
      this.zineT.step(dt);
      this.coverT.step(dt);
      this.flip.step(dt);
      LIFTS.forEach((k) => this.lifts[k].step(dt));
      this.tabSel.forEach((sp) => sp.step(dt));
      this.drumOn.forEach((sp) => sp.step(dt));
    }

    const s = this.state;
    const g = this.g;
    const Lp = this.layout;
    const lift = this.lifts;
    const lt = ss(clamp(this.lightT.v, 0, 1)); // 1 = day, 0 = neon
    const neon = 1 - lt;
    const breath = this.reduced ? 0 : Math.sin(t * 1.15) * 0.02;

    /* ---- print repaint ---- */
    this.paintPrint();

    /* ---- lightbox proofing scanner sheen ---- */
    const sweep = g.lightbox.sweepMesh;
    if (sweep) {
      if (this.reduced) {
        sweep.position.x = 0;
        g.lightbox.sweepMat.opacity = 0;
      } else {
        sweep.position.x = Math.sin(t * 0.5) * 1.85;
        g.lightbox.sweepMat.opacity = 0.15 + 0.05 * Math.sin(t * 1.15);
      }
    }

    /* ---- plate flip ---- */
    const flipAmt = Math.sin(Math.PI * clamp(this.flip.v, 0, 1));
    const lbBase = L.lb;
    g.lightbox.printPivot.position.y = lbBase.h + L.stack.h + 0.014 + 0.3 * flipAmt;
    g.lightbox.printPivot.rotation.x = -0.52 * flipAmt;
    g.lightbox.printPivot.rotation.z = 0.035 * flipAmt;
    g.lightbox.printPivot.position.x = 0.06 * flipAmt;

    /* ---- tabs ---- */
    for (let i = 0; i < g.lightbox.tabs.length; i += 1) {
      const tb = g.lightbox.tabs[i];
      const sel = this.tabSel[i].v;
      const hov = lift['tab' + i].v;
      tb.group.position.y = tb.baseY + 0.045 * sel + 0.075 * hov + 0.03 * sel * (breath + 0.5);
      tb.group.position.z = tb.baseZ - 0.05 * sel - 0.06 * hov;
      tb.group.rotation.x = -0.2 * hov - 0.08 * sel;
      tb.topMat.emissiveIntensity = neon * 0.5 + sel * 0.16 + hov * 0.12;
    }

    /* ---- drums ---- */
    for (let i = 0; i < g.drums.length; i += 1) {
      const dr = g.drums[i];
      const on = clamp(this.drumOn[i].v, 0, 1);
      const hov = lift['drum' + i].v;
      dr.group.position.y = 0.028 * hov + 0.02 * on;
      dr.spin.rotation.x = -0.5 * (1 - on) + 0.14 * hov;
      dr.inkMat.emissiveIntensity = neon * (0.22 + 0.5 * on) + 0.04 * hov;
      // LED colour: ink colour when engaged, slate when the drum is lifted out
      this.tmpC.copy(C.ledDim).lerp(C.drumHex[i], 0.16 + 0.84 * on);
      if (neon > 0.001) {
        this.tmpC2.copy(C.drumHex[i]).lerp(C.ledNeon, 0.35).multiplyScalar(0.75 + 0.35 * breath * 20);
        this.tmpC.lerp(this.tmpC2, neon);
      } else {
        this.tmpC.multiplyScalar(1 + 0.25 * breath * 10 * on);
      }
      dr.ledMat.color.copy(this.tmpC);
      dr.cradleTopMat.color.copy(C.cradleDay).lerp(C.cradleNeon, neon);
    }

    /* ---- ink switch knob ---- */
    g.inkSwitch.knob.rotation.y = -1.0 * neon;
    g.inkSwitch.knobTopMat.emissiveIntensity = neon * 0.55;
    this.tmpC.copy(C.ringDay).lerp(C.ringNeon, neon);
    if (neon > 0.001) this.tmpC.multiplyScalar(1 + breath * 6 * neon);
    g.inkSwitch.ringMat.color.copy(this.tmpC);
    g.inkSwitch.topMat.color.copy(C.white).lerp(C.matNeon, neon * 0.85);

    /* ---- zine rack / zine open ---- */
    const zt = ss(clamp(this.zineT.v, 0, 1));
    const cov = clamp(this.coverT.v, 0, 1.01);
    g.zine.group.position.set(
      lerp(Lp.zine.x, L.zineOpen.x, zt),
      lerp(0.12, L.zineOpen.y, zt),
      lerp(Lp.zine.z, L.zineOpen.z, zt),
    );
    g.zine.group.rotation.y = lerp(Lp.zine.rot, 0, zt);
    g.zine.group.updateMatrixWorld(true);
    g.zine.coverPivot.rotation.z = cov * Math.PI;
    g.zine.group.scale.setScalar(1);
    g.zine.coverMat.color.copy(C.coverDay).lerp(C.coverNeon, neon);
    g.zine.insideMat.color.copy(C.coverDay).lerp(C.coverNeon, neon);
    g.zine.pagesMat.color.copy(C.coverDay).lerp(C.coverNeon, neon);
    g.rack.lipTrimMat.emissiveIntensity = neon * 0.7;
    g.rack.group.children.forEach((ch) => {
      if (ch.material && ch.material.isMeshStandardMaterial && ch.material.color && !ch.material.map) {
        // rack wood tint handled below via rackMat reference if present
      }
    });

    /* ---- hover lift for props ---- */
    g.lightbox.group.position.y = 0.03 * lift.print.v;
    g.press.group.position.y = 0.03 * lift.press.v;
    g.order.group.position.y = 0.03 * lift.order.v;
    g.press.group.rotation.y = Lp.press.rot + 0.016 * lift.press.v;
    g.order.group.rotation.y = Lp.order.rot - 0.022 * lift.order.v;
    g.inkSwitch.group.position.y = 0.02 * lift.switch.v;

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

    /* ---- light mode ---- */
    this.applyLight(lt, breath, neon);
    this.litT = lt;

    /* ---- overlay: open zine spread ---- */
    const wantOverlay = s.view === 'zines';
    const ready = wantOverlay && this.poseSettled();
    if (ready && this.overlay.zine) {
      const compact = this.vw < 760 || this.vh < 560 || this.portrait;
      this.placeOverlay(this.overlay.zine, g.zine.spreadAnchor, 2.72, 1.69, {
        inset: 4,
        minWf: compact ? 0.93 : 0,
        minHf: compact ? 0.62 : 0,
      });
    }
    if (ready !== s.overlayReady) {
      s.overlayReady = ready;
      this.emit();
    }

    /* ---- ink dock anchored under the lightbox ---- */
    if (this.dockEl && s.view === 'desk') this.placeDock(this.dockEl);

    /* ---- shadows only refresh while something is moving ---- */
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.zineT) || chk(this.coverT) || chk(this.lightT) || chk(this.flip);
    if (!moving) {
      for (let i = 0; i < LIFTS.length; i += 1) {
        if (chk(this.lifts[LIFTS[i]])) { moving = true; break; }
      }
    }
    if (!moving) {
      for (let i = 0; i < this.drumOn.length; i += 1) {
        if (chk(this.drumOn[i]) || chk(this.tabSel[i])) { moving = true; break; }
      }
    }
    if (moving || this.frameCount < 4) this.renderer.shadowMap.needsUpdate = true;

    // while the WebGL context is lost (GPU reset, tab restore) skip drawing until it comes back
    if (!this.ctxIsLost) this.renderer.render(this.scene, this.camera);
  }

  applyLight(lt, breath, neon) {
    const g = this.g;
    const Lx = this.lights;
    // scene + big surfaces
    this.scene.background.copy(C.bgNeon).lerp(C.bgDay, lt);
    this.kit.deskMat.color.copy(C.deskNeon).lerp(C.deskDay, lt);
    this.kit.matTopMat.color.copy(C.matNeon).lerp(C.matDay, lt);
    this.kit.matTopMat.emissiveIntensity = neon * (0.42 + breath * 3);
    this.kit.spillMat.color.copy(C.spillNeon).lerp(C.spillDay, lt);
    this.kit.spillMat.opacity = lerp(0.72 + breath * 3, 0.3 + breath, lt);
    g.lightbox.topMat.color.copy(C.lbTopNeon).lerp(C.lbTopDay, lt);
    g.lightbox.sideMat.color.copy(C.lbSideNeon).lerp(C.lbSideDay, lt);
    g.lightbox.labelMat.color.copy(C.lbTopNeon).lerp(C.white, lt);
    g.lightbox.haloMat.color.copy(C.haloNeon).lerp(C.haloDay, lt);
    g.lightbox.haloMat.opacity = lerp(0.55 + breath * 3, 0.16 + breath * 0.6, lt);
    g.lightbox.dayMat.color.copy(C.printNeonTint).lerp(C.printDayTint, lt);
    g.lightbox.sweepMat.color.copy(C.spillNeon).lerp(C.spillDay, lt);
    g.lightbox.neonMat.opacity = clamp(neon * 1.05, 0, 1) * (0.9 + breath * 2);
    g.lightbox.stackTopMat.color.copy(C.stackTopNeon).lerp(C.stackTopDay, lt);
    g.lightbox.stackMat.color.copy(C.stackSideNeon).lerp(C.stackSideDay, lt);
    for (let i = 0; i < g.lightbox.underMats.length; i += 1) {
      g.lightbox.underMats[i].color.copy(C.underNeon[i]).lerp(C.underDay[i], lt);
    }
    // tabs
    for (let i = 0; i < g.lightbox.tabs.length; i += 1) {
      const tb = g.lightbox.tabs[i];
      tb.topMat.color.copy(C.tabTopNeon).lerp(C.tabTopDay, lt);
    }
    // lights
    Lx.hemi.color.copy(C.hemiNeon).lerp(C.hemiDay, lt);
    Lx.hemi.groundColor.copy(C.gndNeon).lerp(C.gndDay, lt);
    Lx.hemi.intensity = lerp(0.44, 0.7, lt);
    Lx.key.color.copy(C.keyNeon).lerp(C.keyDay, lt);
    Lx.key.intensity = lerp(0.52, 1.3, lt);
    Lx.fill.color.copy(C.fillNeon).lerp(C.fillDay, lt);
    Lx.fill.intensity = lerp(0.24, 0.36, lt);
    Lx.glowLight.color.copy(C.glowNeon).lerp(C.glowDay, lt);
    Lx.glowLight.intensity = lerp(28 + breath * 10, 5, lt);
    Lx.neonGlow.intensity = neon * (24 + breath * 10);
    this.renderer.toneMappingExposure = lerp(1.06, 1.0, lt);
    if (this.envMats) {
      const k = lerp(0.5, 1, lt);
      for (let i = 0; i < this.envMats.length; i += 1) this.envMats[i].mat.envMapIntensity = this.envMats[i].base * k;
    }
    // press + order + ambient tinting
    g.press.rollerMat.emissiveIntensity = neon * 0.72;
    g.press.jarBandMat.emissiveIntensity = neon * 0.6;
    g.press.bottleSideMat.emissiveIntensity = neon * 0.68;
    g.order.slipMat.color.copy(C.amberNeon).lerp(C.amberDay, lt);
    g.order.stampTopMat.color.copy(C.amberNeon).lerp(C.amberDay, lt);
    g.order.inkPadTop.color.copy(C.amberNeon).lerp(C.amberDay, lt);
    g.order.stampRubberMat.emissiveIntensity = neon * 0.75;
    g.ambient.stripMat.color.copy(C.amberNeon).lerp(C.amberDay, lt);
    g.ambient.cardMat.color.copy(C.amberNeon).lerp(C.amberDay, lt);
    g.ambient.noteMat.color.copy(C.amberNeon).lerp(C.amberDay, lt);
    g.ambient.noteMat.emissiveIntensity = neon * 0.28;
    g.ambient.tapeMat.emissiveIntensity = neon * 0.6;
    void g.drums;
    void C.ledNeon;
  }

  /* --------------------------------------------------------------- debug */

  debug() {
    const s = this.state;
    const pose = this.computePose();
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps;
    return {
      view: s.view,
      light: s.light,
      plateIndex: s.plateIndex,
      plateKind: PLATES[s.plateIndex].kind,
      layers: { ...s.layers },
      misreg: s.misreg,
      hover: s.hover,
      overlayReady: s.overlayReady,
      portrait: this.portrait,
      reduced: this.reduced,
      lightT: +this.lightT.v.toFixed(4),
      zineT: +this.zineT.v.toFixed(4),
      coverT: +this.coverT.v.toFixed(4),
      flip: +this.flip.v.toFixed(4),
      drumOn: this.drumOn.map((sp) => +sp.v.toFixed(3)),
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
      paintCount: this.paintCount,
      near: {
        cam: e(this.camPos, 0.02) && e(this.camPosY, 0.02) && e(this.camPosZ, 0.02),
        tgt: e(this.camTgtX, 0.02) && e(this.camTgtY, 0.02) && e(this.camTgtZ, 0.02),
      },
      poseD: +pose.d.toFixed(3),
    };
  }

  // screen-space positions used by the verification harness (real pointer clicks)
  screenOfPrint() {
    const w = printWorld(this.portrait);
    return this.projectPoint(w.x, w.y + 0.04, w.z);
  }

  screenOfTab(i) {
    const w = tabWorld(i, this.portrait);
    return this.projectPoint(w.x, w.y + 0.05, w.z);
  }

  screenOfDrum(i) {
    const w = drumWorld(i, this.portrait);
    return this.projectPoint(w.x, w.y + 0.08, w.z);
  }

  screenOfSwitch() {
    const w = inkSwitchWorld(this.portrait);
    return this.projectPoint(w.x, w.y + 0.05, w.z);
  }

  screenOfPress() {
    const w = pressWorld(this.portrait);
    return this.projectPoint(w.x, w.y + 0.05, w.z);
  }

  screenOfZines() {
    const w = zineWorld(this.portrait);
    return this.projectPoint(w.x, w.y + 0.05, w.z);
  }

  screenOfOrder() {
    const w = orderWorld(this.portrait);
    return this.projectPoint(w.x, w.y + 0.05, w.z);
  }

  // bounding box of the top print in screen pixels (for measured pixel diffs)
  printBox() {
    const P = L.print;
    const pts = [[-P.w / 2, P.y, -P.d / 2], [P.w / 2, P.y, -P.d / 2], [P.w / 2, P.y, P.d / 2], [-P.w / 2, P.y, P.d / 2]]
      .map(([lx, ly, lz]) => lightboxLocalToWorld(this.portrait, lx, ly, lz))
      .map((w) => this.projectPoint(w.x, w.y, w.z));
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    return {
      x: Math.min(...xs), y: Math.min(...ys),
      w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys),
    };
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('wheel', this.onWheel);
    if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onMq);
    try { this.renderer.dispose(); } catch (e) { /* noop */ }
    try { if (this.envRT) this.envRT.dispose(); } catch (e) { /* noop */ }
  }
}

// DeskStage — owns the renderer, the spring camera, raycasting, all object choreography
// (tonearm sweep + platter spin, fader drags, voicing buttons, VU meter, crate lid and
// cassette flip-file, hover lifts) and the DOM overlay placement for the release index.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LAYOUT, propsLayout } from './layout.js';
import { buildScene, applyPropLayout } from './scene.js';
import { buildTextures } from './textures.js';
import { createVuPainter } from './vu.js';
import { ConsoleAudio } from './audio.js';
import { RELEASES, VOICINGS, VOICING_FADERS } from '../data/portfolio.js';
import { clamp, lerp, ss } from './util.js';

const DEG = Math.PI / 180;
const L = LAYOUT;
const DK = L.deck;
const EQ = L.eq;
const FD = L.fader;
const EQTOP = 0.44;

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

const LIFT_KEYS = ['deck', 'crate', 'rig', 'book', 'tape0', 'tape1', 'tape2', 'tape3', 'tape4', 'tape5'];
const VOICE_BOOST = [0.02, 0.07, 0.15];

export class DeskStage {
  constructor(canvas, { onChange } = {}) {
    this.canvas = canvas;
    this.onChange = onChange || (() => {});
    this.onOpenRelease = null;
    this.onToast = null;
    this.onNeedle = null;
    this.onVoicing = null;
    this.onRelease = null;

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
      needle: 'up',
      voicing: 'flat',
      releaseIndex: 0,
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
    this.needleT = new Spring(0, 44, 12.5);
    this.spin = new Spring(0, 3.6, 3.4);
    this.openT = new Spring(0, 66, 15);
    this.crateF = new Spring(0, 78, 16);
    this.crateTarget = 0;
    this.vLevel = new Spring(0.02, 40, 11);
    this.flL = new Spring(0.02, 40, 11);
    this.flR = new Spring(0.02, 40, 11);
    this.faders = [new Spring(0.5, 190, 24), new Spring(0.5, 190, 24), new Spring(0.5, 190, 24)];
    this.faderVals = [0.5, 0.5, 0.5];
    this.voiceAnim = [new Spring(0, 220, 26), new Spring(0, 220, 26), new Spring(0, 220, 26)];
    this.voicingIdx = 0;

    this.panX = new Spring(0, 105, 21);
    this.panZ = new Spring(0, 105, 21);
    this.parX = new Spring(0, 45, 13);
    this.parZ = new Spring(0, 45, 13);

    this.lifts = {};
    LIFT_KEYS.forEach((k) => { this.lifts[k] = new Spring(0, 210, 25); });

    this.dragMode = null;
    this.drag = null;
    this.pointer = { x: 0, y: 0, inside: false };
    this.overlay = { crate: null };
    this.lastEmit = '';
    this.disposed = false;
    this.vel = { x: 0, z: 0 };
    this.platterAngle = 0;
    this.wheelAcc = 0;
    this.wheelAt = 0;
    this.vuLastPaint = 0;
    this.vuKey = '';
    this.vuLevel = 0.02;

    this.planeFader = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(EQTOP + 0.1));
    this.tv = new THREE.Vector3();
    this.tv2 = new THREE.Vector3();
    this.tv3 = new THREE.Vector3();
  }

  async init() {
    // 1. procedural textures + scene
    this.textures = buildTextures(RELEASES);
    const kit = buildScene(this.textures, { releases: RELEASES });
    this.kit = kit;
    this.scene = kit.scene;
    this.hitMeshes = kit.hitMeshes;
    this.g = kit.g;
    this.lights = kit.lights;
    this.root = kit.root;
    applyPropLayout(this.g, this.layout);

    // 2. renderer + environment
    const renderer = this.makeRenderer(this.canvas);
    this.renderer = renderer;
    this.ctxLost = 0;
    this.ctxRestored = 0;
    this.frameCount = 0;

    try {
      this.makeEnv();
    } catch (e) {
      this.envTex = null;
    }

    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 160);
    this.camera.up.set(0, 0, -1);
    this.ray = new THREE.Raycaster();
    this.ndc = new THREE.Vector2();

    // 3. VU painter → texture on the meter plane
    this.vu = createVuPainter();
    const vuTex = new THREE.CanvasTexture(this.vu.canvas);
    vuTex.colorSpace = THREE.SRGBColorSpace;
    vuTex.generateMipmaps = false;
    vuTex.minFilter = THREE.LinearFilter;
    vuTex.magFilter = THREE.LinearFilter;
    this.vuTex = vuTex;
    this.g.vuMat.map = vuTex;
    this.g.vuMat.emissiveMap = vuTex;
    this.g.vuMat.needsUpdate = true;

    // 4. audio (muted until the needle drops)
    this.audio = new ConsoleAudio();
    this.audio.setChordTable(RELEASES.map((r) => r.chords));
    this.audio.setVoicing(VOICINGS[0].id);
    this.audio.setLevels(this.faderVals);

    // 5. crate sheet anchor
    this.sheetAnchor = new THREE.Object3D();
    this.scene.add(this.sheetAnchor);
    this.placeAnchor();

    // 6. initial release label
    this.applyRelease(0);

    this.resize(true);
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('wheel', this.onWheel, { passive: false });
    this.bindCanvas();

    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = (e) => { this.reduced = e.matches; };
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
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    try { this.loseExt = renderer.getContext().getExtension('WEBGL_lose_context'); } catch (e) { this.loseExt = null; }
    return renderer;
  }

  onContextLost = (ev) => {
    ev.preventDefault();
    this.ctxLost += 1;
  };

  onContextRestored = () => {
    this.ctxRestored += 1;
    try { this.makeEnv(); } catch (e) { /* noop */ }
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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = this.aspect;
    this.camera.updateProjectionMatrix();
    if (first || prevPortrait !== this.portrait) {
      applyPropLayout(this.g, this.layout);
      this.placeAnchor();
    }
    if (!first && prevPortrait !== this.portrait && this.reduced) this.snapAll();
  }

  placeAnchor() {
    if (!this.sheetAnchor) return;
    const c = this.layout.crate;
    if (this.portrait) this.sheetAnchor.position.set(c.x, 0.5, c.z + 0.2);
    else this.sheetAnchor.position.set(c.x + 4.05, 0.5, c.z + 0.08);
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

    if (view === 'crate') {
      const c = Lp.crate;
      if (!portrait) {
        return this.framePose({ x: c.x + 2.1, y: 0.52, z: c.z + 0.12 }, 4.85, 2.95, 5, 35);
      }
      return this.framePose({ x: c.x + 0.12, y: 0.58, z: c.z + 0.25 }, 2.8, 2.7, 7, 35, { x: 0, z: 0.46 });
    }

    if (view === 'rig') {
      const r = Lp.rig;
      const target = { x: r.x + 0.62, y: 0.42, z: r.z + 0.36 };
      if (!portrait) {
        const short = this.vh < 500;
        return this.framePose(target, 2.55, short ? 2.74 : 2.44, 8, 35, { x: short ? 0.27 : 0.205, z: 0.0 });
      }
      return this.framePose(target, 2.62, 2.62, 9, 35, { x: 0, z: 0.58 });
    }

    // booking
    const b = Lp.book;
    const target = { x: b.x - 0.03, y: 0.36, z: b.z + 0.06 };
    if (!portrait) {
      const short = this.vh < 500;
      return this.framePose(target, 2.58, short ? 2.68 : 2.4, 8, 35, { x: short ? 0.28 : 0.215, z: -0.02 });
    }
    return this.framePose(target, 2.68, 2.68, 9, 35, { x: 0, z: 0.7 });
  }

  /* ----------------------------------------------------------- view control */

  emit(force = false) {
    const s = this.state;
    const snap = {
      view: s.view,
      needle: s.needle,
      voicing: s.voicing,
      releaseIndex: s.releaseIndex,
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
    if (view === 'crate') {
      // wrap the focus spring to the shortest path when returning to the crate
      this.crateF.snap(this.crateTarget);
    }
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
    this.openT.set(s.view === 'crate' ? 1 : 0);
    this.needleT.set(s.needle === 'down' ? 1 : 0);
    this.spin.set(s.needle === 'down' ? 1 : 0);
    for (let i = 0; i < 3; i += 1) {
      this.faders[i].set(this.faderVals[i]);
      this.voiceAnim[i].set(i === this.voicingIdx ? 1 : 0);
    }
  }

  /* ---------------------------------------------------------------- actions */

  toggleNeedle() {
    const s = this.state;
    const down = s.needle !== 'down';
    s.needle = down ? 'down' : 'up';
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
    if (down) this.audio.needleDown(s.releaseIndex);
    else this.audio.needleUp();
    if (this.onNeedle) this.onNeedle(down);
    return down;
  }

  setNeedle(down) {
    if ((this.state.needle === 'down') !== !!down) this.toggleNeedle();
  }

  setVoicing(i, { silent = false } = {}) {
    const idx = ((i % VOICINGS.length) + VOICINGS.length) % VOICINGS.length;
    this.voicingIdx = idx;
    const id = VOICINGS[idx].id;
    this.state.voicing = id;
    const preset = VOICING_FADERS[id];
    this.faderVals = [preset[0], preset[1], preset[2]];
    for (let k = 0; k < 3; k += 1) this.faders[k].set(this.faderVals[k]);
    this.audio.setVoicing(id);
    this.audio.setLevels(this.faderVals);
    this.applyTargets();
    if (this.reduced) this.snapAll();
    this.emit();
    this.paintVu(true);
    if (!silent && this.onVoicing) this.onVoicing(idx);
    return idx;
  }

  setFader(i, value, force = false) {
    const v = clamp(value, 0, 1);
    const prev = Math.round(this.faderVals[i] * 100);
    this.faderVals[i] = v;
    this.faders[i].set(v);
    if (this.reduced) this.faders[i].snap(v);
    this.audio.setLevels(this.faderVals);
    if (force || Math.round(v * 100) !== prev) this.emit();
  }

  applyRelease(i) {
    const n = RELEASES.length;
    const idx = ((i % n) + n) % n;
    this.state.releaseIndex = idx;
    const g = this.g;
    const T = this.textures;
    g.labelMat.map = T.labels[idx];
    g.labelMat.emissiveMap = T.labels[idx];
    g.labelMat.needsUpdate = true;
    this.audio.setRelease(idx);
    this.emit();
    if (this.onRelease) this.onRelease(idx);
  }

  stepCrate(dir) {
    const n = RELEASES.length;
    const cur = this.crateTarget;
    const next = ((cur + dir) % n + n) % n;
    const fv = this.crateF.v;
    // keep the spring on the shortest path across the wrap
    if (next - cur === 1) {
      const rel = ((fv - cur) % n + n) % n;
      if (rel > n / 2) this.crateF.snap(fv + n);
    } else if (next - cur === -1) {
      const rel = ((fv - cur) % n + n) % n;
      if (rel < n / 2 && rel > 0.001) this.crateF.snap(fv - n);
    } else {
      this.crateF.snap(cur);
    }
    this.crateTarget = next;
    this.crateF.set(next);
    if (this.reduced) this.crateF.snap(next);
    this.applyRelease(next);
    return next;
  }

  // Switch the active release from the dialog's prev/next without re-opening it.
  focusRelease(i, { fromCrate = false } = {}) {
    const n = RELEASES.length;
    const idx = ((i % n) + n) % n;
    if (idx === this.crateTarget && Math.abs(this.crateF.v - idx) < 0.001) return idx;
    const cur = this.crateTarget;
    const fv = this.crateF.v;
    const forward = ((idx - cur) % n + n) % n;
    if (forward === 0) {
      this.crateF.set(idx);
    } else if (forward <= n / 2) {
      const rel = ((fv - cur) % n + n) % n;
      if (rel > n / 2) this.crateF.snap(fv + n);
      this.crateF.set(idx);
    } else {
      const rel = ((fv - cur) % n + n) % n;
      if (rel < n / 2 && rel > 0.001) this.crateF.snap(fv - n);
      this.crateF.set(idx);
    }
    this.crateTarget = idx;
    if (this.reduced) this.crateF.snap(idx);
    this.applyRelease(idx);
    void fromCrate;
    return idx;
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

  // local z on the EQ faceplate under the pointer (for faders)
  faderZAt(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    const hitP = this.ray.ray.intersectPlane(this.planeFader, this.tv2);
    if (!hitP) return null;
    this.g.eqGroup.updateWorldMatrix(true, false);
    const local = this.g.eqGroup.worldToLocal(this.tv2.clone());
    return clamp(local.z, FD.zTop - 0.5, FD.zBot + 0.5);
  }

  valueFromZ(z) {
    return clamp((FD.zBot - z) / (FD.zBot - FD.zTop), 0, 1);
  }

  resolveHover(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return null;
      if (pick.kind === 'tape' || pick.kind === 'crate') return 'crate';
      if (pick.kind === 'deck' || pick.kind === 'rig' || pick.kind === 'book') return pick.kind;
      if (pick.kind === 'fader') return 'fader:' + pick.index;
      if (pick.kind === 'voice') return 'voice:' + pick.index;
      return null;
    }
    if (s.view === 'crate') {
      if (pick && pick.kind === 'tape') return 'tape:' + pick.index;
      return null;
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
    if (h.startsWith('tape:')) {
      const k = 'tape' + h.split(':')[1];
      if (this.lifts[k]) this.lifts[k].set(1);
    } else if (this.lifts[h]) this.lifts[h].set(1);
    if (this.reduced) LIFT_KEYS.forEach((k) => this.lifts[k].snap(this.lifts[k].target));
  }

  setCursor() {
    const s = this.state;
    let cur = 'default';
    if (s.view === 'desk') {
      cur = this.dragMode === 'pan' ? 'grabbing' : this.dragMode === 'fader' ? 'ns-resize' : s.hover ? 'pointer' : 'grab';
    } else if (s.view === 'crate') {
      cur = this.dragMode === 'crate' ? 'grabbing' : s.hover ? 'pointer' : 'grab';
    } else {
      cur = s.hover ? 'pointer' : 'default';
    }
    if (this.canvas.style.cursor !== cur) this.canvas.style.cursor = cur;
  }

  handleClick(pick) {
    const s = this.state;
    if (s.view === 'desk') {
      if (!pick) return;
      if (pick.kind === 'deck') {
        this.toggleNeedle();
      } else if (pick.kind === 'crate' || pick.kind === 'tape') {
        this.go('crate');
      } else if (pick.kind === 'rig') {
        this.go('rig');
      } else if (pick.kind === 'book') {
        this.go('booking');
      } else if (pick.kind === 'voice') {
        this.setVoicing(pick.index);
      }
      return;
    }
    if (s.view === 'crate') {
      if (pick && pick.kind === 'tape') {
        const idx = pick.index;
        this.focusRelease(idx, { fromCrate: true });
        if (this.onOpenRelease) this.onOpenRelease(idx);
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
      const pick = this.pickAt(e.clientX, e.clientY);
      if (pick && pick.kind === 'fader') {
        this.dragMode = 'fader';
        this.drag.index = pick.index;
        this.drag.startVal = this.faderVals[pick.index];
        const z = this.faderZAt(e.clientX, e.clientY);
        if (pick.object === this.g.faderCaps[pick.index] && z !== null) {
          this.drag.startZ = z;
        } else {
          this.drag.startZ = null;
          if (z !== null) this.setFader(pick.index, this.valueFromZ(z), true);
        }
      } else if (pick && pick.kind === 'voice') {
        this.dragMode = null;
      } else {
        this.dragMode = 'pan';
        this.drag.startPanX = this.panX.target;
        this.drag.startPanZ = this.panZ.target;
        this.vel.x = 0;
        this.vel.z = 0;
      }
    } else if (s.view === 'crate') {
      // drag anywhere in the crate view (even starting on a tape) to flip tapes; a tap still opens a sheet
      this.dragMode = 'crate';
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
      if (this.dragMode === 'fader') {
        const z = this.faderZAt(e.clientX, e.clientY);
        if (z !== null) {
          if (this.drag.startZ === null) {
            this.setFader(this.drag.index, this.valueFromZ(z));
          } else {
            const span = FD.zBot - FD.zTop;
            const v = this.drag.startVal + (this.drag.startZ - z) / span;
            this.setFader(this.drag.index, v);
          }
          this.setHover('fader:' + this.drag.index);
        }
        return;
      }
      if (this.dragMode === 'crate') {
        if (this.drag.stepped) return;
        const sy = e.clientY - this.drag.startY;
        if (Math.abs(sy) > 44) {
          this.stepCrate(sy < 0 ? 1 : -1);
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
    if (e.pointerType !== 'touch' && (s.view === 'desk' || s.view === 'crate')) {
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
    if (this.state.view !== 'crate') return;
    if (document.querySelector('dialog[open]')) return;
    const t = e.target;
    if (t && t.closest && (t.closest('[data-crate-sheet]') || t.closest('[data-panel]'))) return;
    e.preventDefault();
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    this.wheelAcc += d;
    const now = performance.now();
    if (Math.abs(this.wheelAcc) >= 30 && now - this.wheelAt > 200) {
      this.stepCrate(this.wheelAcc > 0 ? 1 : -1);
      this.wheelAcc = 0;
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
    if ((e.key === 'n' || e.key === 'N') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      this.toggleNeedle();
      return;
    }
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      if (!e.metaKey && !e.ctrlKey && !e.altKey) this.setVoicing(Number(e.key) - 1);
      return;
    }
    if (this.state.view === 'crate') {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        this.stepCrate(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.stepCrate(-1);
      }
    }
  };

  /* --------------------------------------------------------------- overlay */

  attachOverlay(el) {
    this.overlay.crate = el || null;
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
    const minW = dock ? 0 : this.vw * (opts.minWf || 0);
    if (w < minW) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      w = minW;
      h = Math.max(h, w / ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
    const minH = dock ? 0 : this.vh * (opts.minHf || 0);
    if (h < minH) {
      const cx = left + w / 2;
      const cy = top + h / 2;
      const ratio = w / h;
      h = minH;
      w = Math.max(w, h * ratio);
      left = cx - w / 2;
      top = cy - h / 2;
    }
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

  /* ------------------------------------------------------------- VU meter */

  paintVu(force = false) {
    const now = performance.now();
    if (!force && now - this.vuLastPaint < 44) return;
    const voicing = VOICINGS[this.voicingIdx];
    const Lv = clamp(this.faders[0].v, 0, 1);
    const Mv = clamp(this.faders[1].v, 0, 1);
    const Hv = clamp(this.faders[2].v, 0, 1);
    const avg = (Lv * 0.5 + Mv * 0.3 + Hv * 0.2);
    const L = clamp(this.flL.v, 0, 1);
    const R = clamp(this.flR.v, 0, 1);
    const key = `${Math.round(L * 250)}|${Math.round(R * 250)}|${voicing.led}|${Math.round(avg * 40)}`;
    if (!force && key === this.vuKey) return;
    this.vuKey = key;
    this.vuLastPaint = now;
    this.vu.paint(L, R, voicing.led);
    this.vuTex.needsUpdate = true;
    this.vuLevel = L;
  }

  /* ------------------------------------------------------------------ loop */

  loop(now) {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    const dt = clamp((now - this.lastTime) / 1000, 0.001, 0.4);
    this.lastTime = now;
    this.frameCount += 1;
    const t = now / 1000;
    const s = this.state;
    const g = this.g;
    const Lp = this.layout;
    const lift = this.lifts;

    this.applyTargets();
    if (this.reduced) this.snapTargets();
    else {
      this.needleT.step(dt);
      this.spin.step(dt);
      this.openT.step(dt);
      this.crateF.step(dt);
      this.panX.step(dt);
      this.panZ.step(dt);
      this.parX.step(dt);
      this.parZ.step(dt);
      for (let i = 0; i < 3; i += 1) {
        this.faders[i].step(dt);
        this.voiceAnim[i].step(dt);
      }
      this.vLevel.step(dt);
      this.flL.step(dt);
      this.flR.step(dt);
      for (let i = 0; i < LIFT_KEYS.length; i += 1) this.lifts[LIFT_KEYS[i]].step(dt);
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
    g.deckGroup.position.set(Lp.deck.x, 0.022 * lift.deck.v, Lp.deck.z);
    g.rigGroup.position.set(Lp.rig.x, 0.05 * lift.rig.v, Lp.rig.z);
    g.bookGroup.position.set(Lp.book.x, 0.05 * lift.book.v, Lp.book.z);
    g.crateGroup.position.set(Lp.crate.x, 0.035 * lift.crate.v, Lp.crate.z);

    /* ---- turntable ---- */
    this.platterAngle -= dt * 3.4907 * this.spin.v;
    g.platterGroup.rotation.y = this.platterAngle;
    const nt = ss(clamp(this.needleT.v, 0, 1));
    const armA = lerp(DK.arm.restA, DK.arm.playA, nt) * DEG;
    g.armPivot.rotation.y = -armA;
    const cue = lerp(0.08, 0, ss(clamp(this.needleT.v * 1.45, 0, 1)));
    g.armPivot.position.y = DK.arm.y + TOPY + cue;
    const playing = clamp(this.needleT.v, 0, 1);
    const voicing = VOICINGS[this.voicingIdx];
    g.strobeMat.color.set(playing > 0.5 ? '#F5A623' : '#3a2a12');
    g.sheenMat.opacity = 0.72 + 0.2 * playing;

    /* ---- VU meter + voicing lighting ---- */
    const lit = Math.max(playing, 0.3);
    const avgF = (this.faders[0].v * 0.5 + this.faders[1].v * 0.3 + this.faders[2].v * 0.2);
    let tgt;
    if (playing > 0.02) {
      const base = 0.3 + 0.4 * avgF + VOICE_BOOST[this.voicingIdx];
      if (this.reduced) {
        tgt = clamp(playing * base, 0, 1);
      } else {
        const wob = 0.085 * Math.sin(t * 2.35) + 0.05 * Math.sin(t * 5.3 + 1.1) + 0.025 * Math.sin(t * 11.1 + 0.4);
        tgt = clamp(playing * (base + wob), 0, 1);
      }
    } else {
      tgt = 0.02;
    }
    this.flL.set(tgt);
    this.flR.set(clamp(tgt * 0.9 + (playing > 0.02 && !this.reduced ? 0.035 * Math.sin(t * 3.6 + 0.7) : 0), 0, 1));
    if (this.reduced) {
      this.flL.snap(tgt);
      this.flR.snap(clamp(tgt * 0.9, 0, 1));
    }
    g.vuMat.emissive.set(voicing.led);
    g.vuMat.emissiveIntensity = 0.5 + 0.95 * lit;
    g.glowMat.color.set(voicing.led);
    g.glowMat.opacity = 0.12 + 0.3 * lit;
    this.lights.eqLight.color.set(voicing.led);
    this.lights.eqLight.intensity = 1.0 + 2.6 * lit;
    for (let i = 0; i < 3; i += 1) {
      const vb = g.voiceBtns[i];
      vb.mat.emissive.set(voicing.led);
      vb.mat.emissiveIntensity = 0.03 + 1.5 * clamp(this.voiceAnim[i].v, 0, 1);
      vb.mesh.position.y = vb.baseY - 0.035 * clamp(this.voiceAnim[i].v, 0, 1);
    }
    // fader caps ride the slots
    for (let i = 0; i < 3; i += 1) {
      const v = clamp(this.faders[i].v, 0, 1);
      const z = lerp(FD.zBot, FD.zTop, v);
      g.faderCaps[i].position.z = z;
    }
    this.paintVu();

    /* ---- crate ---- */
    const ot = ss(clamp(this.openT.v, 0, 1));
    g.lidPivot.rotation.x = -1.18 * ot;
    g.lidMat.opacity = 0.95 - 0.3 * ot;
    g.frontPivot.rotation.x = 1.36 * ot;
    const f = this.crateF.v;
    const nT = RELEASES.length;
    for (let i = 0; i < nT; i += 1) {
      let d = ((i - f) % nT + nT) % nT;
      if (d > nT / 2) d -= nT;
      const u = ss(clamp(1 - Math.abs(d) * 1.2, 0, 1));
      const lf = lift['tape' + i].v;
      const grp = g.tapes[i];
      const slotZ = L.tapeSlotZ[i];
      const slotY = 0.52 + 0.02 * i - 0.06 * ot;
      grp.position.set(0, lerp(slotY, 1.3, u) + 0.07 * lf, lerp(slotZ, 0.18, u));
      grp.rotation.x = lerp(0.62, 0.12, u);
      grp.rotation.y = 0.035 * u;
      const sc = 1 + 0.05 * u + 0.025 * lf;
      grp.scale.setScalar(sc);
    }

    /* ---- overlay: release index beside the open crate ---- */
    const wantOverlay = s.view === 'crate';
    const ready = wantOverlay && this.poseSettled();
    if (ready && this.overlay.crate) {
      const narrowP = this.vw < 760;
      const shortL = !narrowP && this.vh < 560;
      const dock = narrowP ? 'bottom' : shortL ? 'right' : null;
      this.placeOverlay(this.overlay.crate, this.sheetAnchor, 2.24, 1.96, {
        inset: 2,
        dock,
        dockWf: narrowP ? 0.94 : 0.44,
        dockHf: narrowP ? 0.44 : 1,
      });
    }
    if (ready !== s.overlayReady) {
      s.overlayReady = ready;
      this.emit();
    }

    /* ---- shadows only refresh while something actually moves ---- */
    const chk = (sp) => Math.abs(sp.v - sp.target) > 0.0012 || Math.abs(sp.vel) > 0.004;
    let moving = chk(this.openT) || chk(this.crateF) || chk(this.needleT) || chk(this.spin);
    if (!moving) {
      moving = chk(this.camPos) || chk(this.camPosY) || chk(this.camPosZ) || chk(this.camTgtX) || chk(this.camTgtY) || chk(this.camTgtZ);
    }
    if (!moving) {
      for (let i = 0; i < LIFT_KEYS.length; i += 1) {
        if (chk(this.lifts[LIFT_KEYS[i]])) { moving = true; break; }
      }
    }
    if (moving || this.frameCount < 4) this.renderer.shadowMap.needsUpdate = true;

    this.renderer.render(this.scene, this.camera);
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
    [
      this.needleT, this.spin, this.openT, this.crateF, this.panX, this.panZ, this.parX, this.parZ,
      this.vLevel, this.flL, this.flR, ...this.faders, ...this.voiceAnim,
      ...LIFT_KEYS.map((k) => this.lifts[k]),
    ].forEach((sp) => { if (sp.v !== sp.target) sp.snap(sp.target); });
    // camera snaps to the settled pose at the end of the reduced-motion block
    const pose = this.computePose();
    this.camPos.snap(pose.pos.x); this.camPosY.snap(pose.pos.y); this.camPosZ.snap(pose.pos.z);
    this.camTgtX.snap(pose.target.x); this.camTgtY.snap(pose.target.y); this.camTgtZ.snap(pose.target.z);
    this.camUpX.snap(pose.up.x); this.camUpY.snap(pose.up.y); this.camUpZ.snap(pose.up.z);
    this.camFov.snap(pose.fov);
    this.lastD = pose.d;
  }

  snapAll() {
    this.applyTargets();
    this.panX.snap(this.panX.target);
    this.panZ.snap(this.panZ.target);
    this.parX.snap(0);
    this.parZ.snap(0);
    this.needleT.snap(this.needleT.target);
    this.spin.snap(this.spin.target);
    this.openT.snap(this.openT.target);
    this.crateF.snap(this.crateF.target);
    for (let i = 0; i < 3; i += 1) {
      this.faders[i].snap(this.faders[i].target);
      this.voiceAnim[i].snap(this.voiceAnim[i].target);
    }
    LIFT_KEYS.forEach((k) => this.lifts[k].snap(this.lifts[k].target));
    this.snapPose();
    this.flL.snap(this.flL.target);
    this.flR.snap(this.flR.target);
  }

  poseSettled() {
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps && Math.abs(sp.vel) < eps * 7;
    return (
      e(this.camPos, 0.015) && e(this.camPosY, 0.015) && e(this.camPosZ, 0.015) &&
      e(this.camTgtX, 0.015) && e(this.camTgtY, 0.015) && e(this.camTgtZ, 0.015) &&
      e(this.camFov, 0.08) && e(this.openT, 0.006) && e(this.crateF, 0.008)
    );
  }

  /* ----------------------------------------------------------------- debug */

  debug() {
    const s = this.state;
    const pose = this.computePose();
    const e = (sp, eps) => Math.abs(sp.v - sp.target) < eps;
    return {
      view: s.view,
      needle: s.needle,
      needleT: +this.needleT.v.toFixed(4),
      spin: +this.spin.v.toFixed(4),
      voicing: s.voicing,
      voicingIdx: this.voicingIdx,
      faders: this.faders.map((f) => +f.v.toFixed(4)),
      faderTargets: this.faderVals.map((v) => +v.toFixed(4)),
      releaseIndex: s.releaseIndex,
      crateTarget: this.crateTarget,
      crateF: +this.crateF.v.toFixed(4),
      openT: +this.openT.v.toFixed(4),
      hover: s.hover,
      overlayReady: s.overlayReady,
      portrait: this.portrait,
      reduced: this.reduced,
      vu: +this.flL.v.toFixed(4),
      vuTarget: +this.flL.target.toFixed(4),
      vuShown: +(this.vuLevel || 0).toFixed(3),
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
      near: {
        cam: e(this.camPos, 0.02) && e(this.camPosY, 0.02) && e(this.camPosZ, 0.02),
        tgt: e(this.camTgtX, 0.02) && e(this.camTgtY, 0.02) && e(this.camTgtZ, 0.02),
      },
      poseD: +pose.d.toFixed(3),
      audio: this.audio ? this.audio.status() : null,
    };
  }

  /* -------------------------------------- screen positions for verification */

  screenOfDeck() {
    const D = this.layout.deck;
    return this.projectPoint(D.x + L.deck.platter.x, 0.98, D.z + L.deck.platter.z);
  }

  screenOfCrate() {
    return this.worldToScreen(this.g.lidPivot, 0, 0.02, L.crate.d / 2);
  }

  screenOfRig() {
    return this.worldToScreen(this.g.rigGroup, 0.4, 0.32, 0.46);
  }

  screenOfBook() {
    return this.worldToScreen(this.g.bookGroup, 0, 0.12, 0.0);
  }

  screenOfTape(i) {
    return this.worldToScreen(this.g.tapes[i], 0, 0.08, 0);
  }

  screenOfFader(i) {
    return this.worldToScreen(this.g.faderCaps[i], 0, 0.11, 0);
  }

  // screen point on fader i's slot for a given value (0 bottom .. 1 top)
  faderAtPoint(i, v) {
    return this.worldToScreen(this.g.faderPads[i], 0, 0.105, lerp(FD.zBot, FD.zTop, clamp(v, 0, 1)));
  }

  screenOfVoice(i) {
    return this.worldToScreen(this.g.voiceBtns[i].mesh, 0, 0.07, 0);
  }

  screenOfVu() {
    return this.worldToScreen(this.g.vuMesh, 0, 0, 0);
  }

  screenOfCrateZone() {
    // a point on the desk just beside the crate (used to step the crate by drag/swipe)
    const c = this.layout.crate;
    return this.projectPoint(c.x + 1.95, 0.05, c.z + 0.2);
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
    try { if (this.audio && this.audio.ctx && this.audio.ctx.close) this.audio.ctx.close(); } catch (e) { /* noop */ }
  }
}

const TOPY = DK.h;

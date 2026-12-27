/*  The rail planet: a low-poly world with a loop of track, a nine-car journey
    and a camera that either floats over the globe, stands at a station or
    rides behind the locomotive.  All geometry is generated at runtime.  */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { fbm, smoothstep, lerp, clamp } from './noise.js';

export const PALETTE = {
  meadow: '#9CC45A', moss: '#6A9A3E', leaf: '#4F8F3A', pine: '#2E6B50',
  wood: '#C47B45', woodDark: '#7A4A2E', cream: '#F1DDB5', sand: '#EBCB8B',
  soil: '#8C5A3B', stone: '#A99D92', iron: '#3F3D56', brass: '#E3B04B',
  roof: '#D2563E', teal: '#3FA39C', deep: '#23606E', snow: '#EEF1F5',
  petal: '#EE8AA8', sunflower: '#F4CF57', lantern: '#FFB347',
  skyIndigo: '#1C1A3D', skyPlum: '#4A2547', duskMagenta: '#C2577A'
};

const R = 10;               // planet radius (sea level)
const LOOP_SAMPLES = 720;   // samples around the track loop
const CAR_LEN = 0.66;
const CAR_GAP = 0.14;
const SLEEPER_TOP = 0.036;  // sleeper height above the ballast crown
const RAIL_TOP = 0.092;     // rail head height above the ballast crown
const GAUGE = 0.13;         // rail centre offset from the track centreline
const BALLAST_HALF = 0.245;
const PLATEAU = 0.62;       // minimum height of a station campus above sea level

const OVERVIEW_DIR = new THREE.Vector3(0.3, 0.14, 1).normalize();
const WORLD_UP = new THREE.Vector3(0, 1, 0);

function mulberry32(a) {
  return function rng() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* shortest-arc interpolation between two unit vectors */
function slerpUnit(a, b, t, out = new THREE.Vector3()) {
  const dot = clamp(a.dot(b), -1, 1);
  const angle = Math.acos(dot);
  if (angle < 1e-5) return out.copy(a).lerp(b, t).normalize();
  const s = Math.sin(angle);
  const wa = Math.sin((1 - t) * angle) / s;
  const wb = Math.sin(t * angle) / s;
  return out.set(a.x * wa + b.x * wb, a.y * wa + b.y * wb, a.z * wa + b.z * wb).normalize();
}

export class RailPlanet {
  constructor({ canvas, stationNames, reducedMotion = false }) {
    this.canvas = canvas;
    this.stationNames = stationNames;
    this.reducedMotion = reducedMotion;
    this.clock = new THREE.Clock();
    this.pointer = new THREE.Vector2(-10, -10);
    this.pointerActive = false;
    this.hovered = -1;
    this.currentStation = 0;
    this.travelling = false;
    this.trainParam = 0;
    this.cabMode = false;
    this.cruise = 0.024;
    this.cabPos = null;
    this.cabTgt = null;
    this.camUp = WORLD_UP.clone();
    this.facing = 1;
    this.onDepart = null;
    this.onArrive = null;
    this.onPass = null;
    this.onSelect = null;
    this.smoke = [];
    this.smokeCursor = 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas, antialias: true, alpha: false, powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(new THREE.Color('#3a2a4e'), 70, 190);

    this.camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / canvas.clientHeight, 0.1, 400);
    this.camera.position.set(0, 6.4, 30);
    this.camera.up.copy(this.camUp);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.autoRotateSpeed = 0.42;
    this.controls.minPolarAngle = 0.18;
    this.controls.maxPolarAngle = Math.PI - 0.18;
    this.controls.minDistance = 13;
    this.controls.maxDistance = 42;
    this.controls.enabled = false;

    this.view = { mode: 'overview', station: 0 };
    this.desiredPos = this.camera.position.clone();
    this.desiredTarget = new THREE.Vector3();
    this.tween = null;
    this.settled = true;

    this.rng = mulberry32(20261218);

    // The loop is a great circle around a tilted axis.  Tilting the axis keeps
    // the ring readable from the opening camera instead of edge-on behind the hero.
    this.loopNormal = new THREE.Vector3(0.42, 0.56, 0.72).normalize();
    // Station 0 faces the opening camera: project the view direction onto the loop plane.
    this.homeDir = OVERVIEW_DIR.clone()
      .addScaledVector(this.loopNormal, -OVERVIEW_DIR.dot(this.loopNormal))
      .normalize();

    this.stationDirs = [];
    const total = stationNames.length;
    for (let i = 0; i < total; i += 1) {
      this.stationDirs.push(this.dirAtAngle((i / total) * Math.PI * 2));
    }
    // Each station sits on a flat campus levelled to the terrain under its centre.
    this.stationLevels = this.stationDirs.map((d) => Math.max(this.baseElevation(d), PLATEAU));

    this.buildLights();
    this.buildSky();
    this.buildPlanet();
    this.buildLoopTable();
    this.buildTrack();
    this.buildStations();
    this.buildTrain();
    this.bindEvents();

    this.overview(true);
    this.loop();
  }

  /* ------------------------------------------------------------------ land */

  dirAtAngle(a) {
    return this.homeDir.clone().applyAxisAngle(this.loopNormal, a).normalize();
  }

  tangentAtAngle(a) {
    // d/da of a vector rotating about the loop normal
    return new THREE.Vector3().crossVectors(this.loopNormal, this.dirAtAngle(a)).normalize();
  }

  baseElevation(dir) {
    const base = fbm(dir.x * 2.45 + 3.7, dir.y * 2.45 - 1.9, dir.z * 2.45 + 4.4, 4);
    const land = smoothstep(0.44, 0.545, base);
    if (land <= 0) return 0;
    const relief = fbm(dir.x * 5.4 + 9.3, dir.y * 5.4 + 9.3, dir.z * 5.4 + 9.3, 3);
    let h = land * (0.22 + relief * 1.05);
    const ridge = fbm(dir.x * 9.2 + 21.7, dir.y * 9.2 + 21.7, dir.z * 9.2 + 21.7, 2);
    if (ridge > 0.58) h += Math.pow((ridge - 0.58) / 0.42, 2) * land * 1.5;
    return h;
  }

  /* Height above sea level at dir, including the flat campus at every station. */
  elevation(dir) {
    let e = this.baseElevation(dir);
    const dirs = this.stationDirs;
    const levels = this.stationLevels;
    for (let i = 0; i < dirs.length; i += 1) {
      const d = dirs[i].dot(dir);
      if (d > 0.935) {
        const angle = Math.acos(Math.min(1, d));
        const w = smoothstep(0.34, 0.2, angle);
        if (w > 0) e += (levels[i] - e) * w;
      }
    }
    return e;
  }

  radiusAt(dir) {
    return R + this.elevation(dir);
  }

  /* True when a direction lies inside the cleared railway corridor. */
  onTrackCorridor(dir, margin = 0.1) {
    return Math.abs(dir.dot(this.loopNormal)) < margin;
  }

  /* True when a direction lies inside a station campus. */
  nearStation(dir, angle = 0.245) {
    const cosA = Math.cos(angle);
    for (let i = 0; i < this.stationDirs.length; i += 1) {
      if (this.stationDirs[i].dot(dir) > cosA) return true;
    }
    return false;
  }

  /* ----------------------------------------------------------------- world */

  buildLights() {
    const hemi = new THREE.HemisphereLight(new THREE.Color('#cdd8ff'), new THREE.Color('#e7cf9c'), 2.5);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(new THREE.Color('#FFEDD2'), 1.75);
    sun.position.set(8, 10, 22);
    this.scene.add(sun);

    const fill = new THREE.DirectionalLight(new THREE.Color('#b9c6ff'), 0.55);
    fill.position.set(-18, 4, 10);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(new THREE.Color('#C2577A'), 0.45);
    rim.position.set(-14, -8, -12);
    this.scene.add(rim);

    this.scene.add(new THREE.AmbientLight(new THREE.Color('#a8add8'), 0.7));
  }

  buildSky() {
    const geo = new THREE.SphereGeometry(160, 32, 24);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#141127') },
        midColor: { value: new THREE.Color('#221834') },
        horizonColor: { value: new THREE.Color('#3e2437') },
        glowColor: { value: new THREE.Color('#7b3253') }
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 topColor, midColor, horizonColor, glowColor;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y * 1.25 + 0.12, -1.0, 1.0);
          vec3 col = mix(horizonColor, midColor, smoothstep(-0.05, 0.45, h));
          col = mix(col, topColor, smoothstep(0.35, 1.0, h));
          float band = exp(-pow((h - 0.015) / 0.16, 2.0));
          col += glowColor * band * 0.32;
          gl_FragColor = vec4(col, 1.0);
        }`
    });
    this.scene.add(new THREE.Mesh(geo, mat));

    // stars
    const count = 900;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < count; i += 1) {
      const v = new THREE.Vector3(this.rng() * 2 - 1, this.rng() * 2 - 1, this.rng() * 2 - 1);
      if (v.lengthSq() < 0.2) v.set(0.3, 0.4, 1);
      v.normalize().multiplyScalar(70 + this.rng() * 60);
      positions.set([v.x, v.y, v.z], i * 3);
      c.set(this.rng() > 0.82 ? '#FFD8A8' : '#EEF1F5');
      const tint = 0.55 + this.rng() * 0.45;
      colors.set([c.r * tint, c.g * tint, c.b * tint], i * 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.scene.add(new THREE.Points(sg, new THREE.PointsMaterial({
      size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false
    })));

    // warm halo behind the planet
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = glowCanvas.height = 256;
    const gctx = glowCanvas.getContext('2d');
    const grad = gctx.createRadialGradient(128, 128, 40, 128, 128, 126);
    grad.addColorStop(0, 'rgba(194,87,122,0)');
    grad.addColorStop(0.62, 'rgba(194,87,122,0.30)');
    grad.addColorStop(0.82, 'rgba(255,179,71,0.18)');
    grad.addColorStop(1, 'rgba(194,87,122,0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 256, 256);
    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85
    }));
    glow.scale.set(38, 38, 1);
    glow.position.set(0, 0, 0);
    this.scene.add(glow);
  }

  buildPlanet() {
    const geo = new THREE.IcosahedronGeometry(R, 5);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    const sea = new THREE.Color('#2f9aa8');
    const shallow = new THREE.Color('#73ddcb');
    const beach = new THREE.Color('#F0D9A4');
    const grass = new THREE.Color('#A8CE62');
    const leafC = new THREE.Color('#79A845');
    const pineC = new THREE.Color('#357a58');
    const rock = new THREE.Color('#B3A79B');
    const snowC = new THREE.Color('#EEF1F5');
    const v = new THREE.Vector3();

    for (let i = 0; i < pos.count; i += 3) {
      // one colour per face keeps the faceted look
      const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
      const cy = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
      const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      v.set(cx, cy, cz).normalize();
      const h = this.elevation(v);
      const height = h / R;
      if (h < 0.012) {
        const depth = 1 - clamp(h / 0.012, 0, 1);
        c.copy(shallow).lerp(sea, 0.35 + depth * 0.55);
      } else if (h < 0.075) {
        c.copy(beach);
      } else if (h < 0.42) {
        c.copy(grass).lerp(leafC, clamp((h - 0.075) / 0.35, 0, 1));
      } else if (h < 0.95) {
        c.copy(leafC).lerp(pineC, clamp((h - 0.42) / 0.53, 0, 1));
      } else if (h < 1.5) {
        c.copy(pineC).lerp(rock, clamp((h - 0.95) / 0.55, 0, 1));
      } else {
        c.copy(rock).lerp(snowC, clamp((h - 1.5) / 0.5, 0, 1));
      }
      const jitter = 0.95 + this.rng() * 0.1 + height * 0.04;
      for (let k = 0; k < 3; k += 1) {
        const vi = i + k;
        const nx = pos.getX(vi), ny = pos.getY(vi), nz = pos.getZ(vi);
        const nv = new THREE.Vector3(nx, ny, nz).normalize();
        const hh = this.elevation(nv);
        const rr = hh < 0.012 ? R + hh * 0.45 : R + hh;
        pos.setXYZ(vi, nv.x * rr, nv.y * rr, nv.z * rr);
        colors[vi * 3] = c.r * jitter;
        colors[vi * 3 + 1] = c.g * jitter;
        colors[vi * 3 + 2] = c.b * jitter;
      }
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true, flatShading: true, roughness: 0.92, metalness: 0.03,
      emissive: new THREE.Color('#233340'), emissiveIntensity: 0.42
    });
    this.planet = new THREE.Mesh(geo, mat);
    this.scene.add(this.planet);

    this.buildTrees();
    this.buildRocks();
    this.buildClouds();
  }

  landPoint(rng, minH, maxH, opts = {}) {
    const corridor = opts.corridor ?? 0.1;
    const station = opts.station ?? 0.245;
    for (let tries = 0; tries < 16; tries += 1) {
      const v = new THREE.Vector3(rng() * 2 - 1, rng() * 2 - 1, rng() * 2 - 1);
      if (v.lengthSq() < 0.25) continue;
      v.normalize();
      if (corridor > 0 && this.onTrackCorridor(v, corridor)) continue;
      if (station > 0 && this.nearStation(v, station)) continue;
      const h = this.elevation(v);
      if (h >= minH && h <= maxH) return { dir: v, h };
    }
    return null;
  }

  buildTrees() {
    const count = 2400;
    const trunkGeo = new THREE.CylinderGeometry(0.014, 0.02, 1, 4);
    trunkGeo.translate(0, 0.5, 0);
    const pineGeo = new THREE.ConeGeometry(0.5, 2.1, 6);
    pineGeo.translate(0, 1.05, 0);
    const blobGeo = new THREE.IcosahedronGeometry(0.62, 0);
    blobGeo.translate(0, 0.55, 0);

    const trunkMat = new THREE.MeshStandardMaterial({ color: '#7A4A2E', flatShading: true, roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.9 });

    const pines = [];
    const blobs = [];
    const rng = mulberry32(5150);
    const push = (dir, h, scale) => {
      const tilt = new THREE.Quaternion().setFromUnitVectors(WORLD_UP, dir);
      const spin = new THREE.Quaternion().setFromAxisAngle(WORLD_UP, rng() * Math.PI * 2);
      const q = tilt.clone().multiply(spin);
      const pos = dir.clone().multiplyScalar(R + h);
      const m = new THREE.Matrix4().compose(pos, q, new THREE.Vector3(scale, scale * (0.85 + rng() * 0.5), scale));
      const item = { m, tint: 0.84 + rng() * 0.28, cool: rng() };
      if (rng() > 0.45) pines.push(item); else blobs.push(item);
    };

    // forest across the planet — kept off the railway corridor and station campuses
    for (let i = 0; i < count; i += 1) {
      const p = this.landPoint(rng, 0.07, 1.3, { corridor: 0.1, station: 0.25 });
      if (!p) continue;
      push(p.dir, p.h, 0.1 + rng() * 0.09);
    }

    // a backdrop ring of trees around each station so the close-up has depth
    this.stationDirs.forEach((sdir) => {
      const ref = Math.abs(sdir.y) < 0.9 ? WORLD_UP : new THREE.Vector3(1, 0, 0);
      const t1 = new THREE.Vector3().crossVectors(sdir, ref).normalize();
      const t2 = new THREE.Vector3().crossVectors(sdir, t1).normalize();
      for (let k = 0; k < 44; k += 1) {
        const angle = rng() * Math.PI * 2;
        const radius = 0.26 + rng() * 0.13;
        const dir = sdir.clone()
          .addScaledVector(t1, Math.cos(angle) * radius)
          .addScaledVector(t2, Math.sin(angle) * radius)
          .normalize();
        if (this.onTrackCorridor(dir, 0.105) || this.nearStation(dir, 0.245)) continue;
        const h = this.elevation(dir);
        if (h < 0.05) continue;
        push(dir, h, 0.1 + rng() * 0.12);
      }
    });

    const makeSet = (geo, items, tintA, tintB) => {
      const mesh = new THREE.InstancedMesh(geo, leafMat.clone(), items.length);
      mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
      const ca = new THREE.Color(tintA);
      const cb = new THREE.Color(tintB);
      const col = new THREE.Color();
      items.forEach((it, i) => {
        mesh.setMatrixAt(i, it.m);
        col.copy(ca).lerp(cb, it.cool).multiplyScalar(it.tint);
        mesh.setColorAt(i, col);
      });
      mesh.instanceColor.needsUpdate = true;
      this.scene.add(mesh);
      return mesh;
    };

    makeSet(pineGeo, pines, '#2E6B50', '#4F8F3A');
    makeSet(blobGeo, blobs, '#6A9A3E', '#9CC45A');

    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, pines.length + blobs.length);
    [...pines, ...blobs].forEach((it, i) => trunks.setMatrixAt(i, it.m));
    this.scene.add(trunks);
  }

  buildRocks() {
    const rng = mulberry32(9182);
    const geo = new THREE.IcosahedronGeometry(1, 0);
    const mat = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.95 });
    const items = [];
    for (let i = 0; i < 220; i += 1) {
      const p = this.landPoint(rng, 0.9, 2.4, { corridor: 0.12, station: 0.27 });
      if (!p) continue;
      const scale = 0.05 + rng() * 0.11;
      const q = new THREE.Quaternion().setFromUnitVectors(WORLD_UP, p.dir);
      const pos = p.dir.clone().multiplyScalar(R + p.h);
      items.push({
        m: new THREE.Matrix4().compose(pos, q, new THREE.Vector3(scale * (1 + rng()), scale, scale * (1 + rng()))),
        tint: 0.85 + rng() * 0.3
      });
    }
    const mesh = new THREE.InstancedMesh(geo, mat, items.length);
    const col = new THREE.Color();
    items.forEach((it, i) => {
      mesh.setMatrixAt(i, it.m);
      col.set('#A99D92').multiplyScalar(it.tint);
      mesh.setColorAt(i, col);
    });
    mesh.instanceColor.needsUpdate = true;
    this.scene.add(mesh);
  }

  buildClouds() {
    const rng = mulberry32(7712);
    const geo = new THREE.IcosahedronGeometry(1, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: '#F4F6FA', flatShading: true, roughness: 0.7, metalness: 0.0,
      emissive: new THREE.Color('#8e93bd'), emissiveIntensity: 0.55
    });
    const count = 40;
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const c = new THREE.Color();
    for (let i = 0; i < count; i += 1) {
      const v = new THREE.Vector3(rng() * 2 - 1, rng() * 2 - 1, rng() * 2 - 1).normalize();
      if (this.nearStation(v, 0.3)) { i -= 1; continue; }
      const dist = R * (1.4 + rng() * 0.18);
      const scale = 0.1 + rng() * 0.16;
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rng() * 3, rng() * 3, rng() * 3));
      mesh.setMatrixAt(i, new THREE.Matrix4().compose(v.multiplyScalar(dist), q, new THREE.Vector3(scale * 1.4, scale, scale * 1.2)));
      c.set(rng() > 0.78 ? '#cfc9c0' : '#EEF1F5');
      mesh.setColorAt(i, c);
    }
    mesh.instanceColor.needsUpdate = true;
    this.cloudMesh = mesh;
    this.scene.add(mesh);
  }

  /* ----------------------------------------------------------------- track */

  /* Sample the real planet mesh along the loop, grade a smooth line above it
     and store an orthonormal frame at every sample. */
  buildLoopTable() {
    const n = LOOP_SAMPLES;
    const dirs = [];
    for (let i = 0; i < n; i += 1) dirs.push(this.dirAtAngle((i / n) * Math.PI * 2));

    const ground = new Float32Array(n);
    const raycaster = new THREE.Raycaster();
    const origin = new THREE.Vector3();
    const down = new THREE.Vector3();
    for (let i = 0; i < n; i += 1) {
      const d = dirs[i];
      origin.copy(d).multiplyScalar(R + 30);
      down.copy(d).negate();
      raycaster.set(origin, down);
      const hit = raycaster.intersectObject(this.planet, false)[0];
      ground[i] = hit ? (R + 30) - hit.distance : R + this.elevation(d);
    }

    // running maximum swallows single hill facets, the box filter grades the climb
    const W = 4;
    const env = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      let m = -Infinity;
      for (let k = -W; k <= W; k += 1) m = Math.max(m, ground[(i + k + n) % n]);
      env[i] = m;
    }
    const S = 6;
    const graded = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      let sum = 0;
      for (let k = -S; k <= S; k += 1) sum += env[(i + k + n) % n];
      graded[i] = Math.max(sum / (2 * S + 1), env[i] - 0.02, ground[i] + 0.055) + 0.05;
    }
    // gentle second pass that can never dip below the clearance over the terrain
    const track = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      let sum = 0;
      for (let k = -2; k <= 2; k += 1) sum += graded[(i + k + n) % n];
      track[i] = Math.max(sum / 5, ground[i] + 0.075);
    }

    this.loopGround = ground;
    this.loopR = track;
    this.loopDirs = dirs;
    this.loopPts = dirs.map((d, i) => d.clone().multiplyScalar(track[i]));

    const frames = [];
    for (let i = 0; i < n; i += 1) {
      const prev = this.loopPts[(i - 1 + n) % n];
      const next = this.loopPts[(i + 1) % n];
      const tangent = next.clone().sub(prev).normalize();
      const right = this.loopNormal.clone();
      const up = new THREE.Vector3().crossVectors(tangent, right).normalize();
      frames.push({ pos: this.loopPts[i], dir: dirs[i], tangent, right, up });
    }
    this.loopFrames = frames;
  }

  sampleLoop(t) {
    const n = LOOP_SAMPLES;
    const u = ((t % 1) + 1) % 1;
    const f = u * n;
    const i0 = Math.floor(f) % n;
    const i1 = (i0 + 1) % n;
    const k = f - Math.floor(f);
    const a = this.loopFrames[i0];
    const b = this.loopFrames[i1];
    const pos = a.pos.clone().lerp(b.pos, k);
    const tangent = a.tangent.clone().lerp(b.tangent, k).normalize();
    const right = this.loopNormal.clone();
    const up = new THREE.Vector3().crossVectors(tangent, right).normalize();
    return { pos, up, tangent, right, index: i0 };
  }

  buildTrack() {
    const n = LOOP_SAMPLES;
    const frames = this.loopFrames;
    const positions = [];
    const colors = [];
    const indices = [];

    const strip = (ptsA, ptsB, color) => {
      const base = positions.length / 3;
      const c0 = new THREE.Color(color);
      for (let i = 0; i < n; i += 1) {
        const a = ptsA[i], b = ptsB[i];
        positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        colors.push(c0.r, c0.g, c0.b, c0.r, c0.g, c0.b);
      }
      for (let i = 0; i < n; i += 1) {
        const a = base + i * 2;
        const b = base + ((i + 1) % n) * 2;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    };

    const pt = (i, xOff, yOff) => frames[i].pos.clone()
      .addScaledVector(frames[i].right, xOff)
      .addScaledVector(frames[i].up, yOff);

    // ballast: crown + bevels + retaining faces that drop below the terrain
    const topL = [], topR = [], shL = [], shR = [], botL = [], botR = [];
    for (let i = 0; i < n; i += 1) {
      const f = frames[i];
      const depth = Math.max(0.4, f.pos.length() - this.loopGround[i] + 0.6);
      topL.push(pt(i, -BALLAST_HALF, 0));
      topR.push(pt(i, BALLAST_HALF, 0));
      shL.push(pt(i, -(BALLAST_HALF + 0.055), -0.045));
      shR.push(pt(i, BALLAST_HALF + 0.055, -0.045));
      botL.push(pt(i, -(BALLAST_HALF + 0.12), -depth));
      botR.push(pt(i, BALLAST_HALF + 0.12, -depth));
    }
    strip(shL, topL, '#BFA57F');
    strip(topL, topR, '#DECBA6');
    strip(topR, shR, '#BFA57F');
    strip(botL, shL, '#8A6A4C');
    strip(shR, botR, '#8A6A4C');

    // two box-section rails that follow the loop frame exactly (closed seam)
    const railHalf = 0.024;
    const y0 = SLEEPER_TOP;
    const y1 = RAIL_TOP;
    [-GAUGE, GAUGE].forEach((xc) => {
      const inA = [], inB = [], tA = [], tB = [], outA = [], outB = [];
      for (let i = 0; i < n; i += 1) {
        inA.push(pt(i, xc - railHalf, y0));
        inB.push(pt(i, xc - railHalf, y1));
        tA.push(pt(i, xc - railHalf, y1));
        tB.push(pt(i, xc + railHalf, y1));
        outA.push(pt(i, xc + railHalf, y1));
        outB.push(pt(i, xc + railHalf, y0));
      }
      strip(inA, inB, '#524d72');
      strip(tA, tB, '#d6d2ec');
      strip(outA, outB, '#413d60');
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const trackMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.58, metalness: 0.18, flatShading: true, side: THREE.DoubleSide
    });
    this.trackMesh = new THREE.Mesh(geo, trackMat);
    this.scene.add(this.trackMesh);

    // dense wooden sleepers laid across the rails, flush on the ballast crown
    const step = 2;
    const count = Math.floor(n / step);
    const sleeperGeo = new THREE.BoxGeometry(0.4, SLEEPER_TOP, 0.118);
    const sleeperMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0.02, flatShading: true });
    const sleepers = new THREE.InstancedMesh(sleeperGeo, sleeperMat, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const basis = new THREE.Matrix4();
    const one = new THREE.Vector3(1, 1, 1);
    const col = new THREE.Color();
    const woodA = new THREE.Color('#8a5a3c');
    const woodB = new THREE.Color('#b07a4e');
    const rng = mulberry32(4242);
    for (let c = 0; c < count; c += 1) {
      const f = frames[(c * step) % n];
      basis.makeBasis(f.right, f.up, f.tangent);
      q.setFromRotationMatrix(basis);
      const p = f.pos.clone().addScaledVector(f.up, SLEEPER_TOP / 2);
      m.compose(p, q, one);
      sleepers.setMatrixAt(c, m);
      col.copy(woodA).lerp(woodB, rng()).multiplyScalar(0.92 + rng() * 0.16);
      sleepers.setColorAt(c, col);
    }
    sleepers.instanceColor.needsUpdate = true;
    sleepers.computeBoundingSphere();
    this.sleepers = sleepers;
    this.scene.add(sleepers);

    // low piers under the tall embankments so viaduct stretches read from orbit
    const pierGeo = new THREE.BoxGeometry(0.5, 1, 0.16);
    pierGeo.translate(0, -0.5, 0);
    const pierMat = new THREE.MeshStandardMaterial({ color: '#8A6A4C', roughness: 0.9, flatShading: true });
    const piers = [];
    for (let i = 6; i < n; i += 12) {
      const gap = frames[i].pos.length() - this.loopGround[i];
      if (gap > 0.3) piers.push(frames[i]);
    }
    if (piers.length) {
      const mesh = new THREE.InstancedMesh(pierGeo, pierMat, piers.length);
      piers.forEach((f, i) => {
        basis.makeBasis(f.right, f.up, f.tangent);
        q.setFromRotationMatrix(basis);
        const p = f.pos.clone().addScaledVector(f.up, -0.05);
        m.compose(p, q, new THREE.Vector3(1, Math.max(0.1, f.pos.length() - this.loopGround[i] + 0.4), 1));
        mesh.setMatrixAt(i, m);
      });
      mesh.computeBoundingSphere();
      this.scene.add(mesh);
    }
  }

  /* -------------------------------------------------------------- stations */

  textTexture(text, { bg = 'rgba(24,22,50,0.86)', fg = '#F1DDB5', board = false } = {}) {
    const dpr = 2;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const fs = 40;
    const font = `600 ${fs}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.font = font;
    const padX = 26;
    const w = Math.ceil(ctx.measureText(text).width) + padX * 2;
    const h = fs + 30;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const c = canvas.getContext('2d');
    c.scale(dpr, dpr);
    c.font = font;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (board) {
      c.fillStyle = '#F1DDB5';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(43,34,51,0.55)';
      c.lineWidth = 2;
      c.strokeRect(2, 2, w - 4, h - 4);
      c.fillStyle = '#2B2233';
    } else {
      c.fillStyle = bg;
      const r = h / 2;
      c.beginPath();
      c.moveTo(r, 0);
      c.arcTo(w, 0, w, h, r);
      c.arcTo(w, h, 0, h, r);
      c.arcTo(0, h, 0, 0, r);
      c.arcTo(0, 0, w, 0, r);
      c.closePath();
      c.fill();
      c.strokeStyle = 'rgba(238,241,245,0.34)';
      c.lineWidth = 1.5;
      c.stroke();
      c.fillStyle = fg;
    }
    c.fillText(text, w / 2, h / 2 + 1);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { tex, aspect: w / h };
  }

  makeLabel(text) {
    const { tex, aspect } = this.textTexture(text);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, transparent: true, depthWrite: false, depthTest: true
    }));
    const height = 0.2;
    sprite.scale.set(height * aspect, height, 1);
    sprite.userData.baseScale = sprite.scale.clone();
    return sprite;
  }

  makeSignBoard(text) {
    const { tex, aspect } = this.textTexture(text, { board: true });
    const h = 0.15;
    const w = h * aspect;
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, metalness: 0.02, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    return { mesh, w, h };
  }

  box(w, h, d, color, opts = {}) {
    const mat = new THREE.MeshStandardMaterial({
      color, flatShading: true, roughness: opts.roughness ?? 0.85, metalness: opts.metalness ?? 0.05,
      emissive: opts.emissive ? new THREE.Color(opts.emissive) : new THREE.Color('#000000'),
      emissiveIntensity: opts.emissiveIntensity ?? 1
    });
    return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  }

  cyl(rTop, rBottom, h, color, seg = 6, opts = {}) {
    const mat = new THREE.MeshStandardMaterial({
      color, flatShading: true, roughness: opts.roughness ?? 0.8, metalness: opts.metalness ?? 0.1,
      emissive: opts.emissive ? new THREE.Color(opts.emissive) : new THREE.Color('#000000'),
      emissiveIntensity: opts.emissiveIntensity ?? 1
    });
    return new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, seg), mat);
  }

  roofWedge(w, h, d, color) {
    // gable roof: ridge runs along local z, base sits on y = 0
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, 0);
    shape.lineTo(w / 2, 0);
    shape.lineTo(0, h);
    shape.lineTo(-w / 2, 0);
    const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false });
    geo.translate(0, 0, -d / 2);
    const mat = new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.8 });
    return new THREE.Mesh(geo, mat);
  }

  /* Station local frame: x runs across the track (+x is the camera side),
     y is up from the campus ground, z runs along the track.  The building
     stands on the far side (-x) and its facade faces the platform (+x). */
  buildStation(i) {
    const g = new THREE.Group();
    const n = this.stationNames.length;
    const idx = Math.round((i / n) * LOOP_SAMPLES) % LOOP_SAMPLES;
    const dir = this.loopDirs[idx];
    const right = this.loopNormal.clone();
    const tangent = new THREE.Vector3().crossVectors(right, dir).normalize();
    const groundR = this.loopGround[idx];
    const railBase = this.loopR[idx] - groundR;
    const name = this.stationNames[i];
    const P = PALETTE;

    const put = (mesh, x, y, z, rx = 0, ry = 0, rz = 0) => {
      mesh.position.set(x, y, z);
      if (rx || ry || rz) mesh.rotation.set(rx, ry, rz);
      g.add(mesh);
      return mesh;
    };
    const bx = (w, h, d, color, x, y, z, opts) => put(this.box(w, h, d, color, opts), x, y, z);
    const cy = (rT, rB, h, color, x, y, z, seg = 8, opts) => put(this.cyl(rT, rB, h, color, seg, opts), x, y, z);
    const gable = (w, h, d, color, x, y, z) => put(this.roofWedge(w, h, d, color), x, y, z);

    // platform slab along the track + a thick foundation under the building
    const platTop = railBase + 0.01;
    const platH = platTop + 0.7;
    bx(0.54, platH, 2.35, '#D9BE8C', -0.61, (platTop - 0.7) / 2, 0);
    bx(0.56, 0.035, 2.38, '#F0DCAE', -0.61, platTop - 0.0175, 0);
    bx(0.94, 0.72, 1.18, '#B7AA9A', -1.48, -0.33, 0);

    const front = -1.14;      // facade plane of a 0.68-wide building
    const fx = front + 0.025;
    let topY = 0.86;

    if (i === 0) {
      // Home Station — gabled station house with a red roof
      bx(0.68, 0.6, 1.04, '#C47B45', -1.48, 0.3, 0);
      gable(0.9, 0.26, 1.26, P.roof, -1.48, 0.6, 0);
      bx(0.7, 0.06, 1.06, '#7A4A2E', -1.48, 0.03, 0);
      bx(0.05, 0.3, 0.2, '#3B2A22', fx, 0.15, -0.18);
      bx(0.05, 0.02, 0.24, '#EBCB8B', fx, 0.32, -0.18);
      bx(0.05, 0.2, 0.26, '#3B2A22', fx, 0.36, 0.2);
      bx(0.05, 0.15, 0.21, '#FFC66B', front + 0.04, 0.36, 0.2, { emissive: '#FFB347', emissiveIntensity: 0.9 });
      topY = 0.86;
    } else if (i === 1) {
      // About — cream cottage with a porch and chimney
      bx(0.68, 0.42, 0.92, '#EBCB8B', -1.48, 0.21, 0);
      gable(0.86, 0.22, 1.1, '#7A4A2E', -1.48, 0.42, 0);
      bx(0.11, 0.28, 0.11, '#8C5A3B', -1.62, 0.6, -0.22);
      bx(0.05, 0.26, 0.18, '#5A3A28', fx, 0.13, 0.12);
      bx(0.05, 0.15, 0.2, '#FFC66B', front + 0.04, 0.27, -0.26, { emissive: '#FFB347', emissiveIntensity: 0.85 });
      // porch roof over the door
      bx(0.32, 0.035, 0.44, '#7A4A2E', -1.02, 0.42, 0.12);
      [-0.06, 0.3].forEach((z) => {
        const ph = 0.42 - platTop;
        cy(0.02, 0.022, ph, '#8C5A3B', -0.9, platTop + ph / 2, z, 5);
      });
      topY = 0.64;
    } else if (i === 2) {
      // Education — clock tower with a spire beside the school room
      bx(0.56, 0.38, 0.5, '#C47B45', -1.5, 0.19, 0.36);
      gable(0.72, 0.18, 0.64, P.roof, -1.5, 0.38, 0.36);
      bx(0.05, 0.15, 0.2, '#FFC66B', -1.195, 0.22, 0.36, { emissive: '#FFB347', emissiveIntensity: 0.85 });
      bx(0.36, 1.05, 0.36, '#EBCB8B', -1.5, 0.525, -0.34);
      bx(0.4, 0.05, 0.4, '#7A4A2E', -1.5, 1.03, -0.34);
      put(this.cyl(0, 0.28, 0.34, P.roof, 4), -1.5, 1.24, -0.34, 0, Math.PI / 4, 0);
      put(this.cyl(0.09, 0.09, 0.03, '#EEF1F5', 14), -1.31, 0.86, -0.34, 0, 0, Math.PI / 2);
      bx(0.04, 0.02, 0.11, '#2B2233', -1.29, 0.89, -0.34);
      bx(0.04, 0.09, 0.02, '#2B2233', -1.29, 0.86, -0.32);
      bx(0.05, 0.24, 0.18, '#3B2A22', -1.21, 0.12, -0.34);
      topY = 1.41;
    } else if (i === 3) {
      // Experience — office block with a grid of lit windows and an antenna
      bx(0.62, 0.92, 0.7, '#3F3D56', -1.5, 0.46, 0);
      bx(0.72, 0.06, 0.8, '#A99D92', -1.5, 0.95, 0);
      bx(0.06, 0.24, 0.22, '#22203f', -1.18, 0.12, 0.12);
      for (let r = 0; r < 4; r += 1) {
        for (let c = 0; c < 3; c += 1) {
          if (r === 0 && c === 1) continue;
          const lit = (r + c) % 3 !== 1;
          bx(0.04, 0.1, 0.13, lit ? '#F4CF57' : '#232047', -1.18, 0.26 + r * 0.17, -0.2 + c * 0.2,
            lit ? { emissive: '#F4CF57', emissiveIntensity: 0.7 } : {});
        }
      }
      cy(0.008, 0.012, 0.3, '#3F3D56', -1.62, 1.13, -0.22, 4);
      bx(0.14, 0.03, 0.03, '#3F3D56', -1.62, 1.12, -0.22);
      topY = 1.3;
    } else if (i === 4) {
      // Projects — teal-roofed workshop, silo and a small crane
      bx(0.66, 0.4, 0.84, '#A99D92', -1.5, 0.2, 0.06);
      gable(0.84, 0.2, 1.02, '#3FA39C', -1.5, 0.4, 0.06);
      bx(0.05, 0.24, 0.3, '#3F3D56', -1.165, 0.12, -0.12);
      bx(0.05, 0.13, 0.24, '#FFC66B', -1.16, 0.28, 0.2, { emissive: '#FFB347', emissiveIntensity: 0.85 });
      cy(0.15, 0.15, 0.66, '#23606E', -1.42, 0.33, -0.68, 9);
      cy(0.165, 0.165, 0.05, '#E3B04B', -1.42, 0.685, -0.68, 9);
      cy(0.02, 0.16, 0.12, '#23606E', -1.42, 0.77, -0.68, 9);
      // crane mast, jib and a hanging crate over the platform edge
      const mastH = 0.7;
      cy(0.022, 0.028, mastH, '#7A4A2E', -1.22, platTop + mastH / 2, 0.86, 5);
      bx(0.5, 0.045, 0.045, '#7A4A2E', -1.0, platTop + mastH, 0.86);
      cy(0.008, 0.008, 0.2, '#3F3D56', -0.82, platTop + mastH - 0.12, 0.86, 4);
      bx(0.1, 0.1, 0.1, '#E3B04B', -0.82, platTop + mastH - 0.27, 0.86);
      topY = 0.76;
    } else if (i === 5) {
      // Skills — round workshop with a pipe run and a chimney
      cy(0.36, 0.38, 0.5, '#C47B45', -1.5, 0.25, 0, 12);
      cy(0.38, 0.38, 0.05, '#7A4A2E', -1.5, 0.525, 0, 12);
      cy(0.02, 0.4, 0.2, '#B4443A', -1.5, 0.65, 0, 12);
      bx(0.05, 0.26, 0.2, '#3B2A22', -1.115, 0.13, -0.04);
      bx(0.05, 0.14, 0.2, '#FFC66B', -1.13, 0.34, 0.16, { emissive: '#FFB347', emissiveIntensity: 0.85 });
      put(this.cyl(0.035, 0.035, 0.3, '#3F3D56', 6), -1.44, 0.585, 0.22, Math.PI / 2, 0, 0);
      cy(0.05, 0.06, 0.3, '#8C5A3B', -1.74, 0.72, -0.14, 6);
      topY = 0.8;
    } else if (i === 6) {
      // Honors — open pavilion with a cup on a plinth
      cy(0.46, 0.46, 0.05, '#EEF1F5', -1.5, 0.025, 0, 14);
      [-0.3, 0.3].forEach((dx) => [-0.3, 0.3].forEach((dz) => {
        cy(0.028, 0.028, 0.52, '#EBCB8B', -1.5 + dx, 0.31, dz, 6);
      }));
      cy(0.54, 0.54, 0.06, '#D2563E', -1.5, 0.6, 0, 14);
      cy(0.02, 0.2, 0.14, '#D2563E', -1.5, 0.7, 0, 12);
      bx(0.2, 0.12, 0.2, '#A99D92', -1.5, 0.11, 0);
      cy(0.013, 0.013, 0.06, '#E3B04B', -1.5, 0.2, 0, 5);
      cy(0.06, 0.035, 0.1, '#E3B04B', -1.5, 0.28, 0, 9);
      topY = 0.8;
    } else if (i === 7) {
      // Gallery — white gallery with a lit frame and a teal canopy
      bx(0.62, 0.5, 0.88, '#EEF1F5', -1.5, 0.25, 0);
      bx(0.7, 0.05, 0.96, '#A99D92', -1.5, 0.525, 0);
      bx(0.05, 0.28, 0.36, '#C2577A', fx, 0.28, -0.14);
      bx(0.05, 0.22, 0.29, '#F1DDB5', front + 0.04, 0.28, -0.14, { emissive: '#F1DDB5', emissiveIntensity: 0.4 });
      bx(0.05, 0.3, 0.18, '#3F3D56', fx, 0.15, 0.3);
      bx(0.44, 0.035, 1.05, '#3FA39C', -0.95, 0.5, 0);
      [-0.46, 0.46].forEach((z) => {
        const ph = 0.5 - platTop;
        cy(0.018, 0.02, ph, '#3F3D56', -0.77, platTop + ph / 2, z, 5);
      });
      topY = 0.78;
    } else {
      // Contact — post office with a mailbox and a telegraph pole
      bx(0.64, 0.44, 0.88, '#C47B45', -1.5, 0.22, 0);
      gable(0.82, 0.22, 1.06, '#23606E', -1.5, 0.44, 0);
      bx(0.05, 0.28, 0.18, '#3B2A22', -1.17, 0.14, -0.18);
      bx(0.05, 0.15, 0.22, '#FFC66B', -1.16, 0.28, 0.16, { emissive: '#FFB347', emissiveIntensity: 0.85 });
      // mailbox on the platform
      cy(0.022, 0.026, 0.16, '#3F3D56', -0.52, platTop + 0.08, 0.9, 5);
      bx(0.14, 0.18, 0.12, '#D2563E', -0.52, platTop + 0.25, 0.9);
      bx(0.15, 0.02, 0.13, '#7A4A2E', -0.52, platTop + 0.35, 0.9);
      // telegraph pole
      const poleH = 0.95;
      cy(0.022, 0.028, poleH, '#7A4A2E', -0.86, platTop + poleH / 2, -0.95, 5);
      bx(0.05, 0.04, 0.36, '#7A4A2E', -0.86, platTop + poleH - 0.16, -0.95);
      bx(0.05, 0.04, 0.26, '#7A4A2E', -0.86, platTop + poleH - 0.3, -0.95);
      topY = 0.68;
    }

    // station name board above the platform, on two posts and facing the line
    const sign = this.makeSignBoard(name);
    sign.mesh.rotation.y = Math.PI / 2;
    const signY = platTop + 0.96;
    sign.mesh.position.set(-0.6, signY, 0);
    g.add(sign.mesh);
    const postH = 0.96 - sign.h / 2;
    [-1, 1].forEach((sgn) => {
      const post = this.cyl(0.012, 0.014, postH, '#7A4A2E', 5);
      post.position.set(-0.6, platTop + postH / 2, sgn * (sign.w / 2 - 0.07));
      g.add(post);
    });

    // two lamp posts on the platform edge
    [-1.06, 1.06].forEach((z) => {
      const post = this.cyl(0.018, 0.022, 0.44, '#3F3D56', 5);
      post.position.set(-0.4, platTop + 0.22, z);
      g.add(post);
      const lamp = this.box(0.075, 0.075, 0.075, '#FFB347', { emissive: '#FFB347', emissiveIntensity: 1.25 });
      lamp.position.set(-0.4, platTop + 0.48, z);
      g.add(lamp);
    });

    // floating label above the roof
    const label = this.makeLabel(name);
    label.position.set(-1.42, topY + 0.5, 0);
    label.userData.station = i;
    g.add(label);
    g.userData.label = label;

    // invisible pick sphere for comfortable clicking
    const pick = new THREE.Mesh(
      new THREE.SphereGeometry(1.05, 10, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    pick.position.set(-1.3, 0.45, 0);
    pick.userData.station = i;
    g.add(pick);

    g.matrixAutoUpdate = false;
    const basis = new THREE.Matrix4().makeBasis(right, dir, tangent);
    g.matrix.copy(basis).setPosition(dir.clone().multiplyScalar(groundR));
    g.matrixWorldNeedsUpdate = true;
    this.scene.add(g);
    return g;
  }

  buildStations() {
    this.stationGroups = [];
    this.pickables = [];
    for (let i = 0; i < this.stationNames.length; i += 1) {
      const g = this.buildStation(i);
      this.stationGroups.push(g);
      g.traverse((o) => { if (o.userData && o.userData.station !== undefined && o.userData.station === i) this.pickables.push(o); });
    }
  }

  /* ----------------------------------------------------------------- train */

  buildTrain() {
    this.cars = [];
    const meshBox = (w, h, d, color, opts = {}) => this.box(w, h, d, color, opts);

    // locomotive — model space: +x forward, +y up, wheels touch y = 0
    const loco = new THREE.Group();
    const chassis = meshBox(0.5, 0.06, 0.24, '#3F3D56', { metalness: 0.4, roughness: 0.6 });
    chassis.position.y = 0.075;
    loco.add(chassis);
    const boiler = this.cyl(0.085, 0.085, 0.3, '#23606E', 8, { metalness: 0.25, roughness: 0.5 });
    boiler.rotation.z = Math.PI / 2;
    boiler.position.set(0.09, 0.18, 0);
    loco.add(boiler);
    const boilerBand = this.cyl(0.09, 0.09, 0.035, '#E3B04B', 10, { metalness: 0.3, roughness: 0.45 });
    boilerBand.rotation.z = Math.PI / 2;
    boilerBand.position.set(0.0, 0.18, 0);
    loco.add(boilerBand);
    const nose = this.cyl(0.085, 0.045, 0.1, '#D2563E', 8);
    nose.rotation.z = -Math.PI / 2;
    nose.position.set(0.29, 0.18, 0);
    loco.add(nose);
    const buffer = meshBox(0.05, 0.05, 0.2, '#E3B04B');
    buffer.position.set(0.34, 0.1, 0);
    loco.add(buffer);
    const cab = meshBox(0.17, 0.22, 0.235, '#7A4A2E');
    cab.position.set(-0.14, 0.25, 0);
    loco.add(cab);
    const cabRoof = meshBox(0.21, 0.03, 0.27, '#3F3D56');
    cabRoof.position.set(-0.14, 0.375, 0);
    loco.add(cabRoof);
    [-1, 1].forEach((s) => {
      const win = meshBox(0.065, 0.075, 0.012, '#F4CF57', { emissive: '#F4CF57', emissiveIntensity: 1.1 });
      win.position.set(-0.09, 0.28, s * 0.12);
      loco.add(win);
    });
    const chimney = this.cyl(0.036, 0.054, 0.13, '#3F3D56', 6);
    chimney.position.set(0.2, 0.3, 0);
    loco.add(chimney);
    const lamp = meshBox(0.045, 0.045, 0.045, '#FFB347', { emissive: '#FFB347', emissiveIntensity: 1.2 });
    lamp.position.set(0.33, 0.22, 0);
    loco.add(lamp);
    for (let k = 0; k < 3; k += 1) {
      [-1, 1].forEach((s) => {
        const wheel = this.cyl(0.055, 0.055, 0.02, '#2B2233', 10, { metalness: 0.4, roughness: 0.5 });
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(-0.15 + k * 0.145, 0.055, s * GAUGE);
        loco.add(wheel);
      });
    }
    this.chimneyLocal = new THREE.Vector3(0.2, 0.38, 0);
    loco.userData.kind = 'loco';
    this.cars.push(loco);

    // cargo wagon
    const cargo = new THREE.Group();
    const bed = meshBox(0.42, 0.05, 0.23, '#7A4A2E');
    bed.position.y = 0.095;
    cargo.add(bed);
    const crate1 = meshBox(0.11, 0.12, 0.16, '#C47B45');
    crate1.position.set(0.1, 0.18, 0);
    cargo.add(crate1);
    const crate2 = meshBox(0.1, 0.09, 0.12, '#EBCB8B');
    crate2.position.set(-0.06, 0.17, 0.02);
    cargo.add(crate2);
    const crate3 = meshBox(0.08, 0.14, 0.1, '#8C5A3B');
    crate3.position.set(-0.02, 0.19, -0.04);
    cargo.add(crate3);
    for (let k = 0; k < 2; k += 1) {
      [-1, 1].forEach((s) => {
        const wheel = this.cyl(0.045, 0.045, 0.02, '#2B2233', 9);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(-0.1 + k * 0.2, 0.045, s * GAUGE);
        cargo.add(wheel);
      });
    }
    cargo.userData.kind = 'cargo';
    this.cars.push(cargo);

    // passenger coach
    const coach = new THREE.Group();
    const body = meshBox(0.46, 0.2, 0.24, '#3FA39C');
    body.position.y = 0.21;
    coach.add(body);
    const bodyRoof = meshBox(0.48, 0.04, 0.25, '#EEF1F5');
    bodyRoof.position.y = 0.33;
    coach.add(bodyRoof);
    const skirt = meshBox(0.46, 0.04, 0.22, '#3F3D56');
    skirt.position.y = 0.09;
    coach.add(skirt);
    for (let k = 0; k < 3; k += 1) {
      [-1, 1].forEach((s) => {
        const win = meshBox(0.06, 0.07, 0.012, '#F4CF57', { emissive: '#F4CF57', emissiveIntensity: 1.0 });
        win.position.set(-0.12 + k * 0.12, 0.23, s * 0.122);
        coach.add(win);
      });
    }
    for (let k = 0; k < 2; k += 1) {
      [-1, 1].forEach((s) => {
        const wheel = this.cyl(0.045, 0.045, 0.02, '#2B2233', 9);
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(-0.13 + k * 0.26, 0.045, s * GAUGE);
        coach.add(wheel);
      });
    }
    coach.userData.kind = 'coach';
    this.cars.push(coach);

    this.cars.forEach((car) => {
      car.matrixAutoUpdate = false;
      this.scene.add(car);
    });

    // smoke puffs
    const puffCanvas = document.createElement('canvas');
    puffCanvas.width = puffCanvas.height = 64;
    const pctx = puffCanvas.getContext('2d');
    const pg = pctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    pg.addColorStop(0, 'rgba(255,255,255,0.95)');
    pg.addColorStop(0.55, 'rgba(238,241,245,0.45)');
    pg.addColorStop(1, 'rgba(238,241,245,0)');
    pctx.fillStyle = pg;
    pctx.fillRect(0, 0, 64, 64);
    const puffTex = new THREE.CanvasTexture(puffCanvas);
    for (let i = 0; i < 16; i += 1) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
        map: puffTex, transparent: true, opacity: 0, depthWrite: false
      }));
      sprite.scale.setScalar(0.2);
      sprite.userData.life = 0;
      sprite.userData.maxLife = 1.8;
      sprite.userData.vel = new THREE.Vector3();
      this.scene.add(sprite);
      this.smoke.push(sprite);
    }
    this.smokeTimer = 0;

    this.placeTrain();
  }

  loopRadiusAt(t) {
    const n = LOOP_SAMPLES;
    const u = ((t % 1) + 1) % 1;
    const f = u * n;
    const i0 = Math.floor(f) % n;
    const i1 = (i0 + 1) % n;
    const k = f - Math.floor(f);
    return lerp(this.loopR[i0], this.loopR[i1], k);
  }

  carParamFor(index) {
    const facing = this.facing || 1;
    const r = this.loopRadiusAt(this.trainParam);
    return this.trainParam - facing * (index * (CAR_LEN + CAR_GAP)) / (2 * Math.PI * r);
  }

  placeCar(car, t) {
    const s = this.sampleLoop(t);
    const f = this.facing || 1;
    // model space: +x forward (flipped when running the other way), +y up, +z side
    const side = new THREE.Vector3().crossVectors(s.tangent, s.up).normalize().multiplyScalar(f);
    const forward = s.tangent.clone().multiplyScalar(f);
    const basis = new THREE.Matrix4().makeBasis(forward, s.up, side);
    car.position.copy(s.pos).addScaledVector(s.up, RAIL_TOP);
    car.quaternion.setFromRotationMatrix(basis);
    car.updateMatrix();
    car.updateMatrixWorld();
  }

  placeTrain() {
    this.cars.forEach((car, i) => this.placeCar(car, this.carParamFor(i)));
  }

  /* ---------------------------------------------------------------- camera */

  stationAnchor(i, out = new THREE.Vector3()) {
    return out.copy(this.loopPts[Math.round((i / this.stationNames.length) * LOOP_SAMPLES) % LOOP_SAMPLES]);
  }

  stationFrame(i) {
    return this.sampleLoop(i / this.stationNames.length);
  }

  /* Station frame with an upright radial normal (independent of the track grade). */
  stationUpright(i) {
    const idx = Math.round((i / this.stationNames.length) * LOOP_SAMPLES) % LOOP_SAMPLES;
    const dir = this.loopDirs[idx];
    const right = this.loopNormal.clone();
    const tangent = new THREE.Vector3().crossVectors(right, dir).normalize();
    return { pos: dir.clone().multiplyScalar(this.loopR[idx]), dir, right, tangent };
  }

  /* Smallest camera radius that stays clear of the terrain at dir. */
  minCamRadius(dir) {
    return R + this.elevation(dir) + 1.0;
  }

  /* Pull back on narrow screens so the whole globe still fits the width. */
  overviewRadius() {
    return this.camera.aspect < 0.9 ? clamp(31 * 0.9 / Math.max(this.camera.aspect, 0.4), 31, 52) : 31;
  }

  startTween(pos, target, up, dur = 1.2) {
    const p0 = this.camera.position.clone();
    const r0 = Math.max(0.001, p0.length());
    const r1 = Math.max(0.001, pos.length());
    this.tween = {
      d0: p0.clone().normalize(),
      d1: pos.clone().normalize(),
      r0,
      r1,
      t0: this.controls.target.clone(),
      t1: target.clone(),
      u0: this.camUp.clone(),
      u1: up.clone().normalize(),
      t: 0,
      dur: Math.max(0.001, dur)
    };
    this.settled = false;
  }

  overview(instant = false) {
    this.view.mode = 'overview';
    // the train waits at Home Station whenever the overview is shown fresh
    this.travelling = false;
    this.trainParam = 0;
    this.facing = 1;
    this.placeTrain();
    this.controls.enabled = true;
    this.controls.autoRotate = !this.reducedMotion;
    this.controls.minDistance = 14;
    this.controls.maxDistance = 56;
    this.controls.minPolarAngle = 0.18;
    this.controls.maxPolarAngle = Math.PI - 0.18;
    const pos = OVERVIEW_DIR.clone().multiplyScalar(this.overviewRadius());
    const target = new THREE.Vector3(0, 0, 0);
    this.desiredPos.copy(pos);
    this.desiredTarget.copy(target);
    if (instant || this.reducedMotion) {
      this.camera.position.copy(pos);
      this.camUp.copy(WORLD_UP);
      this.camera.up.copy(WORLD_UP);
      this.controls.target.copy(target);
      this.camera.lookAt(target);
      this.tween = null;
      this.settled = true;
      this.controls.update();
    } else {
      this.startTween(pos, target, WORLD_UP, 1.4);
    }
    this.setActiveStation(this.currentStation, false);
  }

  focusStation(i, instant = false) {
    this.view.mode = 'station';
    this.view.station = i;
    const st = this.stationUpright(i);
    const U = st.dir, Rv = st.right, T = st.tangent;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const desktopDock = vw > 900 ? 488 : 0;
    const landscapeDock = (!desktopDock && window.matchMedia('(orientation: landscape) and (max-height: 520px)').matches) ? 444 : 0;
    const shortView = (!desktopDock && vh < 520) ? 1.45 : 1;
    const narrow = clamp(1.12 / Math.max(this.camera.aspect, 0.4), 1, 2.6) * shortView;
    const target = st.pos.clone()
      .addScaledVector(Rv, -0.35 * narrow)
      .addScaledVector(U, 0.44)
      .addScaledVector(T, 0.12);
    const pos = st.pos.clone()
      .addScaledVector(Rv, 3.05 * narrow)
      .addScaledVector(U, 1.45 * narrow + 0.12)
      .addScaledVector(T, -2.05 * narrow);
    // the station card takes a slice of the screen: shift the framing so the
    // diorama sits in the free area (left of the dock, above the mobile sheet)
    const dockW = desktopDock || landscapeDock;
    const liftFrac = dockW > 0 ? 0.02 : 0.21;
    const d = pos.distanceTo(target);
    const forward = target.clone().sub(pos).normalize();
    const rightView = new THREE.Vector3().crossVectors(forward, U).normalize();
    const upView = new THREE.Vector3().crossVectors(rightView, forward).normalize();
    const halfH = d * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    if (dockW > 0) {
      const shift = (dockW / vw) * halfH * this.camera.aspect;
      pos.addScaledVector(rightView, shift);
      target.addScaledVector(rightView, shift);
    }
    if (liftFrac > 0) {
      const shiftV = liftFrac * 2 * halfH;
      pos.addScaledVector(upView, -shiftV);
      target.addScaledVector(upView, -shiftV);
    }
    const pdir = pos.clone().normalize();
    const minR = this.minCamRadius(pdir);
    if (pos.length() < minR) pos.copy(pdir).multiplyScalar(minR);
    this.desiredPos.copy(pos);
    this.desiredTarget.copy(target);
    this.controls.autoRotate = false;
    this.controls.enabled = true;
    this.controls.minDistance = 1.6;
    this.controls.maxDistance = 14;
    this.controls.minPolarAngle = 0.18;
    this.controls.maxPolarAngle = Math.PI - 0.18;
    if (instant || this.reducedMotion) {
      this.camera.position.copy(pos);
      this.camUp.copy(U);
      this.camera.up.copy(U);
      this.controls.target.copy(target);
      this.camera.lookAt(target);
      this.tween = null;
      this.settled = true;
      this.controls.update();
    } else {
      this.startTween(pos, target, U, 1.35);
    }
    this.setActiveStation(i, true);
  }

  setActiveStation(i, focusCam) {
    this.stationGroups.forEach((g, k) => {
      const label = g.userData.label;
      const active = k === i;
      if (label) {
        label.userData.mult = active ? 1.1 : 1;
        label.userData.opacity = active ? 1 : 0.85;
        label.material.opacity = label.userData.opacity;
      }
    });
    this.currentStation = i;
  }

  setCab(on) {
    this.cabMode = on;
    if (on) {
      this.facing = 1;
      this.view.mode = 'cab';
      this.controls.enabled = false;
      this.controls.autoRotate = false;
      this.travelling = false;
      this.tween = null;
      this.settled = true;
      this.cabPos = this.camera.position.clone();
      this.cabTgt = this.controls.target.clone();
    } else {
      this.focusStation(this.currentStation, false);
    }
  }

  stationIndexAt(t) {
    const n = this.stationNames.length;
    const u = ((t % 1) + 1) % 1;
    return Math.floor(u * n + 1e-6) % n;
  }

  travelTo(i) {
    if (this.travelling) return;
    const n = this.stationNames.length;
    const from = ((this.trainParam % 1) + 1) % 1;
    const to = i / n;
    let delta = to - from;
    while (delta > 0.5) delta -= 1;
    while (delta < -0.5) delta += 1;
    this.cabMode = false;
    this.pendingStation = i;

    if (Math.abs(delta) < 1e-4) {
      // already standing at this platform: just re-frame it
      this.trainParam = to;
      this.setActiveStation(i, true);
      this.focusStation(i, false);
      if (this.onDepart) this.onDepart(i, this.currentStation);
      if (this.onArrive) this.onArrive(i);
      return;
    }

    this.travelDir = Math.sign(delta) || 1;
    this.facing = this.travelDir;
    this.travelFrom = this.trainParam;
    this.travelTarget = from + delta;
    this.travelT = 0;
    this.travelDur = clamp(0.9 + Math.abs(delta) * 8.0, 1.3, 5.2);
    this.travelling = true;
    this.view.mode = 'travel';
    this.controls.enabled = false;
    this.controls.autoRotate = false;

    // lift out over the destination while the train runs round the loop
    const dest = this.stationDirs[i];
    const holdDir = dest.clone().multiplyScalar(0.86).addScaledVector(this.loopNormal, 0.3).normalize();
    const minHold = 9 / (Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * Math.max(this.camera.aspect, 0.45));
    const hold = holdDir.multiplyScalar(Math.max(27, minHold));
    if (this.reducedMotion) {
      this.camera.position.copy(hold);
      this.camUp.copy(WORLD_UP);
      this.camera.up.copy(WORLD_UP);
      this.controls.target.set(0, 0, 0);
      this.camera.lookAt(this.controls.target);
      this.tween = null;
      this.settled = true;
    } else {
      this.startTween(hold, new THREE.Vector3(0, 0, 0), WORLD_UP, 1.7);
    }
    if (this.onDepart) this.onDepart(i, this.currentStation);
  }

  travelDuration() {
    return this.travelDur || 0;
  }

  /* ---------------------------------------------------------------- events */

  bindEvents() {
    const onResize = () => this.resize();
    window.addEventListener('resize', onResize);
    this._onResize = onResize;

    const canvas = this.canvas;
    this.raycaster = new THREE.Raycaster();
    const setPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.pointerActive = true;
    };
    canvas.addEventListener('pointermove', setPointer);
    canvas.addEventListener('pointerleave', () => { this.pointerActive = false; this.setHover(-1); });
    canvas.addEventListener('pointerup', (e) => {
      const dragged = this.dragMoved;
      this.dragMoved = false;
      this.pointerDown = false;
      if (dragged) return;
      setPointer(e);
      const hit = this.pick();
      if (hit !== -1 && this.onSelect) this.onSelect(hit);
    });
    let downX = 0, downY = 0;
    canvas.addEventListener('pointerdown', (e) => {
      downX = e.clientX;
      downY = e.clientY;
      this.dragMoved = false;
      this.pointerDown = true;
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!this.pointerDown) return;
      if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 9) this.dragMoved = true;
    });
  }

  pick() {
    if (!this.pickables || !this.pointerActive) return -1;
    if (this.view.mode === 'cab') return -1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickables, false);
    if (hits.length) return hits[0].object.userData.station;
    return -1;
  }

  setHover(i) {
    if (i === this.hovered) return;
    this.hovered = i;
    this.canvas.style.cursor = i >= 0 ? 'pointer' : '';
    this.stationGroups.forEach((g, k) => {
      const label = g.userData.label;
      if (!label) return;
      label.userData.mult = k === i ? 1.25 : (k === this.currentStation ? 1.1 : 1);
    });
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  /* ------------------------------------------------------------------ loop */

  updateTrain(dt) {
    if (this.travelling) {
      this.travelT = Math.min(1, this.travelT + dt / this.travelDur);
      const e = easeInOutCubic(this.travelT);
      this.trainParam = this.travelFrom + (this.travelTarget - this.travelFrom) * e;
      if (this.travelT >= 1) {
        this.travelling = false;
        this.trainParam = ((this.travelTarget % 1) + 1) % 1;
        const idx = this.pendingStation;
        this.setActiveStation(idx, true);
        this.focusStation(idx, false);
        if (this.onArrive) this.onArrive(idx);
      }
    } else if (this.cabMode) {
      const prev = ((this.trainParam % 1) + 1) % 1;
      const next = (prev + this.cruise * dt) % 1;
      this.trainParam = next;
      const prevIdx = this.stationIndexAt(prev);
      const nextIdx = this.stationIndexAt(next);
      if (nextIdx !== prevIdx) {
        this.setActiveStation(nextIdx, false);
        if (this.onPass) this.onPass(nextIdx);
      }
    }
    this.placeTrain();
  }

  updateSmoke(dt) {
    if (!this.cars.length) return;
    const loco = this.cars[0];
    this.smokeTimer += dt;
    const rate = this.travelling || this.cabMode ? 0.09 : 0.24;
    if (this.smokeTimer > rate) {
      this.smokeTimer = 0;
      const puff = this.smoke[this.smokeCursor % this.smoke.length];
      this.smokeCursor += 1;
      const origin = this.chimneyLocal.clone().applyMatrix4(loco.matrixWorld);
      const up = origin.clone().normalize();
      puff.position.copy(origin);
      puff.userData.life = puff.userData.maxLife;
      puff.userData.vel.copy(up).multiplyScalar(0.42 + Math.random() * 0.1)
        .addScaledVector(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(), 0.1);
      puff.material.opacity = this.cabMode ? 0.22 : 0.55;
      puff.scale.setScalar(this.cabMode ? 0.05 : 0.08);
      puff.userData.size = this.cabMode ? 0.05 : 0.08;
    }
    this.smoke.forEach((puff) => {
      if (puff.userData.life <= 0) { puff.material.opacity = 0; return; }
      puff.userData.life -= dt;
      puff.position.addScaledVector(puff.userData.vel, dt);
      puff.userData.vel.multiplyScalar(1 - dt * 0.5);
      puff.userData.size += dt * (this.cabMode ? 0.07 : 0.16);
      puff.scale.setScalar(puff.userData.size);
      puff.material.opacity = Math.max(0, (puff.userData.life / puff.userData.maxLife) * (this.cabMode ? 0.24 : 0.55));
    });
  }

  updateCabCamera(dt) {
    const s = this.sampleLoop(this.trainParam);
    const ahead = this.sampleLoop(this.trainParam + 0.02);
    const U = s.up, T = s.tangent;
    const locoPos = s.pos.clone().addScaledVector(U, RAIL_TOP);
    const wantPos = locoPos.clone().addScaledVector(U, 0.92).addScaledVector(T, -0.74);
    const wantTgt = ahead.pos.clone().addScaledVector(ahead.up, 0.36).addScaledVector(ahead.tangent, 0.3);
    if (!this.cabPos) { this.cabPos = this.camera.position.clone(); this.cabTgt = this.controls.target.clone(); }
    const k = 1 - Math.exp(-dt * 6.0);
    this.cabPos.lerp(wantPos, k);
    this.cabTgt.lerp(wantTgt, k);
    const cdir = this.cabPos.clone().normalize();
    const minR = R + this.elevation(cdir) + 0.6;
    if (this.cabPos.length() < minR) this.cabPos.copy(cdir).multiplyScalar(minR);
    this.camUp.lerp(U, 1 - Math.exp(-dt * 5.0)).normalize();
    this.camera.up.copy(this.camUp);
    this.camera.position.copy(this.cabPos);
    this.camera.lookAt(this.cabTgt);
    this.controls.target.copy(this.cabTgt);
  }

  updateCamera(dt) {
    if (this.cabMode) { this.updateCabCamera(dt); return; }

    if (!this.settled && this.tween) {
      const tw = this.tween;
      tw.t = Math.min(1, tw.t + dt / tw.dur);
      const e = easeInOutCubic(tw.t);
      const dir = slerpUnit(tw.d0, tw.d1, e);
      let r = lerp(tw.r0, tw.r1, e);
      r = Math.max(r, this.minCamRadius(dir));
      this.camera.position.copy(dir).multiplyScalar(r);
      this.controls.target.lerpVectors(tw.t0, tw.t1, e);
      this.camUp.copy(tw.u0).lerp(tw.u1, e).normalize();
      this.camera.up.copy(this.camUp);
      this.camera.lookAt(this.controls.target);
      if (tw.t >= 1) {
        this.tween = null;
        this.settled = true;
        const finalDir = tw.d1.clone();
        const finalR = Math.max(tw.r1, this.minCamRadius(finalDir));
        this.camera.position.copy(finalDir).multiplyScalar(finalR);
        this.controls.target.copy(tw.t1);
        this.camUp.copy(tw.u1);
        this.camera.up.copy(tw.u1);
        this.camera.lookAt(tw.t1);
        if (this.view.mode !== 'travel') this.controls.update();
      }
      return;
    }

    if (this.view.mode === 'travel' && !this.reducedMotion) {
      // slow arc around the destination axis while the train runs
      const axis = this.stationDirs[this.pendingStation];
      const q = new THREE.Quaternion().setFromAxisAngle(axis, dt * 0.1);
      this.camera.position.applyQuaternion(q);
      this.camera.up.copy(this.camUp);
      this.camera.lookAt(this.controls.target);
      return;
    }

    this.controls.update();
  }

  loop() {
    this._raf = requestAnimationFrame(() => this.loop());
    const dt = Math.min(this.clock.getDelta(), 0.1);
    this.updateTrain(dt);
    this.updateSmoke(dt);

    if (this.cloudMesh && !this.reducedMotion) this.cloudMesh.rotation.y += dt * 0.006;

    // hover
    if (this.pointerActive && !this.dragMoved) {
      const hit = this.pick();
      this.setHover(hit);
    }
    // labels keep a readable screen size at every camera distance
    const wp = new THREE.Vector3();
    this.stationGroups.forEach((g, k) => {
      const label = g.userData.label;
      if (!label) return;
      g.getWorldPosition(wp);
      const dist = this.camera.position.distanceTo(wp);
      const f = clamp(dist / 14, 0.62, 1.9);
      const mult = label.userData.mult || 1;
      const target = label.userData.baseScale.clone().multiplyScalar(f * mult);
      label.scale.lerp(target, 0.18);
      // the physical station sign carries the name once you are standing there
      const here = this.view.mode === 'station' && k === this.view.station;
      const fade = here ? 0 : clamp((dist - 8) / 4, 0, 1);
      label.material.opacity = (label.userData.opacity ?? 1) * fade;
    });

    this.updateCamera(dt);
    this.renderer.render(this.scene, this.camera);
  }
}

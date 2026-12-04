/* KOVAC MESH — live wireframe viewer (index page only)
   One procedural low-poly mech head, built in code with Three.js
   (vendored, MIT). Modes: wire / flat / both. LOD0-2 swap real
   geometry, and the readout counts the actual triangles of the
   geometry on screen. Falls back to the static SVG plate when
   WebGL is unavailable or the user prefers reduced motion. */
import * as THREE from 'three';

const stage = document.getElementById('viewerStage');
const fallback = document.getElementById('viewerFallback');
const roObjects = document.getElementById('roObjects');
const roTris = document.getElementById('roTris');
const roVerts = document.getElementById('roVerts');
const roRot = document.getElementById('roRot');
const roLod = document.getElementById('roLod');
const modeBtns = [...document.querySelectorAll('[data-mode]')];
const lodBtns = [...document.querySelectorAll('[data-lod]')];
const turntableBtn = document.getElementById('turntableBtn');
const resetBtn = document.getElementById('resetBtn');

const ACCENT = 0xff7a1a;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- model construction (shared by live + counting) ---------- */
function buildModel(detail) {
  // detail: 0 = LOD0 full, 1 = LOD1 reduced segments/details, 2 = LOD2 blockout
  const group = new THREE.Group();
  const parts = [];
  const flatMat = new THREE.MeshStandardMaterial({ color: 0x9aa1ab, flatShading: true, roughness: 0.85, metalness: 0.15 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x565d66, flatShading: true, roughness: 0.9, metalness: 0.1 });
  const visorMat = new THREE.MeshStandardMaterial({ color: 0x2a1607, emissive: ACCENT, emissiveIntensity: 0.85, roughness: 0.4 });
  const wireMat = new THREE.LineBasicMaterial({ color: ACCENT });
  const wireDimMat = new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.45 });

  function add(geo, mat, x, y, z, rz = 0) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    if (rz) mesh.rotation.z = rz;
    const lines = new THREE.LineSegments(new THREE.WireframeGeometry(geo), wireMat);
    lines.position.copy(mesh.position);
    lines.rotation.copy(mesh.rotation);
    group.add(mesh); group.add(lines);
    parts.push({ mesh, lines });
    return mesh;
  }
  const cylSeg = detail === 0 ? 10 : detail === 1 ? 8 : 6;
  const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const C = (rt, rb, h, s = cylSeg) => new THREE.CylinderGeometry(rt, rb, h, s);

  add(C(1.18, 1.34, 0.22), darkMat, 0, 0.11, 0);                    // plinth
  add(C(0.96, 0.96, 0.1), flatMat, 0, 0.27, 0);                    // plinth ring
  add(C(0.34, 0.44, 0.36), darkMat, 0, 0.5, 0);                    // neck
  add(B(1.06, 0.42, 1.0), flatMat, 0, 0.84, 0);                    // jaw
  add(B(1.52, 0.96, 1.42), flatMat, 0, 1.52, 0);                   // cranium
  add(B(1.22, 0.72, 0.18), flatMat, 0, 1.44, 0.7);                 // face plate
  add(B(0.96, 0.2, 0.07), visorMat, 0, 1.58, 0.8);                 // visor
  add(B(1.32, 0.14, 0.26), darkMat, 0, 1.82, 0.66);                // brow
  add(B(0.18, 0.52, 0.72), darkMat, -0.8, 1.28, 0);                // cheek L
  add(B(0.18, 0.52, 0.72), darkMat, 0.8, 1.28, 0);                 // cheek R
  add(C(0.3, 0.3, 0.24), flatMat, -0.88, 1.52, 0, Math.PI / 2);    // ear pod L
  add(C(0.3, 0.3, 0.24), flatMat, 0.88, 1.52, 0, Math.PI / 2);     // ear pod R
  if (detail < 2) {
    add(B(1.22, 0.22, 1.12), darkMat, 0, 2.1, 0);                  // crown plate
    add(B(0.92, 0.82, 0.3), darkMat, 0, 1.46, -0.82);              // back pack
    add(C(0.05, 0.05, 0.82, 6), darkMat, -0.56, 2.56, 0);          // antenna mast
  }
  if (detail === 0) {
    add(C(0.17, 0.17, 0.28, 8), darkMat, -0.9, 1.52, 0, Math.PI / 2); // ear cap L
    add(C(0.17, 0.17, 0.28, 8), darkMat, 0.9, 1.52, 0, Math.PI / 2);  // ear cap R
    const tip = new THREE.SphereGeometry(0.095, 8, 6);
    add(tip, visorMat, -0.56, 3.0, 0);                                // antenna tip
    add(B(0.52, 0.12, 0.07), darkMat, 0, 0.8, 0.52);                  // chin vent
    const pipeL = C(0.06, 0.06, 0.52, 6); add(pipeL, darkMat, -0.52, 1.06, -0.78);
    const pipeR = C(0.06, 0.06, 0.52, 6); add(pipeR, darkMat, 0.52, 1.06, -0.78);
  }
  group.position.y = -1.52;
  return { group, parts, wireMat, wireDimMat };
}

function countGeometry(detail) {
  const { group, parts } = buildModel(detail);
  let tris = 0, verts = 0;
  group.traverse(o => {
    if (o.isMesh) {
      const g = o.geometry;
      tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
      verts += g.attributes.position.count;
    }
  });
  return { tris: Math.round(tris), verts, objects: parts.length };
}

const fmt = n => n.toLocaleString('en-GB');
let currentLod = 0;

function showCounts(detail, isStatic) {
  const c = countGeometry(detail);
  roObjects.textContent = c.objects;
  roTris.textContent = fmt(c.tris);
  roVerts.textContent = fmt(c.verts);
  roLod.textContent = 'LOD' + detail + (isStatic ? ' · PLATE' : '');
}

/* ---------- fallback path: reduced motion or no WebGL ---------- */
let renderer = null;
try {
  if (reduced) throw new Error('reduced-motion');
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
} catch (e) {
  renderer = null;
}

if (!renderer) {
  showCounts(0, true);
  roRot.textContent = 'STATIC';
  lodBtns.forEach(b => b.addEventListener('click', () => {
    currentLod = +b.dataset.lod;
    lodBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    showCounts(currentLod, true);
  }));
  modeBtns.forEach(b => b.disabled = true);
  turntableBtn.disabled = true;
  resetBtn.disabled = true;
} else {
  /* ---------- live viewer ---------- */
  fallback.style.display = 'none';
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  stage.insertBefore(renderer.domElement, stage.firstChild);
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-label', 'Interactive 3D wireframe viewer: MK-9 mech head. Drag to orbit the model.');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 4 / 3, 0.1, 100);
  camera.position.set(3.6, 1.7, 4.8);
  camera.lookAt(0, 0.05, 0);

  scene.add(new THREE.HemisphereLight(0xdfe6ee, 0x14161a, 0.95));
  const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(4, 6, 3); scene.add(key);
  const rim = new THREE.DirectionalLight(ACCENT, 0.55); rim.position.set(-5, 3, -4); scene.add(rim);

  let built = buildModel(0);
  scene.add(built.group);
  let mode = 'both';

  function applyMode() {
    built.parts.forEach(p => {
      if (mode === 'wire') { p.mesh.visible = false; p.lines.visible = true; p.lines.material = built.wireMat; }
      else if (mode === 'flat') { p.mesh.visible = true; p.lines.visible = false; }
      else { p.mesh.visible = true; p.lines.visible = true; p.lines.material = built.wireDimMat; }
    });
  }
  applyMode();
  showCounts(0, false);

  modeBtns.forEach(b => b.addEventListener('click', () => {
    mode = b.dataset.mode;
    modeBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    applyMode();
  }));

  lodBtns.forEach(b => b.addEventListener('click', () => {
    currentLod = +b.dataset.lod;
    lodBtns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    scene.remove(built.group);
    built.group.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose());
    });
    built = buildModel(currentLod);
    scene.add(built.group);
    applyMode();
    showCounts(currentLod, false);
  }));

  /* drag to orbit — pointer events, horizontal drags rotate,
     vertical gestures still scroll the page (touch-action: pan-y) */
  let targetY = 0.6, targetX = 0.12, curY = 0.6, curX = 0.12;
  let dragging = false, lastX = 0, lastY = 0, turntable = false;

  canvas.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    targetY += dx * 0.012;
    targetX = THREE.MathUtils.clamp(targetX + dy * 0.007, -0.45, 0.95);
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  turntableBtn.addEventListener('click', () => {
    turntable = !turntable;
    turntableBtn.setAttribute('aria-pressed', String(turntable));
  });
  resetBtn.addEventListener('click', () => { targetY = 0.6; targetX = 0.12; });

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage);
  resize();

  let inView = true;
  new IntersectionObserver(en => { inView = en[0].isIntersecting; }, { threshold: 0.02 }).observe(stage);

  let last = performance.now(), lastDeg = -1;
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!inView || document.hidden) return;
    if (turntable && !dragging) targetY += dt * 0.55;
    curY += (targetY - curY) * 0.16;
    curX += (targetX - curX) * 0.16;
    built.group.rotation.y = curY;
    built.group.rotation.x = curX - 0.12;
    const deg = Math.round(((curY * 180 / Math.PI) % 360 + 360) % 360);
    if (deg !== lastDeg) { roRot.textContent = deg + '°'; lastDeg = deg; }
    renderer.render(scene, camera);
  }
  requestAnimationFrame(loop);
}

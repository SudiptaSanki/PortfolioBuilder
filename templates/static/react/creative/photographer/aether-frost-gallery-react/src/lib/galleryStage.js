// Aether & Frost — scroll-reactive Z-depth 3D gallery stage (Three.js 0.170).
//
// Concept follows Houmahani Kane's Codrops depth gallery (Three.js planes on a -Z
// axis, per-image mood palette driving a GLSL background, scroll velocity as a
// reusable signal). The scene, geometry, shaders, palette, photographs and copy
// here are built specifically for Aether & Frost.
//
//   - 6 photographic planes on a bounded -Z corridor (gap 3.0 world units)
//   - page scroll inside the tall .corridor section glides the camera along -Z,
//     damped with exponential smoothing
//   - scroll velocity tilts + breathes the plates and lifts the shader field
//   - each plate carries a mood pair; the background shader crossfades as the
//     camera passes between focus depths
//   - pointer parallax + scroll drift, raycast hover / tap / click to open a plate
//   - prefers-reduced-motion: one static frame, no loop, no tilt, click still works
//   - WebGL failure: throws so <Corridor/> mounts the CSS/DOM fallback stack

import * as THREE from 'three';

const FOV = 36;
const FOCUS_DIST = 2.7; // camera distance at which a plate is "in focus"
const GAP = 3.0; // world distance between plate z positions
const START_OFFSET = 4.25; // camera distance from plate 0 at scroll progress 0
const END_OFFSET = 2.55; // camera distance from the last plate at scroll progress 1
const VEL_MAX = 9; // world units / second

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

const VERT_BG = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAG_BG = /* glsl */ `
precision highp float;
uniform vec3 uBgColor;
uniform vec3 uBlob1;
uniform vec3 uBlob2;
uniform float uTime;
uniform float uAspect;
uniform float uVelocity;
uniform float uSeed;
varying vec2 vUv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  vec2 p = vec2((vUv.x - 0.5) * uAspect, vUv.y - 0.5);
  vec3 color = uBgColor;

  vec2 c1 = vec2(
    -0.20 * uAspect + sin(uTime * 0.11 + uSeed) * 0.10,
     0.20 + cos(uTime * 0.09 + uSeed * 1.3) * 0.07
  );
  vec2 c2 = vec2(
     0.24 * uAspect + cos(uTime * 0.08 + uSeed * 1.7) * 0.09,
    -0.22 + sin(uTime * 0.10 + uSeed * 0.6) * 0.06
  );

  float b1 = smoothstep(0.62, 0.0, distance(p, c1));
  float b2 = smoothstep(0.72, 0.0, distance(p, c2));
  vec3 s1 = mix(uBlob1, uBgColor, 0.30);
  vec3 s2 = mix(uBlob2, uBgColor, 0.30);
  color = mix(color, s1, b1 * 0.90);
  color = mix(color, s2, b2 * 0.82);

  // Edges sit a touch darker than the centre.
  float edge = smoothstep(0.0, 0.5, 0.5 - length(p * vec2(0.85, 1.0)));
  color *= mix(0.84, 1.03, edge);

  // Fast scroll lifts the whole field slightly.
  color += abs(uVelocity) * 0.045;

  // Static fine grain.
  float g = hash(vUv * vec2(1387.13, 947.91)) - 0.5;
  color += g * 0.014;

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;

function makeShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 30, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.60)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.30)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createGalleryStage(canvas, section, options) {
  const { plates, photos, reduced, onHover, onSelect, onFocus, onReady } = options;

  // ---------- renderer ----------
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance'
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x0c131c, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const host = canvas.parentElement || section;

  // ---------- background scene (clip-space quad + mood shader) ----------
  const bgScene = new THREE.Scene();
  const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mood = plates.map((p) => ({
    bg: new THREE.Color(p.mood.bg),
    b1: new THREE.Color(p.mood.blob1),
    b2: new THREE.Color(p.mood.blob2)
  }));
  const uniforms = {
    uBgColor: { value: mood[0].bg.clone() },
    uBlob1: { value: mood[0].b1.clone() },
    uBlob2: { value: mood[0].b2.clone() },
    uTime: { value: 0 },
    uAspect: { value: 16 / 10 },
    uVelocity: { value: 0 },
    uSeed: { value: 1.73 }
  };
  const bgMaterial = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT_BG,
    fragmentShader: FRAG_BG,
    depthTest: false,
    depthWrite: false
  });
  const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMaterial);
  bgMesh.frustumCulled = false;
  bgScene.add(bgMesh);

  // ---------- gallery scene ----------
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 16 / 10, 0.1, 60);

  const camStartZ = START_OFFSET;
  const camEndZ = -(plates.length - 1) * GAP + END_OFFSET;
  const span = camStartZ - camEndZ;
  const focusZ = plates.map((_, i) => -i * GAP + FOCUS_DIST);
  const progressForFocus = (i) => clamp((camStartZ - focusZ[i]) / span, 0, 1);

  const planeGeo = new THREE.PlaneGeometry(1, 1);
  const edgeGeo = new THREE.EdgesGeometry(planeGeo);
  const shadowTex = makeShadowTexture();

  const chalk = new THREE.Color(0xeef3f7);
  const glacier = new THREE.Color(0x7dd3fc);

  const entries = plates.map((plate, i) => {
    const group = new THREE.Group();
    group.position.set(0, 0, -i * GAP);

    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      color: 0x000000,
      toneMapped: false
    });
    const shadow = new THREE.Mesh(planeGeo, shadowMat);
    shadow.position.z = -0.02;

    const photoMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false
    });
    const photo = new THREE.Mesh(planeGeo, photoMat);
    photo.position.z = 0;

    const borderMat = new THREE.LineBasicMaterial({
      color: chalk.clone(),
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      toneMapped: false
    });
    const border = new THREE.LineSegments(edgeGeo, borderMat);
    border.position.z = 0.002;

    group.add(shadow, photo, border);
    scene.add(group);

    photo.userData.plateIndex = i;
    return {
      plate,
      index: i,
      z: -i * GAP,
      group,
      shadow,
      shadowMat,
      photo,
      photoMat,
      border,
      borderMat,
      w: 1,
      h: 1,
      baseX: 0,
      baseY: 0,
      baseRot: plate.layout.rot,
      opacity: 0,
      hover: 0,
      focused: 0
    };
  });
  const photoMeshes = entries.map((e) => e.photo);

  // ---------- textures (inlined data URIs) ----------
  const loader = new THREE.TextureLoader();
  let loaded = 0;
  let texturesReady = false;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  entries.forEach((entry) => {
    const src = photos[entry.plate.photo]?.src;
    const tex = loader.load(
      src,
      () => {
        loaded += 1;
        canvas.dataset.textures = String(loaded);
        if (loaded === entries.length) {
          texturesReady = true;
          if (reduced) renderStatic();
          maybeReady();
        }
      },
      undefined,
      () => {
        // A failed data URI should never break the loop; count it so ready still fires.
        loaded += 1;
        canvas.dataset.textures = String(loaded);
        if (loaded === entries.length) {
          texturesReady = true;
          if (reduced) renderStatic();
          maybeReady();
        }
      }
    );
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    entry.photoMat.map = tex;
    entry.photoMat.needsUpdate = true;
  });

  // ---------- state ----------
  let viewW = 1;
  let viewH = 1;
  let aspect = 16 / 10;
  let visH = 1;
  let visW = 1;

  let progressTarget = 0;
  let progressCurrent = 0; // 0..1 page corridor progress
  let scrollCur = 0; // distance travelled from camStartZ
  let scrollPrev = 0;
  let velocity = 0; // world units / second (smoothed)
  let drift = 0;
  let pointerTX = 0;
  let pointerTY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let hoveredIndex = -1;
  let focusedIndex = 0;
  let lastFocusId = plates[0].id;
  let introStart = performance.now();
  let time = 0;
  let inView = true;
  let disposed = false;
  let rafId = 0;
  let readyCalled = false;
  let firstFrameDrawn = false;
  let lastHeroFade = -1;

  // ---------- layout / resize ----------
  function applyLayout() {
    viewW = Math.max(1, host.clientWidth || window.innerWidth);
    viewH = Math.max(1, host.clientHeight || window.innerHeight);
    aspect = viewW / viewH;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(viewW, viewH, false);

    const tanHalf = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    visH = 2 * FOCUS_DIST * tanHalf;
    visW = visH * aspect;

    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    uniforms.uAspect.value = aspect;

    const narrow = aspect < 0.85; // phone portrait
    const xScale = narrow ? 0.16 : 1;
    const yScale = narrow ? 0.4 : 1;

    entries.forEach((entry) => {
      const a = entry.plate.aspect;
      let pw;
      let ph;
      if (a >= 1) {
        pw = visW * (narrow ? 0.94 : 0.82);
        ph = pw / a;
        if (ph > visH * 0.86) {
          ph = visH * 0.86;
          pw = ph * a;
        }
      } else {
        ph = Math.min(visH * 0.8, (visW * (narrow ? 0.86 : 0.46)) / a);
        pw = ph * a;
      }
      entry.w = pw;
      entry.h = ph;
      entry.baseX = entry.plate.layout.x * visW * xScale;
      entry.baseY = entry.plate.layout.y * visH * yScale;

      entry.photo.scale.set(pw, ph, 1);
      entry.border.scale.set(pw + 0.01, ph + 0.01, 1);
      entry.shadow.scale.set(pw * 1.18, ph * 1.2, 1);
      entry.shadow.position.set(0.02, -0.05 * ph, -0.02);
    });

    if (reduced) renderStatic();
  }

  // ---------- mood blend ----------
  function computeMood(camZ) {
    const last = plates.length - 1;
    if (camZ >= focusZ[0]) return [0, 0, 0];
    if (camZ <= focusZ[last]) return [last, last, 0];
    for (let i = 0; i < last; i += 1) {
      if (camZ <= focusZ[i] && camZ > focusZ[i + 1]) {
        const raw = (focusZ[i] - camZ) / (focusZ[i] - focusZ[i + 1]);
        return [i, i + 1, smoothstep(0, 1, raw)];
      }
    }
    return [last, last, 0];
  }

  function setMood(camZ) {
    const [i, j, t] = computeMood(camZ);
    uniforms.uBgColor.value.copy(mood[i].bg);
    if (i !== j) uniforms.uBgColor.value.lerp(mood[j].bg, t);
    uniforms.uBlob1.value.copy(mood[i].b1);
    if (i !== j) uniforms.uBlob1.value.lerp(mood[j].b1, t);
    uniforms.uBlob2.value.copy(mood[i].b2);
    if (i !== j) uniforms.uBlob2.value.lerp(mood[j].b2, t);
  }

  // ---------- per-frame plate state ----------
  function updatePlates(camZ, dt, intro) {
    const velN = reduced ? 0 : clamp(velocity / VEL_MAX, -1, 1);
    const breath = Math.abs(velN);
    const ease = dt > 0 ? 1 - Math.exp(-dt * 11) : 1;

    let bestIdx = 0;
    let bestDelta = Infinity;
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const narrow = aspect < 0.85;

    entries.forEach((entry) => {
      const dist = camZ - entry.z;
      const hoverTarget = entry.index === hoveredIndex ? 1 : 0;
      entry.hover = lerp(entry.hover, hoverTarget, ease);

      const focusTarget = 1 - clamp(Math.abs(dist - FOCUS_DIST) / 2.3, 0, 1);
      entry.focused = focusTarget;

      // Opacity: fade in from the near side as the camera passes, dim into the far mood.
      let op = smoothstep(0.92, 1.85, dist);
      op *= 1 - smoothstep(10.5, 19.5, dist) * 0.74;
      op *= intro;
      entry.opacity = op;

      // Z-depth fan: plates further down the corridor sit out toward the left and
      // right edges of their own depth plane and converge into focus as the
      // camera approaches. Plate 0 stays put as the opening frame.
      const halfWAtDist = Math.max(0.01, dist) * tanHalf * aspect;
      const halfHAtDist = Math.max(0.01, dist) * tanHalf;
      const spread = entry.index === 0 ? 0 : smoothstep(FOCUS_DIST + 0.2, FOCUS_DIST + 3.6, dist);
      const side = entry.index === 0 ? 0 : entry.index % 2 === 1 ? -1 : 1;
      const sideFactor = narrow ? (side < 0 ? 0.6 : 0.72) : side < 0 ? 0.68 : 0.84;
      const spreadX = side * sideFactor * halfWAtDist * spread;
      const spreadY = side * 0.06 * halfHAtDist * spread;

      const hoverLift = reduced ? 0 : entry.hover;
      const scaleX = 1 + breath * (reduced ? 0 : 0.018) + hoverLift * 0.024;
      const scaleY = 1 - breath * (reduced ? 0 : 0.006) + hoverLift * 0.024;
      entry.group.scale.set(scaleX, scaleY, 1);

      if (!reduced) {
        entry.group.rotation.x = pointerY * 0.028 + velN * 0.055;
        entry.group.rotation.y = -pointerX * 0.034 - velN * 0.04;
        entry.group.rotation.z = entry.baseRot + pointerX * 0.006;
      } else {
        entry.group.rotation.set(0, 0, entry.baseRot);
      }

      const depthParallax = 0.028 + entry.index * 0.0035;
      const px = reduced ? 0 : pointerX * depthParallax;
      const py = reduced ? 0 : pointerY * depthParallax * 0.7 + drift * 0.1;
      entry.group.position.x = entry.baseX + spreadX + px;
      entry.group.position.y = entry.baseY + spreadY + py;
      entry.group.position.z = entry.z;

      entry.photoMat.opacity = op;
      entry.photoMat.color.setScalar(clamp(0.66 + 0.34 * focusTarget + hoverLift * 0.1, 0.6, 1));

      entry.shadowMat.opacity = 0.5 * op;
      entry.shadow.scale.set(entry.w * 1.18 * scaleX, entry.h * 1.2 * scaleY, 1);

      const borderOp = op * (0.2 + 0.18 * focusTarget + 0.55 * hoverLift);
      entry.borderMat.opacity = clamp(borderOp, 0, 1);
      entry.borderMat.color.copy(chalk).lerp(glacier, clamp(entry.hover, 0, 1));

      if (dist > 0.5) {
        const d = Math.abs(dist - FOCUS_DIST);
        if (d < bestDelta) {
          bestDelta = d;
          bestIdx = entry.index;
        }
      }
    });

    if (bestIdx !== focusedIndex) {
      focusedIndex = bestIdx;
      const id = plates[focusedIndex].id;
      if (id !== lastFocusId) {
        lastFocusId = id;
        if (onFocus) onFocus(id, focusedIndex);
      }
    }
  }

  function renderFrame(dt, intro) {
    renderer.autoClear = true;
    renderer.render(bgScene, bgCamera);
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(scene, camera);
  }

  function draw(dt, intro) {
    const camZ = camStartZ - scrollCur;
    camera.position.set(0, 0, camZ);
    camera.lookAt(0, 0, camZ - 10);
    setMood(camZ);
    uniforms.uTime.value = time;
    uniforms.uVelocity.value = reduced ? 0 : Math.abs(clamp(velocity / VEL_MAX, -1, 1));
    updatePlates(camZ, dt, intro);
    renderFrame(dt, intro);
    firstFrameDrawn = true;
    maybeReady();
  }

  function maybeReady() {
    if (readyCalled || !firstFrameDrawn || !texturesReady) return;
    readyCalled = true;
    canvas.dataset.ready = '1';
    if (onReady) onReady();
  }

  // Static single frame for prefers-reduced-motion (camera at corridor start).
  function renderStatic() {
    if (disposed) return;
    scrollCur = 0;
    velocity = 0;
    drift = 0;
    pointerX = 0;
    pointerY = 0;
    time = 0;
    draw(0, 1);
  }

  // ---------- scroll ----------
  function readProgress() {
    const rect = section.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    return clamp(-rect.top / total, 0, 1);
  }

  function onScroll() {
    if (reduced) return;
    progressTarget = readProgress();
  }

  // ---------- pointer ----------
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let downX = 0;
  let downY = 0;
  let downT = 0;
  let downOnPlate = -1;
  let pointerActive = false;

  function hitTest(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return -1;
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(photoMeshes, false);
    for (let i = 0; i < hits.length; i += 1) {
      const idx = hits[i].object.userData.plateIndex;
      const entry = entries[idx];
      if (entry && entry.opacity > 0.32) return idx;
    }
    return -1;
  }

  function setHover(idx) {
    if (idx === hoveredIndex) return;
    hoveredIndex = idx;
    canvas.style.cursor = idx >= 0 ? 'pointer' : 'default';
    if (onHover) onHover(idx >= 0 ? plates[idx].id : null, idx);
  }

  function onWindowPointerMove(e) {
    if (reduced || e.pointerType === 'touch') return;
    pointerTX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerTY = -((e.clientY / window.innerHeight) * 2 - 1);
    pointerActive = true;
  }

  function onCanvasPointerMove(e) {
    if (e.pointerType === 'touch') return;
    const idx = hitTest(e.clientX, e.clientY);
    setHover(idx);
  }

  function onCanvasPointerLeave() {
    setHover(-1);
  }

  function onCanvasPointerDown(e) {
    downX = e.clientX;
    downY = e.clientY;
    downT = performance.now();
    downOnPlate = hitTest(e.clientX, e.clientY);
  }

  function onCanvasPointerUp(e) {
    const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
    const elapsed = performance.now() - downT;
    if (moved > 10 || elapsed > 700) return;
    const idx = hitTest(e.clientX, e.clientY);
    const hit = idx >= 0 ? idx : downOnPlate;
    if (hit >= 0 && entries[hit].opacity > 0.32 && onSelect) {
      onSelect(plates[hit].id, hit);
    }
  }

  // ---------- resize observer ----------
  const resizeObserver = new ResizeObserver(() => {
    applyLayout();
  });
  if (host) resizeObserver.observe(host);
  window.addEventListener('resize', applyLayout, { passive: true });

  // pause the loop when the corridor is off screen
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (list) => {
        inView = list[0] ? list[0].isIntersecting : true;
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(section);
  }

  // ---------- boot ----------
  applyLayout();

  // initial progress (reload mid-corridor)
  progressTarget = reduced ? 0 : readProgress();
  progressCurrent = progressTarget;
  scrollCur = progressTarget * span;
  scrollPrev = scrollCur;

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
  canvas.addEventListener('pointermove', onCanvasPointerMove, { passive: true });
  canvas.addEventListener('pointerleave', onCanvasPointerLeave, { passive: true });
  canvas.addEventListener('pointerdown', onCanvasPointerDown, { passive: true });
  canvas.addEventListener('pointerup', onCanvasPointerUp, { passive: true });

  let lastT = performance.now();

  function loop(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(loop);
    const dt = Math.min(0.2, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    if (!inView) {
      lastT = now;
      return;
    }
    time += dt;

    // smooth scroll targeting
    const k = 1 - Math.exp(-dt * 4.8);
    progressCurrent = lerp(progressCurrent, progressTarget, k);
    scrollCur = progressCurrent * span;

    // velocity: world units / second, smoothed + clamped
    const rawVel = (scrollCur - scrollPrev) / dt;
    scrollPrev = scrollCur;
    velocity = lerp(velocity, clamp(rawVel, -VEL_MAX, VEL_MAX), 1 - Math.exp(-dt * 5.5));
    if (Math.abs(velocity) < 0.02) velocity = 0;

    // drift follows the gesture direction lazily
    const driftTarget = clamp(velocity / VEL_MAX, -1, 1);
    drift = lerp(drift, driftTarget, 1 - Math.exp(-dt * 4.2));

    // pointer smoothing
    pointerX = lerp(pointerX, pointerTX, 1 - Math.exp(-dt * 5));
    pointerY = lerp(pointerY, pointerTY, 1 - Math.exp(-dt * 5));

    const elapsed = (now - introStart) / 1000;
    const intro = clamp(elapsed / 0.9, 0, 1);
    const introEase = intro * intro * (3 - 2 * intro);

    // The display title and scroll cue belong to the opening view only: fade them
    // out as the camera leaves plate 0 so the focused photographs sit clean.
    const heroFade = 1 - smoothstep(0.015, 0.058, progressCurrent);
    if (Math.abs(heroFade - lastHeroFade) > 0.004) {
      lastHeroFade = heroFade;
      section.style.setProperty('--hero-fade', heroFade.toFixed(3));
    }

    draw(dt, introEase);
  }

  if (reduced) {
    // one static frame after layout; textures may still be loading, so settle the
    // UVs by drawing immediately with the mood background and redraw on load.
    renderStatic();
    // pointer hover still works in reduced mode (no tilt)
    let reducedPointerFrame = 0;
    const scheduleStatic = () => {
      if (reducedPointerFrame) return;
      reducedPointerFrame = requestAnimationFrame(() => {
        reducedPointerFrame = 0;
        renderStatic();
      });
    };
    canvas.addEventListener('pointermove', scheduleStatic, { passive: true });
  } else {
    rafId = requestAnimationFrame(loop);
  }

  // ---------- public API ----------
  return {
    step(dir) {
      if (reduced) return;
      const next = clamp(focusedIndex + dir, 0, plates.length - 1);
      const p = progressForFocus(next);
      const rect = section.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const y = top + p * Math.max(1, rect.height - window.innerHeight);
      window.scrollTo({ top: y, behavior: 'smooth' });
    },
    getFocusedId() {
      return plates[focusedIndex]?.id || null;
    },
    getFocusedIndex() {
      return focusedIndex;
    },
    getState() {
      return {
        camZ: camStartZ - scrollCur,
        progress: progressCurrent,
        velocity,
        focused: focusedIndex,
        hovered: hoveredIndex
      };
    },
    dispose() {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('resize', applyLayout);
      canvas.removeEventListener('pointermove', onCanvasPointerMove);
      canvas.removeEventListener('pointerleave', onCanvasPointerLeave);
      canvas.removeEventListener('pointerdown', onCanvasPointerDown);
      canvas.removeEventListener('pointerup', onCanvasPointerUp);
      resizeObserver.disconnect();
      if (io) io.disconnect();
      entries.forEach((entry) => {
        entry.photoMat.map?.dispose();
        entry.photoMat.dispose();
        entry.borderMat.dispose();
        entry.shadowMat.dispose();
      });
      shadowTex.dispose();
      planeGeo.dispose();
      edgeGeo.dispose();
      bgMaterial.dispose();
      renderer.dispose();
    }
  };
}

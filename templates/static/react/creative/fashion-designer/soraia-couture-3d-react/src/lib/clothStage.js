import * as THREE from 'three';

/**
 * Soraia Atelier — live GLSL cloth & drape sidewalk.
 * createClothStage(canvas, host, opts) renders a full-bleed couture drape mesh
 * with a custom iridescent silk/knit shader. Visitors can drag or hover to
 * ripple the cloth and tune textile swatch, wind and drape tension in real time.
 */
export function createClothStage(canvas, host, opts = {}) {
  const reduced = !!opts.reduced;
  const onFirstFrame = opts.onFirstFrame || (() => {});
  const state = {
    swatch: opts.swatch || 'copper',
    wind: typeof opts.wind === 'number' ? opts.wind : 42,
    tension: typeof opts.tension === 'number' ? opts.tension : 55
  };
  const SWATCHES = opts.swatches || {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    canvas.dataset.webgl = '0';
    if (opts.onUnsupported) opts.onUnsupported(err);
    return null;
  }

  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(DPR);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  canvas.dataset.webgl = '1';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
  camera.position.set(0, 0, 5.72);
  camera.lookAt(0, 0, 0);

  const segX = window.innerWidth <= 640 ? 88 : 128;
  const segY = window.innerWidth <= 640 ? 58 : 84;
  const geometry = new THREE.PlaneGeometry(1, 1, segX, segY);

  const first = SWATCHES[state.swatch] || Object.values(SWATCHES)[0] || {};
  const col = (hex, fallback) => new THREE.Color(hex || fallback);
  const cur = {
    a: col(first.colorA, '#000000'),
    b: col(first.colorB, '#F97316'),
    c: col(first.colorC, '#FDE68A'),
    d: col(first.colorD, '#FB7185'),
    irid: first.irid ?? 0.8,
    sheen: first.sheen ?? 1.0
  };
  const target = {
    a: cur.a.clone(),
    b: cur.b.clone(),
    c: cur.c.clone(),
    d: cur.d.clone(),
    irid: cur.irid,
    sheen: cur.sheen
  };

  const ripples = [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)];
  let rippleIdx = 0;
  let rippleCount = 0;

  const uniforms = {
    uTime: { value: 0 },
    uWind: { value: state.wind / 100 },
    uTension: { value: state.tension / 100 },
    uWidth: { value: 5.9 },
    uHeight: { value: 3.6 },
    uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    uPointerAmt: { value: 0 },
    uRipples: { value: ripples },
    uColorA: { value: cur.a },
    uColorB: { value: cur.b },
    uColorC: { value: cur.c },
    uColorD: { value: cur.d },
    uIrid: { value: cur.irid },
    uSheen: { value: cur.sheen },
    uWeave: { value: first.weave ?? 0 }
  };

  const vertexShader = /* glsl */ `
    precision highp float;
    uniform float uTime;
    uniform float uWind;
    uniform float uTension;
    uniform float uWidth;
    uniform float uHeight;
    uniform float uPointerAmt;
    uniform vec2 uPointer;
    uniform vec4 uRipples[4];
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorld;
    varying float vFold;

    vec3 clothPoint(vec2 q) {
      float u = q.x;
      float v = q.y;
      float hang = 1.0 - v;
      float t = uTime;
      float x = (u - 0.5) * uWidth;
      float y = (v - 0.5) * uHeight;
      float z = 0.0;

      // Gathered pleats that relax when tension drops, swinging slightly as they fall
      float foldFreq = mix(52.0, 22.0, uTension);
      float foldAmp = mix(0.36, 0.09, uTension);
      float pleatPhase = u * foldFreq + v * 3.4 + sin(v * 3.6 + t * 0.34) * 0.55;
      float pleat = sin(pleatPhase) * foldAmp
        + sin(pleatPhase * 1.93 + 1.7 + v * 1.9) * foldAmp * 0.36
        + sin(pleatPhase * 3.3 + v * 5.0 + t * 0.55) * foldAmp * 0.11;
      z += pleat * (0.10 + 0.90 * hang);
      y += sin(u * foldFreq + 0.6) * 0.025;

      // Wind billow, hem flutter & lift
      float wv = sin(u * 16.0 - t * 1.7 + v * 3.1) * 0.52
        + sin(u * 26.5 + t * 1.15 - v * 4.4) * 0.28;
      z += uWind * wv * (0.12 + 0.40 * hang);
      y += uWind * (sin(u * 9.0 + t * 1.25) * 0.06 + 0.05) * hang * hang;
      y += sin(u * foldFreq * 0.9 + t * 1.15) * 0.05 * hang * hang;
      x += uWind * sin(v * 3.4 + t * 0.8 + u * 5.2) * 0.10 * hang;

      // Diagonal drape bias so the light sweeps across the panel
      z += sin((u * 0.55 + v * 0.85) * 9.0 + 0.8) * 0.055 * (0.25 + 0.75 * hang);

      // Hover light touch
      vec2 d = (q - uPointer) * vec2(uWidth / max(uHeight, 0.001), 1.0);
      z += exp(-dot(d, d) * 6.0) * uPointerAmt * 0.30;

      // Drag ripple impulses
      for (int i = 0; i < 4; i++) {
        vec4 r = uRipples[i];
        if (r.w > 0.001) {
          float dist = length(q - r.xy);
          float front = r.z * 0.42;
          float ring = sin((dist - front) * 24.0);
          float env = exp(-dist * 4.4) * exp(-r.z * 1.65) * smoothstep(0.0, 0.07, r.z);
          z += ring * env * r.w * 0.34;
        }
      }
      return vec3(x, y, z);
    }

    void main() {
      vec2 q = uv;
      vec3 p = clothPoint(q);
      float e = 0.008;
      vec3 px = clothPoint(q + vec2(e, 0.0)) - clothPoint(q - vec2(e, 0.0));
      vec3 py = clothPoint(q + vec2(0.0, e)) - clothPoint(q - vec2(0.0, e));
      vec3 n = normalize(cross(px, py));
      vec4 wp = modelMatrix * vec4(p, 1.0);
      vUv = q;
      vNormal = normalize(mat3(modelMatrix) * n);
      vWorld = wp.xyz;
      vFold = p.z;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `;

  const fragmentShader = /* glsl */ `
    precision highp float;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform vec3 uColorC;
    uniform vec3 uColorD;
    uniform float uIrid;
    uniform float uSheen;
    uniform float uWeave;
    uniform float uTime;
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vWorld;
    varying float vFold;

    void main() {
      vec3 N = normalize(vNormal);
      vec3 V = normalize(cameraPosition - vWorld);
      vec3 L1 = normalize(vec3(-0.66, 0.52, 0.54));
      vec3 L2 = normalize(vec3(0.88, 0.22, 0.34));
      float key = max(dot(N, L1), 0.0);
      float fill = max(dot(N, L2), 0.0);
      float diff = key * 1.0 + fill * 0.16;
      float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.2);
      vec3 H1 = normalize(L1 + V);
      vec3 H2 = normalize(L2 + V);
      float spec = pow(max(dot(N, H1), 0.0), 72.0) * 1.85
        + pow(max(dot(N, H2), 0.0), 34.0) * 0.55;

      // Micro weave / knit / jacquard pattern with derivative anti-moire
      float fw = max(fwidth(vUv.x * 480.0), 0.0001);
      float fade = smoothstep(1.9, 0.30, fw);
      float weave = 0.0;
      if (uWeave < 0.5) {
        float tw = sin(vUv.x * 520.0 + vUv.y * 340.0);
        weave = tw * 0.040 * fade;
      } else if (uWeave < 1.5) {
        float rib = sin(vUv.x * 330.0 + sin(vUv.y * 60.0) * 2.2);
        float chev = sin(vUv.y * 220.0 + vUv.x * 30.0);
        weave = (rib * 0.075 + chev * 0.035) * fade;
      } else {
        float dia = sin(vUv.x * 46.0) * sin(vUv.y * 36.0);
        float micro = sin((vUv.x + vUv.y) * 480.0);
        weave = (smoothstep(0.35, 0.9, dia) * 0.105 + micro * 0.032) * fade;
      }

      float phase = fres * 2.4 + N.x * 1.35 + N.y * 0.75 + vUv.y * 0.9 + uTime * 0.03;
      vec3 iridCol = 0.5 + 0.5 * cos(phase * 3.14159 + vec3(0.0, 2.0, 4.1));
      vec3 sheenCol = mix(uColorC, uColorD, 0.5 + 0.5 * sin(phase * 1.6));

      // Occlusion in creases: grazing normals and deep folds fall to shadow
      float ao = smoothstep(0.12, 0.96, N.z);
      float depthShade = smoothstep(-0.36, 0.34, vFold);
      float shade = (0.30 + 0.70 * ao) * (0.42 + 0.58 * depthShade);

      vec3 base = mix(uColorA, uColorB, smoothstep(0.08, 0.88, diff));
      base *= (1.0 + weave * 2.6);
      vec3 col = base * shade;
      col += mix(uColorA, uColorB, 0.22) * 0.12;
      col += sheenCol * (spec * 1.25 + fres * uSheen * 0.16);
      col += mix(uColorC, iridCol, 0.45) * uIrid * fres * 0.09;
      col += sheenCol * max(weave, 0.0) * (0.18 + 0.82 * fres) * spec * 3.2;

      float glint = pow(max(0.0, sin(vUv.x * 310.0 + uTime * 0.5) * sin(vUv.y * 280.0)), 20.0);
      col += uColorC * glint * spec * 0.9 * uIrid;

      float alpha = smoothstep(0.0, 0.014, vUv.x) * smoothstep(1.0, 0.986, vUv.x) * smoothstep(0.0, 0.022, vUv.y);
      gl_FragColor = vec4(col, alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `;

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);

  let frames = 0;
  let raf = 0;
  let disposed = false;
  let firstFrameFired = false;
  let active = opts.active !== false;
  let last = performance.now();
  let elapsed = 0;
  const pointerTarget = new THREE.Vector2(0.5, 0.5);
  const pointerCurrent = new THREE.Vector2(0.5, 0.5);
  let pointerAmtTarget = 0;
  let pointerAmt = 0;
  let dragging = false;
  let lastDragT = 0;
  let lastDragX = 0;
  let lastDragY = 0;
  let draggingLocked = false;

  canvas.dataset.frames = '0';
  canvas.dataset.swatch = state.swatch;
  canvas.dataset.wind = String(state.wind);
  canvas.dataset.tension = String(state.tension);
  canvas.dataset.ripples = '0';

  function resize() {
    const w = Math.max(1, host.clientWidth || window.innerWidth);
    const h = Math.max(1, host.clientHeight || window.innerHeight);
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    const visH = 3.55;
    const dist = (visH / 2) / Math.tan((camera.fov * Math.PI) / 360);
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0, 0);
    const visW = visH * aspect;

    if (aspect >= 1.15) {
      // Desktop / landscape: couture panel hangs on the right with a visible hem
      uniforms.uWidth.value = Math.min(5.6, Math.max(4.1, visW * 0.72));
      uniforms.uHeight.value = 3.05;
      mesh.position.set(visW * 0.145, 0.02, 0);
      mesh.rotation.set(0, -0.1, -0.055);
    } else {
      // Portrait / mobile: cloth fills the frame, hem still lands above the fold
      uniforms.uWidth.value = Math.max(2.5, visW * 1.55);
      uniforms.uHeight.value = 3.0;
      mesh.position.set(0, 0.05, 0);
      mesh.rotation.set(0, -0.05, -0.02);
    }
  }

  function applySwatch(id, instant = false) {
    const s = SWATCHES[id];
    if (!s) return;
    state.swatch = id;
    canvas.dataset.swatch = id;
    target.a.set(s.colorA);
    target.b.set(s.colorB);
    target.c.set(s.colorC);
    target.d.set(s.colorD);
    target.irid = s.irid;
    target.sheen = s.sheen;
    uniforms.uWeave.value = s.weave ?? 0;
    if (instant || reduced) {
      cur.a.copy(target.a);
      cur.b.copy(target.b);
      cur.c.copy(target.c);
      cur.d.copy(target.d);
      cur.irid = target.irid;
      cur.sheen = target.sheen;
      uniforms.uIrid.value = cur.irid;
      uniforms.uSheen.value = cur.sheen;
      requestRender();
    }
  }

  function setWind(v) {
    state.wind = Math.max(0, Math.min(100, Number(v)));
    uniforms.uWind.value = state.wind / 100;
    canvas.dataset.wind = String(Math.round(state.wind));
    if (reduced) requestRender();
  }

  function setTension(v) {
    state.tension = Math.max(0, Math.min(100, Number(v)));
    uniforms.uTension.value = state.tension / 100;
    canvas.dataset.tension = String(Math.round(state.tension));
    if (reduced) requestRender();
  }

  function spawnRipple(u, v, amp = 1.0) {
    const r = ripples[rippleIdx % ripples.length];
    rippleIdx += 1;
    rippleCount += 1;
    r.set(Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)), 0.0, Math.max(0.4, Math.min(1.7, amp)));
    canvas.dataset.ripples = String(rippleCount);
    if (reduced) requestRender();
  }

  function reset() {
    state.wind = 42;
    state.tension = 55;
    uniforms.uWind.value = state.wind / 100;
    uniforms.uTension.value = state.tension / 100;
    canvas.dataset.wind = String(state.wind);
    canvas.dataset.tension = String(state.tension);
    for (const r of ripples) r.set(0, 0, 0, 0);
    rippleIdx = 0;
    rippleCount = 0;
    canvas.dataset.ripples = '0';
    applySwatch(opts.swatch || 'copper', true);
    if (reduced) requestRender();
  }

  function toUv(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      u: (e.clientX - rect.left) / Math.max(1, rect.width),
      v: 1 - (e.clientY - rect.top) / Math.max(1, rect.height)
    };
  }

  function onPointerMove(e) {
    if (disposed) return;
    const { u, v } = toUv(e);
    pointerTarget.set(Math.max(0, Math.min(1, u)), Math.max(0, Math.min(1, v)));
    pointerAmtTarget = 1;
    if (dragging && !draggingLocked) {
      const now = performance.now();
      const dx = u - lastDragX;
      const dy = v - lastDragY;
      const dist = Math.hypot(dx, dy);
      if (now - lastDragT > 55 && dist > 0.018) {
        spawnRipple(u, v, 0.75 + Math.min(1.0, dist * 9));
        lastDragT = now;
        lastDragX = u;
        lastDragY = v;
      }
    }
    if (reduced) requestRender();
  }

  function onPointerDown(e) {
    if (e.target && e.target.closest && e.target.closest('button, a, input, label, select, textarea, .cloth-deck')) {
      draggingLocked = true;
      return;
    }
    draggingLocked = false;
    dragging = true;
    const { u, v } = toUv(e);
    lastDragT = performance.now();
    lastDragX = u;
    lastDragY = v;
    pointerTarget.set(u, v);
    pointerAmtTarget = 1;
    spawnRipple(u, v, 1.05);
  }

  function onPointerUp() {
    dragging = false;
    draggingLocked = false;
  }

  function onPointerLeave() {
    pointerAmtTarget = 0;
    dragging = false;
    draggingLocked = false;
  }

  host.addEventListener('pointermove', onPointerMove, { passive: true });
  host.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });
  host.addEventListener('pointerleave', onPointerLeave, { passive: true });
  window.addEventListener('resize', resize);

  let ro = null;
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(() => {
      resize();
      if (reduced) requestRender();
    });
    ro.observe(host);
  }

  resize();

  function renderFrame(now) {
    if (disposed) return;
    const rawDt = Math.min(0.5, Math.max(0, (now - last) / 1000));
    const dt = Math.min(0.05, rawDt);
    last = now;
    if (!reduced) elapsed += dt;
    uniforms.uTime.value = reduced ? 1.35 : elapsed;

    // ease swatch colors in wall-clock time (so slow GPUs still settle in ~0.4s)
    const k = reduced ? 1 : Math.min(1, rawDt * 7.5);
    cur.a.lerp(target.a, k);
    cur.b.lerp(target.b, k);
    cur.c.lerp(target.c, k);
    cur.d.lerp(target.d, k);
    cur.irid += (target.irid - cur.irid) * k;
    cur.sheen += (target.sheen - cur.sheen) * k;
    uniforms.uColorA.value.copy(cur.a);
    uniforms.uColorB.value.copy(cur.b);
    uniforms.uColorC.value.copy(cur.c);
    uniforms.uColorD.value.copy(cur.d);
    uniforms.uIrid.value = cur.irid;
    uniforms.uSheen.value = cur.sheen;

    const pk = reduced ? 1 : Math.min(1, rawDt * 9);
    pointerCurrent.lerp(pointerTarget, pk);
    pointerAmt += (pointerAmtTarget - pointerAmt) * Math.min(1, rawDt * 7 || 1);
    uniforms.uPointer.value.copy(pointerCurrent);
    uniforms.uPointerAmt.value = reduced ? 0 : pointerAmt;

    for (let i = 0; i < ripples.length; i++) {
      const r = ripples[i];
      if (r.w > 0.001) {
        r.z += dt;
        if (r.z > 2.6) r.set(0, 0, 0, 0);
      }
    }

    renderer.render(scene, camera);
    frames += 1;
    canvas.dataset.frames = String(frames);
    if (!firstFrameFired) {
      firstFrameFired = true;
      onFirstFrame();
    }
  }

  function loop(now) {
    if (disposed || !active) {
      raf = 0;
      return;
    }
    renderFrame(now);
    raf = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (disposed || reduced || !active || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }

  function setActive(on) {
    active = !!on;
    if (active) startLoop();
    else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function requestRender() {
    if (disposed) return;
    if (reduced) {
      renderFrame(performance.now());
      return;
    }
    if (active && !raf) startLoop();
  }

  if (reduced) {
    // single static composition; re-renders only on control / pointer changes
    renderFrame(performance.now());
  } else {
    // Always warm up shaders with one frame; hold the loop while the preloader is up
    renderFrame(performance.now());
    if (active) startLoop();
  }

  return {
    setSwatch: applySwatch,
    setWind,
    setTension,
    reset,
    spawnRipple,
    requestRender,
    setActive,
    resize,
    getState: () => ({ ...state, frames, ripples: rippleCount }),
    destroy() {
      disposed = true;
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      host.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', resize);
      if (ro) ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    }
  };
}

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/* Full-bleed LED Phosphor Pixel Wall & Block Equalizer (Three.js + GLSL).
   Original shader written for Voltaic Sound Lab after the Scrolltide Shader
   families "Solid > Block Equalizer" and "Pixel > LED Wall".

   The beat phase is computed from wall-clock time (phase = base + dt * bpm / 60)
   so the pulse rate matches 96 / 120 / 128 BPM exactly even when the frame rate
   drops. Under prefers-reduced-motion the shader renders one static frame and the
   animation loop never starts. If WebGL is unavailable (or ?no-webgl is set) a CSS
   LED grid fallback is shown instead. */

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;

  uniform vec2 uRes;
  uniform float uBeat;
  uniform float uBpm;
  uniform vec2 uPointer;
  uniform float uReduced;

  varying vec2 vUv;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  float hash21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // Block equalizer column height (0..1), driven by beat phase (in beats).
  float colHeight(float col, float beat, float cols) {
    float x = (col + 0.5) / max(cols, 1.0);
    float n1 = hash11(col * 7.31 + 3.17);
    float n2 = hash11(col * 2.73 + 17.91);
    float n3 = hash11(col * 5.17 + 41.3);
    float frac = fract(beat);
    float kick = exp(-frac * 4.6);
    float wave = 0.5 + 0.5 * sin(x * 19.0 - beat * 1.7 + n2 * 3.2);
    float band = 0.5 + 0.5 * sin(x * 7.2 + n1 * 2.1 + beat * 0.34);
    float shape = 0.28 + 0.38 * pow(band, 1.5) + 0.22 * wave * (0.55 + 0.45 * n3);
    float h = shape + (0.10 + 0.16 * n1) * kick + 0.035 * sin(beat + col * 0.87);
    return clamp(h, 0.10, 0.95);
  }

  void main() {
    vec2 res = max(uRes, vec2(1.0));
    vec2 uv = gl_FragCoord.xy / res;
    vec2 centered = (uv - 0.5) * vec2(res.x / res.y, 1.0);

    float px = clamp(res.x / 44.0, 12.0, 40.0);
    vec2 pointerShift = uPointer * vec2(0.55, 0.32) * px * (1.0 - uReduced);
    vec2 p = gl_FragCoord.xy + pointerShift;
    vec2 cellPos = p / px;
    vec2 grid = floor(cellPos);
    vec2 f = fract(cellPos);

    float cols = res.x / px;
    float rows = res.y / px;
    float col = grid.x;
    float row = grid.y;
    float cellY = (row + 0.5) / rows;

    float beat = uBeat;
    float frac = fract(beat);
    float kick = exp(-frac * 4.8);
    float kickSoft = exp(-frac * 2.1);

    float h = colHeight(col, beat, cols);

    vec3 coral = vec3(1.0, 0.180, 0.388);        // #FF2E63
    vec3 cyan = vec3(0.031, 0.851, 0.839);       // #08D9D6
    vec3 chalk = vec3(0.961, 0.957, 0.941);      // #F5F4F0
    vec3 ink = vec3(0.035, 0.035, 0.071);        // #090912
    vec3 stage = vec3(0.071, 0.071, 0.133);      // #121222

    // Column colour: sweeping cyan / coral fields with a soft magenta bias in the middle.
    float hueMix = 0.5 + 0.5 * sin(col * 0.42 + beat * 0.22 + sin(col * 0.17 + 0.8) * 1.6);
    float coralPick = smoothstep(0.34, 0.66, hueMix);
    vec3 barColor = mix(cyan, coral, coralPick);

    // Rounded LED block mask inside each cell.
    vec2 d = abs(f - 0.5) - vec2(0.385);
    float sd = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - 0.055;
    float mask = 1.0 - smoothstep(0.0, 0.03, sd);

    float lit = step(cellY, h);
    float cap = step(h, cellY) * step(cellY, h + 1.05 / rows);
    cap *= 0.55 + 0.45 * hash11(col * 4.7 + floor(beat * 2.0));

    // Sparse LED sparks above the bars, pulsing with the kick.
    float sparkSeed = hash21(grid + vec2(floor(beat * 0.25) * 3.1, 7.0));
    float spark = step(0.9955, sparkSeed) * step(h + 1.0 / rows, cellY) * (0.35 + 0.65 * kickSoft);

    float topness = smoothstep(max(h - 0.17, 0.0), h + 0.02, cellY);
    vec3 litCol = barColor * (0.70 + 0.40 * kick) * (0.70 + 0.50 * topness);
    litCol = mix(litCol, chalk, topness * 0.34 * (0.4 + 0.6 * kick));
    vec3 capCol = mix(chalk, barColor, 0.22) * (0.86 + 0.34 * kick);
    vec3 cellCol = litCol * lit + capCol * cap + chalk * spark * 0.62;

    // Soft analytic halo from nearby columns (3 taps keeps software renderers fast).
    float glow = 0.0;
    for (int k = -1; k <= 1; k++) {
      float cc = clamp(col + float(k), 0.0, cols - 1.0);
      float ch = colHeight(cc, beat, cols);
      float dx = abs(float(k));
      float dyCells = max(0.0, (cellY - ch) * rows);
      float g = exp(-dyCells * dyCells / 12.0) * exp(-dx * dx / 1.55);
      float w = (k == 0) ? 1.0 : 0.72;
      glow += g * w * (0.55 + 0.45 * hash11(cc * 5.3 + 2.0));
    }
    vec3 glowCol = barColor * glow * (0.16 + 0.13 * kick);

    // Deep indigo wall, slightly lifted toward the stage surface near the top.
    float vign = smoothstep(1.30, 0.25, length(centered));
    vec3 bg = mix(ink * 0.82, stage * 0.95, uv.y * 0.55 + 0.14);
    bg += glowCol * 0.52;
    bg += mix(coral, cyan, 0.5) * 0.025 * kick * vign;

    vec3 unlit = stage * 0.56 + vec3(0.010, 0.010, 0.022);
    vec3 colOut = bg * 0.78 + glowCol * 0.42;
    vec3 block = mix(unlit, cellCol, max(lit, max(cap, spark)));
    vec3 finalCol = mix(colOut, block, mask);

    finalCol += barColor * glow * 0.10 * (0.5 + 0.5 * kick);
    finalCol += (hash21(gl_FragCoord.xy + floor(beat * 3.0)) - 0.5) * 0.022;
    finalCol *= mix(0.68, 1.0, vign);
    finalCol *= 1.0 + 0.055 * kick;

    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

const FIXED_BEAT = 0.22;

export default function LedPixelStage({ bpm, reduced, apiRef }) {
  const hostRef = useRef(null);
  const materialRef = useRef(null);
  const [failed, setFailed] = useState(false);

  const liveRef = useRef({
    bpm,
    reduced,
    onReady: false,
    failed: false
  });
  liveRef.current.bpm = bpm;
  liveRef.current.reduced = reduced;

  // Wall-clock tempo clock shared by the render loop and the BPM change effect.
  const tempoRef = useRef({
    bpm,
    base: FIXED_BEAT,
    start: typeof performance !== 'undefined' ? performance.now() : 0
  });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const forceFallback =
      typeof window !== 'undefined' &&
      (new URLSearchParams(window.location.search).has('no-webgl') ||
        /[?&]no-webgl=1/.test(window.location.search));

    let renderer = null;
    let geometry = null;
    let material = null;
    let mesh = null;
    let rafId = 0;
    let disposed = false;
    let resizeObserver = null;

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const stats = { frames: 0 };

    tempoRef.current = {
      bpm: liveRef.current.bpm,
      base: FIXED_BEAT,
      start: performance.now()
    };

    const phaseAt = (now) => {
      if (liveRef.current.reduced) return FIXED_BEAT;
      const t = tempoRef.current;
      const elapsed = Math.max(0, now - t.start) / 1000;
      return t.base + (elapsed * t.bpm) / 60;
    };

    const exposeApi = () => {
      if (!apiRef) return;
      apiRef.current = {
        getDebug() {
          const now = performance.now();
          return {
            webgl: !!renderer,
            failed: liveRef.current.failed,
            frames: stats.frames,
            phase: Number(phaseAt(now).toFixed(4)),
            bpm: liveRef.current.bpm,
            pulseHz: Number((liveRef.current.bpm / 60).toFixed(4)),
            uniformBpm: materialRef.current ? materialRef.current.uniforms.uBpm.value : liveRef.current.bpm,
            reduced: liveRef.current.reduced
          };
        },
        sample() {
          const now = performance.now();
          return {
            bpm: liveRef.current.bpm,
            pulseHz: Number((liveRef.current.bpm / 60).toFixed(4)),
            phase: Number(phaseAt(now).toFixed(4)),
            frames: stats.frames,
            time: Math.round(now)
          };
        }
      };
    };

    const fail = () => {
      if (disposed) return;
      liveRef.current.failed = true;
      liveRef.current.onReady = false;
      setFailed(true);
      exposeApi();
    };

    try {
      if (forceFallback) throw new Error('forced fallback');

      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x090912, 1);
      const canvas = renderer.domElement;
      canvas.className = 'led-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      host.appendChild(canvas);

      canvas.addEventListener(
        'webglcontextlost',
        (event) => {
          event.preventDefault();
          fail();
        },
        false
      );

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      geometry = new THREE.PlaneGeometry(2, 2);
      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uRes: { value: new THREE.Vector2(1, 1) },
          uBeat: { value: FIXED_BEAT },
          uBpm: { value: liveRef.current.bpm },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uReduced: { value: liveRef.current.reduced ? 1 : 0 }
        }
      });
      materialRef.current = material;
      mesh = new THREE.Mesh(geometry, material);
      mesh.frustumCulled = false;
      scene.add(mesh);

      const resize = () => {
        if (!renderer || disposed) return;
        const w = Math.max(1, window.innerWidth || 1);
        const h = Math.max(1, window.innerHeight || 1);
        // Cap the drawing buffer at ~1120 px wide: the LED grid keeps the same
        // column count (px = res.x / 44) while software renderers and laptops
        // stay smooth.
        const dprCap = Math.min(window.devicePixelRatio || 1, 1.5);
        const ratio = Math.max(0.25, Math.min(dprCap, 1120 / w));
        renderer.setPixelRatio(ratio);
        renderer.setSize(w, h, false);
        const buf = renderer.getDrawingBufferSize(new THREE.Vector2());
        material.uniforms.uRes.value.set(buf.x, buf.y);
        if (liveRef.current.reduced) {
          material.uniforms.uBeat.value = FIXED_BEAT;
          renderer.render(scene, camera);
          stats.frames += 1;
        }
      };

      const onPointerMove = (event) => {
        if (liveRef.current.reduced) return;
        pointerTarget.x = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
        pointerTarget.y = 1 - (event.clientY / Math.max(1, window.innerHeight)) * 2;
      };
      const onPointerLeave = () => {
        pointerTarget.x = 0;
        pointerTarget.y = 0;
      };

      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave);

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(document.documentElement);
      }

      liveRef.current.onReady = true;
      exposeApi();

      if (liveRef.current.reduced) {
        // One static frame; no animation loop at all.
        material.uniforms.uBeat.value = FIXED_BEAT;
        renderer.render(scene, camera);
        stats.frames += 1;
      } else {
        let last = performance.now();
        const loop = (now) => {
          if (disposed || !renderer) return;
          rafId = requestAnimationFrame(loop);
          const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
          last = now;
          const k = 1 - Math.exp(-dt * 5.5);
          pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * k;
          pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * k;

          // The LED wall sits behind the hero: once the hero has scrolled away
          // the veil hides it, so skip the draw call and hand the main thread to
          // the rest of the page. Phase is wall-clock based, so returning to the
          // top resumes at the exact tempo beat.
          if ((window.scrollY || window.pageYOffset || 0) > (window.innerHeight || 1) * 1.05) return;

          const phase = phaseAt(now);
          const u = material.uniforms;
          u.uBeat.value = phase;
          u.uBpm.value = liveRef.current.bpm;
          u.uPointer.value.set(pointerCurrent.x, pointerCurrent.y);
          u.uReduced.value = 0;
          renderer.render(scene, camera);
          stats.frames += 1;
        };
        rafId = requestAnimationFrame(loop);
      }

      host.__voltaicCleanup = () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        if (resizeObserver) resizeObserver.disconnect();
      };
    } catch (err) {
      fail();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (host && host.__voltaicCleanup) {
        host.__voltaicCleanup();
        host.__voltaicCleanup = null;
      }
      materialRef.current = null;
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (renderer) {
        try {
          renderer.dispose();
          renderer.forceContextLoss();
        } catch (e) {
          /* noop */
        }
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
      if (apiRef) apiRef.current = null;
    };
  }, [apiRef, reduced]);

  // Tempo changes re-base the beat phase at the exact click moment, so the pulse
  // rate switches immediately without a visual phase jump.
  useEffect(() => {
    const now = performance.now();
    const t = tempoRef.current;
    if (!liveRef.current.reduced) {
      const elapsed = Math.max(0, now - t.start) / 1000;
      t.base = t.base + (elapsed * t.bpm) / 60;
      t.start = now;
    }
    t.bpm = bpm;
    liveRef.current.bpm = bpm;
    if (materialRef.current) materialRef.current.uniforms.uBpm.value = bpm;
  }, [bpm]);

  return (
    <div className={`led-stage ${failed ? 'is-fallback' : ''}`} ref={hostRef} aria-hidden="true">
      {failed ? <div className="led-fallback" aria-hidden="true" /> : null}
    </div>
  );
}

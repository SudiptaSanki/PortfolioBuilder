'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Refractive Glass Bars & Cathedral Light
// A single full-screen fragment shader: seven tall glass bars stand across the
// viewport and bend a field of cathedral window light. Each bar acts as a
// simple plano-convex lens (horizontal normal from a sine profile) and samples
// the light field at three slightly shifted positions so red, green and blue
// separate along the bevels like a real prism. Frosted rims and a soft halo
// sit on top. No textures, no post-processing, no external assets.

const VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform vec2 uResolution;

const vec3 DEEP = vec3(0.027, 0.067, 0.059);
const vec3 EMERALD = vec3(0.176, 0.831, 0.749);
const vec3 CHAMPAGNE = vec3(0.886, 0.780, 0.557);
const vec3 ICE = vec3(0.949, 0.965, 0.957);

// A field of tall window light: three diagonal shafts, vertical mullion
// shading, soft caustic ripples and a slow sweep across the glass.
float cathedral(vec2 q, float t) {
  float s = q.x * 0.78 + q.y * 0.62;
  float beam1 = smoothstep(0.20, 0.0, abs(s - 0.34 - 0.03 * sin(t * 0.23)));
  float beam2 = smoothstep(0.12, 0.0, abs(s - 0.08 - 0.02 * sin(t * 0.17 + 1.3)));
  float beam3 = smoothstep(0.07, 0.0, abs(s + 0.16 - 0.03 * sin(t * 0.11 + 2.4)));
  float mull = 0.62 + 0.38 * cos(q.x * 27.0 + sin(t * 0.12) * 0.7);
  float caust1 = pow(0.5 + 0.5 * sin(q.x * 19.0 + q.y * 11.0 + t * 0.42 + sin(q.y * 7.0 - t * 0.17) * 1.6), 6.0);
  float caust2 = pow(0.5 + 0.5 * sin(q.x * 31.0 - q.y * 15.0 - t * 0.31), 9.0);
  float sweep = pow(0.5 + 0.5 * sin((q.x * 0.85 + q.y * 0.55) * 3.1 - t * 0.21), 7.0);
  return beam1 * 0.85 + beam2 * 0.55 + beam3 * 0.45
    + mull * (0.20 + 0.14 * q.y)
    + caust1 * 0.38 + caust2 * 0.22 + sweep * 0.26;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  float t = uTime;

  // Find which bar (if any) covers this pixel. Seven bars, evenly spaced with
  // gentle per-bar width and drift variation.
  float bestD = 10.0;
  float bestDx = 0.0;
  float bestHw = 0.0;
  float bestI = 0.0;
  float glowDist = 10.0;

  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float c = 0.085 + fi * 0.138 + 0.006 * sin(t * 0.16 + fi * 1.9);
    float hw = (0.030 + 0.026 * (0.5 + 0.5 * sin(fi * 1.9 + 0.8))) * (1.0 + 0.04 * sin(t * 0.22 + fi * 1.3));
    float dx = (uv.x - c) / hw;
    float ad = abs(dx);
    if (ad < 1.0) {
      bestDx = dx;
      bestD = ad;
      bestHw = hw;
      bestI = fi;
    }
    glowDist = min(glowDist, abs(uv.x - c) - hw);
  }

  vec2 q = vec2(uv.x * aspect, uv.y);
  float base = cathedral(q, t);

  float tintMix = smoothstep(0.25, 0.85, 0.5 + 0.5 * sin(q.y * 3.4 + q.x * 1.6 + t * 0.10));
  vec3 tint = mix(EMERALD, CHAMPAGNE, tintMix * 0.62);
  tint = mix(tint, ICE, 0.18 + 0.22 * smoothstep(0.5, 1.0, uv.y));

  // Deep ground and a low ambient wash of window light behind the bars.
  vec3 col = DEEP * (0.82 + 0.42 * uv.y);
  col += vec3(0.012, 0.050, 0.045) * smoothstep(0.25, 1.0, uv.y) * smoothstep(0.15, 0.9, uv.x + 0.3 * uv.y);
  col += tint * base * 0.26 * (0.55 + 0.45 * uv.y);

  if (bestD < 1.0) {
    float dx = clamp(bestDx, -1.0, 1.0);
    float nx = sin(dx * 1.5707963);
    float edge = smoothstep(0.68, 1.0, abs(dx));

    // Lens refraction: curve the sample sideways, stronger toward the bevel.
    float shift = (-nx * 0.95 - sign(dx) * edge * 0.45) * bestHw;
    float disp = 0.0035 + 0.0075 * edge;
    vec2 ruv = vec2(uv.x + shift, uv.y);

    float fr = cathedral(vec2(ruv.x + disp, ruv.y) * vec2(aspect, 1.0), t);
    float fg = cathedral(vec2(ruv.x, ruv.y) * vec2(aspect, 1.0), t);
    float fb = cathedral(vec2(ruv.x - disp, ruv.y) * vec2(aspect, 1.0), t);
    vec3 light = tint * vec3(fr, fg, fb);

    // Body of the glass: deep emerald with a cylindrical bulge and light from above.
    vec3 glass = mix(DEEP * 0.85, vec3(0.045, 0.135, 0.120), 0.42 + 0.30 * uv.y);
    glass += vec3(0.018, 0.060, 0.055) * (0.6 - 0.6 * dx * dx);
    glass += light * (0.58 + 0.28 * uv.y) * 0.95;

    // Frosted rim picks up emerald or champagne depending on the bar and angle.
    float rim = smoothstep(0.80, 1.0, abs(dx));
    vec3 rimCol = mix(EMERALD, CHAMPAGNE, smoothstep(-0.35, 0.55, sin(dx * 2.1 + bestI * 1.4 + t * 0.13)));
    glass += rimCol * rim * (0.42 + 0.30 * fg);

    // A crisp inner edge line and a cool top highlight.
    float line = smoothstep(0.955, 0.992, abs(dx));
    glass += ICE * line * 0.55;
    glass += vec3(0.035, 0.090, 0.080) * smoothstep(0.72, 1.0, uv.y) * (0.5 + 0.5 * nx);

    col = glass;
  } else {
    // Soft halo just outside the bars.
    float halo = exp(-max(glowDist, 0.0) * 65.0);
    vec3 haloCol = mix(EMERALD, CHAMPAGNE, 0.35 + 0.25 * sin(uv.y * 3.0 + t * 0.12));
    col += haloCol * halo * 0.13;
  }

  // Soft rolloff keeps bright caustics below pure white so ivory type stays
  // comfortably above 7:1 over the scrim, then a fine grain stops banding.
  col = max(col, vec3(0.0));
  col = col / (1.0 + 0.55 * col);
  col = min(col, vec3(0.8));
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (grain - 0.5) * 0.012;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const STATIC_TIME = 14.0;
const TIME_SPEED = 0.55;

export default function HeroShader() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const hero = canvas.closest('.hero');

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: false,
      });
    } catch (err) {
      if (hero) hero.classList.add('is-fallback');
      canvas.style.display = 'none';
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTime: { value: STATIC_TIME },
        uResolution: { value: new THREE.Vector2(1, 1) },
      },
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const camera = new THREE.Camera();
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mq.matches;
    let raf = 0;
    let running = false;
    let visible = true;
    let startedAt = performance.now();

    const draw = (time) => {
      material.uniforms.uTime.value = time;
      renderer.render(scene, camera);
    };

    const resize = () => {
      const w = Math.max(1, canvas.clientWidth || window.innerWidth);
      const h = Math.max(1, canvas.clientHeight || window.innerHeight);
      let pr = Math.min(window.devicePixelRatio || 1, 2);
      pr *= w < 700 ? 0.9 : 0.75;
      renderer.setPixelRatio(Math.max(1, pr));
      renderer.setSize(w, h, false);
      material.uniforms.uResolution.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
      if (reduced) draw(STATIC_TIME);
    };

    const loop = () => {
      if (!running) return;
      const time = STATIC_TIME + ((performance.now() - startedAt) / 1000) * TIME_SPEED;
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const sync = () => {
      const shouldRun = !reduced && visible && !document.hidden;
      if (shouldRun) start();
      else {
        stop();
        if (reduced) draw(STATIC_TIME);
      }
    };

    const onMotionChange = () => {
      reduced = mq.matches;
      if (!reduced) startedAt = performance.now();
      sync();
      resize();
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        sync();
      },
      { threshold: 0.01 }
    );

    const onVisibility = () => sync();
    const onContextLost = (event) => {
      event.preventDefault();
      if (hero) hero.classList.add('is-fallback');
      canvas.style.display = 'none';
      stop();
    };

    resize();
    draw(STATIC_TIME);

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    io.observe(canvas);
    mq.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('webglcontextlost', onContextLost);

    sync();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      mq.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="hero-canvas-wrap" aria-hidden="true">
      <div className="hero-fallback" />
      <canvas ref={canvasRef} className="hero-canvas" />
    </div>
  );
}

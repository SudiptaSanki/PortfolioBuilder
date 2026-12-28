import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { STAGE, HERO_SPEC } from '../data/site.js';
import { clamp, lerp, smoothstep, segment } from '../lib/math.js';

const debug = (patch) => {
  if (typeof window === 'undefined') return;
  window.__pilar = Object.assign(window.__pilar || {}, patch);
};

function makeEnvMap(renderer) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const sky = ctx.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, '#07111f');
  sky.addColorStop(0.42, '#213953');
  sky.addColorStop(0.62, '#516f8c');
  sky.addColorStop(0.7, '#b27043');
  sky.addColorStop(0.82, '#1a2431');
  sky.addColorStop(1, '#080b10');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 256);

  // Warm crane-amber key on the right, cyan fill on the left, with a cool softbox overhead.
  const warm = ctx.createRadialGradient(390, 130, 4, 390, 130, 110);
  warm.addColorStop(0, 'rgba(255,216,174,0.98)');
  warm.addColorStop(0.45, 'rgba(249,152,80,0.36)');
  warm.addColorStop(1, 'rgba(249,115,22,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, 512, 256);

  const cool = ctx.createRadialGradient(95, 112, 4, 95, 112, 100);
  cool.addColorStop(0, 'rgba(131,220,255,0.92)');
  cool.addColorStop(0.45, 'rgba(56,189,248,0.36)');
  cool.addColorStop(1, 'rgba(56,189,248,0)');
  ctx.fillStyle = cool;
  ctx.fillRect(0, 0, 512, 256);

  const top = ctx.createLinearGradient(0, 0, 512, 80);
  top.addColorStop(0, 'rgba(230,242,255,0)');
  top.addColorStop(0.5, 'rgba(230,242,255,0.9)');
  top.addColorStop(1, 'rgba(230,242,255,0)');
  ctx.fillStyle = top;
  ctx.fillRect(110, 0, 290, 64);

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromEquirectangular(tex).texture;
  tex.dispose();
  pmrem.dispose();
  return env;
}

function makeBeamGeometry() {
  // HEB 220 section normalized: width 0.58 × height 1.00, flange 0.16, web half-width 0.082,
  // extruded 0.36× its height so it reads as a real steel section when it turns under the hook.
  const sh = new THREE.Shape();
  const hw = 0.25;
  const hh = 0.5;
  const tf = 0.16;
  const tw = 0.072;
  sh.moveTo(-hw, hh);
  sh.lineTo(hw, hh);
  sh.lineTo(hw, hh - tf);
  sh.lineTo(tw, hh - tf);
  sh.lineTo(tw, -hh + tf);
  sh.lineTo(hw, -hh + tf);
  sh.lineTo(hw, -hh);
  sh.lineTo(-hw, -hh);
  sh.lineTo(-hw, -hh + tf);
  sh.lineTo(-tw, -hh + tf);
  sh.lineTo(-tw, hh - tf);
  sh.lineTo(-hw, hh - tf);
  sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, {
    depth: 0.3,
    steps: 1,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 2
  });
  geo.translate(0, 0, -0.15);
  geo.computeVertexNormals();
  return geo;
}

function setCylinderBetween(mesh, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dz = b.z - a.z;
  const len = Math.hypot(dx, dy, dz) || 0.0001;
  mesh.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  mesh.scale.set(1, len, 1);
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
}

export default function HeroScene({ p, reduced }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const slotRef = useRef(null);
  const pRef = useRef(p);
  const reducedRef = useRef(reduced);
  const activeRef = useRef(true);
  const [webglOk, setWebglOk] = useState(true);

  pRef.current = p;
  reducedRef.current = reduced;

  useEffect(() => {
    const container = rootRef.current;
    const canvas = canvasRef.current;
    const slot = slotRef.current;
    if (!container || !canvas || !slot) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      setWebglOk(false);
      debug({ heroWebgl: false });
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 1, 4000);
    const CAM_DIST = 600;
    camera.position.set(0, 0, CAM_DIST);
    camera.lookAt(0, 0, 0);

    scene.environment = makeEnvMap(renderer);

    const hemi = new THREE.HemisphereLight(0xa9d9ff, 0x111923, 1.0);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffe0c4, 1.25);
    key.position.set(220, 90, 380);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x73dcff, 2.7);
    rim.position.set(-260, 120, 220);
    scene.add(rim);
    const coolTop = new THREE.DirectionalLight(0xeaf4ff, 2.3);
    coolTop.position.set(40, 320, 220);
    scene.add(coolTop);

    // ---- The PILAR I: a real extruded HEB 220 steel section --------------------
    const beamGroup = new THREE.Group();
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xa9c2dc,
      metalness: 0.56,
      roughness: 0.34,
      envMapIntensity: 0.85,
      emissive: 0x0c1c2e,
      emissiveIntensity: 0.35
    });
    const beamMesh = new THREE.Mesh(makeBeamGeometry(), steelMat);
    beamGroup.add(beamMesh);

    // Amber weld-seam light running up the web — visible when the beam turns under the crane.
    const seamMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 1.1,
      metalness: 0.2,
      roughness: 0.5
    });
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.57, 0.012), seamMat);
    seam.position.set(0, 0, 0.17);
    beamGroup.add(seam);
    const seamBack = seam.clone();
    seamBack.position.z = -0.17;
    beamGroup.add(seamBack);
    scene.add(beamGroup);

    // ---- 3D crane: cable, block, hook, slings --------------------------------
    const anchor = new THREE.Group();
    scene.add(anchor);
    const cranePivot = new THREE.Group();
    anchor.add(cranePivot);

    const cableMat = new THREE.MeshStandardMaterial({
      color: 0xc8d2df,
      metalness: 0.85,
      roughness: 0.35,
      envMapIntensity: 1.0
    });
    const cableGeo = new THREE.CylinderGeometry(1, 1, 1, 8);
    const cable = new THREE.Mesh(cableGeo, cableMat);
    cable.position.set(0, -0.5, 0);
    // unit height cylinder; scale.y drives the physical cable length
    cranePivot.add(cable);

    const hookGroup = new THREE.Group();
    cranePivot.add(hookGroup);

    const amberPaint = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      metalness: 0.45,
      roughness: 0.42,
      emissive: 0x4a1c04,
      emissiveIntensity: 0.55
    });
    const darkSteel = new THREE.MeshStandardMaterial({
      color: 0x25303d,
      metalness: 0.82,
      roughness: 0.36
    });
    const hookBlock = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.2, 0.24), amberPaint);
    hookBlock.position.y = -0.12;
    hookGroup.add(hookBlock);
    // sheave wheels on the block
    const sheaveGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.3, 16);
    sheaveGeo.rotateZ(Math.PI / 2);
    const sheave = new THREE.Mesh(sheaveGeo, darkSteel);
    sheave.position.y = -0.035;
    hookGroup.add(sheave);
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 10), darkSteel);
    shank.position.y = -0.29;
    hookGroup.add(shank);
    const hookGeo = new THREE.TorusGeometry(0.115, 0.038, 10, 24, Math.PI * 1.42);
    const hook = new THREE.Mesh(hookGeo, steelMat);
    hook.position.set(0.03, -0.4, 0);
    hook.rotation.z = Math.PI * 0.95;
    hookGroup.add(hook);
    // amber safety beacon on the hook block
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xffc787,
      emissive: 0xf97316,
      emissiveIntensity: 2.4,
      metalness: 0.1,
      roughness: 0.4
    });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 10), beaconMat);
    beacon.position.set(0, 0.005, 0.13);
    hookGroup.add(beacon);
    const hookLight = new THREE.PointLight(0xff8a3d, 28, 420, 2);
    hookLight.position.set(0, -0.1, 26);
    hookGroup.add(hookLight);

    // Two sling cables linking the hook block to the beam flanges.
    const slingMat = new THREE.MeshStandardMaterial({
      color: 0xe3b079,
      metalness: 0.65,
      roughness: 0.42,
      emissive: 0x2a1404,
      emissiveIntensity: 0.3
    });
    const slingL = new THREE.Mesh(cableGeo, slingMat);
    const slingR = new THREE.Mesh(cableGeo, slingMat);
    scene.add(slingL, slingR);

    // ---- Blueprint dimension anchors (subtle dust) ---------------------------
    const dustGeo = new THREE.BufferGeometry();
    const dustCount = 90;
    const dustPos = new Float32Array(dustCount * 3);
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < dustCount; i += 1) {
      dustPos[i * 3] = (rand() - 0.5) * 620;
      dustPos[i * 3 + 1] = (rand() - 0.5) * 420;
      dustPos[i * 3 + 2] = -80 - rand() * 160;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x9dc8e8,
      size: 1.7,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      sizeAttenuation: true
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // ---- Layout metrics: map the DOM slot into camera world space ------------
    const metrics = {
      w: 1,
      h: 1,
      wpp: 1,
      viewH: 360,
      slotRect: null,
      baseX: 0,
      baseY: 0,
      beamH: 24,
      anchorX: 0,
      anchorY: 200,
      shortCable: 40,
      longCable: 300,
      liftTravel: 180,
      hookTopPx: 0
    };

    const measure = () => {
      const cr = container.getBoundingClientRect();
      const sr = slot.getBoundingClientRect();
      const w = Math.max(1, cr.width);
      const h = Math.max(1, cr.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const viewH = 2 * CAM_DIST * Math.tan((camera.fov * Math.PI) / 360);
      const wpp = viewH / h;
      const cx = sr.left + sr.width / 2 - cr.left;
      const cy = sr.top + sr.height / 2 - cr.top;
      metrics.w = w;
      metrics.h = h;
      metrics.wpp = wpp;
      metrics.viewH = viewH;
      metrics.slotRect = { cx, cy, w: sr.width, h: sr.height };
      metrics.baseX = (cx - w / 2) * wpp;
      metrics.baseY = (h / 2 - cy) * wpp;
      metrics.beamH = Math.max(sr.height, 20) * wpp;

      const u = metrics.beamH;
      metrics.anchorX = metrics.baseX;
      metrics.anchorY = viewH / 2 + 0.12 * viewH; // safely above the viewport top
      metrics.hookBlockScale = u * 0.92;
      metrics.shortCable = Math.max(0.055 * viewH, 18 * wpp);
      metrics.hookAttach = 0.34 * u;
      metrics.slingLen = 0.3 * u;
      metrics.longCable =
        metrics.anchorY - (metrics.baseY + u / 2 + metrics.slingLen + metrics.hookAttach);
      metrics.liftTravel = Math.min(0.27 * viewH, Math.max(0.08 * viewH, metrics.longCable - metrics.shortCable - 0.08 * viewH));

      anchor.position.set(metrics.anchorX, metrics.anchorY, 0);
      // scale the hook group to the wordmark beam size
      hookGroup.scale.setScalar(u);
      cable.scale.set(Math.max(0.55 * wpp, 0.8), 1, Math.max(0.55 * wpp, 0.8));
      slingL.scale.set(Math.max(0.4 * wpp, 0.65), 1, Math.max(0.4 * wpp, 0.65));
      slingR.scale.set(Math.max(0.4 * wpp, 0.65), 1, Math.max(0.4 * wpp, 0.65));
      debug({ heroSlot: { x: cx, y: cy, w: sr.width, h: sr.height } });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    ro.observe(slot);
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measure();
      }).catch(() => {});
    }

    const tmpA = new THREE.Vector3();
    const tmpB = new THREE.Vector3();
    const clock = new THREE.Clock();
    let raf = 0;
    let disposed = false;

    const render = () => {
      if (disposed) return;
      raf = requestAnimationFrame(render);
      const pp = pRef.current;
      activeRef.current = pp <= STAGE.heroEnd + 0.035;
      if (!activeRef.current) return;

      const t = clock.getElapsedTime();
      const red = reducedRef.current;
      const heroRaw = clamp(pp / STAGE.heroEnd, 0, 1);

      const drop = smoothstep(0, 0.42, heroRaw);
      const lift = smoothstep(0.42, 1, heroRaw);

      // Scroll-driven crane hook drop: cableLength = lerp(short, long, p)
      const dropCable = lerp(metrics.shortCable, metrics.longCable, drop);
      const liftCable = metrics.longCable - metrics.liftTravel;
      const cableLength = lerp(dropCable, liftCable, lift);

      const swing = red ? 0 : Math.sin(t * 2) * 0.03; // subtle pendulum hook swing
      cranePivot.rotation.z = swing;

      cable.scale.y = cableLength;
      cable.position.y = -cableLength / 2;
      hookGroup.position.y = -cableLength;

      // Hook attach point after the pivot's pendulum rotation.
      const attachLocalY = -metrics.hookAttach;
      const sx = -attachLocalY * Math.sin(swing);
      const sy = attachLocalY * Math.cos(swing);
      const attachX = metrics.anchorX + sx;
      const attachY = metrics.anchorY + sy;

      // Beam rides the hook once attached; before that it sits exactly in the wordmark slot.
      const beamW = metrics.beamH * 0.5;
      const rideX = attachX;
      const rideY = attachY - metrics.slingLen - metrics.beamH / 2;
      const beamX = lerp(metrics.baseX, rideX, lift);
      const beamY = lerp(metrics.baseY, rideY, lift);

      beamGroup.position.set(beamX, beamY, 0);
      beamGroup.scale.setScalar(metrics.beamH);
      beamGroup.rotation.y = lift * -0.62 + (red ? 0 : Math.sin(t * 1.3) * 0.02 * lift);
      beamGroup.rotation.x = lift * 0.16;
      beamGroup.rotation.z = lift * 0.07 + swing * lift * 1.15;

      // Sling cables: from the hook's attach point to both top flange corners.
      const topY = beamY + metrics.beamH / 2 + 0.04 * metrics.beamH;
      const halfSpan = Math.max(beamW * 0.32, 0.1 * metrics.beamH);
      const showSlings = drop > 0.55 || lift > 0.01;
      slingL.visible = showSlings;
      slingR.visible = showSlings;
      if (showSlings) {
        tmpA.set(attachX, attachY, 0);
        tmpB.set(beamX - halfSpan, topY, 0.08);
        setCylinderBetween(slingL, tmpA, tmpB);
        tmpB.set(beamX + halfSpan, topY, 0.08);
        setCylinderBetween(slingR, tmpA, tmpB);
        const slingAlpha = clamp((drop - 0.55) / 0.35 + lift, 0, 1);
        slingMat.opacity = slingAlpha;
        slingMat.transparent = slingAlpha < 0.999;
      }

      if (!red) {
        dust.rotation.y = t * 0.018;
        dust.position.y = Math.sin(t * 0.4) * 2.5;
      }

      renderer.render(scene, camera);

      debug({
        heroWebgl: true,
        heroP: Number(heroRaw.toFixed(4)),
        heroLift: Number(lift.toFixed(4)),
        heroDrop: Number(drop.toFixed(4)),
        cableLength: Number(cableLength.toFixed(2)),
        cableShort: Number(metrics.shortCable.toFixed(2)),
        cableLong: Number(metrics.longCable.toFixed(2)),
        swing: Number(swing.toFixed(5)),
        beamX: Number(beamX.toFixed(2)),
        beamY: Number(beamY.toFixed(2)),
        beamBaseX: Number(metrics.baseX.toFixed(2)),
        beamBaseY: Number(metrics.baseY.toFixed(2)),
        beamLifted: lift > 0.2
      });
    };

    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m && m.dispose && m.dispose());
        }
      });
      if (scene.environment) scene.environment.dispose();
      renderer.dispose();
    };
  }, []);

  const heroRaw = clamp(p / STAGE.heroEnd, 0, 1);
  const fade = smoothstep(STAGE.heroFadeStart, STAGE.heroEnd, p);
  const heroOpacity = 1 - fade;
  const heroShift = -34 * fade;
  const exitHero = fade;
  const lifted = smoothstep(0.42, 1, heroRaw);
  const eyebrowOpacity = 1 - smoothstep(0.2, 0.44, heroRaw);
  const heroGone = p >= STAGE.heroEnd - 0.002;

  return (
    <section
      ref={rootRef}
      class="hero-scene"
      data-scene="hero"
      aria-label="PILAR — the lift"
      style={{
        opacity: heroOpacity,
        transform: `translate3d(0, ${heroShift}px, 0)`,
        pointerEvents: p < STAGE.heroFadeStart ? 'auto' : 'none',
        visibility: heroGone ? 'hidden' : 'visible'
      }}
    >
      <div class="hero-atmosphere" aria-hidden="true">
        <div class="hero-grid" />
        <div class="hero-glow hero-glow-a" />
        <div class="hero-glow hero-glow-b" />
        <div class="hero-vignette" />
        <svg class="hero-blueprint" viewBox="0 0 320 300" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="1">
            <path d="M95 34h130M95 264h130" />
            <path d="M122 34v44M198 34v44M122 220v44M198 220v44" />
            <path d="M122 78v142M198 78v142" />
            <path d="M160 34v230" stroke-dasharray="4 7" opacity=".5" />
            <path d="M95 18v16M225 18v16M95 149h130" stroke-dasharray="3 6" opacity=".5" />
            <path d="M267 34v230M255 34h24M255 264h24" opacity=".7" />
          </g>
          <g fill="currentColor" font-family="IBM Plex Mono, monospace" font-size="9" letter-spacing="1.5">
            <text x="12" y="30">h = 220 mm</text>
            <text x="12" y="294">b = 220 mm</text>
            <text x="242" y="150" transform="rotate(90 242 150)">tf 16 · tw 9.5</text>
            <text x="95" y="318">HEB 220 — S355 · 11.9 t</text>
          </g>
        </svg>
      </div>

      <div class="hero-content">
        <p class="hero-eyebrow" style={{ opacity: eyebrowOpacity }}>
          <span>STRUCTURAL ENGINEERING</span>
          <i aria-hidden="true" />
          <span>STEEL · CONCRETE · CIVIL</span>
        </p>

        <h1 class="hero-wordmark" aria-label="PILAR">
          <span aria-hidden="true">P</span>
          <span
            class={`beam-slot ${webglOk ? '' : 'beam-slot--fallback'}`}
            ref={slotRef}
            aria-hidden="true"
          />
          <span aria-hidden="true">L</span>
          <span aria-hidden="true">A</span>
          <span aria-hidden="true">R</span>
        </h1>

        <p class="hero-line">WE LIFT CITIES.</p>
        <p class="hero-sub">
          A structural engineering studio for steel frames, concrete cores and civil works that
          have to hold for generations.
        </p>

        <div class="hero-cue" aria-hidden="true">
          <span class="hero-cue-icon">
            <i />
          </span>
          <span>Scroll to lift</span>
        </div>
      </div>

      <canvas ref={canvasRef} class="hero-canvas" aria-hidden="true" />

      <div class="hero-spec-tag" style={{ opacity: 0.35 + lifted * 0.65 }}>
        <span class="spec-tag-dot" />
        <span>{HERO_SPEC.section}</span>
        <b>{HERO_SPEC.grade}</b>
        <span>{HERO_SPEC.mass}</span>
      </div>

      <div class="hero-bottom" style={{ opacity: 1 - exitHero * 1.5 }}>
        <div class="hero-bottom-cell">
          <span>SECTION</span>
          <b>HEB 220 · S355</b>
        </div>
        <div class="hero-bottom-cell">
          <span>SCOPE</span>
          <b>STEEL · CONCRETE · CIVIL</b>
        </div>
        <div class="hero-bottom-cell">
          <span>PROGRAMME</span>
          <b>640 DAYS · 9 STOREYS</b>
        </div>
        <div class="hero-bottom-cell hero-bottom-cell--hint">
          <span>3D MECHANISM 01</span>
          <b>REAL HEB 220 LOGO BEAM</b>
        </div>
      </div>
    </section>
  );
}

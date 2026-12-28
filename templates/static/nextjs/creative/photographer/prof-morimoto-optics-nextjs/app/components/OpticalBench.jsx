'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useBench } from './BenchProvider.jsx';
import usePrefersReducedMotion from './usePrefersReducedMotion.js';
import {
  PRISM,
  MIRRORS,
  ARC,
  BEAM_Y,
  LASER_APERTURE,
  PRISM_HALF_SPAN,
  DEG,
  traceScene,
  wavelengthToRgb,
  getWavelength,
} from '../lib/opticsMath.js';

/* ------------------------------------------------------------------ texture helpers (2D canvas) */

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function mulberry32(a) {
  return function rnd() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeBenchTexture(THREE) {
  const W = 1024;
  const H = 616;
  const c = makeCanvas(W, H);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#0c1729');
  g.addColorStop(0.5, '#0a1424');
  g.addColorStop(1, '#070e1a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rnd = mulberry32(41);
  // brushed metal streaks
  for (let i = 0; i < 260; i += 1) {
    ctx.strokeStyle = `rgba(190,220,245,${0.012 + rnd() * 0.03})`;
    ctx.lineWidth = 1;
    const y = rnd() * H;
    ctx.beginPath();
    ctx.moveTo(rnd() * 200, y);
    ctx.lineTo(W - rnd() * 200, y + (rnd() - 0.5) * 1.5);
    ctx.stroke();
  }
  // M6 breadboard hole grid
  const pitch = 32;
  for (let y = 28; y < H - 20; y += pitch) {
    for (let x = 28; x < W - 16; x += pitch) {
      ctx.beginPath();
      ctx.arc(x, y, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(150,190,220,0.13)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = '#03070e';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, 4.2, Math.PI * 1.05, Math.PI * 1.55);
      ctx.strokeStyle = 'rgba(170,215,240,0.28)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  // vernier scale along the front edge
  ctx.strokeStyle = 'rgba(125,211,252,0.5)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 120; i += 1) {
    const x = 40 + (i / 120) * (W - 80);
    const len = i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6;
    ctx.beginPath();
    ctx.moveTo(x, H - 12);
    ctx.lineTo(x, H - 12 - len);
    ctx.stroke();
  }
  // corner registration marks
  ctx.strokeStyle = 'rgba(6,182,212,0.7)';
  ctx.lineWidth = 1.5;
  [[16, 16, 1, 1], [W - 16, 16, -1, 1], [16, H - 16, 1, -1], [W - 16, H - 16, -1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(x + 14 * sx, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + 14 * sy);
    ctx.stroke();
  });
  ctx.font = '600 12px "Commit Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(148,184,208,0.6)';
  ctx.fillText('KIPS OPTICAL BENCH · QOB-12 · M6 @ 25 mm', 30, 26);
  ctx.textAlign = 'right';
  ctx.fillText('TRACK 4.72 m · ROOM 4-118', W - 30, 26);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeStageTexture(THREE) {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const cx = S / 2;
  ctx.clearRect(0, 0, S, S);
  const bg = ctx.createRadialGradient(cx, cx, 30, cx, cx, 250);
  bg.addColorStop(0, '#132238');
  bg.addColorStop(0.72, '#0c1829');
  bg.addColorStop(1, '#081120');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cx, 248, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(125,211,252,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cx, 240, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(125,211,252,0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cx, 172, 0, Math.PI * 2);
  ctx.stroke();
  for (let d = 0; d < 360; d += 5) {
    const a = (d - 90) * DEG;
    const long = d % 15 === 0;
    const r1 = 240;
    const r2 = long ? (d % 45 === 0 ? 206 : 216) : 228;
    ctx.strokeStyle = long ? 'rgba(165,243,252,0.75)' : 'rgba(125,211,252,0.4)';
    ctx.lineWidth = long ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cx + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cx + Math.sin(a) * r2);
    ctx.stroke();
    if (d % 30 === 0) {
      ctx.save();
      ctx.translate(cx + Math.cos(a) * 190, cx + Math.sin(a) * 190);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillStyle = 'rgba(196,230,244,0.75)';
      ctx.font = '600 15px "Commit Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(d === 0 ? '0°' : `${d}°`, 0, 0);
      ctx.restore();
    }
  }
  ctx.strokeStyle = 'rgba(16,185,129,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cx, 44, 0, Math.PI * 2);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeGlowTexture(THREE) {
  const S = 128;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloorTexture(THREE) {
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#050811';
  ctx.fillRect(0, 0, S, S);
  const g = ctx.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(14,58,82,0.9)');
  g.addColorStop(0.45, 'rgba(8,30,48,0.55)');
  g.addColorStop(1, 'rgba(5,8,17,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Equilateral prism cross-section extruded along +y with flat per-face normals. */
function makePrismGeometry(THREE) {
  const R = PRISM.r;
  const H = PRISM.height;
  const angles = [Math.PI, Math.PI + (2 * Math.PI) / 3, Math.PI - (2 * Math.PI) / 3];
  const base = angles.map((a) => ({ x: R * Math.cos(a), z: R * Math.sin(a) }));
  const pos = [];
  const pushTri = (a, b, c) => {
    // ensure outward winding (centroid of prism is at origin, y = H/2)
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
    const cen = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 - H / 2, (a[2] + b[2] + c[2]) / 3];
    const outward = n[0] * cen[0] + n[1] * cen[1] + n[2] * cen[2];
    if (outward < 0) pos.push(...a, ...c, ...b);
    else pos.push(...a, ...b, ...c);
  };
  const bot = base.map((p) => [p.x, 0, p.z]);
  const top = base.map((p) => [p.x, H, p.z]);
  pushTri(bot[0], bot[1], bot[2]);
  pushTri(top[0], top[1], top[2]);
  for (let i = 0; i < 3; i += 1) {
    const j = (i + 1) % 3;
    pushTri(bot[i], bot[j], top[j]);
    pushTri(bot[i], top[j], top[i]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

/* ------------------------------------------------------------------ component */

export default function OpticalBench() {
  const { wavelength, angle, setAngle, setWavelength, resetAngle } = useBench();
  const reduced = usePrefersReducedMotion();
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const stateRef = useRef({ wavelength, angle, reduced });
  const dragRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [failed, setFailed] = useState(false);
  const [touched, setTouched] = useState(false);

  stateRef.current = { wavelength, angle, reduced };

  // pointer drag → prism rotation
  const onPointerDown = useCallback((e) => {
    if (e.button != null && e.button !== 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    dragRef.current = { id: e.pointerId, x: e.clientX, angle: stateRef.current.angle, moved: false };
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (err) {
      /* ignore */
    }
    setDragging(true);
  }, []);

  const onPointerMove = useCallback(
    (e) => {
      const d = dragRef.current;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 2) d.moved = true;
      const canvas = canvasRef.current;
      const w = canvas ? canvas.clientWidth : 1000;
      const sens = Math.min(0.26, Math.max(0.14, 130 / Math.max(320, w)));
      setAngle(d.angle + dx * sens);
      if (d.moved) setTouched(true);
    },
    [setAngle]
  );

  const endDrag = useCallback((e) => {
    const d = dragRef.current;
    if (!d || (e && d.id !== e.pointerId)) return;
    dragRef.current = null;
    setDragging(false);
  }, []);

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setAngle(angle + (e.shiftKey ? 5 : 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setAngle(angle - (e.shiftKey ? 5 : 1));
      } else if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
        e.preventDefault();
        const map = { 1: '450', 2: '532', 3: '633', 4: 'white' };
        setWavelength(map[e.key]);
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        resetAngle();
      }
    },
    [angle, setAngle, setWavelength, resetAngle]
  );

  useEffect(() => {
    let alive = true;
    let cleanup = null;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    const boot = async () => {
      try {
        const THREE = await import('three');
        const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');
        if (!alive) return;

        let renderer;
        try {
          renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
        } catch (err) {
          setFailed(true);
          return;
        }
        renderer.setClearColor(0x050811, 1);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.18;
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color('#050811');
        scene.fog = new THREE.FogExp2('#050811', 0.014);

        const camera = new THREE.PerspectiveCamera(34, 1.6, 0.1, 80);

        // environment reflections for the glass and metal
        const pmrem = new THREE.PMREMGenerator(renderer);
        const envScene = new RoomEnvironment();
        const envTex = pmrem.fromScene(envScene, 0.04).texture;
        scene.environment = envTex;
        scene.environmentIntensity = 0.62;
        pmrem.dispose();

        /* ---------------- lights */
        scene.add(new THREE.HemisphereLight(0xa5e6f5, 0x04070f, 0.72));
        const key = new THREE.DirectionalLight(0xdff6ff, 2.4);
        key.position.set(5, 11, 7);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0x1e8fae, 1.2);
        rim.position.set(-8, 5, -6);
        scene.add(rim);
        const laserLight = new THREE.PointLight(0x10b981, 5, 4.6, 2);
        laserLight.position.set(-5.0, BEAM_Y, 0);
        scene.add(laserLight);
        const arcLight = new THREE.PointLight(0x06b6d4, 10, 9, 2);
        arcLight.position.set(3.6, 1.5, 0.4);
        scene.add(arcLight);

        /* ---------------- floor glow */
        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(34, 34),
          new THREE.MeshBasicMaterial({ map: makeFloorTexture(THREE), depthWrite: false })
        );
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -1.78;
        scene.add(floor);

        /* ---------------- bench */
        const benchTex = makeBenchTexture(THREE);
        const sideMat = new THREE.MeshStandardMaterial({ color: 0x0a1220, metalness: 0.85, roughness: 0.38 });
        const topMat = new THREE.MeshStandardMaterial({
          map: benchTex,
          metalness: 0.72,
          roughness: 0.46,
          envMapIntensity: 0.75,
        });
        const bench = new THREE.Mesh(new THREE.BoxGeometry(13.2, 0.42, 7.9), [
          sideMat,
          sideMat,
          topMat,
          sideMat,
          sideMat,
          sideMat,
        ]);
        bench.position.y = -0.21;
        scene.add(bench);
        const trim = new THREE.Mesh(
          new THREE.BoxGeometry(13.34, 0.07, 8.04),
          new THREE.MeshStandardMaterial({ color: 0x1d3149, metalness: 0.9, roughness: 0.3 })
        );
        trim.position.y = -0.43;
        scene.add(trim);
        const subframe = new THREE.Mesh(
          new THREE.BoxGeometry(12.4, 0.42, 7.1),
          new THREE.MeshStandardMaterial({ color: 0x060b14, metalness: 0.7, roughness: 0.55 })
        );
        subframe.position.y = -0.7;
        scene.add(subframe);
        const legGeo = new THREE.CylinderGeometry(0.17, 0.2, 0.95, 16);
        const legMat = new THREE.MeshStandardMaterial({ color: 0x111c2d, metalness: 0.9, roughness: 0.32 });
        [[-5.6, -3.1], [5.6, -3.1], [-5.6, 3.1], [5.6, 3.1]].forEach(([x, z]) => {
          const leg = new THREE.Mesh(legGeo, legMat);
          leg.position.set(x, -1.32, z);
          scene.add(leg);
        });

        /* ---------------- laser emitter */
        const laserGroup = new THREE.Group();
        const metal = new THREE.MeshStandardMaterial({ color: 0x22344b, metalness: 0.92, roughness: 0.26 });
        const darkMetal = new THREE.MeshStandardMaterial({ color: 0x0c1522, metalness: 0.85, roughness: 0.4 });
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1.45, 28), metal);
        body.rotation.z = Math.PI / 2;
        body.position.set(LASER_APERTURE.x - 0.78, BEAM_Y, 0);
        laserGroup.add(body);
        for (let i = 0; i < 5; i += 1) {
          const fin = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.028, 8, 26), darkMetal);
          fin.rotation.y = Math.PI / 2;
          fin.position.set(LASER_APERTURE.x - 0.55 - i * 0.19, BEAM_Y, 0);
          laserGroup.add(fin);
        }
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.27, 0.14, 24), darkMetal);
        cap.rotation.z = Math.PI / 2;
        cap.position.set(LASER_APERTURE.x - 0.02, BEAM_Y, 0);
        laserGroup.add(cap);
        const lensMat = new THREE.MeshBasicMaterial({ color: 0x65ff00, toneMapped: false });
        const lens = new THREE.Mesh(new THREE.CircleGeometry(0.105, 24), lensMat);
        lens.rotation.y = Math.PI / 2;
        lens.position.set(LASER_APERTURE.x + 0.055, BEAM_Y, 0);
        laserGroup.add(lens);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.62, 14), metal);
        post.position.set(LASER_APERTURE.x - 0.95, 0.32, 0);
        laserGroup.add(post);
        const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.43, 0.07, 22), darkMetal);
        baseDisc.position.set(LASER_APERTURE.x - 0.95, 0.035, 0);
        laserGroup.add(baseDisc);
        // small status plate on top of the source
        const plateCanvas = makeCanvas(256, 96);
        const plateTex = new THREE.CanvasTexture(plateCanvas);
        plateTex.colorSpace = THREE.SRGBColorSpace;
        const plate = new THREE.Mesh(
          new THREE.PlaneGeometry(0.78, 0.292),
          new THREE.MeshBasicMaterial({ map: plateTex, transparent: true, toneMapped: false })
        );
        plate.rotation.x = -Math.PI / 2;
        plate.position.set(LASER_APERTURE.x - 0.78, BEAM_Y + 0.27, 0);
        laserGroup.add(plate);
        const drawPlate = (txt, sub, color) => {
          const ctx = plateCanvas.getContext('2d');
          ctx.clearRect(0, 0, 256, 96);
          ctx.fillStyle = '#091321';
          ctx.fillRect(0, 0, 256, 96);
          ctx.strokeStyle = 'rgba(125,211,252,0.5)';
          ctx.lineWidth = 3;
          ctx.strokeRect(2, 2, 252, 92);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(26, 34, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e2f4ff';
          ctx.font = '700 26px "Commit Mono", ui-monospace, monospace';
          ctx.fillText(txt, 46, 43);
          ctx.fillStyle = 'rgba(148,184,208,0.85)';
          ctx.font = '500 15px "Commit Mono", ui-monospace, monospace';
          ctx.fillText(sub, 18, 74);
          plateTex.needsUpdate = true;
        };
        scene.add(laserGroup);
        // aperture glow sprite
        const glowTex = makeGlowTexture(THREE);
        const apertureGlow = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: glowTex, color: 0x65ff00, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.7, toneMapped: false })
        );
        apertureGlow.position.set(LASER_APERTURE.x + 0.1, BEAM_Y, 0);
        apertureGlow.scale.set(1.5, 1.5, 1);
        scene.add(apertureGlow);

        /* ---------------- prism + rotation stage */
        const stageBase = new THREE.Mesh(new THREE.CylinderGeometry(1.98, 2.04, 0.085, 56), darkMetal);
        stageBase.position.y = 0.043;
        scene.add(stageBase);
        const stageFace = new THREE.Mesh(
          new THREE.CircleGeometry(1.96, 64),
          new THREE.MeshBasicMaterial({ map: makeStageTexture(THREE), transparent: true, toneMapped: false })
        );
        stageFace.rotation.x = -Math.PI / 2;
        stageFace.position.y = 0.088;
        scene.add(stageFace);

        const prismGroup = new THREE.Group();
        prismGroup.position.y = 0.1;
        const prismGeo = makePrismGeometry(THREE);
        // Hand-tuned optical glass: transparent fresnel shell + bright rim edges so the beam
        // inside the prism stays visible on every GPU (incl. software WebGL).
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0x8fe8ff,
          metalness: 0,
          roughness: 0.03,
          transparent: true,
          opacity: 0.14,
          clearcoat: 1,
          clearcoatRoughness: 0.02,
          reflectivity: 1,
          ior: 1.52,
          specularIntensity: 1,
          envMapIntensity: 2.4,
          depthWrite: false,
          side: THREE.FrontSide,
        });
        const prismMesh = new THREE.Mesh(prismGeo, glassMat);
        prismMesh.renderOrder = 3;
        prismGroup.add(prismMesh);
        const prismInner = new THREE.Mesh(
          prismGeo,
          new THREE.MeshBasicMaterial({ color: 0x58c9e8, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending })
        );
        prismInner.scale.set(0.985, 0.985, 0.985);
        prismInner.renderOrder = 2;
        prismGroup.add(prismInner);
        const prismEdges = new THREE.LineSegments(
          new THREE.EdgesGeometry(prismGeo, 1),
          new THREE.LineBasicMaterial({ color: 0xc8f7ff, transparent: true, opacity: 0.9 })
        );
        prismEdges.renderOrder = 4;
        prismGroup.add(prismEdges);
        // faint facet sheen planes on the three vertical faces
        const sheenMat = new THREE.MeshBasicMaterial({ color: 0x9be6ff, transparent: true, opacity: 0.028, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        const sheen = new THREE.Mesh(prismGeo, sheenMat);
        sheen.scale.set(1.002, 1.002, 1.002);
        sheen.renderOrder = 2;
        prismGroup.add(sheen);
        scene.add(prismGroup);

        /* ---------------- kinematic mirror array */
        const streakCanvas = makeCanvas(256, 128);
        {
          const ctx = streakCanvas.getContext('2d');
          ctx.clearRect(0, 0, 256, 128);
          const g1 = ctx.createLinearGradient(0, 128, 190, 0);
          g1.addColorStop(0, 'rgba(165,243,252,0)');
          g1.addColorStop(0.48, 'rgba(165,243,252,0.55)');
          g1.addColorStop(0.56, 'rgba(255,255,255,0.9)');
          g1.addColorStop(0.64, 'rgba(165,243,252,0.4)');
          g1.addColorStop(1, 'rgba(165,243,252,0)');
          ctx.fillStyle = g1;
          ctx.fillRect(0, 0, 256, 128);
          const g2 = ctx.createLinearGradient(60, 128, 230, 0);
          g2.addColorStop(0, 'rgba(16,185,129,0)');
          g2.addColorStop(0.5, 'rgba(16,185,129,0.35)');
          g2.addColorStop(1, 'rgba(16,185,129,0)');
          ctx.fillStyle = g2;
          ctx.fillRect(0, 0, 256, 128);
        }
        const mirrorStreakTex = new THREE.CanvasTexture(streakCanvas);
        mirrorStreakTex.colorSpace = THREE.SRGBColorSpace;
        const mirrorGroups = [];
        MIRRORS.forEach((m) => {
          const g = new THREE.Group();
          g.position.set(m.cx, 0, m.cz);
          g.rotation.y = -m.angle * DEG;
          const glass = new THREE.Mesh(
            new THREE.BoxGeometry(m.half * 2, 1.16, 0.06),
            new THREE.MeshStandardMaterial({ color: 0x27566b, metalness: 1, roughness: 0.07, envMapIntensity: 0.95 })
          );
          glass.position.y = 0.98;
          g.add(glass);
          const sheenPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(m.half * 2 - 0.06, 1.12),
            new THREE.MeshBasicMaterial({ map: mirrorStreakTex, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })
          );
          sheenPlane.position.set(0, 0.98, 0.036);
          g.add(sheenPlane);
          const edgeGlow = new THREE.Mesh(
            new THREE.BoxGeometry(m.half * 2 + 0.04, 0.035, 0.075),
            new THREE.MeshBasicMaterial({ color: 0x67e8f9, toneMapped: false })
          );
          edgeGlow.position.y = 1.575;
          g.add(edgeGlow);
          const back = new THREE.Mesh(new THREE.BoxGeometry(m.half * 2 + 0.1, 1.3, 0.07), darkMetal);
          back.position.set(0, 0.98, -0.065);
          g.add(back);
          const postM = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.42, 12), metal);
          postM.position.set(0, 0.2, -0.05);
          g.add(postM);
          const baseM = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.33, 0.06, 20), darkMetal);
          baseM.position.set(0, 0.03, -0.05);
          g.add(baseM);
          const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 12), metal);
          knob.rotation.z = Math.PI / 2;
          knob.position.set(m.half * 0.86, 0.42, -0.05);
          g.add(knob);
          scene.add(g);
          mirrorGroups.push(g);
        });

        /* ---------------- spectrometer arc screen */
        const B = ARC.halfSpan * DEG;
        const arcH = ARC.y1 - ARC.y0;
        const arcGeo = new THREE.CylinderGeometry(ARC.r, ARC.r, arcH, 72, 1, true, Math.PI / 2 - B, 2 * B);
        const scrCanvas = makeCanvas(1024, 192);
        const scrTex = new THREE.CanvasTexture(scrCanvas);
        scrTex.colorSpace = THREE.SRGBColorSpace;
        scrTex.anisotropy = 8;
        const arcMat = new THREE.MeshBasicMaterial({ map: scrTex, side: THREE.DoubleSide, toneMapped: false });
        const arcMesh = new THREE.Mesh(arcGeo, arcMat);
        arcMesh.position.y = (ARC.y0 + ARC.y1) / 2;
        scene.add(arcMesh);
        // arc frame rails (top & bottom rings)
        const railMat = new THREE.MeshStandardMaterial({ color: 0x1a2d44, metalness: 0.9, roughness: 0.3 });
        [ARC.y0 - 0.04, ARC.y1 + 0.04].forEach((y) => {
          const rail = new THREE.Mesh(new THREE.TorusGeometry(ARC.r + 0.02, 0.035, 6, 72, 2 * B), railMat);
          rail.rotation.set(Math.PI / 2, 0, 0);
          const holder = new THREE.Group();
          holder.rotation.y = B; // torus arc 0..2B maps to β ∈ [-B, +B]
          holder.position.y = y;
          holder.add(rail);
          scene.add(holder);
        });
        // arc support posts
        [-0.82, 0.82].forEach((k) => {
          const beta = k * B;
          const px = Math.cos(beta) * ARC.r;
          const pz = Math.sin(beta) * ARC.r;
          const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, ARC.y0 + 0.04, 10), metal);
          p.position.set(px, (ARC.y0 + 0.04) / 2, pz);
          scene.add(p);
        });

        const drawScreen = (hits) => {
          const ctx = scrCanvas.getContext('2d');
          const W = 1024;
          const H = 192;
          const bg = ctx.createLinearGradient(0, 0, 0, H);
          bg.addColorStop(0, '#17415f');
          bg.addColorStop(0.55, '#0e2e49');
          bg.addColorStop(1, '#092238');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, W, H);
          const xOf = (beta) => ((ARC.halfSpan - beta) / (2 * ARC.halfSpan)) * W;
          // graticule
          for (let d = -ARC.halfSpan; d <= ARC.halfSpan; d += 2) {
            const x = xOf(d);
            const major = d % 10 === 0;
            ctx.strokeStyle = major ? 'rgba(103,232,249,0.6)' : 'rgba(103,232,249,0.26)';
            ctx.lineWidth = major ? 2 : 1;
            ctx.beginPath();
            ctx.moveTo(x, major ? 26 : 118);
            ctx.lineTo(x, H - 6);
            ctx.stroke();
          }
          // beam-height centre line
          const yBeam = (1 - (BEAM_Y - ARC.y0) / arcH) * H;
          ctx.strokeStyle = 'rgba(103,232,249,0.55)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, yBeam);
          ctx.lineTo(W, yBeam);
          ctx.stroke();
          // top & bottom rails of ticks
          ctx.strokeStyle = 'rgba(148,187,214,0.5)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, H - 8);
          ctx.lineTo(W, H - 8);
          ctx.stroke();
          // hit spots
          hits.forEach((h) => {
            const x = xOf(h.angle);
            const glow = ctx.createRadialGradient(x, yBeam, 0, x, yBeam, 34);
            glow.addColorStop(0, `${h.hex}f2`);
            glow.addColorStop(0.3, `${h.hex}99`);
            glow.addColorStop(1, `${h.hex}00`);
            ctx.fillStyle = glow;
            ctx.fillRect(x - 36, yBeam - 36, 72, 72);
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(x, yBeam, 3.2, 0, Math.PI * 2);
            ctx.fill();
          });
          scrTex.needsUpdate = true;
        };

        /* ---------------- beam pools */
        const segGeo = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true);
        const UP = new THREE.Vector3(0, 1, 0);
        const tmpDir = new THREE.Vector3();
        const tmpQuat = new THREE.Quaternion();
        const makePool = (n) => {
          const arr = [];
          for (let i = 0; i < n; i += 1) {
            const mat = new THREE.MeshBasicMaterial({
              color: 0xffffff,
              transparent: true,
              opacity: 1,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              toneMapped: false,
            });
            const mesh = new THREE.Mesh(segGeo, mat);
            mesh.renderOrder = 6;
            mesh.visible = false;
            mesh.frustumCulled = false;
            scene.add(mesh);
            arr.push({ mesh, mat });
          }
          return arr;
        };
        const corePool = makePool(150);
        const glowPool = makePool(150);

        const placeBeam = (slot, b, isGlow) => {
          const dx = b.b.x - b.a.x;
          const dz = b.b.z - b.a.z;
          const len = Math.hypot(dx, dz);
          if (!Number.isFinite(len) || len < 0.003) {
            slot.mesh.visible = false;
            return;
          }
          tmpDir.set(dx / len, 0, dz / len);
          tmpQuat.setFromUnitVectors(UP, tmpDir);
          slot.mesh.position.set((b.a.x + b.b.x) / 2, b.y ?? BEAM_Y, (b.a.z + b.b.z) / 2);
          slot.mesh.quaternion.copy(tmpQuat);
          const r = isGlow ? b.glowR : b.r;
          slot.mesh.scale.set(r, len, r);
          slot.mesh.visible = true;
          slot.mat.color.set(b.hex);
          slot.mat.opacity = isGlow ? b.glowO : b.o;
        };

        /* ---------------- photons travelling along the main path */
        const photonMat = new THREE.MeshBasicMaterial({ color: 0xf0fdff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
        const photonGeo = new THREE.SphereGeometry(0.05, 8, 8);
        const photons = [];
        for (let i = 0; i < 5; i += 1) {
          const m = new THREE.Mesh(photonGeo, photonMat);
          m.renderOrder = 7;
          m.userData.offset = i / 5;
          scene.add(m);
          photons.push(m);
        }
        let pulsePath = [];
        let pulseLen = 0;
        let pulseCum = [];

        /* ---------------- dust motes */
        const dustCount = 170;
        const dustGeo = new THREE.BufferGeometry();
        const dustPos = new Float32Array(dustCount * 3);
        const rnd = mulberry32(9);
        for (let i = 0; i < dustCount; i += 1) {
          dustPos[i * 3] = (rnd() - 0.5) * 12.6;
          dustPos[i * 3 + 1] = 0.25 + rnd() * 3.0;
          dustPos[i * 3 + 2] = (rnd() - 0.5) * 7.2;
        }
        dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
        const dust = new THREE.Points(
          dustGeo,
          new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.03, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true })
        );
        scene.add(dust);

        /* ---------------- camera fitting */
        const camState = { baseX: 0.4, baseY: 7.0, baseZ: 11.4, tx: -1.1, ty: 0.42, tz: 0.15, dist: 13 };
        const fitCamera = () => {
          const w = wrap.clientWidth;
          const h = wrap.clientHeight;
          const aspect = w / Math.max(1, h);
          camera.aspect = aspect;
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.setSize(w, h, false);
          const fov = 34;
          camera.fov = fov;
          const tanV = Math.tan((fov / 2) * DEG);
          const tanH = tanV * aspect;
          const wide = window.innerWidth > 980;
          // The desktop stage sits right of the intro column (28% → 100%); shift the look
          // target left so the whole 13.2-wide bench (laser → arc) lands inside the stage.
          camState.tx = wide ? -1.15 : 0.05;
          camState.ty = 0.42;
          camState.tz = wide ? 0.15 : 0.2;
          const halfW = wide ? 7.95 : 7.35;
          const dist = halfW / Math.max(0.12, tanH);
          const elev = 32 * DEG;
          camState.dist = dist;
          camState.baseX = camState.tx;
          camState.baseY = camState.ty + Math.sin(elev) * dist;
          camState.baseZ = camState.tz + Math.cos(elev) * dist;
          camera.position.set(camState.baseX, camState.baseY, camState.baseZ);
          camera.lookAt(camState.tx, camState.ty, camState.tz);
          camera.updateProjectionMatrix();
        };
        fitCamera();

        /* ---------------- interactive state → scene */
        const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
        const onCanvasMove = (e) => {
          const r = wrap.getBoundingClientRect();
          pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        };
        const onCanvasLeave = () => {
          pointer.tx = 0;
          pointer.ty = 0;
        };
        canvas.addEventListener('pointermove', onCanvasMove, { passive: true });
        canvas.addEventListener('pointerleave', onCanvasLeave, { passive: true });

        let firstRender = true;
        const update = () => {
          const st = stateRef.current;
          prismGroup.rotation.y = -st.angle * DEG;
          const sc = traceScene(st.wavelength, st.angle);
          const wl = getWavelength(st.wavelength);
          const single = !sc.isWhite;
          const beams = [];

          // laser -> prism entry beam
          if (sc.entry) {
            const cHex = sc.entryColor;
            beams.push({
              a: sc.entry.a, b: sc.entry.b, hex: cHex,
              r: single ? 0.036 : 0.03, o: 0.95, glowR: single ? 0.125 : 0.1, glowO: single ? 0.22 : 0.18,
            });
          }

          const hits = [];
          sc.rays.forEach((ray) => {
            ray.segments.forEach((seg, idx) => {
              if (idx === 0) return; // shared entry beam already drawn
              beams.push({
                a: seg.a, b: seg.b, hex: ray.hex,
                r: single ? 0.032 : 0.016, o: single ? 0.95 : 0.82,
                glowR: single ? 0.115 : 0.052, glowO: single ? 0.2 : 0.11,
              });
            });
            if (ray.downstream?.hit) hits.push({ angle: ray.downstream.hit.angle, hex: ray.hex });
            if (ray.reflected && single) {
              beams.push({ a: ray.reflected.a, b: ray.reflected.b, hex: ray.hex, r: 0.012, o: 0.16, glowR: 0.035, glowO: 0.035 });
            }
          });

          let ci = 0;
          let gi = 0;
          for (const b of beams) {
            if (ci < corePool.length) placeBeam(corePool[ci++], b, false);
            if (gi < glowPool.length) placeBeam(glowPool[gi++], b, true);
          }
          for (let i = ci; i < corePool.length; i += 1) corePool[i].mesh.visible = false;
          for (let i = gi; i < glowPool.length; i += 1) glowPool[i].mesh.visible = false;

          drawScreen(hits);

          // source colour + label
          const hex = single ? `#${wavelengthToRgb(wl.nm).map((v) => v.toString(16).padStart(2, '0')).join('')}` : '#f8fafc';
          lensMat.color.set(hex);
          laserLight.color.set(hex);
          apertureGlow.material.color.set(hex);
          apertureGlow.material.opacity = st.reduced ? 0.55 : 0.55 + Math.sin(performance.now() / 260) * 0.12;
          drawPlate(single ? wl.label.toUpperCase() : 'WHITE', single ? `${wl.name.toUpperCase()} · n ${sc.primary.n.toFixed(4)}` : '400–670 nm · 12 RAYS', hex);

          // photon path along the primary ray
          pulsePath = [];
          const prim = sc.primary;
          if (prim.segments?.length) {
            pulsePath.push({ x: prim.segments[0].a.x, z: prim.segments[0].a.z });
            prim.segments.forEach((s) => pulsePath.push({ x: s.b.x, z: s.b.z }));
          }
          pulseCum = [0];
          for (let i = 1; i < pulsePath.length; i += 1) {
            pulseCum.push(pulseCum[i - 1] + Math.hypot(pulsePath[i].x - pulsePath[i - 1].x, pulsePath[i].z - pulsePath[i - 1].z));
          }
          pulseLen = pulseCum[pulseCum.length - 1] || 0;
          photonMat.color.set(hex);
          photons.forEach((p) => {
            p.visible = pulseLen > 0.5 && !st.reduced;
          });

          if (st.reduced) renderer.render(scene, camera);
          if (wrap && !wrap.dataset.ready) wrap.dataset.ready = '1';
          firstRender = false;
        };

        const updateRef = { fn: update, setWavelength: () => {} };
        apiRef.current = updateRef;
        update();

        /* ---------------- render loop */
        let raf = 0;
        let onScreen = true;
        const clock = new THREE.Clock();
        const tick = () => {
          raf = requestAnimationFrame(tick);
          const dt = Math.min(0.05, clock.getDelta());
          const t = clock.elapsedTime;
          if (!stateRef.current.reduced && onScreen && !document.hidden) {
            pointer.x += (pointer.tx - pointer.x) * 0.06;
            pointer.y += (pointer.ty - pointer.y) * 0.06;
            camera.position.x = camState.baseX + pointer.x * 0.55;
            camera.position.y = camState.baseY + pointer.y * -0.3;
            camera.lookAt(camState.tx, camState.ty, camState.tz);
            // photon pulse along the optical path
            if (pulseLen > 0.5) {
              photons.forEach((p) => {
                const s = ((t * 3.6 + p.userData.offset) % 1) * pulseLen;
                let i = 1;
                while (i < pulseCum.length - 1 && pulseCum[i] < s) i += 1;
                const a = pulsePath[i - 1];
                const b = pulsePath[i];
                const segLen = Math.max(1e-5, pulseCum[i] - pulseCum[i - 1]);
                const f = (s - pulseCum[i - 1]) / segLen;
                p.position.set(a.x + (b.x - a.x) * f, BEAM_Y, a.z + (b.z - a.z) * f);
              });
            }
            // dust drift
            const arr = dustGeo.attributes.position.array;
            for (let i = 0; i < dustCount; i += 1) {
              arr[i * 3 + 1] += dt * 0.06;
              arr[i * 3] += dt * 0.015;
              if (arr[i * 3 + 1] > 3.4) {
                arr[i * 3 + 1] = 0.2;
                arr[i * 3] = (Math.sin(i * 12.9898) * 0.5) * 12.6;
              }
            }
            dustGeo.attributes.position.needsUpdate = true;
            apertureGlow.material.opacity = 0.55 + Math.sin(t * 3.8) * 0.12;
            renderer.render(scene, camera);
          }
        };
        if (!stateRef.current.reduced) {
          tick();
        }

        const ro = new ResizeObserver(() => {
          fitCamera();
          update();
          if (stateRef.current.reduced) renderer.render(scene, camera);
        });
        ro.observe(wrap);

        // pause rendering while the bench is scrolled out of view (battery + CPU in software WebGL)
        const visIO = new IntersectionObserver(
          (entries) => {
            onScreen = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.01 }
        );
        visIO.observe(wrap);

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          visIO.disconnect();
          canvas.removeEventListener('pointermove', onCanvasMove);
          canvas.removeEventListener('pointerleave', onCanvasLeave);
          apiRef.current = null;
          try {
            renderer.setAnimationLoop(null);
            renderer.dispose();
            prismsDispose(prismGeo, glassMat);
            envTex.dispose();
          } catch (e) {
            /* ignore */
          }
        };

        function prismsDispose(geo, mat) {
          geo.dispose();
          mat.dispose();
        }
      } catch (err) {
        if (alive) {
          console.warn('[bench] WebGL init failed', err);
          setFailed(true);
        }
      }
    };

    boot();
    return () => {
      alive = false;
      if (cleanup) cleanup();
    };
  }, []);

  // update the scene whenever angle / wavelength / reduced-motion preference changes
  useEffect(() => {
    if (apiRef.current) apiRef.current.fn();
  }, [wavelength, angle, reduced]);

  // reduced-motion toggle: re-run loop bootstrap is complex; simply update once (scene already static)
  useEffect(() => {
    if (reduced) {
      const t = window.setTimeout(() => {
        if (apiRef.current) apiRef.current.fn();
      }, 30);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [reduced]);

  return (
    <div className={`bench ${dragging ? 'is-dragging' : ''} ${failed ? 'is-failed' : ''}`} ref={wrapRef} data-touched={touched ? 'true' : 'false'}>
      <canvas
        ref={canvasRef}
        className="bench-canvas"
        data-testid="bench-canvas"
        tabIndex={0}
        role="application"
        aria-label={`Interactive 3D optical bench. Prism rotation ${angle.toFixed(1)} degrees. Use left and right arrow keys to rotate the prism, keys 1 to 4 to switch wavelength, R to reset. Drag on touch or with a pointer.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={onKeyDown}
      />
      {failed && (
        <div className="bench__fallback" data-testid="bench-fallback">
          <p>WebGL is unavailable in this browser, so the 3D bench cannot render.</p>
          <p>Every Snell readout, publication and booking form on the page still works.</p>
        </div>
      )}
    </div>
  );
}

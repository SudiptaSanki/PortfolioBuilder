/* Sora Takagi — hero character.
   A real-time clay/vinyl bust built in Three.js. The head, glasses, eyes and pupils
   follow the pointer; the eyes blink, the chest breathes, and a tap gets a reaction.
   No sprite sheets, no video. */

import * as THREE from '../vendor/three.module.min.js';

const host = document.querySelector('[data-character]');
if (host) {
  const canvas = host.querySelector('canvas');
  let renderer = null;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    fail();
  }
  if (renderer) {
    try {
      boot();
    } catch (err) {
      console.warn('Character could not start', err);
      fail();
    }
  }

  function fail() {
    host.innerHTML = '<div class="character__fallback">The 3D bust needs WebGL, which this browser has turned off. The rest of the page works normally.</div>';
  }

  function boot() {
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motionOn = () => document.documentElement.dataset.motion !== 'off' && !reduced.matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
    camera.position.set(0, 0.78, 5.95);
    camera.lookAt(0, 0.56, 0);

    /* ---------- materials ---------- */
    const clay = new THREE.MeshStandardMaterial({ color: 0xefe6d6, roughness: 0.8, metalness: 0 });
    const clayWarm = new THREE.MeshStandardMaterial({ color: 0xe6d6c0, roughness: 0.84, metalness: 0 });
    const knit = new THREE.MeshStandardMaterial({ color: 0x3a2f55, roughness: 0.95, metalness: 0 });
    const knitTrim = new THREE.MeshStandardMaterial({ color: 0x4a3d6d, roughness: 0.95, metalness: 0 });
    const browMat = new THREE.MeshStandardMaterial({ color: 0x8b7a68, roughness: 0.8, metalness: 0 });
    const vinyl = new THREE.MeshPhysicalMaterial({
      color: 0x201934, roughness: 0.36, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.4
    });
    const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xfcfaf6, roughness: 0.28, metalness: 0 });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x14101f, roughness: 0.42, metalness: 0 });
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    const mintMetal = new THREE.MeshStandardMaterial({ color: 0x2ee59d, roughness: 0.34, metalness: 0.1 });
    const mouthMat = new THREE.MeshStandardMaterial({ color: 0x2a1c33, roughness: 0.6, metalness: 0 });
    const coral = new THREE.MeshBasicMaterial({ color: 0xff5a36, transparent: true, opacity: 0 });

    /* ---------- lights ---------- */
    scene.add(new THREE.HemisphereLight(0xf3f1ea, 0x1a1430, 0.62));
    const key = new THREE.DirectionalLight(0xfff3e4, 2.35);
    key.position.set(2.6, 3.4, 3.6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff5a36, 1.9);
    rim.position.set(-3.4, 1.6, -2.4);
    scene.add(rim);
    const fill = new THREE.DirectionalLight(0xdfe6ff, 0.62);
    fill.position.set(-2.6, 0.6, 3.4);
    scene.add(fill);
    const bounce = new THREE.DirectionalLight(0x2ee59d, 0.08);
    bounce.position.set(0.6, -2.4, 1.8);
    scene.add(bounce);

    /* ---------- bust ---------- */
    const bust = new THREE.Group();
    scene.add(bust);

    const profile = [
      [0.001, -1.4], [0.92, -1.4], [1.06, -1.2], [1.08, -0.86], [1.04, -0.52],
      [0.94, -0.33], [0.76, -0.2], [0.56, -0.1], [0.39, -0.03], [0.3, 0.03], [0.26, 0.1]
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const torso = new THREE.Mesh(new THREE.LatheGeometry(profile, 64), knit);
    torso.scale.set(1, 1, 0.62);
    bust.add(torso);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.05, 14, 48), knitTrim);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.075;
    collar.scale.set(1, 0.72, 1);
    bust.add(collar);

    const neckGeom = new THREE.CylinderGeometry(0.17, 0.215, 0.28, 32);
    neckGeom.translate(0, 0.14, 0); // pivot at the base so the neck can turn with the head
    const neck = new THREE.Mesh(neckGeom, clayWarm);
    neck.position.y = 0.05;
    neck.scale.z = 0.94;
    bust.add(neck);

    // head pivot at the top of the neck
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.4, 0);
    bust.add(headPivot);

    const head = new THREE.Group();
    head.position.y = 0.34;
    head.scale.setScalar(0.92);
    headPivot.add(head);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.5, 64, 48), clay);
    skull.scale.set(0.96, 1.08, 0.98);
    head.add(skull);

    const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.39, 48, 32), clay);
    jaw.position.set(0, -0.19, 0.04);
    jaw.scale.set(0.84, 0.78, 0.92);
    head.add(jaw);

    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.105, 24, 18), clayWarm);
      ear.position.set(side * 0.468, -0.02, -0.03);
      ear.scale.set(0.4, 0.78, 0.62);
      head.add(ear);
    });

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 18), clayWarm);
    nose.position.set(0, -0.08, 0.462);
    nose.scale.set(0.95, 1.25, 1.15);
    head.add(nose);

    /* eyes: white, tracking pupil, glint, and a lid that rolls down from the top */
    const eyes = [];
    [-1, 1].forEach((side) => {
      const eye = new THREE.Group();
      eye.position.set(side * 0.168, 0.006, 0.372);
      head.add(eye);

      const white = new THREE.Mesh(new THREE.SphereGeometry(0.092, 32, 24), eyeWhite);
      eye.add(white);

      const pupil = new THREE.Group();
      pupil.position.z = 0.0958;
      eye.add(pupil);

      const iris = new THREE.Mesh(new THREE.CircleGeometry(0.05, 40), pupilMat);
      pupil.add(iris);

      const glint = new THREE.Mesh(new THREE.CircleGeometry(0.015, 20), glintMat);
      glint.position.set(side * -0.014, 0.016, 0.002);
      pupil.add(glint);


      eyes.push({ group: eye, pupil, side });
    });

    const brows = [];
    [-1, 1].forEach((side) => {
      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.086, 6, 12), browMat);
      brow.rotation.z = Math.PI / 2 + side * 0.13;
      brow.position.set(side * 0.178, 0.115, 0.452);
      head.add(brow);
      brows.push({ mesh: brow, side, base: brow.position.y });
    });

    /* a knit beanie, because the hair was never going to behave */
    const hat = new THREE.Group();
    head.add(hat);

    const hatCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.515, 60, 40, 0, Math.PI * 2, 0, Math.PI * 0.5),
      knit
    );
    hatCap.scale.set(1.04, 1.1, 1.04);
    hatCap.rotation.x = -0.34;
    hat.add(hatCap);

    const hatCrown = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 24), knit);
    hatCrown.position.set(0, 0.42, -0.09);
    hatCrown.scale.set(1.1, 0.55, 1.0);
    hat.add(hatCrown);

    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.478, 0.048, 16, 56), knitTrim);
    brim.rotation.x = Math.PI / 2;
    brim.position.set(0, 0.205, 0.015);
    hat.add(brim);

    const tag = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.008), mintMetal);
    tag.position.set(0.4, 0.2, 0.27);
    tag.rotation.y = 0.7;
    hat.add(tag);

    const earring = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0055, 8, 24), mintMetal);
    earring.position.set(-0.5, -0.11, -0.02);
    earring.rotation.y = Math.PI / 2;
    head.add(earring);

    const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.011, 8, 24, Math.PI), mouthMat);
    mouth.position.set(0, -0.235, 0.44);
    mouth.rotation.set(-0.12, 0, Math.PI);
    head.add(mouth);

    /* glasses */
    const glasses = new THREE.Group();
    head.add(glasses);

    const frameGeom = new THREE.TorusGeometry(0.142, 0.013, 16, 48);
    [-1, 1].forEach((side) => {
      const ring = new THREE.Mesh(frameGeom, mintMetal);
      ring.position.set(side * 0.175, 0.004, 0.478);
      glasses.add(ring);

      const hinge = new THREE.Mesh(new THREE.SphereGeometry(0.017, 12, 10), mintMetal);
      hinge.position.set(side * 0.312, 0.03, 0.46);
      glasses.add(hinge);

      const from = new THREE.Vector3(side * 0.314, 0.03, 0.456);
      const to = new THREE.Vector3(side * 0.468, 0.055, -0.1);
      const dir = new THREE.Vector3().subVectors(to, from);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, dir.length(), 10), mintMetal);
      arm.position.copy(from).addScaledVector(dir, 0.5);
      arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      glasses.add(arm);

      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), mintMetal);
      tip.position.copy(to);
      glasses.add(tip);
    });
    const bridge = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.07, 10), mintMetal);
    bridge.rotation.z = Math.PI / 2;
    bridge.position.set(0, 0.028, 0.478);
    glasses.add(bridge);

    /* hair: a vinyl crop rolled back off the forehead, side hair and a small quiff */






    /* the tap reaction: a coral ring that leaves the head */
    const ripple = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.005, 8, 64), coral);
    ripple.position.set(0, 0.84, 0.1);
    bust.add(ripple);
    ripple.visible = false;

    /* ---------- interaction ---------- */
    const look = { x: 0, y: 0, tx: 0, ty: 0 };
    const state = { blink: 0, nextBlink: 2.2, react: 0, ripple: 0, t: 0, visible: true };

    const setTarget = (clientX, clientY) => {
      const r = canvas.getBoundingClientRect();
      const nx = ((clientX - r.left) / r.width) * 2 - 1;
      const ny = ((clientY - r.top) / r.height) * 2 - 1;
      look.tx = THREE.MathUtils.clamp(nx, -1, 1);
      look.ty = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') setTarget(e.clientX, e.clientY);
    }, { passive: true });

    canvas.addEventListener('pointerdown', (e) => {
      setTarget(e.clientX, e.clientY);
      state.react = 1;
      state.ripple = 1;
      ripple.visible = true;
      ripple.scale.setScalar(0.55);
      ripple.material.opacity = 0.7;
      host.classList.add('is-touched');
      if (!motionOn()) { pose(0.016); render(); }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') setTarget(e.clientX, e.clientY);
    }, { passive: true });

    document.addEventListener('pointerleave', () => { look.tx = 0; look.ty = 0; });

    /* ---------- sizing ---------- */
    const resize = () => {
      const w = Math.max(1, host.clientWidth);
      const h = Math.max(1, host.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = camera.aspect < 0.85 ? 32 : 28;
      camera.position.z = camera.aspect > 1.05 ? 4.7 : 6.0;
      camera.updateProjectionMatrix();
      if (!motionOn()) render();
    };
    new ResizeObserver(resize).observe(host);
    resize();

    /* ---------- loop ---------- */
    const clock = new THREE.Clock();
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    function pose(dt) {
      const damp = THREE.MathUtils.damp;
      look.x = damp(look.x, look.tx, 6.5, dt);
      look.y = damp(look.y, look.ty, 6.5, dt);

      const t = state.t;
      const idle = motionOn();
      const sway = idle ? Math.sin(t * 0.42) * 0.028 : 0;
      const bob = idle ? Math.sin(t * 1.15) * 0.006 : 0;

      headPivot.rotation.y = look.x * 0.44 + sway;
      headPivot.rotation.x = -look.y * 0.28 + (idle ? Math.sin(t * 0.7) * 0.012 : 0) + state.react * 0.1;
      headPivot.rotation.z = -look.x * 0.055;
      head.rotation.y = look.x * 0.13;
      neck.rotation.y = look.x * 0.2 + sway * 0.5;
      neck.rotation.x = -look.y * 0.1;

      eyes.forEach(({ pupil }) => {
        pupil.position.x = look.x * 0.026;
        pupil.position.y = -look.y * 0.02;
      });

      bust.position.y = bob;
      bust.rotation.z = idle ? Math.sin(t * 0.42 + 0.6) * 0.003 : 0;

      // blink
      state.nextBlink -= dt;
      if (state.nextBlink <= 0) {
        state.blink = 1;
        state.nextBlink = 3.4 + Math.random() * 3.8;
      }
      let lidClose = 0;
      if (state.blink > 0) {
        state.blink = Math.max(0, state.blink - dt * 5.4);
        const close = 1 - state.blink;
        lidClose = close < 0.5 ? ease(close * 2) : 1 - ease((close - 0.5) * 2);
      }
      eyes.forEach(({ group }) => {
        group.scale.y += (1 - lidClose * 0.93 - group.scale.y) * Math.min(1, dt * 30);
      });

      // reaction decay
      if (state.react > 0) {
        state.react = Math.max(0, state.react - dt * 1.9);
        const r = state.react;
        mouth.scale.set(1 + r * 0.3, 1 + r * 1.6, 1);
        mouth.position.y = -0.235 - r * 0.012;
        brows.forEach(({ mesh, base }) => { mesh.position.y = base + r * 0.032; });
        glasses.position.z = -r * 0.012;
        head.scale.setScalar(1 + r * 0.016);
      } else {
        mouth.scale.set(1, 1, 1);
        mouth.position.y += (-0.235 - mouth.position.y) * Math.min(1, dt * 8);
        brows.forEach(({ mesh, base }) => { mesh.position.y += (base - mesh.position.y) * Math.min(1, dt * 8); });
        glasses.position.z *= 0.9;
        head.scale.setScalar(1);
      }

      if (state.ripple > 0) {
        state.ripple = Math.max(0, state.ripple - dt * 1.4);
        const p = 1 - state.ripple;
        ripple.scale.setScalar(0.55 + p * 1.7);
        ripple.material.opacity = 0.7 * (1 - p);
        ripple.position.y = 0.84 + p * 0.22;
        if (state.ripple === 0) ripple.visible = false;
      }
    }

    const render = () => renderer.render(scene, camera);

    function frame() {
      requestAnimationFrame(frame);
      if (!state.visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      state.t += dt;
      pose(dt);
      render();
    }

    if (motionOn()) {
      frame();
    } else {
      pose(0.016);
      render();
      window.addEventListener('pointermove', render, { passive: true });
    }

    const io = new IntersectionObserver((entries) => { state.visible = entries[0].isIntersecting; }, { threshold: 0.01 });
    io.observe(host);
    reduced.addEventListener?.('change', () => { if (!motionOn()) { pose(0.016); render(); } });
    document.addEventListener('visibilitychange', () => { state.visible = !document.hidden; });
  }
}

/* ==========================================================================
   NOA ORNAMENTS — stage.js
   A turned-wood workshop shelf in three dimensions.
   Snowman, nutcracker and a gift trio, built from lathed, extruded and
   tube geometry — no photographic assets, no external models.
   Work-lamp (flashlight) mode follows the pointer with a warm spot.
   ========================================================================== */

import * as THREE from "../vendor/three.module.min.js";

const stage = document.querySelector("[data-stage]");
const canvas = document.getElementById("shelfCanvas");
if (stage && canvas) init();

function init() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
  } catch (err) {
    stage.dataset.webgl = "off";
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.13;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x06231d);
  scene.fog = new THREE.FogExp2(0x06231d, 0.085);

  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  const camBase = new THREE.Vector3(-0.02, 1.62, 6.0);
  const camTarget = new THREE.Vector3(0.1, 1.12, 0);
  let frameBaseX = 0.12;
  camera.position.copy(camBase);

  /* ---------------------------------------------------------------------
     Procedural textures
     --------------------------------------------------------------------- */
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  function woodTexture({ base = "#8a5c37", dark = "#5b3a20", light = "#bb8a58", planks = 0, seed = 1 } = {}) {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext("2d");
    let s = seed * 9301 + 49297;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 1024, 512);

    // broad tonal bands
    for (let i = 0; i < 26; i++) {
      const y = rnd() * 512;
      const g = ctx.createLinearGradient(0, y, 0, y + 40 + rnd() * 80);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(0.5, i % 2 ? "rgba(255,235,200,0.045)" : "rgba(30,12,0,0.06)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, y, 1024, 120);
    }

    // grain lines
    for (let i = 0; i < 260; i++) {
      const y0 = rnd() * 512;
      const amp = 2 + rnd() * 7;
      const freq = 0.006 + rnd() * 0.02;
      ctx.beginPath();
      for (let x = -8; x <= 1032; x += 8) {
        const y = y0 + Math.sin(x * freq + i * 1.7) * amp + Math.sin(x * 0.0027 + i) * amp * 0.7;
        if (x === -8) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 3 === 0 ? dark : light;
      ctx.globalAlpha = 0.05 + rnd() * 0.14;
      ctx.lineWidth = 0.5 + rnd() * 1.7;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // knots
    for (let k = 0; k < 4; k++) {
      const x = 90 + rnd() * 840;
      const y = 70 + rnd() * 370;
      for (let r = 34; r > 2; r -= 3) {
        ctx.beginPath();
        ctx.ellipse(x, y, r * 0.42, r, 0, 0, Math.PI * 2);
        ctx.strokeStyle = dark;
        ctx.globalAlpha = 0.05 + rnd() * 0.1;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    if (planks) {
      ctx.strokeStyle = "rgba(18,8,2,0.55)";
      ctx.lineWidth = 3;
      for (let p = 1; p < planks; p++) {
        const x = (1024 / planks) * p;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + (rnd() - 0.5) * 4, 512);
        ctx.stroke();
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const shelfTex = woodTexture({ base: "#5a3c23", dark: "#2f1c0e", light: "#8a6039", seed: 3 });
  shelfTex.repeat.set(3, 1);
  const backTex = woodTexture({ base: "#33251a", dark: "#1c120a", light: "#54402c", planks: 7, seed: 9 });
  backTex.repeat.set(1, 1);

  function woodMat(opts = {}) {
    return new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0.02, ...opts });
  }
  const matShelf = woodMat({ map: shelfTex, color: 0xe4e4e4, roughness: 0.7 });
  const matBack = woodMat({ map: backTex, color: 0x828282, roughness: 0.95 });
  const matBrass = new THREE.MeshStandardMaterial({ color: 0xc9962f, metalness: 0.86, roughness: 0.32 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xf2b93a, metalness: 0.82, roughness: 0.28 });
  const matRuby = new THREE.MeshStandardMaterial({ color: 0x9c0f31, roughness: 0.42, metalness: 0.05 });
  const matRubyBright = new THREE.MeshStandardMaterial({ color: 0xc4153f, roughness: 0.46 });
  const matSnowPaint = new THREE.MeshStandardMaterial({ color: 0xe9eef0, roughness: 0.58 });
  const matIvory = new THREE.MeshStandardMaterial({ color: 0xe4d9c2, roughness: 0.6 });
  const matBlack = new THREE.MeshStandardMaterial({ color: 0x121a19, roughness: 0.42, metalness: 0.08 });
  const matCarrot = new THREE.MeshStandardMaterial({ color: 0xd9661c, roughness: 0.55 });
  const matWool = new THREE.MeshStandardMaterial({ color: 0xb3193f, roughness: 0.95 });
  const matTwig = new THREE.MeshStandardMaterial({ color: 0x3f2814, roughness: 0.92 });
  const matEmerald = new THREE.MeshStandardMaterial({ color: 0x0d4a3a, roughness: 0.62 });
  const matCedar = new THREE.MeshStandardMaterial({ color: 0x6a4a2c, roughness: 0.8 });

  /* ---------------------------------------------------------------------
     Shelf architecture
     --------------------------------------------------------------------- */
  const room = new THREE.Group();
  scene.add(room);

  const backboard = new THREE.Mesh(new THREE.BoxGeometry(7.4, 2.6, 0.07), matBack);
  backboard.position.set(0, 1.52, -0.62);
  backboard.receiveShadow = true;
  room.add(backboard);

  const plank = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.075, 0.66), matShelf);
  plank.position.set(0, 0.618, -0.16);
  plank.castShadow = true;
  plank.receiveShadow = true;
  room.add(plank);

  const lip = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.022, 0.03), matBrass);
  lip.position.set(0, 0.652, 0.164);
  room.add(lip);

  const shelfShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(7.4, 0.34),
    new THREE.MeshBasicMaterial({ color: 0x03120e, transparent: true, opacity: 0.55 })
  );
  shelfShadow.rotation.x = -Math.PI / 2;
  shelfShadow.position.set(0, 0.579, -0.02);
  room.add(shelfShadow);

  // brackets under the plank
  [-2.25, 2.25].forEach((x) => {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.42), matBrass);
    bracket.position.set(x, 0.46, -0.16);
    room.add(bracket);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.5), matBrass);
    arm.position.set(x, 0.33, -0.06);
    room.add(arm);
  });

  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.105),
    new THREE.MeshBasicMaterial({
      map: (() => {
        const c = document.createElement("canvas");
        c.width = 336; c.height = 84;
        const x = c.getContext("2d");
        x.fillStyle = "#0d2b22"; x.fillRect(0, 0, 336, 84);
        x.strokeStyle = "#c9962f"; x.lineWidth = 3; x.strokeRect(3, 3, 330, 78);
        x.fillStyle = "#f2c65a";
        x.font = "500 30px monospace";
        x.textAlign = "center";
        x.fillText("NOA  ·  04", 168, 42);
        x.fillStyle = "#9fb0ad";
        x.font = "400 15px monospace";
        x.fillText("RINGEBU  ·  BIRCH", 168, 66);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })()
    })
  );
  plate.position.set(0.52, 0.615, 0.181);
  room.add(plate);

  // uprights behind, faint
  [-3.1, 3.1].forEach((x) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.4, 0.09), matShelf);
    post.position.set(x, 1.6, -0.55);
    room.add(post);
  });

  /* ---------------------------------------------------------------------
     Turned snowman — one lathe profile for body + head
     --------------------------------------------------------------------- */
  const snowman = new THREE.Group();
  snowman.position.set(0.1, 0.655, 0.02);
  snowman.scale.setScalar(1.3);

  const profile = [
    [0.001, 0], [0.115, 0], [0.165, 0.008], [0.205, 0.032], [0.225, 0.075],
    [0.232, 0.125], [0.228, 0.175], [0.214, 0.222], [0.197, 0.263], [0.183, 0.296],
    [0.176, 0.322], [0.158, 0.344], [0.122, 0.362], [0.104, 0.382], [0.112, 0.402],
    [0.140, 0.427], [0.152, 0.457], [0.156, 0.495], [0.150, 0.532], [0.135, 0.565],
    [0.112, 0.592], [0.080, 0.612], [0.046, 0.624], [0.001, 0.628]
  ].map(([r, y]) => new THREE.Vector2(r, y));

  const body = new THREE.Mesh(new THREE.LatheGeometry(profile, 56), matSnowPaint);
  body.castShadow = true;
  body.receiveShadow = true;
  snowman.add(body);

  // turned groove rings
  const grooves = [
    { r: 0.222, y: 0.112, t: 0.004 },
    { r: 0.191, y: 0.256, t: 0.0038 },
    { r: 0.146, y: 0.462, t: 0.0034 }
  ];
  grooves.forEach((g) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(g.r, g.t, 8, 52), matGold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = g.y;
    ring.castShadow = true;
    snowman.add(ring);
  });

  // face
  const eyeGeo = new THREE.SphereGeometry(0.019, 16, 12);
  [-0.05, 0.05].forEach((x) => {
    const eye = new THREE.Mesh(eyeGeo, matBlack);
    eye.position.set(x, 0.505, 0.144);
    snowman.add(eye);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.005, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    glint.position.set(x + 0.006, 0.511, 0.158);
    snowman.add(glint);
  });

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.155, 18), matCarrot);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.476, 0.20);
  nose.castShadow = true;
  snowman.add(nose);

  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.005, 6, 24, Math.PI), matBlack);
  smile.rotation.set(0, 0, Math.PI);
  smile.position.set(0, 0.462, 0.152);
  snowman.add(smile);

  // coal buttons
  for (let i = 0; i < 3; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), matBlack);
    b.position.set(0, 0.30 - i * 0.085, 0.196 - i * 0.012);
    snowman.add(b);
  }

  // scarf
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.046, 12, 44), matWool);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.394, 0);
  scarf.scale.z = 0.8;
  scarf.castShadow = true;
  snowman.add(scarf);
  const scarfFold = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.022, 10, 40), matWool);
  scarfFold.rotation.x = Math.PI / 2;
  scarfFold.position.set(0, 0.362, 0);
  scarfFold.scale.z = 0.8;
  snowman.add(scarfFold);

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.24, 0.032), matWool);
  tail.position.set(0.09, 0.285, 0.148);
  tail.rotation.z = -0.16;
  tail.castShadow = true;
  snowman.add(tail);
  const tailFold = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.03), matWool);
  tailFold.position.set(0.112, 0.36, 0.152);
  tailFold.rotation.z = 0.28;
  snowman.add(tailFold);
  for (let i = 0; i < 3; i++) {
    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.055, 0.028), matWool);
    fringe.position.set(0.06 + i * 0.03, 0.163, 0.148);
    fringe.rotation.z = -0.16;
    snowman.add(fringe);
  }

  // top hat
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.15, 0.016, 36), matBlack);
  brim.position.y = 0.632;
  brim.castShadow = true;
  snowman.add(brim);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.108, 0.115, 0.185, 32), matBlack);
  crown.position.y = 0.735;
  crown.castShadow = true;
  snowman.add(crown);
  const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.117, 0.117, 0.045, 32), matRuby);
  hatBand.position.y = 0.662;
  snowman.add(hatBand);
  const hatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.108, 0.108, 0.004, 32), matBlack);
  hatTop.position.y = 0.828;
  snowman.add(hatTop);

  // twig arms
  const armGeo = new THREE.CylinderGeometry(0.009, 0.013, 0.24, 7);
  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(armGeo, matTwig);
    arm.position.set(side * 0.228, 0.335, 0.02);
    arm.rotation.z = side * -0.78;
    arm.rotation.x = 0.22;
    arm.castShadow = true;
    snowman.add(arm);
    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.009, 0.16, 6), matTwig);
    forearm.position.set(side * 0.318, 0.415, 0.03);
    forearm.rotation.z = side * -0.35;
    snowman.add(forearm);
    const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.09, 5), matTwig);
    twig.position.set(side * 0.30, 0.46, 0.03);
    twig.rotation.z = side * 0.55;
    snowman.add(twig);
  });

  // base foot, turned
  const footProfile = [
    [0.001, 0], [0.175, 0], [0.19, 0.012], [0.185, 0.03], [0.16, 0.044], [0.001, 0.05]
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const foot = new THREE.Mesh(new THREE.LatheGeometry(footProfile, 40), matGold);
  foot.position.y = 0.0;
  snowman.add(foot);

  snowman.traverse((o) => {
    if (o.isMesh) { o.userData.pick = "snowman"; }
  });
  snowman.userData.key = "snowman";
  room.add(snowman);

  /* ---------------------------------------------------------------------
     Nutcracker — turned torso, extruded jaw, painted coat
     --------------------------------------------------------------------- */
  const nut = new THREE.Group();
  nut.position.set(1.12, 0.655, 0.0);
  nut.rotation.y = -0.14;
  nut.scale.setScalar(1.24);

  // boots
  [-1, 1].forEach((side) => {
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.075, 0.19), matBlack);
    boot.position.set(side * 0.075, 0.04, 0.028);
    boot.castShadow = true;
    nut.add(boot);
    const toe = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.095, 16), matBlack);
    toe.rotation.z = Math.PI / 2;
    toe.position.set(side * 0.075, 0.04, 0.115);
    nut.add(toe);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.045, 0.20, 18), matIvory);
    leg.position.set(side * 0.075, 0.165, 0);
    leg.castShadow = true;
    nut.add(leg);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.045, 18), matRuby);
    sock.position.set(side * 0.075, 0.248, 0);
    nut.add(sock);
  });

  // torso — lathe, slightly barrel
  const torsoProfile = [
    [0.001, 0], [0.145, 0], [0.168, 0.03], [0.176, 0.09], [0.172, 0.15],
    [0.160, 0.21], [0.150, 0.25], [0.133, 0.275], [0.118, 0.29], [0.001, 0.292]
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoProfile, 40), matRuby);
  torso.position.y = 0.27;
  torso.castShadow = true;
  nut.add(torso);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.171, 0.171, 0.045, 40), matGold);
  belt.position.y = 0.40;
  nut.add(belt);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.055, 0.02), matGold);
  buckle.position.set(0, 0.40, 0.164);
  nut.add(buckle);

  // coat trim + buttons
  const placket = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.23, 0.02), matGold);
  placket.position.set(0, 0.455, 0.158);
  nut.add(placket);
  [-1, 1].forEach((side) => {
    const braid = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.2, 0.012), matGold);
    braid.position.set(side * 0.085, 0.46, 0.15);
    braid.rotation.z = side * 0.04;
    nut.add(braid);
  });

  // shoulders + epaulettes
  [-1, 1].forEach((side) => {
    const ep = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.022, 22), matGold);
    ep.position.set(side * 0.148, 0.535, 0);
    ep.rotation.z = side * 0.22;
    nut.add(ep);
    const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 10), matGold);
    tassel.position.set(side * 0.19, 0.49, 0);
    tassel.rotation.z = side * -0.2;
    nut.add(tassel);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.18, 6, 14), matRuby);
    upper.position.set(side * 0.198, 0.435, 0.01);
    upper.rotation.z = side * 0.17;
    upper.castShadow = true;
    nut.add(upper);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.045, 16), matGold);
    cuff.position.set(side * 0.205, 0.327, 0.01);
    nut.add(cuff);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), matIvory);
    hand.position.set(side * 0.208, 0.288, 0.012);
    hand.castShadow = true;
    nut.add(hand);
  });

  // neck + head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.07, 0.05, 20), matIvory);
  neck.position.y = 0.575;
  nut.add(neck);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.225, 0.215, 0.195), matIvory);
  head.position.y = 0.705;
  head.castShadow = true;
  nut.add(head);

  // jaw, hinged at the back
  const jawPivot = new THREE.Group();
  jawPivot.position.set(0, 0.655, -0.09);
  jawPivot.rotation.x = 0.13;
  nut.add(jawPivot);
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.232, 0.062, 0.20), matIvory);
  jaw.position.set(0, -0.048, 0.1);
  jawPivot.add(jaw);
  const chin = new THREE.Mesh(new THREE.BoxGeometry(0.226, 0.036, 0.03), matIvory);
  chin.position.set(0, -0.088, 0.196);
  jawPivot.add(chin);
  for (let i = 0; i < 5; i++) {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.028, 0.014), new THREE.MeshStandardMaterial({ color: 0xf7f4e8, roughness: 0.35 }));
    tooth.position.set(-0.078 + i * 0.039, -0.002, 0.19);
    jawPivot.add(tooth);
  }
  for (let i = 0; i < 5; i++) {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.026, 0.012), new THREE.MeshStandardMaterial({ color: 0xf7f4e8, roughness: 0.35 }));
    tooth.position.set(-0.078 + i * 0.039, 0.63, 0.19);
    nut.add(tooth);
  }

  // moustache
  [-1, 1].forEach((side) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.03, 0.032), new THREE.MeshStandardMaterial({ color: 0xf6f1e4, roughness: 0.7 }));
    m.position.set(side * 0.05, 0.677, 0.108);
    m.rotation.z = side * -0.24;
    nut.add(m);
  });

  // coat buttons, both sides
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 3; i++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), matGold);
      btn.position.set(side * 0.056, 0.505 - i * 0.048, 0.154 - i * 0.004);
      nut.add(btn);
    }
  });

  // eyes + nose
  [-1, 1].forEach((side) => {
    const white = new THREE.Mesh(new THREE.SphereGeometry(0.033, 16, 12), new THREE.MeshStandardMaterial({ color: 0xf6f1e4, roughness: 0.4 }));
    white.position.set(side * 0.056, 0.745, 0.098);
    white.scale.z = 0.55;
    nut.add(white);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 10), matBlack);
    pupil.position.set(side * 0.058, 0.745, 0.118);
    nut.add(pupil);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.012, 0.012), matBlack);
    brow.position.set(side * 0.062, 0.792, 0.1);
    brow.rotation.z = side * -0.12;
    nut.add(brow);
  });
  const noseN = new THREE.Mesh(new THREE.SphereGeometry(0.026, 14, 10), matCarrot);
  noseN.position.set(0, 0.712, 0.115);
  nut.add(noseN);

  // hat
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.152, 0.018, 32), matBlack);
  hatBrim.position.y = 0.823;
  nut.add(hatBrim);
  const hatBody = new THREE.Mesh(new THREE.CylinderGeometry(0.126, 0.138, 0.26, 32), matBlack);
  hatBody.position.y = 0.958;
  hatBody.castShadow = true;
  nut.add(hatBody);
  const hatBandN = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 32), matGold);
  hatBandN.position.y = 0.85;
  nut.add(hatBandN);
  const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 18), matGold);
  badge.rotation.x = Math.PI / 2;
  badge.position.set(0, 0.9, 0.132);
  nut.add(badge);

  nut.traverse((o) => {
    if (o.isMesh) o.userData.pick = "nutcracker";
  });
  nut.userData.key = "nutcracker";
  room.add(nut);

  /* ---------------------------------------------------------------------
     Gift trio — wrapped boxes, ribbon, tube-curl bows, tags
     --------------------------------------------------------------------- */
  const gifts = new THREE.Group();
  gifts.position.set(2.12, 0.655, 0.02);
  gifts.scale.setScalar(1.22);

  function ribbonBand(w, h, d, mat) {
    const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.BoxGeometry(w * 0.14, h + 0.006, d + 0.006), mat);
    const b = new THREE.Mesh(new THREE.BoxGeometry(w + 0.006, h + 0.006, d * 0.14), mat);
    a.castShadow = b.castShadow = true;
    g.add(a, b);
    return g;
  }

  function bow(mat, scale = 1) {
    const g = new THREE.Group();
    for (let i = 0; i < 2; i++) {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.055 * scale, 0.016 * scale, 10, 28), mat);
      loop.rotation.y = Math.PI / 2;
      loop.rotation.z = i ? 0.5 : -0.5;
      loop.position.set(i ? 0.04 * scale : -0.04 * scale, 0.045 * scale, 0);
      loop.scale.y = 0.72;
      loop.castShadow = true;
      g.add(loop);
    }
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.026 * scale, 14, 10), mat);
    g.add(knot);
    // curled tails
    [-1, 1].forEach((side) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(side * 0.05 * scale, -0.05 * scale, 0.02),
        new THREE.Vector3(side * 0.10 * scale, -0.10 * scale, 0.03),
        new THREE.Vector3(side * 0.14 * scale, -0.15 * scale, 0.0)
      ]);
      const tail = new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 0.014 * scale, 8, false), mat);
      tail.castShadow = true;
      g.add(tail);
    });
    return g;
  }

  function giftBox({ x, y, z, w, h, d, paper, ribbon, rot = 0, bowScale = 1 }) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rot;
    const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), paper);
    box.position.y = h / 2;
    box.castShadow = true;
    box.receiveShadow = true;
    g.add(box);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.012, 0.022, d + 0.012), paper);
    lid.position.y = h + 0.005;
    g.add(lid);
    const band = ribbonBand(w, h, d, ribbon);
    band.position.y = h / 2;
    g.add(band);
    const b = bow(ribbon, bowScale);
    b.position.y = h + 0.02;
    g.add(b);
    return g;
  }

  const gift1 = giftBox({ x: -0.22, y: 0, z: 0.02, w: 0.38, h: 0.26, d: 0.34, paper: matEmerald, ribbon: matGold, rot: 0.1, bowScale: 1.15 });
  const gift2 = giftBox({ x: 0.14, y: 0, z: 0.09, w: 0.28, h: 0.2, d: 0.26, paper: matRuby, ribbon: matGold, rot: -0.24, bowScale: 0.9 });
  const gift3 = giftBox({ x: -0.2, y: 0.283, z: 0.02, w: 0.24, h: 0.17, d: 0.21, paper: matSnowPaint, ribbon: matRubyBright, rot: -0.16, bowScale: 0.85 });
  gifts.add(gift1, gift2, gift3);

  // swing tag on the bottom box
  const tag = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.045, 0.005), matIvory);
  tag.position.set(-0.42, 0.15, 0.19);
  tag.rotation.z = -0.2;
  tag.rotation.y = 0.3;
  gifts.add(tag);
  const tagString = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.004, 6, 16), matGold);
  tagString.position.set(-0.395, 0.195, 0.175);
  tagString.rotation.set(0.4, 0.3, 0.5);
  gifts.add(tagString);

  gifts.traverse((o) => {
    if (o.isMesh) o.userData.pick = "gifts";
  });
  gifts.userData.key = "gifts";
  room.add(gifts);

  /* ---------------------------------------------------------------------
     Small shelf incidentals: brass eyelets + string of tiny lamps
     --------------------------------------------------------------------- */
  const wireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-3.2, 1.85, -0.55),
    new THREE.Vector3(-1.6, 1.74, -0.55),
    new THREE.Vector3(0, 1.8, -0.55),
    new THREE.Vector3(1.8, 1.72, -0.55),
    new THREE.Vector3(3.2, 1.85, -0.55)
  ]);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(wireCurve, 60, 0.004, 5, false), matBrass);
  room.add(wire);
  const bulbGeo = new THREE.SphereGeometry(0.016, 10, 8);
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffd88a, emissive: 0xffb347, emissiveIntensity: 2.6 });
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 64;
  const gctx = glowCanvas.getContext("2d");
  const gg = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gg.addColorStop(0, "rgba(255,214,140,0.9)");
  gg.addColorStop(0.4, "rgba(251,191,36,0.28)");
  gg.addColorStop(1, "rgba(251,191,36,0)");
  gctx.fillStyle = gg;
  gctx.fillRect(0, 0, 64, 64);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  for (let i = 0; i <= 12; i++) {
    const p = wireCurve.getPoint(i / 12);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.copy(p).add(new THREE.Vector3(0, -0.025, 0));
    room.add(bulb);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.75
    }));
    glow.scale.setScalar(0.16);
    glow.position.copy(bulb.position);
    room.add(glow);
  }

  /* ---------------------------------------------------------------------
     A few workshop things on the same plank
     --------------------------------------------------------------------- */
  // ribbon spool, right of the gifts
  const spool = new THREE.Group();
  spool.position.set(2.95, 0.664, 0.06);
  const spoolCore = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.14, 22), matShelf);
  spoolCore.rotation.z = Math.PI / 2;
  spoolCore.position.y = 0.08;
  spool.add(spoolCore);
  const spoolRibbon = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.1, 30), matRuby);
  spoolRibbon.rotation.z = Math.PI / 2;
  spoolRibbon.position.y = 0.08;
  spool.add(spoolRibbon);
  room.add(spool);

  // paint tin, far left behind the copy
  const tin = new THREE.Group();
  tin.position.set(-1.15, 0.664, -0.06);
  const tinBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.105, 0.17, 28), new THREE.MeshStandardMaterial({ color: 0x2c4a42, roughness: 0.55, metalness: 0.4 }));
  tinBody.position.y = 0.085;
  tin.add(tinBody);
  const tinRim = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.012, 8, 30), matBrass);
  tinRim.rotation.x = Math.PI / 2;
  tinRim.position.y = 0.17;
  tin.add(tinRim);
  const brush = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.3, 8), matShelf);
  brush.position.set(0.06, 0.29, 0.02);
  brush.rotation.z = -0.22;
  tin.add(brush);
  room.add(tin);

  /* ---------------------------------------------------------------------
     A small upper shelf for depth: cedar boxes, a bell, one candle
     --------------------------------------------------------------------- */
  const upper = new THREE.Group();
  upper.position.set(2.3, 2.26, -0.42);
  room.add(upper);

  const upperPlank = new THREE.Mesh(
    new THREE.BoxGeometry(2.76, 0.055, 0.34),
    new THREE.MeshStandardMaterial({ map: shelfTex, color: 0x8f8f8f, roughness: 0.78 })
  );
  upperPlank.position.set(0, 0, 0);
  upper.add(upperPlank);
  const upperLip = new THREE.Mesh(new THREE.BoxGeometry(2.76, 0.014, 0.02), matBrass);
  upperLip.position.set(0, 0.033, 0.172);
  upper.add(upperLip);

  const miniBox = (x, y, z, w, h, d, mat, rot = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = rot;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    b.position.y = h / 2;
    g.add(b);
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(w * 0.12, h + 0.004, d + 0.004), matGold);
    ribbon.position.y = h / 2;
    g.add(ribbon);
    upper.add(g);
    return g;
  };
  miniBox(-0.95, 0.027, 0.02, 0.2, 0.15, 0.19, matCedar, 0.1);
  miniBox(-0.74, 0.027, 0.04, 0.16, 0.11, 0.15, matEmerald, -0.2);
  miniBox(-0.9, 0.177, 0.03, 0.15, 0.1, 0.13, matRuby, 0.24);

  // brass bell
  const bellProfile = [
    [0.001, 0], [0.075, 0], [0.085, 0.012], [0.07, 0.03], [0.052, 0.05],
    [0.046, 0.085], [0.045, 0.12], [0.026, 0.14], [0.001, 0.145]
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const bell = new THREE.Mesh(new THREE.LatheGeometry(bellProfile, 30), matGold);
  bell.position.set(0.0, 0.028, 0.02);
  upper.add(bell);
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), matBrass);
  clapper.position.set(0.0, 0.02, 0.02);
  upper.add(clapper);

  // candle
  const candleDish = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.018, 24), matBrass);
  candleDish.position.set(0.78, 0.036, 0.02);
  upper.add(candleDish);
  const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, 0.16, 20), matIvory);
  candle.position.set(0.78, 0.126, 0.02);
  upper.add(candle);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.055, 10), new THREE.MeshBasicMaterial({ color: 0xffcf7a }));
  flame.position.set(0.78, 0.235, 0.02);
  upper.add(flame);
  const flameLight = new THREE.PointLight(0xffb75e, 1.6, 1.6, 1.8);
  flameLight.position.set(0.78, 0.26, 0.06);
  upper.add(flameLight);

  /* ---------------------------------------------------------------------
     Snow
     --------------------------------------------------------------------- */
  const snowCount = reduced ? 260 : (window.innerWidth < 700 ? 520 : 1000);
  const snowGeo = new THREE.BufferGeometry();
  const snowPos = new Float32Array(snowCount * 3);
  const snowSpeed = new Float32Array(snowCount);
  const snowPhase = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 7;
    snowPos[i * 3 + 1] = Math.random() * 3.2;
    snowPos[i * 3 + 2] = -0.4 + Math.random() * 2.2;
    snowSpeed[i] = 0.03 + Math.random() * 0.09;
    snowPhase[i] = Math.random() * Math.PI * 2;
  }
  snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));

  const flakeCanvas = document.createElement("canvas");
  flakeCanvas.width = flakeCanvas.height = 64;
  const fctx = flakeCanvas.getContext("2d");
  const grad = fctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(240,248,255,0.75)");
  grad.addColorStop(1, "rgba(240,248,255,0)");
  fctx.fillStyle = grad;
  fctx.fillRect(0, 0, 64, 64);
  const flakeTex = new THREE.CanvasTexture(flakeCanvas);

  const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({
    size: 0.032,
    map: flakeTex,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  }));
  snow.frustumCulled = false;
  scene.add(snow);

  /* ---------------------------------------------------------------------
     Lights
     --------------------------------------------------------------------- */
  const hemi = new THREE.HemisphereLight(0x9fd8c8, 0x03120e, 0.58);
  scene.add(hemi);

  const key = new THREE.SpotLight(0xffe4bd, 95, 14, 0.72, 0.55, 1.3);
  key.position.set(0.4, 3.4, 2.6);
  key.target.position.set(1.0, 0.8, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0008;
  scene.add(key, key.target);

  const fill = new THREE.DirectionalLight(0xa9ccff, 2.0);
  fill.position.set(-3.4, 2.2, 2.4);
  scene.add(fill);

  const rim = new THREE.SpotLight(0xe11d48, 45, 12, 0.8, 0.6, 1.4);
  rim.position.set(3.2, 1.9, -1.4);
  rim.target.position.set(1.2, 0.9, 0);
  scene.add(rim, rim.target);

  const warmPool = new THREE.PointLight(0xfbbf24, 4.5, 3.2, 1.6);
  warmPool.position.set(0.1, 1.4, 0.7);
  scene.add(warmPool);

  const lamp = new THREE.SpotLight(0xffdca8, 0, 9, 0.34, 0.68, 1.35);
  lamp.position.set(1.2, 2.0, 2.2);
  lamp.target.position.set(1.2, 0.9, 0);
  lamp.castShadow = false;
  scene.add(lamp, lamp.target);

  /* ---------------------------------------------------------------------
     Interaction: drag the shelf, pick a figure, work-lamp mode
     --------------------------------------------------------------------- */
  const pickables = [];
  room.traverse((o) => { if (o.isMesh) pickables.push(o); });

  const pointer = new THREE.Vector2(0, 0);
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.15);
  const hitPoint = new THREE.Vector3();

  let dragging = false;
  let dragStartX = 0;
  let dragStartRot = 0;
  let dragRot = 0;
  let dragMoved = 0;
  let lastInteraction = performance.now();
  let flashlight = false;
  let selected = "snowman";
  let hovered = null;
  let active = true;

  const selectionRing = new THREE.Mesh(
    new THREE.RingGeometry(0.24, 0.265, 64),
    new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.8, side: THREE.DoubleSide })
  );
  selectionRing.rotation.x = -Math.PI / 2;
  selectionRing.position.set(snowman.position.x, 0.662, 0.02);
  room.add(selectionRing);

  const focus = { snowman: 0.1, nutcracker: 1.12, gifts: 2.12 };
  let targetShift = 0.1;

  function setSelected(key, announce) {
    if (!(key in focus)) return;
    selected = key;
    document.querySelectorAll("[data-shelf]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-shelf") === key));
    });
    stage.dataset.selected = key;
    targetShift = focus[key];
    const counter = document.querySelector(".shelf-pick__count");
    if (counter) {
      const index = Object.keys(focus).indexOf(key) + 1;
      counter.textContent = `0${index} / 03`;
    }
    if (announce) {
      window.Noa?.sound?.knock(key === "nutcracker" ? 170 : key === "gifts" ? 210 : 240);
    }
  }

  function resetView() {
    dragRot = 0;
    dragMoved = 0;
    targetShift = focus[selected];
    if (stage) stage.classList.remove("is-flashlight");
    flashlight = false;
    document.querySelectorAll("[data-flashlight]").forEach((b) => b.setAttribute("aria-pressed", "false"));
    lamp.intensity = 0;
    hemi.intensity = 0.58;
    key.intensity = 95;
    fill.intensity = 2.0;
    rim.intensity = 45;
    warmPool.intensity = 4.5;
    flameLight.intensity = 1.6;
    window.Noa?.toast?.({ title: "Shelf reset", text: "Back to the three figures, lamp off." });
  }

  function setFlashlight(next) {
    flashlight = next;
    if (stage) stage.classList.toggle("is-flashlight", next);
    document.querySelectorAll("[data-flashlight]").forEach((b) => {
      b.setAttribute("aria-pressed", String(next));
      const label = b.querySelector("[data-flashlight-label]");
      if (label) label.textContent = next ? "Lamp on" : "Work lamp";
    });
    if (!next) lamp.intensity = 0;
    window.Noa?.sound?.knock(next ? 300 : 180);
  }

  document.querySelectorAll("[data-shelf]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setSelected(btn.getAttribute("data-shelf"), true);
      lastInteraction = performance.now();
    });
  });

  document.querySelectorAll("[data-flashlight]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setFlashlight(!flashlight);
      lastInteraction = performance.now();
    });
  });

  document.querySelectorAll("[data-shelf-reset]").forEach((btn) => {
    btn.addEventListener("click", resetView);
  });

  function updatePointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    stage.style.setProperty("--fx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    stage.style.setProperty("--fy", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  }

  canvas.addEventListener("pointermove", (event) => {
    updatePointer(event);
    if (dragging) {
      const dx = event.clientX - dragStartX;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      dragRot = THREE.MathUtils.clamp(dragStartRot + dx * 0.0045, -0.62, 0.62);
      lastInteraction = performance.now();
    } else {
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      const pick = hits.find((h) => h.object.userData.pick)?.object.userData.pick || null;
      if (pick !== hovered) {
        hovered = pick;
        canvas.style.cursor = pick ? "pointer" : "grab";
      }
      if (flashlight) {
        if (raycaster.ray.intersectPlane(plane, hitPoint)) {
          lamp.position.set(hitPoint.x, hitPoint.y + 0.62, hitPoint.z + 1.55);
          lamp.target.position.set(hitPoint.x, hitPoint.y, hitPoint.z);
          lamp.target.updateMatrixWorld();
        }
      }
    }
  }, { passive: true });

  canvas.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    dragging = true;
    dragStartX = event.clientX;
    dragStartRot = dragRot;
    dragMoved = 0;
    canvas.classList.add("is-dragging");
    canvas.setPointerCapture?.(event.pointerId);
    updatePointer(event);
  });

  canvas.addEventListener("pointerup", (event) => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove("is-dragging");
    if (dragMoved < 6) {
      updatePointer(event);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      const pick = hits.find((h) => h.object.userData.pick)?.object.userData.pick;
      if (pick) setSelected(pick, true);
    }
    lastInteraction = performance.now();
  });

  canvas.addEventListener("pointerleave", () => {
    dragging = false;
    canvas.classList.remove("is-dragging");
    hovered = null;
    if (!flashlight) lamp.intensity = 0;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && flashlight) setFlashlight(false);
  });

  /* expose a testing hook, and a public shelf API */
  window.NoaShelf = {
    select: (key) => setSelected(key, false),
    flashlight: (v) => setFlashlight(Boolean(v)),
    reset: resetView,
    state: () => ({ selected, flashlight, dragRot, webgl: renderer.getContext() ? "on" : "off" })
  };

  /* ---------------------------------------------------------------------
     Layout
     --------------------------------------------------------------------- */
  const viewport = stage.querySelector(".stage__viewport") || stage;

  function resize() {
    const rect = viewport.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    const aspect = w / h;
    renderer.setSize(w, h, false);
    camera.aspect = aspect;

    if (w < 700) {
      camera.fov = 45;
      camBase.set(1.28, 1.78, 5.3);
      camTarget.set(1.28, 1.18, 0);
      frameBaseX = 1.28;
    } else if (h < 520) {
      camera.fov = 42;
      camBase.set(-0.25, 1.6, 5.4);
      camTarget.set(0.25, 1.12, 0);
      frameBaseX = 0.25;
    } else if (w < 1100) {
      camera.fov = 40;
      camBase.set(-0.05, 1.66, 5.9);
      camTarget.set(0.15, 1.12, 0);
      frameBaseX = 0.15;
    } else {
      camera.fov = 38;
      camBase.set(-0.02, 1.64, 5.7);
      camTarget.set(0.15, 1.16, 0);
      frameBaseX = 0.12;
    }
    camera.updateProjectionMatrix();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(viewport);
  resize();

  /* ---------------------------------------------------------------------
     Render loop
     --------------------------------------------------------------------- */
  const clock = new THREE.Clock();
  let elapsed = 0;

  const io = new IntersectionObserver((entries) => {
    active = entries.some((e) => e.isIntersecting);
  }, { threshold: 0.02 });
  io.observe(stage);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) active = false;
    else if (stage.getBoundingClientRect().top < window.innerHeight) active = true;
  });

  function frame() {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (active) {
      elapsed += dt;
      const now = performance.now();

      // shelf turning: drag, then a slow settle back to a gentle idle sway
      if (!dragging && now - lastInteraction > 2600) {
        dragRot *= 1 - Math.min(1, dt * 0.8);
      }
      const sway = reduced ? 0 : Math.sin(elapsed * 0.32) * 0.06;
      const rotY = dragRot + sway;
      snowman.rotation.y = rotY * 0.9;
      nut.rotation.y = -0.14 + rotY * 0.8;
      gifts.rotation.y = rotY * 1.05;

      // snow
      if (!reduced) {
        const pos = snowGeo.attributes.position.array;
        for (let i = 0; i < snowCount; i++) {
          pos[i * 3 + 1] -= snowSpeed[i] * dt;
          pos[i * 3] += Math.sin(elapsed * 0.6 + snowPhase[i]) * 0.0016;
          if (pos[i * 3 + 1] < 0.05) {
            pos[i * 3 + 1] = 3.1 + Math.random() * 0.4;
            pos[i * 3] = (Math.random() - 0.5) * 7;
          }
        }
        snowGeo.attributes.position.needsUpdate = true;
      }

      // camera parallax and selection framing
      const px = reduced ? 0 : pointer.x * 0.1;
      const py = reduced ? 0 : pointer.y * 0.06;
      const wantedX = camBase.x + px;
      const wantedY = camBase.y + py;
      camera.position.x += (wantedX - camera.position.x) * Math.min(1, dt * 3.2);
      camera.position.y += (wantedY - camera.position.y) * Math.min(1, dt * 3.2);
      camera.position.z += (camBase.z - camera.position.z) * Math.min(1, dt * 2.6);

      camTarget.x += (frameBaseX + targetShift * 0.18 - camTarget.x) * Math.min(1, dt * 2.2);
      camera.lookAt(camTarget);

      // lamp / ambient blend
      const wantLamp = flashlight ? 130 : 0;
      lamp.intensity += (wantLamp - lamp.intensity) * Math.min(1, dt * 5);
      const dim = flashlight ? 0.045 : 0.58;
      hemi.intensity += (dim - hemi.intensity) * Math.min(1, dt * 3.4);
      const keyWant = flashlight ? 1.5 : 95;
      key.intensity += (keyWant - key.intensity) * Math.min(1, dt * 3.4);
      const fillWant = flashlight ? 0.06 : 2.0;
      fill.intensity += (fillWant - fill.intensity) * Math.min(1, dt * 3.4);
      const rimWant = flashlight ? 2.5 : 45;
      rim.intensity += (rimWant - rim.intensity) * Math.min(1, dt * 3.4);
      const poolWant = flashlight ? 0.35 : 4.5;
      warmPool.intensity += (poolWant - warmPool.intensity) * Math.min(1, dt * 3.4);
      const flameWant = flashlight ? 0.15 : 1.6;
      flameLight.intensity += (flameWant - flameLight.intensity) * Math.min(1, dt * 3.4);

      // ring follows selection
      selectionRing.position.x += (focus[selected] - selectionRing.position.x) * Math.min(1, dt * 5);
      selectionRing.material.opacity = 0.55 + Math.sin(elapsed * 2.2) * 0.16;

      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
  }

  setSelected("snowman", false);
  requestAnimationFrame(frame);

  // Face WebGL loss gracefully
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    stage.dataset.webgl = "off";
  });

  // Keep the lamp target for the first pointer position
  lamp.target.updateMatrixWorld();
}

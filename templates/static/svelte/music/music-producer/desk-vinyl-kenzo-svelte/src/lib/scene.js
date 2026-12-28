// Scene assembly: every mesh on Kenzo Sato's vinyl console desk, built from the procedural
// Canvas 2D textures in textures.js. Returns the scene, the animation handles the stage
// drives, the lights that follow the voicing, and the list of meshes that carry a
// `userData.hit` for raycasting.
import * as THREE from 'three';
import { LAYOUT, propsLayout } from './layout.js';

const L = LAYOUT;
const DK = L.deck;
const EQ = L.eq;

/* ---------------------------------------------------------------- helpers */

// Rounded plate extruded along +Y, bottom at y = 0, top at y = h.
// Caps (group 0) get a planar top-down UV: u = x/w+0.5, v = 1 at -z (image top = up-screen).
export function plateGeo(w, d, h, r = 0.1, bevel = 0.02) {
  const b = Math.min(bevel, h * 0.45, r * 0.45);
  const hw = w / 2 - b;
  const hd = d / 2 - b;
  const rr = Math.max(0.01, r - b);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + rr, -hd);
  shape.lineTo(hw - rr, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + rr);
  shape.lineTo(hw, hd - rr);
  shape.quadraticCurveTo(hw, hd, hw - rr, hd);
  shape.lineTo(-hw + rr, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - rr);
  shape.lineTo(-hw, -hd + rr);
  shape.quadraticCurveTo(-hw, -hd, -hw + rr, -hd);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.001, h - 2 * b),
    bevelEnabled: true,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 2,
    curveSegments: 10,
    steps: 1,
  });
  geo.translate(0, 0, b);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    uv.setXY(i, (x + w / 2) / w, (d / 2 - z) / d);
  }
  uv.needsUpdate = true;
  geo.clearGroups();
  const count = pos.count;
  const idx = geo.index ? geo.index.count : count;
  geo.addGroup(0, idx, 0);
  geo.addGroup(0, 0, 1);
  return geo;
}

function std(opts) {
  return new THREE.MeshStandardMaterial(opts);
}

// flat circle lying on the desk, UV upright (canvas top = up-screen / −z)
function discGeo(r, seg = 64) {
  const g = new THREE.CircleGeometry(r, seg);
  g.rotateX(-Math.PI / 2);
  return g;
}

function planeUp(w, d) {
  const g = new THREE.PlaneGeometry(w, d);
  g.rotateX(-Math.PI / 2);
  return g;
}

/* ------------------------------------------------------------------ scene */

export function buildScene(T, info) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x130f0d);

  const root = new THREE.Group();
  scene.add(root);

  const hitMeshes = [];
  const hit = (mesh, data) => {
    mesh.userData = Object.assign({}, mesh.userData, data);
    hitMeshes.push(mesh);
    return mesh;
  };
  const padMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });

  /* ----------------------------------------------------------- desk ground */

  // dark outer floor so the portrait frame never runs out of desk
  const floor = new THREE.Mesh(
    planeUp(80, 80),
    std({ color: 0x171210, roughness: 0.86, metalness: 0.04 }),
  );
  floor.position.set(0, -0.012, 0.6);
  floor.receiveShadow = true;
  root.add(floor);

  const deskMat = std({ map: T.desk, roughness: 0.62, metalness: 0.06, envMapIntensity: 0.35 });
  const desk = new THREE.Mesh(planeUp(30, 26.25), deskMat);
  desk.position.set(0.05, 0, 1.6);
  desk.receiveShadow = true;
  root.add(desk);

  /* --------------------------------------------------------- 1. turntable */

  const deckGroup = new THREE.Group();
  root.add(deckGroup);

  const deckSideMat = std({ map: T.walnutSide, roughness: 0.55, metalness: 0.08, envMapIntensity: 0.4 });
  const steelBright = std({ color: 0xbfc6cd, roughness: 0.28, metalness: 0.9, envMapIntensity: 1.0 });
  const steelDark = std({ color: 0x6f767d, roughness: 0.36, metalness: 0.85, envMapIntensity: 0.9 });
  const charcoalMat = std({ color: 0x1c1f24, roughness: 0.5, metalness: 0.35, envMapIntensity: 0.5 });
  const charcoalSoft = std({ color: 0x22262b, roughness: 0.62, metalness: 0.25, envMapIntensity: 0.4 });

  // foot plate (steel) + plinth (walnut sides, charcoal printed top)
  const foot = new THREE.Mesh(plateGeo(DK.w + 0.14, DK.d + 0.14, 0.06, 0.2, 0.018), [steelDark, steelDark]);
  foot.position.y = 0;
  foot.castShadow = true;
  foot.receiveShadow = true;
  hit(foot, { hit: 'deck' });
  deckGroup.add(foot);

  const TOP = 0.6;
  const plinth = new THREE.Mesh(plateGeo(DK.w, DK.d, TOP - 0.055, 0.18, 0.035), [
    std({ map: T.deckTop, roughness: 0.48, metalness: 0.32, envMapIntensity: 0.55 }),
    deckSideMat,
  ]);
  plinth.position.y = 0.055;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  hit(plinth, { hit: 'deck' });
  deckGroup.add(plinth);

  // speed buttons (decorative, still part of the deck hit area)
  const speedXs = [-2.68, -2.14];
  speedXs.forEach((sx, i) => {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.06, 28), i === 0 ? steelBright : steelDark);
    btn.position.set(sx, TOP + 0.03, 1.78);
    btn.castShadow = true;
    hit(btn, { hit: 'deck' });
    deckGroup.add(btn);
    if (i === 0) {
      const led = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.015, 16), new THREE.MeshBasicMaterial({ color: 0xf5a623, toneMapped: false }));
      led.position.set(sx + 0.2, TOP + 0.012, 1.92);
      deckGroup.add(led);
    }
  });

  // pitch slider cap (decorative)
  const pitchCap = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.3), [steelDark, steelDark, std({ map: T.faderCap, roughness: 0.4, metalness: 0.3 }), steelDark, steelDark, steelDark]);
  pitchCap.position.set(2.32, TOP + 0.06, 1.4);
  pitchCap.castShadow = true;
  hit(pitchCap, { hit: 'deck' });
  deckGroup.add(pitchCap);

  // ---- platter (rotates) ----
  const platterGroup = new THREE.Group();
  platterGroup.position.set(DK.platter.x, TOP, DK.platter.z);
  deckGroup.add(platterGroup);

  const PR = DK.platter.r;
  const platterRimMat = std({ map: T.platterRim, roughness: 0.34, metalness: 0.88, envMapIntensity: 0.95 });
  const feltMat = std({ color: 0x1a1d21, roughness: 0.96, metalness: 0.02 });
  const platterBody = new THREE.Mesh(new THREE.CylinderGeometry(PR, PR - 0.02, 0.2, 80, 1, false), [platterRimMat, feltMat, charcoalMat]);
  platterBody.position.y = 0.1;
  platterBody.castShadow = true;
  platterBody.receiveShadow = true;
  hit(platterBody, { hit: 'deck' });
  platterGroup.add(platterBody);

  // slipmat
  const slip = new THREE.Mesh(new THREE.CylinderGeometry(PR - 0.1, PR - 0.1, 0.03, 72), feltMat);
  slip.position.y = 0.215;
  platterGroup.add(slip);

  // record
  const recordGroup = new THREE.Group();
  recordGroup.position.y = 0.232;
  platterGroup.add(recordGroup);
  const RR = DK.recordR;
  const grooveMat = std({ map: T.grooves, color: 0xffffff, roughness: 0.3, metalness: 0.42, envMapIntensity: 0.7 });
  const vinylSide = std({ color: 0x0e0f12, roughness: 0.4, metalness: 0.3 });
  const recordBody = new THREE.Mesh(new THREE.CylinderGeometry(RR, RR, 0.04, 96, 1, false), [vinylSide, grooveMat, vinylSide]);
  recordBody.position.y = 0.02;
  recordBody.castShadow = true;
  recordBody.receiveShadow = true;
  hit(recordBody, { hit: 'deck' });
  recordGroup.add(recordBody);

  const labelMat = std({ map: T.labels[0], roughness: 0.56, metalness: 0.02, emissive: 0xffffff, emissiveMap: T.labels[0], emissiveIntensity: 0.1 });
  const labelMesh = new THREE.Mesh(discGeo(0.58, 64), labelMat);
  labelMesh.position.y = 0.043;
  hit(labelMesh, { hit: 'deck' });
  recordGroup.add(labelMesh);

  // strobe dot ring on the slipmat: spins with the platter so rotation reads from above
  const strobeRingMat = new THREE.MeshBasicMaterial({ map: T.strobeRing, transparent: true, depthWrite: false, toneMapped: false });
  const strobeRing = new THREE.Mesh(new THREE.RingGeometry(1.545, 1.665, 96, 1), strobeRingMat);
  strobeRing.rotation.x = -Math.PI / 2;
  strobeRing.position.y = 0.246;
  strobeRing.renderOrder = 1;
  platterGroup.add(strobeRing);

  // spindle
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, 0.16, 20), steelBright);
  spindle.position.y = 0.05 + 0.08;
  recordGroup.add(spindle);

  // sheen (static, does not rotate with the record)
  const sheenMat = new THREE.MeshBasicMaterial({ map: T.sheen, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const sheenMesh = new THREE.Mesh(discGeo(RR, 64), sheenMat);
  sheenMesh.position.set(DK.platter.x, TOP + 0.232 + 0.046, DK.platter.z);
  sheenMesh.renderOrder = 2;
  deckGroup.add(sheenMesh);

  // ---- tonearm ----
  const AX = DK.arm.x;
  const AZ = DK.arm.z;
  const armBaseGrp = new THREE.Group();
  armBaseGrp.position.set(AX, TOP, AZ);
  deckGroup.add(armBaseGrp);

  const armBasePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.08, 40), steelDark);
  armBasePlate.position.y = 0.04;
  armBasePlate.castShadow = true;
  hit(armBasePlate, { hit: 'deck' });
  armBaseGrp.add(armBasePlate);
  const armPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.36, 28), steelBright);
  armPillar.position.y = 0.08 + 0.18;
  armPillar.castShadow = true;
  hit(armPillar, { hit: 'deck' });
  armBaseGrp.add(armPillar);
  const armGimbal = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.3), charcoalMat);
  armGimbal.position.y = 0.44;
  armGimbal.castShadow = true;
  armBaseGrp.add(armGimbal);

  // anti-skate dial
  const antiSkate = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 24), steelDark);
  antiSkate.position.set(-0.42, 0.03, 0.12);
  armBaseGrp.add(antiSkate);
  const antiDial = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 20), steelBright);
  antiDial.position.set(-0.42, 0.09, 0.12);
  armBaseGrp.add(antiDial);

  const armPivot = new THREE.Group();
  armPivot.position.set(AX, TOP + 0.44, AZ);
  deckGroup.add(armPivot);

  // counterweight (behind the pivot)
  const cw = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.44, 32), steelDark);
  cw.rotation.z = Math.PI / 2;
  cw.position.x = -0.44;
  cw.castShadow = true;
  hit(cw, { hit: 'deck' });
  armPivot.add(cw);
  const cwRing = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.06, 32), steelBright);
  cwRing.rotation.z = Math.PI / 2;
  cwRing.position.x = -0.3;
  armPivot.add(cwRing);
  const cwEnd = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 24), charcoalMat);
  cwEnd.rotation.z = Math.PI / 2;
  cwEnd.position.x = -0.7;
  armPivot.add(cwEnd);

  // arm tube
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 2.2, 20), steelBright);
  tube.rotation.z = Math.PI / 2;
  tube.position.x = 1.12;
  tube.castShadow = true;
  hit(tube, { hit: 'deck' });
  armPivot.add(tube);

  // headshell + cartridge + stylus
  const head = new THREE.Group();
  head.position.set(2.26, -0.03, 0);
  armPivot.add(head);
  const shell = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.2), std({ color: 0xd9dee3, roughness: 0.34, metalness: 0.6, envMapIntensity: 0.7 }));
  shell.position.set(0.06, -0.02, 0);
  shell.rotation.y = 0.36;
  shell.castShadow = true;
  hit(shell, { hit: 'deck' });
  head.add(shell);
  const cartridge = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.11, 0.15), std({ color: 0x2aa198, roughness: 0.42, metalness: 0.35 }));
  cartridge.position.set(0.09, -0.06, 0.015);
  cartridge.rotation.y = 0.36;
  cartridge.castShadow = true;
  hit(cartridge, { hit: 'deck' });
  head.add(cartridge);
  const stylus = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.11, 10), steelBright);
  stylus.position.set(0.16, -0.12, 0.03);
  head.add(stylus);
  const fingerLift = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.028, 0.04), steelBright);
  fingerLift.position.set(0.05, -0.01, 0.16);
  fingerLift.rotation.y = 0.36;
  head.add(fingerLift);

  // arm rest post + cradle
  const restGrp = new THREE.Group();
  restGrp.position.set(DK.restCup.x, TOP, DK.restCup.z);
  deckGroup.add(restGrp);
  const restPost = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.38, 20), steelDark);
  restPost.position.y = 0.19;
  restPost.castShadow = true;
  hit(restPost, { hit: 'deck' });
  restGrp.add(restPost);
  const restCradle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 10, 24, Math.PI), steelBright);
  restCradle.position.y = 0.42;
  restCradle.rotation.set(Math.PI / 2, 0, Math.PI);
  restGrp.add(restCradle);

  // cue lever
  const cueBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.2, 16), steelDark);
  cueBase.position.set(AX - 0.52, TOP + 0.1, AZ - 0.18);
  deckGroup.add(cueBase);
  const cueArm = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.09), steelBright);
  cueArm.position.set(AX - 0.66, TOP + 0.21, AZ - 0.18);
  cueArm.rotation.y = 0.25;
  cueArm.castShadow = true;
  deckGroup.add(cueArm);

  // strobe lamp on the plinth (glows amber while the platter spins)
  const strobeMat = new THREE.MeshBasicMaterial({ color: 0x4a3516, toneMapped: false });
  const strobeBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.07, 0.025, 18), steelDark);
  strobeBezel.position.set(DK.platter.x + 1.98, TOP + 0.012, DK.platter.z - 1.24);
  deckGroup.add(strobeBezel);
  const strobe = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.04, 16), strobeMat);
  strobe.position.set(DK.platter.x + 1.98, TOP + 0.02, DK.platter.z - 1.24);
  deckGroup.add(strobe);

  /* ------------------------------------------------- 2. headphones (rig) */

  const rigGroup = new THREE.Group();
  root.add(rigGroup);
  const rigAdd = (mesh, isHit = true) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (isHit) hit(mesh, { hit: 'rig' });
    rigGroup.add(mesh);
    return mesh;
  };

  const hoopMat = std({ color: 0x262b31, roughness: 0.42, metalness: 0.55, envMapIntensity: 0.6 });
  const leatherMat = std({ color: 0x32241c, roughness: 0.78, metalness: 0.05 });
  const cupMat = std({ color: 0x24282e, roughness: 0.4, metalness: 0.5, envMapIntensity: 0.7 });
  const cupTopMat = std({ color: 0x9aa1a8, roughness: 0.3, metalness: 0.86, envMapIntensity: 1.0 });
  const cushionMat = std({ color: 0x33241c, roughness: 0.88, metalness: 0.02 });
  const tealMat = std({ color: 0x2aa198, roughness: 0.5, metalness: 0.12, envMapIntensity: 0.5 });
  const tealRubber = std({ color: 0x23837c, roughness: 0.58, metalness: 0.08 });
  const driverMat = std({ color: 0x7f868d, roughness: 0.32, metalness: 0.85, envMapIntensity: 0.9 });

  // headband hoop arching toward −z
  const hoopGeo = new THREE.TorusGeometry(1.0, 0.105, 14, 60, Math.PI);
  hoopGeo.rotateX(-Math.PI / 2);
  const hoop = rigAdd(new THREE.Mesh(hoopGeo, hoopMat));
  hoop.position.set(0, 0.19, 0.08);
  const hoopPadGeo = new THREE.TorusGeometry(0.92, 0.09, 12, 48, Math.PI * 0.62);
  hoopPadGeo.rotateX(-Math.PI / 2);
  hoopPadGeo.rotateY(-Math.PI * 0.19);
  const hoopPad = rigAdd(new THREE.Mesh(hoopPadGeo, leatherMat));
  hoopPad.position.set(0, 0.2, 0.08);

  const cupXs = [-1.0, 1.0];
  cupXs.forEach((cx, i) => {
    const cup = new THREE.Group();
    cup.position.set(cx, 0, 0.28);
    rigGroup.add(cup);
    // yoke slider
    const slider = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.42), hoopMat);
    slider.position.set(0, 0.28, -0.18);
    slider.castShadow = true;
    hit(slider, { hit: 'rig' });
    cup.add(slider);
    // outer shell
    const shellCup = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.5, 0.22, 44), [cupMat, cupTopMat, charcoalMat]);
    shellCup.position.y = 0.13;
    shellCup.castShadow = true;
    shellCup.receiveShadow = true;
    hit(shellCup, { hit: 'rig' });
    cup.add(shellCup);
    // centre badge ring
    const badge = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.028, 10, 40), i === 0 ? tealMat : cupTopMat);
    badge.rotation.x = -Math.PI / 2;
    badge.position.y = 0.245;
    cup.add(badge);
    // ear cushion
    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.145, 16, 48), i === 0 ? tealMat : cushionMat);
    cushion.rotation.x = -Math.PI / 2;
    cushion.position.y = 0.36;
    cushion.castShadow = true;
    hit(cushion, { hit: 'rig' });
    cup.add(cushion);
    const innerFoam = new THREE.Mesh(new THREE.CircleGeometry(0.3, 32), driverMat);
    innerFoam.rotation.x = -Math.PI / 2;
    innerFoam.position.y = 0.365;
    cup.add(innerFoam);
    const centreRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 28), i === 0 ? cupTopMat : tealMat);
    centreRing.rotation.x = -Math.PI / 2;
    centreRing.position.y = 0.372;
    cup.add(centreRing);
  });
  rigGroup.scale.setScalar(1.14);

  /* ------------------------------------------------ coiled cable spiral */
  const coilPts = [];
  const coilC = { x: 2.0, z: 0.72 };
  for (let k = 0; k <= 70; k += 1) {
    const t = k / 70;
    const ang = t * Math.PI * 2 * 2.4 + 0.6;
    const rad = 0.14 + t * 0.72;
    coilPts.push(new THREE.Vector3(coilC.x + Math.cos(ang) * rad, 0.055 + t * 0.02, coilC.z + Math.sin(ang) * rad));
  }
  coilPts.unshift(new THREE.Vector3(1.16, 0.16, 0.32), new THREE.Vector3(1.42, 0.09, 0.5));
  coilPts.push(new THREE.Vector3(1.5, 0.06, 1.72), new THREE.Vector3(1.1, 0.06, 1.98));
  const coilCurve = new THREE.CatmullRomCurve3(coilPts);
  const coil = rigAdd(new THREE.Mesh(new THREE.TubeGeometry(coilCurve, 150, 0.042, 8, false), tealRubber));
  // jack plug at the end of the coil
  const jack = new THREE.Group();
  jack.position.set(1.06, 0.06, 2.0);
  jack.rotation.y = 0.5;
  rigGroup.add(jack);
  const jackBody = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.44, 20), steelDark);
  jackBody.rotation.z = Math.PI / 2;
  jackBody.castShadow = true;
  hit(jackBody, { hit: 'rig' });
  jack.add(jackBody);
  const jackTip = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.26, 16), steelBright);
  jackTip.rotation.z = Math.PI / 2;
  jackTip.position.x = 0.34;
  hit(jackTip, { hit: 'rig' });
  jack.add(jackTip);
  const jackCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 20), tealMat);
  jackCollar.rotation.z = Math.PI / 2;
  jackCollar.position.x = -0.2;
  jack.add(jackCollar);

  // generous hit pad
  const rigPad = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.24, 4.0), padMat);
  rigPad.position.set(0.55, 0.28, 0.45);
  hit(rigPad, { hit: 'rig' });
  rigGroup.add(rigPad);

  /* ---------------------------------------------- 3. EQ / fader block */

  const eqGroup = new THREE.Group();
  root.add(eqGroup);

  const eqFoot = new THREE.Mesh(plateGeo(EQ.w + 0.12, EQ.d + 0.12, 0.06, 0.12, 0.016), [charcoalMat, charcoalMat]);
  eqFoot.castShadow = true;
  eqFoot.receiveShadow = true;
  eqGroup.add(eqFoot);
  const EQTOP = 0.44;
  const eqBody = new THREE.Mesh(plateGeo(EQ.w, EQ.d, EQTOP - 0.055, 0.11, 0.028), [
    std({ map: T.eqTop, roughness: 0.46, metalness: 0.52, envMapIntensity: 0.42 }),
    charcoalMat,
  ]);
  eqBody.position.y = 0.055;
  eqBody.castShadow = true;
  eqBody.receiveShadow = true;
  eqGroup.add(eqBody);

  // VU meter plane (texture + painter attached by the stage)
  const VW = L.vuWindow;
  const vuMat = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.05, emissive: new THREE.Color(0xf5a623), emissiveIntensity: 0.8, toneMapped: true });
  const vuMesh = new THREE.Mesh(planeUp(VW.w * 0.92, VW.h * 0.9), vuMat);
  vuMesh.position.set(VW.x, EQTOP + 0.006, VW.z);
  eqGroup.add(vuMesh);
  // thin glass over the meter
  const vuGlass = new THREE.Mesh(planeUp(VW.w * 0.92, VW.h * 0.9), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.05, depthWrite: false, toneMapped: false }));
  vuGlass.position.set(VW.x, EQTOP + 0.009, VW.z);
  eqGroup.add(vuGlass);

  // voicing buttons
  const voiceBtns = [];
  const VB = L.voiceBtns;
  for (let i = 0; i < 3; i += 1) {
    const topMat = new THREE.MeshStandardMaterial({
      map: T.voiceLabels[i],
      emissiveMap: T.voiceLabels[i],
      emissive: new THREE.Color(0xf5a623),
      emissiveIntensity: 0.06,
      roughness: 0.42,
      metalness: 0.3,
    });
    const btn = new THREE.Mesh(new THREE.BoxGeometry(VB.w * 0.94, 0.085, VB.d * 0.9), [charcoalMat, charcoalMat, topMat, charcoalMat, charcoalMat, charcoalMat]);
    const baseY = EQTOP + 0.055;
    btn.position.set(VB.x, baseY, VB.zs[i]);
    btn.castShadow = true;
    hit(btn, { hit: 'voice', index: i });
    eqGroup.add(btn);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.16, 0.36), padMat);
    pad.position.set(VB.x, EQTOP + 0.09, VB.zs[i]);
    hit(pad, { hit: 'voice', index: i });
    eqGroup.add(pad);
    voiceBtns.push({ mesh: btn, mat: topMat, baseY });
  }

  // faders
  const faderCaps = [];
  const faderPads = [];
  const F = L.fader;
  for (let i = 0; i < 3; i += 1) {
    const capMat = std({ map: T.faderCap, roughness: 0.36, metalness: 0.4, envMapIntensity: 0.6 });
    const cap = new THREE.Mesh(new THREE.BoxGeometry(F.capW, 0.18, F.capD), [steelDark, steelDark, capMat, steelDark, steelDark, steelDark]);
    const cx = F.xs[i];
    cap.position.set(cx, EQTOP + 0.09, 0.45);
    cap.castShadow = true;
    hit(cap, { hit: 'fader', index: i });
    eqGroup.add(cap);
    faderCaps.push(cap);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 1.74), padMat);
    pad.position.set(cx, EQTOP + 0.1, (F.zTop + F.zBot) / 2);
    hit(pad, { hit: 'fader', index: i });
    eqGroup.add(pad);
    faderPads.push(pad);
  }

  // glow plane spilling the VU backlight onto the walnut
  const glowMat = new THREE.MeshBasicMaterial({ map: T.glow, color: 0xf5a623, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const eqGlow = new THREE.Mesh(planeUp(6.6, 6.2), glowMat);
  eqGlow.position.set(0, 0.011, -0.25);
  eqGlow.renderOrder = 1;
  eqGroup.add(eqGlow);

  /* ------------------------------------------------ 4. cassette crate */

  const crateGroup = new THREE.Group();
  root.add(crateGroup);
  const CW = L.crate.w;
  const CD = L.crate.d;
  const CH = L.crate.h;

  const acrylic = new THREE.MeshStandardMaterial({
    color: 0xa9cdd2,
    roughness: 0.1,
    metalness: 0.5,
    transparent: true,
    opacity: 0.24,
    envMapIntensity: 1.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const acrylicEdge = new THREE.MeshStandardMaterial({ color: 0xd6eef2, roughness: 0.16, metalness: 0.5, transparent: true, opacity: 0.55, envMapIntensity: 1.0 });
  const crateBaseMat = std({ color: 0x16171a, roughness: 0.9, metalness: 0.05 });

  const crateBase = new THREE.Mesh(new THREE.BoxGeometry(CW, 0.1, CD), crateBaseMat);
  crateBase.position.y = 0.05;
  crateBase.receiveShadow = true;
  crateBase.castShadow = true;
  hit(crateBase, { hit: 'crate' });
  crateGroup.add(crateBase);

  // side walls
  [-1, 1].forEach((s) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.07, CH, CD), acrylic);
    wall.position.set(s * (CW / 2 - 0.035), 0.1 + CH / 2, 0);
    wall.renderOrder = 3;
    hit(wall, { hit: 'crate' });
    crateGroup.add(wall);
    // bright acrylic edge cap on top of each side wall
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.035, CD + 0.02), acrylicEdge);
    cap.position.set(s * (CW / 2 - 0.035), 0.1 + CH + 0.012, 0);
    crateGroup.add(cap);
    // corner posts
    [-1, 1].forEach((t) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, CH + 0.04, 0.11), acrylicEdge);
      post.position.set(s * (CW / 2 - 0.05), 0.1 + CH / 2 + 0.02, t * (CD / 2 - 0.05));
      crateGroup.add(post);
    });
  });
  // back wall
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(CW - 0.1, CH, 0.07), acrylic);
  backWall.position.set(0, 0.1 + CH / 2, -(CD / 2 - 0.035));
  backWall.renderOrder = 3;
  hit(backWall, { hit: 'crate' });
  crateGroup.add(backWall);
  const backCap = new THREE.Mesh(new THREE.BoxGeometry(CW, 0.035, 0.085), acrylicEdge);
  backCap.position.set(0, 0.1 + CH + 0.012, -(CD / 2 - 0.035));
  crateGroup.add(backCap);

  // dividers between tape slots
  for (let i = 0; i < 5; i += 1) {
    const dz = (L.tapeSlotZ[i] + L.tapeSlotZ[i + 1]) / 2;
    const div = new THREE.Mesh(new THREE.BoxGeometry(CW - 0.2, 0.34, 0.03), std({ color: 0x2a2e33, roughness: 0.7 }));
    div.position.set(0, 0.1 + 0.17, dz);
    crateGroup.add(div);
  }

  // hinged front wall (falls open toward +z in the crate view)
  const frontPivot = new THREE.Group();
  frontPivot.position.set(0, 0.1, CD / 2 - 0.035);
  crateGroup.add(frontPivot);
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(CW - 0.12, 0.9, 0.07), acrylic);
  frontWall.position.set(0, 0.45, 0);
  frontWall.renderOrder = 3;
  hit(frontWall, { hit: 'crate' });
  frontPivot.add(frontWall);
  const frontCap = new THREE.Mesh(new THREE.BoxGeometry(CW, 0.05, 0.085), acrylicEdge);
  frontCap.position.set(0, 0.915, 0);
  frontPivot.add(frontCap);

  // clear acrylic lid hinged at the back edge
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.1 + CH + 0.03, -(CD / 2 - 0.035));
  crateGroup.add(lidPivot);
  const lidMat = new THREE.MeshBasicMaterial({ map: T.crateLid, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false });
  const lid = new THREE.Mesh(planeUp(CW, CD), lidMat);
  lid.position.set(0, 0, CD / 2 - 0.035);
  lid.renderOrder = 5;
  hit(lid, { hit: 'crate' });
  lidPivot.add(lid); // child of lidPivot

  // six cassettes
  const tapes = [];
  for (let i = 0; i < info.releases.length; i += 1) {
    const tapeMat = std({ map: T.cassettes[i], roughness: 0.5, metalness: 0.18, envMapIntensity: 0.5 });
    const tapeSide = std({ color: 0x202429, roughness: 0.4, metalness: 0.3, envMapIntensity: 0.5 });
    const tapeMesh = new THREE.Mesh(new THREE.BoxGeometry(L.tape.w, L.tape.h, L.tape.d), [tapeSide, tapeSide, tapeMat, tapeSide, tapeSide, tapeSide]);
    tapeMesh.castShadow = true;
    tapeMesh.receiveShadow = true;
    hit(tapeMesh, { hit: 'tape', index: i });
    const grp = new THREE.Group();
    grp.add(tapeMesh);
    crateGroup.add(grp);
    tapes.push(grp);
  }

  /* ------------------------------------------ 5. stamped liner sleeve */

  const bookGroup = new THREE.Group();
  root.add(bookGroup);
  const paperEdge = std({ color: 0xd9dee3, roughness: 0.86, metalness: 0 });

  const underSheet = new THREE.Mesh(plateGeo(3.2, 3.2, 0.02, 0.04, 0.004), [std({ map: T.sleeveUnder, roughness: 0.88, metalness: 0 }), paperEdge]);
  underSheet.position.set(0.1, 0.004, 0.1);
  underSheet.rotation.y = 0.09;
  underSheet.receiveShadow = true;
  underSheet.castShadow = true;
  bookGroup.add(underSheet);

  const sleeve = new THREE.Mesh(plateGeo(3.12, 3.12, 0.045, 0.03, 0.008), [std({ map: T.sleeve, roughness: 0.82, metalness: 0.02 }), paperEdge]);
  sleeve.position.y = 0.026;
  sleeve.castShadow = true;
  sleeve.receiveShadow = true;
  hit(sleeve, { hit: 'book' });
  bookGroup.add(sleeve);

  // teal marker pen resting beside the sleeve
  const pen = new THREE.Group();
  pen.position.set(1.72, 0.075, 0.36);
  pen.rotation.y = 0.22;
  bookGroup.add(pen);
  const penBody = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1.42, 8), std({ color: 0x2aa198, roughness: 0.42, metalness: 0.2 }));
  penBody.rotation.z = Math.PI / 2;
  penBody.castShadow = true;
  hit(penBody, { hit: 'book' });
  pen.add(penBody);
  const penCap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.42, 8), std({ color: 0x1c1f24, roughness: 0.45, metalness: 0.3 }));
  penCap.rotation.z = Math.PI / 2;
  penCap.position.x = -0.62;
  hit(penCap, { hit: 'book' });
  pen.add(penCap);
  const penTip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 8), std({ color: 0xe8ebee, roughness: 0.4 }));
  penTip.rotation.z = -Math.PI / 2;
  penTip.position.x = 0.82;
  pen.add(penTip);

  /* --------------------------------------------- 6. decorative stack of sleeves */

  const stackGroup = new THREE.Group();
  root.add(stackGroup);
  const stackDefs = [
    { tex: T.stackTop2, y: 0.012, x: 0.05, z: 0.04, r: 0.1 },
    { tex: T.stackTop2, y: 0.064, x: -0.04, z: -0.03, r: -0.05 },
    { tex: T.stackTop, y: 0.118, x: 0.02, z: 0.05, r: 0.06 },
  ];
  stackDefs.forEach((d) => {
    const m = new THREE.Mesh(plateGeo(3.0, 3.0, 0.05, 0.03, 0.008), [std({ map: d.tex, roughness: 0.7, metalness: 0.04 }), paperEdge]);
    m.position.set(d.x, d.y, d.z);
    m.rotation.y = d.r;
    m.castShadow = true;
    m.receiveShadow = true;
    stackGroup.add(m);
  });
  // a 7-inch disc half out of the top sleeve
  const seven = new THREE.Mesh(discGeo(0.86, 48), std({ map: T.grooves, roughness: 0.32, metalness: 0.42, envMapIntensity: 0.6 }));
  seven.position.set(0.72, 0.172, -0.6);
  seven.rotation.y = 0.06;
  seven.castShadow = true;
  stackGroup.add(seven);
  const sevenLabel = new THREE.Mesh(discGeo(0.28, 32), std({ map: T.labels[2], roughness: 0.6, metalness: 0.04 }));
  sevenLabel.position.set(0.72, 0.176, -0.6);
  stackGroup.add(sevenLabel);

  /* -------------------------------------------------- 7. splice block + cue sheet */

  const spliceGroup = new THREE.Group();
  root.add(spliceGroup);
  const spliceBlock = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.24, 0.66), [
    std({ color: 0x1d6e68, roughness: 0.42, metalness: 0.5 }),
    std({ color: 0x1d6e68, roughness: 0.42, metalness: 0.5 }),
    std({ map: T.spliceTop, roughness: 0.4, metalness: 0.55, envMapIntensity: 0.7 }),
    std({ color: 0x144a46, roughness: 0.5, metalness: 0.4 }),
    std({ color: 0x1d6e68, roughness: 0.42, metalness: 0.5 }),
    std({ color: 0x1d6e68, roughness: 0.42, metalness: 0.5 }),
  ]);
  spliceBlock.position.y = 0.12;
  spliceBlock.castShadow = true;
  spliceBlock.receiveShadow = true;
  spliceGroup.add(spliceBlock);
  const razor = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.018, 0.26), steelBright);
  razor.position.set(0.22, 0.255, 0.08);
  razor.rotation.y = 0.1;
  razor.castShadow = true;
  spliceGroup.add(razor);
  const tapeStrip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.012, 0.14), std({ color: 0xe8ebee, roughness: 0.7 }));
  tapeStrip.position.set(-0.42, 0.246, 0.12);
  tapeStrip.rotation.y = -0.06;
  spliceGroup.add(tapeStrip);
  const markPencil = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.5, 6), std({ color: 0xf5a623, roughness: 0.5, metalness: 0.1 }));
  markPencil.rotation.z = Math.PI / 2;
  markPencil.rotation.y = 0.12;
  markPencil.position.set(0.25, 0.055, 0.66);
  markPencil.castShadow = true;
  spliceGroup.add(markPencil);
  const markTip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.2, 6), std({ color: 0x1c1f24, roughness: 0.5 }));
  markTip.rotation.z = -Math.PI / 2;
  markTip.position.set(1.0, 0.055, 0.56);
  spliceGroup.add(markTip);

  const sheetGroup = new THREE.Group();
  root.add(sheetGroup);
  const cue = new THREE.Mesh(plateGeo(1.42, 1.02, 0.014, 0.02, 0.004), [std({ map: T.cueSheet, roughness: 0.86 }), paperEdge]);
  cue.position.y = 0.006;
  cue.castShadow = true;
  cue.receiveShadow = true;
  sheetGroup.add(cue);

  /* ------------------------------------------------------------ patch cable */

  const cablePts = [
    new THREE.Vector3(EQ.x - 1.34, 0.26, EQ.z - 0.55),
    new THREE.Vector3(EQ.x - 1.95, 0.08, EQ.z - 1.05),
    new THREE.Vector3(EQ.x - 2.75, 0.05, EQ.z - 1.2),
    new THREE.Vector3(EQ.x - 3.3, 0.05, EQ.z - 0.45),
    new THREE.Vector3(EQ.x - 3.05, 0.05, EQ.z + 0.55),
    new THREE.Vector3(EQ.x - 3.4, 0.2, EQ.z + 1.25),
    new THREE.Vector3(DK.x + DK.w / 2 - 0.1, 0.52, DK.z - DK.d / 2 + 0.25),
  ];
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cablePts), 90, 0.046, 8, false), tealRubber);
  cable.castShadow = true;
  root.add(cable);
  const plugA = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.2, 16), steelDark);
  plugA.position.copy(cablePts[0]);
  plugA.rotation.set(0.9, 0, 0.5);
  root.add(plugA);

  /* ------------------------------------------------------------- lights */

  const hemi = new THREE.HemisphereLight(0xe7edf3, 0x1a1410, 0.5);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xf6efe4, 1.5);
  key.position.set(6.5, 15, -5.0);
  key.target.position.set(0.3, 0, 0.4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.left = -11.5;
  key.shadow.camera.right = 11.5;
  key.shadow.camera.top = 8.5;
  key.shadow.camera.bottom = -8.5;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 42;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.025;
  key.shadow.radius = 2.5;
  scene.add(key);
  scene.add(key.target);

  const fill = new THREE.DirectionalLight(0x9fb6c4, 0.3);
  fill.position.set(-9, 8, 9);
  scene.add(fill);

  const deckLight = new THREE.PointLight(0xfff0dc, 9, 18, 2);
  deckLight.position.set(0.2, 3.6, 1.2);
  scene.add(deckLight);

  const eqLight = new THREE.PointLight(0xf5a623, 2.4, 9, 2);
  eqLight.position.set(EQ.x - 0.3, 1.55, EQ.z - 0.7);
  scene.add(eqLight);

  scene.traverse((o) => {
    if (o.isMesh) {
      if (o.material && !o.material.transparent) o.receiveShadow = o.receiveShadow || false;
    }
  });

  return {
    scene,
    root,
    hitMeshes,
    lights: { hemi, key, fill, deckLight, eqLight },
    deskMat,
    g: {
      deckGroup,
      platterGroup,
      recordGroup,
      labelMat,
      labelMesh,
      strobeRingMat,
      sheenMat,
      sheenMesh,
      armPivot,
      strobeMat,
      strobe,
      eqGroup,
      vuMat,
      vuMesh,
      eqGlow,
      glowMat,
      voiceBtns,
      faderCaps,
      faderPads,
      rigGroup,
      crateGroup,
      lidPivot,
      lidMat,
      frontPivot,
      tapes,
      bookGroup,
      sleeve,
      stackGroup,
      spliceGroup,
      sheetGroup,
    },
  };
}

// Apply the active orientation's prop positions.
export function applyPropLayout(g, layout) {
  g.rigGroup.position.set(layout.rig.x, 0, layout.rig.z);
  g.rigGroup.rotation.y = layout.rig.rotY;
  g.eqGroup.position.set(layout.eq.x, 0, layout.eq.z);
  g.eqGroup.rotation.y = layout.eq.rotY;
  g.crateGroup.position.set(layout.crate.x, 0, layout.crate.z);
  g.crateGroup.rotation.y = layout.crate.rotY;
  g.bookGroup.position.set(layout.book.x, 0, layout.book.z);
  g.bookGroup.rotation.y = layout.book.rotY;
  g.stackGroup.position.set(layout.stack.x, 0, layout.stack.z);
  g.stackGroup.rotation.y = layout.stack.rotY;
  g.spliceGroup.position.set(layout.splice.x, 0, layout.splice.z);
  g.spliceGroup.rotation.y = layout.splice.rotY;
  g.sheetGroup.position.set(layout.sheet.x, 0, layout.sheet.z);
  g.sheetGroup.rotation.y = layout.sheet.rotY;
  g.deckGroup.position.set(layout.deck.x, 0, layout.deck.z);
}

// Assembles the whole 3D chef's counter from procedural textures:
// soapstone counter, end-grain walnut board, hinged brass recipe tin + six flipping cards,
// copper mechanical timer, moka pot + espresso cup, linen pantry journal, knife roll + ticket,
// and the supporting props (towel, brine jar, salt, basil, spoon, bergamots).
import * as THREE from 'three';
import { LAYOUT, propsLayout } from './layout.js';
import { toTexture, downscale, makeCanvas, roundRect, addGrain, hexA } from './canvas.js';
import * as Counter from './texCounter.js';
import * as Tin from './texTin.js';
import * as Timer from './texTimer.js';
import * as Journal from './texJournal.js';
import * as Knife from './texKnife.js';
import { RECIPES, PALETTE } from '../data/content.js';

const DEG = Math.PI / 180;
const F_MONO = "'JetBrains Mono', ui-monospace, monospace";

function roundedRectShape(w, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -d / 2;
  const rr = Math.min(r, w / 2, d / 2);
  s.moveTo(x + rr, y);
  s.lineTo(x + w - rr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + rr);
  s.lineTo(x + w, y + d - rr);
  s.quadraticCurveTo(x + w, y + d, x + w - rr, y + d);
  s.lineTo(x + rr, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - rr);
  s.lineTo(x, y + rr);
  s.quadraticCurveTo(x, y, x + rr, y);
  return s;
}

function roundedRectPath(w, d, r) {
  const p = new THREE.Path();
  const x = -w / 2;
  const y = -d / 2;
  const rr = Math.min(r, w / 2, d / 2);
  p.moveTo(x + rr, y);
  p.lineTo(x + w - rr, y);
  p.quadraticCurveTo(x + w, y, x + w, y + rr);
  p.lineTo(x + w, y + d - rr);
  p.quadraticCurveTo(x + w, y + d, x + w - rr, y + d);
  p.lineTo(x + rr, y + d);
  p.quadraticCurveTo(x, y + d, x, y + d - rr);
  p.lineTo(x, y + rr);
  p.quadraticCurveTo(x, y, x + rr, y);
  return p;
}

// Rounded-rect slab lying flat from y=0 up to y=t.
function slabGeo(w, d, r, t, curveSegments = 8) {
  const g = new THREE.ExtrudeGeometry(roundedRectShape(w, d, r), { depth: t, bevelEnabled: false, curveSegments });
  g.rotateX(-Math.PI / 2);
  return g;
}

// Rounded-rect ring (frame with a hole) lying flat from y=0 up to y=t.
function frameGeo(w, d, r, wall, t) {
  const shape = roundedRectShape(w, d, r);
  shape.holes.push(roundedRectPath(w - wall * 2, d - wall * 2, Math.max(0.04, r - wall)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false, curveSegments: 8 });
  g.rotateX(-Math.PI / 2);
  return g;
}

function flatPlane(w, d, mat, y = 0, up = true) {
  const g = new THREE.PlaneGeometry(w, d);
  g.rotateX(up ? -Math.PI / 2 : Math.PI / 2);
  const m = new THREE.Mesh(g, mat);
  m.position.y = y;
  m.receiveShadow = true;
  return m;
}

// Invisible-but-raycastable hit volume.
function hitBox(w, h, d, hitName, view) {
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  m.userData.hit = hitName;
  m.userData.view = view;
  m.renderOrder = -2;
  return m;
}

function hitCyl(r, h, hitName, view) {
  const m = new THREE.Mesh(
    new THREE.CylinderGeometry(r, r, h, 20),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
  );
  m.userData.hit = hitName;
  m.userData.view = view;
  m.renderOrder = -2;
  return m;
}

// Simple studio environment (soft sky gradient + two bright panels) so copper and brass
// pick up real specular reflections instead of going flat.
export function buildEnvironment(renderer) {
  const envScene = new THREE.Scene();
  const sphere = new THREE.SphereGeometry(24, 32, 20);
  const pos = sphere.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const top = new THREE.Color(0xd7e4da);
  const mid = new THREE.Color(0x53655a);
  const bot = new THREE.Color(0x161d19);
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i += 1) {
    const y = pos.getY(i) / 24;
    if (y >= 0) tmp.copy(mid).lerp(top, Math.pow(y, 0.7));
    else tmp.copy(mid).lerp(bot, Math.pow(-y, 0.55));
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  sphere.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const sky = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }));
  envScene.add(sky);

  const panel = (x, y, z, w, h, color) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };
  panel(-9, 13, -6, 9, 7, new THREE.Color(3.4, 3.35, 3.2));
  panel(11, 8, 5, 7, 5, new THREE.Color(0.85, 1.05, 0.95));
  panel(1, 16, 8, 6, 3, new THREE.Color(0.6, 0.62, 0.6));

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  sphere.dispose();
  return rt.texture;
}

export async function buildScene(renderer) {
  const P = propsLayout(false);

  /* ------------------------------------------------------------- textures */
  const txCounter = toTexture(downscale(Counter.buildCounter(), 0.8), { repeat: true, anisotropy: 8 });
  txCounter.repeat.set(6, 6);
  const txBoard = toTexture(Counter.buildBoard(), { anisotropy: 8 });
  const txTowel = toTexture(Counter.buildTowel(), { anisotropy: 8 });
  const txHammer = toTexture(Counter.buildHammer(), { data: true });
  txHammer.wrapS = THREE.RepeatWrapping;
  txHammer.wrapT = THREE.RepeatWrapping;
  txHammer.repeat.set(3, 3);
  const txCitrus = toTexture(Counter.buildCitrus(), { anisotropy: 4 });
  const txCrema = toTexture(Counter.buildCrema());
  const txJarTop = toTexture(Counter.buildJarTop(), { anisotropy: 4 });
  const txBrushed = toTexture(Counter.buildBrushed(), { data: true });
  txBrushed.wrapS = THREE.RepeatWrapping;
  txBrushed.wrapT = THREE.RepeatWrapping;

  const txLid = toTexture(Tin.buildLid(), { anisotropy: 8 });
  const txCavity = toTexture(Tin.buildCavity());
  const cardFronts = RECIPES.map((r) => toTexture(Tin.buildCardFront(r), { anisotropy: 8 }));
  const txCardBack = toTexture(Tin.buildCardBack(), { anisotropy: 8 });

  const txDial = toTexture(Timer.buildDial(), { anisotropy: 8 });
  const txKnurl = toTexture(Timer.buildKnurl(), { anisotropy: 8 });
  txKnurl.wrapS = THREE.RepeatWrapping;
  const txKnobCap = toTexture(Timer.buildKnobCap(), { anisotropy: 8 });

  const txCover = toTexture(Journal.buildCover(), { anisotropy: 8 });
  const txEndpaper = toTexture(Journal.buildEndpaper(), { anisotropy: 8 });
  const txSpread = toTexture(Journal.buildSpread(), { anisotropy: 8 });

  const txRollSide = toTexture(Knife.buildRollSide(), { anisotropy: 8 });
  const txRollEnd = toTexture(Knife.buildRollEnd(), { anisotropy: 8 });
  const txMat = toTexture(Knife.buildMat(), { anisotropy: 8 });
  const txTicket = toTexture(Knife.buildTicket(), { anisotropy: 8 });

  // lid liner (inner face seen when the tin is open)
  const linerCv = makeCanvas(512, 650);
  {
    const g = linerCv.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 512, 650);
    gr.addColorStop(0, '#E6ECE7');
    gr.addColorStop(1, '#D6DFD9');
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 650);
    g.strokeStyle = hexA(PALETTE.copper, 0.85);
    g.lineWidth = 6;
    roundRect(g, 26, 26, 460, 598, 18);
    g.stroke();
    g.fillStyle = '#2D5A38';
    g.font = `600 20px ${F_MONO}`;
    g.textAlign = 'center';
    g.fillText('SIX CARDS · FLIP WITH SCROLL', 256, 86);
    g.fillStyle = '#16201B';
    g.font = "600 54px 'Fraunces', Georgia, serif";
    g.fillText('Recipes', 256, 152);
    g.fillStyle = '#586A60';
    g.font = `500 20px ${F_MONO}`;
    g.fillText('Charred fennel broth →', 256, 206);
    g.fillText('Bergamot granita', 256, 238);
    addGrain(g, 512, 650, 5, 911);
  }
  const txLiner = toTexture(linerCv, { anisotropy: 4 });

  /* ------------------------------------------------------------ materials */
  const matStone = new THREE.MeshStandardMaterial({ map: txCounter, roughness: 0.86, metalness: 0.0, bumpMap: txCounter, bumpScale: 0.6 });
  const matBoardCap = new THREE.MeshStandardMaterial({ color: 0x6a4831, roughness: 0.7, metalness: 0.0 });
  const matBoardSide = new THREE.MeshStandardMaterial({ color: 0x4a3222, roughness: 0.8 });
  const matBrass = new THREE.MeshStandardMaterial({ color: 0xb58d4d, metalness: 0.92, roughness: 0.32, bumpMap: txBrushed, bumpScale: 0.25 });
  const matBrassDark = new THREE.MeshStandardMaterial({ color: 0x8d6c38, metalness: 0.9, roughness: 0.4 });
  const matCopper = new THREE.MeshStandardMaterial({ color: 0xd07e52, metalness: 0.88, roughness: 0.33, bumpMap: txHammer, bumpScale: 0.5 });
  const matCopperDeep = new THREE.MeshStandardMaterial({ color: 0x9e5a38, metalness: 0.86, roughness: 0.42 });
  const matCopperHi = new THREE.MeshStandardMaterial({ color: 0xe5a27c, metalness: 0.9, roughness: 0.26 });
  const matSteel = new THREE.MeshStandardMaterial({ color: 0xb9bdb6, metalness: 0.92, roughness: 0.28, bumpMap: txHammer, bumpScale: 0.3 });
  const matWalnut = new THREE.MeshStandardMaterial({ color: 0x6e4b33, roughness: 0.62, metalness: 0.02 });
  const matWalnutDark = new THREE.MeshStandardMaterial({ color: 0x4f3423, roughness: 0.66 });
  const matLinen = new THREE.MeshStandardMaterial({ color: 0xebf0ec, roughness: 0.94 });
  const matLinenShade = new THREE.MeshStandardMaterial({ color: 0xd2dcd5, roughness: 0.95 });
  const matCeramic = new THREE.MeshStandardMaterial({ color: 0xebf0ec, roughness: 0.32, metalness: 0.02 });
  const matBasil = new THREE.MeshStandardMaterial({ color: PALETTE.basil, roughness: 0.7 });
  const matLeaf = new THREE.MeshStandardMaterial({ color: 0x4e8c57, roughness: 0.62, side: THREE.DoubleSide });
  const matZest = new THREE.MeshStandardMaterial({ color: PALETTE.zest, roughness: 0.52, metalness: 0.0 });
  const matGlass = new THREE.MeshStandardMaterial({ color: 0xd8e6dc, roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.3, depthWrite: false });
  const matBrine = new THREE.MeshStandardMaterial({ color: 0x8a4a36, roughness: 0.35, transparent: true, opacity: 0.86 });
  const matPlum = new THREE.MeshStandardMaterial({ color: 0x6e3440, roughness: 0.35 });
  const matLeather = new THREE.MeshStandardMaterial({ color: 0x5a3d29, roughness: 0.56, side: THREE.DoubleSide });
  const matClothDark = new THREE.MeshStandardMaterial({ color: 0x2f3d35, roughness: 0.86 });
  const matPages = new THREE.MeshStandardMaterial({ color: 0xe4eae5, roughness: 0.92 });
  const matPaper = (map, extra = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.9, metalness: 0.0, alphaTest: 0.5, ...extra });

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(PALETTE.counter);
  scene.environment = buildEnvironment(renderer);
  scene.environmentIntensity = 0.95;

  const hitMeshes = [];

  /* ------------------------------------------------------------- counter */
  const counterGeo = new THREE.PlaneGeometry(90, 90);
  counterGeo.rotateX(-Math.PI / 2);
  const counter = new THREE.Mesh(counterGeo, matStone);
  counter.receiveShadow = true;
  counter.name = 'counter';
  scene.add(counter);

  /* -------------------------------------------------- walnut board (moves with tin) */
  const B = LAYOUT.board;
  const boardGroup = new THREE.Group();
  boardGroup.position.set(P.tin.x, 0, P.tin.z + B.dz);
  boardGroup.rotation.y = P.tin.yaw;
  const boardCap = new THREE.Mesh(slabGeo(B.w, B.d, B.r, B.t), [matBoardCap, matBoardSide]);
  boardCap.castShadow = true;
  boardCap.receiveShadow = true;
  boardGroup.add(boardCap);
  const boardTop = flatPlane(B.w, B.d, matPaper(txBoard, { roughness: 0.58 }), B.t + 0.002);
  boardGroup.add(boardTop);
  scene.add(boardGroup);

  /* ------------------------------------------------------------- recipe tin */
  const T = LAYOUT.tin;
  const boardTopY = B.t;
  const tinGroup = new THREE.Group();
  tinGroup.position.set(P.tin.x, boardTopY, P.tin.z);
  tinGroup.rotation.y = P.tin.yaw;
  scene.add(tinGroup);

  // hollow brass walls
  const walls = new THREE.Mesh(frameGeo(3.86, 4.96, 0.3, 0.085, T.wall), matBrass);
  walls.castShadow = true;
  walls.receiveShadow = true;
  tinGroup.add(walls);
  // copper lip around the rim
  const rim = new THREE.Mesh(frameGeo(3.96, 5.06, 0.34, 0.11, T.rim), matCopper);
  rim.position.y = T.wall;
  rim.castShadow = true;
  tinGroup.add(rim);
  // dark felt floor
  const floor = flatPlane(3.7, 4.8, matPaper(txCavity, { alphaTest: 0, roughness: 0.96 }), 0.12);
  tinGroup.add(floor);
  // hinge barrels at the back edge
  for (const hx of [-1.2, 1.2]) {
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.52, 20), matCopperHi);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(hx, 1.035, -2.5);
    hinge.castShadow = true;
    tinGroup.add(hinge);
  }

  // lid (hinged at the back edge)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 1.035, -2.54);
  tinGroup.add(lidPivot);
  const lidW = 4.04;
  const lidD = 5.14;
  const lidSlab = new THREE.Mesh(slabGeo(lidW, lidD, 0.32, 0.135), [matBrassDark, matBrass]);
  lidSlab.position.set(0, 0.005, lidD / 2 + 0.02);
  lidSlab.castShadow = true;
  lidSlab.receiveShadow = true;
  lidPivot.add(lidSlab);
  const lidTop = flatPlane(lidW - 0.01, lidD - 0.01, matPaper(txLid, { roughness: 0.36, metalness: 0.55, alphaTest: 0.5 }), 0.142);
  lidTop.position.z = lidD / 2 + 0.02;
  lidPivot.add(lidTop);
  const lidLinerGeo = new THREE.PlaneGeometry(lidW - 0.16, lidD - 0.16);
  lidLinerGeo.rotateX(Math.PI / 2);
  const lidLiner = new THREE.Mesh(lidLinerGeo, matPaper(txLiner, { alphaTest: 0, roughness: 0.9 }));
  lidLiner.position.set(0, 0.003, lidD / 2 + 0.02);
  lidPivot.add(lidLiner);

  // six recipe cards on a copper ring rod
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 3.2, 12), matCopperHi);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(0, T.stackY0 + 0.03, T.hingeZ);
  tinGroup.add(rod);

  const cardPivots = [];
  const cardMeshes = [];
  const cardEdgeMat = new THREE.MeshStandardMaterial({ color: 0xdfe6e0, roughness: 0.9 });
  RECIPES.forEach((r, j) => {
    const piv = new THREE.Group();
    piv.position.set(0, T.stackY0 + (RECIPES.length - 1 - j) * T.stackStep, T.hingeZ);
    const front = new THREE.MeshStandardMaterial({ map: cardFronts[j], roughness: 0.88, alphaTest: 0.5 });
    const back = new THREE.MeshStandardMaterial({ map: txCardBack, roughness: 0.9, alphaTest: 0.5 });
    const cardGeo = new THREE.BoxGeometry(T.cardW, T.cardH, T.cardT);
    cardGeo.translate(0, T.cardH / 2 + T.cardT / 2, 0);
    const mesh = new THREE.Mesh(cardGeo, [cardEdgeMat, cardEdgeMat, cardEdgeMat, cardEdgeMat, front, back]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.hit = 'card';
    mesh.userData.index = j;
    mesh.userData.view = 'tin';
    piv.add(mesh);
    tinGroup.add(piv);
    cardPivots.push(piv);
    cardMeshes.push(mesh);
    hitMeshes.push(mesh);
  });

  const tinHit = hitBox(4.4, 1.5, 5.6, 'tin', 'desk');
  tinHit.position.set(0, 0.66, 0);
  tinGroup.add(tinHit);
  hitMeshes.push(tinHit);

  /* ------------------------------------------------------------- moka + cup */
  const mokaGroup = new THREE.Group();
  mokaGroup.position.set(P.moka.x, 0, P.moka.z);
  mokaGroup.rotation.y = P.moka.yaw;
  scene.add(mokaGroup);

  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.02, 0.09, 56), matCeramic);
  saucer.position.y = 0.045;
  saucer.castShadow = true;
  saucer.receiveShadow = true;
  mokaGroup.add(saucer);
  const saucerRing = new THREE.Mesh(new THREE.TorusGeometry(1.13, 0.013, 8, 64), matCopperHi);
  saucerRing.rotation.x = Math.PI / 2;
  saucerRing.position.y = 0.092;
  mokaGroup.add(saucerRing);

  // espresso cup
  const cup = new THREE.Group();
  cup.position.set(0.52, 0.09, 0.46);
  mokaGroup.add(cup);
  const cupPts = [
    [0.0, 0.0], [0.27, 0.0], [0.34, 0.05], [0.425, 0.34], [0.468, 0.5], [0.432, 0.515],
    [0.408, 0.49], [0.385, 0.34], [0.31, 0.085], [0.0, 0.07],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const cupBody = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 44), matCeramic);
  cupBody.castShadow = true;
  cupBody.receiveShadow = true;
  cup.add(cupBody);
  const crema = new THREE.Mesh(new THREE.CircleGeometry(0.402, 36), matPaper(txCrema, { alphaTest: 0, roughness: 0.45 }));
  crema.rotation.x = -Math.PI / 2;
  crema.position.y = 0.452;
  cup.add(crema);
  const cupBand = new THREE.Mesh(new THREE.TorusGeometry(0.455, 0.013, 8, 56), matBasil);
  cupBand.rotation.x = Math.PI / 2;
  cupBand.position.y = 0.485;
  cup.add(cupBand);
  const cupHandle = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.04, 10, 24), matCeramic);
  cupHandle.position.set(0.5, 0.3, 0);
  cupHandle.scale.set(1, 1.12, 1);
  cupHandle.castShadow = true;
  cup.add(cupHandle);

  // moka pot
  const moka = new THREE.Group();
  moka.position.set(-0.52, 0.09, -0.3);
  moka.rotation.y = 0.52;
  mokaGroup.add(moka);
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.63, 0.06, 8), matCopperDeep);
  foot.position.y = 0.03;
  foot.rotation.y = Math.PI / 8;
  moka.add(foot);
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.6, 0.7, 8), matCopper);
  boiler.position.y = 0.41;
  boiler.rotation.y = Math.PI / 8;
  boiler.castShadow = true;
  boiler.receiveShadow = true;
  moka.add(boiler);
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.46, 0.15, 24), matSteel);
  waist.position.y = 0.835;
  waist.castShadow = true;
  moka.add(waist);
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.37, 0.62, 8), matCopper);
  upper.position.y = 1.22;
  upper.rotation.y = Math.PI / 8;
  upper.castShadow = true;
  upper.receiveShadow = true;
  moka.add(upper);
  const spout = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.3, 4), matCopper);
  spout.position.set(0.47, 1.44, 0.15);
  spout.rotation.z = -1.05;
  spout.rotation.y = 0.3;
  spout.castShadow = true;
  moka.add(spout);
  const lidcone = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.57, 0.2, 8), matBrass);
  lidcone.position.y = 1.63;
  lidcone.rotation.y = Math.PI / 8;
  lidcone.castShadow = true;
  moka.add(lidcone);
  const knobStem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.1, 12), matBrass);
  knobStem.position.y = 1.77;
  moka.add(knobStem);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), matWalnut);
  knob.position.y = 1.88;
  knob.castShadow = true;
  moka.add(knob);
  const mokaHandle = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.58, 6, 14), matWalnut);
  mokaHandle.position.set(-0.64, 1.13, 0);
  mokaHandle.rotation.z = -0.46;
  mokaHandle.castShadow = true;
  moka.add(mokaHandle);
  const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.13, 12), matBrass);
  valve.position.set(0.5, 0.62, 0.1);
  valve.rotation.z = -0.95;
  moka.add(valve);

  const mokaHit = hitCyl(1.45, 2.6, 'moka', 'desk');
  mokaHit.position.set(0.0, 1.3, 0.12);
  mokaGroup.add(mokaHit);
  hitMeshes.push(mokaHit);

  /* ------------------------------------------------------------- timer */
  const Tm = LAYOUT.timer;
  const timerGroup = new THREE.Group();
  timerGroup.position.set(P.timer.x, 0, P.timer.z);
  timerGroup.rotation.y = P.timer.yaw;
  scene.add(timerGroup);
  const tBase = new THREE.Mesh(new THREE.CylinderGeometry(Tm.baseR, Tm.baseR + 0.05, 0.12, 64), matCopperDeep);
  tBase.position.y = 0.06;
  tBase.castShadow = true;
  tBase.receiveShadow = true;
  timerGroup.add(tBase);
  const tBody = new THREE.Mesh(new THREE.CylinderGeometry(Tm.bodyR, Tm.bodyR + 0.045, Tm.bodyH, 64), matCopper);
  tBody.position.y = 0.12 + Tm.bodyH / 2;
  tBody.castShadow = true;
  tBody.receiveShadow = true;
  timerGroup.add(tBody);
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.965, 0.06, 14, 80), matCopperHi);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.y = 0.632;
  bezel.castShadow = true;
  timerGroup.add(bezel);
  const dialFace = new THREE.Mesh(new THREE.CircleGeometry(0.955, 72), matPaper(txDial, { alphaTest: 0, roughness: 0.36, metalness: 0.15 }));
  dialFace.rotation.x = -Math.PI / 2;
  dialFace.position.y = 0.646;
  dialFace.receiveShadow = true;
  timerGroup.add(dialFace);

  // twisting knob group: copper pointer wedge + knurled knob
  const knobGroup = new THREE.Group();
  knobGroup.position.y = 0.652;
  timerGroup.add(knobGroup);
  const pointerShape = new THREE.Shape();
  pointerShape.moveTo(-0.062, 0.395);
  pointerShape.lineTo(0.062, 0.395);
  pointerShape.lineTo(0.05, 0.475);
  pointerShape.lineTo(0.0, 0.588);
  pointerShape.lineTo(-0.05, 0.475);
  pointerShape.closePath();
  const pointerGeo = new THREE.ShapeGeometry(pointerShape);
  pointerGeo.rotateX(-Math.PI / 2);
  const pointer = new THREE.Mesh(pointerGeo, new THREE.MeshStandardMaterial({ color: PALETTE.zest, metalness: 0.35, roughness: 0.35, side: THREE.DoubleSide, emissive: 0x3a2405, emissiveIntensity: 0.5 }));
  pointer.position.y = 0.004;
  knobGroup.add(pointer);
  const knobSide = new THREE.Mesh(new THREE.CylinderGeometry(Tm.knobR, Tm.knobR + 0.035, Tm.knobH, 44, 1, true), new THREE.MeshStandardMaterial({ map: txKnurl, metalness: 0.85, roughness: 0.36, bumpMap: txKnurl, bumpScale: 0.6 }));
  knobSide.position.y = 0.016 + Tm.knobH / 2;
  knobSide.castShadow = true;
  knobGroup.add(knobSide);
  const knobCap = new THREE.Mesh(new THREE.CircleGeometry(Tm.knobR, 44), new THREE.MeshStandardMaterial({ map: txKnobCap, metalness: 0.85, roughness: 0.3 }));
  knobCap.rotation.x = -Math.PI / 2;
  knobCap.position.y = 0.016 + Tm.knobH + 0.002;
  knobGroup.add(knobCap);
  const knobRim = new THREE.Mesh(new THREE.TorusGeometry(Tm.knobR + 0.004, 0.022, 10, 56), matCopperHi);
  knobRim.rotation.x = Math.PI / 2;
  knobRim.position.y = 0.016 + Tm.knobH;
  knobGroup.add(knobRim);
  const winder = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.22, 24), matCopperHi);
  winder.rotation.x = Math.PI / 2;
  winder.position.set(0, 0.33, 1.08);
  winder.castShadow = true;
  timerGroup.add(winder);

  const timerHit = hitCyl(1.32, 1.5, 'timer', 'desk');
  timerHit.position.y = 0.7;
  timerGroup.add(timerHit);
  hitMeshes.push(timerHit);

  /* ------------------------------------------------------------- pantry journal */
  const J = LAYOUT.journal;
  const journalGroup = new THREE.Group();
  journalGroup.position.set(P.journal.x, 0, P.journal.z);
  journalGroup.rotation.y = P.journal.yaw;
  scene.add(journalGroup);
  const jw = J.coverW;
  const jd = J.coverD;
  const backCover = new THREE.Mesh(slabGeo(jw, jd, 0.05, 0.045), matClothDark);
  backCover.position.y = 0.005;
  backCover.castShadow = true;
  backCover.receiveShadow = true;
  journalGroup.add(backCover);
  const pagesBlock = new THREE.Mesh(slabGeo(jw - 0.1, jd - 0.1, 0.04, 0.13), matPages);
  pagesBlock.position.y = 0.05;
  pagesBlock.castShadow = true;
  pagesBlock.receiveShadow = true;
  journalGroup.add(pagesBlock);
  const spreadMesh = flatPlane(J.w, J.d, matPaper(txSpread, { alphaTest: 0, roughness: 0.92 }), 0.182);
  journalGroup.add(spreadMesh);
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, jd + 0.02, 20), matClothDark);
  spine.rotation.x = Math.PI / 2;
  spine.position.set(-jw / 2 + 0.02, 0.098, 0);
  spine.castShadow = true;
  journalGroup.add(spine);

  const coverPivot = new THREE.Group();
  coverPivot.position.set(-jw / 2 + 0.02, 0.185, 0);
  journalGroup.add(coverPivot);
  const coverSlab = new THREE.Mesh(slabGeo(jw, jd, 0.05, 0.045), [matClothDark, matClothDark]);
  coverSlab.position.set(jw / 2 - 0.02, 0.0, 0);
  coverSlab.castShadow = true;
  coverPivot.add(coverSlab);
  const coverTop = flatPlane(jw, jd, matPaper(txCover, { alphaTest: 0.5, roughness: 0.84 }), 0.047);
  coverTop.position.x = jw / 2 - 0.02;
  coverPivot.add(coverTop);
  // inner endpaper — mapping pre-rotated so it reads correctly once the cover flips open
  const endGeo = new THREE.PlaneGeometry(jw - 0.04, jd - 0.04);
  endGeo.rotateY(Math.PI);
  endGeo.rotateX(-Math.PI / 2);
  const endpaper = new THREE.Mesh(endGeo, matPaper(txEndpaper, { alphaTest: 0, roughness: 0.9 }));
  endpaper.position.set(jw / 2 - 0.02, 0.002, 0);
  coverPivot.add(endpaper);

  const journalHit = hitBox(4.9, 0.7, 3.9, 'journal', 'desk');
  journalHit.position.y = 0.35;
  journalGroup.add(journalHit);
  hitMeshes.push(journalHit);

  /* ------------------------------------------------------------- knife roll + ticket */
  const K = LAYOUT.knife;
  const knifeGroup = new THREE.Group();
  knifeGroup.position.set(P.knife.x, 0, P.knife.z);
  knifeGroup.rotation.y = P.knife.yaw;
  scene.add(knifeGroup);

  const rollGroup = new THREE.Group();
  rollGroup.position.set(0, K.rollR, 0.28);
  knifeGroup.add(rollGroup);
  const rollGeo = new THREE.CylinderGeometry(K.rollR, K.rollR, K.rollLen, 44, 1, false);
  rollGeo.rotateZ(Math.PI / 2);
  const rollMesh = new THREE.Mesh(rollGeo, [
    new THREE.MeshStandardMaterial({ map: txRollSide, roughness: 0.78, metalness: 0.0 }),
    new THREE.MeshStandardMaterial({ map: txRollEnd, roughness: 0.85 }),
    new THREE.MeshStandardMaterial({ map: txRollEnd, roughness: 0.85 }),
  ]);
  rollMesh.castShadow = true;
  rollMesh.receiveShadow = true;
  rollGroup.add(rollMesh);
  for (const sx of [-0.72, 0.72]) {
    const strap = new THREE.Mesh(new THREE.CylinderGeometry(K.rollR + 0.028, K.rollR + 0.028, 0.17, 44, 1, true), matLeather);
    strap.rotation.z = Math.PI / 2;
    strap.position.x = sx;
    strap.castShadow = true;
    rollGroup.add(strap);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.075, 0.16), matCopperHi);
    buckle.position.set(sx, K.rollR + 0.03, 0.1);
    buckle.castShadow = true;
    rollGroup.add(buckle);
  }

  // unrolled waxed-canvas mat, anchored at its back edge so it grows toward the front
  const matGeo = new THREE.PlaneGeometry(K.matW, K.matD);
  matGeo.rotateX(-Math.PI / 2);
  matGeo.translate(0, 0, K.matD / 2);
  const matMesh = new THREE.Mesh(matGeo, matPaper(txMat, { roughness: 0.82 }));
  matMesh.position.set(0, 0.022, -1.25);
  matMesh.receiveShadow = true;
  matMesh.castShadow = true;
  matMesh.scale.z = 0.04;
  matMesh.visible = false;
  knifeGroup.add(matMesh);

  const ticketMesh = flatPlane(1.95, 0.975, matPaper(txTicket, { roughness: 0.88 }), 0.012);
  ticketMesh.position.set(0.12, 0.012, 1.38);
  ticketMesh.rotation.y = 0.14;
  ticketMesh.castShadow = true;
  knifeGroup.add(ticketMesh);

  const knifeHit = hitBox(3.4, 1.5, 2.6, 'knife', 'desk');
  knifeHit.position.set(0.08, 0.5, 0.1);
  knifeGroup.add(knifeHit);
  hitMeshes.push(knifeHit);

  /* ------------------------------------------------------------- decor */
  // folded linen towel
  const towelGroup = new THREE.Group();
  towelGroup.position.set(P.towel.x, 0, P.towel.z);
  towelGroup.rotation.y = P.towel.yaw;
  scene.add(towelGroup);
  const towelBase = new THREE.Mesh(slabGeo(5.0, 1.5, 0.16, 0.075), matLinenShade);
  towelBase.castShadow = true;
  towelBase.receiveShadow = true;
  towelGroup.add(towelBase);
  const towelTop = new THREE.Mesh(slabGeo(4.84, 1.34, 0.14, 0.07), matLinen);
  towelTop.position.set(0.04, 0.075, 0.03);
  towelTop.rotation.y = 0.012;
  towelTop.castShadow = true;
  towelGroup.add(towelTop);
  const towelPlane = flatPlane(4.84, 1.34, matPaper(txTowel, { alphaTest: 0, roughness: 0.95, color: 0xd4ded8 }), 0.148);
  towelPlane.position.set(0.04, 0.148, 0.03);
  towelPlane.rotation.y = 0.012;
  towelGroup.add(towelPlane);

  // brine jar with plums
  const jarGroup = new THREE.Group();
  jarGroup.position.set(P.jar.x, 0, P.jar.z);
  scene.add(jarGroup);
  const jarGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.05, 40, 1, true), matGlass);
  jarGlass.position.y = 0.56;
  jarGroup.add(jarGlass);
  const jarBase = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.56, 0.06, 40), matGlass);
  jarBase.position.y = 0.03;
  jarGroup.add(jarBase);
  const jarLid = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.075, 40), matGlass);
  jarLid.position.y = 1.14;
  jarGroup.add(jarLid);
  const jarBrine = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 0.78, 36), matBrine);
  jarBrine.position.y = 0.46;
  jarGroup.add(jarBrine);
  const jarBrineTop = new THREE.Mesh(new THREE.CircleGeometry(0.535, 40), new THREE.MeshStandardMaterial({ map: txJarTop, roughness: 0.22, metalness: 0.05 }));
  jarBrineTop.rotation.x = -Math.PI / 2;
  jarBrineTop.position.y = 0.855;
  jarGroup.add(jarBrineTop);
  const plumSpots = [[0.16, 0.22, 0.08], [-0.2, 0.26, -0.14], [0.02, 0.18, -0.24], [-0.08, 0.5, 0.2], [0.22, 0.56, -0.1]];
  plumSpots.forEach(([x, y, z]) => {
    const plum = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), matPlum);
    plum.position.set(x, y, z);
    plum.scale.set(1, 0.92, 1);
    jarGroup.add(plum);
  });
  const jarClamp = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.036, 10, 56), matCopperHi);
  jarClamp.rotation.x = Math.PI / 2;
  jarClamp.position.y = 1.115;
  jarGroup.add(jarClamp);
  const jarGasket = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.028, 8, 48), new THREE.MeshStandardMaterial({ color: 0xd8863f, roughness: 0.6 }));
  jarGasket.rotation.x = Math.PI / 2;
  jarGasket.position.y = 1.088;
  jarGroup.add(jarGasket);
  for (const s of [-1, 1]) {
    const wire = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.06), matCopperHi);
    wire.position.set(s * 0.63, 1.02, 0);
    jarGroup.add(wire);
  }

  // pinch bowl of flaky salt
  const saltGroup = new THREE.Group();
  saltGroup.position.set(P.salt.x, 0, P.salt.z);
  scene.add(saltGroup);
  const saltDish = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.44, 0.22, 44), new THREE.MeshStandardMaterial({ color: 0x3c6f4a, roughness: 0.26, metalness: 0.02 }));
  saltDish.position.y = 0.11;
  saltDish.castShadow = true;
  saltDish.receiveShadow = true;
  saltGroup.add(saltDish);
  const saltMound = new THREE.Mesh(new THREE.SphereGeometry(0.42, 26, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf6f8f4, roughness: 0.96 }));
  saltMound.scale.y = 0.42;
  saltMound.position.y = 0.17;
  saltGroup.add(saltMound);

  // basil sprig
  const sprigGroup = new THREE.Group();
  sprigGroup.position.set(P.sprig.x, 0.02, P.sprig.z);
  sprigGroup.rotation.y = P.sprig.rot;
  scene.add(sprigGroup);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 1.7, 8), matBasil);
  stem.rotation.z = Math.PI / 2;
  stem.position.y = 0.05;
  sprigGroup.add(stem);
  const leafGeo = new THREE.SphereGeometry(0.2, 12, 8);
  for (let i = 0; i < 9; i += 1) {
    const t = i / 8;
    const side = i % 2 ? 1 : -1;
    const leaf = new THREE.Mesh(leafGeo, matLeaf);
    leaf.scale.set(1.25 - t * 0.4, 0.14, 0.62);
    leaf.position.set(-0.72 + t * 1.46, 0.07 + (i % 3) * 0.012, side * (0.17 + t * 0.06));
    leaf.rotation.y = side * 0.85;
    leaf.rotation.z = side * 0.18;
    leaf.castShadow = true;
    sprigGroup.add(leaf);
  }

  // copper tasting spoon
  const spoon = new THREE.Group();
  spoon.position.set(P.spoon.x, 0.055, P.spoon.z);
  spoon.rotation.y = P.spoon.rot;
  scene.add(spoon);
  const spoonHandle = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.86, 6, 12), matCopperHi);
  spoonHandle.rotation.z = Math.PI / 2;
  spoonHandle.position.x = -0.32;
  spoonHandle.castShadow = true;
  spoon.add(spoonHandle);
  const spoonBowl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), matCopperHi);
  spoonBowl.scale.set(1.25, 0.36, 0.85);
  spoonBowl.position.x = 0.44;
  spoonBowl.castShadow = true;
  spoon.add(spoonBowl);

  // bergamots
  const citrusGroup = new THREE.Group();
  citrusGroup.position.set(P.citrus.x, 0, P.citrus.z);
  scene.add(citrusGroup);
  const citrusMat = new THREE.MeshStandardMaterial({ map: txCitrus, roughness: 0.55, metalness: 0.0 });
  const citrusSpots = [[0, 0.33, 0, 0.36], [0.56, 0.3, 0.28, 0.32], [-0.5, 0.3, 0.34, 0.31]];
  citrusSpots.forEach(([x, y, z, r], i) => {
    const fruit = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), citrusMat);
    fruit.position.set(x, y, z);
    fruit.scale.set(1, 0.9, 1.04);
    fruit.rotation.y = i * 1.3;
    fruit.castShadow = true;
    fruit.receiveShadow = true;
    citrusGroup.add(fruit);
    const nip = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.09, 8), matCitrusNub());
    nip.position.set(x, y + r * 0.88, z);
    citrusGroup.add(nip);
  });
  function matCitrusNub() {
    return new THREE.MeshStandardMaterial({ color: 0x5c7a3c, roughness: 0.7 });
  }
  const citrusLeaf = new THREE.Mesh(leafGeo, matLeaf);
  citrusLeaf.scale.set(1.5, 0.12, 0.7);
  citrusLeaf.position.set(0.25, 0.68, -0.1);
  citrusLeaf.rotation.y = 0.5;
  citrusLeaf.rotation.z = 0.25;
  citrusGroup.add(citrusLeaf);

  // scattered peppercorns
  const pepMat = new THREE.MeshStandardMaterial({ color: 0x2c221c, roughness: 0.7 });
  const pepGeo = new THREE.SphereGeometry(0.05, 10, 8);
  const pr = (() => { let s = 4211; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
  for (let i = 0; i < 18; i += 1) {
    const pep = new THREE.Mesh(pepGeo, pepMat);
    const aroundSalt = i < 9;
    const bx = aroundSalt ? P.salt.x + (pr() - 0.5) * 2.0 : P.spoon.x + (pr() - 0.5) * 1.4;
    const bz = aroundSalt ? P.salt.z + 0.8 + pr() * 0.5 : P.spoon.z + (pr() - 0.5) * 1.6;
    pep.position.set(bx, 0.05, bz);
    pep.castShadow = true;
    scene.add(pep);
  }

  /* ------------------------------------------------------------- lights */
  const hemi = new THREE.HemisphereLight(0xe4eee7, 0x2c3731, 0.9);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff6e8, 2.4);
  key.position.set(-7, 16, -5.5);
  key.target.position.set(0, 0, 0.6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -13;
  key.shadow.camera.right = 13;
  key.shadow.camera.top = 12;
  key.shadow.camera.bottom = -12;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 40;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key);
  scene.add(key.target);

  const fill = new THREE.DirectionalLight(0xcfe0d6, 0.42);
  fill.position.set(9, 9, 7);
  scene.add(fill);

  const rimLight = new THREE.DirectionalLight(0xf2e6d0, 0.3);
  rimLight.position.set(2, 5, -12);
  scene.add(rimLight);

  const glow = new THREE.PointLight(0xff8f4a, 0, 11, 2);
  glow.position.set(P.timer.x, 3.4, P.timer.z);
  scene.add(glow);

  /* ------------------------------------------------------------- result */
  return {
    scene,
    hitMeshes,
    light: { hemi, key, fill, rim: rimLight, glow },
    group: {
      boardGroup,
      tinGroup,
      lidPivot,
      cardPivots,
      mokaGroup,
      timerGroup,
      knobGroup,
      journalGroup,
      coverPivot,
      knifeGroup,
      rollGroup,
      matMesh,
      ticketMesh,
      towelGroup,
      jarGroup,
      saltGroup,
      sprigGroup,
      spoon,
      citrusGroup,
    },
    mesh: { cardMeshes, dialFace, pointer, lidTop, spreadMesh, coverTop, endpaper },
    data: { cardCount: RECIPES.length },
  };
}

import * as THREE from 'three';
import * as CANNON from 'cannon-es';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const canvas = $('#game-canvas');
const START_Z = 4;
const RUN_LENGTH = 210;
const FINISH_Z = START_Z + RUN_LENGTH;
const TRACK_MIN_Z = -18;
const TRACK_MAX_Z = FINISH_Z + 34;
const TRACK_CENTER_Z = (TRACK_MIN_Z + TRACK_MAX_Z) / 2;
const TRACK_LENGTH = TRACK_MAX_Z - TRACK_MIN_Z;
const TRACK_HALF_W = 8;

const LEVELS = [
  {
    name: 'NEON DISTRICT', label: '01', sky: '#0b2028', fog: '#0b2028',
    road: '#182b30', ground: '#203538', accent: '#d8ff39', secondary: '#ff6542',
    backdrop: 'city', gravity: -9.82,
    obstacles: [[22, 'ramp'], [40, 'barrier'], [58, 'spring'], [76, 'ramp'], [96, 'hammer'], [116, 'barrier'], [136, 'spring'], [156, 'ramp'], [176, 'hammer'], [198, 'barrier']]
  },
  {
    name: 'REDROCK RALLY', label: '02', sky: '#38241c', fog: '#38241c',
    road: '#382a26', ground: '#634537', accent: '#ffb14d', secondary: '#ff6542',
    backdrop: 'canyon', gravity: -9.82,
    obstacles: [[22, 'ramp'], [40, 'crusher'], [58, 'barrier'], [76, 'ramp'], [96, 'crusher'], [116, 'spring'], [136, 'ramp'], [154, 'barrier'], [172, 'crusher'], [192, 'spring']]
  },
  {
    name: 'FROSTBITE LAB', label: '03', sky: '#122b3d', fog: '#122b3d',
    road: '#1e3946', ground: '#577c84', accent: '#77f4ff', secondary: '#dc6aff',
    backdrop: 'ice', gravity: -7.6,
    obstacles: [[22, 'ramp'], [40, 'laser'], [58, 'barrier'], [76, 'ramp'], [94, 'laser'], [114, 'spring'], [132, 'ramp'], [150, 'laser'], [168, 'barrier'], [188, 'spring']]
  }
];

const POSE_NAMES = ['LAUNCH', 'TUCK', 'STAR'];

const RAG_SPEC = [
  { name: 'pelvis', x: 0, y: -.22, z: 0, r: .22, shape: 'box', size: [.4, .28, .32], mass: 12 },
  { name: 'chest', x: 0, y: .16, z: 0, r: .27, shape: 'box', size: [.52, .52, .34], mass: 14 },
  { name: 'head', x: 0, y: .58, z: 0, r: .19, shape: 'sphere', mass: 6 },
  { name: 'shoulderL', x: -.29, y: .22, z: 0, r: .13, shape: 'sphere', mass: 3.5 },
  { name: 'elbowL', x: -.43, y: .04, z: .05, r: .11, shape: 'sphere', mass: 3 },
  { name: 'handL', x: -.48, y: -.14, z: .18, r: .10, shape: 'sphere', mass: 2.5 },
  { name: 'shoulderR', x: .29, y: .22, z: 0, r: .13, shape: 'sphere', mass: 3.5 },
  { name: 'elbowR', x: .43, y: .04, z: .05, r: .11, shape: 'sphere', mass: 3 },
  { name: 'handR', x: .48, y: -.14, z: .18, r: .10, shape: 'sphere', mass: 2.5 },
  { name: 'hipL', x: -.15, y: -.27, z: 0, r: .15, shape: 'sphere', mass: 4 },
  { name: 'kneeL', x: -.18, y: -.14, z: .12, r: .12, shape: 'sphere', mass: 3.5 },
  { name: 'footL', x: -.18, y: -.58, z: .14, r: .13, shape: 'sphere', mass: 3.5 },
  { name: 'hipR', x: .15, y: -.27, z: 0, r: .15, shape: 'sphere', mass: 4 },
  { name: 'kneeR', x: .18, y: -.14, z: .12, r: .12, shape: 'sphere', mass: 3.5 },
  { name: 'footR', x: .18, y: -.58, z: .14, r: .13, shape: 'sphere', mass: 3.5 }
];
const RAG_SPEC_MAP = new Map(RAG_SPEC.map((part) => [part.name, part]));

const RAG_LINKS = [
  ['pelvis', 'chest', .24, 'suit'],
  ['chest', 'head', .14, 'skin'],
  ['chest', 'shoulderL', .13, 'clothing'],
  ['shoulderL', 'elbowL', .11, 'clothing'],
  ['elbowL', 'handL', .09, 'clothing'],
  ['chest', 'shoulderR', .13, 'clothing'],
  ['shoulderR', 'elbowR', .11, 'clothing'],
  ['elbowR', 'handR', .09, 'clothing'],
  ['pelvis', 'hipL', .14, 'suit'],
  ['hipL', 'kneeL', .13, 'suit'],
  ['kneeL', 'footL', .11, 'clothing'],
  ['pelvis', 'hipR', .14, 'suit'],
  ['hipR', 'kneeR', .13, 'suit'],
  ['kneeR', 'footR', .11, 'clothing']
];

const RAG_JOINTS = [
  ['pelvis', 'chest'], ['chest', 'head'],
  ['chest', 'shoulderL'], ['shoulderL', 'elbowL'], ['elbowL', 'handL'],
  ['chest', 'shoulderR'], ['shoulderR', 'elbowR'], ['elbowR', 'handR'],
  ['pelvis', 'hipL'], ['hipL', 'kneeL'], ['kneeL', 'footL'],
  ['pelvis', 'hipR'], ['hipR', 'kneeR'], ['kneeR', 'footR']
];

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(LEVELS[0].sky);
scene.fog = new THREE.FogExp2(LEVELS[0].fog, .0125);
const camera = new THREE.PerspectiveCamera(54, innerWidth / innerHeight, .1, 420);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.outputColorSpace = THREE.SRGBColorSpace;

scene.add(new THREE.HemisphereLight(0xb9e8e4, 0x202c2c, 1.35));
const sun = new THREE.DirectionalLight(0xffedc4, 3.1);
sun.position.set(-12, 24, -4);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -24;
sun.shadow.camera.right = 24;
sun.shadow.camera.top = 24;
sun.shadow.camera.bottom = -24;
sun.shadow.camera.near = .5;
sun.shadow.camera.far = 90;
scene.add(sun);
scene.add(sun.target);
const fill = new THREE.PointLight(0x56e6d4, 18, 38);
fill.position.set(6, 8, 8);
scene.add(fill);
const clock = new THREE.Clock();

// State
let world = null;
let materials = null;
let runGroup = null;
let previewGroup = null;
let previewHuman = null;
let runnerBody = null;
let ragdoll = null;
let ragBodies = null;
let ragOffsets = new Map();
let ragVisuals = [];
let ragLinks = [];
let ragConstraints = [];
let harnessConstraints = [];
let obstacles = [];
let pickups = [];
let springZones = [];
let rampZones = [];
let scoredImpacts = new WeakSet();
let selectedLevel = 0;
let selectedPose = 0;
let runState = 'menu';
let boostCount = 2;
let bonusScore = 0;
let distance = 0;
let freeFlight = false;
let chargingPush = false;
let pushCharge = 0;
let boostTimer = 0;
let launchTime = 0;
let settleTime = 0;
let lastTumbleAt = -10;
let lastImpactAt = -10;
let elapsed = 0;
let toastTimer = 0;
let bannerTimer = 0;
let muted = false;

const keys = new Set();
const touch = { left: false, right: false, forward: false };
const cameraTarget = new THREE.Vector3(0, 1.4, START_Z + 4.5);
const UP = new THREE.Vector3(0, 1, 0);
const tmpDir = new THREE.Vector3();
const tmpMid = new THREE.Vector3();

// Shared helpers
function makeMat(color, roughness = .65, metalness = .05, emissive = 0x000000) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, emissive, emissiveIntensity: emissive ? .85 : 0 });
}
function makeGlowMat(color, intensity = 1.4) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: .35,
    metalness: .12,
    emissive: new THREE.Color(color),
    emissiveIntensity: intensity
  });
}
function addMeshBox(parent, size, material, pos, rotationX = 0, rotationY = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...pos);
  mesh.rotation.x = rotationX;
  mesh.rotation.y = rotationY;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function disposeGroup(group) {
  if (!group) return;
  group.traverse((node) => {
    if (node.geometry) node.geometry.dispose();
    if (node.material) {
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
    }
  });
  group.removeFromParent();
}
function clearInputs() {
  keys.clear();
  touch.left = false;
  touch.right = false;
  touch.forward = false;
  chargingPush = false;
  pushCharge = 0;
  $$('.touch-controls button').forEach((b) => b.classList.remove('active'));
}

// Environment and physics
function buildEnvironment(parent, level, startZ, endZ, decor = true) {
  const length = endZ - startZ;
  const center = (startZ + endZ) / 2;
  const roadMat = makeMat(level.road, .88, .04);
  const groundMat = makeMat(level.ground, .95, .02);
  const stripeMat = makeGlowMat(level.accent, .75);
  const edgeMat = makeMat('#5f777a', .5, .25);

  addMeshBox(parent, [16, .7, length], roadMat, [0, -.38, center]);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -.74, center);
  ground.receiveShadow = true;
  parent.add(ground);

  for (let z = Math.ceil(startZ / 12) * 12; z < endZ; z += 12) {
    addMeshBox(parent, [.12, .035, 4.2], stripeMat, [0, -.02, z]);
  }
  for (const x of [-7.85, 7.85]) {
    addMeshBox(parent, [.18, .22, length], edgeMat, [x, -.1, center]);
    addMeshBox(parent, [.09, .07, length], stripeMat, [x, .04, center]);
  }
  for (let z = Math.ceil(startZ / 14) * 14; z < endZ; z += 14) {
    for (const side of [-1, 1]) {
      addMeshBox(parent, [.11, 1.1, .11], edgeMat, [side * 8.25, .45, z]);
      addMeshBox(parent, [.4, .1, .4], stripeMat, [side * 8.25, 1.02, z]);
    }
  }

  if (!decor) {
    parent.traverse((obj) => { if (obj.isMesh) obj.castShadow = false; });
    return;
  }
  let seed = level.name.length * 137 + level.fog.length * 29;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  for (let z = startZ - 4; z < endZ; z += 15) {
    for (const side of [-1, 1]) {
      const h = 2.4 + rnd() * 7;
      const w = 2 + rnd() * 3.2;
      const x = side * (15 + rnd() * 12);
      if (level.backdrop === 'city') {
        addMeshBox(parent, [w, h, 4 + rnd() * 4], makeMat(rnd() > .5 ? '#243b40' : '#2e4548', .9, .02), [x, h / 2 - .5, z]);
        for (let wy = .8; wy < h - .4; wy += 2.0) {
          addMeshBox(parent, [.06, .42, .52], stripeMat, [x - side * (w / 2 + .04), wy, z + 1.2]);
        }
      } else if (level.backdrop === 'canyon') {
        const rock = new THREE.Mesh(
          new THREE.DodecahedronGeometry(w * .65, 0),
          makeMat(rnd() > .5 ? '#8f5a3e' : '#a36a48', .97, .01)
        );
        rock.position.set(x, h * .22, z);
        rock.scale.set(1, h / w, 1.3);
        rock.rotation.y = rnd() * 3;
        rock.castShadow = true;
        rock.receiveShadow = true;
        parent.add(rock);
      } else {
        const crystal = new THREE.Mesh(
          new THREE.ConeGeometry(.55 + rnd() * .75, 2 + rnd() * 4.5, 5),
          makeMat(rnd() > .5 ? '#6f9ba4' : '#86b7bd', .32, .12)
        );
        crystal.position.set(x, 1.2 + rnd() * 2, z);
        crystal.rotation.y = rnd() * 3;
        crystal.castShadow = true;
        parent.add(crystal);
      }
    }
  }
  if (level.backdrop === 'ice') {
    for (let i = 0; i < 14; i++) {
      const crystal = new THREE.Mesh(
        new THREE.ConeGeometry(.5 + rnd() * .8, 1.8 + rnd() * 3.8, 5),
        makeMat('#78cbd4', .28, .14)
      );
      crystal.position.set((rnd() > .5 ? 1 : -1) * (10 + rnd() * 14), 1.2 + rnd() * 1.5, startZ + rnd() * length);
      parent.add(crystal);
    }
  }
  // Static scenery receives light but does not need to render into the shadow map.
  parent.traverse((obj) => { if (obj.isMesh) obj.castShadow = false; });
}

function setupPhysics(level) {
  world = new CANNON.World({ gravity: new CANNON.Vec3(0, level.gravity, 0), allowSleep: false });
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.solver.iterations = 14;
  world.solver.tolerance = .001;
  world.defaultContactMaterial.friction = .55;
  world.defaultContactMaterial.restitution = .08;

  materials = {
    ground: new CANNON.Material('ground'),
    obstacle: new CANNON.Material('obstacle'),
    runner: new CANNON.Material('runner'),
    ragdoll: new CANNON.Material('ragdoll')
  };
  world.addContactMaterial(new CANNON.ContactMaterial(materials.ground, materials.runner, { friction: .55, restitution: .08 }));
  world.addContactMaterial(new CANNON.ContactMaterial(materials.ground, materials.ragdoll, { friction: .68, restitution: .12 }));
  world.addContactMaterial(new CANNON.ContactMaterial(materials.obstacle, materials.runner, { friction: .42, restitution: .18 }));
  world.addContactMaterial(new CANNON.ContactMaterial(materials.obstacle, materials.ragdoll, { friction: .5, restitution: .22 }));

  const groundBody = new CANNON.Body({ mass: 0, material: materials.ground });
  groundBody.addShape(new CANNON.Box(new CANNON.Vec3(TRACK_HALF_W, .35, TRACK_LENGTH / 2)));
  groundBody.position.set(0, -.38, TRACK_CENTER_Z);
  world.addBody(groundBody);

  for (const x of [-7.9, 7.9]) {
    const rail = new CANNON.Body({ mass: 0, material: materials.ground });
    rail.addShape(new CANNON.Box(new CANNON.Vec3(.1, .3, TRACK_LENGTH / 2)));
    rail.position.set(x, .1, TRACK_CENTER_Z);
    world.addBody(rail);
  }
}

function addStaticBox({ x, y, z, sx, sy, sz, color, mat: materialOverride, rotationX = 0, collider = true, kind = 'obstacle', parent = runGroup }) {
  const material = materialOverride || makeMat(color, .58, .12);
  const mesh = addMeshBox(parent, [sx, sy, sz], material, [x, y, z], rotationX);
  let body = null;
  if (collider && world) {
    body = new CANNON.Body({ mass: 0, material: materials.obstacle });
    body.addShape(new CANNON.Box(new CANNON.Vec3(sx / 2, sy / 2, sz / 2)));
    body.position.set(x, y, z);
    if (rotationX) body.quaternion.setFromEuler(rotationX, 0, 0);
    body.kind = kind;
    world.addBody(body);
    obstacles.push({ body, mesh });
  }
  return { mesh, body };
}

function buildObstacle(z, kind, level, index) {
  const accent = level.accent;
  const secondary = level.secondary;

  if (kind === 'ramp') {
    const angle = -.2;
    addStaticBox({
      x: 0, y: .62, z, sx: 5, sy: .28, sz: 8,
      color: level.backdrop === 'ice' ? '#6f9ba2' : level.backdrop === 'canyon' ? '#a86e42' : '#71888a',
      rotationX: angle, collider: false
    });
    for (const x of [-2.3, 2.3]) {
      addStaticBox({
        x, y: .77, z, sx: .12, sy: .12, sz: 7.9,
        mat: makeGlowMat(accent, 1.2), rotationX: angle, collider: false
      });
    }
    rampZones.push({ z, activated: false });
  } else if (kind === 'barrier') {
    const side = index % 2 ? 1 : -1;
    const x = side * 2.35;
    addStaticBox({ x, y: .98, z, sx: 2.5, sy: 1.9, sz: 1.4, color: secondary, kind: 'obstacle' });
    for (let j = -2; j <= 2; j++) {
      addStaticBox({ x: x + j * .42, y: .98, z: z - .72, sx: .2, sy: 1.4, sz: .04, color: '#1a2427', collider: false });
    }
    addStaticBox({ x, y: .08, z, sx: 2.9, sy: .22, sz: 1.7, color: '#2b3335', collider: false });
  } else if (kind === 'spring') {
    addStaticBox({ x: 0, y: .06, z, sx: 4.8, sy: .18, sz: 2.2, color: '#202d31', kind: 'spring-pad' });
    addStaticBox({ x: 0, y: .19, z, sx: 4.1, sy: .1, sz: 1.6, mat: makeGlowMat(accent, 1.5), collider: false });
    for (const side of [-1, 1]) {
      addStaticBox({ x: side * 2.35, y: .42, z, sx: .26, sy: .84, sz: .26, color: secondary, collider: false });
      addStaticBox({ x: side * 2.35, y: .9, z, sx: .42, sy: .12, sz: .42, mat: makeGlowMat(accent, 1.2), collider: false });
    }
    springZones.push({ z, activated: false });
  } else if (kind === 'hammer' || kind === 'crusher') {
    const hammer = kind === 'hammer';
    const x = hammer ? (index % 2 ? 2.45 : -2.45) : 0;
    const y = hammer ? 1.55 : 1.45;
    const sx = hammer ? 1.55 : 2.35;
    const sy = hammer ? 1.55 : 1.7;
    const sz = hammer ? 1.45 : 1.6;
    addStaticBox({ x, y, z, sx, sy, sz, color: secondary, kind: 'obstacle' });
    addStaticBox({ x, y: y + sy / 2 + .16, z, sx: sx + .18, sy: .22, sz: sz + .18, color: '#2a3335', collider: false });
    const beamY = 4.55;
    addStaticBox({ x, y: beamY, z, sx: 6.5, sy: .22, sz: .32, color: '#d7decf', collider: false });
    addStaticBox({ x, y: (beamY + y + sy / 2) / 2, z, sx: .16, sy: beamY - (y + sy / 2), sz: .16, color: '#899895', collider: false });
    for (const side of [-1, 1]) {
      addStaticBox({ x: x + side * 3.15, y: 2.4, z, sx: .2, sy: .56, sz: .56, color: accent, collider: false });
    }
  } else if (kind === 'laser') {
    const x = index % 2 ? 1 : -1;
    addStaticBox({ x, y: .52, z, sx: 6.2, sy: .18, sz: .2, mat: makeGlowMat(secondary, 2.2), kind: 'obstacle' });
    for (const side of [-1, 1]) {
      const ex = x + side * 3.2;
      addStaticBox({ x: ex, y: .72, z, sx: .42, sy: 1.5, sz: .55, color: '#1f2b2f', collider: false });
      addStaticBox({ x: ex, y: 1.24, z, sx: .5, sy: .18, sz: .6, mat: makeGlowMat(accent, 1.5), collider: false });
    }
  }
}

function buildCourse(level) {
  level.obstacles.forEach(([z, kind], index) => buildObstacle(z, kind, level, index));

  const xs = [-2.4, 0, 2.4];
  let pickupIndex = 0;
  for (let z = 14; z < FINISH_Z - 8; z += 16, pickupIndex++) {
    const x = xs[pickupIndex % 3];
    const group = new THREE.Group();
    group.position.set(x, 1.05, z);
    runGroup.add(group);
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(.38, 0),
      makeMat(level.accent, .22, .25, new THREE.Color(level.accent).multiplyScalar(.35))
    );
    crystal.rotation.z = .28;
    crystal.castShadow = true;
    group.add(crystal);
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(.58, .035, 8, 24),
      makeMat(level.accent, .3, .15, new THREE.Color(level.accent).multiplyScalar(.3))
    );
    halo.rotation.x = Math.PI / 2;
    group.add(halo);
    pickups.push({ group, baseY: 1.05, x, z, got: false, phase: pickupIndex * 1.7 });
  }

  const gateMat = makeGlowMat(level.accent, 1.1);
  for (const x of [-6.2, 6.2]) {
    addStaticBox({ x, y: 2.4, z: FINISH_Z, sx: .32, sy: 4.8, sz: .32, mat: gateMat, collider: false });
  }
  addStaticBox({ x: 0, y: 4.7, z: FINISH_Z, sx: 12.7, sy: .32, sz: .32, mat: gateMat, collider: false });
  for (let i = 0; i < 10; i++) {
    const x = -5.5 + i * 1.1;
    addStaticBox({
      x, y: 4.05, z: FINISH_Z, sx: 1.1, sy: .7, sz: .06,
      color: i % 2 === 0 ? '#e8eadf' : '#17262b', collider: false
    });
  }
  for (const z of [78, 150]) {
    for (const x of [-7.3, 7.3]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, .06, 8, 32), gateMat);
      ring.position.set(x, 2.6, z);
      ring.rotation.y = Math.PI / 2;
      runGroup.add(ring);
    }
  }
}

// Runner and ragdoll
function posePoint(name, x, y, z, poseIndex) {
  const side = name.endsWith('L') ? -1 : 1;
  if (poseIndex === 1) {
    if (name.startsWith('elbow')) return [side * .24, .1, .12];
    if (name.startsWith('hand')) return [side * .17, -.02, .24];
    if (name.startsWith('knee')) return [side * .15, -.28, .18];
    if (name.startsWith('foot')) return [side * .15, -.58, .2];
  }
  if (poseIndex === 2) {
    if (name.startsWith('shoulder')) return [side * .34, .22, 0];
    if (name.startsWith('elbow')) return [side * .62, .32, 0];
    if (name.startsWith('hand')) return [side * .9, .4, 0];
    if (name.startsWith('knee')) return [side * .38, -.4, .08];
    if (name.startsWith('foot')) return [side * .56, -.58, .12];
  }
  return [x, y, z];
}

function bodyMaterialKey(name) {
  if (name === 'head') return 'helmet';
  if (name.startsWith('hand')) return 'skin';
  if (name.startsWith('foot')) return 'shoe';
  if (name === 'pelvis' || name === 'chest' || name.startsWith('hip') || name.startsWith('knee')) return 'suit';
  return 'clothing';
}

function createRunnerMaterials(level) {
  return {
    suit: makeMat(level.secondary, .5, .06),
    clothing: makeMat('#ded8c4', .74, .02),
    helmet: makeMat(level.accent, .28, .18, new THREE.Color(level.accent).multiplyScalar(.18)),
    skin: makeMat('#d9b89a', .72, .02),
    shoe: makeMat('#1a2427', .58, .06)
  };
}

function createRunner() {
  const body = new CANNON.Body({ mass: 80, material: materials.runner, linearDamping: .12, angularDamping: .8 });
  body.addShape(new CANNON.Box(new CANNON.Vec3(.42, .26, .55)));
  body.position.set(0, .72, START_Z);
  body.fixedRotation = true;
  body.updateMassProperties();
  body.collisionFilterGroup = 2;
  body.collisionFilterMask = 1;
  body.allowSleep = false;
  body.angularVelocity.set(0, 0, 0);
  world.addBody(body);
  return body;
}

function onRagdollCollide(event) {
  if (!freeFlight || runState !== 'playing') return;
  const other = event.body;
  if (!other || other.kind !== 'obstacle') return;
  if (scoredImpacts.has(other)) return;
  const contact = event.contact;
  const impact = Math.abs(contact && contact.getImpactVelocityAlongNormal ? contact.getImpactVelocityAlongNormal() : 0);
  if (impact < 3.8 || elapsed - lastImpactAt < .55) return;
  scoredImpacts.add(other);
  lastImpactAt = elapsed;
  bonusScore += 250;
  showToast('HARD IMPACT +250');
  playTone(170, .13, 'sawtooth', .035);
}

function createRagdoll(level) {
  removeConstraints(ragConstraints);
  removeConstraints(harnessConstraints);
  ragConstraints = [];
  harnessConstraints = [];
  ragVisuals = [];
  ragLinks = [];
  ragOffsets = new Map();
  ragBodies = {};
  const mats = createRunnerMaterials(level);
  const base = runnerBody.position;

  for (const item of RAG_SPEC) {
    const [lx, ly, lz] = posePoint(item.name, item.x, item.y, item.z, selectedPose);
    const body = new CANNON.Body({ mass: item.mass, material: materials.ragdoll, linearDamping: .08, angularDamping: .28 });
    if (item.shape === 'box') {
      body.addShape(new CANNON.Box(new CANNON.Vec3(item.size[0] / 2, item.size[1] / 2, item.size[2] / 2)));
    } else {
      body.addShape(new CANNON.Sphere(item.r));
    }
    body.position.set(base.x + lx, base.y + ly, base.z + lz);
    body.collisionFilterGroup = 2;
    body.collisionFilterMask = 1;
    body.allowSleep = false;
    body.partName = item.name;
    body.addEventListener('collide', onRagdollCollide);
    world.addBody(body);
    ragBodies[item.name] = body;
    ragOffsets.set(body, new THREE.Vector3(lx, ly, lz));

    const geom = item.shape === 'box'
      ? new THREE.BoxGeometry(...item.size)
      : new THREE.SphereGeometry(item.r, 18, 14);
    const mesh = new THREE.Mesh(geom, mats[bodyMaterialKey(item.name)]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    runGroup.add(mesh);
    ragVisuals.push({ body, mesh });
  }

  for (const [a, b, radius, key] of RAG_LINKS) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 1, 10), mats[key]);
    mesh.castShadow = true;
    runGroup.add(mesh);
    ragLinks.push({ a: ragBodies[a], b: ragBodies[b], mesh });
  }

  for (const [a, b] of RAG_JOINTS) {
    const A = ragBodies[a];
    const B = ragBodies[b];
    const p = new CANNON.Vec3(
      (A.position.x + B.position.x) / 2,
      (A.position.y + B.position.y) / 2,
      (A.position.z + B.position.z) / 2
    );
    const joint = new CANNON.PointToPointConstraint(A, A.pointToLocalFrame(p), B, B.pointToLocalFrame(p), 1e5);
    world.addConstraint(joint);
    ragConstraints.push(joint);
  }

  ragdoll = { bodies: ragBodies, materials: mats };
  syncRagdoll();
  carryRagdoll();
  attachHarness();
  syncRagdoll();
}

function removeConstraints(list) {
  if (!world || !list) return;
  for (const constraint of list) world.removeConstraint(constraint);
}

function attachHarness() {
  if (!runnerBody || !ragBodies || !world) return;
  removeConstraints(harnessConstraints);
  harnessConstraints = [];
  for (const name of ['pelvis', 'chest']) {
    const body = ragBodies[name];
    const anchor = body.position.clone();
    const constraint = new CANNON.PointToPointConstraint(
      runnerBody,
      runnerBody.pointToLocalFrame(anchor),
      body,
      body.pointToLocalFrame(anchor),
      1e6
    );
    world.addConstraint(constraint);
    harnessConstraints.push(constraint);
  }
}

function carryRagdoll() {
  if (!runnerBody || !ragBodies) return;
  const b = runnerBody;
  for (const [body, off] of ragOffsets) {
    body.position.set(b.position.x + off.x, b.position.y + off.y, b.position.z + off.z);
    body.quaternion.set(0, 0, 0, 1);
    body.velocity.set(b.velocity.x, 0, b.velocity.z);
    body.angularVelocity.set(0, 0, 0);
  }
}

function syncRagdoll() {
  if (!ragBodies) return;
  for (const { body, mesh } of ragVisuals) {
    mesh.position.copy(body.position);
    mesh.quaternion.copy(body.quaternion);
  }
  for (const { a, b, mesh } of ragLinks) {
    tmpMid.set(
      (a.position.x + b.position.x) / 2,
      (a.position.y + b.position.y) / 2,
      (a.position.z + b.position.z) / 2
    );
    tmpDir.set(b.position.x - a.position.x, b.position.y - a.position.y, b.position.z - a.position.z);
    const len = tmpDir.length();
    mesh.position.copy(tmpMid);
    mesh.scale.set(1, Math.max(.01, len), 1);
    if (len > .0001) {
      tmpDir.multiplyScalar(1 / len);
      mesh.quaternion.setFromUnitVectors(UP, tmpDir);
    }
  }
}

// Input helpers
const isForward = () => keys.has('KeyW') || keys.has('ArrowUp') || keys.has('w') || keys.has('arrowup') || touch.forward;
const isBrake = () => keys.has('KeyS') || keys.has('ArrowDown') || keys.has('s') || keys.has('arrowdown');
const isLeft = () => keys.has('KeyA') || keys.has('ArrowLeft') || keys.has('a') || keys.has('arrowleft') || touch.left;
const isRight = () => keys.has('KeyD') || keys.has('ArrowRight') || keys.has('d') || keys.has('arrowright') || touch.right;

// Launch and game updates
function launchRunner(charge = pushCharge) {
  if (runState !== 'playing' || freeFlight || !runnerBody || !ragBodies) return;
  freeFlight = true;
  launchTime = elapsed;
  settleTime = 0;
  chargingPush = false;
  removeConstraints(harnessConstraints);
  harnessConstraints = [];
  const clamped = THREE.MathUtils.clamp(charge, 0, 1);
  const power = .45 + clamped * .9;
  const forward = isForward() ? 1 : .72;
  const baseVx = runnerBody.velocity.x;
  const baseVy = Math.max(0, runnerBody.velocity.y);
  const baseVz = runnerBody.velocity.z;

  for (const body of Object.values(ragBodies)) {
    body.velocity.set(baseVx * .5, baseVy * .4, baseVz * .72 + 2.4 * forward * power);
    body.velocity.y += (body === ragBodies.chest ? 3.2 : 1.4) * power;
    body.velocity.x += (Math.random() - .5) * 1.3 * power;
    body.velocity.z += (body === ragBodies.chest ? 2.2 : .8) * power * forward;
    body.angularVelocity.set(
      (Math.random() - .5) * 4.5 * power,
      (Math.random() - .5) * 5.5 * power,
      (Math.random() - .5) * 4.5 * power
    );
    body.wakeUp();
  }
  runnerBody.velocity.set(0, 0, 0);
  runnerBody.angularVelocity.set(0, 0, 0);
  lastImpactAt = elapsed;
  showToast(`LAUNCH ${Math.round(clamped * 100)}% — LET IT FLY`);
  playTone(300 + clamped * 200, .13, 'triangle', .04);
}

function beginPush() {
  if (runState === 'playing' && !freeFlight && ragBodies && !chargingPush) {
    chargingPush = true;
    pushCharge = 0;
  }
}

function releasePush() {
  if (!chargingPush) return;
  const charge = pushCharge;
  chargingPush = false;
  pushCharge = 0;
  if (runState === 'playing' && !freeFlight) launchRunner(charge);
}

function useBoost() {
  if (runState !== 'playing' || !runnerBody) return;
  if (boostCount <= 0) {
    showToast('NO BOOST CELLS — GRAB ONE!');
    playTone(120, .08, 'square', .025);
    return;
  }
  boostCount--;
  boostTimer = 1.5;
  bonusScore += 75;
  if (freeFlight && ragBodies) {
    for (const body of Object.values(ragBodies)) {
      body.velocity.z += 4.8;
      body.velocity.y += 2.0;
      body.wakeUp();
    }
  } else {
    runnerBody.velocity.z = Math.max(runnerBody.velocity.z, 11.5);
    runnerBody.velocity.y += 1.8;
  }
  updateHUD();
  showToast('BOOST!');
  playTone(880, .09, 'sawtooth', .03);
}

function updateRunner(dt) {
  if (!runnerBody) return;
  const b = runnerBody;
  const forward = isForward();
  const brake = isBrake();
  const target = boostTimer > 0 ? 12.2 : brake ? 1.4 : forward ? 8.6 : 5.2;
  const rate = brake ? 13 : 9;
  b.velocity.z += THREE.MathUtils.clamp(target - b.velocity.z, -rate * dt, rate * dt);

  const steer = (isLeft() ? -1 : 0) + (isRight() ? 1 : 0);
  const targetVx = steer * 5.8;
  b.velocity.x += THREE.MathUtils.clamp(targetVx - b.velocity.x, -16 * dt, 16 * dt);
  if (b.position.x < -6.2) {
    b.position.x = -6.2;
    b.velocity.x = Math.max(0, b.velocity.x);
  } else if (b.position.x > 6.2) {
    b.position.x = 6.2;
    b.velocity.x = Math.min(0, b.velocity.x);
  }
  b.angularVelocity.set(0, 0, 0);
  carryRagdoll();
}

function updateFreeFlightControls(dt) {
  if (!ragBodies) return;
  const steer = (isLeft() ? -1 : 0) + (isRight() ? 1 : 0);
  const bodies = Object.values(ragBodies);
  if (steer) {
    for (const b of bodies) b.velocity.x += steer * 4.6 * dt;
  }
  if (isForward()) {
    for (const b of bodies) b.velocity.z += 2.0 * dt;
  }
  if (isBrake()) {
    for (const b of bodies) b.velocity.z = Math.max(0, b.velocity.z - 3.0 * dt);
  }
}

function checkRecovery(dt) {
  if (!freeFlight || !ragBodies) return;
  const chest = ragBodies.chest;
  const age = elapsed - launchTime;
  if (chest.position.y < -4 || Math.abs(chest.position.x) > 9.5 || chest.position.z < START_Z - 8 || age > 6) {
    recoverRunner();
    return;
  }
  let maxSpeed = 0;
  for (const b of Object.values(ragBodies)) maxSpeed = Math.max(maxSpeed, b.velocity.length());
  if (age > 1.6 && maxSpeed < 1.2) settleTime += dt;
  else settleTime = 0;
  if (settleTime > .9) recoverRunner();
}

function recoverRunner() {
  if (!runnerBody || !ragBodies || !freeFlight) return;
  const chest = ragBodies.chest;
  const x = THREE.MathUtils.clamp(chest.position.x, -5.4, 5.4);
  const z = Math.max(START_Z, Math.max(chest.position.z, runnerBody.position.z) + .4);
  runnerBody.position.set(x, 2.0, z);
  runnerBody.velocity.set(0, 0, 6.0);
  runnerBody.angularVelocity.set(0, 0, 0);
  runnerBody.quaternion.set(0, 0, 0, 1);
  carryRagdoll();
  attachHarness();
  freeFlight = false;
  settleTime = 0;
  boostTimer = 0;
  bonusScore += 125;
  showToast('RECOVERED +125');
  playTone(520, .12, 'sine', .035);
}

function updateSprings() {
  if (!springZones.length || !runnerBody || !world) return;
  const chest = freeFlight && ragBodies ? ragBodies.chest.position : null;
  const p = chest || runnerBody.position;
  for (const spring of springZones) {
    if (spring.activated) continue;
    if (Math.abs(p.z - spring.z) > 1.7 || Math.abs(p.x) > 3.2 || p.y > 3.2) continue;
    spring.activated = true;
    if (!freeFlight) launchRunner(.5);
    for (const body of Object.values(ragBodies || {})) {
      body.velocity.y = Math.max(body.velocity.y + 1.5, 9.2);
      body.velocity.z = Math.max(body.velocity.z, 8.0) + 2.8;
      body.angularVelocity.z += (Math.random() - .5) * 2.4;
      body.wakeUp();
    }
    lastImpactAt = elapsed;
    bonusScore += 350;
    showToast('SPRING LAUNCH +350');
    playTone(640, .16, 'triangle', .04);
  }
}

function updateRampZones() {
  if (!rampZones.length || !runnerBody || freeFlight) return;
  const p = runnerBody.position;
  for (const ramp of rampZones) {
    if (ramp.activated) continue;
    if (p.z < ramp.z - 2.6 || p.z > ramp.z - .4 || Math.abs(p.x) > 2.75) continue;
    ramp.activated = true;
    launchRunner(.55);
    for (const body of Object.values(ragBodies || {})) {
      body.velocity.y = Math.max(body.velocity.y + 2.2, 6.8);
      body.velocity.z += 1.2;
      body.angularVelocity.x += (Math.random() - .5) * 1.6;
      body.wakeUp();
    }
    lastImpactAt = elapsed;
    bonusScore += 150;
    showToast('RAMP LAUNCH +150');
    playTone(520, .13, 'triangle', .035);
  }
}

function updatePickups(dt) {
  if (!runnerBody) return;
  const chest = freeFlight && ragBodies ? ragBodies.chest.position : null;
  for (const p of pickups) {
    if (p.got) continue;
    p.group.rotation.y += dt * 1.7;
    p.group.position.y = p.baseY + Math.sin(elapsed * 2.2 + p.phase) * .12;
    let near = false;
    if (chest) {
      near = Math.hypot(chest.x - p.x, chest.z - p.z) < 1.75 && Math.abs(chest.y - 1) < 2;
    } else {
      near = Math.abs(runnerBody.position.x - p.x) < 1.7 && Math.abs(runnerBody.position.z - p.z) < 1.7;
    }
    if (near) {
      p.got = true;
      p.group.visible = false;
      boostCount++;
      bonusScore += 500;
      showToast('BOOST CELL +1  /  +500');
      playTone(760, .1, 'triangle', .035);
    }
  }
}

function currentScore() {
  return Math.max(0, Math.floor(distance * 1.6) + bonusScore);
}

function updateHUD() {
  $('#distance').textContent = String(Math.floor(distance)).padStart(3, '0');
  $('#progress-fill').style.width = `${Math.min(100, distance / RUN_LENGTH * 100)}%`;
  $('#score').textContent = String(currentScore()).padStart(5, '0');
  $('#boost-count').textContent = `× ${String(boostCount).padStart(2, '0')}`;
}

function updateProgress() {
  if (!runnerBody) return;
  const z = freeFlight && ragBodies ? Math.max(runnerBody.position.z, ragBodies.chest.position.z) : runnerBody.position.z;
  distance = Math.min(RUN_LENGTH, Math.max(distance, Math.max(0, z - START_Z)));
  if (freeFlight && ragBodies) {
    let spin = 0;
    for (const b of Object.values(ragBodies)) spin += b.angularVelocity.length();
    if (spin > 14 && elapsed - lastTumbleAt > .45) {
      lastTumbleAt = elapsed;
      bonusScore += Math.min(70, Math.floor(spin * 1.2));
    }
  }
  updateHUD();
  if (distance >= RUN_LENGTH) finishRun();
}

function finishRun() {
  if (runState !== 'playing') return;
  runState = 'finished';
  clearInputs();
  $('#final-distance').textContent = `${Math.floor(distance)} m`;
  $('#final-score').textContent = String(currentScore()).padStart(5, '0');
  setViewMode('finished');
  playTone(420, .12, 'triangle', .04);
  window.setTimeout(() => playTone(640, .18, 'triangle', .04), 110);
}

// Menu preview
function createPreviewHuman(level, poseIndex) {
  const group = new THREE.Group();
  const mats = createRunnerMaterials(level);
  const points = {};
  for (const item of RAG_SPEC) {
    const p = posePoint(item.name, item.x, item.y, item.z, poseIndex);
    points[item.name] = p;
    const geom = item.shape === 'box'
      ? new THREE.BoxGeometry(...item.size)
      : new THREE.SphereGeometry(item.r, 18, 14);
    const mesh = new THREE.Mesh(geom, mats[bodyMaterialKey(item.name)]);
    mesh.position.set(p[0], p[1], p[2]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  for (const [a, b, radius, key] of RAG_LINKS) {
    const pa = points[a];
    const pb = points[b];
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 1, 10), mats[key]);
    tmpMid.set((pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2, (pa[2] + pb[2]) / 2);
    tmpDir.set(pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]);
    const len = tmpDir.length();
    mesh.position.copy(tmpMid);
    mesh.scale.set(1, Math.max(.01, len), 1);
    if (len > .0001) {
      tmpDir.multiplyScalar(1 / len);
      mesh.quaternion.setFromUnitVectors(UP, tmpDir);
    }
    mesh.castShadow = true;
    group.add(mesh);
  }
  return group;
}

function buildPreview() {
  disposeGroup(previewGroup);
  previewGroup = new THREE.Group();
  scene.add(previewGroup);
  const level = LEVELS[selectedLevel];
  scene.background.set(level.sky);
  scene.fog.color.set(level.fog);

  buildEnvironment(previewGroup, level, -25, 110, true);
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 2.7, .1, 44),
    makeMat(level.road, .55, .25)
  );
  disc.position.set(2.1, -.02, 1.2);
  disc.receiveShadow = true;
  previewGroup.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.62, .03, 8, 48), makeGlowMat(level.accent, .35));
  ring.position.set(2.1, .035, 1.2);
  ring.rotation.x = Math.PI / 2;
  previewGroup.add(ring);

  previewHuman = createPreviewHuman(level, selectedPose);
  previewHuman.position.set(2.1, .7, 1.2);
  previewHuman.rotation.y = 2.25;
  previewGroup.add(previewHuman);
}

// View flow
function setViewMode(mode) {
  $('#start-screen').classList.toggle('hidden', mode !== 'menu');
  $('#hud').classList.toggle('hidden', mode === 'menu');
  $('#pause-screen').classList.toggle('hidden', mode !== 'paused');
  $('#finish-screen').classList.toggle('hidden', mode !== 'finished');
  $('#touch-controls').classList.toggle('hidden', mode !== 'playing');
}

function updateLevelUI() {
  const level = LEVELS[selectedLevel];
  $$('.level-option').forEach((b) => b.classList.toggle('selected', Number(b.dataset.level) === selectedLevel));
  $('#top-level').textContent = `LEVEL ${level.label}`;
  document.documentElement.style.setProperty('--accent', level.accent);
}

function chooseLevel(index) {
  selectedLevel = THREE.MathUtils.clamp(Number(index) || 0, 0, LEVELS.length - 1);
  updateLevelUI();
  const level = LEVELS[selectedLevel];
  scene.background.set(level.sky);
  scene.fog.color.set(level.fog);
  if (runState === 'menu') buildPreview();
}

function setPose(index) {
  selectedPose = (Number(index) + POSE_NAMES.length) % POSE_NAMES.length;
  $$('.pose-option').forEach((b) => b.classList.toggle('selected', Number(b.dataset.pose) === selectedPose));
  if (runState === 'menu') buildPreview();
  showToast(`${POSE_NAMES[selectedPose]} POSE`);
}

function showToast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  toastTimer = 1.45;
}

function showBanner(text) {
  $('#banner-text').textContent = text;
  $('#level-banner').classList.add('show');
  bannerTimer = 2.2;
}

function resetRunState() {
  clearInputs();
  boostCount = 2;
  bonusScore = 0;
  distance = 0;
  freeFlight = false;
  boostTimer = 0;
  launchTime = 0;
  settleTime = 0;
  lastTumbleAt = -10;
  lastImpactAt = -10;
  obstacles = [];
  pickups = [];
  springZones = [];
  rampZones = [];
  scoredImpacts = new WeakSet();
  ragdoll = null;
  ragBodies = null;
  ragVisuals = [];
  ragLinks = [];
  ragConstraints = [];
  harnessConstraints = [];
  ragOffsets = new Map();
}

function startRun() {
  disposeGroup(runGroup);
  runGroup = new THREE.Group();
  runGroup.name = 'active-run';
  scene.add(runGroup);
  disposeGroup(previewGroup);
  previewGroup = null;
  previewHuman = null;
  resetRunState();

  const level = LEVELS[selectedLevel];
  scene.background.set(level.sky);
  scene.fog.color.set(level.fog);
  setupPhysics(level);
  buildEnvironment(runGroup, level, TRACK_MIN_Z, TRACK_MAX_Z, true);
  buildCourse(level);
  runnerBody = createRunner();
  createRagdoll(level);

  runState = 'playing';
  setViewMode('playing');
  updateHUD();
  cameraTarget.set(0, 1.6, START_Z + 4.5);
  camera.position.set(3.5, 4.9, START_Z - 8.5);
  camera.lookAt(cameraTarget.x, cameraTarget.y + .4, cameraTarget.z + 3);
  showBanner(level.name);
  playTone(420, .1, 'sine', .03);
  clock.getDelta();
}

function goToMenu() {
  clearInputs();
  disposeGroup(runGroup);
  runGroup = null;
  disposeGroup(previewGroup);
  previewGroup = null;
  previewHuman = null;
  world = null;
  runnerBody = null;
  ragdoll = null;
  ragBodies = null;
  harnessConstraints = [];
  ragConstraints = [];
  obstacles = [];
  pickups = [];
  springZones = [];
  rampZones = [];
  ragVisuals = [];
  ragLinks = [];
  runState = 'menu';
  setViewMode('menu');
  updateLevelUI();
  buildPreview();
  clock.getDelta();
}

function togglePause() {
  if (runState === 'playing') {
    runState = 'paused';
    clearInputs();
    setViewMode('paused');
  } else if (runState === 'paused') {
    runState = 'playing';
    setViewMode('playing');
    clock.getDelta();
  }
}

// Audio and camera
let audioCtx = null;
function playTone(freq, duration = .09, type = 'sine', volume = .035) {
  if (muted) return;
  try {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration);
  } catch (err) {
    // Audio is optional; ignore browser restrictions.
  }
}

function updateCamera(dt) {
  if (runState === 'menu') {
    const t = elapsed;
    const desired = new THREE.Vector3(
      7.2 + Math.sin(t * .18) * .45,
      4.7 + Math.sin(t * .14) * .22,
      -5.6 + Math.cos(t * .15) * .35
    );
    camera.position.lerp(desired, 1 - Math.exp(-dt * 2));
    camera.lookAt(1.4, 1.25, 4.0);
    sun.position.set(8, 22, -4);
    sun.target.position.set(0, 0, 6);
    sun.target.updateMatrixWorld();
    return;
  }
  if (!runnerBody) return;
  let fx;
  let fy;
  let fz;
  if (freeFlight && ragBodies) {
    const c = ragBodies.chest.position;
    fx = c.x;
    fy = c.y;
    fz = c.z;
  } else {
    fx = runnerBody.position.x;
    fy = runnerBody.position.y + .7;
    fz = runnerBody.position.z;
  }
  const desiredTarget = new THREE.Vector3(fx * .55, Math.max(.95, fy * .65 + .6), fz + 3.5);
  cameraTarget.lerp(desiredTarget, 1 - Math.exp(-dt * 5));
  const desired = new THREE.Vector3(
    cameraTarget.x * .55,
    Math.max(3.7, cameraTarget.y + 4.0),
    cameraTarget.z - 11.2
  );
  camera.position.lerp(desired, 1 - Math.exp(-dt * 3.5));
  camera.lookAt(cameraTarget.x, cameraTarget.y + .35, cameraTarget.z + 4.8);
  sun.position.set(cameraTarget.x - 10, 24, cameraTarget.z - 8);
  sun.target.position.set(cameraTarget.x, 0, cameraTarget.z + 8);
  sun.target.updateMatrixWorld();
}

// UI bindings
$('#start-btn').addEventListener('click', startRun);
$('#again-btn').addEventListener('click', startRun);
$('#menu-btn').addEventListener('click', goToMenu);
$('#brand-home').addEventListener('click', goToMenu);
$('#pause-btn').addEventListener('click', () => { if (runState === 'playing') togglePause(); });
$('#resume-btn').addEventListener('click', togglePause);
$('#quit-btn').addEventListener('click', goToMenu);
$('#boost-use').addEventListener('click', useBoost);

$('#sound-btn').addEventListener('click', () => {
  muted = !muted;
  $('#sound-btn').innerHTML = muted ? '♫ <span>MUTED</span>' : '♫ <span>SOUND</span>';
  if (!muted) playTone(600, .08, 'sine', .03);
});

$$('.level-option').forEach((button) => {
  button.addEventListener('click', () => chooseLevel(Number(button.dataset.level)));
});
$$('.pose-option').forEach((button) => {
  button.addEventListener('click', () => setPose(Number(button.dataset.pose)));
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code) || event.key === ' ') {
    event.preventDefault();
  }
  if (event.code) keys.add(event.code);
  keys.add(key);
  if (event.repeat) return;

  if (event.code === 'Space' || event.key === ' ') {
    if (runState === 'playing') beginPush();
  } else if (event.code === 'KeyF' || key === 'f') {
    useBoost();
  } else if (event.code === 'KeyP' || event.code === 'Escape' || key === 'p' || key === 'escape') {
    togglePause();
  } else if ((event.code === 'KeyR' || key === 'r') && runState === 'playing') {
    startRun();
  }
});

window.addEventListener('keyup', (event) => {
  const key = event.key.toLowerCase();
  if (event.code) keys.delete(event.code);
  keys.delete(key);
  if (event.code === 'Space' || event.key === ' ') releasePush();
});

$$('[data-control]').forEach((button) => {
  const control = button.dataset.control;
  const press = (event) => {
    event.preventDefault();
    try { button.setPointerCapture(event.pointerId); } catch (err) { /* optional */ }
    if (control === 'eject') {
      if (runState === 'playing') {
        beginPush();
        button.classList.add('active');
      }
      return;
    }
    if (control === 'boost') {
      if (runState === 'playing') {
        useBoost();
        button.classList.add('active');
      }
      return;
    }
    if (control in touch) {
      touch[control] = true;
      button.classList.add('active');
    }
  };
  const release = (event) => {
    if (event) event.preventDefault();
    if (control === 'eject') releasePush();
    else if (control in touch) touch[control] = false;
    button.classList.remove('active');
  };
  button.addEventListener('pointerdown', press);
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
});

document.addEventListener('contextmenu', (event) => {
  if (event.target instanceof Element && event.target.closest('.touch-controls')) event.preventDefault();
});

window.addEventListener('blur', () => {
  keys.clear();
  touch.left = false;
  touch.right = false;
  touch.forward = false;
  chargingPush = false;
  pushCharge = 0;
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && runState === 'playing') togglePause();
});

window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
  renderer.setSize(innerWidth, innerHeight);
});

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), .08);
  elapsed += dt;

  if (runState === 'playing' && world) {
    if (chargingPush) pushCharge = Math.min(1, pushCharge + dt / 1.15);
    if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - dt);
    if (freeFlight) updateFreeFlightControls(dt);
    else updateRunner(dt);
    world.step(1 / 60, dt, 5);
    if (freeFlight) checkRecovery(dt);
    updateSprings();
    updateRampZones();
    updatePickups(dt);
    syncRagdoll();
    updateProgress();
  }

  const pushPercent = Math.round(pushCharge * 100);
  $('#push-fill').style.width = `${pushPercent}%`;
  $('#push-value').textContent = `${String(pushPercent).padStart(2, '0')}%`;
  $('#push-card').classList.toggle('charging', chargingPush);

  if (bannerTimer > 0) {
    bannerTimer -= dt;
    if (bannerTimer <= 0) $('#level-banner').classList.remove('show');
  }
  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) $('#toast').classList.remove('show');
  }

  updateCamera(dt);
  renderer.render(scene, camera);
}

updateLevelUI();
updateHUD();
setViewMode('menu');
buildPreview();
camera.position.set(7.2, 4.7, -5.6);
camera.lookAt(1.4, 1.25, 4.0);
animate();

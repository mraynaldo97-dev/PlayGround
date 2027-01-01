import * as THREE from 'three'
import { makeJerseyBarrierGeometry } from './world.js'
import { makeConcreteTexture, makeHazardTexture, makeSignTexture, makePlateTexture } from './textures.js'

export const SCENARIOS = [
  {
    id: 'barrier', no: '01', name: 'Frontal Barrier', tag: '64 km/h', sub: '100% overlap · rigid concrete',
    desc: 'A head-on date with a 7.8 m concrete wall. Maximum crumple, maximum data.',
    speedLabel: '64', icon: 'barrier',
  },
  {
    id: 'tbone', no: '02', name: 'T-Bone', tag: '55 km/h', sub: 'Side impact · crossing traffic',
    desc: 'Blow through the junction and take a 35 km/h strike straight in the doors.',
    speedLabel: '55', icon: 'tbone',
  },
  {
    id: 'pole', no: '03', name: 'Pole Strike', tag: '67 km/h', sub: '40% offset · rigid steel',
    desc: 'A narrow hit concentrates the force. The pole does not negotiate.',
    speedLabel: '67', icon: 'pole',
  },
  {
    id: 'free', no: '04', name: 'Free Roam', tag: 'Sandbox', sub: 'Unlimited chaos · your line',
    desc: 'Take the wheel. Smash parked cars, flatten barrels, hunt for the biggest hit.',
    speedLabel: '∞', icon: 'free',
  },
]

const allJersey = new Map()

function jerseyGeo(length, height = 1.02) {
  const key = length + ':' + height
  if (!allJersey.has(key)) allJersey.set(key, makeJerseyBarrierGeometry(length, height))
  return allJersey.get(key)
}

function makeBarrierVisual(length, height, tint = 0x9a9da2) {
  const g = new THREE.Group()
  const mat = new THREE.MeshStandardMaterial({ map: makeConcreteTexture(4 + Math.floor(length * 3)), color: tint, roughness: .82, metalness: .03 })
  const m = new THREE.Mesh(jerseyGeo(length, height), mat); m.castShadow = true; m.receiveShadow = true; g.add(m)
  const stripeMat = new THREE.MeshStandardMaterial({ map: makeHazardTexture('#ff9a1f', '#15171b'), roughness: .55, metalness: .12 })
  for (const side of [1, -1]) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(length * .86, .2), stripeMat)
    stripe.position.set(0, height * .82, side * .125); stripe.rotation.y = side > 0 ? 0 : Math.PI; g.add(stripe)
  }
  return g
}

function addBarrier(group, obstacles, { x, z, rot = 0, length = 3.4, h = 1.02, id, matFactor = 1.14, material = 'concrete' }) {
  const g = makeBarrierVisual(length, h)
  g.position.set(x, 0, z); g.rotation.y = rot; group.add(g)
  const ob = { id: id || ('barrier' + obstacles.length), kind: 'box', x, z, hx: length / 2, hz: .48, rot, material, matFactor, mass: Infinity, mesh: g, alive: true }
  obstacles.push(ob)
  return ob
}

function makeBoard(group, x, z, lines, { w = 1.5, h = .9, y = 2.2, rotY = 0, accent = '#ff5a1f' } = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY
  const postMat = new THREE.MeshStandardMaterial({ color: 0x23262d, roughness: .5, metalness: .7 })
  for (const px of [-w * .34, w * .34]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(.07, y + .2, .07), postMat); post.position.set(px, (y + .2) / 2, 0); post.castShadow = true; g.add(post)
  }
  const tex = makeSignTexture({ width: 512, height: 300, bg: '#0e1117', border: accent, accent, lines: lines.map((l, i) => typeof l === 'string' ? { text: l, y: 90 + i * 100, size: i === 0 ? 110 : 46, color: i === 0 ? '#f2efe8' : '#ff8a3d' } : l) })
  const board = new THREE.Mesh(new THREE.BoxGeometry(w, h, .06), [postMat, postMat, postMat, postMat, new THREE.MeshStandardMaterial({ map: tex, roughness: .5, metalness: .2, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .25 }), postMat])
  board.position.y = y; board.castShadow = true; g.add(board)
  group.add(g); return g
}

function addSignal(group, obstacles, x, z, armAxis = 'x', armSign = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z)
  const mat = new THREE.MeshStandardMaterial({ color: 0x1b1e24, roughness: .5, metalness: .6 })
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.11, .14, 5.2, 10), mat); pole.position.y = 2.6; pole.castShadow = true; g.add(pole)
  const arm = new THREE.Mesh(new THREE.BoxGeometry(armAxis === 'x' ? 3.0 : .12, .12, armAxis === 'x' ? .12 : 3.0), mat)
  arm.position.set(armAxis === 'x' ? armSign * 1.5 : 0, 5.0, armAxis === 'x' ? 0 : armSign * 1.5); g.add(arm)
  const head = new THREE.Mesh(new THREE.BoxGeometry(.34, .95, .34), mat)
  head.position.set(armAxis === 'x' ? armSign * 2.85 : -.05, 4.55, armAxis === 'x' ? -.05 : armSign * 2.85); g.add(head)
  const cols = [0xff2a1a, 0xffb000, 0x2bff6a]
  cols.forEach((c, i) => {
    const on = i === 0
    const lamp = new THREE.Mesh(new THREE.CircleGeometry(.09, 16), new THREE.MeshStandardMaterial({ color: on ? c : 0x1a1a1a, emissive: c, emissiveIntensity: on ? 4.0 : .05 }))
    lamp.position.set(head.position.x, 4.85 - i * .29, head.position.z + (armAxis === 'x' ? .175 : 0) + (armAxis === 'x' ? 0 : .175))
    if (armAxis !== 'x') lamp.rotation.y = armSign > 0 ? 0 : Math.PI
    g.add(lamp)
  })
  group.add(g)
  obstacles.push({ id: 'signal' + obstacles.length, kind: 'circle', x, z, r: .24, material: 'steel', matFactor: 1.0, mass: Infinity, alive: true, mesh: g })
}

function addDistanceBoards(group, zNear) {
  makeBoard(group, 6.6, zNear, [{ text: '50', y: 100, size: 150, color: '#f2efe8' }, { text: 'METRES', y: 224, size: 40, color: '#ff8a3d' }], { w: 1.15, h: .95, y: 2.0, accent: '#3a3e46' })
  makeBoard(group, 6.6, zNear - 16, [{ text: '25', y: 100, size: 150, color: '#f2efe8' }, { text: 'METRES', y: 224, size: 40, color: '#ff8a3d' }], { w: 1.15, h: .95, y: 2.0, accent: '#3a3e46' })
}

function addExplosiveBarrel(group, obstacles, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z)
  const red = new THREE.MeshStandardMaterial({ color: 0xc7271c, roughness: .42, metalness: .45, emissive: 0x6b0a04, emissiveIntensity: .35 })
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, 1.06, 20), red); body.position.y = .54; body.castShadow = true; body.receiveShadow = true; g.add(body)
  const dark = new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: .5, metalness: .5 })
  for (const y of [.18, .9]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.345, .026, 6, 22), dark); ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring) }
  const tex = makeSignTexture({ width: 256, height: 256, bg: '#f2b100', border: '#15171b', accent: '#15171b', pattern: 'none', lines: [{ text: '!', y: 100, size: 150, color: '#15171b' }, { text: 'FLAMMABLE', y: 208, size: 38, color: '#15171b' }] })
  for (const a of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), new THREE.MeshStandardMaterial({ map: tex, roughness: .5 }))
    s.position.set(Math.sin(a) * .346, .6, Math.cos(a) * .346); s.rotation.y = a; g.add(s)
  }
  group.add(g)
  const ob = { id: 'boom' + obstacles.length, kind: 'circle', x, z, r: .4, material: 'explosive', matFactor: 1.0, mass: Infinity, alive: true, explosive: true, mesh: g }
  obstacles.push(ob); return ob
}

function addTireStackObstacle(group, obstacles, x, z, count = 3) {
  const g = new THREE.Group(); g.position.set(x, 0, z)
  const mat = new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: .9 })
  const geo = new THREE.TorusGeometry(.5, .21, 10, 22)
  for (let k = 0; k < count; k++) {
    const t = new THREE.Mesh(geo, mat); t.rotation.x = Math.PI / 2; t.rotation.z = k * .7; t.position.set((k % 2) * .06 - .03, .22 + k * .4, (k % 2) * -.05); t.castShadow = true; g.add(t)
  }
  group.add(g)
  obstacles.push({ id: 'tires' + obstacles.length, kind: 'circle', x, z, r: .66, material: 'soft', matFactor: .38, mass: Infinity, alive: true, mesh: g })
}

function addArenaBounds(obstacles) {
  // inner faces of the perimeter walls
  const w = [
    { x: -25.6, z: 27, hx: .5, hz: 53 }, { x: 25.6, z: 27, hx: .5, hz: 53 },
    { x: 0, z: -25.6, hx: 26, hz: .5 }, { x: 0, z: 79.6, hx: 26, hz: .5 },
  ]
  w.forEach((b, i) => obstacles.push({ id: 'bound' + i, kind: 'box', ...b, rot: 0, material: 'concrete', matFactor: 1.1, mass: Infinity, alive: true }))
}

export function buildScenario(root, id) {
  const group = new THREE.Group(); group.name = 'scenario-' + id
  root.add(group)
  const obstacles = []
  const data = {
    id, group, obstacles, targets: [],
    spawn: { x: 0, z: 44, yaw: Math.PI }, auto: true, targetSpeed: 17.8, accelMul: 1.0,
    cineCam: new THREE.Vector3(7.6, 2.7, -3.6), cineLook: new THREE.Vector3(0, .9, 3.2),
    distance: 0, hint: '', impactSign: 'FRONTAL IMPACT',
  }

  if (id === 'barrier') {
    addBarrier(group, obstacles, { x: 0, z: -.49, length: 7.8, h: 1.06, id: 'mainBarrier', matFactor: 1.16 })
    addBarrier(group, obstacles, { x: -7.4, z: -.7, length: 4.8, h: 1.02, id: 'leftWing', matFactor: 1.12 })
    addBarrier(group, obstacles, { x: 7.4, z: -.7, length: 4.8, h: 1.02, id: 'rightWing', matFactor: 1.12 })
    // Tall impact sign behind the main barrier
    makeBoard(group, 0, -1.55, [{ text: 'IMPACT ZONE 01', y: 90, size: 96, color: '#f2efe8' }, { text: 'RIGID CONCRETE BARRIER  //  64 KM/H', y: 198, size: 38, color: '#ff8a3d' }], { w: 5.4, h: 1.55, y: 2.25, accent: '#ff5a1f' })
    addDistanceBoards(group, 44)
    data.spawn = { x: 0, z: 46.5, yaw: Math.PI }
    data.targetSpeed = 17.8
    data.accelMul = 1.02
    data.distance = 46.4
    data.cineCam.set(7.6, 2.7, -3.7); data.cineLook.set(0, .95, 3.1)
    data.hint = 'AUTO THROTTLE · A / D STEER TO OFFSET THE HIT'
    data.impactSign = 'FRONTAL IMPACT'
  } else if (id === 'tbone') {
    addTireStackObstacle(group, obstacles, -7.6, 7.5, 3)
    addTireStackObstacle(group, obstacles, 7.6, -7.5, 3)
    addBarrier(group, obstacles, { x: -8.4, z: 6.4, length: 3.0, rot: .78, h: 1.0, matFactor: 1.12 })
    addBarrier(group, obstacles, { x: 8.4, z: -6.4, length: 3.0, rot: .78, h: 1.0, matFactor: 1.12 })
    addSignal(group, obstacles, -6.6, 5.9, 'z', 1)
    addSignal(group, obstacles, 6.6, -5.9, 'z', -1)
    makeBoard(group, 6.8, 27, [{ text: 'CROSS TRAFFIC', y: 88, size: 82, color: '#f2efe8' }, { text: '35 KM/H TARGET  //  T-BONE', y: 195, size: 38, color: '#ff8a3d' }], { w: 3.1, h: 1.25, y: 2.25, accent: '#ffb400' })
    addDistanceBoards(group, 50)
    data.spawn = { x: 0, z: 27.5, yaw: Math.PI }
    data.targetSpeed = 15.3
    data.accelMul = 1.06
    data.distance = 25.3
    data.cineCam.set(8.9, 3.2, 9.8); data.cineLook.set(-.2, .85, 1.7)
    data.hint = 'AUTO THROTTLE · A / D STEER · WATCH THE CROSSING CAR'
    data.impactSign = 'T-BONE COLLISION'
    // Starts inside the arena wall; setupScenario delays the launch so it meets the
    // hero at the door regardless of how quickly the chosen car accelerates.
    data.targets.push({ defId: 'kestrel', color: '#dde4e8', x: -19.5, z: 0, yaw: Math.PI / 2, mode: 'target', speed: 9.7, code: 'CROSS-19', timing: true })
  } else if (id === 'pole') {
    const px = .62
    const poleG = new THREE.Group(); poleG.position.set(px, 0, 0)
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x4d535c, roughness: .45, metalness: .78 })
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.4, .46, .46, 20), new THREE.MeshStandardMaterial({ map: makeConcreteTexture(5), color: 0x9a9d9f, roughness: .85 })); base.position.y = .23; base.castShadow = true; base.receiveShadow = true; poleG.add(base)
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.145, .19, 6.6, 18), poleMat); pole.position.y = 3.5; pole.castShadow = true; poleG.add(pole)
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .1, 18), poleMat); collar.position.y = .5; poleG.add(collar)
    for (let i = 0; i < 3; i++) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(.2 - i * .006, .205 - i * .006, .2, 18), new THREE.MeshStandardMaterial({ map: makeHazardTexture('#ffb400', '#111318'), roughness: .55 }))
      band.position.y = 1.05 + i * .3; poleG.add(band)
    }
    const signTex = makeSignTexture({ width: 384, height: 256, bg: '#f2b100', border: '#15171b', accent: '#15171b', pattern: 'none', lines: [{ text: 'POLE 04', y: 92, size: 96, color: '#15171b' }, { text: 'RIGID STEEL', y: 192, size: 40, color: '#15171b' }] })
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(.9, .6), new THREE.MeshStandardMaterial({ map: signTex, roughness: .5, metalness: .15 }))
    sign.position.set(0, 2.65, .2); poleG.add(sign)
    group.add(poleG)
    obstacles.push({ id: 'pole', kind: 'circle', x: px, z: 0, r: .27, material: 'steel', matFactor: 1.04, mass: Infinity, alive: true, mesh: poleG })
    // spare hazard barrels at the roadside (decor)
    addExplosiveBarrel(group, obstacles, -4.6, -2.0)
    addExplosiveBarrel(group, obstacles, 4.8, -2.4)
    makeBoard(group, -6.6, 25, [{ text: 'OFFSET POLE', y: 86, size: 86, color: '#f2efe8' }, { text: '40% OVERLAP  //  67 KM/H', y: 190, size: 38, color: '#ff8a3d' }], { w: 2.9, h: 1.2, y: 2.15, accent: '#ffb400', rotY: .1 })
    data.spawn = { x: 0, z: 39, yaw: Math.PI }
    data.targetSpeed = 18.6
    data.accelMul = 1.06
    data.distance = 38.8
    data.cineCam.set(-7.5, 2.6, -3.9); data.cineLook.set(.1, .95, 3.0)
    data.hint = 'AUTO THROTTLE · A / D STEER TO LINE UP THE POLE'
    data.impactSign = 'POLE STRIKE'
  } else {
    // ---------------- Free Roam ----------------
    data.auto = false; data.targetSpeed = 0
    data.spawn = { x: 0, z: 30, yaw: Math.PI }
    data.hint = 'W / S THROTTLE & BRAKE · A / D STEER · SPACE HANDBRAKE · SHIFT NITRO'
    data.impactSign = 'SANDBOX IMPACT'
    // road layout obstacles
    addBarrier(group, obstacles, { x: -7.8, z: 24.5, rot: .32, length: 3.4 })
    addBarrier(group, obstacles, { x: 7.4, z: 21.5, rot: -.25, length: 3.4 })
    addBarrier(group, obstacles, { x: -8.0, z: 7.2, rot: 1.2, length: 3.4 })
    addBarrier(group, obstacles, { x: 7.8, z: 1.8, rot: .45, length: 3.4 })
    addBarrier(group, obstacles, { x: -7.4, z: -6.5, rot: 1.35, length: 3.4 })
    addBarrier(group, obstacles, { x: 6.8, z: -15.5, rot: -.4, length: 3.4 })
    for (const x of [-7.4, -3.4, 3.4, 7.4]) addBarrier(group, obstacles, { x, z: -21.6, length: 3.5, id: 'southWall' + x })
    // explosive barrels
    addExplosiveBarrel(group, obstacles, -2.7, 18.2)
    addExplosiveBarrel(group, obstacles, -3.35, 18.75)
    addExplosiveBarrel(group, obstacles, 4.9, 3.6)
    addExplosiveBarrel(group, obstacles, 5.45, 4.15)
    addExplosiveBarrel(group, obstacles, -4.6, -4.2)
    addExplosiveBarrel(group, obstacles, 2.8, -13.0)
    addExplosiveBarrel(group, obstacles, 3.3, -12.45)
    // tire stacks
    addTireStackObstacle(group, obstacles, 8.2, -4.5, 4)
    addTireStackObstacle(group, obstacles, -8.6, 18.6, 3)
    addTireStackObstacle(group, obstacles, 9.4, 11.2, 3)
    addTireStackObstacle(group, obstacles, -9.0, -13.5, 4)
    // signage
    makeBoard(group, -7.2, 34, [{ text: 'FREE ROAM', y: 88, size: 102, color: '#f2efe8' }, { text: 'NO RULES  //  JUST PHYSICS', y: 196, size: 36, color: '#ff8a3d' }], { w: 3.2, h: 1.3, y: 2.3, accent: '#ff5a1f' })
    makeBoard(group, 11.5, 30, [{ text: 'CAUTION', y: 92, size: 90, color: '#ffb400' }, { text: 'FLAMMABLE BARRELS', y: 196, size: 36, color: '#ff8a3d' }], { w: 2.5, h: 1.1, y: 2.1, accent: '#ffb400', rotY: -.25 })
    // parked target cars (static until struck)
    data.targets.push(
      { defId: 'terra', color: '#c7ae87', x: 3.8, z: 13.8, yaw: -Math.PI / 2 + .12, mode: 'parked', code: 'PARK-11' },
      { defId: 'vanta', color: '#153a63', x: -4.1, z: 1.3, yaw: .32, mode: 'parked', code: 'PARK-22' },
      { defId: 'kestrel', color: '#c22026', x: 3.6, z: -8.8, yaw: Math.PI - .22, mode: 'parked', code: 'PARK-33' },
      { defId: 'terra', color: '#254d3d', x: -3.9, z: -15.4, yaw: .45, mode: 'parked', code: 'PARK-44' },
    )
  }

  addArenaBounds(obstacles)
  return data
}

export function disposeGroup(root) {
  if (!root) return
  root.traverse(o => {
    if (o.geometry) o.geometry.dispose?.()
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material]
      for (const m of mats) { if (m.map && m.userData?.ownTexture) m.map.dispose?.(); m.dispose?.() }
    }
  })
  root.parent?.remove(root)
}

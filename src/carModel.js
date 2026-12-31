import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { createLoft, bakedRoundedBox } from './carShape.js'
import { makePlateTexture, makeSkidTexture } from './textures.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t
const TAU = Math.PI * 2
const UP = new THREE.Vector3(0, 1, 0)

function rbox(w, h, d, r = .04, seg = 3) {
  return new RoundedBoxGeometry(w, h, d, seg, Math.min(r, Math.min(w, h, d) * .48))
}

function std(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: .55, metalness: .25, ...opts })
}

function makeCrackCanvas() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256
  return c
}

export class CarModel {
  constructor(def, colorHex, scene, opts = {}) {
    this.def = def
    this.scene = scene
    this.colorHex = colorHex
    this.opts = opts
    this.loft = createLoft(def)
    this.group = new THREE.Group()
    this.group.name = 'car-' + def.id
    this.bodyPivot = new THREE.Group()
    this.group.add(this.bodyPivot)
    this.loftOffset = 0

    const paintColor = new THREE.Color(colorHex)
    this.paintColor = paintColor
    this.steelColor = new THREE.Color().setRGB(.34, .32, .30)
    this.paintMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, vertexColors: true, metalness: .52, roughness: .27,
      clearcoat: 1, clearcoatRoughness: .07, envMapIntensity: 1.35,
    })
    this.paintSolid = new THREE.MeshPhysicalMaterial({
      color: paintColor, metalness: .62, roughness: .25, clearcoat: 1,
      clearcoatRoughness: .06, envMapIntensity: 1.4,
    })
    this.plasticDeformMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: .72, metalness: .06 })
    this.trimMat = std(0x141619, { roughness: .62, metalness: .28 })
    this.rubberTrim = std(0x0c0d10, { roughness: .82, metalness: .05 })
    this.glossBlack = new THREE.MeshPhysicalMaterial({ color: 0x07080b, metalness: .7, roughness: .1, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.5 })
    this.chromeMat = std(0xd9dde3, { roughness: .12, metalness: 1.0, envMapIntensity: 1.6 })
    this.darkMetal = std(0x1c1f25, { roughness: .34, metalness: .9 })
    this.rimMat = std(def.wheels.rim, { roughness: .22, metalness: .96, envMapIntensity: 1.5 })
    this.rimDark = std(0x14171c, { roughness: .4, metalness: .85 })
    this.rubberMat = std(0x08090b, { roughness: .88, metalness: .0 })
    this.caliperMat = std(def.wheels.caliper, { roughness: .35, metalness: .45, emissive: def.wheels.caliper, emissiveIntensity: .12 })
    this.glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1119, metalness: .62, roughness: .04, transparent: true, opacity: .62,
      clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.8, depthWrite: false, side: THREE.DoubleSide,
    })
    this.headMat = std(0xffffff, { emissive: 0xfff0d2, emissiveIntensity: 3.6, roughness: .18, metalness: .1 })
    this.tailMat = std(0x3d0505, { emissive: 0xff1818, emissiveIntensity: 1.9, roughness: .25, metalness: .2 })
    this.amberMat = std(0x6b3a08, { emissive: 0xffa31a, emissiveIntensity: 2.0 })
    this.interiorMat = std(0x16181d, { roughness: .86, metalness: .05 })
    this.interiorAccent = std(0x2c2f36, { roughness: .7, metalness: .22 })
    this.airbagMat = std(0xe9e6de, { roughness: .95, metalness: 0 })
    this.deformables = []
    this.glassPanes = []
    this.parts = {}
    this.pendingDebris = []
    this.zones = { front: 0, rear: 0, left: 0, right: 0, roof: 0 }
    this.damage = 0
    this.detachedCount = 0
    this.airbagsDeployed = false
    this.airbagT = 0
    this.spin = 0
    this.steerVisual = 0
    this.worldVelocity = { x: 0, z: 0 }
    this.pitch = 0
    this.roll = 0
    this.bounce = 0
    this.bodyBounceVel = 0
    this.events = []
    this.lastDetachEvents = []

    this._buildBody()
    this._buildGlass()
    this._buildWheels()
    this._buildInterior()
    this._buildDetails()
    this._buildShadow()
    this._buildAirbags()
  }

  _add(mesh, parent = this.bodyPivot, cast = true) {
    mesh.castShadow = cast
    mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }

  _addDeformable(mesh, kind, baseColor, targetColor, opts = {}) {
    const geo = mesh.geometry
    const pos = geo.attributes.position
    const base = new Float32Array(pos.array)
    if (!geo.attributes.color) {
      const arr = new Float32Array(pos.count * 3)
      for (let i = 0; i < pos.count; i++) { arr[i * 3] = baseColor.r; arr[i * 3 + 1] = baseColor.g; arr[i * 3 + 2] = baseColor.b }
      geo.setAttribute('color', new THREE.BufferAttribute(arr, 3))
    }
    const baseColors = new Float32Array(geo.attributes.color.array)
    const entry = { mesh, kind, base, baseColors, targetColor, baseColor, opts, ...opts }
    this.deformables.push(entry)
    return entry
  }

  _buildBody() {
    const def = this.def, loft = this.loft, pc = this.paintColor
    // Main unibody shell
    const bodyGeo = loft.buildBody(68, pc)
    const body = new THREE.Mesh(bodyGeo, this.paintMat)
    this.bodyMesh = body
    this._add(body)
    this._addDeformable(body, 'body', pc, this.steelColor, { weight: 1.0 })

    // Hood skin (separate deformable panel so it can buckle independently)
    const [hz0, hz1] = def.hood
    const hoodGeo = loft.buildStrip({ zA: hz0, zB: hz1, rA: 4.06, rB: 13.94, offset: .013, nz: 28, nr: 14, color: pc })
    const hood = new THREE.Mesh(hoodGeo, this.paintMat)
    this._add(hood)
    this._addDeformable(hood, 'panel', pc, this.steelColor, { weight: 1.25, allowFold: true })

    // Subtle racing stripes on hood for the hatch
    if (def.stripe) {
      for (const dz of [-.17, .17]) {
        const geo = loft.buildStrip({ zA: hz0 + .04, zB: hz1 - .05, rA: 8.55 + dz * .35, rB: 9.45 + dz * .35, offset: .024, nz: 22, nr: 2 })
        // use fixed lateral lanes via surface-space stripe band
        geo.dispose()
        const stripe = this._makeTopStripe(hz0 + .03, hz1 - .06, dz, .11)
        this._add(stripe, this.bodyPivot, false)
      }
    }

    // Two-tone roof skin
    if (def.twoTone) {
      const [rz0, rz1] = def.glass.roof
      const roofGeo = loft.buildStrip({ zA: rz0 - .02, zB: rz1 + .02, rA: 7.12, rB: 10.88, offset: .011, nz: 20, nr: 8 })
      const roof = new THREE.Mesh(roofGeo, this.glossBlack)
      this._add(roof, this.bodyPivot, false)
    }

    // Roof rails for the SUV
    if (def.roofRails) {
      for (const side of [-1, 1]) {
        const rail = new THREE.Mesh(rbox(.055, .055, 2.05, .025, 2), this.darkMetal)
        rail.position.set(side * .57, 1.90, -.72)
        this._add(rail)
        for (const z of [-1.55, -.7, .18]) {
          const foot = new THREE.Mesh(rbox(.07, .09, .14, .02, 2), this.darkMetal)
          foot.position.set(side * .57, 1.855, z); this._add(foot)
        }
      }
    }

    // Lower rocker / side skirts
    for (const side of [-1, 1]) {
      const len = (def.wheels.frontZ - def.wheels.rearZ) - def.wheels.radius * 2.4
      const zc = (def.wheels.frontZ + def.wheels.rearZ) / 2
      const skirt = new THREE.Mesh(rbox(.075, .085, len, .025, 2), def.cladding ? this.rubberTrim : this.glossBlack)
      skirt.position.set(side * (def.halfW + .005), .235, zc)
      this._add(skirt)
    }

    // Window beltline trim (chrome strip along the side glass base)
    const gz0 = def.glass.sideRear[0], gz1 = def.glass.sideFront[1]
    for (const side of [-1, 1]) {
      const pts = []
      for (let i = 0; i <= 10; i++) {
        const z = lerp(gz0, gz1, i / 10)
        const p = loft.surface(z, 4.08); p.x += side * .012; p.y += .006
        pts.push(p)
      }
      const curve = new THREE.CatmullRomCurve3(pts)
      const trim = new THREE.Mesh(new THREE.TubeGeometry(curve, 30, .011, 5, false), this.chromeMat)
      this._add(trim, this.bodyPivot, false)
    }

    // Door shut lines + handles
    const seamZ = def.glass.bPillar[0]
    const handleZ = def.glass.bPillar[0] - .03
    for (const side of [-1, 1]) {
      const zs = [def.glass.sideFront[1] - .04, seamZ + .01, def.glass.sideRear[0] + .06]
      for (const z of zs) {
        const yb = loft.sample(z).yBelt
        const seam = new THREE.Mesh(new THREE.BoxGeometry(.008, yb - .34, .012), this.rubberTrim)
        seam.position.set(side * (loft.widthAt(z) + .007), (yb + .34) / 2, z)
        this._add(seam, this.bodyPivot, false)
      }
      for (const z of [handleZ, handleZ - .92]) {
        if (z < def.wheels.rearZ + def.wheels.radius * .8) continue
        const yb = loft.sample(z).yBelt
        const h = new THREE.Mesh(rbox(.022, .028, .16, .012, 2), def.cladding ? this.darkMetal : this.chromeMat)
        h.position.set(side * (loft.widthAt(z) + .018), yb - .085, z)
        this._add(h, this.bodyPivot, false)
      }
    }

    // Side vents behind front wheels
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const z = def.wheels.frontZ - def.wheels.radius - .38 - k * .065
        const vent = new THREE.Mesh(new THREE.BoxGeometry(.016, .115, .028), this.glossBlack)
        vent.position.set(side * (loft.widthAt(z) + .012), loft.sample(z).yBelt - .17, z)
        vent.rotation.x = -.25; this._add(vent, this.bodyPivot, false)
      }
    }
  }

  _makeTopStripe(z0, z1, xOffset, halfWidth) {
    const loft = this.loft, nz = 24, nr = 2
    const pos = [], uv = [], idx = []
    for (let i = 0; i <= nz; i++) {
      const z = lerp(z0, z1, i / nz)
      for (let j = 0; j <= nr; j++) {
        const x = xOffset + lerp(-halfWidth, halfWidth, j / nr)
        const pts = loft.ring(loft.sample(z))
        // top surface runs from right roof edge (index 7) via top centre (9) to left edge (11)
        let y, best = Infinity, bx = 0
        for (let k = 7; k < 10; k++) {
          const a = pts[k], b = pts[k + 1]
          const t = clamp((x - a[0]) / (b[0] - a[0] || 1e-5), 0, 1)
          const yy = lerp(a[1], b[1], t)
          if (yy > -Infinity) { y = yy; break }
        }
        // derive smooth top y: sample both top edges and interpolate crown shape
        const s = loft.sample(z)
        const frac = clamp(Math.abs(x) / Math.max(.001, s.wr), 0, 1)
        const crownY = s.yTop + s.crown * (1 - Math.pow(frac, 1.6) * .55)
        const t = clamp(z, z0, z1)
        pos.push(x, crownY + .022, t)
        uv.push(j / nr, i / nz)
      }
    }
    for (let i = 0; i < nz; i++) for (let j = 0; j < nr; j++) {
      const a = i * (nr + 1) + j, b = a + 1, c = a + nr + 1, d = c + 1
      idx.push(a, c, b, b, c, d)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    geo.setIndex(idx); geo.computeVertexNormals()
    const mat = std(0xf4f1e8, { roughness: .35, metalness: .25, side: THREE.DoubleSide })
    return new THREE.Mesh(geo, mat)
  }

  _buildGlass() {
    const def = this.def, g = def.glass, loft = this.loft
    const mkPane = (name, side, zA, zB, rA, rB, nz, nr) => {
      const geo = loft.buildStrip({ zA, zB, rA, rB, offset: .016, nz, nr })
      const mesh = new THREE.Mesh(geo, this.glassMat)
      mesh.renderOrder = 3
      this.bodyPivot.add(mesh)
      const cGeo = loft.buildStrip({ zA, zB, rA, rB, offset: .020, nz, nr })
      const canvas = makeCrackCanvas()
      const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace
      const cMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: .95, side: THREE.DoubleSide })
      const crack = new THREE.Mesh(cGeo, cMat)
      crack.renderOrder = 5; crack.visible = false
      this.bodyPivot.add(crack)
      const pane = { name, side, mesh, crack, canvas, ctx: canvas.getContext('2d'), tex, impacts: [], shattered: false, zA, zB, rA, rB }
      this.glassPanes.push(pane)
      return pane
    }
    // Side windows (left / right share surface strips, one per side)
    for (const side of [-1, 1]) {
      const tag = side > 0 ? 'R' : 'L'
      mkPane('sideRear' + tag, side, g.sideRear[0], g.sideRear[1], g.sideBottom, g.sideTop, 14, 6)
      mkPane('sideFront' + tag, side, g.sideFront[0], g.sideFront[1], g.sideBottom, g.sideTop, 16, 6)
    }
    mkPane('windshield', 0, g.windshield[0], g.windshield[1], 7.08, 10.92, 20, 10)
    mkPane('rear', 0, g.rear[0], g.rear[1], 7.08, 10.92, 12, 10)

    // Door mirror caps (detachable)
    const m = def.mirror
    for (const side of [-1, 1]) {
      const grp = new THREE.Group()
      const z = m.z
      // Anchor the mirror to the glasshouse shoulder at mirror height, not to the
      // widest point of the bodywork, so it never floats off the door.
      const section = loft.sample(z)
      const shoulderT = clamp((m.y - section.yBelt) / Math.max(.02, section.yTop - section.yBelt), 0, 1)
      const shoulderX = m.y > section.yBelt ? lerp(section.w, section.wr, shoulderT) : section.w
      const x = side * (shoulderX + m.dx + .04)
      grp.position.set(x, m.y, z)
      const stalk = new THREE.Mesh(rbox(.17, .04, .06, .016, 2), this.trimMat)
      stalk.position.set(-side * .12, -.03, 0); grp.add(stalk)
      const cap = new THREE.Mesh(rbox(.19, .11, .2, .05, 3), this.paintSolid)
      cap.position.set(side * .02, .02, 0); cap.castShadow = true; grp.add(cap)
      const face = new THREE.Mesh(new THREE.PlaneGeometry(.145, .075), std(0x9aa8b8, { roughness: .08, metalness: .95 }))
      face.position.set(side * .02, .02, -.101); face.rotation.y = Math.PI; grp.add(face)
      this.bodyPivot.add(grp)
      const key = side > 0 ? 'mirrorR' : 'mirrorL'
      this.parts[key] = { object: grp, label: key === 'mirrorR' ? 'Right mirror' : 'Left mirror', event: key, side, attached: true, radius: .35, kind: 'mirror' }
    }
  }

  _buildWheels() {
    const def = this.def, w = def.wheels, R = w.radius, width = w.width
    this.wheels = []
    const makeWheel = (side, zPos, key, isFront) => {
      const grp = new THREE.Group()
      grp.position.set(side * w.trackX, R, zPos)
      const spinner = new THREE.Group(); grp.add(spinner)

      // Tyre
      const tireGeo = new THREE.CylinderGeometry(R, R, width, 32, 1)
      tireGeo.rotateZ(Math.PI / 2)
      const tire = new THREE.Mesh(tireGeo, this.rubberMat); tire.castShadow = true; spinner.add(tire)
      // Shoulder rings for a rounded tyre profile
      for (const sx of [-1, 1]) {
        const shoulder = new THREE.Mesh(new THREE.TorusGeometry(R - .042, .04, 8, 32), this.rubberMat)
        shoulder.rotation.y = Math.PI / 2; shoulder.position.x = sx * width * .42; shoulder.castShadow = true; spinner.add(shoulder)
      }
      // Rim barrel and outer lip
      const barrelGeo = new THREE.CylinderGeometry(R * .66, R * .66, width * .84, 28, 1); barrelGeo.rotateZ(Math.PI / 2)
      const barrel = new THREE.Mesh(barrelGeo, this.rimDark); spinner.add(barrel)
      const lip = new THREE.Mesh(new THREE.TorusGeometry(R * .655, .022, 8, 32), this.rimMat)
      lip.rotation.y = Math.PI / 2; lip.position.x = side * width * .435; spinner.add(lip)
      // Brake disc + caliper
      const discGeo = new THREE.CylinderGeometry(R * .5, R * .5, .035, 24, 1); discGeo.rotateZ(Math.PI / 2)
      const disc = new THREE.Mesh(discGeo, std(0x8b9099, { roughness: .42, metalness: .9 }))
      disc.position.x = side * width * .18; spinner.add(disc)
      const caliper = new THREE.Mesh(rbox(.07, .15, .11, .025, 2), this.caliperMat)
      caliper.position.set(side * width * .22, R * .3, zPos > 0 ? -.06 : .06); spinner.add(caliper)
      // Spokes on the outer face
      const faceX = side * width * .40
      const spokeGeo = new THREE.BoxGeometry(.032, R * .58, .062)
      const spokeCount = w.style === 'multi' ? 10 : (w.style === 'split' ? 10 : 10)
      for (let k = 0; k < spokeCount; k++) {
        const spoke = new THREE.Mesh(spokeGeo, this.rimMat)
        const pivot = new THREE.Group()
        const angle = (k / spokeCount) * TAU
        const paired = w.style !== 'multi' && k % 2 === 1
        pivot.rotation.x = angle + (paired ? 0 : 0)
        spoke.position.set(faceX, R * .31, paired ? .028 : -.022)
        spoke.rotation.x = paired ? -.16 : .16
        spoke.scale.set(1, paired ? .94 : 1, 1)
        pivot.add(spoke); spinner.add(pivot)
      }
      const hubGeo = new THREE.CylinderGeometry(R * .2, R * .22, .06, 20, 1); hubGeo.rotateZ(Math.PI / 2)
      const hub = new THREE.Mesh(hubGeo, this.rimMat); hub.position.x = faceX + side * .015; spinner.add(hub)
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(R * .07, R * .07, .07, 16), this.caliperMat); cap.rotation.z = Math.PI / 2; cap.position.x = faceX + side * .055; spinner.add(cap)

      grp.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })
      this.group.add(grp)
      const entry = { group: grp, spinner, key, side, z: zPos, isFront, attached: true, baseX: side * w.trackX, baseY: R, baseZ: zPos }
      this.wheels.push(entry)
      this.parts[key] = { object: grp, label: key, event: key, attached: true, radius: R + .1, kind: 'wheel', wheel: entry }

      // Fender flare arch
      const fl = new THREE.Mesh(new THREE.TorusGeometry(R + .078, .036, 8, 26, Math.PI), def.cladding ? this.rubberTrim : this.paintSolid)
      fl.rotation.y = Math.PI / 2
      fl.position.set(side * (w.trackX + width * .48), R, zPos)
      this._add(fl)

      // Wheel-well shadow disc (hides chassis when wheel is torn away)
      const wellGeo = new THREE.CylinderGeometry(R + .035, R + .035, width * .5, 22, 1); wellGeo.rotateZ(Math.PI / 2)
      const well = new THREE.Mesh(wellGeo, this.glossBlack)
      well.position.set(side * (w.trackX - width * .28), R, zPos)
      this._add(well, this.bodyPivot, false); well.visible = true
      entry.well = well
    }
    makeWheel(-1, w.frontZ, 'wheelFL', true)
    makeWheel(1, w.frontZ, 'wheelFR', true)
    makeWheel(-1, w.rearZ, 'wheelRL', false)
    makeWheel(1, w.rearZ, 'wheelRR', false)
  }

  _buildInterior() {
    const def = this.def, lo = this.loft, I = this.interiorMat, A = this.interiorAccent
    const seatY = lo.sample(-.25).yb + .34
    for (const x of [-.38, .38]) {
      const seat = new THREE.Mesh(rbox(.46, .16, .52, .06, 3), I)
      seat.position.set(x, lo.sample(-.1).yb + .44, -.12); this._add(seat, this.bodyPivot, false)
      const back = new THREE.Mesh(rbox(.46, .62, .15, .06, 3), I)
      back.position.set(x, lo.sample(-.32).yb + .67, -.36); back.rotation.x = -.16; this._add(back, this.bodyPivot, false)
      const head = new THREE.Mesh(rbox(.26, .2, .12, .05, 2), A)
      head.position.set(x, lo.sample(-.24).yBelt + .22, -.41); this._add(head, this.bodyPivot, false)
      // rear seats
      const rb = new THREE.Mesh(rbox(.48, .5, .14, .05, 2), I)
      rb.position.set(x, lo.sample(-.25).yb + .62, -.98); rb.rotation.x = -.22; this._add(rb, this.bodyPivot, false)
    }
    const dash = new THREE.Mesh(rbox(1.5, .16, .34, .05, 2), I)
    dash.position.set(0, lo.sample(def.interior.dashZ).yBelt - .05, def.interior.dashZ + .05); this._add(dash, this.bodyPivot, false)
    const consoleBox = new THREE.Mesh(rbox(.22, .26, .9, .04, 2), A)
    consoleBox.position.set(0, lo.sample(0).yb + .45, -.05); this._add(consoleBox, this.bodyPivot, false)
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(.135, .026, 8, 22), I)
    wheel.position.set(def.interior.wheelX, lo.sample(.3).yBelt + .02, .30); wheel.rotation.x = 1.05; this._add(wheel, this.bodyPivot, false)
    const column = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, .32, 10), A)
    column.position.set(def.interior.wheelX, lo.sample(.3).yBelt - .03, .38); column.rotation.x = 1.0; this._add(column, this.bodyPivot, false)
  }

  _buildAirbags() {
    const def = this.def, lo = this.loft
    this.airbags = []
    const yb = lo.sample(.3).yBelt
    const spots = [
      { x: def.interior.wheelX, y: yb + .04, z: .28, s: [.36, .3, .42] },
      { x: .36, y: yb + .04, z: .38, s: [.44, .3, .44] },
    ]
    if (def.id !== 'kestrel' && def.id !== 'vanta') spots.push({ x: .38, y: yb + .35, z: -.05, s: [.2, .46, .5] })
    for (const sp of spots) {
      const g = new THREE.Group()
      g.position.set(sp.x, sp.y, sp.z)
      const bag = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), this.airbagMat)
      bag.scale.set(sp.s[0], sp.s[1], sp.s[2]); bag.castShadow = false
      g.add(bag); g.scale.setScalar(.001); g.visible = false
      this.bodyPivot.add(g)
      this.airbags.push({ group: g, target: sp.s })
    }
  }

  _buildShadow() {
    // soft fake contact shadow under the car, in addition to real shadow maps
    const c = document.createElement('canvas'); c.width = 64; c.height = 128
    const ctx = c.getContext('2d')
    const g = ctx.createRadialGradient(32, 64, 4, 32, 64, 30)
    g.addColorStop(0, 'rgba(0,0,0,0.85)'); g.addColorStop(.55, 'rgba(0,0,0,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.save(); ctx.translate(32, 64); ctx.scale(.9, 2.05); ctx.translate(-32, -64)
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(32, 64, 31, 0, TAU); ctx.fill(); ctx.restore()
    const tex = new THREE.CanvasTexture(c)
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 6.4), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: .8 }))
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = .018; shadow.renderOrder = 2
    this.group.add(shadow)
  }

  _buildDetails() {
    const def = this.def, f = def.front, r = def.rear, pc = this.paintColor, loft = this.loft
    const add = (mesh, parent = this.bodyPivot) => this._add(mesh, parent)
    const plate = (x, y, z, ry = 0) => {
      const tex = makePlateTexture('CL-0' + (def.id === 'vanta' ? '42' : def.id === 'terra' ? '77' : '19'), 'IMPACT LAB')
      const p = new THREE.Mesh(new THREE.PlaneGeometry(.44, .11), new THREE.MeshStandardMaterial({ map: tex, roughness: .5, metalness: .15 }))
      p.position.set(x, y, z); p.rotation.y = ry
      return p
    }

    // ---------- Front bumper (detachable, deformable) ----------
    const fb = new THREE.Mesh(bakedRoundedBox(f.bumperW, f.bumperH, f.bumperD, .085, 0, f.bumperY, f.bumperZ, 5), f.bumperTrim ? this.plasticDeformMat : this.paintMat)
    this._add(fb)
    this._addDeformable(fb, 'bumper', f.bumperTrim ? new THREE.Color(0x1a1c20) : pc, f.bumperTrim ? new THREE.Color().setRGB(.46, .45, .43) : this.steelColor, { weight: 1.0, key: 'frontBumper' })
    this.parts.frontBumper = { object: fb, label: 'Front bumper', event: 'bumperF', attached: true, kind: 'bumper', key: 'frontBumper', radius: .9 }

    // Grille / intake assembly rides with the front bumper
    const grilleMat = std(0x07090c, { roughness: .5, metalness: .55 })
    const backing = new THREE.Mesh(rbox(f.grilleW, f.grilleH, .06, .025, 2), grilleMat)
    backing.position.set(0, f.grilleY, f.grilleZ - .015); add(backing, fb)
    const slatCount = def.id === 'terra' ? 4 : 3
    for (let i = 0; i < slatCount; i++) {
      const slat = new THREE.Mesh(rbox(f.grilleW * .9, .018, .035, .008, 1), def.id === 'terra' ? this.chromeMat : this.darkMetal)
      slat.position.set(0, f.grilleY + lerp(-f.grilleH * .3, f.grilleH * .3, i / (slatCount - 1)), f.grilleZ + .018); add(slat, fb)
      slat.rotation.x = .12
    }
    if (def.id !== 'terra') {
      for (const side of [-1, 1]) {
        const intake = new THREE.Mesh(rbox(.28, f.grilleH * 1.05, .06, .025, 2), grilleMat)
        intake.position.set(side * (f.grilleW * .5 + .27), f.grilleY - .03, f.grilleZ - .005); intake.rotation.y = side * .18; add(intake, fb)
        const blade = new THREE.Mesh(rbox(.23, .022, .03, .008, 1), this.darkMetal)
        blade.position.set(side * (f.grilleW * .5 + .27), f.grilleY - .03, f.grilleZ + .032); blade.rotation.y = side * .18; add(blade, fb)
      }
    } else {
      const skid = new THREE.Mesh(rbox(1.15, .045, .2, .02, 2), this.chromeMat)
      skid.position.set(0, f.splitterY - .005, f.splitterZ - .01); add(skid, fb)
    }
    add(plate(f.plateX, f.plateY, f.bumperZ + f.bumperD * .5 + .012, 0), fb)

    // Front splitter lip (stays on chassis)
    if (def.id !== 'terra') {
      const splitter = new THREE.Mesh(rbox(f.splitterW, .042, .2, .018, 2), this.glossBlack)
      splitter.position.set(0, f.splitterY, f.splitterZ); add(splitter)
    }
    // Central front emblem
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(.038, .038, .018, 16), this.chromeMat)
    badge.rotation.x = Math.PI / 2; badge.position.set(0, f.grilleY + f.grilleH * .5 + .075, f.grilleZ + .04); add(badge, fb)

    // Headlights
    for (const side of [-1, 1]) {
      const g = new THREE.Group()
      g.position.set(side * f.lightX, f.lightY, f.lightZ)
      g.rotation.set(f.rotX, side * f.rotY, 0)
      const lens = new THREE.Mesh(rbox(f.lightW + .05, f.lightH + .035, .11, .035, 3), this.glossBlack); g.add(lens)
      const drl = new THREE.Mesh(rbox(f.lightW * .84, f.lightH * .34, .035, .012, 2), this.headMat)
      drl.position.set(-side * .02, f.lightH * .16, .058); g.add(drl)
      const beam = new THREE.Mesh(rbox(f.lightW * .32, f.lightH * .4, .035, .012, 2), this.headMat)
      beam.position.set(-side * f.lightW * .2, -f.lightH * .06, .058); g.add(beam)
      const amber = new THREE.Mesh(rbox(.055, f.lightH * .8, .04, .012, 2), this.amberMat)
      amber.position.set(side * f.lightW * .43, 0, .05); g.add(amber)
      g.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false } })
      add(g)
    }

    // ---------- Rear bumper (detachable, deformable) ----------
    const rb = new THREE.Mesh(bakedRoundedBox(r.bumperW, r.bumperH, r.bumperD, .085, 0, r.bumperY, r.bumperZ, 5), r.bumperTrim ? this.plasticDeformMat : this.paintMat)
    this._add(rb)
    this._addDeformable(rb, 'bumper', r.bumperTrim ? new THREE.Color(0x1a1c20) : pc, r.bumperTrim ? new THREE.Color().setRGB(.46, .45, .43) : this.steelColor, { weight: 1.0, key: 'rearBumper' })
    this.parts.rearBumper = { object: rb, label: 'Rear bumper', event: 'bumperR', attached: true, kind: 'bumper', key: 'rearBumper', radius: .9 }
    add(plate(0, r.plateY, r.bumperZ - r.bumperD * .5 - .012, Math.PI), rb)

    // Rear diffuser
    const diff = new THREE.Mesh(rbox(r.bumperW * .78, .075, .12, .025, 2), this.glossBlack)
    diff.position.set(0, r.diffuserY, r.diffuserZ); add(diff)
    for (let i = -2; i <= 2; i++) {
      const fin = new THREE.Mesh(rbox(.022, .085, .16, .008, 1), this.glossBlack)
      fin.position.set(i * .2, r.diffuserY - .008, r.diffuserZ - .02); add(fin)
    }
    // Exhaust tips
    const quad = def.id === 'vanta'
    for (const side of [-1, 1]) {
      for (const off of (quad ? [-.07, .07] : [0])) {
        const x = side * r.exhaustX + side * off
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(.047, .052, .2, 16, 1, true), this.chromeMat)
        pipe.rotation.x = Math.PI / 2; pipe.position.set(x, r.exhaustY, r.exhaustZ + .04); add(pipe)
        const inner = new THREE.Mesh(new THREE.CircleGeometry(.038, 16), std(0x030304, { roughness: .9 }))
        inner.position.set(x, r.exhaustY, r.exhaustZ - .061); inner.rotation.y = Math.PI; add(inner)
      }
    }

    // Tail-light bar + vertical end blades
    const tail = new THREE.Mesh(rbox(r.lightW, r.lightH, .075, .028, 3), this.tailMat)
    tail.position.set(0, r.lightY, r.lightZ); add(tail)
    for (const side of [-1, 1]) {
      const blade = new THREE.Mesh(rbox(.06, r.lightH * 2.3, .07, .025, 2), this.tailMat)
      blade.position.set(side * (r.lightW * .5 - .015), r.lightY + r.lightH * .55, r.lightZ + .02); add(blade)
    }
    const tailStrip = new THREE.Mesh(rbox(r.lightW * .96, .015, .085, .006, 1), this.chromeMat)
    tailStrip.position.set(0, r.lightY - r.lightH * .55, r.lightZ - .006); add(tailStrip)

    // Rear spoiler / wing (detachable on heavy rear hits)
    const sp = new THREE.Group()
    sp.position.set(0, r.spoilerY, r.spoilerZ)
    const wingMat = def.id === 'kestrel' ? this.glossBlack : this.paintSolid
    const wing = new THREE.Mesh(rbox(r.spoilerW, def.id === 'vanta' ? .03 : .05, r.spoilerD, .022, 3), wingMat)
    wing.position.y = .055; wing.rotation.x = def.id === 'vanta' ? .02 : .1; sp.add(wing)
    if (def.id === 'vanta') {
      for (const side of [-1, 1]) {
        const strut = new THREE.Mesh(rbox(.035, .09, .13, .015, 2), this.glossBlack)
        strut.position.set(side * .52, .005, .02); sp.add(strut)
      }
    } else {
      wing.position.z = -.04
    }
    sp.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })
    this.bodyPivot.add(sp)
    this.parts.spoiler = { object: sp, label: def.id === 'vanta' ? 'Rear wing' : 'Roof spoiler', event: 'spoiler', attached: true, kind: 'spoiler', radius: .6 }

    // Wipers
    for (const x of [-.35, .18]) {
      const wip = new THREE.Mesh(new THREE.BoxGeometry(.5, .014, .02), this.rubberTrim)
      wip.position.set(x, loft.sample(def.glass.windshield[1] - .05).yTop + .035, def.glass.windshield[1] - .05)
      wip.rotation.z = .12; add(wip)
    }
  }

  // ---------------------------------------------------------------- damage
  applyImpact(worldPoint, worldNormal, speed, matFactor = 1, opts = {}) {
    const events = []
    if (speed < 1.1 || opts.ignore) return events
    const def = this.def, loft = this.loft
    this.group.updateMatrixWorld(true)
    const lp = this.bodyPivot.worldToLocal(worldPoint.clone())
    const invQ = this.bodyPivot.getWorldQuaternion(new THREE.Quaternion()).invert()
    const ln = worldNormal.clone().applyQuaternion(invQ).normalize()
    this.lastDetachEvents = []

    // Which structural zone took the hit?
    let zone
    if (lp.z > def.length * .29) zone = 'front'
    else if (lp.z < -def.length * .29) zone = 'rear'
    else if (lp.x >= 0) zone = 'right'
    else zone = 'left'
    if (Math.abs(lp.x) < def.halfW * .48 && lp.y > loft.sample(lp.z).yBelt + .2 && Math.abs(lp.z) < def.length * .3) zone = 'roof'

    const sev = clamp(((speed - 2.0) / 21) * Math.pow(matFactor, .5), 0, 1.12)
    const sev1 = Math.min(1, sev)
    const raw = Math.pow(speed, 1.42) * 1.25 * matFactor * def.massFactor
    this.zones[zone] = Math.min(100, this.zones[zone] + raw)
    this._recalcDamage()

    const scale = def.deformScale || 1
    const R = (.62 + .92 * sev1) * scale * Math.pow(Math.max(.55, matFactor), .25)
    const amount = (.075 + .60 * sev1) * Math.pow(matFactor, .55) * scale
    const tgt = this.steelColor

    for (const entry of [...this.deformables]) {
      const geo = entry.mesh.geometry
      const pos = geo.attributes.position, col = geo.attributes.color
      const arr = pos.array, carr = col.array, base = entry.base, bc = entry.baseColors
      const k = entry.weight || 1
      const lim = {
        xSign: null, minY: entry.kind === 'body' ? .18 : .06,
        minZ: entry.kind === 'body' ? loft.zmin + .14 : -99,
        maxZ: entry.kind === 'body' ? loft.zmax - .03 : 99,
      }
      for (let i = 0; i < pos.count; i++) {
        const i3 = i * 3
        const bx = base[i3], by = base[i3 + 1], bz = base[i3 + 2]
        const dx = bx - lp.x, dy = by - lp.y, dz = bz - lp.z
        const d2 = (dx * dx + dy * dy + dz * dz) / (R * R)
        if (d2 > 6.5) continue
        const fall = Math.exp(-2.15 * d2)
        const amt = amount * fall * k
        const nx = Math.sin(bx * 12.7 + by * 7.1 + bz * 5.9 + i * .37)
        const ny = Math.sin(bx * 5.3 - by * 11.3 + bz * 8.1 + i * .91)
        const nz = Math.sin(bx * 8.9 + by * 4.7 - bz * 13.3 + i * .53)
        let px = arr[i3] - ln.x * amt + nx * amt * .36
        let py = arr[i3 + 1] - ln.y * amt + ny * amt * .28
        let pz = arr[i3 + 2] - ln.z * amt + nz * amt * .36
        if (entry.kind === 'body') {
          if (bx > .05) px = Math.max(px, .16); else if (bx < -.05) px = Math.min(px, -.16)
          py = Math.max(py, lim.minY); pz = clamp(pz, lim.minZ, lim.maxZ)
          // keep crumpled front from folding past the firewall
          if (bx > def.length * .2) pz = Math.max(pz, .35)
          if (bx < -def.length * .2) pz = Math.min(pz, -.35)
        } else if (entry.kind === 'panel') {
          py += amt * .35
          pz = Math.max(pz, -def.length * .1)
        } else {
          py = Math.max(py, .05)
        }
        arr[i3] = px; arr[i3 + 1] = py; arr[i3 + 2] = pz
        const chip = clamp(fall * (.16 + .98 * sev1) * k, 0, .94)
        if (chip > .015) {
          const dark = 1 - chip * .24
          carr[i3] = lerp(bc[i3], tgt.r, chip) * dark
          carr[i3 + 1] = lerp(bc[i3 + 1], tgt.g, chip) * dark
          carr[i3 + 2] = lerp(bc[i3 + 2], tgt.b, chip) * dark
        }
      }
      pos.needsUpdate = true; col.needsUpdate = true
      geo.computeVertexNormals()
      geo.computeBoundingSphere(); geo.computeBoundingBox()
    }

    // Glass, airbags
    const gs = speed * Math.sqrt(matFactor)
    const wp = worldPoint
    let glassEvent = false
    const crack = (name, str, shatter) => {
      const p = this._pane(name)
      if (p && !p.shattered) { this._crackPane(p, lp, str, shatter, events, wp); glassEvent = true }
    }
    if (zone === 'front') {
      crack('windshield', sev1, gs > 14.5)
      if (sev1 > .35) { crack('sideFrontL', sev1 * .8, false); crack('sideFrontR', sev1 * .8, false) }
    } else if (zone === 'rear') {
      crack('rear', sev1, gs > 10.5)
      if (sev1 > .35) { crack('sideRearL', sev1 * .85, false); crack('sideRearR', sev1 * .85, false) }
    } else if (zone === 'left' || zone === 'right') {
      const tag = zone === 'left' ? 'L' : 'R'
      crack('sideFront' + tag, sev1, gs > 8.2)
      crack('sideRear' + tag, sev1 * .9, gs > 9.4)
      if (gs > 11.5) crack('windshield', sev1 * .6, false)
    } else if (zone === 'roof') {
      for (const n of ['windshield', 'rear', 'sideFrontL', 'sideFrontR', 'sideRearL', 'sideRearR']) crack(n, sev1 * .8, gs > 9)
    }
    if (glassEvent) events.push({ type: 'glass', label: 'Glazing fractured' })

    if (gs > 7.0 && zone !== 'rear') this._deployAirbags(events)

    // ---- Detachable parts ----
    const dirW = worldNormal.clone()
    const detach = (key) => {
      const part = this.parts[key]
      if (!part || !part.attached) return false
      if (this._detachByKey(key, dirW, speed)) {
        events.push({ type: part.event, label: part.label })
        return true
      }
      return false
    }

    if (zone === 'front' && speed > 9.5 && this.zones.front > 52) detach('frontBumper')
    if (zone === 'rear' && speed > 9.5 && this.zones.rear > 50) detach('rearBumper')
    if (zone === 'rear' && speed > 7.0 && this.zones.rear > 30) detach('spoiler')

    if ((zone === 'front' && speed > 9 && this.zones.front > 40) || ((zone === 'left' || zone === 'right') && speed > 8.5)) {
      let side = zone === 'right' ? 1 : zone === 'left' ? -1 : (lp.x >= 0 ? 1 : -1)
      detach(side > 0 ? 'mirrorR' : 'mirrorL')
    }

    if (speed > 7.0) {
      let best = null, bestD = Infinity
      for (const w of this.wheels) {
        if (!w.attached) continue
        const dx = w.baseX - lp.x, dy = w.baseY - lp.y, dz = w.baseZ - lp.z
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
        if (d < bestD) { bestD = d; best = w }
      }
      const reach = (def.wheels.radius / .345) * 1.16 + sev1 * .28
      if (best && bestD < reach) {
        const chance = clamp(.18 + sev1 * 1.08, 0, .9)
        if (Math.random() < chance) detach(best.key)
      }
    }

    this.zones[zone] = Math.min(100, this.zones[zone])
    this._recalcDamage()
    this.bodyBounceVel -= Math.min(1.8, .35 + sev1 * 1.3)
    return events
  }

  _detachByKey(key, dirWorld, speed) {
    const part = this.parts[key]
    if (!part || !part.attached) return false
    this.group.updateMatrixWorld(true)
    const obj = part.object
    if (this.scene) this.scene.attach(obj)
    part.attached = false
    if (part.wheel) part.wheel.attached = false
    if (part.kind === 'bumper') this.deformables = this.deformables.filter(d => d.key !== key)
    const v = this.worldVelocity, rnd = () => Math.random() - .5
    const kind = part.kind
    this.pendingDebris.push({
      object: obj, kind,
      vx: v.x * .72 + dirWorld.x * speed * .22 + rnd() * 2.2,
      vy: (kind === 'wheel' ? 2.4 : kind === 'spoiler' ? 2.0 : 1.25) + speed * .095 + Math.random() * 1.4,
      vz: v.z * .72 + dirWorld.z * speed * .22 + rnd() * 2.2,
      avx: rnd() * 10, avy: rnd() * 7, avz: rnd() * 10,
      radius: part.radius || .45, age: 0, bounces: 0, bounced: false,
    })
    this.detachedCount++
    return true
  }

  _recalcDamage() {
    const zs = Object.values(this.zones).map(v => Math.min(100, Math.max(0, v))).sort((a, b) => b - a)
    this.damage = Math.round(clamp(zs[0] * .78 + zs.slice(1).reduce((a, b) => a + b, 0) * .22, 0, 100))
    this.paintMat.roughness = lerp(.27, .62, Math.min(1, this.damage / 90))
    return this.damage
  }

  _drawCracks(pane) {
    const ctx = pane.ctx, S = 256
    ctx.clearRect(0, 0, S, S)
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'
    pane.impacts.forEach((imp, idx) => {
      let seed = Math.imul(Math.floor(imp.u * 977) + 13, 2654435761) ^ Math.imul(Math.floor(imp.v * 991) + 7, 40503) ^ (idx * 7919)
      const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
      const cx = imp.u * S, cy = (1 - imp.v) * S
      const rays = 9 + Math.floor(imp.strength * 9)
      // impact dust / crushed glass
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 18 + imp.strength * 20)
      g.addColorStop(0, 'rgba(235,245,255,0.85)'); g.addColorStop(.35, 'rgba(205,228,246,0.3)'); g.addColorStop(1, 'rgba(205,228,246,0)')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 22 + imp.strength * 24, 0, TAU); ctx.fill()
      for (const pass of [0, 1]) {
        ctx.strokeStyle = pass === 0 ? 'rgba(8,14,22,0.5)' : `rgba(220,238,255,${.7 + imp.strength * .2})`
        for (let r = 0; r < rays; r++) {
          const a = (r / rays) * TAU + (rnd() - .5) * .38
          const len = (34 + rnd() * 85) * (.55 + imp.strength * .7)
          const segs = 3 + Math.floor(rnd() * 3)
          let px = cx, py = cy, ang = a
          ctx.beginPath(); ctx.moveTo(px, py)
          ctx.lineWidth = pass === 0 ? 4 : 2.1
          for (let s = 0; s < segs; s++) {
            ang += (rnd() - .5) * .55
            px += Math.cos(ang) * len / segs; py += Math.sin(ang) * len / segs
            ctx.lineTo(px, py)
          }
          ctx.stroke()
        }
        // concentric fractured rings
        for (let ring = 0; ring < 2 + Math.floor(imp.strength); ring++) {
          const rad = 14 + ring * (13 + imp.strength * 10)
          ctx.beginPath()
          const segs = 11
          for (let k = 0; k <= segs; k++) {
            const a = (k / segs) * TAU, rr = rad * (.82 + rnd() * .38)
            const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr
            if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
          }
          ctx.closePath(); ctx.lineWidth = pass === 0 ? 3 : 1.3 + rnd() * .8; ctx.stroke()
        }
      }
    })
    pane.tex.needsUpdate = true
  }

  _crackPane(pane, lp, strength, shatter, events, worldPoint) {
    if (!pane || pane.shattered) return
    const n = loftNorm(pane, lp)
    pane.impacts.push({ u: n.u, v: n.v, strength: clamp(strength, .25, 1.2) })
    if (shatter) {
      pane.shattered = true
      pane.mesh.visible = false
      pane.crack.visible = false
      const lp2 = new THREE.Vector3(clamp(lp.x * .45, -this.def.halfW, this.def.halfW), clamp(lp.y, .7, 1.6), clamp(lp.z, this.loft.zmin, this.loft.zmax))
      const wp = this.group.localToWorld(lp2)
      events.push({ type: 'shatter', pane: pane.name, position: wp, side: pane.side })
    } else {
      this._drawCracks(pane)
      pane.crack.visible = true
    }
  }

  _deployAirbags(events) {
    if (this.airbagsDeployed) return
    this.airbagsDeployed = true
    this.airbagT = .001
    for (const a of this.airbags) { a.group.visible = true; a.group.scale.setScalar(.001) }
    events.push({ type: 'airbag', label: 'Airbags deployed' })
  }

  _pane(name) { return this.glassPanes.find(p => p.name === name) }

  // Repaint an undamaged body in place (showroom colour swatches).
  setPaint(colorHex) {
    const old = this.paintColor
    const fresh = new THREE.Color(colorHex)
    const same = (c) => Math.abs(c.r - old.r) < 1e-4 && Math.abs(c.g - old.g) < 1e-4 && Math.abs(c.b - old.b) < 1e-4
    for (const entry of this.deformables) {
      if (!same(entry.baseColor)) continue
      entry.baseColor = fresh
      const col = entry.mesh.geometry.attributes.color
      if (!col) continue
      for (let i = 0; i < col.count; i++) {
        entry.baseColors[i * 3] = fresh.r; entry.baseColors[i * 3 + 1] = fresh.g; entry.baseColors[i * 3 + 2] = fresh.b
        col.array[i * 3] = fresh.r; col.array[i * 3 + 1] = fresh.g; col.array[i * 3 + 2] = fresh.b
      }
      col.needsUpdate = true
    }
    this.paintColor = fresh
    this.paintSolid.color.copy(fresh)
    this.colorHex = colorHex
  }

  updateVisual(dt, state = {}) {
    const R = this.def.wheels.radius
    const vf = state.forwardSpeed || 0
    this.spin += vf / R * dt
    for (const w of this.wheels) {
      w.spinner.rotation.x = this.spin
      if (w.isFront && w.attached) w.group.rotation.y = state.steerAngle || 0
    }
    // suspension bob after impacts
    this.bodyBounceVel += (-this.bounce * 165 - this.bodyBounceVel * 13) * dt
    this.bounce += this.bodyBounceVel * dt
    this.bounce = clamp(this.bounce, -.2, .16)
    const k = 1 - Math.exp(-9 * dt)
    this.pitch = lerp(this.pitch, state.pitch || 0, k)
    this.roll = lerp(this.roll, state.roll || 0, k)
    this.bodyPivot.rotation.x = this.pitch
    this.bodyPivot.rotation.z = this.roll
    this.bodyPivot.position.y = this.bounce
    if (this.airbagsDeployed && this.airbagT < 1) {
      this.airbagT = Math.min(1, this.airbagT + dt * 8.5)
      const t = this.airbagT
      const e = 1 + 1.55 * Math.pow(t - 1, 3) + .55 * Math.pow(t - 1, 2)
      for (const a of this.airbags) a.group.scale.setScalar(Math.max(.001, e))
    }
    this.tailMat.emissiveIntensity = state.brake > .1 ? 4.4 : 1.9
  }
}

// Map a car-local impact point into crack-pane UV coordinates.
function loftNorm(pane, lp) {
  const u = clamp((lp.z - pane.zA) / (pane.zB - pane.zA), .08, .92)
  let v
  if (pane.side !== 0) v = clamp(.5 + (lp.y - .9) * .55, .2, .85)
  else v = clamp(.5 - lp.x * .42, .12, .88)
  return { u, v }
}

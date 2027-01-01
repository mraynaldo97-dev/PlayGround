const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t

let VEHICLE_SEQ = 0

export class Vehicle {
  constructor({ car, def, x, z, yaw = 0, mode = 'parked', targetSpeed = 0, accelMul = 1, isHero = false, code = '' }) {
    this.id = ++VEHICLE_SEQ
    this.car = car
    this.def = def
    this.isHero = isHero
    this.code = code
    this.mode = mode // hero-auto | hero-free | target | parked
    this.pos = { x, z }
    this.vel = { x: 0, z: 0 }
    this.yaw = yaw
    this.omega = 0
    this.steer = 0
    this.steerAngle = 0
    this.throttle = 0
    this.brake = 0
    this.handbrake = mode === 'parked' ? 1 : 0
    this.nitro = false
    this.forwardSpeed = 0
    this.lateralSpeed = 0
    this.accelForward = 0
    this.omegaTarget = 0
    this.prevVf = 0
    this.mass = def.mass
    this.inertia = def.mass * (def.length * def.length + 4 * def.halfW * def.halfW) / 12
    this.invMass = 1 / this.mass
    this.invI = 1 / this.inertia
    this.accelMul = accelMul
    this.targetSpeed = targetSpeed
    this.maxSpeed = def.maxSpeed
    this.brakePower = def.brakePower
    this.wheelbase = def.wheelbase
    this.circleR = def.halfW * .90
    this.circleOff = def.length / 2 - this.circleR
    this.circles = [this.circleOff, 0, -this.circleOff]
    this.crashed = false
    this.autoCut = false
    this.lastHit = new Map()
    this.lastCarHit = new Map()
    this.offroad = false
    this.slip = 0
    this.nitroActive = false
    this.input = { throttle: 0, brake: 0, steer: 0, handbrake: 0, nitro: false }
    this.car.group.position.set(x, 0, z)
    this.car.group.rotation.y = yaw
  }

  forward() { return { x: Math.sin(this.yaw), z: Math.cos(this.yaw) } }
  right() { return { x: Math.cos(this.yaw), z: -Math.sin(this.yaw) } }

  syncCar() {
    this.car.group.position.set(this.pos.x, 0, this.pos.z)
    this.car.group.rotation.y = this.yaw
    this.car.group.updateMatrixWorld(true)
  }

  step(dt, now) {
    const mode = this.mode, inp = this.input
    const def = this.def
    let fwd = this.forward(), right = this.right()
    let vf = this.vel.x * fwd.x + this.vel.z * fwd.z
    let vl = this.vel.x * right.x + this.vel.z * right.z
    const speedAbs = Math.abs(vf)

    // ---------------- driver inputs ----------------
    let throttle = 0, brake = 0, steerIn = 0, handbrake = 0, nitro = false
    if (mode === 'hero-auto') {
      steerIn = inp.steer || 0
      if (!this.autoCut) {
        const err = this.targetSpeed - vf
        if (vf < this.targetSpeed + .25) throttle = clamp(.42 + err * .8, 0, 1)
        else throttle = 0
      } else brake = .55
    } else if (mode === 'target') {
      if (!this.autoCut) {
        const err = this.targetSpeed - vf
        throttle = clamp(.4 + err * .8, 0, 1)
        if (vf > this.targetSpeed + .3) throttle = 0
      } else brake = .5
    } else if (mode === 'hero-free') {
      throttle = inp.throttle || 0; brake = inp.brake || 0; steerIn = inp.steer || 0
      handbrake = inp.handbrake ? 1 : 0; nitro = !!inp.nitro && throttle > 0 && !handbrake
    } else {
      handbrake = 1
    }
    this.throttle = throttle; this.brake = brake; this.handbrake = handbrake

    // steering angle falls off with speed, input is smoothed
    const steerRate = 1 - Math.exp(-9 * dt)
    this.steer += (steerIn - this.steer) * steerRate
    const maxSteer = .46 / (1 + speedAbs * .04)
    this.steerAngle = this.steer * maxSteer

    // ---------------- longitudinal forces ----------------
    const offroad = (Math.abs(this.pos.x) > 5.7 && Math.abs(this.pos.z) > 5.7) && Math.abs(this.pos.x) < 25.4 && this.pos.z < 79.4 && this.pos.z > -25.4
    const onPad = offroad
    this.offroad = onPad
    const nitroMul = nitro ? 1.55 : 1
    const maxSpd = this.maxSpeed * nitroMul
    let accel = 0
    if (throttle > 0) {
      if (vf < -.8) accel = this.brakePower * throttle
      else {
        const ratio = clamp(vf / maxSpd, 0, 1)
        accel += def.accel * this.accelMul * nitroMul * Math.pow(1 - ratio, .62) * throttle * (onPad ? .72 : 1)
      }
    }
    if (brake > 0) {
      if (mode === 'hero-auto' || mode === 'target' || mode === 'parked') {
        // Auto-run braking must oppose motion in both directions. Otherwise a car
        // rebounding off a wall would select reverse and accelerate away backwards.
        accel -= clamp(vf / dt, -this.brakePower * brake, this.brakePower * brake)
      } else if (vf > .7) accel -= this.brakePower * brake
      else {
        // reverse gear (manual control)
        const revRatio = clamp(-vf / 13, 0, 1)
        accel -= def.accel * .55 * brake * Math.pow(1 - revRatio, .7)
      }
    }
    if (handbrake > 0) {
      if (mode !== 'parked') accel -= Math.sign(vf) * Math.min(Math.abs(vf) / dt, 7.2) * handbrake
      else accel -= Math.sign(vf) * Math.min(Math.abs(vf) / dt, 5.5)
    }
    // drag + rolling resistance
    const drag = .0017 * vf * Math.abs(vf) + (onPad ? .9 * Math.tanh(vf * 1.5) : .28 * Math.tanh(vf * 2.2))
    accel -= drag
    if (mode === 'parked' && Math.abs(vf) < .12 && throttle === 0) { vf = 0; accel = 0 }
    vf += accel * dt
    if (!nitro && vf > this.maxSpeed) vf -= Math.min(vf - this.maxSpeed, 3.0 * dt)

    // ---------------- lateral grip / yaw ----------------
    const gripBase = 7.2 + def.agility * .028
    const grip = handbrake && mode !== 'parked' ? 1.8 : (mode === 'parked' ? 9 : gripBase * (onPad ? .8 : 1))
    const latBefore = vl
    vl *= Math.exp(-grip * dt)
    this.slip = Math.abs(latBefore) + Math.abs(this.omega * .35) * (speedAbs > 3 ? 1 : 0)

    const steerGain = handbrake && mode !== 'parked' ? 1.35 : 1
    this.omegaTarget = (vf / this.wheelbase) * Math.tan(this.steerAngle) * steerGain
    if (handbrake && mode !== 'parked' && speedAbs > 4) this.omegaTarget *= 1.25
    const omegaRate = 1 - Math.exp(-(mode === 'parked' ? 4 : 8.5) * dt)
    this.omega += (this.omegaTarget - this.omega) * omegaRate
    // aero yaw damping
    this.omega *= Math.exp(-(mode === 'parked' ? .7 : .35) * dt)

    this.yaw += this.omega * dt
    fwd = this.forward(); right = this.right()
    this.vel.x = fwd.x * vf + right.x * vl
    this.vel.z = fwd.z * vf + right.z * vl
    this.pos.x += this.vel.x * dt
    this.pos.z += this.vel.z * dt

    this.forwardSpeed = vf
    this.lateralSpeed = vl
    this.accelForward = lerp(this.accelForward, (vf - this.prevVf) / Math.max(dt, 1e-4), 1 - Math.exp(-10 * dt))
    this.prevVf = vf
    this.nitroActive = nitro
    this.syncCar()
  }
}

// ---------------------------------------------------------------------------
// Collision detection + impulses
// ---------------------------------------------------------------------------

function circleCenter(v, off) {
  const f = v.forward()
  return { x: v.pos.x + f.x * off, z: v.pos.z + f.z * off }
}

function hitStatic(v, ob, now, callbacks) {
  for (let iter = 0; iter < 2; iter++) {
    for (const off of v.circles) {
      const c = circleCenter(v, off)
      let nx = 0, nz = 0, pen = 0, contact = null
      if (ob.kind === 'box') {
        const dx = c.x - ob.x, dz = c.z - ob.z
        const cos = Math.cos(ob.rot), sin = Math.sin(ob.rot)
        const lx = dx * cos - dz * sin, lz = dx * sin + dz * cos
        const qx = clamp(lx, -ob.hx, ob.hx), qz = clamp(lz, -ob.hz, ob.hz)
        let ddx = lx - qx, ddz = lz - qz
        const d = Math.hypot(ddx, ddz)
        if (d > v.circleR) continue
        let lnx, lnz
        if (d > 1e-5) { lnx = ddx / d; lnz = ddz / d; pen = v.circleR - d }
        else {
          // circle centre is inside the box: push out through nearest face
          const px = ob.hx - Math.abs(lx), pz = ob.hz - Math.abs(lz)
          if (px < pz) { lnx = Math.sign(lx) || 1; lnz = 0; pen = px + v.circleR }
          else { lnx = 0; lnz = Math.sign(lz) || 1; pen = pz + v.circleR }
        }
        nx = lnx * cos + lnz * sin; nz = -lnx * sin + lnz * cos
        const qwx = qx * cos + qz * sin + ob.x, qwz = -qx * sin + qz * cos + ob.z
        contact = { x: qwx, z: qwz }
      } else {
        const dx = c.x - ob.x, dz = c.z - ob.z
        const d = Math.hypot(dx, dz), sum = v.circleR + ob.r
        if (d >= sum) continue
        if (d > 1e-5) { nx = dx / d; nz = dz / d } else { nx = 1; nz = 0 }
        pen = sum - d
        contact = { x: ob.x + nx * ob.r, z: ob.z + nz * ob.r }
      }
      if (pen <= 0) continue
      // push the car out
      v.pos.x += nx * pen; v.pos.z += nz * pen
      v.syncCar()
      const right = v.right(), fwd = v.forward()
      const vp = { x: v.vel.x + v.omega * right.x * off, z: v.vel.z + v.omega * right.z * off }
      const vn = vp.x * nx + vp.z * nz
      let impactSpeed = 0
      if (vn < -0.05) {
        const crossN = off * (nx * right.x + nz * right.z)
        const K = v.invMass + v.invI * crossN * crossN
        const e = ob.material === 'soft' ? .05 : ob.material === 'explosive' ? .15 : .12
        const j = -(1 + e) * vn / K
        v.vel.x += nx * j * v.invMass; v.vel.z += nz * j * v.invMass
        v.omega += crossN * j * v.invI
        // friction along tangent
        const tx = -nz, tz = nx
        const vt = vp.x * tx + vp.z * tz
        const crossT = off * (tx * right.x + tz * right.z)
        const KT = v.invMass + v.invI * crossT * crossT
        const mu = ob.material === 'soft' ? .65 : ob.material === 'concrete' ? .34 : .26
        const jt = clamp(-vt / KT, -mu * j, mu * j)
        v.vel.x += tx * jt * v.invMass; v.vel.z += tz * jt * v.invMass
        v.omega += crossT * jt * v.invI
        impactSpeed = -vn
      }
      // record strongest impact per obstacle
      const key = 's' + ob.id
      const rec = hitStatic.rec || (hitStatic.rec = new Map())
      const prev = rec.get(v.id + key)
      if (impactSpeed > (prev?.speed || 0)) rec.set(v.id + key, { speed: impactSpeed, x: contact.x, z: contact.z, nx, nz, ob, off })
    }
  }
  const rec = hitStatic.rec
  if (rec) {
    const key = v.id + 's' + ob.id
    const info = rec.get(key)
    if (info && info.speed > 1.7) {
      const last = v.lastHit.get('s' + ob.id) ?? -99
      if (now - last > .22) {
        v.lastHit.set('s' + ob.id, now)
        callbacks.onStaticHit?.(v, ob, info.speed, info)
      }
    }
    // clear records for this vehicle/obstacle; others are cleared by caller below
  }
}

export function resetStaticRec() { hitStatic.rec = new Map() }

function hitCars(a, b, now, callbacks, pairs) {
  const fa = a.forward(), fb = b.forward()
  const ra = a.right(), rb = b.right()
  for (let iter = 0; iter < 2; iter++) {
    for (const oa of a.circles) for (const ob of b.circles) {
      const ca = circleCenter(a, oa), cb = circleCenter(b, ob)
      let dx = ca.x - cb.x, dz = ca.z - cb.z
      let d = Math.hypot(dx, dz)
      const sum = a.circleR + b.circleR
      if (d >= sum) continue
      if (d < 1e-5) { dx = 1; dz = 0; d = 1 }
      const nx = dx / d, nz = dz / d, pen = sum - d
      const invSum = a.invMass + b.invMass
      a.pos.x += nx * pen * (a.invMass / invSum); a.pos.z += nz * pen * (a.invMass / invSum)
      b.pos.x -= nx * pen * (b.invMass / invSum); b.pos.z -= nz * pen * (b.invMass / invSum)
      a.syncCar(); b.syncCar()
      const va = { x: a.vel.x + a.omega * ra.x * oa, z: a.vel.z + a.omega * ra.z * oa }
      const vb = { x: b.vel.x + b.omega * rb.x * ob, z: b.vel.z + b.omega * rb.z * ob }
      const rvx = va.x - vb.x, rvz = va.z - vb.z
      const vn = rvx * nx + rvz * nz
      let impactSpeed = 0
      if (vn < -0.05) {
        const crossA = oa * (nx * ra.x + nz * ra.z)
        const crossB = ob * (nx * rb.x + nz * rb.z)
        const K = a.invMass + b.invMass + a.invI * crossA * crossA + b.invI * crossB * crossB
        const j = -(1 + .22) * vn / K
        a.vel.x += nx * j * a.invMass; a.vel.z += nz * j * a.invMass; a.omega += crossA * j * a.invI
        b.vel.x -= nx * j * b.invMass; b.vel.z -= nz * j * b.invMass; b.omega -= crossB * j * b.invI
        const tx = -nz, tz = nx
        const vt = rvx * tx + rvz * tz
        const cTA = oa * (tx * ra.x + tz * ra.z), cTB = ob * (tx * rb.x + tz * rb.z)
        const KT = a.invMass + b.invMass + a.invI * cTA * cTA + b.invI * cTB * cTB
        const jt = clamp(-vt / KT, -.38 * j, .38 * j)
        a.vel.x += tx * jt * a.invMass; a.vel.z += tz * jt * a.invMass; a.omega += cTA * jt * a.invI
        b.vel.x -= tx * jt * b.invMass; b.vel.z -= tz * jt * b.invMass; b.omega -= cTB * jt * b.invI
        impactSpeed = -vn
      }
      const key = a.id + ':' + b.id
      const prev = pairs.get(key)
      const cx = cb.x + nx * b.circleR, cz = cb.z + nz * b.circleR
      if (impactSpeed > (prev?.speed || 0)) pairs.set(key, { a, b, speed: impactSpeed, x: cx, z: cz, nx, nz })
    }
  }
}

export function stepPhysics(vehicles, obstacles, dt, now, callbacks = {}) {
  // 1. integrate driving
  for (const v of vehicles) v.step(dt, now)

  // 2. static collisions (2 passes happen inside hitStatic)
  hitStatic.rec = new Map()
  for (const v of vehicles) {
    for (const ob of obstacles) {
      if (!ob.alive) continue
      hitStatic(v, ob, now, callbacks)
    }
  }
  hitStatic.rec = null

  // 3. vehicle-vehicle collisions
  const pairs = new Map()
  for (let i = 0; i < vehicles.length; i++) {
    for (let j = i + 1; j < vehicles.length; j++) {
      hitCars(vehicles[i], vehicles[j], now, callbacks, pairs)
    }
  }
  for (const info of pairs.values()) {
    if (info.speed <= 1.7) continue
    const { a, b } = info
    const key = a.id + ':' + b.id
    const last = Math.max(a.lastCarHit.get(b.id) ?? -99, b.lastCarHit.get(a.id) ?? -99)
    if (now - last < .24) continue
    a.lastCarHit.set(b.id, now); b.lastCarHit.set(a.id, now)
    callbacks.onCarHit?.(a, b, info)
  }

  // 4. keep vehicles inside a generous safety net
  for (const v of vehicles) {
    if (v.pos.z > 110 || v.pos.z < -60 || Math.abs(v.pos.x) > 60) {
      v.pos.x = clamp(v.pos.x, -24, 24); v.pos.z = clamp(v.pos.z, -24, 78)
      v.vel.x *= -.2; v.vel.z *= -.2; v.syncCar()
    }
  }
}

export function updateVehicleVisual(v, dt) {
  const def = v.def, car = v.car
  const pitch = clamp(-v.accelForward * .0055, -.032, .042)
  const roll = clamp(v.forwardSpeed * v.omega * .0085, -.055, .055)
  car.updateVisual(dt, {
    forwardSpeed: v.forwardSpeed, steerAngle: v.steerAngle, pitch, roll,
    brake: v.brake, throttle: v.throttle,
  })
}

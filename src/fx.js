import * as THREE from 'three'

const rand = (a = 1, b = 0) => b + Math.random() * (a - b)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

class PointPool {
  constructor(scene, max, additive) {
    this.max = max
    this.parts = []
    this.geo = new THREE.BufferGeometry()
    this.pos = new Float32Array(max * 3)
    this.col = new Float32Array(max * 3)
    this.size = new Float32Array(max)
    this.alpha = new Float32Array(max)
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage))
    this.geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage))
    this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage))
    this.geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage))
    this.geo.setDrawRange(0, 0)
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: { uScale: { value: 800 }, uAdd: { value: additive ? 1 : 0 } },
      vertexShader: `
        attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
        varying vec3 vColor; varying float vAlpha; uniform float uScale;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(aSize * uScale / max(0.25, -mv.z), 1.0, 640.0);
          vColor = aColor; vAlpha = aAlpha;
        }`,
      fragmentShader: `
        varying vec3 vColor; varying float vAlpha; uniform float uAdd;
        void main(){
          vec2 p = gl_PointCoord - 0.5;
          float r = length(p) * 2.0;
          if (r > 1.0) discard;
          float soft = smoothstep(1.0, 0.05, r);
          soft = soft * soft;
          if (uAdd > 0.5) gl_FragColor = vec4(vColor * vAlpha * soft, 1.0);
          else gl_FragColor = vec4(vColor, vAlpha * soft);
        }`,
    })
    this.points = new THREE.Points(this.geo, this.mat)
    this.points.frustumCulled = false
    this.points.renderOrder = additive ? 9 : 8
    scene.add(this.points)
  }

  add(p) {
    if (this.parts.length >= this.max) this.parts.shift()
    this.parts.push({
      x: p.x, y: p.y, z: p.z, vx: p.vx || 0, vy: p.vy || 0, vz: p.vz || 0,
      age: 0, life: p.life || 1, s0: p.s0 || .2, s1: p.s1 ?? (p.s0 || .2) * 2,
      c0: p.c0 || [1, 1, 1], c1: p.c1 || p.c0 || [1, 1, 1],
      a0: p.a0 ?? 1, a1: p.a1 ?? 0, drag: p.drag ?? 1.2, grav: p.grav ?? 0, wind: p.wind ?? 0,
    })
  }

  update(dt, uScale) {
    this.mat.uniforms.uScale.value = uScale
    const parts = this.parts
    let w = 0
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i]
      p.age += dt
      if (p.age >= p.life) continue
      const t = p.age / p.life
      const d = Math.exp(-p.drag * dt)
      p.vx *= d; p.vz *= d; p.vy = p.vy * d + p.grav * dt
      if (p.wind) p.vx += p.wind * dt
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt
      if (p.y < .03) { p.y = .03; p.vy = Math.abs(p.vy) * .25; p.vx *= .7; p.vz *= .7 }
      parts[w++] = p
      const k = w - 1
      this.pos[k * 3] = p.x; this.pos[k * 3 + 1] = p.y; this.pos[k * 3 + 2] = p.z
      this.size[k] = p.s0 + (p.s1 - p.s0) * t
      this.alpha[k] = p.a0 + (p.a1 - p.a0) * t
      this.col[k * 3] = p.c0[0] + (p.c1[0] - p.c0[0]) * t
      this.col[k * 3 + 1] = p.c0[1] + (p.c1[1] - p.c0[1]) * t
      this.col[k * 3 + 2] = p.c0[2] + (p.c1[2] - p.c0[2]) * t
    }
    parts.length = w
    this.geo.setDrawRange(0, w)
    this.geo.attributes.position.needsUpdate = true
    this.geo.attributes.aColor.needsUpdate = true
    this.geo.attributes.aSize.needsUpdate = true
    this.geo.attributes.aAlpha.needsUpdate = true
    // keep buffers bounded to used part (needed attrs update whole buffer anyway)
  }
}

export class FX {
  constructor(scene) {
    this.scene = scene
    this.smokePool = new PointPool(scene, 1100, false)
    this.glowPool = new PointPool(scene, 1100, true)
    this.debris = []
    this.burning = []
    this.engineFx = new Map()
    this.shards = []
    this.flashes = []
    for (let i = 0; i < 4; i++) {
      const l = new THREE.PointLight(0xff8a3a, 0, 34, 2); l.position.set(0, -100, 0); scene.add(l); this.flashes.push({ light: l, t: 0, life: 1, max: 0 })
    }
    this.flashIdx = 0
    this._initSkid()
    this._initShards()
  }

  _initSkid() {
    const geo = new THREE.PlaneGeometry(.24, .72)
    const mat = new THREE.MeshBasicMaterial({ color: 0x050506, transparent: true, opacity: .58, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
    this.skid = new THREE.InstancedMesh(geo, mat, 320)
    this.skid.frustumCulled = false
    this.skid.renderOrder = 2
    const d = new THREE.Object3D(); d.scale.setScalar(0); d.updateMatrix()
    for (let i = 0; i < 320; i++) this.skid.setMatrixAt(i, d.matrix)
    this.scene.add(this.skid)
    this.skidIdx = 0
    this._dummy = new THREE.Object3D()
    this._flatQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0))
    this._yAxis = new THREE.Vector3(0, 1, 0)
  }

  _initShards() {
    // A small pool of physical glass shards (instanced, refilled on shatter events).
    const geo = new THREE.TetrahedronGeometry(.07, 0)
    const mat = new THREE.MeshPhysicalMaterial({ color: 0xa9d3ea, roughness: .08, metalness: .3, transparent: true, opacity: .75, envMapIntensity: 2.0, flatShading: true })
    this.shardMesh = new THREE.InstancedMesh(geo, mat, 160)
    this.shardMesh.frustumCulled = false
    this.shardMesh.count = 160
    const d = new THREE.Object3D(); d.scale.setScalar(0); d.updateMatrix()
    for (let i = 0; i < 160; i++) this.shardMesh.setMatrixAt(i, d.matrix)
    this.scene.add(this.shardMesh)
    this.shardIdx = 0
    for (let i = 0; i < 160; i++) this.shards.push({ active: false })
  }

  setViewport(heightPx, fovDeg) {
    this.uScale = heightPx * .5 / Math.tan(fovDeg * Math.PI / 360)
  }

  addSkid(x, z, yaw, widthScale = 1) {
    const d = this._dummy
    d.position.set(x, .042, z)
    d.quaternion.setFromAxisAngle(this._yAxis, yaw).multiply(this._flatQ)
    d.scale.set(widthScale, 1, 1)
    d.updateMatrix()
    this.skid.setMatrixAt(this.skidIdx, d.matrix)
    this.skidIdx = (this.skidIdx + 1) % 320
    this.skid.instanceMatrix.needsUpdate = true
  }

  skidPair(v) {
    const f = v.forward(), r = v.right(), def = v.def
    const zc = def.wheels.rearZ, xw = def.wheels.trackX
    for (const s of [-1, 1]) {
      const x = v.pos.x + f.x * zc + r.x * s * xw
      const z = v.pos.z + f.z * zc + r.z * s * xw
      this.addSkid(x, z, v.yaw)
    }
  }

  smokeBurst(pos, vel, count = 1, opts = {}) {
    for (let i = 0; i < count; i++) {
      const g = rand(1, -1)
      this.smokePool.add({
        x: pos.x + rand(.3, -.3), y: pos.y + rand(.15, 0), z: pos.z + rand(.3, -.3),
        vx: (vel?.x || 0) * .35 + rand(1.1, -.6), vy: rand(.9, .15) + (opts.rise || 0), vz: (vel?.z || 0) * .35 + rand(1.1, -.6),
        life: rand(opts.life || 1.9, (opts.life || 1.9) * .55),
        s0: rand(opts.s0 || .5, (opts.s0 || .5) * .5), s1: rand(opts.s1 || 2.6, (opts.s1 || 2.6) * .6),
        c0: opts.c0 || [.52, .54, .57], c1: opts.c1 || [.22, .23, .26],
        a0: opts.a0 ?? .55, a1: 0, drag: opts.drag ?? 1.0, grav: opts.grav ?? .35, wind: opts.wind ?? .15,
      })
    }
  }

  sparkBurst(pos, normal, count = 14, speed = 7) {
    for (let i = 0; i < count; i++) {
      const nx = normal?.x || 0, ny = normal?.y || 0, nz = normal?.z || 0
      const s = rand(speed * 1.3, speed * .25)
      this.glowPool.add({
        x: pos.x + rand(.18, -.18), y: pos.y + rand(.2, -.1), z: pos.z + rand(.18, -.18),
        vx: nx * s * .7 + rand(s * .65, -s * .65), vy: rand(s * .85, .2) + ny * s * .4, vz: nz * s * .7 + rand(s * .65, -s * .65),
        life: rand(.7, .22), s0: rand(.12, .045), s1: rand(.03, .01),
        c0: [3.2, 1.7, .55], c1: [1.4, .25, .04], a0: 1, a1: 0, drag: .8, grav: -13,
      })
    }
  }

  flame(pos, vel, size = 1, life = .55) {
    this.glowPool.add({
      x: pos.x + rand(.22, -.22), y: pos.y + rand(.1, -.05), z: pos.z + rand(.22, -.22),
      vx: (vel?.x || 0) * .35 + rand(.7, -.7), vy: rand(2.6, .9) * size, vz: (vel?.z || 0) * .35 + rand(.7, -.7),
      life: rand(life, life * .45), s0: rand(.85, .42) * size, s1: rand(.2, .05) * size,
      c0: [3.4, 1.25, .22], c1: [1.5, .16, .02], a0: .95, a1: 0, drag: 1.1, grav: 1.8,
    })
  }

  dust(pos, vel, count = 2, color = [.56, .48, .39]) {
    for (let i = 0; i < count; i++) {
      this.smokePool.add({
        x: pos.x + rand(.35, -.35), y: .12, z: pos.z + rand(.35, -.35),
        vx: (vel?.x || 0) * .15 + rand(.7, -.7), vy: rand(.8, .2), vz: (vel?.z || 0) * .15 + rand(.7, -.7),
        life: rand(1.4, .6), s0: rand(.45, .25), s1: rand(2.1, 1.1),
        c0: color, c1: [color[0] * .7, color[1] * .7, color[2] * .7], a0: .36, a1: 0, drag: 1.4, grav: .1, wind: .3,
      })
    }
  }

  glassBurst(pos, normal, baseVel) {
    const n = normal || { x: 0, y: 1, z: 0 }
    // glinting fine particles
    for (let i = 0; i < 34; i++) {
      this.glowPool.add({
        x: pos.x + rand(.4, -.4), y: pos.y + rand(.25, -.25), z: pos.z + rand(.4, -.4),
        vx: (baseVel?.x || 0) * .55 + n.x * rand(4.5, .5) + rand(3, -3),
        vy: rand(4.2, .6), vz: (baseVel?.z || 0) * .55 + n.z * rand(4.5, .5) + rand(3, -3),
        life: rand(1.2, .45), s0: rand(.13, .05), s1: rand(.04, .015),
        c0: [1.5, 2.0, 2.35], c1: [.7, .95, 1.1], a0: .95, a1: 0, drag: .5, grav: -11,
      })
    }
    // larger physical shards
    for (let i = 0; i < 22; i++) {
      const s = this.shards[this.shardIdx]
      const idx = this.shardIdx
      this.shardIdx = (this.shardIdx + 1) % 160
      s.active = true; s.age = 0; s.life = rand(3.2, 1.6)
      s.x = pos.x + rand(.35, -.35); s.y = pos.y + rand(.25, -.15); s.z = pos.z + rand(.35, -.35)
      s.vx = (baseVel?.x || 0) * .5 + n.x * rand(4, .3) + rand(3.4, -3.4)
      s.vy = rand(4.4, .5); s.vz = (baseVel?.z || 0) * .5 + n.z * rand(4, .3) + rand(3.4, -3.4)
      s.rx = rand(9, -9); s.ry = rand(9, -9); s.rz = rand(9, -9)
      s.scale = rand(1.35, .4)
      s.q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rand(6), rand(6), rand(6)))
    }
  }

  explosion(pos, scale = 1) {
    for (let i = 0; i < 46; i++) this.flame({ x: pos.x, y: pos.y + rand(.5, 0), z: pos.z }, { x: 0, z: 0 }, rand(2.2, 1.0) * scale, rand(.95, .4))
    this.sparkBurst({ x: pos.x, y: pos.y + .5, z: pos.z }, { x: 0, y: 1, z: 0 }, 64, 15 * scale)
    this.smokeBurst({ x: pos.x, y: pos.y + .6, z: pos.z }, { x: 0, z: 0 }, 28, { s0: 1.2, s1: 6.5, life: 3.8, c0: [.14, .13, .13], c1: [.05, .05, .06], a0: .72, rise: 1.2 })
    this.fireFlash({ x: pos.x, y: pos.y + 1.5, z: pos.z }, 620 * scale, 16.0)
    this.burning.push({ x: pos.x, z: pos.z, age: 0, life: 5.5, scale })
  }

  fireFlash(pos, intensity, dist = 26) {
    const f = this.flashes[this.flashIdx]; this.flashIdx = (this.flashIdx + 1) % this.flashes.length
    f.light.position.set(pos.x, pos.y, pos.z); f.light.intensity = intensity; f.light.distance = dist
    f.t = 0; f.life = .55; f.max = intensity
  }

  spawnDebris(p, def) {
    const floor = p.kind === 'wheel' ? def.wheels.radius * .93 : p.kind === 'bumper' ? .11 : p.kind === 'spoiler' ? .05 : .07
    const obj = p.object
    obj.traverse?.(o => { if (o.isMesh) { o.castShadow = true } })
    this.debris.push({ obj, kind: p.kind, vx: p.vx, vy: p.vy, vz: p.vz, avx: p.avx, avy: p.avy, avz: p.avz, floor, age: 0, bounces: 0, settled: false })
  }

  _engineFx(v) {
    let fx = this.engineFx.get(v.id)
    if (!fx) {
      const light = new THREE.PointLight(0xff7a28, 0, 10, 2)
      const zc = v.def.hood[1] - (v.def.hood[1] - v.def.hood[0]) * .42
      light.position.set(0, v.car.loft.topAt(zc) + .35, zc)
      v.car.group.add(light)
      fx = { light, smokeAcc: 0, fireAcc: 0 }
      this.engineFx.set(v.id, fx)
    }
    return fx
  }

  _updateEngine(v, dt, time) {
    const z = v.car.zones
    const dmg = Math.max(z.front, z.rear * .6, (z.left + z.right) * .4)
    const fx = this._engineFx(v)
    const active = v.car.zones.front > 52 || (v.car.zones.left + v.car.zones.right) > 92
    if (!active) { fx.light.intensity = 0; return }
    const zc = v.def.hood[1] - (v.def.hood[1] - v.def.hood[0]) * .42
    const p = v.car.group.localToWorld(new THREE.Vector3(rand(.25, -.25), v.car.loft.topAt(zc) + .08, zc))
    const sev = clamp((dmg - 48) / 52, 0, 1)
    fx.smokeAcc += dt * (4 + sev * 26)
    while (fx.smokeAcc >= 1) {
      fx.smokeAcc -= 1
      const deep = v.car.zones.front > 78
      this.smokePool.add({
        x: p.x + rand(.35, -.35), y: p.y + rand(.1, -.05), z: p.z + rand(.35, -.35),
        vx: v.vel.x * .22 + rand(.55, -.45), vy: rand(1.5, .55) + sev, vz: v.vel.z * .22 + rand(.55, -.45),
        life: rand(2.6, 1.2), s0: rand(.42, .22), s1: rand(2.8, 1.5) + sev,
        c0: deep ? [.16, .15, .15] : [.72, .74, .77], c1: deep ? [.08, .08, .09] : [.38, .4, .43],
        a0: clamp(.36 + sev * .3, 0, .65), a1: 0, drag: 1.0, grav: .45, wind: .25,
      })
    }
    if (v.car.zones.front > 82) {
      const flick = 12 + Math.sin(time * 31 + v.id) * 5 + Math.sin(time * 17.3) * 4
      fx.light.intensity = flick
      fx.fireAcc += dt * (6 + sev * 16)
      while (fx.fireAcc >= 1) {
        fx.fireAcc -= 1
        this.flame({ x: p.x, y: p.y + .05, z: p.z }, v.vel, rand(.75, .4), rand(.55, .3))
      }
    } else fx.light.intensity = 0
  }

  updateVehicle(v, dt) {
    const speed = Math.abs(v.forwardSpeed)
    const slipping = v.slip > 2.6 && speed > 3.5
    const hb = v.handbrake > 0 && v.mode !== 'parked' && speed > 3.5
    const def = v.def, f = v.forward(), r = v.right()
    if (slipping || hb) {
      v._skidAcc = (v._skidAcc || 0) + speed * dt
      if (v._skidAcc > .34 && !v.offroad) { v._skidAcc = 0; this.skidPair(v) }
      v._tireSmoke = (v._tireSmoke || 0) + dt * (8 + Math.min(24, v.slip * 4))
      while (v._tireSmoke > 1) {
        v._tireSmoke -= 1
        const s = Math.random() > .5 ? 1 : -1
        const x = v.pos.x + f.x * def.wheels.rearZ + r.x * s * def.wheels.trackX
        const z = v.pos.z + f.z * def.wheels.rearZ + r.z * s * def.wheels.trackX
        this.smokeBurst({ x, y: .12, z }, v.vel, 1, { s0: .45, s1: 2.3, life: 1.5, a0: .3, c0: [.68, .68, .7], c1: [.45, .46, .48], rise: .2 })
      }
    }
    if (v.offroad && speed > 5) {
      v._dustAcc = (v._dustAcc || 0) + dt * (4 + speed * .5)
      while (v._dustAcc > 1) {
        v._dustAcc -= 1
        const x = v.pos.x + f.x * def.wheels.rearZ + rand(.5, -.5)
        const z = v.pos.z + f.z * def.wheels.rearZ + rand(.5, -.5)
        this.dust({ x, y: .05, z }, v.vel, 1)
      }
    }
  }

  update(dt, time, vehicles) {
    for (const v of vehicles) {
      this.updateVehicle(v, dt)
      this._updateEngine(v, dt, time)
    }
    this.smokePool.update(dt, this.uScale || 800)
    this.glowPool.update(dt, this.uScale || 800)

    // burning barrel patches
    for (let i = this.burning.length - 1; i >= 0; i--) {
      const b = this.burning[i]; b.age += dt
      if (b.age > b.life) { this.burning.splice(i, 1); continue }
      const inten = 1 - b.age / b.life
      b._fa = (b._fa || 0) + dt * 22 * inten * b.scale
      while (b._fa > 1) { b._fa -= 1; this.flame({ x: b.x + rand(.25, -.25), y: .15, z: b.z + rand(.25, -.25) }, { x: 0, z: 0 }, rand(1.3, .5) * b.scale, rand(.8, .35)) }
      b._sa = (b._sa || 0) + dt * 9 * inten * b.scale
      while (b._sa > 1) {
        b._sa -= 1
        this.smokePool.add({ x: b.x + rand(.4, -.4), y: .7, z: b.z + rand(.4, -.4), vx: rand(.6, -.4), vy: rand(2.2, 1), vz: rand(.6, -.4), life: rand(4, 2.2), s0: .6, s1: 5.5, c0: [.16, .14, .14], c1: [.07, .07, .08], a0: .55, a1: 0, drag: .8, grav: .55, wind: .3 })
      }
    }

    // debris rigid-ish motion
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i]; d.age += dt
      if (d.age > 40) { this.scene.remove(d.obj); this.debris.splice(i, 1); continue }
      if (d.settled) continue
      d.vy -= 19 * dt
      d.obj.position.x += d.vx * dt; d.obj.position.y += d.vy * dt; d.obj.position.z += d.vz * dt
      d.obj.rotateX(d.avx * dt); d.obj.rotateY(d.avy * dt); d.obj.rotateZ(d.avz * dt)
      if (d.obj.position.y < d.floor) {
        d.obj.position.y = d.floor
        if (d.vy < -1.2) {
          d.vy = -d.vy * .3; d.vx *= .62; d.vz *= .62; d.avx *= .55; d.avy *= .6; d.avz *= .55; d.bounces++
          if (d.kind === 'bumper' || d.kind === 'wheel') this.sparkBurst({ x: d.obj.position.x, y: .1, z: d.obj.position.z }, { x: 0, y: 1, z: 0 }, 5, 3)
        } else {
          d.vy = 0; d.vx *= Math.exp(-7 * dt); d.vz *= Math.exp(-7 * dt); d.avx *= .2; d.avy *= .2; d.avz *= .2
          if (Math.abs(d.vx) + Math.abs(d.vz) < .25) { d.settled = true; d.vx = d.vz = 0; d.avx = d.avy = d.avz = 0 }
        }
      }
      if (d.obj.position.y < -4) { this.scene.remove(d.obj); this.debris.splice(i, 1) }
    }

    // glass shard instances
    const dummy = this._dummy
    let anyShard = false
    for (let i = 0; i < 160; i++) {
      const s = this.shards[i]
      if (!s.active) continue
      s.age += dt
      if (s.age >= s.life) { s.active = false; dummy.position.set(0, -50, 0); dummy.scale.setScalar(0); dummy.quaternion.identity(); dummy.updateMatrix(); this.shardMesh.setMatrixAt(i, dummy.matrix); anyShard = true; continue }
      s.vy -= 15 * dt
      s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt
      if (s.y < .04) { s.y = .04; if (s.vy < -1) { s.vy = -s.vy * .28; s.vx *= .6; s.vz *= .6; s.rx *= .5; s.ry *= .5; s.rz *= .5 } else { s.vx *= .8; s.vz *= .8; s.vy = 0 } }
      s.q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(s.rx * dt, s.ry * dt, s.rz * dt)))
      dummy.position.set(s.x, s.y, s.z); dummy.quaternion.copy(s.q); dummy.scale.setScalar(s.scale); dummy.updateMatrix()
      this.shardMesh.setMatrixAt(i, dummy.matrix); anyShard = true
    }
    if (anyShard) this.shardMesh.instanceMatrix.needsUpdate = true

    // flash lights
    for (const f of this.flashes) {
      if (f.light.intensity > 0) {
        f.t += dt
        const k = clamp(1 - f.t / f.life, 0, 1)
        f.light.intensity = f.max * k * k
        if (k <= 0) f.light.intensity = 0
      }
    }
  }

  reset() {
    this.smokePool.parts.length = 0; this.glowPool.parts.length = 0
    for (const d of this.debris) this.scene.remove(d.obj)
    this.debris = []
    this.burning = []
    for (const fx of this.engineFx.values()) fx.light.parent?.remove(fx.light)
    this.engineFx.clear()
    for (const s of this.shards) s.active = false
    const d = this._dummy; d.position.set(0, -60, 0); d.scale.setScalar(0); d.quaternion.identity(); d.updateMatrix()
    for (let i = 0; i < 160; i++) this.shardMesh.setMatrixAt(i, d.matrix)
    this.shardMesh.instanceMatrix.needsUpdate = true
    for (let i = 0; i < 320; i++) this.skid.setMatrixAt(i, d.matrix)
    this.skid.instanceMatrix.needsUpdate = true
    this.skidIdx = 0; this.shardIdx = 0
    for (const f of this.flashes) { f.light.intensity = 0; f.t = f.life }
  }
}

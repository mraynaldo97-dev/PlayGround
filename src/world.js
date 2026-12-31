import * as THREE from 'three'
import {
  makeAsphaltTexture, makeConcreteTexture, makeHazardTexture, makeSignTexture,
  makeWindowGridTexture, canvasTexture,
} from './textures.js'

const TAU = Math.PI * 2

export function makeJerseyBarrierGeometry(length = 3, height = 1.05) {
  const s = new THREE.Shape()
  s.moveTo(-.46, 0); s.lineTo(.46, 0); s.lineTo(.26, .26); s.lineTo(.15, .46)
  s.lineTo(.105, height); s.lineTo(-.105, height); s.lineTo(-.15, .46); s.lineTo(-.26, .26); s.closePath()
  const geo = new THREE.ExtrudeGeometry(s, { depth: length, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 2, steps: 1 })
  geo.translate(0, 0, -length / 2)
  // Shape lies in XY (x=depth, y=height), extruded along Z. Rotate so extrusion runs along X.
  geo.rotateY(Math.PI / 2)
  geo.computeVertexNormals()
  return geo
}

function makeFloorDecal() {
  return canvasTexture(1024, 1024, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    const cx = w / 2, cy = h / 2
    ctx.strokeStyle = 'rgba(230,230,225,0.55)'; ctx.lineWidth = 4
    for (const r of [430, 360, 205]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke() }
    ctx.strokeStyle = 'rgba(255,90,31,0.9)'; ctx.lineWidth = 10
    for (let i = 0; i < 6; i++) {
      const a0 = i * TAU / 6 + .09, a1 = a0 + TAU / 6 - .18
      ctx.beginPath(); ctx.arc(cx, cy, 472, a0, a1); ctx.stroke()
    }
    ctx.strokeStyle = 'rgba(235,235,230,0.45)'; ctx.lineWidth = 3
    for (let i = 0; i < 48; i++) {
      const a = i * TAU / 48, r1 = i % 4 === 0 ? 405 : 420
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 405, cy + Math.sin(a) * 405); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.stroke()
    }
    // crosshair lines
    ctx.setLineDash([10, 16]); ctx.strokeStyle = 'rgba(235,235,230,0.28)'; ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(cx, cy - 500); ctx.lineTo(cx, cy + 500); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(cx - 500, cy); ctx.lineTo(cx + 500, cy); ctx.stroke()
    ctx.setLineDash([])
    ctx.font = '800 40px "Barlow Condensed", "Arial Narrow", sans-serif'
    ctx.fillStyle = 'rgba(255,110,45,0.95)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText('IMPACT ZONE 04', cx, cy + 288)
    ctx.font = '700 22px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(235,235,232,0.65)'
    ctx.fillText('CRASH LAB // KEEP CLEAR', cx, cy - 288)
  })
}

function makeGrilleTex() {
  return canvasTexture(128, 64, (ctx, w, h) => {
    ctx.fillStyle = '#060709'; ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#ff5a1f'
    for (let y = 0; y < h; y += 8) for (let x = (y / 8) % 2 ? 4 : 0; x < w; x += 8) ctx.fillRect(x + 2, y + 2, 4, 3)
  }, { repeat: [3, 1] })
}

export function createEnvironment(scene, renderer) {
  const env = { group: new THREE.Group(), obstaclesForBounds: [] }
  env.group.name = 'environment'
  scene.add(env.group)
  const G = env.group

  // ---------------- Atmosphere ----------------
  scene.fog = new THREE.FogExp2(0x221f2c, .0062)
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vDir; uniform float uTime;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p=p*2.03+vec2(17.3,9.1); a*=0.5; } return v; }
      void main(){
        vec3 d = normalize(vDir); float h = d.y;
        vec3 zen = vec3(0.016,0.028,0.085);
        vec3 mid = vec3(0.17,0.09,0.20);
        vec3 hor = vec3(0.92,0.34,0.15);
        vec3 col = mix(hor, mid, smoothstep(-0.02, 0.22, h));
        col = mix(col, zen, smoothstep(0.12, 0.68, h));
        vec3 sd = normalize(vec3(-0.62, 0.025, -0.78));
        float s = max(dot(d, sd), 0.0);
        vec3 sunCol = vec3(1.0, 0.55, 0.24);
        col += sunCol * (pow(s, 260.0)*4.5 + pow(s, 22.0)*0.7 + pow(s, 4.0)*0.16);
        vec2 uv = d.xz / (abs(d.y) + 0.22);
        float n = fbm(uv * 1.35 + vec2(2.1 + uTime*0.004, 0.7));
        float n2 = fbm(uv * 3.1 + vec2(-1.2, 4.4));
        float cloud = smoothstep(0.46, 0.72, n * 0.72 + n2 * 0.28) * smoothstep(0.0, 0.28, h) * (1.0 - smoothstep(0.55, 0.9, h));
        vec3 cloudCol = mix(vec3(0.12,0.10,0.19), vec3(0.98,0.50,0.32), exp(-h*4.2));
        col = mix(col, cloudCol, cloud * 0.62);
        col += hor * 0.18 * exp(-abs(h) * 11.0);
        gl_FragColor = vec4(col, 1.0);
      }`,
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), skyMat)
  sky.frustumCulled = false
  G.add(sky); env.skyMat = skyMat

  // ---------------- Lighting ----------------
  env.hemi = new THREE.HemisphereLight(0x93a6d8, 0x3e2a24, 1.05)
  scene.add(env.hemi)
  env.key = new THREE.DirectionalLight(0xffd2a4, 2.9)
  env.key.position.set(-16, 24, 24)
  env.key.target.position.set(0, 0, 2)
  env.key.castShadow = true
  const shadowSize = 2048
  env.key.shadow.mapSize.set(shadowSize, shadowSize)
  env.key.shadow.camera.left = -26; env.key.shadow.camera.right = 26
  env.key.shadow.camera.top = 30; env.key.shadow.camera.bottom = -24
  env.key.shadow.camera.near = 2; env.key.shadow.camera.far = 80
  env.key.shadow.bias = -.0004; env.key.shadow.normalBias = .035
  scene.add(env.key); scene.add(env.key.target)
  env.rim = new THREE.DirectionalLight(0x6f8cff, 1.05)
  env.rim.position.set(18, 11, -22)
  scene.add(env.rim)

  env.arenaLights = []
  for (const [x, y, z, inten, color] of [[-11, 9.5, -4, 150, 0xffb27a], [11, 9.5, 20, 150, 0xffbf8a], [-10, 9.5, 36, 110, 0xffb27a], [10, 9.5, -12, 110, 0xffb27a]]) {
    const l = new THREE.PointLight(color, inten, 46, 2)
    l.position.set(x, y, z); G.add(l); env.arenaLights.push(l)
  }

  // ---------------- Ground ----------------
  const asphaltBase = makeAsphaltTexture(11); asphaltBase.repeat.set(34, 34)
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(340, 340), new THREE.MeshStandardMaterial({ map: asphaltBase, color: 0x8f929b, roughness: .62, metalness: .32, envMapIntensity: .35 }))
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.position.y = 0
  G.add(ground)

  const asphaltRoad = makeAsphaltTexture(5); asphaltRoad.repeat.set(2.6, 24)
  const roadMat = new THREE.MeshStandardMaterial({ map: asphaltRoad, color: 0xd4d4d8, roughness: .5, metalness: .36, envMapIntensity: .55 })
  const road = new THREE.Mesh(new THREE.PlaneGeometry(11.2, 100), roadMat)
  road.rotation.x = -Math.PI / 2; road.position.set(0, .02, 27); road.receiveShadow = true
  G.add(road)
  const asphaltCross = makeAsphaltTexture(9); asphaltCross.repeat.set(11, 2.6)
  const cross = new THREE.Mesh(new THREE.PlaneGeometry(52, 11.2), new THREE.MeshStandardMaterial({ map: asphaltCross, color: 0xd0d0d4, roughness: .5, metalness: .36, envMapIntensity: .55 }))
  cross.rotation.x = -Math.PI / 2; cross.position.set(0, .024, 0); cross.receiveShadow = true
  G.add(cross)

  // Lane markings
  const paintWhite = new THREE.MeshStandardMaterial({ color: 0xd8d8d2, roughness: .62, metalness: .05 })
  const paintOrange = new THREE.MeshStandardMaterial({ color: 0xff8c1a, roughness: .6, metalness: .05, emissive: 0xff6a10, emissiveIntensity: .08 })
  const addLine = (w, l, x, z, mat = paintWhite, y = .032) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), mat)
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; G.add(m); return m
  }
  // road edge lines (gaps at the cross street)
  for (const x of [-4.95, 4.95]) {
    addLine(.16, 66, x, 40.5); addLine(.16, 18, x, -15)
  }
  for (let z = 8; z < 74; z += 7) addLine(.13, 3.0, 0, z)
  for (let z = -21; z < -6; z += 7) addLine(.13, 3.0, 0, z)
  // cross-street lines
  for (const z of [-4.95, 4.95]) { addLine(18.5, .16, -15.8, z); addLine(18.5, .16, 15.8, z) }
  for (let x = -23; x < -6.2; x += 7) { const m = addLine(.13, 3.0, x, 0); m.rotation.z = Math.PI / 2 }
  for (let x = 8; x < 24; x += 7) { const m = addLine(.13, 3.0, x, 0); m.rotation.z = Math.PI / 2 }
  // measurement gates painted on the crash lane
  for (const z of [14, 28, 42]) { addLine(9.8, .22, 0, z, paintOrange, .034) }
  for (const z of [14, 28, 42]) { addLine(1.0, .5, -4.3, z + .7, paintWhite, .034); addLine(1.0, .5, 4.3, z + .7, paintWhite, .034) }
  // big directional arrow before the barrier
  for (const side of [-1, 1]) {
    const a = addLine(.34, 3.6, side * .55, 34, paintOrange, .034); a.rotation.z = side * .42
  }
  addLine(.34, 2.2, 0, 31.5, paintOrange, .034)

  // Floor decal (test bay ring) at the impact zone / showroom
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(13, 13), new THREE.MeshBasicMaterial({ map: makeFloorDecal(), transparent: true, depthWrite: false, toneMapped: false, opacity: .85 }))
  decal.rotation.x = -Math.PI / 2; decal.position.set(0, .036, 0); decal.renderOrder = 1
  G.add(decal)

  // ---------------- Arena walls ----------------
  const concTex = makeConcreteTexture(4); concTex.repeat.set(10, 1.1)
  const wallMat = new THREE.MeshStandardMaterial({ map: concTex, color: 0x8f9299, roughness: .82, metalness: .04 })
  const wallH = 3.1
  const mkWall = (w, d, x, z, repX = 1) => {
    const mat = wallMat.clone(); const tex = concTex.clone(); tex.needsUpdate = true; tex.repeat.set(repX, 1.1); mat.map = tex
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), mat)
    m.position.set(x, wallH / 2, z); m.castShadow = true; m.receiveShadow = true; G.add(m); return m
  }
  mkWall(.7, 106, -26, 27, 11)
  mkWall(.7, 106, 26, 27, 11)
  mkWall(52.7, .7, 0, -26, 11)
  mkWall(52.7, .7, 0, 80, 11)
  // wall cap stripe & hazard band
  const hazardTexWide = makeHazardTexture('#ff9a1f', '#15171b'); hazardTexWide.repeat.set(22, 1)
  const hazardMat = new THREE.MeshStandardMaterial({ map: hazardTexWide, roughness: .6, metalness: .1 })
  for (const side of [-1, 1]) {
    const band = new THREE.Mesh(new THREE.PlaneGeometry(104, .28), hazardMat)
    band.position.set(side * 25.60, 2.72, 27); band.rotation.y = side * -Math.PI / 2; G.add(band)
  }
  const capMat = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: .5, metalness: .5 })
  for (const side of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(.85, .12, 106.2), capMat); cap.position.set(side * 26, wallH + .06, 27); G.add(cap)
  }
  // Wall stencil signs
  const wallSign = makeSignTexture({
    width: 1024, height: 256, bg: '#12151b', accent: '#ff5a1f', border: null,
    lines: [
      { text: 'CRASH LAB', size: 150, y: 108, color: '#f0ede6', italic: true },
      { text: 'IMPACT RESEARCH FACILITY  //  BAY 04', size: 38, y: 212, color: '#ff7a36', font: '"JetBrains Mono", monospace', weight: 700 },
    ],
  })
  const signMat = new THREE.MeshStandardMaterial({ map: wallSign, roughness: .55, metalness: .2, emissive: 0xffffff, emissiveMap: wallSign, emissiveIntensity: .18 })
  for (const side of [-1, 1]) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 3.6), signMat)
    s.position.set(side * 25.60, 1.65, 24); s.rotation.y = side * -Math.PI / 2
    G.add(s)
  }
  const backSign = makeSignTexture({
    width: 1024, height: 300, bg: '#13161c', accent: '#ff5a1f', border: '#ff9a1f',
    lines: [
      { text: 'DANGER', size: 72, y: 60, color: '#ffb21a' },
      { text: 'TEST IN PROGRESS', size: 118, y: 160, color: '#f2efe8' },
      { text: 'HIGH SPEED IMPACT AREA  //  AUTHORISED PERSONNEL ONLY', size: 30, y: 262, color: '#9aa0a8', font: '"JetBrains Mono", monospace', weight: 700 },
    ],
  })
  const bs = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 2.8), new THREE.MeshStandardMaterial({ map: backSign, roughness: .6, metalness: .15, emissive: 0xffffff, emissiveMap: backSign, emissiveIntensity: .15 }))
  bs.position.set(0, 1.6, -25.62); G.add(bs)

  // ---------------- Gantry ----------------
  const gantry = new THREE.Group(); gantry.position.set(0, 0, -9.5)
  const steel = new THREE.MeshStandardMaterial({ color: 0x1e222a, roughness: .42, metalness: .78 })
  for (const side of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(.42, 7.2, .42), steel); col.position.set(side * 7.2, 3.6, 0); col.castShadow = true; gantry.add(col)
    const foot = new THREE.Mesh(new THREE.BoxGeometry(1.0, .35, 1.0), steel); foot.position.set(side * 7.2, .18, 0); gantry.add(foot)
    for (let k = 0; k < 4; k++) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(.1, 1.8, .1), steel)
      brace.position.set(side * 7.2, .7 + k * .45, 0); brace.rotation.z = side * (k % 2 ? .6 : -.6); gantry.add(brace)
    }
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(15.2, .42, .42), steel); beam.position.set(0, 7.05, 0); gantry.add(beam)
  const beam2 = new THREE.Mesh(new THREE.BoxGeometry(15.2, .16, .3), steel); beam2.position.set(0, 6.1, 0); gantry.add(beam2)
  const gantrySignTex = makeSignTexture({
    width: 1024, height: 220, bg: '#0c0f15', accent: '#ff5a1f', border: '#ff8a2a', pattern: 'hazard',
    lines: [
      { text: 'CRASH LAB', size: 150, y: 108, color: '#f3f0e9', italic: true },
      { text: '04', size: 200, y: 102, dx: 380, color: '#ff5a1f' },
    ],
  })
  const gSign = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 2.05), new THREE.MeshStandardMaterial({ map: gantrySignTex, roughness: .45, metalness: .25, emissive: 0xffffff, emissiveMap: gantrySignTex, emissiveIntensity: .55 }))
  gSign.position.set(0, 5.55, .24); gantry.add(gSign)
  // lamps on gantry
  const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff2da, emissive: 0xffd7a0, emissiveIntensity: 4.5 })
  for (const x of [-4.7, 0, 4.7]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(.55, .16, .22), lampMat); lamp.position.set(x, 6.65, .38); gantry.add(lamp)
    const glow = new THREE.PointLight(0xffc58a, 25, 14, 2); glow.position.set(x, 6.4, 1.0); gantry.add(glow)
  }
  G.add(gantry); env.gantry = gantry

  // ---------------- Floodlight masts ----------------
  const mastPositions = [[-14, -15], [14, -15], [-14, 16], [14, 34], [-14, 56], [14, 66], [-15, 78], [15, 78]]
  const lampPanelMat = new THREE.MeshStandardMaterial({ color: 0xfff4e2, emissive: 0xffe0b8, emissiveIntensity: 4.2 })
  const mastMat = new THREE.MeshStandardMaterial({ color: 0x181b21, roughness: .5, metalness: .7 })
  for (const [x, z] of mastPositions) {
    const g = new THREE.Group(); g.position.set(x, 0, z)
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.1, .15, 11.5, 8), mastMat); pole.position.y = 5.75; pole.castShadow = true; g.add(pole)
    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.3, .14, .16), mastMat); bar.position.y = 11.3; g.add(bar)
    const dir = Math.atan2(-x, -z) * .0 // face infield
    g.rotation.y = Math.atan2(-x, 10 - z) * .35
    for (const lx of [-.78, 0, .78]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(.62, .46, .22), mastMat); panel.position.set(lx, 11.62, .08); panel.rotation.x = .5; g.add(panel)
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(.52, .36, .04), lampPanelMat); lamp.position.set(lx, 11.62, .21); lamp.rotation.x = .5; g.add(lamp)
    }
    G.add(g)
  }

  // ---------------- Decor props ----------------
  const tireGeo = new THREE.TorusGeometry(.52, .21, 10, 22)
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0b0c0e, roughness: .9, metalness: .02 })
  const tireStack = (x, z, count = 4, y0 = 0) => {
    const g = new THREE.Group(); g.position.set(x, y0, z)
    for (let k = 0; k < count; k++) {
      const t = new THREE.Mesh(tireGeo, tireMat); t.rotation.x = Math.PI / 2; t.position.set((Math.random() - .5) * .08, .22 + k * .4, (Math.random() - .5) * .08); t.rotation.z = Math.random() * 2; t.castShadow = true; t.receiveShadow = true; g.add(t)
    }
    G.add(g); return g
  }
  for (const [x, z, n] of [[-9.5, 8, 4], [-10.6, 9.2, 3], [9.6, 12, 4], [10.8, 13.2, 2], [-10.5, 30, 4], [10.4, 44, 3], [-11, 52, 4], [11.5, 60, 3], [-9.8, -7, 3], [10, -4, 4]]) tireStack(x, z, n)
  // Painted barrels (static scenery)
  const barrelMats = [new THREE.MeshStandardMaterial({ color: 0x1b4c8a, roughness: .45, metalness: .5 }), new THREE.MeshStandardMaterial({ color: 0xff6a1c, roughness: .5, metalness: .3 })]
  const makeBarrel = (x, z, matIdx = 0) => {
    const g = new THREE.Group(); g.position.set(x, .52, z)
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.33, .33, 1.04, 18), barrelMats[matIdx]); body.castShadow = true; body.receiveShadow = true; g.add(body)
    for (const y of [-.34, .34]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(.335, .022, 6, 20), capMat); ring.rotation.x = Math.PI / 2; ring.position.y = y; g.add(ring) }
    G.add(g); return g
  }
  for (const [x, z, m] of [[-11.8, 14, 0], [-11.2, 14.7, 0], [-11.5, 15.6, 1], [11.2, 24, 1], [11.9, 24.8, 0], [12.2, 56, 0], [-12.3, 60, 1], [-12, 61, 0], [8.8, -8, 0]]) makeBarrel(x, z, m)

  // Cones along the lane
  const coneMat = new THREE.MeshStandardMaterial({ color: 0xff5a1c, roughness: .55, metalness: .05 })
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xf1efe9, roughness: .5 })
  const makeCone = (x, z) => {
    const g = new THREE.Group(); g.position.set(x, 0, z)
    const base = new THREE.Mesh(new THREE.BoxGeometry(.42, .05, .42), tireMat); base.position.y = .025; g.add(base)
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.17, .58, 16), coneMat); cone.position.y = .34; cone.castShadow = true; g.add(cone)
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(.085, .12, .1, 16), stripeMat); stripe.position.y = .38; g.add(stripe)
    G.add(g); return g
  }
  for (const [x, z] of [[-5.7, 40], [5.7, 40], [-5.7, 32], [5.7, 32], [-5.7, 24], [5.7, 24], [-5.7, 16], [5.7, 16], [-5.7, 8], [5.7, 8], [-5.7, -7], [5.7, -7]]) makeCone(x, z)

  // Side concrete barriers (decor)
  const jbGeo = makeJerseyBarrierGeometry(3.6, 1.0)
  const jbMat = new THREE.MeshStandardMaterial({ map: makeConcreteTexture(12), color: 0xa6a8ac, roughness: .82, metalness: .03 })
  const jbStripeMat = new THREE.MeshStandardMaterial({ map: makeHazardTexture('#ff9a1f', '#191b20'), roughness: .55, metalness: .1 })
  for (const [x, z, ry] of [[-9.3, 22, 0], [9.3, 28, 0], [-9.3, 44, 0], [9.3, 50, 0], [-9.5, -2, .3], [9.4, 2, -.2], [-20, 8, Math.PI / 2], [20, -8, Math.PI / 2], [-20, 38, Math.PI / 2], [20, 40, Math.PI / 2]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry
    const m = new THREE.Mesh(jbGeo, jbMat); m.castShadow = true; m.receiveShadow = true; g.add(m)
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.4, .16, .02), jbStripeMat); stripe.position.set(0, .84, .112); g.add(stripe)
    G.add(g)
  }

  // ---------------- Background city / industrial silhouettes ----------------
  const bldgMats = []
  const bldgTexColors = ['#b7c7e8', '#ffd08a', '#ffb45c', '#8fb4ff']
  for (let i = 0; i < 4; i++) {
    const tex = makeWindowGridTexture(10, 5, i === 0 ? .28 : .4, bldgTexColors[i]); tex.repeat.set(2, 2)
    bldgMats.push(new THREE.MeshStandardMaterial({ color: 0x20242d, map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: .52, roughness: .82, metalness: .1 }))
  }
  const buildings = [
    [-42, -34, 16, 26, 14, 2], [-46, -12, 14, 18, 18, 0], [-44, 16, 18, 32, 16, 1],
    [-48, 48, 16, 20, 20, 3], [-42, 72, 12, 15, 12, 0], [44, -30, 16, 22, 16, 0],
    [46, -6, 14, 30, 14, 3], [44, 20, 18, 18, 18, 2], [48, 50, 16, 24, 16, 1], [42, 74, 14, 14, 14, 0],
    [-6, -50, 22, 30, 14, 0], [22, -52, 18, 20, 14, 3], [-28, -50, 16, 16, 14, 2],
  ]
  for (const [x, z, w, h, d, mi] of buildings) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bldgMats[mi]); m.position.set(x, h / 2, z); G.add(m)
  }
  // Distant skyline glow blocks
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x2a2233 })
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * TAU + .15
    const r = 150
    const b = new THREE.Mesh(new THREE.BoxGeometry(16 + (i % 3) * 8, 22 + (i % 5) * 14, 16), glowMat)
    b.position.set(Math.cos(a) * r, 10 + (i % 4) * 6, Math.sin(a) * r)
    G.add(b)
  }

  // ---------------- Showroom platform & lights ----------------
  env.showroom = new THREE.Group(); G.add(env.showroom)
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(3.85, 4.05, .16, 72), new THREE.MeshStandardMaterial({ color: 0x15181e, roughness: .22, metalness: .88, envMapIntensity: 1.1 }))
  platform.position.y = .08; platform.receiveShadow = true; env.showroom.add(platform)
  const topPlate = new THREE.Mesh(new THREE.CylinderGeometry(3.45, 3.45, .025, 72), new THREE.MeshStandardMaterial({ color: 0x1d2027, roughness: .36, metalness: .72, envMapIntensity: 1.0 }))
  topPlate.position.y = .172; topPlate.receiveShadow = true; env.showroom.add(topPlate)
  const ringMat = new THREE.MeshStandardMaterial({ color: 0xff5a1f, emissive: 0xff4d12, emissiveIntensity: 5.0, roughness: .3 })
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.92, .028, 8, 96), ringMat); ring1.rotation.x = Math.PI / 2; ring1.position.y = .165; env.showroom.add(ring1)
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.2, .015, 8, 96), new THREE.MeshStandardMaterial({ color: 0xb8bdc6, metalness: 1, roughness: .15, envMapIntensity: 1.2 })); ring2.rotation.x = Math.PI / 2; ring2.position.y = .189; env.showroom.add(ring2)
  // tick marks around the platform edge
  for (let i = 0; i < 36; i++) {
    const a = i * TAU / 36
    const tick = new THREE.Mesh(new THREE.BoxGeometry(i % 3 === 0 ? .16 : .07, .01, .025), ringMat)
    tick.position.set(Math.cos(a) * 3.63, .192, Math.sin(a) * 3.63); tick.rotation.y = -a; env.showroom.add(tick)
  }
  env.showSpot = new THREE.PointLight(0xffd7b0, 90, 22, 2); env.showSpot.position.set(1.5, 5.2, 4.5); env.showroom.add(env.showSpot)
  env.showRim = new THREE.PointLight(0xff6a2a, 55, 14, 2); env.showRim.position.set(-3.6, 2.2, -3.2); env.showroom.add(env.showRim)
  env.showFill = new THREE.PointLight(0x7e9dff, 38, 16, 2); env.showFill.position.set(-4.2, 3.0, 4.2); env.showroom.add(env.showFill)

  env.setShowroom = (on) => { env.showroom.visible = on }

  return env
}

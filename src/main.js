import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/barlow-condensed/800.css'
import '@fontsource/barlow-condensed/900.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/jetbrains-mono/600.css'
import './style.css'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { CAR_DEFS } from './carDefs.js'
import { CarModel } from './carModel.js'
import { SCENARIOS, buildScenario, disposeGroup } from './scenarios.js'
import { Vehicle, stepPhysics, updateVehicleVisual } from './physics.js'
import { createEnvironment } from './world.js'
import { FX } from './fx.js'
import { SoundEngine } from './audio.js'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt))
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) }
const smoothstep = (a, b, v) => smooth((v - a) / (b - a))
const pad2 = (n) => String(n).padStart(2, '0')
const r1 = (n) => Math.round(n)
const TAU = Math.PI * 2

function formatClock(t) {
  t = Math.max(0, t)
  const m = Math.floor(t / 60), s = Math.floor(t % 60), cs = Math.floor((t * 100) % 100)
  return `${pad2(m)}:${pad2(s)}.${pad2(cs)}`
}

function disposeObject(obj) {
  if (!obj) return
  obj.traverse?.(o => {
    if (o.isMesh) {
      o.geometry?.dispose?.()
      const mats = Array.isArray(o.material) ? o.material : (o.material ? [o.material] : [])
      for (const m of mats) {
        if (!m) continue
        for (const key of ['map', 'emissiveMap', 'roughnessMap', 'normalMap', 'alphaMap']) m[key]?.dispose?.()
        m.dispose?.()
      }
    }
  })
}

function disposeCar(car) {
  if (!car) return
  for (const p of car.glassPanes || []) p.tex?.dispose?.()
  disposeObject(car.group)
  car.group.parent?.remove(car.group)
}

// ---------------------------------------------------------------------------
// DOM references
// ---------------------------------------------------------------------------
const el = {
  canvas: $('gl'), clock: $('clock'), helpBtn: $('helpBtn'), soundBtn: $('soundBtn'), toast: $('toast'),
  showroom: $('showroom'), prevCar: $('prevCar'), nextCar: $('nextCar'), carIndex: $('carIndex'),
  carName: $('carName'), carClass: $('carClass'), statPower: $('statPower'), statMass: $('statMass'),
  statRigidity: $('statRigidity'), barPower: $('barPower'), barArmour: $('barArmour'), barAgility: $('barAgility'),
  swatches: $('swatches'), paintName: $('paintName'), configNote: $('configNote'), scenarioGrid: $('scenarioGrid'),
  scenarioDesc: $('scenarioDesc'), startBtn: $('startBtn'), ctaSub: $('ctaSub'), specCode: $('specCode'), specMass: $('specMass'),
  titleStartBtn: $('titleStartBtn'), vehicleBackBtn: $('vehicleBackBtn'), vehicleNextBtn: $('vehicleNextBtn'),
  crashBackBtn: $('crashBackBtn'), crashCarChange: $('crashCarChange'), carTabs: $('carTabs'), carBlurb: $('carBlurb'),
  vehicleCtaSub: $('vehicleCtaSub'), previewCarName: $('previewCarName'), previewCarClass: $('previewCarClass'),
  crashCarSwatch: $('crashCarSwatch'), crashCarName: $('crashCarName'), crashCarPaint: $('crashCarPaint'),
  crashCtaCar: $('crashCtaCar'), crashCtaPaint: $('crashCtaPaint'),
  menuSteps: [...document.querySelectorAll('.menu-step')], railSteps: [...document.querySelectorAll('.rail-step')],
  hud: $('hud'), hudNo: $('hudNo'), hudState: $('hudState'), hudTitle: $('hudTitle'), hudSub: $('hudSub'),
  hudTime: $('hudTime'), hudHint: $('hudHint'), slowBtn: $('slowBtn'), camBtn: $('camBtn'), camLabel: $('camLabel'),
  endBtn: $('endBtn'), pauseBtn: $('pauseBtn'), impactBanner: $('impactBanner'), impactBannerTitle: $('impactBannerTitle'),
  impactBannerForce: $('impactBannerForce'), damageStatus: $('damageStatus'), damageValue: $('damageValue'),
  integrityValue: $('integrityValue'), zoneBarFront: $('zoneBarFront'), zoneBarRear: $('zoneBarRear'),
  zoneBarLeft: $('zoneBarLeft'), zoneBarRight: $('zoneBarRight'),
  zoneRear: $('zoneRear'), zoneLeft: $('zoneLeft'), zoneRight: $('zoneRight'), zoneRoof: $('zoneRoof'), zoneFront: $('zoneFront'),
  gaugeTicks: $('gaugeTicks'), gaugeArc: $('gaugeArc'), gearLabel: $('gearLabel'), speedValue: $('speedValue'),
  nitroTag: $('nitroTag'), driveMode: $('driveMode'), powerReadout: $('powerReadout'),
  telemetryState: $('telemetryState'), peakForce: $('peakForce'), peakG: $('peakG'), peakDelta: $('peakDelta'),
  crushDepth: $('crushDepth'), eventLog: $('eventLog'),
  touch: $('touch'), countdown: $('countdown'), countdownKicker: $('countdownKicker'), countdownNum: $('countdownNum'),
  countdownText: $('countdownText'), impactFlash: $('impactFlash'),
  result: $('result'), resultCode: $('resultCode'), resultCar: $('resultCar'), gradeLetter: $('gradeLetter'),
  gradeLabel: $('gradeLabel'), gradeSub: $('gradeSub'), resDamage: $('resDamage'), resForce: $('resForce'),
  resG: $('resG'), resDelta: $('resDelta'), resCrush: $('resCrush'), resAirbags: $('resAirbags'), resParts: $('resParts'),
  resGlass: $('resGlass'), resOccupant: $('resOccupant'), resultNote: $('resultNote'), againBtn: $('againBtn'), labBtn: $('labBtn'),
  pause: $('pause'), resumeBtn: $('resumeBtn'), restartBtn: $('restartBtn'), quitBtn: $('quitBtn'),
  help: $('help'), helpCloseBtn: $('helpCloseBtn'),
}

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
const isTouchDevice = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && innerWidth < 1100)

const state = {
  screen: 'showroom',            // showroom | countdown | running | paused | result
  menuStep: 0,                   // showroom steps: 0 title, 1 vehicle, 2 impact
  carIdx: 0, paintIdx: 0, scenarioIdx: 0,
  scenario: null, scenDef: null, vehicles: [], hero: null,
  runTime: 0, simTime: 0, countdownT: 0, countdownStep: -1, goT: -1,
  slowmo: false, camMode: 0, shake: 0, elapsed: 0,
  impactTime: -1, lastMainLog: -9, peakForce: 0, peakG: 0, peakDelta: 0, crush: 0,
  barrelCount: 0, fireSeen: false, resultT: 0, resultStartAngle: 0,
  bannerT: 0, pausedFrom: null,
  pendingExplosions: [], eventCount: 0,
  keys: new Set(), touch: { left: false, right: false, gas: false, brake: false, handbrake: false, nitro: false },
}

const ui = {
  showroomTimer: 0, toastTimer: 0, helpOpen: false, helpResume: null,
  lastClockSec: -1, telemetryAcc: 0, audioAcc: 0, cached: {}, flashTimer: 0,
}

const show = { angle: 0.52, target: 0.52, dragging: false, lastX: 0, idle: 0 }

// ---------------------------------------------------------------------------
// Renderer / scene / camera
// ---------------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ canvas: el.canvas, antialias: true, powerPreference: 'high-performance', stencil: false })
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.6 : 2))
renderer.setSize(innerWidth, innerHeight, false)
renderer.outputColorSpace = THREE.SRGBColorSpace
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.toneMappingExposure = 1.06
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

const scene = new THREE.Scene()
const env = createEnvironment(scene, renderer)
const worldRoot = new THREE.Group()
worldRoot.name = 'world-root'
scene.add(worldRoot)

// Image-based reflections for paint, chrome and glass.
try {
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  scene.environment = pmrem.fromScene(room, .04).texture
  scene.environmentIntensity = .5
  room.dispose?.()
  pmrem.dispose()
} catch (err) {
  console.warn('Environment map unavailable', err)
}

const camera = new THREE.PerspectiveCamera(36, innerWidth / innerHeight, 0.12, 720)
scene.add(camera)

const fx = new FX(scene)
const sound = new SoundEngine()
sound.muted = localStorage.getItem('crashlab-muted') === '1'

const cam = {
  actualPos: new THREE.Vector3(5.8, 2.55, 7.35), actualLook: new THREE.Vector3(-2, 0.8, -0.5), fov: 36,
  chasePos: new THREE.Vector3(), chaseLook: new THREE.Vector3(),
  cinePos: new THREE.Vector3(), cineLook: new THREE.Vector3(),
  introPos: new THREE.Vector3(), introLook: new THREE.Vector3(),
  cineInit: false,
}
const _v1 = new THREE.Vector3()
const _v2 = new THREE.Vector3()
const CAM_LABELS = ['CHASE', 'CINEMATIC', 'HOOD']
const GAUGE_MAX = 240
const GAUGE_LEN = 112 * (210 * Math.PI / 180)

// ---------------------------------------------------------------------------
// Showroom
// ---------------------------------------------------------------------------
let showCar = null

function createShowCar(resetAngle = false) {
  if (showCar) { scene.remove(showCar.group); disposeCar(showCar); showCar = null }
  const def = CAR_DEFS[state.carIdx]
  const paint = def.colors[state.paintIdx] || def.colors[0]
  showCar = new CarModel(def, paint.hex, scene)
  showCar.group.position.set(0, 0.187, 0)
  showCar.group.rotation.y = show.angle
  scene.add(showCar.group)
  showCar.updateVisual(0.016, { forwardSpeed: 0, steerAngle: 0, pitch: 0, roll: 0, brake: 0 })
  if (resetAngle) { show.angle = 0.52; show.target = 0.52; show.idle = 0; showCar.group.rotation.y = show.angle }
}

function renderSwatches() {
  const def = CAR_DEFS[state.carIdx]
  el.swatches.innerHTML = ''
  def.colors.forEach((c, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'swatch' + (i === state.paintIdx ? ' active' : '')
    b.style.background = c.hex
    b.title = c.name
    b.setAttribute('aria-label', c.name + ' paint')
    b.addEventListener('click', () => selectPaint(i))
    el.swatches.appendChild(b)
  })
  el.paintName.textContent = def.colors[state.paintIdx].name
}

function renderCarTabs() {
  if (!el.carTabs) return
  el.carTabs.innerHTML = ''
  CAR_DEFS.forEach((def, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'car-tab' + (i === state.carIdx ? ' active' : '')
    b.setAttribute('role', 'tab')
    b.setAttribute('aria-selected', i === state.carIdx ? 'true' : 'false')
    b.innerHTML = `<span class="tab-no">${pad2(i + 1)}</span><span class="tab-name">${def.name}</span><span class="tab-tag">${def.klass.toUpperCase()}</span>`
    b.addEventListener('click', () => selectCarByIndex(i))
    el.carTabs.appendChild(b)
  })
}

function updateCrashSummary() {
  const def = CAR_DEFS[state.carIdx]
  const paint = def.colors[state.paintIdx] || def.colors[0]
  if (el.crashCarSwatch) el.crashCarSwatch.style.background = paint.hex
  if (el.crashCarName) el.crashCarName.textContent = def.name
  if (el.crashCarPaint) el.crashCarPaint.textContent = paint.name.toUpperCase()
  if (el.crashCtaCar) el.crashCtaCar.textContent = def.name
  if (el.crashCtaPaint) el.crashCtaPaint.textContent = paint.name.toUpperCase()
  if (el.vehicleCtaSub) el.vehicleCtaSub.textContent = `${def.name} · ${paint.name.toUpperCase()}`
  if (el.previewCarName) el.previewCarName.textContent = def.name
  if (el.previewCarClass) el.previewCarClass.textContent = def.klass.toUpperCase()
}

function updateCarInfo() {
  const def = CAR_DEFS[state.carIdx]
  el.carIndex.textContent = `${pad2(state.carIdx + 1)} / ${pad2(CAR_DEFS.length)}`
  el.carName.textContent = def.name
  el.carClass.textContent = def.klass.toUpperCase()
  if (el.carBlurb) el.carBlurb.textContent = def.blurb || ''
  el.statPower.textContent = def.power
  el.statMass.textContent = def.mass.toLocaleString('en-US')
  el.statRigidity.textContent = def.rigidity
  el.barPower.style.width = clamp(def.power / 640 * 100, 12, 100) + '%'
  el.barArmour.style.width = clamp(def.rigidity, 10, 100) + '%'
  el.barAgility.style.width = clamp(def.agility, 10, 100) + '%'
  el.specCode.textContent = '#' + def.code
  el.specMass.textContent = def.mass.toLocaleString('en-US')
  renderSwatches()
  renderCarTabs()
  updateCrashSummary()
}

function selectCarByIndex(i) {
  const next = ((i % CAR_DEFS.length) + CAR_DEFS.length) % CAR_DEFS.length
  if (next === state.carIdx) return
  state.carIdx = next
  state.paintIdx = 0
  updateCarInfo()
  createShowCar(true)
  animateCard()
}

function selectCar(dir) {
  selectCarByIndex(state.carIdx + dir)
}

function selectPaint(i) {
  const def = CAR_DEFS[state.carIdx]
  if (i === state.paintIdx || !def.colors[i]) return
  state.paintIdx = i
  renderSwatches()
  updateCrashSummary()
  if (showCar) showCar.setPaint(def.colors[i].hex)
  sound.click()
}

// ---- Three-step showroom flow (title -> vehicle -> impact) ----
function setMenuStep(step, opts = {}) {
  const next = clamp(Math.round(step), 0, 2)
  const changed = next !== state.menuStep
  state.menuStep = next
  if (el.showroom) el.showroom.dataset.step = String(next)
  for (const node of el.menuSteps) {
    const on = Number(node.dataset.step) === next
    node.classList.toggle('is-active', on)
    node.setAttribute('aria-hidden', on ? 'false' : 'true')
  }
  for (const b of el.railSteps) {
    const n = Number(b.dataset.goto)
    b.classList.toggle('is-active', n === next)
    b.classList.toggle('is-done', n < next)
    if (n === next) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current')
  }
  if (changed && next === 1) show.idle = 0
  if (changed && !opts.silent) sound.init()
}

function advanceMenu() {
  if (state.screen !== 'showroom') return
  if (state.menuStep < 2) setMenuStep(state.menuStep + 1)
  else startTest()
}

function animateCard() {
  const card = document.querySelector('.car-card')
  if (card?.animate) {
    card.animate([
      { opacity: 0.35, transform: 'translateX(10px)' },
      { opacity: 1, transform: 'translateX(0)' },
    ], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' })
  }
}

const SC_ICONS = {
  barrier: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3.5v17M8.2 5.5v13"/><path d="M12.5 12h8.5M17.5 8.2 21.3 12l-3.8 3.8"/><path d="M12.5 7.6 14.6 7M12.5 16.4l2.1.6"/></svg>',
  tbone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9.4" y="2" width="5.6" height="11.5" rx="2"/><rect x="2" y="12.6" width="12.6" height="5.6" rx="2"/><path d="M9.4 19.2h12.4"/><path d="M12.2 5.6v3.4M4.9 15.4h4.2"/><path d="M15.2 15.4h1.6"/></svg>',
  pole: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16.2 2.5v19"/><path d="M2.5 15.5h6l2.4 2.7v3.3H8.3"/><path d="M2.5 15.5 4.6 12h3.2l2.2 2.6"/><path d="M16.2 11.8h.8M18 8.8l1.6-1.4M18.2 11.8h2"/></svg>',
  free: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.4"/><path d="M3.9 10.7 9.7 12M20.1 10.7 14.3 12M12 14.4V20.6"/></svg>',
}

function renderScenarioGrid() {
  el.scenarioGrid.innerHTML = ''
  SCENARIOS.forEach((sc, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'scenario' + (i === state.scenarioIdx ? ' active' : '')
    b.dataset.id = sc.id
    b.setAttribute('aria-pressed', i === state.scenarioIdx ? 'true' : 'false')
    b.innerHTML = `<span class="sc-icon">${SC_ICONS[sc.icon] || SC_ICONS.free}</span>` +
      `<span class="sc-copy"><span class="sc-no">TEST ${sc.no}</span><span class="sc-name">${sc.name}</span><span class="sc-tag">${sc.tag} · ${sc.sub}</span></span>` +
      `<span class="sc-check"><svg viewBox="0 0 12 12"><path d="M2 6.4 4.8 9 10 3.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg></span>`
    b.addEventListener('click', () => selectScenario(i))
    el.scenarioGrid.appendChild(b)
  })
}

function updateScenarioInfo() {
  const sc = SCENARIOS[state.scenarioIdx]
  if (sc) {
    el.scenarioDesc.textContent = sc.desc
    el.configNote.textContent = sc.id === 'free' ? 'FREE DRIVE' : 'AUTO-RUN TEST'
    el.ctaSub.textContent = `${sc.name.toUpperCase()} · ${sc.tag.toUpperCase()}`
  }
  for (const b of el.scenarioGrid.children) {
    const active = b.dataset.id === sc.id
    b.classList.toggle('active', active)
    b.setAttribute('aria-pressed', active ? 'true' : 'false')
  }
}

function selectScenario(i) {
  if (i === state.scenarioIdx) return
  state.scenarioIdx = i
  updateScenarioInfo()
}

// ---------------------------------------------------------------------------
// Scenario construction / teardown
// ---------------------------------------------------------------------------
function setupScenario() {
  const sc = SCENARIOS[state.scenarioIdx]
  const data = buildScenario(worldRoot, sc.id)
  state.scenario = data
  state.scenDef = sc

  const def = CAR_DEFS[state.carIdx]
  const paint = def.colors[state.paintIdx]
  const heroCar = new CarModel(def, paint.hex, scene)
  scene.add(heroCar.group)
  const hero = new Vehicle({
    car: heroCar, def, x: data.spawn.x, z: data.spawn.z, yaw: data.spawn.yaw,
    mode: data.auto ? 'hero-auto' : 'hero-free', targetSpeed: data.targetSpeed, accelMul: data.accelMul, isHero: true,
  })
  hero.code = def.code
  state.hero = hero
  state.vehicles = [hero]

  for (const t of data.targets) {
    const tDef = CAR_DEFS.find(d => d.id === t.defId) || CAR_DEFS[1]
    const car = new CarModel(tDef, t.color, scene)
    scene.add(car.group)
    const v = new Vehicle({
      car, def: tDef, x: t.x, z: t.z, yaw: t.yaw, mode: t.mode === 'parked' ? 'parked' : 'target',
      targetSpeed: t.speed || 0, accelMul: t.accelMul || 1, code: t.code || '',
    })
    let launchDelay = t.delay
    if (t.timing) {
      // Time the crossing car to the hero's arrival at the impact zone, compensating
      // for each car's acceleration so the hit lands on the doors, not the bumper.
      const aHero = Math.max(3, def.accel * data.accelMul * .84)
      const vH = Math.max(4, data.targetSpeed)
      const heroETA = vH / aHero + Math.max(0, data.distance - vH * vH / (2 * aHero)) / vH
      launchDelay = clamp(heroETA - 2.33, 0, .9)
    }
    if (launchDelay) { v._delay = launchDelay; v._targetSpeed = t.speed || 0; v.autoCut = true; v.targetSpeed = 0 }
    state.vehicles.push(v)
  }

  // HUD text for this run
  el.hudNo.textContent = sc.no
  el.hudTitle.textContent = data.impactSign || sc.name.toUpperCase()
  el.hudSub.textContent = `${sc.tag.toUpperCase()} · ${sc.sub.toUpperCase()}`
  const parts = data.hint.split('·')
  const first = parts.shift().trim()
  el.hudHint.innerHTML = `<span>${first}</span>${parts.length ? ' · ' + parts.join('·').trim().replace(/·/g, ' · ') : ''}`
  document.body.dataset.auto = data.auto ? '1' : '0'
}

function teardownScenario() {
  for (const d of [...fx.debris]) disposeObject(d.obj)
  fx.reset()
  for (const v of state.vehicles) disposeCar(v.car)
  state.vehicles = []
  state.hero = null
  if (state.scenario) disposeGroup(state.scenario.group)
  state.scenario = null
  state.pendingExplosions = []
}

// ---------------------------------------------------------------------------
// Impacts, telemetry, explosions
// ---------------------------------------------------------------------------
const PART_LABELS = {
  wheelFL: 'Front-left wheel', wheelFR: 'Front-right wheel', wheelRL: 'Rear-left wheel', wheelRR: 'Rear-right wheel',
  bumperF: 'Front bumper', bumperR: 'Rear bumper', mirrorL: 'Left mirror', mirrorR: 'Right mirror', spoiler: 'Spoiler',
}

function addShake(amount) {
  state.shake = Math.min(1.8, state.shake + amount)
}

function flashScreen() {
  el.impactFlash.classList.add('flash')
  clearTimeout(ui.flashTimer)
  ui.flashTimer = setTimeout(() => el.impactFlash.classList.remove('flash'), 110)
}

function showBanner(title, force) {
  el.impactBannerTitle.textContent = title
  el.impactBannerForce.textContent = Math.max(0, Math.round(force))
  el.impactBanner.classList.add('show')
  state.bannerT = 3.0
}

function addEvent(text, critical = false) {
  const log = el.eventLog
  if (state.eventCount === 0) log.innerHTML = ''
  state.eventCount++
  const row = document.createElement('div')
  row.className = 'event-row' + (critical ? ' critical' : '')
  const t = document.createElement('span'); t.className = 'et'; t.textContent = formatClock(state.runTime)
  const l = document.createElement('span'); l.className = 'el'; l.textContent = text.toUpperCase()
  row.append(t, l)
  log.prepend(row)
  while (log.children.length > 3) log.lastElementChild.remove()
}

function updatePeaks(force, g, dvKmh, speed) {
  if (force > state.peakForce) state.peakForce = force
  if (g > state.peakG) state.peakG = g
  if (dvKmh > state.peakDelta) state.peakDelta = dvKmh
  if (state.impactTime < 0) state.impactTime = state.runTime
  if (state.runTime - state.lastMainLog > 0.45) {
    state.lastMainLog = state.runTime
    addEvent(`${state.scenDef.name} · ${Math.round(speed * 3.6)} km/h`, true)
  }
}

function updatePeakCrush() {
  const hero = state.hero
  if (!hero) return
  const z = hero.car.zones
  const worst = Math.max(z.front, z.rear, z.left, z.right, z.roof, 0)
  state.crush = Math.max(state.crush, worst * 0.72)
}

function applyCarDamage(v, x, z, nx, nz, speed, matFactor, opts = {}) {
  const car = v.car
  const y = opts.y ?? 0.58
  car.worldVelocity.x = v.vel.x
  car.worldVelocity.z = v.vel.z
  const events = car.applyImpact(new THREE.Vector3(x, y, z), new THREE.Vector3(nx, 0, nz), speed, matFactor, opts)
  if (car.pendingDebris.length) {
    for (const p of car.pendingDebris) fx.spawnDebris(p, v.def)
    car.pendingDebris.length = 0
  }
  return events
}

function consumeEvents(events, v, nx, nz, isHero) {
  if (!events.length) return
  const speed = Math.hypot(v.vel.x, v.vel.z)
  let shattered = false
  for (const ev of events) if (ev.type === 'shatter') shattered = true
  let glassSound = false
  for (const ev of events) {
    if (ev.type === 'glass') {
      if (!shattered && !glassSound) {
        glassSound = true
        sound.glass()
        if (isHero) addEvent('Glazing fractured')
      }
    } else if (ev.type === 'shatter') {
      const p = ev.position || v.car.group.position.clone().add(new THREE.Vector3(0, 1, 0))
      fx.glassBurst(p, { x: nx * 0.5, y: 0.45, z: nz * 0.5 }, { x: v.vel.x * 0.55, z: v.vel.z * 0.55 })
      if (!glassSound) { glassSound = true; sound.glass() }
      if (isHero) addEvent('Glass shattered', true)
    } else if (ev.type === 'airbag') {
      sound.crash(0.35, 'soft')
      if (isHero) addEvent('Airbags deployed', true)
    } else if (PART_LABELS[ev.type]) {
      sound.crash(0.5, 'steel')
      const p = v.car.group.position
      fx.sparkBurst({ x: p.x, y: 0.5, z: p.z }, { x: nx, y: 0.4, z: nz }, 14, 5 + speed * 0.3)
      if (isHero) addEvent(`${PART_LABELS[ev.type]} sheared`, true)
    }
  }
}

function fireBurstAt(x, y, z, nx, nz, speed, material) {
  const big = speed > 7
  const px = { x, y, z }
  fx.dust({ x, y: 0.1, z }, { x: -nx * speed * 0.25, z: -nz * speed * 0.25 }, Math.round(3 + speed * 0.45))
  if (material === 'soft') {
    fx.smokeBurst(px, { x: -nx * 2, z: -nz * 2 }, 4, { s0: 0.4, s1: 2.0, life: 1.2, a0: 0.32, c0: [0.45, 0.45, 0.47], c1: [0.22, 0.22, 0.24] })
    return
  }
  fx.sparkBurst(px, { x: nx, y: 0.35, z: nz }, Math.round(7 + speed * 1.1), 4 + speed * 0.55)
  fx.smokeBurst(px, { x: -nx * speed * 0.3, z: -nz * speed * 0.3 }, big ? 12 : 4, {
    s0: 0.5 + speed * 0.03, s1: 2.6 + speed * 0.12, life: 1.8 + speed * 0.05,
    c0: [0.62, 0.62, 0.65], c1: [0.24, 0.24, 0.27], a0: 0.42, rise: 0.35, drag: 1.2,
  })
  if (material === 'steel' || big) fx.sparkBurst(px, { x: nx, y: 0.6, z: nz }, Math.round(10 + speed), 5 + speed * 0.5)
  if (big) fx.fireFlash({ x, y: 0.8, z }, 70 + speed * 18, 16)
}

function handleStaticHit(v, ob, speed, info) {
  if (ob.explosive) {
    if (speed > 1.9) detonateBarrel(ob, v)
    return
  }
  const matFactor = ob.matFactor || 1
  const material = ob.material || 'concrete'
  const isHero = v.isHero
  const nx = info.nx, nz = info.nz
  const cx = info.x, cz = info.z

  const events = applyCarDamage(v, cx, cz, nx, nz, speed, matFactor)
  consumeEvents(events, v, nx, nz, isHero)

  // stopping the auto-run car after the main hit; parked cars stay put unless shoved
  if (v.mode === 'hero-auto' && speed > 3.2) v.autoCut = true

  const strength = clamp(speed / 19, 0.12, 1.25)
  const near = state.hero ? Math.hypot(state.hero.pos.x - cx, state.hero.pos.z - cz) < 30 : false
  if (isHero || near) fireBurstAt(cx, 0.55, cz, nx, nz, speed, material)
  if (isHero || speed > 6) sound.crash(strength * (material === 'soft' ? 0.55 : 1), material)

  if (isHero) {
    const e = material === 'soft' ? 0.05 : 0.12
    const dv = speed * (1 + e)
    const contactT = 0.085 / Math.pow(Math.max(0.3, matFactor), 0.55) * (material === 'soft' ? 2.6 : 1)
    const force = v.mass * dv / contactT / 1000
    const g = force * 1000 / (v.mass * 9.81)
    const dvKmh = speed * 3.6 * (material === 'soft' ? 0.7 : 1.02)
    updatePeaks(force, g, dvKmh, speed)
    if (speed > 3.5) {
      addShake(clamp(speed * 0.035 * (material === 'soft' ? 0.45 : 1), 0.08, 0.95))
      if (speed > 5.5) {
        showBanner(`${state.scenario.impactSign} · ${Math.round(speed * 3.6)} KM/H`, force)
        if (speed > 9) flashScreen()
      }
    }
  }
}

function handleCarHit(a, b, info) {
  const speed = info.speed
  const matFactor = 0.8
  const cx = info.x, cz = info.z, nx = info.nx, nz = info.nz
  const heroInvolved = a.isHero || b.isHero
  const hero = state.hero

  // damage both bodies
  for (const [v, sx, sz] of [[a, nx, nz], [b, -nx, -nz]]) {
    const events = applyCarDamage(v, cx, cz, sx, sz, speed, matFactor, { y: 0.56 })
    consumeEvents(events, v, sx, sz, v.isHero)
    if (v.mode === 'target') v.autoCut = true
    if (v.mode === 'hero-auto' && speed > 3.2) v.autoCut = true
  }

  const near = hero ? Math.hypot(hero.pos.x - cx, hero.pos.z - cz) < 30 : false
  if (heroInvolved || near) {
    fireBurstAt(cx, 0.58, cz, nx, 0.35, speed, 'concrete')
    sound.crash(clamp(speed / 18, 0.2, 1.2) * 0.9, 'car')
  }

  if (heroInvolved) {
    const dv = speed * 1.2
    const contactT = 0.1
    const force = hero.mass * dv / contactT / 1000
    const g = force * 1000 / (hero.mass * 9.81)
    updatePeaks(force, g, speed * 3.6 * 0.95, speed)
    if (speed > 3) {
      addShake(clamp(speed * 0.04, 0.1, 1.0))
      if (speed > 5) {
        showBanner(`VEHICLE COLLISION · ${Math.round(speed * 3.6)} KM/H`, force)
        if (speed > 8) flashScreen()
      }
      if (state.runTime - state.lastMainLog > 0.3) {
        state.lastMainLog = state.runTime
        addEvent(`Vehicle collision · ${Math.round(speed * 3.6)} km/h`, true)
      }
    }
  }
}

function detonateBarrel(ob, source, chain = false) {
  if (!ob.alive) return
  ob.alive = false
  if (ob.mesh?.parent) ob.mesh.parent.remove(ob.mesh)
  const bx = ob.x, bz = ob.z
  fx.explosion({ x: bx, y: 0.45, z: bz }, 1.15)
  sound.explosion()
  state.barrelCount++
  flashScreen()
  const hero = state.hero
  if (hero) addShake(clamp(1.1 - Math.hypot(hero.pos.x - bx, hero.pos.z - bz) / 26, 0.15, 1.0))

  for (const v of state.vehicles) {
    if (source === v && chain === false) { /* the triggering car still takes blast damage */ }
    const dx = v.pos.x - bx, dz = v.pos.z - bz
    const d = Math.hypot(dx, dz)
    if (d > 5.4) continue
    const k = 1 - d / 5.4
    const bxDir = d > 0.01 ? -dx / d : 1   // from car towards the barrel
    const bzDir = d > 0.01 ? -dz / d : 0
    const nx = -bxDir, nz = -bzDir          // blast pushes the car this way
    const bSpeed = chain ? 6 + k * 8 : 4 + k * 12
    const events = applyCarDamage(v, v.pos.x + bxDir * 1.7, v.pos.z + bzDir * 1.7, nx, nz, bSpeed, 0.5, { y: 0.62 })
    consumeEvents(events, v, nx, nz, v.isHero)
    v.vel.x += nx * k * 8.5
    v.vel.z += nz * k * 8.5
    v.omega += (Math.random() - 0.5) * k * 2.2
    if (v.mode !== 'parked') v.autoCut = true
    if (v.isHero) {
      const dv = bSpeed * 1.15
      const force = v.mass * dv / 0.11 / 1000
      updatePeaks(force, force * 1000 / (v.mass * 9.81), bSpeed * 3.6, bSpeed)
      if (!chain) showBanner(`BARREL DETONATION · ${Math.round(k * 100)}% BLAST`, force)
    }
  }

  if (hero) addEvent(chain ? 'Secondary barrel detonated' : 'Flammable barrel detonated', true)
  for (const other of state.scenario.obstacles) {
    if (other === ob || !other.explosive || !other.alive) continue
    if (Math.hypot(other.x - bx, other.z - bz) < 6.5 && !state.pendingExplosions.some(p => p.ob === other)) {
      state.pendingExplosions.push({ t: state.simTime + 0.24 + Math.random() * 0.16, ob: other })
    }
  }
}

function updatePendingExplosions() {
  if (!state.pendingExplosions.length) return
  const due = state.pendingExplosions.filter(p => state.simTime >= p.t)
  if (!due.length) return
  state.pendingExplosions = state.pendingExplosions.filter(p => state.simTime < p.t)
  for (const p of due) detonateBarrel(p.ob, null, true)
}

const physicsCallbacks = { onStaticHit: handleStaticHit, onCarHit: handleCarHit }

// ---------------------------------------------------------------------------
// HUD
// ---------------------------------------------------------------------------
function buildGaugeTicks() {
  const cx = 150, cy = 149.6, ns = 'http://www.w3.org/2000/svg'
  const frag = document.createDocumentFragment()
  const pt = (aDeg, r) => {
    const a = aDeg * Math.PI / 180
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
  }
  for (let v = 0; v <= GAUGE_MAX; v += 10) {
    const t = v / GAUGE_MAX
    const a = 165 + t * 210
    const major = v % 40 === 0
    const [x1, y1] = pt(a, major ? 102 : 106)
    const [x2, y2] = pt(a, 112)
    const line = document.createElementNS(ns, 'line')
    line.setAttribute('x1', x1.toFixed(2)); line.setAttribute('y1', y1.toFixed(2))
    line.setAttribute('x2', x2.toFixed(2)); line.setAttribute('y2', y2.toFixed(2))
    line.setAttribute('class', 'gauge-tick' + (major ? ' major' : ''))
    frag.appendChild(line)
    if (major) {
      const [lx, ly] = pt(a, 85)
      const label = document.createElementNS(ns, 'text')
      label.setAttribute('x', lx.toFixed(2)); label.setAttribute('y', (ly + 3).toFixed(2))
      label.setAttribute('class', 'gauge-label')
      label.textContent = v
      frag.appendChild(label)
    }
  }
  el.gaugeTicks.appendChild(frag)
}

function setText(ref, value, key) {
  const k = key || ref.id
  if (ui.cached[k] === value) return
  ui.cached[k] = value
  ref.textContent = value
}

function zoneColor(v) {
  if (v >= 68) return '#ff4438'
  if (v >= 34) return '#ffb400'
  return '#ff8a3d'
}

function resetHud() {
  ui.cached = {}
  state.eventCount = 0
  el.eventLog.innerHTML = '<div class="event-empty">AWAITING IMPACT EVENT…</div>'
  el.impactBanner.classList.remove('show')
  state.bannerT = 0
  el.nitroTag.classList.remove('show')
  el.gaugeArc.style.strokeDasharray = '0 999'
  for (const z of [el.zoneFront, el.zoneRear, el.zoneLeft, el.zoneRight, el.zoneRoof]) {
    z.style.fill = 'rgba(255, 90, 31, 0.02)'
    z.style.stroke = 'rgba(255, 255, 255, 0.07)'
  }
  setText(el.damageValue, '0'); setText(el.integrityValue, '100%')
  el.damageStatus.textContent = 'INTACT'; el.damageStatus.className = 'status-ok'
  for (const b of [el.zoneBarFront, el.zoneBarRear, el.zoneBarLeft, el.zoneBarRight]) b.style.width = '0%'
  setText(el.speedValue, '0'); setText(el.peakForce, '0'); setText(el.peakG, '0.0')
  setText(el.peakDelta, '0'); setText(el.crushDepth, '0'); setText(el.hudTime, '00:00.00')
}

function updateHudLive(dt) {
  const hero = state.hero
  if (!hero) return
  const car = hero.car
  // speed + gauge every frame
  const kmh = Math.abs(hero.forwardSpeed) * 3.6
  setText(el.speedValue, String(Math.round(kmh)))
  const frac = clamp(kmh / GAUGE_MAX, 0, 1)
  el.gaugeArc.style.strokeDasharray = `${(frac * GAUGE_LEN).toFixed(1)} 999`
  setText(el.gearLabel, hero.forwardSpeed < -0.4 ? 'R' : 'D')
  const modeTxt = hero.mode === 'hero-free' ? (hero.nitroActive ? 'NITRO' : hero.offroad ? 'OFF-ROAD' : 'FREE ROAM') : 'AUTO RUN'
  setText(el.driveMode, modeTxt)
  setText(el.powerReadout, `PWR ${Math.round((hero.throttle || 0) * 100)}%`)
  el.nitroTag.classList.toggle('show', !!hero.nitroActive)

  // throttle slower DOM updates
  ui.telemetryAcc += dt
  if (ui.telemetryAcc < 0.06) return
  ui.telemetryAcc = 0
  setText(el.hudTime, formatClock(state.runTime))
  updatePeakCrush()
  setText(el.peakForce, String(Math.round(state.peakForce)))
  setText(el.peakG, state.peakG.toFixed(1))
  setText(el.peakDelta, String(Math.round(state.peakDelta)))
  setText(el.crushDepth, String(Math.round(state.crush)))

  const dmg = car.damage
  setText(el.damageValue, String(dmg))
  setText(el.integrityValue, `${Math.max(0, 100 - dmg)}%`)
  let status = 'INTACT', cls = 'status-ok'
  if (dmg >= 80) { status = 'TOTALED'; cls = 'status-danger' }
  else if (dmg >= 55) { status = 'CRITICAL'; cls = 'status-danger' }
  else if (dmg >= 25) { status = 'DAMAGED'; cls = 'status-warn' }
  else if (dmg >= 7) { status = 'STRESSED'; cls = 'status-warn' }
  if (ui.cached.dmgStatus !== status) {
    ui.cached.dmgStatus = status
    el.damageStatus.textContent = status
    el.damageStatus.className = cls
  }

  const z = car.zones
  const pairs = [[el.zoneBarFront, z.front], [el.zoneBarRear, z.rear], [el.zoneBarLeft, z.left], [el.zoneBarRight, z.right]]
  pairs.forEach(([bar, val]) => {
    const v = clamp(val, 0, 100)
    bar.style.width = v.toFixed(0) + '%'
    bar.style.background = zoneColor(v)
  })
  const svgZones = [[el.zoneFront, z.front], [el.zoneRear, z.rear], [el.zoneLeft, z.left], [el.zoneRight, z.right], [el.zoneRoof, z.roof]]
  for (const [node, val] of svgZones) {
    const v = clamp(val / 100, 0, 1)
    node.style.fill = `rgba(255, 90, 31, ${(0.03 + v * 0.6).toFixed(3)})`
    node.style.stroke = v > 0.2 ? `rgba(255, 142, 84, ${(0.25 + v * 0.65).toFixed(3)})` : 'rgba(255, 255, 255, 0.07)'
    node.style.strokeWidth = v > 0.2 ? '1.1' : '0.8'
  }
}

function updateBanner(dt) {
  if (state.bannerT > 0) {
    state.bannerT -= dt
    if (state.bannerT <= 0) el.impactBanner.classList.remove('show')
  }
}

// ---------------------------------------------------------------------------
// Result screen
// ---------------------------------------------------------------------------
function computeGrade(damage) {
  if (damage < 3) return { letter: 'D', cls: 'grade-d', label: 'NO SIGNIFICANT DAMAGE', sub: 'Clean sheet. Take it back out and hit something properly.' }
  if (damage >= 72) return { letter: 'A', cls: 'grade-a', label: 'CATASTROPHIC DEFORMATION', sub: 'The structure absorbed everything it had. There is nothing left to give.' }
  if (damage >= 46) return { letter: 'B', cls: 'grade-b', label: 'SEVERE DEFORMATION', sub: 'The crumple zone did its job. The panels will never buff out.' }
  if (damage >= 22) return { letter: 'C', cls: 'grade-c', label: 'MODERATE DAMAGE', sub: 'Bruised, bent and technically drivable — in a straight line.' }
  return { letter: 'D', cls: 'grade-d', label: 'LIGHT DAMAGE', sub: 'A love tap by Crash Lab standards. The barrier barely felt it.' }
}

function buildResultNote(hero, grade, airbags, partsLost, shatterCount, crackedCount) {
  const car = hero.car
  const lines = []
  if (car.damage < 3 && state.peakForce < 1) {
    lines.push('No impact registered — the specimen came back without a scratch. Line up the target and try again.')
  } else {
    const dmgTxt = car.damage >= 72 ? 'The body shell is folded past the firewall line.'
      : car.damage >= 46 ? 'The crumple zone is heavily compressed.' : 'Damage is localised around the impact point.'
    lines.push(`Peak load reached ${Math.round(state.peakForce)} kN (${state.peakG.toFixed(1)} g) with ${Math.round(state.crush)} cm of crush depth. ${dmgTxt}`)
  }
  const safety = []
  if (airbags) safety.push('airbags fired')
  if (shatterCount > 0) safety.push(`${shatterCount} pane${shatterCount > 1 ? 's' : ''} shattered`)
  else if (crackedCount > 0) safety.push(`glazing cracked in ${crackedCount} place${crackedCount > 1 ? 's' : ''}`)
  if (partsLost > 0) safety.push(`${partsLost} part${partsLost > 1 ? 's' : ''} tore loose`)
  if (state.fireSeen) safety.push('the engine bay caught fire')
  if (state.barrelCount > 0) safety.push(`${state.barrelCount} fuel barrel${state.barrelCount > 1 ? 's' : ''} detonated`)
  if (safety.length) lines.push(safety[0].charAt(0).toUpperCase() + safety.slice(0, 2).join(', ').slice(1) + (safety.length > 2 ? `, and ${safety[safety.length - 1]}.` : '.'))
  return lines.join(' ')
}

function finishTest() {
  if (state.screen !== 'running') return
  const hero = state.hero
  if (!hero) return
  const car = hero.car
  updatePeakCrush()
  state.screen = 'result'
  state.resultT = 0
  state.resultStartAngle = Math.atan2(cam.actualPos.x - hero.pos.x, cam.actualPos.z - hero.pos.z)
  setTouchVisible()
  sound.setScreech(0)
  sound.updateEngine(0, 0, false)

  const panes = car.glassPanes
  const shatterCount = panes.filter(p => p.shattered).length
  const crackedCount = panes.filter(p => !p.shattered && p.impacts.length > 0).length
  const airbags = !!car.airbagsDeployed
  const partsLost = car.detachedCount
  const def = hero.def
  const sc = state.scenDef
  const grade = computeGrade(car.damage)

  el.resultCode.textContent = `// ${sc.no} · ${sc.name.toUpperCase()}`
  el.resultCar.textContent = `${def.name} · ${def.colors[state.paintIdx].name.toUpperCase()}`
  el.gradeLetter.textContent = grade.letter
  el.gradeLetter.className = 'grade ' + grade.cls
  el.gradeLabel.textContent = grade.label
  el.gradeSub.textContent = grade.sub
  el.resDamage.textContent = String(car.damage)
  el.resForce.textContent = String(Math.round(state.peakForce))
  el.resG.textContent = state.peakG.toFixed(1)
  el.resDelta.textContent = String(Math.round(state.peakDelta))
  el.resCrush.textContent = String(Math.round(state.crush))
  el.resAirbags.textContent = airbags ? 'DEPLOYED' : 'STOWED'
  el.resParts.textContent = String(partsLost)
  el.resGlass.textContent = shatterCount > 0 ? 'SHATTERED' : crackedCount > 0 ? 'CRACKED' : 'INTACT'
  const occ = state.peakG >= 40 ? 'CRITICAL' : state.peakG >= 24 ? 'HIGH' : state.peakG >= 12 ? 'MODERATE' : 'LOW'
  el.resOccupant.textContent = occ
  el.resultNote.textContent = buildResultNote(hero, grade, airbags, partsLost, shatterCount, crackedCount)

  el.result.classList.remove('is-hidden')
  el.result.setAttribute('aria-hidden', 'false')
  el.telemetryState.textContent = 'COMPLETE'
  el.telemetryState.className = 'status-ok'
  el.hudState.textContent = state.impactTime >= 0 ? 'COMPLETE' : 'NO IMPACT'
  addEvent('Test complete', false)
  sound.beep(520, 0.16, 0.07)
}

// ---------------------------------------------------------------------------
// Flow: start, countdown, pause, finish, back to lab
// ---------------------------------------------------------------------------
const COUNT_STEP = 0.82
const _lookShake = new THREE.Vector3()

function toast(msg, ms = 1600) {
  el.toast.textContent = msg
  el.toast.classList.add('show')
  clearTimeout(ui.toastTimer)
  ui.toastTimer = setTimeout(() => el.toast.classList.remove('show'), ms)
}

function setTouchVisible() {
  const on = isTouchDevice && state.screen === 'running'
  el.touch.classList.toggle('is-active', on)
  el.touch.classList.toggle('is-hidden', !on)
  el.touch.setAttribute('aria-hidden', on ? 'false' : 'true')
  if (!on) {
    for (const k of Object.keys(state.touch)) state.touch[k] = false
    for (const b of el.touch.querySelectorAll('.is-down')) b.classList.remove('is-down')
  }
}

function setOverlay(node, open) {
  node.classList.toggle('is-hidden', !open)
  node.setAttribute('aria-hidden', open ? 'false' : 'true')
}

function hideShowroomUI() {
  clearTimeout(ui.showroomTimer)
  el.showroom.classList.add('leaving')
  el.showroom.setAttribute('aria-hidden', 'true')
  ui.showroomTimer = setTimeout(() => { if (state.screen !== 'showroom') el.showroom.classList.add('is-hidden') }, 430)
}

function restoreShowroomUI() {
  clearTimeout(ui.showroomTimer)
  el.showroom.classList.remove('is-hidden', 'leaving')
  el.showroom.setAttribute('aria-hidden', 'false')
}

function showCountStep(i) {
  const auto = !!state.scenario?.auto
  const sc = state.scenDef
  const labels = auto ? ['HOLD ON', 'ENGINE READY', 'BRACE FOR IMPACT'] : ['HOLD ON', 'ENGINE READY', 'FIND THE THROTTLE']
  if (i >= 3) {
    el.countdownKicker.textContent = auto ? 'AUTO RUN · LIVE' : 'FREE ROAM · LIVE'
    el.countdownNum.textContent = 'GO'
    el.countdownNum.classList.add('go')
    el.countdownText.textContent = auto ? 'AUTO THROTTLE ENGAGED' : 'YOU HAVE THE WHEEL'
  } else {
    el.countdownKicker.textContent = `${sc.no} · ${sc.name.toUpperCase()} · ${auto ? 'AUTO RUN' : 'FREE ROAM'}`
    el.countdownNum.textContent = String(3 - i)
    el.countdownNum.classList.remove('go')
    el.countdownText.textContent = labels[i]
  }
  el.countdownNum.style.animation = 'none'
  void el.countdownNum.offsetWidth
  el.countdownNum.style.animation = ''
  sound.beep(i >= 3 ? 880 : 440, i >= 3 ? 0.3 : 0.13, 0.085)
}

function startTest() {
  sound.init()
  clearTimeout(ui.flashTimer)
  el.impactFlash.classList.remove('flash')
  if (ui.helpOpen) { ui.helpOpen = false; setOverlay(el.help, false) }
  ui.helpResume = null

  teardownScenario()
  env.setShowroom(false)
  if (showCar) showCar.group.visible = false
  setupScenario()

  state.screen = 'countdown'
  state.countdownT = 0
  state.countdownStep = -1
  state.goT = -1
  state.runTime = 0
  state.simTime = 0
  state.impactTime = -1
  state.lastMainLog = -9
  state.peakForce = 0
  state.peakG = 0
  state.peakDelta = 0
  state.crush = 0
  state.barrelCount = 0
  state.fireSeen = false
  state.shake = 0
  state.bannerT = 0
  state.pausedFrom = null
  state.pendingExplosions = []
  cam.mode = 0
  cam.cineInit = false
  el.camLabel.textContent = CAM_LABELS[cam.mode]

  const h = state.hero, f = h.forward(), r = h.right()
  cam.chasePos.set(h.pos.x - f.x * 7.6, 2.9, h.pos.z - f.z * 7.6)
  cam.chaseLook.set(h.pos.x + f.x * 2.0, 0.95, h.pos.z + f.z * 2.0)
  cam.cinePos.copy(cam.chasePos); cam.cineLook.copy(cam.chaseLook)
  cam.introPos.set(h.pos.x + f.x * 4.9 + r.x * 3.25, 1.52, h.pos.z + f.z * 4.9 + r.z * 3.25)
  cam.introLook.set(h.pos.x + f.x * 0.75, 0.82, h.pos.z + f.z * 0.75)
  cam.actualPos.copy(cam.introPos); cam.actualLook.copy(cam.introLook); cam.fov = 41

  hideShowroomUI()
  setOverlay(el.result, false)
  setOverlay(el.pause, false)
  el.hud.classList.remove('is-hidden')
  el.hud.setAttribute('aria-hidden', 'false')
  el.slowBtn.classList.toggle('is-on', state.slowmo)
  el.hudState.textContent = 'STANDBY'
  el.telemetryState.textContent = 'STANDBY'
  el.telemetryState.className = ''
  resetHud()
  state.eventCount = 0
  el.eventLog.innerHTML = '<div class="event-empty">AWAITING IMPACT EVENT…</div>'
  el.countdown.classList.remove('is-hidden')
  el.countdown.setAttribute('aria-hidden', 'false')
  setTouchVisible()
  if (document.activeElement?.blur) document.activeElement.blur()
  updateHudLive(0)
}

function updateCountdown(dtReal) {
  state.countdownT += dtReal
  const idx = Math.min(2, Math.floor(state.countdownT / COUNT_STEP))
  if (idx !== state.countdownStep) {
    state.countdownStep = idx
    showCountStep(idx)
  }
  if (state.countdownT >= COUNT_STEP * 3) {
    showCountStep(3)
    beginRunning()
  }
}

function beginRunning() {
  state.screen = 'running'
  state.goT = 0
  state.runTime = 0
  state.simTime = 0
  state.lastMainLog = -9
  el.hudState.textContent = 'LIVE'
  el.telemetryState.textContent = 'LIVE'
  el.telemetryState.className = 'status-ok'
  setTouchVisible()
  flashScreen()
}

function pauseTest() {
  if (ui.helpOpen) return
  if (state.screen !== 'running' && state.screen !== 'countdown') return
  state.pausedFrom = state.screen
  state.screen = 'paused'
  setOverlay(el.pause, true)
  setTouchVisible()
  for (const k of Object.keys(state.touch)) state.touch[k] = false
  state.keys.clear()
  sound.setScreech(0)
  sound.updateEngine(0, 0, false)
}

function resumeTest() {
  if (state.screen !== 'paused') return
  if (ui.helpOpen) return
  state.screen = state.pausedFrom || 'running'
  state.pausedFrom = null
  setOverlay(el.pause, false)
  setTouchVisible()
  if (state.screen === 'running') el.slowBtn.classList.toggle('is-on', state.slowmo)
}

function backToLab() {
  teardownScenario()
  state.screen = 'showroom'
  state.pausedFrom = null
  state.pendingExplosions = []
  state.runTime = 0
  state.impactTime = -1
  state.shake = 0
  document.body.dataset.auto = '0'
  env.setShowroom(true)
  if (!showCar) createShowCar()
  showCar.group.visible = true
  setOverlay(el.result, false)
  setOverlay(el.pause, false)
  setOverlay(el.help, false)
  ui.helpOpen = false; ui.helpResume = null
  el.hud.classList.add('is-hidden')
  el.hud.setAttribute('aria-hidden', 'true')
  el.countdown.classList.add('is-hidden')
  el.impactBanner.classList.remove('show')
  setTouchVisible()
  restoreShowroomUI()
  sound.setScreech(0)
  sound.updateEngine(0, 0, false)
  state.keys.clear()
  show.idle = 0
  updateCarInfo()
  updateScenarioInfo()
  setMenuStep(2, { silent: true })
}

function toggleSlow() {
  state.slowmo = !state.slowmo
  el.slowBtn.classList.toggle('is-on', state.slowmo)
  toast(state.slowmo ? 'SLOW MOTION · 30% SPEED' : 'SLOW MOTION OFF')
  sound.beep(state.slowmo ? 300 : 520, 0.09, 0.05)
}

function cycleCamera() {
  if (state.screen !== 'running') return
  cam.mode = (cam.mode + 1) % CAM_LABELS.length
  el.camLabel.textContent = CAM_LABELS[cam.mode]
  cam.cineInit = false
  toast(`CAMERA · ${CAM_LABELS[cam.mode]}`)
  sound.beep(620, 0.06, 0.05)
}

function toggleMute() {
  sound.init()
  const m = !sound.muted
  sound.setMuted(m)
  try { localStorage.setItem('crashlab-muted', m ? '1' : '0') } catch {}
  el.soundBtn.classList.toggle('is-off', m)
  toast(m ? 'AUDIO MUTED' : 'AUDIO ON')
}

function openHelp() {
  if (ui.helpOpen) return
  ui.helpOpen = true
  setOverlay(el.help, true)
  if (state.screen === 'running' || state.screen === 'countdown') {
    ui.helpResume = state.screen
    state.pausedFrom = state.screen
    state.screen = 'paused'
    setTouchVisible()
    state.keys.clear()
    sound.setScreech(0)
    sound.updateEngine(0, 0, false)
  }
}

function closeHelp() {
  if (!ui.helpOpen) return
  ui.helpOpen = false
  setOverlay(el.help, false)
  if (ui.helpResume) {
    const target = ui.helpResume
    ui.helpResume = null
    if (state.screen === 'paused') {
      state.screen = target
      state.pausedFrom = null
      setTouchVisible()
    }
  }
}

// ---------------------------------------------------------------------------
// Input
// ---------------------------------------------------------------------------
function applyInputs(hero) {
  const K = state.keys, T = state.touch
  const left = K.has('KeyA') || K.has('ArrowLeft') || T.left
  const right = K.has('KeyD') || K.has('ArrowRight') || T.right
  const gas = K.has('KeyW') || K.has('ArrowUp') || T.gas
  const brake = K.has('KeyS') || K.has('ArrowDown') || T.brake
  const hb = K.has('Space') || T.handbrake
  const nitro = K.has('ShiftLeft') || K.has('ShiftRight') || T.nitro
  // Positive steer angle turns left (matches wheel rotation.y and positive yaw omega).
  hero.input.steer = (left ? 1 : 0) - (right ? 1 : 0)
  if (hero.mode === 'hero-free') {
    hero.input.throttle = gas ? 1 : 0
    hero.input.brake = brake ? 1 : 0
    hero.input.handbrake = hb ? 1 : 0
    hero.input.nitro = !!nitro
  } else {
    hero.input.throttle = 0
    hero.input.brake = 0
    hero.input.handbrake = 0
    hero.input.nitro = false
  }
}

window.addEventListener('keydown', (e) => {
  const tag = e.target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  const code = e.code
  const k = e.key.toLowerCase()
  if (state.screen === 'running' && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) e.preventDefault()
  if (e.repeat) return
  state.keys.add(code)
  sound.init()

  if (code === 'KeyM') { toggleMute(); return }
  if (code === 'Escape') {
    if (ui.helpOpen) closeHelp()
    else if (state.screen === 'paused') resumeTest()
    else if (state.screen === 'running' || state.screen === 'countdown') pauseTest()
    else if (state.screen === 'result') backToLab()
    else if (state.screen === 'showroom' && state.menuStep > 0) setMenuStep(state.menuStep - 1)
    return
  }
  if (k === 'p' || k === 'P') {
    if (state.screen === 'running' || state.screen === 'countdown') pauseTest()
    else if (state.screen === 'paused') resumeTest()
    return
  }
  if (k === '?' || (k === '/' && e.shiftKey)) { if (ui.helpOpen) closeHelp(); else openHelp(); return }
  if (code === 'KeyH') { if (ui.helpOpen) closeHelp(); else openHelp(); return }

  if (code === 'KeyC') { cycleCamera(); return }
  if (code === 'KeyT') { if (state.screen === 'running') toggleSlow(); return }
  if (code === 'KeyR') {
    if (state.screen === 'running' || state.screen === 'paused' || state.screen === 'result' || state.screen === 'countdown') { if (ui.helpOpen) closeHelp(); startTest() }
    return
  }
  if (state.screen === 'showroom' && state.menuStep === 1 && (code === 'ArrowLeft' || code === 'ArrowRight')) {
    selectCar(code === 'ArrowLeft' ? -1 : 1)
    return
  }
  if (code === 'KeyE' || code === 'Enter') {
    if (ui.helpOpen) { closeHelp(); return }
    if (state.screen === 'showroom' && code === 'Enter') { advanceMenu(); return }
    if (state.screen === 'paused' && code === 'Enter') { resumeTest(); return }
    if (state.screen === 'result' && code === 'Enter') { startTest(); return }
    if (state.screen === 'running' && code === 'KeyE') { finishTest(); return }
  }
})

window.addEventListener('keyup', (e) => { state.keys.delete(e.code) })
window.addEventListener('blur', () => {
  state.keys.clear()
  for (const k of Object.keys(state.touch)) state.touch[k] = false
  for (const b of el.touch.querySelectorAll('.is-down')) b.classList.remove('is-down')
})
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseTest() })

// touch controls
for (const btn of el.touch.querySelectorAll('.touch-btn')) {
  const action = btn.dataset.action
  const down = (e) => {
    e.preventDefault()
    sound.init()
    btn.classList.add('is-down')
    state.touch[action] = true
    try { btn.setPointerCapture(e.pointerId) } catch {}
  }
  const up = (e) => {
    e?.preventDefault?.()
    btn.classList.remove('is-down')
    state.touch[action] = false
  }
  btn.addEventListener('pointerdown', down)
  btn.addEventListener('pointerup', up)
  btn.addEventListener('pointercancel', up)
  btn.addEventListener('lostpointercapture', up)
  btn.addEventListener('contextmenu', (e) => e.preventDefault())
}

// showroom turntable drag
el.canvas.addEventListener('pointerdown', (e) => {
  sound.init()
  if (state.screen !== 'showroom') return
  show.dragging = true
  show.lastX = e.clientX
  show.idle = 0
  try { el.canvas.setPointerCapture(e.pointerId) } catch {}
})
window.addEventListener('pointermove', (e) => {
  if (!show.dragging) return
  const dx = e.clientX - show.lastX
  show.lastX = e.clientX
  show.angle += dx * 0.0072
  show.target = show.angle
  show.idle = 0
  if (showCar) showCar.group.rotation.y = show.angle
})
const endDrag = () => { show.dragging = false }
window.addEventListener('pointerup', endDrag)
window.addEventListener('pointercancel', endDrag)

// global click: unlock audio + subtle UI tick
window.addEventListener('pointerdown', (e) => {
  sound.init()
  if (e.target?.closest?.('button') && !e.target.closest('#touch')) sound.click()
}, true)

// UI buttons
el.titleStartBtn.addEventListener('click', () => setMenuStep(1))
el.vehicleBackBtn.addEventListener('click', () => setMenuStep(0))
el.vehicleNextBtn.addEventListener('click', () => setMenuStep(2))
el.crashBackBtn.addEventListener('click', () => setMenuStep(1))
el.crashCarChange.addEventListener('click', () => setMenuStep(1))
for (const b of el.railSteps) b.addEventListener('click', () => setMenuStep(Number(b.dataset.goto)))
el.prevCar.addEventListener('click', () => selectCar(-1))
el.nextCar.addEventListener('click', () => selectCar(1))
el.startBtn.addEventListener('click', () => startTest())
el.soundBtn.addEventListener('click', () => toggleMute())
el.helpBtn.addEventListener('click', () => { if (ui.helpOpen) closeHelp(); else openHelp() })
el.helpCloseBtn.addEventListener('click', () => closeHelp())
el.slowBtn.addEventListener('click', () => toggleSlow())
el.camBtn.addEventListener('click', () => cycleCamera())
el.endBtn.addEventListener('click', () => finishTest())
el.pauseBtn.addEventListener('click', () => pauseTest())
el.resumeBtn.addEventListener('click', () => resumeTest())
el.restartBtn.addEventListener('click', () => startTest())
el.quitBtn.addEventListener('click', () => backToLab())
el.againBtn.addEventListener('click', () => startTest())
el.labBtn.addEventListener('click', () => backToLab())

// overlay backdrop click to close help only (pause/result stay modal)
el.help.addEventListener('pointerdown', (e) => { if (e.target === el.help) closeHelp() })

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------
function gameCamGoal(dt, smoothOn) {
  const hero = state.hero
  if (!hero) return null
  const px = hero.pos.x, pz = hero.pos.z
  const f = hero.forward(), r = hero.right()
  const spd = Math.min(70, Math.abs(hero.forwardSpeed))
  const data = state.scenario
  const t = state.simTime

  if (cam.mode === 0) {
    const dist = 6.9 + spd * 0.085
    const h = 2.7 + spd * 0.018
    _v1.set(px - f.x * dist, h, pz - f.z * dist)
    _v2.set(px + f.x * (1.6 + spd * 0.10), 0.9 + (hero.car.bounce || 0) * 0.5, pz + f.z * (1.6 + spd * 0.10))
    if (smoothOn) {
      cam.chasePos.lerp(_v1, 1 - Math.exp(-4.0 * dt))
      cam.chaseLook.lerp(_v2, 1 - Math.exp(-7.0 * dt))
    } else { cam.chasePos.copy(_v1); cam.chaseLook.copy(_v2) }
    return { pos: cam.chasePos, look: cam.chaseLook, fov: 46 + Math.min(10, spd * 0.16) }
  }

  if (cam.mode === 1) {
    if (!data.auto) {
      _v1.set(px - f.x * 4.2 - r.x * 6.6, 2.35, pz - f.z * 4.2 - r.z * 6.6)
      _v2.set(px + f.x * 1.2, 0.88, pz + f.z * 1.2)
      if (!cam.cineInit) { cam.cinePos.copy(_v1); cam.cineLook.copy(_v2); cam.cineInit = true }
      cam.cinePos.lerp(_v1, 1 - Math.exp(-2.7 * dt))
      cam.cineLook.lerp(_v2, 1 - Math.exp(-5.5 * dt))
      return { pos: cam.cinePos, look: cam.cineLook, fov: 44 }
    }
    const c = data.cineCam, l = data.cineLook
    _v1.set(
      c.x + Math.sin(t * 0.23 + 0.6) * 0.35,
      c.y + Math.sin(t * 0.41 + 1.1) * 0.12,
      c.z + Math.cos(t * 0.19) * 0.25
    )
    _v2.set(l.x, l.y, l.z)
    return { pos: _v1, look: _v2, fov: 39 }
  }

  // hood camera
  const zc = hero.def.hood[0] + 0.16
  const yTop = hero.car.loft.sample(zc).yTop
  hero.car.group.updateMatrixWorld(true)
  _v1.set(0, yTop + 0.3, zc).applyMatrix4(hero.car.group.matrixWorld)
  _v2.set(0, yTop + 0.16, zc + 12).applyMatrix4(hero.car.group.matrixWorld)
  return { pos: _v1, look: _v2, fov: 62 + Math.min(9, spd * 0.12) }
}

const _camPos = new THREE.Vector3()
const _camLook = new THREE.Vector3()

function applyCamera(dtReal) {
  let pos = _camPos, look = _camLook, fov = cam.fov
  const mode = state.screen

  if (mode === 'showroom') {
    const wide = camera.aspect > 1.15
    const portrait = camera.aspect < 0.82
    _v1.set(wide ? 6.3 : (portrait ? 3.1 : 5.0), wide ? 2.55 : 2.9, wide ? 8.15 : (portrait ? 11.5 : 9.0))
    _v2.set(wide ? -2.85 : 0, wide ? 0.76 : (portrait ? 0.42 : 0.75), wide ? -0.75 : 0)
    const k = 1 - Math.exp(-3.5 * dtReal)
    cam.actualPos.lerp(_v1, k)
    cam.actualLook.lerp(_v2, k)
    cam.fov = damp(cam.fov, 35, 3.5, dtReal)
    pos = cam.actualPos; look = cam.actualLook; fov = cam.fov
  } else if (mode === 'countdown') {
    const goal = gameCamGoal(dtReal, true)
    if (goal) {
      const k = smooth(clamp(state.countdownT / 2.25, 0, 1))
      cam.actualPos.lerpVectors(cam.introPos, goal.pos, k)
      cam.actualLook.lerpVectors(cam.introLook, goal.look, k)
      cam.fov = lerp(41, goal.fov, k)
    }
    pos = cam.actualPos; look = cam.actualLook; fov = cam.fov
  } else if (mode === 'running') {
    const goal = gameCamGoal(dtReal, true)
    if (goal) {
      cam.actualPos.copy(goal.pos)
      cam.actualLook.copy(goal.look)
      cam.fov = damp(cam.fov, goal.fov, 3.0, dtReal)
    }
    pos = cam.actualPos; look = cam.actualLook; fov = cam.fov
  } else if (mode === 'result') {
    state.resultT += dtReal
    const h = state.hero
    if (h) {
      const a = state.resultStartAngle + 0.25 + state.resultT * 0.14
      const rad = 7.6 - Math.min(1.7, state.resultT * 0.1)
      _v1.set(h.pos.x + Math.sin(a) * rad, 2.6 + Math.sin(state.resultT * 0.23) * 0.25, h.pos.z + Math.cos(a) * rad)
      _v2.set(h.pos.x + Math.sin(h.yaw) * 0.5, 0.78, h.pos.z + Math.cos(h.yaw) * 0.5)
      cam.actualPos.lerp(_v1, 1 - Math.exp(-1.5 * dtReal))
      cam.actualLook.lerp(_v2, 1 - Math.exp(-2.4 * dtReal))
      cam.fov = damp(cam.fov, 40, 1.5, dtReal)
    }
    pos = cam.actualPos; look = cam.actualLook; fov = cam.fov
  } else { // paused
    pos = cam.actualPos; look = cam.actualLook; fov = cam.fov
  }

  state.shake *= Math.exp(-4.2 * dtReal)
  if (state.shake < 0.002) state.shake = 0
  const s = (mode === 'showroom' || mode === 'paused' || mode === 'countdown') ? 0 : state.shake
  const tm = state.elapsed

  _camPos.copy(pos)
  _camLook.copy(look)
  if (s > 0.001) {
    _camPos.x += (Math.sin(tm * 49) + Math.sin(tm * 83) * 0.5) * s * 0.1
    _camPos.y += (Math.sin(tm * 61 + 1) + Math.sin(tm * 97) * 0.5) * s * 0.085
    _camPos.z += Math.sin(tm * 71 + 2) * s * 0.07
    _camLook.x += Math.sin(tm * 57 + 0.7) * s * 0.14
    _camLook.y += Math.sin(tm * 67 + 2) * s * 0.12
    _camLook.z += Math.sin(tm * 53 + 1) * s * 0.1
  }
  camera.position.copy(_camPos)
  camera.lookAt(_camLook)
  if (Math.abs(camera.fov - fov) > 0.01) {
    camera.fov = fov
    camera.updateProjectionMatrix()
  }
  fx.setViewport(renderer.domElement.height, camera.fov)
}

// ---------------------------------------------------------------------------
// Frame update
// ---------------------------------------------------------------------------
function updateCountdownAudio() {
  const rev = 0.3 + 0.28 * Math.max(0, Math.sin(state.countdownT * 11))
  sound.updateEngine(0, rev, true, 1)
  sound.setScreech(0)
}

function updateRunning(dtReal) {
  const hero = state.hero
  if (!hero) return

  if (state.goT >= 0) {
    state.goT += dtReal
    if (state.goT > 0.74) {
      el.countdown.classList.add('is-hidden')
      el.countdown.setAttribute('aria-hidden', 'true')
      state.goT = -1
    }
  }
  updateBanner(dtReal)

  const dtSim = dtReal * (state.slowmo ? 0.3 : 1)
  applyInputs(hero)

  // delayed target launches (crossing traffic timing)
  for (const v of state.vehicles) {
    if (v._delay !== undefined) {
      if (state.runTime >= v._delay) { v._delay = undefined; v.targetSpeed = v._targetSpeed; v.autoCut = false }
      else { v.autoCut = true; v.targetSpeed = 0 }
    }
  }

  const sub = Math.max(1, Math.ceil(dtSim / 0.0175))
  const h = dtSim / sub
  for (let i = 0; i < sub; i++) stepPhysics(state.vehicles, state.scenario.obstacles, h, state.simTime, physicsCallbacks)
  state.simTime += dtSim
  state.runTime += dtSim

  updatePendingExplosions()

  for (const v of state.vehicles) {
    v.car.worldVelocity.x = v.vel.x
    v.car.worldVelocity.z = v.vel.z
    updateVehicleVisual(v, dtSim)
  }
  fx.update(dtSim, state.simTime, state.vehicles)

  if (hero.car.zones.front > 82) state.fireSeen = true
  updatePeakCrush()

  const auto = state.scenario.auto
  const spd = Math.abs(hero.forwardSpeed)
  if (auto) {
    if (state.impactTime >= 0) {
      const since = state.runTime - state.impactTime
      if ((since > 2.7 && spd < 1.6) || since > 4.9 || state.runTime > 26) { finishTest(); return }
    } else if (state.runTime > 5 && spd < 0.55) { finishTest(); return }
    else if (state.runTime > 21) { finishTest(); return }
  }
}

function updateResult(dtReal) {
  const ds = dtReal * 0.55
  for (const v of state.vehicles) updateVehicleVisual(v, ds)
  fx.update(ds, state.elapsed, state.vehicles)
  updateBanner(dtReal)
}

function updateAudio(dtReal) {
  ui.audioAcc += dtReal
  if (ui.audioAcc < 0.08) return
  ui.audioAcc = 0
  const hero = state.hero
  if (state.screen === 'running' && hero) {
    const load = 1 - Math.min(0.5, hero.car.damage / 200)
    sound.updateEngine(hero.forwardSpeed, hero.throttle, true, load)
    const screech = hero.slip * (hero.offroad ? 0.3 : 1) + (hero.handbrake > 0.5 && Math.abs(hero.forwardSpeed) > 3 ? 5 : 0)
    sound.setScreech(screech)
  } else if (state.screen === 'countdown') {
    updateCountdownAudio()
  } else {
    sound.updateEngine(0, 0, false)
    sound.setScreech(0)
  }
}

function updateClock() {
  const now = new Date()
  const sec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()
  if (sec === ui.lastClockSec) return
  ui.lastClockSec = sec
  el.clock.textContent = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`
}

function updateShowroom(dtReal) {
  if (!show.dragging) {
    show.idle += dtReal
    if (show.idle > 2.6) show.target += dtReal * 0.16
  }
  show.angle = damp(show.angle, show.target, 7, dtReal)
  if (showCar) showCar.group.rotation.y = show.angle
}

function update(dtReal) {
  state.elapsed += dtReal
  updateClock()

  if (state.screen === 'showroom') {
    updateShowroom(dtReal)
  } else if (state.screen === 'countdown') {
    updateCountdown(dtReal)
  } else if (state.screen === 'running') {
    updateRunning(dtReal)
  } else if (state.screen === 'result') {
    updateResult(dtReal)
  }

  applyCamera(dtReal)
  updateAudio(dtReal)
  if (state.hero) updateHudLive(dtReal)
}

let lastFrame = performance.now()
let debugFrozen = false
function frame(now) {
  requestAnimationFrame(frame)
  let dt = (now - lastFrame) / 1000
  lastFrame = now
  if (!(dt > 0)) dt = 1 / 60
  if (dt > 0.05) dt = 0.05
  if (!debugFrozen) update(dt)
  renderer.render(scene, camera)
}

// ---------------------------------------------------------------------------
// Resize / init
// ---------------------------------------------------------------------------
function onResize() {
  const w = innerWidth, h = innerHeight
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.6 : 2))
  renderer.setSize(w, h, false)
  camera.aspect = w / Math.max(1, h)
  camera.updateProjectionMatrix()
  fx.setViewport(renderer.domElement.height, camera.fov)
}
window.addEventListener('resize', onResize)
window.addEventListener('orientationchange', () => setTimeout(onResize, 150))

function init() {
  buildGaugeTicks()
  renderScenarioGrid()
  updateScenarioInfo()
  updateCarInfo()
  createShowCar(true)
  setMenuStep(0, { silent: true })
  resetHud()
  env.setShowroom(true)
  el.soundBtn.classList.toggle('is-off', sound.muted)
  el.slowBtn.classList.toggle('is-on', state.slowmo)
  el.camLabel.textContent = CAM_LABELS[0]
  document.body.dataset.auto = '0'
  setTouchVisible()
  onResize()
  updateClock()
  requestAnimationFrame(frame)
}

// Small debugging / automation hook (used by the test harness).
window.__crashlab = {
  state, cam, show, renderer, scene, camera,
  startTest, finishTest, pauseTest, resumeTest, backToLab, toggleSlow, cycleCamera,
  setMenuStep, advanceMenu, selectCarByIndex,
  // Advance the simulation without rendering (used by automated tests on slow software GL).
  advance(seconds, step = 0.05) {
    for (let t = 0; t < seconds - 1e-6; t += step) update(Math.min(step, seconds - t))
  },
  freeze(on = true) { debugFrozen = on },
  refreshCamera() { applyCamera(0.016); updateHudLive(0.016) },
  get hero() { return state.hero },
}

init()

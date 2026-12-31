// Fully synthesised soundscape: engine, tyres, impacts, glass and explosions.
export class SoundEngine {
  constructor() {
    this.ctx = null
    this.muted = false
    this.ready = false
    this.engine = null
    this.screech = null
    this.noiseBuf = null
  }

  init() {
    if (this.ready) { if (this.ctx.state === 'suspended') this.ctx.resume(); return }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      this.ctx = new AC()
    } catch { return }
    const ctx = this.ctx
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : .55
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 6; comp.attack.value = .004; comp.release.value = .22
    this.master.connect(comp); comp.connect(ctx.destination)
    // white noise buffer
    const len = ctx.sampleRate * 2
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    this.noiseBuf = buf
    this._buildLoops()
    this.ready = true
  }

  _buildLoops() {
    const ctx = this.ctx
    // engine: two detuned oscillators + sub
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'
    const o2 = ctx.createOscillator(); o2.type = 'square'
    const o3 = ctx.createOscillator(); o3.type = 'sine'
    const filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 420; filt.Q.value = 1.4
    const g = ctx.createGain(); g.gain.value = 0
    o1.connect(filt); o2.connect(filt); o3.connect(filt); filt.connect(g); g.connect(this.master)
    o1.start(); o2.start(); o3.start()
    this.engine = { o1, o2, o3, filt, g }
    // tyre screech noise
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 5.5
    const sg = ctx.createGain(); sg.gain.value = 0
    src.connect(bp); bp.connect(sg); sg.connect(this.master); src.start()
    this.screech = { sg, bp }
  }

  updateEngine(speed, throttle, active, load = 1) {
    if (!this.ready || !this.engine) return
    const t = this.ctx.currentTime
    const s = Math.abs(speed)
    const gear = Math.min(3, Math.floor(s / 17))
    const local = s - gear * 15.5
    const f = 62 + Math.max(0, local) * 6.2 + throttle * 24 + s * .9
    this.engine.o1.frequency.setTargetAtTime(f, t, .06)
    this.engine.o2.frequency.setTargetAtTime(f * 1.503, t, .06)
    this.engine.o2.detune.setTargetAtTime(Math.sin(performance.now() * .002) * 9, t, .05)
    this.engine.o3.frequency.setTargetAtTime(f * .5, t, .06)
    this.engine.filt.frequency.setTargetAtTime(260 + s * 34 + throttle * 520, t, .08)
    const target = active ? (.028 + throttle * .034 + s * .0008) * load : 0
    this.engine.g.gain.setTargetAtTime(target, t, .09)
  }

  setScreech(amount) {
    if (!this.ready || !this.screech) return
    const t = this.ctx.currentTime
    this.screech.sg.gain.setTargetAtTime(Math.min(.16, Math.max(0, amount) * .018), t, .06)
    this.screech.bp.frequency.setTargetAtTime(1250 + Math.min(1400, amount * 80), t, .1)
  }

  _noise(dur, { type = 'lowpass', freq = 1200, q = .7, gain = .5, sweepTo = null, attack = .006 } = {}) {
    if (!this.ready) return
    const ctx = this.ctx, now = ctx.currentTime
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true
    src.playbackRate.value = .8 + Math.random() * .4
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, now); f.Q.value = q
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(30, sweepTo), now + dur)
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(Math.max(.0002, gain), now + attack); g.gain.exponentialRampToValueAtTime(.0001, now + dur)
    src.connect(f); f.connect(g); g.connect(this.master)
    src.start(now, Math.random() * 1.5); src.stop(now + dur + .05)
  }

  _tone(freq, endFreq, dur, gain, type = 'sine') {
    if (!this.ready) return
    const ctx = this.ctx, now = ctx.currentTime
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, now); o.frequency.exponentialRampToValueAtTime(Math.max(15, endFreq), now + dur)
    const g = ctx.createGain(); g.gain.setValueAtTime(Math.max(.0002, gain), now); g.gain.exponentialRampToValueAtTime(.0001, now + dur)
    o.connect(g); g.connect(this.master); o.start(now); o.stop(now + dur + .03)
  }

  crash(strength, material = 'concrete') {
    if (!this.ready) return
    const s = Math.min(1.25, .25 + strength)
    this._noise(.55 + s * .45, { type: 'lowpass', freq: 2400 + s * 2400, sweepTo: 120, q: .8, gain: .55 * s })
    this._tone(95, 28, .45 + s * .25, .75 * s, 'sine')
    if (material === 'steel') {
      this._noise(.9, { type: 'bandpass', freq: 620, q: 7, gain: .3 * s })
      this._tone(210, 90, .7, .08 * s, 'triangle')
    } else if (material === 'car') {
      this._noise(.36, { type: 'bandpass', freq: 1700, q: 1.6, gain: .35 * s })
      this._tone(140, 55, .3, .22 * s, 'square')
    } else if (material === 'soft') {
      this._noise(.25, { type: 'lowpass', freq: 500, gain: .22 * s })
    } else {
      this._noise(.3, { type: 'bandpass', freq: 1100, q: .9, gain: .32 * s })
    }
  }

  glass() {
    if (!this.ready) return
    for (let i = 0; i < 7; i++) {
      setTimeout(() => {
        if (!this.ready) return
        this._noise(.16 + Math.random() * .2, { type: 'highpass', freq: 3800 + Math.random() * 3200, q: .6, gain: .16 + Math.random() * .12, attack: .001 })
        this._tone(4200 + Math.random() * 3600, 2400, .1 + Math.random() * .12, .035, 'triangle')
      }, i * 22 + Math.random() * 30)
    }
  }

  explosion() {
    if (!this.ready) return
    this._noise(1.4, { type: 'lowpass', freq: 2000, sweepTo: 70, q: .5, gain: 1.15 })
    this._tone(68, 22, 1.0, 1.0, 'sine')
    this._tone(140, 42, .35, .3, 'sawtooth')
  }

  click() { this._tone(640, 320, .06, .05, 'triangle') }
  beep(freq = 440, dur = .12, gain = .07) { this._tone(freq, freq, dur, gain, 'square') }

  setMuted(m) {
    this.muted = m
    if (this.ready) this.master.gain.setTargetAtTime(m ? 0 : .55, this.ctx.currentTime, .04)
  }
}

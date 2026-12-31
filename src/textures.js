import * as THREE from 'three'

export function canvasTexture(w, h, draw, opts = {}) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  draw(ctx, w, h)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = opts.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace
  tex.anisotropy = 8
  if (opts.repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(opts.repeat[0], opts.repeat[1])
  }
  tex.needsUpdate = true
  return tex
}

function mulberry(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function makeAsphaltTexture(seed = 7) {
  const rnd = mulberry(seed)
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#181b20'
    ctx.fillRect(0, 0, w, h)
    // broad tonal patches
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w, y = rnd() * h, r = 40 + rnd() * 120
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      const light = rnd() > 0.5
      g.addColorStop(0, light ? 'rgba(120,130,145,0.085)' : 'rgba(0,0,0,0.22)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    // aggregate speckles
    for (let i = 0; i < 12000; i++) {
      const x = rnd() * w, y = rnd() * h, s = rnd() * 1.8 + 0.4
      const v = 35 + Math.floor(rnd() * 95)
      ctx.fillStyle = `rgba(${v},${v + 4},${v + 10},${0.18 + rnd() * 0.4})`
      ctx.fillRect(x, y, s, s)
    }
    // tar seams / cracks
    ctx.lineCap = 'round'
    for (let i = 0; i < 7; i++) {
      let x = rnd() * w, y = rnd() * h
      ctx.beginPath(); ctx.moveTo(x, y)
      for (let k = 0; k < 14; k++) {
        x += (rnd() - 0.5) * 34; y += rnd() * 22
        ctx.lineTo(x, y)
      }
      ctx.strokeStyle = 'rgba(4,5,7,0.55)'; ctx.lineWidth = 1 + rnd() * 1.2; ctx.stroke()
    }
    // faint wet streaks
    for (let i = 0; i < 12; i++) {
      const x = rnd() * w
      const g = ctx.createLinearGradient(x, 0, x + 22, 0)
      g.addColorStop(0, 'rgba(130,155,190,0)')
      g.addColorStop(0.5, 'rgba(130,155,190,0.055)')
      g.addColorStop(1, 'rgba(130,155,190,0)')
      ctx.fillStyle = g
      ctx.fillRect(x, 0, 22, h)
    }
  }, { repeat: [1, 1] })
}

export function makeConcreteTexture(seed = 3) {
  const rnd = mulberry(seed)
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#6a6e73'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 80; i++) {
      const x = rnd() * w, y = rnd() * h, r = 20 + rnd() * 90
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      const d = rnd() > 0.45
      g.addColorStop(0, d ? 'rgba(25,28,32,0.16)' : 'rgba(200,204,210,0.10)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2)
    }
    for (let i = 0; i < 5000; i++) {
      const v = 90 + Math.floor(rnd() * 110)
      ctx.fillStyle = `rgba(${v},${v},${v},${0.08 + rnd() * 0.15})`
      ctx.fillRect(rnd() * w, rnd() * h, rnd() * 2.2, rnd() * 2.2)
    }
    // panel joints
    ctx.strokeStyle = 'rgba(18,20,24,0.6)'; ctx.lineWidth = 3
    ctx.strokeRect(1.5, 1.5, w - 3, h - 3)
    // drip stains
    for (let i = 0; i < 14; i++) {
      const x = rnd() * w, y = rnd() * h * 0.4, len = 40 + rnd() * 200
      const g = ctx.createLinearGradient(0, y, 0, y + len)
      g.addColorStop(0, 'rgba(20,22,26,0.3)'); g.addColorStop(1, 'rgba(20,22,26,0)')
      ctx.fillStyle = g; ctx.fillRect(x, y, 2 + rnd() * 8, len)
    }
  }, { repeat: [1, 1] })
}

export function makeHazardTexture(color = '#ffb400', bg = '#111318') {
  return canvasTexture(256, 64, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = color
    const step = 44
    for (let x = -h; x < w + h; x += step * 2) {
      ctx.beginPath()
      ctx.moveTo(x, h); ctx.lineTo(x + step, h); ctx.lineTo(x + step + h, 0); ctx.lineTo(x + h, 0); ctx.closePath(); ctx.fill()
    }
    // grime
    ctx.fillStyle = 'rgba(0,0,0,0.18)'
    for (let i = 0; i < 16; i++) ctx.fillRect(Math.random() * w, 0, 2 + Math.random() * 10, h)
  }, { repeat: [1, 1] })
}

export function makeSignTexture({ lines = [], bg = '#0d1015', accent = '#ff5a1f', border = '#ffb400', width = 512, height = 256, pattern = 'hazard' } = {}) {
  const rnd = mulberry(lines.join('|').length * 17 + 5)
  return canvasTexture(width, height, (ctx, w, h) => {
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h)
    // subtle panel texture
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = `rgba(255,255,255,${rnd() * 0.035})`
      ctx.fillRect(rnd() * w, rnd() * h, rnd() * 60, 1 + rnd() * 2)
    }
    if (pattern === 'hazard') {
      ctx.save(); ctx.fillStyle = accent
      for (let x = -h; x < w + h; x += 62) {
        ctx.beginPath(); ctx.moveTo(x, 18); ctx.lineTo(x + 30, 18); ctx.lineTo(x + 30 + 18, 0); ctx.lineTo(x + 18, 0); ctx.closePath(); ctx.fill()
      }
      ctx.restore()
    }
    if (border) {
      ctx.strokeStyle = border; ctx.lineWidth = 5; ctx.strokeRect(10, 10, w - 20, h - 20)
      ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 2; ctx.strokeRect(18, 18, w - 36, h - 36)
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    const n = lines.length
    lines.forEach((line, i) => {
      const size = line.size || Math.min(height * 0.42, (width * 0.86) / Math.max(4, line.text.length * 0.52))
      ctx.font = `${line.weight || 800} ${size}px ${line.font || '"Barlow Condensed", "Arial Narrow", sans-serif'}`
      if (line.italic) { ctx.save(); ctx.translate(w / 2 + (line.dx || 0), line.y ?? (h * (i + 0.5)) / n); ctx.transform(1, 0, -0.12, 1, 0, 0); ctx.fillStyle = line.color || '#f2efe8'; ctx.fillText(line.text, 0, 0); ctx.restore() }
      else { ctx.fillStyle = line.color || '#f2efe8'; ctx.fillText(line.text, w / 2 + (line.dx || 0), line.y ?? (h * (i + 0.5)) / n) }
      if (line.spacing) { /* handled naturally */ }
    })
  })
}

export function makePlateTexture(text = 'CL-042', sub = 'IMPACT LAB') {
  return canvasTexture(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#e9e6dc'; ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = '#1a1c20'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6)
    ctx.fillStyle = '#1b4fc4'; ctx.fillRect(0, 0, 34, h)
    ctx.fillStyle = '#f5c542'; ctx.beginPath(); ctx.arc(17, h / 2, 8, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#14161a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.font = '800 38px "Barlow Condensed", "Arial Narrow", sans-serif'
    ctx.fillText(text, w / 2 + 14, h / 2 + 2)
    ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.fillStyle = '#4b4f57'; ctx.fillText(sub, w - 50, h - 9)
  })
}

export function makeRadialTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  return canvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2)
    g.addColorStop(0, inner); g.addColorStop(0.4, inner.replace(/[\d.]+\)$/, '0.55)')); g.addColorStop(1, outer)
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
  })
}

export function makeContactShadowTexture() {
  return canvasTexture(256, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.save()
    ctx.translate(w / 2, h / 2)
    ctx.scale(1, 2)
    const g = ctx.createRadialGradient(0, 0, 10, 0, 0, w * 0.46)
    g.addColorStop(0, 'rgba(0,0,0,0.82)'); g.addColorStop(0.55, 'rgba(0,0,0,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w * 0.5, 0, Math.PI * 2); ctx.fill()
    ctx.restore()
  })
}

export function makeSkidTexture() {
  return canvasTexture(64, 64, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, 'rgba(8,8,9,0.0)'); g.addColorStop(0.2, 'rgba(8,8,9,0.72)'); g.addColorStop(0.8, 'rgba(8,8,9,0.72)'); g.addColorStop(1, 'rgba(8,8,9,0)')
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h)
    ctx.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.4})`
      ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 3, 1 + Math.random() * 4)
    }
  })
}

export function makeWindowGridTexture(cols = 8, rows = 4, litChance = 0.42, color = '#ffd28a') {
  const rnd = mulberry(cols * 31 + rows * 7)
  return canvasTexture(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#0b0e14'; ctx.fillRect(0, 0, w, h)
    const cw = w / cols, ch = h / rows
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const lit = rnd() < litChance
      ctx.fillStyle = lit ? color : '#141a24'
      ctx.globalAlpha = lit ? 0.55 + rnd() * 0.45 : 1
      ctx.fillRect(c * cw + cw * 0.18, r * ch + ch * 0.2, cw * 0.64, ch * 0.55)
    }
    ctx.globalAlpha = 1
  })
}

export function makeCarbonTexture() {
  return canvasTexture(64, 64, (ctx, w, h) => {
    ctx.fillStyle = '#111216'; ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#1f2128'
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      if ((x + y) % 2 === 0) ctx.fillRect(x * 8, y * 8, 8, 8)
      ctx.fillStyle = ((x + y) % 2 === 0) ? '#0c0d10' : '#1e2027'
    }
  }, { repeat: [3, 3] })
}

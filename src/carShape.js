import * as THREE from 'three'
import { RoundedBoxGeometry as RoundedBox } from 'three/addons/geometries/RoundedBoxGeometry.js'

const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const lerp = (a, b, t) => a + (b - a) * t

function pchipSlopes(xs, ys) {
  const n = xs.length
  const h = [], d = []
  for (let i = 0; i < n - 1; i++) { h[i] = xs[i + 1] - xs[i]; d[i] = (ys[i + 1] - ys[i]) / h[i] }
  const m = new Array(n).fill(0)
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0
    else {
      const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1]
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i])
    }
  }
  m[0] = d[0]; m[n - 1] = d[n - 2]
  return m
}

const PARAMS = ['w', 'yb', 'yBelt', 'yTop', 'wr', 'crown']

export function createLoft(def) {
  const keys = def.profile
  const zs = keys.map(k => k.z)
  const zmin = zs[0], zmax = zs[zs.length - 1]
  const tables = {}
  for (const p of PARAMS) tables[p] = { ys: keys.map(k => k[p]), m: pchipSlopes(zs, keys.map(k => k[p])) }

  function sample(z) {
    z = clamp(z, zmin, zmax)
    let i = 0
    while (i < keys.length - 2 && z > zs[i + 1]) i++
    const h = zs[i + 1] - zs[i]
    const t = clamp((z - zs[i]) / h, 0, 1)
    const t2 = t * t, t3 = t2 * t
    const h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2
    const out = { z }
    for (const p of PARAMS) {
      const T = tables[p]
      out[p] = h00 * T.ys[i] + h10 * h * T.m[i] + h01 * T.ys[i + 1] + h11 * h * T.m[i + 1]
    }
    out.w = Math.max(.12, out.w); out.wr = Math.max(.08, out.wr)
    out.yb = Math.max(.12, out.yb); out.crown = Math.max(.005, out.crown)
    return out
  }

  function ring(P) {
    const { w, yb, yBelt, yTop, wr, crown } = P
    const half = [
      [0, yb],
      [w * .54, yb],
      [w * .90, yb + .012],
      [w, lerp(yb, yBelt, .42)],
      [w, yBelt],
      [lerp(w, wr, .24), lerp(yBelt, yTop, .36)],
      [lerp(w, wr, .66), lerp(yBelt, yTop, .78)],
      [wr, yTop],
      [wr * .55, yTop + crown * .72],
      [0, yTop + crown],
    ]
    const pts = half.slice()
    for (let i = 8; i >= 1; i--) pts.push([-half[i][0], half[i][1]])
    pts.push(pts[0].slice())
    return pts // 19 points, closed seam
  }

  function surface(z, rIdx) {
    const pts = ring(sample(z))
    const rr = ((rIdx % 18) + 18) % 18
    const r0 = Math.floor(rr), f = rr - r0
    const a = pts[r0], b = pts[(r0 + 1) % 18]
    return new THREE.Vector3(lerp(a[0], b[0], f), lerp(a[1], b[1], f), z)
  }

  function normal(z, rIdx) {
    const dz = .025, dr = .22
    const dR = surface(z, rIdx + dr).sub(surface(z, rIdx - dr))
    const dZ = surface(z + dz, rIdx).sub(surface(z - dz, rIdx))
    return dR.cross(dZ).normalize()
  }

  function widthAt(z) { return sample(z).w }
  function topAt(z) { const s = sample(z); return s.yTop + s.crown }

  function buildBody(NS = 64, color) {
    const NR = 19
    const positions = new Float32Array(NS * NR * 3)
    const colors = new Float32Array(NS * NR * 3)
    const uvs = new Float32Array(NS * NR * 2)
    const indices = []
    for (let s = 0; s < NS; s++) {
      const z = lerp(zmin, zmax, s / (NS - 1))
      const P = sample(z)
      const pts = ring(P)
      for (let r = 0; r < NR; r++) {
        const i = s * NR + r
        positions[i * 3] = pts[r][0]; positions[i * 3 + 1] = pts[r][1]; positions[i * 3 + 2] = z
        colors[i * 3] = color.r; colors[i * 3 + 1] = color.g; colors[i * 3 + 2] = color.b
        uvs[i * 2] = s / (NS - 1); uvs[i * 2 + 1] = r / (NR - 1)
      }
    }
    for (let s = 0; s < NS - 1; s++) {
      for (let r = 0; r < NR - 1; r++) {
        const a = s * NR + r, b = s * NR + r + 1, c = (s + 1) * NR + r, d = (s + 1) * NR + r + 1
        indices.push(a, b, c, b, d, c)
      }
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    return geo
  }

  function buildStrip({ zA, zB, rA, rB, offset = .012, nz = 20, nr = 8, color = null, normalOffset = true }) {
    const positions = new Float32Array((nz + 1) * (nr + 1) * 3)
    const normals = new Float32Array((nz + 1) * (nr + 1) * 3)
    const uvs = new Float32Array((nz + 1) * (nr + 1) * 2)
    const colors = color ? new Float32Array((nz + 1) * (nr + 1) * 3) : null
    const indices = []
    const idx = (i, j) => i * (nr + 1) + j
    for (let i = 0; i <= nz; i++) {
      const z = lerp(zA, zB, i / nz)
      for (let j = 0; j <= nr; j++) {
        const r = lerp(rA, rB, j / nr)
        const n = normal(z, r)
        const p = surface(z, r)
        if (normalOffset) p.addScaledVector(n, offset)
        const k = idx(i, j)
        positions[k * 3] = p.x; positions[k * 3 + 1] = p.y; positions[k * 3 + 2] = p.z
        normals[k * 3] = n.x; normals[k * 3 + 1] = n.y; normals[k * 3 + 2] = n.z
        uvs[k * 2] = i / nz; uvs[k * 2 + 1] = j / nr
        if (colors) { colors[k * 3] = color.r; colors[k * 3 + 1] = color.g; colors[k * 3 + 2] = color.b }
      }
    }
    for (let i = 0; i < nz; i++) for (let j = 0; j < nr; j++) {
      const a = idx(i, j), b = idx(i, j + 1), c = idx(i + 1, j), d = idx(i + 1, j + 1)
      indices.push(a, b, c, b, d, c)
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
    if (colors) geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.setIndex(indices)
    return geo
  }

  return { zmin, zmax, sample, ring, surface, normal, widthAt, topAt, buildBody, buildStrip }
}

// RoundedBox geometry pre-translated into car-local coordinates (mesh stays at identity).
export function bakedRoundedBox(w, h, d, radius, x, y, z, seg = 3) {
  const geo = new RoundedBox(w, h, d, Math.min(radius, Math.min(w, h, d) * .48), seg)
  geo.translate(x, y, z)
  return geo
}

import React, { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks'

// Hero centrepiece: a field of points that assembles out of noise and then
// morphs between three forms — a sphere, a coil and a wave — one for each
// system ARXEN builds. Plain 2D canvas, no dependencies.

const TAU = Math.PI * 2
const CAMERA = 3.4
const HOLD = 5.5 // seconds a form rests before the next morph
const GREEN = '#92fb9e'
const BRIGHT = '#eafff0'

function seeded(seed) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

function buildForms(count) {
  const random = seeded(11)
  const noise = new Float32Array(count * 3)
  const sphere = new Float32Array(count * 3)
  const coil = new Float32Array(count * 3)
  const wave = new Float32Array(count * 3)
  const delay = new Float32Array(count)
  const phase = new Float32Array(count)

  const golden = Math.PI * (3 - Math.sqrt(5))
  const major = 0.82
  const minor = 0.36
  const around = Math.round(Math.sqrt(count * 2.2))
  const turns = Math.ceil(count / around)
  const cols = Math.round(Math.sqrt(count * 1.7))
  const rows = Math.ceil(count / cols)

  for (let i = 0; i < count; i++) {
    const j = i * 3

    // Scattered start: random directions, well outside the forms.
    const a = random() * TAU
    const b = Math.acos(2 * random() - 1)
    const d = 1.7 + random() * 1.9
    noise[j] = Math.sin(b) * Math.cos(a) * d
    noise[j + 1] = Math.cos(b) * d
    noise[j + 2] = Math.sin(b) * Math.sin(a) * d

    // Sphere: Fibonacci lattice.
    const y = 1 - (i / (count - 1)) * 2
    const ring = Math.sqrt(1 - y * y)
    sphere[j] = Math.cos(golden * i) * ring
    sphere[j + 1] = y
    sphere[j + 2] = Math.sin(golden * i) * ring

    // Coil: one continuous winding around a torus.
    const u = ((i % around) / around) * TAU
    const v = ((Math.floor(i / around) + (i % around) / around) / turns) * TAU
    coil[j] = (major + minor * Math.cos(v)) * Math.cos(u)
    coil[j + 1] = minor * Math.sin(v)
    coil[j + 2] = (major + minor * Math.cos(v)) * Math.sin(u)

    // Wave: a flat grid; height is animated every frame.
    wave[j] = ((i % cols) / (cols - 1) - 0.5) * 2.7
    wave[j + 1] = 0
    wave[j + 2] = (Math.floor(i / cols) / (rows - 1) - 0.5) * 1.8

    delay[i] = (i / count) * 0.38 + random() * 0.14
    phase[i] = random() * TAU
  }
  return { noise, sphere, coil, wave, delay, phase }
}

const waveHeight = (x, z, t) => Math.sin(x * 3.1 + t * 1.5) * 0.17 + Math.cos(z * 4.2 - t * 1.1) * 0.1

const rings = [
  { radius: 1.42, tilt: 1.2, roll: 0.28, speed: 0.32, offset: 0 },
  { radius: 1.66, tilt: 1.42, roll: -0.42, speed: -0.2, offset: 2.1 },
  { radius: 1.92, tilt: 0.92, roll: 0.62, speed: 0.13, offset: 4.2 },
]

const ORDER = ['sphere', 'coil', 'wave']

// `only` pins the field to one form; otherwise it cycles all three.
// `page` uses the smaller placement for inner page headers.
export default function SignalField({ onForm, only, page = false }) {
  const canvasRef = useRef(null)
  const onFormRef = useRef(onForm)
  onFormRef.current = onForm

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduce = prefersReducedMotion()
    const compact = window.matchMedia('(max-width: 900px)')

    let count = compact.matches ? 850 : 1500
    let forms = buildForms(count)
    const pick = (set) => (only ? [set[only]] : ORDER.map((name) => set[name]))
    let sequence = pick(forms)

    let width = 0
    let height = 0
    let cx = 0
    let cy = 0
    let radius = 0
    let frame = 0
    let running = false
    let last = 0
    let time = 0

    let from = reduce ? sequence[0] : forms.noise
    let to = sequence[0]
    let index = 0
    let morphStart = 0.1
    let morphLength = 2.6
    let nextAt = morphStart + morphLength * 1.52 + HOLD

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, px: -9999, py: -9999, inside: false }

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (compact.matches) {
        // Stacked layout: centre the form in the space between the nav and the headline.
        const top = 76
        const copy = canvas.parentElement.querySelector('.hero-copy')
        const bottom = copy ? copy.getBoundingClientRect().top - canvas.getBoundingClientRect().top : height * 0.42
        cx = width * 0.5
        cy = (top + bottom) / 2
        radius = Math.max(70, Math.min(width * 0.33, 170, (bottom - top) * 0.46))
      } else if (page) {
        cx = width * 0.78
        cy = height * 0.54
        radius = Math.min(width * 0.15, height * 0.3)
      } else {
        cx = width * 0.73
        cy = height * 0.47
        radius = Math.min(width * 0.19, height * 0.3)
      }
      const wanted = compact.matches ? 850 : 1500
      if (wanted !== count) {
        const fromIndex = sequence.indexOf(from)
        count = wanted
        forms = buildForms(count)
        sequence = pick(forms)
        from = fromIndex < 0 ? sequence[0] : sequence[fromIndex]
        to = sequence[index]
      }
      if (!running) draw(performance.now())
    }

    const advance = () => {
      from = to
      index = (index + 1) % sequence.length
      to = sequence[index]
      morphStart = time
      morphLength = 2.3
      nextAt = time + morphLength * 1.52 + HOLD
      onFormRef.current?.(index)
    }

    function draw(now) {
      const dt = Math.min(0.05, (now - last) / 1000) || 0
      last = now
      if (running) time += dt
      if (reduce) time = 20
      if (!reduce && sequence.length > 1 && time > nextAt) advance()

      pointer.x += (pointer.targetX - pointer.x) * 0.06
      pointer.y += (pointer.targetY - pointer.y) * 0.06

      ctx.clearRect(0, 0, width, height)

      const rotY = time * 0.17 + pointer.x * 0.6
      const rotX = 0.36 + pointer.y * 0.32
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const intro = reduce ? 1 : Math.min(1, time / 1.6)

      // Orbit rings with a travelling marker on each.
      ctx.lineWidth = 1
      for (const ring of rings) {
        const cosT = Math.cos(ring.tilt)
        const sinT = Math.sin(ring.tilt)
        const cosR = Math.cos(ring.roll)
        const sinR = Math.sin(ring.roll)
        const project = (angle) => {
          const rx = Math.cos(angle) * ring.radius
          const rz = Math.sin(angle) * ring.radius
          const y0 = -rz * sinT
          const z0 = rz * cosT
          const x0 = rx * cosR - y0 * sinR
          const y1 = rx * sinR + y0 * cosR
          const x1 = x0 * cosY + z0 * sinY
          const z1 = -x0 * sinY + z0 * cosY
          const y2 = y1 * cosX - z1 * sinX
          const z2 = y1 * sinX + z1 * cosX
          const scale = CAMERA / (CAMERA + z2)
          return [cx + x1 * radius * scale, cy + y2 * radius * scale, z2]
        }
        ctx.beginPath()
        for (let s = 0; s <= 96; s++) {
          const [x, y] = project((s / 96) * TAU)
          if (s === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.globalAlpha = 0.13 * intro
        ctx.strokeStyle = GREEN
        ctx.stroke()

        const [mx, my, mz] = project(time * ring.speed + ring.offset)
        const near = Math.min(1, Math.max(0.25, 0.6 - mz * 0.3))
        ctx.fillStyle = GREEN
        ctx.globalAlpha = 0.16 * near * intro
        ctx.beginPath()
        ctx.arc(mx, my, 8, 0, TAU)
        ctx.fill()
        ctx.globalAlpha = near * intro
        ctx.beginPath()
        ctx.arc(mx, my, 2.3, 0, TAU)
        ctx.fill()
      }

      // Points.
      ctx.globalCompositeOperation = 'lighter'
      const fromWave = from === forms.wave
      const toWave = to === forms.wave
      const scan = Math.sin(time * 0.75) * 1.3
      const reach = 130
      const { delay, phase } = forms
      let bright = false
      ctx.fillStyle = GREEN

      for (let i = 0; i < count; i++) {
        const j = i * 3
        const ax = from[j]
        const az = from[j + 2]
        const ay = fromWave ? waveHeight(ax, az, time) : from[j + 1]
        const bx = to[j]
        const bz = to[j + 2]
        const by = toWave ? waveHeight(bx, bz, time) : to[j + 1]

        let k = (time - morphStart - delay[i] * morphLength) / morphLength
        k = k < 0 ? 0 : k > 1 ? 1 : k
        const ease = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2
        const breathe = 1 + 0.022 * Math.sin(time * 1.1 + phase[i])

        const x = (ax + (bx - ax) * ease) * breathe
        const y = (ay + (by - ay) * ease) * breathe
        const z = (az + (bz - az) * ease) * breathe

        const x1 = x * cosY + z * sinY
        const z1 = -x * sinY + z * cosY
        const y1 = y * cosX - z1 * sinX
        const z2 = y * sinX + z1 * cosX
        const scale = CAMERA / (CAMERA + z2)
        let px = cx + x1 * radius * scale
        let py = cy + y1 * radius * scale

        if (pointer.inside) {
          const dx = px - pointer.px
          const dy = py - pointer.py
          const dist2 = dx * dx + dy * dy
          if (dist2 < reach * reach) {
            const dist = Math.sqrt(dist2) || 1
            const force = 1 - dist / reach
            px += (dx / dist) * force * force * 38
            py += (dy / dist) * force * force * 38
          }
        }

        let near = 0.5 - z2 * 0.42
        near = near < 0 ? 0 : near > 1 ? 1 : near
        const glow = Math.exp(-(y1 - scan) * (y1 - scan) * 55)
        const twinkle = 0.78 + 0.22 * Math.sin(time * 2.1 + phase[i] * 3)
        let alpha = ((0.13 + 0.72 * near * near) * twinkle + glow * 0.55) * intro
        if (alpha > 1) alpha = 1
        const size = (0.9 + near * 1.5 + glow * 1.1) * scale

        const wantBright = glow > 0.45
        if (wantBright !== bright) {
          bright = wantBright
          ctx.fillStyle = bright ? BRIGHT : GREEN
        }
        ctx.globalAlpha = alpha
        ctx.fillRect(px - size / 2, py - size / 2, size, size)
      }

      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      if (running) frame = requestAnimationFrame(draw)
    }

    const start = () => {
      if (running || reduce) return
      running = true
      last = performance.now()
      frame = requestAnimationFrame(draw)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
    }

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      pointer.px = event.clientX - rect.left
      pointer.py = event.clientY - rect.top
      pointer.inside = event.pointerType === 'mouse' && pointer.py >= 0 && pointer.py <= rect.height
      pointer.targetX = (pointer.px / rect.width - 0.5) * 2
      pointer.targetY = (pointer.py / rect.height - 0.5) * 2
    }
    const onPointerLeave = () => {
      pointer.inside = false
    }

    const resizeObserver = new ResizeObserver(layout)
    resizeObserver.observe(canvas)
    const viewObserver = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    viewObserver.observe(canvas)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)
    layout()
    document.fonts?.ready.then(layout) // headline height settles once the fonts are in

    return () => {
      stop()
      resizeObserver.disconnect()
      viewObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [only, page])

  return <canvas className="signal-field" ref={canvasRef} aria-hidden="true" />
}

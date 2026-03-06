<template>
  <canvas ref="canvas" class="rocket-canvas" aria-hidden="true" />
</template>

<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D
let raf    = 0
let lastTs = 0
let nextSpawn = 600   // мс до первой ракеты

const GRID        = 64
const TRAIL       = 100
const SPEED       = 4
const MAX_ROCKETS = 6

const COLORS = [
  { line: 'rgba(139,92,246,',  core: '#c4b5fd' },
  { line: 'rgba(45,212,191,',  core: '#99f6e4' },
  { line: 'rgba(167,139,250,', core: '#ede9fe' },
  { line: 'rgba(56,189,248,',  core: '#bae6fd' },
]

const DIRS: [number, number][] = [
  [ 1,  0],
  [-1,  0],
  [ 0,  1],
  [ 0, -1],
]

interface Rocket {
  x: number; y: number
  dx: number; dy: number
  trail: { x: number; y: number }[]
  color: typeof COLORS[0]
  alpha: number
}

const rockets: Rocket[] = []
let W = 0, H = 0

// ── Scroll tracking ──────────────────────────────────────
let lastScrollY  = 0
let scrollSpeed  = 0      // px/мс — абсолютная скорость скролла
let scrollBurst  = 0      // накопленный «долг» спавна от скролла
const BURST_THRESHOLD = 180  // px скролла → 1 дополнительная ракета

const onScroll = () => {
  const now  = performance.now()
  const dy   = Math.abs(window.scrollY - lastScrollY)
  scrollSpeed = dy
  lastScrollY = window.scrollY

  // Копим «долг» — каждые BURST_THRESHOLD px скролла выпускаем ракету
  scrollBurst += dy
  while (scrollBurst >= BURST_THRESHOLD) {
    scrollBurst -= BURST_THRESHOLD
    spawnRocket()
  }
}

// ── Spawn ────────────────────────────────────────────────
const snap = (v: number) => Math.round(v / GRID) * GRID

const spawnRocket = () => {
  if (rockets.length >= MAX_ROCKETS) return
  const [dx, dy] = DIRS[Math.floor(Math.random() * DIRS.length)]
  const color    = COLORS[Math.floor(Math.random() * COLORS.length)]

  let x: number, y: number

  if (dx === 1)       { x = -TRAIL;    y = snap(GRID + Math.random() * (H - GRID * 2)) }
  else if (dx === -1) { x = W + TRAIL; y = snap(GRID + Math.random() * (H - GRID * 2)) }
  else if (dy === 1)  { x = snap(GRID + Math.random() * (W - GRID * 2)); y = -TRAIL    }
  else                { x = snap(GRID + Math.random() * (W - GRID * 2)); y = H + TRAIL }

  rockets.push({
    x, y,
    dx: dx * SPEED,
    dy: dy * SPEED,
    trail: [],
    color,
    alpha: 1,
  })
}

// ── Draw ─────────────────────────────────────────────────
const isOffscreen = (r: Rocket) =>
  r.x < -TRAIL * 2 || r.x > W + TRAIL * 2 ||
  r.y < -TRAIL * 2 || r.y > H + TRAIL * 2

const drawRocket = (r: Rocket) => {
  const trail = r.trail
  const n     = trail.length
  if (n < 2) return

  for (let i = 1; i < n; i++) {
    const t     = i / n
    const alpha = t * t * t * r.alpha
    ctx.beginPath()
    ctx.moveTo(trail[i - 1].x, trail[i - 1].y)
    ctx.lineTo(trail[i].x,     trail[i].y)
    ctx.strokeStyle = r.color.line + alpha.toFixed(3) + ')'
    ctx.lineWidth   = t * 2.5
    ctx.lineCap     = 'round'
    ctx.stroke()
  }

  const { x, y } = trail[n - 1]

  const grd = ctx.createRadialGradient(x, y, 0, x, y, 14)
  grd.addColorStop(0,    r.color.line + (0.9  * r.alpha).toFixed(2) + ')')
  grd.addColorStop(0.45, r.color.line + (0.25 * r.alpha).toFixed(2) + ')')
  grd.addColorStop(1,    r.color.line + '0)')
  ctx.beginPath()
  ctx.arc(x, y, 14, 0, Math.PI * 2)
  ctx.fillStyle = grd
  ctx.fill()

  ctx.save()
  ctx.globalAlpha = r.alpha
  ctx.shadowBlur  = 8
  ctx.shadowColor = r.color.core
  ctx.beginPath()
  ctx.arc(x, y, 2, 0, Math.PI * 2)
  ctx.fillStyle = '#fff'
  ctx.fill()
  ctx.restore()
}

// ── Loop ─────────────────────────────────────────────────
const loop = (ts: number) => {
  const dt = ts - lastTs
  lastTs   = ts

  ctx.clearRect(0, 0, W, H)

  // Базовый интервал — чем быстрее скролл, тем короче
  const baseInterval = Math.max(600, 1800 - scrollSpeed * 8)

  nextSpawn -= dt
  if (nextSpawn <= 0) {
    spawnRocket()
    nextSpawn = baseInterval + Math.random() * 1200
  }

  // Плавно сбрасываем скорость скролла
  scrollSpeed *= 0.88

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i]
    r.x += r.dx
    r.y += r.dy
    r.trail.push({ x: r.x, y: r.y })
    if (r.trail.length > TRAIL) r.trail.shift()

    if (isOffscreen(r)) {
      r.alpha -= 0.06
      if (r.alpha <= 0) { rockets.splice(i, 1); continue }
    }

    drawRocket(r)
  }

  raf = requestAnimationFrame(loop)
}

// ── Resize ───────────────────────────────────────────────
const resize = () => {
  if (!canvas.value) return
  W = canvas.value.width  = window.innerWidth
  H = canvas.value.height = window.innerHeight
}

onMounted(() => {
  if (!canvas.value) return
  ctx = canvas.value.getContext('2d')!
  resize()
  window.addEventListener('resize', resize, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  raf = requestAnimationFrame(ts => { lastTs = ts; loop(ts) })
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped lang="scss">
.rocket-canvas {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}
</style>

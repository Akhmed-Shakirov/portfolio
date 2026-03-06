<template>
  <div class="autumn-wrap">
    <canvas ref="canvas" class="autumn-canvas" />
    <!-- Rain overlay -->
    <canvas ref="rainCanvas" class="autumn-rain" />
    <!-- Raindrop glass effect -->
    <div class="autumn-glass" />
  </div>
</template>

<script setup lang="ts">
const canvas     = ref<HTMLCanvasElement | null>(null)
const rainCanvas = ref<HTMLCanvasElement | null>(null)
let raf = 0

interface Leaf {
  x: number; y: number
  vx: number; vy: number
  rot: number; rotSpeed: number
  size: number; color: string
  wobble: number; wobbleAmp: number; wobbleSpeed: number
  opacity: number
}
interface Drop { x: number; y: number; speed: number; len: number; opacity: number }

const LEAF_COLORS = ['#f97316','#fb923c','#fdba74','#dc2626','#b45309','#d97706','#92400e','#fbbf24']

onMounted(() => {
  const c    = canvas.value!
  const rc   = rainCanvas.value!
  const ctx  = c.getContext('2d')!
  const rctx = rc.getContext('2d')!

  const resize = () => {
    c.width  = rc.width  = window.innerWidth
    c.height = rc.height = window.innerHeight
  }
  resize()
  window.addEventListener('resize', resize, { passive: true })

  // ── Leaves ──────────────────────────────────────────────
  const leaves: Leaf[] = []
  const spawnLeaf = (): Leaf => ({
    x:          Math.random() * c.width,
    y:          -20,
    vx:         (Math.random() - 0.5) * 2,
    vy:         Math.random() * 1.5 + 0.6,
    rot:        Math.random() * Math.PI * 2,
    rotSpeed:   (Math.random() - 0.5) * 0.06,
    size:       Math.random() * 10 + 6,
    color:      LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
    wobble:     Math.random() * Math.PI * 2,
    wobbleAmp:  Math.random() * 1.5 + 0.5,
    wobbleSpeed:Math.random() * 0.05 + 0.02,
    opacity:    Math.random() * 0.5 + 0.25,
  })

  for (let i = 0; i < 40; i++) {
    const l = spawnLeaf()
    l.y = Math.random() * c.height
    leaves.push(l)
  }

  const drawLeaf = (ctx: CanvasRenderingContext2D, l: Leaf) => {
    ctx.save()
    ctx.translate(l.x, l.y)
    ctx.rotate(l.rot)
    ctx.globalAlpha = l.opacity
    ctx.fillStyle = l.color
    ctx.beginPath()
    ctx.moveTo(0, -l.size)
    ctx.bezierCurveTo(l.size * 0.8, -l.size * 0.5, l.size * 0.8, l.size * 0.5, 0, l.size)
    ctx.bezierCurveTo(-l.size * 0.8, l.size * 0.5, -l.size * 0.8, -l.size * 0.5, 0, -l.size)
    ctx.fill()
    // vein
    ctx.strokeStyle = 'rgba(0,0,0,0.2)'
    ctx.lineWidth = 0.5
    ctx.beginPath()
    ctx.moveTo(0, -l.size)
    ctx.lineTo(0, l.size)
    ctx.stroke()
    ctx.restore()
  }

  // ── Rain ────────────────────────────────────────────────
  const drops: Drop[] = []
  for (let i = 0; i < 180; i++) {
    drops.push({
      x:       Math.random() * window.innerWidth,
      y:       Math.random() * window.innerHeight,
      speed:   Math.random() * 8 + 6,
      len:     Math.random() * 14 + 8,
      opacity: Math.random() * 0.15 + 0.04,
    })
  }

  let frame = 0
  const loop = () => {
    // leaves
    ctx.clearRect(0, 0, c.width, c.height)
    frame++
    if (frame % 5 === 0 && leaves.length < 55) leaves.push(spawnLeaf())
    for (let i = leaves.length - 1; i >= 0; i--) {
      const l = leaves[i]
      l.wobble += l.wobbleSpeed
      l.x      += l.vx + Math.sin(l.wobble) * l.wobbleAmp
      l.y      += l.vy
      l.rot    += l.rotSpeed
      if (l.y > c.height + 20) { leaves.splice(i, 1) } else { drawLeaf(ctx, l) }
    }

    // rain
    rctx.clearRect(0, 0, rc.width, rc.height)
    for (const d of drops) {
      d.y += d.speed
      d.x += d.speed * 0.15
      if (d.y > rc.height) { d.y = -d.len; d.x = Math.random() * rc.width }
      rctx.beginPath()
      rctx.moveTo(d.x, d.y)
      rctx.lineTo(d.x + d.len * 0.12, d.y + d.len)
      rctx.strokeStyle = `rgba(180,210,230,${d.opacity})`
      rctx.lineWidth = 0.8
      rctx.stroke()
    }

    raf = requestAnimationFrame(loop)
  }
  loop()

  onUnmounted(() => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) })
})
</script>

<style scoped lang="scss">
.autumn-wrap {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}
.autumn-canvas, .autumn-rain {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.autumn-glass {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 30% 20%, rgba(249,115,22,0.07) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 70%, rgba(251,191,36,0.05) 0%, transparent 50%);
}
</style>

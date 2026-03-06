<template>
  <div class="winter-wrap">
    <canvas ref="canvas" class="winter-canvas" />
    <!-- Frosty vignette -->
    <div class="winter-vignette" />
  </div>
</template>

<script setup lang="ts">
const canvas = ref<HTMLCanvasElement | null>(null)
let raf = 0

interface Flake {
  x: number; y: number; r: number
  speed: number; drift: number; angle: number
  opacity: number
}

onMounted(() => {
  const c = canvas.value!
  const ctx = c.getContext('2d')!
  const flakes: Flake[] = []

  const resize = () => {
    c.width  = window.innerWidth
    c.height = window.innerHeight
  }
  resize()
  window.addEventListener('resize', resize, { passive: true })

  for (let i = 0; i < 120; i++) {
    flakes.push({
      x:       Math.random() * window.innerWidth,
      y:       Math.random() * window.innerHeight,
      r:       Math.random() * 3 + 1,
      speed:   Math.random() * 1.2 + 0.4,
      drift:   (Math.random() - 0.5) * 0.5,
      angle:   Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.6 + 0.2,
    })
  }

  const drawStar = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => {
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      ctx.moveTo(x, y)
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
    }
  }

  const loop = () => {
    ctx.clearRect(0, 0, c.width, c.height)
    for (const f of flakes) {
      f.y     += f.speed
      f.x     += f.drift + Math.sin(f.angle) * 0.3
      f.angle += 0.01
      if (f.y > c.height + 10) { f.y = -10; f.x = Math.random() * c.width }
      if (f.x > c.width + 10)  f.x = -10
      if (f.x < -10)            f.x = c.width + 10

      ctx.save()
      ctx.globalAlpha = f.opacity
      ctx.strokeStyle = '#a5f3fc'
      ctx.lineWidth = f.r > 2.5 ? 1 : 0.6
      ctx.beginPath()
      if (f.r > 2) {
        drawStar(ctx, f.x, f.y, f.r * 2.5)
      } else {
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = '#e0f2fe'
        ctx.fill()
      }
      ctx.stroke()
      ctx.restore()
    }
    raf = requestAnimationFrame(loop)
  }
  loop()

  onUnmounted(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
  })
})
</script>

<style scoped lang="scss">
.winter-wrap {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}
.winter-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.winter-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(96,165,250,0.06) 0%, transparent 70%),
              radial-gradient(ellipse at 20% 100%, rgba(165,243,252,0.04) 0%, transparent 60%);
}
</style>

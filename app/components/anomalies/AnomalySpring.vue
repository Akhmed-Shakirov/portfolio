<template>
  <div class="spring-wrap">

    <!-- Ambient lavender/pink background gradient -->
    <div class="spring-sky" />

    <!-- Sun lens-flare system (top-left) -->
    <div class="spring-flare">
      <div class="spring-flare__core" />
      <div class="spring-flare__halo" />
      <div class="spring-flare__ray spring-flare__ray--1" />
      <div class="spring-flare__ray spring-flare__ray--2" />
      <div class="spring-flare__ray spring-flare__ray--3" />
      <div class="spring-flare__orb spring-flare__orb--1" />
      <div class="spring-flare__orb spring-flare__orb--2" />
      <div class="spring-flare__orb spring-flare__orb--3" />
    </div>

    <!-- Sakura petals canvas -->
    <canvas ref="petalCanvas" class="spring-petals" />

    <!-- Ambient secondary orb (bottom right) -->
    <div class="spring-orb-r" />

  </div>
</template>

<script setup lang="ts">
const petalCanvas = ref<HTMLCanvasElement | null>(null)
let raf = 0

// ── Petal types ──────────────────────────────────────────
interface Petal {
  x: number; y: number
  vx: number; vy: number
  rot: number; rotSpeed: number
  scale: number
  opacity: number
  color: string           // main fill
  highlight: string       // inner lighter tone
  wobble: number
  wobbleAmp: number
  wobbleSpd: number
  windSensitivity: number // lighter petals drift more
  notched: boolean        // sakura has a small notch on tip
}

// Full sakura petal palette — white, blush, deep pink + occasional gold shimmer
const COLORS: [string, string][] = [
  ['rgba(255,240,248,0.82)', 'rgba(255,255,255,0.9)'],   // near-white blush
  ['rgba(255,209,224,0.75)', 'rgba(255,240,248,0.9)'],   // pale sakura pink
  ['rgba(255,182,204,0.70)', 'rgba(255,225,238,0.88)'],  // soft pink
  ['rgba(253,200,218,0.68)', 'rgba(255,235,245,0.86)'],  // medium pink
  ['rgba(255,255,240,0.72)', 'rgba(255,255,255,0.92)'],  // creamy white
  ['rgba(255,225,240,0.65)', 'rgba(255,245,252,0.85)'],  // pale rose
]

onMounted(() => {
  const pc   = petalCanvas.value!
  const pctx = pc.getContext('2d')!
  const petals: Petal[] = []

  const resize = () => {
    pc.width  = window.innerWidth
    pc.height = window.innerHeight
  }
  resize()
  window.addEventListener('resize', resize, { passive: true })

  // ── Draw a single sakura petal shape ─────────────────
  // Elongated rounded shape with optional notch at the tip
  const drawPetal = (ctx: CanvasRenderingContext2D, p: Petal) => {
    const s = p.scale
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.globalAlpha = p.opacity

    // Gradient: lighter at top tip, main color in body
    const g = ctx.createLinearGradient(0, -s, 0, s)
    g.addColorStop(0, p.highlight)
    g.addColorStop(0.45, p.color)
    g.addColorStop(1, p.color.replace(/[\d.]+\)$/, '0)'))

    ctx.beginPath()
    // Bottom point
    ctx.moveTo(0, s)
    // Right bezier curve up to top
    ctx.bezierCurveTo( s * 0.62,  s * 0.45,  s * 0.68, -s * 0.28,  0, -s)
    // Sakura notch at top tip
    if (p.notched) {
      ctx.lineTo( s * 0.07, -s * 0.88)
      ctx.lineTo(0, -s * 0.80)
      ctx.lineTo(-s * 0.07, -s * 0.88)
      ctx.lineTo(0, -s)
    }
    // Left bezier curve back to bottom
    ctx.bezierCurveTo(-s * 0.68, -s * 0.28, -s * 0.62,  s * 0.45,   0,  s)
    ctx.closePath()

    ctx.fillStyle = g
    ctx.fill()

    // Inner vein — very subtle
    ctx.beginPath()
    ctx.moveTo(0, s * 0.8)
    ctx.lineTo(0, -s * 0.7)
    ctx.strokeStyle = p.highlight.replace(/[\d.]+\)$/, '0.18)')
    ctx.lineWidth = 0.4
    ctx.stroke()

    ctx.restore()
  }

  // ── Spawn petal ──────────────────────────────────────
  const [col, hi] = COLORS[Math.floor(Math.random() * COLORS.length)]
  const mkPetal = (randomY = false): Petal => {
    const [color, highlight] = COLORS[Math.floor(Math.random() * COLORS.length)]
    return {
      x:               Math.random() * pc.width,
      y:               randomY ? Math.random() * pc.height : -24,
      vx:              (Math.random() - 0.5) * 0.8,
      vy:              0.35 + Math.random() * 0.65,
      rot:             Math.random() * Math.PI * 2,
      rotSpeed:        (Math.random() - 0.5) * 0.04,
      scale:           6 + Math.random() * 9,
      opacity:         0.35 + Math.random() * 0.50,
      color,
      highlight,
      wobble:          Math.random() * Math.PI * 2,
      wobbleAmp:       1.2 + Math.random() * 2.2,
      wobbleSpd:       0.008 + Math.random() * 0.016,
      windSensitivity: 0.5 + Math.random() * 1.2,
      notched:         Math.random() > 0.4,
    }
  }

  // Pre-fill screen
  for (let i = 0; i < 75; i++) petals.push(mkPetal(true))

  // ── Wind simulation ───────────────────────────────────
  // Slow oscillating wind gust (changes direction/strength smoothly)
  let windTime  = 0
  let windStrength = 0
  let windPhase = 0

  const getWind = () => {
    windTime     += 0.003
    windPhase    += 0.001
    windStrength  = Math.sin(windTime * 0.7) * 0.8 + Math.sin(windTime * 1.3) * 0.4
    return windStrength
  }

  let frame = 0
  const loop = () => {
    frame++
    pctx.clearRect(0, 0, pc.width, pc.height)

    const wind = getWind()

    // Spawn petals gradually
    if (frame % 5 === 0 && petals.length < 100) petals.push(mkPetal())

    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i]

      p.wobble  += p.wobbleSpd
      p.x       += p.vx + wind * p.windSensitivity + Math.sin(p.wobble) * p.wobbleAmp
      p.y       += p.vy
      p.rot     += p.rotSpeed + wind * p.windSensitivity * 0.018

      if (p.y > pc.height + 30 || p.x < -50 || p.x > pc.width + 50) {
        petals.splice(i, 1)
      } else {
        drawPetal(pctx, p)
      }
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
.spring-wrap {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

/* ── Ambient sky ── */
.spring-sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 90% 50% at 8%   4%,  rgba(255,158,191,0.20) 0%, transparent 58%),
    radial-gradient(ellipse 70% 60% at 92%  92%,  rgba(170,240,209,0.16) 0%, transparent 55%),
    radial-gradient(ellipse 110% 45% at 50% 0%,   rgba(100,80,160,0.12)  0%, transparent 52%);
}

/* ── Sun lens-flare system (top-left) ── */
.spring-flare {
  position: absolute;
  top: -60px;
  left: -40px;
  pointer-events: none;
}

/* Blazing core */
.spring-flare__core {
  width: clamp(220px, 28vw, 380px);
  height: clamp(220px, 28vw, 380px);
  border-radius: 50%;
  background: radial-gradient(circle,
    rgba(255,250,200,0.34) 0%,
    rgba(255,210,140,0.18) 30%,
    rgba(255,183,213,0.10) 55%,
    transparent 72%
  );
  filter: blur(18px);
  animation: flare-pulse 5s ease-in-out infinite alternate;
}

/* Soft outer halo */
.spring-flare__halo {
  position: absolute;
  inset: -30%;
  border-radius: 50%;
  background: radial-gradient(circle,
    rgba(255,183,213,0.10) 0%,
    transparent 65%
  );
  filter: blur(30px);
  animation: flare-pulse 7s 1.5s ease-in-out infinite alternate;
}

/* Rays */
.spring-flare__ray {
  position: absolute;
  top: 50%;
  left: 50%;
  height: 45vh;
  width: 2px;
  transform-origin: top center;
  background: linear-gradient(
    to bottom,
    rgba(255,250,205,0.28),
    rgba(255,210,180,0.08) 60%,
    transparent
  );
  border-radius: 2px;
  animation: ray-breathe 6s ease-in-out infinite alternate;
}
.spring-flare__ray--1 { transform: translateX(-50%) rotate(-25deg); animation-delay: 0s;   width: 1.5px; }
.spring-flare__ray--2 { transform: translateX(-50%) rotate(5deg);   animation-delay: 0.8s; width: 2.5px; opacity: 0.8; height: 55vh; }
.spring-flare__ray--3 { transform: translateX(-50%) rotate(30deg);  animation-delay: 1.6s; width: 1px; }

/* Secondary lens orbs along diagonal axis */
.spring-flare__orb {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(6px);
  animation: orb-twinkle 4s ease-in-out infinite alternate;
}
.spring-flare__orb--1 {
  width: 28px; height: 28px;
  top: 20vh; left: 22vw;
  background: radial-gradient(circle, rgba(255,250,205,0.55), transparent 70%);
  animation-delay: 0s;
}
.spring-flare__orb--2 {
  width: 18px; height: 18px;
  top: 34vh; left: 40vw;
  background: radial-gradient(circle, rgba(255,183,213,0.50), transparent 70%);
  animation-delay: 0.7s;
}
.spring-flare__orb--3 {
  width: 12px; height: 12px;
  top: 48vh; left: 56vw;
  background: radial-gradient(circle, rgba(170,240,209,0.45), transparent 70%);
  animation-delay: 1.4s;
}

/* ── Petals canvas ── */
.spring-petals {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
}

/* ── Secondary orb — bottom right ── */
.spring-orb-r {
  position: absolute;
  bottom: -8%;
  right: -4%;
  width: clamp(280px, 32vw, 460px);
  height: clamp(280px, 32vw, 460px);
  border-radius: 50%;
  background: radial-gradient(circle,
    rgba(170,240,209,0.18) 0%,
    rgba(255,183,213,0.08) 45%,
    transparent 70%
  );
  filter: blur(40px);
  animation: flare-pulse 9s 3s ease-in-out infinite alternate;
}

/* ── Keyframes ── */
@keyframes flare-pulse {
  from { opacity: 0.75; transform: scale(1); }
  to   { opacity: 1;    transform: scale(1.10); }
}
@keyframes ray-breathe {
  from { opacity: 0.35; }
  to   { opacity: 0.90; }
}
@keyframes orb-twinkle {
  0%   { opacity: 0.4; transform: scale(0.9); }
  50%  { opacity: 0.9; transform: scale(1.15); }
  100% { opacity: 0.5; transform: scale(1.0); }
}
</style>

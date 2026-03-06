<template>
  <div class="summer-wrap">

    <!-- ── SVG filter bank (zero visual footprint) ──────── -->
    <svg class="summer-defs" aria-hidden="true">
      <defs>
        <filter id="summer-heat" x="-5%" y="-5%" width="110%" height="110%"
                color-interpolation-filters="sRGB">
          <!-- Slow vertical turbulence — mimic rising hot air -->
          <feTurbulence type="turbulence"
                        baseFrequency="0.014 0.007"
                        numOctaves="3"
                        seed="9"
                        result="noise">
            <animate attributeName="baseFrequency"
                     values="0.014 0.007; 0.014 0.016; 0.014 0.007"
                     dur="8s"
                     repeatCount="indefinite"
                     calcMode="spline"
                     keySplines="0.42 0 0.58 1; 0.42 0 0.58 1" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise"
                             scale="22"
                             xChannelSelector="R"
                             yChannelSelector="G" />
        </filter>
      </defs>
    </svg>

    <!-- ── Ambient sky gradient ─────────────────────────── -->
    <div class="summer-sky" />

    <!-- ── Sun glow orbs ────────────────────────────────── -->
    <div class="summer-sun summer-sun--a" />
    <div class="summer-sun summer-sun--b" />

    <!-- ── Heat haze: displaced gradient on bottom 30% ──── -->
    <div class="summer-haze" />

    <!-- ── Canvas: Sun caustics ─────────────────────────── -->
    <canvas ref="causticCanvas" class="summer-caustics" />

    <!-- ── Canvas: Golden dust motes ───────────────────── -->
    <canvas ref="dustCanvas" class="summer-dust" />

  </div>
</template>

<script setup lang="ts">
const causticCanvas = ref<HTMLCanvasElement | null>(null)
const dustCanvas    = ref<HTMLCanvasElement | null>(null)
let raf = 0

// ── Card sun-flare: track cursor, set CSS vars per card ──
const onCardMove = (e: MouseEvent) => {
  const card = (e.target as HTMLElement).closest<HTMLElement>('.gc')
  if (!card) return
  const r = card.getBoundingClientRect()
  card.style.setProperty('--sun-x', `${e.clientX - r.left}px`)
  card.style.setProperty('--sun-y', `${e.clientY - r.top}px`)
}
const onCardOut = (e: MouseEvent) => {
  const card = (e.target as HTMLElement).closest<HTMLElement>('.gc')
  if (card) {
    card.style.setProperty('--sun-x', '-500px')
    card.style.setProperty('--sun-y', '-500px')
  }
}

onMounted(() => {
  document.addEventListener('mousemove', onCardMove, { passive: true })
  document.addEventListener('mouseout',  onCardOut,  true)

  const cc   = causticCanvas.value!
  const dc   = dustCanvas.value!
  const cctx = cc.getContext('2d')!
  const dctx = dc.getContext('2d')!

  const resize = () => {
    cc.width = dc.width   = window.innerWidth
    cc.height = dc.height = window.innerHeight
  }
  resize()
  window.addEventListener('resize', resize, { passive: true })

  // ── Caustic lines ─────────────────────────────────────
  interface Caustic {
    x: number; y: number
    len: number; angle: number
    driftX: number; driftY: number
    phase: number; phaseSpeed: number
    opacity: number; width: number
  }

  const caustics: Caustic[] = []
  const mkCaustic = (randomY = false): Caustic => ({
    x:          Math.random() * cc.width,
    y:          randomY ? Math.random() * cc.height : cc.height + 40,
    len:        50 + Math.random() * 140,
    angle:      Math.PI * (0.08 + Math.random() * 0.35),
    driftX:     (Math.random() - 0.5) * 0.6,
    driftY:     -(0.2 + Math.random() * 0.5),
    phase:      Math.random() * Math.PI * 2,
    phaseSpeed: 0.008 + Math.random() * 0.018,
    opacity:    0.04 + Math.random() * 0.09,
    width:      0.4 + Math.random() * 0.9,
  })

  for (let i = 0; i < 55; i++) caustics.push(mkCaustic(true))

  // ── Golden dust motes ─────────────────────────────────
  interface Mote {
    x: number; y: number
    size: number; baseOpacity: number
    vx: number; vy: number
    spark: number; sparkSpd: number
  }

  const motes: Mote[] = []
  const mkMote = (randomY = false): Mote => ({
    x:           Math.random() * dc.width,
    y:           randomY ? Math.random() * dc.height : dc.height + 10,
    size:        0.7 + Math.random() * 1.6,
    baseOpacity: 0.12 + Math.random() * 0.45,
    vx:          (Math.random() - 0.5) * 0.28,
    vy:          -(0.08 + Math.random() * 0.22),
    spark:       Math.random() * Math.PI * 2,
    sparkSpd:    0.012 + Math.random() * 0.032,
  })

  for (let i = 0; i < 130; i++) motes.push(mkMote(true))

  let t = 0
  const loop = () => {
    t += 0.007

    // ── Draw caustics ──────────────────────────────────
    cctx.clearRect(0, 0, cc.width, cc.height)
    for (const c of caustics) {
      const wave = Math.sin(t * 30 * c.phaseSpeed + c.phase) * 28
      const x1 = c.x + wave
      const y1 = c.y
      const x2 = x1 + Math.cos(c.angle) * c.len
      const y2 = y1 + Math.sin(c.angle) * c.len

      const g = cctx.createLinearGradient(x1, y1, x2, y2)
      g.addColorStop(0,   `rgba(255,245,190,0)`)
      g.addColorStop(0.3, `rgba(255,245,200,${c.opacity})`)
      g.addColorStop(0.7, `rgba(255,255,230,${c.opacity * 0.7})`)
      g.addColorStop(1,   `rgba(255,245,190,0)`)

      cctx.beginPath()
      cctx.moveTo(x1, y1)
      cctx.lineTo(x2, y2)
      cctx.strokeStyle = g
      cctx.lineWidth   = c.width
      cctx.stroke()

      c.x += c.driftX
      c.y += c.driftY
      if (c.y < -c.len - 20) {
        Object.assign(c, mkCaustic())
      }
    }

    // ── Draw dust motes ────────────────────────────────
    dctx.clearRect(0, 0, dc.width, dc.height)
    for (const m of motes) {
      m.x     += m.vx
      m.y     += m.vy
      m.spark += m.sparkSpd

      if (m.y < -10) Object.assign(m, mkMote())
      if (m.x < -10) m.x = dc.width + 5
      if (m.x > dc.width + 10) m.x = -5

      const sparkle = (Math.sin(m.spark) + 1) * 0.5          // 0–1
      const alpha   = m.baseOpacity * (0.35 + sparkle * 0.65)
      const r       = m.size * (0.85 + sparkle * 0.45)

      const g = dctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, r * 3.5)
      g.addColorStop(0,   `rgba(255,215,0,${alpha})`)
      g.addColorStop(0.4, `rgba(251,191,36,${alpha * 0.38})`)
      g.addColorStop(1,   `rgba(245,158,11,0)`)

      dctx.beginPath()
      dctx.arc(m.x, m.y, r * 3.5, 0, Math.PI * 2)
      dctx.fillStyle = g
      dctx.fill()
    }

    raf = requestAnimationFrame(loop)
  }
  loop()

  onUnmounted(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    document.removeEventListener('mousemove', onCardMove)
    document.removeEventListener('mouseout',  onCardOut, true)
  })
})
</script>

<style scoped lang="scss">
.summer-wrap {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

/* Zero-size SVG — only here to register the filter */
.summer-defs {
  position: absolute;
  width: 0; height: 0;
  overflow: hidden;
}

/* ── Ambient sky gradient ── */
.summer-sky {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 90% 45% at 12% 4%,  rgba(0,119,190,0.24) 0%, transparent 60%),
    radial-gradient(ellipse 70% 55% at 88% 92%,  rgba(243,156,18,0.20) 0%, transparent 55%),
    radial-gradient(ellipse 110% 42% at 50% 0%,  rgba(0,90,160,0.14) 0%,  transparent 52%);
}

/* ── Sun glow orbs ── */
.summer-sun {
  position: absolute;
  border-radius: 50%;
  will-change: transform;
}
.summer-sun--a {
  width: clamp(320px, 38vw, 560px);
  height: clamp(320px, 38vw, 560px);
  top: -12%;
  right: 4%;
  background: radial-gradient(circle,
    rgba(251,191,36,0.26) 0%,
    rgba(245,158,11,0.10) 45%,
    transparent 72%
  );
  filter: blur(28px);
  animation: summer-orb 10s ease-in-out infinite alternate;
}
.summer-sun--b {
  width: clamp(200px, 26vw, 400px);
  height: clamp(200px, 26vw, 400px);
  bottom: 2%;
  left: 6%;
  background: radial-gradient(circle,
    rgba(0,119,190,0.22) 0%,
    rgba(0,150,220,0.07) 55%,
    transparent 78%
  );
  filter: blur(40px);
  animation: summer-orb 14s 3s ease-in-out infinite alternate;
}
@keyframes summer-orb {
  from { transform: translate(0, 0) scale(1); }
  to   { transform: translate(22px, 16px) scale(1.07); }
}

/* ── Heat haze ── */
/* Displaced gradient overlay — GPU-composited, sits on bottom 30% */
.summer-haze {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 32vh;
  background: linear-gradient(
    to top,
    rgba(243,156,18,0.13) 0%,
    rgba(243,156,18,0.05) 55%,
    transparent 100%
  );
  filter: url('#summer-heat');
  mix-blend-mode: screen;
  /* Force GPU layer so filter doesn't repaint main thread */
  transform: translateZ(0);
  will-change: filter;
}

/* ── Sun caustics canvas ── */
.summer-caustics {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  opacity: 0.75;
  mix-blend-mode: screen;
}

/* ── Dust motes canvas ── */
.summer-dust {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  mix-blend-mode: screen;
}
</style>

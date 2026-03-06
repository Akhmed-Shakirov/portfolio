<template>
  <div class="scream-wrap">

    <!-- Film grain -->
    <canvas ref="grainCanvas" class="scream-grain" />

    <!-- Falling knives + blood rain -->
    <canvas ref="knivesCanvas" class="scream-knives" />

    <!-- Blood corners — all four, each rotated uniquely -->
    <div class="scream-blood scream-blood--tr" v-html="bloodCornerSvg" />
    <div class="scream-blood scream-blood--bl" v-html="bloodCornerSvg" />
    <div class="scream-blood scream-blood--tl" v-html="bloodCornerSvg" />
    <div class="scream-blood scream-blood--br" v-html="bloodCornerSvg" />

    <!-- CRT scanlines -->
    <div class="scream-scanlines" />

    <!-- Red vignette -->
    <div class="scream-vignette" />

    <!-- Corner ghost apparition (8–28 sec) -->
    <Transition name="ghost-corner">
      <div v-if="ghostVisible" class="scream-ghost-corner" v-html="ghostfaceSvg" />
    </Transition>

    <!-- Full-screen jumpscare (5–10 sec stutter system) -->
    <div
      class="scream-jumpscare"
      :class="{ 'scream-jumpscare--active': jumpscareVisible }"
      :style="{ '--js-opacity': jumpOpacity }"
    >
      <div class="scream-jumpscare__mask" v-html="ghostfaceSvg" />
    </div>

  </div>
</template>

<script setup lang="ts">
import { useThemeStore } from '~/stores/useThemeStore'

const grainCanvas  = ref<HTMLCanvasElement | null>(null)
const knivesCanvas = ref<HTMLCanvasElement | null>(null)
const ghostVisible     = ref(false)
const jumpscareVisible = ref(false)
const jumpOpacity      = ref(0.2)

let raf        = 0
let ghostTimer: ReturnType<typeof setTimeout> | null = null
// Flag-based cancellation: cleared on theme switch or unmount
// so deeply-nested setTimeout chains stop without tracking every id.
let jumpActive = false

const { current: currentTheme } = storeToRefs(useThemeStore())

// ── Jumpscare: stutter flash engine ──────────────────────

const resetPageFilter = () => { document.documentElement.style.filter = '' }

const doFlash = (remaining: number) => {
  if (!jumpActive) return

  jumpOpacity.value      = 0.15 + Math.random() * 0.10   // 0.15 – 0.25
  jumpscareVisible.value = true
  document.documentElement.style.filter = 'contrast(1.38) brightness(0.88)'

  setTimeout(() => {
    if (!jumpActive) return
    jumpscareVisible.value = false
    resetPageFilter()

    if (remaining > 1) {
      // pause 100 ms between blinks before next flash
      setTimeout(() => doFlash(remaining - 1), 100)
    } else {
      scheduleJumpscare()
    }
  }, 100)
}

const scheduleJumpscare = () => {
  if (!jumpActive) return
  const delay = 5000 + Math.random() * 5000          // 5 – 10 s
  setTimeout(() => {
    if (!jumpActive) return
    doFlash(Math.ceil(Math.random() * 3))             // 1, 2 or 3 blinks
  }, delay)
}

const stopJumpscare = () => {
  jumpActive             = false
  jumpscareVisible.value = false
  resetPageFilter()
}

// Re-arm / disarm when theme changes while component is mounted.
// (Component is v-if-rendered only for 'scream', so this also
//  fires if a parent switches v-if to v-show in the future.)
watch(currentTheme, (val) => {
  if (val !== 'scream') stopJumpscare()
})

// ── SVG assets ───────────────────────────────────────────

const ghostfaceSvg = `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
  <path d="M150 8 C72 8 18 65 12 148 C6 235 38 295 78 335 L62 398 L94 374 L112 392 L134 368 L150 386 L166 368 L188 392 L206 374 L238 398 L222 335 C262 295 294 235 288 148 C282 65 228 8 150 8Z" fill="#111"/>
  <path d="M150 38 C92 38 58 86 52 152 C46 220 72 272 102 296 C119 310 138 318 150 318 C162 318 181 310 198 296 C228 272 254 220 248 152 C242 86 208 38 150 38Z" fill="white" opacity="0.93"/>
  <path d="M93 128 C98 107 122 101 135 114 C148 127 145 155 132 165 C119 174 98 166 90 152 C84 141 86 136 93 128Z" fill="#0d0d0d"/>
  <path d="M110 164 C108 182 106 196 109 208 C112 200 112 186 114 164Z" fill="#222" opacity="0.75"/>
  <path d="M207 128 C202 107 178 101 165 114 C152 127 155 155 168 165 C181 174 202 166 210 152 C216 141 214 136 207 128Z" fill="#0d0d0d"/>
  <path d="M190 164 C188 182 186 196 189 208 C192 200 192 186 194 164Z" fill="#222" opacity="0.75"/>
  <path d="M97 228 C103 205 128 192 150 192 C172 192 197 205 203 228 C208 246 202 275 188 286 C176 295 164 299 150 299 C136 299 124 295 112 286 C98 275 92 246 97 228Z" fill="#0d0d0d"/>
  <ellipse cx="150" cy="246" rx="38" ry="30" fill="#060000"/>
  <path d="M75 72 C89 54 118 44 144 42" stroke="rgba(255,255,255,0.38)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M78 108 C86 96 100 88 116 85" stroke="rgba(255,255,255,0.16)" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`

// Corner blood: tight organic splatter in the corner with drips
const bloodCornerSvg = `<svg viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg">
  <!-- Main stain — blob only in corner region -->
  <path d="M260 0 L260 150 C248 138 232 130 218 136 C204 142 198 158 182 152 C166 146 164 124 148 132 C132 140 135 162 115 156 C95 150 94 124 72 136 L50 0 Z" fill="rgba(90,0,0,0.70)" opacity="0.88"/>
  <!-- Right-edge drips -->
  <path d="M255 150 Q253 182 257 206 Q259 218 255 224 Q251 218 253 206 Q249 182 251 150Z" fill="rgba(130,0,0,0.88)"/>
  <path d="M242 140 Q240 168 244 188 Q245 197 242 201 Q239 197 241 188 Q237 168 239 140Z" fill="rgba(118,0,0,0.80)"/>
  <path d="M227 134 Q225 158 229 174 Q230 182 227 185 Q224 182 226 174 Q222 158 224 134Z" fill="rgba(108,0,0,0.72)"/>
  <!-- Top-edge drips -->
  <path d="M165 0 Q163 22 167 38 Q169 47 165 51 Q161 47 163 38 Q159 22 161 0Z" fill="rgba(122,0,0,0.80)"/>
  <path d="M140 0 Q138 18 142 32 Q143 39 140 43 Q137 39 139 32 Q135 18 137 0Z" fill="rgba(112,0,0,0.74)"/>
  <path d="M118 0 Q116 14 120 25 Q121 31 118 34 Q115 31 117 25 Q113 14 115 0Z" fill="rgba(104,0,0,0.68)"/>
  <!-- Scattered drops -->
  <circle cx="88"  cy="28" r="6" fill="rgba(130,0,0,0.66)"/>
  <circle cx="58"  cy="15" r="4" fill="rgba(118,0,0,0.60)"/>
  <circle cx="115" cy="44" r="5" fill="rgba(125,0,0,0.62)"/>
  <circle cx="72"  cy="52" r="3" fill="rgba(108,0,0,0.56)"/>
  <circle cx="185" cy="70" r="4" fill="rgba(120,0,0,0.58)"/>
  <circle cx="150" cy="88" r="3" fill="rgba(110,0,0,0.52)"/>
  <circle cx="42"  cy="38" r="3" fill="rgba(100,0,0,0.50)"/>
  <circle cx="200" cy="50" r="4" fill="rgba(115,0,0,0.56)"/>
  <!-- Elongated splats -->
  <ellipse cx="102" cy="68" rx="8" ry="4" fill="rgba(112,0,0,0.50)" transform="rotate(-22 102 68)"/>
  <ellipse cx="170" cy="102" rx="6" ry="3" fill="rgba(118,0,0,0.46)" transform="rotate(12 170 102)"/>
</svg>`

// ── Canvas: film grain ───────────────────────────────────
onMounted(() => {
  const gc  = grainCanvas.value!
  const gctx = gc.getContext('2d')!
  const kc  = knivesCanvas.value!
  const kctx = kc.getContext('2d')!

  const resize = () => {
    gc.width  = kc.width  = window.innerWidth
    gc.height = kc.height = window.innerHeight
  }
  resize()
  window.addEventListener('resize', resize, { passive: true })

  // Grain tile
  const tile = document.createElement('canvas')
  tile.width = tile.height = 256
  const tctx = tile.getContext('2d')!
  const updateGrain = () => {
    const gd = tctx.createImageData(256, 256)
    for (let i = 0; i < gd.data.length; i += 4) {
      const v = Math.random() * 255
      gd.data[i]     = v
      gd.data[i + 1] = v * 0.26
      gd.data[i + 2] = v * 0.26
      gd.data[i + 3] = Math.random() * 20 + 3
    }
    tctx.putImageData(gd, 0, 0)
  }

  // ── Knives ─────────────────────────────────────────────
  interface Knife {
    x: number; y: number; vy: number; vx: number
    rot: number; rotSpeed: number
    len: number; w: number; opacity: number
  }
  interface Drop {
    x: number; y: number; speed: number
    len: number; r: number; opacity: number
  }

  const knives: Knife[] = []
  const drops: Drop[]   = []

  const spawnKnife = (): Knife => ({
    x:        Math.random() * kc.width,
    y:        -60,
    vx:       (Math.random() - 0.5) * 1.2,
    vy:       Math.random() * 2.5 + 1.8,
    rot:      Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.08,
    len:      Math.random() * 28 + 28,
    w:        Math.random() * 2.5 + 2,
    opacity:  Math.random() * 0.45 + 0.2,
  })

  const spawnDrop = (): Drop => ({
    x:       Math.random() * kc.width,
    y:       -20,
    speed:   Math.random() * 7 + 4,
    len:     Math.random() * 18 + 8,
    r:       Math.random() * 2.2 + 1,
    opacity: Math.random() * 0.55 + 0.22,
  })

  // Initial population — pre-fill screen so blood is visible immediately
  for (let i = 0; i < 8;   i++) { const k = spawnKnife(); k.y = Math.random() * kc.height; knives.push(k) }
  for (let i = 0; i < 180; i++) { const d = spawnDrop(); d.y = Math.random() * kc.height; drops.push(d) }

  const drawKnife = (ctx: CanvasRenderingContext2D, k: Knife) => {
    ctx.save()
    ctx.translate(k.x, k.y)
    ctx.rotate(k.rot)
    ctx.globalAlpha = k.opacity

    // Blade
    ctx.beginPath()
    ctx.moveTo(0, -k.len * 0.65)
    ctx.lineTo(k.w, k.len * 0.18)
    ctx.lineTo(-k.w, k.len * 0.18)
    ctx.closePath()
    ctx.fillStyle = 'rgba(185,195,205,0.82)'
    ctx.fill()

    // Blade sheen
    ctx.beginPath()
    ctx.moveTo(-k.w * 0.4, -k.len * 0.55)
    ctx.lineTo(k.w * 0.2, k.len * 0.10)
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'
    ctx.lineWidth = 0.7
    ctx.stroke()

    // Blood stain on blade tip
    ctx.beginPath()
    ctx.moveTo(0, -k.len * 0.65)
    ctx.lineTo(k.w * 0.5, -k.len * 0.3)
    ctx.lineTo(-k.w * 0.5, -k.len * 0.3)
    ctx.closePath()
    ctx.fillStyle = 'rgba(139,0,0,0.55)'
    ctx.fill()

    // Guard
    ctx.fillStyle = 'rgba(90,70,50,0.92)'
    ctx.fillRect(-k.w * 2.2, k.len * 0.18, k.w * 4.4, k.len * 0.065)

    // Handle
    ctx.beginPath()
    ctx.moveTo(-k.w * 0.95, k.len * 0.245)
    ctx.lineTo( k.w * 0.95, k.len * 0.245)
    ctx.lineTo( k.w * 0.85, k.len * 0.56)
    ctx.lineTo(-k.w * 0.85, k.len * 0.56)
    ctx.closePath()
    ctx.fillStyle = 'rgba(55,25,8,0.92)'
    ctx.fill()

    // Handle wrapping
    ctx.strokeStyle = 'rgba(100,55,18,0.55)'
    ctx.lineWidth = 0.55
    for (let i = 0; i < 3; i++) {
      const y = k.len * (0.30 + i * 0.09)
      ctx.beginPath()
      ctx.moveTo(-k.w * 0.92, y)
      ctx.lineTo( k.w * 0.92, y)
      ctx.stroke()
    }

    ctx.restore()
  }

  const drawDrop = (ctx: CanvasRenderingContext2D, d: Drop) => {
    ctx.save()
    ctx.globalAlpha = d.opacity
    // Stem
    ctx.strokeStyle = `rgba(139,0,0,${d.opacity + 0.1})`
    ctx.lineWidth = d.r * 1.4
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(d.x, d.y)
    ctx.lineTo(d.x, d.y + d.len)
    ctx.stroke()
    // Teardrop bottom
    ctx.beginPath()
    ctx.arc(d.x, d.y + d.len + d.r, d.r * 1.6, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(160,0,0,${d.opacity})`
    ctx.fill()
    ctx.restore()
  }

  let frame = 0
  const loop = () => {
    frame++

    // Film grain every 3 frames
    if (frame % 3 === 0) {
      updateGrain()
      const pat = gctx.createPattern(tile, 'repeat')!
      gctx.clearRect(0, 0, gc.width, gc.height)
      gctx.fillStyle = pat
      gctx.fillRect(0, 0, gc.width, gc.height)
      if (Math.random() < 0.04) {
        const ly = Math.floor(Math.random() * gc.height)
        gctx.fillStyle = `rgba(${70 + Math.random() * 90},0,0,${Math.random() * 0.08})`
        gctx.fillRect(0, ly, gc.width, Math.floor(Math.random() * 3) + 1)
      }
    }

    // Knives & drops
    kctx.clearRect(0, 0, kc.width, kc.height)

    if (frame % 60 === 0 && knives.length < 14) knives.push(spawnKnife())
    if (frame % 2  === 0 && drops.length < 280) drops.push(spawnDrop())

    for (let i = knives.length - 1; i >= 0; i--) {
      const k = knives[i]
      k.y   += k.vy
      k.x   += k.vx
      k.rot += k.rotSpeed
      if (k.y > kc.height + 80) knives.splice(i, 1)
      else drawKnife(kctx, k)
    }

    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i]
      d.y += d.speed
      if (d.y > kc.height + 20) drops.splice(i, 1)
      else drawDrop(kctx, d)
    }

    raf = requestAnimationFrame(loop)
  }
  loop()

  // Ghost corner schedule (8–28s)
  const scheduleGhost = () => {
    ghostTimer = setTimeout(() => {
      ghostVisible.value = true
      setTimeout(() => { ghostVisible.value = false; scheduleGhost() }, 1600 + Math.random() * 1200)
    }, 8000 + Math.random() * 20000)
  }
  scheduleGhost()

  // Start jumpscare stutter engine
  jumpActive = true
  scheduleJumpscare()

  onUnmounted(() => {
    cancelAnimationFrame(raf)
    if (ghostTimer !== null) clearTimeout(ghostTimer)
    stopJumpscare()
    window.removeEventListener('resize', resize)
  })
})
</script>

<style scoped lang="scss">
.scream-wrap {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

/* Film grain overlay */
.scream-grain {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  mix-blend-mode: overlay;
  opacity: 0.5;
}

/* Falling knives + blood rain */
.scream-knives {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  opacity: 1;
}

/* Blood corners */
.scream-blood {
  position: absolute;
  pointer-events: none;
  width:  clamp(220px, 26vw, 380px);
  height: clamp(200px, 26vh, 340px);
  opacity: 0.95;

  :deep(svg) { width: 100%; height: 100%; display: block; }

  &--tr { top: 0; right: 0; }
  &--bl { bottom: 0; left: 0;  transform: rotate(180deg); }
  &--tl { top: 0;  left: 0;   transform: scaleX(-1); }
  &--br { bottom: 0; right: 0; transform: rotate(180deg) scaleX(-1); }
}

/* CRT scanlines */
.scream-scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg, transparent, transparent 2px,
    rgba(0,0,0,0.035) 2px, rgba(0,0,0,0.035) 4px
  );
}

/* Red vignette */
.scream-vignette {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 0%,   rgba(130,0,0,0.18) 0%, transparent 55%),
    radial-gradient(ellipse at 0%   50%, rgba(100,0,0,0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 100% 50%, rgba(100,0,0,0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 100%, rgba(130,0,0,0.16) 0%, transparent 55%);
  animation: vignette-pulse 4s ease-in-out infinite alternate;
}
@keyframes vignette-pulse {
  from { opacity: 0.72; }
  to   { opacity: 1; }
}

/* Corner ghost */
.scream-ghost-corner {
  position: absolute;
  right: 6%;
  bottom: 10%;
  width: clamp(160px, 16vw, 260px);
  opacity: 0.13;
  filter: blur(0.5px);
  :deep(svg) { width: 100%; height: 100%; }
}
.ghost-corner-enter-active { animation: ghost-in 0.18s ease-out; }
.ghost-corner-leave-active { animation: ghost-out 0.45s ease-in forwards; }
@keyframes ghost-in  { from { opacity:0; transform:scale(0.88) translateY(24px); filter:blur(8px); } to { opacity:0.13; transform:scale(1) translateY(0); filter:blur(0.5px); } }
@keyframes ghost-out { from { opacity:0.13; } to { opacity:0; transform:scale(0.92) translateY(12px); filter:blur(6px); } }

/* ── Jumpscare: stutter flash ────────────────────────────── */
.scream-jumpscare {
  position: fixed;
  inset: 0;
  z-index: 50;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  /* hidden by default — activated by --active class */
  visibility: hidden;
}
.scream-jumpscare--active {
  visibility: visible;
}
.scream-jumpscare__mask {
  position: relative;
  height: clamp(55vh, 68vh, 85vh);
  /* opacity driven by JS-set --js-opacity CSS variable (0.15 – 0.25) */
  opacity: var(--js-opacity, 0.2);
  filter: drop-shadow(0 0 48px rgba(200,0,0,0.55));
  :deep(svg) { width: auto; height: 100%; }
}
</style>

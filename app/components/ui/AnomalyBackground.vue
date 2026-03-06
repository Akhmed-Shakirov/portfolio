<template>
  <div class="anmbg" aria-hidden="true">
    <!-- Ambient orbs -->
    <div class="orb orb--purple" />
    <div class="orb orb--teal" />
    <div class="orb orb--center" />

    <!-- Grid -->
    <div class="grid-layer" />

    <!-- Cursor glow -->
    <div
      class="cursor-glow"
      :style="{
        left: `${cx}px`,
        top:  `${cy}px`,
        opacity: moving ? 1 : 0,
      }"
    />


    <!-- Particles -->
    <span
      v-for="p in particles"
      :key="p.id"
      class="ptcl"
      :style="{
        left:              `${p.x}%`,
        top:               `${p.y}%`,
        width:             `${p.sz}px`,
        height:            `${p.sz}px`,
        background:        p.color,
        animationDuration: `${p.dur}s`,
        animationDelay:    `${p.delay}s`,
      }"
    />

    <!-- Noise -->
    <div class="noise" />
  </div>
</template>

<script setup lang="ts">
const cx   = ref(0)
const cy   = ref(0)
const moving = ref(false)
let tid: ReturnType<typeof setTimeout>

const onMove = (e: MouseEvent) => {
  cx.value = e.clientX
  cy.value = e.clientY
  moving.value = true
  clearTimeout(tid)
  tid = setTimeout(() => { moving.value = false }, 300)
}

onMounted(()  => window.addEventListener('mousemove', onMove, { passive: true }))
onUnmounted(() => { window.removeEventListener('mousemove', onMove); clearTimeout(tid) })

const rnd = (min: number, max: number) => Math.random() * (max - min) + min

interface Particle { id: number; x: number; y: number; sz: number; dur: number; delay: number; color: string }
const particles: Particle[] = Array.from({ length: 24 }, (_, i) => ({
  id:    i,
  x:     rnd(0, 100),
  y:     rnd(0, 100),
  sz:    rnd(1.5, 4),
  dur:   rnd(9, 18),
  delay: rnd(-14, 0),
  color: i % 2 === 0 ? 'var(--orb-1)' : 'var(--orb-2)',
}))
</script>

<style scoped lang="scss">
.anmbg {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  will-change: transform;
}

.orb--purple {
  width:  700px;
  height: 700px;
  top:   -250px;
  left:  -250px;
  background: radial-gradient(circle, var(--orb-1) 0%, transparent 68%);
  animation: orb-1 14s ease-in-out infinite;
}

.orb--teal {
  width:  600px;
  height: 600px;
  bottom: -200px;
  right:  -200px;
  background: radial-gradient(circle, var(--orb-2) 0%, transparent 68%);
  animation: orb-2 18s ease-in-out infinite;
}

.orb--center {
  width:  500px;
  height: 500px;
  top:   50%;
  left:  50%;
  background: radial-gradient(circle, var(--orb-1) 0%, transparent 70%);
  opacity: 0.5;
  animation: orb-3 22s ease-in-out infinite;
}

.grid-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
  background-size: 64px 64px;
  z-index: 0;
}

.cursor-glow {
  position: absolute;
  width:  700px;
  height: 700px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 11%, transparent) 0%, transparent 65%);
  transform: translate(-50%, -50%);
  filter: blur(50px);
  transition: opacity .45s ease;
  pointer-events: none;
  will-change: left, top, opacity;
}


.ptcl {
  position: absolute;
  border-radius: 50%;
  filter: blur(1px);
  animation: particle-drift linear infinite;
}

.noise {
  position: absolute;
  inset: 0;
  opacity: .028;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
</style>

<template>
  <section id="hero" class="hero section-wrap">
    <div class="container-xl hero__grid">

      <!-- Ghostface watermark (Scream theme only) -->
      <Transition name="ghost-wm">
        <div v-if="isScream" class="hero__ghostface-wm" v-html="ghostfaceSvg" />
      </Transition>

      <!-- ── LEFT: copy ──────────────────────────────── -->
      <div class="hero__copy" v-motion-fade-visible-once>

        <!-- Status pill -->
        <div class="hero__status">
          <span class="hero__status-dot" />
          <span class="font-mono text-xs" style="color:var(--text-2)">
            {{ t('hero.status') }}
          </span>
        </div>

        <!-- Name: ru/kk — full (3 lines), en — no patronymic (2 lines) -->
        <h1 class="hero__name">
          <span class="hero__name-line">{{ t('hero.name_surname') }}</span>
          <span class="hero__name-line hero__name-line--accent">{{ t('hero.name_firstname') }}</span>
          <span v-if="t('hero.name_patronymic')" class="hero__name-line">{{ t('hero.name_patronymic') }}</span>
        </h1>

        <!-- Role -->
        <p class="hero__role">
          <span class="gt-animated">{{ t('hero.role') }}</span>
          <span style="color:var(--text-3); margin:0 10px">·</span>
          <span style="color:var(--text-2)">{{ t('hero.specialization') }}</span>
        </p>

        <!-- Bio -->
        <p class="hero__bio" :class="{ 'hero__bio--scream': isScream }">
          {{ isScream ? t('hero.bio_scream') : t('hero.bio') }}
        </p>

        <!-- Stats -->
        <div class="hero__stats">
          <div v-for="s in stats" :key="s.label" class="hero__stat">
            <span class="hero__stat-val gt">{{ s.value }}</span>
            <span class="hero__stat-lbl">{{ s.label }}</span>
          </div>
        </div>

        <!-- CTAs -->
        <div class="hero__actions">
          <button class="btn-p" @click="go('#experience')">
            <Briefcase :size="15" />
            {{ t('hero.cta.experience') }}
          </button>

          <button
            class="btn-g hero__copy-btn"
            :class="{ 'hero__copy-btn--copied': copied }"
            @click="copyEmail"
          >
            <component :is="copied ? Check : Copy" :size="15" />
            {{ copied ? t('hero.cta.copied') : t('hero.cta.copy') }}
          </button>
        </div>

        <!-- Tags -->
        <div class="hero__tags">
          <span
            v-for="(t, i) in tags"
            :key="t"
            class="hero__tag"
            :style="{ animationDelay: `${i * 0.06}s` }"
          >{{ t }}</span>
        </div>
      </div>

      <!-- ── RIGHT: visual ───────────────────────────── -->
      <div class="hero__visual" v-motion-slide-visible-right>
        <div class="hero__avatar-wrap">

          <!-- Rings -->
          <div class="hero__ring hero__ring--outer" />
          <div class="hero__ring hero__ring--inner" />

          <!-- Avatar -->
          <div class="hero__avatar">
            <span class="hero__avatar-initials gt">АШ</span>
            <div class="hero__scan" />
          </div>

          <!-- Corner brackets -->
          <div class="hero__corner tl" />
          <div class="hero__corner br" />

          <!-- Float badges -->
          <div class="hero__badge hero__badge--top animate-float" style="animation-delay:0s">
            <Layers :size="13" style="color:var(--purple)" />
            <span>Nuxt 4 · Vue 3</span>
          </div>
          <div class="hero__badge hero__badge--bot animate-float" style="animation-delay:3.5s">
            <Users :size="13" style="color:var(--teal)" />
            <span>Team Lead · 7 dev</span>
          </div>
          <div class="hero__badge hero__badge--left animate-float" style="animation-delay:1.8s">
            <Clock :size="13" style="color:var(--amber)" />
            <span>{{ t('hero.badge_years') }}</span>
          </div>
        </div>
      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
import { Briefcase, Copy, Check, Layers, Users, Clock } from 'lucide-vue-next'
import { useThemeStore } from '~/stores/useThemeStore'

const { t } = useI18n()
const { current: currentTheme } = storeToRefs(useThemeStore())
const isScream = computed(() => currentTheme.value === 'scream')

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
</svg>`

// ── Email copy ───────────────────────────────────────────
const EMAIL  = 'shakirov.akhmed@gmail.com'
const copied = ref(false)

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = EMAIL
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  }
}

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

const stats = computed(() => [
  { value: t('hero.stats.years_value'),    label: t('hero.stats.years_label')    },
  { value: t('hero.stats.team_value'),     label: t('hero.stats.team_label')     },
  { value: t('hero.stats.products_value'), label: t('hero.stats.products_label') },
])

const tags = ['Vue 3', 'Nuxt 4', 'TypeScript', 'Pinia', 'Tauri', 'Ionic', 'Docker', 'CI/CD']
</script>

<style scoped lang="scss">
.hero {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 100px;
  padding-bottom: 60px;

  @media (min-width: 768px)  { padding-top: 120px; padding-bottom: 80px; }
  @media (min-width: 1024px) { padding-top: 130px; }
}

.hero__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: center;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 420px;
    gap: 48px;
  }
}

/* ── Copy ── */
.hero__copy { display:flex; flex-direction:column; gap:0; }

.hero__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 100px;
  border: 1px solid rgba(var(--accent-rgb), .28);
  background: rgba(var(--accent-rgb), .06);
  width: fit-content;
  margin-bottom: 28px;
}
.hero__status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent-color);
  box-shadow: 0 0 8px rgba(var(--accent-rgb), .9);
  animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite;
}

.hero__name {
  display: flex;
  flex-direction: column;
  font-size: clamp(36px, 8vw, 72px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -.02em;
  margin-bottom: 20px;

  @media (min-width: 480px) { font-size: clamp(42px, 8vw, 72px); }
}
.hero__name-line {
  display: block;
  color: var(--text-1);
}

.hero__name-line--accent {
  background: linear-gradient(135deg, var(--purple) 0%, var(--accent-color) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0 0 18px var(--text-glow));
}

.hero__role {
  font-size: clamp(15px, 2vw, 19px);
  font-weight: 500;
  margin-bottom: 20px;
}

.hero__bio {
  font-size: 15px;
  line-height: 1.75;
  color: var(--text-2);
  max-width: 540px;
  margin-bottom: 32px;
}

.hero__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 24px 32px;
  margin-bottom: 32px;

  @media (min-width: 480px) { gap: 24px 36px; }
}
.hero__stat { display:flex; flex-direction:column; }
.hero__stat-val {
  font-size: 28px;
  font-weight: 800;
  line-height: 1;

  @media (min-width: 480px) { font-size: 34px; }
}
.hero__stat-lbl {
  font-size: 11px;
  color: var(--text-3);
  margin-top: 4px;
  white-space: nowrap;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 32px;
}

.hero__copy-btn {
  transition: background .3s, border-color .3s, box-shadow .3s, transform .3s;
  &--copied {
    color: var(--accent-color) !important;
    border-color: rgba(var(--accent-rgb), .6) !important;
    background: rgba(var(--accent-rgb), .1) !important;
  }
}

.hero__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.hero__tag {
  padding: 5px 13px;
  border-radius: 100px;
  font-size: 12px;
  font-family: 'JetBrains Mono', monospace;
  color: var(--text-3);
  border: 1px solid var(--border);
  background: var(--glass);
  animation: tag-in .5s ease both;
  transition: border-color .25s, color .25s, background .25s;

  &:hover {
    border-color: rgba(var(--accent-rgb), .45);
    color: var(--accent-color);
    background: rgba(var(--accent-rgb), .06);
  }
}

/* ── Visual ── */
.hero__visual {
  display: flex;
  justify-content: center;
  align-items: center;

  /* На маленьких экранах — скрываем визуал, экономим место */
  @media (max-width: 640px) { display: none; }
}

.hero__avatar-wrap {
  position: relative;
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (min-width: 768px)  { width: 320px; height: 320px; }
  @media (min-width: 1024px) { width: 360px; height: 360px; }
}

.hero__ring {
  position: absolute;
  border-radius: 50%;
  border: 1px dashed;
}
.hero__ring--outer {
  width: 280px; height: 280px;
  border-color: rgba(var(--accent-rgb), .22);
  animation: ring-spin 28s linear infinite;

  @media (min-width: 768px)  { width: 300px; height: 300px; }
  @media (min-width: 1024px) { width: 340px; height: 340px; }
}
.hero__ring--inner {
  width: 240px; height: 240px;
  border-color: rgba(var(--accent-rgb), .16);
  animation: ring-spin 18s linear infinite reverse;

  @media (min-width: 768px)  { width: 260px; height: 260px; }
  @media (min-width: 1024px) { width: 295px; height: 295px; }
}

.hero__avatar {
  position: relative;
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(var(--accent-rgb), .18), rgba(var(--accent-rgb), .08));
  border: 1.5px solid rgba(var(--accent-rgb), .35);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  animation: glow-pulse 2.5s ease-in-out infinite alternate;

  @media (min-width: 768px)  { width: 210px; height: 210px; }
  @media (min-width: 1024px) { width: 240px; height: 240px; }
}
.hero__avatar-initials {
  font-size: 46px;
  font-weight: 800;

  @media (min-width: 768px)  { font-size: 52px; }
  @media (min-width: 1024px) { font-size: 58px; }
}

/* scan line inside avatar */
.hero__scan {
  position: absolute;
  left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(var(--accent-rgb), .7), transparent);
  animation: scan 3s linear infinite;
}

/* Corners */
.hero__corner {
  position: absolute;
  width: 20px;
  height: 20px;
}
.hero__corner.tl {
  top: 14px; left: 14px;
  border-top: 2px solid rgba(var(--accent-rgb), .7);
  border-left: 2px solid rgba(var(--accent-rgb), .7);
}
.hero__corner.br {
  bottom: 14px; right: 14px;
  border-bottom: 2px solid rgba(var(--accent-rgb), .7);
  border-right: 2px solid rgba(var(--accent-rgb), .7);
}

/* Float badges */
.hero__badge {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: 12px;
  background: rgba(11,11,18,.92);
  border: 1px solid var(--border);
  backdrop-filter: blur(12px);
  font-size: 12px;
  color: var(--text-2);
  white-space: nowrap;
}
.hero__badge--top  { top: 16px;   right: -28px; }
.hero__badge--bot  { bottom: 16px; left: -28px; }
.hero__badge--left { top: 50%;   left: -48px; transform:translateY(-50%); }

@media (max-width: 640px) {
  .hero__badge--top  { right: -10px; }
  .hero__badge--bot  { left:  -10px; }
  .hero__badge--left { display:none; }
}

/* Scroll hint */
.hero__scroll {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.hero__scroll-line {
  width: 1px;
  height: 56px;
  background: linear-gradient(to bottom, rgba(var(--accent-rgb), .55), transparent);
  animation: pulse 2s ease-in-out infinite;
}

/* ── Ghostface watermark ── */
.hero__ghostface-wm {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: clamp(320px, 45vw, 600px);
  opacity: 0.07;
  pointer-events: none;
  z-index: 0;
  filter: blur(1px);

  :deep(svg) { width: 100%; height: 100%; }
}

.ghost-wm-enter-active { transition: opacity 1.2s ease; }
.ghost-wm-leave-active { transition: opacity 0.8s ease; }
.ghost-wm-enter-from,
.ghost-wm-leave-to     { opacity: 0 !important; }

/* ── Scream bio italic style ── */
.hero__bio--scream em {
  color: var(--accent-color);
  font-style: italic;
}
</style>

<template>
  <section id="experience" class="section-wrap exp-section" :class="{ 'is-scream': isScream }">
    <div class="container-xl">

      <!-- Header -->
      <div class="sec-head" v-motion-fade-visible-once>
        <span class="eyebrow">{{ t('exp.eyebrow') }}</span>
        <h2 class="sh"><span class="gt">{{ t('exp.title') }}</span></h2>
        <p class="sec-desc">{{ t('exp.desc') }}</p>
      </div>

      <div class="exp-layout">

        <!-- ── TIMELINE (main jobs) ──────────────── -->
        <div class="timeline">

          <!-- vertical line -->
          <div class="tl-line" />

          <template v-for="(job, i) in jobs" :key="job.id">

          <!-- Knife scratch separator (Scream theme) -->
          <div v-if="isScream && i > 0" class="tl-scratch" v-html="scratchSvg" />

          <article
            class="tl-item"
            v-motion-slide-visible-bottom
          >
            <!-- dot -->
            <div class="tl-dot" :style="{ background: job.color, boxShadow: `0 0 14px ${job.color}90` }">
              <div class="tl-dot-ring" :style="{ borderColor: job.color }" />
            </div>

            <!-- card -->
            <div
              class="tl-card gc"
              :class="{ 'tl-card--open': expanded === job.id }"
              @click="toggle(job.id)"
            >
              <!-- top row -->
              <div class="tl-card__top">
                <div class="tl-card__meta">
                  <span class="tl-card__company" :style="{ color: job.color }">{{ job.company }}</span>
                  <h3 class="tl-card__role">{{ job.role }}</h3>
                  <div class="tl-card__period">
                    <CalendarDays :size="12" />
                    {{ job.period }}
                    <span v-if="job.duration" class="tl-card__dur">· {{ job.duration }}</span>
                    <span v-if="job.team" class="tl-card__team">
                      <Users :size="12" /> {{ job.team }}
                    </span>
                  </div>
                </div>
                <div class="tl-card__num font-mono">{{ String(i + 1).padStart(2,'0') }}</div>
                <ChevronDown
                  :size="16"
                  class="tl-card__chev"
                  :class="{ 'tl-card__chev--open': expanded === job.id }"
                />
              </div>

              <!-- tags -->
              <div class="tl-tags">
                <span v-for="t in job.tags" :key="t" class="tl-tag">{{ t }}</span>
              </div>

              <!-- expanded -->
              <Transition name="expand">
                <div v-if="expanded === job.id" class="tl-expand">
                  <p class="tl-expand__desc">{{ job.desc }}</p>
                  <ul class="tl-ach">
                    <li v-for="a in job.ach" :key="a" class="tl-ach__item">
                      <span class="tl-ach__dot" :style="{ background: job.color }" />
                      {{ a }}
                    </li>
                  </ul>
                  <div v-if="job.projects?.length" class="tl-projects">
                    <span class="font-mono text-xs" style="color:var(--text-3)">{{ t('exp.projects_label') }}:</span>
                    <div class="tl-projects__list">
                      <span
                        v-for="p in job.projects"
                        :key="p"
                        class="tl-project-pill"
                      >{{ p }}</span>
                    </div>
                  </div>
                </div>
              </Transition>
            </div>
          </article>
          </template>
        </div>

        <!-- ── FREELANCE TRACK (sidebar) ─────────── -->
        <aside class="freelance-track gc" v-motion-slide-visible-right>
          <div class="ft-header">
            <div class="ft-icon">
              <Terminal :size="18" style="color:var(--amber)" />
            </div>
            <div>
              <p class="ft-eyebrow">{{ t('exp.freelance.eyebrow') }}</p>
              <h3 class="ft-title">{{ t('exp.freelance.title') }}</h3>
              <p class="ft-sub">{{ t('exp.freelance.sub') }}</p>
            </div>
            <div class="ft-live">
              <span class="ft-live-dot" />
              {{ t('exp.freelance.live') }}
            </div>
          </div>

          <hr class="glow-line my-5" />

          <!-- Featured project -->
          <div class="ft-project">
            <div class="ft-project__label font-mono text-xs" style="color:var(--amber)">
              {{ t('exp.freelance.featured_label') }}
            </div>
            <h4 class="ft-project__name">{{ t('exp.freelance.project_name') }}</h4>
            <p class="ft-project__desc">{{ t('exp.freelance.project_desc') }}</p>

            <div class="ft-platforms">
              <div v-for="pl in platforms" :key="pl.label" class="ft-platform">
                <component :is="pl.icon" :size="15" :style="{ color: pl.color }" />
                <div>
                  <p class="ft-platform__name">{{ pl.label }}</p>
                  <p class="ft-platform__stack">{{ pl.stack }}</p>
                </div>
              </div>
            </div>
          </div>

          <hr class="glow-line my-5" />

          <p class="ft-note">{{ t('exp.freelance.note') }}</p>

          <div class="ft-tags">
            <span v-for="t in ftTags" :key="t" class="tl-tag">{{ t }}</span>
          </div>
        </aside>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CalendarDays, Users, ChevronDown, Terminal, Monitor, Smartphone, Globe } from 'lucide-vue-next'
import { useThemeStore } from '~/stores/useThemeStore'

const { t, tm, rt } = useI18n()
const { current: currentTheme } = storeToRefs(useThemeStore())
const isScream = computed(() => currentTheme.value === 'scream')

const scratchSvg = `<svg viewBox="0 0 700 20" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
  <path d="M0 10 C80 8 160 12 240 9 C320 6 400 13 480 10 C560 7 640 11 700 10" stroke="rgba(139,0,0,0.55)" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <path d="M0 12 C100 10 200 14 300 11 C400 8 500 13 600 11 C650 10 680 12 700 12" stroke="rgba(180,0,0,0.28)" stroke-width="0.7" fill="none" stroke-linecap="round"/>
  <path d="M0 7 C60 5 120 9 180 7 C240 5 300 8 360 7" stroke="rgba(220,38,38,0.18)" stroke-width="0.5" fill="none" stroke-linecap="round"/>
  <circle cx="95" cy="14" r="2.2" fill="rgba(139,0,0,0.62)"/>
  <path d="M95 14 L94 21 L96 14" fill="rgba(139,0,0,0.42)"/>
  <circle cx="258" cy="13" r="2.8" fill="rgba(139,0,0,0.55)"/>
  <path d="M258 13 L257 22 L259 13" fill="rgba(139,0,0,0.38)"/>
  <circle cx="430" cy="15" r="2" fill="rgba(139,0,0,0.58)"/>
  <path d="M430 15 L429 20 L431 15" fill="rgba(139,0,0,0.35)"/>
  <circle cx="590" cy="13" r="2.5" fill="rgba(139,0,0,0.50)"/>
  <path d="M590 13 L589 21 L591 13" fill="rgba(139,0,0,0.32)"/>
</svg>`

// Хелпер: tm() возвращает AST-объекты, rt() рендерит их в строки
const tArr = (key: string): string[] =>
  (tm(key) as unknown[]).map(item => rt(item as Parameters<typeof rt>[0]))

const expanded = ref<string | null>('bradis')
const toggle   = (id: string) => { expanded.value = expanded.value === id ? null : id }

interface Job {
  id: string; company: string; role: string
  period: string; duration?: string; team?: string
  color: string; tags: string[]; desc: string
  ach: string[]; projects?: string[]
}

// In Scream theme all accent colors collapse to blood-red shades
const jc = (normal: string, i: number) =>
  isScream.value ? (['#dc2626', '#b91c1c', '#991b1b'] as const)[i] : normal

const jobs = computed<Job[]>(() => [
  {
    id:       'bradis',
    company:  'Bradis Telecom',
    role:     t('exp.jobs.bradis.role'),
    period:   t('exp.jobs.bradis.period'),
    team:     t('exp.jobs.bradis.team'),
    color:    jc('#8b5cf6', 0),
    tags:     ['Vue 3', 'Nuxt 4', 'TypeScript', 'Pinia', 'KEGOC'],
    desc:     t('exp.jobs.bradis.desc'),
    ach:      tArr('exp.jobs.bradis.ach'),
    projects: ['KEGOC Energy Monitoring'],
  },
  {
    id:       'avrora',
    company:  'Avrora Holding',
    role:     t('exp.jobs.avrora.role'),
    period:   t('exp.jobs.avrora.period'),
    duration: t('exp.jobs.avrora.duration'),
    team:     t('exp.jobs.avrora.team'),
    color:    jc('#2dd4bf', 1),
    tags:     ['Vue 3', 'Nuxt', 'Next.js', 'TypeScript', 'SORM', 'Kalkan'],
    desc:     t('exp.jobs.avrora.desc'),
    ach:      tArr('exp.jobs.avrora.ach'),
    projects: ['SORM', 'Kalkan', 'Smart Su'],
  },
  {
    id:       'imarketing',
    company:  'IMarketing',
    role:     t('exp.jobs.imarketing.role'),
    period:   t('exp.jobs.imarketing.period'),
    duration: t('exp.jobs.imarketing.duration'),
    color:    jc('#ec4899', 2),
    tags:     ['Vue 2', 'Nuxt 2', 'SCSS', 'JavaScript'],
    desc:     t('exp.jobs.imarketing.desc'),
    ach:      tArr('exp.jobs.imarketing.ach'),
    projects: ['GreenCity', 'Duende', 'Inmarko'],
  },
])

const platforms = computed(() => [
  { label: t('exp.freelance.platforms.desktop'), stack: 'Tauri + Vue 3', icon: Monitor,    color: isScream.value ? '#dc2626' : '#8b5cf6' },
  { label: t('exp.freelance.platforms.mobile'),  stack: 'Ionic + Vue 3', icon: Smartphone, color: isScream.value ? '#b91c1c' : '#2dd4bf' },
  { label: t('exp.freelance.platforms.admin'),   stack: 'Vue 3 + WS',    icon: Globe,      color: isScream.value ? '#991b1b' : '#f59e0b' },
])

const ftTags = ['Tauri', 'Ionic', 'Vue 3', 'TypeScript', 'WebSocket', 'GitHub Actions']
</script>

<style scoped lang="scss">
.sec-head {
  text-align: center;
  margin-bottom: 72px;
}
.sec-desc {
  font-size: 16px;
  color: var(--text-2);
  max-width: 500px;
  margin: 0 auto;
}

/* Layout */
.exp-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: start;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 340px;
  }
}

/* ── Timeline ── */
.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tl-line {
  position: absolute;
  left: 7px;
  top: 8px;
  bottom: 8px;
  width: 1px;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(var(--accent-rgb), .4) 8%,
    rgba(var(--accent-rgb), .25) 50%,
    rgba(var(--accent-rgb), .4) 92%,
    transparent
  );
}

.tl-item {
  display: flex;
  gap: 24px;
  position: relative;
}

.tl-dot {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  margin-top: 22px;
  position: relative;
  z-index: 1;
}
.tl-dot-ring {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  border: 1px solid;
  opacity: .35;
  animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite;
}

.tl-card {
  flex: 1;
  padding: 22px 22px 18px;
  cursor: pointer;

  &--open {
    border-color: var(--border-glow) !important;
    box-shadow: 0 0 32px rgba(var(--accent-rgb), .1) !important;
  }
}

.tl-card__top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}

.tl-card__meta { flex: 1; }

.tl-card__company {
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
  display: block;
  margin-bottom: 4px;
}
.tl-card__role {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-1);
  margin-bottom: 6px;
}
.tl-card__period {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 12px;
  color: var(--text-3);
  font-family: 'JetBrains Mono', monospace;
}
.tl-card__dur  { color: var(--text-3); }
.tl-card__team {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 100px;
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.08);
  font-size: 11px;
  color: var(--text-2);
}
.tl-card__num {
  font-size: 42px;
  font-weight: 800;
  color: rgba(255,255,255,.04);
  line-height: 1;
  flex-shrink: 0;
  user-select: none;

  /* Hide big decorative number on narrow screens */
  @media (max-width: 480px) { display: none; }
}
.tl-card__chev {
  color: var(--text-3);
  flex-shrink: 0;
  margin-top: 4px;
  transition: transform .3s ease;
  &--open { transform: rotate(180deg); }
}

/* Tags */
.tl-tags { display:flex; flex-wrap:wrap; gap:6px; }
.tl-tag {
  padding: 3px 10px;
  border-radius: 100px;
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  color: var(--text-3);
  border: 1px solid var(--border);
  background: var(--glass);
  transition: border-color .2s, color .2s;
}

/* Expand */
.tl-expand {
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px solid rgba(255,255,255,.06);
}
.tl-expand__desc {
  font-size: 14px;
  color: var(--text-2);
  line-height: 1.72;
  margin-bottom: 14px;
}
.tl-ach { display:flex; flex-direction:column; gap:8px; margin-bottom:16px; }
.tl-ach__item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 13px;
  color: var(--text-2);
  line-height: 1.6;
}
.tl-ach__dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 7px;
}
.tl-projects { margin-top: 4px; }
.tl-projects__list { display:flex; flex-wrap:wrap; gap:6px; margin-top:6px; }
.tl-project-pill {
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  background: rgba(var(--accent-rgb), .1);
  border: 1px solid rgba(var(--accent-rgb), .25);
  color: var(--accent-color);
}

/* Expand transition */
.expand-enter-active, .expand-leave-active {
  transition: opacity .3s ease, max-height .4s ease, padding-top .3s ease, margin-top .3s ease;
  overflow: hidden;
  max-height: 800px;
}
.expand-enter-from, .expand-leave-to {
  opacity: 0;
  max-height: 0;
  padding-top: 0 !important;
  margin-top: 0 !important;
}

/* ── Freelance sidebar ── */
.freelance-track {
  padding: 26px;
  border-color: rgba(var(--accent-rgb), .22) !important;
  position: sticky;
  top: 90px;
}

.ft-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.ft-icon {
  flex-shrink: 0;
  width: 44px; height: 44px;
  border-radius: 12px;
  background: rgba(var(--accent-rgb), .1);
  border: 1px solid rgba(var(--accent-rgb), .25);
  display: flex; align-items: center; justify-content: center;
}
.ft-eyebrow {
  font-size: 10px;
  font-family: 'JetBrains Mono', monospace;
  text-transform: uppercase;
  letter-spacing: .12em;
  color: var(--amber);
  margin-bottom: 2px;
}
.ft-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-1);
}
.ft-sub {
  font-size: 12px;
  color: var(--text-3);
  margin-top: 2px;
}
.ft-live {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 100px;
  background: rgba(var(--accent-rgb), .08);
  border: 1px solid rgba(var(--accent-rgb), .25);
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  color: var(--accent-color);
}
.ft-live-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: var(--accent-color);
  box-shadow: 0 0 7px rgba(var(--accent-rgb), .9);
  animation: pulse 2s cubic-bezier(.4,0,.6,1) infinite;
}

.ft-project__label { margin-bottom: 6px; }
.ft-project__name  { font-size:16px; font-weight:700; color:var(--text-1); margin-bottom:8px; }
.ft-project__desc  { font-size:13px; color:var(--text-2); line-height:1.65; margin-bottom:16px; }

.ft-platforms { display:flex; flex-direction:column; gap:10px; }
.ft-platform {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(255,255,255,.03);
  border: 1px solid var(--border);
  transition: border-color .25s, background .25s;

  &:hover {
    border-color: rgba(var(--accent-rgb), .3);
    background: rgba(var(--accent-rgb), .04);
  }
}
.ft-platform__name  { font-size:13px; font-weight:600; color:var(--text-1); }
.ft-platform__stack { font-size:11px; color:var(--text-3); font-family:'JetBrains Mono',monospace; margin-top:1px; }

.ft-note {
  font-size: 13px;
  color: var(--text-2);
  line-height: 1.65;
  font-style: italic;
  margin-bottom: 14px;
}
.ft-tags { display:flex; flex-wrap:wrap; gap:6px; }

/* ── Knife scratch separator ── */
.tl-scratch {
  width: 100%;
  padding: 0 0 0 40px;
  opacity: 0.85;

  :deep(svg) { width: 100%; height: 20px; }
}

/* ─── Scream 7 overrides: kill all off-theme colors ─────── */
.exp-section.is-scream {

  /* Vertical timeline line — blood drip gradient */
  .tl-line {
    background: linear-gradient(
      to bottom,
      transparent,
      rgba(139,0,0,.55) 8%,
      rgba(220,38,38,.38) 50%,
      rgba(139,0,0,.55) 92%,
      transparent
    ) !important;
  }

  /* Open card glow — red instead of purple */
  .tl-card--open {
    box-shadow: 0 0 32px rgba(139,0,0,.18) !important;
  }

  /* Freelance sidebar border */
  .freelance-track {
    border-color: rgba(139,0,0,.42) !important;
  }

  /* Freelance icon container */
  .ft-icon {
    background: rgba(139,0,0,.14) !important;
    border-color: rgba(220,38,38,.28) !important;
  }

  /* "Live" badge — green → blood red */
  .ft-live {
    background: rgba(139,0,0,.12) !important;
    border-color: rgba(220,38,38,.32) !important;
    color: rgba(255,80,80,.9) !important;
  }
  .ft-live-dot {
    background: #dc2626 !important;
    box-shadow: 0 0 7px rgba(220,38,38,.9) !important;
  }

  /* Featured project label */
  .ft-project__label { color: rgba(220,38,38,.75) !important; }

  /* Platform rows hover */
  .ft-platform:hover {
    border-color: rgba(220,38,38,.32) !important;
    background: rgba(139,0,0,.06) !important;
  }

  /* Eyebrow in freelance sidebar */
  .ft-eyebrow { color: rgba(220,38,38,.75) !important; }
}
</style>

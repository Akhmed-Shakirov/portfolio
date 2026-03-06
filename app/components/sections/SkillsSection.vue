<template>
  <section id="skills" class="section-wrap">
    <div class="container-xl">

      <!-- Header -->
      <div class="sec-head" v-motion-fade-visible-once>
        <span class="eyebrow eyebrow-purple">{{ t('skills.eyebrow') }}</span>
        <h2 class="sh"><span class="gt">{{ t('skills.title') }}</span></h2>
        <p class="sec-desc">{{ t('skills.desc') }}</p>
      </div>

      <!-- Grid -->
      <div class="expertise-grid">
        <div
          v-for="(card, i) in cards"
          :key="card.id"
          class="ex-card gc"
          :class="{ 'ex-card--primary': card.primary }"
          v-motion-slide-visible-bottom
          :style="{ '--delay': `${i * 0.08}s` }"
        >
          <!-- Card top bar accent -->
          <div class="ex-card__accent" :style="{ background: card.color }" />

          <!-- Header -->
          <div class="ex-card__hd">
            <div class="ex-card__ico" :style="{ background: card.iconBg, borderColor: card.color + '30' }">
              <component :is="card.icon" :size="19" :style="{ color: card.color }" />
            </div>
            <div>
              <p class="ex-card__label" :style="{ color: card.color }">{{ card.label }}</p>
              <h3 class="ex-card__title">{{ card.title }}</h3>
            </div>
          </div>

          <!-- Sub-text -->
          <p class="ex-card__sub">{{ card.sub }}</p>

          <!-- Items -->
          <ul class="ex-items">
            <li
              v-for="(item, j) in card.items"
              :key="item.text"
              class="ex-item"
              :style="{ animationDelay: `${i * 0.08 + j * 0.06}s` }"
            >
              <span class="ex-item__check" :style="{ background: card.color + '18', borderColor: card.color + '40' }">
                <Check :size="10" :style="{ color: card.color }" />
              </span>
              <div class="ex-item__body">
                <span class="ex-item__text">{{ item.text }}</span>
                <span v-if="item.note" class="ex-item__note">{{ item.note }}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { Layers, BarChart2, Smartphone, Users, Check } from 'lucide-vue-next'
import { useThemeStore } from '~/stores/useThemeStore'

const { t, tm, rt } = useI18n()
const { current: currentTheme } = storeToRefs(useThemeStore())
const isScream = computed(() => currentTheme.value === 'scream')

// tm() → AST, rt() → string; для массива объектов рендерим каждое поле
const tItems = (key: string): { text: string; note: string }[] =>
  (tm(key) as unknown[]).map((raw) => {
    const item = raw as Record<string, Parameters<typeof rt>[0]>
    return { text: rt(item.text), note: rt(item.note) }
  })

// Scream palette — four shades of blood red per card slot
const screamColors = ['#dc2626', '#ef4444', '#b91c1c', '#991b1b']
const sc = (i: number) => isScream.value
  ? { color: screamColors[i], iconBg: `rgba(${['220,38,38','239,68,68','185,28,28','153,27,27'][i]},.14)` }
  : null

const cards = computed(() => [
  {
    id:      'arch',
    primary: false,
    label:   t('skills.cards.arch.label'),
    title:   t('skills.cards.arch.title'),
    sub:     t('skills.cards.arch.sub'),
    icon:    Layers,
    color:   sc(0)?.color  ?? '#8b5cf6',
    iconBg:  sc(0)?.iconBg ?? 'rgba(139,92,246,.12)',
    items:   tItems('skills.cards.arch.items'),
  },
  {
    id:      'solutions',
    primary: false,
    label:   t('skills.cards.solutions.label'),
    title:   t('skills.cards.solutions.title'),
    sub:     t('skills.cards.solutions.sub'),
    icon:    BarChart2,
    color:   sc(1)?.color  ?? '#2dd4bf',
    iconBg:  sc(1)?.iconBg ?? 'rgba(45,212,191,.12)',
    items:   tItems('skills.cards.solutions.items'),
  },
  {
    id:      'cross',
    primary: false,
    label:   t('skills.cards.cross.label'),
    title:   t('skills.cards.cross.title'),
    sub:     t('skills.cards.cross.sub'),
    icon:    Smartphone,
    color:   sc(2)?.color  ?? '#f59e0b',
    iconBg:  sc(2)?.iconBg ?? 'rgba(245,158,11,.12)',
    items:   tItems('skills.cards.cross.items'),
  },
  {
    id:      'lead',
    primary: false,
    label:   t('skills.cards.lead.label'),
    title:   t('skills.cards.lead.title'),
    sub:     t('skills.cards.lead.sub'),
    icon:    Users,
    color:   sc(3)?.color  ?? '#ec4899',
    iconBg:  sc(3)?.iconBg ?? 'rgba(236,72,153,.12)',
    items:   tItems('skills.cards.lead.items'),
  },
])
</script>

<style scoped lang="scss">
.sec-head { text-align: center; margin-bottom: 64px; }
.sec-desc { font-size: 16px; color: var(--text-2); max-width: 480px; margin: 0 auto; }

/* ── Grid ── */
.expertise-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;

  @media (min-width: 768px)  { grid-template-columns: 1fr 1fr; }
  @media (min-width: 1280px) { grid-template-columns: repeat(4, 1fr); }
}

/* ── Card ── */
.ex-card {
  position: relative;
  padding: 28px 24px 26px;
  overflow: hidden;
  transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;

  &:hover {
    transform: translateY(-6px);
  }

  &--primary {
    border-color: rgba(var(--accent-rgb), .25) !important;

    @media (min-width: 1280px) {
      box-shadow: 0 0 40px rgba(var(--accent-rgb), .08);
    }
  }
}

/* Тонкая линия-акцент сверху */
.ex-card__accent {
  position: absolute;
  top: 0; left: 24px; right: 24px;
  height: 1px;
  border-radius: 0 0 2px 2px;
  opacity: .7;
}

/* Header */
.ex-card__hd {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 14px;
}
.ex-card__ico {
  flex-shrink: 0;
  width: 42px; height: 42px;
  border-radius: 11px;
  border: 1px solid transparent;
  display: flex; align-items: center; justify-content: center;
}
.ex-card__label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  margin-bottom: 3px;
  opacity: .85;
}
.ex-card__title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-1);
  line-height: 1.3;
}

/* Sub-text */
.ex-card__sub {
  font-size: 12px;
  color: var(--text-3);
  line-height: 1.65;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255,255,255,.05);
}

/* Items */
.ex-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ex-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  animation: tag-in .45s ease both;
}

.ex-item__check {
  flex-shrink: 0;
  width: 18px; height: 18px;
  border-radius: 5px;
  border: 1px solid transparent;
  display: flex; align-items: center; justify-content: center;
  margin-top: 1px;
}

.ex-item__body {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.ex-item__text {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-1);
  line-height: 1.4;
}

.ex-item__note {
  font-size: 11px;
  font-family: 'JetBrains Mono', monospace;
  color: var(--text-3);
  line-height: 1.4;
}
</style>

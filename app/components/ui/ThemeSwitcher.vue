<template>
  <div class="ts-dock" :class="{ 'ts-dock--open': open }">

    <!-- Toggle pill -->
    <button class="ts-toggle" @click="open = !open" :title="open ? 'Close' : 'Themes'">
      <Palette :size="16" />
      <span class="ts-toggle__label">{{ open ? '' : currentMeta?.label }}</span>
      <ChevronUp :size="13" class="ts-toggle__chevron" :class="{ 'ts-toggle__chevron--open': open }" />
    </button>

    <!-- Theme buttons -->
    <Transition name="dock-expand">
      <div v-if="open" class="ts-items">
        <button
          v-for="theme in THEMES"
          :key="theme.id"
          class="ts-item"
          :class="{ 'ts-item--active': current === theme.id }"
          :title="theme.label"
          :style="{ '--t-accent': theme.accent }"
          @click="select(theme.id)"
        >
          <component :is="icons[theme.icon]" :size="18" />
          <span class="ts-item__label">{{ theme.label }}</span>
          <span v-if="current === theme.id" class="ts-item__dot" />
        </button>
      </div>
    </Transition>

  </div>
</template>

<script setup lang="ts">
import {
  Sparkles, Snowflake, Sprout, Sun, Leaf, Ghost, Palette, ChevronUp,
} from 'lucide-vue-next'
import { THEMES, useThemeStore, type Theme } from '~/stores/useThemeStore'

const { current, setTheme } = storeToRefs(useThemeStore())
const { setTheme: applyTheme } = useThemeStore()

const open = ref(false)

const icons: Record<string, unknown> = {
  Sparkles, Snowflake, Sprout, Sun, Leaf, Ghost,
}

const currentMeta = computed(() => THEMES.find(t => t.id === current.value))

const select = (id: Theme) => {
  applyTheme(id)
  open.value = false
}

// Close on outside click
const onOutside = (e: MouseEvent) => {
  const target = e.target as HTMLElement
  if (!target.closest('.ts-dock')) open.value = false
}
onMounted(()  => document.addEventListener('click', onOutside))
onUnmounted(() => document.removeEventListener('click', onOutside))
</script>

<style scoped lang="scss">
.ts-dock {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 200;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

/* Toggle pill */
.ts-toggle {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 18px;
  border-radius: 100px;
  background: var(--glass);
  border: 1px solid var(--border-glow);
  color: var(--text-1);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px var(--border);
  transition: box-shadow 0.3s, transform 0.2s, border-color 0.3s;
  white-space: nowrap;

  &:hover {
    box-shadow: 0 0 24px rgba(var(--accent), 0.25), 0 4px 24px rgba(0,0,0,0.5);
    transform: translateY(-2px);
  }
}
.ts-toggle__label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  opacity: 0.75;
  min-width: 36px;
}
.ts-toggle__chevron {
  transition: transform 0.3s ease;
  &--open { transform: rotate(180deg); }
}

/* Items dock */
.ts-items {
  display: flex;
  gap: 6px;
  padding: 10px 14px;
  background: var(--glass);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid var(--border);
  border-radius: 20px;
  box-shadow: 0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px var(--border-glow);
}

.ts-item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 10px 14px;
  border-radius: 14px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-3);
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
  min-width: 56px;

  &:hover {
    background: rgba(255,255,255,0.06);
    color: var(--text-1);
    transform: translateY(-3px);
  }

  &--active {
    background: color-mix(in srgb, var(--t-accent) 16%, transparent);
    border-color: color-mix(in srgb, var(--t-accent) 45%, transparent);
    color: var(--t-accent);
    box-shadow: 0 0 16px color-mix(in srgb, var(--t-accent) 20%, transparent);
  }
}
.ts-item__label {
  font-size: 9px;
  font-family: 'JetBrains Mono', monospace;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  line-height: 1;
}
.ts-item__dot {
  position: absolute;
  bottom: 5px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--t-accent);
  box-shadow: 0 0 6px var(--t-accent);
}

/* Expand transition */
.dock-expand-enter-active {
  animation: dock-in 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.dock-expand-leave-active {
  animation: dock-out 0.18s ease-in forwards;
}
@keyframes dock-in {
  from { opacity: 0; transform: translateY(12px) scale(0.92); }
  to   { opacity: 1; transform: translateY(0)    scale(1); }
}
@keyframes dock-out {
  from { opacity: 1; transform: translateY(0)   scale(1); }
  to   { opacity: 0; transform: translateY(8px) scale(0.95); }
}
</style>

<template>
  <div class="page">

    <!-- ── Background Anomalies (theme-driven) ── -->
    <Transition name="anomaly-fade" mode="out-in">
      <UiAnomalyBackground    v-if="theme === 'default'" key="default" />
      <AnomaliesAnomalyWinter v-else-if="theme === 'winter'" key="winter" />
      <AnomaliesAnomalySpring v-else-if="theme === 'spring'" key="spring" />
      <AnomaliesAnomalySummer v-else-if="theme === 'summer'" key="summer" />
      <AnomaliesAnomalyAutumn v-else-if="theme === 'autumn'" key="autumn" />
      <AnomaliesAnomalyScream v-else-if="theme === 'scream'" key="scream" />
    </Transition>

    <!-- Rocket trails only for default theme -->
    <UiRocketTrails v-if="theme === 'default'" />

    <UiNavBar />

    <main>
      <SectionsHeroSection />
      <SectionsExperienceSection />
      <SectionsSkillsSection />
      <SectionsContactSection />
    </main>

    <UiThemeSwitcher />
  </div>
</template>

<script setup lang="ts">
import { useThemeStore } from '~/stores/useThemeStore'

const store = useThemeStore()
const { current: theme } = storeToRefs(store)
</script>

<style scoped lang="scss">
.page {
  position: relative;
  background: var(--bg);
  min-height: 100vh;
  transition: background-color 0.6s ease;
}
main {
  position: relative;
  z-index: 10;
  isolation: isolate;
}

/* Anomaly crossfade */
.anomaly-fade-enter-active,
.anomaly-fade-leave-active {
  transition: opacity 0.7s ease;
  position: fixed;
  inset: 0;
}
.anomaly-fade-enter-from,
.anomaly-fade-leave-to {
  opacity: 0;
}
</style>

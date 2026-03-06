<template>
  <NuxtPage />
</template>

<script setup lang="ts">
import { useThemeStore } from '~/stores/useThemeStore'

const store = useThemeStore()

onMounted(() => {
  store.init()
})
</script>

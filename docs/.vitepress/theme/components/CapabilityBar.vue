<script setup lang="ts">
// The 80 / 15 / 5 bar. The whole bar is the 100%; never draw a bracket over part of it.
withDefaults(defineProps<{ caption?: string; height?: number }>(), { height: 20 })
</script>

<template>
  <div class="eo-bar-wrap">
    <div
      class="eo-bar"
      role="img"
      aria-label="80% SuperApps, 15% Workbench, 5% edge"
      :style="{ height: `${height}px`, borderRadius: `${height / 2}px` }"
    >
      <span style="width: 80%; background: var(--eo-color-tier-80)"></span>
      <span style="width: 15%; background: var(--eo-color-tier-15)"></span>
      <span style="width: 5%; background: var(--eo-color-tier-5)"></span>
    </div>
    <p v-if="caption" class="eo-mono">{{ caption }}</p>
  </div>
</template>

<style scoped>
.eo-bar-wrap { display: flex; flex-direction: column; gap: 14px; margin: 24px 0; }
.eo-bar { display: flex; overflow: hidden; background: var(--eo-color-track); }
.eo-bar span { display: block; height: 100%; }
p { margin: 0 !important; text-align: center; color: var(--eo-color-text); line-height: 1.5; }
</style>

<script setup lang="ts">
defineProps<{ value: number; label: string }>()
</script>

<template>
  <div class="eo-progress" role="progressbar" :aria-valuenow="value" aria-valuemin="0" aria-valuemax="100" :aria-label="label">
    <span :style="{ width: `${Math.max(0, Math.min(100, value))}%` }"></span>
  </div>
</template>

<style scoped>
.eo-progress { height: 8px; border-radius: 4px; background: var(--eo-color-track); overflow: hidden; }
span { display: block; height: 100%; background: var(--eo-color-tier-80); border-radius: 4px; }
</style>

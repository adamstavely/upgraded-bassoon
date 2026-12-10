<script setup lang="ts">
// Stands in for a screenshot that hasn't been exported yet. Real images go in docs/public/design/.
defineProps<{ label?: string }>()
</script>

<template>
  <div class="eo-shot-placeholder" role="img" :aria-label="label ? `Screenshot to come: ${label}` : 'Screenshot to come'">
    <span class="eo-mono">Screenshot to come</span>
  </div>
</template>

<style scoped>
.eo-shot-placeholder { display: grid; place-items: center; aspect-ratio: 16 / 9; width: 100%; border: 1px dashed var(--eo-color-line-strong); border-radius: var(--eo-radius-m); background: repeating-linear-gradient(135deg, transparent 0 10px, var(--eo-color-track) 10px 11px); }
span { color: var(--eo-color-text-mute); font-size: 11px; }
</style>

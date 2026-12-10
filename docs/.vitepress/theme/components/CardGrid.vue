<script setup lang="ts">
withDefaults(defineProps<{ min?: number }>(), { min: 170 })
</script>

<template>
  <div class="eo-card-grid" :style="{ '--eo-grid-min': `${min}px` }"><slot /></div>
</template>

<style scoped>
.eo-card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(var(--eo-grid-min), 100%), 1fr)); gap: 16px; margin: 28px 0; }
</style>

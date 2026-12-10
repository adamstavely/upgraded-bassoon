<script setup lang="ts">
import IsoFigure from './IsoFigure.vue'
defineProps<{ eyebrow: string; title: string; figure?: string }>()
</script>

<template>
  <div class="eo-tile eo-concept-card">
    <div v-if="figure" class="figure"><IsoFigure :name="figure" decorative /></div>
    <p class="eo-mono eo-eyebrow" :class="{ big: /%$/.test(eyebrow) }" :data-tier="eyebrow">{{ eyebrow }}</p>
    <p class="title">{{ title }}</p>
    <p class="body"><slot /></p>
  </div>
</template>

<style scoped>
.eo-concept-card { gap: 10px; }
.figure { padding: 0 16px 8px; max-width: 200px; margin: 0 auto; width: 100%; }
p { margin: 0 !important; }
.title { font-family: var(--eo-font-display); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--eo-color-text); }
.body { font-size: 16px; line-height: 1.5; color: var(--eo-color-text-soft); }
.eo-eyebrow.big { font-family: var(--eo-font-display); font-size: 40px; letter-spacing: -0.02em; text-transform: none; font-weight: 600; line-height: 1.1; margin-top: 8px !important; }
.eo-eyebrow.big[data-tier='80%'] { color: var(--eo-color-tier-80-text); }
.eo-eyebrow.big[data-tier='15%'] { color: var(--eo-color-tier-15-text); }
.eo-eyebrow.big[data-tier='5%'] { color: var(--eo-color-text); }
</style>

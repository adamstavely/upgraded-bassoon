<script setup lang="ts">
import { withBase } from 'vitepress'
import IsoFigure from './IsoFigure.vue'
defineProps<{ link: string; navTitle: string; title: string; lede: string; illustration: string }>()
</script>

<template>
  <a class="eo-tile eo-tile--link eo-concept-tile" :href="withBase(link)">
    <div class="figure"><IsoFigure :name="illustration" decorative /></div>
    <span class="eo-mono eo-eyebrow">{{ navTitle }}</span>
    <span class="title">{{ title }}</span>
    <span class="lede">{{ lede }}</span>
    <span class="chips"><span class="eo-chip">For developers</span><span class="eo-chip">For end users</span></span>
  </a>
</template>

<style scoped>
.eo-concept-tile { padding: 8px 24px 24px; }
.figure { padding: 24px 40px 12px; max-width: 280px; width: 100%; margin: 0 auto; flex: 1; display: flex; align-items: center; }
.title { font-family: var(--eo-font-display); font-size: 24px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.25; color: var(--eo-color-text); }
.lede { color: var(--eo-color-text-soft); font-size: 16px; line-height: 1.5; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
</style>

<script setup lang="ts">
import { withBase } from 'vitepress'
import Chip from './Chip.vue'
import ShotPlaceholder from './ShotPlaceholder.vue'
import IsoFigure from './IsoFigure.vue'
import type { DesignItem } from '../data/design.data'
import { statusTone } from '../composables/format'
defineProps<{ item: DesignItem }>()
</script>

<template>
  <a class="eo-tile eo-tile--link eo-design-card" :href="withBase(item.url)">
    <div class="thumb">
      <img v-if="item.thumbnail" :src="withBase(item.thumbnail)" alt="" loading="lazy" />
      <div v-else-if="item.group === 'Components' || item.group === 'Interaction patterns'" class="fig"><IsoFigure :name="item.illustration ?? 'design-component'" decorative /></div>
      <ShotPlaceholder v-else :label="item.title" />
    </div>
    <span class="row">
      <span class="eo-mono type">{{ item.type }}</span>
      <Chip :tone="statusTone(item.status)">{{ item.status }}</Chip>
    </span>
    <span class="title">{{ item.title }}</span>
    <span class="eo-mono meta">{{ item.meta }}</span>
  </a>
</template>

<style scoped>
.eo-design-card { padding: 20px 20px 24px; }
.thumb { height: 150px; border-radius: var(--eo-radius-m); border: 1px solid var(--eo-color-line-soft); overflow: hidden; display: grid; place-items: center; }
.thumb img { width: 100%; height: 100%; object-fit: cover; }
.thumb :deep(.eo-shot-placeholder) { aspect-ratio: auto; height: 100%; border: 0; border-radius: 0; }
.fig { width: 46%; }
.row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 4px; }
.type { color: var(--eo-color-text-mute); font-size: 12px; }
.title { font-family: var(--eo-font-display); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--eo-color-text); }
.meta { color: var(--eo-color-text-mute); font-size: 12px; }
</style>

<script setup lang="ts">
import { withBase } from 'vitepress'
import Chip from './Chip.vue'
import { statusTone } from '../composables/format'
const props = defineProps<{ tag: string; status?: string; title: string; meta?: string; link?: string; tone?: string }>()
const struck = ['Superseded', 'Rejected'].includes(props.status ?? '')
</script>

<template>
  <li class="eo-item-row">
    <Chip :tone="tone ?? statusTone(status ?? tag)">{{ tag }}</Chip>
    <component :is="link ? 'a' : 'span'" :href="link ? withBase(link) : undefined" class="title" :class="{ struck }">{{ title }}</component>
    <span v-if="meta" class="meta eo-mono">{{ meta }}</span>
  </li>
</template>

<style scoped>
.eo-item-row { display: flex; align-items: center; gap: 16px; padding: 18px 0; border-top: 1px solid var(--eo-color-line); position: relative; }
.title { flex: 1; font-size: 17px; font-weight: 600; line-height: 1.35; color: var(--eo-color-text); text-decoration: none; }
a.title::after { content: ''; position: absolute; inset: 0; }
a.title:hover { color: var(--eo-color-tier-80-text); }
.struck { text-decoration: line-through; color: var(--eo-color-text-mute); }
.meta { color: var(--eo-color-text-mute); text-align: right; white-space: nowrap; }
@media (max-width: 640px) { .eo-item-row { flex-wrap: wrap; } .meta { width: 100%; text-align: left; } }
</style>

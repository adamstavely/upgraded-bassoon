<script setup lang="ts">
import { withBase } from 'vitepress'
defineProps<{ title: string; id?: string; eyebrow?: string; link?: { text: string; href: string }; note?: string; level?: 2 | 3 }>()
</script>

<template>
  <div class="eo-section-head">
    <div>
      <p v-if="eyebrow" class="eo-mono eo-eyebrow">{{ eyebrow }}</p>
      <component :is="`h${level ?? 2}`" :id="id" class="eo-h2" :tabindex="id ? -1 : undefined">{{ title }}</component>
    </div>
    <slot>
      <a v-if="link" class="eo-mono eo-arrow-link" :href="link.href.startsWith('/') ? withBase(link.href) : link.href">{{ link.text }}</a>
      <p v-else-if="note" class="eo-mono note">{{ note }}</p>
    </slot>
  </div>
</template>

<style scoped>
.eo-section-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px 24px; margin-bottom: 24px; }
.eo-h2 { margin: 0; }
.eo-eyebrow { margin: 0 0 12px; }
.note { margin: 0; color: var(--eo-color-text-mute); }
</style>

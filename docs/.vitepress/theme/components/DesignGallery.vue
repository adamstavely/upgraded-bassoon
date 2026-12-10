<script setup lang="ts">
// Reads `gallery` from the page frontmatter: <DesignGallery />
// Real frames live in docs/public/design/. Until then a placeholder holds the space.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import ShotPlaceholder from './ShotPlaceholder.vue'
const { frontmatter } = useData()
const items = computed(() => (frontmatter.value.gallery ?? []) as { src: string; caption: string; alt?: string }[])
const real = (src: string) => src.startsWith('/') && !/^\[.*\]$/.test(src)
</script>

<template>
  <div v-if="items.length" class="eo-gallery">
    <figure v-for="g in items" :key="g.caption">
      <img v-if="real(g.src)" :src="withBase(g.src)" :alt="g.alt ?? g.caption" loading="lazy" data-zoomable />
      <ShotPlaceholder v-else :label="g.caption" />
      <figcaption class="eo-mono">{{ g.caption }}</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.eo-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 16px; margin: 28px 0 40px; }
figure { margin: 0; display: flex; flex-direction: column; gap: 10px; }
img { width: 100%; border-radius: var(--eo-radius-m); border: 1px solid var(--eo-color-line-soft); }
figcaption { color: var(--eo-color-text-mute); font-size: 12px; }
</style>

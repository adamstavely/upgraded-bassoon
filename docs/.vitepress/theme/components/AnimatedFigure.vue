<script setup lang="ts">
// An illustration that builds itself once on load. The SVG is placed inline (an <img> can't be
// styled from the page), with dark and light copies swapped by CSS like IsoFigure.
// Pieces are grouped by build step in the generator (tools/illustrations, export_animated);
// the animation lives in styles/base.css and is off under prefers-reduced-motion.
const files = import.meta.glob('../../../public/illustrations/*/*-animated.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const props = defineProps<{ name: string }>()
const svg = (mode: 'dark' | 'light') => files[`../../../public/illustrations/${mode}/${props.name}-animated.svg`] ?? ''
</script>

<template>
  <figure class="eo-figure eo-anim-figure">
    <div class="eo-only-dark" v-html="svg('dark')" />
    <div class="eo-only-light" v-html="svg('light')" />
  </figure>
</template>

<style scoped>
.eo-anim-figure { margin: 0; }
.eo-anim-figure :deep(svg) { display: block; width: 100%; height: auto; }
</style>

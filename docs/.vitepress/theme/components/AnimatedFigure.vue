<script lang="ts">
const files = import.meta.glob('../../../public/illustrations/*/*-animated.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const key = (mode: 'dark' | 'light', name: string) => `../../../public/illustrations/${mode}/${name}-animated.svg`
/** True when the generator wrote an animated variant (it is listed in tools/illustrations/animation.json). */
export const hasAnimated = (name?: string) => !!name && key('dark', name) in files
</script>

<script setup lang="ts">
// An illustration that builds itself once on load. The SVG is placed inline (an <img> can't be
// styled from the page), with dark and light copies swapped by CSS like IsoFigure.
// Pieces are grouped by build step in the generator (tools/illustrations, export_animated);
// the animation lives in styles/base.css and is off under prefers-reduced-motion.
const props = defineProps<{ name: string }>()
const svg = (mode: 'dark' | 'light') => files[key(mode, props.name)] ?? ''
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

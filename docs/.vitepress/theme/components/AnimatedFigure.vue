<script lang="ts">
import { data } from '../data/illustrations.data'
/** True when the generator wrote an animated variant (it is listed in tools/illustrations/animation.json). */
export const hasAnimated = (name?: string) => !!name && !!data.animated[name]?.dark
</script>

<script setup lang="ts">
// An illustration that builds itself once on load. The SVG is placed inline (an <img> can't be
// styled from the page), with dark and light copies swapped by CSS like IsoFigure.
// Pieces are grouped by build step in the generator (tools/illustrations, export_animated);
// the animation lives in styles/base.css and is off under prefers-reduced-motion.
const props = defineProps<{ name: string }>()
const svg = (mode: 'dark' | 'light') => data.animated[props.name]?.[mode] ?? ''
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

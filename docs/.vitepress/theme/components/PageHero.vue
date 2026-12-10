<script setup lang="ts">
// The hero row used by every page: eyebrow, h1, lede, optional illustration on the right.
// The illustration builds itself in on load when tools/illustrations/animation.json lists it.
import { withBase } from 'vitepress'
import IsoFigure from './IsoFigure.vue'
import AnimatedFigure, { hasAnimated } from './AnimatedFigure.vue'
defineProps<{
  eyebrow?: string
  title: string
  lede?: string
  illustration?: string
  back?: { text: string; link: string }
  size?: 'xl' | 'l'
  tone?: 'accent' | 'violet'
  /** Show the still illustration even when an animated variant exists. */
  still?: boolean
}>()
</script>

<template>
  <div class="eo-hero" :class="{ 'has-figure': illustration }">
    <a v-if="back" class="eo-mono eo-back" :href="withBase(back.link)">← {{ back.text }}</a>
    <div class="row">
      <div class="copy">
        <p v-if="eyebrow" class="eo-mono eo-eyebrow" :class="tone === 'violet' && 'eo-text-violet'">
          <slot name="eyebrow">{{ eyebrow }}</slot>
        </p>
        <h1 :class="size === 'l' ? 'eo-display-l' : 'eo-display-xl'">{{ title }}</h1>
        <p v-if="lede" class="eo-lede">{{ lede }}</p>
        <slot />
      </div>
      <div v-if="illustration" class="figure">
        <AnimatedFigure v-if="!still && hasAnimated(illustration)" :name="illustration" />
        <IsoFigure v-else :name="illustration" eager />
      </div>
    </div>
  </div>
</template>

<style scoped>
.eo-hero { display: flex; flex-direction: column; gap: 64px; padding-top: 24px; }
.eo-back { color: var(--eo-color-tier-80-text); text-decoration: none; align-self: flex-start; }
.eo-back:hover { text-decoration: underline; }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: 48px; }
.copy { flex: 1 1 480px; display: flex; flex-direction: column; gap: 22px; min-width: 0; }
.copy > * { margin: 0; }
.has-figure .copy { max-width: 720px; }
.figure { flex: 1 1 360px; max-width: 520px; margin-left: auto; }
.eo-lede { max-width: 720px; }
@media (max-width: 768px) { .eo-hero { gap: 40px; } .figure { max-width: 420px; margin: 0 auto; } }
</style>

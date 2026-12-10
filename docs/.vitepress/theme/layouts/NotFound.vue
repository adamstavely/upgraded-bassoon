<script setup lang="ts">
import { withBase } from 'vitepress'
import IsoFigure from '../components/IsoFigure.vue'
</script>

<template>
  <div class="eo-page eo-404">
    <div class="eo-wrap inner">
      <div class="fig"><IsoFigure name="edge-outcome-stop" decorative eager /></div>
      <p class="eo-mono code">404</p>
      <h1 class="eo-display-l">This one isn’t built yet</h1>
      <p class="eo-lede">The page you’re looking for has moved, been retired or was never on the roadmap. No user left stranded, so here are a few ways back.</p>
      <div class="eo-actions">
        <a class="eo-btn eo-btn--primary" :href="withBase('/')">Go home</a>
        <a class="eo-btn eo-btn--secondary" :href="withBase('/learn/')">Browse concepts</a>
        <a class="eo-btn eo-btn--secondary" :href="withBase('/blog/')">Read the blog</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.inner { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 24px; padding-top: 96px; }
.fig { width: 180px; }
.code { color: var(--eo-color-text-mute); margin: 0; }
h1, .eo-lede { margin: 0; }
.eo-lede { max-width: 560px; }
.eo-actions { justify-content: center; }
</style>

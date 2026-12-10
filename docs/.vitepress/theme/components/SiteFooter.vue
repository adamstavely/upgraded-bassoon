<script setup lang="ts">
import { useData } from 'vitepress'
const { theme } = useData()
</script>

<template>
  <footer class="eo-footer">
    <div class="eo-wrap inner">
      <p class="eo-mono">{{ theme.eo?.footer?.left }}</p>
      <p class="eo-mono">
        {{ theme.eo?.footer?.right }} ·
        <a href="/feed.xml" target="_blank" rel="noopener">RSS</a>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.eo-footer { border-top: 1px solid var(--eo-color-line-soft); margin-top: 96px; position: relative; z-index: 1; }
.inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px 24px; padding-top: 32px; padding-bottom: 40px; }
p { margin: 0; color: var(--eo-color-text-mute); }
a { color: var(--eo-color-text-mute); text-decoration: none; }
a:hover { color: var(--eo-color-text); }
</style>

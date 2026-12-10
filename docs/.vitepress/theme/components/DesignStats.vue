<script setup lang="ts">
// Reads `stats` from the page frontmatter. Use in Markdown on design work pages: <DesignStats />
import { computed } from 'vue'
import { useData } from 'vitepress'
const { frontmatter } = useData()
const stats = computed(() => (frontmatter.value.stats ?? []) as { value: string; label: string }[])
const hasPlaceholders = computed(() => stats.value.some((s) => /^\[.*\]$/.test(s.value)))
</script>

<template>
  <div v-if="stats.length" class="eo-stats">
    <dl>
      <div v-for="s in stats" :key="s.label" class="eo-tile stat">
        <dt class="eo-mono">{{ s.label }}</dt>
        <dd>{{ s.value }}</dd>
      </div>
    </dl>
    <p v-if="hasPlaceholders" class="eo-mono note">Bracketed figures are placeholders for the real readout.</p>
  </div>
</template>

<style scoped>
.eo-stats { margin: 0 0 40px; }
dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 16px; margin: 0; }
.stat { display: flex; flex-direction: column-reverse; justify-content: flex-end; gap: 8px; padding: 20px; }
dd { margin: 0; font-family: var(--eo-font-display); font-size: 40px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.1; color: var(--eo-color-text); }
dt { color: var(--eo-color-text-mute); font-size: 12px; }
.note { color: var(--eo-color-text-mute); font-size: 12px; margin: 16px 0 0 !important; }
</style>

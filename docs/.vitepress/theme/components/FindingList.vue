<script setup lang="ts">
import Chip from './Chip.vue'
import { statusTone } from '../composables/format'
defineProps<{ findings: { severity: 'Critical' | 'Major' | 'Minor'; title: string; body: string; evidence?: string }[] }>()
</script>

<template>
  <ul class="eo-findings">
    <li v-for="f in findings" :key="f.title">
      <span class="sev"><Chip :tone="statusTone(f.severity)">{{ f.severity }}</Chip></span>
      <div>
        <p class="title">{{ f.title }}</p>
        <p class="body">{{ f.body }}</p>
        <p v-if="f.evidence" class="eo-mono evidence">Evidence · {{ f.evidence }}</p>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.eo-findings { list-style: none; padding: 0 !important; margin: 0 !important; }
li { display: grid; grid-template-columns: 112px 1fr; gap: 8px; padding: 22px 0; border-top: 1px solid var(--eo-color-line); margin: 0 !important; }
p { margin: 0 !important; }
.title { font-family: var(--eo-font-display); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--eo-color-text); }
.body { color: var(--eo-color-text-soft); font-size: 16px; line-height: 1.55; margin-top: 6px !important; }
.evidence { color: var(--eo-color-text-mute); font-size: 12px; margin-top: 8px !important; }
@media (max-width: 640px) { li { grid-template-columns: 1fr; } }
</style>

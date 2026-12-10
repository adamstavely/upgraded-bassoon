<script setup lang="ts">
import { formatShort, isoDate, realLink } from '../composables/format'
defineProps<{ sessions: { date: string; kind: string; title: string; who: string; signup?: string }[] }>()
</script>

<template>
  <ul class="eo-sessions">
    <li v-for="s in sessions" :key="s.title">
      <time class="eo-mono date" :datetime="isoDate(s.date)">{{ formatShort(s.date) }}</time>
      <span class="eo-mono kind">{{ s.kind }}</span>
      <div class="main">
        <p class="title">{{ s.title }}</p>
        <p class="who">Who we need: {{ s.who }}</p>
      </div>
      <a v-if="realLink(s.signup)" class="eo-btn eo-btn--secondary eo-btn--sm" :href="s.signup">Sign up<span class="sr-only"> for {{ s.title }}</span></a>
      <span v-else class="eo-btn eo-btn--secondary eo-btn--sm is-disabled" aria-disabled="true">Sign up</span>
    </li>
  </ul>
</template>

<style scoped>
.eo-sessions { list-style: none; padding: 0; margin: 0; border-bottom: 1px solid var(--eo-color-line); }
li { display: grid; grid-template-columns: 112px 172px 1fr auto; align-items: center; gap: 12px; padding: 20px 0; border-top: 1px solid var(--eo-color-line); }
.date { color: var(--eo-color-text); }
.kind { color: var(--eo-color-text-mute); }
p { margin: 0; }
.title { font-weight: 600; font-size: 16px; color: var(--eo-color-text); }
.who { color: var(--eo-color-text-soft); font-size: 15px; margin-top: 2px; }
.is-disabled { opacity: 0.6; cursor: not-allowed; }
@media (max-width: 768px) { li { grid-template-columns: 1fr auto; } .kind { text-align: right; } .main { grid-column: 1 / -1; } }
</style>

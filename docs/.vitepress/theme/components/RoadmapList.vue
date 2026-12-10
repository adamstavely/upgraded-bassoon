<script setup lang="ts">
defineProps<{ items: { status: 'Done' | 'Now' | 'Next' | 'Later'; when: string; text: string }[] }>()
</script>

<template>
  <ol class="eo-roadmap">
    <li v-for="it in items" :key="it.when + it.text" :class="`is-${it.status.toLowerCase()}`">
      <span class="dot" aria-hidden="true"></span>
      <span class="status eo-mono">{{ it.status }}</span>
      <span class="when eo-mono">{{ it.when }}</span>
      <span class="text">{{ it.text }}</span>
    </li>
  </ol>
</template>

<style scoped>
.eo-roadmap { list-style: none; padding: 0; margin: 0; border-bottom: 1px solid var(--eo-color-line); }
li { display: grid; grid-template-columns: 24px 92px 116px 1fr; align-items: center; padding: 18px 0; border-top: 1px solid var(--eo-color-line); }
.dot { width: 12px; height: 12px; border-radius: 50%; background: var(--eo-color-text-mute); }
.status, .when { color: var(--eo-color-text-mute); }
.text { color: var(--eo-color-text); font-size: 17px; line-height: 1.45; }
.is-now .dot { background: var(--eo-color-tier-80); }
.is-now .status { color: var(--eo-color-tier-80-text); }
.is-next .dot { background: var(--eo-color-tier-15); }
.is-next .status { color: var(--eo-color-text); }
.is-later .dot { background: transparent; border: 1.5px solid var(--eo-color-text-mute); }
@media (max-width: 640px) { li { grid-template-columns: 24px 72px 1fr; } .text { grid-column: 2 / -1; padding-top: 6px; } }
</style>

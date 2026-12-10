<script setup lang="ts">
defineProps<{ n: string; title: string }>()
</script>

<template>
  <li class="eo-step">
    <span class="n eo-mono" aria-hidden="true">{{ n }}</span>
    <div class="text">
      <p class="title">{{ title }}</p>
      <p class="body"><slot /></p>
    </div>
  </li>
</template>

<style scoped>
.eo-step { display: grid; grid-template-columns: 52px 1fr; padding: 20px 0; border-top: 1px solid var(--eo-color-line); margin: 0 !important; }
.n { color: var(--eo-color-text-mute); font-size: 13px; padding-top: 6px; }
p { margin: 0 !important; }
.title { font-family: var(--eo-font-display); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--eo-color-text); }
.body { margin-top: 6px !important; color: var(--eo-color-text-soft); font-size: 16px; line-height: 1.55; }
</style>

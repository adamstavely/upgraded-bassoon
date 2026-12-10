<script setup lang="ts">
// "I build things" / "I use what we build". Remembers the choice across concept pages.
// Both lists stay in the DOM (hidden) so local search and find-in-page still see them.
import { onMounted, ref } from 'vue'
import StepList from './StepList.vue'
import StepItem from './StepItem.vue'

type Item = { title: string; body: string }
defineProps<{ dev: Item[]; user: Item[] }>()

const KEY = 'eo-lens'
const lens = ref<'dev' | 'user'>('dev')

onMounted(() => {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'dev' || saved === 'user') lens.value = saved
  } catch {
    /* storage unavailable: keep the default */
  }
})

function pick(v: 'dev' | 'user') {
  lens.value = v
  try {
    localStorage.setItem(KEY, v)
  } catch {
    /* ignore */
  }
}
const pad = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section class="eo-lens" aria-labelledby="what-it-means-for-you">
    <h2 id="what-it-means-for-you" class="eo-h2" tabindex="-1">
      What it means for you
      <a class="header-anchor" href="#what-it-means-for-you" aria-label="Permalink to What it means for you">&#8203;</a>
    </h2>
    <div class="toggle" role="group" aria-label="Choose a view">
      <button type="button" :aria-pressed="lens === 'dev'" @click="pick('dev')">I build things</button>
      <button type="button" :aria-pressed="lens === 'user'" @click="pick('user')">I use what we build</button>
    </div>
    <div :hidden="lens !== 'dev'">
      <StepList><StepItem v-for="(it, i) in dev" :key="it.title" :n="pad(i)" :title="it.title">{{ it.body }}</StepItem></StepList>
    </div>
    <div :hidden="lens !== 'user'">
      <StepList><StepItem v-for="(it, i) in user" :key="it.title" :n="pad(i)" :title="it.title">{{ it.body }}</StepItem></StepList>
    </div>
  </section>
</template>

<style scoped>
.eo-lens { margin-top: 48px; padding: 32px; border: 1px solid var(--eo-color-line); border-radius: var(--eo-radius-xl); background: var(--eo-color-bg-elev); }
.eo-h2 { margin: 0 0 20px; border: 0; padding: 0; }
.toggle { display: inline-flex; gap: 4px; padding: 4px; border: 1px solid var(--eo-color-line); border-radius: var(--eo-radius-pill); flex-wrap: wrap; }
button { font: 600 15px/1 var(--eo-font-body); padding: 10px 18px; border-radius: var(--eo-radius-pill); color: var(--eo-color-text-soft); transition: background var(--eo-motion-base) var(--eo-motion-ease), color var(--eo-motion-base) var(--eo-motion-ease); }
button:hover { color: var(--eo-color-text); }
button[aria-pressed='true'] { background: var(--eo-color-tier-80); color: var(--eo-color-on-accent); }
:deep(.eo-step-list) { margin-bottom: 0 !important; border-bottom: 0; }
@media (max-width: 640px) { .eo-lens { padding: 20px; } .toggle { flex-wrap: nowrap; max-width: 100%; } button { padding: 10px 12px; font-size: 14px; white-space: nowrap; } }
</style>

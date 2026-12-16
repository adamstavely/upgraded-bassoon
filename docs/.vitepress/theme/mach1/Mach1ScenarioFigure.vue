<script setup lang="ts">
// End to end: the path one request takes across the layers, and the step it is on.
// Select a step on the path or in the list below, use Previous and Next, or the arrow keys
// while focus is in the figure. The step is kept in the URL as #step-N.
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { SC, LANES } from './data'
import { drawScenario } from './render'
import { scenarioStep as a, goStep } from './scenario'
import Mach1Key from './Mach1Key.vue'
import Chip from '../components/Chip.vue'

const st = computed(() => SC[a.value])
const svg = computed(() => drawScenario(a.value))
const frame = ref<HTMLElement>()

function go(i: number, focusDot = false) {
  goStep(i)
  if (focusDot) nextTick(() => frame.value?.querySelector<HTMLElement>(`[data-step="${a.value}"]`)?.focus())
}
function onClick(e: Event) {
  const dot = (e.target as Element).closest<HTMLElement>('[data-step]')
  if (dot) go(+dot.dataset.step!)
}
function onKey(e: KeyboardEvent) {
  const dot = (e.target as Element).closest<HTMLElement>('[data-step]')
  if (dot && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(+dot.dataset.step!, true); return }
  if (e.key === 'ArrowRight') { e.preventDefault(); go(a.value + 1, !!dot) }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); go(a.value - 1, !!dot) }
}
function fromHash() {
  const m = /^#step-(\d+)$/.exec(location.hash)
  if (m) a.value = Math.max(0, Math.min(SC.length - 1, +m[1] - 1))
}
onMounted(() => { fromHash(); window.addEventListener('hashchange', fromHash) })
onBeforeUnmount(() => window.removeEventListener('hashchange', fromHash))
</script>

<template>
  <figure id="the-path" class="m1-fig m1-scenario" @keydown="onKey">
    <div ref="frame" class="m1-fig-frame" role="region" aria-label="The request's path across the layers" @click="onClick" v-html="svg"></div>
    <figcaption>
      <Mach1Key scenario />
      <p class="m1-fig-hint eo-mono">Scroll sideways to follow the path</p>
    </figcaption>
    <div class="m1-step eo-tile" aria-live="polite">
      <div class="m1-step-n">
        <span class="n">{{ String(a + 1).padStart(2, '0') }}</span>
        <span class="eo-mono of">of {{ SC.length }} · {{ st.ph }}</span>
      </div>
      <div class="m1-step-body">
        <p class="eo-mono eo-eyebrow">{{ LANES[st.l] }}</p>
        <p class="t">{{ st.where }} <Chip v-if="st.human" tone="violet">Human decision</Chip></p>
        <p class="what">{{ st.what }}</p>
        <dl>
          <div><dt class="eo-mono">Crosses</dt><dd>{{ st.x }}</dd></div>
          <div><dt class="eo-mono">Control</dt><dd>{{ st.c }}</dd></div>
        </dl>
      </div>
      <div class="m1-step-ctl">
        <button type="button" class="eo-btn eo-btn--secondary eo-btn--sm" :disabled="a === 0" @click="go(a - 1)">← Previous</button>
        <button type="button" class="eo-btn eo-btn--primary eo-btn--sm" :disabled="a === SC.length - 1" @click="go(a + 1)">Next →</button>
      </div>
    </div>
  </figure>
</template>

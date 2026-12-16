<script setup lang="ts">
// The steps of one phase of the scenario, as text. Each one can be shown on the path above.
import { SC, LANES } from './data'
import { scenarioStep, goStep } from './scenario'
import Chip from '../components/Chip.vue'
const props = defineProps<{ phase: string }>()
const steps = SC.map((s, i) => ({ s, i })).filter((x) => x.s.ph === props.phase)
function show(i: number) {
  goStep(i)
  const fig = document.getElementById('the-path')
  fig?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}
</script>

<template>
  <ol class="m1-rows">
    <li v-for="x in steps" :key="x.i" class="m1-row" :class="{ current: x.i === scenarioStep }">
      <span class="n eo-mono" aria-hidden="true">{{ String(x.i + 1).padStart(2, '0') }}</span>
      <div>
        <p class="eo-mono lane">{{ LANES[x.s.l] }}</p>
        <p class="t">{{ x.s.where }} <Chip v-if="x.s.human" tone="violet">Human decision</Chip></p>
        <p class="b">{{ x.s.what }}</p>
        <p class="eo-mono meta">Crosses: {{ x.s.x }} · Control: {{ x.s.c }}</p>
        <button type="button" class="eo-btn eo-btn--xs eo-btn--secondary" :aria-current="x.i === scenarioStep ? 'step' : undefined" @click="show(x.i)">
          {{ x.i === scenarioStep ? 'Showing on the path' : 'Show on the path' }}<span class="sr-only">: step {{ x.i + 1 }}</span>
        </button>
      </div>
    </li>
  </ol>
</template>

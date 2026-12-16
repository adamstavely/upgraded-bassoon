<script setup lang="ts">
// The five layers, top to bottom, as numbered rows with their platforms as chips.
// A platform with a flow page links to it.
import { withBase } from 'vitepress'
import { LAYERS, IT, HERO_LAYERS, flowPath } from './data'
const pad = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <ol class="m1-rows">
    <li v-for="(L, i) in LAYERS" :key="L.id" class="m1-row">
      <span class="n eo-mono" aria-hidden="true">{{ pad(i) }}</span>
      <div>
        <h3 :id="`layer-${L.id}`" class="t" tabindex="-1">{{ L.name }}</h3>
        <p class="b">{{ HERO_LAYERS[i].d }}</p>
        <div v-for="(R, j) in L.rows" :key="j" class="m1-chiprow">
          <span v-if="R.label" class="eo-mono lab">{{ R.label }}</span>
          <ul class="eo-chips" :aria-label="R.label ? `${L.name}, ${R.label}` : L.name">
            <li v-for="id in R.items" :key="id">
              <a v-if="IT[id].flow" class="eo-chip m1-chip-link" :href="withBase(flowPath(IT[id].flow!))">{{ IT[id].name }}</a>
              <span v-else class="eo-chip tone-mute">{{ IT[id].name }}</span>
            </li>
          </ul>
        </div>
      </div>
    </li>
  </ol>
</template>

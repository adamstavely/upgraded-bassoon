<script setup lang="ts">
// One layer's platforms as rows: name, role or services, and status. The text version of
// the diagram above it, so nothing in the picture is only in the picture.
import { withBase } from 'vitepress'
import Chip from '../components/Chip.vue'
import { LAYERS, IT, STATUS_TONE, STATUS_SHORT, flowPath } from './data'
const props = defineProps<{ layer: string; services?: boolean }>()
const L = LAYERS.find((l) => l.id === props.layer)!
const rows = L.rows.flatMap((R) => R.items.map((id) => ({ id, label: R.label, d: IT[id] })))
</script>

<template>
  <ul class="m1-list">
    <li v-for="r in rows" :key="r.id" class="m1-item">
      <div class="main">
        <a v-if="r.d.flow" class="name" :href="withBase(flowPath(r.d.flow))">{{ r.d.name }}</a>
        <span v-else class="name">{{ r.d.name }}</span>
        <span v-if="r.label" class="eo-mono tier">{{ r.label }}</span>
        <p v-if="!services || !r.d.svc?.length" class="role">{{ r.d.role }}</p>
        <ul v-else class="m1-svc" :aria-label="`${r.d.name} services`">
          <li v-for="s in r.d.svc" :key="s[0]"><i class="dot" :class="s[1]" aria-hidden="true"></i>{{ s[0] }}<span class="sr-only">, {{ STATUS_SHORT[s[1]] }}</span></li>
        </ul>
      </div>
      <Chip :tone="STATUS_TONE[r.d.s]">{{ STATUS_SHORT[r.d.s] }}</Chip>
    </li>
  </ul>
</template>

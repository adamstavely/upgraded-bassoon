<script setup lang="ts">
// The services inside one platform flow, in stage order, with their status.
import Chip from '../components/Chip.vue'
import { platformBySlug, STATUS_TONE, STATUS_SHORT } from './data'
const props = defineProps<{ slug: string }>()
const p = platformBySlug(props.slug)!
const nodes = [...p.nodes].sort((a, b) => a.c - b.c || a.r - b.r)
</script>

<template>
  <ul class="m1-list">
    <li v-for="n in nodes" :key="n.id" class="m1-item">
      <div class="main">
        <span class="name">{{ n.name }}</span>
        <span class="eo-mono tier">{{ p.cols[n.c] }}</span>
        <p class="role">{{ n.role }}</p>
      </div>
      <Chip :tone="STATUS_TONE[n.s]">{{ STATUS_SHORT[n.s] }}</Chip>
    </li>
  </ul>
</template>

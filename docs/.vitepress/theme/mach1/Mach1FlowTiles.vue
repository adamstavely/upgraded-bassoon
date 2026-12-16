<script setup lang="ts">
// The platform flows in one group, as tiles.
import { withBase } from 'vitepress'
import { P, flowPath } from './data'
const props = defineProps<{ group: string }>()
const ps = P.filter((p) => p.group === props.group)
</script>

<template>
  <ul class="m1-tiles">
    <li v-for="p in ps" :key="p.id">
      <a class="eo-tile eo-tile--link m1-tile" :href="withBase(flowPath(p.id))">
        <span class="eo-mono eo-eyebrow">{{ p.nodes.length }} services · {{ p.ins.length }} in · {{ p.outs.length }} out</span>
        <span class="t">{{ p.name }}</span>
        <span class="note">{{ p.sum }}</span>
      </a>
    </li>
  </ul>
</template>

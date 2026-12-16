<script setup lang="ts">
// The other ways into the architecture, as tiles.
import { withBase } from 'vitepress'
import { BASE, P, SC, countServicesAll } from './data'
const ways = [
  { eyebrow: 'Level 1', title: 'Platforms and status', note: 'Every platform in its layer, what it does and how far along it is.', link: `${BASE}platforms` },
  { eyebrow: 'Level 2', title: 'Every service', note: `Each platform opened to the ${countServicesAll()} services that make it up.`, link: `${BASE}services` },
  { eyebrow: 'Level 3', title: 'Platform flows', note: `How data enters, moves through and leaves each of ${P.length} platforms.`, link: `${BASE}flows/` },
  { eyebrow: 'End to end', title: 'The scenario', note: `One analyst request, traced across every layer in ${SC.length} steps.`, link: `${BASE}scenario` }
]
</script>

<template>
  <ul class="m1-tiles">
    <li v-for="w in ways" :key="w.link">
      <a class="eo-tile eo-tile--link m1-tile" :href="withBase(w.link)">
        <span class="eo-mono eo-eyebrow">{{ w.eyebrow }}</span>
        <span class="t">{{ w.title }}</span>
        <span class="note">{{ w.note }}</span>
      </a>
    </li>
  </ul>
</template>

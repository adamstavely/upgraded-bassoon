<script setup lang="ts">
// Enterprise services MACH1 connects to rather than owns.
import Chip from '../components/Chip.vue'
import { ENT } from './data'
</script>

<template>
  <ul class="m1-list">
    <li v-for="e in ENT" :key="e.id" class="m1-item">
      <div class="main"><span class="name">{{ e.name }}</span><p class="role">{{ e.role }}</p></div>
      <Chip :tone="e.tbc ? 'mute' : 'soft'">{{ e.tbc ? 'To confirm' : 'Enterprise' }}</Chip>
    </li>
  </ul>
</template>

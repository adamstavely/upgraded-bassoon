<script setup lang="ts">
// The figure key, set as a caption under each architecture diagram.
defineProps<{ flow?: boolean; scenario?: boolean }>()
</script>

<template>
  <ul class="m1-key eo-mono" aria-label="Key">
    <template v-if="!scenario">
      <li><i class="dot run" aria-hidden="true"></i>Running</li>
      <li><i class="dot des" aria-hidden="true"></i>Designed or planned</li>
      <li><i class="dot prop" aria-hidden="true"></i>Proposed</li>
      <li><i class="dot tbc" aria-hidden="true"></i>To confirm</li>
      <li><i class="box" aria-hidden="true"></i>Dashed: not yet running</li>
    </template>
    <template v-if="flow">
      <li><i class="lane in" aria-hidden="true"></i>Ingress</li>
      <li><i class="lane out" aria-hidden="true"></i>Egress · heavy outline is a key point</li>
      <li><i class="step" aria-hidden="true">1</i>Step, described below</li>
    </template>
    <template v-if="scenario">
      <li><i class="step" aria-hidden="true">1</i>Step on the path</li>
      <li><i class="ring" aria-hidden="true"></i>Human decision</li>
    </template>
  </ul>
</template>

<script setup lang="ts">
// A mono pill. tone picks the color, see DESIGN.md §6.
defineProps<{ tone?: string; strike?: boolean }>()
</script>

<template>
  <span class="eo-chip" :class="tone ? `tone-${tone}` : ''"><slot /></span>
</template>

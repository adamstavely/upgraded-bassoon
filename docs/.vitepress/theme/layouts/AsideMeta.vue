<script setup lang="ts">
import MetaCard from '../components/MetaCard.vue'
import { usePageMeta } from '../composables/meta'
defineProps<{ mobile?: boolean }>()
const meta = usePageMeta()
</script>

<template>
  <div v-if="meta" class="eo-aside-meta" :class="{ 'is-mobile': mobile }">
    <MetaCard :rows="meta.rows" :action="meta.action" />
  </div>
</template>

<style scoped>
.eo-aside-meta { margin-bottom: 32px; }
.eo-aside-meta.is-mobile { margin: 0 0 48px; }
@media (min-width: 1280px) { .eo-aside-meta.is-mobile { display: none; } }
</style>

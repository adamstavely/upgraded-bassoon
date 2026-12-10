<script setup lang="ts">
defineProps<{ props: { name: string; type: string; default?: string; description: string }[] }>()
</script>

<template>
  <div class="eo-table-wrap" role="region" aria-label="Properties" tabindex="0">
    <table class="eo-props">
      <thead>
        <tr><th scope="col">Property</th><th scope="col">Type</th><th scope="col">Default</th><th scope="col">Description</th></tr>
      </thead>
      <tbody>
        <tr v-for="p in props" :key="p.name">
          <th scope="row"><code>{{ p.name }}</code></th>
          <td><code>{{ p.type }}</code></td>
          <td><code v-if="p.default">{{ p.default }}</code></td>
          <td>{{ p.description }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

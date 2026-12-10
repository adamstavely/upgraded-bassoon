<script setup lang="ts">
// Reads `props` from the page frontmatter: <ComponentProps />
import { useData } from 'vitepress'
import PropsTable from './PropsTable.vue'
const { frontmatter } = useData()
</script>

<template>
  <PropsTable v-if="frontmatter.props?.length" :props="frontmatter.props" />
</template>

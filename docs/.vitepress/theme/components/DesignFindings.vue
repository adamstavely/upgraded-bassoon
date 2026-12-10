<script setup lang="ts">
// Reads `findings` from the page frontmatter: <DesignFindings />
import { useData } from 'vitepress'
import FindingList from './FindingList.vue'
const { frontmatter } = useData()
</script>

<template>
  <FindingList v-if="frontmatter.findings?.length" :findings="frontmatter.findings" />
</template>

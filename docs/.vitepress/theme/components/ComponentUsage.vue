<script setup lang="ts">
// Reads `do` and `dont` from the page frontmatter: <ComponentUsage />
import { useData } from 'vitepress'
const { frontmatter } = useData()
</script>

<template>
  <div v-if="frontmatter.do?.length || frontmatter.dont?.length" class="eo-dodont">
    <div v-if="frontmatter.do?.length" class="panel do">
      <p class="eo-mono label">Do</p>
      <ul><li v-for="d in frontmatter.do" :key="d">{{ d }}</li></ul>
    </div>
    <div v-if="frontmatter.dont?.length" class="panel dont">
      <p class="eo-mono label">Don’t</p>
      <ul><li v-for="d in frontmatter.dont" :key="d">{{ d }}</li></ul>
    </div>
  </div>
</template>

<style scoped>
.eo-dodont { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 20px; margin: 24px 0; }
.panel { padding: 24px; border-radius: var(--eo-radius-l); background: var(--eo-color-bg-elev); }
.do { border: 1px solid color-mix(in srgb, var(--eo-color-tier-80) 50%, transparent); }
.dont { border: 1px solid var(--eo-color-line-strong); }
.label { margin: 0 !important; font-size: 12px; }
.do .label { color: var(--eo-color-tier-80-text); }
.dont .label { color: var(--eo-color-text-soft); }
ul { margin: 12px 0 0 !important; padding-left: 20px !important; }
li { color: var(--eo-color-text-soft); font-size: 16px; line-height: 1.55; margin: 4px 0 !important; }
</style>

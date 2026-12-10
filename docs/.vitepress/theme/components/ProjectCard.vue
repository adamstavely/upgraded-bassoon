<script setup lang="ts">
import { withBase } from 'vitepress'
import IsoFigure from './IsoFigure.vue'
import type { Project } from '../data/projects.data'
import { formatDay } from '../composables/format'
defineProps<{ project: Project }>()
</script>

<template>
  <article class="eo-tile eo-project-card">
    <div class="figure"><IsoFigure :name="project.illustration" decorative /></div>
    <p class="eo-mono eo-eyebrow" :class="project.slug === 'mission-control' && 'eo-text-strong'">{{ project.kicker }}</p>
    <h2 class="title"><a :href="withBase(project.url)">{{ project.title }}</a></h2>
    <p class="summary">{{ project.summary }}</p>
    <ul class="pillars">
      <li v-for="p in project.pillars" :key="p.title" class="eo-chip">{{ p.title }}</li>
    </ul>
    <div class="update">
      <p class="eo-mono label">Latest update · {{ project.latestUpdate?.date ? formatDay(project.latestUpdate.date) : '[Date]' }}</p>
      <p class="text">{{ project.latestUpdate?.text ?? '[What shipped, what we learned, what is next]' }}</p>
      <a class="eo-mono eo-arrow-link" :href="withBase(project.url)">Follow this project →<span class="sr-only"> {{ project.title }}</span></a>
    </div>
  </article>
</template>

<style scoped>
.eo-project-card { gap: 14px; }
.figure { padding: 16px 64px 20px; }
p, h2 { margin: 0; }
.title { font-family: var(--eo-font-display); font-size: 30px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.15; }
.title a { color: var(--eo-color-text); text-decoration: none; }
.title a:hover { color: var(--eo-color-tier-80-text); }
.summary { color: var(--eo-color-text-soft); font-size: 17px; line-height: 1.5; }
.pillars { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 4px 0 0; }
.update { margin-top: auto; padding-top: 20px; border-top: 1px solid var(--eo-color-line); display: flex; flex-direction: column; gap: 8px; }
.label { color: var(--eo-color-text-mute); }
.text { color: var(--eo-color-text); font-size: 16px; line-height: 1.4; }
.update .eo-arrow-link { margin-top: 8px; }
</style>

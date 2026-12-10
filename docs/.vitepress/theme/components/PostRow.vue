<script setup lang="ts">
import { withBase } from 'vitepress'
import type { Post } from '../data/posts.data'
import { formatMonth, isoDate, tagTone } from '../composables/format'
defineProps<{ post: Post }>()
</script>

<template>
  <li class="eo-post-row">
    <time class="eo-mono date" :datetime="isoDate(post.date)">{{ formatMonth(post.date) }}</time>
    <div class="main">
      <a class="title" :href="withBase(post.url)">{{ post.title }}</a>
      <p class="excerpt">{{ post.excerpt }}</p>
    </div>
    <div class="side eo-mono">
      <span v-for="t in post.tags.slice(0, 1)" :key="t" :class="`eo-text-${tagTone(t)}`">{{ t }}</span>
      <span class="mute">{{ post.readTime }} min read</span>
    </div>
  </li>
</template>

<style scoped>
.eo-post-row { display: grid; grid-template-columns: 152px 1fr 200px; gap: 0; padding: 28px 0; border-top: 1px solid var(--eo-color-line); position: relative; }
.date { color: var(--eo-color-text-mute); padding-top: 6px; }
.title { font-family: var(--eo-font-display); font-size: 24px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.25; color: var(--eo-color-text); text-decoration: none; }
.title::after { content: ''; position: absolute; inset: 0; }
.title:hover { color: var(--eo-color-tier-80-text); }
.excerpt { margin: 8px 0 0; color: var(--eo-color-text-soft); font-size: 16px; line-height: 1.5; }
.side { display: flex; flex-direction: column; gap: 8px; padding-top: 6px; padding-left: 24px; }
.mute { color: var(--eo-color-text-mute); }
@media (max-width: 768px) {
  .eo-post-row { grid-template-columns: 1fr; gap: 8px; }
  .side { flex-direction: row; padding: 0; gap: 16px; }
}
</style>

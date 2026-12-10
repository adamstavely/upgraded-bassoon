<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import PageHero from '../components/PageHero.vue'
import ProjectCard from '../components/ProjectCard.vue'
import SectionHead from '../components/SectionHead.vue'
import ItemRow from '../components/ItemRow.vue'
import { data as projects } from '../data/projects.data'
import { data as decisions } from '../data/decisions.data'
import { formatDay, formatShort, realLink } from '../composables/format'

const { frontmatter: fm } = useData()
const open = decisions.filter((d) => d.open)
const recent = decisions.filter((d) => !d.open)
const sessionsLink = realLink(fm.value.sessions?.link?.href) ?? '/design/#join-a-session'
</script>

<template>
  <div class="eo-page">
    <div class="eo-wrap">
      <PageHero :eyebrow="fm.hero.eyebrow" :title="fm.hero.title" :lede="fm.hero.lede" />

      <section class="eo-section-s projects" aria-label="Projects">
        <ProjectCard v-for="p in projects" :key="p.url" :project="p" />
      </section>

      <section class="eo-section two-col">
        <div>
          <SectionHead id="open-for-comment" title="Open for comment" note="Your input shapes these" />
          <ul class="eo-list">
            <ItemRow v-for="d in open" :key="d.url" :tag="d.kind" tone="accent" :title="d.title" :meta="d.commentsClose ? `Comments close ${formatShort(d.commentsClose)}` : ''" :link="d.url" />
            <li v-if="!open.length" class="empty">Nothing is open for comment right now.</li>
          </ul>
        </div>
        <div>
          <SectionHead id="recent-decisions" title="Recent decisions" />
          <ul class="eo-list">
            <ItemRow v-for="d in recent" :key="d.url" :tag="d.kind" :status="d.status" tone="accent" :title="d.title" :meta="formatDay(d.date ?? d.commentsClose)" :link="d.url" />
            <li v-if="!recent.length" class="empty">No decisions recorded yet.</li>
          </ul>
        </div>
      </section>

      <section v-if="fm.sessions" class="eo-section eo-tile sessions">
        <div>
          <h2 class="eo-h3">{{ fm.sessions.title }}</h2>
          <p>{{ fm.sessions.body }}</p>
        </div>
        <a class="eo-btn eo-btn--primary" :href="sessionsLink.startsWith('/') ? withBase(sessionsLink) : sessionsLink">{{ fm.sessions.link.text }}</a>
      </section>
    </div>
  </div>
</template>

<style scoped>
.projects { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 24px; margin-top: 64px; }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
.eo-list { list-style: none; padding: 0; margin: 0; border-bottom: 1px solid var(--eo-color-line); }
.empty { padding: 18px 0; border-top: 1px solid var(--eo-color-line); color: var(--eo-color-text-soft); }
.sessions { flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px; padding: 32px; }
.sessions h2 { margin: 0; font-size: 30px; }
.sessions p { margin: 8px 0 0; color: var(--eo-color-text-soft); }
@media (max-width: 960px) { .two-col { grid-template-columns: 1fr; } }
</style>

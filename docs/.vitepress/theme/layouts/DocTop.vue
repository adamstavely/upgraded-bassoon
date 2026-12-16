<script setup lang="ts">
// Hero row for every doc-style page, rendered in the default theme's doc-top slot so it
// spans the article and the aside.
import { computed } from 'vue'
import { useData } from 'vitepress'
import PageHero from '../components/PageHero.vue'
import IsoFigure from '../components/IsoFigure.vue'
import { formatDay, isoDate } from '../composables/format'
import { projectName } from '../composables/meta'
import Mach1Figure from '../mach1/Mach1Figure.vue'
import Mach1ScenarioFigure from '../mach1/Mach1ScenarioFigure.vue'

const { frontmatter: fm, page } = useData()
const type = computed(() => fm.value.pageType as string)
const lastUpdated = computed(() => (page.value.lastUpdated ? new Date(page.value.lastUpdated) : undefined))

const decisionId = computed(() => `${fm.value.kind}-${String(fm.value.number).padStart(3, '0')}`)
</script>

<template>
  <div v-if="type" class="eo-doc-top">
    <!-- Concept -->
    <PageHero
      v-if="type === 'concept'"
      :eyebrow="`Concept · ${fm.readingTime} min read`"
      :title="fm.title"
      :lede="fm.lede"
      :illustration="fm.illustration"
      size="l"
    />

    <!-- Blog post -->
    <template v-else-if="type === 'post'">
      <PageHero :eyebrow="'post'" :title="fm.title" :lede="fm.excerpt" size="l">
        <template #eyebrow>
          <a href="/blog/">Blog</a><template v-for="t in fm.tags" :key="t"> · {{ t }}</template> ·
          <time :datetime="isoDate(fm.date)">{{ formatDay(fm.date) }}</time> · {{ fm.readingTime }} min read
        </template>
        <p class="eo-mono eo-byline">
          <span>{{ fm.author }}</span><span v-if="fm.role"> · {{ fm.role }}</span>
          <span v-if="lastUpdated"> · Updated <time :datetime="lastUpdated.toISOString()">{{ formatDay(lastUpdated) }}</time></span>
        </p>
      </PageHero>
      <div v-if="fm.illustration" class="eo-post-figure"><IsoFigure :name="fm.illustration" eager /></div>
    </template>

    <!-- Project -->
    <PageHero
      v-else-if="type === 'project'"
      :back="{ text: 'Building in the open', link: '/open/' }"
      :eyebrow="fm.eyebrow"
      :title="fm.title"
      :lede="fm.lede"
      :illustration="fm.illustration"
    />

    <!-- Decision or RFC -->
    <PageHero
      v-else-if="type === 'decision'"
      :back="{ text: 'Decisions and RFCs', link: '/open/#recent-decisions' }"
      :eyebrow="[decisionId, projectName(fm.project)].filter(Boolean).join(' · ')"
      :title="fm.title"
      :lede="fm.lede"
    />

    <!-- MACH1 architecture: hero, then the page's diagram at full width -->
    <template v-else-if="type === 'architecture'">
      <PageHero :back="fm.back" :eyebrow="fm.eyebrow" :title="fm.title" :lede="fm.lede" :illustration="fm.illustration" />
      <Mach1ScenarioFigure v-if="fm.figure === 'scenario'" />
      <Mach1Figure v-else-if="fm.flow" kind="flow" :slug="fm.flow" />
      <Mach1Figure v-else-if="fm.figure" :kind="fm.figure" />
    </template>

    <!-- Design work -->
    <PageHero
      v-else-if="type === 'design-work'"
      :back="{ text: 'Designing in the open', link: '/design/' }"
      :eyebrow="fm.eyebrow ?? fm.type"
      :title="fm.title"
      :lede="fm.lede"
      :illustration="fm.illustration"
      tone="violet"
    />

    <!-- Component or interaction pattern -->
    <PageHero
      v-else-if="type === 'design-component'"
      :back="{ text: 'Designing in the open', link: '/design/' }"
      :eyebrow="`${fm.kind} · ${fm.status}`"
      :title="fm.title"
      :lede="fm.lede"
      :illustration="fm.illustration"
      tone="violet"
    />
  </div>
</template>

<style scoped>
.eo-doc-top { padding-bottom: 56px; }
.eo-byline { color: var(--eo-color-text-mute); margin: 0; }
.eo-post-figure { margin: 56px auto 0; max-width: 840px; }
:deep(.eo-eyebrow a) { color: inherit; text-decoration: none; }
:deep(.eo-eyebrow a:hover) { text-decoration: underline; }
</style>

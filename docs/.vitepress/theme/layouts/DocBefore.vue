<script setup lang="ts">
// Blocks that come before the Markdown body: project dashboards and the component tabs.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import AsideMeta from './AsideMeta.vue'
import ProgressBar from '../components/ProgressBar.vue'
import RoadmapList from '../components/RoadmapList.vue'
import ItemRow from '../components/ItemRow.vue'
import IsoFigure from '../components/IsoFigure.vue'
import StepList from '../components/StepList.vue'
import StepItem from '../components/StepItem.vue'
import ComponentTabs from '../components/ComponentTabs.vue'
import EvidencePaneStandIn from '../components/EvidencePaneStandIn.vue'
import { data as decisions } from '../data/decisions.data'
import { data as posts } from '../data/posts.data'
import { formatMonth, formatShort } from '../composables/format'
import { projectName } from '../composables/meta'

const { frontmatter: fm, page } = useData()
const type = computed(() => fm.value.pageType as string)
const slug = computed(() => page.value.relativePath.split('/').pop()!.replace(/\.md$/, ''))
const pad = (i: number) => String(i + 1).padStart(2, '0')

const projectDecisions = computed(() => decisions.filter((d) => d.project === slug.value))
const projectPosts = computed(() =>
  posts.filter((p) => p.project === slug.value || p.tags.includes(projectName(slug.value) ?? '')).slice(0, 4)
)
</script>

<template>
  <div v-if="type" class="eo-doc-before">
    <AsideMeta mobile />

    <template v-if="type === 'project'">
      <section v-if="fm.pillars?.length" class="eo-block">
        <h2 id="pillars" class="eo-h2" tabindex="-1">Pillars</h2>
        <div class="pillars">
          <div v-for="(p, i) in fm.pillars" :key="p.title" class="eo-tile pillar">
            <p class="eo-mono eo-eyebrow">Pillar {{ pad(i) }}</p>
            <p class="eo-h3">{{ p.title }}</p>
            <p v-if="p.note" class="note">{{ p.note }}</p>
            <template v-if="typeof p.progress === 'number'">
              <ProgressBar :value="p.progress" :label="`${p.title} progress`" />
              <p class="eo-mono mute">{{ p.progress }}% · illustrative</p>
            </template>
          </div>
        </div>
      </section>

      <section v-if="fm.tenets?.length" class="eo-block">
        <h2 id="tenets" class="eo-h2" tabindex="-1">The five tenets</h2>
        <p class="eo-body-soft">The red lines every release passes, across all three tiers.</p>
        <IsoFigure name="tenets-gates" caption="Five gates between an idea and the user’s hands" />
        <StepList>
          <StepItem v-for="(t, i) in fm.tenets" :key="t.title" :n="pad(i)" :title="t.title">{{ t.body }}</StepItem>
        </StepList>
      </section>

      <section v-if="fm.roadmap?.length" class="eo-block">
        <h2 id="roadmap" class="eo-h2" tabindex="-1">Roadmap</h2>
        <RoadmapList :items="fm.roadmap" />
      </section>

      <section v-if="projectDecisions.length" class="eo-block">
        <h2 id="decisions" class="eo-h2" tabindex="-1">Decisions</h2>
        <ul class="eo-list">
          <ItemRow
            v-for="d in projectDecisions"
            :key="d.url"
            :tag="d.status"
            :status="d.status"
            :title="`${d.id} · ${d.title}`"
            :meta="d.open && d.commentsClose ? `Closes ${formatShort(d.commentsClose)}` : formatMonth(d.date)"
            :link="d.url"
          />
        </ul>
      </section>

      <section v-if="projectPosts.length" class="eo-block">
        <h2 id="latest-updates" class="eo-h2" tabindex="-1">Latest updates</h2>
        <ul class="eo-list">
          <ItemRow v-for="p in projectPosts" :key="p.url" tag="Post" tone="accent" :title="p.title" :meta="formatMonth(p.date)" :link="p.url" />
        </ul>
      </section>
    </template>

    <template v-else-if="type === 'design-component'">
      <ComponentTabs :tag="fm.tag" :props="fm.props">
        <template v-if="fm.tag === 'eo-evidence-pane'" #preview><EvidencePaneStandIn /></template>
      </ComponentTabs>
    </template>
  </div>
</template>

<style scoped>
.eo-block { margin-bottom: 48px; }
.eo-block .eo-h2 { margin: 0 0 24px; }
.pillars { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 20px; }
.pillar p { margin: 0; }
.note { color: var(--eo-color-text-soft); font-size: 16px; }
.mute { color: var(--eo-color-text-mute); font-size: 12px; }
.eo-body-soft { color: var(--eo-color-text-soft); margin: -8px 0 8px; font-size: 17px; }
.eo-list { list-style: none; padding: 0; margin: 0; border-bottom: 1px solid var(--eo-color-line); }
</style>

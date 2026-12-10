<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import PageHero from '../components/PageHero.vue'
import IsoFigure from '../components/IsoFigure.vue'
import PostRow from '../components/PostRow.vue'
import SubscribeForm from '../components/SubscribeForm.vue'
import { data as posts } from '../data/posts.data'
import { formatMonth } from '../composables/format'

const { frontmatter: fm } = useData()
const featured = posts.find((p) => p.featured) ?? posts.find((p) => !p.sample) ?? posts[0]
const rest = posts.filter((p) => p !== featured)
const topics = computed<string[]>(() => fm.value.topics ?? [])
const pageSize = computed<number>(() => fm.value.pageSize ?? 10)

const topic = ref<string | null>(null)
const page = ref(1)

onMounted(() => {
  const q = new URLSearchParams(location.search).get('topic')
  if (q && topics.value.includes(q)) topic.value = q
})
watch(topic, () => (page.value = 1))

const filtered = computed(() => (topic.value ? posts.filter((p) => p.tags.includes(topic.value!)) : rest))
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize.value)))
const shown = computed(() => filtered.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value))

function pick(t: string | null) {
  topic.value = t
  const url = new URL(location.href)
  t ? url.searchParams.set('topic', t) : url.searchParams.delete('topic')
  history.replaceState(history.state, '', url)
}
</script>

<template>
  <div class="eo-page">
    <div class="eo-wrap">
      <PageHero :eyebrow="fm.hero.eyebrow" :title="fm.hero.title" :lede="fm.hero.lede" />

      <article v-if="featured" class="featured">
        <div class="fig"><IsoFigure :name="featured.illustration ?? 'hero-scene'" decorative /></div>
        <div class="copy">
          <p class="eo-mono eo-eyebrow">Featured · {{ featured.tags[0] }}</p>
          <h2 class="eo-display-m"><a :href="withBase(featured.url)">{{ featured.title }}</a></h2>
          <p class="ex">{{ featured.excerpt }}</p>
          <p class="eo-mono mute">{{ featured.author }} · {{ formatMonth(featured.date) }} · {{ featured.readTime }} min read</p>
        </div>
      </article>

      <section class="eo-section" aria-labelledby="all-posts">
        <div class="head">
          <h2 id="all-posts" class="eo-h2">All posts</h2>
          <div class="eo-chips" role="group" aria-label="Filter by topic">
            <button type="button" class="eo-chip eo-chip--filter" :aria-pressed="topic === null" @click="pick(null)">All</button>
            <button v-for="t in topics" :key="t" type="button" class="eo-chip eo-chip--filter" :aria-pressed="topic === t" @click="pick(t)">{{ t }}</button>
          </div>
        </div>
        <ul class="rows" aria-live="polite">
          <PostRow v-for="p in shown" :key="p.url" :post="p" />
          <li v-if="!shown.length" class="empty">No posts on this topic yet.</li>
        </ul>
        <nav class="pager" aria-label="Pagination">
          <p class="eo-mono mute">Page {{ page }} of {{ pages }}</p>
          <div>
            <button v-if="page > 1" type="button" class="eo-mono eo-arrow-link" @click="page--">← Newer posts</button>
            <button v-if="page < pages" type="button" class="eo-mono eo-arrow-link" @click="page++">Older posts →</button>
          </div>
        </nav>
      </section>

      <section class="eo-section-s">
        <SubscribeForm />
      </section>
    </div>
  </div>
</template>

<style scoped>
.featured { margin-top: 64px; display: flex; flex-wrap: wrap; align-items: center; gap: 48px; padding: 48px; border: 1px solid var(--eo-color-line); border-radius: var(--eo-radius-2xl); background: var(--eo-color-bg-elev); }
.fig { flex: 1 1 360px; max-width: 460px; }
.copy { flex: 1 1 420px; display: flex; flex-direction: column; gap: 16px; }
.copy > * { margin: 0; }
.copy h2 a { color: var(--eo-color-text); text-decoration: none; }
.copy h2 a:hover { color: var(--eo-color-tier-80-text); }
.ex { color: var(--eo-color-text-soft); font-size: 18px; line-height: 1.55; }
.mute { color: var(--eo-color-text-mute); }
.head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; }
.head h2 { margin: 0; }
.rows { list-style: none; padding: 0; margin: 0; border-bottom: 1px solid var(--eo-color-line); }
.empty { padding: 28px 0; border-top: 1px solid var(--eo-color-line); color: var(--eo-color-text-soft); }
.pager { display: flex; justify-content: space-between; align-items: center; padding-top: 24px; }
.pager p { margin: 0; }
.pager div { display: flex; gap: 24px; }
.eo-section-s { margin-top: 48px; }
@media (max-width: 640px) { .featured { padding: 24px; } }
</style>

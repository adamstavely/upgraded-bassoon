<script setup lang="ts">
// Blocks after the Markdown body: concept lenses and previous and next, post "Go deeper",
// RFC comments, design feedback, component related and changelog.
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import LensToggle from '../components/LensToggle.vue'
import { data as concepts } from '../data/concepts.data'
import { formatDay } from '../composables/format'
import { SEQUENCE } from '../mach1/data'

const { frontmatter: fm, page, theme } = useData()
const type = computed(() => fm.value.pageType as string)

// Concept previous and next, wrapping to /learn/.
const idx = computed(() => concepts.findIndex((c) => c.url.replace(/\/$/, '') === '/' + page.value.relativePath.replace(/\.md$/, '')))
const prev = computed(() => (idx.value > 0 ? concepts[idx.value - 1] : null))
const next = computed(() => (idx.value >= 0 && idx.value < concepts.length - 1 ? concepts[idx.value + 1] : null))

// Post: related concept tiles.
const related = computed(() =>
  ((fm.value.related ?? []) as string[]).map((s) => concepts.find((c) => c.url.endsWith(`/${s}`))).filter(Boolean)
)

// Forms (UI only until an endpoint is configured).
const endpoint = computed(() => theme.value.eo?.formEndpoint)
const sent = ref('')
function submit(e: Event, msg: string) {
  if (!endpoint.value) {
    e.preventDefault()
    sent.value = msg
  }
}
const commentsOpen = computed(() => fm.value.kind === 'RFC' && fm.value.commentsClose && +new Date(fm.value.commentsClose) > Date.now())
// MACH1 architecture: previous and next through the section's reading order.
const archIdx = computed(() => SEQUENCE.findIndex((s) => s.link.replace(/\/$/, '/index') === '/' + page.value.relativePath.replace(/\.md$/, '').replace(/\[flow\]$/, fm.value.flow ?? '')))
const archPrev = computed(() => SEQUENCE[archIdx.value - 1])
const archNext = computed(() => SEQUENCE[archIdx.value + 1])
const relHref = (l: string) => (l.startsWith('/') ? withBase(l) : l)
</script>

<template>
  <div v-if="type" class="eo-doc-after">
    <!-- Concept -->
    <template v-if="type === 'concept'">
      <LensToggle v-if="fm.lenses" :dev="fm.lenses.dev ?? []" :user="fm.lenses.user ?? []" />
      <nav class="eo-prevnext" aria-label="Concepts">
        <a class="eo-tile eo-tile--link" :href="withBase(prev?.url ?? '/learn/')">
          <span class="eo-mono mute">← Previous</span>
          <span class="t">{{ prev?.navTitle ?? 'All concepts' }}</span>
        </a>
        <a class="eo-tile eo-tile--link next" :href="withBase(next?.url ?? '/learn/')">
          <span class="eo-mono mute">Next →</span>
          <span class="t">{{ next?.navTitle ?? 'All concepts' }}</span>
        </a>
      </nav>
    </template>

    <!-- MACH1 architecture -->
    <nav v-else-if="type === 'architecture' && archIdx >= 0" class="eo-prevnext" aria-label="MACH1 architecture">
      <a v-if="archPrev" class="eo-tile eo-tile--link" :href="withBase(archPrev.link)">
        <span class="eo-mono mute">← Previous</span><span class="t">{{ archPrev.text }}</span>
      </a>
      <span v-else></span>
      <a v-if="archNext" class="eo-tile eo-tile--link next" :href="withBase(archNext.link)">
        <span class="eo-mono mute">Next →</span><span class="t">{{ archNext.text }}</span>
      </a>
    </nav>

    <!-- Post -->
    <template v-else-if="type === 'post'">
      <ul v-if="fm.keywords?.length || fm.tags?.length" class="eo-tags" aria-label="Topics">
        <li v-for="t in fm.keywords ?? fm.tags" :key="t"><a class="eo-chip" :href="withBase(`/blog/?topic=${encodeURIComponent(t)}`)">{{ t }}</a></li>
      </ul>
      <section class="eo-go-deeper">
        <h2 id="go-deeper" class="eo-h2" tabindex="-1">Go deeper</h2>
        <div class="grid">
          <a v-for="c in related" :key="c!.url" class="eo-tile eo-tile--link" :href="withBase(c!.url)">
            <span class="eo-mono eo-eyebrow">Concept</span><span class="t">{{ c!.navTitle }}</span>
          </a>
          <a class="eo-tile eo-tile--link" :href="withBase('/open/')">
            <span class="eo-mono eo-text-strong">Building in the open</span><span class="t">Follow the work</span>
          </a>
        </div>
      </section>
    </template>

    <!-- Decision: comments -->
    <section v-else-if="type === 'decision' && fm.kind === 'RFC'" class="eo-comments">
      <h2 id="comments" class="eo-h2" tabindex="-1">Comments · {{ fm.comments?.length ?? 0 }}</h2>
      <ul>
        <li v-for="(c, i) in fm.comments ?? []" :key="i">
          <span class="avatar" :class="i % 2 ? 'violet' : 'blue'" aria-hidden="true"></span>
          <div>
            <p class="eo-mono mute">{{ c.author }} · {{ c.when }}</p>
            <p class="body">{{ c.body }}</p>
          </div>
        </li>
      </ul>
      <form v-if="commentsOpen" id="comment-form" :action="endpoint || undefined" method="post" @submit="submit($event, 'Thanks. Comments post once the comment service is connected.')">
        <label for="comment" class="eo-mono mute">Your comment</label>
        <textarea id="comment" name="comment" rows="4" required class="eo-input"></textarea>
        <div><button type="submit" class="eo-btn eo-btn--primary">Post comment</button></div>
        <p role="status" class="note">{{ sent || '' }}</p>
      </form>
      <p v-else class="eo-mono mute">Comments closed {{ formatDay(fm.commentsClose) }}</p>
    </section>

    <!-- Design work: feedback -->
    <section v-else-if="type === 'design-work' && fm.feedbackOpen" class="eo-feedback eo-tile">
      <h2 id="weigh-in" class="eo-h2" tabindex="-1">Weigh in</h2>
      <form :action="endpoint || undefined" method="post" @submit="submit($event, 'Thanks. Feedback sends once the feedback service is connected.')">
        <label for="feedback" class="eo-mono mute">What did we miss?</label>
        <textarea id="feedback" name="feedback" rows="4" required class="eo-input"></textarea>
        <div><button type="submit" class="eo-btn eo-btn--primary">Send feedback</button></div>
        <p role="status" class="note">{{ sent || '' }}</p>
      </form>
    </section>

    <!-- Component or pattern: related and changelog -->
    <template v-else-if="type === 'design-component'">
      <section v-if="fm.related?.length" class="eo-block">
        <h2 id="related" class="eo-h2" tabindex="-1">Related</h2>
        <ul class="eo-related">
          <li v-for="r in fm.related" :key="r.title">
            <span class="eo-mono mute">{{ r.kind }}</span>
            <a :href="relHref(r.link)">{{ r.title }}</a>
          </li>
        </ul>
      </section>
      <section v-if="fm.changelog?.length" class="eo-block">
        <h2 id="changelog" class="eo-h2" tabindex="-1">Changelog</h2>
        <ul class="eo-changelog">
          <li v-for="c in fm.changelog" :key="c.version"><code>{{ c.version }}</code><span>{{ c.text }}</span></li>
        </ul>
      </section>
    </template>
  </div>
</template>

<style scoped>
.eo-doc-after { margin: 8px 0 48px; }
.mute { color: var(--eo-color-text-mute); }
.t { font-family: var(--eo-font-display); font-size: 24px; font-weight: 600; letter-spacing: -0.02em; color: var(--eo-color-text); }
.eo-prevnext { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 48px; }
.eo-prevnext .next { text-align: right; }
.eo-tags { list-style: none; display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 32px 0 0; }
.eo-tags a { text-decoration: none; }
.eo-tags a:hover { border-color: var(--eo-color-tier-80); color: var(--eo-color-text); }
.eo-go-deeper { margin-top: 64px; }
.eo-go-deeper .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 16px; margin-top: 24px; }
.eo-go-deeper .t { font-size: 22px; }
.eo-comments { margin-top: 48px; }
.eo-comments ul { list-style: none; padding: 0; margin: 24px 0 0; }
.eo-comments li { display: grid; grid-template-columns: 52px 1fr; padding: 22px 0; border-top: 1px solid var(--eo-color-line); }
.eo-comments li p { margin: 0; }
.eo-comments .body { margin-top: 6px; color: var(--eo-color-text); font-size: 17px; line-height: 1.5; }
.avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--eo-color-tier-80-deep); }
.avatar.violet { background: var(--eo-color-tier-15); }
form { display: flex; flex-direction: column; gap: 12px; margin-top: 24px; }
.note { color: var(--eo-color-text-soft); margin: 0; }
.eo-feedback { margin-top: 48px; padding: 32px; }
.eo-feedback .eo-h2 { margin: 0; }
.eo-doc-after .eo-h2 { margin: 0 0 8px; }
.eo-block { margin-top: 48px; }
.eo-related, .eo-changelog { list-style: none; padding: 0; margin: 24px 0 0; border-bottom: 1px solid var(--eo-color-line); }
.eo-related li { display: grid; grid-template-columns: 176px 1fr; padding: 18px 0; border-top: 1px solid var(--eo-color-line); align-items: baseline; }
.eo-related a { color: var(--eo-color-text); font-weight: 600; text-decoration: none; }
.eo-related a:hover { color: var(--eo-color-tier-80-text); }
.eo-changelog li { display: grid; grid-template-columns: 96px 1fr; padding: 14px 0; border-top: 1px solid var(--eo-color-line); color: var(--eo-color-text-soft); }
.eo-changelog code { font-family: var(--eo-font-mono); font-size: 13px; color: var(--eo-color-text); background: none; padding: 0; }
@media (max-width: 640px) {
  .eo-prevnext { grid-template-columns: 1fr; }
  .eo-related li { grid-template-columns: 1fr; gap: 4px; }
}
.note:empty { margin: 0; }
</style>

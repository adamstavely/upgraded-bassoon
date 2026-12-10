<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import PageHero from '../components/PageHero.vue'
import CapabilityBar from '../components/CapabilityBar.vue'
import ConceptTile from '../components/ConceptTile.vue'
import SectionHead from '../components/SectionHead.vue'
import SubscribeForm from '../components/SubscribeForm.vue'
import { data as concepts } from '../data/concepts.data'
import { data as posts } from '../data/posts.data'
import { data as projects } from '../data/projects.data'
import { data as design } from '../data/design.data'
import { formatDay, isoDate } from '../composables/format'

const { frontmatter: fm } = useData()
const latest = posts.slice(0, 3)
const latestDesign = design.items[0]
</script>

<template>
  <div class="eo-page">
    <div class="eo-wrap">
      <PageHero :eyebrow="fm.hero.eyebrow" :title="fm.hero.title" :lede="fm.hero.lede" :illustration="fm.hero.illustration" animated>
        <div class="eo-actions">
          <a v-for="a in fm.hero.actions" :key="a.text" :href="withBase(a.link)" class="eo-btn" :class="`eo-btn--${a.theme}`">{{ a.text }}</a>
        </div>
      </PageHero>

      <section class="eo-tile north" aria-labelledby="north-star">
        <div class="north-head">
          <h2 id="north-star" class="eo-mono eo-eyebrow">{{ fm.northStar.eyebrow }}</h2>
          <a class="eo-mono eo-arrow-link soft" :href="withBase(fm.northStar.link.href)">{{ fm.northStar.link.text }}</a>
        </div>
        <CapabilityBar :height="18" />
        <div class="legend">
          <p><b class="eo-text-accent">80%</b> SuperApps</p>
          <p><b class="eo-text-violet">15%</b> built with the Workbench</p>
          <p><b>5%</b> innovation at the edge</p>
          <p class="whole"><b>{{ fm.northStar.caption }}</b></p>
        </div>
      </section>

      <section class="eo-section">
        <SectionHead :eyebrow="fm.learn?.eyebrow ?? 'Learn'" :title="fm.learn?.title ?? 'The ideas we are building toward'" />
        <p class="eo-section-lede">{{ fm.learn?.lede }}</p>
        <div class="eo-tiles">
          <ConceptTile v-for="c in concepts" :key="c.url" :link="c.url" :nav-title="c.navTitle" :title="c.tile.title" :lede="c.tile.lede" :illustration="c.illustration" />
        </div>
      </section>

      <section class="eo-section two-col">
        <div>
          <SectionHead title="Latest from the blog" :link="{ text: 'All posts →', href: '/blog/' }" />
          <ul class="eo-mini-posts">
            <li v-for="p in latest" :key="p.url">
              <p class="eo-mono mute"><time :datetime="isoDate(p.date)">{{ formatDay(p.date) }}</time> · {{ p.tags[0] }}</p>
              <a :href="withBase(p.url)" class="t">{{ p.title }}</a>
              <p class="ex">{{ p.excerpt }}</p>
            </li>
          </ul>
        </div>
        <div>
          <SectionHead title="Building in the open" :link="{ text: 'Everything →', href: '/open/' }" />
          <div class="eo-stack">
            <a v-for="p in projects" :key="p.url" :href="withBase(p.url)" class="eo-tile eo-tile--link mini">
              <span class="eo-mono" :class="p.slug === 'mission-control' ? 'eo-text-strong' : 'eo-eyebrow'">{{ p.title.replace(/^Project /, 'Project ') }} · {{ p.kicker }}</span>
              <span class="txt">{{ p.latestUpdate?.text ?? '[Latest update]' }}</span>
            </a>
            <a :href="withBase(latestDesign ? latestDesign.url : '/design/')" class="eo-tile eo-tile--link mini">
              <span class="eo-mono eo-eyebrow">Designing in the open · research to components</span>
              <span class="txt">{{ latestDesign ? `${latestDesign.type}: ${latestDesign.title}` : '[Latest research, test or prototype]' }}</span>
            </a>
          </div>
        </div>
      </section>

      <section class="eo-section">
        <SubscribeForm body="New posts, decisions and concept guides, once a [week]." placeholder="name@[organization]" />
      </section>
    </div>
  </div>
</template>

<style scoped>
.north { margin-top: 72px; padding: 28px; gap: 16px; }
.north-head { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.north-head h2 { margin: 0; font-weight: 400; }
.soft { color: var(--eo-color-text-soft) !important; }
.north :deep(.eo-bar-wrap) { margin: 4px 0; }
.legend { display: flex; flex-wrap: wrap; gap: 8px 28px; color: var(--eo-color-text-soft); font-size: 15px; }
.legend p { margin: 0; }
.legend b { font-weight: 600; }
.legend .whole { margin-left: auto; color: var(--eo-color-text); }
.two-col { display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; }
.eo-mini-posts { list-style: none; margin: 0; padding: 0; border-bottom: 1px solid var(--eo-color-line); }
.eo-mini-posts li { padding: 22px 0; border-top: 1px solid var(--eo-color-line); position: relative; }
.eo-mini-posts p { margin: 0; }
.mute { color: var(--eo-color-text-mute); }
.t { display: block; margin-top: 8px; font-family: var(--eo-font-display); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--eo-color-text); text-decoration: none; }
.t::after { content: ''; position: absolute; inset: 0; }
.t:hover { color: var(--eo-color-tier-80-text); }
.ex { margin-top: 6px !important; color: var(--eo-color-text-soft); font-size: 15px; }
.eo-stack { display: flex; flex-direction: column; gap: 16px; }
.mini { gap: 10px; }
.txt { color: var(--eo-color-text-soft); }
@media (max-width: 960px) { .two-col { grid-template-columns: 1fr; gap: 64px; } .legend .whole { margin-left: 0; } }
</style>

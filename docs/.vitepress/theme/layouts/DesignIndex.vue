<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import DesignCard from '../components/DesignCard.vue'
import SessionList from '../components/SessionList.vue'
import IsoFigure from '../components/IsoFigure.vue'
import SubscribeForm from '../components/SubscribeForm.vue'
import { data as design } from '../data/design.data'
import { realLink } from '../composables/format'

const { frontmatter: fm } = useData()
const types = computed<string[]>(() => fm.value.types ?? [])
const type = ref<string | null>(null)
const items = computed(() => (type.value ? design.items.filter((i) => i.group === type.value) : design.items))
const firstComponent = design.items.find((i) => i.group === 'Components')
const firstPattern = design.items.find((i) => i.group === 'Interaction patterns')
const pad = (i: number) => String(i + 1).padStart(2, '0')
const libLink = realLink(fm.value.library?.componentsLink)
</script>

<template>
  <div class="eo-page">
    <div class="eo-wrap">
      <PageHero :eyebrow="fm.hero.eyebrow" :title="fm.hero.title" :lede="fm.hero.lede" :illustration="fm.hero.illustration" tone="violet" />

      <section class="eo-section" aria-labelledby="in-progress">
        <div class="head">
          <h2 id="in-progress" class="eo-h2">In progress</h2>
          <div class="eo-chips" role="group" aria-label="Filter by type">
            <button type="button" class="eo-chip eo-chip--filter" :aria-pressed="type === null" @click="type = null">All</button>
            <button v-for="t in types" :key="t" type="button" class="eo-chip eo-chip--filter" :aria-pressed="type === t" @click="type = t">{{ t }}</button>
          </div>
        </div>
        <div class="grid" aria-live="polite">
          <DesignCard v-for="i in items" :key="i.url" :item="i" />
          <p v-if="!items.length" class="empty">Nothing of this type is in progress right now.</p>
        </div>
      </section>

      <section v-if="fm.sessions?.length" class="eo-section">
        <SectionHead id="join-a-session" title="Join a session" note="Research and testing need real users. That could be you." />
        <SessionList :sessions="fm.sessions" />
      </section>

      <section class="eo-section eo-tile library" aria-labelledby="components-and-patterns">
        <div class="fig"><IsoFigure name="design-component" decorative /></div>
        <div class="copy">
          <h2 id="components-and-patterns" class="eo-h2">Components and patterns</h2>
          <p class="intro">{{ fm.library?.intro }}</p>
          <dl class="counts">
            <div><dt class="eo-mono">Stable</dt><dd>{{ design.counts.Stable }}</dd></div>
            <div class="violet"><dt class="eo-mono">Beta</dt><dd>{{ design.counts.Beta }}</dd></div>
            <div class="soft"><dt class="eo-mono">Alpha</dt><dd>{{ design.counts.Alpha }}</dd></div>
            <div class="accent"><dt class="eo-mono">Patterns</dt><dd>{{ design.counts.patterns }}</dd></div>
          </dl>
          <div class="eo-actions">
            <a class="eo-btn eo-btn--primary" :href="libLink ?? withBase(firstComponent?.url ?? '/design/')">Browse components</a>
            <a class="eo-btn eo-btn--secondary" :href="withBase(firstPattern?.url ?? '/design/')">Browse patterns</a>
          </div>
        </div>
      </section>

      <section v-if="fm.principles?.length" class="eo-section">
        <SectionHead id="how-we-share" title="How we share" />
        <div class="principles">
          <div v-for="(p, i) in fm.principles" :key="p.title" class="eo-tile">
            <span class="eo-mono mute">{{ pad(i) }}</span>
            <p class="eo-h3">{{ p.title }}</p>
            <p class="body">{{ p.body }}</p>
          </div>
        </div>
      </section>

      <section class="eo-section">
        <SubscribeForm />
      </section>
    </div>
  </div>
</template>

<style scoped>
.head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; }
.head h2 { margin: 0; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 20px; }
.empty { color: var(--eo-color-text-soft); }
.library { flex-direction: row; flex-wrap: wrap; align-items: center; gap: 40px; padding: 40px; }
@media (max-width: 640px) { .library { padding: 24px; gap: 24px; } }
.library .fig { flex: 0 1 260px; }
.library .copy { flex: 1 1 min(420px, 100%); min-width: 0; display: flex; flex-direction: column; gap: 16px; }
.library h2 { margin: 0; }
.intro { margin: 0; color: var(--eo-color-text-soft); font-size: 17px; line-height: 1.55; }
.counts { display: flex; flex-wrap: wrap; gap: 16px 32px; margin: 8px 0; }
.counts div { display: flex; flex-direction: column-reverse; }
.counts dd { margin: 0; font-family: var(--eo-font-display); font-size: 40px; font-weight: 600; letter-spacing: -0.02em; line-height: 1.1; color: var(--eo-color-text); }
.counts dt { font-size: 12px; color: var(--eo-color-text-mute); }
.counts .violet dd { color: var(--eo-color-tier-15-text); }
.counts .soft dd { color: var(--eo-color-text-soft); }
.counts .accent dd { color: var(--eo-color-tier-80-text); }
.principles { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 20px; }
.principles p { margin: 0; }
.principles .body { color: var(--eo-color-text-soft); font-size: 16px; line-height: 1.5; }
.mute { color: var(--eo-color-text-mute); }
</style>

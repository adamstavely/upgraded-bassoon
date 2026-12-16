<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import PageHero from '../components/PageHero.vue'
import SectionHead from '../components/SectionHead.vue'
import Chip from '../components/Chip.vue'
import SubscribeForm from '../components/SubscribeForm.vue'

const { frontmatter: fm } = useData()
const pad = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <div class="eo-page">
    <div class="eo-wrap">
      <PageHero :eyebrow="fm.hero.eyebrow" :title="fm.hero.title" :lede="fm.hero.lede" />

      <section class="eo-section">
        <SectionHead id="coming" :title="fm.coming.title" :note="fm.coming.note" />
        <p class="eo-section-lede">{{ fm.coming.intro }}</p>
        <ol class="eo-tiles topics">
          <li v-for="(t, i) in fm.coming.topics" :key="t.title" class="eo-tile">
            <p class="eo-mono row"><span class="n">{{ pad(i) }}</span><Chip tone="mute">Coming soon</Chip></p>
            <h3 class="eo-h3">{{ t.title }}</h3>
            <p class="b">{{ t.body }}</p>
          </li>
        </ol>
      </section>

      <section v-if="fm.meanwhile" class="eo-section eo-tile meanwhile">
        <div>
          <h2 class="eo-h3">{{ fm.meanwhile.title }}</h2>
          <p>{{ fm.meanwhile.body }}</p>
        </div>
        <div class="acts">
          <a v-for="(l, i) in fm.meanwhile.links" :key="l.href" class="eo-btn" :class="i ? 'eo-btn--secondary' : 'eo-btn--primary'" :href="withBase(l.href)">{{ l.text }}</a>
        </div>
      </section>

      <section class="eo-section">
        <SubscribeForm />
      </section>
    </div>
  </div>
</template>

<style scoped>
.topics { list-style: none; padding: 0; margin: 0; grid-template-columns: repeat(2, 1fr); }
@media (max-width: 720px) { .topics { grid-template-columns: 1fr; } }
.row { display: flex; align-items: center; justify-content: space-between; margin: 0; }
.n { color: var(--eo-color-text-mute); font-size: 12px; }
.topics h3 { margin: 16px 0 0; }
.b { margin: 8px 0 0; color: var(--eo-color-text-soft); }
.meanwhile { flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px; padding: 32px; }
.meanwhile h2 { margin: 0; font-size: 30px; }
.meanwhile p { margin: 8px 0 0; color: var(--eo-color-text-soft); }
.acts { display: flex; flex-wrap: wrap; gap: 12px; }
</style>

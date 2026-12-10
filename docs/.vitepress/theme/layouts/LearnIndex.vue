<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import PageHero from '../components/PageHero.vue'
import ConceptTile from '../components/ConceptTile.vue'
import SectionHead from '../components/SectionHead.vue'
import SubscribeForm from '../components/SubscribeForm.vue'
import { data as concepts } from '../data/concepts.data'

const { frontmatter: fm } = useData()
const bySlug = (s: string) => concepts.find((c) => c.url.endsWith(`/${s}`))
const pad = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <div class="eo-page">
    <div class="eo-wrap">
      <PageHero :eyebrow="fm.hero.eyebrow" :title="fm.hero.title" :lede="fm.hero.lede" :illustration="fm.hero.illustration" />

      <section class="eo-section">
        <SectionHead id="concepts" title="Concepts" note="Each page has a developer and an end-user view" />
        <div class="eo-tiles">
          <ConceptTile v-for="c in concepts" :key="c.url" :link="c.url" :nav-title="c.navTitle" :title="c.tile.title" :lede="c.tile.lede" :illustration="c.illustration" />
        </div>
      </section>

      <section class="eo-section two-col">
        <div>
          <SectionHead id="start-here" title="New here? Start in this order" />
          <ol class="order">
            <li v-for="(s, i) in fm.startHere" :key="s.slug">
              <span class="eo-mono n">{{ pad(i) }}</span>
              <a :href="withBase(bySlug(s.slug)?.url ?? `/learn/${s.slug}`)">{{ bySlug(s.slug)?.navTitle ?? s.slug }}</a>
              <span class="why">{{ s.why }}</span>
            </li>
          </ol>
        </div>
        <div>
          <SectionHead id="vocabulary" title="Shared vocabulary" />
          <p class="intro">{{ fm.vocabulary.intro }}</p>
        </div>
      </section>

      <dl class="vocab">
        <!-- dl > div > dt + dd only; the number is drawn by CSS and hidden from assistive technology -->
        <div v-for="t in fm.vocabulary.terms" :key="t.term">
          <dt>{{ t.term }}</dt>
          <dd>{{ t.def }}</dd>
        </div>
      </dl>
      <p class="closer">{{ fm.vocabulary.closer }}</p>

      <section class="eo-section">
        <SubscribeForm />
      </section>
    </div>
  </div>
</template>

<style scoped>
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
.order { list-style: none; margin: 0; padding: 0; }
.order li { display: flex; align-items: baseline; gap: 16px; padding: 14px 0; border-top: 1px solid var(--eo-color-line); position: relative; }
.order .n { color: var(--eo-color-text-mute); font-size: 12px; width: 26px; }
.order a { font-family: var(--eo-font-display); font-weight: 600; font-size: 20px; letter-spacing: -0.02em; color: var(--eo-color-text); text-decoration: none; }
.order a::after { content: ''; position: absolute; inset: 0; }
.order a:hover { color: var(--eo-color-tier-80-text); }
.why { color: var(--eo-color-text-soft); font-size: 15px; }
.intro { margin: 0; color: var(--eo-color-text-soft); }
.vocab { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0 40px; margin: 40px 0 0; }
.vocab { counter-reset: vocab; }
.vocab > div { counter-increment: vocab; display: grid; grid-template-columns: 40px 1fr; padding: 20px 0; border-top: 1px solid var(--eo-color-line); }
.vocab > div::before { content: counter(vocab, decimal-leading-zero) / ''; grid-row: 1 / span 2; font-family: var(--eo-font-mono); color: var(--eo-color-text-mute); font-size: 12px; padding-top: 4px; }
.vocab dt, .vocab dd { grid-column: 2; }
dt { font-family: var(--eo-font-display); font-weight: 600; font-size: 19px; letter-spacing: -0.02em; color: var(--eo-color-text); }
dd { margin: 4px 0 0; color: var(--eo-color-text-soft); font-size: 15px; line-height: 1.5; }
.closer { margin: 48px 0 0; font-family: var(--eo-font-display); font-size: 24px; font-weight: 500; letter-spacing: -0.02em; color: var(--eo-color-text); }
@media (max-width: 960px) { .two-col { grid-template-columns: 1fr; } .vocab { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .vocab { grid-template-columns: 1fr; } }
</style>

<script setup lang="ts">
// Wraps the default theme's Layout so the nav, local search, appearance toggle, sidebar,
// "On this page" outline, last updated stamp and edit link keep working.
// Index pages (home-eo, learn-index, blog-index, open-index, design-index) are global
// components the default theme renders by frontmatter.layout. Doc pages (concept, post,
// project, decision, design-work, design-component) render through the doc layout, with
// their hero, aside panel and extras supplied through the slots below.
import DefaultTheme from 'vitepress/theme'
import { computed, nextTick, onMounted, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'
import mediumZoom from 'medium-zoom'
import DocTop from './layouts/DocTop.vue'
import DocBefore from './layouts/DocBefore.vue'
import DocAfter from './layouts/DocAfter.vue'
import AsideMeta from './layouts/AsideMeta.vue'
import NotFound from './layouts/NotFound.vue'
import SiteFooter from './components/SiteFooter.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
const route = useRoute()

const PAGES_WITH_SUBSCRIBE = ['home-eo', 'learn-index', 'blog-index', 'design-index']
const subscribeHref = computed(() => (PAGES_WITH_SUBSCRIBE.includes(frontmatter.value.layout) ? '#subscribe' : withBase('/#subscribe')))

// Click to enlarge diagrams inside articles.
let zoom: ReturnType<typeof mediumZoom> | undefined
function bindZoom() {
  zoom?.detach()
  zoom = mediumZoom('.vp-doc .eo-figure.framed img, .vp-doc img[data-zoomable], .eo-gallery img', {
    background: 'var(--eo-color-bg)',
    margin: 24
  })
}
onMounted(bindZoom)
watch(() => route.path, () => nextTick(bindZoom))
</script>

<template>
  <Layout :class="frontmatter.pageType ? `eo-type-${frontmatter.pageType}` : undefined">
    <template #nav-bar-content-after>
      <a class="eo-btn eo-btn--primary eo-btn--nav" :href="subscribeHref">Subscribe</a>
    </template>
    <template #doc-top><DocTop /></template>
    <template #doc-before><DocBefore /></template>
    <template #doc-footer-before><DocAfter /></template>
    <template #aside-top><AsideMeta /></template>
    <template #not-found><NotFound /></template>
    <template #layout-bottom><SiteFooter /></template>
  </Layout>
</template>

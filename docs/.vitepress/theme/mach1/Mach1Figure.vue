<script setup lang="ts">
// The wide diagram under the page hero on the architecture pages, framed like every other
// figure on the site, with its key as the caption. Platforms that have a flow are links.
import { computed } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { flowPath, platformBySlug } from './data'
import { drawArch, drawFlow } from './render'
import Mach1Key from './Mach1Key.vue'

const props = defineProps<{ kind: 'overview' | 'services' | 'flow'; slug?: string }>()
const router = useRouter()
const svg = computed(() =>
  props.kind === 'flow' ? drawFlow(platformBySlug(props.slug!)!) : drawArch(props.kind, (id) => withBase(flowPath(id)))
)
const label = computed(() =>
  props.kind === 'flow' ? `${platformBySlug(props.slug!)!.name}: services, data flow, ingress and egress` : props.kind === 'services' ? 'Every service, by platform and layer' : 'Layers and platforms, with the enterprise alongside'
)
// Platforms in the diagram are role="link" groups (see render.ts); follow them like links.
function follow(e: MouseEvent | KeyboardEvent) {
  const el = (e.target as Element).closest<HTMLElement>('.m1-link')
  if (!el || (e instanceof KeyboardEvent && e.key !== 'Enter')) return
  e.preventDefault()
  const to = el.dataset.href!
  if (e.metaKey || e.ctrlKey || (e instanceof MouseEvent && e.button === 1)) window.open(to, '_blank')
  else router.go(to)
}
</script>

<template>
  <figure class="m1-fig">
    <div class="m1-fig-frame" role="region" :aria-label="label" tabindex="0" @click="follow" @auxclick="follow" @keydown="follow" v-html="svg"></div>
    <figcaption>
      <Mach1Key :flow="kind === 'flow'" />
      <p class="m1-fig-hint eo-mono">Scroll sideways to see the whole diagram</p>
    </figcaption>
  </figure>
</template>

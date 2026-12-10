<script setup lang="ts">
// Shows one blueprint illustration. Both the dark and light files are rendered and
// CSS shows the one matching the theme, so there is no flash or hydration mismatch.
import { computed } from 'vue'
import { withBase } from 'vitepress'
import manifest from '../../../public/illustrations/manifest.json'

// framed defaults to undefined (not false) so a caption alone turns the frame on.
const props = withDefaults(defineProps<{ name: string; caption?: string; decorative?: boolean; framed?: boolean; eager?: boolean }>(), { framed: undefined })
const item = computed(() => (manifest as any[]).find((m) => m.name === props.name))
const alt = computed(() => (props.decorative ? '' : item.value?.alt ?? ''))
const src = (mode: 'dark' | 'light') => withBase(`/illustrations/${mode}/${props.name}.svg`)
</script>

<template>
  <figure class="eo-figure" :class="{ framed: framed ?? !!caption }">
    <img
      class="eo-only-dark"
      :src="src('dark')"
      :width="item?.width"
      :height="item?.height"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
    <img
      class="eo-only-light"
      :src="src('light')"
      :width="item?.width"
      :height="item?.height"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
    <figcaption v-if="caption" class="eo-mono">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.eo-figure { margin: 0; display: flex; flex-direction: column; gap: 14px; }
.eo-figure.framed { padding: 32px; border: 1px solid var(--eo-color-line); border-radius: var(--eo-radius-xl); background: var(--eo-color-bg-elev); margin: 28px 0; }
img { width: 100%; height: auto; display: block; margin: 0 auto; }
figcaption { color: var(--eo-color-text-mute); text-align: center; line-height: 1.5; }
</style>

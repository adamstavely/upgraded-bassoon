<script setup lang="ts">
// Preview, Code and Accessibility tabs for component and pattern pages.
// Real tablist: arrow keys, Home and End move between tabs; only the selected tab is in the tab order.
import { computed, nextTick, onMounted, ref } from 'vue'

const props = defineProps<{ tag?: string; props?: { name: string; default?: string }[]; a11yAnchor?: string }>()

const tabs = ['Preview', 'Code', 'Accessibility'] as const
const active = ref(0)
const btns = ref<HTMLButtonElement[]>([])
const defined = ref(false)

onMounted(() => {
  defined.value = !!props.tag && typeof customElements !== 'undefined' && !!customElements.get(props.tag)
})

function select(i: number, focus = false) {
  active.value = (i + tabs.length) % tabs.length
  if (focus) nextTick(() => btns.value[active.value]?.focus())
}
function onKey(e: KeyboardEvent) {
  const map: Record<string, number> = { ArrowRight: active.value + 1, ArrowLeft: active.value - 1, Home: 0, End: tabs.length - 1 }
  if (e.key in map) {
    e.preventDefault()
    select(map[e.key], true)
  }
}

const code = computed(() => {
  if (!props.tag) return ''
  const attrs = (props.props ?? [])
    .filter((p) => !p.name.startsWith('@') && p.default && p.default !== '[]')
    .map((p) => `  ${p.name}=${p.default!.startsWith("'") ? `"${p.default!.slice(1, -1)}"` : `"${p.default}"`}`)
  return `<${props.tag}\n${attrs.join('\n')}\n></${props.tag}>`
})
</script>

<template>
  <div class="eo-tabs">
    <div class="tablist" role="tablist" aria-label="Component views" @keydown="onKey">
      <button
        v-for="(t, i) in tabs"
        :id="`tab-${t}`"
        :key="t"
        ref="btns"
        role="tab"
        type="button"
        :aria-selected="active === i"
        :aria-controls="`panel-${t}`"
        :tabindex="active === i ? 0 : -1"
        @click="select(i)"
      >
        {{ t }}
      </button>
    </div>

    <div id="panel-Preview" role="tabpanel" aria-labelledby="tab-Preview" :hidden="active !== 0" tabindex="0" class="panel preview">
      <component :is="tag" v-if="defined && tag" />
      <slot v-else name="preview">
        <p class="eo-mono empty">Live preview appears when {{ tag ?? 'the component' }} is installed</p>
      </slot>
    </div>

    <div id="panel-Code" role="tabpanel" aria-labelledby="tab-Code" :hidden="active !== 1" tabindex="0" class="panel">
      <div v-if="code" class="language-html vp-adaptive-theme"><span class="lang">html</span><pre><code>{{ code }}</code></pre></div>
      <p v-else class="eo-mono empty">Guidance only. There is no code for this pattern yet.</p>
    </div>

    <div id="panel-Accessibility" role="tabpanel" aria-labelledby="tab-Accessibility" :hidden="active !== 2" tabindex="0" class="panel text">
      <slot name="a11y">
        <p>Keyboard support, screen reader behavior and contrast are documented in the <a :href="`#${a11yAnchor ?? 'accessibility'}`">accessibility section</a> below.</p>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.eo-tabs { margin: 8px 0 40px; }
.tablist { display: flex; gap: 8px; border-bottom: 1px solid var(--eo-color-line); }
[role='tab'] { font: 15px var(--eo-font-body); padding: 12px 14px; color: var(--eo-color-text-soft); border-bottom: 2px solid transparent; margin-bottom: -1px; }
[role='tab']:hover { color: var(--eo-color-text); }
[role='tab'][aria-selected='true'] { color: var(--eo-color-text); font-weight: 600; border-bottom-color: var(--eo-color-tier-80); }
.panel { margin-top: 28px; }
.preview { padding: 40px 24px; border: 1px solid var(--eo-color-line); border-radius: var(--eo-radius-xl); background: var(--eo-color-bg-elev); display: grid; place-items: center; }
.empty { color: var(--eo-color-text-mute); margin: 0; text-align: center; }
.text p { color: var(--eo-color-text-soft); font-size: 17px; line-height: 1.6; margin: 0; }
.text a { color: var(--eo-color-tier-80-text); }
</style>

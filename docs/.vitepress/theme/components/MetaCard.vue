<script setup lang="ts">
// The aside panel on project, decision and design pages: label and value pairs plus one action.
import { withBase } from 'vitepress'
export type MetaRow = { label: string; value?: string; tone?: string; mono?: boolean; links?: { text: string; link?: string }[]; sep?: string }
defineProps<{ rows: MetaRow[]; action?: { text: string; link?: string; onClick?: () => void } }>()
const href = (l?: string) => (l && l.startsWith('/') ? withBase(l) : l)
</script>

<template>
  <div class="eo-meta-card">
    <dl>
      <template v-for="r in rows" :key="r.label">
        <div v-if="r.value || r.links?.length" class="row">
          <dt class="eo-mono">{{ r.label }}</dt>
          <dd :class="[r.tone && `eo-text-${r.tone}`, { mono: r.mono }]">
            <template v-if="r.links?.length">
              <template v-for="(l, i) in r.links" :key="l.text">
                <a v-if="l.link" :href="href(l.link)">{{ l.text }}</a><span v-else>{{ l.text }}</span><span v-if="i < r.links.length - 1">{{ r.sep ?? ' · ' }}</span>
              </template>
            </template>
            <template v-else>{{ r.value }}</template>
          </dd>
        </div>
      </template>
    </dl>
    <template v-if="action">
      <a v-if="action.link" class="eo-btn eo-btn--primary eo-btn--block" :href="href(action.link)">{{ action.text }}</a>
      <button v-else-if="action.onClick" type="button" class="eo-btn eo-btn--primary eo-btn--block" @click="action.onClick">{{ action.text }}</button>
      <span v-else class="eo-btn eo-btn--primary eo-btn--block is-disabled" aria-disabled="true" title="Link to come">{{ action.text }}</span>
    </template>
  </div>
</template>

<style scoped>
.eo-meta-card { padding: 28px; border: 1px solid var(--eo-color-line); border-radius: var(--eo-radius-xl); background: var(--eo-color-bg-elev); display: flex; flex-direction: column; gap: 20px; }
dl { margin: 0; display: flex; flex-direction: column; gap: 18px; }
dt { color: var(--eo-color-text-mute); font-size: 12px; }
dd { margin: 4px 0 0; color: var(--eo-color-text); font-size: 16px; line-height: 1.4; font-weight: 400; }
dd.mono { font-family: var(--eo-font-mono); font-size: 14px; }
dd.eo-text-accent { font-weight: 600; }
dd.eo-text-violet { font-weight: 600; }
dd a { color: var(--eo-color-tier-80-text); text-decoration: none; }
dd a:hover { text-decoration: underline; }
.is-disabled { opacity: 0.7; cursor: not-allowed; }
</style>

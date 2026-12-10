<script setup lang="ts">
// UI only until an internal endpoint is set (themeConfig.eo.formEndpoint, from DOAE_FORM_ENDPOINT).
import { ref } from 'vue'
import { useData } from 'vitepress'

const props = withDefaults(
  defineProps<{ title?: string; body?: string; endpoint?: string; placeholder?: string; label?: string }>(),
  {
    title: 'Get the newsletter',
    body: 'One email when something ships, changes or opens for comment.',
    placeholder: 'you@[organization]',
    label: 'Work email'
  }
)
const { theme } = useData()
const url = props.endpoint ?? theme.value.eo?.formEndpoint
const sent = ref(false)
function submit(e: Event) {
  if (!url) {
    e.preventDefault()
    sent.value = true
  }
}
</script>

<template>
  <section id="subscribe" class="eo-subscribe" aria-labelledby="subscribe-title">
    <div class="copy">
      <h2 id="subscribe-title" class="eo-h2">{{ title }}</h2>
      <p>{{ body }}</p>
    </div>
    <form :action="url || undefined" method="post" @submit="submit">
      <label for="subscribe-email" class="eo-mono">{{ label }}</label>
      <div class="row">
        <input id="subscribe-email" name="email" type="email" required autocomplete="email" :placeholder="placeholder" />
        <button type="submit" class="eo-btn eo-btn--primary">Subscribe</button>
      </div>
      <!-- The live region stays in the DOM so screen readers announce the message when it appears -->
      <p class="note" role="status"><template v-if="sent">Thanks. Sign-ups open once the newsletter list is connected.</template></p>
    </form>
  </section>
</template>

<style scoped>
.eo-subscribe { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px 40px; padding: 40px; border: 1px solid var(--eo-color-accent-panel-line); border-radius: var(--eo-radius-2xl); background: var(--eo-color-accent-panel); }
.copy { flex: 1 1 min(320px, 100%); min-width: 0; }
.eo-h2 { margin: 0; }
.copy p { margin: 8px 0 0; color: var(--eo-color-text-soft); font-size: 17px; line-height: 1.5; }
form { flex: 1 1 min(420px, 100%); min-width: 0; display: flex; flex-direction: column; gap: 8px; }
label { color: var(--eo-color-text-mute); }
.row { display: flex; gap: 12px; flex-wrap: wrap; }
input { flex: 1 1 min(220px, 100%); min-width: 0; font: 16px var(--eo-font-body); color: var(--eo-color-text); background: var(--eo-color-bg-input); border: 1px solid var(--eo-color-line-input); border-radius: var(--eo-radius-pill); padding: 14px 20px; }
input::placeholder { color: var(--eo-color-text-mute); }
.note { margin: 4px 0 0; color: var(--eo-color-text-soft); font-size: 15px; }
@media (max-width: 640px) { .eo-subscribe { padding: 24px; } }
.note:empty { margin: 0; }
</style>

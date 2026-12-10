<script setup lang="ts">
// Static stand-in for <eo-evidence-pane>, drawn from the mock-up, shown until the real
// web component from @[org]/evidence-pane is bundled locally. Not interactive.
</script>

<template>
  <div class="pane" role="region" aria-label="Evidence pane preview (static stand-in)">
    <p class="banner eo-mono">[Classification banner]</p>
    <div class="head">
      <span class="h">Evidence · 3 sources</span>
      <span class="eo-mono sort">Sort: rating</span>
    </div>
    <ul>
      <li><span class="rate eo-mono">B2</span><span><b>[Source title]</b><small>[Excerpt that supports the judgment]</small></span></li>
      <li><span class="rate eo-mono">C3</span><span><b>[Source title]</b><small>[Excerpt]</small></span></li>
      <li><span class="rate eo-mono">SI</span><span><b>SI summary of 12 reports</b><small>Provenance and calibration via THEMIS</small></span></li>
    </ul>
    <div class="actions">
      <span class="eo-btn eo-btn--primary eo-btn--xs">Add source</span>
      <span class="eo-btn eo-btn--secondary eo-btn--xs">Open all</span>
    </div>
  </div>
</template>

<style scoped>
.pane { width: min(100%, 400px); border: 1px solid var(--eo-color-line-strong); border-radius: var(--eo-radius-m); background: var(--eo-color-bg); overflow: hidden; font-size: 14px; }
.banner { margin: 0; text-align: center; font-size: 10px; padding: 6px; background: var(--eo-color-track); color: var(--eo-color-text-soft); border-bottom: 1px solid var(--eo-color-line); }
.head { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-bottom: 1px solid var(--eo-color-line); }
.h { font-weight: 600; color: var(--eo-color-text); }
.sort { font-size: 10px; color: var(--eo-color-text-mute); }
ul { list-style: none; margin: 0; padding: 0; }
li { display: flex; gap: 12px; padding: 12px 16px; border-bottom: 1px solid var(--eo-color-line); }
.rate { font-size: 10px; border: 1px solid var(--eo-color-line-strong); border-radius: 6px; padding: 2px 6px; height: fit-content; color: var(--eo-color-text-soft); }
b { display: block; color: var(--eo-color-text); font-size: 13px; }
small { display: block; color: var(--eo-color-text-soft); font-size: 12px; }
.actions { display: flex; gap: 8px; padding: 12px 16px; }
</style>

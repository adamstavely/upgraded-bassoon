---
layout: architecture
title: "A change assessment for the morning brief"
eyebrow: "MACH1 architecture · End to end"
back: { text: "MACH1 architecture", link: "/open/mach1/architecture/" }
figure: scenario
lede: "One analyst request, traced through every layer it touches: who admits it, what plans it, where the evidence comes from, who checks it, and what is left on the record."
description: "One analyst request traced through every MACH1 layer it touches, step by step."
---

> What changed at Port Halvard in the last 30 days? Include the foreign-language reporting, map it, and draft two paragraphs for tomorrow’s brief.

An all-source analyst on the maritime team asks Donovan. The path above shows each step’s layer; select a step to read it there, or read the whole scenario below. Port Halvard is fictional and the figures are illustrative.

<script setup>
import { SC } from '../../../.vitepress/theme/mach1/data'
const phases = [...new Set(SC.map((s) => s.ph))]
</script>

<template v-for="ph in phases" :key="ph">

<h2 :id="ph.toLowerCase()" tabindex="-1">{{ ph }} <a class="header-anchor" :href="`#${ph.toLowerCase()}`" :aria-label="`Permalink to ${ph}`">&ZeroWidthSpace;</a></h2>

<Mach1ScenarioSteps :phase="ph" />

</template>

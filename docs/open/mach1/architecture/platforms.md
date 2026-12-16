---
layout: architecture
title: "Platforms and status"
eyebrow: "MACH1 architecture · Level 1"
back: { text: "MACH1 architecture", link: "/open/mach1/architecture/" }
figure: overview
lede: "Every platform in its layer, what it is for, and how far along it is. Arrows on the left show how a request moves down the layers; the dashed connectors on the right link our platforms to the enterprise services they depend on."
description: "Every MACH1 platform in its layer, with its role and status."
---

Select any platform with a flow in the diagram to open it. The same platforms are listed below by layer.

<script setup>
import { LAYERS } from '../../../.vitepress/theme/mach1/data'
</script>

<template v-for="L in LAYERS" :key="L.id">

<h2 :id="L.id" tabindex="-1">{{ L.name }} <a class="header-anchor" :href="`#${L.id}`" :aria-label="`Permalink to ${L.name}`">&ZeroWidthSpace;</a></h2>

<p class="m1-sub">{{ L.sub }}</p>

<Mach1PlatformList :layer="L.id" />

</template>

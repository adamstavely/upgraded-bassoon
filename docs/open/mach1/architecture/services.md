---
layout: architecture
title: "Every service"
eyebrow: "MACH1 architecture · Level 2"
back: { text: "MACH1 architecture", link: "/open/mach1/architecture/" }
figure: services
lede: "The same picture one level down: each platform opened to the services that make it up, each with its own status. Platforms without defined services show their role."
description: "Every MACH1 service, by platform and layer, with its status."
---

Each chip in the diagram is one service. The same services are listed below, by layer and platform.

<script setup>
import { LAYERS } from '../../../.vitepress/theme/mach1/data'
</script>

<template v-for="L in LAYERS" :key="L.id">

<h2 :id="L.id" tabindex="-1">{{ L.name }} <a class="header-anchor" :href="`#${L.id}`" :aria-label="`Permalink to ${L.name}`">&ZeroWidthSpace;</a></h2>

<p class="m1-sub">{{ L.sub }}</p>

<Mach1PlatformList :layer="L.id" services />

</template>

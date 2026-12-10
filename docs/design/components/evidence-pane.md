---
layout: design-component
kind: Component                 # Component | Interaction pattern
title: "Evidence pane"
lede: "Shows the sources behind a judgment, with source rating, classification and SI provenance, beside the work it supports."
status: Beta                    # Alpha | Beta | Stable | Deprecated
version: 0.4.0
owner: "Design engineering"
package: "@[org]/evidence-pane"
tag: "eo-evidence-pane"         # the web component's custom element name
usedIn: "[3] SuperApps · [5] Workbench tools"
workbench: "Included as a tradecraft component"
libraryLink: "[component library link]"
illustration: design-component
props:
  - { name: sources, type: "Source[]", default: "[]", description: "Sources with rating, excerpt and link" }
  - { name: placement, type: "'docked' | 'floating'", default: "'docked'", description: "Docked beside the work, or floating over it" }
  - { name: show-provenance, type: boolean, default: "true", description: "Show SI provenance rows from THEMIS" }
  - { name: sort, type: "'rating' | 'date'", default: "'rating'", description: "Initial order of sources" }
  - { name: "@select", type: CustomEvent, default: "", description: "Fires when a source is opened" }
do: ["Keep it beside the judgment it supports", "Show SI-generated sources as SI, with provenance", "Let people open every source in one step"]
dont: ["Use the source rating as analytic confidence", "Hide the classification banner when the pane floats", "Truncate excerpts without a way to expand"]
related:
  - { kind: Pattern, title: "Showing SI confidence and provenance", link: /design/patterns/si-confidence-provenance }
  - { kind: "Usability test", title: "Entity timeline prototype, round 2", link: /design/work/2026-12-entity-timeline-round-2 }
  - { kind: Concept, title: "Toolcraft: the Workbench building blocks", link: /learn/toolcraft }
changelog:
  - { version: 0.4.0, text: "Rating separated from analytic confidence, from round 2 testing" }
  - { version: 0.3.0, text: "Floating placement" }
  - { version: 0.2.0, text: "SI provenance rows" }
---

## Anatomy

<StepList>

<StepItem n="01" title="Classification banner">Always visible, carried from the highest-marked source.</StepItem>

<StepItem n="02" title="Header">Count of sources and the sort control.</StepItem>

<StepItem n="03" title="Source row">Rating, title, excerpt and link. SI sources are marked SI.</StepItem>

<StepItem n="04" title="Actions">Add a source, or open all sources in the evidence view.</StepItem>

</StepList>

## Properties

<ComponentProps />

## Usage

<ComponentUsage />

## Add it to your app

:::tabs
== In a SuperApp

SuperApps use the Vue wrapper, which passes sources as a property and emits `select` as a normal Vue event.

```vue [EvidenceView.vue]
<script setup lang="ts">
import { EvidencePane } from '@[org]/evidence-pane/vue'
defineProps<{ sources: Source[] }>()
</script>

<template>
  <EvidencePane :sources="sources" placement="docked" @select="open" />
</template>
```

== In a Workbench tool

Workbench tools use the web component directly. SI includes it when it builds a tool that shows sources.

```html [index.html]
<script type="module" src="/vendor/evidence-pane.js"></script>

<eo-evidence-pane placement="floating" sort="date"></eo-evidence-pane>
```

:::

## Accessibility

<StepList>

<StepItem n="01" title="Keyboard">Arrow keys move between sources; Enter opens one; Escape closes a floating pane.</StepItem>

<StepItem n="02" title="Screen readers">The pane is a labelled region. Ratings are read as words, not codes.</StepItem>

<StepItem n="03" title="Contrast">All text meets 4.5:1 in both themes.</StepItem>

</StepList>

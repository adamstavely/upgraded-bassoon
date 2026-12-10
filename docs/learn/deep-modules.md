---
layout: concept
title: "Deep modules: simple interface, real power"
navTitle: "Deep modules"
order: 5
readTime: 4
lede: "The best modules hide a lot of complexity behind a small, stable interface. A shallow module makes you learn almost as much as it saves. The idea comes from John Ousterhout’s *A Philosophy of Software Design*."
illustration: concept-deep-modules
tile:
  title: "Simple interface, real power"
  lede: "Modules that hide a lot of complexity behind a small, stable interface."
lenses:
  dev:
    - title: "Pull complexity down"
      body: "Handle the hard cases inside the module so callers don’t have to."
    - title: "Design the interface first"
      body: "Write the README and the call signatures before the implementation, then keep them small."
    - title: "Cut pass-through layers"
      body: "If a layer only forwards calls, merge it or give it a real job."
    - title: "Platforms should be deep"
      body: "A capability platform with a wide, chatty API is a warning sign. Review for depth."
  user:
    - title: "Simple things stay simple"
      body: "Common tasks take one step, with sensible defaults."
    - title: "Power when you need it"
      body: "Advanced options are there, but you don’t have to learn them to get started."
    - title: "Fewer settings"
      body: "Good modules make decisions for you instead of exposing every switch."
    - title: "Consistency"
      body: "Deep shared modules behave the same everywhere they appear."
---

<IsoFigure name="deep-vs-shallow" caption="Interface width on top · functionality below" />

## Why it matters here

Capability platforms, Workbench building blocks and SuperApp shell services are all modules other teams depend on. If they are deep, every team moves faster. If they are shallow, every team pays the cost of their complexity.

<CardGrid>

<ConceptCard eyebrow="Signal" title="Few methods, big effect">A small number of well-named calls that do a lot of useful work.</ConceptCard>

<ConceptCard eyebrow="Smell" title="Pass-through layers">Layers that forward calls without adding meaning make the system wider, not deeper.</ConceptCard>

<ConceptCard eyebrow="Smell" title="Configuration leaks">Pushing every decision to the caller through flags means the module didn’t make one.</ConceptCard>

</CardGrid>

> Pull complexity downward. It is better for the module to suffer than for every caller to.

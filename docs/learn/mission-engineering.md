---
layout: concept
title: "Mission engineering: start from the outcome"
navTitle: "Mission engineering"
order: 1
readTime: 5
lede: "We engineer capabilities against the mission outcomes they serve and the threads of work that deliver them. Features are a means. Outcomes are the measure."
illustration: concept-mission-engineering
tile:
  title: "Start from the mission"
  lede: "Engineer capabilities against mission outcomes and the threads that deliver them, not against features."
lenses:
  dev:
    - title: "Trace every change to a thread"
      body: "Each epic names the mission thread and the step it improves. If it can’t, it goes back to discovery."
    - title: "Measure the thread, not the ticket"
      body: "We report time through the thread and the outcome it serves, alongside delivery metrics."
    - title: "Look hardest at the seams"
      body: "Handoffs between tools are where threads break. Shared data and SuperApps exist to close them."
    - title: "Design with the operator"
      body: "Nothing ships without the user in the room. Discovery happens with the people who run the thread."
  user:
    - title: "Your work is the starting point"
      body: "We start from what you are trying to accomplish, not from the list of features we could add."
    - title: "Fewer handoffs"
      body: "Expect fewer copy and paste steps between tools as threads are joined up."
    - title: "Tell us where it breaks"
      body: "The most useful thing you can share is where your work stalls. That is where we will focus."
    - title: "Outcomes, not feature counts"
      body: "Updates will report what changed for your mission, not how many features shipped."
---

## Three ideas, in order

<CardGrid>

<ConceptCard eyebrow="01 · Outcome" title="The mission outcome">What success looks like for the people doing the work, stated in their terms, not ours.</ConceptCard>

<ConceptCard eyebrow="02 · Thread" title="The mission thread">The end-to-end sequence of people, tasks, data and tools that produces the outcome. Most problems live in the handoffs.</ConceptCard>

<ConceptCard eyebrow="03 · Capability" title="The capability">What we build so a step in the thread is faster, safer or possible at all. It earns its place by moving the outcome.</ConceptCard>

</CardGrid>

> If we can’t name the mission thread a change serves, we aren’t ready to build it.

## How it connects

Mission engineering decides *what* to build. The [80 / 15 / 5 model](/learn/80-15-5) decides *where* it lives: in a SuperApp, as a Workbench tool, or at the edge. [MACH](/learn/mach) and [deep modules](/learn/deep-modules) decide *how* it is built.

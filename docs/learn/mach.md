---
layout: concept
title: "MACH architecture: composable by default"
navTitle: "MACH architecture"
order: 4
readTime: 6
lede: "MACH stands for Microservices, API-first, Cloud-native and Headless. Under Project MACH1, shared logic lives in capability platforms that every SuperApp and Workbench tool composes."
illustration: concept-mach
tile:
  title: "Composable by default"
  lede: "Microservices, API-first, cloud-native and headless capability platforms, built once and reused."
lenses:
  dev:
    - title: "APIs are the product"
      body: "Design and review the contract before the code. Consumers you’ve never met will build on it."
    - title: "Headless first"
      body: "Put logic in the capability platform and keep the experience thin, so it can live in any shell."
    - title: "Right-size services"
      body: "Prefer deep modules over many tiny services. A service boundary should hide real complexity."
    - title: "Run on the platform"
      body: "Use the internal developer platform’s paved road for build, deploy and observability."
  user:
    - title: "Faster change"
      body: "Composable parts mean improvements reach you without waiting for a whole system release."
    - title: "Same capability everywhere"
      body: "Search, entity resolution or mapping works the same in every app you use."
    - title: "Updates without disruption"
      body: "Changing one capability doesn’t take down the rest of your tools."
    - title: "New experiences on known data"
      body: "New tools arrive already connected to the data you trust."
---

## The four letters

<CardGrid>

<ConceptCard eyebrow="M" title="Microservices">Capabilities are independently deployable services with clear ownership. Deep, not tiny.</ConceptCard>

<ConceptCard eyebrow="A" title="API-first">The contract comes first. Every capability is reachable through a documented, versioned API.</ConceptCard>

<ConceptCard eyebrow="C" title="Cloud-native">Built for the internal developer platform: containers, automation, elastic and observable.</ConceptCard>

<ConceptCard eyebrow="H" title="Headless">Logic is separate from experience, so one capability can serve many SuperApps and tools.</ConceptCard>

</CardGrid>

## Project MACH1

MACH1 is the org-wide move to this architecture. It has four pillars.

1. **Strengthen the Foundation**
2. **Standardize the Platforms**
3. **Streamline the Portfolio**
4. **Scale the Intelligence**

[Follow MACH1 in the open →](/open/mach1) · [See the architecture, layer by layer →](/open/mach1/architecture/)

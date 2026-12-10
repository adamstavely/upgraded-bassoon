---
layout: concept
title: "Toolcraft: give SI an architecture, not a blank page"
navTitle: "Toolcraft"
order: 6
readTime: 6
lede: "Toolcraft is a pattern, not a product. Instead of asking superintelligence (SI) to build a tool from nothing, you hand it a working application, the building blocks of the field and the rules for doing the work well. The Workbench is our version for mission work."
illustration: concept-toolcraft
tile:
  title: "Give SI an architecture"
  lede: "Hand superintelligence (SI) a working app, building blocks and rules, so tools come out consistent."
lenses:
  dev:
    - title: "Your primitives are the kit"
      body: "The components, contracts and skills you harden for SuperApps are what mission teams build with."
    - title: "Keep contracts stable"
      body: "Workbench tools depend on your APIs. Version them and deprecate slowly."
    - title: "Watch the Commons"
      body: "Registered tools with real use are your promotion candidates and your best requirements."
    - title: "Harden, don’t rewrite"
      body: "Adopting a promoted tool means tests, support and federation, not starting over."
  user:
    - title: "Build what you need"
      body: "Describe the tool you need and build it with SI, on the same data and safeguards as everything else."
    - title: "Safe by default"
      body: "Classification marks, policy and audit come built in. You don’t have to remember them."
    - title: "Share it in the Commons"
      body: "Register your tool so others with the same need can find and reuse it."
    - title: "Good tools get promoted"
      body: "A tool that proves its value can move into a SuperApp, where a product team supports it."
---

<IsoFigure name="toolcraft-layers" />

<StepList>

<StepItem n="01" title="Skills and rules">Tradecraft, governance, data handling, design system and tests, embedded so SI follows them.</StepItem>

<StepItem n="02" title="Building blocks">Tradecraft components and plumbing contracts: ICD 203 confidence, source rating, classification marks, ACH, data via MCP, Cerbos policy, SI via Lumbra and THEMIS.</StepItem>

<StepItem n="03" title="A working app">The shell: workspace frame, map, entity graph, timeline and evidence pane.</StepItem>

</StepList>

::: info Example · toolcraft for designers
Pixel Point’s open-source kit (toolcraft.sh) gives SI a canvas, layers, timeline and design controls. Designers use it to build tools like branded asset generators and style explorers. The pattern transfers to any field with its own building blocks, including ours.
:::

## From scratch to SuperApp

<IsoFigure name="promotion-steps" caption="Scratch · Shared · Registered · Promoted → Adopt · Harden · Federate · Ship" />

The first four steps belong to the people who built the tool. The last four belong to a SuperApp product team. Because both use the same building blocks, promotion is a hand-off, not a rewrite. Tools that are not promoted sunset by default, and their good parts are harvested back into the Workbench.

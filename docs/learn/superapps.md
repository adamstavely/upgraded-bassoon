---
layout: concept
title: "SuperApps: one destination, many capabilities"
navTitle: "SuperApps"
order: 3
readTime: 6
lede: "A SuperApp is one shell where capabilities sit side by side. They share one sign-in, one navigation and one mission context, and product teams deliver them on shared capability platforms."
illustration: concept-superapps
tile:
  title: "One destination, many capabilities"
  lede: "A single shell where capabilities sit side by side and share mission context."
lenses:
  dev:
    - title: "Build a module, not an app"
      body: "Your capability runs inside the shell. You don’t rebuild sign-in, navigation or notifications."
    - title: "Use the shell’s services"
      body: "Identity, context, search and notifications come from the shell, so every module behaves the same way."
    - title: "Own your module end to end"
      body: "Your team keeps its backlog, releases and support. Federation changes where it runs, not who owns it."
    - title: "Federate, don’t fork"
      body: "If two SuperApps need your capability, it is one module in two shells, never two copies."
  user:
    - title: "One sign-in, one place"
      body: "The core of your work lives in one destination instead of a row of browser tabs."
    - title: "Context follows you"
      body: "The case, entity or task you are working on carries across capabilities."
    - title: "Familiar everywhere"
      body: "Shared patterns mean a new capability feels like one you already know."
    - title: "No user left stranded"
      body: "Nothing you rely on is retired until its replacement supports your workflow end to end."
---

<div class="eo-figure-pair">

<IsoFigure name="superapp-before" caption="Today · separate apps, separate bases" />

<IsoFigure name="superapp-after" caption="With SuperApps · one shell, one foundation" />

</div>

## Anatomy of a SuperApp

<IsoFigure name="superapp-anatomy" />

<StepList>

<StepItem n="01" title="Shell">Identity, navigation, notifications, search and mission context. Built once.</StepItem>

<StepItem n="02" title="Capability modules">Mini-apps owned by product teams. They release on their own schedule inside the shell.</StepItem>

<StepItem n="03" title="Capability platforms">Shared services under MACH1. The only place shared logic lives.</StepItem>

<StepItem n="04" title="Shared data plane">One canonical world model, reached through the MCP gateway, governed by THEMIS and Cerbos.</StepItem>

</StepList>

> Convergence happens behind the glass. Consolidation happens in front of it.

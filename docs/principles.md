---
title: "Engineering principles"
description: "The default decisions we make when we design, build and invest. Use them to settle tradeoffs, not as slogans."
pageClass: eo-doc eo-doc--principles
sidebar: false
prev: false
next: false
---

<p class="eo-mono eo-eyebrow">Principles</p>

# Engineering principles

<p class="eo-principles-lede">The strategy only matters if it changes everyday design and investment decisions. These are our default decisions. When a tradeoff is hard, resolve it with these rules.</p>

> Standardize the foundation. Federate the mission.

## The eight decision rules

<StepList>

<StepItem n="01" title="Reuse before build">Search for an existing enterprise capability before creating another. If the enterprise already has it, use it instead of recreating it.</StepItem>

<StepItem n="02" title="Expose capabilities through contracts">Important capabilities have deliberate interfaces. New capabilities are designed to connect with the rest of the enterprise by default.</StepItem>

<StepItem n="03" title="Separate experience from capability">Mission workflows are not constrained by backend system boundaries. Build experiences around the work, not around organizations or technology.</StepItem>

<StepItem n="04" title="Data outlives applications">Design information assets so they stay useful when applications change. Applications may create data. They should not permanently imprison it.</StepItem>

<StepItem n="05" title="Platforms provide paved roads, not gates">Make the secure and interoperable path the easiest path. The compliant path should also be the fastest path.</StepItem>

<StepItem n="06" title="Policy travels with the transaction">Identity, authorization, provenance and handling rules survive system boundaries.</StepItem>

<StepItem n="07" title="AI must be observable and governable">Models and agents need traceability, evaluation, policy enforcement and human oversight. AI features give people the context they need to understand and rely on them appropriately.</StepItem>

<StepItem n="08" title="Design for change">Assume technologies, vendors, models and mission needs will evolve.</StepItem>

</StepList>

## In plain mission language

The same rules, the way we explain them to the people we build for.

<CardGrid :min="220">
<ConceptCard eyebrow="01" title="Reuse before rebuilding">If the enterprise already has a capability, teams can use it instead of recreating it.</ConceptCard>
<ConceptCard eyebrow="02" title="Connect by default">New capabilities work with the rest of the enterprise.</ConceptCard>
<ConceptCard eyebrow="03" title="Keep information usable">Data stays useful beyond the system where it started.</ConceptCard>
<ConceptCard eyebrow="04" title="Build around the work">Experiences reflect mission workflows, not organizational or technology boundaries.</ConceptCard>
<ConceptCard eyebrow="05" title="Make AI trustworthy">AI capabilities give people the context to understand them and rely on them appropriately.</ConceptCard>
<ConceptCard eyebrow="06" title="Common foundations, mission flexibility">Solve common problems once, and let teams adapt capabilities to their mission.</ConceptCard>
</CardGrid>

## How we govern

**Guardrails where required. Guidance where possible. Autonomy everywhere else.**

Guardrails are few and non-negotiable: security, identity, policy and handling. Guidance covers the paved roads we recommend. Everything else is the team’s call.

## When in doubt

<StepList>

<StepItem n="01" title="Compose rather than recreate">Assemble existing capabilities before writing new ones.</StepItem>

<StepItem n="02" title="Connect rather than duplicate">Integrate with the source of truth instead of copying it.</StepItem>

<StepItem n="03" title="Standardize the foundation. Federate the mission.">Solve shared problems once, centrally. Leave mission decisions with the teams closest to the mission.</StepItem>

</StepList>

Less finding. Less moving. Less waiting. More mission. See how these principles show up in [80 / 15 / 5](/learn/80-15-5), [SuperApps](/learn/superapps) and [MACH architecture](/learn/mach).

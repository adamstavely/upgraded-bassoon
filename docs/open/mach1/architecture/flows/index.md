---
layout: architecture
title: "Platform flows"
eyebrow: "MACH1 architecture · Level 3"
back: { text: "MACH1 architecture", link: "/open/mach1/architecture/" }
lede: "One page per platform: its services in stage order, where data comes in and goes out, what each boundary checks, and the steps it takes in between."
description: "How data enters, moves through and leaves each MACH1 platform."
---

Every flow reads left to right: ingress points on the left, the platform’s services in stage columns, egress points on the right. Numbered badges mark the steps, which each page also describes in words.

## Gateway and Identity

<Mach1FlowTiles group="Gateway and Identity" />

## SI orchestration and assurance

<Mach1FlowTiles group="SI orchestration and assurance" />

## Capability platforms

<Mach1FlowTiles group="Capability platforms" />

## Knowledge and content

<Mach1FlowTiles group="Knowledge and content" />

## Cross-cutting

<Mach1FlowTiles group="Cross-cutting" />

---
layout: architecture
title: "MACH1 architecture"
eyebrow: "Project · MACH1 · Architecture"
back: { text: "Project MACH1", link: "/open/mach1" }
illustration: project-mach1-architecture
lede: "MACH1 moves the converged portfolio onto one architecture: capability platforms built as headless products, a single governed SI layer above them, and one knowledge layer beneath. Every SI call passes the same front door and the same assurance, whichever application starts it."
description: "MACH1, top to bottom: five layers, the platforms in each, every service, how data moves through each platform, and one analyst request traced end to end."
---

## The five layers

Requests enter at the top and move down. Each layer only talks to the one below it through a governed interface, so an agent reaches a capability platform the same way whichever SuperApp started it. Platforms with a flow page are links.

<Mach1Layers />

## Four ways in

The same architecture, one level deeper each time, then a single request followed from end to end.

<Mach1Ways />

## The enterprise alongside

MACH1 connects to these enterprise services rather than owning them. Our gateway coordinates with the enterprise MCP gateway, and every identity starts with enterprise ICAM.

<Mach1Enterprise />

## Where this comes from

Drawn from the service PRDs and ADR-004, the Content Processing, Geospatial, Records and Collaboration overviews, and the MACH1 board. Every assurance and mission service is at design status; none is in production. For why the platforms are built this way, read [MACH architecture](/learn/mach) and [Deep modules](/learn/deep-modules); for how identity decisions are made, read [RFC-014](/open/decisions/rfc-014-layered-authorization).

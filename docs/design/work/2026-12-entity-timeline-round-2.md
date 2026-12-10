---
layout: design-work
type: Usability testing          # Research | Usability testing | Mock-ups | Prototype
title: "Entity timeline prototype: round 2 findings"
cardTitle: "Entity timeline prototype, round 2"
eyebrow: "Usability testing · Round 2"
lede: "What eight analysts showed us about the linked timeline, map and evidence pane, and what we’re changing because of it."
status: Readout ready            # In discovery | Synthesis | Feedback open | Testing next week | Readout ready | Ready for dev | Shipped
date: 2026-12-08
team: ["[Name]", "[Name]"]
method: "Moderated, remote, 45 minutes"
participants: "8 analysts from 3 mission teams"
project: stratos
superapp: "[SuperApp]"
thumbnail: /design/thumbs/entity-timeline.png   # real screenshot; mock-ups use a wireframe stand-in
prototype: "[prototype link]"
feedbackOpen: true
related:
  - { title: "Evidence pane", link: /design/components/evidence-pane }
stats:                           # sample figures, replace with the real readout
  - { value: "8", label: "Participants" }
  - { value: "[6 of 8]", label: "Finished the core task" }
  - { value: "[3]", label: "Critical issues" }
  - { value: "[2]", label: "Changes already made" }
gallery:
  - { src: "[frame-1.png]", caption: "Frame 1 · timeline overview" }
  - { src: "[frame-2.png]", caption: "Frame 2 · linked map view" }
  - { src: "[frame-3.png]", caption: "Frame 3 · evidence pane" }
findings:
  - { severity: Critical, title: "People missed that the timeline and map are linked", body: "[How many] of 8 participants didn’t notice that selecting an event moved the map. Several rebuilt the link by hand.", evidence: "[participant quote or clip link]" }
  - { severity: Critical, title: "Source ratings were read as confidence", body: "Participants treated the source rating chip as the analytic confidence of the judgment, which the evidence pane doesn’t show.", evidence: "[participant quote or clip link]" }
  - { severity: Major, title: "Zooming lost the reader’s place", body: "Changing the time range reset the selection, so people had to find the event again.", evidence: "[participant quote or clip link]" }
  - { severity: Minor, title: "Labels on dense days overlapped", body: "On busy days, event labels collided until people zoomed in.", evidence: "[participant quote or clip link]" }
---

<DesignStats />

## What we tested

A clickable prototype of the entity timeline, linked to the map and the evidence pane. Each participant worked a realistic scenario: rebuild the sequence of events around an entity and judge which sources to trust.

<DesignGallery />

## Findings

<DesignFindings />

## What we’re changing

<StepList>

<StepItem n="01" title="Show the link">Selected events now highlight on both the timeline and the map, with a shared accent.</StepItem>

<StepItem n="02" title="Separate rating from confidence">Source rating moves into the source row; analytic confidence gets its own labelled field, following the provenance pattern.</StepItem>

<StepItem n="03" title="Keep the selection on zoom">Changing the range keeps the selected event in view.</StepItem>

</StepList>

## Open questions

- Should the timeline default to the case’s date range or the last 30 days?
- How much SI-suggested ordering do analysts want, and how should we show it?

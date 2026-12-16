---
layout: decision
kind: RFC
number: 14
title: "Layered authorization with Cerbos"
status: Open for comment   # Open for comment | Proposed | Accepted | Superseded | Rejected
commentsClose: 2027-01-09
author: "[Name]"
deciders: "Architecture review board"
project: mach1
related: ["ADR-009 · MCP gateway", { title: "Gateway and Identity flow", link: "/open/mach1/architecture/flows/gateway-and-identity" }]
comments:   # sample content, replace with real comments from the comment service
  - { author: "[Name], Platform team", when: "2 days ago", body: "How will policy bundles be versioned and rolled back? I’d like that spelled out before we accept." }
  - { author: "[Name], SRE", when: "1 day ago", body: "Supportive. Please add the latency budget for the policy decision call in the consequences." }
lede: "Extend the mandated enterprise IAM with a fine-grained policy layer, so data rules are written once and enforced everywhere."
---

## Context

Enterprise identity and access management is mandated: a security token service and a central access decision service. Both work well for who you are and which roles you hold. Mission tools also need rules about the data itself, such as releasability, compartment and need to know, and today each app writes those rules on its own.

## Proposal

Keep the mandated IAM as the first layer. Add Cerbos as a second, fine-grained layer for attribute and policy based decisions, called by capability platforms and the MCP gateway. Policies live in version control, are reviewed like code, and are shared by every SuperApp and Workbench tool.

## How a request is decided

```mermaid
sequenceDiagram
  accTitle: How a request is decided
  accDescr: An analyst opens a record in a SuperApp or tool. The request goes with a token to the MCP gateway, which asks enterprise IAM who the person is and which roles they hold, then asks Cerbos whether that person may see the record. Cerbos allows it with conditions, the gateway fetches only the permitted fields, and the filtered record returns to the app.
  autonumber
  participant U as Analyst
  participant A as SuperApp or tool
  participant G as MCP gateway
  participant I as Enterprise IAM
  participant C as Cerbos
  participant D as Data
  U->>A: Opens a record
  A->>G: Request with token
  G->>I: Who is this, which roles?
  I-->>G: Identity and roles
  G->>C: May this person see this record?
  C-->>G: Allow, with conditions
  G->>D: Fetch permitted fields
  D-->>A: Record, filtered
```

## Example policy

Illustrative only. The real policies live in the policy repository.

::: code-group

```yaml [record.policy.yaml]
apiVersion: api.cerbos.dev/v1
resourcePolicy:
  resource: record
  version: default
  rules:
    - actions: ["view"]
      effect: EFFECT_ALLOW
      roles: ["analyst"]
      condition:
        match:
          all:
            of:
              - expr: R.attr.compartment in P.attr.compartments
              - expr: R.attr.releasability in P.attr.releasability
```

```ts [check.ts]
import { GRPC } from '@cerbos/grpc'

const cerbos = new GRPC('policy-decision-point:3593', { tls: true })

export async function canView(principal, record) {
  return cerbos.isAllowed({ principal, resource: record, action: 'view' })
}
```

:::

## Options considered

| Option | Fine-grained rules | Change speed | Fits mandated IAM |
| --- | --- | --- | --- |
| A · Enterprise IAM only | Role based | Slow, central change | Yes |
| B · Rules in each app | Any, inconsistent | Fast, then drifts | Partly |
| **C · IAM plus Cerbos (proposed)** | Attribute and policy based | Fast, versioned policy | Yes, extends it |

## Consequences

<StepList>

<StepItem n="01" title="One place for data rules">Every app and tool gets the same answer to the same question.</StepItem>

<StepItem n="02" title="A new runtime dependency">The policy decision point must meet a latency and availability budget.</StepItem>

<StepItem n="03" title="Policy becomes code">Changes are reviewed, tested and rolled back like any other release.</StepItem>

</StepList>

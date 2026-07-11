# OSO v0.3 Engineering Design Document

# Part 18：Engineering Design Overview

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This document converts OSO v0.3 architecture into an
implementation-oriented engineering design.

Target audience:

-   OSO developers;
-   OpenCode extension developers;
-   Adapter implementers.

After this document, development can begin.

------------------------------------------------------------------------

# 2. Engineering Goals

OSO implementation must satisfy:

1.  Non-invasive integration;
2.  Capability-based routing;
3.  Adapter isolation;
4.  Workflow execution;
5.  Situation aggregation;
6.  Human-controlled transitions;
7.  Closed feedback loop.

------------------------------------------------------------------------

# 3. Recommended Repository Structure

``` text
oso/

├── src/

│   ├── core/

│   │   ├── runtime/

│   │   ├── workflow/

│   │   ├── capability/

│   │   ├── state/

│   │   └── handoff/

│   │

│   ├── adapters/

│   │   ├── openspec/

│   │   ├── superpowers/

│   │   ├── omo/

│   │   ├── codegraph/

│   │   ├── graphify/

│   │   └── memory/

│   │

│   ├── commands/

│   │

│   ├── schemas/

│   │

│   └── utils/

│

├── workflows/

│

├── schemas/

│

├── tests/

│

└── package.json
```

------------------------------------------------------------------------

# 4. Core Module Architecture

``` mermaid
flowchart TB

Command["Command Layer"]

Runtime["Workflow Runtime"]

Router["Capability Router"]

Adapters["Adapter Manager"]

Aggregator["State Aggregator"]

Handoff["Handoff Manager"]

View["Situation View"]


Command --> Runtime

Runtime --> Router

Runtime --> Handoff

Router --> Adapters

Adapters --> Aggregator

Aggregator --> View
```

------------------------------------------------------------------------

# 5. Core Interfaces

## 5.1 Capability Interface

All capabilities implement:

``` typescript
interface Capability {

  name: string;

  execute(
    request: CapabilityRequest
  ): Promise<CapabilityResult>;

}
```

------------------------------------------------------------------------

## 5.2 Capability Request

``` typescript
interface CapabilityRequest {

  capability: string;

  context: ContextPacket;

  input: Artifact[];

}
```

------------------------------------------------------------------------

## 5.3 Capability Result

``` typescript
interface CapabilityResult {

  status:
    | "completed"
    | "failed"
    | "pending";


  artifacts: Artifact[];

  evidence: Evidence[];

}
```

------------------------------------------------------------------------

# 6. Adapter Interface

``` typescript
interface ProviderAdapter {

  providerName: string;


  capabilities(): string[];


  execute(
    request: CapabilityRequest
  ): Promise<CapabilityResult>;


  healthCheck(): Promise<boolean>;

}
```

------------------------------------------------------------------------

# 7. Workflow Engine Design

Workflow definition:

``` yaml
name: standard-feature

stages:

  - id: explore

    capability:

      - engineering.discovery


  - id: design

    capability:

      - specification.design


  - id: build

    capability:

      - execution


  - id: verify

    capability:

      - engineering.verification
```

------------------------------------------------------------------------

Runtime object:

``` typescript
interface Workflow {

  id: string;

  stages: Stage[];

}


interface Stage {

  id: string;

  capabilities: string[];

  requiresConfirmation: boolean;

}
```

------------------------------------------------------------------------

# 8. State Model

OSO state is orchestration state.

``` typescript
interface OsoState {

  missionId: string;


  currentStage: string;


  projectMode:
    | "greenfield"
    | "brownfield";


  status:
    | "running"
    | "waiting"
    | "completed";


  nextActions: Action[];

}
```

------------------------------------------------------------------------

# 9. Handoff Model

``` typescript
interface Handoff {

  fromStage: string;


  toStage: string;


  purpose: string;


  inputs: Artifact[];


  outputs: Artifact[];


  requireConfirmation: boolean;

}
```

------------------------------------------------------------------------

# 10. Situation Aggregator

Responsibilities:

-   read external states;
-   normalize;
-   generate project view.

``` typescript
interface StateProvider {

  getState():

    Promise<ExternalState>;

}


interface SituationView {

  projectMode: string;

  features: FeatureStatus[];

  recommendations: Action[];

}
```

------------------------------------------------------------------------

# 11. Command Layer

Commands:

``` text
/oso:start

/oso:mission

/oso:quick

/oso:status

/oso:map

/oso:next

/oso:resume

/oso:analyze-project
```

Command flow:

``` mermaid
sequenceDiagram

User->>Command:
/oso:mission

Command->>Runtime:
Create workflow

Runtime->>Router:
Resolve capabilities

Router->>Adapter:
Execute capability

Adapter-->>Runtime:
Result

Runtime-->>User:
Next action
```

------------------------------------------------------------------------

# 12. OpenCode Integration Boundary

OSO should integrate as:

``` mermaid
flowchart LR

OpenCode["OpenCode"]

Extension["OSO Extension"]

Commands["Slash Commands"]

Runtime["OSO Runtime"]


OpenCode --> Extension

Extension --> Commands

Commands --> Runtime
```

------------------------------------------------------------------------

# 13. Initial Implementation Order

Recommended order:

## Step 1

Core runtime:

-   command parser;
-   workflow loader;
-   state manager.

## Step 2

Capability system:

-   interfaces;
-   router;
-   adapter manager.

## Step 3

First providers:

-   Memory Adapter;
-   OpenSpec Adapter;
-   Superpowers Adapter;
-   OmO Adapter.

## Step 4

Situation system:

-   status;
-   map;
-   next;
-   resume.

## Step 5

Advanced providers:

-   CodeGraph;
-   Graphify.

------------------------------------------------------------------------

# 14. Engineering Constraints

Must keep:

-   TypeScript strict mode;
-   no plugin fork;
-   no hidden provider assumptions;
-   no model routing ownership.

------------------------------------------------------------------------

# 15. Engineering Start Point

The first executable milestone:

Implement:

``` text
/oso:status

/oso:start

workflow loader

capability router

adapter interface
```

Once these exist, OSO core architecture is alive.

------------------------------------------------------------------------

# Summary

OSO Engineering Design translates architecture into implementation
boundaries.

The implementation principle:

> Build a stable orchestration kernel. Let adapters connect the evolving
> AI ecosystem.

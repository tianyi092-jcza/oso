# OSO v0.3 Engineering Design Document

# Part 22：State Aggregator & Situation View Implementation Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the implementation design of the OSO State
Aggregator.

The State Aggregator creates the project situation view.

Important principle:

> OSO observes and aggregates. OSO does not become the source of truth.

------------------------------------------------------------------------

# 2. State Aggregation Architecture

``` mermaid
flowchart TB

OpenSpec["OpenSpec State Provider"]

Superpowers["Superpowers State Provider"]

OmO["OmO State Provider"]

CodeGraph["CodeGraph Provider"]

Graphify["Graphify Provider"]

Memory["Memory Provider"]


Aggregator["OSO State Aggregator"]

Situation["Project Situation View"]


OpenSpec --> Aggregator

Superpowers --> Aggregator

OmO --> Aggregator

CodeGraph --> Aggregator

Graphify --> Aggregator

Memory --> Aggregator


Aggregator --> Situation
```

------------------------------------------------------------------------

# 3. State Provider Interface

All providers expose normalized state information.

``` typescript
interface StateProvider {

  name: string;


  getState(
    context: ProjectContext
  ): Promise<ExternalState>;

}


interface ExternalState {

  provider: string;

  timestamp: Date;

  data: unknown;

}
```

------------------------------------------------------------------------

# 4. Provider Responsibilities

## OpenSpec Provider

Provides:

-   change status;
-   specification status;
-   design artifacts;
-   task definitions.

Example:

``` json
{
  "provider":

  "openspec",

  "status":

  "design_completed",

  "artifacts":

  [
    "design.md",
    "tasks.md"
  ]
}
```

------------------------------------------------------------------------

## Superpowers Provider

Provides:

-   planning status;
-   TDD status;
-   verification status.

Example:

``` json
{
  "provider":

  "superpowers",

  "status":

  "verification_pending"
}
```

------------------------------------------------------------------------

## OmO Provider

Provides:

-   execution status;
-   task execution information.

Example:

``` json
{
  "provider":

  "omo",

  "execution":

  "running"
}
```

------------------------------------------------------------------------

## CodeGraph Provider

Provides:

-   impact information;
-   dependency information;
-   affected scope.

------------------------------------------------------------------------

## Graphify Provider

Provides:

-   historical references;
-   previous decisions.

------------------------------------------------------------------------

## Memory Provider

Provides:

-   project memory;
-   checkpoints;
-   decisions.

Memory does not determine workflow completion.

------------------------------------------------------------------------

# 5. Situation View Model

OSO creates a derived view.

``` typescript
interface SituationView {

  projectName: string;


  projectMode:

    | "greenfield"

    | "brownfield";


  features: FeatureSituation[];


  recommendations: Action[];

}


interface FeatureSituation {

  name: string;


  sourceStates: Record<string, unknown>;


  derivedStatus: string;


  artifacts: Artifact[];

}
```

------------------------------------------------------------------------

# 6. Situation View Generation

``` mermaid
flowchart LR

Sources["External States"]

Normalize["State Normalization"]

Aggregate["State Aggregation"]

Derive["Situation Derivation"]

View["Situation View"]


Sources --> Normalize

Normalize --> Aggregate

Aggregate --> Derive

Derive --> View
```

------------------------------------------------------------------------

# 7. Status Commands

## /oso:status

Purpose:

Show current active workflow.

Example:

    Current Mission:

    Payment System


    Project Mode:

    Brownfield


    Current Stage:

    Implementation


    OpenSpec:

    Design completed


    Superpowers:

    Task 5/12 completed


    OmO:

    Waiting for execution


    Next:

    /oso:build payment-system

------------------------------------------------------------------------

## /oso:map

Purpose:

Show complete project situation.

Example:

``` mermaid
flowchart TB

Project["Payment System"]

FeatureA["Payment Idempotency"]

Explore["Explore ✓"]

Spec["Specification ✓"]

Design["Design ✓"]

Plan["Plan ✓"]

Build["Implementation Running"]

Verify["Verification Pending"]


Project --> FeatureA

FeatureA --> Explore

FeatureA --> Spec

FeatureA --> Design

FeatureA --> Plan

FeatureA --> Build

FeatureA --> Verify
```

------------------------------------------------------------------------

# 8. Situation Derivation Rules

OSO derives status from evidence.

Example:

Input:

    OpenSpec:
    design completed

    Superpowers:
    tests passed

    OmO:
    implementation finished

Derived:

    Ready for review

------------------------------------------------------------------------

# 9. Conflict Handling

When sources disagree:

Priority:

``` text
Verification Evidence

>

Execution Result

>

Capability State

>

Memory
```

Example:

Memory:

    Feature completed

Verification:

    Failed

OSO shows:

    Verification failed

------------------------------------------------------------------------

# 10. Resume Integration

The Situation View enables:

    /oso:resume

Flow:

``` mermaid
sequenceDiagram

participant User

participant OSO

participant Aggregator

participant Providers


User->>OSO:
/oso:resume


OSO->>Aggregator:
Collect current situation


Aggregator->>Providers:
Query states


Providers-->>Aggregator:
Return states


Aggregator-->>OSO:
Situation View


OSO-->>User:
Current status and next actions
```

------------------------------------------------------------------------

# 11. Design Rules

## Rule 1

Never duplicate external truth.

------------------------------------------------------------------------

## Rule 2

Always preserve source attribution.

Example:

    Status:
    Implementation Running

    Source:
    OmO execution state

------------------------------------------------------------------------

## Rule 3

Derived status must be explainable.

User should know:

Why OSO reached this conclusion.

------------------------------------------------------------------------

# 12. Part 22 Summary

State Aggregator creates the OSO project map.

It solves the real user problem:

> After leaving a project and returning later, immediately understand
> where the project is and what should happen next.

Core principle:

> OSO does not remember everything. OSO reconstructs the current
> situation from reliable sources.

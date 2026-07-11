# OSO v0.3 Engineering Design Document

# Part 27：Testing Strategy & Validation Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the testing strategy for OSO implementation.

The goal:

-   verify architecture correctness;
-   ensure non-invasive behavior;
-   validate capability coordination;
-   verify workflow reliability;
-   ensure compatibility with evolving AI tools.

------------------------------------------------------------------------

# 2. Testing Principles

OSO testing follows:

1.  Test OSO coordination logic.
2.  Test adapter contracts.
3.  Test workflow behavior.
4.  Test user-facing recovery.
5.  Test plugin independence.

OSO does not test external tools internally.

------------------------------------------------------------------------

# 3. Testing Architecture

``` mermaid
flowchart TB

Unit["Unit Tests"]

Contract["Adapter Contract Tests"]

Workflow["Workflow Tests"]

Integration["Integration Tests"]

Scenario["End-to-End Scenarios"]


Unit --> Contract

Contract --> Workflow

Workflow --> Integration

Integration --> Scenario
```

------------------------------------------------------------------------

# 4. Unit Testing

## Scope

Test OSO internal modules.

Modules:

-   Command Parser;
-   Workflow Engine;
-   Capability Router;
-   State Aggregator;
-   Handoff Manager.

------------------------------------------------------------------------

Example:

Capability Router:

Input:

``` json
{
 "projectMode":

 "brownfield",

 "stage":

 "design"
}
```

Expected:

``` json
{
 "required":

 [
  "code.impact",
  "specification.design"
 ]
}
```

------------------------------------------------------------------------

# 5. Adapter Contract Testing

Purpose:

Ensure providers satisfy OSO capability contracts.

``` mermaid
flowchart LR

OSO["OSO Contract"]

Adapter["Adapter"]

Provider["Provider"]


OSO --> Adapter

Adapter --> Provider

Provider --> Adapter

Adapter --> OSO
```

------------------------------------------------------------------------

Tests:

-   capability availability;
-   input transformation;
-   output normalization;
-   error handling.

------------------------------------------------------------------------

# 6. Workflow Testing

Test:

-   stage transitions;
-   confirmation boundaries;
-   repair loops;
-   persistence.

Example:

``` mermaid
stateDiagram-v2

Created --> Design

Design --> WaitingConfirmation

WaitingConfirmation --> Implementation

Implementation --> Testing

Testing --> Repair

Repair --> Implementation

Testing --> Completed
```

------------------------------------------------------------------------

# 7. Greenfield Scenario Testing

Example:

New project.

Expected:

``` mermaid
flowchart LR

Idea["Idea"]

Explore["Explore"]

Spec["Specification"]

Design["Design"]

Build["Build"]

Verify["Verify"]


Idea --> Explore

Explore --> Spec

Spec --> Design

Design --> Build

Build --> Verify
```

Validation:

-   OpenSpec selected correctly;
-   Superpowers workflow connected;
-   OmO execution available.

------------------------------------------------------------------------

# 8. Brownfield Scenario Testing

Example:

Existing enterprise project.

Expected:

``` mermaid
flowchart LR

Change["Change Request"]

Understand["System Understanding"]

Impact["Impact Analysis"]

Design["Design"]

Build["Implementation"]

Regression["Regression Test"]


Change --> Understand

Understand --> Impact

Impact --> Design

Design --> Build

Build --> Regression
```

Validation:

-   CodeGraph activated;
-   Graphify queried;
-   Memory context loaded.

------------------------------------------------------------------------

# 9. Failure Recovery Testing

Purpose:

Verify closed feedback loop.

Scenario:

1.  Implementation fails.
2.  Test reports failure.
3.  Diagnosis starts.
4.  Repair starts.
5.  Verification passes.

``` mermaid
flowchart LR

Implement["Implement"]

Test["Test"]

Failure["Failure"]

Repair["Repair"]

Verify["Verify"]


Implement --> Test

Test --> Failure

Failure --> Repair

Repair --> Implement

Test --> Verify
```

------------------------------------------------------------------------

# 10. Resume Testing

Scenario:

Developer stops after design.

Later:

    /oso:resume

Expected:

OSO restores:

-   project mode;
-   current workflow;
-   artifacts;
-   next action.

------------------------------------------------------------------------

# 11. Plugin Upgrade Compatibility Testing

Purpose:

Ensure OSO survives provider changes.

Scenario:

``` mermaid
flowchart LR

ProviderV1["Provider v1"]

ProviderV2["Provider v2"]

Adapter["Adapter"]

OSO["OSO Core"]


ProviderV1 --> Adapter

ProviderV2 --> Adapter

Adapter --> OSO
```

Validation:

Only adapter changes.

OSO core unchanged.

------------------------------------------------------------------------

# 12. Non-Invasive Verification

Test:

Remove OSO.

Expected:

Existing tools continue working.

``` mermaid
flowchart LR

WithOSO["OpenCode + OSO + Plugins"]

Remove["Remove OSO"]

WithoutOSO["OpenCode + Plugins"]


WithOSO --> Remove

Remove --> WithoutOSO
```

------------------------------------------------------------------------

# 13. End-to-End Validation

Complete scenario:

``` mermaid
sequenceDiagram

participant User

participant OSO

participant OpenSpec

participant Superpowers

participant OmO


User->>OSO:
/oso:mission feature


OSO->>OpenSpec:
Create specification


OSO->>Superpowers:
Create engineering flow


OSO->>OmO:
Execute implementation


OmO-->>OSO:
Evidence


OSO->>Superpowers:
Verify


OSO-->>User:
Next action
```

------------------------------------------------------------------------

# 14. Quality Gates

Before release:

## Architecture Gate

-   boundaries verified.

## Capability Gate

-   routing correct.

## Workflow Gate

-   transitions correct.

## Integration Gate

-   providers connected.

## User Experience Gate

-   status and next action clear.

------------------------------------------------------------------------

# Part 27 Summary

Testing ensures OSO remains:

-   lightweight;
-   reliable;
-   non-invasive;
-   compatible.

Core principle:

> Test the coordination layer, not the capabilities it coordinates.

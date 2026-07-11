# OSO v0.3 Engineering Design Document

# Part 20：Workflow Engine & State Machine Implementation Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the implementation design of the OSO Workflow
Engine.

The Workflow Engine is responsible for:

-   loading workflow definitions;
-   creating stage execution plans;
-   controlling stage transitions;
-   enforcing confirmation boundaries;
-   supporting automatic feedback loops.

The Workflow Engine does not execute external capabilities.

------------------------------------------------------------------------

# 2. Workflow Engine Architecture

``` mermaid
flowchart TB

Definition["Workflow Definition"]

Loader["Workflow Loader"]

Engine["Workflow Engine"]

State["Workflow State"]

Transition["Transition Engine"]

Runtime["Runtime Core"]


Definition --> Loader

Loader --> Engine

Engine --> State

Engine --> Transition

Transition --> Runtime
```

------------------------------------------------------------------------

# 3. Workflow Definition Model

Workflow is defined by YAML.

Example:

``` yaml
name:

  mission-brownfield


project_mode:

  brownfield


profile:

  mission


stages:

  - id:

      understand


    capabilities:

      - system.understanding


  - id:

      design


    capabilities:

      - specification.design


  - id:

      implement


    capabilities:

      - execution


  - id:

      verify


    capabilities:

      - engineering.verification
```

------------------------------------------------------------------------

# 4. Stage Definition

Each stage contains:

``` typescript
interface WorkflowStage {

  id: string;


  name: string;


  capabilities: string[];


  inputs: string[];


  outputs: string[];


  requiresConfirmation: boolean;


  completionCriteria: string[];

}
```

------------------------------------------------------------------------

# 5. Workflow State Model

Workflow state tracks orchestration progress.

``` typescript
interface WorkflowState {

  workflowId: string;


  currentStage: string;


  status:

    | "created"

    | "running"

    | "waiting_confirmation"

    | "completed";


  completedStages: string[];


  pendingActions: Action[];

}
```

------------------------------------------------------------------------

# 6. Transition Engine

The Transition Engine decides:

-   can the workflow move forward;
-   should it wait for confirmation;
-   should it enter repair.

``` mermaid
flowchart TB

Current["Current Stage"]

Result["Stage Result"]

Rule["Transition Rules"]

Decision["Transition Decision"]

Next["Next Stage"]


Current --> Result

Result --> Rule

Rule --> Decision

Decision --> Next
```

------------------------------------------------------------------------

# 7. Transition Types

## Automatic Transition

Used inside execution loops.

Example:

``` text
Implementation

↓

Test

↓

Repair

↓

Implementation
```

------------------------------------------------------------------------

## Confirmed Transition

Used between major stages.

Example:

``` text
Design Completed

↓

Recommend Plan

↓

User Confirmation

↓

Plan Stage
```

------------------------------------------------------------------------

# 8. Workflow Profiles

## Quick Workflow

Purpose:

Small isolated changes.

``` mermaid
flowchart LR

Request["Request"]

Execute["Execute"]

Verify["Verify"]

Done["Done"]


Request --> Execute

Execute --> Verify

Verify --> Done
```

------------------------------------------------------------------------

## Standard Workflow

Purpose:

Normal features.

``` mermaid
flowchart LR

Explore["Explore"]

Design["Design"]

Build["Build"]

Verify["Verify"]


Explore --> Design

Design --> Build

Build --> Verify
```

------------------------------------------------------------------------

## Mission Workflow

Purpose:

Complex development.

``` mermaid
flowchart LR

Explore["Explore"]

Spec["Specification"]

Design["Design"]

Plan["Plan"]

Build["Build"]

Verify["Verify"]


Explore --> Spec

Spec --> Design

Design --> Plan

Plan --> Build

Build --> Verify
```

------------------------------------------------------------------------

# 9. Greenfield Workflow

For new projects.

``` mermaid
flowchart LR

Idea["Idea"]

Explore["Explore"]

Spec["Specification"]

Design["Design"]

Implement["Implementation"]

Verify["Verification"]


Idea --> Explore

Explore --> Spec

Spec --> Design

Design --> Implement

Implement --> Verify
```

------------------------------------------------------------------------

# 10. Brownfield Workflow

For existing systems.

The additional understanding stage is mandatory.

``` mermaid
flowchart LR

Change["Change Request"]

Understand["Understand Existing System"]

Impact["Impact Analysis"]

Design["Change Design"]

Implement["Implementation"]

Regression["Regression Verification"]


Change --> Understand

Understand --> Impact

Impact --> Design

Design --> Implement

Implement --> Regression
```

------------------------------------------------------------------------

# 11. Completion Criteria

A stage cannot complete only because a provider returns success.

Required:

``` mermaid
flowchart LR

Artifact["Artifact"]

Evidence["Evidence"]

Verification["Verification"]

Complete["Stage Complete"]


Artifact --> Evidence

Evidence --> Verification

Verification --> Complete
```

------------------------------------------------------------------------

# 12. Repair Loop

Failure returns to execution.

``` mermaid
stateDiagram-v2

[*] --> Execute

Execute --> Test

Test --> Passed

Test --> Failed

Failed --> Diagnose

Diagnose --> Repair

Repair --> Execute

Passed --> NextStage
```

------------------------------------------------------------------------

# 13. Persistence

Workflow state is stored:

    .oso/state/workflows/

Example:

``` json
{
  "workflow":

  "payment-system",


  "currentStage":

  "implementation",


  "status":

  "running"

}
```

------------------------------------------------------------------------

# 14. Design Rules

## Rule 1

Workflow Engine controls transitions, not capability execution.

------------------------------------------------------------------------

## Rule 2

Workflow definitions describe intent, not plugin commands.

------------------------------------------------------------------------

## Rule 3

All transitions must be observable.

------------------------------------------------------------------------

## Rule 4

Long-running work must be resumable.

------------------------------------------------------------------------

# Part 20 Summary

The Workflow Engine is the execution coordinator of OSO.

It provides:

-   workflow loading;
-   stage management;
-   transition control;
-   confirmation boundaries;
-   repair loops;
-   persistence.

Core principle:

> OSO controls the route, while capability providers perform the
> mission.

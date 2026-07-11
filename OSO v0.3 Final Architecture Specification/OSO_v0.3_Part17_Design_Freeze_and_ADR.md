# OSO v0.3 Final Architecture Specification

# Part 17：Design Freeze & Architecture Decision Record

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This document freezes the major architecture decisions of OSO v0.3.

The purpose:

-   record why decisions were made;
-   prevent accidental architectural drift;
-   define what is fixed in v0.3;
-   define what can evolve in future versions.

------------------------------------------------------------------------

# 2. Architecture Freeze Status

OSO v0.3 design status:

``` mermaid
stateDiagram-v2

[*] --> DesignPhase

DesignPhase --> Review

Review --> Frozen

Frozen --> Implementation
```

Current state:

    Architecture Frozen
    Implementation Ready

------------------------------------------------------------------------

# 3. Core Architecture Decisions (ADR)

------------------------------------------------------------------------

# ADR-001：OSO is an Orchestration Layer

## Decision

OSO is not an AI coding framework.

OSO is an orchestration overlay.

## Reason

Existing tools already provide strong capabilities:

-   OpenSpec;
-   Superpowers;
-   OmO.

Rebuilding these capabilities would increase coupling.

## Consequence

OSO focuses on:

-   coordination;
-   routing;
-   handoff;
-   visibility.

------------------------------------------------------------------------

# ADR-002：Non-Invasive Integration

## Decision

OSO must not modify external plugins.

Integration uses adapters.

``` mermaid
flowchart LR

OSO["OSO Core"]

Adapter["Adapter"]

Plugin["External Capability"]


OSO --> Adapter

Adapter --> Plugin
```

## Reason

AI tooling evolves rapidly.

Direct coupling would make OSO fragile.

------------------------------------------------------------------------

# ADR-003：Capability-Based Design

## Decision

OSO manages capabilities, not plugin commands.

Example:

Correct:

``` yaml
capability:

  specification.design
```

Incorrect:

``` yaml
plugin:

  openspec.some_internal_command
```

## Reason

Capability abstraction survives provider changes.

------------------------------------------------------------------------

# ADR-004：External Systems Own Truth

## Decision

OSO does not create project truth.

Truth belongs to:

``` mermaid
flowchart TB

OpenSpec["Specification Truth"]

Superpowers["Engineering Truth"]

OmO["Execution Truth"]

CodeGraph["Code Truth"]

Memory["Context Truth"]


OSO["Situation View"]


OpenSpec --> OSO
Superpowers --> OSO
OmO --> OSO
CodeGraph --> OSO
Memory --> OSO
```

## Consequence

OSO can be removed without damaging project state.

------------------------------------------------------------------------

# ADR-005：No Model Routing Ownership

## Decision

OSO does not manage model selection.

## Reason

OmO already owns:

-   agents;
-   models;
-   fallback;
-   execution strategy.

## Boundary

OSO:

    Need execution capability

OmO:

    Select agent and model

------------------------------------------------------------------------

# ADR-006：Workflow Profiles Instead of Workflow Explosion

## Decision

OSO maintains three workflow profiles:

-   Quick;
-   Standard;
-   Mission.

## Reason

Too many predefined workflows create complexity.

## Extension

Future versions may add profiles without changing core architecture.

------------------------------------------------------------------------

# ADR-007：Project Mode Awareness

## Decision

OSO supports:

-   Greenfield;
-   Brownfield.

``` mermaid
flowchart TB

Project["Project"]

Mode["Project Mode"]

Greenfield["Greenfield"]

Brownfield["Brownfield"]


Project --> Mode

Mode --> Greenfield

Mode --> Brownfield
```

## Reason

Real-world software development is mostly Brownfield.

------------------------------------------------------------------------

# ADR-008：Situation View Instead of Project Database

## Decision

OSO creates a situation view.

It does not become:

-   Jira;
-   Linear;
-   project management database.

## Reason

Avoid creating another source of truth.

------------------------------------------------------------------------

# ADR-009：User Controls Workflow Boundaries

## Decision

Automatic execution is allowed inside stages.

Stage transitions require confirmation.

``` mermaid
flowchart LR

Stage["Stage Complete"]

Recommend["Next Action"]

Confirm["User"]

Next["Next Stage"]


Stage --> Recommend

Recommend --> Confirm

Confirm --> Next
```

------------------------------------------------------------------------

# ADR-010：Feedback Loop is Mandatory

## Decision

Implementation is never complete by declaration.

Required:

``` mermaid
flowchart LR

Implement["Implement"]

Test["Test"]

Repair["Repair"]

Verify["Verify"]


Implement --> Test

Test --> Repair

Repair --> Implement

Test --> Verify
```

------------------------------------------------------------------------

# 4. Rejected Design Decisions

------------------------------------------------------------------------

# Rejected-001：Full Plugin Fusion

Rejected:

Merge OpenSpec + Superpowers + OmO into a new framework.

Reason:

-   high coupling;
-   upgrade difficulty;
-   loses plugin independence.

------------------------------------------------------------------------

# Rejected-002：OSO Owns Agent Execution

Rejected:

OSO managing agents and models.

Reason:

OmO already solves this problem.

------------------------------------------------------------------------

# Rejected-003：OSO Owns Project Truth

Rejected:

Create independent project database.

Reason:

Creates synchronization conflicts.

------------------------------------------------------------------------

# Rejected-004：Force Full Workflow for Every Task

Rejected.

Reason:

Simple changes need lightweight paths.

------------------------------------------------------------------------

# 5. Frozen Principles

The following principles cannot change in v0.3:

``` mermaid
flowchart TB

P1["Non-Invasive"]

P2["Capability Based"]

P3["External Truth Ownership"]

P4["User Controlled Transition"]

P5["Closed Feedback Loop"]


OSO["OSO v0.3"]


OSO --> P1
OSO --> P2
OSO --> P3
OSO --> P4
OSO --> P5
```

------------------------------------------------------------------------

# 6. Future Extension Areas

Allowed in future versions:

## More Capability Providers

Example:

-   new Agent Runtime;
-   new Knowledge System.

## More Workflow Profiles

Example:

-   security review;
-   migration workflow.

## Better Intelligence

Example:

-   smarter project detection;
-   improved recommendations.

------------------------------------------------------------------------

# 7. Final Architecture Statement

OSO v0.3 is frozen with one fundamental idea:

> OSO should remain the smallest layer that creates the largest
> coordination value.

It does not make existing tools obsolete.

It makes existing tools work together.

------------------------------------------------------------------------

# Part 17 Summary

Architecture decisions are frozen.

OSO v0.3 is ready for implementation.

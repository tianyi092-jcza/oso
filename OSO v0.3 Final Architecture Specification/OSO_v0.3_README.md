# OSO v0.3

# OpenCode Superpowers OmO Orchestration Layer

## AI Development Orchestration Overlay

Version: v0.3 Final

------------------------------------------------------------------------

# 1. What is OSO?

OSO is a non-invasive AI development orchestration layer.

Its purpose:

> Make multiple specialized AI development tools work together as one
> coordinated team.

OSO does not replace:

-   OpenSpec;
-   Superpowers;
-   OmO;
-   CodeGraph;
-   Graphify;
-   opencode-agent-memory.

Instead, OSO coordinates their strengths.

------------------------------------------------------------------------

# 2. The Problem

Modern AI coding tools are becoming increasingly powerful.

Each tool solves a different problem:

  Tool          Strength
  ------------- -----------------------------------------
  OpenSpec      Specification-driven development
  Superpowers   Engineering discipline and verification
  OmO           Multi-agent execution
  CodeGraph     Code intelligence
  Graphify      Historical knowledge
  Memory        Context preservation

However, using multiple tools together creates problems:

-   overlapping workflows;
-   conflicting control;
-   duplicated responsibilities;
-   lost context between stages;
-   unclear next actions.

------------------------------------------------------------------------

# 3. OSO Philosophy

## Commander, Not Soldier

OSO acts as the commander.

It does not write code.

It does not replace specialists.

``` mermaid
flowchart TB

User["Developer"]

OSO["OSO<br/>Commander"]

OpenSpec["OpenSpec<br/>Specification"]

Superpowers["Superpowers<br/>Engineering"]

OmO["OmO<br/>Execution"]


User --> OSO

OSO --> OpenSpec

OSO --> Superpowers

OSO --> OmO
```

------------------------------------------------------------------------

# 4. Core Principles

## 4.1 Non-Invasive

OSO does not modify existing tools.

It works through adapters.

``` mermaid
flowchart LR

OSO["OSO"]

Adapter["Adapter"]

Plugin["Capability Provider"]


OSO --> Adapter

Adapter --> Plugin
```

------------------------------------------------------------------------

## 4.2 Explicit Activation

OSO only activates through:

    /oso:*

Without OSO commands:

-   OpenSpec works normally;
-   Superpowers works normally;
-   OmO works normally.

------------------------------------------------------------------------

## 4.3 Capability-Based

OSO manages capabilities, not plugin internals.

Example:

    Need:

    specification.design

    Provider:

    OpenSpec Adapter

------------------------------------------------------------------------

## 4.4 No Truth Creation

OSO does not create project facts.

Facts come from:

-   OpenSpec;
-   Superpowers;
-   OmO;
-   CodeGraph;
-   Graphify;
-   Memory.

OSO creates a unified view.

------------------------------------------------------------------------

# 5. Architecture

``` mermaid
flowchart TB

Control["OSO Control Plane"]

Capability["Capability Plane"]

Adapter["Adapter Plane"]

Providers["Existing AI Tools"]


Control --> Capability

Capability --> Adapter

Adapter --> Providers
```

------------------------------------------------------------------------

# 6. Capability Model

OSO coordinates six capability categories.

``` mermaid
flowchart TB

Task["Development Task"]

Specification["Specification"]

Engineering["Engineering"]

Execution["Execution"]

CodeIntel["Code Intelligence"]

History["Historical Intelligence"]

Context["Context"]


Task --> Specification

Task --> Engineering

Task --> Execution

Task --> CodeIntel

Task --> History

Task --> Context
```

------------------------------------------------------------------------

# 7. Workflow Profiles

OSO supports three workflow levels.

## Quick

For:

-   small fixes;
-   UI changes;
-   configuration changes.

Flow:

    Execute → Verify

------------------------------------------------------------------------

## Standard

For:

-   normal features.

Flow:

    Explore
     ↓
    Design
     ↓
    Implement
     ↓
    Verify

------------------------------------------------------------------------

## Mission

For:

-   architecture changes;
-   complex features;
-   multi-module development.

Flow:

    Explore
     ↓
    Specification
     ↓
    Design
     ↓
    Plan
     ↓
    Execute
     ↓
    Verify

------------------------------------------------------------------------

# 8. User Commands

Main commands:

  Command        Purpose
  -------------- -----------------------
  /oso:start     Start workflow
  /oso:mission   Complex workflow
  /oso:quick     Small workflow
  /oso:status    Current status
  /oso:map       Project situation map
  /oso:next      Recommended actions
  /oso:resume    Restore context

------------------------------------------------------------------------

# 9. Project Situation View

OSO provides a development map.

Example:

    Project: AI Meeting System


    Feature:
    Realtime Translation


    ✓ Brainstorm

    ✓ Specification

    ✓ Design

    ✓ Plan

    ▶ Implementation

    □ Verification


    Next:

    /oso:verify realtime-translation

------------------------------------------------------------------------

# 10. Closed Feedback Loop

OSO preserves engineering feedback loops.

``` mermaid
flowchart LR

Implement["Implement"]

Test["Test"]

Analyze["Analyze"]

Repair["Repair"]


Implement --> Test

Test --> Analyze

Analyze --> Repair

Repair --> Implement

Analyze --> Complete["Verified"]
```

------------------------------------------------------------------------

# 11. Information Flow

OSO connects stages through contracts.

``` mermaid
flowchart LR

Intent["Intent"]

Constraint["Constraint"]

Task["Task"]

Execution["Execution"]

Evidence["Evidence"]


Intent --> Execution

Constraint --> Execution

Task --> Execution

Execution --> Evidence
```

------------------------------------------------------------------------

# 12. Why OSO?

Without OSO:

    OpenSpec
    +
    Superpowers
    +
    OmO

    = powerful but disconnected tools

With OSO:

    OpenSpec
    +
    Superpowers
    +
    OmO

    +

    OSO Coordination

    =

    One coordinated AI development team

------------------------------------------------------------------------

# 13. Final Statement

OSO follows one principle:

> Let every tool do what it does best. Let OSO make sure they work
> together.

OSO is not another AI developer.

OSO is the coordination layer that allows AI developers to work
together.

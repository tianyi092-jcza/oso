# OSO v0.3 Final Architecture Specification

# Part 10：Final Architecture Consolidation

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter consolidates the complete OSO v0.3 architecture.

The purpose:

-   unify terminology;
-   confirm final boundaries;
-   remove duplicated concepts;
-   define the complete system model.

OSO is defined as:

> A non-invasive AI development orchestration overlay that coordinates
> existing AI capabilities without replacing them.

------------------------------------------------------------------------

# 2. Final System Definition

## OSO Full Name

    OSO

    OpenCode Superpowers OmO Orchestration Layer

------------------------------------------------------------------------

# 3. Core Position

OSO sits above existing capabilities.

``` mermaid
flowchart TB

User["Developer"]

OSO["OSO<br/>Orchestration Layer"]

OpenSpec["OpenSpec<br/>Specification"]

Superpowers["Superpowers<br/>Engineering"]

OmO["OmO<br/>Execution"]

CodeGraph["CodeGraph<br/>Code Intelligence"]

Graphify["Graphify<br/>Historical Intelligence"]

Memory["opencode-agent-memory<br/>Context"]


User --> OSO

OSO --> OpenSpec
OSO --> Superpowers
OSO --> OmO
OSO --> CodeGraph
OSO --> Graphify
OSO --> Memory
```

------------------------------------------------------------------------

# 4. Final Design Principles

## Principle 1

## OSO is Non-Invasive

OSO does not:

-   fork plugins;
-   modify plugin internals;
-   replace existing workflows.

------------------------------------------------------------------------

## Principle 2

## OSO Controls Coordination, Not Execution

Responsibilities:

  System        Responsibility
  ------------- ------------------------
  OSO           Coordination
  OpenSpec      Specification
  Superpowers   Engineering discipline
  OmO           Execution
  CodeGraph     Code analysis
  Graphify      Historical knowledge
  Memory        Context

------------------------------------------------------------------------

## Principle 3

## OSO Does Not Create Truth

Source truth:

``` mermaid
flowchart TB

OpenSpec["OpenSpec Facts"]

Superpowers["Superpowers Facts"]

OmO["OmO Facts"]

CodeGraph["CodeGraph Facts"]

Graphify["Graphify Facts"]

Memory["Memory Facts"]

OSO["OSO Situation View"]


OpenSpec --> OSO
Superpowers --> OSO
OmO --> OSO
CodeGraph --> OSO
Graphify --> OSO
Memory --> OSO
```

------------------------------------------------------------------------

# 5. Final Architecture Model

OSO contains three layers.

``` mermaid
flowchart TB

subgraph Control["OSO Control Plane"]

Workflow["Workflow Selector"]

Router["Capability Router"]

Handoff["Handoff Manager"]

View["Situation View"]

Next["Next Action Engine"]

end


subgraph Capability["Capability Plane"]

Specification["Specification"]

Engineering["Engineering"]

Execution["Execution"]

Intelligence["Intelligence"]

Context["Context"]

end


subgraph Adapter["Adapter Plane"]

Adapters["Provider Adapters"]

end


Control --> Capability

Capability --> Adapter
```

------------------------------------------------------------------------

# 6. Capability Model

``` mermaid
flowchart LR

Task["Development Task"]

Specification["Specification Capability"]

Engineering["Engineering Capability"]

Execution["Execution Capability"]

Intelligence["Intelligence Capability"]

Context["Context Capability"]


Task --> Specification

Task --> Engineering

Task --> Execution

Task --> Intelligence

Task --> Context
```

------------------------------------------------------------------------

# 7. Workflow Model

OSO supports three workflow profiles.

``` mermaid
flowchart TB

Request["Request"]

Assessment["Complexity Assessment"]

Quick["Quick"]

Standard["Standard"]

Mission["Mission"]


Request --> Assessment

Assessment --> Quick

Assessment --> Standard

Assessment --> Mission
```

------------------------------------------------------------------------

# 8. Complete Lifecycle

``` mermaid
flowchart LR

Intent["User Intent"]

Explore["Explore"]

Spec["Specification"]

Design["Design"]

Plan["Plan"]

Execute["Execute"]

Verify["Verify"]

Evidence["Evidence"]

Situation["Situation Update"]

Next["Next Action"]

Confirm["User Confirm"]


Intent --> Explore

Explore --> Spec

Spec --> Design

Design --> Plan

Plan --> Execute

Execute --> Verify

Verify --> Evidence

Evidence --> Situation

Situation --> Next

Next --> Confirm

Confirm --> Execute
```

------------------------------------------------------------------------

# 9. State Model

OSO maintains:

    Situation View

not:

    Project Truth Database

The view is generated from:

``` mermaid
flowchart TB

Sources["Capability States"]

Aggregator["OSO Aggregator"]

View["Project Situation View"]


Sources --> Aggregator

Aggregator --> View
```

------------------------------------------------------------------------

# 10. User Interaction Model

Main commands:

  Command        Purpose
  -------------- ------------------
  /oso:start     Start workflow
  /oso:mission   Complex workflow
  /oso:quick     Simple workflow
  /oso:status    Current state
  /oso:map       Project map
  /oso:next      Next actions
  /oso:resume    Restore context

------------------------------------------------------------------------

# 11. Closed Loop Model

The fundamental execution loop:

``` mermaid
stateDiagram-v2

[*] --> Implementing

Implementing --> Testing

Testing --> Failed

Failed --> Repair

Repair --> Implementing

Testing --> Passed

Passed --> Reviewing

Reviewing --> Completed

Completed --> [*]
```

------------------------------------------------------------------------

# 12. Information Flow Model

OSO creates structured handoff.

``` mermaid
flowchart LR

Artifact["Artifact"]

Contract["Contract"]

Execution["Execution"]

Evidence["Evidence"]

Update["Situation Update"]


Artifact --> Contract

Contract --> Execution

Execution --> Evidence

Evidence --> Update
```

------------------------------------------------------------------------

# 13. Final Architecture Statement

OSO is not:

-   another AI coding framework;
-   another agent system;
-   another project manager.

OSO is:

> A coordination layer that allows specialized AI development tools to
> operate as a coherent team.

------------------------------------------------------------------------

# 14. Final Principle

The final OSO principle:

> Let every tool do what it does best. Let OSO make sure they work
> together.

------------------------------------------------------------------------

# Part 10 Summary

OSO v0.3 establishes:

-   clear ownership boundaries;
-   non-invasive integration;
-   capability-based routing;
-   project situation visibility;
-   human-controlled transitions;
-   closed feedback loops.

This completes the OSO v0.3 architecture specification.

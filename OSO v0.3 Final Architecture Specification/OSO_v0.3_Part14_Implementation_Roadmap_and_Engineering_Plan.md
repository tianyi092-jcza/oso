# OSO v0.3 Technical Specification

# Part 14：Implementation Roadmap & Engineering Plan

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the engineering implementation strategy for OSO.

The objective:

-   transform architecture into an executable system;
-   maintain non-invasive design;
-   support future plugin evolution;
-   provide a stable orchestration foundation.

------------------------------------------------------------------------

# 2. Implementation Strategy

OSO implementation follows four principles:

## Principle 1

Build the orchestration layer, not replacement tools.

OSO does not rebuild:

-   specification systems;
-   coding agents;
-   testing frameworks.

------------------------------------------------------------------------

## Principle 2

Integrate through adapters.

``` mermaid
flowchart LR

OSO["OSO Core"]

Adapter["Adapter Layer"]

Provider["External Capability Provider"]


OSO --> Adapter

Adapter --> Provider
```

------------------------------------------------------------------------

## Principle 3

Keep source truth external.

OSO stores:

-   coordination state;
-   workflow state;
-   handoff information.

OSO does not store:

-   source code truth;
-   plugin internal state.

------------------------------------------------------------------------

# 3. Implementation Architecture

``` mermaid
flowchart TB

OpenCode["OpenCode Extension"]

OSO["OSO Core"]


Command["Command Interface"]

Workflow["Workflow Runtime"]

Router["Capability Router"]

Aggregator["State Aggregator"]

Handoff["Handoff System"]

View["Situation View"]


Adapters["Adapters"]

Providers["OpenSpec / Superpowers / OmO / Knowledge Tools"]


OpenCode --> OSO

OSO --> Command

OSO --> Workflow

OSO --> Router

OSO --> Aggregator

OSO --> Handoff

OSO --> View

Router --> Adapters

Adapters --> Providers
```

------------------------------------------------------------------------

# 4. Engineering Components

## 4.1 Command System

Responsibilities:

-   parse `/oso:*`;
-   create workflow requests;
-   display results.

Commands:

    /oso:start
    /oso:mission
    /oso:quick
    /oso:status
    /oso:map
    /oso:next
    /oso:resume

------------------------------------------------------------------------

## 4.2 Workflow Runtime

Responsibilities:

-   load workflow definitions;
-   manage state transitions;
-   handle confirmation boundaries.

------------------------------------------------------------------------

## 4.3 Capability Router

Responsibilities:

Input:

``` yaml
task:
  feature development

requirements:
  - design
  - implementation
  - verification
```

Output:

``` yaml
capabilities:

  - specification.design
  - execution
  - engineering.verification
```

------------------------------------------------------------------------

## 4.4 State Aggregator

Responsibilities:

Collect:

-   OpenSpec status;
-   Superpowers status;
-   OmO execution status;
-   Memory context;
-   intelligence information.

Generate:

-   Project Situation View.

------------------------------------------------------------------------

# 5. Development Sequence

## Phase 1：Core Framework

Implement:

-   OSO command layer;
-   configuration loader;
-   workflow parser;
-   runtime state manager.

Output:

Basic OSO runtime.

------------------------------------------------------------------------

## Phase 2：Capability System

Implement:

-   capability model;
-   capability router;
-   adapter framework.

Output:

OSO can discover and route capabilities.

------------------------------------------------------------------------

## Phase 3：Provider Integration

Implement adapters:

``` mermaid
flowchart LR

OSO["OSO"]

OpenSpec["OpenSpec Adapter"]

Superpowers["Superpowers Adapter"]

OmO["OmO Adapter"]

CodeGraph["CodeGraph Adapter"]

Graphify["Graphify Adapter"]

Memory["Memory Adapter"]


OSO --> OpenSpec

OSO --> Superpowers

OSO --> OmO

OSO --> CodeGraph

OSO --> Graphify

OSO --> Memory
```

------------------------------------------------------------------------

## Phase 4：Situation System

Implement:

-   state aggregation;
-   project map;
-   next action engine;
-   resume mechanism.

------------------------------------------------------------------------

## Phase 5：Workflow Optimization

Implement:

-   Quick workflow;
-   Standard workflow;
-   Mission workflow;
-   failure recovery rules.

------------------------------------------------------------------------

# 6. Testing Strategy

OSO requires multiple levels of testing.

------------------------------------------------------------------------

# Unit Testing

Test:

-   schema parsing;
-   capability routing;
-   state transformation.

------------------------------------------------------------------------

# Adapter Testing

Verify:

-   capability translation;
-   version compatibility;
-   error handling.

------------------------------------------------------------------------

# Integration Testing

Verify:

``` mermaid
flowchart LR

Command["OSO Command"]

Workflow["Workflow"]

Capability["Capability"]

Adapter["Adapter"]

Provider["Provider"]

Result["Result"]


Command --> Workflow

Workflow --> Capability

Capability --> Adapter

Adapter --> Provider

Provider --> Result
```

------------------------------------------------------------------------

# Scenario Testing

Required scenarios:

## New Feature

    explore
    → design
    → plan
    → implement
    → verify

## Interrupted Work

    pause
    → resume
    → continue

## Failed Implementation

    implement
    → test fail
    → repair
    → verify

------------------------------------------------------------------------

# 7. Plugin Upgrade Strategy

When external tools change:

Example:

    OpenSpec v1
           ↓
    OpenSpec v2

Only adapter changes.

``` mermaid
flowchart LR

PluginV1["Plugin Version 1"]

PluginV2["Plugin Version 2"]

Adapter["Adapter"]

OSO["OSO Core"]


PluginV1 --> Adapter

PluginV2 --> Adapter

Adapter --> OSO
```

------------------------------------------------------------------------

# 8. Future Extension

OSO can extend without changing core.

Possible extensions:

## New Capability Provider

Example:

    New Agent Runtime

    ↓

    New Adapter

    ↓

    New Capability

------------------------------------------------------------------------

## New Intelligence Provider

Example:

    New Knowledge System

    ↓

    Knowledge Adapter

    ↓

    Intelligence Capability

------------------------------------------------------------------------

# 9. Final Engineering Principle

OSO should remain:

-   smaller than the tools it coordinates;
-   more stable than the tools it connects;
-   independent from implementation details.

Final principle:

> Build the conductor, not another musician.

------------------------------------------------------------------------

# Part 14 Summary

The implementation plan completes OSO v0.3 from architecture to
engineering execution.

OSO becomes:

-   a stable orchestration layer;
-   a capability coordinator;
-   a project situation system;
-   a human-controlled AI development workflow manager.

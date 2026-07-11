# OSO v0.3 Implementation Execution Plan

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This document defines the recommended implementation sequence after OSO
v0.3 architecture design is frozen.

The objective:

-   move from architecture to engineering implementation;
-   preserve non-invasive principles;
-   validate the core orchestration model early.

------------------------------------------------------------------------

# 2. Implementation Philosophy

OSO should be built as:

> A lightweight orchestration kernel, not another AI development
> framework.

The implementation priority is:

1.  Establish coordination capability;
2.  Prove plugin integration;
3.  Build project visibility;
4.  Expand intelligence capabilities.

------------------------------------------------------------------------

# 3. Recommended Development Sequence

## Phase 1：Repository and Core Runtime

Goal:

Create the OSO execution foundation.

Implement:

-   Repository structure;
-   OpenCode extension entry;
-   Command parser;
-   Runtime core;
-   Configuration loader.

Initial commands:

    /oso:start

    /oso:status

Expected result:

OSO can receive commands and maintain runtime state.

------------------------------------------------------------------------

# Phase 2：Workflow Engine

Implement:

-   Workflow YAML loader;
-   Stage model;
-   Transition engine;
-   Confirmation mechanism.

Support:

-   Quick;
-   Standard;
-   Mission.

Expected result:

OSO can manage workflow progression.

------------------------------------------------------------------------

# Phase 3：Capability System

Implement:

-   Capability Registry;
-   Capability Router;
-   Capability Lease.

Core flow:

``` mermaid
flowchart LR

Request["User Request"]

Router["Capability Router"]

Lease["Capability Lease"]

Adapter["Adapter"]

Provider["Provider"]


Request --> Router

Router --> Lease

Lease --> Adapter

Adapter --> Provider
```

Expected result:

OSO can decide required capabilities.

------------------------------------------------------------------------

# Phase 4：Adapter Framework

Implement:

Common adapter interface.

First adapters:

1.  Memory Adapter
2.  OpenSpec Adapter
3.  Superpowers Adapter
4.  OmO Adapter

Reason:

These are the core workflow chain.

Expected result:

OSO can coordinate:

Specification → Engineering → Execution

------------------------------------------------------------------------

# Phase 5：Handoff and Context System

Implement:

-   Intent Contract;
-   Constraint Contract;
-   Task Contract;
-   Execution Contract;
-   Evidence Contract;
-   Context Packet.

Expected result:

Different capabilities can reliably exchange information.

------------------------------------------------------------------------

# Phase 6：Situation View System

Implement:

Commands:

    /oso:map

    /oso:status

    /oso:next

    /oso:resume

Implement:

-   State Aggregator;
-   Situation View;
-   Next Action Engine.

Expected result:

User can understand project status at any time.

------------------------------------------------------------------------

# Phase 7：Brownfield Intelligence

Add:

-   CodeGraph Adapter;
-   Graphify Adapter.

Implement:

-   Project Mode Detection;
-   Existing System Understanding;
-   Impact Analysis.

Expected result:

OSO supports enterprise legacy systems.

------------------------------------------------------------------------

# Phase 8：Testing and Hardening

Complete:

-   Unit tests;
-   Adapter contract tests;
-   Workflow tests;
-   End-to-end scenarios;
-   Security tests.

Validate:

-   Non-invasive behavior;
-   Upgrade compatibility;
-   Recovery capability.

------------------------------------------------------------------------

# 4. First Development Milestone

The first meaningful milestone should be:

## OSO Core Working Prototype

Features:

-   `/oso:start`
-   `/oso:status`
-   Workflow loading
-   Capability Registry
-   Adapter Interface

At this point:

OSO architecture is executable.

------------------------------------------------------------------------

# 5. Second Milestone

## AI Development Coordination Loop

Features:

-   OpenSpec connection;
-   Superpowers connection;
-   OmO connection;
-   Handoff Contract;
-   Evidence feedback.

At this point:

OSO achieves its primary mission:

> Multiple AI tools work as one coordinated team.

------------------------------------------------------------------------

# 6. Third Milestone

## Project Intelligence Layer

Features:

-   `/oso:map`
-   `/oso:resume`
-   Brownfield detection;
-   CodeGraph;
-   Graphify.

At this point:

OSO becomes a long-term development companion.

------------------------------------------------------------------------

# 7. Development Priority Summary

``` mermaid
flowchart TB

Core["Core Runtime"]

Workflow["Workflow Engine"]

Capability["Capability System"]

Adapter["Adapter Framework"]

Handoff["Handoff System"]

Situation["Situation View"]

Intelligence["Project Intelligence"]


Core --> Workflow

Workflow --> Capability

Capability --> Adapter

Adapter --> Handoff

Handoff --> Situation

Situation --> Intelligence
```

------------------------------------------------------------------------

# 8. Final Recommendation

Do not start by integrating all plugins.

Start with the OSO kernel.

The correct order is:

1.  Control;
2.  Workflow;
3.  Capability;
4.  Adapter;
5.  Handoff;
6.  Visibility;
7.  Intelligence.

Because:

> If the command center is not stable, adding more soldiers only
> increases chaos.

------------------------------------------------------------------------

# Final Principle

Build the commander first.

Then connect the specialists.

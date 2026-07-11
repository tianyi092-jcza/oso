# OSO v0.3 Final Architecture Specification

# Part 8：Implementation Architecture

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the implementation architecture of OSO.

The implementation follows the core principles:

-   non-invasive;
-   capability-oriented;
-   adapter-based;
-   no ownership of external plugin state;
-   extensible for future capability providers.

------------------------------------------------------------------------

# 2. Runtime Architecture

``` mermaid
flowchart TB

User["Developer"]

OpenCode["OpenCode Runtime"]

OSO["OSO Extension"]

Command["Command Layer"]

Workflow["Workflow Engine"]

Router["Capability Router"]

Aggregator["State Aggregator"]

Handoff["Handoff Manager"]

View["Situation View"]


User --> OpenCode

OpenCode --> OSO

OSO --> Command

OSO --> Workflow

OSO --> Router

OSO --> Aggregator

OSO --> Handoff

OSO --> View
```

------------------------------------------------------------------------

# 3. OSO Internal Modules

## 3.1 Command Layer

Responsibilities:

-   parse `/oso:*` commands;
-   create workflow requests;
-   display results.

Commands:

``` text
/oso:start
/oso:mission
/oso:quick
/oso:status
/oso:map
/oso:next
/oso:resume
```

------------------------------------------------------------------------

## 3.2 Workflow Engine

Responsibilities:

-   load workflow definitions;
-   manage stage transitions;
-   enforce confirmation boundaries.

It does not execute coding tasks.

------------------------------------------------------------------------

## 3.3 Capability Router

Responsibilities:

-   convert workflow requirements into capability requests;
-   select capability providers through adapters.

Example:

``` yaml
requirement:

  implementation:

capabilities:

  - execution
  - engineering.verification
```

------------------------------------------------------------------------

## 3.4 State Aggregator

Responsibilities:

-   collect states from providers;
-   normalize different formats;
-   generate situation view.

``` mermaid
flowchart LR

OpenSpec["OpenSpec State"]

Superpowers["Superpowers State"]

OmO["OmO State"]

Memory["Memory State"]

Aggregator["OSO State Aggregator"]

View["Situation View"]


OpenSpec --> Aggregator

Superpowers --> Aggregator

OmO --> Aggregator

Memory --> Aggregator

Aggregator --> View
```

------------------------------------------------------------------------

## 3.5 Handoff Manager

Responsibilities:

-   generate stage transition information;
-   package context;
-   recommend next action.

``` mermaid
flowchart LR

Current["Current Stage"]

Result["Result"]

Handoff["Handoff Contract"]

Next["Next Stage"]


Current --> Result

Result --> Handoff

Handoff --> Next
```

------------------------------------------------------------------------

# 4. Project Directory Structure

OSO uses a dedicated directory.

    .oso/

    ├── config.yaml

    ├── workflows/

    │   ├── quick.yaml

    │   ├── standard.yaml

    │   └── mission.yaml

    ├── adapters/

    │   ├── openspec.yaml

    │   ├── superpowers.yaml

    │   ├── omo.yaml

    │   ├── codegraph.yaml

    │   ├── graphify.yaml

    │   └── memory.yaml

    ├── state/

    │   └── situation-view.json

    ├── handoffs/

    ├── snapshots/

    └── logs/

------------------------------------------------------------------------

# 5. Configuration Model

Example:

``` yaml
version: "0.3"


activation:

  mode: explicit


providers:

  openspec:
    enabled: true

  superpowers:
    enabled: true

  omo:
    enabled: true

  codegraph:
    enabled: true

  graphify:
    enabled: true

  memory:
    enabled: true


default_profile:

  standard
```

------------------------------------------------------------------------

# 6. Adapter Architecture

Adapters isolate OSO from plugin changes.

``` mermaid
flowchart LR

Capability["OSO Capability"]

Adapter["Adapter"]

Plugin["External Plugin"]


Capability --> Adapter

Adapter --> Plugin
```

------------------------------------------------------------------------

Example:

``` yaml
capability:

  specification.design


provider:

  openspec


adapter:

  openspec-adapter
```

------------------------------------------------------------------------

# 7. Workflow Definition Schema

Example:

``` yaml
name:

  standard-feature


stages:


  - id:

      explore

    capability:

      - engineering.discovery


  - id:

      design

    capability:

      - specification.design


  - id:

      implementation

    capability:

      - execution


  - id:

      verification

    capability:

      - engineering.verification
```

------------------------------------------------------------------------

# 8. Situation View Schema

OSO does not store source truth.

It stores derived view.

Example:

``` json
{
  "feature":

  "payment-system",

  "sources":

  {
    "openspec":

    "design_completed",


    "superpowers":

    "implementation_running",


    "omo":

    "task_5_completed"

  },


  "derived":

  {
    "status":

    "implementation_in_progress"
  }
}
```

------------------------------------------------------------------------

# 9. Handoff Storage

Example:

    .oso/handoffs/

    design-to-plan.json

    plan-to-build.json

    build-to-verify.json

------------------------------------------------------------------------

Example:

``` json
{
 "from":

 "design",


 "to":

 "plan",


 "input":

 [
   "design.md"
 ],


 "expectedOutput":

 [
   "tasks.md"
 ],


 "confirmationRequired":

 true
}
```

------------------------------------------------------------------------

# 10. Logging Model

OSO records orchestration history.

Not code history.

Example:

``` json
{
 "event":

 "workflow_transition",


 "from":

 "design",


 "to":

 "plan",


 "timestamp":

 "2026-07-12"
}
```

------------------------------------------------------------------------

# 11. Integration Boundary

``` mermaid
flowchart TB

OSO["OSO"]

OpenSpec["OpenSpec"]

Superpowers["Superpowers"]

OmO["OmO"]

CodeGraph["CodeGraph"]

Graphify["Graphify"]

Memory["Memory"]


OSO -.Capability Request.-> OpenSpec

OSO -.Capability Request.-> Superpowers

OSO -.Capability Request.-> OmO

OSO -.Information Query.-> CodeGraph

OSO -.Information Query.-> Graphify

OSO -.Context Query.-> Memory
```

------------------------------------------------------------------------

# 12. Implementation Principles

## Principle 1

Do not fork external plugins.

------------------------------------------------------------------------

## Principle 2

Do not depend on internal implementation details.

------------------------------------------------------------------------

## Principle 3

Prefer adapter changes over OSO core changes.

------------------------------------------------------------------------

## Principle 4

OSO stores orchestration state, not project truth.

------------------------------------------------------------------------

# Part 8 Summary

OSO implementation is based on:

-   OpenCode extension layer;
-   capability abstraction;
-   adapter isolation;
-   state aggregation;
-   workflow orchestration.

The implementation goal:

> Build a lightweight coordination system that survives rapid evolution
> of AI development tools.

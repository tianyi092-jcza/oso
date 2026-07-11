# OSO v0.3 Final Architecture Specification

# Part 2：Overall Architecture

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Architecture Overview

OSO is designed as a non-invasive orchestration overlay above existing
AI development capabilities.

OSO does not replace capability providers.

It coordinates them.

``` mermaid
flowchart TB

User["Developer"]

OSO["OSO<br/>Orchestration Overlay"]

OpenSpec["OpenSpec<br/>Specification Capability"]

Superpowers["Superpowers<br/>Engineering Capability"]

OmO["OmO<br/>Execution Capability"]

CodeGraph["CodeGraph<br/>Code Intelligence"]

Graphify["Graphify<br/>Historical Intelligence"]

Memory["opencode-agent-memory<br/>Context Intelligence"]

OpenCode["OpenCode Runtime"]


User --> OSO

OSO --> OpenSpec
OSO --> Superpowers
OSO --> OmO
OSO --> CodeGraph
OSO --> Graphify
OSO --> Memory

OpenSpec --> OpenCode
Superpowers --> OpenCode
OmO --> OpenCode
CodeGraph --> OpenCode
Graphify --> OpenCode
Memory --> OpenCode
```

------------------------------------------------------------------------

# 2. Three Layer Architecture

OSO consists of three logical layers.

``` mermaid
flowchart TB

subgraph Control["OSO Control Plane"]

Router["Capability Router"]

Workflow["Workflow Selector"]

Handoff["Handoff Manager"]

View["Situation View"]

Next["Next Action Engine"]

end


subgraph Capability["Capability Plane"]

Spec["Specification"]

Engineering["Engineering"]

Execution["Execution"]

Knowledge["Knowledge"]

Context["Context"]

end


subgraph Adapter["Adapter Plane"]

OpenSpecAdapter["OpenSpec Adapter"]

SuperpowersAdapter["Superpowers Adapter"]

OmOAdapter["OmO Adapter"]

CodeGraphAdapter["CodeGraph Adapter"]

GraphifyAdapter["Graphify Adapter"]

MemoryAdapter["Memory Adapter"]

end


Control --> Capability

Capability --> Adapter
```

------------------------------------------------------------------------

# 3. Control Plane

Control Plane is the core of OSO.

It is responsible for:

-   selecting workflow profile;
-   selecting required capabilities;
-   creating handoff information;
-   presenting project status;
-   recommending next actions.

It does not execute coding work.

------------------------------------------------------------------------

## Control Plane Components

  Component            Responsibility
  -------------------- --------------------------------------------
  Workflow Selector    Select Quick / Standard / Mission workflow
  Capability Router    Select required capability categories
  Handoff Manager      Transfer context between stages
  Situation View       Display aggregated project state
  Next Action Engine   Recommend next operation

------------------------------------------------------------------------

# 4. Capability Plane

Capability Plane describes abstract abilities.

OSO does not bind directly to plugins.

``` mermaid
flowchart LR

Requirement["Requirement"]

Specification["Specification Capability"]

Engineering["Engineering Capability"]

Execution["Execution Capability"]

Intelligence["Intelligence Capability"]

Context["Context Capability"]


Requirement --> Specification

Requirement --> Engineering

Requirement --> Execution

Requirement --> Intelligence

Requirement --> Context
```

------------------------------------------------------------------------

# 5. Adapter Plane

Adapters isolate OSO from plugin implementation changes.

``` mermaid
flowchart LR

OSO["OSO"]

Capability["Capability Interface"]

Adapter["Adapter"]

Plugin["External Plugin"]


OSO --> Capability

Capability --> Adapter

Adapter --> Plugin
```

------------------------------------------------------------------------

# 6. Plugin Boundary Rules

## OpenSpec Boundary

OpenSpec owns:

-   requirements;
-   specifications;
-   design artifacts;
-   task definitions.

OSO only consumes and coordinates.

------------------------------------------------------------------------

## Superpowers Boundary

Superpowers owns:

-   engineering workflow;
-   TDD;
-   review;
-   verification.

OSO does not recreate these mechanisms.

------------------------------------------------------------------------

## OmO Boundary

OmO owns:

-   agent orchestration;
-   execution;
-   model routing;
-   parallelism.

OSO does not manage individual agents.

------------------------------------------------------------------------

## Knowledge Boundary

CodeGraph:

Provides code structure intelligence.

Graphify:

Provides historical experience.

Memory:

Provides context.

None of them define execution truth.

------------------------------------------------------------------------

# 7. OSO Information Flow

``` mermaid
sequenceDiagram

participant User

participant OSO

participant OpenSpec

participant Superpowers

participant OmO

participant Knowledge


User->>OSO:
/oso:mission


OSO->>Knowledge:
Load context


OSO->>OpenSpec:
Request specification capability


OpenSpec-->>OSO:
Specification artifacts


OSO->>Superpowers:
Provide engineering context


Superpowers-->>OSO:
Execution discipline


OSO->>OmO:
Request execution capability


OmO-->>OSO:
Execution result


OSO-->>User:
Recommend next action
```

------------------------------------------------------------------------

# 8. Non-Invasive Upgrade Model

Plugin upgrades should only affect adapters.

``` mermaid
flowchart LR

OldPlugin["Plugin v1"]

NewPlugin["Plugin v2"]

Adapter["OSO Adapter"]

OSO["OSO Core"]


OldPlugin --> Adapter

NewPlugin --> Adapter

Adapter --> OSO
```

------------------------------------------------------------------------

# 9. Final Architecture Principle

OSO follows:

> Coordinate capabilities, not implementations.

OSO knows:

-   what capability is needed;
-   when capability is needed;
-   what information must be transferred.

OSO does not know:

-   plugin internal workflow;
-   agent names;
-   model selection;
-   implementation details.

------------------------------------------------------------------------

# Part 2 Summary

OSO is a three-layer orchestration overlay:

``` mermaid
flowchart TB

OSO["OSO"]

Control["Control Plane"]

Capability["Capability Plane"]

Adapter["Adapter Plane"]

Plugins["OpenSpec / Superpowers / OmO / Knowledge Tools"]


OSO --> Control

Control --> Capability

Capability --> Adapter

Adapter --> Plugins
```

The architecture ensures:

-   non-invasive integration;
-   plugin upgrade tolerance;
-   capability-based routing;
-   clear ownership boundaries.

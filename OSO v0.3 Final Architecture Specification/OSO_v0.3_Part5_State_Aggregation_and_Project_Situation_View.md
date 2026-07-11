# OSO v0.3 Final Architecture Specification

# Part 5：State Aggregation & Project Situation View

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

OSO creates a project situation view.

It does not create project truth.

------------------------------------------------------------------------

# 2. Source States

``` mermaid
flowchart TB

OpenSpec["OpenSpec State"]

Superpowers["Superpowers State"]

OmO["OmO State"]

CodeGraph["CodeGraph"]

Graphify["Graphify"]

Memory["Memory"]

Aggregator["OSO Aggregator"]

View["Situation View"]


OpenSpec --> Aggregator
Superpowers --> Aggregator
OmO --> Aggregator
CodeGraph --> Aggregator
Graphify --> Aggregator
Memory --> Aggregator

Aggregator --> View
```

------------------------------------------------------------------------

# 3. Project View Extension

OSO displays:

-   Project Mode;
-   Current Stage;
-   Artifacts;
-   Capability Status;
-   Next Action.

Example:

``` text
Project:
Payment System

Mode:
Brownfield

Detected:
Existing codebase
Existing architecture

Current:
Design

Required:
CodeGraph Impact Analysis
Graphify History Search
```

------------------------------------------------------------------------

# 4. Resume

``` mermaid
sequenceDiagram

User->>OSO:
/oso:resume

OSO->>Memory:
Load context

OSO->>Sources:
Collect states

Sources-->>OSO:
Current information

OSO-->>User:
Situation View
```

------------------------------------------------------------------------

# 5. Project Map

The map reflects real capability states.

It does not replace source systems.

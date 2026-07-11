# OSO v0.3 Final Architecture Specification

# Part 3：Capability Matrix Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

Capability Matrix defines how OSO selects capabilities according to:

-   Project Mode;
-   Task Complexity;
-   Development Objective.

OSO manages capabilities, not plugin internals.

------------------------------------------------------------------------

# 2. Decision Model

``` mermaid
flowchart TB

Request["Development Request"]

ProjectMode["Project Mode<br/>Greenfield / Brownfield"]

Complexity["Task Complexity<br/>Quick / Standard / Mission"]

Decision["Capability Selection"]

Request --> ProjectMode
Request --> Complexity

ProjectMode --> Decision
Complexity --> Decision
```

------------------------------------------------------------------------

# 3. Capability Providers

  Capability                Provider
  ------------------------- -----------------------
  Specification             OpenSpec
  Engineering               Superpowers
  Execution                 OmO
  Code Intelligence         CodeGraph
  Historical Intelligence   Graphify
  Context Intelligence      opencode-agent-memory

------------------------------------------------------------------------

# 4. Greenfield Matrix

  Capability      Priority
  --------------- -------------
  Specification   Required
  Engineering     Required
  Execution       Required
  CodeGraph       Optional
  Graphify        Recommended
  Memory          Recommended

------------------------------------------------------------------------

# 5. Brownfield Matrix

  Capability      Priority
  --------------- -----------
  Specification   Required
  Engineering     Required
  Execution       Required
  CodeGraph       Mandatory
  Graphify        Mandatory
  Memory          Mandatory

Brownfield requires understanding before modification.

``` mermaid
flowchart LR

Request["Change Request"]

Understand["Understand Existing System"]

Impact["CodeGraph Impact Analysis"]

History["Graphify Historical Context"]

Spec["OpenSpec Change"]

Build["Execution"]


Request --> Understand
Understand --> Impact
Impact --> History
History --> Spec
Spec --> Build
```

------------------------------------------------------------------------

# 6. Complexity Profiles

OSO supports:

-   Quick
-   Standard
-   Mission

Project Mode and Complexity jointly determine workflow.

------------------------------------------------------------------------

# 7. Capability Ownership

OpenSpec owns specification.

Superpowers owns engineering discipline.

OmO owns execution.

CodeGraph owns code intelligence.

Graphify owns historical knowledge.

Memory owns context.

------------------------------------------------------------------------

# 8. Capability Lease

Before execution OSO creates capability permissions.

``` yaml
allowed:
  - execution
  - verification

readonly:
  - specification

blocked:
  - workflow_override
```

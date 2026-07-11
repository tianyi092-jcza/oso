# OSO v0.3 Engineering Design Document

# Part 21：Capability Router & Decision Engine Implementation Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the implementation design of the OSO Capability
Router.

The Capability Router is responsible for answering:

> What capability is required for the current situation?

It does not answer:

> How does the provider execute internally?

------------------------------------------------------------------------

# 2. Router Position

``` mermaid
flowchart LR

Request["User Request"]

Workflow["Workflow Stage"]

Router["Capability Router"]

Lease["Capability Lease"]

Adapter["Provider Adapter"]

Provider["Capability Provider"]


Request --> Workflow

Workflow --> Router

Router --> Lease

Lease --> Adapter

Adapter --> Provider
```

------------------------------------------------------------------------

# 3. Decision Inputs

Capability selection is based on multiple dimensions.

``` mermaid
flowchart TB

Request["Task Request"]

ProjectMode["Project Mode"]

Complexity["Complexity"]

Workflow["Workflow Stage"]

Artifacts["Existing Artifacts"]

Router["Capability Router"]


Request --> Router

ProjectMode --> Router

Complexity --> Router

Workflow --> Router

Artifacts --> Router
```

------------------------------------------------------------------------

# 4. Capability Registry

OSO maintains an abstract capability registry.

Example:

``` yaml
capabilities:

  - id:

      specification.design

    owner:

      openspec


  - id:

      engineering.verification

    owner:

      superpowers


  - id:

      execution.team

    owner:

      omo


  - id:

      code.impact

    owner:

      codegraph
```

------------------------------------------------------------------------

# 5. Capability Matching

Example:

Input:

``` yaml
task:

  modify payment module


project_mode:

  brownfield


workflow_stage:

  design
```

Router output:

``` yaml
required_capabilities:

  - system.understanding

  - code.impact

  - specification.design

  - history.search
```

------------------------------------------------------------------------

# 6. Project Mode Rules

## Greenfield

``` yaml
greenfield:

  design:

    required:

      - specification.design

      - engineering.planning


    optional:

      - code.impact

      - history.search
```

------------------------------------------------------------------------

## Brownfield

``` yaml
brownfield:

  design:

    required:

      - system.understanding

      - code.impact

      - history.search

      - specification.design
```

------------------------------------------------------------------------

# 7. Complexity Rules

``` mermaid
flowchart TB

Complexity["Task Complexity"]

Quick["Quick"]

Standard["Standard"]

Mission["Mission"]


Complexity --> Quick

Complexity --> Standard

Complexity --> Mission
```

------------------------------------------------------------------------

# 8. Capability Lease Generation

After routing, OSO generates a lease.

Example:

``` yaml
workflow:

  brownfield-design


allowed:

  - system.understanding

  - code.impact

  - specification.design


readonly:

  - execution


blocked:

  - autonomous_workflow_change
```

------------------------------------------------------------------------

# 9. Conflict Resolution

## Rule 1

One responsibility, one owner.

``` text
Specification:
OpenSpec

Engineering:
Superpowers

Execution:
OmO
```

------------------------------------------------------------------------

## Rule 2

Execution ownership cannot overlap.

Invalid:

``` mermaid
flowchart LR

Task["Implementation"]

OpenSpec["OpenSpec Apply"]

OmO["OmO Execution"]


Task --> OpenSpec

Task --> OmO
```

------------------------------------------------------------------------

Valid:

``` mermaid
flowchart LR

Task["Implementation"]

OmO["Execution"]

Superpowers["Verification"]


Task --> OmO

Task --> Superpowers
```

------------------------------------------------------------------------

# 10. Capability Priority

When multiple providers exist:

Priority:

``` text
Specific capability owner

>

General capability

>

Historical reference
```

Example:

Design decision:

OpenSpec

Graphify suggestion

------------------------------------------------------------------------

# 11. Router Interface

``` typescript
interface CapabilityRouter {

  resolve(
    request: CapabilityRequest
  ): Promise<CapabilityPlan>;

}


interface CapabilityPlan {

  required: string[];

  readonly: string[];

  blocked: string[];

}
```

------------------------------------------------------------------------

# 12. Capability Plan Example

``` json
{
  "stage":

  "brownfield-design",


  "required":

  [

    "code.impact",

    "specification.design"

  ],


  "readonly":

  [

    "execution"

  ],


  "blocked":

  [

    "workflow.override"

  ]
}
```

------------------------------------------------------------------------

# 13. Design Rules

## Rule 1

Router selects capability, not plugin command.

------------------------------------------------------------------------

## Rule 2

Router does not select models.

OmO owns model routing.

------------------------------------------------------------------------

## Rule 3

Router does not execute.

Runtime executes through adapters.

------------------------------------------------------------------------

# Part 21 Summary

Capability Router is the decision center of OSO.

It converts:

-   user intent;
-   project mode;
-   workflow stage;
-   complexity;

into:

-   required capabilities;
-   capability permissions;
-   execution boundaries.

Core principle:

> OSO decides which capability should participate. Capability providers
> decide how to perform their work.

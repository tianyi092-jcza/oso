# OSO v0.3 Technical Specification

# Part 11：Data Schema Specification

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the core data structures used by OSO.

The design principle:

> OSO stores orchestration information, not external capability truth.

Schemas defined:

-   OSO Configuration
-   Workflow Definition
-   Capability Definition
-   Adapter Definition
-   Situation View
-   Handoff Contract
-   Execution Evidence

------------------------------------------------------------------------

# 2. OSO Data Model Overview

``` mermaid
flowchart TB

Config["config.yaml"]

Workflow["workflow.yaml"]

Capability["capability.yaml"]

Adapter["adapter.yaml"]

State["situation-view.json"]

Handoff["handoff.json"]

Evidence["evidence.json"]


Config --> Runtime["OSO Runtime"]

Workflow --> Runtime

Capability --> Runtime

Adapter --> Runtime

Runtime --> State

Runtime --> Handoff

Runtime --> Evidence
```

------------------------------------------------------------------------

# 3. OSO Configuration Schema

File:

    .oso/config.yaml

Purpose:

Define OSO environment.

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

# 4. Workflow Schema

File:

    .oso/workflows/*.yaml

Purpose:

Define orchestration flow.

Example:

``` yaml
name: standard-feature

profile: standard


stages:

  - id: explore

    capability:

      - engineering.discovery


  - id: design

    capability:

      - specification.design


  - id: implement

    capability:

      - execution


  - id: verify

    capability:

      - engineering.verification


transition:

  verify_failed:

    target:
      implement
```

------------------------------------------------------------------------

# 5. Capability Schema

Purpose:

Define abstract capabilities.

Example:

``` yaml
capability:

  name:
    specification.design


description:

  "Create technical design"


provider:

  type:
    external


owner:

  OpenSpec
```

------------------------------------------------------------------------

# 6. Adapter Schema

Purpose:

Connect capability interface to external tools.

Example:

``` yaml
adapter:

  name:

    openspec-adapter


provides:

  - specification.design


provider:

  OpenSpec


version:

  compatible:
    ">=1.0"
```

------------------------------------------------------------------------

# 7. Situation View Schema

Purpose:

Represent aggregated project status.

Important:

This is a derived view.

Not source truth.

Example:

``` json
{
  "project":

  "payment-system",


  "features":

  [

    {

      "name":

      "payment-idempotency",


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

  ]

}
```

------------------------------------------------------------------------

# 8. Handoff Contract Schema

Purpose:

Transfer context between stages.

Example:

``` json
{
  "from":

  "design",


  "to":

  "implementation",


  "purpose":

  "Convert design into executable tasks",


  "inputs":

  [

    "design.md"

  ],


  "expected_outputs":

  [

    "tasks.md"

  ],


  "requires_confirmation":

  true
}
```

------------------------------------------------------------------------

# 9. Intent Contract Schema

Purpose:

Preserve original objective.

Example:

``` json
{
  "objective":

  "Add payment idempotency",


  "scope":

  [

    "payment callback"

  ],


  "out_of_scope":

  [

    "payment architecture redesign"

  ]
}
```

------------------------------------------------------------------------

# 10. Constraint Contract Schema

Purpose:

Preserve boundaries.

Example:

``` json
{
  "must":

  [

    "Use existing payment service"

  ],


  "must_not":

  [

    "Change external API"

  ]
}
```

------------------------------------------------------------------------

# 11. Evidence Contract Schema

Purpose:

Prove completion.

Example:

``` json
{
  "task":

  "payment-task-01",


  "changed_files":

  [

    "PaymentService.ts"

  ],


  "tests":

  [

    {

      "name":

      "duplicate callback",

      "result":

      "passed"

    }

  ],


  "verification":

  "passed"
}
```

------------------------------------------------------------------------

# 12. State Relationship Model

``` mermaid
flowchart TB

OpenSpec["OpenSpec State"]

Superpowers["Superpowers State"]

OmO["OmO State"]

CodeGraph["CodeGraph Data"]

Graphify["Graphify Data"]

Memory["Memory Data"]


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

# 13. Schema Design Rules

## Rule 1

External tools own their states.

OSO only references them.

------------------------------------------------------------------------

## Rule 2

OSO schemas describe coordination.

Not implementation.

------------------------------------------------------------------------

## Rule 3

All schemas must support plugin replacement.

------------------------------------------------------------------------

# Part 11 Summary

OSO data schemas establish the contract layer between:

-   workflow;
-   capabilities;
-   adapters;
-   project view;
-   execution evidence.

The principle:

> OSO stores how work is coordinated, not what each tool internally
> does.

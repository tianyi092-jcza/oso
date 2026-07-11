# OSO v0.3 Technical Specification

# Part 12：Adapter Interface Specification

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

Adapters are the isolation layer between OSO and external capability
providers.

The goal:

-   avoid direct dependency on plugin internals;
-   tolerate rapid plugin evolution;
-   provide unified capability interfaces;
-   preserve OSO non-invasive architecture.

------------------------------------------------------------------------

# 2. Adapter Architecture

``` mermaid
flowchart LR

OSO["OSO Core"]

Capability["Capability Interface"]

Adapter["Adapter Layer"]

Provider["External Provider"]


OSO --> Capability

Capability --> Adapter

Adapter --> Provider
```

------------------------------------------------------------------------

# 3. Adapter Responsibilities

An Adapter is responsible for:

-   capability translation;
-   input transformation;
-   output normalization;
-   version compatibility;
-   error normalization.

An Adapter is NOT responsible for:

-   workflow decisions;
-   project state ownership;
-   user interaction.

------------------------------------------------------------------------

# 4. Common Adapter Interface

All adapters follow a unified model.

``` yaml
adapter:

  name:

  provider:

  capabilities:


  operations:


  version:


  status:
```

------------------------------------------------------------------------

# 5. Capability Request Model

OSO sends capability requests.

Example:

``` json
{
  "capability":

  "specification.design",


  "input":

  {

    "requirement":

    "Add payment feature"

  },


  "context":

  {

    "project":

    "payment-system"

  }

}
```

------------------------------------------------------------------------

# 6. Capability Response Model

Adapter normalizes provider output.

Example:

``` json
{
  "capability":

  "specification.design",


  "status":

  "completed",


  "artifacts":

  [

    "design.md"

  ],


  "evidence":

  [

    "design-generated"

  ]

}
```

------------------------------------------------------------------------

# 7. OpenSpec Adapter

## Responsibility

Provide specification capability.

Capabilities:

``` yaml
provides:

  - specification.requirement

  - specification.design

  - specification.task

  - specification.validation
```

------------------------------------------------------------------------

## Input

OSO provides:

-   intent contract;
-   constraints;
-   requirements.

------------------------------------------------------------------------

## Output

OpenSpec artifacts:

-   proposal;
-   specs;
-   design;
-   tasks.

------------------------------------------------------------------------

Architecture:

``` mermaid
flowchart LR

OSO["OSO"]

Adapter["OpenSpec Adapter"]

OpenSpec["OpenSpec"]


OSO --> Adapter

Adapter --> OpenSpec

OpenSpec --> Adapter

Adapter --> OSO
```

------------------------------------------------------------------------

# 8. Superpowers Adapter

## Responsibility

Provide engineering discipline.

Capabilities:

``` yaml
provides:

  - engineering.discovery

  - engineering.planning

  - engineering.tdd

  - engineering.review

  - engineering.verification
```

------------------------------------------------------------------------

## Input

Receives:

-   task contract;
-   constraints;
-   execution context.

------------------------------------------------------------------------

## Output

Returns:

-   plan result;
-   test result;
-   review result;
-   verification evidence.

------------------------------------------------------------------------

# 9. OmO Adapter

## Responsibility

Provide execution capability.

Capabilities:

``` yaml
provides:

  - execution.single

  - execution.team

  - execution.parallel
```

------------------------------------------------------------------------

## Boundary Rule

OSO does not manage:

-   agents;
-   models;
-   fallback.

OmO owns execution decisions.

------------------------------------------------------------------------

Architecture:

``` mermaid
flowchart LR

OSO["Execution Request"]

Adapter["OmO Adapter"]

OmO["OmO Runtime"]

Agents["Agents"]


OSO --> Adapter

Adapter --> OmO

OmO --> Agents
```

------------------------------------------------------------------------

# 10. CodeGraph Adapter

## Responsibility

Provide code intelligence.

Capabilities:

``` yaml
provides:

  - code.impact

  - code.dependency

  - code.scope

  - code.validation
```

------------------------------------------------------------------------

Usage:

Before design:

    Analyze impact.

Before repair:

    Analyze changed scope.

------------------------------------------------------------------------

# 11. Graphify Adapter

## Responsibility

Provide historical intelligence.

Capabilities:

``` yaml
provides:

  - history.search

  - history.design

  - history.debug
```

------------------------------------------------------------------------

Rule:

Graphify output is reference.

It cannot override:

1.  User requirement;
2.  Current specification;
3.  Current implementation reality.

------------------------------------------------------------------------

# 12. Memory Adapter

## Responsibility

Provide context intelligence.

Capabilities:

``` yaml
provides:

  - context.project

  - context.checkpoint

  - context.decision
```

------------------------------------------------------------------------

Memory provides:

-   project background;
-   previous decisions;
-   user preferences.

Memory does not provide:

-   workflow authority;
-   completion authority.

------------------------------------------------------------------------

# 13. Version Isolation Model

Plugin upgrade flow:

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

# 14. Adapter Failure Handling

If provider fails:

Adapter returns normalized error.

Example:

``` json
{
 "status":

 "failed",


 "provider":

 "OpenSpec",


 "reason":

 "artifact generation failed",


 "recoverable":

 true
}
```

------------------------------------------------------------------------

# 15. Adapter Registry

Example:

``` yaml
adapters:

  openspec:

    capabilities:

      - specification.design


  superpowers:

    capabilities:

      - engineering.tdd


  omo:

    capabilities:

      - execution.team
```

------------------------------------------------------------------------

# 16. Design Rules

## Rule 1

OSO communicates with capabilities.

Not plugin internals.

## Rule 2

Adapters translate.

They do not decide.

## Rule 3

External upgrades should not require OSO redesign.

------------------------------------------------------------------------

# Part 12 Summary

Adapter architecture provides the technical foundation for OSO's
non-invasive philosophy.

The principle:

> OSO coordinates capabilities. Adapters absorb change. Plugins remain
> independent.

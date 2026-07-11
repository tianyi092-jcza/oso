# OSO v0.3 Engineering Design Document

# Part 25：Provider Adapter Detailed Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines detailed adapter designs for OSO capability
providers.

Adapters connect OSO abstract capabilities with external tools.

Supported providers:

-   OpenSpec;
-   Superpowers;
-   OmO;
-   CodeGraph;
-   Graphify;
-   opencode-agent-memory.

------------------------------------------------------------------------

# 2. Adapter Architecture

``` mermaid
flowchart LR

OSO["OSO Core"]

Capability["Capability Interface"]

Adapter["Provider Adapter"]

Provider["External Tool"]


OSO --> Capability

Capability --> Adapter

Adapter --> Provider
```

------------------------------------------------------------------------

# 3. Common Adapter Contract

All adapters implement:

``` typescript
interface ProviderAdapter {

  providerName: string;


  getCapabilities(): string[];


  execute(
    request: CapabilityRequest
  ): Promise<CapabilityResult>;


  getStatus():
    Promise<ProviderStatus>;

}
```

------------------------------------------------------------------------

# 4. OpenSpec Adapter

## Responsibility

Provide specification capabilities.

Capabilities:

``` yaml
- specification.requirement

- specification.design

- specification.task

- specification.validation
```

------------------------------------------------------------------------

## Input

``` json
{
 "capability":

 "specification.design",

 "context":

 {
   "intent": "Add payment feature"
 }
}
```

------------------------------------------------------------------------

## Output

``` json
{
 "status":

 "completed",

 "artifacts":

 [
   "design.md"
 ]
}
```

------------------------------------------------------------------------

# 5. Superpowers Adapter

## Responsibility

Provide engineering discipline.

Capabilities:

``` yaml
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
-   verification criteria.

------------------------------------------------------------------------

## Output

Returns:

-   plan;
-   test results;
-   review evidence.

------------------------------------------------------------------------

# 6. OmO Adapter

## Responsibility

Provide execution capability.

Capabilities:

``` yaml
- execution.single

- execution.team

- execution.parallel
```

------------------------------------------------------------------------

## Boundary

OSO does not control:

-   agent selection;
-   model selection;
-   fallback strategy.

OmO owns execution decisions.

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

# 7. CodeGraph Adapter

## Responsibility

Provide code intelligence.

Capabilities:

``` yaml
- code.impact

- code.dependency

- code.scope

- code.validation
```

------------------------------------------------------------------------

## Required Usage

Brownfield projects:

Mandatory before:

-   design;
-   major modification;
-   repair.

------------------------------------------------------------------------

# 8. Graphify Adapter

## Responsibility

Provide historical intelligence.

Capabilities:

``` yaml
- history.search

- history.design

- history.debug
```

------------------------------------------------------------------------

## Rule

Graphify provides references.

It does not override:

-   user requirements;
-   current specification;
-   current code reality.

------------------------------------------------------------------------

# 9. Memory Adapter

## Responsibility

Provide context intelligence.

Capabilities:

``` yaml
- context.project

- context.checkpoint

- context.decision
```

------------------------------------------------------------------------

## Memory Boundary

Memory does not determine:

-   workflow completion;
-   execution authority;
-   current truth.

------------------------------------------------------------------------

# 10. Adapter Registry

Example:

``` yaml
providers:

  openspec:

    adapter:

      openspec-adapter


    capabilities:

      - specification.design


  superpowers:

    adapter:

      superpowers-adapter


    capabilities:

      - engineering.verification


  omo:

    adapter:

      omo-adapter


    capabilities:

      - execution.team
```

------------------------------------------------------------------------

# 11. Provider Status Model

Each adapter exposes:

``` typescript
interface ProviderStatus {

  available: boolean;


  version: string;


  capabilities: string[];

}
```

------------------------------------------------------------------------

# 12. Failure Handling

Adapter normalizes errors.

Example:

``` json
{
 "provider":

 "OpenSpec",

 "status":

 "failed",

 "reason":

 "artifact generation failed",

 "recoverable":

 true
}
```

------------------------------------------------------------------------

# 13. Adapter Upgrade Strategy

``` mermaid
flowchart LR

OldProvider["Provider v1"]

NewProvider["Provider v2"]

Adapter["Adapter"]

OSO["OSO Core"]


OldProvider --> Adapter

NewProvider --> Adapter

Adapter --> OSO
```

------------------------------------------------------------------------

# 14. Design Rules

## Rule 1

Adapters translate, they do not decide.

## Rule 2

Providers keep ownership of execution details.

## Rule 3

OSO only depends on capability contracts.

------------------------------------------------------------------------

# Part 25 Summary

Provider adapters are the bridge between OSO and the AI development
ecosystem.

Core principle:

> OSO remains stable because adapters absorb the evolution of external
> tools.

# OSO v0.3 Final Architecture Specification

# Part 16：Final Architecture Review

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Review Purpose

This chapter performs a final architecture review before OSO v0.3 design
freeze.

Review questions:

-   Is OSO still lightweight?
-   Does OSO violate non-invasive principles?
-   Does OSO conflict with OpenSpec, Superpowers, or OmO?
-   Does Brownfield support introduce unnecessary complexity?
-   Can the architecture survive rapid plugin evolution?

------------------------------------------------------------------------

# 2. Overall Assessment

Conclusion:

OSO architecture is directionally correct.

The core value is not creating another AI coding framework.

The value is:

> Coordinating existing specialized AI capabilities without taking
> ownership away from them.

------------------------------------------------------------------------

# 3. Architecture Boundary Review

## 3.1 OSO vs OpenSpec

Correct boundary:

``` mermaid
flowchart LR

OSO["OSO"]

OpenSpec["OpenSpec"]

Requirement["Specification Truth"]


OSO --> OpenSpec

OpenSpec --> Requirement
```

Review:

PASS

OSO does not replace specification management.

------------------------------------------------------------------------

## 3.2 OSO vs Superpowers

Correct boundary:

``` mermaid
flowchart LR

OSO["OSO"]

Superpowers["Superpowers"]

Discipline["Engineering Process"]


OSO --> Superpowers

Superpowers --> Discipline
```

Review:

PASS

OSO should not recreate:

-   brainstorming;
-   TDD;
-   review;
-   verification.

------------------------------------------------------------------------

## 3.3 OSO vs OmO

Correct boundary:

``` mermaid
flowchart LR

OSO["OSO"]

OmO["OmO"]

Execution["Agent Execution"]


OSO --> OmO

OmO --> Execution
```

Review:

PASS

Important rule:

OSO decides:

"Need execution capability."

OmO decides:

"Which agent and model execute."

------------------------------------------------------------------------

# 4. Non-Invasive Review

Requirement:

OSO removal should not damage existing workflow.

``` mermaid
flowchart LR

WithOSO["OpenCode + OSO + Plugins"]

Remove["Remove OSO"]

WithoutOSO["OpenCode + Plugins"]


WithOSO --> Remove

Remove --> WithoutOSO
```

Review:

PASS

The adapter architecture is appropriate.

------------------------------------------------------------------------

# 5. Capability Router Review

Potential risk:

Capability Router may become another workflow engine.

Correction:

OSO Router should only answer:

"Which capability is required?"

Not:

"How the capability executes."

``` mermaid
flowchart LR

Task["Task"]

Router["Capability Router"]

Capability["Required Capability"]

Provider["Provider"]


Task --> Router

Router --> Capability

Capability --> Provider
```

Review:

PASS with boundary maintained.

------------------------------------------------------------------------

# 6. State Management Review

Potential risk:

OSO becoming a second project management system.

Correction:

OSO maintains:

Situation View.

Not:

Project Truth.

``` mermaid
flowchart TB

Sources["External Truth Sources"]

Aggregator["OSO Aggregation"]

View["Situation View"]


Sources --> Aggregator

Aggregator --> View
```

Review:

PASS.

------------------------------------------------------------------------

# 7. Greenfield / Brownfield Review

Adding Project Mode is necessary.

Without it:

OSO favors new development.

With it:

OSO supports enterprise reality.

``` mermaid
flowchart TB

Project["Project"]

Mode["Project Mode"]

Greenfield["Greenfield"]

Brownfield["Brownfield"]


Project --> Mode

Mode --> Greenfield

Mode --> Brownfield
```

Review:

PASS.

------------------------------------------------------------------------

# 8. Main Remaining Risks

## Risk 1：Adapter Implementation Difficulty

Problem:

Plugins may not expose stable APIs.

Solution:

Prefer:

-   file observation;
-   command adapters;
-   loose integration.

Avoid:

-   internal function dependency.

------------------------------------------------------------------------

## Risk 2：Automatic Trigger Conflicts

Problem:

Superpowers and OmO may have autonomous behaviors.

Solution:

Managed Mode provides:

-   allowed capabilities;
-   readonly capabilities;
-   blocked capabilities.

OSO coordinates, not forcibly overrides.

------------------------------------------------------------------------

## Risk 3：Workflow Overgrowth

Problem:

Too many predefined workflows.

Solution:

Keep workflow profiles limited:

-   Quick;
-   Standard;
-   Mission.

Allow capability composition.

------------------------------------------------------------------------

# 9. Final Architecture Decision

Approved architecture:

``` mermaid
flowchart TB

User["Developer"]

OSO["OSO<br/>Orchestration Layer"]

Capabilities["Capabilities"]

Adapters["Adapters"]

Providers["External Tools"]


User --> OSO

OSO --> Capabilities

Capabilities --> Adapters

Adapters --> Providers
```

------------------------------------------------------------------------

# 10. Final Principles

## Principle 1

OSO coordinates, it does not replace.

## Principle 2

Capabilities are controlled, implementations are isolated.

## Principle 3

External tools remain the source of truth.

## Principle 4

Users control workflow boundaries.

## Principle 5

Automation happens inside stages, confirmation happens between stages.

------------------------------------------------------------------------

# 11. Final Review Conclusion

OSO v0.3 is architecturally sound if it maintains one constraint:

> OSO must remain smaller than the tools it coordinates.

The success of OSO depends not on adding more intelligence, but on
preserving clear boundaries.

Final statement:

> OSO is the conductor of an AI development team. It does not play the
> instruments; it makes sure every instrument plays together.

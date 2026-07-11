# OSO v0.3 Engineering Design Document

# Part 28：Security, Permission & Safety Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the security and safety model of OSO.

Because OSO coordinates multiple AI capabilities, it must ensure:

-   capabilities only operate within authorized boundaries;
-   users retain control;
-   high-risk actions require confirmation;
-   all important actions are traceable.

------------------------------------------------------------------------

# 2. Security Principles

## Principle 1

## Least Authority

OSO grants only required capabilities.

``` mermaid
flowchart LR

Request["Workflow Request"]

Analysis["Capability Analysis"]

Lease["Capability Lease"]

Execution["Authorized Capability"]


Request --> Analysis

Analysis --> Lease

Lease --> Execution
```

------------------------------------------------------------------------

## Principle 2

## Explicit User Control

OSO does not silently start major workflows.

Major transitions require confirmation.

``` mermaid
flowchart LR

Stage["Stage Completed"]

Recommend["Next Action"]

Confirm["User Confirmation"]

Next["Next Stage"]


Stage --> Recommend

Recommend --> Confirm

Confirm --> Next
```

------------------------------------------------------------------------

## Principle 3

## Auditability

Important decisions must be recorded.

------------------------------------------------------------------------

# 3. Capability Lease Security

Capability Lease is the main permission boundary.

Example:

``` yaml
workflow:

  implementation


allowed:

  - execution

  - engineering.verification


readonly:

  - specification


blocked:

  - workflow.override
```

------------------------------------------------------------------------

# 4. Permission Levels

OSO defines three permission levels.

## Read

Allowed:

-   inspect state;
-   collect information;
-   generate reports.

------------------------------------------------------------------------

## Execute

Allowed:

-   invoke capability;
-   create artifacts;
-   update workflow state.

------------------------------------------------------------------------

## Approve

Required for:

-   architecture changes;
-   destructive operations;
-   major workflow transitions.

------------------------------------------------------------------------

# 5. Risk Classification

OSO classifies operations.

``` mermaid
flowchart TB

Operation["Operation"]

Low["Low Risk"]

Medium["Medium Risk"]

High["High Risk"]


Operation --> Low

Operation --> Medium

Operation --> High
```

------------------------------------------------------------------------

# 6. Risk Examples

## Low Risk

Examples:

-   read project status;
-   generate map;
-   query history.

No confirmation.

------------------------------------------------------------------------

## Medium Risk

Examples:

-   modify code;
-   generate implementation plan.

Controlled by workflow.

------------------------------------------------------------------------

## High Risk

Examples:

-   database migration;
-   architecture replacement;
-   destructive changes.

Require explicit confirmation.

------------------------------------------------------------------------

# 7. Managed Mode Safety

When OSO starts:

``` yaml
managed_mode:

enabled: true


workflow:

mission


confirmation:

required_for_stage_transition: true


audit:

enabled: true
```

------------------------------------------------------------------------

# 8. Plugin Boundary Security

OSO does not:

-   modify plugin configuration;
-   access hidden plugin internals;
-   override provider decisions.

``` mermaid
flowchart LR

OSO["OSO"]

Adapter["Adapter"]

Provider["Provider"]


OSO --> Adapter

Adapter --> Provider
```

------------------------------------------------------------------------

# 9. Audit Log

OSO records:

-   workflow start;
-   capability selection;
-   handoff creation;
-   user confirmation;
-   execution result.

Example:

``` json
{
 "event":

 "stage_transition",


 "from":

 "design",


 "to":

 "implementation",


 "confirmed":

 true
}
```

------------------------------------------------------------------------

# 10. Safety Failure Handling

When unsafe condition detected:

``` mermaid
flowchart TB

Detection["Safety Detection"]

Pause["Pause Workflow"]

Explain["Explain Reason"]

User["User Decision"]


Detection --> Pause

Pause --> Explain

Explain --> User
```

------------------------------------------------------------------------

# 11. Brownfield Safety

Existing systems require additional protection.

Before major changes:

Required:

-   CodeGraph impact analysis;
-   historical context lookup;
-   specification review.

``` mermaid
flowchart LR

Change["Change Request"]

Impact["Impact Analysis"]

History["Historical Review"]

Approval["Approval"]

Execution["Execution"]


Change --> Impact

Impact --> History

History --> Approval

Approval --> Execution
```

------------------------------------------------------------------------

# 12. Security Rules

## Rule 1

No capability without lease.

## Rule 2

No major transition without confirmation.

## Rule 3

No execution without evidence collection.

## Rule 4

No hidden state changes.

------------------------------------------------------------------------

# Part 28 Summary

Security design ensures OSO remains a trusted coordinator.

Core principle:

> OSO should have enough authority to coordinate, but never enough
> authority to silently take control.

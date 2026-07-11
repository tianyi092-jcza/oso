# OSO v0.3 Final Architecture Specification

# Part 4：Workflow Definition & Execution Model

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Workflow Selection

OSO workflow selection depends on:

``` mermaid
flowchart TB

Request["Request"]

Mode["Project Mode"]

Complexity["Complexity"]

Workflow["Workflow"]


Request --> Mode
Request --> Complexity

Mode --> Workflow
Complexity --> Workflow
```

------------------------------------------------------------------------

# 2. Greenfield Workflow

``` mermaid
flowchart LR

Explore["Explore"]

Spec["Specification"]

Design["Design"]

Plan["Plan"]

Build["Build"]

Verify["Verify"]


Explore --> Spec
Spec --> Design
Design --> Plan
Plan --> Build
Build --> Verify
```

------------------------------------------------------------------------

# 3. Brownfield Workflow

Brownfield adds system understanding.

``` mermaid
flowchart LR

Request["Change Request"]

Understand["Understand Existing System"]

Impact["Impact Analysis"]

Design["Change Design"]

Plan["Plan"]

Build["Build"]

Verify["Regression Verify"]


Request --> Understand
Understand --> Impact
Impact --> Design
Design --> Plan
Plan --> Build
Build --> Verify
```

------------------------------------------------------------------------

# 4. Workflow Profiles

## Quick

Small isolated changes.

``` text
Execute → Verify
```

## Standard

Normal feature.

``` text
Explore → Design → Build → Verify
```

## Mission

Complex change.

``` text
Understand → Spec → Design → Plan → Execute → Verify
```

------------------------------------------------------------------------

# 5. Stage Transition

Internal execution loops are automatic.

Stage transitions require user confirmation.

``` mermaid
flowchart LR

Completed["Stage Completed"]

Next["Recommended Next Action"]

Confirm["User Confirmation"]

Continue["Next Stage"]


Completed --> Next
Next --> Confirm
Confirm --> Continue
```

------------------------------------------------------------------------

# 6. Feedback Loop

``` mermaid
stateDiagram-v2

[*] --> Implement

Implement --> Test

Test --> Failed

Failed --> Repair

Repair --> Implement

Test --> Passed

Passed --> Complete
```

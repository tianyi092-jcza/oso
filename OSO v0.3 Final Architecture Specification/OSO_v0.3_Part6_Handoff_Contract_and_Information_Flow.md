# OSO v0.3 Final Architecture Specification

# Part 6：Handoff Contract & Information Flow

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

Handoff Contract defines how information moves between OSO workflow
stages and capability providers.

The goal is not only:

    A calls B

but:

    A produces structured context
            ↓
    OSO transforms and validates
            ↓
    B receives the required information
            ↓
    B returns evidence
            ↓
    OSO updates the situation view

------------------------------------------------------------------------

# 2. Why Handoff Is Required

Direct file passing is insufficient.

Example:

OpenSpec produces:

    proposal.md
    design.md
    tasks.md

However execution requires more information:

-   Why this change exists;
-   What must not change;
-   What is considered complete;
-   Which constraints are mandatory;
-   What evidence is required.

Therefore OSO introduces contracts.

------------------------------------------------------------------------

# 3. Handoff Architecture

``` mermaid
flowchart LR

OpenSpec["OpenSpec"]

Intent["Intent Contract"]

Constraint["Constraint Contract"]

Task["Task Contract"]

OSO["OSO Handoff Manager"]

Execution["Execution Context"]

Superpowers["Superpowers"]

OmO["OmO"]

Evidence["Evidence Contract"]


OpenSpec --> Intent
OpenSpec --> Constraint
OpenSpec --> Task

Intent --> OSO
Constraint --> OSO
Task --> OSO

OSO --> Execution

Execution --> Superpowers

Superpowers --> OmO

OmO --> Evidence

Evidence --> OSO
```

------------------------------------------------------------------------

# 4. Contract Types

OSO defines five core contracts.

  Contract              Purpose
  --------------------- -------------------------------
  Intent Contract       Define why the change exists
  Constraint Contract   Define rules and boundaries
  Task Contract         Define executable work
  Execution Contract    Define execution requirements
  Evidence Contract     Prove completion

------------------------------------------------------------------------

# 5. Intent Contract

Purpose:

Lock the objective.

Source:

OpenSpec proposal / user requirement.

Example:

``` json
{
  "mission":

  "add-payment-idempotency",

  "objective":

  "Prevent duplicate payment processing",

  "scope":

  [
    "payment callback module"
  ],

  "outOfScope":

  [
    "payment architecture redesign"
  ]
}
```

------------------------------------------------------------------------

# 6. Constraint Contract

Purpose:

Prevent uncontrolled changes.

Source:

OpenSpec design.

Example:

``` json
{
  "must":

  [
    "Use database unique constraint"
  ],

  "mustNot":

  [
    "Change external API contract"
  ]
}
```

------------------------------------------------------------------------

# 7. Task Contract

Purpose:

Convert requirement tasks into executable units.

OpenSpec task:

    Add payment callback support

OSO transforms:

``` json
{
  "taskId":

  "payment-task-01",

  "objective":

  "Implement callback handler",

  "verification":

  [
    "Duplicate callback rejected",
    "Event published once"
  ]
}
```

------------------------------------------------------------------------

# 8. Execution Contract

Purpose:

Tell execution capability what is required.

Example:

``` json
{
  "executionMode":

  "team",

  "requiredCapabilities":

  [
    "implementation",
    "testing",
    "verification"
  ],

  "constraints":

  [
    "Follow design contract"
  ]
}
```

------------------------------------------------------------------------

# 9. Evidence Contract

Purpose:

Execution cannot finish by declaration.

It requires evidence.

Example:

``` json
{
  "taskId":

  "payment-task-01",

  "filesChanged":

  [
    "PaymentService.ts"
  ],

  "tests":

  [
    {
      "name":
      "duplicate callback test",

      "result":
      "passed"
    }
  ],

  "review":

  "passed"
}
```

------------------------------------------------------------------------

# 10. Complete Information Flow

``` mermaid
sequenceDiagram

participant User

participant OSO

participant OpenSpec

participant Superpowers

participant OmO

participant Verification


User->>OSO:
/oso:mission payment


OSO->>OpenSpec:
Request specification capability


OpenSpec-->>OSO:
Intent + Constraints + Tasks


OSO->>Superpowers:
Create engineering context


Superpowers-->>OSO:
Execution plan


OSO->>OmO:
Execute task


OmO-->>OSO:
Execution evidence


OSO->>Verification:
Validate result


Verification-->>OSO:
Verification evidence


OSO-->>User:
Next recommended action
```

------------------------------------------------------------------------

# 11. Closed Feedback Loop

Handoff is bidirectional.

Not:

    OpenSpec → Execution

but:

    OpenSpec
        ↓
    Execution
        ↓
    Evidence
        ↓
    State Update
        ↓
    Next Action

``` mermaid
flowchart LR

Specification["Specification"]

Execution["Execution"]

Testing["Testing"]

Evidence["Evidence"]

State["Updated Situation View"]

Next["Next Action"]


Specification --> Execution

Execution --> Testing

Testing --> Evidence

Evidence --> State

State --> Next

Next --> Execution
```

------------------------------------------------------------------------

# 12. OpenSpec Synchronization

OSO does not replace OpenSpec.

It synchronizes execution results back.

Example:

Before:

    tasks.md

    [ ] Add payment callback

After verification:

    tasks.md

    [x] Add payment callback

Additional evidence:

    - implementation files
    - tests
    - verification result

------------------------------------------------------------------------

# 13. Stage Completion Rule

A stage is completed only when:

``` mermaid
flowchart LR

Artifact["Required Artifact"]

Evidence["Execution Evidence"]

Verification["Verification Passed"]

Handoff["Next Handoff Generated"]


Artifact --> Evidence

Evidence --> Verification

Verification --> Handoff
```

------------------------------------------------------------------------

# 14. User Facing Handoff

OSO does not silently continue.

Example:

    Current workflow completed:

    /oso:explore payment-module


    Generated:

    - brainstorm.md


    Recommended next workflow:

    /oso:design payment-module


    Purpose:

    Convert exploration result into technical design.


    Input:

    brainstorm.md


    Output:

    design.md


    Continue?

------------------------------------------------------------------------

# 15. Design Principles Summary

Handoff Contract ensures:

-   information is not lost between plugins;
-   execution understands original intent;
-   constraints survive into implementation;
-   results can flow back;
-   users always know the next action.

Core principle:

> Files transfer information. Contracts transfer intent, constraints,
> and responsibility.

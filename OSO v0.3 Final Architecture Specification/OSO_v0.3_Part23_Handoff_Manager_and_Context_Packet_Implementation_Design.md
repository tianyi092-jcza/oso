# OSO v0.3 Engineering Design Document

# Part 23：Handoff Manager & Context Packet Implementation Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the implementation of OSO information handoff.

The purpose:

-   preserve intent between workflow stages;
-   transfer required context;
-   prevent information loss;
-   support bidirectional feedback.

Core principle:

> Handoff transfers responsibility, not just files.

------------------------------------------------------------------------

# 2. Handoff Architecture

``` mermaid
flowchart LR

Source["Current Capability"]

Contract["Handoff Contract"]

Context["Context Packet"]

Target["Next Capability"]

Evidence["Execution Evidence"]


Source --> Contract

Contract --> Context

Context --> Target

Target --> Evidence

Evidence --> Source
```

------------------------------------------------------------------------

# 3. Handoff Manager Responsibilities

Handoff Manager manages:

-   contract generation;
-   context packaging;
-   stage transition;
-   user confirmation;
-   result feedback.

It does not execute capability logic.

------------------------------------------------------------------------

# 4. Handoff Interface

``` typescript
interface HandoffManager {

  create(
    source: StageResult
  ): Promise<HandoffContract>;


  apply(
    contract: HandoffContract
  ): Promise<ContextPacket>;

}
```

------------------------------------------------------------------------

# 5. Handoff Contract Model

``` typescript
interface HandoffContract {

  fromStage: string;


  toStage: string;


  purpose: string;


  inputs: Artifact[];


  expectedOutputs: Artifact[];


  constraints: Constraint[];


  requiresConfirmation: boolean;

}
```

------------------------------------------------------------------------

# 6. Context Packet

Context Packet is the runtime communication package.

``` typescript
interface ContextPacket {

  objective: string;


  constraints: string[];


  artifacts: Artifact[];


  previousResults: Evidence[];


  verificationCriteria: string[];


}
```

------------------------------------------------------------------------

# 7. Intent Contract

Purpose:

Preserve original goal.

Example:

``` json
{
  "objective":

  "Add payment idempotency",


  "scope":

  [
    "payment callback"
  ],


  "outOfScope":

  [
    "payment architecture redesign"
  ]
}
```

------------------------------------------------------------------------

# 8. Constraint Contract

Purpose:

Prevent scope drift.

Example:

``` json
{
  "must":

  [
    "Keep API compatible"
  ],


  "mustNot":

  [
    "Change authentication flow"
  ]
}
```

------------------------------------------------------------------------

# 9. Task Contract

Purpose:

Convert specification tasks into execution tasks.

Example:

``` json
{
  "taskId":

  "payment-001",


  "objective":

  "Implement duplicate callback protection",


  "verification":

  [
    "Duplicate event ignored",
    "Single transaction created"
  ]
}
```

------------------------------------------------------------------------

# 10. Execution Contract

Purpose:

Provide execution requirements.

``` json
{
  "requiredCapabilities":

  [
    "implementation",
    "testing"
  ],


  "constraints":

  [
    "Follow design contract"
  ]
}
```

------------------------------------------------------------------------

# 11. Evidence Contract

Purpose:

Prove completion.

``` json
{
  "taskId":

  "payment-001",


  "changedFiles":

  [
    "PaymentService.ts"
  ],


  "tests":

  [
    "payment.test.ts passed"
  ],


  "verification":

  "passed"
}
```

------------------------------------------------------------------------

# 12. Complete Information Flow

``` mermaid
sequenceDiagram

participant User

participant OSO

participant OpenSpec

participant Superpowers

participant OmO


User->>OSO:
Start mission


OSO->>OpenSpec:
Request specification capability


OpenSpec-->>OSO:
Intent + Constraints + Tasks


OSO->>Superpowers:
Build engineering context


Superpowers-->>OSO:
Plan + TDD context


OSO->>OmO:
Execute capability


OmO-->>OSO:
Execution evidence


OSO->>Superpowers:
Verify result


Superpowers-->>OSO:
Verification evidence


OSO-->>OpenSpec:
Update execution status
```

------------------------------------------------------------------------

# 13. OpenSpec Synchronization

OSO creates bidirectional flow.

``` mermaid
flowchart LR

OpenSpec["OpenSpec"]

Execution["Execution"]

Evidence["Evidence"]

Update["Specification Update"]


OpenSpec --> Execution

Execution --> Evidence

Evidence --> Update

Update --> OpenSpec
```

------------------------------------------------------------------------

# 14. Failure Feedback

Failure is also information.

``` mermaid
flowchart LR

Execution["Execution"]

Failure["Failure"]

Diagnosis["Diagnosis"]

Repair["Repair"]

Evidence["New Evidence"]


Execution --> Failure

Failure --> Diagnosis

Diagnosis --> Repair

Repair --> Evidence

Evidence --> Execution
```

------------------------------------------------------------------------

# 15. User Interaction

Handoff between major stages requires confirmation.

Example:

    Completed:

    /oso:design payment-system


    Generated:

    design.md


    Recommended:

    /oso:plan payment-system


    Purpose:

    Create executable implementation plan.


    Continue?

------------------------------------------------------------------------

# 16. Design Rules

## Rule 1

Every stage transition must have a handoff.

------------------------------------------------------------------------

## Rule 2

Every execution result must produce evidence.

------------------------------------------------------------------------

## Rule 3

Context transfer must preserve intent and constraints.

------------------------------------------------------------------------

## Rule 4

Feedback must return to previous knowledge sources.

------------------------------------------------------------------------

# Part 23 Summary

Handoff Manager is the nervous system of OSO.

It connects:

-   OpenSpec intent;
-   Superpowers discipline;
-   OmO execution;
-   verification evidence.

Core principle:

> Files describe what exists. Handoffs preserve why it exists and what
> should happen next.

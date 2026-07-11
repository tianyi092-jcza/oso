# OSO v0.3 Technical Specification

# Part 13：Workflow Runtime Specification

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines how OSO executes workflows at runtime.

The runtime is responsible for:

-   loading workflow definitions;
-   managing stage transitions;
-   coordinating capabilities;
-   maintaining user control;
-   running feedback loops;
-   recovering interrupted work.

OSO runtime does not execute coding tasks directly.

------------------------------------------------------------------------

# 2. Runtime Architecture

``` mermaid
flowchart TB

Command["OSO Command"]

Runtime["Workflow Runtime"]

State["Runtime State"]

Router["Capability Router"]

Handoff["Handoff Manager"]

Executor["Capability Execution"]

Command --> Runtime

Runtime --> State

Runtime --> Router

Runtime --> Handoff

Router --> Executor
```

------------------------------------------------------------------------

# 3. Workflow Runtime Lifecycle

``` mermaid
stateDiagram-v2

[*] --> Created

Created --> Planning

Planning --> AwaitingConfirmation

AwaitingConfirmation --> Executing

Executing --> Verifying

Verifying --> Completed

Verifying --> Repairing

Repairing --> Executing

Completed --> AwaitingNextAction

AwaitingNextAction --> [*]
```

------------------------------------------------------------------------

# 4. Stage Execution Model

Each stage follows:

``` mermaid
flowchart LR

Input["Input Context"]

Stage["Workflow Stage"]

Capability["Capability Request"]

Execution["Capability Execution"]

Result["Result"]

Evidence["Evidence"]

Input --> Stage

Stage --> Capability

Capability --> Execution

Execution --> Result

Result --> Evidence
```

------------------------------------------------------------------------

# 5. Stage Transition Rules

OSO distinguishes two transition types.

## Internal Transition

Automatic.

Example:

    Implementation

    ↓

    Test

    ↓

    Repair

    ↓

    Retest

No user interruption.

------------------------------------------------------------------------

## External Transition

Requires confirmation.

Example:

    Design completed

    ↓

    Plan generation

    ↓

    User confirmation

    ↓

    Continue

``` mermaid
flowchart LR

Completed["Stage Completed"]

Recommendation["Next Action"]

Confirm["User Confirmation"]

Next["Next Stage"]

Completed --> Recommendation

Recommendation --> Confirm

Confirm --> Next
```

------------------------------------------------------------------------

# 6. Capability Execution Loop

OSO coordinates the loop, but specialized tools execute it.

``` mermaid
flowchart LR

Task["Task"]

Implement["Implementation"]

Test["Testing"]

Analyze["Failure Analysis"]

Repair["Repair"]

Task --> Implement

Implement --> Test

Test --> Analyze

Analyze --> Repair

Repair --> Implement

Test --> Success["Verified"]
```

------------------------------------------------------------------------

# 7. Verification Rules

A task cannot be marked complete only because execution finished.

Completion requires:

``` mermaid
flowchart LR

Code["Code Change"]

Test["Tests"]

Review["Review"]

Evidence["Evidence"]

Complete["Completed"]


Code --> Test

Test --> Review

Review --> Evidence

Evidence --> Complete
```

------------------------------------------------------------------------

# 8. Exception Handling

Human intervention occurs only when required.

Examples:

-   unresolved requirement conflict;
-   repeated repair failure;
-   high-risk architecture decision.

``` mermaid
flowchart TB

Problem["Runtime Problem"]

Recover["Automatic Recovery"]

Human["Human Decision"]


Problem --> Recover

Recover --> Problem

Problem --> Human
```

------------------------------------------------------------------------

# 9. Resume Runtime

OSO supports interrupted development.

Command:

    /oso:resume

Runtime recovery:

``` mermaid
sequenceDiagram

participant User

participant OSO

participant State

participant Sources


User->>OSO:
/oso:resume

OSO->>State:
Load previous runtime state

OSO->>Sources:
Collect current capability states

Sources-->>OSO:
Updated information

OSO-->>User:
Current situation and next actions
```

------------------------------------------------------------------------

# 10. Next Action Engine

After every stage:

OSO generates recommended actions.

Input:

-   current stage;
-   available artifacts;
-   workflow rules;
-   capability status.

``` mermaid
flowchart TB

State["Current State"]

Rules["Workflow Rules"]

Capabilities["Available Capabilities"]

Recommendation["Next Actions"]


State --> Recommendation

Rules --> Recommendation

Capabilities --> Recommendation
```

------------------------------------------------------------------------

Example:

    Completed:

    /oso:design payment-module


    Generated:

    design.md


    Recommended:

    /oso:plan payment-module


    Purpose:

    Convert design into executable tasks.

------------------------------------------------------------------------

# 11. Runtime State Persistence

OSO stores orchestration state only.

Example:

    .oso/state/

    workflow-state.json

    runtime-history.json

Stored:

-   current workflow;
-   current stage;
-   handoff status;
-   recommended actions.

Not stored:

-   source code truth;
-   plugin internal state.

------------------------------------------------------------------------

# 12. Runtime Guarantees

OSO guarantees:

## Controlled

Only explicit OSO commands activate orchestration.

## Recoverable

Interrupted workflows can resume.

## Observable

Users can inspect current situation.

## Flexible

Different workflow profiles can coexist.

## Non-invasive

External plugins remain independent.

------------------------------------------------------------------------

# Part 13 Summary

Workflow Runtime is the execution coordinator of OSO.

The principle:

> OSO controls when capabilities cooperate, while each capability
> provider controls how its own work is performed.

# OSO v0.3 Engineering Design Document

# Part 26：Command System & User Experience Implementation Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the user-facing command system of OSO.

The goal:

-   provide a simple entry point;
-   hide multi-plugin complexity;
-   keep users in control;
-   expose project situation and next actions.

------------------------------------------------------------------------

# 2. Command Architecture

``` mermaid
flowchart TB

User["Developer"]

CommandParser["Command Parser"]

CommandHandler["Command Handler"]

Runtime["OSO Runtime"]

Workflow["Workflow Engine"]

User --> CommandParser

CommandParser --> CommandHandler

CommandHandler --> Runtime

Runtime --> Workflow
```

------------------------------------------------------------------------

# 3. Command Namespace

OSO uses:

``` text
/oso:
```

Reason:

-   avoid OpenSpec command conflicts;
-   avoid Superpowers skill conflicts;
-   provide one orchestration entry.

------------------------------------------------------------------------

# 4. Core Commands

  Command                Purpose
  ---------------------- ----------------------------
  /oso:start             Start OSO workflow
  /oso:mission           Start complex workflow
  /oso:quick             Start lightweight workflow
  /oso:status            Show current task status
  /oso:map               Show project situation map
  /oso:next              Recommend next actions
  /oso:resume            Restore project context
  /oso:analyze-project   Analyze project mode

------------------------------------------------------------------------

# 5. Command Model

``` typescript
interface OsoCommand {

  name: string;

  args: Record<string,string>;

  timestamp: Date;

}
```

Example:

``` text
/oso:mission payment-system
```

becomes:

``` json
{
  "name":

  "mission",

  "args":

  {
    "target":

    "payment-system"
  }
}
```

------------------------------------------------------------------------

# 6. /oso:start

Purpose:

General entry point.

Flow:

``` mermaid
flowchart LR

Request["User Request"]

Analyze["Analyze Project"]

Select["Select Workflow"]

Execute["Start Workflow"]


Request --> Analyze

Analyze --> Select

Select --> Execute
```

------------------------------------------------------------------------

# 7. /oso:mission

Purpose:

Complex development.

Example:

``` text
/oso:mission payment-system
```

Triggers:

-   Project Mode Detection;
-   Capability Routing;
-   Mission Workflow.

------------------------------------------------------------------------

# 8. /oso:quick

Purpose:

Small changes.

Example:

``` text
/oso:quick fix-button-style
```

Flow:

``` mermaid
flowchart LR

Request["Request"]

Execute["Execute"]

Verify["Verify"]

Complete["Complete"]


Request --> Execute

Execute --> Verify

Verify --> Complete
```

------------------------------------------------------------------------

# 9. /oso:status

Purpose:

Show current active workflow.

Example:

    Current Mission:

    Payment System


    Project Mode:

    Brownfield


    Current Stage:

    Implementation


    Status:

    Task 5/12 completed


    Next:

    /oso:verify payment-system

------------------------------------------------------------------------

# 10. /oso:map

Purpose:

Show complete project situation.

Example:

``` mermaid
flowchart TB

Project["Project"]

FeatureA["Payment Feature"]

Explore["Explore ✓"]

Design["Design ✓"]

Plan["Plan ✓"]

Build["Build Running"]

Verify["Verify Pending"]


Project --> FeatureA

FeatureA --> Explore

FeatureA --> Design

FeatureA --> Plan

FeatureA --> Build

FeatureA --> Verify
```

------------------------------------------------------------------------

# 11. /oso:next

Purpose:

Recommend possible next actions.

Output format:

    Current Situation:

    Design completed.


    Available actions:


    1.

    /oso:plan payment-system


    Purpose:

    Generate executable tasks.


    2.

    /oso:review payment-system


    Purpose:

    Review current design.

------------------------------------------------------------------------

# 12. /oso:resume

Purpose:

Restore interrupted work.

Flow:

``` mermaid
sequenceDiagram

participant User

participant OSO

participant Memory

participant Providers


User->>OSO:
/oso:resume


OSO->>Memory:
Load context


OSO->>Providers:
Collect states


Providers-->>OSO:
Current information


OSO-->>User:
Situation and next actions
```

------------------------------------------------------------------------

# 13. /oso:analyze-project

Purpose:

Detect project mode.

Especially important for Brownfield.

Flow:

``` mermaid
sequenceDiagram

participant User

participant OSO

participant CodeGraph

participant Graphify

participant Memory


User->>OSO:
/oso:analyze-project


OSO->>CodeGraph:
Analyze repository


OSO->>Graphify:
Search history


OSO->>Memory:
Load project context


OSO-->>User:
Project Mode Report
```

------------------------------------------------------------------------

# 14. User Confirmation Model

OSO uses:

Automatic inside stage.

Confirmation between stages.

``` mermaid
flowchart LR

StageComplete["Stage Complete"]

Recommendation["Next Action"]

User["User Confirm"]

NextStage["Next Stage"]


StageComplete --> Recommendation

Recommendation --> User

User --> NextStage
```

------------------------------------------------------------------------

# 15. Output Design Rules

Every OSO response should include:

1.  Current status;
2.  Completed result;
3.  Generated artifacts;
4.  Recommended next action;
5.  Required user decision.

------------------------------------------------------------------------

# 16. Design Rules

## Rule 1

Commands are user control points.

## Rule 2

OSO should not hide important transitions.

## Rule 3

Every recommendation must explain why.

## Rule 4

Users should never need to remember plugin-specific workflows.

------------------------------------------------------------------------

# Part 26 Summary

The command system makes OSO practical.

The principle:

> Users command OSO. OSO coordinates capabilities. Capabilities perform
> specialized work.

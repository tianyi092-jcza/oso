# OSO v0.3 Final Architecture Specification

# Part 7：Command Protocol & User Interaction Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Commands

OSO commands:

  Command                Purpose
  ---------------------- ----------------------
  /oso:start             Start workflow
  /oso:mission           Complex workflow
  /oso:quick             Simple workflow
  /oso:status            Current state
  /oso:map               Project situation
  /oso:next              Next actions
  /oso:resume            Restore context
  /oso:analyze-project   Analyze project mode

------------------------------------------------------------------------

# 2. Project Analysis Command

For existing projects:

``` text
/oso:analyze-project
```

Flow:

``` mermaid
sequenceDiagram

User->>OSO:
Analyze project

OSO->>CodeGraph:
Analyze repository

OSO->>Graphify:
Search history

OSO->>Memory:
Load context

OSO-->>User:
Project Mode Report
```

------------------------------------------------------------------------

# 3. User Control

OSO automatically handles internal loops.

Major workflow transitions require confirmation.

``` mermaid
flowchart LR

Result["Stage Result"]

Recommendation["Next Workflow"]

Confirm["User"]

Next["Continue"]


Result --> Recommendation
Recommendation --> Confirm
Confirm --> Next
```

------------------------------------------------------------------------

# 4. Resume Experience

``` text
/oso:resume

Output:

Project Mode:
Brownfield

Current Feature:
Payment System

Current Stage:
Implementation

Next:
 /oso:repair payment-system
```

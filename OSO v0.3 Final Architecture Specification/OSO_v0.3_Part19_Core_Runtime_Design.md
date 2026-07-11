# OSO v0.3 Engineering Design Document

# Part 19：Core Runtime Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines the OSO runtime kernel.

The runtime is responsible for:

-   receiving commands;
-   loading workflows;
-   maintaining execution context;
-   controlling stage transitions;
-   coordinating capabilities;
-   generating handoffs.

The runtime does not execute external capability logic.

------------------------------------------------------------------------

# 2. Runtime Architecture

``` mermaid
flowchart TB

Command["Command Parser"]

Runtime["OSO Runtime Core"]

Workflow["Workflow Engine"]

Context["Execution Context"]

State["State Manager"]

Router["Capability Router"]

Handoff["Handoff Manager"]

Adapter["Adapter Manager"]


Command --> Runtime

Runtime --> Workflow

Runtime --> Context

Runtime --> State

Runtime --> Router

Runtime --> Handoff

Router --> Adapter
```

------------------------------------------------------------------------

# 3. Runtime Lifecycle

``` mermaid
stateDiagram-v2

[*] --> Idle

Idle --> CommandReceived

CommandReceived --> WorkflowLoading

WorkflowLoading --> ContextBuilding

ContextBuilding --> CapabilityResolution

CapabilityResolution --> Executing

Executing --> ResultCollection

ResultCollection --> HandoffGeneration

HandoffGeneration --> WaitingConfirmation

WaitingConfirmation --> Executing

WaitingConfirmation --> Completed

Completed --> Idle
```

------------------------------------------------------------------------

# 4. Command Processing

## Command Flow

``` mermaid
sequenceDiagram

participant User

participant Parser

participant Runtime

participant Workflow

participant Router


User->>Parser:
/oso:mission payment


Parser->>Runtime:
Command Request


Runtime->>Workflow:
Load workflow


Workflow->>Router:
Resolve capabilities


Router-->>Runtime:
Capability Plan


Runtime-->>User:
Execution Started
```

------------------------------------------------------------------------

# 5. Command Model

``` typescript
interface OsoCommand {

  name: string;

  arguments: Record<string, string>;

  timestamp: Date;

}
```

Example:

``` json
{
  "name": "mission",

  "arguments":

  {
    "target":
    "payment-system"
  }
}
```

------------------------------------------------------------------------

# 6. Workflow Engine

The workflow engine manages:

-   stages;
-   transitions;
-   confirmation boundaries.

``` typescript
interface WorkflowEngine {

  load(
    workflowId: string
  ): Promise<Workflow>;


  start(
    workflow: Workflow
  ): Promise<void>;


  transition(
    nextStage: string
  ): Promise<void>;

}
```

------------------------------------------------------------------------

# 7. Execution Context

Execution Context is the temporary working memory of a workflow.

It contains:

-   current stage;
-   contracts;
-   artifacts;
-   capability lease;
-   user decisions.

``` typescript
interface ExecutionContext {

  missionId: string;

  workflowId: string;

  currentStage: string;

  artifacts: Artifact[];

  contracts: Contract[];

  capabilityLease: CapabilityLease;

}
```

------------------------------------------------------------------------

# 8. Context Packet

Context Packet is the information package passed between capabilities.

``` typescript
interface ContextPacket {

  objective: string;

  constraints: string[];

  inputs: Artifact[];

  expectedOutputs: Artifact[];

  verificationCriteria: string[];

}
```

------------------------------------------------------------------------

# 9. Capability Resolution

Runtime asks:

"What capability is required?"

Not:

"Which plugin command should run?"

``` mermaid
flowchart LR

Stage["Workflow Stage"]

Capability["Capability Requirement"]

Router["Capability Router"]

Adapter["Adapter"]


Stage --> Capability

Capability --> Router

Router --> Adapter
```

------------------------------------------------------------------------

# 10. State Manager

State Manager stores orchestration state.

It does not store external truth.

``` typescript
interface StateManager {

  save(
    state: OsoState
  ): Promise<void>;


  load(
    missionId: string
  ): Promise<OsoState>;

}
```

------------------------------------------------------------------------

# 11. Event Model

OSO uses events for internal coordination.

``` typescript
type OsoEvent =

  | "workflow.started"

  | "stage.completed"

  | "handoff.created"

  | "verification.failed"

  | "workflow.completed";
```

Event flow:

``` mermaid
flowchart LR

Event["OSO Event"]

State["State Update"]

View["Situation View"]

Action["Next Action"]


Event --> State

State --> View

View --> Action
```

------------------------------------------------------------------------

# 12. Handoff Manager

Responsibilities:

-   create stage transition package;
-   collect required context;
-   request user confirmation.

``` typescript
interface HandoffManager {

  create(
    context: ExecutionContext
  ): Promise<Handoff>;

}
```

------------------------------------------------------------------------

# 13. Error Handling

Runtime distinguishes:

## Recoverable

Examples:

-   test failure;
-   temporary provider failure.

Action:

automatic retry or repair loop.

## Non-recoverable

Examples:

-   requirement conflict;
-   missing permission;
-   architecture decision required.

Action:

user intervention.

------------------------------------------------------------------------

# 14. Runtime Design Rules

## Rule 1

Runtime coordinates, never implements capability logic.

------------------------------------------------------------------------

## Rule 2

External providers remain independent.

------------------------------------------------------------------------

## Rule 3

All stage transitions are observable.

------------------------------------------------------------------------

## Rule 4

All execution results produce evidence.

------------------------------------------------------------------------

# 15. Runtime Summary

OSO Runtime is the coordination kernel.

It manages:

-   command;
-   workflow;
-   context;
-   state;
-   capability routing;
-   handoff.

It does not become another AI execution engine.

Final principle:

> The runtime controls the flow of work, not the work itself.

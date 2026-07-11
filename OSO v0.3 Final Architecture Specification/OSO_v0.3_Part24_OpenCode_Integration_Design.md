# OSO v0.3 Engineering Design Document

# Part 24：OpenCode Integration Design

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter defines how OSO integrates with OpenCode.

The goal:

-   provide `/oso:*` commands;
-   remain a non-invasive extension;
-   coexist with OpenSpec, Superpowers, OmO and other OpenCode
    capabilities;
-   avoid taking ownership of host runtime behavior.

------------------------------------------------------------------------

# 2. Integration Architecture

``` mermaid
flowchart TB

OpenCode["OpenCode Runtime"]

Extension["OSO Extension"]

Command["Command Registration"]

Runtime["OSO Runtime Core"]

Adapters["Capability Adapters"]

Providers["OpenSpec / Superpowers / OmO / Intelligence Tools"]


OpenCode --> Extension

Extension --> Command

Command --> Runtime

Runtime --> Adapters

Adapters --> Providers
```

------------------------------------------------------------------------

# 3. OpenCode Extension Boundary

OSO integrates through extension capabilities.

OSO owns:

-   command registration;
-   workflow execution;
-   orchestration state.

OpenCode owns:

-   model runtime;
-   conversation lifecycle;
-   tool execution environment.

------------------------------------------------------------------------

# 4. Command Registration

OSO exposes:

``` text
/oso:start

/oso:mission

/oso:quick

/oso:status

/oso:map

/oso:next

/oso:resume

/oso:analyze-project
```

Command flow:

``` mermaid
sequenceDiagram

participant User

participant OpenCode

participant OSO


User->>OpenCode:
/oso:mission payment


OpenCode->>OSO:
Command Event


OSO->>OSO:
Load Workflow


OSO-->>OpenCode:
Execution Context


OpenCode-->>User:
OSO Response
```

------------------------------------------------------------------------

# 5. Managed Mode

When `/oso:*` is executed, OSO creates a managed context.

Example:

``` yaml
mode:

  managed: true


workflow:

  mission


allowed_capabilities:

  - specification.design

  - execution

  - verification


blocked:

  - unrelated_workflow_switch
```

------------------------------------------------------------------------

# 6. Coexistence With Existing Plugins

OSO does not disable plugins.

Relationship:

``` mermaid
flowchart TB

User["User"]

OSO["OSO Command"]

OpenSpec["OpenSpec"]

Superpowers["Superpowers"]

OmO["OmO"]


User --> OSO

OSO --> OpenSpec

OSO --> Superpowers

OSO --> OmO
```

Without OSO:

Plugins work normally.

With OSO:

Plugins participate through coordination.

------------------------------------------------------------------------

# 7. AGENTS.md Relationship

OSO does not replace AGENTS.md.

Responsibilities:

## AGENTS.md

Defines:

-   project rules;
-   coding conventions;
-   repository instructions.

## OSO

Defines:

-   current workflow;
-   capability coordination;
-   stage transition.

Relationship:

``` mermaid
flowchart LR

ProjectRules["AGENTS.md"]

Workflow["OSO Workflow"]

Agent["AI Agent Context"]


ProjectRules --> Agent

Workflow --> Agent
```

------------------------------------------------------------------------

# 8. File System Integration

OSO maintains only its own metadata.

Example:

``` text
project/

├── src/

├── docs/

├── .oso/

│   ├── config.yaml

│   ├── state/

│   ├── workflows/

│   └── handoffs/

├── AGENTS.md
```

------------------------------------------------------------------------

# 9. State Synchronization

OSO observes:

-   project artifacts;
-   provider outputs;
-   workflow results.

``` mermaid
flowchart TB

Artifacts["Project Artifacts"]

Providers["Capability Providers"]

OSO["OSO Aggregator"]

View["Situation View"]


Artifacts --> OSO

Providers --> OSO

OSO --> View
```

------------------------------------------------------------------------

# 10. Plugin Lifecycle

OSO lifecycle:

``` mermaid
stateDiagram-v2

[*] --> Installed

Installed --> Configured

Configured --> Ready

Ready --> ManagedMode

ManagedMode --> Ready

Ready --> Removed

Removed --> [*]
```

------------------------------------------------------------------------

# 11. Installation Model

Installation should:

1.  Register extension;
2.  Create `.oso` configuration;
3.  Detect available providers;
4.  Generate capability report.

Example:

``` text
OSO Doctor

✓ OpenSpec detected

✓ Superpowers detected

✓ OmO detected

✓ CodeGraph detected

✓ Graphify detected

✓ Memory detected

Ready.
```

------------------------------------------------------------------------

# 12. Provider Detection

OSO detects capability availability.

Example:

``` yaml
providers:

  openspec:

    available: true


  superpowers:

    available: true


  omo:

    available: true
```

------------------------------------------------------------------------

# 13. Security Boundary

OSO should not:

-   access unrelated projects;
-   modify external plugin configuration;
-   silently execute workflows.

All major actions are visible.

------------------------------------------------------------------------

# 14. Design Rules

## Rule 1

OSO extends OpenCode, not replaces OpenCode.

## Rule 2

OSO commands are explicit.

## Rule 3

OSO metadata is isolated.

## Rule 4

Existing tools remain independently usable.

------------------------------------------------------------------------

# Part 24 Summary

OpenCode integration makes OSO a practical extension.

The principle:

> OSO joins the OpenCode ecosystem as a coordinator, not as a
> replacement runtime.

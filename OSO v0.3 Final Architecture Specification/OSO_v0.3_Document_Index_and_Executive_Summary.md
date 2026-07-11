# OSO v0.3 Final Architecture Specification

# Document Index & Executive Summary

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This document provides the complete index and executive summary of OSO
v0.3 design documents.

Purpose:

-   quickly understand the architecture;
-   locate detailed specifications;
-   maintain a single navigation entry;
-   support future implementation.

------------------------------------------------------------------------

# 2. OSO v0.3 Document Structure

``` mermaid
flowchart TB

Root["OSO v0.3 Design Documents"]

Architecture["Architecture Specification"]

Technical["Technical Specification"]

Review["Architecture Review"]


Root --> Architecture

Root --> Technical

Root --> Review


Architecture --> P1["Part 1<br/>Philosophy"]

Architecture --> P2["Part 2<br/>Overall Architecture"]

Architecture --> P3["Part 3<br/>Capability Matrix"]

Architecture --> P4["Part 4<br/>Workflow Model"]

Architecture --> P5["Part 5<br/>Situation View"]

Architecture --> P6["Part 6<br/>Handoff Contract"]

Architecture --> P7["Part 7<br/>Command Protocol"]

Architecture --> P8["Part 8<br/>Implementation Architecture"]

Architecture --> P9["Part 9<br/>Workflow Scenarios"]

Architecture --> P10["Part 10<br/>Architecture Consolidation"]


Technical --> P11["Part 11<br/>Data Schema"]

Technical --> P12["Part 12<br/>Adapter Interface"]

Technical --> P13["Part 13<br/>Workflow Runtime"]

Technical --> P14["Part 14<br/>Implementation Plan"]

Technical --> P15["Part 15<br/>Project Mode Adaptation"]


Review --> P16["Part 16<br/>Architecture Review"]
```

------------------------------------------------------------------------

# 3. Architecture Specification Summary

------------------------------------------------------------------------

# Part 1：Philosophy & Design Principles

File:

`OSO_v0.3_Part1_Philosophy_and_Design_Principles.md`

## Core Purpose

Define why OSO exists.

## Key Decisions

-   OSO is an orchestration layer.
-   OSO is commander, not soldier.
-   OSO does not replace existing tools.
-   OSO only activates through explicit commands.

## Core Principle

> Let every tool do what it does best. Let OSO make sure they work
> together.

------------------------------------------------------------------------

# Part 2：Overall Architecture

File:

`OSO_v0.3_Part2_Overall_Architecture.md`

## Core Purpose

Define OSO system position.

## Key Decisions

Three layers:

1.  Control Plane
2.  Capability Plane
3.  Adapter Plane

## Core Principle

OSO communicates through capabilities, not plugin internals.

------------------------------------------------------------------------

# Part 3：Capability Matrix Design

File:

`OSO_v0.3_Part3_Capability_Matrix_Design.md`

## Core Purpose

Define how OSO selects capabilities.

## Key Decisions

Capability ownership:

  Capability                Provider
  ------------------------- -------------
  Specification             OpenSpec
  Engineering               Superpowers
  Execution                 OmO
  Code Intelligence         CodeGraph
  Historical Intelligence   Graphify
  Context                   Memory

Added:

-   Greenfield capability model;
-   Brownfield capability model.

------------------------------------------------------------------------

# Part 4：Workflow Definition & Execution Model

File:

`OSO_v0.3_Part4_Workflow_Definition_and_Execution_Model.md`

## Core Purpose

Define workflow execution.

## Key Decisions

Three profiles:

-   Quick;
-   Standard;
-   Mission.

Important:

-   automatic execution inside stages;
-   user confirmation between stages.

------------------------------------------------------------------------

# Part 5：State Aggregation & Project Situation View

File:

`OSO_v0.3_Part5_State_Aggregation_and_Project_Situation_View.md`

## Core Purpose

Define OSO project map.

## Key Decisions

OSO:

Does not create truth.

OSO:

Aggregates states from:

-   OpenSpec;
-   Superpowers;
-   OmO;
-   CodeGraph;
-   Graphify;
-   Memory.

Output:

Project Situation View.

------------------------------------------------------------------------

# Part 6：Handoff Contract & Information Flow

File:

`OSO_v0.3_Part6_Handoff_Contract_and_Information_Flow.md`

## Core Purpose

Solve plugin connection problem.

## Key Decisions

Introduce:

-   Intent Contract;
-   Constraint Contract;
-   Task Contract;
-   Execution Contract;
-   Evidence Contract.

Core idea:

> Files transfer information. Contracts transfer responsibility.

------------------------------------------------------------------------

# Part 7：Command Protocol & User Interaction

File:

`OSO_v0.3_Part7_Command_Protocol_and_User_Interaction_Design.md`

## Core Purpose

Define user experience.

## Commands

-   /oso:start
-   /oso:mission
-   /oso:quick
-   /oso:status
-   /oso:map
-   /oso:next
-   /oso:resume
-   /oso:analyze-project

------------------------------------------------------------------------

# Part 8：Implementation Architecture

File:

`OSO_v0.3_Part8_Implementation_Architecture.md`

## Core Purpose

Define implementation structure.

## Key Decisions

Modules:

-   Command Layer;
-   Workflow Runtime;
-   Capability Router;
-   State Aggregator;
-   Handoff Manager.

------------------------------------------------------------------------

# Part 9：End-to-End Workflow Scenarios

File:

`OSO_v0.3_Part9_End_to_End_Workflow_Scenarios.md`

## Core Purpose

Validate architecture through examples.

Covers:

-   complex feature;
-   standard feature;
-   quick modification;
-   resume;
-   failure repair loop.

------------------------------------------------------------------------

# Part 10：Final Architecture Consolidation

File:

`OSO_v0.3_Part10_Final_Architecture_Consolidation.md`

## Core Purpose

Freeze architecture definition.

Final statement:

> OSO coordinates capabilities; it does not replace implementations.

------------------------------------------------------------------------

# 4. Technical Specification Summary

------------------------------------------------------------------------

# Part 11：Data Schema Specification

File:

`OSO_v0.3_Part11_Data_Schema_Specification.md`

Defines:

-   config.yaml;
-   workflow.yaml;
-   capability.yaml;
-   adapter.yaml;
-   situation-view.json;
-   handoff.json;
-   evidence.json.

------------------------------------------------------------------------

# Part 12：Adapter Interface Specification

File:

`OSO_v0.3_Part12_Adapter_Interface_Specification.md`

Defines plugin isolation.

Key idea:

Adapter absorbs plugin changes.

------------------------------------------------------------------------

# Part 13：Workflow Runtime Specification

File:

`OSO_v0.3_Part13_Workflow_Runtime_Specification.md`

Defines:

-   runtime state machine;
-   stage transitions;
-   repair loops;
-   resume mechanism.

------------------------------------------------------------------------

# Part 14：Implementation Roadmap

File:

`OSO_v0.3_Part14_Implementation_Roadmap_and_Engineering_Plan.md`

Defines:

-   engineering components;
-   implementation sequence;
-   testing strategy;
-   upgrade strategy.

------------------------------------------------------------------------

# Part 15：Project Mode Adaptation

File:

`OSO_v0.3_Part15_Project_Mode_Adaptation.md`

Defines:

Two project realities:

## Greenfield

Focus:

Creation.

## Brownfield

Focus:

Understanding before changing.

Adds:

-   project mode detection;
-   Brownfield workflow;
-   stronger CodeGraph/Graphify/Memory usage.

------------------------------------------------------------------------

# Part 16：Final Architecture Review

File:

`OSO_v0.3_Part16_Final_Architecture_Review.md`

Final audit.

Review conclusion:

OSO is valid if:

-   boundaries remain clear;
-   OSO stays smaller than coordinated tools;
-   adapters isolate changes.

------------------------------------------------------------------------

# 5. Final Architecture Summary

``` mermaid
flowchart TB

User["Developer"]

OSO["OSO<br/>Orchestration Layer"]

Capabilities["Specialized Capabilities"]

Adapters["Adapters"]

Tools["OpenSpec / Superpowers / OmO / Knowledge Tools"]


User --> OSO

OSO --> Capabilities

Capabilities --> Adapters

Adapters --> Tools
```

------------------------------------------------------------------------

# 6. Core Philosophy

OSO is:

-   not another AI developer;
-   not another agent framework;
-   not another project manager.

OSO is:

> The coordination layer that allows specialized AI development tools to
> work together as a team.

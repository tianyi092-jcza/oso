# OSO v0.3 Final Architecture Specification

# Part 15：Project Mode Adaptation

Version: v0.3 Final Draft

------------------------------------------------------------------------

# 1. Purpose

This chapter extends OSO to support different project environments.

OSO must support:

-   Greenfield projects;
-   Brownfield projects.

The key principle:

> Workflow selection depends not only on task complexity, but also on
> the existing project context.

------------------------------------------------------------------------

# 2. Project Mode Model

OSO introduces Project Mode classification.

``` mermaid
flowchart TB

Project["Project"]

Detector["Project Mode Detection"]

Greenfield["Greenfield Project"]

Brownfield["Brownfield Project"]


Project --> Detector

Detector --> Greenfield

Detector --> Brownfield
```

------------------------------------------------------------------------

# 3. Greenfield Project

## Definition

A project with:

-   no existing codebase;
-   no historical architecture;
-   no existing constraints.

Typical workflow:

``` mermaid
flowchart LR

Idea["Idea"]

Explore["Explore"]

Spec["Specification"]

Design["Design"]

Build["Implementation"]

Verify["Verification"]


Idea --> Explore

Explore --> Spec

Spec --> Design

Design --> Build

Build --> Verify
```

------------------------------------------------------------------------

# 4. Brownfield Project

## Definition

A project with:

-   existing code;
-   existing architecture;
-   existing users;
-   existing dependencies;
-   historical decisions.

The first responsibility is understanding.

Workflow:

``` mermaid
flowchart LR

Request["Change Request"]

Understand["System Understanding"]

Impact["Impact Analysis"]

History["Historical Context"]

Spec["Change Specification"]

Design["Design"]

Build["Implementation"]

Verify["Regression Verification"]


Request --> Understand

Understand --> Impact

Impact --> History

History --> Spec

Spec --> Design

Design --> Build

Build --> Verify
```

------------------------------------------------------------------------

# 5. Project Mode Detection

OSO evaluates:

``` yaml
project_mode_detection:

signals:

  codebase:

    - existing_modules
    - existing_tests


  architecture:

    - architecture_docs
    - dependency_graph


  history:

    - git_history
    - memory_records


  complexity:

    - affected_modules
    - change_scope
```

------------------------------------------------------------------------

# 6. Capability Differences

## Greenfield

Priority:

  Capability      Priority
  --------------- -------------
  Specification   High
  Engineering     High
  Execution       High
  CodeGraph       Optional
  Graphify        Recommended
  Memory          Recommended

------------------------------------------------------------------------

## Brownfield

Priority:

  Capability      Priority
  --------------- ----------
  Specification   High
  Engineering     High
  Execution       High
  CodeGraph       Required
  Graphify        Required
  Memory          Required

------------------------------------------------------------------------

# 7. Brownfield Capability Flow

``` mermaid
flowchart TB

Change["Change Request"]

CodeGraph["CodeGraph<br/>Understand Impact"]

Graphify["Graphify<br/>Historical Decisions"]

Memory["Memory<br/>Project Context"]

OpenSpec["OpenSpec<br/>Change Specification"]

Superpowers["Superpowers<br/>Engineering Process"]

OmO["OmO<br/>Execution"]


Change --> CodeGraph

Change --> Graphify

Change --> Memory

CodeGraph --> OpenSpec

Graphify --> OpenSpec

Memory --> OpenSpec

OpenSpec --> Superpowers

Superpowers --> OmO
```

------------------------------------------------------------------------

# 8. CodeGraph Role Adjustment

CodeGraph has different importance by project mode.

## Greenfield

Provides:

-   optional architecture assistance;
-   future dependency analysis.

## Brownfield

Becomes mandatory:

-   impact analysis;
-   dependency discovery;
-   change boundary validation.

------------------------------------------------------------------------

# 9. Graphify Role Adjustment

## Greenfield

Provides:

-   similar design references;
-   engineering patterns.

## Brownfield

Provides:

-   historical decisions;
-   previous solutions;
-   known failure patterns.

------------------------------------------------------------------------

# 10. Memory Role Adjustment

Memory remains context intelligence.

However importance changes.

## Greenfield

Used for:

-   project initialization;
-   user preferences;
-   decisions.

## Brownfield

Used for:

-   architecture history;
-   previous decisions;
-   debugging records;
-   project conventions.

------------------------------------------------------------------------

# 11. Workflow Selection Model

OSO workflow selection becomes:

``` mermaid
flowchart TB

Request["User Request"]

Mode["Project Mode"]

Complexity["Task Complexity"]

Workflow["Workflow Selection"]


Request --> Mode

Request --> Complexity

Mode --> Workflow

Complexity --> Workflow
```

------------------------------------------------------------------------

# 12. Combined Decision Matrix

  Project Mode   Task Complexity   Workflow
  -------------- ----------------- ----------------------------
  Greenfield     Low               Quick
  Greenfield     Medium            Standard
  Greenfield     High              Mission
  Brownfield     Low               Quick + Context Check
  Brownfield     Medium            Standard + Impact Analysis
  Brownfield     High              Brownfield Mission

------------------------------------------------------------------------

# 13. Brownfield Mission Workflow

``` mermaid
flowchart LR

Understand["Understand Existing System"]

Analyze["Impact Analysis"]

Specify["Specify Change"]

Design["Design"]

Plan["Plan"]

Execute["Execute"]

Verify["Verify"]


Understand --> Analyze

Analyze --> Specify

Specify --> Design

Design --> Plan

Plan --> Execute

Execute --> Verify
```

------------------------------------------------------------------------

# 14. Situation View Extension

OSO Project View must display:

``` text
Project:

Payment System


Mode:

Brownfield


Reason:

Existing codebase detected


Current:

Implementation


Required Intelligence:

✓ CodeGraph

✓ Graphify

✓ Memory
```

------------------------------------------------------------------------

# 15. Design Impact

Adding Project Mode does not violate non-invasive principles.

OSO still:

-   does not own project truth;
-   does not modify plugins;
-   only changes capability selection.

------------------------------------------------------------------------

# Part 15 Summary

Project Mode Adaptation makes OSO suitable for real-world software
development.

The final model:

> Greenfield projects focus on creation. Brownfield projects focus on
> understanding before changing.

OSO adapts capability orchestration according to project reality.

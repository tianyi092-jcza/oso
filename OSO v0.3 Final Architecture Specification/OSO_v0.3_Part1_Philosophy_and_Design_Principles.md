# OSO v0.3 Final Architecture Specification

## Part 1：Philosophy & Design Principles

Version: v0.3 Final Draft

## 1. Overview

OSO（OpenCode Superpowers OmO Orchestration Layer）是一个非侵入式 AI
软件开发协调层。

OSO 不创造新的 AI Coding 能力，而是协调：

- OpenSpec
- Superpowers
- OmO
- CodeGraph
- Graphify
- opencode-agent-memory

形成统一、可控、可恢复的开发协作体系。

## 2. Commander Model

OSO 是指挥官，不是战士。

OSO 负责：

- 判断任务需要什么能力；
- 选择工作流；
- 组织信息传递；
- 汇总项目状态；
- 推荐下一步行动；
- 防止能力冲突。

```mermaid
flowchart TB

Commander["OSO Commander"]

OpenSpec["OpenSpec Specification"]
Superpowers["Superpowers Engineering"]
OmO["OmO Execution"]
CodeGraph["CodeGraph Intelligence"]
Graphify["Graphify Experience"]
Memory["Memory Context"]

Commander --> OpenSpec
Commander --> Superpowers
Commander --> OmO
Commander --> CodeGraph
Commander --> Graphify
Commander --> Memory
```

## 3. Non-Invasive Principle

OSO 不修改、不替代、不重构已有插件。

```mermaid
flowchart TB

User["Developer"]

OSO["OSO"]

OpenSpec["OpenSpec"]
Superpowers["Superpowers"]
OmO["OmO"]

User --> OSO

OSO --> OpenSpec
OSO --> Superpowers
OSO --> OmO
```

## 4. Explicit Activation Principle

没有 `/oso:*` 命令，OSO 不接管流程。

```mermaid
stateDiagram-v2

[*] --> NativeMode

NativeMode --> ManagedMode: /oso:*

ManagedMode --> NativeMode: exit
```

## 5. No Truth Creation Principle

OSO 不创造事实，只汇总事实。

```mermaid
flowchart TB

OpenSpec["OpenSpec Facts"]
Superpowers["Superpowers Facts"]
OmO["OmO Facts"]
CodeGraph["CodeGraph Facts"]
Graphify["Graphify Facts"]
Memory["Memory Facts"]

OSO["OSO Situation View"]

OpenSpec --> OSO
Superpowers --> OSO
OmO --> OSO
CodeGraph --> OSO
Graphify --> OSO
Memory --> OSO
```

## 6. Closed Feedback Loop

```mermaid
flowchart LR

Implement["Implement"]
Test["Test"]
Analyze["Analyze"]
Repair["Repair"]
Complete["Complete"]

Implement --> Test
Test --> Analyze
Analyze --> Repair
Repair --> Implement
Analyze --> Complete
```

## Final Definition

OSO 是一个非侵入式 AI 开发协调层。

它不替代 OpenSpec、Superpowers、OmO
等专业工具，而是在用户显式调用下，根据任务复杂度选择合适工作流，协调不同能力之间的信息传递和执行顺序，汇总项目状态，并帮助用户始终知道当前进度和下一步行动。

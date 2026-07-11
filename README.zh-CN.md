<div align="center">

# OSO

### OpenCode · Superpowers · OmO Orchestration Layer

**面向 AI 辅助软件开发的非侵入式、能力驱动协同层。**

<a href="./README.md">English</a> · <a href="./README.zh-CN.md">简体中文</a>

</div>

---

## 使用前提条件

> **使用完整 OSO 工作流前，请确保宿主环境已经安装并可用 OpenSpec、Superpowers、OmO、CodeGraph、Graphify，以及项目记忆插件 `opencode-agent-memory`。**

OSO 负责协调这些提供方，并不替代它们的能力。若缺少任意一个或多个提供方，依赖它们的阶段将无法产生有来源支撑的结果，任务可能停留在待处理状态，项目理解或验证能力也会削弱，进而影响工作流使用效果。启动 Mission 工作流前，请先确认上述提供方均已可用。

## 概览

OSO 将多个专业 AI 开发能力组织为一个可控、可观测、可恢复的工作流。它是**指挥者，而不是另一个编码 Agent**：各提供方仍负责自己的专业工作；OSO 负责选择能力、传递上下文、控制工作流边界，并说明当前状态与下一步建议。

OSO 用于协调 OpenSpec、Superpowers、OmO、CodeGraph、Graphify 与项目记忆系统。它不修改、不替代，也不依赖这些工具的内部实现。

## 设计原则

- **显式激活**：仅在执行 `/oso:*` 命令后介入编排。
- **非侵入式集成**：提供方细节全部隔离在适配器之后。
- **能力驱动路由**：OSO 请求 `specification.design` 等抽象能力，而不是调用插件内部命令。
- **外部系统拥有事实**：OSO 保存编排元数据和派生视图，不建立第二份项目事实来源。
- **用户控制阶段切换**：阶段内可以自动循环；重要阶段之间必须经过确认。
- **证据优先**：只有产物与验证证据齐备，阶段才可完成。

## 架构

```mermaid
flowchart TB
    User[开发者] --> Commands["/oso:* 命令"]
    Commands --> Runtime[OSO 工作流运行时]

    subgraph Control["OSO 控制平面"]
        Runtime --> Workflow[工作流引擎]
        Runtime --> Router[能力路由器]
        Runtime --> Handoff[交接管理器]
        Runtime --> View[态势视图]
    end

    Router --> Adapters[提供方适配器]
    Adapters --> Providers["OpenSpec · Superpowers · OmO · CodeGraph · Graphify · Memory"]
```

## 已实现内容

- TypeScript CLI 与 `/oso:*` 命令解析
- Quick、Standard、Mission 三套 YAML 工作流
- Greenfield / Brownfield 项目模式识别
- 能力路由、职责边界与最小权限 Capability Lease
- 工作流持久化、交接合同、审计日志、项目态势视图与恢复机制
- 面向真实工具集成的 `ProviderAdapter` 契约
- 覆盖命令、确认边界、Brownfield 路由、完成流程和未接入提供方安全行为的自动化测试

## 工作流配置

| 配置 | 适用场景 | 流程 |
| --- | --- | --- |
| Quick | 小范围、独立修改 | 执行 → 验证 |
| Standard | 常规功能开发 | 探索 → 设计 → 实现 → 验证 |
| Mission | 复杂或跨模块变更 | 探索 → 规格 → 设计 → 计划 → 实现 → 验证 |

对于 Brownfield 项目，OSO 会强化代码智能、历史信息和上下文能力的要求；在设计或重大修改前先理解现有系统，而不是将其当作空白项目处理。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `/oso:start <目标>` | 按默认配置启动工作流。 |
| `/oso:mission <目标>` | 启动完整的 Mission 工作流。 |
| `/oso:quick <目标>` | 启动小修改工作流。 |
| `/oso:status [任务 ID]` | 查看当前或指定任务状态。 |
| `/oso:map [任务 ID]` | 生成带来源归属的项目态势视图。 |
| `/oso:next [任务 ID]` | 查看推荐的下一步操作。 |
| `/oso:resume [任务 ID] --confirm` | 恢复执行；`--confirm` 用于确认待切换的阶段。 |
| `/oso:analyze-project` | 识别 Greenfield 或 Brownfield 项目模式。 |

## 快速开始

**环境要求：** Git，以及 Node.js 20 或更高版本。新环境建议安装当前 [Node.js LTS 版本](https://nodejs.org/en/download)。

### Windows PowerShell

先安装 Git 和 Node.js LTS 安装包，然后重新打开 PowerShell，确认工具已可用：

```powershell
git --version
node --version
npm --version
```

在 PR 合并到 `main` 之前，可按以下方式测试当前开发分支：

```powershell
git clone --branch agent/implement-oso-workflow --single-branch https://github.com/tianyi092-jcza/oso.git
Set-Location oso
npm ci
npm test
npm run start -- /oso:analyze-project
```

PR 合并后，测试默认分支：

```powershell
git clone https://github.com/tianyi092-jcza/oso.git
Set-Location oso
npm ci
npm test
```

### Linux：Debian / Ubuntu

使用系统包管理器安装 Git 和 curl，再使用适合 Bash、Zsh 的 [nvm](https://github.com/nvm-sh/nvm) 安装 Node.js：

```bash
sudo apt update
sudo apt install -y git curl
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.5/install.sh | bash

# 重新打开终端；或在当前 Shell 加载 nvm：
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
nvm install --lts
nvm use --lts

git clone --branch agent/implement-oso-workflow --single-branch https://github.com/tianyi092-jcza/oso.git
cd oso
npm ci
npm test
```

### Linux：Fedora / RHEL / Arch 及其他发行版

先通过当前发行版的包管理器安装 `git` 与 `curl`，再执行上方相同的 nvm 与仓库克隆命令。

```bash
# Fedora / RHEL 系发行版
sudo dnf install -y git curl

# Arch Linux
sudo pacman -S --needed git curl
```

`nvm` 支持 Bash、Zsh、Dash、Ksh 等 POSIX 兼容 Shell。Fish 用户请用发行版包管理器或 Fish 兼容版本管理器安装 Node.js，然后从 `git clone` 步骤继续。

### 在干净目录中测试 OSO

在克隆出的仓库内执行命令，验证的是 OSO 项目本身。若要模拟一个新项目的实际体验，请先构建 OSO，再从独立目录调用其 CLI：

```powershell
# PowerShell：在包含 oso 克隆目录的父目录中执行
New-Item -ItemType Directory -Force oso-sandbox | Out-Null
Set-Location oso-sandbox
node ..\oso\dist\src\cli.js /oso:analyze-project
node ..\oso\dist\src\cli.js /oso:quick "测试一个小修改"
```

```bash
# Bash/Zsh：在包含 oso 克隆目录的父目录中执行
mkdir -p oso-sandbox && cd oso-sandbox
node ../oso/dist/src/cli.js /oso:analyze-project
node ../oso/dist/src/cli.js /oso:quick "测试一个小修改"
```

第二条命令会在沙箱目录创建 `.oso/`，并提示 OmO 适配器尚未连接。这是预期的安全行为：在接入真实提供方之前，OSO 保存可恢复任务，但绝不伪造执行证据。

### 可选：安装本地 CLI 命令

在克隆出的 `oso` 仓库中执行 `npm link`，即可将 `oso` 命令加入当前用户的 PATH，之后可在其他项目目录中直接调用：

```powershell
Set-Location oso
npm link
Set-Location ..\oso-sandbox
oso /oso:analyze-project
```

首次执行有状态命令时，只会在项目中创建 OSO 自己的 `.oso/` 元数据目录：

```text
.oso/
├── config.yaml
├── workflows/
├── state/workflows/
├── handoffs/
├── logs/audit.jsonl
└── snapshots/
```

`.oso/` 已被 Git 忽略，保存的是协调状态，而非代码或外部工具的事实数据。

## 提供方集成

默认适配器采取安全降级策略：未接入真实提供方时，任务会保持**可恢复**，但不会伪造文件、测试结果或完成证据。要连接真实的 OpenSpec、Superpowers、OmO、CodeGraph、Graphify 或 Memory，只需通过 `AdapterRegistry` 注册对应的 `ProviderAdapter` 实现。

```ts
interface ProviderAdapter {
  readonly providerName: string;
  getCapabilities(): string[];
  getStatus(): Promise<ProviderStatus>;
  execute(request: CapabilityRequest): Promise<CapabilityResult>;
}
```

运行时负责阶段切换与状态持久化；适配器负责提供方 API、输入转换、输出标准化、版本兼容与错误转换。

## 开发与测试

```powershell
npm run build
npm test
```

测试使用确定性适配器，无需安装或调用外部 AI 工具。

## 架构文档

冻结版 v0.3 架构文档位于 [OSO v0.3 Final Architecture Specification](./OSO%20v0.3%20Final%20Architecture%20Specification/)。建议从以下文档开始阅读：

- [架构 README](./OSO%20v0.3%20Final%20Architecture%20Specification/OSO_v0.3_README.md)
- [文档索引与执行摘要](./OSO%20v0.3%20Final%20Architecture%20Specification/OSO_v0.3_Document_Index_and_Executive_Summary.md)
- [工程设计总览](./OSO%20v0.3%20Final%20Architecture%20Specification/OSO_v0.3_Part18_Engineering_Design_Overview.md)

## 版本说明

OSO 的发布版本从 **v0.1.0** 开始。**OSO v0.3 Final Architecture Specification** 中的 `v0.3` 表示已冻结的架构与 Schema 设计版本，并不是当前工作流的发布版本。

## 许可证

当前尚未指定许可证；在发布或分发项目之前，请补充许可证文件。

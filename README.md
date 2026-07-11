<div align="center">

# OSO

### OpenCode · Superpowers · OmO Orchestration Layer

**A non-invasive, capability-based coordination layer for AI-assisted software development.**

<a href="./README.md">English</a> · <a href="./README.zh-CN.md">简体中文</a>

</div>

---

## Prerequisite

> **Before using the full OSO workflow, ensure the host environment already has OpenSpec, Superpowers, OmO, CodeGraph, Graphify, and the `opencode-agent-memory` project-memory plugin installed and available.**

OSO coordinates these providers; it does not replace their capabilities. If one or more providers are absent, the stages that depend on them cannot produce source-backed results. This can leave a mission pending, weaken project understanding or verification, and reduce the effectiveness of the workflow. Verify all required providers before starting a Mission workflow.

## Overview

OSO coordinates specialized AI development capabilities as one controlled, observable, and recoverable workflow. It is the **conductor, not another coding agent**: providers retain ownership of their work while OSO selects capabilities, transfers context, controls workflow boundaries, and recommends the next action.

OSO is designed to coordinate OpenSpec, Superpowers, OmO, CodeGraph, Graphify, and project-memory systems without modifying, replacing, or depending on their internal implementations.

## Principles

- **Explicit activation** — orchestration begins only through `/oso:*` commands.
- **Non-invasive integration** — provider-specific behavior is isolated behind adapters.
- **Capability-based routing** — OSO requests `specification.design`, not plugin-internal commands.
- **External truth ownership** — OSO stores workflow metadata and derived views, never a competing source of project truth.
- **Human-controlled transitions** — work may loop automatically within a stage; major stage changes require confirmation.
- **Evidence before completion** — a stage completes only after the required artifacts and evidence are present.

## Architecture

```mermaid
flowchart TB
    User[Developer] --> Commands["/oso:* commands"]
    Commands --> Runtime[OSO workflow runtime]

    subgraph Control["OSO control plane"]
        Runtime --> Workflow[Workflow engine]
        Runtime --> Router[Capability router]
        Runtime --> Handoff[Handoff manager]
        Runtime --> View[Situation view]
    end

    Router --> Adapters[Provider adapters]
    Adapters --> Providers["OpenSpec · Superpowers · OmO · CodeGraph · Graphify · Memory"]
```

## Included implementation

- TypeScript CLI and `/oso:*` command parser
- YAML definitions for **Quick**, **Standard**, and **Mission** workflows
- Greenfield/Brownfield project-mode detection
- Capability routing, responsibility boundaries, and least-authority capability leases
- Persisted workflow state, handoff contracts, audit logs, situation views, and resume support
- A `ProviderAdapter` contract for real provider integrations
- Runtime tests covering command parsing, confirmation boundaries, Brownfield routing, completion, and safe unavailable-provider behavior

## Workflow profiles

| Profile | Use case | Flow |
| --- | --- | --- |
| Quick | Small, isolated change | Execute → Verify |
| Standard | Normal feature | Explore → Design → Implement → Verify |
| Mission | Complex or cross-module change | Explore → Specify → Design → Plan → Implement → Verify |

For Brownfield work, OSO raises the required level of code intelligence, history, and context. It requests system understanding before design or major modification rather than treating an existing system like a blank slate.

## Commands

| Command | Purpose |
| --- | --- |
| `/oso:start <objective>` | Start the default workflow profile. |
| `/oso:mission <objective>` | Start the full Mission workflow. |
| `/oso:quick <objective>` | Start a small-change workflow. |
| `/oso:status [mission-id]` | Show the active or named mission state. |
| `/oso:map [mission-id]` | Build a provider-attributed situation view. |
| `/oso:next [mission-id]` | Show the workflow's recommended next action. |
| `/oso:resume [mission-id] --confirm` | Continue work; `--confirm` approves a pending stage transition. |
| `/oso:analyze-project` | Detect Greenfield or Brownfield project mode. |

## Getting started

**Requirements:** Git and Node.js 20 or later. Use the current [Node.js LTS release](https://nodejs.org/en/download) for a new environment.

### Windows PowerShell

Install Git and the Node.js LTS installer, then open a new PowerShell window and verify the tools:

```powershell
git --version
node --version
npm --version
```

To test the branch before it is merged into `main`:

```powershell
git clone --branch agent/implement-oso-workflow --single-branch https://github.com/tianyi092-jcza/oso.git
Set-Location oso
npm ci
npm test
npm run start -- /oso:analyze-project
```

After the pull request has been merged, clone the default branch instead:

```powershell
git clone https://github.com/tianyi092-jcza/oso.git
Set-Location oso
npm ci
npm test
```

### Linux — Debian and Ubuntu

Install Git and curl using the distribution package manager. Install Node.js with [nvm](https://github.com/nvm-sh/nvm), which is suitable for Bash and Zsh environments.

```bash
sudo apt update
sudo apt install -y git curl
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.5/install.sh | bash

# Open a new shell, or load nvm in the current shell:
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
nvm install --lts
nvm use --lts

git clone --branch agent/implement-oso-workflow --single-branch https://github.com/tianyi092-jcza/oso.git
cd oso
npm ci
npm test
```

### Linux — Fedora, RHEL, Arch, and other distributions

Install `git` and `curl` with your distribution package manager, then use the same nvm and repository commands above.

```bash
# Fedora / RHEL-family systems
sudo dnf install -y git curl

# Arch Linux
sudo pacman -S --needed git curl
```

`nvm` works in POSIX-compatible shells such as Bash, Zsh, Dash, and Ksh. If you use Fish, install Node.js with your distribution package manager or another Fish-compatible version manager, then continue from `git clone`.

### Test OSO against a clean target directory

Running commands inside the cloned repository validates OSO itself. To see what a new project experiences, build OSO once, then execute its CLI from a separate directory:

```powershell
# PowerShell, from the directory containing the cloned oso repository
New-Item -ItemType Directory -Force oso-sandbox | Out-Null
Set-Location oso-sandbox
node ..\oso\dist\src\cli.js /oso:analyze-project
node ..\oso\dist\src\cli.js /oso:quick "test a small change"
```

```bash
# Bash/Zsh, from the directory containing the cloned oso repository
mkdir -p oso-sandbox && cd oso-sandbox
node ../oso/dist/src/cli.js /oso:analyze-project
node ../oso/dist/src/cli.js /oso:quick "test a small change"
```

The second command creates `.oso/` in the sandbox and then reports the OmO adapter as unavailable. That is the expected safe behavior until real provider adapters are connected: OSO persists a resumable mission but never fabricates execution evidence.

### Optional: install the local CLI command

From the cloned `oso` repository, run `npm link`. The `oso` command then becomes available in the current user's PATH and can be called from another project:

```powershell
Set-Location oso
npm link
Set-Location ..\oso-sandbox
oso /oso:analyze-project
```

The first stateful command creates only OSO-owned metadata in `.oso/`:

```text
.oso/
├── config.yaml
├── workflows/
├── state/workflows/
├── handoffs/
├── logs/audit.jsonl
└── snapshots/
```

`.oso/` is intentionally ignored by Git. It contains coordination state, not source-code or provider-owned truth.

## Provider integration

The default adapters are deliberately safe: an unavailable provider leaves a mission **resumable** and does not invent artifacts, test results, or evidence. To invoke a real provider, register an implementation of `ProviderAdapter` through `AdapterRegistry`.

```ts
interface ProviderAdapter {
  readonly providerName: string;
  getCapabilities(): string[];
  getStatus(): Promise<ProviderStatus>;
  execute(request: CapabilityRequest): Promise<CapabilityResult>;
}
```

The runtime owns stage transitions and persistence. Each adapter owns provider-specific APIs, input translation, output normalization, version compatibility, and error translation.

## Development

```powershell
npm run build
npm test
```

Tests use adapters with deterministic responses; external tools are never required to run the test suite.

## Architecture specification

The frozen v0.3 architecture is included in [OSO v0.3 Final Architecture Specification](./OSO%20v0.3%20Final%20Architecture%20Specification/). Start with:

- [Architecture README](./OSO%20v0.3%20Final%20Architecture%20Specification/OSO_v0.3_README.md)
- [Document index and executive summary](./OSO%20v0.3%20Final%20Architecture%20Specification/OSO_v0.3_Document_Index_and_Executive_Summary.md)
- [Engineering design overview](./OSO%20v0.3%20Final%20Architecture%20Specification/OSO_v0.3_Part18_Engineering_Design_Overview.md)

## Versioning

OSO releases begin at **v0.1.0**. The `v0.3` label in **OSO v0.3 Final Architecture Specification** identifies the frozen architecture and schema design revision; it is not the release version of this workflow.

## License

No license has been specified yet. Add a license before distributing the project.

# OSO v0.3 workflow kernel

This repository implements the OSO v0.3 orchestration kernel: explicit `/oso:*` commands, YAML workflow profiles, capability routing and leases, persisted workflow state, handoffs, a situation view, confirmation boundaries, and resumable execution.

It deliberately does not emulate OpenSpec, Superpowers, OmO, CodeGraph, Graphify, or Memory. The default adapters report an unavailable provider and leave the mission resumable, so OSO never invents provider results or evidence. A host integration injects real `ProviderAdapter` implementations through `AdapterRegistry`.

## Run

```powershell
npm install
npm test
npm run start -- /oso:analyze-project
npm run start -- /oso:quick "fix button style"
npm run start -- /oso:status
```

The first stateful command creates only `.oso/` metadata in the target project. Continue a completed stage with:

```powershell
npm run start -- /oso:resume <mission-id> --confirm
```

## Integration seam

Register a `ProviderAdapter` for each real provider. It exposes its supported capabilities, returns normalized `ProviderStatus`, and converts each `CapabilityRequest` into a `CapabilityResult`. The runtime owns workflow transitions; adapters own provider-specific integration.

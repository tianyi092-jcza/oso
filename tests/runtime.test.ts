import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";
import type { CapabilityRequest, CapabilityResult, ProviderAdapter, ProviderStatus } from "../src/types.js";
import { AdapterRegistry } from "../src/core/adapters.js";
import { OsoRuntime } from "../src/core/runtime.js";
import { parseCommand } from "../src/commands.js";

const packageRoot = resolve(process.cwd());

class SuccessfulAdapter implements ProviderAdapter {
  constructor(public readonly providerName: string, private readonly capabilities: string[]) {}
  getCapabilities(): string[] { return this.capabilities; }
  async getStatus(): Promise<ProviderStatus> { return { available: true, capabilities: this.capabilities, version: "test" }; }
  async execute(request: CapabilityRequest): Promise<CapabilityResult> {
    return {
      capability: request.capability,
      provider: this.providerName,
      status: "completed",
      artifacts: [{ path: `${request.capability}.artifact` }],
      evidence: [{ kind: request.capability, status: "passed" }]
    };
  }
}

function registry(): AdapterRegistry {
  const result = new AdapterRegistry();
  result.register(new SuccessfulAdapter("openspec", ["specification.requirement", "specification.design", "specification.task", "specification.validation"]));
  result.register(new SuccessfulAdapter("superpowers", ["engineering.discovery", "engineering.planning", "engineering.tdd", "engineering.review", "engineering.verification"]));
  result.register(new SuccessfulAdapter("omo", ["execution.single", "execution.team", "execution.parallel"]));
  result.register(new SuccessfulAdapter("codegraph", ["system.understanding", "code.impact"]));
  result.register(new SuccessfulAdapter("graphify", ["history.search"]));
  result.register(new SuccessfulAdapter("memory", ["context.project"]));
  return result;
}

async function fixture(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "oso-runtime-"));
  await mkdir(join(root, "src"));
  await writeFile(join(root, "package.json"), "{}\n");
  return root;
}

test("command parser supports slash commands, targets, and confirmation", () => {
  assert.deepEqual(parseCommand(["/oso:resume", "payment", "--confirm"]), {
    name: "resume",
    target: "payment",
    confirmed: true
  });
  assert.equal(parseCommand(["/oso:quick", "^Fix^", "button"]).target, "Fix button");
});

test("mission uses brownfield intelligence and waits at confirmation boundaries", async (t) => {
  const root = await fixture();
  t.after(() => rm(root, { recursive: true, force: true }));
  const runtime = new OsoRuntime({ root, packageRoot, registry: registry() });
  const started = await runtime.start("Add payment idempotency", "mission");
  assert.equal(started.projectMode, "brownfield");
  assert.equal(started.currentStage, "specify");
  assert.equal(started.status, "waiting_confirmation");
  assert.deepEqual(started.completedStages, ["explore"]);
  assert.ok(started.lease === undefined || started.lease.allowed.length > 0);
  const waiting = await runtime.resume(started.missionId);
  assert.equal(waiting?.status, "waiting_confirmation");
  const specified = await runtime.resume(started.missionId, true);
  assert.equal(specified?.currentStage, "design");
  assert.equal(specified?.status, "waiting_confirmation");
});

test("quick workflow completes after explicit stage transition", async (t) => {
  const root = await fixture();
  t.after(() => rm(root, { recursive: true, force: true }));
  const runtime = new OsoRuntime({ root, packageRoot, registry: registry() });
  const started = await runtime.start("Fix button color", "quick");
  assert.equal(started.currentStage, "verify");
  assert.equal(started.status, "waiting_confirmation");
  const complete = await runtime.resume(started.missionId, true);
  assert.equal(complete?.status, "completed");
  assert.deepEqual(complete?.completedStages, ["execute", "verify"]);
});

test("unconnected providers leave the workflow resumable without fabricating evidence", async (t) => {
  const root = await fixture();
  t.after(() => rm(root, { recursive: true, force: true }));
  const runtime = new OsoRuntime({ root, packageRoot });
  const state = await runtime.start("Connect provider", "quick");
  assert.equal(state.status, "running");
  assert.equal(state.completedStages.length, 0);
  assert.equal(state.evidence.length, 0);
  assert.match(state.pendingActions[0]?.purpose ?? "", /not connected/i);
});

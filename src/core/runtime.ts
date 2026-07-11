import { appendFile, access, readdir } from "node:fs/promises";
import { constants } from "node:fs";
import { join } from "node:path";
import type { Action, CapabilityResult, Profile, ProjectMode, WorkflowDefinition, WorkflowStage, WorkflowState } from "../types.js";
import { defaultAdapters, AdapterRegistry } from "./adapters.js";
import { packagedWorkflowDirectory, loadConfig } from "./config.js";
import { copyDirectory, ensureDirectory, osoPath, writeJson } from "./files.js";
import { HandoffManager } from "./handoff.js";
import { CapabilityRouter } from "./router.js";
import { createSituationView, deriveActions } from "./situation.js";
import { StateManager } from "./state.js";
import { currentStage, loadWorkflow, nextStage } from "./workflow.js";

export interface RuntimeOptions {
  root: string;
  packageRoot: string;
  registry?: AdapterRegistry;
}

export class OsoRuntime {
  private readonly root: string;
  private readonly workflowDirectory: string;
  private readonly registry: AdapterRegistry;
  private readonly router = new CapabilityRouter();
  private readonly handoffs = new HandoffManager();
  private readonly state: StateManager;

  constructor(options: RuntimeOptions) {
    this.root = options.root;
    this.workflowDirectory = osoPath(options.root, "workflows");
    this.registry = options.registry ?? new AdapterRegistry();
    if (!options.registry) defaultAdapters().forEach((adapter) => this.registry.register(adapter));
    this.state = new StateManager(options.root);
    this.packageRoot = options.packageRoot;
  }

  private readonly packageRoot: string;

  async initialize(): Promise<void> {
    await loadConfig(this.root);
    try {
      await access(this.workflowDirectory, constants.F_OK);
    } catch {
      await copyDirectory(packagedWorkflowDirectory(this.packageRoot), this.workflowDirectory);
    }
    await Promise.all(["state/workflows", "handoffs", "logs", "snapshots"].map((directory) => ensureDirectory(osoPath(this.root, directory))));
  }

  async analyzeProject(): Promise<{ mode: ProjectMode; reasons: string[] }> {
    const entries = await readdir(this.root, { withFileTypes: true });
    const relevant = entries.filter((entry) => entry.name !== ".oso" && entry.name !== "node_modules" && entry.name !== "dist");
    const codeSignals = relevant.filter((entry) => entry.isDirectory() && ["src", "lib", "app", "tests", "test", ".git"].includes(entry.name)).map((entry) => entry.name);
    const manifest = relevant.some((entry) => entry.isFile() && ["package.json", "pyproject.toml", "go.mod", "Cargo.toml"].includes(entry.name));
    const mode: ProjectMode = codeSignals.length > 0 || manifest ? "brownfield" : "greenfield";
    return { mode, reasons: mode === "brownfield" ? ["Existing project signals detected", ...codeSignals, ...(manifest ? ["project manifest"] : [])] : ["No existing codebase or project manifest detected"] };
  }

  async start(objective: string, profile?: Profile, missionId?: string): Promise<WorkflowState> {
    await this.initialize();
    if (!objective.trim()) throw new Error("An objective is required to start a workflow.");
    const config = await loadConfig(this.root);
    const selectedProfile = profile ?? config.default_profile;
    const workflow = await loadWorkflow(this.workflowDirectory, selectedProfile);
    const analysis = await this.analyzeProject();
    const id = missionId ?? this.slug(objective);
    if (await this.state.load(id)) throw new Error(`Mission '${id}' already exists. Use /oso:resume ${id}.`);
    const first = workflow.stages[0];
    if (!first) throw new Error(`Workflow '${workflow.name}' has no stages.`);
    const workflowState: WorkflowState = {
      missionId: id,
      objective,
      workflowId: workflow.name,
      projectMode: analysis.mode,
      currentStage: first.id,
      status: "running",
      completedStages: [],
      pendingActions: [],
      artifacts: [],
      evidence: [],
      updatedAt: new Date().toISOString()
    };
    await this.audit("workflow.started", { missionId: id, workflow: workflow.name, projectMode: analysis.mode });
    return this.execute(workflow, workflowState);
  }

  async resume(missionId?: string, confirmed = false): Promise<WorkflowState | undefined> {
    await this.initialize();
    const loaded = missionId ? await this.state.load(missionId) : await this.state.loadActive();
    if (!loaded || loaded.status === "completed") return loaded;
    const workflow = await loadWorkflow(this.workflowDirectory, loaded.workflowId);
    if (loaded.status === "waiting_confirmation" && !confirmed) return this.persist(loaded);
    loaded.status = "running";
    await this.audit("workflow.resumed", { missionId: loaded.missionId, confirmed });
    return this.execute(workflow, loaded);
  }

  async getStatus(missionId?: string): Promise<WorkflowState | undefined> {
    await this.initialize();
    return missionId ? this.state.load(missionId) : this.state.loadActive();
  }

  async situation(missionId?: string) {
    const state = await this.getStatus(missionId);
    const analysis = state ? { mode: state.projectMode } : await this.analyzeProject();
    return createSituationView(this.root.split(/[\\/]/).filter(Boolean).at(-1) ?? "project", analysis.mode, state, await this.registry.statuses());
  }

  private async execute(workflow: WorkflowDefinition, workflowState: WorkflowState): Promise<WorkflowState> {
    const stage = currentStage(workflow, workflowState);
    const plan = this.router.resolve(stage, workflowState.projectMode);
    workflowState.lease = this.router.lease(plan);
    const context = this.handoffs.packet(workflowState.objective, workflowState.artifacts, [], stage.completionCriteria ?? []);
    const results = await Promise.all(plan.allowed.map((capability) => this.executeCapability(capability, workflowState, context)));
    const pending = results.find((result) => result.status === "pending");
    const failed = results.find((result) => result.status === "failed");
    workflowState.artifacts.push(...results.flatMap((result) => result.artifacts));
    workflowState.evidence.push(...results.flatMap((result) => result.evidence));
    if (pending) {
      workflowState.status = "running";
      workflowState.pendingActions = [{ command: `/oso:resume ${workflowState.missionId}`, purpose: pending.reason ?? `Complete ${stage.name} through its connected provider.`, requiresConfirmation: false }];
      await this.audit("stage.pending_provider", { missionId: workflowState.missionId, stage: stage.id, provider: pending.provider });
      return this.persist(workflowState);
    }
    if (failed) return this.handleFailure(workflow, workflowState, stage, failed);
    workflowState.completedStages.push(stage.id);
    const following = nextStage(workflow, stage.id);
    const handoff = this.handoffs.create(stage, following, context);
    workflowState.lastHandoff = handoff;
    await writeJson(osoPath(this.root, "handoffs", `${handoff.fromStage}-to-${handoff.toStage ?? "complete"}.json`), handoff);
    if (!following) {
      workflowState.status = "completed";
      workflowState.pendingActions = deriveActions(workflowState);
      await this.audit("workflow.completed", { missionId: workflowState.missionId });
      return this.persist(workflowState);
    }
    workflowState.currentStage = following.id;
    workflowState.status = "waiting_confirmation";
    workflowState.pendingActions = deriveActions(workflowState);
    await this.audit("stage.completed", { missionId: workflowState.missionId, stage: stage.id, next: following.id });
    return this.persist(workflowState);
  }

  private async executeCapability(capability: string, state: WorkflowState, context: Parameters<import("../types.js").ProviderAdapter["execute"]>[0]["context"]): Promise<CapabilityResult> {
    const adapter = this.registry.resolve(capability);
    if (!adapter) return { capability, provider: "unresolved", status: "failed", artifacts: [], evidence: [], reason: `No adapter provides ${capability}.`, recoverable: false };
    return adapter.execute({ capability, missionId: state.missionId, projectMode: state.projectMode, input: state.artifacts, context });
  }

  private async handleFailure(workflow: WorkflowDefinition, state: WorkflowState, stage: WorkflowStage, failure: CapabilityResult): Promise<WorkflowState> {
    const repairStage = stage.id === "verify" ? [...workflow.stages].slice(0, workflow.stages.findIndex((candidate) => candidate.id === stage.id)).reverse().find((candidate) => candidate.capabilities.some((capability) => capability.startsWith("execution."))) : undefined;
    if (repairStage && failure.recoverable !== false) {
      state.currentStage = repairStage.id;
      state.status = "running";
      state.pendingActions = [{ command: `/oso:resume ${state.missionId}`, purpose: `Repair required after failed verification: ${failure.reason ?? "provider failure"}.`, requiresConfirmation: false }];
      await this.audit("verification.failed", { missionId: state.missionId, stage: stage.id, repairStage: repairStage.id });
    } else {
      state.status = "failed";
      state.pendingActions = [{ command: `/oso:resume ${state.missionId}`, purpose: failure.reason ?? `Resolve failure in ${stage.name}.`, requiresConfirmation: false }];
      await this.audit("stage.failed", { missionId: state.missionId, stage: stage.id, provider: failure.provider });
    }
    return this.persist(state);
  }

  private async persist(state: WorkflowState): Promise<WorkflowState> {
    state.updatedAt = new Date().toISOString();
    await this.state.save(state);
    return state;
  }

  private async audit(event: string, data: Record<string, unknown>): Promise<void> {
    await ensureDirectory(osoPath(this.root, "logs"));
    await appendFile(join(osoPath(this.root, "logs"), "audit.jsonl"), `${JSON.stringify({ event, timestamp: new Date().toISOString(), ...data })}\n`, "utf8");
  }

  private slug(objective: string): string {
    const slug = objective.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return slug || `mission-${Date.now()}`;
  }
}

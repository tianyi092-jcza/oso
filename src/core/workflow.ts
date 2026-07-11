import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";
import type { WorkflowDefinition, WorkflowStage } from "../types.js";

function validateStage(value: unknown): WorkflowStage {
  if (!value || typeof value !== "object") throw new Error("Workflow stage must be an object.");
  const stage = value as Partial<WorkflowStage>;
  if (!stage.id || !stage.name || !Array.isArray(stage.capabilities)) {
    throw new Error("Workflow stage requires id, name, and capabilities.");
  }
  return {
    id: stage.id,
    name: stage.name,
    capabilities: stage.capabilities,
    inputs: stage.inputs ?? [],
    outputs: stage.outputs ?? [],
    requiresConfirmation: stage.requiresConfirmation ?? true,
    completionCriteria: stage.completionCriteria ?? []
  };
}

export async function loadWorkflow(directory: string, profile: string): Promise<WorkflowDefinition> {
  const file = join(directory, `${profile}.yaml`);
  const parsed = parse(await readFile(file, "utf8")) as Partial<WorkflowDefinition>;
  if (!parsed.name || !parsed.profile || !Array.isArray(parsed.stages)) {
    throw new Error(`Invalid workflow definition: ${file}`);
  }
  return { ...parsed, stages: parsed.stages.map(validateStage) } as WorkflowDefinition;
}

export async function availableWorkflows(directory: string): Promise<string[]> {
  const entries = await readdir(directory);
  return entries.filter((entry) => entry.endsWith(".yaml")).map((entry) => entry.slice(0, -5));
}

export function currentStage(workflow: WorkflowDefinition, state: { currentStage: string }): WorkflowStage {
  const stage = workflow.stages.find((candidate) => candidate.id === state.currentStage);
  if (!stage) throw new Error(`Unknown stage ${state.currentStage} in ${workflow.name}.`);
  return stage;
}

export function nextStage(workflow: WorkflowDefinition, stageId: string): WorkflowStage | undefined {
  const index = workflow.stages.findIndex((stage) => stage.id === stageId);
  return index < 0 ? undefined : workflow.stages[index + 1];
}

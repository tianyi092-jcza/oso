import type { Action, ProviderStatus, SituationView, WorkflowState } from "../types.js";

export function deriveActions(state: WorkflowState | undefined): Action[] {
  if (!state) return [{ command: "/oso:start <objective>", purpose: "Start an OSO-managed workflow.", requiresConfirmation: false }];
  if (state.status === "completed") return [{ command: "/oso:start <objective>", purpose: "Start another workflow.", requiresConfirmation: false }];
  if (state.status === "waiting_confirmation") {
    return [{ command: `/oso:resume ${state.missionId} --confirm`, purpose: `Approve transition to ${state.currentStage}.`, requiresConfirmation: true }];
  }
  return [{ command: `/oso:resume ${state.missionId}`, purpose: `Resume stage ${state.currentStage}.`, requiresConfirmation: false }];
}

export function createSituationView(projectName: string, projectMode: WorkflowState["projectMode"], mission: WorkflowState | undefined, providers: Record<string, ProviderStatus>): SituationView {
  return {
    projectName,
    projectMode,
    mission,
    providers,
    recommendations: deriveActions(mission),
    generatedAt: new Date().toISOString()
  };
}

import { randomUUID } from "node:crypto";
import type { Artifact, ContextPacket, HandoffContract, WorkflowStage } from "../types.js";

export class HandoffManager {
  create(from: WorkflowStage, to: WorkflowStage | undefined, context: ContextPacket): HandoffContract {
    return {
      id: randomUUID(),
      fromStage: from.id,
      toStage: to?.id,
      purpose: to ? `Transfer verified context from ${from.name} to ${to.name}.` : `Record final evidence from ${from.name}.`,
      inputs: context.artifacts,
      expectedOutputs: (to?.outputs ?? []).map((path) => ({ path })),
      constraints: context.constraints,
      requiresConfirmation: to?.requiresConfirmation ?? false,
      createdAt: new Date().toISOString()
    };
  }

  packet(objective: string, artifacts: Artifact[], constraints: string[], verificationCriteria: string[]): ContextPacket {
    return { objective, artifacts, constraints, previousResults: [], verificationCriteria };
  }
}

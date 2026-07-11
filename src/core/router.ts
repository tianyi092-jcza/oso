import type { CapabilityLease, CapabilityPlan, ProjectMode, WorkflowStage } from "../types.js";

export class CapabilityRouter {
  resolve(stage: WorkflowStage, projectMode: ProjectMode): CapabilityPlan {
    const required = [...stage.capabilities];
    if (projectMode === "brownfield") {
      if (stage.id === "explore" && !required.includes("system.understanding")) required.unshift("system.understanding");
      if (["design", "implement", "verify"].includes(stage.id) && !required.includes("code.impact")) required.unshift("code.impact");
      if (["explore", "design"].includes(stage.id) && !required.includes("history.search")) required.unshift("history.search");
      if (stage.id === "explore" && !required.includes("context.project")) required.push("context.project");
    }
    return {
      stage: stage.id,
      allowed: required,
      readonly: ["specification.requirement", "specification.design", "specification.task"].filter((capability) => !required.includes(capability)),
      blocked: ["workflow.override"]
    };
  }

  lease(plan: CapabilityPlan): CapabilityLease {
    return { allowed: plan.allowed, readonly: plan.readonly, blocked: plan.blocked };
  }
}

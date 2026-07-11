import type { WorkflowState } from "../types.js";
import { osoPath, readJson, writeJson } from "./files.js";

export class StateManager {
  constructor(private readonly root: string) {}

  private statePath(missionId: string): string {
    return osoPath(this.root, "state", "workflows", `${missionId}.json`);
  }

  async save(state: WorkflowState): Promise<void> {
    await writeJson(this.statePath(state.missionId), state);
    await writeJson(osoPath(this.root, "state", "active.json"), { missionId: state.missionId });
  }

  async load(missionId: string): Promise<WorkflowState | undefined> {
    return readJson<WorkflowState>(this.statePath(missionId));
  }

  async loadActive(): Promise<WorkflowState | undefined> {
    const active = await readJson<{ missionId: string }>(osoPath(this.root, "state", "active.json"));
    return active ? this.load(active.missionId) : undefined;
  }
}

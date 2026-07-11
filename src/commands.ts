import type { Profile, SituationView, WorkflowState } from "./types.js";
import { OsoRuntime } from "./core/runtime.js";

export interface ParsedCommand {
  name: string;
  target?: string;
  confirmed: boolean;
}

export function parseCommand(input: string[]): ParsedCommand {
  const [rawCommand, ...argumentsList] = input;
  const command = rawCommand?.replace(/^\/oso:/, "").replace(/^oso:/, "") ?? "";
  const confirmed = argumentsList.includes("--confirm");
  // npm on Windows can pass CMD quote escapes (^) through to a binary.
  const target = argumentsList.filter((argument) => argument !== "--confirm").join(" ").replace(/\^/g, "").trim() || undefined;
  if (!command) throw new Error("Use an OSO command, for example: /oso:start add payment support.");
  return { name: command, target, confirmed };
}

export type CommandResponse = WorkflowState | SituationView | { mode: string; reasons: string[] } | undefined;

export async function handleCommand(runtime: OsoRuntime, command: ParsedCommand): Promise<CommandResponse> {
  switch (command.name) {
    case "start":
      return runtime.start(requiredTarget(command), undefined);
    case "mission":
    case "quick":
      return runtime.start(requiredTarget(command), command.name satisfies Profile);
    case "status":
      return runtime.getStatus(command.target);
    case "map":
      return runtime.situation(command.target);
    case "next": {
      const state = await runtime.getStatus(command.target);
      return state;
    }
    case "resume":
      return runtime.resume(command.target, command.confirmed);
    case "analyze-project":
      return runtime.analyzeProject();
    default:
      throw new Error(`Unknown OSO command '${command.name}'.`);
  }
}

function requiredTarget(command: ParsedCommand): string {
  if (!command.target) throw new Error(`/oso:${command.name} requires an objective.`);
  return command.target;
}

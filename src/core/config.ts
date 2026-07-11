import { access, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import { join } from "node:path";
import { parse, stringify } from "yaml";
import type { OsoConfig } from "../types.js";
import { ensureDirectory, osoPath } from "./files.js";

export const defaultConfig: OsoConfig = {
  version: "0.3",
  activation: { mode: "explicit" },
  providers: {
    openspec: { enabled: true },
    superpowers: { enabled: true },
    omo: { enabled: true },
    codegraph: { enabled: true },
    graphify: { enabled: true },
    memory: { enabled: true }
  },
  default_profile: "standard"
};

export async function loadConfig(root: string): Promise<OsoConfig> {
  const path = osoPath(root, "config.yaml");
  try {
    await access(path, constants.F_OK);
  } catch {
    await ensureDirectory(osoPath(root));
    await writeFile(path, stringify(defaultConfig), "utf8");
    return defaultConfig;
  }
  const value = parse(await (await import("node:fs/promises")).readFile(path, "utf8")) as Partial<OsoConfig>;
  return {
    ...defaultConfig,
    ...value,
    activation: { ...defaultConfig.activation, ...value.activation },
    providers: { ...defaultConfig.providers, ...value.providers }
  };
}

export const packagedWorkflowDirectory = (packageRoot: string): string => join(packageRoot, "workflows");

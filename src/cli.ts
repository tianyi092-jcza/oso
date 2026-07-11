#!/usr/bin/env node
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { handleCommand, parseCommand } from "./commands.js";
import { OsoRuntime } from "./core/runtime.js";

const moduleDirectory = dirname(fileURLToPath(import.meta.url));
// Compiled output lives in dist/src, while workflows remain at the package root.
const packageRoot = resolve(moduleDirectory, "..", "..");
const runtime = new OsoRuntime({ root: process.cwd(), packageRoot });

try {
  const command = parseCommand(process.argv.slice(2));
  const result = await handleCommand(runtime, command);
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
} catch (error: unknown) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
}

import type { CapabilityRequest, CapabilityResult, ProviderAdapter, ProviderStatus } from "../types.js";

export class UnavailableAdapter implements ProviderAdapter {
  constructor(
    public readonly providerName: string,
    private readonly capabilities: string[]
  ) {}

  getCapabilities(): string[] {
    return this.capabilities;
  }

  async getStatus(): Promise<ProviderStatus> {
    return { available: false, capabilities: this.capabilities };
  }

  async execute(request: CapabilityRequest): Promise<CapabilityResult> {
    return {
      capability: request.capability,
      provider: this.providerName,
      status: "pending",
      artifacts: [],
      evidence: [],
      recoverable: true,
      reason: `${this.providerName} is not connected. Install or inject a provider adapter before executing ${request.capability}.`
    };
  }
}

export class AdapterRegistry {
  private readonly adapters: ProviderAdapter[] = [];

  register(adapter: ProviderAdapter): void {
    if (this.adapters.some((candidate) => candidate.providerName === adapter.providerName)) {
      throw new Error(`Provider adapter already registered: ${adapter.providerName}`);
    }
    this.adapters.push(adapter);
  }

  resolve(capability: string): ProviderAdapter | undefined {
    return this.adapters.find((adapter) => adapter.getCapabilities().includes(capability));
  }

  async statuses(): Promise<Record<string, ProviderStatus>> {
    const entries = await Promise.all(this.adapters.map(async (adapter) => [adapter.providerName, await adapter.getStatus()] as const));
    return Object.fromEntries(entries);
  }
}

export const defaultAdapters = (): ProviderAdapter[] => [
  new UnavailableAdapter("openspec", ["specification.requirement", "specification.design", "specification.task", "specification.validation"]),
  new UnavailableAdapter("superpowers", ["engineering.discovery", "engineering.planning", "engineering.tdd", "engineering.review", "engineering.verification"]),
  new UnavailableAdapter("omo", ["execution.single", "execution.team", "execution.parallel"]),
  new UnavailableAdapter("codegraph", ["system.understanding", "code.impact", "code.dependency", "code.scope", "code.validation"]),
  new UnavailableAdapter("graphify", ["history.search", "history.design", "history.debug"]),
  new UnavailableAdapter("memory", ["context.project", "context.checkpoint", "context.decision"])
];

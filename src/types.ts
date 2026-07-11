export type ProjectMode = "greenfield" | "brownfield";
export type Profile = "quick" | "standard" | "mission";
export type WorkflowStatus = "created" | "running" | "waiting_confirmation" | "completed" | "failed";
export type ResultStatus = "completed" | "failed" | "pending";

export interface Artifact {
  path: string;
  description?: string;
}

export interface Evidence {
  kind: string;
  status: "passed" | "failed" | "recorded";
  detail?: string;
}

export interface CapabilityRequest {
  capability: string;
  missionId: string;
  projectMode: ProjectMode;
  input: Artifact[];
  context: ContextPacket;
}

export interface CapabilityResult {
  capability: string;
  provider: string;
  status: ResultStatus;
  artifacts: Artifact[];
  evidence: Evidence[];
  reason?: string;
  recoverable?: boolean;
}

export interface ProviderStatus {
  available: boolean;
  version?: string;
  capabilities: string[];
  state?: unknown;
}

export interface ProviderAdapter {
  readonly providerName: string;
  getCapabilities(): string[];
  execute(request: CapabilityRequest): Promise<CapabilityResult>;
  getStatus(): Promise<ProviderStatus>;
}

export interface WorkflowStage {
  id: string;
  name: string;
  capabilities: string[];
  inputs?: string[];
  outputs?: string[];
  requiresConfirmation: boolean;
  completionCriteria?: string[];
}

export interface WorkflowDefinition {
  name: string;
  profile: Profile;
  project_mode?: ProjectMode;
  stages: WorkflowStage[];
}

export interface CapabilityLease {
  allowed: string[];
  readonly: string[];
  blocked: string[];
}

export interface CapabilityPlan extends CapabilityLease {
  stage: string;
}

export interface ContextPacket {
  objective: string;
  constraints: string[];
  artifacts: Artifact[];
  previousResults: Evidence[];
  verificationCriteria: string[];
}

export interface HandoffContract {
  id: string;
  fromStage: string;
  toStage?: string;
  purpose: string;
  inputs: Artifact[];
  expectedOutputs: Artifact[];
  constraints: string[];
  requiresConfirmation: boolean;
  createdAt: string;
}

export interface WorkflowState {
  missionId: string;
  objective: string;
  workflowId: string;
  projectMode: ProjectMode;
  currentStage: string;
  status: WorkflowStatus;
  completedStages: string[];
  pendingActions: Action[];
  artifacts: Artifact[];
  evidence: Evidence[];
  lease?: CapabilityLease;
  lastHandoff?: HandoffContract;
  updatedAt: string;
}

export interface Action {
  command: string;
  purpose: string;
  requiresConfirmation: boolean;
}

export interface SituationView {
  projectName: string;
  projectMode: ProjectMode;
  mission?: WorkflowState;
  providers: Record<string, ProviderStatus>;
  recommendations: Action[];
  generatedAt: string;
}

export interface OsoConfig {
  version: string;
  activation: { mode: "explicit" };
  providers: Record<string, { enabled: boolean }>;
  default_profile: Profile;
}

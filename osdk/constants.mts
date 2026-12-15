export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8156" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-815-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shoemakingplantschedulingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8156" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shoemaking Plant Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a governor-gated actor that manages crew/task records, machine scheduling, and supply-chain logistics for a footwear manufacturing plant (ISCO-08 8156)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shoemaking-plant-scheduling-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShoemakingCrew": "entityId",
  "MachineTaskRecord": "entityId",
  "SupplyChainOrder": "entityId",
  "ProductionSchedule": "entityId",
  "SafetyAuditLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-schedule": {
    "objectType": "ProductionSchedule",
    "primaryKey": "entityId"
  },
  "complete-machine-task": {
    "objectType": "MachineTaskRecord",
    "primaryKey": "entityId"
  },
  "approve-schedule-governor": {
    "objectType": "ProductionSchedule",
    "primaryKey": "entityId"
  },
  "log-safety-audit": {
    "objectType": "SafetyAuditLedger",
    "primaryKey": "entityId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyChainOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

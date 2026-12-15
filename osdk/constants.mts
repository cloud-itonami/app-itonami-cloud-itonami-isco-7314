export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7314" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.potteryworkshopcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7314" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pottery Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7314 (Potters and Related Workers) covering pottery workshop crew scheduling, kiln logistics, and governor-gated coordination records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pottery-workshop-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PotteryCrew": "entityId",
  "KilnSchedule": "entityId",
  "ClayBatch": "entityId",
  "WorkshopTask": "entityId",
  "CoordinationGovernor": "entityId",
  "SupplyOrder": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-task-to-crew": {
    "objectType": "WorkshopTask",
    "primaryKey": "entityId"
  },
  "approve-kiln-schedule": {
    "objectType": "KilnSchedule",
    "primaryKey": "entityId"
  },
  "record-clay-batch-receipt": {
    "objectType": "ClayBatch",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "CoordinationGovernor",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

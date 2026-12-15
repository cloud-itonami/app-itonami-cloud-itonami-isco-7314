import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7314 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPotteryCrew = defineObject({
  apiName: "PotteryCrew",
  displayName: "Pottery Crew",
  pluralDisplayName: "Pottery Crews",
  description: "A group of potters and related workers assigned to a workshop production line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    memberCount: int(),
    iscoCode: str(),
    activeFlag: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKilnSchedule = defineObject({
  apiName: "KilnSchedule",
  displayName: "Kiln Schedule",
  pluralDisplayName: "Kiln Schedules",
  description: "A scheduled firing session for a pottery kiln including temperature profile and timing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kilnId: str(),
    targetTemperatureCelsius: dbl(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClayBatch = defineObject({
  apiName: "ClayBatch",
  displayName: "Clay Batch",
  pluralDisplayName: "Clay Batchs",
  description: "A batch of clay material tracked through the pottery production pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    weightKg: dbl(),
    moisturePercent: dbl(),
    receivedAt: ts(),
    consumedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopTask = defineObject({
  apiName: "WorkshopTask",
  displayName: "Workshop Task",
  pluralDisplayName: "Workshop Tasks",
  description: "An individual pottery production task assigned to a crew member.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedHours: dbl(),
    priorityLevel: int(),
    completedAt: ts(),
    isBlocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationGovernor = defineObject({
  apiName: "CoordinationGovernor",
  displayName: "Coordination Governor",
  pluralDisplayName: "Coordination Governors",
  description: "The governor entity that gates scheduling and logistics decisions under the itonami actor pattern.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    approvalThreshold: dbl(),
    hardHoldEnabled: bool(),
    lastDecisionAt: ts(),
    escalationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A logistics order for raw materials or tools needed by the pottery workshop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    supplierName: str(),
    totalCostYen: dbl(),
    orderedAt: ts(),
    deliveredFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedTasks = defineLink({
  apiName: "crewAssignedTasks",
  one: {
    object: objPotteryCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopTask,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKilnScheduleUsesClayBatch = defineLink({
  apiName: "kilnScheduleUsesClayBatch",
  one: {
    object: objKilnSchedule,
    metadata: {
      apiName: "usedClayBatches",
      displayName: "usedClayBatches",
      pluralDisplayName: "usedClayBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClayBatch,
    metadata: {
      apiName: "usedByKilnSchedules",
      displayName: "usedByKilnSchedules",
      pluralDisplayName: "usedByKilnSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorApprovesKilnSchedules = defineLink({
  apiName: "governorApprovesKilnSchedules",
  one: {
    object: objCoordinationGovernor,
    metadata: {
      apiName: "approvedSchedules",
      displayName: "approvedSchedules",
      pluralDisplayName: "approvedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKilnSchedule,
    metadata: {
      apiName: "approvingGovernor",
      displayName: "approvingGovernor",
      pluralDisplayName: "approvingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderFeedsClayBatch = defineLink({
  apiName: "supplyOrderFeedsClayBatch",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "suppliedBatches",
      displayName: "suppliedBatches",
      pluralDisplayName: "suppliedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClayBatch,
    metadata: {
      apiName: "sourceSupplyOrder",
      displayName: "sourceSupplyOrder",
      pluralDisplayName: "sourceSupplyOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewOperatesKilnSchedules = defineLink({
  apiName: "crewOperatesKilnSchedules",
  one: {
    object: objPotteryCrew,
    metadata: {
      apiName: "operatedSchedules",
      displayName: "operatedSchedules",
      pluralDisplayName: "operatedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKilnSchedule,
    metadata: {
      apiName: "operatingCrew",
      displayName: "operatingCrew",
      pluralDisplayName: "operatingCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignTaskToCrew = defineCreateObjectAction({
  objectType: objWorkshopTask,
  apiName: "assign-task-to-crew",
  displayName: "Assign Task to Crew",
  description: "Assign a pottery production task to a specific pottery crew member.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveKilnSchedule = defineCreateObjectAction({
  objectType: objKilnSchedule,
  apiName: "approve-kiln-schedule",
  displayName: "Approve Kiln Schedule",
  description: "Governor approval of a kiln firing schedule before execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kilnId: reqStr(),
    targetTemperatureCelsius: reqDbl(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordClayBatchReceipt = defineCreateObjectAction({
  objectType: objClayBatch,
  apiName: "record-clay-batch-receipt",
  displayName: "Record Clay Batch Receipt",
  description: "Log the arrival and inspection of a clay material batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    weightKg: reqDbl(),
    moisturePercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objCoordinationGovernor,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalate a scheduling decision that exceeds the governor approval threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    approvalThreshold: reqDbl(),
    hardHoldEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Create a new logistics order for workshop raw materials.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    supplierName: reqStr(),
    totalCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

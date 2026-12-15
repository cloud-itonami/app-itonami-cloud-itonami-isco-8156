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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8156 under ADR-2608130100 and ADR-0093.",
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

export const objShoemakingCrew = defineObject({
  apiName: "ShoemakingCrew",
  displayName: "Shoemaking Crew",
  pluralDisplayName: "Shoemaking Crews",
  description: "A group of machine operators assigned to a production line within the footwear plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    lineCode: str(),
    operatorCount: int(),
    shiftStart: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMachineTaskRecord = defineObject({
  apiName: "MachineTaskRecord",
  displayName: "Machine Task Record",
  pluralDisplayName: "Machine Task Records",
  description: "An individual task assigned to a shoemaking machine operator, tracking machine state and completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    machineId: str(),
    estimatedDurationMinutes: int(),
    completionTimestamp: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainOrder = defineObject({
  apiName: "SupplyChainOrder",
  displayName: "Supply Chain Order",
  pluralDisplayName: "Supply Chain Orders",
  description: "A material or component order tracked through the footwear supply chain for production continuity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialCategory: str(),
    quantityOrdered: int(),
    unitCost: dbl(),
    expectedDelivery: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionSchedule = defineObject({
  apiName: "ProductionSchedule",
  displayName: "Production Schedule",
  pluralDisplayName: "Production Schedules",
  description: "A time-bounded schedule coordinating crew assignments, machine tasks, and material availability for a production window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleWindowStart: ts(),
    scheduleWindowEnd: ts(),
    targetOutputUnits: int(),
    governorApprovalStatus: str(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAuditLedger = defineObject({
  apiName: "SafetyAuditLedger",
  displayName: "Safety Audit Ledger",
  pluralDisplayName: "Safety Audit Ledgers",
  description: "An immutable audit entry recording a safety or compliance check within the plant operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditType: str(),
    auditTimestamp: ts(),
    findingCount: int(),
    isCompliant: bool(),
    auditorId: str(),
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
    object: objShoemakingCrew,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineTaskRecord,
    metadata: {
      apiName: "assignedCrew",
      displayName: "assignedCrew",
      pluralDisplayName: "assignedCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleCoversCrew = defineLink({
  apiName: "scheduleCoversCrew",
  one: {
    object: objProductionSchedule,
    metadata: {
      apiName: "coveredCrews",
      displayName: "coveredCrews",
      pluralDisplayName: "coveredCrews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShoemakingCrew,
    metadata: {
      apiName: "coveringSchedule",
      displayName: "coveringSchedule",
      pluralDisplayName: "coveringSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkScheduleRequiresOrders = defineLink({
  apiName: "scheduleRequiresOrders",
  one: {
    object: objProductionSchedule,
    metadata: {
      apiName: "requiredOrders",
      displayName: "requiredOrders",
      pluralDisplayName: "requiredOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyChainOrder,
    metadata: {
      apiName: "supportingSchedule",
      displayName: "supportingSchedule",
      pluralDisplayName: "supportingSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskAuditedByLedger = defineLink({
  apiName: "taskAuditedByLedger",
  one: {
    object: objMachineTaskRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAuditLedger,
    metadata: {
      apiName: "auditedTask",
      displayName: "auditedTask",
      pluralDisplayName: "auditedTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderFulfillsTask = defineLink({
  apiName: "orderFulfillsTask",
  one: {
    object: objSupplyChainOrder,
    metadata: {
      apiName: "fulfilledTasks",
      displayName: "fulfilledTasks",
      pluralDisplayName: "fulfilledTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineTaskRecord,
    metadata: {
      apiName: "fulfillingOrder",
      displayName: "fulfillingOrder",
      pluralDisplayName: "fulfillingOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToSchedule = defineCreateObjectAction({
  objectType: objProductionSchedule,
  apiName: "assign-crew-to-schedule",
  displayName: "Assign Crew to Schedule",
  description: "Assigns a ShoemakingCrew to a ProductionSchedule window, validating operator availability and line capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleWindowStart: reqTs(),
    scheduleWindowEnd: reqTs(),
    targetOutputUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMachineTask = defineCreateObjectAction({
  objectType: objMachineTaskRecord,
  apiName: "complete-machine-task",
  displayName: "Complete Machine Task",
  description: "Marks a MachineTaskRecord as completed, recording the completion timestamp and triggering downstream schedule recalculation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    machineId: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveScheduleGovernor = defineCreateObjectAction({
  objectType: objProductionSchedule,
  apiName: "approve-schedule-governor",
  displayName: "Approve Schedule (Governor Gate)",
  description: "Submits a ProductionSchedule for governor approval; transitions governorApprovalStatus from pending to approved or rejected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleWindowStart: reqTs(),
    scheduleWindowEnd: reqTs(),
    targetOutputUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyAudit = defineCreateObjectAction({
  objectType: objSafetyAuditLedger,
  apiName: "log-safety-audit",
  displayName: "Log Safety Audit",
  description: "Creates a new SafetyAuditLedger entry for a machine task or crew, recording findings and compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditType: reqStr(),
    auditTimestamp: reqTs(),
    findingCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyChainOrder,
  apiName: "fulfill-supply-order",
  displayName: "Fulfill Supply Order",
  description: "Marks a SupplyChainOrder as fulfilled upon material receipt, updating inventory and unblocking dependent tasks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialCategory: reqStr(),
    quantityOrdered: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

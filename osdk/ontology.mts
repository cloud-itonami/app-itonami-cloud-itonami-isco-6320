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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6320 under ADR-2608130100 and ADR-0093.",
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

export const objFarmHousehold = defineObject({
  apiName: "FarmHousehold",
  displayName: "Farm Household",
  pluralDisplayName: "Farm Households",
  description: "A subsistence farming household that owns and manages livestock for household consumption.",
  primaryKeyPropertyApiName: "householdId",
  titlePropertyApiName: "householdId",
  implementsInterfaces: interfaceMapping,
  properties: {
    householdId: str(),
    householdName: str(),
    regionCode: str(),
    laborCapacity: int(),
    foodSecurityLevel: str(),
    registrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLivestockHerd = defineObject({
  apiName: "LivestockHerd",
  displayName: "Livestock Herd",
  pluralDisplayName: "Livestock Herds",
  description: "A group of livestock animals managed by a household for subsistence purposes.",
  primaryKeyPropertyApiName: "herdId",
  titlePropertyApiName: "herdId",
  implementsInterfaces: interfaceMapping,
  properties: {
    herdId: str(),
    herdType: str(),
    animalCount: int(),
    lastConditionCheck: ts(),
    welfareFlag: bool(),
    herdNotes: str(),
    householdId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedingSchedule = defineObject({
  apiName: "FeedingSchedule",
  displayName: "Feeding Schedule",
  pluralDisplayName: "Feeding Schedules",
  description: "A scheduled feeding plan for a livestock herd managed by the farm-logistics robot.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    scheduledTime: ts(),
    feedType: str(),
    feedQuantityKg: dbl(),
    robotAssigned: bool(),
    scheduleStatus: str(),
    herdId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHouseholdTask = defineObject({
  apiName: "HouseholdTask",
  displayName: "Household Task",
  pluralDisplayName: "Household Tasks",
  description: "A labor task assigned to household members for farm operations.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    assignedLaborer: str(),
    estimatedHours: dbl(),
    taskPriority: int(),
    completionTimestamp: ts(),
    householdId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for feed, supplies, or other farm inputs coordinated by the logistics system.",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    supplyType: str(),
    quantity: dbl(),
    unitCost: dbl(),
    procurementStatus: str(),
    orderTimestamp: ts(),
    householdId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An audit-ledger record of a governor-gated decision or gate check within the husbandry governance system.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    governorActor: str(),
    decisionOutcome: str(),
    decisionTimestamp: ts(),
    auditTrailHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHouseholdManagesHerd = defineLink({
  apiName: "householdManagesHerd",
  one: {
    object: objFarmHousehold,
    metadata: {
      apiName: "herdRecords",
      displayName: "herdRecords",
      pluralDisplayName: "herdRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLivestockHerd,
    metadata: {
      apiName: "householdRecord",
      displayName: "householdRecord",
      pluralDisplayName: "householdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "householdId",
});

export const linkHerdHasFeedingSchedule = defineLink({
  apiName: "herdHasFeedingSchedule",
  one: {
    object: objLivestockHerd,
    metadata: {
      apiName: "scheduleRecords",
      displayName: "scheduleRecords",
      pluralDisplayName: "scheduleRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedingSchedule,
    metadata: {
      apiName: "herdRecord",
      displayName: "herdRecord",
      pluralDisplayName: "herdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "herdId",
});

export const linkHouseholdHasTask = defineLink({
  apiName: "householdHasTask",
  one: {
    object: objFarmHousehold,
    metadata: {
      apiName: "taskRecords",
      displayName: "taskRecords",
      pluralDisplayName: "taskRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHouseholdTask,
    metadata: {
      apiName: "householdRecord",
      displayName: "householdRecord",
      pluralDisplayName: "householdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "householdId",
});

export const linkHouseholdRequestsProcurement = defineLink({
  apiName: "householdRequestsProcurement",
  one: {
    object: objFarmHousehold,
    metadata: {
      apiName: "procurementRecords",
      displayName: "procurementRecords",
      pluralDisplayName: "procurementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "householdRecord",
      displayName: "householdRecord",
      pluralDisplayName: "householdRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "householdId",
});

export const linkGovernorOverseesDecision = defineLink({
  apiName: "governorOverseesDecision",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "overseenHerdRecords",
      displayName: "overseenHerdRecords",
      pluralDisplayName: "overseenHerdRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLivestockHerd,
    metadata: {
      apiName: "governorDecisionRecord",
      displayName: "governorDecisionRecord",
      pluralDisplayName: "governorDecisionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionRecordAnimalConditionCheck = defineCreateObjectAction({
  objectType: objLivestockHerd,
  apiName: "record-animal-condition-check",
  displayName: "Record Animal Condition Check-In",
  description: "Records a condition check-in for a livestock herd, updating the last check timestamp and welfare flag.",
  status: "active",
  parameterConfiguration: {
    herdId: reqStr(),
    herdType: reqStr(),
    animalCount: reqInt(),
    lastConditionCheck: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignFeedingSchedule = defineCreateObjectAction({
  objectType: objFeedingSchedule,
  apiName: "assign-feeding-schedule",
  displayName: "Assign Feeding Schedule",
  description: "Creates or updates a feeding schedule entry for a herd, assigning the farm-logistics robot if available.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    scheduledTime: reqTs(),
    feedType: reqStr(),
    feedQuantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleHouseholdTask = defineCreateObjectAction({
  objectType: objHouseholdTask,
  apiName: "schedule-household-task",
  displayName: "Schedule Household Task",
  description: "Creates a new household labor task and assigns it to a household laborer.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    assignedLaborer: reqStr(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSupplyProcurement = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "initiate-supply-procurement",
  displayName: "Initiate Supply Procurement",
  description: "Initiates a procurement request for feed or supplies needed by the household.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    supplyType: reqStr(),
    quantity: reqDbl(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogGovernorGateCheck = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "log-governor-gate-check",
  displayName: "Log Governor Gate Check",
  description: "Records a governor gate-check decision in the audit ledger, ensuring no animal-treatment or welfare decision is finalized.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    governorActor: reqStr(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

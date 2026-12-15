export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6320" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-632-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.subsistencelivestockfarmrecords" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6320" as const;
export const ONTOLOGY_DISPLAY_NAME = "Subsistence Livestock Farm Record-Keeping Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for subsistence livestock farm record-keeping, animal condition tracking, household labor scheduling, and feed/supply procurement coordination under ISCO-08 6320." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/subsistence-livestock-farm-records-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FarmHousehold": "householdId",
  "LivestockHerd": "herdId",
  "FeedingSchedule": "scheduleId",
  "HouseholdTask": "taskId",
  "SupplyProcurement": "procurementId",
  "GovernorDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "record-animal-condition-check": {
    "objectType": "LivestockHerd",
    "primaryKey": "herdId"
  },
  "assign-feeding-schedule": {
    "objectType": "FeedingSchedule",
    "primaryKey": "scheduleId"
  },
  "schedule-household-task": {
    "objectType": "HouseholdTask",
    "primaryKey": "taskId"
  },
  "initiate-supply-procurement": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  },
  "log-governor-gate-check": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

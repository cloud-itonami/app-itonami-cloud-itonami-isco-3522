export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3522" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-352-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.telecomengineeringtechnicians" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3522" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-3522 Telecom Engineering Technicians Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for remote telecommunications engineering technician operations covering network planning, monitoring, fault triage, and test-result approval workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/telecom-engineering-technicians-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TelecomEngineeringTechnician": "entityId",
  "NetworkPlanningRecord": "entityId",
  "FaultTriageTicket": "entityId",
  "TestResultRecord": "entityId",
  "GovernanceDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-technician": {
    "objectType": "TelecomEngineeringTechnician",
    "primaryKey": "entityId"
  },
  "approve-test-result": {
    "objectType": "TestResultRecord",
    "primaryKey": "entityId"
  },
  "escalate-fault-ticket": {
    "objectType": "FaultTriageTicket",
    "primaryKey": "entityId"
  },
  "record-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

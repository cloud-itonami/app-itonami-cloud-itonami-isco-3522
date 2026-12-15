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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3522 under ADR-2608130100 and ADR-0093.",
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

export const objTelecomEngineeringTechnician = defineObject({
  apiName: "TelecomEngineeringTechnician",
  displayName: "Telecom Engineering Technician",
  pluralDisplayName: "Telecom Engineering Technicians",
  description: "A registered technician authorized to perform remote telecommunications engineering tasks under ISCO-08 code 3522.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    technicianName: str(),
    iscoCode: str(),
    certificationLevel: int(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNetworkPlanningRecord = defineObject({
  apiName: "NetworkPlanningRecord",
  displayName: "Network Planning Record",
  pluralDisplayName: "Network Planning Records",
  description: "A planning document for telecommunications network infrastructure deployment or upgrade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planningTitle: str(),
    coverageArea: str(),
    estimatedDurationDays: int(),
    budgetAllocation: dbl(),
    createdTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFaultTriageTicket = defineObject({
  apiName: "FaultTriageTicket",
  displayName: "Fault Triage Ticket",
  pluralDisplayName: "Fault Triage Tickets",
  description: "A triage record for a reported telecommunications fault requiring diagnosis and resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    faultDescription: str(),
    severityLevel: int(),
    diagnosisNotes: str(),
    resolutionTimestamp: ts(),
    escalatedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestResultRecord = defineObject({
  apiName: "TestResultRecord",
  displayName: "Test Result Record",
  pluralDisplayName: "Test Result Records",
  description: "A remote test-result record produced by a technician during network monitoring or validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testCategory: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    passThreshold: dbl(),
    testTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An approval or hold decision issued by the governor for a technician operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    decisionTimestamp: ts(),
    humanApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable ledger entry recording a governed operation for compliance and traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    actorIdentifier: str(),
    ledgerTimestamp: ts(),
    immutableFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTechnicianAssignedToPlanning = defineLink({
  apiName: "technicianAssignedToPlanning",
  one: {
    object: objTelecomEngineeringTechnician,
    metadata: {
      apiName: "planningRecords",
      displayName: "planningRecords",
      pluralDisplayName: "planningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNetworkPlanningRecord,
    metadata: {
      apiName: "assignedTechnicians",
      displayName: "assignedTechnicians",
      pluralDisplayName: "assignedTechnicians",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFaultTriageAssignedToTechnician = defineLink({
  apiName: "faultTriageAssignedToTechnician",
  one: {
    object: objFaultTriageTicket,
    metadata: {
      apiName: "assignedTechnicians",
      displayName: "assignedTechnicians",
      pluralDisplayName: "assignedTechnicians",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelecomEngineeringTechnician,
    metadata: {
      apiName: "faultTickets",
      displayName: "faultTickets",
      pluralDisplayName: "faultTickets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestResultProducedByTechnician = defineLink({
  apiName: "testResultProducedByTechnician",
  one: {
    object: objTestResultRecord,
    metadata: {
      apiName: "producingTechnicians",
      displayName: "producingTechnicians",
      pluralDisplayName: "producingTechnicians",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelecomEngineeringTechnician,
    metadata: {
      apiName: "testResults",
      displayName: "testResults",
      pluralDisplayName: "testResults",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionForTestResult = defineLink({
  apiName: "governanceDecisionForTestResult",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedTestResults",
      displayName: "governedTestResults",
      pluralDisplayName: "governedTestResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestResultRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerRecordsDecision = defineLink({
  apiName: "auditLedgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterTechnician = defineCreateObjectAction({
  objectType: objTelecomEngineeringTechnician,
  apiName: "register-technician",
  displayName: "Register Technician",
  description: "Register a new telecommunications engineering technician with certification and ISCO-08 code 3522 assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    technicianName: reqStr(),
    iscoCode: reqStr(),
    certificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTestResult = defineCreateObjectAction({
  objectType: objTestResultRecord,
  apiName: "approve-test-result",
  displayName: "Approve Test Result",
  description: "Approve a remote test-result record after governance review, transitioning it to validated status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testCategory: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateFaultTicket = defineCreateObjectAction({
  objectType: objFaultTriageTicket,
  apiName: "escalate-fault-ticket",
  displayName: "Escalate Fault Ticket",
  description: "Escalate a fault triage ticket to a higher governance authority when severity or complexity exceeds technician scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    faultDescription: reqStr(),
    severityLevel: reqInt(),
    diagnosisNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "record-governance-decision",
  displayName: "Record Governance Decision",
  description: "Record an approve, hold, or reject decision from the governor for a technician operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    decisionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable audit ledger entry recording a governed operation for compliance traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    actorIdentifier: reqStr(),
    ledgerTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

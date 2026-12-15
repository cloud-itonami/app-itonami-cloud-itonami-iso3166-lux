export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lux" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.luxmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lux" as const;
export const ONTOLOGY_DISPLAY_NAME = "Luxembourg Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for public-sector market-entry compliance in the Grand Duchy of Luxembourg, covering RCS registration, autorisation d'établissement conditions, and public-procurement engagement trac" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lux-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EstablishmentEntity": "entityId",
  "AutorisationDtablissement": "authorizationId",
  "ProcurementEngagement": "engagementId",
  "CompliancePhase": "phaseId",
  "StatuteProvision": "provisionId",
  "GovernorCheckResult": "checkId"
} as const;
export const ACTION_BINDINGS = {
  "register-establishment-entity": {
    "objectType": "EstablishmentEntity",
    "primaryKey": "entityId"
  },
  "evaluate-establishment-conditions": {
    "objectType": "AutorisationDtablissement",
    "primaryKey": "authorizationId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "record-governor-check": {
    "objectType": "GovernorCheckResult",
    "primaryKey": "checkId"
  },
  "publish-procurement-engagement": {
    "objectType": "ProcurementEngagement",
    "primaryKey": "engagementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

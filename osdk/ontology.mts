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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lux under ADR-2608130100 and ADR-0093.",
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

export const objEstablishmentEntity = defineObject({
  apiName: "EstablishmentEntity",
  displayName: "Establishment Entity",
  pluralDisplayName: "Establishment Entitys",
  description: "A business entity registered with the Registre de Commerce et des Sociétés (RCS) or seeking establishment in Luxembourg under the Loi modifiée du 2 septembre 2011.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalForm: str(),
    registrationDate: ts(),
    isActive: bool(),
    capitalAmount: dbl(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAutorisationDtablissement = defineObject({
  apiName: "AutorisationDtablissement",
  displayName: "Autorisation d'Établissement",
  pluralDisplayName: "Autorisation d'Établissements",
  description: "A business license authorization record tracking the five cumulative conditions under Loi modifiée du 2 septembre 2011 Arts. 3-5.",
  primaryKeyPropertyApiName: "authorizationId",
  titlePropertyApiName: "authorizationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    authorizationId: str(),
    qualificationMet: bool(),
    permanentManagementMet: bool(),
    realLinkMet: bool(),
    financialCapacityMet: bool(),
    insuranceCoverageMet: bool(),
    issuedDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementEngagement = defineObject({
  apiName: "ProcurementEngagement",
  displayName: "Procurement Engagement",
  pluralDisplayName: "Procurement Engagements",
  description: "A public-procurement engagement tracked under the Loi du 8 avril 2018 sur les marchés publics and its Règlement grand-ducal.",
  primaryKeyPropertyApiName: "engagementId",
  titlePropertyApiName: "engagementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    engagementId: str(),
    procurementType: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    deadlineDate: ts(),
    isAwarded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A phase in the market-entry compliance workflow, modeled after the phase.cljk state machine.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A legal provision from Luxembourg statute (Loi du 8 avril 2018, Loi modifiée du 2 septembre 2011, Loi modifiée du 19 décembre 2002) used as a compliance basis.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    sourceLaw: str(),
    articleNumber: str(),
    effectiveDate: ts(),
    amendmentDate: ts(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheckResult = defineObject({
  apiName: "GovernorCheckResult",
  displayName: "Governor Check Result",
  pluralDisplayName: "Governor Check Results",
  description: "An individual check result produced by the Market-Entry Compliance Governor (governor.cljk), including the flagship establishment-conditions recomputation.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    passed: bool(),
    severity: str(),
    evaluatedAt: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEstablishmentHoldsAuthorization = defineLink({
  apiName: "establishmentHoldsAuthorization",
  one: {
    object: objEstablishmentEntity,
    metadata: {
      apiName: "authorizations",
      displayName: "authorizations",
      pluralDisplayName: "authorizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAutorisationDtablissement,
    metadata: {
      apiName: "establishment",
      displayName: "establishment",
      pluralDisplayName: "establishment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementTrackedByPhase = defineLink({
  apiName: "engagementTrackedByPhase",
  one: {
    object: objProcurementEngagement,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkPhaseValidatedByGovernorCheck = defineLink({
  apiName: "phaseValidatedByGovernorCheck",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "checkResults",
      displayName: "checkResults",
      pluralDisplayName: "checkResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkGovernorCheckBasisOnProvision = defineLink({
  apiName: "governorCheckBasisOnProvision",
  one: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "basisProvisions",
      displayName: "basisProvisions",
      pluralDisplayName: "basisProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "check",
      displayName: "check",
      pluralDisplayName: "check",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkEngagementInvolvesEstablishment = defineLink({
  apiName: "engagementInvolvesEstablishment",
  one: {
    object: objProcurementEngagement,
    metadata: {
      apiName: "involvedEntities",
      displayName: "involvedEntities",
      pluralDisplayName: "involvedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEstablishmentEntity,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const actionRegisterEstablishmentEntity = defineCreateObjectAction({
  objectType: objEstablishmentEntity,
  apiName: "register-establishment-entity",
  displayName: "Register Establishment Entity",
  description: "Create a new establishment entity record in the RCS registry, validating legal form and initial capital requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalForm: reqStr(),
    registrationDate: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateEstablishmentConditions = defineCreateObjectAction({
  objectType: objAutorisationDtablissement,
  apiName: "evaluate-establishment-conditions",
  displayName: "Evaluate Establishment Conditions",
  description: "Independently recompute whether an engagement satisfies all five cumulative Loi du 2 septembre 2011 Art. 4/5 conditions for autorisation d'établissement.",
  status: "active",
  parameterConfiguration: {
    authorizationId: reqStr(),
    qualificationMet: reqBool(),
    permanentManagementMet: reqBool(),
    realLinkMet: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition a compliance phase to the next state in the workflow, enforcing phase ordering and completion criteria.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheckResult,
  apiName: "record-governor-check",
  displayName: "Record Governor Check",
  description: "Log an individual governor check result with pass/fail status and severity, linking to the governing statute provision.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementEngagement = defineCreateObjectAction({
  objectType: objProcurementEngagement,
  apiName: "publish-procurement-engagement",
  displayName: "Publish Procurement Engagement",
  description: "Publish a new procurement engagement to the public procurement portal (marches.public.lu) with estimated value and deadline.",
  status: "active",
  parameterConfiguration: {
    engagementId: reqStr(),
    procurementType: reqStr(),
    estimatedValue: reqDbl(),
    publicationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

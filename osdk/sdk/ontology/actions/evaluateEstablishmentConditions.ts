import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateEstablishmentConditions {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizationId: {
      displayName: 'AuthorizationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    financialCapacityMet: {
      displayName: 'FinancialCapacityMet';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    insuranceCoverageMet: {
      displayName: 'InsuranceCoverageMet';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedDate: {
      displayName: 'IssuedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    permanentManagementMet: {
      displayName: 'PermanentManagementMet';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    qualificationMet: {
      displayName: 'QualificationMet';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    realLinkMet: {
      displayName: 'RealLinkMet';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Independently recompute whether an engagement satisfies all five cumulative Loi du 2 septembre 2011 Art. 4/5 conditions for autorisation d'établissement.
   */
  export interface Params {
    readonly authorizationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly financialCapacityMet?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly insuranceCoverageMet?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly permanentManagementMet: ActionParam.PrimitiveType<'boolean'>;

    readonly qualificationMet: ActionParam.PrimitiveType<'boolean'>;

    readonly realLinkMet: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Independently recompute whether an engagement satisfies all five cumulative Loi du 2 septembre 2011 Art. 4/5 conditions for autorisation d'établissement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateEstablishmentConditions.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateEstablishmentConditions.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Independently recompute whether an engagement satisfies all five cumulative Loi du 2 septembre 2011 Art. 4/5 conditions for autorisation d'établissement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authorizationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [financialCapacityMet]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [insuranceCoverageMet]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedDate]
 * @param {ActionParam.PrimitiveType<"boolean">} permanentManagementMet
 * @param {ActionParam.PrimitiveType<"boolean">} qualificationMet
 * @param {ActionParam.PrimitiveType<"boolean">} realLinkMet
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateEstablishmentConditions extends ActionDefinition<evaluateEstablishmentConditions.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateEstablishmentConditions';
    description: "Independently recompute whether an engagement satisfies all five cumulative Loi du 2 septembre 2011 Art. 4/5 conditions for autorisation d'établissement.";
    displayName: 'Evaluate Establishment Conditions';
    modifiedEntities: {
      AutorisationDtablissement: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateEstablishmentConditions.ParamsDefinition;
    rid: 'ri.action.evaluate-establishment-conditions';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-establishment-conditions';

    signatures: evaluateEstablishmentConditions.Signatures;
  };
  apiName: 'evaluateEstablishmentConditions';
  type: 'action';
  unsanitizedApiName: 'evaluate-establishment-conditions';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateEstablishmentConditions: evaluateEstablishmentConditions = {
  apiName: 'evaluateEstablishmentConditions',
  type: 'action',
  unsanitizedApiName: 'evaluate-establishment-conditions',
  osdkMetadata: $osdkMetadata,
};

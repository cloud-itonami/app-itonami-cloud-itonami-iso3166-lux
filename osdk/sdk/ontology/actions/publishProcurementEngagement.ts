import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishProcurementEngagement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDate: {
      displayName: 'DeadlineDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAwarded: {
      displayName: 'IsAwarded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    procurementType: {
      displayName: 'ProcurementType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Publish a new procurement engagement to the public procurement portal (marches.public.lu) with estimated value and deadline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAwarded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly procurementType: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publish a new procurement engagement to the public procurement portal (marches.public.lu) with estimated value and deadline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishProcurementEngagement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishProcurementEngagement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publish a new procurement engagement to the public procurement portal (marches.public.lu) with estimated value and deadline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadlineDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} engagementId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAwarded]
 * @param {ActionParam.PrimitiveType<"string">} procurementType
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishProcurementEngagement extends ActionDefinition<publishProcurementEngagement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishProcurementEngagement';
    description: 'Publish a new procurement engagement to the public procurement portal (marches.public.lu) with estimated value and deadline.';
    displayName: 'Publish Procurement Engagement';
    modifiedEntities: {
      ProcurementEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: publishProcurementEngagement.ParamsDefinition;
    rid: 'ri.action.publish-procurement-engagement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-procurement-engagement';

    signatures: publishProcurementEngagement.Signatures;
  };
  apiName: 'publishProcurementEngagement';
  type: 'action';
  unsanitizedApiName: 'publish-procurement-engagement';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishProcurementEngagement: publishProcurementEngagement = {
  apiName: 'publishProcurementEngagement',
  type: 'action',
  unsanitizedApiName: 'publish-procurement-engagement',
  osdkMetadata: $osdkMetadata,
};
